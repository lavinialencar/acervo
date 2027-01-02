// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { usePreventRemove } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { Caixinha } from '../components/Caixinha';
import { DataEmTresCampos } from '../components/DataEmTresCampos';
import { DiasDaSemana } from '../components/DiasDaSemana';
import { Escolhas } from '../components/Escolhas';
import { Grupo, Linha } from '../components/Lista';
import { Desenho } from '../components/Desenhos';
import { FormularioEmCartao } from '../components/FormularioEmCartao';
import { CabecalhoDaPergunta, RodapeDaPergunta } from '../components/PerguntaPorVez';
import { TelaErro } from '../components/TelaErro';
import { buscarPessoa, PessoaGuardada } from '../db/pessoas';
import { apagarRegistro, arquivarRegistro, buscarRegistro, salvarRegistro } from '../db/saude';
import { alerta } from '../logic/alerta';
import { camposDaDataIncompleta } from '../logic/dataIncompleta';
import { ultimosDias } from '../logic/dataTresCampos';
import {
  ajudaDaPerguntaSaude,
  EXEMPLO_DO_CAMPO,
  lerData,
  oQueFalta,
  perguntasDaSaude,
  rascunhoDe,
  respostaDaSaude,
  respostasDe,
  rotuloDaPerguntaSaude,
  saudeEmBranco,
  saudeOpcional,
  textoDaPerguntaSaude,
  TITULO_DO_REGISTRO,
  type PerguntaSaude,
  type QualData,
  type Rascunho,
} from '../logic/perguntasSaude';
import { esquecerRascunho, useRascunho } from '../logic/rascunhoAberto';
import {
  CATEGORIAS,
  DOSES,
  EFEITOS,
  ORIGEM,
  PORQUES,
  SITUACOES,
  TIPOS_DE_REACAO,
  TOMA_OU_PAROU,
  type DadosSaude,
  type RegistroSaude,
} from '../logic/saude';
import { semViuva } from '../logic/texto';
import {
  abrir,
  continuar,
  ehUltima,
  emQualPergunta,
  naPrimeiraPergunta,
  nasRespostas,
  perguntaNaTela,
  podePular,
  podeVoltar,
  pular,
  respondeu,
  voltar,
  type Estado,
} from '../logic/umaPorVez';
import { useComputador } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import { botaoNeutro, botaoNeutroApertado, botaoNeutroTexto, campoNoComputador, cor, fonte, campoDeTexto } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'RegistroDeSaude'>;

interface EstadoDaTela extends Rascunho {
  estado: Estado<PerguntaSaude>;
  fase: 'respondendo' | 'salvando' | 'pronto';
  mexeu: boolean;
  salvo: boolean;
  // Na dose, os três campos no lugar da fila dos sete dias.
  outraData: boolean;
}

const SEM_DATA = { dia: '', mes: '', ano: '' };
const OUTRA_DOSE = 'Outra';
// O que já se digita: um campo de texto, e nada mais.
const DE_TEXTO: PerguntaSaude[] = ['nome', 'lote', 'marca', 'local', 'quem', 'reacao', 'comoToma', 'observacao'];
const DE_LINHAS: PerguntaSaude[] = ['reacao', 'comoToma', 'observacao'];

// Um registro de saúde (24/12/2026, DECISOES parte 135): condição, alergia, remédio, dose ou cirurgia. Uma pergunta por
// vez no novo, e a lista das respostas no que já existe. Nada é gravado até o Salvar, e o que foi respondido
// sobrevive a deitar o celular (logic/rascunhoAberto.ts).
export function RegistroDeSaudeScreen({ route, navigation }: Props) {
  const { id, pessoaId, tipo, nome, categoria } = route.params;
  const criando = !id;
  const computador = useComputador();
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const chave = `${route.key}/${id ?? `novo-${tipo}-${pessoaId}`}`;
  const dias = useMemo(() => ultimosDias(new Date()), []);
  // Data guardada que não está na fila (mais antiga, ou só o ano) abre nos campos.
  const doGuardado = (r: Partial<DadosSaude>) => ({ ...rascunhoDe(r), outraData: Boolean(r.data) && !dias.some((d) => d.iso === r.data) });
  const rascunho = useRascunho<EstadoDaTela>(chave, () => ({
    ...rascunhoDe({ ...(nome ? { nome } : null), ...(categoria ? { categoria } : null) }),
    outraData: false,
    estado: criando ? naPrimeiraPergunta() : nasRespostas(),
    fase: 'respondendo',
    mexeu: false,
    salvo: false,
  }));
  const { resp, datas, outraDose, outraData, estado, fase, mexeu, salvo } = rascunho.estado;
  const [pessoa, setPessoa] = useState<PessoaGuardada | null>(null);
  const [guardado, setGuardado] = useState<RegistroSaude | null>(null);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const [dono, registro] = await Promise.all([buscarPessoa(pessoaId), id ? buscarRegistro(id) : null]);
      if (!dono || (id && !registro)) return navigation.goBack();
      setPessoa(dono);
      setGuardado(registro);
      if (registro && !rascunho.estado.mexeu) rascunho.mudar(doGuardado(registro));
    } catch {
      setErro(true);
    }
  }, [id, pessoaId, navigation, rascunho]);
  useEffect(() => {
    carregar();
  }, [carregar]);

  // Com resposta não guardada, sair pergunta antes.
  const segura = mexeu && fase !== 'pronto';
  usePreventRemove(segura, ({ data }) => {
    if (fase === 'salvando') return;
    alerta('Sair sem salvar?', 'O que você respondeu aqui se perde.', [
      { text: 'Ficar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => {
          navigation.dispatch(data.action);
          esquecerRascunho(chave);
        },
      },
    ]);
  });
  useEffect(() => {
    if (!segura) return navigation.addListener('beforeRemove', () => esquecerRascunho(chave));
  }, [navigation, chave, segura]);
  useEffect(() => {
    if (Platform.OS !== 'web' || !segura) return;
    const janela = globalThis as any;
    const segurar = (e: any) => e.preventDefault();
    janela.addEventListener('beforeunload', segurar);
    return () => janela.removeEventListener('beforeunload', segurar);
  }, [segura]);
  // Salvou o novo: volta pra lista de onde a pessoa veio, já sem nada pra segurar.
  useEffect(() => {
    if (fase === 'pronto') navigation.goBack();
  }, [fase, navigation]);

  const chaveDaTela = JSON.stringify(estado.tela);
  useEffect(() => {
    rolagem.current?.scrollTo({ y: 0, animated: false });
  }, [chaveDaTela]);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!pessoa || (id && !guardado)) return <View style={estilos.container} />;

  const perguntas = perguntasDaSaude(tipo, estado.tela.qual === 'respostas' && guardado ? guardado : resp, {
    pet: pessoa.perfil === 'pet',
    criando,
  });
  const pergunta = perguntaNaTela(perguntas, estado.tela);

  const mudar = (parte: Partial<DadosSaude>) =>
    rascunho.mudar((e) => ({ resp: { ...e.resp, ...parte }, estado: respondeu(e.estado), mexeu: true }));
  const irPara = (novo: Estado<PerguntaSaude>) => rascunho.mudar({ estado: novo });

  function mudarData(qual: QualData, campos: Rascunho['datas']['data']) {
    rascunho.mudar((e) => ({
      datas: { ...e.datas, [qual]: campos },
      resp: { ...e.resp, ...(qual === 'data' ? { naoSeiData: false } : qual === 'proxima' ? { proximaNaoSeAplica: false } : {}) },
      estado: respondeu(e.estado),
      mexeu: true,
    }));
  }

  function marcarSemData(qual: 'data' | 'proxima', marcada: boolean) {
    rascunho.mudar((e) => ({
      datas: marcada ? { ...e.datas, [qual]: SEM_DATA } : e.datas,
      resp: { ...e.resp, [qual === 'data' ? 'naoSeiData' : 'proximaNaoSeAplica']: marcada },
      estado: respondeu(e.estado),
      mexeu: true,
    }));
  }

  async function salvar() {
    rascunho.mudar({ fase: 'salvando' });
    try {
      const respostas = respostasDe(rascunho.estado);
      const { avisosRespondidos } = await salvarRegistro({ ...respostas, id, pessoaId, tipo });
      if (respostas.proxima && respostas.proxima !== guardado?.proxima) await pedirPermissaoAvisos();
      await atualizarAvisos();
      if (criando) {
        rascunho.mudar({ fase: 'pronto', mexeu: false });
        if (avisosRespondidos > 0) {
          alerta('Dose anotada', 'A dose anterior da mesma vacina tinha uma próxima data anotada. Esse aviso ficou como feito.');
        }
        return;
      }
      rascunho.mudar({ fase: 'respondendo', mexeu: false, estado: nasRespostas(), salvo: true });
      await carregar();
    } catch (e) {
      rascunho.mudar({ fase: 'respondendo' });
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
    }
  }

  async function aoContinuar() {
    if (fase !== 'respondendo' || !pergunta) return;
    const passo = continuar(perguntas, estado, !oQueFalta(pergunta, rascunho.estado));
    if (passo.salvar) await salvar();
    else irPara(passo.estado);
  }

  // Cancelar numa pergunta aberta da lista: o rascunho volta ao que está guardado.
  function aoVoltar() {
    if (estado.tela.qual === 'uma' && guardado) rascunho.mudar({ ...doGuardado(guardado), mexeu: false });
    irPara(voltar(estado));
  }

  async function arquivar() {
    await arquivarRegistro(id!, !guardado!.arquivadoEm);
    await atualizarAvisos();
    navigation.goBack();
  }

  function apagarConfirmando() {
    alerta('Apagar este registro?', 'Sai deste aparelho, com o aviso dele. Não dá pra desfazer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: async () => {
          await apagarRegistro(id!);
          await atualizarAvisos();
          navigation.goBack();
        },
      },
    ]);
  }

  function campoDeTexto(p: PerguntaSaude, valor: string, aoMudar: (v: string) => void, rotulo: string) {
    const linhas = DE_LINHAS.includes(p);
    return (
      <TextInput
        style={[estilos.input, linhas && estilos.inputDeLinhas, computador && campoNoComputador]}
        value={valor}
        onChangeText={aoMudar}
        multiline={linhas}
        placeholder={EXEMPLO_DO_CAMPO[p]}
        placeholderTextColor={cor.fraco}
        autoCapitalize={p === 'lote' ? 'characters' : 'sentences'}
        accessibilityLabel={rotulo}
      />
    );
  }

  function campoDeData(qual: QualData, rotulo: string) {
    const campos = datas[qual];
    const lida = lerData(qual, campos);
    const cheios = campos.ano.length === 4 || estado.faltou;
    return (
      <>
        <DataEmTresCampos
          valores={campos}
          aoMudar={(campo, v) => mudarData(qual, { ...campos, [campo]: v })}
          erro={cheios && !lida.valida ? lida.erro : undefined}
          campoErrado={lida.campo}
          rotulo={rotulo}
          idDoErro={`erro-${qual}`}
        />
        {campos.dia || campos.mes || campos.ano ? (
          <Pressable accessibilityRole="button" style={estilos.limpar} onPress={() => mudarData(qual, SEM_DATA)}>
            <Text style={estilos.limparTexto}>Tirar a data</Text>
          </Pressable>
        ) : null}
      </>
    );
  }

  // Quando foi a dose (proposta 48, parte 170): a fila dos sete dias, e as duas saídas pra quem copia um papel antigo. Nenhum dia
  // vem marcado, pra ninguém guardar a data de hoje sem querer.
  function diaDaDose(rotulo: string) {
    const escolhido = outraData ? undefined : (lerData('data', datas.data).iso ?? undefined);
    const saida = (texto: string, ativa: boolean, aoTocar: () => void) => (
      <Pressable
        accessibilityRole="button"
        aria-pressed={ativa}
        style={({ pressed }) => [botaoNeutro, estilos.saida, ativa && estilos.saidaAtiva, pressed && botaoNeutroApertado]}
        onPress={aoTocar}
      >
        <Text style={[botaoNeutroTexto, ativa && estilos.saidaAtivaTexto]}>{texto}</Text>
      </Pressable>
    );
    return (
      <>
        <DiasDaSemana
          dias={dias}
          valor={escolhido}
          aoEscolher={(iso) => {
            mudarData('data', iso === escolhido ? SEM_DATA : camposDaDataIncompleta(iso));
            rascunho.mudar({ outraData: false });
          }}
        />
        <View style={estilos.saidas}>
          {saida('Outra data', outraData, () => {
            mudarData('data', SEM_DATA);
            rascunho.mudar({ outraData: !outraData });
          })}
          {saida('Não sei a data', resp.naoSeiData, () => {
            marcarSemData('data', !resp.naoSeiData);
            rascunho.mudar({ outraData: false });
          })}
        </View>
        {outraData ? <View style={estilos.camposDaData}>{campoDeData('data', rotulo)}</View> : null}
      </>
    );
  }

  function escolha<T extends string>(
    rotulo: string,
    opcoes: readonly { valor: T; rotulo: string }[],
    valor: T | null,
    aoEscolher: (v: T) => void
  ) {
    return <Escolhas rotulo={rotulo} opcoes={opcoes} valor={valor ?? ''} aoEscolher={aoEscolher} />;
  }

  function resposta(p: PerguntaSaude) {
    const texto = textoDaPerguntaSaude(p, tipo, resp);
    if (DE_TEXTO.includes(p)) {
      const campo = p as 'nome';
      return campoDeTexto(p, resp[campo] ?? '', (v) => mudar({ [campo]: v }), texto);
    }
    switch (p) {
      case 'data':
        if (tipo === 'vacina') return diaDaDose(texto);
        return (
          <>
            {campoDeData('data', texto)}
            <Caixinha style={estilos.caixinha} marcada={resp.naoSeiData} aoMudar={(m) => marcarSemData('data', m)} rotulo="Não sei a data" />
          </>
        );
      case 'fim':
        return campoDeData('fim', texto);
      case 'proxima':
        return (
          <>
            {campoDeData('proxima', 'Próxima data no papel')}
            <Caixinha
              style={estilos.caixinha}
              marcada={resp.proximaNaoSeAplica}
              aoMudar={(m) => marcarSemData('proxima', m)}
              rotulo="Não tem próxima data no papel"
            />
          </>
        );
      case 'categoria':
        return escolha(texto, CATEGORIAS, resp.categoria, (categoria) => mudar({ categoria }));
      case 'situacao':
        return escolha(texto, SITUACOES, resp.situacao, (situacao) => mudar({ situacao }));
      case 'reacaoDe':
        return escolha(texto, TIPOS_DE_REACAO, resp.reacaoDe, (reacaoDe) => mudar({ reacaoDe }));
      case 'toma':
        return escolha(texto, TOMA_OU_PAROU, resp.toma, (toma) => mudar({ toma }));
      case 'efeito':
        return escolha(texto, EFEITOS, resp.efeito, (efeito) => mudar({ efeito }));
      case 'motivo':
        return (
          <>
            {escolha(texto, PORQUES, resp.parouPorque, (parouPorque) => mudar({ parouPorque }))}
            {resp.parouPorque === 'outro' ? (
              <View style={estilos.complemento}>
                <Text style={estilos.rotulo}>Qual, se quiser</Text>
                {campoDeTexto('motivo', resp.parouOutro ?? '', (parouOutro) => mudar({ parouOutro }), 'Qual motivo')}
              </View>
            ) : null}
          </>
        );
      case 'dose':
        return (
          <>
            {escolha(
              texto,
              [...DOSES, OUTRA_DOSE].map((d) => ({ valor: d, rotulo: d })),
              outraDose ? OUTRA_DOSE : resp.dose,
              (dose) => {
                rascunho.mudar({ outraDose: dose === OUTRA_DOSE });
                mudar({ dose: dose === OUTRA_DOSE ? null : dose });
              }
            )}
            {outraDose ? (
              <View style={estilos.complemento}>
                <Text style={estilos.rotulo}>Como está no papel</Text>
                {campoDeTexto('dose', resp.dose ?? '', (dose) => mudar({ dose }), 'Dose, como está no papel')}
              </View>
            ) : null}
          </>
        );
      default:
        return (
          <>
            <Caixinha marcada={resp.continuo} aoMudar={(continuo) => mudar({ continuo })} rotulo="Uso contínuo" />
            <Caixinha marcada={resp.forte} aoMudar={(forte) => mudar({ forte })} rotulo="Efeito mais forte" />
          </>
        );
    }
  }

  function perguntaAberta(p: PerguntaSaude) {
    const uma = estado.tela.qual === 'uma';
    // Com a fila na tela, "só o ano já serve" só vale nos campos.
    const ajuda = p === 'data' && tipo === 'vacina' && !outraData ? null : ajudaDaPerguntaSaude(p, tipo);
    return (
      <>
        <CabecalhoDaPergunta
          pergunta={textoDaPerguntaSaude(p, tipo, resp)}
          progresso={emQualPergunta(perguntas, estado.tela)}
          aoPular={
            podePular(perguntas, estado.tela, saudeOpcional(p), saudeEmBranco(p, rascunho.estado))
              ? () => irPara(pular(perguntas, estado))
              : undefined
          }
        />
        {resposta(p)}
        {ajuda ? <Text style={estilos.ajuda}>{semViuva(ajuda)}</Text> : null}
        <RodapeDaPergunta
          rotulo={uma || ehUltima(perguntas, estado.tela) ? 'Salvar' : 'Continuar'}
          aoContinuar={aoContinuar}
          ocupado={fase !== 'respondendo'}
          aviso={estado.faltou ? oQueFalta(p, rascunho.estado) : null}
          volta={podeVoltar(estado.tela) ? { rotulo: uma ? 'Cancelar' : 'Pergunta anterior', aoTocar: aoVoltar } : undefined}
          computador={computador}
        />
      </>
    );
  }

  const nomeDaTela = TITULO_DO_REGISTRO[tipo];
  return (
    <ScrollView ref={rolagem} style={estilos.container} contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
      <FormularioEmCartao
        titulo={criando ? nomeDaTela.novo : (guardado?.nome ?? nomeDaTela.um)}
        frase={pessoa.nome}
        alto={criando && emQualPergunta(perguntas, estado.tela)?.numero === 1}
        cena={pessoa.perfil === 'pet' ? 'bicho' : 'sentada'}
        arte={criando ? undefined : (altura) => <Desenho nome={tipo === 'vacina' ? 'carimbo' : 'estetoscopio'} tamanho={altura - 16} corpo />}
      >
        {pergunta ? (
          perguntaAberta(pergunta)
        ) : guardado ? (
          <>
            <Text style={estilos.subtitulo}>{semViuva('Toque numa resposta pra mudar só ela.')}</Text>
            {salvo ? (
              <Text style={estilos.salvo} accessibilityLiveRegion="polite">
                Salvo.
              </Text>
            ) : null}
            <View style={estilos.lista}>
              <Grupo>
                {perguntas.map((p, i) => (
                  <Linha
                    key={p}
                    primeira={i === 0}
                    titulo={rotuloDaPerguntaSaude(p, tipo)}
                    frase={respostaDaSaude(p, guardado)}
                    aoTocar={() => rascunho.mudar({ ...doGuardado(guardado), salvo: false, estado: abrir(p) })}
                  />
                ))}
              </Grupo>
            </View>
            {tipo === 'vacina' ? (
              <Text style={estilos.ajuda}>
                {ORIGEM[guardado.origem]}.{guardado.linhaOriginal ? ` No papel: "${guardado.linhaOriginal}"` : ''}
              </Text>
            ) : null}
            <View style={estilos.lista}>
              <Grupo>
                <Linha
                  primeira
                  titulo={guardado.arquivadoEm ? 'Tirar do arquivo' : 'Arquivar'}
                  frase={guardado.arquivadoEm ? 'Volta pra lista' : 'Sai da lista e do aviso, sem apagar'}
                  aoTocar={arquivar}
                  indicador="nenhum"
                />
                <Linha perigo titulo="Apagar" frase="Não dá pra desfazer" aoTocar={apagarConfirmando} indicador="nenhum" />
              </Grupo>
            </View>
          </>
        ) : null}
        <EspacoDaBarra />
      </FormularioEmCartao>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { flexGrow: 1 },
  subtitulo: { fontSize: 15, lineHeight: 21, color: cor.tinta2, fontFamily: fonte.regular, marginTop: 6 },
  salvo: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 12 },
  // O grupo da lista já tem a borda de 24 dele.
  lista: { marginHorizontal: -24, marginTop: 16 },
  caixinha: { marginTop: 10 },
  saidas: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 },
  saida: { paddingHorizontal: 20 },
  saidaAtiva: { backgroundColor: cor.blocoClaro },
  saidaAtivaTexto: { color: cor.noEscuro },
  camposDaData: { marginTop: 16 },
  limpar: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  limparTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
  complemento: { marginTop: 20, gap: 8 },
  rotulo: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  ajuda: { fontSize: 13, color: cor.fraco, fontFamily: fonte.regular, marginTop: 10, lineHeight: 18 },
  input: campoDeTexto,
  inputDeLinhas: { minHeight: 88, textAlignVertical: 'top' },
});

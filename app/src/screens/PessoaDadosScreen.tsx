// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Perfil } from '../types/modelo';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { TAMANHO_MAXIMO_BYTES } from '../db/documentos';
import { atualizarAvisos } from '../avisos';
import { listarPessoas, PessoaGuardada, salvarPessoa, trocarFoto } from '../db/pessoas';
import { Avatar } from '../components/Avatar';
import { CampoData } from '../components/CampoData';
import { Escolhas } from '../components/Escolhas';
import { Grupo, Linha } from '../components/Lista';
import { FormularioEmCartao } from '../components/FormularioEmCartao';
import { CabecalhoDaPergunta, RodapeDaPergunta } from '../components/PerguntaPorVez';
import { TelaErro } from '../components/TelaErro';
import { alerta } from '../logic/alerta';
import { bytesParaBase64 } from '../logic/base64';
import { ArquivoEscolhido, escolherArquivosDeDocumento, podeTirarFoto } from '../logic/escolherArquivo';
import { prepararFotoDoPerfil } from '../logic/fotoDoPerfil';
import {
  ESPECIES,
  parentescoNaTela,
  perfisQuePodem,
  perguntasDaPessoa,
  pessoaOpcional,
  ROTULO_PESSOA,
  textoDaPerguntaPessoa,
  type PerguntaPessoa,
} from '../logic/pessoas';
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
import { dataBr } from '../logic/validadeDocumento';
import { useComputador } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import {
  botaoNeutro,
  botaoNeutroApertado,
  botaoNeutroTexto,
  botaoNoComputador,
  campoNoComputador,
  cor,
  fonte,
  campoDeTexto,
} from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'PessoaDados'>;

type Respostas = {
  perfil: Perfil | '';
  parentesco: string;
  nome: string;
  // Cachorro, Gato ou, em "Outro bicho", o que a pessoa escrever.
  especie: string;
  outroBicho: boolean;
  nascimento: string | null;
  // Nula: fica a que está guardada (ou nenhuma). 'tirar': sai.
  foto: ArquivoEscolhido | 'tirar' | null;
};
const EM_BRANCO: Respostas = { perfil: '', parentesco: '', nome: '', especie: '', outroBicho: false, nascimento: null, foto: null };
const OUTRO_BICHO = ESPECIES[2];
const daPessoa = (p: PessoaGuardada): Respostas => ({
  perfil: p.perfil,
  parentesco: p.parentesco ?? '',
  nome: p.nome,
  especie: p.especie ?? '',
  outroBicho: Boolean(p.especie) && p.especie !== ESPECIES[0] && p.especie !== ESPECIES[1],
  nascimento: p.nascimento,
  foto: null,
});

// Quem é a pessoa ou o pet (24/12/2026): uma pergunta por vez no perfil novo e a
// lista das respostas no que já existe, como em Documento. Nunca pede CPF, nem
// dado de saúde: só o que o perfil usa. Nada é gravado até o Salvar.
export function PessoaDadosScreen({ route, navigation }: Props) {
  const id = route.params?.id;
  const criando = !id;
  const computador = useComputador();
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [comCamera] = useState(podeTirarFoto);
  const [pessoas, setPessoas] = useState<PessoaGuardada[] | null>(null);
  const [resp, setResp] = useState<Respostas>(EM_BRANCO);
  const [dataOk, setDataOk] = useState(true);
  const [estado, setEstado] = useState<Estado<PerguntaPessoa>>(() => (criando ? naPrimeiraPergunta() : nasRespostas()));
  const [salvando, setSalvando] = useState(false);
  const [salvo, setSalvo] = useState(false);
  const [erro, setErro] = useState(false);
  const guardada = pessoas?.find((p) => p.id === id);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const todas = await listarPessoas();
      const esta = todas.find((p) => p.id === id);
      if (id && !esta) return navigation.goBack();
      setPessoas(todas);
      if (esta) setResp(daPessoa(esta));
    } catch {
      setErro(true);
    }
  }, [id, navigation]);

  useEffect(() => {
    setEstado(id ? nasRespostas() : naPrimeiraPergunta());
    setSalvo(false);
    setDataOk(true);
    if (!id) setResp(EM_BRANCO);
    carregar();
  }, [id, carregar]);

  const chaveDaTela = JSON.stringify(estado.tela);
  useEffect(() => {
    rolagem.current?.scrollTo({ y: 0, animated: false });
  }, [chaveDaTela]);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!pessoas) return <View style={estilos.container} />;

  const perguntas = perguntasDaPessoa(resp.perfil, criando);
  const pergunta = perguntaNaTela(perguntas, estado.tela);

  function mudar(parte: Partial<Respostas>) {
    setResp((r) => ({ ...r, ...parte }));
    setEstado(respondeu);
  }

  function irPara(novo: Estado<PerguntaPessoa>) {
    if (novo.tela !== estado.tela) setDataOk(true);
    setEstado(novo);
  }

  function emBranco(p: PerguntaPessoa): boolean {
    if (p === 'especie') return !resp.especie.trim() && !resp.outroBicho;
    if (p === 'nascimento') return resp.nascimento === null && dataOk;
    if (p === 'foto') return !resp.foto;
    return false;
  }

  async function escolherFoto(camera: boolean) {
    try {
      const [escolhida] = await escolherArquivosDeDocumento({ camera, soUmaFoto: true });
      if (!escolhida) return;
      if (!escolhida.mime.startsWith('image/')) throw new Error('não é foto');
      const foto = await prepararFotoDoPerfil(escolhida);
      if (foto.bytes.length > TAMANHO_MAXIMO_BYTES) throw new Error('grande demais');
      mudar({ foto });
    } catch {
      alerta('Não deu pra usar essa foto', 'Tente outra, em JPG ou PNG.');
    }
  }

  async function salvar() {
    setSalvando(true);
    try {
      const novoId = await salvarPessoa({
        id,
        perfil: resp.perfil as Perfil,
        nome: resp.nome,
        parentesco: resp.parentesco,
        especie: resp.outroBicho && !resp.especie.trim() ? OUTRO_BICHO : resp.especie,
        nascimento: resp.nascimento,
      });
      if (resp.foto) await trocarFoto(novoId, resp.foto === 'tirar' ? null : resp.foto);
      // A idade e a espécie decidem o aviso de campanha (parte 161).
      await atualizarAvisos();
      if (criando) {
        if (route.params?.voltar) navigation.goBack();
        else navigation.replace('Pessoa', { id: novoId });
        return;
      }
      await carregar();
      irPara(nasRespostas());
      setSalvo(true);
    } catch (e) {
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
    }
    setSalvando(false);
  }

  async function aoContinuar() {
    if (salvando || !pergunta) return;
    const completa =
      pergunta === 'quem' ? Boolean(resp.perfil) : pergunta === 'nome' ? Boolean(resp.nome.trim()) : pergunta === 'nascimento' ? dataOk : true;
    const passo = continuar(perguntas, estado, completa);
    if (passo.salvar) await salvar();
    else irPara(passo.estado);
  }

  // Cancelar numa pergunta aberta da lista: o rascunho volta ao que está guardado.
  function aoVoltar() {
    if (estado.tela.qual === 'uma' && guardada) setResp(daPessoa(guardada));
    irPara(voltar(estado));
  }

  function respostaNaLista(p: PerguntaPessoa): string {
    if (p === 'quem') return parentescoNaTela({ ...guardada!, especie: null });
    if (p === 'nome') return guardada!.nome;
    if (p === 'especie') return guardada!.especie ?? 'Sem dizer';
    if (p === 'nascimento') return guardada!.nascimento ? dataBr(guardada!.nascimento) : 'Sem data';
    return guardada!.fotoId ? 'Com foto' : 'Sem foto';
  }

  function campo(valor: string, aoMudar: (v: string) => void, rotulo: string, exemplo: string) {
    return (
      <TextInput
        style={[estilos.input, computador && campoNoComputador]}
        value={valor}
        onChangeText={aoMudar}
        placeholder={exemplo}
        placeholderTextColor={cor.fraco}
        accessibilityLabel={rotulo}
      />
    );
  }

  function resposta(p: PerguntaPessoa) {
    if (p === 'quem') {
      const escreve = resp.perfil && resp.perfil !== 'titular' && resp.perfil !== 'pet';
      return (
        <>
          <Escolhas
            rotulo="Quem é"
            opcoes={perfisQuePodem(pessoas!, id)}
            valor={resp.perfil}
            aoEscolher={(perfil) => mudar({ perfil })}
          />
          {escreve ? (
            <View style={estilos.complemento}>
              <Text style={estilos.rotulo}>Do seu jeito, se quiser</Text>
              {campo(resp.parentesco, (parentesco) => mudar({ parentesco }), 'Parentesco, do seu jeito', 'Ex.: sobrinha, madrinha')}
            </View>
          ) : null}
        </>
      );
    }
    if (p === 'nome') {
      return campo(resp.nome, (nome) => mudar({ nome }), 'Nome', 'Como você chama');
    }
    if (p === 'especie') {
      return (
        <>
          <Escolhas
            rotulo="Que bicho é"
            opcoes={ESPECIES.map((e) => ({ valor: e, rotulo: e }))}
            valor={resp.outroBicho ? OUTRO_BICHO : (resp.especie as (typeof ESPECIES)[number] | '')}
            aoEscolher={(e) => mudar(e === OUTRO_BICHO ? { outroBicho: true, especie: '' } : { outroBicho: false, especie: e })}
          />
          {resp.outroBicho ? (
            <View style={estilos.complemento}>
              <Text style={estilos.rotulo}>Qual, se quiser</Text>
              {campo(resp.especie, (especie) => mudar({ especie }), 'Qual bicho', 'Ex.: coelho, papagaio')}
            </View>
          ) : null}
        </>
      );
    }
    if (p === 'nascimento') {
      return (
        <>
          <View style={computador && campoNoComputador}>
            <CampoData
              valor={resp.nascimento}
              aoMudar={(nascimento) => mudar({ nascimento })}
              aoMudarValida={setDataOk}
              mostrarErro={estado.faltou}
              rotulo="Data de nascimento"
              textoVazio="Sem data"
              jaPassou
            />
          </View>
          <Text style={estilos.ajuda}>
            {semViuva(resp.perfil === 'pet' ? 'Se não souber o dia certo, pule.' : 'Serve pra mostrar a idade e os documentos de cada fase.')}
          </Text>
        </>
      );
    }
    const temFoto = resp.foto ? resp.foto !== 'tirar' : Boolean(guardada?.fotoId);
    return (
      <>
        {temFoto ? (
          <View style={estilos.previa}>
            {resp.foto && resp.foto !== 'tirar' ? <FotoEscolhida foto={resp.foto} /> : <Avatar pessoa={guardada!} tamanho={104} />}
          </View>
        ) : null}
        <View style={estilos.botoesDaFoto}>
          {comCamera ? botaoDaFoto('Tirar foto', () => escolherFoto(true)) : null}
          {botaoDaFoto(temFoto ? 'Trocar a foto' : 'Escolher foto', () => escolherFoto(false))}
        </View>
        {temFoto ? (
          <Pressable
            accessibilityRole="button"
            style={estilos.tirar}
            onPress={() => mudar({ foto: guardada?.fotoId ? 'tirar' : null })}
          >
            <Text style={estilos.tirarTexto}>Ficar sem foto</Text>
          </Pressable>
        ) : null}
      </>
    );
  }

  function botaoDaFoto(rotulo: string, aoTocar: () => void) {
    return (
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [botaoNeutro, computador ? botaoNoComputador : estilos.botaoDaFoto, pressed && botaoNeutroApertado]}
        onPress={aoTocar}
      >
        <Text style={botaoNeutroTexto}>{rotulo}</Text>
      </Pressable>
    );
  }

  function perguntaAberta(p: PerguntaPessoa) {
    const aviso = !estado.faltou
      ? null
      : p === 'quem'
        ? 'Escolha uma das opções.'
        : p === 'nome'
          ? 'Escreva o nome.'
          : 'Confira a data, ou toque em "Tirar a data".';
    const uma = estado.tela.qual === 'uma';
    return (
      <>
        <CabecalhoDaPergunta
          pergunta={textoDaPerguntaPessoa(p, resp.perfil)}
          progresso={emQualPergunta(perguntas, estado.tela)}
          aoPular={
            podePular(perguntas, estado.tela, pessoaOpcional(p), emBranco(p)) ? () => irPara(pular(perguntas, estado)) : undefined
          }
        />
        {resposta(p)}
        <RodapeDaPergunta
          rotulo={uma || ehUltima(perguntas, estado.tela) ? 'Salvar' : 'Continuar'}
          aoContinuar={aoContinuar}
          ocupado={salvando}
          aviso={aviso}
          volta={podeVoltar(estado.tela) ? { rotulo: uma ? 'Cancelar' : 'Pergunta anterior', aoTocar: aoVoltar } : undefined}
          computador={computador}
        />
      </>
    );
  }

  const primeira = criando && emQualPergunta(perguntas, estado.tela)?.numero === 1;
  return (
    <ScrollView ref={rolagem} style={estilos.container} contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
      <FormularioEmCartao
        titulo={criando ? 'Novo perfil' : 'Dados do perfil'}
        frase={primeira ? 'Pode ser gente ou bicho. Fica neste aparelho.' : undefined}
        alto={primeira}
        cena={resp.perfil === 'pet' ? 'bicho' : 'sentada'}
        arte={guardada ? (altura) => <Rosto pessoa={guardada} tamanho={altura - 18} /> : undefined}
      >
        {pergunta ? (
          perguntaAberta(pergunta)
        ) : guardada ? (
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
                    titulo={ROTULO_PESSOA[p]}
                    frase={respostaNaLista(p)}
                    aoTocar={() => {
                      setSalvo(false);
                      irPara(abrir(p));
                    }}
                  />
                ))}
              </Grupo>
            </View>
          </>
        ) : null}
        <EspacoDaBarra />
      </FormularioEmCartao>
    </ScrollView>
  );
}

// O rosto com a borda branca, como no topo do perfil.
function Rosto({ pessoa, tamanho }: { pessoa: PessoaGuardada; tamanho: number }) {
  return (
    <View style={estilos.moldura}>
      <Avatar pessoa={pessoa} tamanho={tamanho} />
    </View>
  );
}

// A foto recém-escolhida, antes de ir pro banco.
function FotoEscolhida({ foto }: { foto: ArquivoEscolhido }) {
  const [uri, setUri] = useState<string | null>(null);
  useEffect(() => {
    if (Platform.OS !== 'web') {
      setUri(`data:${foto.mime};base64,${bytesParaBase64(foto.bytes)}`);
      return;
    }
    const url = URL.createObjectURL(new Blob([foto.bytes as BlobPart], { type: foto.mime }));
    setUri(url);
    return () => URL.revokeObjectURL(url);
  }, [foto]);
  return uri ? (
    <Image accessibilityLabel="Foto escolhida" source={{ uri }} style={estilos.foto} resizeMode="cover" />
  ) : (
    <View style={estilos.foto} />
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { flexGrow: 1 },
  moldura: { padding: 4, borderRadius: 999, backgroundColor: cor.papel },
  subtitulo: { fontSize: 15, lineHeight: 21, color: cor.tinta2, fontFamily: fonte.regular, marginTop: 6 },
  salvo: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 12 },
  // O grupo da lista já tem a borda de 24 dele.
  lista: { marginHorizontal: -24, marginTop: 16 },
  complemento: { marginTop: 20, gap: 8 },
  rotulo: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  ajuda: { fontSize: 13, color: cor.fraco, marginTop: 8, lineHeight: 18 },
  input: campoDeTexto,
  previa: { marginBottom: 16 },
  foto: { width: 104, height: 104, borderRadius: 52, backgroundColor: cor.noClaro },
  botoesDaFoto: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  botaoDaFoto: { flexGrow: 1, flexBasis: 140, paddingHorizontal: 12 },
  tirar: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', marginTop: 4 },
  tirarTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
});

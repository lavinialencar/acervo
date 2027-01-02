// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  anexarArquivo,
  apagarDocumento,
  buscarDocumento,
  removerArquivo,
  salvarDocumento,
} from '../db/documentos';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { CapaDoDocumento } from '../components/CapaDoDocumento';
import { CartaoEmCriacao } from '../components/CartaoEmCriacao';
import { ehFotoQueAbre, FotoEmTelaCheia } from '../components/FotoEmTelaCheia';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { ehPdf, paginasDaCarteira, temDuasFaces, type Face } from '../logic/carteira';
import { corDoDocumento } from '../logic/cores';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../logic/blocos';
import { DA_CASA, donoDe } from '../logic/pessoas';
import { Caderneta } from '../components/Caderneta';
import { QuadrosDePessoa } from '../components/QuadrosDePessoa';
import { QuadrosDeTipo } from '../components/QuadrosDeTipo';
import { CampoData } from '../components/CampoData';
import { CabecalhoDaPergunta, RodapeDaPergunta } from '../components/PerguntaPorVez';
import { Grupo, LinhaDeResposta } from '../components/Lista';
import { ArquivosDoDocumento, escolherArquivos, rotuloDaPagina, type ArquivoNaTela } from '../components/ArquivosDoDocumento';
import { Grade } from '../components/Bloco';
import { IconeMais } from '../components/Icones';
import { oQueFaltaNoDocumento, type Falta } from '../logic/documentoAberto';
import { TelaErro } from '../components/TelaErro';
import { RootStackParamList } from '../navigation/types';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { alerta } from '../logic/alerta';
import { validadeNoCartao } from '../logic/validadeDocumento';
import { semViuva } from '../logic/texto';
import { donoDoTipo, tiposPraEscolher } from '../logic/tiposDeDocumento';
import { familiaDoDocumento } from '../logic/familiaDocumento';
import { ehLista } from '../logic/computador';
import {
  abrir,
  comUmaResposta,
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
import {
  documentoOpcional,
  nomeDoDocumento,
  perguntasDoDocumento,
  ROTULO_DOCUMENTO,
  TEXTO_DA_PERGUNTA_DOCUMENTO,
  type PerguntaDocumento,
} from '../logic/formularios';
import { useComputador, useNoPainel, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import {
  botaoApertado,
  botaoNoComputador,
  botaoPadrao,
  botaoPadraoTexto,
  campoNoComputador,
  cor,
  fonte,
  raio,
  tituloDeTela,
  campoDeTexto,
} from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Documento'>;

type Respostas = {
  tipo: string;
  dono: string | null;
  numero: string;
  nome: string;
  validade: string | null;
  observacao: string;
};
const EM_BRANCO: Respostas = {
  tipo: '',
  dono: null,
  numero: '',
  nome: '',
  validade: null,
  observacao: '',
};

const AVISO_TIPO = 'Falta dizer qual documento é: escolha um tipo na lista lá em cima. Se não estiver lá, use "Outro".';
const AVISO_VALIDADE = 'Confira a validade: preencha dia, mês e ano com uma data que existe, ou toque em "Tirar a data".';

// Guardar ou editar um documento (29/11/2026). Desde 21/12/2026 (revisão de
// design, item 1, regra 6 da dona), uma pergunta por vez, no ritmo do Marcar
// evento: o tipo, a validade, o arquivo e, no fim, o nome e a observação, que
// são opcionais. Escolher o tipo ou terminar a data não avança sozinho.
// Nada é gravado até o Salvar da última pergunta: sair pela seta do alto não
// deixa documento pela metade nem arquivo solto.
// Documento já guardado abre com a capa (parte 154) e a lista das respostas; tocar numa abre só
// aquela pergunta, e o Salvar dela grava só aquela resposta.
export function DocumentoScreen({ route, navigation }: Props) {
  const idInicial = route.params?.id;
  const criando = !idInicial;
  // Vindo do perfil (documento essencial que falta), o tipo e o dono já estão
  // respondidos.
  const { donoId: donoInicial, tipo: tipoInicial, tipos: daPasta } = route.params ?? {};
  const [todosOsTipos, setTodosOsTipos] = useState(false);
  const emBrancoAqui = useMemo<Respostas>(
    () => ({ ...EM_BRANCO, dono: donoInicial ?? null, tipo: tipoInicial ?? '', nome: tipoInicial ?? '' }),
    [donoInicial, tipoInicial]
  );
  const noPainel = useNoPainel();
  const computador = useComputador();
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [carregado, setCarregado] = useState(false);
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  const [erro, setErro] = useState(false);
  // O que está na tela agora (o rascunho) e o que está no banco.
  const [resp, setResp] = useState<Respostas>(emBrancoAqui);
  const [guardadas, setGuardadas] = useState<Respostas>(emBrancoAqui);
  const [arquivos, setArquivos] = useState<ArquivoNaTela[]>([]);
  const [arquivosGuardados, setArquivosGuardados] = useState<ArquivoNaTela[]>([]);
  const [removidos, setRemovidos] = useState<string[]>([]);
  // No navegador a validade é digitada em três campos; pela metade, não segue.
  const [validadeOk, setValidadeOk] = useState(true);
  const [estado, setEstado] = useState<Estado<PerguntaDocumento>>(() => (criando ? naPrimeiraPergunta() : nasRespostas()));
  const [salvando, setSalvando] = useState(false);
  const [salvo, setSalvo] = useState(false);
  const [telaCheia, setTelaCheia] = useState(false);

  // Com uma pergunta aberta, reler o banco não mexe no que está sendo respondido.
  const respondendo = useRef(false);
  respondendo.current = estado.tela.qual === 'uma';

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      setPessoas(await listarPessoas());
      if (!idInicial) {
        setCarregado(true);
        return;
      }
      const doc = await buscarDocumento(idInicial);
      if (!doc) {
        navigation.goBack();
        return;
      }
      const r: Respostas = {
        tipo: doc.tipoDocumento,
        dono: doc.donoId ?? null,
        numero: doc.numero ?? '',
        nome: doc.nome,
        validade: doc.validade ?? null,
        observacao: doc.observacao ?? '',
      };
      setGuardadas(r);
      setArquivosGuardados(doc.arquivos);
      if (!respondendo.current) {
        setResp(r);
        setArquivos(doc.arquivos);
        setRemovidos([]);
      }
      setCarregado(true);
    } catch {
      setErro(true);
    }
  }, [idInicial, navigation]);

  // Lê de novo ao voltar pra cá: a renovação (parte 170) troca a validade em outra aba, e salvar outra resposta com a data
  // velha na memória poria ela de volta.
  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );
  useRecarregarAoMudar(carregar);

  // Outro documento aberto na mesma tela (no computador): começa da lista das
  // respostas dele, ou das perguntas em branco no documento novo.
  useEffect(() => {
    setEstado(idInicial ? nasRespostas() : naPrimeiraPergunta());
    setSalvo(false);
    setValidadeOk(true);
    if (!idInicial) {
      setResp(emBrancoAqui);
      setGuardadas(emBrancoAqui);
      setArquivos([]);
      setArquivosGuardados([]);
      setRemovidos([]);
      setTodosOsTipos(false);
    }
  }, [idInicial, emBrancoAqui, daPasta]);

  const perguntas = perguntasDoDocumento({ tipo: resp.tipo, temPessoas: pessoas.length > 0, criando });
  // Tipo e dono vindos do perfil: abre na primeira pergunta sem resposta. Pra
  // conferir as duas primeiras, "Pergunta anterior".
  useEffect(() => {
    if (!carregado || !criando || !tipoInicial || !donoInicial) return;
    const primeira = perguntas.findIndex((p) => p !== 'tipo' && p !== 'dono');
    setEstado({ tela: { qual: 'pergunta', indice: primeira }, faltou: false });
    // Só ao abrir: depois, quem anda é a pessoa.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carregado, criando, tipoInicial, donoInicial]);

  // Pergunta nova começa do alto da tela. Só quando a tela muda: responder
  // ou ver o aviso não mexe na rolagem.
  const chaveDaTela = JSON.stringify(estado.tela);
  useEffect(() => {
    rolagem.current?.scrollTo({ y: 0, animated: false });
  }, [chaveDaTela]);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!carregado) return <View style={estilos.container} />;

  const pergunta = perguntaNaTela(perguntas, estado.tela);

  // Muda de tela. A data pela metade some com a pergunta (os campos voltam
  // da validade guardada), então a trava dela sai junto.
  function irPara(novo: Estado<PerguntaDocumento>) {
    if (novo.tela !== estado.tela) setValidadeOk(true);
    setEstado(novo);
  }

  function escolherTipo(novo: string) {
    // No documento novo, o nome acompanha o tipo enquanto a pessoa não
    // escreveu outro. Editando, muda só o tipo.
    setResp((r) => {
      const nomeSegue = criando && (!r.nome.trim() || r.nome === r.tipo);
      return {
        ...r,
        tipo: novo,
        nome: nomeSegue ? (novo !== 'Outro' ? novo : '') : r.nome,
        dono: criando ? donoDoTipo(pessoas, novo, r.dono) : r.dono,
      };
    });
    setEstado(respondeu);
  }

  function emBranco(p: PerguntaDocumento): boolean {
    if (p === 'tipo') return !resp.tipo;
    if (p === 'dono') return false;
    if (p === 'numero') return !resp.numero.trim();
    if (p === 'validade') return resp.validade === null && validadeOk;
    if (p === 'arquivo') return arquivos.length === 0;
    if (p === 'nome') return !resp.nome.trim();
    return !resp.observacao.trim();
  }

  function tirar(a: ArquivoNaTela) {
    setArquivos((lista) => lista.filter((x) => x.id !== a.id));
    if (!a.novo) setRemovidos((r) => [...r, a.id]);
  }

  async function gravarArquivos(id: string) {
    for (const arquivoId of removidos) await removerArquivo(arquivoId);
    for (const a of arquivos) {
      if (a.novo) await anexarArquivo(id, { nome: a.nome, mime: a.mime, bytes: a.bytes });
    }
  }

  // Salvar da última pergunta do documento novo: grava tudo de uma vez.
  async function salvarNovo() {
    setSalvando(true);
    try {
      const id = await salvarDocumento({
        nome: nomeDoDocumento(resp.nome, resp.tipo),
        tipoDocumento: resp.tipo,
        validade: resp.validade,
        observacao: resp.observacao,
        numero: resp.numero,
        donoId: resp.dono,
      });
      await gravarArquivos(id);
      // Permissão de aviso só quando nasce uma data pra avisar.
      if (resp.validade) await pedirPermissaoAvisos();
      await atualizarAvisos();
      // No computador, aberto da lista de documentos, o documento salvo continua
      // aberto à direita (e marcado na lista); voltar abriria o primeiro da lista.
      const pilha = navigation.getState();
      const anterior = pilha.routes[pilha.index - 1]?.name;
      if (noPainel && anterior && ehLista(anterior)) navigation.replace('Documento', { id });
      else navigation.goBack();
    } catch (e) {
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
      setSalvando(false);
    }
  }

  // Salvar de uma pergunta aberta da lista: grava só aquela resposta.
  async function salvarUma(chave: PerguntaDocumento) {
    setSalvando(true);
    try {
      if (chave === 'arquivo') {
        await gravarArquivos(idInicial!);
      } else {
        const dados = comUmaResposta(guardadas, resp, chave);
        await salvarDocumento({
          id: idInicial,
          nome: nomeDoDocumento(dados.nome, dados.tipo),
          tipoDocumento: dados.tipo,
          validade: dados.validade,
          observacao: dados.observacao,
          numero: dados.numero,
          donoId: dados.dono,
        });
        if (chave === 'validade' && dados.validade) await pedirPermissaoAvisos();
      }
      await atualizarAvisos();
      await carregar();
      irPara(nasRespostas());
      setSalvo(true);
    } catch (e) {
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
    } finally {
      setSalvando(false);
    }
  }

  async function aoContinuar() {
    if (salvando || !pergunta) return;
    const completa = pergunta === 'tipo' ? Boolean(resp.tipo) : pergunta === 'validade' ? validadeOk : true;
    const passo = continuar(perguntas, estado, completa);
    if (!passo.salvar) {
      irPara(passo.estado);
      return;
    }
    if (criando) await salvarNovo();
    else await salvarUma(pergunta);
  }

  function desfazerRascunho() {
    setResp(guardadas);
    setArquivos(arquivosGuardados);
    setRemovidos([]);
  }

  // Pergunta anterior, ou Cancelar na pergunta aberta da lista (o rascunho
  // volta ao que está guardado).
  function aoVoltar() {
    if (estado.tela.qual === 'uma') desfazerRascunho();
    irPara(voltar(estado));
  }

  function abrirResposta(chave: PerguntaDocumento) {
    desfazerRascunho();
    setSalvo(false);
    irPara(abrir(chave));
  }

  function apagarConfirmando() {
    alerta('Apagar este documento?', 'A foto, o PDF e o aviso de validade saem junto. Não dá pra desfazer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: async () => {
          await apagarDocumento(idInicial!);
          await atualizarAvisos();
          navigation.goBack();
        },
      },
    ]);
  }

  function respostaNaLista(p: PerguntaDocumento): string {
    if (p === 'tipo') return guardadas.tipo;
    if (p === 'dono') return donoDe(pessoas, guardadas.dono)?.nome ?? DA_CASA;
    if (p === 'numero') return guardadas.numero.trim() || 'Sem número';
    if (p === 'validade') return validadeNoCartao(guardadas.validade);
    if (p === 'arquivo') {
      const qtd = arquivosGuardados.length;
      return qtd === 0 ? 'Nenhum arquivo' : qtd === 1 ? '1 arquivo' : `${qtd} arquivos`;
    }
    if (p === 'nome') return guardadas.nome;
    return guardadas.observacao.trim() || 'Sem observação';
  }

  // Do + da página vazia direto pra escolha da foto; a pergunta do arquivo fica embaixo, com ela na página e o Salvar.
  async function guardarFace(face?: Face) {
    abrirResposta('arquivo');
    setArquivos(await escolherArquivos(guardadas.tipo, arquivosGuardados, { camera: false, face }));
  }

  const blocoQueFalta = (chave: string, nome: string, rotulo: string, aoTocar: () => void) => (
    <Pressable
      key={chave}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      style={({ pressed }) => [estilos.blocoQueFalta, pressed && estilos.apertado]}
      onPress={aoTocar}
    >
      <Text style={estilos.nomeQueFalta}>{nome}</Text>
      <View style={estilos.mais}>
        <IconeMais corTraco={cor.noEscuro} tamanho={20} />
      </View>
    </Pressable>
  );

  function respostas() {
    const falta = oQueFaltaNoDocumento(guardadas, arquivosGuardados.length);
    const aberta = falta.includes('arquivo') && temDuasFaces(guardadas.tipo);
    const emBlocos = falta.filter((f) => !(aberta && f === 'arquivo'));
    // Com frente e verso, a foto cheia segue a ordem da caderneta e diz qual é.
    const duasFaces = temDuasFaces(guardadas.tipo) && arquivosGuardados.filter((a) => !ehPdf(a)).length > 1;
    const fotos = (duasFaces ? paginasDaCarteira(arquivosGuardados).flatMap(({ nome, arquivo }) => (arquivo ? [{ ...arquivo, face: nome }] : [])) : arquivosGuardados).filter(ehFotoQueAbre);
    return (
      <>
        {fotos.length > 0 ? (
          <>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [botaoPadrao, estilos.telaCheia, computador && botaoNoComputador, pressed && botaoApertado]}
              onPress={() => setTelaCheia(true)}
            >
              <Text style={botaoPadraoTexto}>{fotos.length > 1 ? `Ver as ${fotos.length} fotos` : 'Ver a foto'}</Text>
            </Pressable>
            <FotoEmTelaCheia
              visivel={telaCheia}
              nome={guardadas.nome}
              fotos={fotos}
              numero={guardadas.numero.trim()}
              identifica={['identidade', 'transito', 'viagem'].includes(familiaDoDocumento(guardadas.tipo)) && !guardadas.tipo.includes('CRLV')}
              aoFechar={() => setTelaCheia(false)}
            />
          </>
        ) : null}
        {salvo ? (
          <Text style={estilos.salvo} accessibilityLiveRegion="polite">
            Salvo.
          </Text>
        ) : null}
        {falta.length > 0 ? (
          <View style={estilos.falta}>
            <Text style={estilos.faltaTitulo} accessibilityRole="header">
              Falta guardar
            </Text>
            {aberta ? (
              <Caderneta
                baixa
                fundo={corDoDocumento(guardadas.tipo)}
                paginas={paginasDaCarteira<ArquivoNaTela>([]).map(({ nome, face }) => ({
                  chave: nome,
                  nome,
                  foto: null,
                  rotulo: rotuloDaPagina(nome),
                  aoTocar: () => guardarFace(face),
                }))}
              />
            ) : null}
            {aberta || emBlocos.length > 0 ? (
              <Grade colunas={2} vao={10}>
                {/* A CNH digital vem em PDF, e as páginas de cima só aceitam foto. */}
                {aberta ? blocoQueFalta('pdf', 'Ou o PDF', 'Escolher o PDF do documento', () => guardarFace()) : null}
                {emBlocos.map((f) => blocoQueFalta(f, ROTULO_DOCUMENTO[f], `${ROTULO_DOCUMENTO[f]}, falta guardar`, () => abrirResposta(f)))}
              </Grade>
            ) : null}
          </View>
        ) : null}
        <View style={estilos.lista}>
          <Grupo>
            {perguntas
              .filter((p) => !falta.includes(p as Falta))
              .map((p, i) => (
                <LinhaDeResposta key={p} primeira={i === 0} rotulo={ROTULO_DOCUMENTO[p]} valor={respostaNaLista(p)} aoTocar={() => abrirResposta(p)} />
              ))}
          </Grupo>
        </View>
        <Pressable accessibilityRole="button" style={estilos.botaoApagar} onPress={apagarConfirmando}>
          <Text style={estilos.botaoApagarTexto}>Apagar documento</Text>
        </Pressable>
      </>
    );
  }

  function resposta(p: PerguntaDocumento) {
    if (p === 'tipo') {
      const escolhiveis = tiposPraEscolher(pessoas, donoInicial ?? (criando ? null : resp.dono), resp.tipo, todosOsTipos);
      return (
        <QuadrosDeTipo
          tipos={daPasta && !todosOsTipos ? daPasta : escolhiveis.tipos}
          valor={resp.tipo}
          aoEscolher={escolherTipo}
          aoVerTodos={(daPasta && !todosOsTipos) || escolhiveis.temMais ? () => setTodosOsTipos(true) : undefined}
        />
      );
    }
    if (p === 'dono') {
      return (
        <QuadrosDePessoa
          pessoas={pessoas}
          valor={donoDe(pessoas, resp.dono)?.id ?? null}
          aoEscolher={(dono) => {
            setResp((r) => ({ ...r, dono }));
            setEstado(respondeu);
          }}
        />
      );
    }
    if (p === 'numero') {
      return (
        <>
          <TextInput
            style={[estilos.input, computador && campoNoComputador]}
            value={resp.numero}
            onChangeText={(numero) => {
              setResp((r) => ({ ...r, numero }));
              setEstado(respondeu);
            }}
            placeholder="Como está no documento"
            placeholderTextColor={cor.fraco}
            autoCorrect={false}
            accessibilityLabel="Número do documento"
          />
          <Text style={estilos.ajuda}>{semViuva('Fica aqui pra ler ou copiar no balcão, mesmo sem internet.')}</Text>
        </>
      );
    }
    if (p === 'validade') {
      return (
        <>
          <View style={computador && campoNoComputador}>
            <CampoData
              valor={resp.validade}
              aoMudar={(v) => {
                setResp((r) => ({ ...r, validade: v }));
                // Mexeu na data depois do aviso: o aviso sai e o erro volta a
                // aparecer só com os três campos cheios.
                setEstado(respondeu);
              }}
              aoMudarValida={setValidadeOk}
              mostrarErro={estado.faltou}
              rotulo="Validade do documento"
              textoVazio="Sem validade"
            />
          </View>
          <Text style={estilos.ajuda}>
            {semViuva('Com a data, o documento entra na Central e o Acervo avisa 30 dias antes, 7 dias antes e no dia.')}
          </Text>
        </>
      );
    }
    if (p === 'arquivo') {
      return (
        <ArquivosDoDocumento tipo={resp.tipo} arquivos={arquivos} aoMudar={setArquivos} aoTirar={tirar} />
      );
    }
    if (p === 'nome') {
      return (
        <TextInput
          style={[estilos.input, computador && campoNoComputador]}
          value={resp.nome}
          onChangeText={(nome) => {
            setResp((r) => ({ ...r, nome }));
            setEstado(respondeu);
          }}
          placeholder="Ex.: CNH da Ana"
          placeholderTextColor={cor.fraco}
          accessibilityLabel="Nome do documento"
        />
      );
    }
    return (
      <TextInput
        style={[estilos.input, estilos.inputMultilinha, computador && campoNoComputador]}
        value={resp.observacao}
        onChangeText={(observacao) => {
          setResp((r) => ({ ...r, observacao }));
          setEstado(respondeu);
        }}
        placeholder="Onde está o original, protocolo de renovação..."
        placeholderTextColor={cor.fraco}
        multiline
        accessibilityLabel="Observação"
      />
    );
  }

  // O cartão do documento novo: nasce quando o tipo já está escolhido e a pessoa segue adiante.
  function cartaoEmCriacao(p: PerguntaDocumento) {
    if (!criando || p === 'tipo' || !resp.tipo) return null;
    const jaPassou = (q: PerguntaDocumento) => perguntas.indexOf(q) >= 0 && perguntas.indexOf(q) < perguntas.indexOf(p);
    const qtd = arquivos.length;
    return (
      <CartaoEmCriacao
        tipo={resp.tipo}
        nome={resp.nome}
        dono={p === 'dono' || jaPassou('dono') ? (donoDe(pessoas, resp.dono)?.nome ?? DA_CASA) : null}
        validade={resp.validade}
        semValidade={jaPassou('validade') && !resp.validade}
        detalhes={[resp.numero.trim() ? 'número anotado' : '', qtd === 0 ? '' : qtd === 1 ? '1 arquivo' : `${qtd} arquivos`].filter(Boolean)}
      />
    );
  }

  function perguntaAberta(p: PerguntaDocumento) {
    const aviso = !estado.faltou ? null : p === 'tipo' && !resp.tipo ? AVISO_TIPO : p === 'validade' && !validadeOk ? AVISO_VALIDADE : null;
    const salvaAgora = estado.tela.qual === 'uma' || ehUltima(perguntas, estado.tela);
    return (
      <>
        <CabecalhoDaPergunta
          pergunta={TEXTO_DA_PERGUNTA_DOCUMENTO[p]}
          progresso={emQualPergunta(perguntas, estado.tela)}
          aoPular={
            podePular(perguntas, estado.tela, documentoOpcional(p), emBranco(p))
              ? () => irPara(pular(perguntas, estado))
              : undefined
          }
        />
        {resposta(p)}
        <RodapeDaPergunta
          rotulo={salvaAgora ? 'Salvar' : 'Continuar'}
          aoContinuar={aoContinuar}
          ocupado={salvando}
          aviso={aviso}
          volta={
            podeVoltar(estado.tela)
              ? {
                  rotulo: estado.tela.qual === 'uma' ? 'Cancelar' : 'Pergunta anterior',
                  aoTocar: aoVoltar,
                }
              : undefined
          }
          computador={computador}
        />
      </>
    );
  }

  return (
    <ScrollView ref={rolagem} style={estilos.container} contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
      {/* Sem ponto, como os outros títulos de tela (auditoria de 21/12/2026,
          item 21). */}
      {pergunta ? (
        <Text style={estilos.titulo}>{criando ? 'Novo documento' : 'Editar documento'}</Text>
      ) : (
        <CapaDoDocumento tipo={guardadas.tipo} nome={guardadas.nome} dono={donoDe(pessoas, guardadas.dono)} validade={guardadas.validade} />
      )}
      {pergunta ? cartaoEmCriacao(pergunta) : null}
      {pergunta ? perguntaAberta(pergunta) : respostas()}
      <EspacoDaBarra />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 48 },
  titulo: tituloDeTela,
  salvo: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: fonte.semiNegrito,
    color: cor.tinta,
    marginTop: 12,
  },
  // O grupo da lista já tem a borda de 24 dele.
  telaCheia: { marginTop: 14 },
  lista: { marginHorizontal: -24, marginTop: 16 },
  ajuda: { fontSize: 13, color: cor.fraco, marginTop: 8, lineHeight: 18 },
  input: campoDeTexto,
  inputMultilinha: { minHeight: 72, textAlignVertical: 'top' },
  falta: { marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO, marginTop: 20, gap: 10 },
  faltaTitulo: { fontSize: 20, lineHeight: 25, fontFamily: fonte.titulo, letterSpacing: -0.35, color: cor.tinta, marginLeft: MARGEM_DO_TEXTO - MARGEM_DO_BLOCO },
  blocoQueFalta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    minHeight: 66,
    borderRadius: raio.blocoCor,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: cor.fracoMais,
    paddingLeft: 16,
    paddingRight: 11,
    paddingVertical: 10,
  },
  nomeQueFalta: { flexShrink: 1, fontSize: 16, lineHeight: 21, fontFamily: fonte.titulo, letterSpacing: -0.2, color: cor.tinta },
  mais: { width: 38, height: 38, borderRadius: 19, backgroundColor: cor.noClaro, alignItems: 'center', justifyContent: 'center' },
  apertado: { opacity: 0.85 },
  botaoApagar: { paddingVertical: 14, alignItems: 'center', marginTop: 16 },
  botaoApagarTexto: {
    color: cor.ambarTexto,
    fontFamily: fonte.semiNegrito,
    fontSize: 14,
  },
});

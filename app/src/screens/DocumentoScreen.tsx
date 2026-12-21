// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  anexarArquivo,
  apagarDocumento,
  ArquivoInfo,
  buscarDocumento,
  lerArquivo,
  MIMES_ACEITOS,
  removerArquivo,
  salvarDocumento,
  TAMANHO_MAXIMO_BYTES,
  TIPOS_DOCUMENTO,
} from '../db/documentos';
import { CampoData } from '../components/CampoData';
import { TelaErro } from '../components/TelaErro';
import { RootStackParamList } from '../navigation/types';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { alerta } from '../logic/alerta';
import { ArquivoEscolhido, escolherArquivoDeDocumento } from '../logic/escolherArquivo';
import { abrirArquivo } from '../logic/salvarArquivo';
import { formatarTamanho, rotuloArquivo } from '../logic/validadeDocumento';
import { semViuva } from '../logic/texto';
import { ehLista } from '../logic/computador';
import { useComputador, useNoPainel } from '../navigation/PilhaDividida';
import {
  botaoApertado,
  botaoNeutro,
  botaoNeutroApertado,
  botaoNeutroTexto,
  botaoNoComputador,
  botaoPadrao,
  botaoPadraoTexto,
  campoNoComputador,
  cor,
  fonte,
  raio,
  tituloDeTela,
} from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Documento'>;

// Um arquivo na tela: o que já está guardado (id) ou o que acabou de ser
// escolhido e só entra no banco ao salvar (bytes).
type ArquivoNaTela = (ArquivoInfo & { novo?: false }) | (ArquivoEscolhido & { id: string; tamanho: number; novo: true });

// Guardar ou editar um documento (29/11/2026). Nada é gravado até "Salvar":
// cancelar com o voltar não deixa documento pela metade nem arquivo solto.
export function DocumentoScreen({ route, navigation }: Props) {
  const idInicial = route.params?.id;
  const noPainel = useNoPainel();
  const computador = useComputador();
  const [carregado, setCarregado] = useState(!idInicial);
  const [erro, setErro] = useState(false);
  const [tipo, setTipo] = useState<string>('');
  const [nome, setNome] = useState('');
  const [validade, setValidade] = useState<string | null>(null);
  // No navegador a validade é digitada em três campos; pela metade, não salva.
  const [validadeOk, setValidadeOk] = useState(true);
  // O que faltou no último toque em Salvar. O aviso fica escrito em cima do
  // botão, onde a pessoa está olhando, e some quando ela resolve; nunca em
  // janela do navegador (21/12/2026).
  const [faltou, setFaltou] = useState<'tipo' | 'validade' | null>(null);
  const [observacao, setObservacao] = useState('');
  const [arquivos, setArquivos] = useState<ArquivoNaTela[]>([]);
  const [removidos, setRemovidos] = useState<string[]>([]);
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async () => {
    if (!idInicial) return;
    setErro(false);
    try {
      const doc = await buscarDocumento(idInicial);
      if (!doc) {
        navigation.goBack();
        return;
      }
      setTipo(doc.tipoDocumento);
      setNome(doc.nome);
      setValidade(doc.validade ?? null);
      setObservacao(doc.observacao ?? '');
      setArquivos(doc.arquivos);
      setCarregado(true);
    } catch {
      setErro(true);
    }
  }, [idInicial, navigation]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!carregado) return <View style={estilos.container} />;

  function escolherTipo(novo: string) {
    // O nome acompanha o tipo enquanto a pessoa não escreveu outro.
    if ((!nome.trim() || nome === tipo) && novo !== 'Outro') setNome(novo);
    setTipo(novo);
  }

  async function anexar() {
    try {
      const escolhido = await escolherArquivoDeDocumento();
      if (!escolhido) return;
      if (!MIMES_ACEITOS.includes(escolhido.mime)) {
        alerta('Esse tipo de arquivo não entra', 'Use foto (JPG, PNG, HEIC) ou PDF.');
        return;
      }
      if (escolhido.bytes.length > TAMANHO_MAXIMO_BYTES) {
        alerta('Arquivo grande demais', 'O máximo é 15 MB. Tente uma foto com menos resolução.');
        return;
      }
      setArquivos((lista) => [
        ...lista,
        { ...escolhido, id: `novo-${Date.now()}`, tamanho: escolhido.bytes.length, novo: true },
      ]);
    } catch {
      alerta('Não deu pra abrir o arquivo', 'Tente de novo ou escolha outro.');
    }
  }

  async function abrir(a: ArquivoNaTela) {
    try {
      if (a.novo) {
        await abrirArquivo(a.nome, a.mime, a.bytes);
        return;
      }
      const guardado = await lerArquivo(a.id);
      if (guardado) await abrirArquivo(guardado.nome, guardado.mime, guardado.bytes);
    } catch {
      alerta('Não deu pra abrir o arquivo');
    }
  }

  function tirar(a: ArquivoNaTela) {
    setArquivos((lista) => lista.filter((x) => x.id !== a.id));
    if (!a.novo) setRemovidos((r) => [...r, a.id]);
  }

  async function salvar() {
    if (salvando) return;
    if (!tipo) {
      setFaltou('tipo');
      return;
    }
    if (!validadeOk) {
      setFaltou('validade');
      return;
    }
    setFaltou(null);
    setSalvando(true);
    try {
      const id = await salvarDocumento({
        id: idInicial,
        nome,
        tipoDocumento: tipo,
        validade,
        observacao,
      });
      for (const arquivoId of removidos) await removerArquivo(arquivoId);
      for (const a of arquivos) {
        if (a.novo) await anexarArquivo(id, { nome: a.nome, mime: a.mime, bytes: a.bytes });
      }
      // Permissão de aviso só quando nasce uma data pra avisar.
      if (validade) await pedirPermissaoAvisos();
      await atualizarAvisos();
      // No computador, aberto da lista de documentos, o documento salvo continua
      // aberto à direita (e marcado na lista); voltar abriria o primeiro da lista.
      const estado = navigation.getState();
      const anterior = estado.routes[estado.index - 1]?.name;
      if (noPainel && anterior && ehLista(anterior)) navigation.replace('Documento', { id });
      else navigation.goBack();
    } catch (e) {
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
      setSalvando(false);
    }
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

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
      {/* Sem ponto, como os outros títulos de tela (auditoria de 21/12/2026,
          item 21). */}
      <Text style={estilos.titulo}>{idInicial ? 'Editar documento' : 'Novo documento'}</Text>

      <Text style={estilos.rotulo}>Qual documento</Text>
      <View style={estilos.tipos}>
        {TIPOS_DOCUMENTO.map((t) => {
          const ativo = t === tipo;
          return (
            <Pressable
              key={t}
              accessibilityRole="radio"
              accessibilityLabel={t}
              accessibilityState={{ checked: ativo }}
              style={[estilos.tipo, ativo && estilos.tipoAtivo]}
              onPress={() => escolherTipo(t)}
            >
              <Text style={[estilos.tipoTexto, ativo && estilos.tipoTextoAtivo]}>{t}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={estilos.rotulo}>Nome</Text>
      <TextInput
        style={[estilos.input, computador && campoNoComputador]}
        value={nome}
        onChangeText={setNome}
        placeholder="Ex.: CNH da Ana"
        placeholderTextColor={cor.fraco}
        accessibilityLabel="Nome do documento"
      />

      <Text style={estilos.rotulo}>Validade</Text>
      <View style={computador && campoNoComputador}>
        <CampoData
          valor={validade}
          aoMudar={(v) => {
            setValidade(v);
            // Mexeu na data depois do aviso: o aviso sai e o erro volta a
            // aparecer só com os três campos cheios.
            if (faltou === 'validade') setFaltou(null);
          }}
          aoMudarValida={setValidadeOk}
          mostrarErro={faltou === 'validade'}
          rotulo="Validade do documento"
          textoVazio="Sem validade"
        />
      </View>
      <Text style={estilos.ajuda}>
        {semViuva('Com a data, o documento entra na Central e o Acervo avisa 30 dias antes, 7 dias antes e no dia.')}
      </Text>

      <Text style={estilos.rotulo}>Foto ou PDF</Text>
      {arquivos.map((a) => (
        <View key={a.id} style={estilos.arquivo}>
          <View style={estilos.arquivoTexto}>
            <Text style={estilos.arquivoNome} numberOfLines={1}>
              {a.nome}
            </Text>
            <Text style={estilos.arquivoInfo}>
              {rotuloArquivo(a.mime)}, {formatarTamanho(a.tamanho)}
            </Text>
          </View>
          <Pressable accessibilityRole="button" style={estilos.acao} onPress={() => abrir(a)}>
            <Text style={estilos.acaoTexto}>Abrir</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={estilos.acao} onPress={() => tirar(a)}>
            <Text style={estilos.acaoTextoFraco}>Tirar</Text>
          </Pressable>
        </View>
      ))}
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [estilos.botaoSecundario, computador && botaoNoComputador, pressed && estilos.botaoSecundarioApertado]}
        onPress={anexar}
      >
        <Text style={estilos.botaoSecundarioTexto}>Anexar foto ou PDF</Text>
      </Pressable>
      <Text style={estilos.ajuda}>{semViuva('Fica só neste aparelho. A sincronização não leva documentos.')}</Text>

      <Text style={estilos.rotulo}>Observação</Text>
      <TextInput
        style={[estilos.input, estilos.inputMultilinha, computador && campoNoComputador]}
        value={observacao}
        onChangeText={setObservacao}
        placeholder="Onde está o original, protocolo de renovação..."
        placeholderTextColor={cor.fraco}
        multiline
        accessibilityLabel="Observação"
      />

      {faltou === 'tipo' && !tipo ? (
        <Text style={estilos.faltou} accessibilityLiveRegion="polite">
          {semViuva('Falta dizer qual documento é: escolha um tipo na lista lá em cima. Se não estiver lá, use "Outro".')}
        </Text>
      ) : null}
      {faltou === 'validade' && !validadeOk ? (
        <Text style={estilos.faltou} accessibilityLiveRegion="polite">
          {semViuva('Confira a validade: preencha dia, mês e ano com uma data que existe, ou toque em "Tirar a data".')}
        </Text>
      ) : null}

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [
          estilos.botaoSalvar,
          computador && botaoNoComputador,
          pressed && estilos.botaoSalvarApertado,
          salvando && { opacity: 0.6 },
        ]}
        onPress={salvar}
        disabled={salvando}
      >
        <Text style={estilos.botaoSalvarTexto}>{salvando ? 'Salvando...' : 'Salvar'}</Text>
      </Pressable>

      {idInicial ? (
        <Pressable accessibilityRole="button" style={estilos.botaoApagar} onPress={apagarConfirmando}>
          <Text style={estilos.botaoApagarTexto}>Apagar documento</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 48 },
  titulo: { ...tituloDeTela, marginBottom: 8 },
  rotulo: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 20, marginBottom: 8 },
  ajuda: { fontSize: 13, color: cor.fraco, marginTop: 6, lineHeight: 18 },
  // Em tinta, sem vermelho, como os erros do Marcar evento; 12 px acima do Salvar.
  faltou: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 24, marginBottom: -20 },
  tipos: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  // 44 de toque no celular (auditoria de 21/12/2026, item 12; eram 37). A
  // altura é fixa e o texto fica no meio, então o contorno de 1,5 do escolhido
  // não mexe no tamanho do chip. Chip e campo com contorno fracoMais (4,1:1):
  // borda de controle pede 3:1, e linha dava 1,27:1 (item 11).
  tipo: {
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: raio.botao,
    borderWidth: 1,
    borderColor: cor.fracoMais,
    backgroundColor: cor.papel,
    paddingHorizontal: 12,
  },
  tipoAtivo: { borderColor: cor.no, borderWidth: 1.5, backgroundColor: cor.noClaro, paddingHorizontal: 11.5 },
  tipoTexto: { fontSize: 14, fontFamily: fonte.medio, color: cor.tinta },
  tipoTextoAtivo: { color: cor.noEscuro, fontFamily: fonte.semiNegrito },
  input: {
    borderWidth: 1,
    borderColor: cor.fracoMais,
    borderRadius: raio.botao,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: cor.tinta,
    backgroundColor: cor.papel,
    fontFamily: fonte.regular,
  },
  inputMultilinha: { minHeight: 72, textAlignVertical: 'top' },
  arquivo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.card,
    borderRadius: raio.botao,
    paddingLeft: 12,
    paddingVertical: 4,
    marginBottom: 8,
  },
  arquivoTexto: { flex: 1, paddingVertical: 6 },
  arquivoNome: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.tinta },
  arquivoInfo: { fontSize: 12, color: cor.fraco, marginTop: 2 },
  acao: { paddingHorizontal: 12, minHeight: 44, justifyContent: 'center' },
  acaoTexto: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.no },
  acaoTextoFraco: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.fraco },
  botaoSecundario: botaoNeutro,
  botaoSecundarioApertado: botaoNeutroApertado,
  botaoSecundarioTexto: botaoNeutroTexto,
  botaoSalvar: { ...botaoPadrao, marginTop: 32 },
  botaoSalvarApertado: botaoApertado,
  botaoSalvarTexto: botaoPadraoTexto,
  botaoApagar: { paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  botaoApagarTexto: { color: cor.ambarTexto, fontFamily: fonte.semiNegrito, fontSize: 14 },
});

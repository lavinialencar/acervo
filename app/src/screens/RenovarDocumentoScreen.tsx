// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { ArquivosDoDocumento, type ArquivoNaTela } from '../components/ArquivosDoDocumento';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { CampoData } from '../components/CampoData';
import { Desenho } from '../components/Desenhos';
import { Escolhas } from '../components/Escolhas';
import { FormularioEmCartao } from '../components/FormularioEmCartao';
import { CabecalhoDaPergunta, RodapeDaPergunta } from '../components/PerguntaPorVez';
import { TelaErro } from '../components/TelaErro';
import { concluirPendencia } from '../db';
import { anexarArquivo, aposentarArquivos, buscarDocumento, idPendenciaDeValidade, salvarDocumento, type Documento } from '../db/documentos';
import { listarPessoas } from '../db/pessoas';
import { desenhoDoTipo } from '../logic/acervo';
import { alerta } from '../logic/alerta';
import { erroNaValidadeNova, tituloDaRenovacao } from '../logic/documentoAberto';
import { DA_CASA, donoDe } from '../logic/pessoas';
import { semViuva } from '../logic/texto';
import { dataBr, paraDataIso } from '../logic/validadeDocumento';
import { useComputador } from '../navigation/PilhaDividida';
import type { RootStackParamList } from '../navigation/types';
import { campoNoComputador, cor, fonte, raio } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'RenovarDocumento'>;

const ANTIGA = [
  { valor: 'guardar', rotulo: 'Fica guardada' },
  { valor: 'tirar', rotulo: 'Sai do Acervo' },
] as const;

const ANTIGAS = [
  { valor: 'guardar', rotulo: 'Ficam guardadas' },
  { valor: 'tirar', rotulo: 'Saem do Acervo' },
] as const;

// "Já renovei" no aviso de validade (proposta 50, 01/01/2027, parte 170). Antes, concluir o aviso deixava o documento com a data
// velha. Agora são duas perguntas: a validade nova, que já troca o aviso ao continuar, e a foto nova. Pular a primeira só
// conclui o aviso, como antes; sair sem responder não muda nada.
export function RenovarDocumentoScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const computador = useComputador();
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  // O que já entrou no banco: se um arquivo falhar e a pessoa salvar de novo, os outros não entram duas vezes.
  const entraram = useRef(new Set<string>());
  const [doc, setDoc] = useState<Documento | null>(null);
  const [dono, setDono] = useState('');
  const [erro, setErro] = useState(false);
  const [etapa, setEtapa] = useState<1 | 2>(1);
  const [validade, setValidade] = useState<string | null>(null);
  const [validadeOk, setValidadeOk] = useState(true);
  const [aviso, setAviso] = useState<string | null>(null);
  const [novos, setNovos] = useState<ArquivoNaTela[]>([]);
  const [antiga, setAntiga] = useState<'guardar' | 'tirar'>('guardar');
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const [documento, pessoas] = await Promise.all([buscarDocumento(id), listarPessoas()]);
      if (!documento) return navigation.goBack();
      setDoc(documento);
      setDono(donoDe(pessoas, documento.donoId ?? null)?.nome ?? DA_CASA);
    } catch {
      setErro(true);
    }
  }, [id, navigation]);
  useEffect(() => {
    carregar();
  }, [carregar]);
  useEffect(() => {
    rolagem.current?.scrollTo({ y: 0, animated: false });
  }, [etapa]);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!doc) return <View style={estilos.container} />;

  async function gravar(faz: () => Promise<void>, depois: () => void) {
    if (salvando) return;
    setSalvando(true);
    try {
      await faz();
      depois();
    } catch (e) {
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
    } finally {
      setSalvando(false);
    }
  }

  function trocarValidade() {
    const falta = validadeOk ? erroNaValidadeNova(validade, doc!.validade, paraDataIso(new Date())) : 'Confira a data: dia, mês e ano.';
    setAviso(falta);
    if (falta) return;
    gravar(
      async () => {
        const { nome, tipoDocumento, observacao, numero, donoId } = doc!;
        await salvarDocumento({ id, nome, tipoDocumento, observacao, numero, donoId, validade });
        await pedirPermissaoAvisos();
        await atualizarAvisos();
      },
      () => setEtapa(2)
    );
  }

  const pularValidade = () =>
    gravar(
      async () => {
        await concluirPendencia(idPendenciaDeValidade(id));
        await atualizarAvisos();
      },
      () => {
        setAviso(null);
        setEtapa(2);
      }
    );

  // O documento aberto, já com a data nova: é onde se vê que trocou.
  const verDocumento = () => navigation.replace('Documento', { id });

  const guardarFoto = () =>
    gravar(async () => {
      for (const a of novos) {
        if (!a.novo || entraram.current.has(a.id)) continue;
        await anexarArquivo(id, { nome: a.nome, mime: a.mime, bytes: a.bytes });
        entraram.current.add(a.id);
      }
      if (novos.length > 0) await aposentarArquivos(doc!.arquivos, antiga);
    }, verDocumento);

  return (
    <ScrollView ref={rolagem} style={estilos.container} contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
      <FormularioEmCartao
        titulo={tituloDaRenovacao(doc.tipoDocumento)}
        frase={doc.nome === doc.tipoDocumento ? dono : `${doc.nome}, ${dono}`}
        arte={(altura) => <Desenho nome={desenhoDoTipo(doc.tipoDocumento)} tamanho={altura - 16} corpo />}
      >
        {etapa === 1 ? (
          <>
            <CabecalhoDaPergunta pergunta="Qual é a validade nova?" progresso={{ numero: 1, total: 2 }} aoPular={validade || !validadeOk ? undefined : pularValidade} />
            <View style={computador && campoNoComputador}>
              <CampoData
                valor={validade}
                aoMudar={(v) => {
                  setValidade(v);
                  setAviso(null);
                }}
                aoMudarValida={setValidadeOk}
                mostrarErro={aviso !== null && !validadeOk}
                rotulo="Validade nova"
                textoVazio="Escolher a data"
              />
            </View>
            <View style={[estilos.recado, computador && campoNoComputador]}>
              <Text style={estilos.recadoTitulo}>O aviso troca sozinho</Text>
              <Text style={estilos.recadoTexto}>
                {semViuva(`${doc.validade ? `Sai o de ${dataBr(doc.validade)} e entra o da data nova.` : 'Entra o da data nova.'} Depois, a foto nova.`)}
              </Text>
            </View>
            <RodapeDaPergunta rotulo="Continuar" aoContinuar={trocarValidade} ocupado={salvando} aviso={aviso} computador={computador} />
          </>
        ) : (
          <>
            <CabecalhoDaPergunta pergunta="Quer guardar a foto nova?" progresso={{ numero: 2, total: 2 }} aoPular={novos.length > 0 ? undefined : verDocumento} />
            <ArquivosDoDocumento tipo={doc.tipoDocumento} arquivos={novos} aoMudar={setNovos} aoTirar={(a) => setNovos((lista) => lista.filter((x) => x.id !== a.id))} />
            {novos.length > 0 && doc.arquivos.length > 0 ? (
              <View style={estilos.antiga}>
                <Text style={estilos.recadoTitulo}>{doc.arquivos.length === 1 ? 'E a foto antiga?' : 'E as fotos antigas?'}</Text>
                <Escolhas
                  rotulo="O que fazer com a foto antiga"
                  opcoes={doc.arquivos.length === 1 ? ANTIGA : ANTIGAS}
                  valor={antiga}
                  aoEscolher={setAntiga}
                />
              </View>
            ) : null}
            <RodapeDaPergunta rotulo="Salvar" aoContinuar={guardarFoto} ocupado={salvando} semBotao={novos.length === 0} computador={computador} />
          </>
        )}
        <EspacoDaBarra />
      </FormularioEmCartao>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { flexGrow: 1 },
  recado: { borderRadius: raio.bloco, backgroundColor: cor.fosco, paddingHorizontal: 16, paddingVertical: 13, marginTop: 18, gap: 2 },
  recadoTitulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  recadoTexto: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2, fontVariant: ['tabular-nums'] },
  antiga: { marginTop: 20, gap: 10 },
});

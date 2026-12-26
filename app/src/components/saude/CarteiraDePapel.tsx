// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { anotarBaixadoEm, guardarNaCarteira, lerArquivo, MIMES_ACEITOS, TAMANHO_MAXIMO_BYTES } from '../../db/documentos';
import { alerta } from '../../logic/alerta';
import { FACES, facesDaCarteira, nomesNaCarteira, type Face, type NaCarteira } from '../../logic/carteira';
import { MARGEM_DO_BLOCO } from '../../logic/blocos';
import { camposDaDataIncompleta } from '../../logic/dataIncompleta';
import { lerTresCampos, type CampoDaData } from '../../logic/dataTresCampos';
import { escolherArquivosDeDocumento, podeTirarFoto, separarAceitos } from '../../logic/escolherArquivo';
import { abrirArquivo } from '../../logic/salvarArquivo';
import { semViuva } from '../../logic/texto';
import { dataBr, paraDataIso } from '../../logic/validadeDocumento';
import { useComputador } from '../../navigation/PilhaDividida';
import { botaoNeutro, botaoNeutroApertado, botaoNeutroTexto, botaoNoComputador, cor, fonte } from '../../theme/tokens';
import { BotaoPequeno } from '../BotaoPequeno';
import { DataEmTresCampos } from '../DataEmTresCampos';
import { DesenhoDocumento } from '../Desenhos';
import { IconeMais } from '../Icones';
import { Grupo, Linha } from '../Lista';
import { useFoto } from '../useFoto';

async function abrir(a: NaCarteira) {
  const lido = await lerArquivo(a.id).catch(() => null);
  if (lido) await abrirArquivo(lido.nome, lido.mime, lido.bytes);
  else alerta('Não deu pra abrir', 'Tente de novo.');
}

// A carteira de papel (telas 8 e 9 do painel, 24/12/2026, DECISOES parte 135): a frente e o verso lado a lado, o resto
// das fotos e cada PDF com o dia em que foi baixado. Tudo é gravado na hora, no documento "Carteira de vacinação".
export function CarteiraDePapel({ pessoaId, arquivos, aoVerDocumento }: { pessoaId: string; arquivos: NaCarteira[]; aoVerDocumento: (id: string) => void }) {
  const computador = useComputador();
  const [comCamera] = useState(podeTirarFoto);
  const [guardando, setGuardando] = useState(false);
  // O PDF que acabou de entrar já abre a pergunta do dia.
  const [pdfAberto, setPdfAberto] = useState<string | null>(null);
  const { frente, verso, outras, pdfs } = facesDaCarteira(arquivos);

  async function guardar(opcoes: { camera?: boolean; face?: Face }) {
    if (guardando) return;
    try {
      const escolhidos = await escolherArquivosDeDocumento({ camera: opcoes.camera, soUmaFoto: Boolean(opcoes.face) });
      const { aceitos, aviso } = separarAceitos(escolhidos, MIMES_ACEITOS, TAMANHO_MAXIMO_BYTES);
      if (aviso) alerta(aviso.titulo, aviso.frase);
      if (aceitos.length === 0) return;
      setGuardando(true);
      const nomes = nomesNaCarteira(arquivos, aceitos, opcoes.face);
      const ids = await guardarNaCarteira(pessoaId, aceitos.map((a, i) => ({ ...a, nome: nomes[i] })));
      const pdf = aceitos.findIndex((a) => a.mime === 'application/pdf');
      if (pdf >= 0) setPdfAberto(ids[pdf]);
    } catch (e) {
      alerta('Não deu pra guardar', e instanceof Error ? e.message : undefined);
    } finally {
      setGuardando(false);
    }
  }

  const botao = (rotulo: string, aoTocar: () => void) => (
    <Pressable
      accessibilityRole="button"
      disabled={guardando}
      style={({ pressed }) => [botaoNeutro, computador ? botaoNoComputador : estilos.botao, pressed && botaoNeutroApertado]}
      onPress={aoTocar}
    >
      <Text style={botaoNeutroTexto}>{rotulo}</Text>
    </Pressable>
  );

  return (
    <View>
      <View style={estilos.fotos}>
        {FACES.map((face) => {
          const foto = face === 'Frente' ? frente : verso;
          return foto ? (
            <Foto key={face} arquivo={foto} nome={face} />
          ) : (
            <Pressable
              key={face}
              accessibilityRole="button"
              accessibilityLabel={`Escolher a foto: ${face.toLowerCase()} da carteira`}
              style={({ pressed }) => [estilos.quadro, estilos.vazio, pressed && estilos.apertado]}
              onPress={() => guardar({ face })}
            >
              <IconeMais corTraco={cor.no} tamanho={24} />
              <Text style={estilos.nomeVazio}>{face}</Text>
            </Pressable>
          );
        })}
        {outras.map((f, i) => (
          <Foto key={f.id} arquivo={f} nome={`Foto ${i + 3}`} />
        ))}
      </View>
      <View style={estilos.botoes}>
        {comCamera ? botao('Tirar foto', () => guardar({ camera: true })) : null}
        {botao(guardando ? 'Guardando...' : comCamera ? 'Escolher arquivo' : 'Anexar foto ou PDF', () => guardar({}))}
      </View>
      {arquivos.length > 0 ? (
        <Grupo>
          {pdfs.map((p, i) => (
            <LinhaDoPdf
              key={p.id}
              pdf={p}
              primeira={i === 0}
              aberta={pdfAberto === p.id}
              aoAbrir={(aberta) => setPdfAberto(aberta ? p.id : null)}
            />
          ))}
          <Linha primeira={pdfs.length === 0} titulo="Trocar ou tirar arquivos" aoTocar={() => aoVerDocumento(arquivos[0].documentoId)} />
        </Grupo>
      ) : null}
    </View>
  );
}

function Foto({ arquivo, nome }: { arquivo: NaCarteira; nome: string }) {
  const uri = useFoto(arquivo.id);
  const [falhou, setFalhou] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir a foto: ${nome.toLowerCase()} da carteira`}
      style={({ pressed }) => [estilos.quadro, pressed && estilos.apertado]}
      onPress={() => abrir(arquivo)}
    >
      {uri && !falhou ? (
        <Image source={{ uri }} style={estilos.imagem} resizeMode="cover" onError={() => setFalhou(true)} />
      ) : (
        <View style={[estilos.imagem, estilos.semImagem]}>
          <DesenhoDocumento corTraco={cor.fraco} corNo={cor.fracoMais} tamanho={56} />
        </View>
      )}
      <Text style={estilos.nome}>{nome}</Text>
    </Pressable>
  );
}

// O PDF do Meu SUS é um retrato do dia em que foi baixado: sem essa data, ninguém sabe se falta dose nele.
function LinhaDoPdf({ pdf, primeira, aberta, aoAbrir }: { pdf: NaCarteira; primeira: boolean; aberta: boolean; aoAbrir: (aberta: boolean) => void }) {
  const [campos, setCampos] = useState<Record<CampoDaData, string>>(() => camposDaDataIncompleta(pdf.baixadoEm ?? null));
  const [faltou, setFaltou] = useState(false);
  const lida = lerTresCampos(campos.dia, campos.mes, campos.ano, { podeSerFutura: false });

  async function guardar(dia: string | undefined) {
    if (!dia) return setFaltou(true);
    await anotarBaixadoEm(pdf.documentoId, pdf.id, dia);
    setCampos(camposDaDataIncompleta(dia));
    setFaltou(false);
    aoAbrir(false);
  }

  return (
    <View style={!primeira && estilos.comFio}>
      <View style={estilos.pdf}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Abrir o PDF ${pdf.nome}`}
          style={({ pressed }) => [estilos.pdfToque, pressed && estilos.apertado]}
          onPress={() => abrir(pdf)}
        >
          <Text style={estilos.pdfNome} numberOfLines={1}>
            {pdf.nome}
          </Text>
          <Text style={estilos.pdfFrase}>{pdf.baixadoEm ? `Baixado em ${dataBr(pdf.baixadoEm)}` : 'Sem o dia em que foi baixado'}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" aria-expanded={aberta} style={estilos.acao} onPress={() => aoAbrir(!aberta)}>
          <Text style={estilos.acaoTexto}>{aberta ? 'Fechar' : pdf.baixadoEm ? 'Mudar o dia' : 'Dizer o dia'}</Text>
        </Pressable>
      </View>
      {aberta ? (
        <View style={estilos.dia}>
          <Text style={estilos.diaPergunta}>{semViuva('Em que dia você baixou esse PDF?')}</Text>
          <DataEmTresCampos
            valores={campos}
            aoMudar={(campo, v) => {
              setFaltou(false);
              setCampos((c) => ({ ...c, [campo]: v }));
            }}
            erro={(faltou || campos.ano.length === 4) && lida.erro ? lida.erro : undefined}
            campoErrado={lida.campo}
            rotulo="Dia em que o PDF foi baixado"
            idDoErro={`erro-pdf-${pdf.id}`}
          />
          <View style={estilos.diaBotoes}>
            <BotaoPequeno rotulo="Guardar o dia" aoTocar={() => guardar(lida.iso)} />
            <BotaoPequeno rotulo="Foi hoje" aoTocar={() => guardar(paraDataIso(new Date()))} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  // Duas por linha, sempre do mesmo tamanho: a que sobra não estica.
  fotos: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12, marginHorizontal: MARGEM_DO_BLOCO },
  quadro: { width: '48.5%', borderRadius: 14, borderWidth: 1, borderColor: cor.linha, backgroundColor: cor.card, overflow: 'hidden' },
  vazio: { borderStyle: 'dashed', borderColor: cor.no, backgroundColor: cor.papel, minHeight: 152, alignItems: 'center', justifyContent: 'center', gap: 6 },
  apertado: { backgroundColor: cor.fosco },
  imagem: { width: '100%', height: 116 },
  semImagem: { alignItems: 'center', justifyContent: 'center', backgroundColor: cor.fosco },
  nome: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, paddingHorizontal: 12, paddingVertical: 8 },
  nomeVazio: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  botoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginHorizontal: 24, marginTop: 12, marginBottom: 16 },
  botao: { flexGrow: 1, flexBasis: 140, paddingHorizontal: 12 },
  comFio: { borderTopWidth: 1, borderTopColor: cor.linha },
  pdf: { flexDirection: 'row', alignItems: 'stretch', minHeight: 56 },
  pdfToque: { flex: 1, minWidth: 0, justifyContent: 'center', gap: 1, paddingVertical: 11, paddingLeft: 14 },
  pdfNome: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  pdfFrase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
  acao: { minWidth: 72, justifyContent: 'center', alignItems: 'flex-end', paddingLeft: 10, paddingRight: 14 },
  acaoTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
  dia: { paddingHorizontal: 14, paddingTop: 4, paddingBottom: 12, gap: 10 },
  diaPergunta: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  diaBotoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});

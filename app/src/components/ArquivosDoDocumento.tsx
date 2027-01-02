// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { lerArquivo, MIMES_ACEITOS, TAMANHO_MAXIMO_BYTES, type ArquivoInfo } from '../db/documentos';
import { alerta } from '../logic/alerta';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../logic/blocos';
import { ehPdf, nomesNaCarteira, paginasDaCarteira, temDuasFaces, type Face } from '../logic/carteira';
import { corDoDocumento } from '../logic/cores';
import { escolherArquivosDeDocumento, nomeDaFoto, podeTirarFoto, separarAceitos, type ArquivoEscolhido } from '../logic/escolherArquivo';
import { abrirArquivo } from '../logic/salvarArquivo';
import { semViuva } from '../logic/texto';
import { formatarTamanho, rotuloArquivo } from '../logic/validadeDocumento';
import { useComputador } from '../navigation/PilhaDividida';
import { botaoNeutro, botaoNeutroApertado, botaoNeutroTexto, botaoNoComputador, campoNoComputador, cor, fonte, raio } from '../theme/tokens';
import { Caderneta } from './Caderneta';

// Um arquivo na tela: o que já está guardado (id) ou o que acabou de ser
// escolhido e só entra no banco ao salvar (bytes).
export type ArquivoNaTela = (ArquivoInfo & { novo?: false }) | (ArquivoEscolhido & { id: string; tamanho: number; novo: true });

export const rotuloDaPagina = (nome: string, guardada?: boolean): string => `${guardada ? 'Abrir' : 'Escolher'} a foto: ${nome.toLowerCase()} do documento`;

// Abre a escolha e devolve a lista com os novos no fim. Sem escolher nada, devolve a mesma.
export async function escolherArquivos(tipo: string, lista: ArquivoNaTela[], { camera, face }: { camera: boolean; face?: Face }): Promise<ArquivoNaTela[]> {
  try {
    const { aceitos, aviso } = separarAceitos(await escolherArquivosDeDocumento({ camera, soUmaFoto: Boolean(face) }), MIMES_ACEITOS, TAMANHO_MAXIMO_BYTES);
    if (aviso) alerta(aviso.titulo, aviso.frase);
    if (aceitos.length === 0) return lista;
    const agora = Date.now();
    const nova = [...lista];
    // Documento de duas faces: cada foto entra com o nome da página que ocupa.
    const nomes = temDuasFaces(tipo) ? nomesNaCarteira(lista, aceitos, face) : null;
    aceitos.forEach((a, i) => {
      const nome = nomes ? nomes[i] : camera ? nomeDaFoto(nova.map((x) => x.nome), a.nome) : a.nome;
      nova.push({ ...a, nome, id: `novo-${agora}-${i}`, tamanho: a.bytes.length, novo: true });
    });
    return nova;
  } catch {
    alerta('Não deu pra abrir o arquivo', 'Tente de novo ou escolha outro.');
    return lista;
  }
}

async function abrirAnexo(a: ArquivoNaTela) {
  try {
    const arquivo = a.novo ? a : await lerArquivo(a.id);
    if (arquivo) await abrirArquivo(arquivo.nome, arquivo.mime, arquivo.bytes);
  } catch {
    alerta('Não deu pra abrir o arquivo');
  }
}

// A foto ou o PDF do documento: a caderneta no que tem frente e verso, a lista do que entrou e os botões de pôr mais um.
// Em Novo documento, no documento aberto e na renovação (parte 170).
export function ArquivosDoDocumento({
  tipo,
  arquivos,
  aoMudar,
  aoTirar,
}: {
  tipo: string;
  arquivos: ArquivoNaTela[];
  aoMudar: (arquivos: ArquivoNaTela[]) => void;
  aoTirar: (arquivo: ArquivoNaTela) => void;
}) {
  const computador = useComputador();
  const [comCamera] = useState(podeTirarFoto);

  const anexar = async (camera: boolean, face?: Face) => aoMudar(await escolherArquivos(tipo, arquivos, { camera, face }));

  const botaoDeAnexar = (rotulo: string, camera: boolean) => (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [botaoNeutro, computador ? botaoNoComputador : estilos.botaoAnexar, pressed && botaoNeutroApertado]}
      onPress={() => anexar(camera)}
    >
      <Text style={botaoNeutroTexto}>{rotulo}</Text>
    </Pressable>
  );

  return (
    <>
      {temDuasFaces(tipo) && (arquivos.length === 0 || arquivos.some((a) => !ehPdf(a))) ? (
        <Caderneta
          fundo={corDoDocumento(tipo)}
          style={[estilos.caderneta, computador && campoNoComputador]}
          paginas={paginasDaCarteira(arquivos).map(({ nome, face, arquivo }) => ({
            chave: arquivo?.id ?? nome,
            nome,
            foto: !arquivo ? null : arquivo.novo ? { bytes: arquivo.bytes, mime: arquivo.mime } : arquivo.id,
            rotulo: rotuloDaPagina(nome, Boolean(arquivo)),
            aoTocar: () => (arquivo ? abrirAnexo(arquivo) : anexar(false, face)),
          }))}
        />
      ) : null}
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
          <Pressable accessibilityRole="button" style={estilos.acao} onPress={() => abrirAnexo(a)}>
            <Text style={estilos.acaoTexto}>Abrir</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={estilos.acao} onPress={() => aoTirar(a)}>
            <Text style={estilos.acaoTextoFraco}>Remover</Text>
          </Pressable>
        </View>
      ))}
      <View style={estilos.anexar}>
        {comCamera ? botaoDeAnexar('Tirar foto', true) : null}
        {botaoDeAnexar(comCamera ? 'Escolher arquivo' : 'Anexar foto ou PDF', false)}
      </View>
      <Text style={estilos.ajuda}>
        {semViuva(`${temDuasFaces(tipo) ? '' : 'Pode ser mais de um. '}Fica só neste aparelho: a sincronização não leva documentos.`)}
      </Text>
    </>
  );
}

const estilos = StyleSheet.create({
  ajuda: { fontSize: 13, color: cor.fraco, marginTop: 8, lineHeight: 18 },
  // Lado a lado no celular; em tela muito estreita, um embaixo do outro.
  anexar: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  botaoAnexar: { flexGrow: 1, flexBasis: 140, paddingHorizontal: 12 },
  caderneta: { marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO, marginBottom: 14 },
  arquivo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: cor.fosco,
    borderRadius: raio.card,
    paddingLeft: 14,
    paddingVertical: 4,
    marginBottom: 8,
  },
  arquivoTexto: { flex: 1, paddingVertical: 6 },
  arquivoNome: {
    fontSize: 14,
    fontFamily: fonte.semiNegrito,
    color: cor.tinta,
  },
  arquivoInfo: { fontSize: 12, color: cor.fraco, marginTop: 2 },
  acao: { paddingHorizontal: 12, minHeight: 44, justifyContent: 'center' },
  acaoTexto: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.no },
  acaoTextoFraco: {
    fontSize: 14,
    fontFamily: fonte.semiNegrito,
    color: cor.fraco,
  },
});

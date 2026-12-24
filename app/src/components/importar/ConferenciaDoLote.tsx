// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '../Avatar';
import { BotaoPequeno } from '../BotaoPequeno';
import { Caixinha } from '../Caixinha';
import { Grupo, TituloDeGrupo } from '../Lista';
import { Miniatura } from './Miniatura';
import type { PessoaGuardada } from '../../db/pessoas';
import {
  comDataAchada,
  gruposDoLote,
  juntosDe,
  nomeCurto,
  nomeNaTela,
  oQueOlhar,
  parDe,
  porQueFora,
  porQueNao,
  type ItemDoLote,
} from '../../logic/lote';
import { DA_CASA, donoDe } from '../../logic/pessoas';
import { semViuva } from '../../logic/texto';
import { dataBr } from '../../logic/validadeDocumento';
import { cor, fonte } from '../../theme/tokens';

// A lista de conferência (tela 18 do painel de referências, aprovada em 23/12/2026; DECISOES parte 132): cada arquivo
// de um lado, pra onde ele vai do outro, e um fio ligando os dois.
export function ConferenciaDoLote({
  itens,
  pessoas,
  aoAbrir,
  aoMarcarData,
  aoMarcarTodas,
  aoJuntar,
}: {
  itens: ItemDoLote[];
  pessoas: PessoaGuardada[];
  aoAbrir: (id: string) => void;
  aoMarcarData: (id: string, marcada: boolean) => void;
  aoMarcarTodas: (marcadas: boolean) => void;
  aoJuntar: (id: string, com: string) => void;
}) {
  const comData = comDataAchada(itens);
  const todasMarcadas = comData.every((i) => i.comValidade);
  // Um par só é oferecido uma vez, no primeiro dos dois que aparece na tela.
  const jaOferecido = new Set<string>();

  function par(item: ItemDoLote) {
    const outro = parDe(itens, item);
    if (!outro || jaOferecido.has(item.id)) return null;
    jaOferecido.add(outro.id);
    return (
      <View style={estilos.extra}>
        <View style={estilos.extraTextos}>
          <Text style={estilos.extraTexto}>{semViuva('Parece a outra face de')}</Text>
          <Text style={estilos.extraTexto} numberOfLines={1}>
            {nomeCurto(outro.arquivo.nome)}
          </Text>
        </View>
        <BotaoPequeno style={estilos.noMeio} rotulo="Juntar" accessibilityLabel={`Juntar ${item.arquivo.nome} com ${outro.arquivo.nome}`} aoTocar={() => aoJuntar(outro.id, item.id)} />
      </View>
    );
  }

  function cartao(item: ItemDoLote, primeiro: boolean) {
    const dono = donoDe(pessoas, item.donoId);
    const semResposta = item.certeza === 'nao';
    const nome = nomeNaTela(itens, item);
    const titulo = semResposta && !item.fora ? 'Que documento é?' : nome;
    const juntos = juntosDe(itens, item.id);
    const arquivos = [item, ...juntos].map((i) => i.arquivo.nome).join(' e ');
    const deQuem = item.fora || semResposta || pessoas.length === 0 ? null : (dono?.nome ?? DA_CASA);
    // Só o dono em dúvida: o pedido vai na linha dele, e o cartão não ganha mais uma.
    const soODono = deQuem !== null && item.certeza === 'confira' && item.olhar.join() === 'dono';
    const olhar = item.fora ? porQueFora(item) : (oQueOlhar(item) ?? porQueNao(item));
    const corDoFio = item.fora || semResposta ? cor.fracoMais : item.certeza === 'confira' ? cor.ambar : cor.no;
    return (
      <View key={item.id} style={!primeiro && estilos.comFio}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={[titulo, deQuem, olhar, `arquivo ${arquivos}`].filter(Boolean).join(', ')}
          style={({ pressed }) => [estilos.cartao, pressed && estilos.apertado]}
          onPress={() => aoAbrir(item.id)}
        >
          <Miniatura uri={item.miniatura} largura={48} />
          <View style={estilos.fio}>
            <View style={[estilos.linhaDoFio, { backgroundColor: corDoFio }]} />
            {deQuem && dono ? <Avatar pessoa={dono} tamanho={28} /> : <View style={[estilos.no, { backgroundColor: corDoFio }]} />}
          </View>
          <View style={estilos.texto}>
            <Text style={[estilos.titulo, semResposta && !item.fora && estilos.pergunta, item.fora && estilos.deFora]}>{semViuva(titulo)}</Text>
            {deQuem ? (
              <Text style={estilos.dono}>
                {deQuem}
                {soODono ? <Text style={estilos.donoEmDuvida}>, confira</Text> : null}
              </Text>
            ) : null}
            <Text style={estilos.arquivo} numberOfLines={1}>
              {arquivos}
            </Text>
            {olhar && !soODono ? <Text style={estilos.olhar}>{semViuva(olhar)}</Text> : null}
          </View>
          <Text style={estilos.seta}>›</Text>
        </Pressable>
        {item.validade && !item.fora ? (
          <Caixinha
            style={estilos.caixinha}
            marcada={item.comValidade}
            aoMudar={(m) => aoMarcarData(item.id, m)}
            rotulo={`Vence em ${dataBr(item.validade)}, avisar`}
          />
        ) : null}
        {item.fora ? null : par(item)}
      </View>
    );
  }

  return (
    <>
      {comData.length > 1 ? (
        <View style={estilos.datas}>
          <Text style={estilos.datasTexto}>
            {semViuva(`Achei a validade de ${comData.length} documentos. Marque quais quer com aviso.`)}
          </Text>
          <BotaoPequeno style={estilos.noMeio} rotulo={todasMarcadas ? 'Desmarcar' : 'Marcar todos'} aoTocar={() => aoMarcarTodas(!todasMarcadas)} />
        </View>
      ) : null}
      {gruposDoLote(itens).map((g) => (
        <View key={g.chave}>
          <TituloDeGrupo titulo={g.titulo} frase={g.frase} />
          <Grupo>{g.itens.map((i, n) => cartao(i, n === 0))}</Grupo>
        </View>
      ))}
    </>
  );
}

const estilos = StyleSheet.create({
  datas: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: 24,
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: cor.fosco,
  },
  datasTexto: { flex: 1, fontSize: 13.5, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2 },
  comFio: { borderTopWidth: 1, borderTopColor: cor.linha },
  cartao: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingLeft: 12, paddingRight: 12 },
  apertado: { backgroundColor: cor.fosco },
  // O fio vai da folha até quem recebe; a ponta é o rosto da pessoa ou um nó.
  fio: { width: 44, flexDirection: 'row', alignItems: 'center' },
  linhaDoFio: { flex: 1, height: 2 },
  no: { width: 10, height: 10, borderRadius: 5, marginRight: 4 },
  texto: { flex: 1, paddingLeft: 10, gap: 1 },
  titulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  pergunta: { color: cor.noEscuro },
  deFora: { color: cor.fraco },
  dono: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.medio, color: cor.tinta2 },
  donoEmDuvida: { fontFamily: fonte.semiNegrito, color: cor.tinta },
  arquivo: { fontSize: 12.5, lineHeight: 17, fontFamily: fonte.regular, color: cor.fraco },
  olhar: { fontSize: 12.5, lineHeight: 17, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 2 },
  seta: { fontSize: 20, color: cor.fraco, paddingLeft: 8 },
  // Na coluna do texto do cartão: 12 da borda, 48 da folha, 44 do fio e 10.
  caixinha: { marginLeft: 82, marginRight: 12, marginTop: -8, marginBottom: 6 },
  extra: { flexDirection: 'row', alignItems: 'center', gap: 12, marginLeft: 114, marginRight: 12, marginTop: -2, marginBottom: 10 },
  noMeio: { alignSelf: 'center' },
  extraTextos: { flex: 1, minWidth: 0 },
  extraTexto: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.tinta2 },
});

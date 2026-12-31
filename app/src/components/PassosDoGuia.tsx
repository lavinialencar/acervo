// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import type { PendenciaRow } from '../db';
import { dataDoPrazo, tempoDoPrazo } from '../logic/central';
import { type CorDeBloco } from '../logic/cores';
import { blocoDoPrazo } from '../logic/guiaCartoes';
import type { EstadoDoPasso } from '../logic/passoFeito';
import { diasAte } from '../logic/prazo';
import { textoComTabela } from '../logic/tabelaDoPasso';
import { hifenQueNaoQuebra, semViuva, tituloQueCabe } from '../logic/texto';
import { dataBr } from '../logic/validadeDocumento';
import { cor, fonte, raio } from '../theme/tokens';
import type { PassoGuia } from '../types/modelo';
import { ROTULO_PRAZO } from './BadgeTipoPrazo';
import { Adesivo, Etiqueta, tituloDoBloco } from './Bloco';
import { BotaoPequeno } from './BotaoPequeno';
import { Desenho } from './Desenhos';
import type { NomeDesenho } from './desenhosGerados';

// Os passos do guia aberto (parte 144, proposta 18). O próximo prazo vem num bloco azul
// grande, com quanto falta em letra de título, como o da Central; os outros, em blocos
// claros, com o tempo na etiqueta e o desenho do que o passo pede. Cada um abre e fecha
// o texto da lei. O feito fica em cinza, sem cor.

type Props = {
  passo: PassoGuia;
  pendencia?: PendenciaRow;
  aberto: boolean;
  aoAbrir: () => void;
  aoMarcar: () => void;
};

// Em guia de luto o azul é o escuro e o aviso é uma etiqueta, sem o amarelo do adesivo.
export function ProximoPrazo({ passo, pendencia, aberto, aoAbrir, aoMarcar, largo, luto }: Props & { pendencia: PendenciaRow; largo: boolean; luto: boolean }) {
  const passou = diasAte(pendencia.data_vencimento) < 0;
  const tempo = tempoDoPrazo(pendencia.data_vencimento);
  const letra = largo ? 60 : tempo.length > 8 ? 34 : 46;
  return (
    <View style={[estilos.grande, largo && estilos.grandeLargo, luto && estilos.grandeDeLuto]}>
      <View style={estilos.grandeTopo}>
        <Text style={[tituloDoBloco, estilos.branco, { fontSize: letra, lineHeight: Math.round(letra * 1.08), letterSpacing: -letra * 0.025 }]}>{tempo}</Text>
        {passou ? null : luto ? <Etiqueta texto="próximo prazo" style={estilos.adesivo} /> : <Adesivo texto="próximo prazo" style={estilos.adesivo} />}
      </View>
      <Text style={[estilos.data, estilos.branco]}>{dataDoPrazo(pendencia.data_vencimento, 'prazo')}</Text>
      <Text style={[tituloDoBloco, estilos.grandeTitulo]}>{semViuva(hifenQueNaoQuebra(passo.titulo))}</Text>
      <View style={estilos.tipo}>
        <Etiqueta texto={ROTULO_PRAZO[passo.tipoPrazo]} />
        <Text style={[estilos.tipoTexto, estilos.noAzul]}>{semViuva(passo.fonte)}</Text>
      </View>
      {aberto ? <Detalhe passo={passo} noAzul /> : null}
      <View style={estilos.acoes}>
        <AcaoEmTexto rotulo={aberto ? 'Fechar' : 'Ver o passo'} expandido={aberto} noAzul aoTocar={aoAbrir} />
        <BotaoPequeno rotulo="Marcar feito" accessibilityLabel={`Marcar feito: ${passo.titulo}`} aoTocar={aoMarcar} pilula={estilos.pilula} estiloTexto={estilos.pilulaTexto} />
      </View>
    </View>
  );
}

export function BlocoDoPasso({
  passo,
  pendencia,
  aberto,
  aoAbrir,
  aoMarcar,
  estado,
  fundo,
  desenho,
  largura,
}: Props & { estado: EstadoDoPasso; fundo: CorDeBloco; desenho: NomeDesenho | null; largura: number }) {
  const feito = estado === 'feito';
  const doTitulo = tituloQueCabe(hifenQueNaoQuebra(passo.titulo), largura - 36 - (desenho && !feito ? 72 : 0), 19);
  const prazo = blocoDoPrazo(passo);
  // "sem prazo" só no passo que não tem prazo; o de prazo da lei que não conta em dias do
  // evento diz "sem data" (auditoria de 21/12/2026, item 7).
  const etiqueta = feito
    ? 'feito'
    : pendencia
      ? tempoDoPrazo(pendencia.data_vencimento)
      : prazo
        ? `${prazo.numero} ${prazo.unidade}`
        : passo.tipoPrazo === 'sem_prazo'
          ? 'sem prazo'
          : 'sem data';
  // Recomendação nunca passa por obrigação: o tipo do prazo fica escrito ao lado do tempo.
  const tipo = passo.tipoPrazo === 'sem_prazo' ? null : ROTULO_PRAZO[passo.tipoPrazo];
  const data = pendencia && !feito ? dataDoPrazo(pendencia.data_vencimento, 'prazo') : null;
  const nota = [data, tipo].filter(Boolean).join(', ');
  return (
    <View style={[estilos.bloco, { backgroundColor: feito ? cor.fosco : cor[fundo] }]}>
      <View style={estilos.linha}>
        <View style={estilos.textos}>
          <Text style={[tituloDoBloco, estilos.titulo, { fontSize: doTitulo.letra }, feito && estilos.tituloFeito]}>{doTitulo.texto}</Text>
          <View style={estilos.tipo}>
            <Etiqueta texto={etiqueta} />
            {nota ? <Text style={estilos.tipoTexto}>{nota}</Text> : null}
          </View>
        </View>
        {desenho && !feito ? (
          <View aria-hidden pointerEvents="none">
            <Desenho nome={desenho} tamanho={60} corpo />
          </View>
        ) : null}
      </View>
      {aberto ? <Detalhe passo={passo} /> : null}
      <View style={estilos.acoes}>
        <AcaoEmTexto rotulo={aberto ? 'Fechar' : 'Ver o passo'} expandido={aberto} aoTocar={aoAbrir} />
        {estado === 'sem-evento' ? null : (
          <AcaoEmTexto rotulo={feito ? 'Desmarcar' : 'Marcar feito'} falado={`${feito ? 'Desmarcar' : 'Marcar feito'}: ${passo.titulo}`} aoTocar={aoMarcar} />
        )}
      </View>
    </View>
  );
}

function AcaoEmTexto({ rotulo, falado, expandido, noAzul, aoTocar }: { rotulo: string; falado?: string; expandido?: boolean; noAzul?: boolean; aoTocar: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={falado}
      accessibilityState={expandido === undefined ? undefined : { expanded: expandido }}
      style={({ pressed }) => [estilos.acao, pressed && estilos.acaoApertada]}
      onPress={aoTocar}
    >
      <Text style={[estilos.acaoTexto, noAzul && estilos.branco]}>{rotulo}</Text>
    </Pressable>
  );
}

function Detalhe({ passo, noAzul }: { passo: PassoGuia; noAzul?: boolean }) {
  const sobre = noAzul && estilos.noAzul;
  return (
    <View style={estilos.detalhe}>
      {/* passo com tabela (21/12/2026): o app mostra o texto com as fileiras embaixo, uma por linha */}
      <Text style={[estilos.descricao, noAzul && estilos.branco]}>{semViuva(textoComTabela(passo.descricao, passo.tabela))}</Text>
      {passo.documentos && passo.documentos.length > 0 ? (
        <Text style={[estilos.miudo, sobre]}>{semViuva(`Documentos: ${passo.documentos.join(', ')}`)}</Text>
      ) : null}
      {/* No próximo prazo a lei já está à vista, em cima. */}
      {noAzul ? null : <Text style={estilos.miudo}>{semViuva(passo.fonte)}</Text>}
      <Text style={[estilos.miudo, sobre]}>Conferido em {dataBr(passo.consultadoEm)}</Text>
      {passo.url ? (
        // 44 de altura de toque (auditoria de 30/11/2026: eram 22, e o hitSlop não
        // vale no navegador). O nome falado diz o destino.
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`Abrir a fonte oficial: ${passo.fonte}`}
          style={estilos.fonteToque}
          onPress={() => Linking.openURL(passo.url!)}
        >
          <Text style={[estilos.fonteLink, noAzul && estilos.branco]}>Abrir a fonte oficial</Text>
        </Pressable>
      ) : null}
      {passo.naoVerificado ? <Text style={[estilos.aviso, noAzul && estilos.avisoNoAzul]}>Orientação, sem lei lida. Confira na fonte antes de agir.</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  branco: { color: cor.papel },
  noAzul: { color: cor.blocoClaro },
  grande: { borderRadius: raio.blocoCor, backgroundColor: cor.no, paddingHorizontal: 20, paddingTop: 18, paddingBottom: 12 },
  grandeLargo: { paddingHorizontal: 26, paddingTop: 24, paddingBottom: 16 },
  grandeDeLuto: { backgroundColor: cor.blocoNoite },
  // Sem espaço ao lado do tempo ("há 11 meses" a 320), o adesivo desce.
  grandeTopo: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', columnGap: 10 },
  adesivo: { marginTop: 6 },
  data: { fontSize: 15.5, lineHeight: 21, fontFamily: fonte.regular, fontVariant: ['tabular-nums'], marginTop: 4 },
  grandeTitulo: { fontSize: 21, lineHeight: 26, color: cor.papel, marginTop: 10 },
  tipo: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 9, rowGap: 6, marginTop: 10 },
  tipoTexto: { flexShrink: 1, fontSize: 13.5, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2, fontVariant: ['tabular-nums'] },
  pilula: { minHeight: 42, paddingHorizontal: 20, borderRadius: raio.botao },
  pilulaTexto: { fontSize: 15 },

  bloco: { borderRadius: raio.blocoCor, paddingHorizontal: 18, paddingTop: 16, paddingBottom: 6 },
  linha: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  textos: { flex: 1 },
  titulo: { fontSize: 19, lineHeight: 23.5, color: cor.tinta },
  tituloFeito: { color: cor.tinta2 },

  detalhe: { marginTop: 12, gap: 6 },
  descricao: { fontSize: 14.5, lineHeight: 22, fontFamily: fonte.regular, color: cor.tinta },
  miudo: { fontSize: 13, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2 },
  fonteToque: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  fonteLink: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.noEscuro, textDecorationLine: 'underline' },
  aviso: { fontSize: 13, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.ambarTexto },
  avisoNoAzul: { color: cor.amarelo },

  acoes: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 6 },
  acao: { minHeight: 44, justifyContent: 'center' },
  acaoApertada: { opacity: 0.7 },
  acaoTexto: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
});

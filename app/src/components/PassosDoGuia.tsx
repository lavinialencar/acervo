// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import type { PendenciaRow } from '../db';
import { dataDoPrazo, tempoDoPrazo } from '../logic/central';
import type { FundoDeBloco } from '../logic/cores';
import { blocoDoPrazo } from '../logic/guiaCartoes';
import type { EstadoDoPasso } from '../logic/passoFeito';
import { diasAte } from '../logic/prazo';
import { textoComTabela } from '../logic/tabelaDoPasso';
import { hifenQueNaoQuebra, parentesesJuntos, semViuva } from '../logic/texto';
import { dataBr } from '../logic/validadeDocumento';
import { cor, fonte, raio } from '../theme/tokens';
import type { PassoGuia } from '../types/modelo';
import { ROTULO_PRAZO } from './BadgeTipoPrazo';
import { Adesivo, Etiqueta, tituloDoBloco } from './Bloco';
import { BotaoPequeno } from './BotaoPequeno';
import type { NomeDesenho } from './desenhosGerados';
import { IconeCerto } from './Icones';
import { larguraDoTexto, Quadro, RECUO_DA_LINHA, TextosDaLinha } from './LinhaComQuadro';

// Os passos do guia aberto, em lista desde a parte 153 (31/12/2026, escolha dela: "é bem
// melhor no formato de lista"). O próximo prazo vem num bloco azul, com quanto falta em
// letra de título, como o da Central; os outros, em linhas, com o desenho do que o passo
// pede num quadro claro e o círculo de marcar na ponta. Tocar na linha abre o texto da lei.

type Props = {
  passo: PassoGuia;
  pendencia?: PendenciaRow;
  aberto: boolean;
  aoAbrir: () => void;
  aoMarcar: () => void;
};

// O que está entre parênteses desce inteiro; sem ele, a última palavra não fica sozinha.
function tituloDoProximo(titulo: string): string {
  const junto = parentesesJuntos(hifenQueNaoQuebra(titulo));
  return junto.endsWith(')') ? junto : semViuva(junto);
}

// Em guia de luto o azul é o escuro, e sem adesivo.
export function ProximoPrazo({ passo, pendencia, aberto, aoAbrir, aoMarcar, largo, luto }: Props & { pendencia: PendenciaRow; largo: boolean; luto: boolean }) {
  const tempo = tempoDoPrazo(pendencia.data_vencimento);
  const letra = largo ? 60 : tempo.length > 8 ? 36 : 46;
  return (
    <View style={[estilos.grande, largo && estilos.grandeLargo, luto && estilos.grandeDeLuto]}>
      <View style={estilos.grandeTopo}>
        <Text style={[tituloDoBloco, estilos.branco, { fontSize: letra, lineHeight: Math.round(letra * 1.08), letterSpacing: -letra * 0.025 }]}>{tempo}</Text>
        {luto ? <Etiqueta texto={ROTULO_PRAZO[passo.tipoPrazo]} style={estilos.selo} /> : <Adesivo texto={ROTULO_PRAZO[passo.tipoPrazo]} style={estilos.adesivo} />}
      </View>
      <Text style={[estilos.data, estilos.branco]}>{dataDoPrazo(pendencia.data_vencimento, 'prazo')}</Text>
      <Text style={[tituloDoBloco, estilos.grandeTitulo]}>{tituloDoProximo(passo.titulo)}</Text>
      {aberto ? <Detalhe passo={passo} noAzul /> : null}
      <View style={estilos.acoes}>
        <AcaoEmTexto rotulo={aberto ? 'Fechar' : 'Ver o passo'} expandido={aberto} noAzul aoTocar={aoAbrir} />
        <BotaoPequeno rotulo="Marcar feito" accessibilityLabel={`Marcar feito: ${passo.titulo}`} aoTocar={aoMarcar} pilula={estilos.pilula} estiloTexto={estilos.pilulaTexto} />
      </View>
    </View>
  );
}

export function LinhaDoPasso({
  passo,
  pendencia,
  aberto,
  aoAbrir,
  aoMarcar,
  estado,
  fundo,
  desenho,
  tamanho,
  largura,
}: Props & {
  estado: EstadoDoPasso;
  fundo: FundoDeBloco;
  // Sem desenho nenhum no guia (luto), a lista vai só com o texto.
  desenho: NomeDesenho | null;
  tamanho: number;
  largura: number;
}) {
  const feito = estado === 'feito';
  const prazo = blocoDoPrazo(passo);
  // "sem prazo" só no passo que não tem prazo; o de prazo da lei que não conta em dias do
  // evento diz "sem data" (auditoria de 21/12/2026, item 7).
  const nota = feito
    ? 'feito'
    : pendencia
      ? quando(pendencia.data_vencimento)
      : prazo
        ? `${prazo.numero} ${prazo.unidade}`
        : passo.tipoPrazo === 'sem_prazo'
          ? 'sem prazo'
          : 'sem data';
  // Recomendação nunca passa por obrigação: o tipo do prazo fica escrito na linha.
  const tipo = passo.tipoPrazo === 'sem_prazo' ? null : ROTULO_PRAZO[passo.tipoPrazo];
  const podeMarcar = estado !== 'sem-evento';
  return (
    <View style={[estilos.passo, aberto && estilos.passoAberto]}>
      <View style={estilos.linha}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={[passo.titulo, nota, tipo].filter(Boolean).join(', ')}
          // No navegador o accessibilityState não vira aria-expanded.
          aria-expanded={aberto}
          style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
            estilos.toque,
            !desenho && estilos.toqueSemQuadro,
            !podeMarcar && estilos.toqueAteABorda,
            (pressed || hovered) && estilos.toqueApertado,
          ]}
          onPress={aoAbrir}
        >
          {desenho ? <Quadro desenho={desenho} fundo={feito ? 'fosco' : fundo} tamanho={tamanho} /> : null}
          <TextosDaLinha
            titulo={passo.titulo}
            nota={nota}
            tipo={tipo}
            largura={larguraDoTexto(largura, desenho ? tamanho : -14, podeMarcar ? 46 : 2)}
            quieto={feito}
          />
        </Pressable>
        {podeMarcar ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${feito ? 'Desmarcar' : 'Marcar feito'}: ${passo.titulo}`}
            style={estilos.marcar}
            onPress={aoMarcar}
          >
            {({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => (
              <View style={[estilos.circulo, feito ? estilos.circuloFeito : (pressed || hovered) && estilos.circuloSobre]}>
                {feito ? <IconeCerto corTraco={cor.papel} tamanho={18} /> : null}
              </View>
            )}
          </Pressable>
        ) : null}
      </View>
      {aberto ? (
        <View style={estilos.dentro}>
          <Detalhe passo={passo} />
          <AcaoEmTexto rotulo="Fechar" falado={`Fechar: ${passo.titulo}`} aoTocar={aoAbrir} />
        </View>
      ) : null}
    </View>
  );
}

// "22 dias, até 22/01/2027" no que vem; "passou em 16/12/2026, há 15 dias" no que passou.
function quando(iso: string): string {
  const partes = [tempoDoPrazo(iso), dataDoPrazo(iso, 'prazo')];
  return (diasAte(iso) < 0 ? partes.reverse() : partes).join(', ');
}

function AcaoEmTexto({ rotulo, falado, expandido, noAzul, aoTocar }: { rotulo: string; falado?: string; expandido?: boolean; noAzul?: boolean; aoTocar: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={falado}
      {...(expandido === undefined ? null : { 'aria-expanded': expandido })}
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
      <Text style={[estilos.descricao, noAzul && estilos.branco]}>{semViuva(textoComTabela(passo.descricao, passo.tabela)).replace(/R\$ (?=\d)/g, 'R$\u00a0')}</Text>
      {passo.documentos && passo.documentos.length > 0 ? (
        <Text style={[estilos.miudo, sobre]}>{semViuva(`Documentos: ${passo.documentos.join(', ')}`)}</Text>
      ) : null}
      <Text style={[estilos.miudo, sobre]}>{semViuva(passo.fonte)}</Text>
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
  // Sem espaço ao lado do tempo ("há 11 meses" a 320), a etiqueta desce.
  grandeTopo: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', columnGap: 10 },
  selo: { marginTop: 8 },
  adesivo: { marginTop: 12, marginRight: 4 },
  data: { fontSize: 15.5, lineHeight: 21, fontFamily: fonte.regular, fontVariant: ['tabular-nums'], marginTop: 4 },
  grandeTitulo: { fontSize: 21, lineHeight: 26, color: cor.papel, marginTop: 10 },
  pilula: { minHeight: 42, paddingHorizontal: 20, borderRadius: raio.botao },
  pilulaTexto: { fontSize: 15 },

  // O passo aberto vira uma caixa clara, pra o texto da lei não se soltar do nome dele.
  passo: { borderRadius: 24 },
  passoAberto: { backgroundColor: cor.fosco, marginVertical: 4 },
  linha: { flexDirection: 'row', alignItems: 'center', paddingRight: RECUO_DA_LINHA - 8 },
  toque: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingLeft: RECUO_DA_LINHA, paddingVertical: 9, borderRadius: 24 },
  // Sem o círculo de marcar, o nome do passo ia até a borda.
  toqueAteABorda: { paddingRight: 16 },
  toqueApertado: { backgroundColor: cor.fosco },
  // Sem quadro (guia de luto), o respiro é o do texto.
  toqueSemQuadro: { paddingVertical: 12 },
  dentro: { paddingHorizontal: RECUO_DA_LINHA + 4, paddingBottom: 6 },
  marcar: { width: 46, height: 46, marginLeft: 6, alignItems: 'center', justifyContent: 'center' },
  circulo: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: cor.fracoMais, alignItems: 'center', justifyContent: 'center', backgroundColor: cor.papel },
  circuloSobre: { borderColor: cor.no, backgroundColor: cor.noClaro },
  circuloFeito: { borderColor: cor.no, backgroundColor: cor.no },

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

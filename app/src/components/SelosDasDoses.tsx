// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { carimboDaData, dosesPorVacina, proximaNaCarteira, type RegistroSaude } from '../logic/saude';
import { hifenQueNaoQuebra, semViuva } from '../logic/texto';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte, raio } from '../theme/tokens';
import { IconeMais } from './Icones';

type Categoria = RegistroSaude['categoria'];

// Um bloco por vacina, com as doses em carimbos numa fila (proposta 47, 01/01/2027, parte 170; os carimbos são da parte 156).
// O + tracejado anota outra dose da mesma e, quando a carteira traz a próxima data, ela vem escrita embaixo dele. O lote e a
// marca ficam a um toque. Nada aqui diz se está em dia.
export function SelosDasDoses({
  doses,
  deQuemMorreu,
  aoAbrir,
  aoAnotar,
  comNova,
}: {
  doses: RegistroSaude[];
  deQuemMorreu: boolean;
  aoAbrir: (registroId: string) => void;
  aoAnotar: (dose?: { nome: string; categoria: Categoria }) => void;
  // O lugar de outra vacina: um só por tela.
  comNova: boolean;
}) {
  const colunas = useLarguraDaTela() >= 640 ? 2 : 1;
  const vaga = [estilos.vaga, { width: `${100 / colunas}%` as const }];
  const grupos = dosesPorVacina(doses);
  return (
    <View style={estilos.grade}>
      {grupos.map((g) => {
        const proximas = deQuemMorreu ? [] : g.doses.map((d) => proximaNaCarteira(d, doses)).filter((p) => p !== null);
        const nova = { nome: g.nome, categoria: g.doses[0].categoria };
        return (
          <View key={`${nova.categoria} ${g.doses[0].id}`} style={vaga}>
            <View style={estilos.bloco}>
              <View style={estilos.alto}>
                <Text style={estilos.nome}>{semViuva(hifenQueNaoQuebra(g.nome))}</Text>
                <Text style={estilos.conta}>{g.doses.length === 1 ? '1\u00a0dose' : `${g.doses.length}\u00a0doses`}</Text>
              </View>
              <View style={estilos.fila}>
                {g.doses.map((d) => (
                  <Carimbo key={d.id} dose={d} apagado={deQuemMorreu} aoTocar={() => aoAbrir(d.id)} />
                ))}
                {(proximas.length > 0 ? proximas : deQuemMorreu ? [] : [null]).map((proxima, i) => (
                  <Pressable
                    key={`nova${i}`}
                    accessibilityRole="button"
                    accessibilityLabel={proxima ? `${g.nome}, próxima na carteira: ${proxima}. Anotar` : `${g.nome}, anotar outra dose`}
                    style={({ pressed }) => [estilos.dose, pressed && estilos.apertado]}
                    onPress={() => aoAnotar(nova)}
                  >
                    <View style={[estilos.carimbo, estilos.vazio]}>
                      <IconeMais corTraco={cor.noEscuro} tamanho={22} />
                    </View>
                    {proxima ? <Text style={[estilos.qual, estilos.azul]}>{`na carteira\n${proxima}`}</Text> : null}
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        );
      })}
      {comNova ? (
        <View style={vaga}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [estilos.outra, pressed && estilos.apertado]}
            onPress={() => aoAnotar()}
          >
            <Text style={estilos.outraTexto}>{grupos.length > 0 ? 'Anotar outra vacina' : 'Anotar uma dose'}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

function Carimbo({ dose, apagado, aoTocar }: { dose: RegistroSaude; apagado: boolean; aoTocar: () => void }) {
  const data = carimboDaData(dose);
  // Quem morreu não tem o azul.
  const tinta = apagado ? cor.fraco : data.escrita ? cor.no : cor.fracoMais;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[dose.nome, dose.dose, data.falada].filter(Boolean).join(', ')}
      style={({ pressed }) => [estilos.dose, pressed && estilos.apertado]}
      onPress={aoTocar}
    >
      <View style={[estilos.carimbo, { borderColor: tinta }]}>
        <View style={[estilos.anel, { borderColor: tinta }]}>
          {data.linhas.map((l) => (
            <Text key={l} style={[estilos.data, { color: data.escrita && !apagado ? cor.noEscuro : cor.fraco }]}>
              {l}
            </Text>
          ))}
        </View>
      </View>
      {dose.dose ? (
        <Text style={estilos.qual} numberOfLines={2}>
          {dose.dose}
        </Text>
      ) : null}
    </Pressable>
  );
}

const redondo = { alignItems: 'center', justifyContent: 'center' } as const;
const LADO = 76;
const estilos = StyleSheet.create({
  // Cinco de cada lado da vaga fazem o vão de dez. Em porcentagem, pra não remontar ao girar.
  grade: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 10, marginHorizontal: 11 },
  vaga: { paddingHorizontal: 5 },
  bloco: { flexGrow: 1, borderRadius: raio.blocoCor, backgroundColor: cor.fosco, paddingHorizontal: 18, paddingTop: 14, paddingBottom: 16, gap: 12 },
  alto: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 },
  nome: { flexShrink: 1, fontSize: 19, lineHeight: 24, fontFamily: fonte.titulo, letterSpacing: -0.3, color: cor.tinta },
  conta: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
  fila: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  dose: { width: LADO, alignItems: 'center', gap: 6 },
  apertado: { opacity: 0.8 },
  carimbo: { width: LADO, height: LADO, borderRadius: LADO / 2, borderWidth: 2, padding: 3, backgroundColor: cor.papel },
  anel: { ...redondo, flex: 1, borderRadius: LADO / 2, borderWidth: 1 },
  vazio: { ...redondo, borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.fracoMais, backgroundColor: 'transparent' },
  data: { fontSize: 13, lineHeight: 16, fontFamily: fonte.titulo, fontVariant: ['tabular-nums'] },
  qual: { fontSize: 12.5, lineHeight: 16, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center', fontVariant: ['tabular-nums'] },
  azul: { color: cor.noEscuro, fontFamily: fonte.medio },
  outra: { ...redondo, flexGrow: 1, minHeight: 60, borderRadius: raio.blocoCor, borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.fracoMais, paddingHorizontal: 16 },
  outraTexto: { fontSize: 16, lineHeight: 21, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
});

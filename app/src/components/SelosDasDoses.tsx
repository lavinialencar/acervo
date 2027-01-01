// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { carimboDaData, proximaNaCarteira, type RegistroSaude } from '../logic/saude';
import { hifenQueNaoQuebra, semViuva } from '../logic/texto';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { cor, fonte } from '../theme/tokens';
import { IconeMais } from './Icones';

// As doses como selos da caderneta (01/01/2027, parte 156, escolha dela): a dose tomada no
// carimbo com a data, a próxima que está escrita no papel em contorno, e no fim o lugar da
// dose nova. O lote e a marca ficam a um toque. Nada aqui diz se está em dia.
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
  aoAnotar: (nome?: string) => void;
  // O lugar da dose nova: um só por tela.
  comNova: boolean;
}) {
  const colunas = useLarguraDaTela() >= 640 ? 4 : 2;
  const vaga = [estilos.vaga, { width: `${100 / colunas}%` as const }];
  // Quem morreu não tem próxima nem o azul.
  const tinta = deQuemMorreu ? cor.fraco : cor.no;
  return (
    <View style={estilos.grade}>
      {doses.map((d) => {
        const data = carimboDaData(d);
        const proxima = deQuemMorreu ? null : proximaNaCarteira(d, doses);
        const dose = d.dose || (d.categoria === 'vacina' ? null : 'anotado');
        return (
          <React.Fragment key={d.id}>
            <View style={vaga}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={[d.nome, d.dose, data.falada].filter(Boolean).join(', ')}
                style={({ pressed }) => [estilos.quadro, pressed && estilos.apertado]}
                onPress={() => aoAbrir(d.id)}
              >
                <View style={[estilos.carimbo, { borderColor: data.escrita ? tinta : cor.fracoMais }]}>
                  <View style={[estilos.anel, { borderColor: data.escrita ? tinta : cor.fracoMais }]}>
                    {data.linhas.map((l) => (
                      <Text key={l} style={[estilos.data, { color: data.escrita && !deQuemMorreu ? cor.noEscuro : cor.fraco }]}>
                        {l}
                      </Text>
                    ))}
                  </View>
                </View>
                <Nome nome={d.nome} frase={dose} />
              </Pressable>
            </View>
            {proxima ? (
              <View style={vaga}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${d.nome}, próxima na carteira: ${proxima}. Anotar`}
                  style={({ pressed }) => [estilos.quadro, estilos.vazio, pressed && estilos.apertado]}
                  onPress={() => aoAnotar(d.nome)}
                >
                  <View style={[estilos.carimbo, estilos.carimboVazio]}>
                    <IconeMais corTraco={cor.noEscuro} tamanho={24} />
                  </View>
                  <Nome nome={d.nome} frase={`na carteira: ${proxima}`} azul />
                </Pressable>
              </View>
            ) : null}
          </React.Fragment>
        );
      })}
      {comNova ? (
        <View style={vaga}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Anotar uma dose"
            style={({ pressed }) => [estilos.quadro, estilos.vazio, estilos.nova, pressed && estilos.apertado]}
            onPress={() => aoAnotar()}
          >
            <View style={estilos.mais}>
              <IconeMais corTraco={cor.noEscuro} tamanho={22} />
            </View>
            <Text style={[estilos.nome, estilos.azul]}>Anotar uma{'\u00a0'}dose</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

function Nome({ nome, frase, azul }: { nome: string; frase: string | null; azul?: boolean }) {
  return (
    <View style={estilos.textos}>
      <Text style={estilos.nome}>{semViuva(hifenQueNaoQuebra(nome))}</Text>
      {frase ? <Text style={[estilos.dose, azul && estilos.azul]}>{frase}</Text> : null}
    </View>
  );
}

const redondo = { alignItems: 'center', justifyContent: 'center' } as const;
const estilos = StyleSheet.create({
  // Cinco de cada lado da vaga fazem o vão de dez. Em porcentagem, pra não remontar ao girar.
  grade: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 10, marginHorizontal: 11 },
  vaga: { paddingHorizontal: 5 },
  quadro: { flexGrow: 1, minHeight: 186, borderRadius: 24, backgroundColor: cor.fosco, alignItems: 'center', gap: 12, paddingHorizontal: 10, paddingTop: 18, paddingBottom: 16 },
  vazio: { backgroundColor: cor.papel, borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.fracoMais, paddingHorizontal: 8.5, paddingTop: 16.5, paddingBottom: 14.5 },
  nova: { justifyContent: 'center' },
  apertado: { opacity: 0.85 },
  carimbo: { width: 92, height: 92, borderRadius: 46, borderWidth: 2.5, padding: 4, backgroundColor: cor.papel },
  anel: { ...redondo, flex: 1, borderRadius: 42, borderWidth: 1 },
  carimboVazio: { ...redondo, borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.fracoMais },
  data: { fontSize: 15, lineHeight: 18, fontFamily: fonte.titulo, fontVariant: ['tabular-nums'] },
  mais: { ...redondo, width: 44, height: 44, borderRadius: 22, backgroundColor: cor.blocoLilasClaro },
  textos: { alignItems: 'center', gap: 1, maxWidth: '100%' },
  nome: { fontSize: 15.5, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta, textAlign: 'center' },
  dose: { fontSize: 13.5, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center', fontVariant: ['tabular-nums'] },
  azul: { color: cor.noEscuro, fontFamily: fonte.semiNegrito },
});

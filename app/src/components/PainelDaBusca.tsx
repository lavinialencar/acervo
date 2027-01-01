// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Documento } from '../db/documentos';
import { DESENHO_DA_FAMILIA, desenhoDoTipo, ROTULO_FAMILIA, type GrupoFamilia } from '../logic/acervo';
import { MARGEM_DO_BLOCO, type MedidasDosBlocos } from '../logic/blocos';
import { tempoDoPrazo } from '../logic/central';
import { COR_DA_FAMILIA } from '../logic/cores';
import type { FamiliaDocumento } from '../logic/familiaDocumento';
import { dataBr } from '../logic/validadeDocumento';
import { cor, fonte, raio } from '../theme/tokens';
import { Desenho } from './Desenhos';
import { Grupo, Linha, TituloDeGrupo } from './Lista';

// A busca aberta e ainda vazia (01/01/2027, parte 156, escolha dela): o que a pessoa procurou
// por último, o documento que vence primeiro e as famílias, nas cores de documento. Fica no
// lugar dos blocos do Acervo enquanto o campo está aberto.
export function PainelDaBusca({
  buscas,
  vencem,
  familias,
  medidas,
  linhaDoDocumento,
  aoBuscar,
  aoLimpar,
  aoAbrirDocumento,
  aoAbrirFamilia,
}: {
  buscas: string[];
  vencem: (Documento & { validade: string })[];
  familias: GrupoFamilia<Documento>[];
  medidas: MedidasDosBlocos;
  // "Ana Lima, 21/01/2027".
  linhaDoDocumento: (d: Documento, data: string) => string;
  aoBuscar: (texto: string) => void;
  aoLimpar: () => void;
  aoAbrirDocumento: (d: Documento) => void;
  aoAbrirFamilia: (f: FamiliaDocumento) => void;
}) {
  const largo = medidas.colunas === 3;
  // "Identidade" não cabe em quatro por fileira numa tela de 375, nem na metade da direita a 1024.
  const colunas = !largo && medidas.largura >= 356 ? 4 : 3;
  const metade = largo ? { flex: 1 } : null;
  const doLado = { paddingHorizontal: medidas.margem - MARGEM_DO_BLOCO };
  return (
    <View style={doLado}>
      {buscas.length > 0 ? (
        <View>
          <View style={estilos.cabeca}>
            <Text style={estilos.titulo} accessibilityRole="header">
              Você procurou
            </Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Limpar o que você procurou" style={({ pressed }) => [estilos.limpar, pressed && estilos.apertado]} onPress={aoLimpar}>
              <Text style={estilos.limparTexto}>Limpar</Text>
            </Pressable>
          </View>
          <View style={estilos.pilulas}>
            {buscas.map((b) => (
              <Pressable
                key={b}
                accessibilityRole="button"
                accessibilityLabel={`Procurar de novo: ${b}`}
                style={({ pressed }) => [estilos.pilula, pressed && estilos.pilulaApertada]}
                onPress={() => aoBuscar(b)}
              >
                <Text style={estilos.pilulaTexto} numberOfLines={1}>
                  {b}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}
      <View style={largo && estilos.metades}>
        {vencem.length > 0 ? (
          <View style={metade}>
            <TituloDeGrupo titulo="Vence primeiro" />
            <Grupo>
              {vencem.map((d, i) => (
                <Linha
                  key={d.id}
                  primeira={i === 0}
                  icone={<Desenho nome={desenhoDoTipo(d.tipoDocumento)} tamanho={36} corpo />}
                  titulo={d.nome}
                  frase={linhaDoDocumento(d, dataBr(d.validade))}
                  // A validade é só o dia: ao meio-dia, pra não virar a véspera em Brasília.
                  destaque={tempoDoPrazo(`${d.validade}T12:00:00`)}
                  indicador="nenhum"
                  aoTocar={() => aoAbrirDocumento(d)}
                />
              ))}
            </Grupo>
          </View>
        ) : null}
        {familias.length > 0 ? (
          <View style={metade}>
            <TituloDeGrupo titulo="Por tipo" />
            <View style={estilos.grade}>
              {familias.map(({ familia, documentos }) => (
                <View key={familia} style={[estilos.vaga, { width: `${100 / colunas}%` }]}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${ROTULO_FAMILIA[familia]}: ${documentos.length} ${documentos.length === 1 ? 'documento' : 'documentos'}`}
                    style={({ pressed }) => [estilos.quadro, { backgroundColor: cor[COR_DA_FAMILIA[familia]] }, pressed && estilos.apertado]}
                    onPress={() => aoAbrirFamilia(familia)}
                  >
                    <Text style={estilos.quadroNome} numberOfLines={1}>
                      {familia === 'registro' ? 'Registro' : ROTULO_FAMILIA[familia]}
                    </Text>
                    <Text style={estilos.quadroNumero}>{documentos.length}</Text>
                    <View style={estilos.quadroDesenho} aria-hidden pointerEvents="none">
                      <Desenho nome={DESENHO_DA_FAMILIA[familia]} tamanho={36} corpo />
                    </View>
                  </Pressable>
                </View>
              ))}
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  metades: { flexDirection: 'row' },
  cabeca: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 16 },
  titulo: { fontSize: 18, lineHeight: 22, fontFamily: fonte.titulo, color: cor.tinta },
  limpar: { minHeight: 44, justifyContent: 'center' },
  limparTexto: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  pilulas: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: MARGEM_DO_BLOCO },
  pilula: { minHeight: 44, maxWidth: '100%', justifyContent: 'center', borderRadius: raio.botao, backgroundColor: cor.fosco, paddingHorizontal: 16 },
  pilulaApertada: { backgroundColor: cor.noClaro2 },
  pilulaTexto: { fontSize: 14.5, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  // Quatro de cada lado da vaga fazem o vão de oito; a margem devolve os da ponta.
  grade: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 8, marginHorizontal: MARGEM_DO_BLOCO - 4 },
  vaga: { paddingHorizontal: 4 },
  quadro: { height: 104, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 11, justifyContent: 'space-between' },
  apertado: { opacity: 0.85 },
  quadroNome: { fontSize: 12.5, lineHeight: 17, letterSpacing: -0.2, fontFamily: fonte.semiNegrito, color: cor.tinta },
  quadroNumero: { fontSize: 19, lineHeight: 23, fontFamily: fonte.titulo, color: cor.tinta, fontVariant: ['tabular-nums'] },
  quadroDesenho: { position: 'absolute', right: 8, bottom: 9 },
});

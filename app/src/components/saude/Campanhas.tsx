// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { pedirPermissaoAvisos } from '../../avisos';
import { campanhasDe, ehUf, ESTADOS, estadoDe, faltaNascimento, precisaDoEstado, UFS, type Uf } from '../../logic/campanhas';
import type { PessoaGuardada } from '../../db/pessoas';
import { semViuva } from '../../logic/texto';
import { cor, fonte } from '../../theme/tokens';
import { Escolhas } from '../Escolhas';
import { Grupo, Linha, TituloDeGrupo } from '../Lista';

const OPCOES = UFS.map((uf) => ({ valor: uf, rotulo: uf, falado: ESTADOS[uf] }));

// As campanhas de vacinação do governo na tela Vacinas do perfil (parte 161): a época de
// cada uma, o estado, quando muda a data, e o aviso, que vem ligado.
export function Campanhas({
  pessoa,
  todas,
  aoMudar,
  aoPorNascimento,
}: {
  pessoa: PessoaGuardada;
  todas: PessoaGuardada[];
  aoMudar: (campos: { uf?: Uf; semCampanhas?: boolean }) => void;
  aoPorNascimento: () => void;
}) {
  const [escolhendo, setEscolhendo] = useState(false);
  const campanhas = campanhasDe(pessoa, todas);
  const falta = faltaNascimento(pessoa);
  if (campanhas.length === 0 && !falta) return null;
  const uf = estadoDe(pessoa, todas);
  const ligado = !pessoa.semCampanhas;
  return (
    <>
      <TituloDeGrupo
        titulo="Campanhas do governo"
        frase={falta ? 'As campanhas de gente vão pela idade.' : 'Quando a época chega perto, aparece na Central.'}
      />
      <Grupo>
        {falta ? (
          <Linha primeira titulo="Pôr a data de nascimento" frase="Pra saber em quais campanhas entra" aoTocar={aoPorNascimento} />
        ) : (
          <>
            {campanhas.map((c, i) => (
              <View key={c.id} style={[estilos.campanha, i > 0 && estilos.fio]}>
                <Text style={estilos.nome}>{c.nome}</Text>
                <Text style={estilos.quem}>{semViuva(c.quem)}</Text>
                <Text style={estilos.frase}>{semViuva(c.frase)}</Text>
              </View>
            ))}
            {precisaDoEstado(campanhas) ? (
              <Linha
                titulo="Estado"
                valor={uf ? ESTADOS[uf] : 'Escolher'}
                indicador="nenhum"
                expandida={escolhendo}
                aoTocar={() => setEscolhendo(!escolhendo)}
              />
            ) : null}
            {escolhendo ? (
              <Escolhas
                sobreCinza
                style={estilos.estados}
                rotulo="Estado onde mora"
                opcoes={OPCOES}
                valor={uf ?? ''}
                aoEscolher={(novo) => {
                  if (!ehUf(novo)) return;
                  setEscolhendo(false);
                  aoMudar({ uf: novo });
                }}
              />
            ) : null}
            <Pressable
              accessibilityRole="switch"
              accessibilityLabel="Avisar das campanhas"
              accessibilityState={{ checked: ligado }}
              aria-checked={ligado}
              style={({ pressed }) => [estilos.aviso, estilos.fio, pressed && estilos.apertado]}
              onPress={() => {
                aoMudar({ semCampanhas: ligado });
                if (!ligado) pedirPermissaoAvisos().catch(() => {});
              }}
            >
              <Text style={estilos.avisoTexto}>Avisar das campanhas</Text>
              <Switch
                pointerEvents="none"
                accessibilityElementsHidden
                aria-hidden
                importantForAccessibility="no-hide-descendants"
                trackColor={{ false: cor.fracoMais, true: cor.no }}
                ios_backgroundColor={cor.fracoMais}
                thumbColor={cor.papel}
                // No navegador a bolinha ligada tem cor própria, um verde que não é daqui.
                {...(Platform.OS === 'web' ? ({ activeThumbColor: cor.papel, tabIndex: -1 } as object) : null)}
                value={ligado}
              />
            </Pressable>
          </>
        )}
      </Grupo>
    </>
  );
}

const estilos = StyleSheet.create({
  campanha: { paddingVertical: 13, paddingLeft: 14, paddingRight: 14, gap: 2 },
  fio: { borderTopWidth: 1.5, borderTopColor: cor.papel },
  nome: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  quem: { fontSize: 13, lineHeight: 18, fontFamily: fonte.medio, color: cor.tinta2 },
  frase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
  estados: { paddingHorizontal: 14, paddingBottom: 14, paddingTop: 2 },
  aviso: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 11, paddingHorizontal: 14 },
  avisoTexto: { flex: 1, fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  apertado: { backgroundColor: cor.noClaro2 },
});

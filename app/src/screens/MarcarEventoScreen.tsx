// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { DataEmTresCampos } from '../components/DataEmTresCampos';
import { useComputador } from '../navigation/PilhaDividida';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { getGuia } from '../data/guias';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { contarPrazos, marcarEvento, prazosDoEvento, rotuloCriarPrazos } from '../logic/marcarEvento';
import { camposDeData, lerTresCampos, textoNaPrevia } from '../logic/dataTresCampos';
import { nomeDoEvento, perguntaDaData } from '../logic/eventosGrade';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { semViuva } from '../logic/texto';
import { botaoApertado, botaoNoComputador, botaoPadrao, botaoPadraoTexto, cor, corNoPrazo, fonte, raio, tituloDeTela } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'MarcarEvento'>;
type Atalho = 'hoje' | 'ontem' | 'outro';

// Marcar o que aconteceu (DESIGN.md seção 7, X2, tela final aprovada em
// 01/12/2026): a pergunta da data, atalhos Hoje e Ontem, a data em três
// campos com teclado de número, a prévia dos prazos que vão entrar e o botão
// que diz o resultado ("Criar os 3 prazos"). O erro aparece junto do campo,
// nunca numa janela do navegador (auditoria, P21 e P23).
export function MarcarEventoScreen({ route }: Props) {
  const guia = getGuia(route.params.guiaId);
  const navigation = useNavigation<NavegacaoAba>();
  const hoje = useMemo(() => new Date(), []);
  const inicial = camposDeData(hoje);
  const [dia, setDia] = useState(inicial.dia);
  const [mes, setMes] = useState(inicial.mes);
  const [ano, setAno] = useState(inicial.ano);
  const [atalho, setAtalho] = useState<Atalho>('hoje');
  const [salvando, setSalvando] = useState(false);
  const campoDia = useRef<React.ComponentRef<typeof TextInput>>(null);
  const computador = useComputador();

  useLayoutEffect(() => {
    if (guia) navigation.setOptions({ title: nomeDoEvento(guia) });
  }, [guia, navigation]);

  if (!guia) {
    return (
      <View style={estilos.container}>
        <Text style={estilos.erro}>Guia não encontrado.</Text>
      </View>
    );
  }

  // Quando a data que conta não é o dia do evento (validade da CNH), ela pode
  // estar no futuro; nos outros guias, o evento já aconteceu.
  const podeSerFutura = guia.perguntaData != null;
  const lida = lerTresCampos(dia, mes, ano, { podeSerFutura, hoje });
  const prazos = lida.iso ? prazosDoEvento(guia, lida.iso) : [];

  function usarAtalho(qual: Atalho) {
    setAtalho(qual);
    if (qual === 'outro') {
      setDia('');
      setMes('');
      setAno(String(hoje.getFullYear()));
      campoDia.current?.focus();
      return;
    }
    const d = new Date(hoje);
    if (qual === 'ontem') d.setDate(d.getDate() - 1);
    const c = camposDeData(d);
    setDia(c.dia);
    setMes(c.mes);
    setAno(c.ano);
  }

  async function criar() {
    if (!lida.iso || salvando) return;
    setSalvando(true);
    try {
      await marcarEvento(guia!, lida.iso);
      // Permissão de aviso só agora, quando acabou de nascer prazo com data.
      await pedirPermissaoAvisos();
      await atualizarAvisos();
      // Fecha esta tela antes de ir pra Central, pra aba de onde veio (o
      // guia) não voltar parada na data.
      if (navigation.canGoBack()) navigation.goBack();
      navigation.navigate('Central', { screen: 'CentralInicio' });
    } finally {
      setSalvando(false);
    }
  }

  const mudouCampo = (campo: 'dia' | 'mes' | 'ano', v: string) => {
    setAtalho('outro');
    (campo === 'dia' ? setDia : campo === 'mes' ? setMes : setAno)(v);
  };
  const camposCheios = dia.length > 0 && mes.length > 0 && ano.length === 4;

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
      <Text style={estilos.titulo}>{semViuva(perguntaDaData(guia))}</Text>
      <Text style={estilos.subtitulo}>É daqui que sai cada prazo.</Text>

      <View style={estilos.atalhos} accessibilityRole="radiogroup">
        {(
          [
            ['hoje', 'Hoje'],
            ['ontem', 'Ontem'],
            ['outro', 'Outro dia'],
          ] as [Atalho, string][]
        ).map(([chave, rotulo]) => (
          <Pressable
            key={chave}
            accessibilityRole="radio"
            accessibilityLabel={rotulo}
            accessibilityState={{ checked: atalho === chave }}
            style={[estilos.chip, atalho === chave && estilos.chipAtivo]}
            onPress={() => usarAtalho(chave)}
          >
            <Text style={[estilos.chipTexto, atalho === chave && estilos.chipTextoAtivo]}>{rotulo}</Text>
          </Pressable>
        ))}
      </View>

      <DataEmTresCampos
        style={estilos.data}
        refDia={campoDia}
        valores={{ dia, mes, ano }}
        aoMudar={mudouCampo}
        erro={camposCheios && lida.erro ? lida.erro : undefined}
        campoErrado={lida.campo}
        dica="Exemplo: 19 11 2026"
        idDoErro="erro-data-evento"
      />

      {prazos.length > 0 ? (
        <View style={estilos.previa}>
          <Text style={estilos.previaTitulo}>
            {prazos.length === 1 ? 'Vai entrar 1 prazo com data' : `Vão entrar ${prazos.length} prazos com data`}
          </Text>
          {prazos.map((p) => (
            <View key={p.id} style={estilos.previaLinha}>
              <View style={[estilos.previaNo, { backgroundColor: corNoPrazo[p.tipoPrazo] }]} />
              <Text style={estilos.previaPasso}>{semViuva(p.titulo)}</Text>
              <Text style={estilos.previaData}>{textoNaPrevia(p.vencimentoIso, hoje)}</Text>
            </View>
          ))}
        </View>
      ) : null}

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !lida.iso || salvando }}
        disabled={!lida.iso || salvando}
        style={({ pressed }) => [
          estilos.botao,
          computador && botaoNoComputador,
          (!lida.iso || salvando) && estilos.botaoParado,
          pressed && botaoApertado,
        ]}
        onPress={criar}
      >
        <Text style={estilos.botaoTexto}>{rotuloCriarPrazos(contarPrazos(guia))}</Text>
      </Pressable>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 48, gap: 10 },
  titulo: tituloDeTela,
  subtitulo: { fontSize: 14, color: cor.fraco, fontFamily: fonte.regular, marginTop: -4 },
  atalhos: { flexDirection: 'row', gap: 8, marginTop: 6 },
  // 44 de toque no celular (auditoria de 21/12/2026, item 12; eram 40).
  // Contorno do chip não escolhido em fracoMais, 4,1:1 (item 11; linha dava
  // 1,27:1).
  chip: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: cor.fracoMais,
    borderRadius: 10,
    justifyContent: 'center',
  },
  chipAtivo: { borderColor: cor.no, backgroundColor: cor.noClaro },
  chipTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta },
  chipTextoAtivo: { color: cor.noEscuro },
  data: { marginTop: 8 },
  erro: { fontSize: 13, color: cor.tinta, fontFamily: fonte.semiNegrito },
  previa: {
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: raio.card,
    padding: 12,
    backgroundColor: cor.card,
    gap: 8,
    marginTop: 6,
  },
  previaTitulo: { fontSize: 14, fontFamily: fonte.negrito, color: cor.tinta },
  previaLinha: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  previaNo: { width: 10, height: 10, borderRadius: 5 },
  previaPasso: { flex: 1, fontSize: 13, fontFamily: fonte.regular, color: cor.tinta, lineHeight: 18 },
  previaData: { fontSize: 12, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
  botao: { ...botaoPadrao, marginTop: 8 },
  botaoParado: { opacity: 0.5 },
  botaoTexto: botaoPadraoTexto,
});

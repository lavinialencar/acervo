// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { buscarPessoa, PessoaGuardada, registrarFalecimento } from '../db/pessoas';
import { atualizarAvisos } from '../avisos';
import { CampoData } from '../components/CampoData';
import { TelaErro } from '../components/TelaErro';
import { alerta } from '../logic/alerta';
import { semViuva } from '../logic/texto';
import { useComputador } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import {
  botaoApertado,
  botaoNoComputador,
  botaoPadrao,
  botaoPadraoTexto,
  campoNoComputador,
  cor,
  fonte,
  tituloDeTela,
} from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Falecimento'>;

// Registrar falecimento (24/12/2026, parte 114): para todo aviso do perfil e
// guarda a data. Não apaga nada, e dá pra tirar o registro. No navegador, o
// prazo que já foi pro calendário do celular está fora do alcance do Acervo, e
// a tela diz isso antes.
export function FalecimentoScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const computador = useComputador();
  const [pessoa, setPessoa] = useState<PessoaGuardada | null>(null);
  const [data, setData] = useState<string | null>(null);
  const [faltou, setFaltou] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const p = await buscarPessoa(id);
      if (!p) return navigation.goBack();
      setPessoa(p);
      setData(p.falecimento);
    } catch {
      setErro(true);
    }
  }, [id, navigation]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!pessoa) return <View style={estilos.container} />;

  async function gravar(nova: string | null) {
    setSalvando(true);
    try {
      await registrarFalecimento(id, nova);
      await atualizarAvisos();
      navigation.goBack();
    } catch (e) {
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
      setSalvando(false);
    }
  }

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
      <Text style={estilos.titulo}>{pessoa.falecimento ? 'Falecimento registrado' : 'Registrar falecimento'}</Text>
      <Text style={estilos.texto}>
        {semViuva(
          `Os avisos de ${pessoa.nome} param. Os documentos e o histórico continuam onde estão, e dá pra tirar o registro depois.`
        )}
      </Text>

      <Text style={estilos.pergunta} accessibilityRole="header">
        Qual foi o dia?
      </Text>
      <View style={computador && campoNoComputador}>
        <CampoData
          valor={data}
          aoMudar={(v) => {
            setData(v);
            setFaltou(false);
          }}
          mostrarErro={faltou}
          rotulo="Data do falecimento"
          textoVazio="Escolher a data"
          jaPassou
        />
      </View>
      {faltou && Platform.OS !== 'web' ? <Text style={estilos.aviso}>Escolha a data.</Text> : null}

      {Platform.OS === 'web' ? (
        <Text style={estilos.nota}>
          {semViuva('Prazo que você já pôs no calendário do celular continua lá. O Acervo não alcança o calendário: apague por ele.')}
        </Text>
      ) : null}

      <View style={[estilos.botoes, computador && botaoNoComputador]}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: salvando }}
          disabled={salvando}
          style={({ pressed }) => [botaoPadrao, pressed && botaoApertado, salvando && estilos.ocupado]}
          onPress={() => (data ? gravar(data) : setFaltou(true))}
        >
          <Text style={botaoPadraoTexto}>{pessoa.falecimento ? 'Salvar a data' : 'Registrar'}</Text>
        </Pressable>
        {pessoa.falecimento ? (
          <Pressable accessibilityRole="button" disabled={salvando} style={estilos.tirar} onPress={() => gravar(null)}>
            <Text style={estilos.tirarTexto}>Tirar o registro</Text>
          </Pressable>
        ) : null}
      </View>
      <EspacoDaBarra />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 48 },
  titulo: tituloDeTela,
  texto: { fontSize: 15, lineHeight: 22, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 8 },
  pergunta: { fontSize: 18, lineHeight: 24, fontFamily: fonte.titulo, color: cor.tinta, marginTop: 28, marginBottom: 12 },
  aviso: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 8 },
  nota: { fontSize: 13, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco, marginTop: 16 },
  botoes: { marginTop: 28 },
  ocupado: { opacity: 0.6 },
  tirar: { minHeight: 44, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  tirarTexto: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.fraco },
});

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Escolhas } from '../components/Escolhas';
import { Grupo, Linha, TituloDeGrupo } from '../components/Lista';
import { estilosDaSaude as estilos } from '../components/saude/estilosDaSaude';
import { TopoDoPerfil } from '../components/saude/TopoDoPerfil';
import { TelaErro } from '../components/TelaErro';
import { buscarPessoa, PessoaGuardada } from '../db/pessoas';
import { listarSaude } from '../db/saude';
import { alerta } from '../logic/alerta';
import { nomeNoArquivo } from '../logic/exportarDados';
import { avisoDoResumo, contagemDoResumo, doPeriodo, PERIODOS, resumoEmPdf, textoDoPeriodo, type Periodo } from '../logic/resumoDeSaude';
import type { RegistroSaude } from '../logic/saude';
import { salvarArquivo } from '../logic/salvarArquivo';
import { semViuva } from '../logic/texto';
import { paraDataIso } from '../logic/validadeDocumento';
import { useComputador } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import { botaoApertado, botaoNoComputador, botaoPadrao, botaoPadraoTexto } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'ResumoDeSaude'>;

// O resumo pra levar na consulta (tela 4 do painel, 24/12/2026, DECISOES parte 135): o período, quanto entra de cada
// coisa e o PDF. Tudo feito no aparelho.
export function ResumoDeSaudeScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const computador = useComputador();
  const [dados, setDados] = useState<{ pessoa: PessoaGuardada; registros: RegistroSaude[] } | null>(null);
  const [erro, setErro] = useState(false);
  const [periodo, setPeriodo] = useState<Periodo>('12');

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const [pessoa, registros] = await Promise.all([buscarPessoa(id), listarSaude(id)]);
      if (!pessoa) return navigation.goBack();
      setDados({ pessoa, registros });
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
  if (!dados) return <View style={estilos.container} />;
  const { pessoa, registros } = dados;
  const contagem = contagemDoResumo(doPeriodo(registros, periodo)).filter((l) => l.quantos > 0);

  async function baixar() {
    try {
      const nome = `acervo-resumo-de-saude-${nomeNoArquivo(pessoa.nome)}-${paraDataIso(new Date())}.pdf`;
      await salvarArquivo(nome, resumoEmPdf(pessoa, registros, periodo), 'application/pdf', 'Resumo pra consulta');
    } catch (e) {
      alerta('Não deu pra fazer o PDF', e instanceof Error ? e.message : undefined);
    }
  }

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <TopoDoPerfil titulo="Resumo pra consulta" pessoa={pessoa} />
      <TituloDeGrupo titulo="De quanto tempo?" frase={textoDoPeriodo(periodo)} />
      <Escolhas style={proprios.periodos} rotulo="Período do resumo" opcoes={PERIODOS} valor={periodo} aoEscolher={setPeriodo} />
      <TituloDeGrupo titulo="O que entra" frase="Condição e alergia entram sempre. O que está sem data também." />
      {contagem.length > 0 ? (
        <Grupo>
          {contagem.map((l, i) => (
            <Linha key={l.titulo} primeira={i === 0} titulo={l.titulo} valor={String(l.quantos)} />
          ))}
        </Grupo>
      ) : (
        <Text style={estilos.texto}>Nada anotado nesse período.</Text>
      )}
      {contagem.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [botaoPadrao, estilos.acao, proprios.baixar, computador && botaoNoComputador, pressed && botaoApertado]}
          onPress={baixar}
        >
          <Text style={botaoPadraoTexto}>Baixar o resumo em PDF</Text>
        </Pressable>
      ) : null}
      <Text style={[estilos.texto, proprios.aviso]}>{semViuva(avisoDoResumo(pessoa))}</Text>
      <EspacoDaBarra />
    </ScrollView>
  );
}

const proprios = StyleSheet.create({
  periodos: { paddingHorizontal: 24 },
  baixar: { marginTop: 20 },
  aviso: { marginTop: 14 },
});

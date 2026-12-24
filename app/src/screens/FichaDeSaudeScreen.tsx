// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { IconeMais } from '../components/Icones';
import { Grupo, Linha, TituloDeGrupo } from '../components/Lista';
import { estilosDaSaude as estilos } from '../components/saude/estilosDaSaude';
import { LinhaDeSaude } from '../components/saude/LinhaDeSaude';
import { TopoDoPerfil } from '../components/saude/TopoDoPerfil';
import { TelaErro } from '../components/TelaErro';
import { carteirasDe, listarDocumentos } from '../db/documentos';
import { buscarPessoa, PessoaGuardada } from '../db/pessoas';
import { listarSaude } from '../db/saude';
import { fraseDasVacinas, ordenarPorData, ordenarRemedios, type RegistroSaude, type TipoSaude } from '../logic/saude';
import { semViuva } from '../logic/texto';
import { useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { cor } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'FichaDeSaude'>;
type Dados = { pessoa: PessoaGuardada; temCarteira: boolean; registros: RegistroSaude[] };

// A ficha de saúde de um perfil (24/12/2026, DECISOES parte 135), na ordem do resumo internacional do paciente (IPS): o
// que tem, alergia, o que não caiu bem, remédio, vacina e cirurgia. É o que a pessoa anotou, sem nenhuma conta em cima.
export function FichaDeSaudeScreen({ route }: Props) {
  const { id } = route.params;
  const navigation = useNavigation<NavegacaoAba>();
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState(false);
  const [verArquivados, setVerArquivados] = useState(false);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const [pessoa, documentos, registros] = await Promise.all([
        buscarPessoa(id),
        listarDocumentos(),
        listarSaude(id, { comArquivados: true }),
      ]);
      if (!pessoa) return navigation.goBack();
      setDados({ pessoa, temCarteira: carteirasDe(documentos, id).some((d) => d.arquivos.length > 0), registros });
    } catch {
      setErro(true);
    }
  }, [id, navigation]);
  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );
  useRecarregarAoMudar(carregar);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!dados || dados.pessoa.id !== id) return <View style={estilos.container} />;
  const { pessoa, temCarteira } = dados;
  const vivos = dados.registros.filter((r) => !r.arquivadoEm);
  const arquivados = ordenarPorData(dados.registros.filter((r) => r.arquivadoEm && r.tipo !== 'vacina'));
  const de = (tipo: TipoSaude) => ordenarPorData(vivos.filter((r) => r.tipo === tipo));
  const naoCaiuBem = de('alergia').filter((r) => r.reacaoDe === 'nao-caiu-bem');
  const alergias = de('alergia').filter((r) => r.reacaoDe !== 'nao-caiu-bem');

  const abrir = (r: RegistroSaude) => navigation.navigate('RegistroDeSaude', { id: r.id, pessoaId: id, tipo: r.tipo });
  const grupo = (itens: RegistroSaude[], novo?: { tipo: TipoSaude; rotulo: string }) => (
    <Grupo>
      {itens.map((r, i) => (
        <LinhaDeSaude key={r.id} registro={r} primeira={i === 0} aoTocar={() => abrir(r)} />
      ))}
      {novo ? (
        <Linha
          primeira={itens.length === 0}
          icone={
            <View style={proprios.mais}>
              <IconeMais corTraco={cor.no} tamanho={18} />
            </View>
          }
          titulo={novo.rotulo}
          aoTocar={() => navigation.navigate('RegistroDeSaude', { pessoaId: id, tipo: novo.tipo })}
          indicador="nenhum"
        />
      ) : null}
    </Grupo>
  );

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <TopoDoPerfil titulo="Ficha de saúde" pessoa={pessoa} />
      <Text style={[estilos.texto, proprios.aviso]}>
        {semViuva('Fica só neste aparelho e fora da cópia comum. Pra levar junto, faça a cópia da saúde em Ajustes.')}
      </Text>

      <TituloDeGrupo titulo="Condições" />
      {grupo(de('condicao'), { tipo: 'condicao', rotulo: 'Anotar condição' })}
      <TituloDeGrupo titulo="Alergias" />
      {grupo(alergias, { tipo: 'alergia', rotulo: 'Anotar alergia ou o que não caiu bem' })}
      {naoCaiuBem.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Não caiu bem" />
          {grupo(naoCaiuBem)}
        </>
      ) : null}
      <TituloDeGrupo titulo="Remédios" />
      {grupo(ordenarRemedios(vivos.filter((r) => r.tipo === 'remedio')), { tipo: 'remedio', rotulo: 'Anotar remédio' })}
      <TituloDeGrupo titulo="Vacinas" />
      <Grupo>
        <Linha
          primeira
          titulo="Carteira e doses"
          frase={fraseDasVacinas(de('vacina'), [], temCarteira)}
          aoTocar={() => navigation.navigate('Vacinas', { id })}
        />
      </Grupo>
      <TituloDeGrupo titulo="Cirurgias" />
      {grupo(de('cirurgia'), { tipo: 'cirurgia', rotulo: 'Anotar cirurgia' })}

      {dados.registros.length > 0 ? (
        <View style={estilos.respiro}>
          <Grupo>
            {vivos.length > 0 ? (
              <Linha
                primeira
                titulo="Resumo pra consulta"
                frase="Um PDF com o que está anotado"
                aoTocar={() => navigation.navigate('ResumoDeSaude', { id })}
              />
            ) : null}
            {arquivados.length > 0 ? (
              <Linha
                primeira={vivos.length === 0}
                titulo={verArquivados ? 'Esconder arquivados' : 'Ver arquivados'}
                valor={String(arquivados.length)}
                aoTocar={() => setVerArquivados(!verArquivados)}
                expandida={verArquivados}
                indicador="nenhum"
              />
            ) : null}
          </Grupo>
        </View>
      ) : null}
      {verArquivados && arquivados.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Arquivados" />
          {grupo(arquivados)}
        </>
      ) : null}
      <EspacoDaBarra />
    </ScrollView>
  );
}

const proprios = StyleSheet.create({
  aviso: { marginTop: 14 },
  mais: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: cor.no,
  },
});

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Grupo, Linha, TituloDeGrupo } from '../components/Lista';
import { Campanhas } from '../components/saude/Campanhas';
import { CarteiraDePapel } from '../components/saude/CarteiraDePapel';
import { estilosDaSaude as estilos } from '../components/saude/estilosDaSaude';
import { SelosDasDoses } from '../components/SelosDasDoses';
import { LinhaDeSaude } from '../components/saude/LinhaDeSaude';
import { TopoDoPerfil } from '../components/saude/TopoDoPerfil';
import { TelaErro } from '../components/TelaErro';
import { carteirasDe, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada, salvarPessoa } from '../db/pessoas';
import { listarSaude } from '../db/saude';
import { atualizarAvisos } from '../avisos';
import { alerta } from '../logic/alerta';
import { baixarCarteira } from '../logic/baixarCarteira';
import { arquivosDaCarteira, type NaCarteira } from '../logic/carteira';
import { LE_NO_APARELHO } from '../logic/leitura/lerNoAparelho';
import { ordenarPorData, type RegistroSaude } from '../logic/saude';
import { semViuva } from '../logic/texto';
import { useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Vacinas'>;
type Dados = { pessoa: PessoaGuardada; todas: PessoaGuardada[]; arquivos: NaCarteira[]; registros: RegistroSaude[] };

// As vacinas de um perfil (24/12/2026, DECISOES parte 135; telas 8 e 9 do painel): a carteira de papel, as doses que a
// pessoa anotou e, no pet, vermífugo e antipulgas à parte. Mostra o que está escrito e não calcula nada.
export function VacinasScreen({ route }: Props) {
  const { id } = route.params;
  const navigation = useNavigation<NavegacaoAba>();
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState(false);
  const [baixando, setBaixando] = useState(false);
  const [verArquivadas, setVerArquivadas] = useState(false);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const [todas, documentos, registros] = await Promise.all([
        listarPessoas(),
        listarDocumentos(),
        listarSaude(id, { comArquivados: true }),
      ]);
      const pessoa = todas.find((p) => p.id === id);
      if (!pessoa) return navigation.goBack();
      setDados({
        pessoa,
        todas,
        arquivos: arquivosDaCarteira(carteirasDe(documentos, id)),
        registros: ordenarPorData(registros.filter((r) => r.tipo === 'vacina')),
      });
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
  const { pessoa, todas, arquivos, registros } = dados;
  const pet = pessoa.perfil === 'pet';
  const doses = registros.filter((r) => !r.arquivadoEm);
  const arquivadas = registros.filter((r) => r.arquivadoEm);
  const vacinas = doses.filter((d) => d.categoria === 'vacina');
  const outros = doses.filter((d) => d.categoria !== 'vacina');

  async function baixar() {
    if (baixando) return;
    setBaixando(true);
    try {
      const ficaram = await baixarCarteira(pessoa, doses, arquivos);
      if (ficaram > 0) {
        alerta('Carteira em PDF', ficaram === 1 ? 'Uma foto não abriu e ficou de fora.' : `${ficaram} fotos não abriram e ficaram de fora.`);
      }
    } catch (e) {
      alerta('Não deu pra fazer o PDF', e instanceof Error ? e.message : undefined);
    } finally {
      setBaixando(false);
    }
  }

  async function mudarCampanhas(campos: { uf?: string; semCampanhas?: boolean }) {
    try {
      await salvarPessoa({ id, ...campos });
      await carregar();
      await atualizarAvisos();
    } catch (e) {
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
    }
  }

  const anotar = (dose?: Pick<RegistroSaude, 'nome' | 'categoria'>) => navigation.navigate('RegistroDeSaude', { pessoaId: id, tipo: 'vacina', ...dose });
  const selos = (itens: RegistroSaude[], comNova: boolean) => (
    <SelosDasDoses
      doses={itens}
      deQuemMorreu={Boolean(pessoa.falecimento)}
      aoAbrir={(registroId) => navigation.navigate('RegistroDeSaude', { id: registroId, pessoaId: id, tipo: 'vacina' })}
      aoAnotar={anotar}
      comNova={comNova}
    />
  );

  const lista = (itens: RegistroSaude[]) => (
    <Grupo>
      {itens.map((d, i) => (
        <LinhaDeSaude
          key={d.id}
          registro={d}
          primeira={i === 0}
          semProxima={Boolean(pessoa.falecimento)}
          aoTocar={() => navigation.navigate('RegistroDeSaude', { id: d.id, pessoaId: id, tipo: 'vacina' })}
        />
      ))}
    </Grupo>
  );

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <TopoDoPerfil titulo="Vacinas" pessoa={pessoa} />

      <TituloDeGrupo
        titulo="Carteira"
        frase={pet ? 'A foto da frente e do verso, ou o PDF do veterinário' : 'A foto da frente e do verso, ou o PDF do Meu SUS'}
      />
      <CarteiraDePapel
        pessoaId={id}
        arquivos={arquivos}
        aoVerDocumento={(documentoId) => navigation.navigate('Documento', { id: documentoId })}
      />

      <TituloDeGrupo
        titulo="Doses"
        frase="O Acervo mostra o que está anotado. Ele não calcula reforço nem diz se está em dia."
      />
      {selos(vacinas, true)}
      {outros.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Vermífugo e antipulgas" />
          {selos(outros, false)}
        </>
      ) : null}
      <Campanhas
        pessoa={pessoa}
        todas={todas}
        aoMudar={mudarCampanhas}
        aoPorNascimento={() => navigation.navigate('PessoaDados', { id })}
      />
      {arquivos.length + registros.length > 0 ? (
        <View style={estilos.respiro}>
          <Grupo>
            {LE_NO_APARELHO && arquivos.length > 0 ? (
              <Linha
                primeira
                titulo="Ler as doses da carteira"
                frase="No seu aparelho. Você confere antes de guardar"
                aoTocar={() => navigation.navigate('LerCarteira', { id })}
              />
            ) : null}
            {arquivos.length + doses.length > 0 ? (
              <Linha
                primeira={!LE_NO_APARELHO || arquivos.length === 0}
                titulo={baixando ? 'Fazendo o PDF…' : 'Baixar a carteira em PDF'}
                frase={pet ? 'Pra hotel, viagem e veterinário novo' : 'Pra escola, viagem e consulta'}
                aoTocar={baixar}
                indicador="nenhum"
              />
            ) : null}
            {arquivadas.length > 0 ? (
              <Linha
                primeira={arquivos.length + doses.length === 0}
                titulo={verArquivadas ? 'Esconder arquivadas' : 'Ver arquivadas'}
                valor={String(arquivadas.length)}
                aoTocar={() => setVerArquivadas(!verArquivadas)}
                expandida={verArquivadas}
                indicador="nenhum"
              />
            ) : null}
          </Grupo>
        </View>
      ) : null}
      {verArquivadas && arquivadas.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Arquivadas" />
          {lista(arquivadas)}
        </>
      ) : null}
      {pessoa.falecimento ? <Text style={[estilos.texto, estilos.respiro]}>{semViuva('Nenhuma data deste perfil avisa mais.')}</Text> : null}
      <EspacoDaBarra />
    </ScrollView>
  );
}

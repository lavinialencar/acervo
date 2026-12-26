// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { listarPendencias, PendenciaRow } from '../db';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { Avatar } from '../components/Avatar';
import { Bloco, Etiqueta, Grade, tituloDoBloco } from '../components/Bloco';
import { IconeMais } from '../components/Icones';
import { TelaErro } from '../components/TelaErro';
import { TelaVazia } from '../components/TelaVazia';
import { corDaPessoa, textoSobre } from '../logic/cores';
import { etiquetaDoBloco, linhaDaPessoa, oQueTemNoPerfil } from '../logic/pessoas';
import { semViuva, tituloQueCabe } from '../logic/texto';
import { useLarguraDaTela, usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import { medidasDosBlocos } from '../logic/blocos';
import { cor, fonte, tituloDeTela } from '../theme/tokens';

// Pessoas e pets (24/12/2026; um bloco pra cada um desde a parte 144): a família
// inteira numa grade só, gente e bicho, e o último bloco cadastra mais um. Sem limite e sem trocar de conta pra ver ninguém.
export function PessoasScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [prazos, setPrazos] = useState<PendenciaRow[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const [gente, docs, abertas] = await Promise.all([listarPessoas(), listarDocumentos(), listarPendencias()]);
      setPessoas(gente);
      setDocumentos(docs);
      setPrazos(abertas);
    } catch {
      setErro(true);
    } finally {
      setCarregado(true);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );
  useRecarregarAoMudar(carregar);

  // No computador (D3): o perfil tocado abre à direita; sem nada aberto, o
  // primeiro da lista.
  const medidas = medidasDosBlocos(useLarguraDaTela());
  const painel = usePainelDaLista();
  const focada = useIsFocused();
  const primeiroId = pessoas[0]?.id;
  const abertoId = painel?.aberto?.nome === 'Pessoa' ? (painel.aberto.params?.id as string | undefined) : undefined;
  useEffect(() => {
    if (focada && painel && !painel.aberto && primeiroId) navigation.navigate('Pessoa', { id: primeiroId });
  }, [focada, painel, primeiroId, navigation]);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  const novo = () => navigation.navigate('PessoaDados', {});

  return (
    <View style={estilos.container}>
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={[estilos.cabecalho, { paddingHorizontal: medidas.margemDoTexto }]}>
          <Text style={estilos.titulo} accessibilityRole="header">
            Pessoas <Text style={estilos.destaque}>e pets</Text>
          </Text>
          <Text style={estilos.subtitulo}>Fica só neste aparelho.</Text>
        </View>
        {carregado && pessoas.length === 0 ? (
          <TelaVazia
            cena="bicho"
            titulo="Ninguém cadastrado ainda."
            frase="Com cada um no seu perfil, você acha o documento e o prazo pelo nome. Pode cadastrar quantos quiser."
            acao="Cadastrar o primeiro"
            aoTocar={novo}
          />
        ) : null}
        {pessoas.length > 0 ? (
          <View style={{ paddingHorizontal: medidas.margem }}>
            <Grade colunas={medidas.colunas} vao={medidas.vao}>
              {[
                ...pessoas.map((p) => (
                  <BlocoDaPessoa
                    key={p.id}
                    pessoa={p}
                    coluna={medidas.coluna}
                    documentos={documentos.filter((d) => d.donoId === p.id).length}
                    prazos={p.falecimento ? null : prazos.filter((x) => x.pessoa_id === p.id).length}
                    aberto={painel ? p.id === abertoId : undefined}
                    aoTocar={() => navigation.navigate('Pessoa', { id: p.id })}
                  />
                )),
                <Bloco key="novo" fundo="fosco" rotulo="Cadastrar pessoa ou pet" aoTocar={novo} style={estilos.novo}>
                  <View style={estilos.mais}>
                    <IconeMais corTraco={cor.noEscuro} tamanho={24} />
                  </View>
                  <Text style={estilos.novoTexto}>Adicionar</Text>
                </Bloco>,
              ]}
            </Grade>
          </View>
        ) : null}
        <EspacoDaBarra />
      </ScrollView>
    </View>
  );
}

// Um bloco pra cada um, na cor dele: o rosto em branco (ou a foto), o nome, quem é e o
// que já tem. Quem morreu fica no cinza.
function BlocoDaPessoa({
  pessoa,
  coluna,
  documentos,
  prazos,
  aberto,
  aoTocar,
}: {
  pessoa: PessoaGuardada;
  coluna: number;
  documentos: number;
  prazos: number | null;
  aberto?: boolean;
  aoTocar: () => void;
}) {
  const fundo = pessoa.falecimento ? 'blocoCinza' : corDaPessoa(pessoa.vez);
  const sobre = { color: textoSobre(fundo) };
  const { texto, letra } = tituloQueCabe(pessoa.nome, coluna - 32, 23, 14);
  return (
    <Bloco
      fundo={fundo}
      rotulo={`${pessoa.nome}, ${linhaDaPessoa(pessoa)}, ${oQueTemNoPerfil(documentos, prazos)}`}
      aberto={aberto}
      aoTocar={aoTocar}
      style={estilos.pessoa}
    >
      <Avatar pessoa={pessoa} tamanho={coluna < 150 ? 68 : 82} fundo={cor.papel} />
      <View style={estilos.cresce} />
      <Text style={[tituloDoBloco, sobre, { fontSize: letra, lineHeight: Math.round(letra * 1.16) }]}>{texto}</Text>
      <Text style={[estilos.quem, sobre]}>{semViuva(linhaDaPessoa(pessoa))}</Text>
      <Etiqueta texto={etiquetaDoBloco(documentos, prazos)} style={estilos.etiqueta} />
    </Bloco>
  );
}

const ALTURA_DA_PESSOA = 236;
const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 24 },
  cabecalho: { paddingTop: 16, paddingBottom: 18 },
  titulo: tituloDeTela,
  destaque: { color: cor.no },
  subtitulo: { fontSize: 15, lineHeight: 21, color: cor.tinta2, marginTop: 6, fontFamily: fonte.regular },
  pessoa: { flex: 1, minHeight: ALTURA_DA_PESSOA, padding: 16 },
  cresce: { flexGrow: 1, minHeight: 14 },
  quem: { fontSize: 14.5, lineHeight: 20, fontFamily: fonte.regular, marginTop: 2 },
  etiqueta: { marginTop: 10 },
  novo: { flex: 1, minHeight: ALTURA_DA_PESSOA, alignItems: 'center', justifyContent: 'center', gap: 12 },
  mais: { width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center', backgroundColor: cor.papel },
  novoTexto: { fontSize: 16, lineHeight: 21, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
});

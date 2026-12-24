// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { listarPendencias, PendenciaRow } from '../db';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { Avatar } from '../components/Avatar';
import { IconeMais } from '../components/Icones';
import { MaisNoTitulo } from '../components/MaisNoTitulo';
import { TelaErro } from '../components/TelaErro';
import { TelaVazia } from '../components/TelaVazia';
import { linhaDaPessoa, oQueTemNoPerfil } from '../logic/pessoas';
import { semViuva } from '../logic/texto';
import { marcaAberta, usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import { cor, fonte, raio, tituloDeTela } from '../theme/tokens';

// Pessoas e pets (24/12/2026, tela 24 do painel de referências): a casa inteira
// numa lista só, gente e bicho, um cartão por perfil com o rosto, o nome, quem é
// e o que já tem guardado. Sem limite e sem trocar de conta pra ver ninguém.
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
        <View style={estilos.cabecalho}>
          <View style={estilos.tituloComMais}>
            <Text style={estilos.titulo}>Pessoas e pets</Text>
            {painel ? <MaisNoTitulo rotulo="Cadastrar pessoa ou pet" aoTocar={novo} /> : null}
          </View>
          <Text style={estilos.subtitulo}>{semViuva('A família toda, gente e bicho. Fica só neste aparelho.')}</Text>
        </View>
        {carregado && pessoas.length === 0 ? (
          <TelaVazia
            desenho="casa"
            tamanhoDesenho={140}
            titulo="Ninguém cadastrado ainda."
            frase="Com cada um no seu perfil, você acha o documento e o prazo pelo nome. Pode cadastrar quantos quiser."
            acao="Cadastrar o primeiro"
            aoTocar={novo}
          />
        ) : null}
        <View style={estilos.lista}>
          {pessoas.map((p) => (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              {...marcaAberta(painel ? p.id === abertoId : undefined)}
              style={({ pressed }) => [
                estilos.cartao,
                pressed && estilos.cartaoApertado,
                p.id === abertoId && estilos.cartaoAberto,
              ]}
              onPress={() => navigation.navigate('Pessoa', { id: p.id })}
            >
              <Avatar pessoa={p} tamanho={56} fundo={p.id === abertoId ? cor.papel : undefined} />
              <View style={estilos.texto}>
                <Text style={estilos.nome}>{semViuva(p.nome)}</Text>
                <Text style={estilos.quem}>{semViuva(linhaDaPessoa(p))}</Text>
                <Text style={estilos.tem}>
                  {semViuva(
                    oQueTemNoPerfil(
                      documentos.filter((d) => d.donoId === p.id).length,
                      p.falecimento ? null : prazos.filter((x) => x.pessoa_id === p.id).length
                    )
                  )}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
      {painel || pessoas.length === 0 ? null : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Cadastrar pessoa ou pet"
          style={({ pressed }) => [estilos.mais, pressed && { backgroundColor: cor.noEscuro }]}
          onPress={novo}
        >
          <IconeMais corTraco={cor.papel} tamanho={30} />
        </Pressable>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 104 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16 },
  tituloComMais: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  titulo: tituloDeTela,
  subtitulo: { fontSize: 14, lineHeight: 20, color: cor.fraco, marginTop: 6, fontFamily: fonte.regular },
  lista: { paddingHorizontal: 24, gap: 10 },
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: raio.card,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.card,
  },
  cartaoApertado: { backgroundColor: cor.fosco },
  cartaoAberto: { borderColor: cor.noClaro, backgroundColor: cor.noClaro },
  texto: { flex: 1, gap: 2 },
  nome: { fontSize: 17, lineHeight: 22, fontFamily: fonte.negrito, color: cor.tinta },
  quem: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2 },
  tem: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
  mais: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: cor.no,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

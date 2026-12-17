// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow } from '../db';
import { Documento, listarDocumentos } from '../db/documentos';
import { guias } from '../data/guias';
import { Desenho } from '../components/Desenhos';
import type { NomeDesenho } from '../components/desenhosGerados';
import { TelaErro } from '../components/TelaErro';
import { NavegacaoAba } from '../navigation/types';
import { cor, corFamiliaDocumento, fonte, tituloDeTela } from '../theme/tokens';
import { semViuva } from '../logic/texto';
import { buscarGuias, prepararBusca } from '../logic/buscaGuias';
import { buscarDocumentos, FamiliaDocumento, familiaDoDocumento } from '../logic/familiaDocumento';
import { validadeNoCartao } from '../logic/validadeDocumento';
import {
  buscarPrazos,
  desenhoDaPendencia,
  desenhoDoGuia,
  documentosPorFamilia,
  guiasAbertos,
  nomesDaFamilia,
  resumoDoAcervo,
  ROTULO_FAMILIA,
  textoFeitos,
  tituloNaLinha,
} from '../logic/acervo';

// Aba Acervo (17/12/2026, direção 2 do painel de direções da Central, a que
// ela escolheu; blocos do R39 Senhas e do R40 Lembretes, documentos por
// família do R05 e R06). Tudo o que a pessoa guardou num lugar só: a busca em
// todo o Acervo, 4 blocos com a contagem em tamanho de dado (24 px) e o
// desenho à esquerda do nome, os guias em andamento e os documentos por
// família. Só o azul do Acervo; o fundo dos blocos e das listas é `card`.
// A Central fica com o dia (a linha do tempo).
const MAX_GUIAS_NA_BUSCA = 5;

export function AcervoScreen() {
  const navigation = useNavigation<NavegacaoAba<'Acervo'>>();
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [yDosGuias, setYDosGuias] = useState(0);
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [pendencias, setPendencias] = useState<PendenciaRow[]>([]);
  const [passos, setPassos] = useState<PassoFeitoRow[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState('');

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(false);
    try {
      const [docs, todas, feitos] = await Promise.all([
        listarDocumentos(),
        listarPendencias({ incluirConcluidas: true }),
        listarPassosFeitos(),
      ]);
      setDocumentos(docs);
      setPendencias(todas);
      setPassos(feitos);
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const abertas = useMemo(() => pendencias.filter((p) => !p.concluida_em), [pendencias]);
  const seusGuias = useMemo(() => guiasAbertos(guias, pendencias, passos), [pendencias, passos]);
  const resumo = useMemo(
    () => resumoDoAcervo(documentos, abertas, seusGuias.length),
    [documentos, abertas, seusGuias]
  );
  const familias = useMemo(() => documentosPorFamilia(documentos), [documentos]);
  const tipoDoDocumento = useMemo(() => new Map(documentos.map((d) => [d.id, d.tipoDocumento])), [documentos]);
  const indexados = useMemo(() => prepararBusca(guias), []);

  const buscando = busca.trim().length > 0;
  const achados = useMemo(() => {
    if (!buscando) return null;
    return {
      documentos: buscarDocumentos(documentos, busca),
      guias: buscarGuias(indexados, busca).slice(0, MAX_GUIAS_NA_BUSCA),
      prazos: buscarPrazos(abertas, busca),
    };
  }, [buscando, documentos, busca, indexados, abertas]);

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  const abrirDocumento = (d: Documento) => navigation.navigate('Documento', { id: d.id });
  const abrirPrazo = (p: PendenciaRow) => navigation.navigate('PendenciaDetalhe', { id: p.id });

  return (
    <ScrollView
      ref={rolagem}
      style={estilos.container}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
      refreshControl={<RefreshControl refreshing={carregando} onRefresh={carregar} />}
    >
      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>Acervo</Text>
        <Text style={estilos.subtitulo}>{semViuva('Tudo o que você guardou, num lugar só.')}</Text>
      </View>

      {/* O campo leva a borda (o anel de foco do navegador contorna o campo
          inteiro, como em Documentos) e a lupa fica por cima, à esquerda. */}
      <View style={estilos.busca}>
        <TextInput
          accessibilityLabel="Buscar no Acervo"
          style={estilos.buscaCampo}
          value={busca}
          onChangeText={setBusca}
          placeholder="Buscar no Acervo"
          placeholderTextColor={cor.fraco}
          autoCorrect={false}
          returnKeyType="search"
        />
        <View style={estilos.buscaLupa} pointerEvents="none">
          <Desenho nome="lupa" tamanho={22} />
        </View>
      </View>

      {achados ? (
        <Resultados
          achados={achados}
          tipoDoDocumento={(id) => tipoDoDocumento.get(id)}
          aoAbrirDocumento={abrirDocumento}
          aoAbrirGuia={(id) => navigation.navigate('GuiaDetalhe', { guiaId: id })}
          aoAbrirPrazo={abrirPrazo}
        />
      ) : (
        <>
          <View style={estilos.blocos}>
            <View style={estilos.fileira}>
              <Bloco desenho="pasta" numero={resumo.documentos} nome="Documentos" aoTocar={() => navigation.navigate('Documentos')} />
              <Bloco
                desenho="documento"
                numero={resumo.prazosDaLei}
                nome="Prazos da lei"
                aoTocar={() => navigation.navigate('Prazos', { filtro: 'legal' })}
              />
            </View>
            <View style={estilos.fileira}>
              <Bloco
                desenho="caixaAberta"
                numero={resumo.guiasAbertos}
                nome="Guias abertos"
                // Sem guia aberto a tela é curta e não rola: o bloco leva pra aba
                // Guias, como a linha vazia de "Seus guias".
                aoTocar={() =>
                  seusGuias.length > 0
                    ? rolagem.current?.scrollTo({ y: yDosGuias, animated: true })
                    : navigation.navigate('Guias')
                }
              />
              <Bloco
                desenho="calendario"
                numero={resumo.venceEmBreve}
                nome="Vence em breve"
                aoTocar={() => navigation.navigate('Documentos', { vencendo: true })}
              />
            </View>
          </View>

          <View onLayout={(e) => setYDosGuias(e.nativeEvent.layout.y)}>
            <Text style={estilos.secao} accessibilityRole="header">
              Seus guias
            </Text>
            <Grupo>
              {seusGuias.length > 0 ? (
                seusGuias.map((g, i) => (
                  <Linha
                    key={g.guia.id}
                    primeira={i === 0}
                    icone={<Desenho nome={desenhoDoGuia(g.guia.id)} tamanho={30} />}
                    titulo={g.nome}
                    frase={textoFeitos(g.feitos, g.total)}
                    aoTocar={() => navigation.navigate('GuiaDetalhe', { guiaId: g.guia.id })}
                  />
                ))
              ) : (
                <Linha
                  primeira
                  icone={<Desenho nome="caixaAberta" tamanho={30} />}
                  titulo="Nenhum guia aberto"
                  frase="Marque o que aconteceu no + da Central e o guia aparece aqui."
                  aoTocar={() => navigation.navigate('Guias')}
                />
              )}
            </Grupo>
          </View>

          <Text style={estilos.secao} accessibilityRole="header">
            Documentos por família
          </Text>
          <Grupo>
            {familias.length > 0 ? (
              familias.map((f, i) => (
                <Linha
                  key={f.familia}
                  primeira={i === 0}
                  icone={<Amostra familia={f.familia} />}
                  titulo={ROTULO_FAMILIA[f.familia]}
                  frase={nomesDaFamilia(f.documentos.map((d) => d.nome))}
                  valor={String(f.documentos.length)}
                  aoTocar={() => navigation.navigate('Documentos', { familia: f.familia })}
                />
              ))
            ) : (
              <Linha
                primeira
                icone={<Desenho nome="documento" tamanho={30} />}
                titulo="Guardar o primeiro documento"
                frase="Foto ou PDF, com a validade anotada. Fica só neste aparelho."
                aoTocar={() => navigation.navigate('Documento', {})}
              />
            )}
          </Grupo>
        </>
      )}
    </ScrollView>
  );
}

type Achados = { documentos: Documento[]; guias: typeof guias; prazos: PendenciaRow[] };

// Resultado da busca em todo o Acervo: documento, guia e prazo, cada um no
// seu grupo, na mesma linha das listas da aba.
function Resultados({
  achados,
  tipoDoDocumento,
  aoAbrirDocumento,
  aoAbrirGuia,
  aoAbrirPrazo,
}: {
  achados: Achados;
  tipoDoDocumento: (id: string) => string | null | undefined;
  aoAbrirDocumento: (d: Documento) => void;
  aoAbrirGuia: (id: string) => void;
  aoAbrirPrazo: (p: PendenciaRow) => void;
}) {
  const total = achados.documentos.length + achados.guias.length + achados.prazos.length;
  if (total === 0) {
    return (
      <View style={estilos.semAchado}>
        <Desenho nome="lupa" tamanho={120} />
        <Text style={estilos.semAchadoTitulo}>{semViuva('Nada no Acervo com essas palavras.')}</Text>
        <Text style={estilos.semAchadoFrase}>{semViuva('Tente o nome do documento, do guia ou do prazo, sem acento se quiser.')}</Text>
      </View>
    );
  }
  return (
    <>
      {achados.documentos.length > 0 ? (
        <>
          <Text style={estilos.secao} accessibilityRole="header">
            Documentos
          </Text>
          <Grupo>
            {achados.documentos.map((d, i) => (
              <Linha
                key={d.id}
                primeira={i === 0}
                icone={<Amostra familia={familiaDoDocumento(d.tipoDocumento)} />}
                titulo={d.nome}
                frase={validadeNoCartao(d.validade)}
                aoTocar={() => aoAbrirDocumento(d)}
              />
            ))}
          </Grupo>
        </>
      ) : null}
      {achados.prazos.length > 0 ? (
        <>
          <Text style={estilos.secao} accessibilityRole="header">
            Prazos
          </Text>
          <Grupo>
            {achados.prazos.map((p, i) => (
              <Linha
                key={p.id}
                primeira={i === 0}
                icone={<Desenho nome={desenhoDaPendencia(p, tipoDoDocumento)} tamanho={30} />}
                titulo={tituloNaLinha(p)}
                frase={new Date(p.data_vencimento).toLocaleDateString('pt-BR')}
                aoTocar={() => aoAbrirPrazo(p)}
              />
            ))}
          </Grupo>
        </>
      ) : null}
      {achados.guias.length > 0 ? (
        <>
          <Text style={estilos.secao} accessibilityRole="header">
            Guias
          </Text>
          <Grupo>
            {achados.guias.map((g, i) => (
              <Linha
                key={g.id}
                primeira={i === 0}
                icone={<Desenho nome={desenhoDoGuia(g.id)} tamanho={30} />}
                titulo={g.titulo}
                frase={`${g.passos.length} passos`}
                aoTocar={() => aoAbrirGuia(g.id)}
              />
            ))}
          </Grupo>
        </>
      ) : null}
    </>
  );
}

// Bloco do topo (R39 e R40): o desenho à esquerda do nome (ela pediu o ícone
// à esquerda em 05/12/2026), a contagem em Rubik 600 24 tabular e o nome.
function Bloco({ desenho, numero, nome, aoTocar }: { desenho: NomeDesenho; numero: number; nome: string; aoTocar: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${nome}: ${numero}`}
      style={({ pressed }) => [estilos.bloco, pressed && estilos.blocoApertado]}
      onPress={aoTocar}
    >
      <Desenho nome={desenho} tamanho={30} />
      <View style={estilos.blocoTexto}>
        <Text style={estilos.blocoNumero}>{numero}</Text>
        {/* Com 2 palavras o semViuva colaria as duas e partiria "abertos" no
            meio em 360; só junta as últimas quando há 3 ou mais. */}
        <Text style={estilos.blocoNome}>{nome.split(' ').length > 2 ? semViuva(nome) : nome}</Text>
      </View>
    </Pressable>
  );
}

function Grupo({ children }: { children: React.ReactNode }) {
  return <View style={estilos.grupo}>{children}</View>;
}

function Linha({
  icone,
  titulo,
  frase,
  valor,
  aoTocar,
  primeira,
}: {
  icone: React.ReactNode;
  titulo: string;
  frase?: string;
  valor?: string;
  aoTocar: () => void;
  primeira?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [estilos.linha, !primeira && estilos.linhaComFio, pressed && estilos.linhaApertada]}
      onPress={aoTocar}
    >
      {icone}
      <View style={estilos.linhaTexto}>
        <Text style={estilos.linhaTitulo}>{semViuva(titulo)}</Text>
        {frase ? <Text style={estilos.linhaFrase}>{semViuva(frase)}</Text> : null}
      </View>
      {valor ? <Text style={estilos.linhaValor}>{valor}</Text> : null}
      <Text style={estilos.linhaSeta}>›</Text>
    </Pressable>
  );
}

// A cor da família, como o cartão da carteira: o fundo claro e o nó na cor
// forte.
function Amostra({ familia }: { familia: FamiliaDocumento }) {
  const c = corFamiliaDocumento[familia];
  return (
    <View style={[estilos.amostra, { backgroundColor: c.fundo }, c.contorno ? { borderWidth: 1, borderColor: c.contorno } : null]}>
      <View style={[estilos.amostraNo, { backgroundColor: c.no }]} />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 40 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 16 },
  titulo: tituloDeTela,
  subtitulo: { fontSize: 14, lineHeight: 20, color: cor.fraco, marginTop: 6, fontFamily: fonte.regular },
  busca: { marginHorizontal: 24, justifyContent: 'center' },
  buscaCampo: {
    minHeight: 48,
    paddingVertical: 12,
    paddingLeft: 44,
    paddingRight: 12,
    borderWidth: 1,
    borderColor: cor.linha,
    borderRadius: 12,
    backgroundColor: cor.papel,
    fontSize: 15,
    fontFamily: fonte.regular,
    color: cor.tinta,
  },
  buscaLupa: { position: 'absolute', left: 12 },
  blocos: { paddingHorizontal: 24, paddingTop: 16, gap: 10 },
  fileira: { flexDirection: 'row', gap: 10 },
  bloco: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    // Em 360 sobram uns 90 px pro texto: o bastante pra "Documentos"
    // inteira numa linha (sem partir a palavra no meio).
    gap: 8,
    padding: 12,
    paddingRight: 8,
    minHeight: 76,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.card,
  },
  blocoApertado: { backgroundColor: cor.fosco },
  blocoTexto: { flex: 1 },
  blocoNumero: {
    fontSize: 24,
    lineHeight: 26,
    fontFamily: fonte.titulo,
    color: cor.tinta,
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  blocoNome: { fontSize: 14, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 2 },
  secao: {
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonte.titulo,
    color: cor.tinta,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 10,
  },
  grupo: {
    marginHorizontal: 24,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.card,
    overflow: 'hidden',
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    paddingVertical: 11,
    paddingLeft: 14,
    paddingRight: 12,
  },
  linhaComFio: { borderTopWidth: 1, borderTopColor: cor.linha },
  linhaApertada: { backgroundColor: cor.fosco },
  linhaTexto: { flex: 1, gap: 1 },
  linhaTitulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  linhaFrase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
  linhaValor: { fontSize: 14, fontFamily: fonte.medio, color: cor.fraco, fontVariant: ['tabular-nums'] },
  linhaSeta: { fontSize: 20, color: cor.fraco },
  amostra: { width: 30, height: 30, borderRadius: 8 },
  amostraNo: { position: 'absolute', right: 5, bottom: 5, width: 7, height: 7, borderRadius: 3.5 },
  semAchado: { alignItems: 'center', paddingHorizontal: 32, paddingTop: 24, gap: 6 },
  semAchadoTitulo: { fontSize: 19, lineHeight: 24, fontFamily: fonte.titulo, color: cor.tinta, textAlign: 'center' },
  semAchadoFrase: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center' },
});

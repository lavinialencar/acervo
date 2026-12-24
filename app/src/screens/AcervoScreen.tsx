// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native';
import { usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow } from '../db';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { comNomeDaDose } from '../db/saude';
import { buscarPessoas, comDonoNaFrente, donoDe, ehDeFalecido, linhaDaPessoa, nomeCurto } from '../logic/pessoas';
import { guias } from '../data/guias';
import { Desenho } from '../components/Desenhos';
import { BlocoDeNumero, estilosDosBlocos } from '../components/BlocoDeNumero';
import { Avatar, PilhaDeAvatares } from '../components/Avatar';
import { TelaErro } from '../components/TelaErro';
import { Grupo, Linha, TituloDeGrupo } from '../components/Lista';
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
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState('');

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(false);
    try {
      const [docs, todas, feitos, gente] = await Promise.all([
        listarDocumentos(),
        listarPendencias({ incluirConcluidas: true }),
        listarPassosFeitos(),
        listarPessoas(),
      ]);
      setDocumentos(docs);
      setPendencias(await comNomeDaDose(todas));
      setPassos(feitos);
      setPessoas(gente);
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
  useRecarregarAoMudar(carregar);

  const abertas = useMemo(() => pendencias.filter((p) => !p.concluida_em), [pendencias]);
  const seusGuias = useMemo(() => guiasAbertos(guias, pendencias, passos), [pendencias, passos]);
  const resumo = useMemo(
    () => resumoDoAcervo(documentos, abertas, seusGuias.length, new Date(), ehDeFalecido(pessoas)),
    [documentos, abertas, seusGuias, pessoas]
  );
  const familias = useMemo(() => documentosPorFamilia(documentos), [documentos]);
  const tipoDoDocumento = useMemo(() => new Map(documentos.map((d) => [d.id, d.tipoDocumento])), [documentos]);
  const indexados = useMemo(() => prepararBusca(guias), []);

  const buscando = busca.trim().length > 0;
  const achados = useMemo(() => {
    if (!buscando) return null;
    return {
      pessoas: buscarPessoas(pessoas, busca),
      documentos: buscarDocumentos(documentos, busca, (d) => donoDe(pessoas, d.donoId)?.nome),
      guias: buscarGuias(indexados, busca).slice(0, MAX_GUIAS_NA_BUSCA),
      prazos: buscarPrazos(abertas, busca),
    };
  }, [buscando, pessoas, documentos, busca, indexados, abertas]);

  // No computador (D3): à direita, o guia em andamento tocado; sem nada aberto,
  // o primeiro deles. Documentos, prazos e famílias trocam a lista do meio.
  const painel = usePainelDaLista();
  const focada = useIsFocused();
  const primeiroGuia = seusGuias[0]?.guia.id;
  const primeiroDono = seusGuias[0]?.donoId ?? null;
  const guiaAberto = painel?.aberto?.nome === 'GuiaDetalhe' ? painel.aberto.params : undefined;
  useEffect(() => {
    if (focada && painel && !painel.aberto && primeiroGuia)
      navigation.navigate('GuiaDetalhe', { guiaId: primeiroGuia, donoId: primeiroDono });
  }, [focada, painel, primeiroGuia, primeiroDono, navigation]);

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
          nomeDoDono={(id) => donoDe(pessoas, id)?.nome}
          aoAbrirPessoa={(id) => navigation.navigate('Pessoa', { id })}
          aoAbrirDocumento={abrirDocumento}
          aoAbrirGuia={(id) => navigation.navigate('GuiaDetalhe', { guiaId: id })}
          aoAbrirPrazo={abrirPrazo}
        />
      ) : (
        <>
          <View style={estilosDosBlocos.blocos}>
            <View style={estilosDosBlocos.fileira}>
              <BlocoDeNumero desenho="pasta" numero={resumo.documentos} nome="Documentos" aoTocar={() => navigation.navigate('Documentos')} />
              <BlocoDeNumero
                desenho="documento"
                numero={resumo.prazosDaLei}
                nome="Prazos da lei"
                aoTocar={() => navigation.navigate('Prazos', { filtro: 'legal' })}
              />
            </View>
            <View style={estilosDosBlocos.fileira}>
              <BlocoDeNumero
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
              <BlocoDeNumero
                desenho="calendario"
                numero={resumo.venceEmBreve}
                nome="Vence em breve"
                aoTocar={() => navigation.navigate('Documentos', { vencendo: true })}
              />
            </View>
          </View>

          {/* Pessoas e pets (24/12/2026): uma linha com os rostos, que abre a
              família inteira. */}
          <View style={estilos.pessoas}>
            <Grupo>
              <Linha
                primeira
                icone={pessoas.length > 0 ? <PilhaDeAvatares pessoas={pessoas} fundo={cor.card} /> : <Desenho nome="casa" tamanho={30} />}
                titulo="Pessoas e pets"
                frase={pessoas.length > 0 ? nomesDaFamilia(pessoas.map((p) => nomeCurto(p.nome))) : 'Cadastre a família, gente e bicho.'}
                valor={pessoas.length > 0 ? String(pessoas.length) : undefined}
                aoTocar={() => navigation.navigate('Pessoas')}
              />
            </Grupo>
          </View>

          <View onLayout={(e) => setYDosGuias(e.nativeEvent.layout.y)}>
            <TituloDeGrupo titulo="Seus guias" />
            <Grupo>
              {seusGuias.length > 0 ? (
                seusGuias.map((g, i) => (
                  <Linha
                    key={`${g.guia.id}:${g.donoId ?? ''}`}
                    primeira={i === 0}
                    icone={<Desenho nome={desenhoDoGuia(g.guia.id)} tamanho={30} />}
                    titulo={g.nome}
                    frase={[donoDe(pessoas, g.donoId)?.nome, textoFeitos(g.feitos, g.total)].filter(Boolean).join(', ')}
                    aberta={
                      painel ? g.guia.id === guiaAberto?.guiaId && g.donoId === (guiaAberto?.donoId ?? null) : undefined
                    }
                    aoTocar={() => navigation.navigate('GuiaDetalhe', { guiaId: g.guia.id, donoId: g.donoId })}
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

          <TituloDeGrupo titulo="Documentos por tipo" />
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

type Achados = { pessoas: PessoaGuardada[]; documentos: Documento[]; guias: typeof guias; prazos: PendenciaRow[] };

// Resultado da busca em todo o Acervo: documento, guia e prazo, cada um no
// seu grupo, na mesma linha das listas da aba.
function Resultados({
  achados,
  tipoDoDocumento,
  nomeDoDono,
  aoAbrirPessoa,
  aoAbrirDocumento,
  aoAbrirGuia,
  aoAbrirPrazo,
}: {
  achados: Achados;
  tipoDoDocumento: (id: string) => string | null | undefined;
  nomeDoDono: (id: string | null | undefined) => string | undefined;
  aoAbrirPessoa: (id: string) => void;
  aoAbrirDocumento: (d: Documento) => void;
  aoAbrirGuia: (id: string) => void;
  aoAbrirPrazo: (p: PendenciaRow) => void;
}) {
  const total = achados.pessoas.length + achados.documentos.length + achados.guias.length + achados.prazos.length;
  if (total === 0) {
    return (
      <View style={estilos.semAchado}>
        <Desenho nome="lupa" tamanho={120} />
        <Text style={estilos.semAchadoTitulo}>{semViuva('Nada no Acervo com essas palavras.')}</Text>
        <Text style={estilos.semAchadoFrase}>{semViuva('Tente o nome da pessoa, do documento, do guia ou do prazo, sem acento se quiser.')}</Text>
      </View>
    );
  }
  return (
    <>
      {achados.pessoas.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Pessoas e pets" />
          <Grupo>
            {achados.pessoas.map((p, i) => (
              <Linha
                key={p.id}
                primeira={i === 0}
                icone={<Avatar pessoa={p} tamanho={32} />}
                titulo={p.nome}
                frase={linhaDaPessoa(p)}
                aoTocar={() => aoAbrirPessoa(p.id)}
              />
            ))}
          </Grupo>
        </>
      ) : null}
      {achados.documentos.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Documentos" />
          <Grupo>
            {achados.documentos.map((d, i) => (
              <Linha
                key={d.id}
                primeira={i === 0}
                icone={<Amostra familia={familiaDoDocumento(d.tipoDocumento)} />}
                titulo={d.nome}
                frase={comDonoNaFrente(nomeDoDono(d.donoId), validadeNoCartao(d.validade))}
                aoTocar={() => aoAbrirDocumento(d)}
              />
            ))}
          </Grupo>
        </>
      ) : null}
      {achados.prazos.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Prazos" />
          <Grupo>
            {achados.prazos.map((p, i) => (
              <Linha
                key={p.id}
                primeira={i === 0}
                icone={<Desenho nome={desenhoDaPendencia(p, tipoDoDocumento)} tamanho={30} />}
                titulo={tituloNaLinha(p)}
                frase={[nomeDoDono(p.pessoa_id), new Date(p.data_vencimento).toLocaleDateString('pt-BR')].filter(Boolean).join(', ')}
                aoTocar={() => aoAbrirPrazo(p)}
              />
            ))}
          </Grupo>
        </>
      ) : null}
      {achados.guias.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Guias" />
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
  // Contorno em fracoMais (4,1:1): borda de campo pede 3:1, e linha dava
  // 1,27:1 (auditoria de 21/12/2026, item 11).
  buscaCampo: {
    minHeight: 48,
    paddingVertical: 12,
    paddingLeft: 44,
    paddingRight: 12,
    borderWidth: 1,
    borderColor: cor.fracoMais,
    borderRadius: 12,
    backgroundColor: cor.papel,
    fontSize: 15,
    fontFamily: fonte.regular,
    color: cor.tinta,
  },
  buscaLupa: { position: 'absolute', left: 12 },
  pessoas: { marginTop: 16 },
  amostra: { width: 30, height: 30, borderRadius: 8 },
  amostraNo: { position: 'absolute', right: 5, bottom: 5, width: 7, height: 7, borderRadius: 3.5 },
  semAchado: { alignItems: 'center', paddingHorizontal: 32, paddingTop: 24, gap: 6 },
  semAchadoTitulo: { fontSize: 19, lineHeight: 24, fontFamily: fonte.titulo, color: cor.tinta, textAlign: 'center' },
  semAchadoFrase: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center' },
});

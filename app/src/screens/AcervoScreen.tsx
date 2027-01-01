// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useLarguraDaTela, usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { lerConfig, listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow, salvarConfig } from '../db';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { comNomeDaDose } from '../db/saude';
import { buscarPessoas, comDonoNaFrente, donoDe, ehDeFalecido, linhaDaPessoa, nomeCurto } from '../logic/pessoas';
import { guias } from '../data/guias';
import { Cena, Desenho } from '../components/Desenhos';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { Bloco, Etiqueta, Grade } from '../components/Bloco';
import { BlocoDeNumero, contar } from '../components/BlocoDeNumero';
import { CabecalhoDeAba } from '../components/CabecalhoDeAba';
import { MaisNoTitulo } from '../components/MaisNoTitulo';
import { Avatar } from '../components/Avatar';
import { PainelDaBusca } from '../components/PainelDaBusca';
import { PastaPequena } from '../components/PastaPequena';
import { TelaErro } from '../components/TelaErro';
import { Grupo, Linha, TituloDeGrupo } from '../components/Lista';
import { NavegacaoAba } from '../navigation/types';
import { campoDeBusca, cor, fonte } from '../theme/tokens';
import { MARGEM_DO_BLOCO, medidasDosBlocos, type MedidasDosBlocos } from '../logic/blocos';
import { semViuva } from '../logic/texto';
import { CHAVE_DAS_BUSCAS, comBusca, lerBuscas } from '../logic/buscasRecentes';
import { buscarGuias, prepararBusca } from '../logic/buscaGuias';
import { COR_DA_FAMILIA } from '../logic/cores';
import { buscarDocumentos, FamiliaDocumento, familiaDoDocumento } from '../logic/familiaDocumento';
import { ordenarPorVencimento, paraDataIso, validadeNoCartao } from '../logic/validadeDocumento';
import {
  buscarPrazos,
  DESENHO_DA_FAMILIA,
  desenhoDaPendencia,
  desenhoDoGuia,
  documentosPorFamilia,
  guiasAbertos,
  resumoDoAcervo,
  ROTULO_FAMILIA,
  textoFeitos,
  tituloNaLinha,
} from '../logic/acervo';

// Aba Acervo: tudo o que a pessoa guardou num lugar só. Desde 24/12/2026 (parte
// 139) em blocos de cor, como a Central: a busca, os rostos da família, Documentos
// no bloco azul grande e quatro blocos menores, os mesmos nomes da barra lateral.
// Embaixo, os guias em andamento, em lista, e os documentos por família, em pastinhas.
//
// Tocar na busca abre um painel no lugar dos blocos (parte 156); "Fechar" volta.
const MAX_GUIAS_NA_BUSCA = 5;
const VENCEM_NA_BUSCA = 3;
const VAO_DAS_PASTINHAS = 10;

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
  const campo = useRef<React.ComponentRef<typeof TextInput>>(null);
  // Aberta até "Fechar", e não enquanto o campo tem o foco: no navegador o campo perde o
  // foco antes de o toque chegar na pílula, e ela sumia debaixo do dedo.
  const [buscaAberta, setBuscaAberta] = useState(false);
  const [buscas, setBuscas] = useState<string[]>([]);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(false);
    try {
      const [docs, todas, feitos, gente, procuradas] = await Promise.all([
        listarDocumentos(),
        listarPendencias({ incluirConcluidas: true }),
        listarPassosFeitos(),
        listarPessoas(),
        lerConfig(CHAVE_DAS_BUSCAS),
      ]);
      setBuscas(lerBuscas(procuradas));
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
  // O que vence de hoje em diante; de quem morreu, nada (logic/pessoas.ts, ehDeFalecido).
  const vencem = useMemo(() => {
    const hoje = paraDataIso(new Date());
    const deFalecido = ehDeFalecido(pessoas);
    return ordenarPorVencimento(documentos)
      .filter((d): d is Documento & { validade: string } => Boolean(d.validade && d.validade >= hoje && !deFalecido(d)))
      .slice(0, VENCEM_NA_BUSCA);
  }, [documentos, pessoas]);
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

  // No computador, o guia tocado em "Seus guias" abre à direita e fica marcado.
  const painel = usePainelDaLista();
  const guiaAberto = painel?.aberto?.nome === 'GuiaDetalhe' ? painel.aberto.params : undefined;
  const tela = useLarguraDaTela();
  const medidas = medidasDosBlocos(tela);
  const largo = medidas.colunas === 3;
  // Com espaço, as pastinhas ocupam a metade da direita, ao lado de "Seus guias".
  const daMetade = largo ? (tela - 2 * (medidas.margem - MARGEM_DO_BLOCO)) / 2 : tela;
  const daPastinha = (daMetade - 2 * MARGEM_DO_BLOCO - VAO_DAS_PASTINHAS) / 2;

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  const abrirDocumento = (d: Documento) => navigation.navigate('Documento', { id: d.id });
  const abrirPrazo = (p: PendenciaRow) => navigation.navigate('PendenciaDetalhe', { id: p.id });

  function guardarBuscas(novas: string[]) {
    setBuscas(novas);
    salvarConfig(CHAVE_DAS_BUSCAS, JSON.stringify(novas)).catch(() => {
      // Sem gravar, a lista vale só até fechar o app.
    });
  }
  // Entra na lista quando a pessoa abre um resultado ou aperta "buscar", nunca a cada letra.
  const lembrar = () => guardarBuscas(comBusca(buscas, busca));
  const abrindo =
    <T,>(abrir: (x: T) => void) =>
    (x: T) => {
      lembrar();
      abrir(x);
    };
  function fecharBusca() {
    setBusca('');
    setBuscaAberta(false);
    campo.current?.blur();
  }
  // Quem sai da tela com o campo vazio volta pros blocos, e não pra uma busca esquecida aberta.
  useFocusEffect(useCallback(() => () => setBuscaAberta(false), []));
  const painelDaBusca = buscaAberta && !buscando && (buscas.length > 0 || documentos.length > 0);

  const altura = largo ? medidas.pequeno : 132;
  // Quantos rostos cabem no bloco "Pessoas e pets" sem tomar o lugar da casa.
  const lugares = largo ? 5 : 3;
  // Os quatro que ficam sempre; a Ficha só entra pra fechar a fileira de três.
  const menores = [
    <BlocoDeNumero
      key="prazos"
      desenho="martelo"
      numero={resumo.prazosDaLei}
      conta={resumo.prazosDaLei === 0 ? 'nenhum' : `${resumo.prazosDaLei} correndo`}
      nome="Prazos da lei"
      altura={altura}
      aoTocar={() => navigation.navigate('Prazos', { filtro: 'legal' })}
    />,
    <BlocoDeNumero
      key="guias"
      desenho="livro"
      numero={resumo.guiasAbertos}
      conta={contar(resumo.guiasAbertos, 'guia', 'guias')}
      nome="Guias abertos"
      altura={altura}
      // Sem guia aberto o bloco leva pra aba Guias, como a linha vazia de "Seus guias".
      aoTocar={() =>
        seusGuias.length > 0 ? rolagem.current?.scrollTo({ y: yDosGuias, animated: true }) : navigation.navigate('Guias')
      }
    />,
    <BlocoDeNumero
      key="vence"
      desenho="calendario"
      numero={resumo.venceEmBreve}
      conta={resumo.venceEmBreve === 0 ? 'nenhum' : `${resumo.venceEmBreve} em 30 dias`}
      nome="Vence em breve"
      altura={altura}
      aoTocar={() => navigation.navigate('Documentos', { vencendo: true })}
    />,
    <BlocoDeNumero
      key="pessoas"
      desenho="casa"
      numero={pessoas.length}
      conta={contar(pessoas.length, 'perfil', 'perfis', 'cadastrar')}
      nome="Pessoas e pets"
      altura={altura}
      pe={pessoas.length > 0 ? <RostosJuntos pessoas={pessoas} lugares={lugares} /> : undefined}
      larguraDoPe={pessoas.length > 0 ? 8 + 24 * Math.min(pessoas.length, lugares) : undefined}
      aoTocar={() => navigation.navigate('Pessoas')}
    />,
    <Bloco
      key="ficha"
      fundo="fosco"
      rotulo="Ficha de emergência"
      aoTocar={() => navigation.navigate('FichaEmergencia')}
      style={[estilos.ficha, { minHeight: altura }]}
    >
      <View style={estilos.fichaDesenho} aria-hidden pointerEvents="none">
        <Desenho nome="coracao" tamanho={Math.round(altura * (medidas.coluna < 260 ? 0.42 : 0.5))} corpo />
      </View>
      <Text style={estilos.fichaNome}>{semViuva('Ficha de emergência')}</Text>
    </Bloco>,
  ];

  return (
    <ScrollView
      ref={rolagem}
      style={estilos.container}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
      refreshControl={<RefreshControl refreshing={carregando} onRefresh={carregar} />}
    >
      <CabecalhoDeAba
        titulo="Acervo"
        margem={medidas.margemDoTexto}
        mais={
          <MaisNoTitulo
            rotulo="Guardar documento"
            texto={largo ? 'Guardar documento' : undefined}
            aoTocar={() => navigation.navigate('Documento', {})}
          />
        }
      />

      {/* O anel de foco do navegador contorna o campo inteiro, e a lupa fica por
          cima, à esquerda. */}
      <View style={[estilos.busca, { marginHorizontal: medidas.margem }]}>
        <TextInput
          ref={campo}
          accessibilityLabel="Buscar no Acervo"
          style={[estilos.buscaCampo, (buscaAberta || buscando) && estilos.buscaCampoAberto]}
          onFocus={() => setBuscaAberta(true)}
          onSubmitEditing={lembrar}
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
        {buscaAberta || buscando ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fechar a busca"
            style={({ pressed }) => [estilos.buscaFechar, pressed && estilos.rostoApertado]}
            onPress={fecharBusca}
          >
            <Text style={estilos.buscaFecharTexto}>Fechar</Text>
          </Pressable>
        ) : null}
      </View>

      {achados ? (
        <Resultados
          achados={achados}
          tipoDoDocumento={(id) => tipoDoDocumento.get(id)}
          nomeDoDono={(id) => donoDe(pessoas, id)?.nome}
          aoAbrirPessoa={abrindo((id: string) => navigation.navigate('Pessoa', { id }))}
          aoAbrirDocumento={abrindo(abrirDocumento)}
          aoAbrirGuia={abrindo((id: string) => navigation.navigate('GuiaDetalhe', { guiaId: id }))}
          aoAbrirPrazo={abrindo(abrirPrazo)}
        />
      ) : (
        <>
          {pessoas.length > 0 ? <Rostos pessoas={pessoas} margem={medidas.margem} aoAbrir={(id) => navigation.navigate('Pessoa', { id })} /> : null}
          {painelDaBusca ? (
            <PainelDaBusca
              buscas={buscas}
              vencem={vencem}
              familias={familias}
              medidas={medidas}
              linhaDoDocumento={(d, data) => comDonoNaFrente(donoDe(pessoas, d.donoId)?.nome, data)}
              aoBuscar={(texto) => {
                setBusca(texto);
                guardarBuscas(comBusca(buscas, texto));
              }}
              aoLimpar={() => guardarBuscas([])}
              aoAbrirDocumento={abrirDocumento}
              aoAbrirFamilia={(familia) => navigation.navigate('Documentos', { familia })}
            />
          ) : (
          <>
          <View style={[estilos.blocos, { paddingHorizontal: medidas.margem, gap: medidas.vao }]}>
            <View style={[largo && estilos.fileira, { gap: medidas.vao }]}>
              <BlocoDosDocumentos total={resumo.documentos} medidas={medidas} aoTocar={() => navigation.navigate('Documentos')} />
              {largo ? <View style={[estilos.aoLado, { gap: medidas.vao }]}>{menores.slice(0, 2)}</View> : null}
            </View>
            <Grade colunas={medidas.colunas} vao={medidas.vao}>
              {largo ? menores.slice(2) : menores.slice(0, 4)}
            </Grade>
          </View>

          <View style={largo && [estilos.listasLadoALado, { paddingHorizontal: medidas.margem - MARGEM_DO_BLOCO }]}>
          <View style={largo && estilos.aoLado} onLayout={(e) => setYDosGuias(e.nativeEvent.layout.y)}>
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
                  icone={<Desenho nome="livro" tamanho={30} />}
                  titulo="Nenhum guia aberto"
                  frase="Marque o que aconteceu no + da Central e o guia aparece aqui."
                  aoTocar={() => navigation.navigate('Guias')}
                />
              )}
            </Grupo>
          </View>

          <View style={largo && estilos.aoLado}>
          <TituloDeGrupo titulo="Documentos por tipo" />
          {familias.length > 0 ? (
            <View style={estilos.pastinhas}>
              <Grade colunas={2} vao={VAO_DAS_PASTINHAS}>
                {familias.map((f) => (
                  <PastaPequena
                    key={f.familia}
                    nome={ROTULO_FAMILIA[f.familia]}
                    quantos={f.documentos.length}
                    desenho={DESENHO_DA_FAMILIA[f.familia]}
                    fundo={COR_DA_FAMILIA[f.familia]}
                    largura={daPastinha}
                    aoTocar={() => navigation.navigate('Documentos', { familia: f.familia })}
                  />
                ))}
              </Grade>
            </View>
          ) : (
            <Grupo>
              <Linha
                primeira
                icone={<Desenho nome="documento" tamanho={30} />}
                titulo="Guardar o primeiro documento"
                frase="Foto ou PDF, com a validade anotada. Fica só neste aparelho."
                aoTocar={() => navigation.navigate('Documento', {})}
              />
            </Grupo>
          )}
          </View>
          </View>
          </>
          )}
        </>
      )}
      <EspacoDaBarra />
    </ScrollView>
  );
}

// A família no alto: um rosto por perfil, que abre direto. No celular passa de
// lado quando não cabe.
function Rostos({ pessoas, margem, aoAbrir }: { pessoas: PessoaGuardada[]; margem: number; aoAbrir: (id: string) => void }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={estilos.rostos}
      contentContainerStyle={{ paddingHorizontal: margem, gap: 12 }}
    >
      {pessoas.map((p) => (
        <Pressable
          key={p.id}
          accessibilityRole="button"
          accessibilityLabel={`Perfil de ${p.nome}`}
          style={({ pressed }) => [estilos.rosto, pressed && estilos.rostoApertado]}
          onPress={() => aoAbrir(p.id)}
        >
          <Avatar pessoa={p} tamanho={68} />
          <Text style={estilos.rostoNome} numberOfLines={1}>
            {nomeCurto(p.nome)}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

// Os rostos sobrepostos no bloco "Pessoas e pets" (parte 142), no lugar de "3 perfis".
// Com mais gente que lugar, o último vira a conta de quem falta.
function RostosJuntos({ pessoas, lugares }: { pessoas: PessoaGuardada[]; lugares: number }) {
  const cabem = pessoas.length > lugares ? pessoas.slice(0, lugares - 1) : pessoas;
  const faltam = pessoas.length - cabem.length;
  return (
    <View style={estilos.juntos}>
      {cabem.map((p, i) => (
        <View key={p.id} style={[estilos.junto, i > 0 && estilos.juntoPorCima]}>
          <Avatar pessoa={p} tamanho={28} />
        </View>
      ))}
      {faltam > 0 ? (
        <View style={[estilos.junto, estilos.juntoPorCima, estilos.juntoConta]}>
          <Text style={estilos.juntoContaTexto}>+{faltam}</Text>
        </View>
      ) : null}
    </View>
  );
}

function BlocoDosDocumentos({ total, medidas, aoTocar }: { total: number; medidas: MedidasDosBlocos; aoTocar: () => void }) {
  const largo = medidas.colunas === 3;
  const altura = largo ? medidas.altura : 196;
  return (
    <Bloco
      fundo="no"
      rotulo={`Documentos: ${total}`}
      aoTocar={aoTocar}
      style={[estilos.documentos, largo && { width: medidas.largura, paddingHorizontal: 25, paddingVertical: 23 }, { minHeight: altura }]}
    >
      <View style={estilos.documentosCena} aria-hidden pointerEvents="none">
        <Cena nome="guardar" largura={medidas.largura * (largo ? 0.62 : 0.5)} altura={altura * (largo ? 0.84 : 0.8)} corNo={cor.amarelo} />
      </View>
      <Text style={[estilos.documentosNome, largo && estilos.documentosNomeLargo]}>Documentos</Text>
      <View style={estilos.cresce} />
      <Etiqueta texto={total === 0 ? 'guardar o primeiro' : `${total} no total`} />
    </Bloco>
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
  return (
    <View style={[estilos.amostra, { backgroundColor: cor[COR_DA_FAMILIA[familia]] }]}>
      <View style={estilos.amostraNo} />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 40 },
  busca: { justifyContent: 'center', maxWidth: 520 },
  buscaCampo: {
    ...campoDeBusca,
    paddingLeft: 50,
  },
  buscaCampoAberto: { paddingRight: 84 },
  // Dentro do campo, pra ele não mudar de tamanho quando abre.
  buscaFechar: { position: 'absolute', right: 6, height: 44, justifyContent: 'center', paddingHorizontal: 12 },
  buscaFecharTexto: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  buscaLupa: { position: 'absolute', left: 18 },
  rostos: { marginTop: 16, flexGrow: 0 },
  rosto: { width: 72, alignItems: 'center', gap: 5 },
  rostoApertado: { opacity: 0.8 },
  rostoNome: { fontSize: 13, lineHeight: 17, fontFamily: fonte.semiNegrito, color: cor.tinta },
  blocos: { paddingTop: 16 },
  fileira: { flexDirection: 'row' },
  aoLado: { flex: 1 },
  pastinhas: { marginHorizontal: MARGEM_DO_BLOCO },
  listasLadoALado: { flexDirection: 'row' },
  cresce: { flexGrow: 1, minHeight: 10 },
  documentos: { paddingHorizontal: 18, paddingVertical: 16 },
  documentosCena: { position: 'absolute', right: -3, bottom: -3 },
  juntos: { flexDirection: 'row', marginLeft: -2 },
  junto: { width: 32, height: 32, borderRadius: 16, padding: 2, backgroundColor: cor.papel },
  juntoPorCima: { marginLeft: -8 },
  juntoConta: { alignItems: 'center', justifyContent: 'center' },
  juntoContaTexto: { fontSize: 12.5, lineHeight: 16, fontFamily: fonte.semiNegrito, color: cor.tinta },
  documentosNome: { fontSize: 28, lineHeight: 33, fontFamily: fonte.titulo, color: cor.papel, letterSpacing: -0.5 },
  documentosNomeLargo: { fontSize: 46, lineHeight: 52, letterSpacing: -1 },
  ficha: { flex: 1, paddingHorizontal: 17, paddingVertical: 15 },
  fichaDesenho: { position: 'absolute', right: 16, bottom: 14 },
  fichaNome: { fontSize: 22, lineHeight: 27, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.2 },
  amostra: { width: 30, height: 30, borderRadius: 8 },
  amostraNo: { position: 'absolute', right: 5, bottom: 5, width: 7, height: 7, borderRadius: 3.5, backgroundColor: cor.no },
  semAchado: { alignItems: 'center', paddingHorizontal: 32, paddingTop: 24, gap: 6 },
  semAchadoTitulo: { fontSize: 19, lineHeight: 24, fontFamily: fonte.titulo, color: cor.tinta, textAlign: 'center' },
  semAchadoFrase: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center' },
});

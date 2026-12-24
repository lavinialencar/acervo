import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, SectionList, Pressable, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect, useIsFocused, useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { listarPendencias, PendenciaRow } from '../db';
import { listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { comNomeDaDose } from '../db/saude';
import { donoDe, filtrarPorDono, opcoesDoFiltro, type FiltroDeDono } from '../logic/pessoas';
import { Avatar } from '../components/Avatar';
import { Escolhas } from '../components/Escolhas';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { Desenho } from '../components/Desenhos';
import { TelaErro } from '../components/TelaErro';
import { IconeMais } from '../components/Icones';
import { TelaVazia } from '../components/TelaVazia';
import { MaisNoTitulo } from '../components/MaisNoTitulo';
import { marcaAberta, usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { cor, fonte, tituloDeTela } from '../theme/tokens';
import { semViuva } from '../logic/texto';
import { contarQuePassaram, situacaoPrazo, subtituloCentral } from '../logic/prazo';
import { comMaiuscula, diaNaLinha, hojePorExtenso, ROTULO_GRUPO, separarEmGrupos, GrupoCentral } from '../logic/central';
import { desenhoDaPendencia, ehValidadeDeDocumento, tituloNaLinha } from '../logic/acervo';
import { ehDeSaude, textoDaProxima } from '../logic/saude';

// Tela principal, decisão de 05/10/2026: "central de pendências e datas é a
// tela principal". Funciona sozinha, sem depender só de notificação.
//
// Desde 17/12/2026 (direção 2 do painel de direções, escolhida por ela): a
// Central é só o dia, numa linha do tempo como a do R08 ("este funciona bem
// demais para o calendario/timeline"). O resumo do próximo prazo e os dois
// atalhos de cima saíram: Documentos e o resto do que foi guardado moram na
// aba Acervo. Cada prazo tem a data à esquerda (número, dia da semana e, fora
// desta semana, o mês), um nó redondo com o desenho de onde ele veio, ligado
// ao próximo por um fio reto azul de 1 px, e à direita o passo, o selo e a
// fonte. Os grupos têm título normal, nunca rótulo em caixa alta (vetado em
// 05/12/2026 como cara de IA). O que passou diz "Passou há 6 dias, em
// 24/11/2026", sem vermelho.
//
// A mesma tela abre a lista "Prazos da lei" da aba Acervo (filtro 'legal'):
// sem a data de hoje e sem o +.
const COLUNA_DATA = 44;
const NO = 38;
const VAO = 10;

// O título da Central na mesma altura do das outras abas (56 em Guias, Acervo,
// Ajustes e Ficha), com a data em cima: 37 + 15 da linha da data + 4 = 56
// (auditoria de 21/12/2026, item 19; eram 48 e o título ficava 11 px mais
// baixo). No aparelho com recorte, a data nunca entra debaixo da barra de
// status.
const TOPO_DA_DATA = 37;

export function CentralScreen() {
  const navigation = useNavigation<NavegacaoAba<'Central'>>();
  const topoSeguro = useSafeAreaInsets().top;
  const route = useRoute<RouteProp<RootStackParamList, 'Prazos'>>();
  const soDaLei = route.params?.filtro === 'legal';
  // Aberta do perfil: só os prazos daquela pessoa ou pet.
  const soDe = route.params?.donoId;
  const dentro = soDaLei || Boolean(soDe);
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  const [deQuem, setDeQuem] = useState<FiltroDeDono>('todos');
  const [pendencias, setPendencias] = useState<PendenciaRow[]>([]);
  const [tipoDoDocumento, setTipoDoDocumento] = useState<Map<string, string | null | undefined>>(new Map());
  const [carregando, setCarregando] = useState(false);
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(false);
    try {
      const [lista, documentos, gente] = await Promise.all([listarPendencias(), listarDocumentos(), listarPessoas()]);
      setPendencias(await comNomeDaDose(lista));
      setPessoas(gente);
      setTipoDoDocumento(new Map(documentos.map((d) => [d.id, d.tipoDocumento])));
    } catch {
      setErro(true);
    } finally {
      setCarregando(false);
      setCarregado(true);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );
  useRecarregarAoMudar(carregar);

  const daTela = useMemo(
    () => pendencias.filter((p) => (!soDaLei || p.tipo_prazo === 'legal') && (!soDe || p.pessoa_id === soDe)),
    [pendencias, soDaLei, soDe]
  );
  // Filtro por perfil (tela 6 do painel), só com dois donos ou mais na lista.
  const opcoes = useMemo(() => opcoesDoFiltro(daTela, (p) => p.pessoa_id, pessoas), [daTela, pessoas]);
  const escolhido = opcoes.some((o) => o.valor === deQuem) ? deQuem : 'todos';
  const visiveis = useMemo(
    () => filtrarPorDono(daTela, escolhido, (p) => p.pessoa_id, pessoas),
    [daTela, escolhido, pessoas]
  );
  const secoes = useMemo(
    () => separarEmGrupos(visiveis).map((g) => ({ grupo: g.grupo, data: g.itens })),
    [visiveis]
  );

  // No computador (D3) a lista fica no meio e o prazo tocado abre à direita;
  // sem nada aberto, abre o primeiro, pra o painel da direita nunca ficar vazio.
  const painel = usePainelDaLista();
  const focada = useIsFocused();
  const primeiroId = secoes[0]?.data[0]?.id;
  const abertoId =
    painel?.aberto?.nome === 'PendenciaDetalhe' ? (painel.aberto.params?.id as string | undefined) : undefined;
  // Só com a aba à vista: um navigate de uma aba escondida traria ela pra frente.
  useEffect(() => {
    if (focada && painel && !painel.aberto && primeiroId) navigation.navigate('PendenciaDetalhe', { id: primeiroId });
  }, [focada, painel, primeiroId, navigation]);

  // Trocar o filtro com um prazo aberto à direita que sai da lista: abre o
  // primeiro dos que ficaram.
  function filtrar(novo: FiltroDeDono) {
    setDeQuem(novo);
    if (!abertoId) return;
    const ficam = filtrarPorDono(daTela, novo, (p) => p.pessoa_id, pessoas);
    if (ficam.length > 0 && !ficam.some((p) => p.id === abertoId)) navigation.navigate('PendenciaDetalhe', { id: ficam[0].id });
  }

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  const passaram = contarQuePassaram(visiveis.map((p) => p.data_vencimento));

  const nomeSoDe = donoDe(pessoas, soDe)?.nome;
  const filtroPorDono =
    opcoes.length > 0 ? (
      <Escolhas rotulo="Ver os prazos de" opcoes={opcoes} valor={escolhido} aoEscolher={filtrar} style={styles.filtro} />
    ) : null;
  const cabecalho = dentro ? (
    <View style={[styles.cabecalho, styles.cabecalhoDentro]}>
      <Text style={styles.titulo}>{soDaLei ? 'Prazos da lei' : nomeSoDe ? `Prazos de ${nomeSoDe}` : 'Prazos'}</Text>
      <Text style={styles.subtitulo}>
        {semViuva(soDaLei ? 'Os prazos escritos em lei, do mais perto pro mais longe.' : 'Do mais perto pro mais longe.')}
      </Text>
      {filtroPorDono}
    </View>
  ) : (
    <View style={[styles.cabecalho, { paddingTop: Math.max(TOPO_DA_DATA, topoSeguro) }]}>
      <Text style={styles.data}>{hojePorExtenso()}</Text>
      {painel ? (
        <View style={styles.tituloComMais}>
          <Text style={styles.titulo}>Central</Text>
          <MaisNoTitulo rotulo="Marcar algo que aconteceu" aoTocar={() => navigation.navigate('OQueAconteceu')} />
        </View>
      ) : (
        <Text style={styles.titulo}>Central</Text>
      )}
      <Text style={styles.subtitulo}>{subtituloCentral(visiveis.length, passaram)}</Text>
      {filtroPorDono}
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={secoes}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        refreshControl={<RefreshControl refreshing={carregando} onRefresh={carregar} />}
        contentContainerStyle={[styles.lista, dentro && styles.listaSemMais]}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={
          carregado ? (
            <View style={styles.vazio}>
              {dentro ? (
                <TelaVazia
                  desenho="calendario"
                  tamanhoDesenho={140}
                  titulo={soDaLei ? 'Nenhum prazo da lei agora.' : 'Nenhum prazo agora.'}
                  frase={
                    soDaLei
                      ? 'Quando um guia marcar um prazo escrito em lei, ele aparece aqui com a fonte.'
                      : 'Quando um guia marcar um prazo pra esse perfil, ele aparece aqui com a data.'
                  }
                  acao="Abrir os guias"
                  aoTocar={() => navigation.navigate('Guias')}
                />
              ) : (
                // O botão abre a mesma folha do + ("O que aconteceu?"), que é o
                // que a frase pede (21/12/2026, parte 111): eram 4 toques até o
                // primeiro prazo pelo "Abrir os guias", agora são 3.
                <TelaVazia
                  desenho="calendario"
                  tamanhoDesenho={140}
                  titulo="Nada pendente ainda."
                  frase="Marque o que aconteceu num guia por evento e os prazos aparecem aqui, com a data de cada um."
                  acao="Marcar o que aconteceu"
                  aoTocar={() => navigation.navigate('OQueAconteceu')}
                />
              )}
            </View>
          ) : undefined
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.grupo} accessibilityRole="header">
            {ROTULO_GRUPO[(section as { grupo: GrupoCentral }).grupo]}
          </Text>
        )}
        renderItem={({ item, index, section }) => {
          const grupo = (section as { grupo: GrupoCentral }).grupo;
          const dia = diaNaLinha(item.data_vencimento, grupo);
          const passou = grupo === 'passou';
          const ultimo = index === section.data.length - 1;
          const deDocumento = ehValidadeDeDocumento(item);
          const deSaude = ehDeSaude(item);
          const titulo = tituloNaLinha(item);
          const aberta = item.id === abertoId;
          const dono = donoDe(pessoas, item.pessoa_id);
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${titulo}, ${dono ? `${dono.nome}, ` : ''}${dia.numero} ${dia.mes || dia.semana}`}
              {...marcaAberta(painel ? aberta : undefined)}
              style={({ pressed }) => [styles.linha, pressed && styles.linhaApertada]}
              onPress={() => navigation.navigate('PendenciaDetalhe', { id: item.id })}
            >
              {/* O prazo aberto à direita (computador): fundo noClaro, e o fio
                  que vem de cima redesenhado por cima do fundo. */}
              {aberta ? <View style={styles.fundoAberto} /> : null}
              {aberta && index > 0 ? <View style={styles.fioDeCima} /> : null}
              {ultimo ? null : <View style={styles.fio} />}
              <View style={styles.dia}>
                <Text style={styles.diaNumero}>{dia.numero}</Text>
                <Text style={styles.diaEmbaixo}>{dia.semana}</Text>
                {/* Em outro ano, mês e ano em linhas separadas, os dois à direita. */}
                {dia.mes
                  ? dia.mes.split(' ').map((parte) => (
                      <Text key={parte} style={styles.diaEmbaixo}>
                        {parte}
                      </Text>
                    ))
                  : null}
              </View>
              <View style={styles.no}>
                <Desenho nome={desenhoDaPendencia(item, (id) => tipoDoDocumento.get(id))} tamanho={28} />
              </View>
              <View style={styles.linhaTexto}>
                <Text style={styles.passo}>{semViuva(titulo)}</Text>
                {passou ? (
                  <Text style={styles.passouTexto}>
                    {semViuva(deSaude ? textoDaProxima(item.data_vencimento) : comMaiuscula(situacaoPrazo(item.data_vencimento).texto))}
                  </Text>
                ) : null}
                {dono && !soDe ? (
                  <View style={styles.dono}>
                    <Avatar pessoa={dono} tamanho={20} fundo={aberta ? cor.papel : undefined} />
                    <Text style={styles.donoNome} numberOfLines={1}>
                      {dono.nome}
                    </Text>
                  </View>
                ) : null}
                <View style={styles.meta}>
                  {deDocumento || deSaude ? null : <BadgeTipoPrazo tipo={item.tipo_prazo} />}
                  <Text style={styles.fonte}>
                    {semViuva(deDocumento ? 'Documento guardado no Acervo' : (item.descricao ?? ''))}
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        }}
      />

      {/* O + é a marca em ação (DESIGN.md seções 7 e 9): abre a grade "O que
          aconteceu?" (X1). Azul cheio, sem sombra, o único botão cheio da
          tela, com o + desenhado à mão em branco. Só na Central. */}
      {dentro || painel ? null : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Marcar algo que aconteceu"
          style={({ pressed }) => [styles.mais, pressed && { backgroundColor: cor.noEscuro }]}
          onPress={() => navigation.navigate('OQueAconteceu')}
        >
          <IconeMais corTraco={cor.papel} tamanho={30} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  lista: { paddingBottom: 104, flexGrow: 1 },
  listaSemMais: { paddingBottom: 40 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 48, paddingBottom: 2 },
  cabecalhoDentro: { paddingTop: 8 },
  data: { fontSize: 12, lineHeight: 15, fontFamily: fonte.semiNegrito, color: cor.fraco, letterSpacing: 0.2, marginBottom: 4 },
  titulo: tituloDeTela,
  // O + de 36 passa 3 acima e 3 abaixo da linha de 30 do título, sem empurrar
  // o título pra baixo: no computador ele fica nos 56 da lista de Guias.
  tituloComMais: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginVertical: -3 },
  subtitulo: { fontSize: 14, color: cor.fraco, marginTop: 6, fontFamily: fonte.regular, lineHeight: 20 },
  // Título do grupo (17/12/2026): Rubik 600 18, como os títulos de seção da
  // aba Acervo; nunca o rótulo miúdo em caixa alta espaçada.
  grupo: {
    fontSize: 18,
    lineHeight: 22,
    fontFamily: fonte.titulo,
    color: cor.tinta,
    paddingHorizontal: 24,
    // Como no mock da direção 2: o título do grupo encosta no grupo de
    // cima (18 do último item + 12), sem o vão de 42 que sobrava.
    paddingTop: 12,
    paddingBottom: 10,
  },
  // Um prazo na linha do tempo (DESIGN.md seção 7, "Dia na Central").
  linha: {
    flexDirection: 'row',
    gap: VAO,
    paddingHorizontal: 24,
    paddingBottom: 18,
  },
  linhaApertada: { backgroundColor: cor.card },
  // O fio sai do centro do nó e desce até o centro do nó seguinte.
  fio: {
    position: 'absolute',
    left: 24 + COLUNA_DATA + VAO + NO / 2,
    top: NO / 2,
    bottom: -NO / 2,
    width: 1,
    backgroundColor: cor.no,
  },
  fundoAberto: {
    position: 'absolute',
    left: 8,
    right: 8,
    top: -8,
    bottom: 8,
    borderRadius: 12,
    backgroundColor: cor.noClaro,
  },
  fioDeCima: {
    position: 'absolute',
    left: 24 + COLUNA_DATA + VAO + NO / 2,
    top: -8,
    height: 8 + NO / 2,
    width: 1,
    backgroundColor: cor.no,
  },
  dia: { width: COLUNA_DATA, alignItems: 'flex-end' },
  diaNumero: {
    fontSize: 24,
    lineHeight: 26,
    fontFamily: fonte.titulo,
    color: cor.tinta,
    fontVariant: ['tabular-nums'],
  },
  diaEmbaixo: { fontSize: 12, lineHeight: 15, fontFamily: fonte.semiNegrito, color: cor.fraco, textAlign: 'right' },
  no: {
    width: NO,
    height: NO,
    borderRadius: NO / 2,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.papel,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linhaTexto: { flex: 1, paddingTop: 2 },
  passo: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.tinta, lineHeight: 20 },
  passouTexto: {
    fontSize: 13,
    fontFamily: fonte.semiNegrito,
    color: cor.tinta,
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  filtro: { marginTop: 14, marginBottom: 6 },
  dono: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5 },
  donoNome: { flexShrink: 1, fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta },
  meta: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 8, rowGap: 4, marginTop: 6 },
  fonte: { fontSize: 12.5, lineHeight: 17, fontFamily: fonte.regular, color: cor.fraco, flexShrink: 1 },
  vazio: { paddingTop: 24 },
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

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArteDoAssunto } from '../components/ArteDoAssunto';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { corDoGuia, corDoPasso } from '../logic/cores';
import { desenhosDoGuia } from '../logic/desenhoDoPrazo';
import { IconeMais } from '../components/Icones';
import { RECUO_DA_LINHA, TituloDaLista } from '../components/LinhaComQuadro';
import { DocumentosDoGuia } from '../components/DocumentosDoGuia';
import { LinhaDoPasso, ProximoPrazo } from '../components/PassosDoGuia';
import { Progresso } from '../components/Progresso';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getGuia } from '../data/guias';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow } from '../db';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { DA_CASA, donoDe, donosDoGuia, nomesDoFiltro } from '../logic/pessoas';
import { Escolhas } from '../components/Escolhas';
import {
  donosMarcados,
  estadosDoGuia,
  idPendenciaDoPasso,
  marcarPassoFeito,
  passosDoDono,
  pendenciasDoDono,
  progresso,
  temPrazo,
} from '../logic/passoFeito';
import { dataDoEvento, diasDesde, passoDeAgora, passosNaOrdem } from '../logic/guiaCartoes';
import { documentosDoGuia } from '../logic/documentosDoGuia';
import { nomeDoEvento, textoDoDia } from '../logic/eventosGrade';
import { atualizarAvisos } from '../avisos';
import { botaoPrincipal, botaoPrincipalApertado, botaoPrincipalTexto, cor, fonte } from '../theme/tokens';
import { hifenQueNaoQuebra, semViuva, tituloQueCabe } from '../logic/texto';
import { useLarguraDaTela } from '../navigation/PilhaDividida';

type Props = NativeStackScreenProps<RootStackParamList, 'GuiaDetalhe'>;

// O guia aberto (DESIGN.md seção 7; em lista desde 31/12/2026, parte 153): em cima, no
// branco, a cena do assunto num quadro, o nome do que aconteceu e quantos dias faz; a
// barra com quantos passos já foram; de quem é e a data; o próximo prazo num bloco azul;
// e os outros passos em linhas, na ordem do tempo. Cada um abre e fecha o texto da lei (P15).
// "Marcar feito" e "Desmarcar" em todo passo: o com prazo conclui ou reabre a
// pendência; o sem prazo vai na tabela passos_feitos (app/src/logic/passoFeito.ts).
// Daqui pra cima (computador, tablet) o topo e o próximo prazo crescem.
const LARGURA_DO_BLOCO_LARGO = 540;

export function GuiaDetalheScreen({ route }: Props) {
  const guia = getGuia(route.params.guiaId);
  const navigation = useNavigation<NavegacaoAba>();
  const [todasDoGuia, setTodasDoGuia] = useState<PendenciaRow[]>([]);
  const [todosFeitos, setTodosFeitos] = useState<PassoFeitoRow[]>([]);
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  const [documentos, setDocumentos] = useState<Documento[] | null>(null);
  // De quem é a marcação na tela (24/12/2026): a que a pessoa tocou, a que
  // veio de "Seus guias" ou, sem dizer, a primeira que existir.
  const [escolhido, setEscolhido] = useState<string | null | undefined>(route.params.donoId);
  const [abertos, setAbertos] = useState<Set<string>>(new Set());
  const largura = useLarguraDaTela();

  const carregar = useCallback(async () => {
    if (!guia) return;
    const [todas, feitos, gente, docs] = await Promise.all([
      listarPendencias({ incluirConcluidas: true }),
      listarPassosFeitos(guia.id),
      listarPessoas(),
      listarDocumentos(),
    ]);
    setTodasDoGuia(todas.filter((p) => p.origem_guia_id === guia.id));
    setTodosFeitos(feitos);
    setPessoas(gente);
    setDocumentos(docs);
  }, [guia]);

  // Outra marcação do mesmo guia aberta por fora (computador, "Seus guias").
  useEffect(() => setEscolhido(route.params.donoId), [route.params.guiaId, route.params.donoId]);

  const marcados = useMemo(
    () => (guia ? donosMarcados(guia.id, todasDoGuia, todosFeitos) : []),
    [guia, todasDoGuia, todosFeitos]
  );
  const temPassoComPrazo = guia?.passos.some(temPrazo) ?? false;
  const podemSerDonos = useMemo(() => (guia ? donosDoGuia(guia.id, pessoas) : []), [guia, pessoas]);
  // Guia com prazo passa a ser de alguém ao marcar a data; o sem prazo, só de
  // escolher o nome aqui.
  const vale = (d: string | null) => d === null || marcados.includes(d) || (!temPassoComPrazo && podemSerDonos.some((p) => p.id === d));
  const donoId = escolhido !== undefined && vale(escolhido) ? escolhido : (marcados[0] ?? null);
  const pendencias = useMemo(() => pendenciasDoDono(todasDoGuia, donoId), [todasDoGuia, donoId]);
  const feitosSemPrazo = useMemo(() => passosDoDono(todosFeitos, donoId), [todosFeitos, donoId]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const estados = useMemo(() => (guia ? estadosDoGuia(guia, pendencias, feitosSemPrazo) : new Map()), [guia, pendencias, feitosSemPrazo]);

  if (!guia) {
    return (
      <View style={styles.container}>
        <Text>Guia não encontrado.</Text>
      </View>
    );
  }

  // Antes de ler o banco não dá pra dizer que falta: a parte inteira espera.
  const procurados = documentos ? documentosDoGuia(guia, documentos, donoId, pessoas) : null;
  const conta = progresso(estados);
  const evento = dataDoEvento(guia, pendencias);
  const diaDoEvento = evento && guia.perguntaData == null ? diasDesde(evento) : null;
  const agora = passoDeAgora(guia, estados, pendencias);
  const pendenciaPorId = new Map(pendencias.map((p) => [p.id, p]));
  // Marcado = algum passo com prazo tem a pendência pelo id fixo do passo.
  const eventoMarcado = guia.passos.some((p) => temPrazo(p) && estados.get(p.id) !== 'sem-evento');

  // O próximo prazo abre a lista: é o que ainda dá tempo de fazer. O resto segue na ordem do tempo.
  const naOrdem = passosNaOrdem(guia);
  const passos = [...naOrdem.filter((p) => p.id === agora), ...naOrdem.filter((p) => p.id !== agora)];
  const desenhos = desenhosDoGuia(guia);
  // Nenhum passo com desenho (guia de luto): a lista vai sem quadro, só com o texto.
  const semQuadros = [...desenhos.values()].every((d) => !d);
  const deLuto = corDoGuia(guia.id) === 'blocoCinza';

  const largo = largura >= LARGURA_DO_BLOCO_LARGO;
  const estreito = largura < 350;
  const ladoDoTopo = largo ? 132 : estreito ? 88 : 104;
  const nome = tituloQueCabe(hifenQueNaoQuebra(nomeDoEvento(guia)), largura - 48 - ladoDoTopo - 16, largo ? 38 : nomeDoEvento(guia).length > 26 ? 23 : 29);
  const agoraNoAlto = Boolean(agora && pendenciaPorId.has(idPendenciaDoPasso(guia.id, agora)));

  // No guia com prazo, as marcações que existem, quando tem alguém cadastrado; no sem
  // prazo, todo mundo que pode ser o dono.
  const donosNaTela: (string | null)[] = temPassoComPrazo
    ? podemSerDonos.length > 0 || marcados.some((d) => d !== null)
      ? marcados
      : []
    : podemSerDonos.length > 0
      ? [...podemSerDonos.map((p) => p.id), null]
      : [];
  // O rosto e o primeiro nome, como no filtro da Central (parte 142).
  const nomesDosDonos = nomesDoFiltro(pessoas.filter((p) => donosNaTela.includes(p.id)));
  const podeMarcarPraOutra = eventoMarcado && [null, ...podemSerDonos.map((p) => p.id)].some((d) => !marcados.includes(d));

  async function alternarFeito(passoId: string, feito: boolean) {
    const passo = guia!.passos.find((p) => p.id === passoId);
    if (!passo) return;
    if (await marcarPassoFeito(guia!, passo, feito, donoId)) {
      if (temPrazo(passo)) await atualizarAvisos();
      await carregar();
    }
  }

  function alternarAberto(passoId: string) {
    setAbertos((atual) => {
      const novo = new Set(atual);
      if (novo.has(passoId)) novo.delete(passoId);
      else novo.add(passoId);
      return novo;
    });
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      {/* O topo no branco (parte 153): a cor fica no quadro da cena e no próximo prazo. */}
      <View style={[styles.topo, largo && styles.topoLargo]}>
        <View
          style={[styles.quadro, { width: ladoDoTopo, height: ladoDoTopo, borderRadius: Math.round(ladoDoTopo * 0.27), backgroundColor: deLuto ? cor.blocoCinza : cor.blocoCeu }]}
          aria-hidden
          pointerEvents="none"
        >
          <ArteDoAssunto guiaId={guia.id} altura={ladoDoTopo * 0.93} largura={ladoDoTopo * 0.94} />
        </View>
        <View style={styles.nomes}>
          <Text style={[styles.titulo, { fontSize: nome.letra, lineHeight: Math.round(nome.letra * 1.12) }]} accessibilityRole="header">
            {nome.texto}
          </Text>
          {diaDoEvento != null && diaDoEvento >= 0 ? <Text style={styles.dias}>{semViuva(textoDoDia(guia, diaDoEvento))}</Text> : null}
        </View>
      </View>
      <View style={styles.progresso} accessible accessibilityLabel={`${conta.feitos} de ${conta.total} passos feitos`}>
        <Progresso feitos={conta.feitos} total={conta.total} />
        <Text style={styles.progressoTexto}>
          {conta.feitos} de {conta.total} feitos
        </Text>
      </View>

      {/* De quem é, o + pra marcar pra outra pessoa e a data, numa linha só. */}
      {donosNaTela.length > 0 || eventoMarcado ? (
        <View style={styles.linhaDoDono}>
          {donosNaTela.length > 0 ? (
            <Escolhas
              rotulo="De quem é"
              opcoes={donosNaTela.map((d) => {
                const dono = donoDe(pessoas, d);
                return { valor: d ?? 'casa', rotulo: (dono && nomesDosDonos.get(dono.id)) ?? DA_CASA, falado: dono?.nome, pessoa: dono ?? undefined };
              })}
              valor={donoId ?? 'casa'}
              aoEscolher={(v) => setEscolhido(v === 'casa' ? null : v)}
              style={styles.donos}
            />
          ) : evento ? (
            <Text style={styles.dataMarcada}>Data: {evento.toLocaleDateString('pt-BR')}</Text>
          ) : null}
          {podeMarcarPraOutra ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Marcar pra outra pessoa"
              style={({ pressed }) => [styles.maisUm, pressed && styles.maisUmApertado]}
              onPress={() => navigation.navigate('MarcarEvento', { guiaId: guia.id })}
            >
              <IconeMais corTraco={cor.noEscuro} tamanho={20} />
            </Pressable>
          ) : null}
          {eventoMarcado ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Mudar a data do evento"
              style={({ pressed }) => [styles.mudarData, pressed && styles.apertado]}
              onPress={() => navigation.navigate('MarcarEvento', { guiaId: guia.id, donoId })}
            >
              <Text style={styles.mudarDataTexto}>Mudar a data</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {/* Marcar o que aconteceu abre a data em três campos (X2). */}
      {temPassoComPrazo && !eventoMarcado ? (
        <View style={[styles.marcar, largo && styles.marcarLargo]}>
          <Text style={[styles.marcarFrase, largo && styles.marcarFraseLarga]}>
            {semViuva('Marque o dia em que isso aconteceu e cada passo ganha a data dele.')}
          </Text>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [botaoPrincipal, pressed && botaoPrincipalApertado]}
            onPress={() => navigation.navigate('MarcarEvento', { guiaId: guia.id })}
          >
            <Text style={botaoPrincipalTexto}>Marcar que isso aconteceu</Text>
          </Pressable>
        </View>
      ) : null}

      <View style={styles.passos}>
        {agoraNoAlto ? null : <TituloDaLista titulo="Os passos" nota={largura < 350 ? undefined : 'toque pra ler'} />}
        {passos.map((passo, i) => {
          const pendencia = pendenciaPorId.get(idPendenciaDoPasso(guia.id, passo.id));
          const estado = estados.get(passo.id) ?? 'aberto';
          const comum = {
            passo,
            aberto: abertos.has(passo.id),
            aoAbrir: () => alternarAberto(passo.id),
            aoMarcar: () => alternarFeito(passo.id, estado !== 'feito'),
          };
          const noAlto = agoraNoAlto && i === 0;
          return (
            <React.Fragment key={passo.id}>
              {noAlto ? (
                <View style={styles.proximo}>
                  <ProximoPrazo {...comum} pendencia={pendencia!} largo={largo} luto={deLuto} />
                </View>
              ) : (
                <LinhaDoPasso
                  {...comum}
                  pendencia={pendencia}
                  estado={estado}
                  fundo={corDoPasso(guia.id, passo.id)}
                  // O passo que não tem desenho próprio leva o papel, no cinza da página.
                  desenho={semQuadros ? null : (desenhos.get(passo.id) ?? 'documento')}
                  tamanho={estreito ? 54 : 64}
                  largura={largura - 48 + 2 * RECUO_DA_LINHA}
                />
              )}
              {(noAlto && passos.length > 1) ? <TituloDaLista titulo="Os outros passos" nota={largura < 350 ? undefined : 'toque pra ler'} /> : null}
            </React.Fragment>
          );
        })}
      </View>

      <Text style={styles.fonteOficial}>
        Quem dita o prazo é a lei ou o órgão. O Acervo só reúne, com o link de cada um.
      </Text>

      {procurados && procurados.itens.length > 0 ? (
        <DocumentosDoGuia
          itens={procurados.itens}
          aoAbrir={(id) => navigation.navigate('Documento', { id })}
          aoGuardar={({ tipos }) =>
            navigation.navigate('Documento', { ...(donoId ? { donoId } : null), ...(tipos.length === 1 ? { tipo: tipos[0] } : { tipos }) })
          }
        />
      ) : null}
      {procurados && procurados.outros.length > 0 ? (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>{procurados.itens.length > 0 ? 'O que mais este guia procura' : 'Documentos que este guia procura'}</Text>
          {procurados.outros.map((d, i) => (
            <View key={i} style={styles.itemLinha}>
              <View style={styles.itemPonto} />
              <Text style={styles.item}>{semViuva(d)}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {guia.naoVerificado.length > 0 ? (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>O que ainda não conferimos</Text>
          {guia.naoVerificado.map((d, i) => (
            <View key={i} style={styles.itemLinha}>
              <View style={[styles.itemPonto, { backgroundColor: cor.ambar }]} />
              <Text style={styles.item}>{semViuva(d)}</Text>
            </View>
          ))}
        </View>
      ) : null}
      <EspacoDaBarra />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  // Borda de 24, a mesma do título e dos cartões (auditoria de 21/12/2026,
  // item 13; eram 20 com 4 a mais só no texto).
  conteudo: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24 },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingTop: 6 },
  topoLargo: { gap: 24, paddingTop: 14 },
  // A cena senta no pé do quadro; o objeto (carro, flor) também.
  quadro: { overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end' },
  nomes: { flex: 1, gap: 5 },
  titulo: { fontFamily: fonte.titulo, letterSpacing: -0.6, color: cor.tinta },
  dias: { fontSize: 14.5, lineHeight: 20, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
  progresso: { marginTop: 20, gap: 9 },
  progressoTexto: { fontSize: 14.5, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'] },
  linhaDoDono: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 14, marginHorizontal: MARGEM_DO_BLOCO - 24 },
  donos: { flexShrink: 1 },
  dataMarcada: { fontSize: 14.5, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2, fontVariant: ['tabular-nums'], marginLeft: 24 - MARGEM_DO_BLOCO },
  maisUm: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: cor.noClaro },
  maisUmApertado: { backgroundColor: cor.noClaro2 },
  mudarData: { marginLeft: 'auto', minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  mudarDataTexto: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  apertado: { opacity: 0.7 },
  marcar: { marginTop: 16, gap: 12, marginHorizontal: MARGEM_DO_BLOCO - 24 },
  marcarLargo: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  marcarFrase: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.tinta2, paddingHorizontal: 24 - MARGEM_DO_BLOCO },
  marcarFraseLarga: { flex: 1 },
  passos: { marginTop: 16, marginBottom: 20, marginHorizontal: -RECUO_DA_LINHA },
  proximo: { marginHorizontal: RECUO_DA_LINHA + MARGEM_DO_BLOCO - 24, marginBottom: 10 },
  fonteOficial: { fontSize: 13, color: cor.fraco, lineHeight: 19, marginBottom: 8 },
  secao: { marginTop: 24 },
  secaoTitulo: { fontSize: 16, fontFamily: fonte.titulo, marginBottom: 10, color: cor.tinta },
  itemLinha: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  itemPonto: { width: 6, height: 6, borderRadius: 3, backgroundColor: cor.fraco, marginTop: 8 },
  item: { flex: 1, fontSize: 14, color: cor.tinta2, lineHeight: 21 },
});

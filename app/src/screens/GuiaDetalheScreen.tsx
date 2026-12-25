import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Linking, Pressable, useWindowDimensions } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArteDoAssunto } from '../components/ArteDoAssunto';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { corDoGuia, corDoPasso, ehEscura, textoSobre } from '../logic/cores';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getGuia } from '../data/guias';
import { BadgeTipoPrazo } from '../components/BadgeTipoPrazo';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow } from '../db';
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
import { blocoDoPrazo, dataDoEvento, diasDesde, fraseDoPasso, passoDeAgora, passosNaOrdem } from '../logic/guiaCartoes';
import { nomeDoEvento, textoDoDia } from '../logic/eventosGrade';
import { atualizarAvisos } from '../avisos';
import { botaoApertado, botaoNoComputador, botaoPadrao, botaoPadraoTexto, cor, fonte, raio, tituloDeTela } from '../theme/tokens';
import { hifenQueNaoQuebra, semViuva } from '../logic/texto';
import { textoComTabela } from '../logic/tabelaDoPasso';
import { BotaoPequeno } from '../components/BotaoPequeno';
import { useComputador } from '../navigation/PilhaDividida';

type Props = NativeStackScreenProps<RootStackParamList, 'GuiaDetalhe'>;

// Guia em cartões (DESIGN.md seção 7, M2, tela final aprovada em 01/12/2026):
// no topo, "1 de 8 feitos", o dia do evento e uma barra de 6 px; um cartão
// por passo, na ordem do tempo, com o prazo em número grande à esquerda; o
// passo de agora em contorno azul e o feito mais quieto (número do prazo em
// `fraco`, título em `tinta2`; até 21/12/2026 o cartão inteiro ia a 60% e
// cinco textos caíam abaixo de 4,5:1, parte 111). Cada cartão abre e fecha
// o texto da lei (auditoria, P15: só o essencial à vista, um por vez).
// "Marcar feito" e "Desmarcar" em todo passo: o com prazo conclui ou reabre a
// pendência; o sem prazo vai na tabela passos_feitos (app/src/logic/passoFeito.ts).
export function GuiaDetalheScreen({ route }: Props) {
  const guia = getGuia(route.params.guiaId);
  const navigation = useNavigation<NavegacaoAba>();
  const [todasDoGuia, setTodasDoGuia] = useState<PendenciaRow[]>([]);
  const [todosFeitos, setTodosFeitos] = useState<PassoFeitoRow[]>([]);
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  // De quem é a marcação na tela (24/12/2026): a que a pessoa tocou, a que
  // veio de "Seus guias" ou, sem dizer, a primeira que existir.
  const [escolhido, setEscolhido] = useState<string | null | undefined>(route.params.donoId);
  const [abertos, setAbertos] = useState<Set<string>>(new Set());
  const computador = useComputador();
  // Abaixo de 380 px o quadro do tempo encolhe pra o título do passo ter mais
  // largura ("Licença e salário-maternidade" partia no hífen a 360).
  const estreito = useWindowDimensions().width < 380;

  const carregar = useCallback(async () => {
    if (!guia) return;
    const [todas, feitos, gente] = await Promise.all([
      listarPendencias({ incluirConcluidas: true }),
      listarPassosFeitos(guia.id),
      listarPessoas(),
    ]);
    setTodasDoGuia(todas.filter((p) => p.origem_guia_id === guia.id));
    setTodosFeitos(feitos);
    setPessoas(gente);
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

  const conta = progresso(estados);
  const evento = dataDoEvento(guia, pendencias);
  const diaDoEvento = evento && guia.perguntaData == null ? diasDesde(evento) : null;
  const agora = passoDeAgora(guia, estados, pendencias);
  const pendenciaPorId = new Map(pendencias.map((p) => [p.id, p]));
  // Marcado = algum passo com prazo tem a pendência pelo id fixo do passo.
  const eventoMarcado = guia.passos.some((p) => temPrazo(p) && estados.get(p.id) !== 'sem-evento');

  const fundo = corDoGuia(guia.id);
  const sobre = { color: textoSobre(fundo) };

  // No guia com prazo, as marcações que existem, quando alguma é de uma pessoa;
  // no sem prazo, todo mundo que pode ser o dono.
  const donosNaTela: (string | null)[] = temPassoComPrazo
    ? marcados.some((d) => d !== null)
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
      {/* O topo na cor do assunto (parte 139), como no site: o nome, o resumo e,
          ao lado de quem mora no assunto, quantos passos já foram (M2). */}
      <View style={[styles.topo, { backgroundColor: cor[fundo] }]}>
        <Text style={[styles.titulo, sobre]}>{semViuva(nomeDoEvento(guia))}</Text>
        {nomeDoEvento(guia) !== guia.titulo ? <Text style={[styles.tituloGuia, sobre]}>{semViuva(guia.titulo)}</Text> : null}
        <Text style={[styles.resumo, sobre]}>{semViuva(guia.resumo)}</Text>
        <View style={styles.topoPe}>
          <View style={styles.progresso} accessible accessibilityLabel={`${conta.feitos} de ${conta.total} passos feitos`}>
            {diaDoEvento != null && diaDoEvento >= 0 ? <Text style={[styles.progressoTexto, sobre]}>{textoDoDia(guia, diaDoEvento)}</Text> : null}
            <Text style={[styles.progressoTexto, sobre]}>
              <Text style={styles.progressoNumero}>
                {conta.feitos} de {conta.total}
              </Text>{' '}
              feitos
            </Text>
            <View style={[styles.barra, ehEscura(fundo) && styles.barraNoAzul]}>
              <View
                style={[styles.barraCheia, ehEscura(fundo) && { backgroundColor: cor.papel }, { width: `${conta.total ? (conta.feitos / conta.total) * 100 : 0}%` }]}
              />
            </View>
          </View>
          <View style={styles.arte} aria-hidden pointerEvents="none">
            <ArteDoAssunto guiaId={guia.id} altura={estreito ? 104 : 124} />
          </View>
        </View>
      </View>

      {donosNaTela.length > 0 ? (
        <View style={styles.deQuem}>
          <Text style={styles.deQuemRotulo}>De quem é</Text>
          <Escolhas
            rotulo="De quem é"
            opcoes={donosNaTela.map((d) => {
              const dono = donoDe(pessoas, d);
              return { valor: d ?? 'casa', rotulo: (dono && nomesDosDonos.get(dono.id)) ?? DA_CASA, falado: dono?.nome, pessoa: dono ?? undefined };
            })}
            valor={donoId ?? 'casa'}
            aoEscolher={(v) => setEscolhido(v === 'casa' ? null : v)}
          />
        </View>
      ) : null}

      {/* Marcar o que aconteceu abre a data em três campos (X2). */}
      {temPassoComPrazo ? (
        <View style={eventoMarcado && styles.acoesDoEvento}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              eventoMarcado ? styles.botaoTexto : styles.botaoMarcar,
              !eventoMarcado && computador && botaoNoComputador,
              pressed && styles.botaoApertado,
            ]}
            onPress={() =>
              navigation.navigate('MarcarEvento', eventoMarcado ? { guiaId: guia.id, donoId } : { guiaId: guia.id })
            }
          >
            <Text style={eventoMarcado ? styles.botaoTextoRotulo : styles.botaoMarcarTexto}>
              {eventoMarcado ? 'Mudar a data do evento' : 'Marcar que isso aconteceu'}
            </Text>
          </Pressable>
          {podeMarcarPraOutra ? (
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.botaoTexto, pressed && styles.botaoApertado]}
              onPress={() => navigation.navigate('MarcarEvento', { guiaId: guia.id })}
            >
              <Text style={styles.botaoTextoRotulo}>Marcar pra outra pessoa</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <View style={styles.cartoes}>
        {passosNaOrdem(guia).map((passo) => {
          const estado = estados.get(passo.id) ?? 'aberto';
          const pend = pendenciaPorId.get(idPendenciaDoPasso(guia.id, passo.id));
          const bloco = blocoDoPrazo(passo);
          const frase = fraseDoPasso(passo, estado, pend);
          const ehAgora = passo.id === agora;
          const feito = estado === 'feito';
          const aberto = abertos.has(passo.id);
          return (
            <View
              key={passo.id}
              style={[styles.cartao, estreito && styles.cartaoEstreito, ehAgora && styles.cartaoAgora]}
            >
              <View
                style={[
                  styles.prazo,
                  estreito && styles.prazoEstreito,
                  bloco && !feito && { backgroundColor: cor[ehAgora ? 'no' : corDoPasso(guia.id, passo.id)] },
                ]}
              >
                {bloco ? (
                  <>
                    <Text style={[styles.prazoNumero, ehAgora && { color: cor.papel }, feito && styles.prazoNumeroFeito]}>
                      {bloco.numero}
                    </Text>
                    <Text style={[styles.prazoUnidade, ehAgora && { color: cor.papel }, feito && styles.prazoNumeroFeito]}>{bloco.unidade}</Text>
                  </>
                ) : (
                  // "sem prazo" só no passo que não tem prazo; o de prazo da lei
                  // que não conta em dias do evento diz "sem data" (auditoria
                  // de 21/12/2026, item 7: o selo do lado dizia "prazo da lei").
                  <Text style={styles.prazoSem}>{passo.tipoPrazo === 'sem_prazo' ? 'sem\nprazo' : 'sem\ndata'}</Text>
                )}
              </View>
              <View style={styles.cartaoCorpo}>
                <Text style={[styles.passoTitulo, feito && styles.passoTituloFeito]}>
                  {semViuva(hifenQueNaoQuebra(passo.titulo))}
                </Text>
                {frase ? <Text style={[styles.frase, pend && !feito && estado !== 'feito' && styles.fraseData]}>{frase}</Text> : null}
                <View style={styles.selo}>
                  <BadgeTipoPrazo tipo={passo.tipoPrazo} />
                </View>
                <Text style={styles.fonteTexto}>{semViuva(passo.fonte)}</Text>

                {aberto ? (
                  <View style={styles.detalhe}>
                    {/* passo com tabela (21/12/2026): o app mostra o texto com as fileiras embaixo, uma por linha */}
                    <Text style={styles.passoDescricao}>{semViuva(textoComTabela(passo.descricao, passo.tabela))}</Text>
                    {passo.documentos && passo.documentos.length > 0 ? (
                      <Text style={styles.passoDocumentos}>Documentos: {passo.documentos.join(', ')}</Text>
                    ) : null}
                    <Text style={styles.fonteData}>Conferido em {formatarData(passo.consultadoEm)}</Text>
                    {passo.url ? (
                      // 44 de altura de toque (auditoria de 30/11/2026: eram 22, e o
                      // hitSlop não vale no navegador). O nome falado diz o destino.
                      <Pressable
                        accessibilityRole="link"
                        accessibilityLabel={`Abrir a fonte oficial: ${passo.fonte}`}
                        style={styles.fonteToque}
                        onPress={() => Linking.openURL(passo.url!)}
                      >
                        <Text style={styles.fonteLink}>Abrir a fonte oficial</Text>
                      </Pressable>
                    ) : null}
                    {passo.naoVerificado ? (
                      <Text style={styles.aviso}>Orientação, sem lei lida. Confira na fonte antes de agir.</Text>
                    ) : null}
                  </View>
                ) : null}

                <View style={styles.acoes}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: aberto }}
                    style={styles.acaoTexto}
                    onPress={() => alternarAberto(passo.id)}
                  >
                    <Text style={styles.acaoTextoRotulo}>{aberto ? 'Fechar' : 'Ver o passo'}</Text>
                  </Pressable>
                  {estado === 'sem-evento' ? null : (
                    <BotaoPequeno
                      rotulo={feito ? 'Desmarcar' : 'Marcar feito'}
                      accessibilityLabel={`${feito ? 'Desmarcar' : 'Marcar feito'}: ${passo.titulo}`}
                      aoTocar={() => alternarFeito(passo.id, !feito)}
                    />
                  )}
                </View>
              </View>
            </View>
          );
        })}
      </View>

      <Text style={styles.fonteOficial}>
        Quem dita o prazo é a lei ou o órgão. O Acervo só reúne, com o link de cada um.
      </Text>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Documentos que este guia procura</Text>
        {guia.documentosProcurados.map((d, i) => (
          <View key={i} style={styles.itemLinha}>
            <View style={styles.itemPonto} />
            <Text style={styles.item}>{semViuva(d)}</Text>
          </View>
        ))}
      </View>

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

function formatarData(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR');
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  // Borda de 24, a mesma do título e dos cartões (auditoria de 21/12/2026,
  // item 13; eram 20 com 4 a mais só no texto).
  conteudo: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24 },
  topo: { marginHorizontal: MARGEM_DO_BLOCO - 24, borderRadius: raio.blocoCor, overflow: 'hidden', paddingHorizontal: 18, paddingTop: 18 },
  topoPe: { flexDirection: 'row', alignItems: 'flex-end', gap: 14, marginTop: 10 },
  arte: { marginRight: -8 },
  titulo: { ...tituloDeTela, fontSize: 28, lineHeight: 32 },
  tituloGuia: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 6 },
  resumo: { fontSize: 15, fontFamily: fonte.regular, color: cor.tinta, marginTop: 6, lineHeight: 22 },
  progresso: { flex: 1, paddingBottom: 20 },
  progressoTexto: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta },
  progressoNumero: { fontFamily: fonte.negrito },
  barra: { height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.7)', overflow: 'hidden', marginTop: 6 },
  barraNoAzul: { backgroundColor: 'rgba(255,255,255,0.28)' },
  barraCheia: { height: '100%', backgroundColor: cor.no },
  botaoMarcar: { ...botaoPadrao, marginTop: 14, marginHorizontal: MARGEM_DO_BLOCO - 24 },
  botaoMarcarTexto: botaoPadraoTexto,
  deQuem: { marginTop: 18, gap: 8 },
  deQuemRotulo: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  acoesDoEvento: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 20 },
  botaoTexto: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center', marginTop: 4 },
  botaoTextoRotulo: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
  botaoApertado,
  cartoes: { gap: 10, marginTop: 12, marginBottom: 20, marginHorizontal: MARGEM_DO_BLOCO - 24 },
  // Passo do guia (DESIGN.md seção 7): fundo fosco, sem contorno (parte 139); à
  // esquerda o prazo em DM Sans 700 26, na cor que ele tem na Central. O passo de
  // agora fica em lilás claro, com o prazo no azul, como o bloco grande.
  cartao: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: 22,
    backgroundColor: cor.fosco,
  },
  cartaoEstreito: { gap: 10 },
  cartaoAgora: { backgroundColor: cor.blocoLilasClaro },
  prazo: {
    width: 62,
    minHeight: 58,
    borderRadius: 14,
    backgroundColor: cor.blocoCinza,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  prazoEstreito: { width: 54 },
  prazoNumero: { fontSize: 26, lineHeight: 28, fontFamily: fonte.titulo, color: cor.tinta, fontVariant: ['tabular-nums'] },
  // Passo feito: sem opacidade no cartão (com 60%, "sem prazo", a fonte e os
  // botões caíam de 2,5 a 3,6:1). O número vai pro `fraco` da unidade e o
  // título pro `tinta2`; tudo segue acima de 4,5:1.
  prazoNumeroFeito: { color: cor.fraco },
  prazoUnidade: { fontSize: 11, fontFamily: fonte.medio, color: cor.tinta },
  prazoSem: { fontSize: 11, lineHeight: 14, fontFamily: fonte.semiNegrito, color: cor.fraco, textAlign: 'center' },
  cartaoCorpo: { flex: 1, gap: 3 },
  passoTitulo: { fontSize: 15, fontFamily: fonte.negrito, color: cor.tinta, lineHeight: 20 },
  passoTituloFeito: { color: cor.tinta2 },
  frase: { fontSize: 13, fontFamily: fonte.regular, color: cor.tinta2, lineHeight: 18 },
  fraseData: { fontFamily: fonte.semiNegrito, color: cor.tinta, fontVariant: ['tabular-nums'] },
  selo: { flexDirection: 'row', marginTop: 3 },
  // A linha que prova o prazo no mesmo tamanho da fonte na Central (auditoria
  // de 21/12/2026, item 23; era 11,5, o menor texto do app).
  fonteTexto: { fontSize: 12.5, color: cor.fraco, marginTop: 4, lineHeight: 17 },
  detalhe: { marginTop: 6, gap: 4 },
  passoDescricao: { fontSize: 14, color: cor.tinta2, lineHeight: 21 },
  passoDocumentos: { fontSize: 13, color: cor.fraco, lineHeight: 19 },
  fonteData: { fontSize: 12, color: cor.fraco, fontVariant: ['tabular-nums'] },
  fonteToque: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  fonteLink: { fontSize: 13, color: cor.no, fontFamily: fonte.semiNegrito },
  aviso: { fontSize: 12, color: cor.ambarTexto, lineHeight: 17 },
  acoes: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  acaoTexto: { minHeight: 44, justifyContent: 'center' },
  acaoTextoRotulo: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
  fonteOficial: { fontSize: 13, color: cor.fraco, lineHeight: 19, marginBottom: 8 },
  secao: { marginTop: 24 },
  secaoTitulo: { fontSize: 16, fontFamily: fonte.titulo, marginBottom: 10, color: cor.tinta },
  itemLinha: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  itemPonto: { width: 6, height: 6, borderRadius: 3, backgroundColor: cor.fraco, marginTop: 8 },
  item: { flex: 1, fontSize: 14, color: cor.tinta2, lineHeight: 21 },
});

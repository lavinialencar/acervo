import React, { useCallback, useMemo, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow } from '../db';
import { listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { comNomeDaDose } from '../db/saude';
import { guias } from '../data/guias';
import { donoDe, filtrarPorDono, opcoesDoFiltro, type FiltroDeDono } from '../logic/pessoas';
import { Avatar } from '../components/Avatar';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { ROTULO_PRAZO } from '../components/BadgeTipoPrazo';
import { Adesivo, Bloco, Etiqueta, Grade, tituloDoBloco } from '../components/Bloco';
import { CabecalhoDeAba } from '../components/CabecalhoDeAba';
import { Cena, Desenho } from '../components/Desenhos';
import { Escolhas } from '../components/Escolhas';
import { IconeMais } from '../components/Icones';
import { MaisNoTitulo } from '../components/MaisNoTitulo';
import { TelaErro } from '../components/TelaErro';
import { TelaVazia } from '../components/TelaVazia';
import { useLarguraDaTela, usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { cor, fonte, tituloDeTela } from '../theme/tokens';
import { semViuva, tituloQueCabe } from '../logic/texto';
import { desenhoAoLado, medidasDosBlocos, quantosAtalhos, type MedidasDosBlocos } from '../logic/blocos';
import { dataDoPrazo, dataFalada, ordemDaCentral, tempoDoPrazo } from '../logic/central';
import { corDoPrazo, textoSobre, type CorDeBloco } from '../logic/cores';
import { ehValidadeDeDocumento, guiasAbertos, tituloNaLinha } from '../logic/acervo';
import { ehDeSaude } from '../logic/saude';

// Tela principal, decisão de 05/10/2026: "central de pendências e datas é a
// tela principal". Funciona sozinha, sem depender só de notificação.
//
// Desde 24/12/2026 (parte 139) a Central é em blocos de cor, a interface que ela
// escolheu ("o bloco tá funcionando", "a central ficou bem, uma presença"). O
// próximo prazo ocupa o bloco azul grande, com a pessoa dentro; cada um dos outros
// tem o bloco dele, com quanto falta em letra grande e a data embaixo. A cor é do
// passo (logic/cores.ts), não do lugar. O que passou diz "há 6 dias" e "passou em
// 24/11/2026", sem vermelho. Os últimos blocos são atalhos, só os que completam a
// fileira.
//
// A mesma tela abre a lista "Prazos da lei" da aba Acervo (filtro 'legal') e os
// prazos de um perfil: sem os atalhos e sem o +.
export function CentralScreen() {
  const navigation = useNavigation<NavegacaoAba<'Central'>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Prazos'>>();
  const soDaLei = route.params?.filtro === 'legal';
  // Aberta do perfil: só os prazos daquela pessoa ou pet.
  const soDe = route.params?.donoId;
  const dentro = soDaLei || Boolean(soDe);
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  const [deQuem, setDeQuem] = useState<FiltroDeDono>('todos');
  // Todas, com as concluídas: a conta dos guias em andamento precisa delas.
  const [todas, setTodas] = useState<PendenciaRow[]>([]);
  const [passos, setPassos] = useState<PassoFeitoRow[]>([]);
  const [tipoDoDocumento, setTipoDoDocumento] = useState<Map<string, string | null | undefined>>(new Map());
  const [carregando, setCarregando] = useState(false);
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(false);
    try {
      const [lista, documentos, gente, feitos] = await Promise.all([
        listarPendencias({ incluirConcluidas: true }),
        listarDocumentos(),
        listarPessoas(),
        listarPassosFeitos(),
      ]);
      setTodas(await comNomeDaDose(lista));
      setPassos(feitos);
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
    () => todas.filter((p) => !p.concluida_em && (!soDaLei || p.tipo_prazo === 'legal') && (!soDe || p.pessoa_id === soDe)),
    [todas, soDaLei, soDe]
  );
  // Filtro por perfil (tela 6 do painel), só com dois donos ou mais na lista.
  const opcoes = useMemo(() => opcoesDoFiltro(daTela, (p) => p.pessoa_id, pessoas), [daTela, pessoas]);
  const escolhido = opcoes.some((o) => o.valor === deQuem) ? deQuem : 'todos';
  const visiveis = useMemo(
    () => filtrarPorDono(daTela, escolhido, (p) => p.pessoa_id, pessoas),
    [daTela, escolhido, pessoas]
  );
  const { destaque, outros } = useMemo(() => ordemDaCentral(visiveis), [visiveis]);
  const guiasEmAndamento = useMemo(() => guiasAbertos(guias, todas, passos).length, [todas, passos]);

  const painel = usePainelDaLista();
  const abertoId =
    painel?.aberto?.nome === 'PendenciaDetalhe' ? (painel.aberto.params?.id as string | undefined) : undefined;
  const medidas = medidasDosBlocos(useLarguraDaTela());

  // Trocar o filtro com um prazo aberto à direita que sai da lista: abre o
  // primeiro dos que ficaram.
  function filtrar(novo: FiltroDeDono) {
    setDeQuem(novo);
    if (!abertoId) return;
    const ficam = filtrarPorDono(daTela, novo, (p) => p.pessoa_id, pessoas);
    if (ficam.length > 0 && !ficam.some((p) => p.id === abertoId)) navigation.navigate('PendenciaDetalhe', { id: ficam[0].id });
  }

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  const marcar = () => navigation.navigate('OQueAconteceu');
  const nomeSoDe = donoDe(pessoas, soDe)?.nome;

  const prazo = (p: PendenciaRow): PropsDoPrazo => {
    const dono = donoDe(pessoas, p.pessoa_id);
    const tipo = ehValidadeDeDocumento(p) ? 'documento' : ehDeSaude(p) ? 'dose' : 'prazo';
    const titulo = tituloNaLinha(p);
    const tempo = tempoDoPrazo(p.data_vencimento);
    return {
      titulo,
      tempo,
      data: dataDoPrazo(p.data_vencimento, tipo, new Date(), true),
      selo: tipo === 'prazo' ? ROTULO_PRAZO[p.tipo_prazo] : null,
      dono: dono && !soDe ? dono : undefined,
      fundo: corDoPrazo(p, (id) => tipoDoDocumento.get(id)),
      rotulo: [titulo, dono?.nome, dataFalada(p.data_vencimento), tempo].filter(Boolean).join(', '),
      aberto: painel ? p.id === abertoId : undefined,
      aoTocar: () => navigation.navigate('PendenciaDetalhe', { id: p.id }),
    };
  };

  const nomeDeMarcar = tituloQueCabe('Marcar o que aconteceu', medidas.coluna - 32, medidas.coluna < 150 ? 14 : 16);
  // Os atalhos do fim. No computador o + do alto já diz "Marcar o que aconteceu".
  const atalhos = [
    ...(medidas.colunas === 2
      ? [
          <Bloco key="marcar" fundo="blocoCeu" rotulo="Marcar o que aconteceu" aoTocar={marcar} style={[estilos.pequeno, { minHeight: medidas.pequeno }]}>
            <Text style={[estilos.nomeDoPrazo, { fontSize: nomeDeMarcar.letra }]}>{nomeDeMarcar.texto}</Text>
            <View style={estilos.maisNoPe}>
              <IconeMais corTraco={cor.noEscuro} tamanho={24} />
            </View>
          </Bloco>,
        ]
      : []),
    <Atalho
      key="documentos"
      fundo="blocoLilasClaro"
      nome="Documentos"
      conta={tipoDoDocumento.size === 0 ? 'nenhum' : `${tipoDoDocumento.size} no total`}
      medidas={medidas}
      desenho={(t, cabe) => <Cena nome="guardar" largura={Math.min(t * 1.5, cabe)} altura={t * 1.15} />}
      aoTocar={() => navigation.navigate('Acervo', { screen: 'Documentos', initial: false })}
    />,
    <Atalho
      key="guias"
      fundo="blocoCinza"
      nome="Guias abertos"
      conta={guiasEmAndamento === 0 ? 'nenhum' : guiasEmAndamento === 1 ? '1 guia' : `${guiasEmAndamento} guias`}
      medidas={medidas}
      desenho={(t, cabe) => <Desenho nome="livro" tamanho={Math.min(t, cabe)} corpo />}
      aoTocar={() => navigation.navigate(guiasEmAndamento > 0 ? 'Acervo' : 'Guias')}
    />,
    <Atalho
      key="ficha"
      fundo="blocoCeu"
      nome="Ficha"
      conta="de emergência"
      medidas={medidas}
      desenho={(t, cabe) => <Desenho nome="coracao" tamanho={Math.min(t, cabe)} corpo />}
      aoTocar={() => navigation.navigate('FichaEmergencia')}
    />,
  ];
  const doFim = dentro || !carregado ? [] : atalhos.slice(0, quantosAtalhos(outros.length, medidas.colunas, atalhos.length));
  const menores = [...outros.map((p) => <BlocoDoPrazo key={p.id} {...prazo(p)} medidas={medidas} />), ...doFim];
  const aoLado = medidas.colunas === 3 ? menores.slice(0, 2) : [];

  const grande = destaque ? (
    <BlocoGrande {...prazo(destaque)} medidas={medidas} />
  ) : carregado && !dentro ? (
    <SemPrazo medidas={medidas} aoTocar={marcar} />
  ) : null;

  return (
    <View style={estilos.container}>
      <ScrollView
        style={estilos.container}
        contentContainerStyle={estilos.conteudo}
        refreshControl={<RefreshControl refreshing={carregando} onRefresh={carregar} />}
      >
        {dentro ? (
          <View style={[estilos.cabecalhoDentro, { paddingHorizontal: medidas.margemDoTexto }]}>
            <Text style={tituloDeTela} accessibilityRole="header">
              {soDaLei ? 'Prazos da lei' : nomeSoDe ? `Prazos de ${nomeSoDe}` : 'Prazos'}
            </Text>
            <Text style={estilos.frase}>
              {semViuva(soDaLei ? 'Os prazos escritos em lei, do mais perto pro mais longe.' : 'Do mais perto pro mais longe.')}
            </Text>
          </View>
        ) : (
          <CabecalhoDeAba
            titulo="Central"
            margem={medidas.margemDoTexto}
            mais={
              <MaisNoTitulo
                rotulo="Marcar algo que aconteceu"
                texto={medidas.colunas === 3 ? 'Marcar o que aconteceu' : undefined}
                aoTocar={marcar}
              />
            }
          />
        )}
        {opcoes.length > 0 ? (
          <Escolhas
            rotulo="Ver os prazos de"
            opcoes={opcoes}
            valor={escolhido}
            aoEscolher={filtrar}
            deLado={medidas.colunas === 2}
            style={{ paddingHorizontal: medidas.margem, paddingBottom: 14 }}
          />
        ) : null}

        <View style={{ paddingHorizontal: medidas.margem, gap: medidas.vao }}>
          {aoLado.length > 0 && grande ? (
            <View style={[estilos.fileira, { gap: medidas.vao }]}>
              {grande}
              <View style={[estilos.aoLado, { gap: medidas.vao }]}>{aoLado}</View>
            </View>
          ) : (
            grande
          )}
          <Grade colunas={medidas.colunas} vao={medidas.vao}>
            {menores.slice(aoLado.length)}
          </Grade>
        </View>

        {dentro && carregado && !destaque ? (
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
        ) : null}
        <EspacoDaBarra />
      </ScrollView>
    </View>
  );
}

type PropsDoPrazo = {
  titulo: string;
  tempo: string;
  data: string;
  selo: string | null;
  dono?: PessoaGuardada;
  fundo: CorDeBloco;
  rotulo: string;
  aberto?: boolean;
  aoTocar: () => void;
};

// O tempo do bloco grande cabe ao lado da pessoa: "11 dias" inteiro, "há 11 meses" menor.
function letraDoTempo(tempo: string, { largura, colunas }: MedidasDosBlocos): number {
  const cheia = colunas === 3 ? Math.min(92, largura * 0.13) : largura < 330 ? 44 : 54;
  return Math.round(tempo.length <= 7 ? cheia : cheia * (7.4 / tempo.length));
}

// O próximo prazo: azul, com a pessoa e o cachorro à direita, sentados no pé do bloco.
function BlocoGrande({ titulo, tempo, data, selo, dono, rotulo, aberto, aoTocar, medidas }: PropsDoPrazo & { medidas: MedidasDosBlocos }) {
  const largo = medidas.colunas === 3;
  const letra = letraDoTempo(tempo, medidas);
  return (
    <Bloco
      fundo="no"
      rotulo={rotulo}
      aoTocar={aoTocar}
      aberto={aberto}
      style={[largo ? { width: medidas.largura } : null, { minHeight: medidas.altura }]}
    >
      <PessoaNoBloco nome="bicho" medidas={medidas} />
      <View style={[estilos.grande, largo && estilos.grandeLargo]}>
        <Text style={[estilos.grandeTitulo, largo && estilos.grandeTituloLargo]} numberOfLines={3}>
          {tituloQueCabe(titulo, (medidas.largura - 36) * 0.56, 15).texto}
        </Text>
        <Text style={[tituloDoBloco, estilos.branco, { fontSize: letra, lineHeight: Math.round(letra * 1.08), letterSpacing: -letra * 0.025 }]}>
          {tempo}
        </Text>
        <View style={estilos.cresce} />
        {dono ? <Dono pessoa={dono} noAzul /> : null}
        <Text style={[estilos.data, estilos.branco, largo && estilos.dataLarga]}>{data}</Text>
        {selo ? <Adesivo texto={selo} /> : null}
      </View>
    </Bloco>
  );
}

// Sem nada marcado, o bloco grande explica e já é o botão.
function SemPrazo({ medidas, aoTocar }: { medidas: MedidasDosBlocos; aoTocar: () => void }) {
  const largo = medidas.colunas === 3;
  // Coluna mais estreita que a palavra partia "pendente" no meio (tablet deitado).
  const { texto, letra } = tituloQueCabe('Nada pendente.', largo ? (medidas.largura - 50) * 0.46 : (medidas.largura - 36) * 0.62, largo ? 44 : 28);
  return (
    <Bloco
      fundo="no"
      rotulo="Nada pendente. Marcar o que aconteceu"
      aoTocar={aoTocar}
      style={[largo ? { width: medidas.largura } : null, { minHeight: medidas.altura + (largo ? 0 : 60) }]}
    >
      <PessoaNoBloco nome="bicho" medidas={medidas} />
      <View style={[estilos.grande, largo && estilos.grandeLargo]}>
        <Text style={[tituloDoBloco, estilos.branco, largo ? estilos.vazioTituloLargo : estilos.vazioTitulo, { fontSize: letra, lineHeight: Math.round(letra * 1.12) }]}>{texto}</Text>
        <View style={estilos.cresce} />
        <Text style={[estilos.vazioFrase, largo && estilos.vazioFraseLarga]}>
          {semViuva('Marque o que aconteceu e os prazos aparecem aqui, com a data de cada um.')}
        </Text>
      </View>
    </Bloco>
  );
}

// A cena encosta no pé e quase na borda direita, com 45% da largura do bloco no
// máximo, pra nunca passar por baixo do texto.
function PessoaNoBloco({ nome, medidas }: { nome: 'bicho'; medidas: MedidasDosBlocos }) {
  const largo = medidas.colunas === 3;
  return (
    <View style={[estilos.pessoa, largo && estilos.pessoaLarga]} aria-hidden pointerEvents="none">
      <Cena nome={nome} largura={medidas.largura * (largo ? 0.56 : 0.52)} altura={medidas.altura * (largo ? 0.9 : 0.82)} corNo={cor.amarelo} />
    </View>
  );
}

function BlocoDoPrazo({ titulo, tempo, data, selo, dono, fundo, rotulo, aberto, aoTocar, medidas }: PropsDoPrazo & { medidas: MedidasDosBlocos }) {
  const largo = medidas.colunas === 3;
  const nome = tituloQueCabe(titulo, medidas.coluna - (largo ? 40 : 32), largo ? 20 : 16);
  return (
    <Bloco fundo={fundo} rotulo={rotulo} aoTocar={aoTocar} aberto={aberto} style={[estilos.pequeno, largo && estilos.pequenoLargo, { minHeight: medidas.pequeno }]}>
      <Text style={[estilos.nomeDoPrazo, { fontSize: nome.letra, lineHeight: Math.round(nome.letra * 1.25) }]} numberOfLines={4}>
        {nome.texto}
      </Text>
      <View style={estilos.cresce} />
      {dono ? <Dono pessoa={dono} /> : null}
      <Text style={[tituloDoBloco, estilos.tempo, largo && estilos.tempoLargo]}>{tempo}</Text>
      <Text style={estilos.data}>{data}</Text>
      {selo ? <Etiqueta texto={selo} pequena /> : null}
    </Bloco>
  );
}

function Dono({ pessoa, noAzul }: { pessoa: PessoaGuardada; noAzul?: boolean }) {
  return (
    <View style={estilos.dono}>
      <Avatar pessoa={pessoa} tamanho={22} fundo={cor.papel} />
      <Text style={[estilos.donoNome, noAzul && estilos.branco]} numberOfLines={1}>
        {pessoa.nome}
      </Text>
    </View>
  );
}

function Atalho({
  fundo,
  nome,
  conta,
  desenho,
  medidas,
  aoTocar,
}: {
  fundo: CorDeBloco;
  nome: string;
  conta: string;
  // `cabe` é a largura livre ao lado da etiqueta.
  desenho: (tamanho: number, cabe: number) => React.ReactNode;
  medidas: MedidasDosBlocos;
  aoTocar: () => void;
}) {
  const largo = medidas.colunas === 3;
  return (
    <Bloco fundo={fundo} rotulo={`${nome}, ${conta}`} aoTocar={aoTocar} style={[estilos.pequeno, largo && estilos.pequenoLargo, { minHeight: medidas.pequeno }]}>
      <View style={estilos.desenhoDoAtalho} aria-hidden pointerEvents="none">
        {desenho(largo ? medidas.pequeno * 0.5 : medidas.coluna < 150 ? 46 : 64, largo ? Infinity : desenhoAoLado(medidas.coluna, conta, medidas.coluna))}
      </View>
      <Text style={[estilos.nomeDoPrazo, largo && estilos.nomeDoPrazoLargo, { color: textoSobre(fundo) }]}>{nome}</Text>
      <View style={estilos.cresce} />
      <Etiqueta texto={conta} pequena={medidas.coluna < 150} />
    </Bloco>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 24 },
  cabecalhoDentro: { paddingTop: 8, paddingBottom: 18 },
  frase: { fontSize: 14, color: cor.fraco, marginTop: 6, fontFamily: fonte.regular, lineHeight: 20 },
  fileira: { flexDirection: 'row' },
  aoLado: { flex: 1 },
  cresce: { flexGrow: 1, minHeight: 10 },
  branco: { color: cor.papel },

  // O texto do bloco grande fica na metade da esquerda; a pessoa, na da direita.
  grande: { flex: 1, paddingHorizontal: 18, paddingVertical: 17 },
  grandeLargo: { paddingHorizontal: 25, paddingVertical: 23 },
  grandeTitulo: { width: '56%', fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.papel, marginBottom: 2 },
  grandeTituloLargo: { fontSize: 18, lineHeight: 24 },
  pessoa: { position: 'absolute', right: -4, bottom: -2 },
  pessoaLarga: { right: 14 },
  vazioTitulo: { width: '62%' },
  vazioTituloLargo: { width: '46%', letterSpacing: -1 },
  vazioFrase: { width: '46%', fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.papel },
  vazioFraseLarga: { width: '38%', fontSize: 16, lineHeight: 23 },

  pequeno: { flex: 1, paddingHorizontal: 13, paddingVertical: 12 },
  pequenoLargo: { paddingHorizontal: 17, paddingVertical: 15 },
  nomeDoPrazo: { fontSize: 16, lineHeight: 20, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.1 },
  nomeDoPrazoLargo: { fontSize: 20, lineHeight: 25 },
  tempo: { fontSize: 23, lineHeight: 28, color: cor.tinta },
  tempoLargo: { fontSize: 28, lineHeight: 34 },
  data: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.tinta, fontVariant: ['tabular-nums'] },
  dataLarga: { fontSize: 15, lineHeight: 21 },
  maisNoPe: { flexGrow: 1, justifyContent: 'flex-end', alignItems: 'flex-start' },
  dono: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4, maxWidth: '100%' },
  donoNome: { flexShrink: 1, fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta },
  desenhoDoAtalho: { position: 'absolute', right: 0, bottom: 0 },
});

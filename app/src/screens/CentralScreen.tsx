import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { lerConfig, listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow, salvarConfig } from '../db';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { comNomeDaDose, listarSaude } from '../db/saude';
import { guias } from '../data/guias';
import { DA_CASA, donoDe, ehDeFalecido, filtrarPorDono, opcoesDoFiltro, type FiltroDeDono } from '../logic/pessoas';
import { AnoEmFaixas } from '../components/AnoEmFaixas';
import { Avatar } from '../components/Avatar';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { ROTULO_PRAZO } from '../components/BadgeTipoPrazo';
import { Adesivo, Bloco, Etiqueta, tituloDoBloco } from '../components/Bloco';
import { CalendarioDoMes } from '../components/CalendarioDoMes';
import { CabecalhoDeAba } from '../components/CabecalhoDeAba';
import { Cena, Desenho } from '../components/Desenhos';
import type { NomeDesenho } from '../components/desenhosGerados';
import { DocumentosDaCentral } from '../components/DocumentosDaCentral';
import { Escolhas } from '../components/Escolhas';
import { LinhaComQuadro, RECUO_DA_LINHA, TituloDaLista } from '../components/LinhaComQuadro';
import { Grupo, Linha } from '../components/Lista';
import { ListaOuMes, type Visao } from '../components/ListaOuMes';
import { MaisNoTitulo } from '../components/MaisNoTitulo';
import { QuadrosDoQueAconteceu } from '../components/QuadrosDoQueAconteceu';
import { TelaErro } from '../components/TelaErro';
import { TelaVazia } from '../components/TelaVazia';
import { useLarguraDaTela, usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { cor, fonte, tituloDeTela } from '../theme/tokens';
import { semViuva, tituloQueCabe } from '../logic/texto';
import { feitosDoAno } from '../logic/ano';
import { MARGEM_DO_BLOCO, medidasDosBlocos, metadesDaCentral } from '../logic/blocos';
import { limitesDoCalendario, mesAntes, mesDe, mesmoDia, mesmoMes, nomeDoMes, prazosDoMes, proximoMesComPrazo, type Mes } from '../logic/calendario';
import { campanhasDaCentral, notaDaCampanha } from '../logic/campanhas';
import { dataDoPrazo, dataFalada, ordemDaCentral, partesDoTempo, quantosAVista, tempoDoPrazo } from '../logic/central';
import { corDoGuia, corDoPrazo, type CorDeBloco } from '../logic/cores';
import { desenhoDoPrazo } from '../logic/desenhoDoPrazo';
import { ehValidadeDeDocumento, guiasAbertos, tituloNaLinha } from '../logic/acervo';
import { diasAte } from '../logic/prazo';
import { ehDeSaude, type RegistroSaude } from '../logic/saude';

// Tela principal, decisão de 05/10/2026: "central de pendências e datas é a
// tela principal". Funciona sozinha, sem depender só de notificação.
//
// Desde 31/12/2026 (parte 153) a Central é uma lista, escolha dela: "eu gostei da
// central em formato de lista". O próximo prazo continua no bloco azul grande, com a
// pessoa dentro, e é o único com cor de fundo; os outros vêm em linhas, em duas partes,
// "Vem aí" e "A data já passou". Cada linha tem o desenho do que se faz, de quem é, a
// data, o tipo do prazo e quanto falta na ponta. Sem vermelho e sem "atrasado". No
// computador o bloco fica à esquerda, em pé, e a lista à direita.
//
// No fim, o que já foi feito no ano, por assunto (parte 154). No computador ele fica
// embaixo do bloco azul, onde sobrava lugar.
//
// Ao lado de "Vem aí", "Lista / Mês" (01/01/2027, parte 156, escolha dela): em Mês vem o
// calendário e, embaixo, os prazos dele; tocar num dia mostra só os daquele dia. A escolha
// fica guardada no aparelho. Sem prazo nenhum, a Central vira o começo: o que aconteceu, em
// quadros, e o que dá pra guardar.
//
// No computador não tem o que alternar (01/01/2027, parte 164, escolha dela): a lista e o mês
// ficam juntos, e embaixo do bloco azul vêm os documentos que vencem primeiro.
//
// A mesma tela abre a lista "Prazos da lei" da aba Acervo (filtro 'legal') e os
// prazos de um perfil: sem o + e com tudo à vista.

// Quantos do que já passou ficam à vista no celular; no computador cabem mais.
const PASSADOS_A_VISTA = 3;
const PASSADOS_A_VISTA_LARGO = 6;
// No computador, com o mês embaixo, a lista mostra os primeiros e abre o resto.
const VEM_AI_COM_O_MES = 5;
const vencido = (p: PendenciaRow) => diasAte(p.data_vencimento) < 0;
const CHAVE_DA_VISAO = 'central_visao';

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
  const [doses, setDoses] = useState<RegistroSaude[]>([]);
  const [passos, setPassos] = useState<PassoFeitoRow[]>([]);
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);
  const [passadosInteiros, setPassadosInteiros] = useState(false);
  const [vemAiInteiro, setVemAiInteiro] = useState(false);
  const [visao, setVisao] = useState<Visao>('lista');
  const [mes, setMes] = useState<Mes>(() => mesDe(new Date()));
  const [dia, setDia] = useState<Date | null>(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(false);
    try {
      const [lista, guardados, gente, feitos, saude, escolhida] = await Promise.all([
        listarPendencias({ incluirConcluidas: true }),
        listarDocumentos(),
        listarPessoas(),
        listarPassosFeitos(),
        listarSaude(),
        // Junto dos prazos, pra a tela não nascer em lista e virar mês na frente da pessoa.
        lerConfig(CHAVE_DA_VISAO),
      ]);
      setVisao(escolhida === 'mes' ? 'mes' : 'lista');
      setTodas(await comNomeDaDose(lista));
      setPassos(feitos);
      setDoses(saude.filter((r) => r.tipo === 'vacina'));
      setPessoas(gente);
      setDocumentos(guardados);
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

  const tipoDoDocumento = useMemo(() => new Map<string, string | null | undefined>(documentos.map((d) => [d.id, d.tipoDocumento])), [documentos]);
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
  const ano = useMemo(
    () =>
      dentro
        ? null
        : feitosDoAno(
            filtrarPorDono(todas, escolhido, (p) => p.pessoa_id, pessoas),
            filtrarPorDono(passos, escolhido, (p) => p.pessoa_id, pessoas)
          ),
    [dentro, todas, passos, escolhido, pessoas]
  );
  const guiasEmAndamento = useMemo(() => guiasAbertos(guias, todas, passos).length, [todas, passos]);

  const painel = usePainelDaLista();
  const abertoId =
    painel?.aberto?.nome === 'PendenciaDetalhe' ? (painel.aberto.params?.id as string | undefined) : undefined;
  // Com um prazo aberto à direita, o azul é o dele: aqui o próximo vira a primeira linha.
  const comBloco = !abertoId;
  const { destaque, vemAi, jaPassou } = useMemo(() => ordemDaCentral(visiveis, new Date(), comBloco), [visiveis, comBloco]);
  const largura = useLarguraDaTela();
  const medidas = medidasDosBlocos(largura);
  const metades = metadesDaCentral(largura);

  // Trocar o filtro com um prazo aberto à direita que sai da lista: abre o
  // primeiro dos que ficaram.
  function filtrar(novo: FiltroDeDono) {
    setDeQuem(novo);
    setDia(null);
    if (!abertoId) return;
    const ficam = filtrarPorDono(daTela, novo, (p) => p.pessoa_id, pessoas);
    if (ficam.length > 0 && !ficam.some((p) => p.id === abertoId)) navigation.navigate('PendenciaDetalhe', { id: ficam[0].id });
  }

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  const marcar = () => navigation.navigate('OQueAconteceu');
  const nomeSoDe = donoDe(pessoas, soDe)?.nome;
  // Com um perfil só na lista, o nome dele em toda linha não diz nada.
  const comNomeDoDono = !soDe && escolhido === 'todos';

  const prazo = (p: PendenciaRow): PropsDoPrazo => {
    const dono = donoDe(pessoas, p.pessoa_id);
    const tipo = ehValidadeDeDocumento(p) ? 'documento' : ehDeSaude(p) ? 'dose' : 'prazo';
    const titulo = tituloNaLinha(p);
    const tempo = tempoDoPrazo(p.data_vencimento);
    const selo = tipo === 'prazo' ? ROTULO_PRAZO[p.tipo_prazo] : null;
    return {
      titulo,
      tempo,
      data: dataDoPrazo(p.data_vencimento, tipo, new Date(), true),
      selo,
      dono: dono && !soDe ? dono : undefined,
      nomeDoDono: comNomeDoDono ? (dono?.nome ?? (opcoes.length > 0 ? DA_CASA : null)) : null,
      deLuto: corDoGuia(p.origem_guia_id) === 'blocoCinza',
      fundo: corDoPrazo(p, (id) => tipoDoDocumento.get(id)),
      desenho: desenhoDoPrazo(p, (id) => tipoDoDocumento.get(id)),
      rotulo: [titulo, dono?.nome, dataFalada(p.data_vencimento), tempo, selo].filter(Boolean).join(', '),
      aberto: painel ? p.id === abertoId : undefined,
      aoTocar: () => navigation.navigate('PendenciaDetalhe', { id: p.id }),
    };
  };

  // No celular a lista encosta quase na borda, com o quadro na linha do título da tela.
  const larguraDaLista = metades ? metades.lista : largura - 2 * (medidas.margemDoTexto - RECUO_DA_LINHA);
  const quadro = metades ? 60 : largura < 350 ? 54 : 64;
  const linhas = (lista: PendenciaRow[]) =>
    lista.map((p) => {
      const { titulo, tempo, data, selo, nomeDoDono, fundo, desenho, rotulo, aberto, aoTocar } = prazo(p);
      return (
        <LinhaComQuadro
          key={p.id}
          desenho={desenho}
          fundo={fundo}
          tamanho={quadro}
          largura={larguraDaLista}
          titulo={titulo}
          nota={[nomeDoDono, data].filter(Boolean).join(', ')}
          tipo={selo}
          ponta={partesDoTempo(tempo)}
          rotulo={rotulo}
          aberto={aberto}
          aoTocar={aoTocar}
        />
      );
    });

  const cabem = quantosAVista(jaPassou.length, metades ? PASSADOS_A_VISTA_LARGO : PASSADOS_A_VISTA);
  // O que está aberto à direita nunca fica escondido na lista.
  const tudoAVista = dentro || passadosInteiros || jaPassou.slice(cabem).some((p) => p.id === abertoId);
  const daParaEsconder = !dentro && cabem < jaPassou.length;

  // O mês só aparece quando tem o que comparar: com um prazo só, o bloco azul já diz tudo.
  const podeMes = !dentro && vemAi.length > 0;
  // Com as duas metades, os dois de uma vez, sem alternador.
  const juntos = podeMes && metades !== null;
  const emMes = podeMes && !juntos && visao === 'mes';
  const daParaEncurtar = juntos && vemAi.length > VEM_AI_COM_O_MES + 1;
  // O que está aberto à direita nunca fica escondido, como na outra parte.
  const vemAiAVista = vemAiInteiro || vemAi.slice(VEM_AI_COM_O_MES).some((p) => p.id === abertoId);
  const vemAiNaTela = daParaEncurtar && !vemAiAVista ? vemAi.slice(0, VEM_AI_COM_O_MES) : vemAi;
  const agora = new Date();
  const esteMes = mesmoMes(mes, mesDe(agora));
  const limites = limitesDoCalendario(visiveis, agora);
  function escolherVisao(nova: Visao) {
    setVisao(nova);
    setMes(mesDe(new Date()));
    setDia(null);
    salvarConfig(CHAVE_DA_VISAO, nova).catch(() => {
      // Sem gravar, vale só até fechar o app.
    });
  }
  function irPara(outro: Mes) {
    setMes(outro);
    setDia(null);
  }
  const doDia = dia ? visiveis.filter((p) => mesmoDia(new Date(p.data_vencimento), dia)) : null;
  // No mês de hoje, o que já passou continua na parte dele, embaixo.
  const noMes = doDia ?? prazosDoMes(mes, esteMes ? vemAi : visiveis.filter((p) => p !== destaque));
  const depois = proximoMesComPrazo(mes, visiveis);
  // Junto da lista, embaixo do mês de hoje só entra o dia tocado: o resto já está em cima.
  const soOCalendario = juntos && esteMes && !dia;
  const calendario = emMes || juntos ? (
    <View>
      <View style={[estilos.calendario, { marginHorizontal: metades ? 0 : medidas.margem - medidas.margemDoTexto + RECUO_DA_LINHA }]}>
        <CalendarioDoMes
          mes={mes}
          prazos={visiveis}
          proximoId={visiveis.find((p) => !vencido(p))?.id}
          limites={limites}
          dia={dia}
          nomeDoPrazo={(p) => [tituloNaLinha(p), donoDe(pessoas, p.pessoa_id)?.nome].filter(Boolean).join(', ')}
          aoMudarMes={irPara}
          aoEscolherDia={setDia}
        />
      </View>
      {soOCalendario ? null : linhas(noMes)}
      {noMes.length === 0 && !soOCalendario ? (
        <View style={estilos.mesVazio}>
          <Text style={estilos.mesVazioTexto}>
            {semViuva(
              prazosDoMes(mes, visiveis).some((p) => p === destaque)
                ? `O prazo de ${nomeDoMes(mes).split(' ')[0]} é o do bloco azul.`
                : `Nenhum prazo ${esteMes ? 'daqui até o fim do mês' : `em ${nomeDoMes(mes)}`}.`
            )}
          </Text>
          {depois ? (
            <Pressable accessibilityRole="button" style={({ pressed }) => [estilos.mesVazioToque, pressed && estilos.apertado]} onPress={() => irPara(depois)}>
              <Text style={estilos.mesVazioAcao}>{`Ver ${nomeDoMes(depois)}`}</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  ) : null;

  const semPrazo = carregado && !dentro && visiveis.length === 0;
  // Nunca marcou nada, ou já fez tudo o que tinha marcado: o bloco diz coisas diferentes.
  const nuncaMarcou = todas.length === 0 && passos.length === 0;
  const faltaGuardar = [
    tipoDoDocumento.size === 0
      ? { titulo: 'Um documento', frase: 'Foto ou PDF, com aviso de validade', desenho: 'identidade' as const, aoTocar: () => navigation.navigate('Documento', {}) }
      : null,
    pessoas.length === 0
      ? { titulo: 'Alguém da família', frase: 'Filho, pai, mãe ou bicho', desenho: 'urso' as const, aoTocar: () => navigation.navigate('Acervo', { screen: 'PessoaDados', params: {}, initial: false }) }
      : null,
  ].filter((x) => x !== null);
  const comeco = semPrazo ? (
    <View style={{ marginHorizontal: metades ? RECUO_DA_LINHA : medidas.margem - medidas.margemDoTexto + RECUO_DA_LINHA }}>
      <QuadrosDoQueAconteceu
        aoMarcar={(guiaId) => navigation.navigate('MarcarEvento', { guiaId })}
        aoAbrirGuia={(guiaId) => navigation.navigate('GuiaDetalhe', { guiaId })}
        aoVerTodos={marcar}
      />
      {faltaGuardar.length > 0 ? (
        <View>
          <Text style={estilos.guardando} accessibilityRole="header">
            Ou comece guardando
          </Text>
          <View style={estilos.semMargem}>
            <Grupo>
              {faltaGuardar.map((f, i) => (
                <Linha key={f.titulo} primeira={i === 0} icone={<Desenho nome={f.desenho} tamanho={38} corpo />} titulo={f.titulo} frase={f.frase} indicador="nenhum" aoTocar={f.aoTocar} />
              ))}
            </Grupo>
          </View>
        </View>
      ) : null}
    </View>
  ) : null;

  // As campanhas de vacinação do governo que estão perto ou valendo (parte 161). Não são
  // prazo de ninguém: ficam à parte e não entram nas contas.
  const campanhas = dentro || !carregado ? [] : campanhasDaCentral(pessoas, doses).filter((a) => escolhido === 'todos' || a.pessoas.some((p) => p.id === escolhido));
  const deVacina =
    campanhas.length > 0 ? (
      <View>
        <TituloDaLista titulo="Campanhas de vacina" />
        {campanhas.map((a) => {
          const { id, nome, inicio, previsto } = a.campanha;
          const nota = notaDaCampanha(a);
          const tipo = previsto ? 'previsto' : 'data oficial';
          return (
            <LinhaComQuadro
              key={id + inicio}
              desenho="estetoscopio"
              fundo="blocoClaro"
              tamanho={quadro}
              largura={larguraDaLista}
              titulo={nome}
              nota={nota}
              tipo={tipo}
              rotulo={`Campanha de vacina: ${nome}, ${nota}, ${tipo}`}
              aoTocar={() => navigation.navigate('Acervo', { screen: 'Vacinas', params: { id: a.pessoas[0].id }, initial: false })}
            />
          );
        })}
      </View>
    ) : null;

  // Sem outro prazo pra mostrar, a lista leva pro resto do app.
  const doAcervo =
    dentro || !carregado || vemAi.length + jaPassou.length > 0 || (semPrazo && faltaGuardar.length > 0) ? null : (
      <View>
        <TituloDaLista titulo="No seu Acervo" />
        <LinhaComQuadro
          desenho="arquivo"
          fundo="blocoLilasClaro"
          tamanho={quadro}
          largura={larguraDaLista}
          titulo="Documentos"
          nota={tipoDoDocumento.size === 0 ? 'Guardar o primeiro' : `${tipoDoDocumento.size} no total`}
          rotulo={`Documentos, ${tipoDoDocumento.size === 0 ? 'nenhum' : `${tipoDoDocumento.size} no total`}`}
          aoTocar={() => navigation.navigate('Acervo', { screen: 'Documentos', initial: false })}
        />
        <LinhaComQuadro
          desenho="livro"
          fundo="blocoClaro"
          tamanho={quadro}
          largura={larguraDaLista}
          titulo={guiasEmAndamento === 0 ? 'Guias' : 'Guias abertos'}
          nota={guiasEmAndamento === 0 ? 'O que fazer em cada evento da vida' : guiasEmAndamento === 1 ? '1 guia' : `${guiasEmAndamento} guias`}
          rotulo={guiasEmAndamento === 0 ? 'Guias' : `Guias abertos, ${guiasEmAndamento}`}
          aoTocar={() => navigation.navigate(guiasEmAndamento > 0 ? 'Acervo' : 'Guias')}
        />
        <LinhaComQuadro
          desenho="coracao"
          fundo="blocoLilasClaro"
          tamanho={quadro}
          largura={larguraDaLista}
          titulo="Ficha de emergência"
          nota="Contatos e saúde, pra quem for ajudar"
          rotulo="Ficha de emergência"
          aoTocar={() => navigation.navigate('FichaEmergencia')}
        />
      </View>
    );

  const medidasDoGrande = metades ? { ...metades, largo: true } : { largura: medidas.largura, altura: medidas.altura, largo: false };
  const grande = destaque ? (
    <BlocoGrande {...prazo(destaque)} medidas={medidasDoGrande} />
  ) : semPrazo ? (
    <SemPrazo medidas={medidasDoGrande} nuncaMarcou={nuncaMarcou} aoTocar={marcar} />
  ) : null;

  const dosDocumentos =
    metades && !dentro ? (
      <DocumentosDaCentral
        // Documento de quem morreu não avisa (ehDeFalecido), e aqui a validade vem na frente.
        documentos={filtrarPorDono(documentos.filter((d) => !ehDeFalecido(pessoas)(d)), escolhido, (d) => d.donoId ?? null, pessoas)}
        largura={metades.largura}
        aoAbrir={(id) => navigation.navigate('Documento', { id })}
        aoVerTodos={() => navigation.navigate('Acervo', { screen: 'Documentos', initial: false })}
      />
    ) : null;

  const doAno = ano ? <AnoEmFaixas ano={ano} largura={metades ? metades.largura : medidas.largura} doTitulo={medidas.margemDoTexto - medidas.margem} /> : null;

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
            {soDaLei ? <Text style={estilos.frase}>{semViuva('Os prazos escritos em lei, com o próximo primeiro.')}</Text> : null}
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

        <View style={metades ? [estilos.metades, { paddingHorizontal: metades.margem, gap: metades.vao - RECUO_DA_LINHA }] : null}>
          {metades ? (
            <View style={{ width: metades.largura }}>
              {grande}
              {dosDocumentos}
              {doAno ? <View style={estilos.anoEmbaixo}>{doAno}</View> : null}
            </View>
          ) : grande ? (
            <View style={{ paddingHorizontal: medidas.margem }}>{grande}</View>
          ) : null}
          <View style={metades ? { width: metades.lista, marginRight: -RECUO_DA_LINHA } : [estilos.lista, { paddingHorizontal: medidas.margemDoTexto - RECUO_DA_LINHA }]}>
            {vemAi.length > 0 ? (
              <View>
                <TituloDaLista
                  titulo="Vem aí"
                  lado={podeMes && !juntos ? <ListaOuMes valor={visao} aoEscolher={escolherVisao} /> : undefined}
                  acao={daParaEncurtar ? (vemAiAVista ? 'Ver menos' : `Ver os ${vemAi.length}`) : undefined}
                  falado={daParaEncurtar ? (vemAiAVista ? 'Ver menos dos que vêm aí' : `Ver os ${vemAi.length} que vêm aí`) : undefined}
                  aberto={vemAiAVista}
                  aoTocar={() => setVemAiInteiro((v) => !v)}
                />
                {juntos ? linhas(vemAiNaTela) : null}
                {calendario ?? linhas(vemAi)}
              </View>
            ) : null}
            {/* Sem prazo, os quadros são a continuação do bloco azul: a campanha vem depois deles. */}
            {comeco}
            {deVacina}
            {jaPassou.length > 0 && !(emMes && (dia || !esteMes)) ? (
              <View>
                <TituloDaLista
                  titulo="A data já passou"
                  acao={daParaEsconder ? (tudoAVista ? 'Ver menos' : `Ver os ${jaPassou.length}`) : undefined}
                  falado={daParaEsconder ? (tudoAVista ? 'Ver menos dos que já passaram' : `Ver os ${jaPassou.length} que já passaram`) : undefined}
                  aberto={tudoAVista}
                  aoTocar={() => setPassadosInteiros((v) => !v)}
                />
                {linhas(tudoAVista ? jaPassou : jaPassou.slice(0, cabem))}
              </View>
            ) : null}
            {doAcervo}
          </View>
          {doAno && !metades ? <View style={[estilos.anoNoFim, { paddingHorizontal: medidas.margem }]}>{doAno}</View> : null}
        </View>

        {dentro && carregado && visiveis.length === 0 ? (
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
  nomeDoDono: string | null;
  deLuto: boolean;
  fundo: CorDeBloco;
  desenho: NomeDesenho;
  rotulo: string;
  aberto?: boolean;
  aoTocar: () => void;
};

// `largo` é o bloco em pé do computador, com o texto em cima e a pessoa embaixo.
type MedidasDoGrande = { largura: number; altura: number; largo: boolean };

// O tempo do bloco grande numa linha só: "11 dias" inteiro, "há 11 meses" menor.
function letraDoTempo(tempo: string, { largura, largo }: MedidasDoGrande): number {
  const cheia = largo ? Math.min(96, largura * 0.2) : largura < 330 ? 44 : 54;
  return Math.round(tempo.length <= 7 ? cheia : cheia * (7.4 / tempo.length));
}

// O próximo prazo: azul, com a pessoa e o cachorro à direita, sentados no pé do bloco.
// Prazo de luto vai no azul escuro, sem gente, sem bicho e sem adesivo.
function BlocoGrande({ titulo, tempo, data, selo, dono, deLuto, rotulo, aberto, aoTocar, medidas }: PropsDoPrazo & { medidas: MedidasDoGrande }) {
  const { largo } = medidas;
  const letra = letraDoTempo(tempo, medidas);
  const doTitulo = largo ? medidas.largura - 56 : (medidas.largura - 36) * (deLuto ? 1 : 0.56);
  // No pé, a data vai inteira à esquerda e a cena fica com o resto (em 15, uns 8 por letra).
  const daCena = largo ? Math.min(medidas.largura * 0.64, medidas.largura - 45 - data.length * 8.2) : medidas.largura * 0.52;
  const doPe = deLuto ? medidas.largura - 120 : medidas.largura - daCena - (largo ? 38 : 22);
  return (
    <Bloco
      fundo={deLuto ? 'blocoNoite' : 'no'}
      rotulo={rotulo}
      aoTocar={aoTocar}
      aberto={aberto}
      style={[largo ? { width: medidas.largura } : null, { minHeight: medidas.altura }]}
    >
      {deLuto ? (
        <View style={estilos.flor} aria-hidden pointerEvents="none">
          <Desenho nome="flor" tamanho={largo ? 150 : 92} corTraco={cor.papel} corNo={cor.blocoMedio} />
        </View>
      ) : (
        <PessoaNoBloco largo={largo} largura={daCena} altura={medidas.altura * (largo ? 0.6 : 0.82)} />
      )}
      <View style={[estilos.grande, largo && estilos.grandeLargo]}>
        <Text style={[estilos.grandeTitulo, { width: doTitulo }, largo && estilos.grandeTituloLargo]} numberOfLines={3}>
          {tituloQueCabe(titulo, doTitulo, 15).texto}
        </Text>
        <Text style={[tituloDoBloco, estilos.branco, { fontSize: letra, lineHeight: Math.round(letra * 1.08), letterSpacing: -letra * 0.03 }]}>
          {tempo}
        </Text>
        <View style={estilos.cresce} />
        {dono ? <Dono pessoa={dono} largura={doPe} /> : null}
        <Text style={[estilos.data, largo && estilos.dataLarga]}>{data}</Text>
        {selo ? deLuto ? <Etiqueta texto={selo} style={estilos.selo} /> : <Adesivo texto={selo} /> : null}
      </View>
    </Bloco>
  );
}

// Sem prazo nenhum, o bloco grande pergunta (ou diz que está tudo feito) e já é o botão. No
// celular ele é mais baixo que o do prazo, pra os quadros do que aconteceu caberem na tela.
const ALTURA_DO_SEM_PRAZO = 172;
function SemPrazo({ medidas, nuncaMarcou, aoTocar }: { medidas: MedidasDoGrande; nuncaMarcou: boolean; aoTocar: () => void }) {
  const { largo } = medidas;
  const titulo = nuncaMarcou ? 'O que aconteceu?' : 'Nada pendente.';
  const frase = nuncaMarcou ? 'Marque um e os prazos aparecem aqui.' : 'Aconteceu algo novo? Marque, e os prazos aparecem aqui.';
  // Coluna mais estreita que a palavra partia "pendente" no meio (tablet deitado).
  const { texto, letra } = tituloQueCabe(titulo, largo ? medidas.largura - 56 : (medidas.largura - 40) * 0.56, largo ? 46 : 27);
  // De pé, a cena fica embaixo da frase, por mais linhas que ela ocupe.
  const daFrase = Math.min(380, (medidas.largura - 50) * 0.86);
  const doTexto = 25 + Math.ceil((texto.length * letra * 0.56) / (medidas.largura - 50)) * letra * 1.12 + 10 + Math.ceil((frase.length * 8) / daFrase) * 23;
  return (
    <Bloco
      fundo="no"
      rotulo={nuncaMarcou ? 'O que aconteceu? Marcar' : 'Nada pendente. Marcar o que aconteceu'}
      aoTocar={aoTocar}
      style={[largo ? { width: medidas.largura } : null, { minHeight: largo ? medidas.altura : ALTURA_DO_SEM_PRAZO }]}
    >
      <PessoaNoBloco
        largo={largo}
        largura={medidas.largura * (largo ? 0.64 : 0.44)}
        altura={largo ? Math.min(medidas.altura * 0.6, medidas.altura - doTexto - 14) : ALTURA_DO_SEM_PRAZO * 0.9}
      />
      <View style={[estilos.grande, largo && estilos.grandeLargo]}>
        <Text style={[tituloDoBloco, estilos.branco, largo ? estilos.vazioTituloLargo : estilos.vazioTitulo, { fontSize: letra, lineHeight: Math.round(letra * 1.14) }]}>{texto}</Text>
        <Text style={[estilos.vazioFrase, largo && estilos.vazioFraseLarga]}>{semViuva(frase)}</Text>
      </View>
    </Bloco>
  );
}

// A cena encosta no pé e quase na borda direita. No bloco deitado ocupa a metade direita;
// no de pé, o pé inteiro menos o canto da data.
function PessoaNoBloco({ largo, largura, altura }: MedidasDoGrande) {
  return (
    <View style={[estilos.pessoa, largo && estilos.pessoaLarga]} aria-hidden pointerEvents="none">
      <Cena nome="bicho" largura={largura} altura={altura} corNo={cor.amarelo} />
    </View>
  );
}

function Dono({ pessoa, largura }: { pessoa: PessoaGuardada; largura: number }) {
  return (
    <View style={[estilos.dono, { maxWidth: largura }]}>
      <Avatar pessoa={pessoa} tamanho={22} fundo={cor.papel} />
      <Text style={estilos.donoNome} numberOfLines={1}>
        {pessoa.nome}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 24 },
  cabecalhoDentro: { paddingTop: 8, paddingBottom: 18 },
  frase: { fontSize: 14, color: cor.fraco, marginTop: 6, fontFamily: fonte.regular, lineHeight: 20 },
  metades: { flexDirection: 'row', alignItems: 'flex-start' },
  lista: { paddingTop: 14, gap: 8 },
  anoEmbaixo: { marginTop: 22 },
  anoNoFim: { marginTop: 10 },
  calendario: { marginTop: 10, marginBottom: 8 },
  mesVazio: { paddingHorizontal: RECUO_DA_LINHA, paddingTop: 6, paddingBottom: 10 },
  mesVazioTexto: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.fraco },
  mesVazioToque: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  mesVazioAcao: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  apertado: { opacity: 0.7 },
  guardando: { fontSize: 19, lineHeight: 24, fontFamily: fonte.titulo, letterSpacing: -0.3, color: cor.tinta, paddingHorizontal: 8, paddingTop: 24, paddingBottom: 10 },
  // O Grupo já traz a margem dos blocos dele.
  semMargem: { marginHorizontal: -MARGEM_DO_BLOCO },
  cresce: { flexGrow: 1, minHeight: 10 },
  branco: { color: cor.papel },

  // No celular o texto do bloco grande fica na metade da esquerda; a pessoa, na da direita.
  grande: { flex: 1, paddingHorizontal: 18, paddingVertical: 17 },
  grandeLargo: { paddingHorizontal: 25, paddingVertical: 25 },
  grandeTitulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.papel, marginBottom: 2 },
  grandeTituloLargo: { fontSize: 19, lineHeight: 25, marginBottom: 6 },
  pessoa: { position: 'absolute', right: -4, bottom: -2 },
  pessoaLarga: { right: 6 },
  flor: { position: 'absolute', right: 16, bottom: 16 },
  vazioTitulo: { width: '56%', letterSpacing: -0.6 },
  vazioTituloLargo: { letterSpacing: -1 },
  vazioFrase: { width: '54%', fontSize: 15, lineHeight: 20, fontFamily: fonte.regular, color: cor.papel, marginTop: 8 },
  vazioFraseLarga: { width: '86%', maxWidth: 380, fontSize: 16, lineHeight: 23, marginTop: 10 },
  data: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.papel, fontVariant: ['tabular-nums'] },
  dataLarga: { fontSize: 15, lineHeight: 21 },
  selo: { marginTop: 10 },
  dono: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  donoNome: { flexShrink: 1, fontSize: 13.5, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.papel },
});

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { MARGEM_DO_BLOCO } from '../logic/blocos';
import { RouteProp, useFocusEffect, useIsFocused, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { DA_CASA, donoDe, ehDeFalecido, filtrarPorDono, opcoesDoFiltro, pastasVazias, type FiltroDeDono, type PastaVazia } from '../logic/pessoas';
import { Escolhas } from '../components/Escolhas';
import { TelaErro } from '../components/TelaErro';
import { Desenho } from '../components/Desenhos';
import { PastaDeDocumentos } from '../components/PastaDeDocumentos';
import { PastasVazias } from '../components/PastasVazias';
import { TelaVazia } from '../components/TelaVazia';
import { Grupo, Linha } from '../components/Lista';
import { MaisNoTitulo } from '../components/MaisNoTitulo';
import { marcaAberta, useLarguraDaTela, usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import { validadeNoCartao } from '../logic/validadeDocumento';
import { COR_DA_FAMILIA, corDoDocumento } from '../logic/cores';
import { buscarDocumentos, familiaDoDocumento } from '../logic/familiaDocumento';
import { apoioDoCartao, desenhoDoTipo, documentosPorFamilia, resumoDaPasta, ROTULO_FAMILIA, vencePerto } from '../logic/acervo';
import { semViuva } from '../logic/texto';
import { escolherLote } from '../logic/escolherArquivo';
import { deixarLote } from '../logic/loteEscolhido';
import { campoDeBusca, cor, fonte, raio, tituloDeTela } from '../theme/tokens';

// Documentos como carteira (DESIGN.md seções 2 e 7, camada de telas de
// 30/11/2026 e cartão de 01/12/2026). Cada documento é um cartão de cor
// sólida clara pela família (identidade, trânsito, viagem, registro civil;
// os outros em papel com contorno), empilhado com 92 px à vista de cada um,
// em ordem do que vence primeiro. Na faixa à vista: de quem é, o nome e a
// validade em palavra. Texto em tinta e apoio em tinta2, nunca em fraco.
const ALTURA_CARTAO = 196;
const FAIXA_A_VISTA = 92;

// Desde 17/12/2026 a tela abre pela aba Acervo: inteira (bloco Documentos),
// só uma família (linha de "Documentos por tipo") ou só o que vence nos
// próximos 30 dias (bloco "Vence em breve").
//
// Desde 31/12/2026 (parte 154) a tela inteira abre em pastas, uma por família, escolha dela.
// A pasta leva pra lista de cartões daquela família. Buscando, no perfil de alguém ou com
// uma família só, os cartões vêm direto: a pasta seria um toque a mais à toa.

export function DocumentosScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const filtro = useRoute<RouteProp<RootStackParamList, 'Documentos'>>().params;
  const familiaFiltro = filtro?.familia;
  const soVencendo = filtro?.vencendo === true;
  const donoFiltro = filtro?.donoId;
  const filtrado = Boolean(familiaFiltro || soVencendo || donoFiltro);
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  const [deQuem, setDeQuem] = useState<FiltroDeDono>(filtro?.deQuem ?? 'todos');
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState('');

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const [docs, gente] = await Promise.all([listarDocumentos(), listarPessoas()]);
      setDocumentos(docs);
      setPessoas(gente);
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

  const daLista = useMemo(
    () =>
      documentos.filter(
        (d) =>
          (!familiaFiltro || familiaDoDocumento(d.tipoDocumento) === familiaFiltro) &&
          (!soVencendo || (vencePerto(d.validade) && !ehDeFalecido(pessoas)(d))) &&
          (!donoFiltro || d.donoId === donoFiltro)
      ),
    [documentos, familiaFiltro, soVencendo, donoFiltro, pessoas]
  );
  // Filtro por perfil (tela 6 do painel): só quando a lista tem dois donos ou
  // mais; a escolha que sumiu da lista volta pra "Todos".
  const opcoes = useMemo(() => opcoesDoFiltro(daLista, (d) => d.donoId, pessoas), [daLista, pessoas]);
  const escolhido = opcoes.some((o) => o.valor === deQuem) ? deQuem : 'todos';
  const achados = useMemo(
    () =>
      buscarDocumentos(
        filtrarPorDono(daLista, escolhido, (d) => d.donoId, pessoas),
        busca,
        (d) => donoDe(pessoas, d.donoId)?.nome
      ),
    [daLista, escolhido, pessoas, busca]
  );
  const pastas = useMemo(() => documentosPorFamilia(achados), [achados]);
  const emPastas = !filtrado && !busca.trim() && pastas.length > 1;
  const largura = useLarguraDaTela();
  const nomeDoDono = donoDe(pessoas, donoFiltro)?.nome;
  const titulo = familiaFiltro
    ? ROTULO_FAMILIA[familiaFiltro]
    : soVencendo
      ? 'Vence em breve'
      : nomeDoDono
        ? `Documentos de ${nomeDoDono}`
        : 'Seus documentos';
  const novo = () => navigation.navigate('Documento', donoFiltro ? { donoId: donoFiltro } : {});
  // O perfil sem documento nenhum mostra as pastas dele, vazias. Quem morreu não recebe convite
  // pra guardar nada.
  const doPerfil = donoFiltro && !familiaFiltro && !soVencendo ? donoDe(pessoas, donoFiltro) : null;
  const vazias = doPerfil && !doPerfil.falecimento && daLista.length === 0 ? pastasVazias(doPerfil) : [];
  const abrirVazia = ({ tipos }: PastaVazia) =>
    navigation.navigate('Documento', { donoId: donoFiltro, ...(tipos.length === 1 ? { tipo: tipos[0] } : { tipos }) });
  // A janela de arquivos abre no próprio toque; a tela de importar vem com a
  // lista pronta.
  async function importar() {
    const arquivos = await escolherLote();
    if (arquivos.length === 0) return;
    deixarLote(arquivos);
    navigation.navigate('ImportarVarios', donoFiltro ? { donoId: donoFiltro } : {});
  }
  const subtitulo = soVencendo
    ? 'Validade nos próximos 30 dias, quando o Acervo avisa.'
    : 'Foto, PDF e validade, guardados só neste aparelho.';

  // No computador (D3): o documento tocado abre à direita, e sem nada aberto
  // abre o primeiro da lista.
  const painel = usePainelDaLista();
  const focada = useIsFocused();
  const primeiroId = achados[0]?.id;
  const abertoId = painel?.aberto?.nome === 'Documento' ? (painel.aberto.params?.id as string | undefined) : undefined;
  useEffect(() => {
    if (focada && painel && !painel.aberto && primeiroId) navigation.navigate('Documento', { id: primeiroId });
  }, [focada, painel, primeiroId, navigation]);

  // Trocar o filtro com um documento aberto à direita que sai da lista: abre o
  // primeiro dos que ficaram.
  function filtrar(novo: FiltroDeDono) {
    setDeQuem(novo);
    if (!abertoId) return;
    const ficam = filtrarPorDono(daLista, novo, (d) => d.donoId, pessoas);
    if (ficam.length > 0 && !ficam.some((d) => d.id === abertoId)) navigation.navigate('Documento', { id: ficam[0].id });
  }

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;

  return (
    <View style={estilos.container}>
      <FlatList<Documento | (typeof pastas)[number]>
        data={emPastas ? pastas : achados}
        keyExtractor={(d) => ('familia' in d ? `pasta:${d.familia}` : d.id)}
        contentContainerStyle={estilos.lista}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={estilos.cabecalho}>
            <View style={estilos.tituloComMais}>
              <Text style={estilos.titulo}>{titulo}</Text>
              <MaisNoTitulo rotulo="Guardar documento" aoTocar={novo} />
            </View>
            <Text style={estilos.subtitulo}>{semViuva(subtitulo)}</Text>
            {daLista.length > 0 ? (
              <TextInput
                accessibilityLabel="Buscar documento"
                style={estilos.busca}
                value={busca}
                onChangeText={setBusca}
                placeholder="buscar documento"
                placeholderTextColor={cor.fraco}
                autoCorrect={false}
              />
            ) : null}
            {opcoes.length > 0 ? (
              <Escolhas rotulo="Ver os documentos de" opcoes={opcoes} valor={escolhido} aoEscolher={filtrar} style={estilos.filtro} />
            ) : null}
            {(daLista.length > 0 || donoFiltro) && !familiaFiltro && !soVencendo ? (
              <View style={estilos.importar}>
                <Grupo>
                  <Linha primeira titulo="Importar vários de uma vez" frase="Até 20 fotos e PDFs. O Acervo lê e separa por tipo." aoTocar={importar} />
                </Grupo>
              </View>
            ) : null}
          </View>
        }
        ListFooterComponent={<EspacoDaBarra />}
        ListEmptyComponent={
          !carregado ? undefined : daLista.length > 0 ? (
            <Text style={estilos.semAchado}>Nenhum documento com esse nome.</Text>
          ) : vazias.length > 0 ? (
            <PastasVazias pastas={vazias} aoTocar={abrirVazia} />
          ) : filtrado ? (
            <Text style={estilos.semAchado}>Nenhum documento nesta lista agora.</Text>
          ) : (
            <TelaVazia
              cena="guardar"
              titulo="Nenhum documento guardado ainda."
              frase="Guarde a foto do RG, da CNH ou de uma certidão. Com a validade anotada, o Acervo avisa 30 dias antes."
              acao="Guardar o primeiro"
              aoTocar={novo}
              segunda={{ acao: 'Importar vários de uma vez', aoTocar: importar }}
            />
          )
        }
        renderItem={({ item, index }) => {
          if ('familia' in item) {
            return (
              <PastaDeDocumentos
                nome={ROTULO_FAMILIA[item.familia]}
                resumo={resumoDaPasta(item.documentos, new Date(), ehDeFalecido(pessoas))}
                quantos={item.documentos.length}
                fundo={COR_DA_FAMILIA[item.familia]}
                largura={largura}
                primeira={index === 0}
                aberta={painel ? item.documentos.some((d) => d.id === abertoId) : undefined}
                // push, e não navigate: é a mesma tela com outro filtro, e o voltar traz as pastas.
                aoTocar={() => navigation.push('Documentos', { familia: item.familia, deQuem: escolhido })}
              />
            );
          }
          const validade = validadeNoCartao(item.validade);
          const qtd = item.arquivos.length;
          const tipo = item.tipoDocumento && item.tipoDocumento !== 'Outro' ? item.tipoDocumento : 'Documento';
          const dono = donoDe(pessoas, item.donoId)?.nome;
          const tipoEDono = dono ? `${tipo}, ${dono}` : tipo;
          const aberto = item.id === abertoId;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${item.nome}, ${tipoEDono}, ${validade}`}
              {...marcaAberta(painel ? aberto : undefined)}
              style={({ pressed }) => [
                estilos.cartao,
                { backgroundColor: cor[corDoDocumento(item.tipoDocumento)] },
                index > 0 && estilos.cartaoEmpilhado,
                pressed && estilos.cartaoApertado,
                aberto && estilos.cartaoAberto,
              ]}
              onPress={() => navigation.navigate('Documento', { id: item.id })}
            >
              <View style={estilos.faixa}>
                <View style={estilos.faixaTexto}>
                  <Text style={estilos.apoio} numberOfLines={1}>
                    {apoioDoCartao(item.nome, item.tipoDocumento, dono ?? DA_CASA)}
                  </Text>
                  <Text style={estilos.nome} numberOfLines={2}>
                    {semViuva(item.nome)}
                  </Text>
                </View>
                <Text style={estilos.validade}>{validade}</Text>
              </View>
              <View style={estilos.rodape}>
                <Text style={estilos.anexos}>
                  {qtd === 0 ? 'sem arquivo' : qtd === 1 ? '1 arquivo' : `${qtd} arquivos`}
                </Text>
                {/* Um desenho só por pilha (parte 155, escolha dela): o do cartão de baixo, que é
                    o único à vista por inteiro. */}
                {index === achados.length - 1 ? (
                  <View aria-hidden pointerEvents="none">
                    <Desenho nome={desenhoDoTipo(item.tipoDocumento)} tamanho={84} corpo />
                  </View>
                ) : null}
              </View>
            </Pressable>
          );
        }}
      />

    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  lista: { paddingBottom: 24, flexGrow: 1 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16 },
  titulo: tituloDeTela,
  tituloComMais: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  subtitulo: { fontSize: 14, color: cor.fraco, marginTop: 6, lineHeight: 20 },
  // Campo de busca branco em pílula, na borda dos cartões, como na aba Acervo e no
  // site (partes 141 e 142).
  busca: {
    marginTop: 16,
    marginHorizontal: MARGEM_DO_BLOCO - 24,
    ...campoDeBusca,
  },
  filtro: { marginTop: 12 },
  // O grupo da lista já tem a borda de 24 dele.
  importar: { marginTop: 14, marginHorizontal: -24 },
  semAchado: { fontSize: 14, color: cor.fraco, paddingHorizontal: 24, paddingTop: 8 },
  cartao: {
    height: ALTURA_CARTAO,
    marginHorizontal: MARGEM_DO_BLOCO,
    borderRadius: raio.blocoCor,
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  // Empilhado como carteira: cada cartão cobre o anterior e deixa à vista
  // só a faixa de cima dele.
  // O fio branco separa dois da mesma cor (26, parte 156, escolha dela). É sombra, e não
  // borda, pra não mudar a altura nem o respiro do cartão.
  cartaoEmpilhado: { marginTop: FAIXA_A_VISTA - ALTURA_CARTAO, boxShadow: `0px -3px 0px ${cor.papel}` },
  cartaoApertado: { opacity: 0.92 },
  // O documento aberto à direita (computador): contorno azul, como a
  // sugestão de guia na busca.
  cartaoAberto: { borderWidth: 2, borderColor: cor.no },
  faixa: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, minHeight: FAIXA_A_VISTA - 28 },
  faixaTexto: { flex: 1 },
  apoio: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta2 },
  nome: { fontSize: 17, fontFamily: fonte.negrito, color: cor.tinta, marginTop: 4, lineHeight: 22 },
  validade: {
    fontSize: 13,
    fontFamily: fonte.semiNegrito,
    color: cor.tinta,
    paddingTop: 4,
    fontVariant: ['tabular-nums'],
  },
  rodape: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  anexos: { fontSize: 12.5, fontFamily: fonte.medio, color: cor.tinta2, paddingBottom: 6 },
});

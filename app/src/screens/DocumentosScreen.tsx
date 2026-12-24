// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { RouteProp, useFocusEffect, useIsFocused, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Documento, listarDocumentos } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { donoDe, ehDeFalecido, filtrarPorDono, opcoesDoFiltro, type FiltroDeDono } from '../logic/pessoas';
import { Escolhas } from '../components/Escolhas';
import { TelaErro } from '../components/TelaErro';
import { IconeMais } from '../components/Icones';
import { DesenhoDocumento } from '../components/Desenhos';
import { TelaVazia } from '../components/TelaVazia';
import { Grupo, Linha } from '../components/Lista';
import { MaisNoTitulo } from '../components/MaisNoTitulo';
import { marcaAberta, usePainelDaLista, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import { validadeNoCartao } from '../logic/validadeDocumento';
import { buscarDocumentos, familiaDoDocumento } from '../logic/familiaDocumento';
import { ROTULO_FAMILIA, vencePerto } from '../logic/acervo';
import { semViuva } from '../logic/texto';
import { escolherLote } from '../logic/escolherArquivo';
import { deixarLote } from '../logic/loteEscolhido';
import { cor, corFamiliaDocumento, fonte, raio, tituloDeTela } from '../theme/tokens';

// Documentos como carteira (DESIGN.md seções 2 e 7, camada de telas de
// 30/11/2026 e cartão de 01/12/2026). Cada documento é um cartão de cor
// sólida clara pela família (identidade, trânsito, viagem, registro civil;
// os outros em papel com contorno), empilhado com 92 px à vista de cada um,
// em ordem do que vence primeiro. Na faixa à vista: o tipo, o nome e a
// validade em palavra. Texto em tinta e apoio em tinta2, nunca em fraco.
const ALTURA_CARTAO = 196;
const FAIXA_A_VISTA = 92;

// Desde 17/12/2026 a tela abre pela aba Acervo: inteira (bloco Documentos),
// só uma família (linha de "Documentos por tipo") ou só o que vence nos
// próximos 30 dias (bloco "Vence em breve").

export function DocumentosScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const filtro = useRoute<RouteProp<RootStackParamList, 'Documentos'>>().params;
  const familiaFiltro = filtro?.familia;
  const soVencendo = filtro?.vencendo === true;
  const donoFiltro = filtro?.donoId;
  const filtrado = Boolean(familiaFiltro || soVencendo || donoFiltro);
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  const [deQuem, setDeQuem] = useState<FiltroDeDono>('todos');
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
  const nomeDoDono = donoDe(pessoas, donoFiltro)?.nome;
  const titulo = familiaFiltro
    ? ROTULO_FAMILIA[familiaFiltro]
    : soVencendo
      ? 'Vence em breve'
      : nomeDoDono
        ? `Documentos de ${nomeDoDono}`
        : 'Seus documentos';
  const novo = () => navigation.navigate('Documento', donoFiltro ? { donoId: donoFiltro } : {});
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
      <FlatList
        data={achados}
        keyExtractor={(d) => d.id}
        contentContainerStyle={estilos.lista}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={estilos.cabecalho}>
            {painel ? (
              <View style={estilos.tituloComMais}>
                <Text style={estilos.titulo}>{titulo}</Text>
                <MaisNoTitulo rotulo="Guardar documento" aoTocar={novo} />
              </View>
            ) : (
              <Text style={estilos.titulo}>{titulo}</Text>
            )}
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
        ListEmptyComponent={
          !carregado ? undefined : daLista.length > 0 ? (
            <Text style={estilos.semAchado}>Nenhum documento com esse nome.</Text>
          ) : filtrado ? (
            <Text style={estilos.semAchado}>Nenhum documento nesta lista agora.</Text>
          ) : (
            <TelaVazia
              desenho="caixaAberta"
              titulo="Nenhum documento guardado ainda."
              frase="Guarde a foto do RG, da CNH ou de uma certidão. Com a validade anotada, o Acervo avisa 30 dias antes."
              acao="Guardar o primeiro"
              aoTocar={novo}
              segunda={{ acao: 'Importar vários de uma vez', aoTocar: importar }}
            />
          )
        }
        renderItem={({ item, index }) => {
          const familia = corFamiliaDocumento[familiaDoDocumento(item.tipoDocumento)];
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
                { backgroundColor: familia.fundo },
                familia.contorno ? { borderWidth: 1, borderColor: familia.contorno } : null,
                index > 0 && estilos.cartaoEmpilhado,
                pressed && estilos.cartaoApertado,
                aberto && estilos.cartaoAberto,
              ]}
              onPress={() => navigation.navigate('Documento', { id: item.id })}
            >
              <View style={estilos.faixa}>
                <View style={estilos.faixaTexto}>
                  <Text style={estilos.tipo} numberOfLines={1}>
                    {tipoEDono}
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
                <DesenhoDocumento corTraco={cor.tinta} corNo={familia.no} tamanho={76} />
              </View>
            </Pressable>
          );
        }}
      />

      {/* O + desta tela guarda um documento novo (DESIGN.md seção 7: um por
          tela, o único botão cheio). No computador ele fica no título. */}
      {painel ? null : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Guardar documento"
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
  lista: { paddingBottom: 104, flexGrow: 1 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16 },
  titulo: tituloDeTela,
  tituloComMais: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  subtitulo: { fontSize: 14, color: cor.fraco, marginTop: 6, lineHeight: 20 },
  // Contorno em fracoMais (4,1:1): borda de campo pede 3:1, e linha dava
  // 1,27:1 (auditoria de 21/12/2026, item 11).
  busca: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: cor.fracoMais,
    borderRadius: raio.botao,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: fonte.regular,
    color: cor.tinta,
    backgroundColor: cor.papel,
  },
  filtro: { marginTop: 12 },
  // O grupo da lista já tem a borda de 24 dele.
  importar: { marginTop: 14, marginHorizontal: -24 },
  semAchado: { fontSize: 14, color: cor.fraco, paddingHorizontal: 24, paddingTop: 8 },
  cartao: {
    height: ALTURA_CARTAO,
    // Na borda de 24 do título (auditoria de 21/12/2026, item 13; eram 16).
    marginHorizontal: 24,
    borderRadius: raio.bloco,
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  // Empilhado como carteira: cada cartão cobre o anterior e deixa à vista
  // só a faixa de cima dele.
  cartaoEmpilhado: { marginTop: FAIXA_A_VISTA - ALTURA_CARTAO },
  cartaoApertado: { opacity: 0.92 },
  // O documento aberto à direita (computador): contorno azul, como a
  // sugestão de guia na busca.
  cartaoAberto: { borderWidth: 2, borderColor: cor.no },
  faixa: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, minHeight: FAIXA_A_VISTA - 28 },
  faixaTexto: { flex: 1 },
  tipo: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta2 },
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

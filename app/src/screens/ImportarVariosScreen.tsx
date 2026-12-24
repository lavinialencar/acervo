// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useRef } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Crypto from 'expo-crypto';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { usePreventRemove } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { ConferenciaDoLote } from '../components/importar/ConferenciaDoLote';
import { ItemAberto } from '../components/importar/ItemAberto';
import { BotaoPequeno } from '../components/BotaoPequeno';
import { Desenho } from '../components/Desenhos';
import { apagarVarios, documentoComArquivoIgual, guardarVarios, MIMES_ACEITOS, TAMANHO_MAXIMO_BYTES } from '../db/documentos';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { alerta } from '../logic/alerta';
import { escolherLote, separarAceitos } from '../logic/escolherArquivo';
import { abrirLeitor, LE_NO_APARELHO } from '../logic/leitura/lerNoAparelho';
import type { ArquivoDoLote } from '../logic/leitura/tipos';
import {
  comLeitura,
  daPraLerDeNovo,
  documentosDoLote,
  faltaLer,
  juntar,
  marcarTodasAsDatas,
  MAXIMO_NO_LOTE,
  novoItem,
  responder,
  resumoDoLote,
  rotuloDeGuardar,
  separar,
  textoDoGuardado,
  textoDosAvisos,
  type ItemDoLote,
} from '../logic/lote';
import { esquecerLote, useLoteAberto } from '../logic/loteAberto';
import { pegarLote } from '../logic/loteEscolhido';
import { reconhecer } from '../logic/reconhecer';
import { semViuva } from '../logic/texto';
import { useComputador } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import {
  botaoApertado,
  botaoNeutro,
  botaoNeutroApertado,
  botaoNeutroTexto,
  botaoNoComputador,
  botaoPadrao,
  botaoPadraoTexto,
  cor,
  fonte, raio,
  tituloDeTela,
} from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'ImportarVarios'>;

async function somaDe(bytes: Uint8Array): Promise<string> {
  const soma = new Uint8Array(await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, bytes as unknown as BufferSource));
  return Array.from(soma, (b) => b.toString(16).padStart(2, '0')).join('');
}

// Importar vários de uma vez (24/12/2026, DECISOES parte 132; tela 18 do painel aprovado). Escolhe, lê um por um no
// próprio aparelho, confere e só então guarda. O texto lido serve pra dar o palpite e é jogado fora: não é gravado nem
// sai daqui.
export function ImportarVariosScreen({ route, navigation }: Props) {
  const donoInicial = route.params?.donoId ?? null;
  const computador = useComputador();
  const lote = useLoteAberto(route.key);
  const { fase, itens, pessoas, andamento, recusados, sobra, aberto, guardados } = lote.estado;
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const alturaNaLista = useRef(0);

  const lerLote = useCallback(
    async (lista: ItemDoLote[]) => {
      const gente = await listarPessoas().catch(() => [] as PessoaGuardada[]);
      const fila = daPraLerDeNovo(lista).map((i) => i.id);
      const total = fila.length;
      const trocar = (id: string, muda: (i: ItemDoLote) => ItemDoLote) => lote.mudarItens((l) => l.map((i) => (i.id === id ? muda(i) : i)));
      const leitor = abrirLeitor();
      lote.leitor = leitor;
      lote.parou = false;
      lote.mudar({ itens: lista, pessoas: gente, andamento: { feitos: 0, total }, fase: 'lendo' });
      for (const [n, id] of fila.entries()) {
        if (lote.parou) break;
        const { arquivo } = lista.find((i) => i.id === id)!;
        try {
          const bytes = await arquivo.ler();
          // A soma antes da leitura: o leitor de PDF fica com os bytes.
          const soma = await somaDe(bytes);
          const igual = lista.find((i) => i.id !== id && lote.somas.get(i.id) === soma);
          const noAcervo = await documentoComArquivoIgual(bytes);
          lote.somas.set(id, soma);
          const repetido = noAcervo ? { nome: noAcervo, noAcervo: true } : igual ? { nome: igual.arquivo.nome, noAcervo: false } : null;
          const leitura = await leitor.ler(arquivo, bytes);
          // Parou no meio deste: fica sem ler, e "Ler agora" começa por ele.
          if (lote.parou && leitura.falta === 'sem-leitor') break;
          const r = reconhecer(leitura.linhas, gente);
          trocar(id, (i) => ({ ...comLeitura(i, leitura, r, donoInicial), repetido, fora: repetido !== null }));
        } catch {
          // O celular não entregou o arquivo (mudou de lugar, ou está só na nuvem). Os outros seguem.
          trocar(id, (i) => ({ ...i, quebrado: true, fora: true }));
        }
        lote.mudar({ andamento: { feitos: n + 1, total } });
      }
      leitor.fechar();
      lote.mudar({ fase: 'conferir' });
    },
    [donoInicial, lote]
  );

  const receber = useCallback(
    (arquivos: ArquivoDoLote[]) => {
      if (arquivos.length === 0) return;
      const { aceitos, aviso } = separarAceitos(arquivos, MIMES_ACEITOS, TAMANHO_MAXIMO_BYTES);
      lote.somas.clear();
      lote.mudar({ recusados: aviso, sobra: aceitos.slice(MAXIMO_NO_LOTE), aberto: null });
      if (aceitos.length === 0) return lote.mudar({ fase: 'escolher' });
      void lerLote(aceitos.slice(0, MAXIMO_NO_LOTE).map((a, n) => novoItem(`arquivo-${n + 1}`, a, donoInicial)));
    },
    [donoInicial, lerLote, lote]
  );

  // O lote escolhido na tela de onde a pessoa veio.
  useEffect(() => receber(pegarLote()), [receber]);

  // Sair com o lote aberto: primeiro fecha o arquivo que está aberto, depois pergunta. Nada foi guardado ainda.
  const temLote = fase === 'lendo' || fase === 'conferir' || fase === 'guardando';
  usePreventRemove(temLote, ({ data }) => {
    if (aberto) return fecharItem();
    if (fase === 'guardando') return;
    alerta('Sair sem guardar?', 'Os arquivos continuam onde estavam, mas a conferência se perde.', [
      { text: 'Ficar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => {
          navigation.dispatch(data.action);
          esquecerLote(route.key);
        },
      },
    ]);
  });
  // Sem lote aberto não há o que perguntar: sair pela seta só larga o que ficou na memória.
  useEffect(() => {
    if (!temLote) return navigation.addListener('beforeRemove', () => esquecerLote(route.key));
  }, [navigation, route.key, temLote]);
  useEffect(() => {
    if (Platform.OS !== 'web' || !temLote) return;
    const janela = globalThis as any;
    const segurar = (e: any) => e.preventDefault();
    janela.addEventListener('beforeunload', segurar);
    return () => janela.removeEventListener('beforeunload', segurar);
  }, [temLote]);

  // Abrir um arquivo começa do alto; fechar volta pra onde a lista estava.
  const chave = `${fase}/${aberto ?? ''}`;
  useEffect(() => {
    rolagem.current?.scrollTo({ y: aberto || fase !== 'conferir' ? 0 : alturaNaLista.current, animated: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);

  const abrirItem = (id: string) => lote.mudar({ aberto: id });
  const fecharItem = () => lote.mudar({ aberto: null });

  async function guardar() {
    const documentos = documentosDoLote(itens);
    const total = documentos.length;
    if (total === 0) return;
    lote.mudar({ andamento: { feitos: 0, total }, fase: 'guardando' });
    try {
      const ids = await guardarVarios(
        documentos.map((d) => ({ dados: { nome: d.nome, tipoDocumento: d.tipo, validade: d.validade, donoId: d.donoId }, arquivos: d.arquivos })),
        (feitos) => lote.mudar({ andamento: { feitos, total } })
      );
      // Uma vez só pro lote inteiro, e a permissão só quando nasce data pra avisar.
      if (documentos.some((d) => d.validade)) await pedirPermissaoAvisos();
      await atualizarAvisos();
      alturaNaLista.current = 0;
      lote.mudar({ guardados: { ids, frase: textoDosAvisos(documentos) }, fase: 'guardado' });
    } catch (e) {
      lote.mudar({ fase: 'conferir' });
      alerta('Não deu pra guardar', `${e instanceof Error ? e.message : ''}\n\nNenhum dos arquivos entrou. Tente de novo ou guarde menos de cada vez.`.trim());
    }
  }

  function verDocumentos() {
    navigation.goBack();
    esquecerLote(route.key);
  }

  async function desfazer() {
    try {
      await apagarVarios(guardados.ids);
      await atualizarAvisos();
      lote.mudar({ fase: 'conferir' });
    } catch {
      alerta('Não deu pra desfazer', 'Os documentos estão na sua lista, e dá pra apagar por lá.');
    }
  }

  const itemAberto = fase === 'conferir' ? itens.find((i) => i.id === aberto) : undefined;
  const largo = computador ? botaoNoComputador : null;

  function botao(rotulo: string, aoTocar: () => void, neutro = false) {
    return (
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [neutro ? botaoNeutro : botaoPadrao, largo, pressed && (neutro ? botaoNeutroApertado : botaoApertado)]}
        onPress={aoTocar}
      >
        <Text style={neutro ? botaoNeutroTexto : botaoPadraoTexto}>{rotulo}</Text>
      </Pressable>
    );
  }

  const recusa = recusados ? (
    <View style={estilos.nota}>
      <Text style={estilos.notaTitulo}>{recusados.titulo}</Text>
      <Text style={estilos.notaTexto}>{semViuva(recusados.frase)}</Text>
    </View>
  ) : null;

  if (fase === 'escolher') {
    return (
      <ScrollView style={estilos.container} contentContainerStyle={estilos.pagina}>
        <Text style={estilos.titulo}>Importar vários de uma vez</Text>
        <Text style={estilos.frase}>
          {semViuva(
            LE_NO_APARELHO
              ? 'Escolha até 20 fotos e PDFs. O Acervo lê cada um aqui no seu aparelho, separa por tipo e mostra pra você conferir antes de guardar.'
              : 'Escolha até 20 fotos e PDFs e diga o que é cada um. Nada é guardado antes de você conferir.'
          )}
        </Text>
        {recusa}
        <View style={estilos.botoes}>{botao('Escolher fotos e PDFs', async () => receber(await escolherLote()))}</View>
        <EspacoDaBarra />
      </ScrollView>
    );
  }

  if (fase === 'lendo' || fase === 'guardando') {
    const lendo = fase === 'lendo';
    const atual = lendo ? faltaLer(itens).filter((i) => i.certeza === 'nao')[0]?.arquivo.nome : undefined;
    const agora = Math.min(andamento.feitos + 1, andamento.total);
    const verbo = lendo ? (LE_NO_APARELHO ? 'Lendo' : 'Abrindo') : 'Guardando';
    return (
      <ScrollView style={estilos.container} contentContainerStyle={estilos.pagina}>
        <Text style={estilos.titulo} accessibilityLiveRegion="polite">
          {`${verbo} ${agora} de ${andamento.total}`}
        </Text>
        <Text style={estilos.frase}>
          {semViuva(lendo ? 'A leitura é feita aqui no seu aparelho. Nenhum arquivo é enviado.' : 'Não feche esta tela até terminar.')}
        </Text>
        <View style={estilos.barra} aria-hidden>
          {Array.from({ length: andamento.total }, (_, n) => (
            <View key={n} style={[estilos.pedaco, n < andamento.feitos && estilos.pedacoFeito]} />
          ))}
        </View>
        <Text style={estilos.arquivo} numberOfLines={1}>
          {atual ?? ' '}
        </Text>
        {lendo ? <View style={estilos.botoes}>{botao('Parar de ler', () => lote.parar(), true)}</View> : null}
        <EspacoDaBarra />
      </ScrollView>
    );
  }

  if (fase === 'guardado') {
    return (
      <ScrollView style={estilos.container} contentContainerStyle={estilos.pagina}>
        <View style={estilos.desenho}>
          <Desenho nome="pasta" tamanho={150} />
        </View>
        <Text style={estilos.titulo} accessibilityLiveRegion="polite">
          {textoDoGuardado(guardados.ids.length)}
        </Text>
        <Text style={estilos.frase}>{semViuva(guardados.frase)}</Text>
        <View style={estilos.botoes}>
          {sobra.length > 0 ? botao(sobra.length === 1 ? 'Ler o que faltou' : `Ler os outros ${sobra.length}`, () => receber(sobra)) : null}
          {botao('Ver documentos', verDocumentos, sobra.length > 0)}
          {botao('Desfazer', desfazer, true)}
        </View>
        <EspacoDaBarra />
      </ScrollView>
    );
  }

  const paraLer = LE_NO_APARELHO ? daPraLerDeNovo(itens) : [];
  const semInternet = paraLer.some((i) => i.falta === 'sem-leitor');
  const nadaPraGuardar = documentosDoLote(itens).length === 0;
  return (
    <View style={estilos.container}>
      <ScrollView
        ref={rolagem}
        style={estilos.container}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={64}
        onScroll={(e) => {
          if (!aberto) alturaNaLista.current = e.nativeEvent.contentOffset.y;
        }}
      >
        {itemAberto ? (
          <ItemAberto
            key={itemAberto.id}
            item={itemAberto}
            itens={itens}
            pessoas={pessoas}
            computador={computador}
            aoResponder={(r) => lote.mudarItens((l) => responder(l, itemAberto.id, r))}
            aoJuntar={(com) => {
              lote.mudarItens((l) => juntar(l, itemAberto.id, com));
              abrirItem(com);
            }}
            aoSeparar={(id) => lote.mudarItens((l) => separar(l, id))}
            aoFechar={fecharItem}
          />
        ) : (
          <View style={estilos.lista}>
            <View style={estilos.cabecalho}>
              <Text style={estilos.titulo}>Confira antes de guardar</Text>
              <Text style={estilos.frase} accessibilityLiveRegion="polite">
                {semViuva(resumoDoLote(itens))}
              </Text>
              {sobra.length > 0 ? (
                <Text style={estilos.frase}>
                  {semViuva(`Vão ${MAXIMO_NO_LOTE} por vez. ${sobra.length === 1 ? 'O que sobrou vem' : `Os outros ${sobra.length} vêm`} depois que você guardar estes.`)}
                </Text>
              ) : null}
              {recusa}
              {paraLer.length > 0 ? (
                <View style={[estilos.nota, estilos.notaComBotao]}>
                  <Text style={[estilos.notaTexto, estilos.notaCresce]}>
                    {semViuva(
                      semInternet
                        ? 'O leitor não carregou. Na primeira vez ele precisa de internet. Sem ele, diga você o que é cada um.'
                        : paraLer.length === 1
                          ? '1 arquivo ficou sem ler.'
                          : `${paraLer.length} arquivos ficaram sem ler.`
                    )}
                  </Text>
                  <BotaoPequeno rotulo={semInternet ? 'Tentar de novo' : 'Ler agora'} aoTocar={() => lerLote(itens)} />
                </View>
              ) : null}
            </View>
            <ConferenciaDoLote
              itens={itens}
              pessoas={pessoas}
              aoAbrir={abrirItem}
              aoMarcarData={(id, comValidade) => lote.mudarItens((l) => responder(l, id, { comValidade }))}
              aoMarcarTodas={(marcadas) => lote.mudarItens((l) => marcarTodasAsDatas(l, marcadas))}
              aoJuntar={(id, com) => lote.mudarItens((l) => juntar(l, id, com))}
            />
          </View>
        )}
        {itemAberto ? <EspacoDaBarra /> : null}
      </ScrollView>
      {itemAberto ? null : (
        <View style={[estilos.pe, computador && estilos.peNoComputador]}>
          {computador ? <Text style={estilos.peTexto}>{semViuva('Só entra no Acervo quando você guardar.')}</Text> : null}
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: nadaPraGuardar }}
            disabled={nadaPraGuardar}
            style={({ pressed }) => [botaoPadrao, computador && estilos.peBotao, pressed && botaoApertado, nadaPraGuardar && estilos.parado]}
            onPress={guardar}
          >
            <Text style={botaoPadraoTexto}>{rotuloDeGuardar(itens)}</Text>
          </Pressable>
          <EspacoDaBarra />
        </View>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  pagina: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 48 },
  lista: { paddingBottom: 28 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 16 },
  titulo: { ...tituloDeTela, fontVariant: ['tabular-nums'] },
  frase: { fontSize: 15, lineHeight: 22, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 8, fontVariant: ['tabular-nums'] },
  nota: { marginTop: 16, paddingVertical: 12, paddingHorizontal: 14, borderRadius: raio.bloco, backgroundColor: cor.blocoLilasClaro, gap: 2 },
  notaComBotao: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10 },
  notaCresce: { flex: 1 },
  notaTitulo: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  notaTexto: { fontSize: 13.5, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2 },
  botoes: { marginTop: 28, gap: 10 },
  desenho: { marginBottom: 14 },
  // Um pedaço por arquivo: enche conforme lê.
  barra: { flexDirection: 'row', gap: 4, marginTop: 24 },
  pedaco: { flex: 1, height: 8, borderRadius: 4, backgroundColor: cor.linha },
  pedacoFeito: { backgroundColor: cor.no },
  arquivo: { fontSize: 13.5, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco, marginTop: 10 },
  // Sempre à vista, embaixo: é a única coisa que guarda.
  pe: { paddingHorizontal: 24, paddingVertical: 12, borderTopWidth: 1, borderTopColor: cor.linha, backgroundColor: cor.papel },
  peNoComputador: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
  peTexto: { flex: 1, fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2 },
  peBotao: { minWidth: 280 },
  parado: { opacity: 0.6 },
});

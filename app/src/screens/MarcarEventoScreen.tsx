// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { DataEmTresCampos } from '../components/DataEmTresCampos';
import { Escolhas } from '../components/Escolhas';
import { ArteDoAssunto } from '../components/ArteDoAssunto';
import { FormularioEmCartao } from '../components/FormularioEmCartao';
import { CabecalhoDaPergunta, RodapeDaPergunta } from '../components/PerguntaPorVez';
import { corDoTopo } from '../logic/cores';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { listarPendencias } from '../db';
import { DA_CASA, donoDe, donosDoGuia, donoSugerido } from '../logic/pessoas';
import { donosMarcados } from '../logic/passoFeito';
import { useComputador } from '../navigation/PilhaDividida';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { getGuia } from '../data/guias';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { contarPrazos, marcarEvento, prazosDoEvento, rotuloCriarPrazos } from '../logic/marcarEvento';
import { camposDeData, lerTresCampos, textoNaPrevia } from '../logic/dataTresCampos';
import { nomeDoEvento, perguntaDaData } from '../logic/eventosGrade';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { semViuva } from '../logic/texto';
import { botaoNoComputador, botaoPrincipal, botaoPrincipalApertado, botaoPrincipalTexto, cor, corNoPrazo, fonte, raio } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'MarcarEvento'>;
type Atalho = 'hoje' | 'ontem' | 'outro';

// Marcar o que aconteceu (DESIGN.md seção 7, X2, tela final aprovada em
// 01/12/2026): a pergunta da data, atalhos Hoje e Ontem, a data em três
// campos com teclado de número, a prévia dos prazos que vão entrar e o botão
// que diz o resultado ("Criar os 3 prazos"). O erro aparece junto do campo,
// nunca numa janela do navegador (auditoria, P21 e P23).
export function MarcarEventoScreen({ route }: Props) {
  const guia = getGuia(route.params.guiaId);
  const navigation = useNavigation<NavegacaoAba>();
  const hoje = useMemo(() => new Date(), []);
  const inicial = camposDeData(hoje);
  const [dia, setDia] = useState(inicial.dia);
  const [mes, setMes] = useState(inicial.mes);
  const [ano, setAno] = useState(inicial.ano);
  const [atalho, setAtalho] = useState<Atalho>('hoje');
  const [salvando, setSalvando] = useState(false);
  const campoDia = useRef<React.ComponentRef<typeof TextInput>>(null);
  const computador = useComputador();
  // De quem é (24/12/2026): só pergunta quando há alguém cadastrado e o guia
  // não é de quem ficou (logic/pessoas.ts, guiaPodeTerDono). Mudando a data de
  // uma marcação que já existe, o dono é o dela.
  const donoFixo = route.params.donoId;
  const [pessoas, setPessoas] = useState<PessoaGuardada[]>([]);
  // De quem este guia já tem data. Escolher um deles troca a data dele, e a
  // tela avisa.
  const [comData, setComData] = useState<(string | null)[]>([]);
  // Indefinido: falta escolher.
  const [donoId, setDonoId] = useState<string | null | undefined>(donoFixo ?? null);
  const guiaId = route.params.guiaId;
  // Uma pergunta por vez: de quem é e, depois, a data. Sem ninguém cadastrado,
  // só a data, como antes.
  const [etapa, setEtapa] = useState<'lendo' | 'dono' | 'data'>(donoFixo === undefined ? 'lendo' : 'data');
  const [faltouDono, setFaltouDono] = useState(false);
  useEffect(() => {
    let vivo = true;
    setDonoId(donoFixo ?? null);
    setFaltouDono(false);
    Promise.all([listarPessoas(), listarPendencias({ incluirConcluidas: true })])
      .then(([gente, prazosDaqui]) => {
        if (!vivo) return;
        const marcados = donosMarcados(guiaId, prazosDaqui, []);
        setPessoas(gente);
        setComData(marcados);
        const podem = donoFixo === undefined ? donosDoGuia(guiaId, gente) : [];
        if (podem.length > 0) setDonoId(donoSugerido(podem, marcados));
        setEtapa(podem.length > 0 ? 'dono' : 'data');
      })
      .catch(() => {
        // Sem a lista, o prazo entra como "Da família".
        if (vivo) setEtapa('data');
      });
    return () => {
      vivo = false;
    };
  }, [guiaId, donoFixo]);

  useLayoutEffect(() => {
    if (guia) navigation.setOptions({ headerStyle: { backgroundColor: cor[corDoTopo(guia.id)] } });
  }, [guia, navigation]);

  if (!guia) {
    return (
      <View style={estilos.container}>
        <Text style={estilos.erro}>Guia não encontrado.</Text>
      </View>
    );
  }

  // Quando a data que conta não é o dia do evento (validade da CNH), ela pode
  // estar no futuro; nos outros guias, o evento já aconteceu.
  const podeSerFutura = guia.perguntaData != null;
  const lida = lerTresCampos(dia, mes, ano, { podeSerFutura, hoje });
  const prazos = lida.iso ? prazosDoEvento(guia, lida.iso, donoId ?? null) : [];
  const donos = donoFixo === undefined ? donosDoGuia(guia.id, pessoas) : [];
  const parado = !lida.iso || salvando;
  const nomeDoDono = donoDe(pessoas, donoId)?.nome;

  function usarAtalho(qual: Atalho) {
    setAtalho(qual);
    if (qual === 'outro') {
      setDia('');
      setMes('');
      setAno(String(hoje.getFullYear()));
      campoDia.current?.focus();
      return;
    }
    const d = new Date(hoje);
    if (qual === 'ontem') d.setDate(d.getDate() - 1);
    const c = camposDeData(d);
    setDia(c.dia);
    setMes(c.mes);
    setAno(c.ano);
  }

  async function criar() {
    if (!lida.iso || salvando) return;
    if (donoId === undefined) return;
    setSalvando(true);
    try {
      await marcarEvento(guia!, lida.iso, donoId);
      // Permissão de aviso só agora, quando acabou de nascer prazo com data.
      await pedirPermissaoAvisos();
      await atualizarAvisos();
      // Fecha esta tela antes de ir pra Central, pra aba de onde veio (o
      // guia) não voltar parada na data.
      if (navigation.canGoBack()) navigation.goBack();
      navigation.navigate('Central', { screen: 'CentralInicio' });
    } finally {
      setSalvando(false);
    }
  }

  const mudouCampo = (campo: 'dia' | 'mes' | 'ano', v: string) => {
    setAtalho('outro');
    (campo === 'dia' ? setDia : campo === 'mes' ? setMes : setAno)(v);
  };
  const camposCheios = dia.length > 0 && mes.length > 0 && ano.length === 4;

  // O mesmo topo do guia aberto: a cor e quem mora no assunto (no luto, a flor).
  const doTopo = {
    titulo: nomeDoEvento(guia),
    fundo: corDoTopo(guia.id),
    arte: (altura: number) => <ArteDoAssunto guiaId={guia.id} altura={altura} largura={altura * 1.2} />,
    naBorda: true,
  };

  if (etapa === 'lendo') return <View style={estilos.container} />;
  if (etapa === 'dono') {
    return (
      <ScrollView key="dono" style={estilos.container} contentContainerStyle={estilos.conteudo}>
        <FormularioEmCartao {...doTopo}>
          <CabecalhoDaPergunta pergunta="De quem é?" progresso={{ numero: 1, total: 2 }} />
          <Text style={estilos.subtitulo}>{semViuva('Os prazos entram no perfil de quem você escolher.')}</Text>
          <Escolhas
            rotulo="De quem é"
            opcoes={[...donos.map((p) => ({ valor: p.id, rotulo: p.nome })), { valor: 'casa', rotulo: DA_CASA }]}
            valor={donoId === undefined ? '' : (donoId ?? 'casa')}
            aoEscolher={(v) => {
              setDonoId(v === 'casa' ? null : v);
              setFaltouDono(false);
            }}
            />
          {donoId !== undefined && comData.includes(donoId) ? (
            <Text style={estilos.jaTemData}>{semViuva('Já tem data marcada. A nova entra no lugar dela.')}</Text>
          ) : null}
          <RodapeDaPergunta
            rotulo="Continuar"
            aviso={faltouDono ? 'Escolha uma das opções.' : null}
            aoContinuar={() => (donoId === undefined ? setFaltouDono(true) : setEtapa('data'))}
            computador={computador}
          />
          <EspacoDaBarra />
        </FormularioEmCartao>
      </ScrollView>
    );
  }

  return (
    <ScrollView key="data" style={estilos.container} contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
      <FormularioEmCartao {...doTopo}>
        <CabecalhoDaPergunta pergunta={perguntaDaData(guia)} progresso={donos.length > 0 ? { numero: 2, total: 2 } : null} />
        <Text style={estilos.subtitulo}>
          {semViuva(nomeDoDono ? `É daqui que sai cada prazo de ${nomeDoDono}.` : 'É daqui que sai cada prazo.')}
        </Text>

        <Escolhas
          rotulo="O dia"
          opcoes={[
            { valor: 'hoje', rotulo: 'Hoje' },
            { valor: 'ontem', rotulo: 'Ontem' },
            { valor: 'outro', rotulo: 'Outro dia' },
          ]}
          valor={atalho}
          aoEscolher={usarAtalho}
        />

        <DataEmTresCampos
          style={estilos.data}
          refDia={campoDia}
          valores={{ dia, mes, ano }}
          aoMudar={mudouCampo}
          erro={camposCheios && lida.erro ? lida.erro : undefined}
          campoErrado={lida.campo}
          dica="Exemplo: 19 11 2026"
          idDoErro="erro-data-evento"
        />

        {prazos.length > 0 ? (
          <View style={estilos.previa}>
            <Text style={estilos.previaTitulo}>
              {prazos.length === 1 ? 'Vai entrar 1 prazo com data' : `Vão entrar ${prazos.length} prazos com data`}
            </Text>
            {prazos.map((p) => (
              <View key={p.id} style={estilos.previaLinha}>
                <View style={[estilos.previaNo, { backgroundColor: corNoPrazo[p.tipoPrazo] }]} />
                <Text style={estilos.previaPasso}>{semViuva(p.titulo)}</Text>
                <Text style={estilos.previaData}>{textoNaPrevia(p.vencimentoIso, hoje)}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: parado }}
          disabled={parado}
          style={({ pressed }) => [
            botaoPrincipal,
            estilos.botao,
            computador && botaoNoComputador,
            parado && estilos.botaoParado,
            pressed && botaoPrincipalApertado,
          ]}
          onPress={criar}
        >
          <Text style={botaoPrincipalTexto}>{rotuloCriarPrazos(contarPrazos(guia))}</Text>
        </Pressable>
        {donos.length > 0 ? (
          <View style={computador && botaoNoComputador}>
            <Pressable accessibilityRole="button" style={estilos.volta} onPress={() => setEtapa('dono')}>
              <Text style={estilos.voltaTexto}>Pergunta anterior</Text>
            </Pressable>
          </View>
        ) : null}
        <EspacoDaBarra />
      </FormularioEmCartao>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { flexGrow: 1 },
  subtitulo: { fontSize: 15, lineHeight: 21, color: cor.tinta2, fontFamily: fonte.regular, marginTop: -10, marginBottom: 16 },
  data: { marginTop: 18 },
  erro: { fontSize: 13, color: cor.tinta, fontFamily: fonte.semiNegrito },
  volta: { minHeight: 48, justifyContent: 'center', alignSelf: 'center', paddingHorizontal: 12, marginTop: 4 },
  voltaTexto: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  jaTemData: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 12 },
  previa: {
    borderRadius: raio.bloco,
    padding: 14,
    backgroundColor: cor.blocoLilasClaro,
    gap: 8,
    marginTop: 16,
  },
  previaTitulo: { fontSize: 14, fontFamily: fonte.negrito, color: cor.tinta },
  previaLinha: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  previaNo: { width: 10, height: 10, borderRadius: 5 },
  previaPasso: { flex: 1, fontSize: 13, fontFamily: fonte.regular, color: cor.tinta, lineHeight: 18 },
  previaData: { fontSize: 12, fontFamily: fonte.regular, color: cor.fraco, fontVariant: ['tabular-nums'] },
  botao: { marginTop: 18 },
  botaoParado: { opacity: 0.5 },
});

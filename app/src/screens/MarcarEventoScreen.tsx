// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { DataEmTresCampos } from '../components/DataEmTresCampos';
import { DiasDaSemana } from '../components/DiasDaSemana';
import { QuadrosDePessoa } from '../components/QuadrosDePessoa';
import { ArteDoAssunto } from '../components/ArteDoAssunto';
import { FormularioEmCartao } from '../components/FormularioEmCartao';
import { CabecalhoDaPergunta } from '../components/PerguntaPorVez';
import { corDoTopo } from '../logic/cores';
import { listarPessoas, PessoaGuardada } from '../db/pessoas';
import { listarPendencias } from '../db';
import { donoDe, donosDoGuia } from '../logic/pessoas';
import { donosMarcados } from '../logic/passoFeito';
import { useComputador } from '../navigation/PilhaDividida';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getGuia } from '../data/guias';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { contarPrazos, marcarEvento, prazosDoEvento, rotuloCriarPrazos } from '../logic/marcarEvento';
import { lerTresCampos, textoNaPrevia, ultimosDias } from '../logic/dataTresCampos';
import { aconteceHaPouco, nomeDoEvento, perguntaDaData } from '../logic/eventosGrade';
import { atualizarAvisos, pedirPermissaoAvisos } from '../avisos';
import { semViuva } from '../logic/texto';
import { dataBr } from '../logic/validadeDocumento';
import { botaoNeutro, botaoNeutroApertado, botaoNeutroTexto, botaoNoComputador, botaoPrincipal, botaoPrincipalApertado, botaoPrincipalTexto, cor, corNoPrazo, fonte, raio } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'MarcarEvento'>;

// Marcar o que aconteceu (DESIGN.md seção 7, X2). Desde 01/01/2027 (parte 168, propostas 39 e 40): de quem é, em quadros, e
// tocar num deles já segue; depois a fila dos últimos sete dias, com "Outra data" abrindo os três campos, a prévia dos
// prazos que vão entrar e o botão que diz o resultado ("Criar os 3 prazos"). O erro aparece junto do campo.
export function MarcarEventoScreen({ route }: Props) {
  const guia = getGuia(route.params.guiaId);
  const navigation = useNavigation<NavegacaoAba>();
  const hoje = useMemo(() => new Date(), []);
  const dias = useMemo(() => ultimosDias(hoje), [hoje]);
  const [escolhido, setEscolhido] = useState(dias[dias.length - 1].iso);
  const [dia, setDia] = useState('');
  const [mes, setMes] = useState('');
  const [ano, setAno] = useState(String(hoje.getFullYear()));
  const temFila = guia ? aconteceHaPouco(guia) : false;
  const [outraData, setOutraData] = useState(!temFila);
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
  const [donoId, setDonoId] = useState<string | null | undefined>(donoFixo);
  const guiaId = route.params.guiaId;
  // Uma pergunta por vez: de quem é e, depois, a data. Sem ninguém cadastrado,
  // só a data, como antes.
  const [etapa, setEtapa] = useState<'lendo' | 'dono' | 'data'>(donoFixo === undefined ? 'lendo' : 'data');
  useEffect(() => {
    let vivo = true;
    setDonoId(donoFixo);
    setOutraData(!temFila);
    Promise.all([listarPessoas(), listarPendencias({ incluirConcluidas: true })])
      .then(([gente, prazosDaqui]) => {
        if (!vivo) return;
        const marcados = donosMarcados(guiaId, prazosDaqui, []);
        setPessoas(gente);
        setComData(marcados);
        const podem = donoFixo === undefined ? donosDoGuia(guiaId, gente) : [];
        setEtapa(podem.length > 0 ? 'dono' : 'data');
      })
      .catch(() => {
        // Sem a lista, o prazo entra como "Da família".
        if (vivo) setEtapa('data');
      });
    return () => {
      vivo = false;
    };
  }, [guiaId, donoFixo, temFila]);
  // Voltou de "Outra pessoa": quem acabou de ser cadastrado já aparece nos quadros.
  useFocusEffect(
    useCallback(() => {
      listarPessoas().then(setPessoas, () => {});
    }, [])
  );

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
  const lida = outraData ? lerTresCampos(dia, mes, ano, { podeSerFutura, hoje }) : { iso: escolhido };
  const prazos = lida.iso ? prazosDoEvento(guia, lida.iso, donoId ?? null) : [];
  const donos = donoFixo === undefined ? donosDoGuia(guia.id, pessoas) : [];
  const parado = !lida.iso || salvando;
  const nomeDoDono = donoDe(pessoas, donoId)?.nome;
  const jaTem = donos.length > 0 && donoId !== undefined && comData.includes(donoId);

  function abrirCampos() {
    setOutraData(true);
    // O campo só existe depois que a tela troca a data por ele.
    setTimeout(() => campoDia.current?.focus(), 50);
  }

  async function criar() {
    if (!lida.iso || salvando) return;
    setSalvando(true);
    try {
      await marcarEvento(guia!, lida.iso, donoId ?? null);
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
          <QuadrosDePessoa
            pessoas={donos}
            valor={donoId}
            aoEscolher={(id) => {
              setDonoId(id);
              setEtapa('data');
            }}
            apoio={(id) => (comData.includes(id) ? 'já tem data' : undefined)}
            aoCadastrar={() => navigation.navigate('PessoaDados', { voltar: true })}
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

        {jaTem ? <Text style={estilos.jaTemData}>{semViuva('Já tem data marcada. A nova entra no lugar dela.')}</Text> : null}
        {temFila ? (
          <DiasDaSemana
            dias={dias}
            valor={outraData ? undefined : escolhido}
            aoEscolher={(iso) => {
              setEscolhido(iso);
              setOutraData(false);
            }}
          />
        ) : null}
        {outraData ? (
          // Com a fila em cima, tocar num dia dela volta atrás: não precisa de outro botão.
          <View style={temFila && estilos.campos}>
            <DataEmTresCampos
              refDia={campoDia}
              valores={{ dia, mes, ano }}
              aoMudar={mudouCampo}
              erro={camposCheios && lida.erro ? lida.erro : undefined}
              campoErrado={lida.campo}
              dica={`Exemplo: 19 11 ${hoje.getFullYear() - 1}`}
              idDoErro="erro-data-evento"
            />
          </View>
        ) : (
          <View style={estilos.escolhida}>
            <View style={estilos.escolhidaTextos} aria-live="polite">
              <Text style={estilos.escolhidaSemana}>{dias.find((d) => d.iso === escolhido)?.extenso}</Text>
              <Text style={estilos.escolhidaData}>{dataBr(escolhido)}</Text>
            </View>
            <Pressable accessibilityRole="button" style={({ pressed }) => [botaoNeutro, estilos.outraData, pressed && botaoNeutroApertado]} onPress={abrirCampos}>
              <Text style={botaoNeutroTexto}>Outra data</Text>
            </Pressable>
          </View>
        )}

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
  campos: { marginTop: 16 },
  escolhida: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, maxWidth: 480, marginTop: 16 },
  escolhidaTextos: { flexShrink: 1 },
  escolhidaSemana: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.fraco },
  escolhidaData: { fontSize: 24, lineHeight: 30, fontFamily: fonte.titulo, letterSpacing: -0.5, color: cor.tinta, fontVariant: ['tabular-nums'] },
  outraData: { paddingHorizontal: 18 },
  erro: { fontSize: 13, color: cor.tinta, fontFamily: fonte.semiNegrito },
  volta: { minHeight: 48, justifyContent: 'center', alignSelf: 'center', paddingHorizontal: 12, marginTop: 4 },
  voltaTexto: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  jaTemData: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.tinta2, marginTop: -6, marginBottom: 14 },
  previa: {
    borderRadius: raio.bloco,
    padding: 14,
    backgroundColor: cor.fosco,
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

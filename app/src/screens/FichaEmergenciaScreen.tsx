import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Switch, ScrollView, StyleSheet, Pressable, Platform } from 'react-native';
import { Desenho } from '../components/Desenhos';
import { Carteirinha } from '../components/Carteirinha';
import { FormularioEmCartao } from '../components/FormularioEmCartao';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { alerta } from '../logic/alerta';
import { semViuva } from '../logic/texto';
import { lerFichaEmergencia, salvarFichaEmergencia } from '../db';
import { TelaErro } from '../components/TelaErro';
import { CabecalhoDaPergunta, RodapeDaPergunta } from '../components/PerguntaPorVez';
import { Grupo, Linha } from '../components/Lista';
import { useComputador } from '../navigation/PilhaDividida';
import {
  abrir,
  comUmaResposta,
  continuar,
  ehUltima,
  emQualPergunta,
  naPrimeiraPergunta,
  nasRespostas,
  perguntaNaTela,
  podePular,
  podeVoltar,
  pular,
  respondeu,
  voltar,
  type Estado,
} from '../logic/umaPorVez';
import { CAMPOS_FICHA, fichaNaPrimeiraVez, PERGUNTA_TELA_DE_BLOQUEIO, perguntasDaFicha } from '../logic/formularios';
import { campoNoComputador, cor, fonte, raio, campoDeTexto } from '../theme/tokens';
import { mostrarNotificacaoFichaEmergencia, removerNotificacaoFichaEmergencia } from '../notificacoes/fichaEmergencia';
import { atualizarWidgetFichaEmergencia } from '../notificacoes/fichaEmergenciaIOS';

// Decisão de 05/10/2026: ficha de emergência é opt-in, campo a campo, com
// aviso de que fica legível fora do app, e nunca vai pra nuvem (nem no sync
// pago decidido em 12/11/2026).
//
// Desde 21/12/2026 (revisão de design, item 1, regra 6 da dona), uma pergunta
// por vez: na primeira vez (ficha nunca salva), os 7 campos em ordem, cada um
// com Pular, e no app de loja a tela de bloqueio por último. Salva uma vez, a
// ficha abre em carteirinha (31/12/2026, parte 155) e, dela, na lista das respostas;
// tocar numa abre só aquela, com Salvar.

const NO_NAVEGADOR = Platform.OS === 'web';
const ORDEM = perguntasDaFicha(!NO_NAVEGADOR);
const ROTULO_TELA_DE_BLOQUEIO = 'Mostrar na tela de bloqueio';

type Ficha = { ativa: boolean; dados: Record<string, string> };

export function FichaEmergenciaScreen() {
  const computador = useComputador();
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  // O que está na tela agora (o rascunho) e o que está no banco.
  const [ativa, setAtiva] = useState(false);
  const [dados, setDados] = useState<Record<string, string>>({});
  const [guardada, setGuardada] = useState<Ficha>({ ativa: false, dados: {} });
  const [estado, setEstado] = useState<Estado<string>>(naPrimeiraPergunta);
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [salvo, setSalvo] = useState(false);
  // Salva, a ficha abre em carteirinha; "Mudar as respostas" abre a lista com todas.
  const [naLista, setNaLista] = useState(false);

  function carregar() {
    setErro(false);
    lerFichaEmergencia()
      .then((row) => {
        const ficha: Ficha = row ? { ativa: !!row.ativa, dados: JSON.parse(row.dados) } : { ativa: false, dados: {} };
        setGuardada(ficha);
        setAtiva(ficha.ativa);
        setDados(ficha.dados);
        setEstado(fichaNaPrimeiraVez(row) ? naPrimeiraPergunta() : nasRespostas());
        setCarregado(true);
      })
      .catch(() => setErro(true));
  }

  useEffect(carregar, []);

  // Pergunta nova começa do alto da tela; responder não mexe na rolagem.
  const chaveDaTela = JSON.stringify(estado.tela);
  useEffect(() => {
    rolagem.current?.scrollTo({ y: 0, animated: false });
  }, [chaveDaTela, naLista]);

  // Um jeito só de gravar, no fim da primeira vez e no Salvar de uma resposta:
  // a notificação do Android e o widget do iPhone andam junto com o banco.
  async function gravar(ficha: Ficha) {
    await salvarFichaEmergencia(ficha.ativa, ficha.dados);
    if (ficha.ativa) {
      await mostrarNotificacaoFichaEmergencia({
        nome: ficha.dados.nome,
        tipoSanguineo: ficha.dados.tipoSanguineo,
        alergias: ficha.dados.alergias,
        contatoNome: ficha.dados.contatoNome,
        contatoTelefone: ficha.dados.contatoTelefone,
      });
    } else {
      await removerNotificacaoFichaEmergencia();
    }
    atualizarWidgetFichaEmergencia({
      ativa: ficha.ativa,
      nome: ficha.dados.nome,
      tipoSanguineo: ficha.dados.tipoSanguineo,
      contatoNome: ficha.dados.contatoNome,
      contatoTelefone: ficha.dados.contatoTelefone,
    });
    setGuardada(ficha);
    setAtiva(ficha.ativa);
    setDados(ficha.dados);
  }

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!carregado) {
    return <View style={styles.container} />;
  }

  const pergunta = perguntaNaTela(ORDEM, estado.tela);
  const texto = (chave: string) => (dados[chave] ?? '').trim();

  async function aoContinuar() {
    if (salvando || !pergunta) return;
    // Na ficha tudo é opcional: Continuar sempre segue.
    const passo = continuar(ORDEM, estado, true);
    if (!passo.salvar) {
      setEstado(passo.estado);
      return;
    }
    // Na primeira vez grava tudo; na resposta aberta da lista, só ela.
    const ficha: Ficha =
      estado.tela.qual === 'uma'
        ? pergunta === PERGUNTA_TELA_DE_BLOQUEIO
          ? { ativa, dados: guardada.dados }
          : {
              ativa: guardada.ativa,
              dados: comUmaResposta(guardada.dados, dados, pergunta),
            }
        : { ativa, dados };
    setSalvando(true);
    try {
      await gravar(ficha);
      setEstado(passo.estado);
      // No lugar da janela "Salvo" de antes, que no navegador abria a cada
      // resposta salva: a frase fica escrita em cima da carteirinha.
      setSalvo(true);
      setNaLista(false);
    } catch (e) {
      alerta('Não deu pra salvar', e instanceof Error ? e.message : undefined);
    } finally {
      setSalvando(false);
    }
  }

  function desfazerRascunho() {
    setAtiva(guardada.ativa);
    setDados(guardada.dados);
  }

  function aoVoltar() {
    if (estado.tela.qual === 'uma') desfazerRascunho();
    setEstado(voltar(estado));
  }

  function abrirResposta(chave: string) {
    desfazerRascunho();
    setSalvo(false);
    setEstado(abrir(chave));
  }

  function respostas() {
    return (
      <>
        <Text style={styles.dica}>{semViuva('Toque numa resposta pra mudar só ela.')}</Text>
        <View style={styles.lista}>
          <Grupo>
            {CAMPOS_FICHA.map((campo, i) => (
              <Linha
                key={campo.chave}
                primeira={i === 0}
                titulo={campo.rotulo}
                frase={(guardada.dados[campo.chave] ?? '').trim() || 'Em branco'}
                aoTocar={() => abrirResposta(campo.chave)}
              />
            ))}
            {NO_NAVEGADOR ? null : (
              <Linha
                titulo="Tela de bloqueio"
                frase={guardada.ativa ? 'Aparece' : 'Não aparece'}
                aoTocar={() => abrirResposta(PERGUNTA_TELA_DE_BLOQUEIO)}
              />
            )}
          </Grupo>
        </View>
        <Pressable accessibilityRole="button" style={styles.volta} onPress={() => setNaLista(false)}>
          <Text style={styles.voltaTexto}>Voltar pra ficha</Text>
        </Pressable>
      </>
    );
  }

  function carteirinha() {
    return (
      <>
        {salvo ? (
          <Text style={styles.salvo} accessibilityLiveRegion="polite">
            Salvo.
          </Text>
        ) : null}
        <Carteirinha
          dados={guardada.dados}
          telaDeBloqueio={
            NO_NAVEGADOR ? undefined : { aparece: guardada.ativa, aoTocar: () => abrirResposta(PERGUNTA_TELA_DE_BLOQUEIO) }
          }
          aoResponder={abrirResposta}
          aoMudar={() => {
            setSalvo(false);
            setNaLista(true);
          }}
        />
      </>
    );
  }

  // A tela de bloqueio só existe no app de loja (notificação no Android,
  // widget no iPhone); no navegador a pergunta não existe (auditoria de
  // 21/12/2026, item 15). A linha inteira é o toque, porque o interruptor
  // sozinho tem 40 por 20.
  function telaDeBloqueio() {
    return (
      <>
        <Pressable
          accessibilityRole="switch"
          accessibilityLabel={ROTULO_TELA_DE_BLOQUEIO}
          accessibilityState={{ checked: ativa }}
          style={styles.linhaAtiva}
          onPress={() => {
            setAtiva((a) => !a);
            setEstado(respondeu);
          }}
        >
          <Text style={styles.linhaAtivaTexto}>{ROTULO_TELA_DE_BLOQUEIO}</Text>
          <Switch
            pointerEvents="none"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            // Trilho desligado em fracoMais, 4,1:1 (auditoria de 21/12/2026,
            // item 11; era linha, 1,27:1). No iPhone o trilho desligado é o
            // ios_backgroundColor.
            trackColor={{ false: cor.fracoMais, true: cor.no }}
            ios_backgroundColor={cor.fracoMais}
            thumbColor={cor.papel}
            value={ativa}
          />
        </Pressable>
        {ativa ? (
          <View style={styles.previa}>
            <Text style={styles.previaTitulo}>Assim aparece na tela de bloqueio</Text>
            <Text style={styles.previaTexto}>{dados.nome || 'Nome'}</Text>
            {dados.tipoSanguineo ? <Text style={styles.previaTexto}>Tipo: {dados.tipoSanguineo}</Text> : null}
            {dados.alergias ? <Text style={styles.previaTexto}>Alergias: {dados.alergias}</Text> : null}
            {dados.contatoNome ? (
              <Text style={styles.previaTexto}>
                Contato: {dados.contatoNome}
                {dados.contatoTelefone ? `, ${dados.contatoTelefone}` : ''}
              </Text>
            ) : null}
          </View>
        ) : null}
      </>
    );
  }

  function perguntaAberta(chave: string) {
    const campo = CAMPOS_FICHA.find((c) => c.chave === chave);
    const salvaAgora = estado.tela.qual === 'uma' || ehUltima(ORDEM, estado.tela);
    return (
      <>
        <CabecalhoDaPergunta
          pergunta={campo ? campo.pergunta : `${ROTULO_TELA_DE_BLOQUEIO}?`}
          progresso={emQualPergunta(ORDEM, estado.tela)}
          aoPular={
            podePular(ORDEM, estado.tela, true, campo ? !texto(campo.chave) : false) ? () => setEstado(pular(ORDEM, estado)) : undefined
          }
        />
        {campo ? (
          <TextInput
            accessibilityLabel={campo.pergunta}
            style={[styles.input, campo.multilinha && styles.inputMultilinha, computador && campoNoComputador]}
            value={dados[campo.chave] ?? ''}
            onChangeText={(t) => {
              setDados((d) => ({ ...d, [campo.chave]: t }));
              setEstado(respondeu);
            }}
            multiline={campo.multilinha}
          />
        ) : (
          telaDeBloqueio()
        )}
        <RodapeDaPergunta
          rotulo={salvaAgora ? 'Salvar' : 'Continuar'}
          aoContinuar={aoContinuar}
          ocupado={salvando}
          volta={
            podeVoltar(estado.tela)
              ? {
                  rotulo: estado.tela.qual === 'uma' ? 'Cancelar' : 'Pergunta anterior',
                  aoTocar: aoVoltar,
                }
              : undefined
          }
          computador={computador}
        />
      </>
    );
  }

  // Gente só enquanto a ficha é preenchida pela primeira vez; depois, o desenho.
  const progresso = emQualPergunta(ORDEM, estado.tela);
  const respondendo = progresso !== null;
  const primeira = progresso?.numero === 1;
  return (
    <ScrollView ref={rolagem} style={styles.container} contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
      {/* No navegador não há tela de bloqueio nem o interruptor (item 15), então
          a frase não fala dele. */}
      <FormularioEmCartao
        semCabecalho
        titulo="Ficha de emergência"
        frase={primeira ? 'Preencha só o que quiser. Fica neste aparelho.' : undefined}
        alto={primeira}
        arte={respondendo ? undefined : (altura) => <Desenho nome="estetoscopio" tamanho={altura - 16} corpo />}
      >
        {pergunta ? perguntaAberta(pergunta) : naLista ? respostas() : carteirinha()}
        {primeira || !pergunta ? (
          <Text style={styles.aviso}>
            {semViuva(
              NO_NAVEGADOR
                ? 'O que você escrever nunca sai deste aparelho, nem pro sync pago.'
                : 'Se você ligar, a ficha aparece fora do app pra quem socorrer você. Ela nunca sai deste aparelho, nem pro sync pago.',
            )}
          </Text>
        ) : null}
        <EspacoDaBarra />
      </FormularioEmCartao>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { flexGrow: 1 },
  // Abertura em tinta2, como nas outras telas: o âmbar é do "regulamento" e
  // a ficha é só opcional (auditoria de 21/12/2026, item 22).
  aviso: { fontSize: 14, color: cor.tinta2, fontFamily: fonte.regular, marginTop: 20, lineHeight: 20 },
  salvo: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: fonte.semiNegrito,
    color: cor.tinta,
    marginTop: 12,
    marginBottom: 4,
  },
  volta: { minHeight: 48, justifyContent: 'center', alignSelf: 'center', paddingHorizontal: 12, marginTop: 8 },
  voltaTexto: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
  dica: {
    fontSize: 15,
    lineHeight: 21,
    color: cor.tinta2,
    fontFamily: fonte.regular,
    marginTop: 6,
  },
  // O grupo da lista já tem a borda de 24 dele.
  lista: { marginHorizontal: -24, marginTop: 12 },
  // Sem fio em cima e embaixo: o vão já separa (regra 11, nada de linha de
  // enfeite).
  linhaAtiva: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 48,
  },
  linhaAtivaTexto: {
    fontSize: 15,
    fontFamily: fonte.semiNegrito,
    color: cor.tinta,
  },
  // Contorno em fracoMais (4,1:1): borda de campo pede 3:1, e linha dava
  // 1,27:1 (auditoria de 21/12/2026, item 11).
  input: campoDeTexto,
  inputMultilinha: { minHeight: 60, textAlignVertical: 'top' },
  previa: {
    backgroundColor: cor.fosco,
    borderRadius: raio.card,
    padding: 16,
    marginTop: 16,
  },
  previaTitulo: {
    color: cor.fraco,
    fontSize: 13,
    fontFamily: fonte.semiNegrito,
    marginBottom: 8,
  },
  previaTexto: {
    color: cor.tinta,
    fontSize: 14,
    marginBottom: 2,
    lineHeight: 20,
  },
});

import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Linking, Platform, ScrollView, Modal } from 'react-native';
import { CabecalhoDeAba } from '../components/CabecalhoDeAba';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO, medidasDosBlocos } from '../logic/blocos';
import { Bloco, Grade } from '../components/Bloco';
import { BlocoDeNumero } from '../components/BlocoDeNumero';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { alerta } from '../logic/alerta';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { apagarTodosOsDados, lerConfig, listarPendencias, salvarConfig } from '../db';
import { listarDocumentos } from '../db/documentos';
import { listarPessoas } from '../db/pessoas';
import { contarSaude } from '../db/saude';
import { Desenho } from '../components/Desenhos';
import type { NomeDesenho } from '../components/desenhosGerados';
import { PassosNumerados } from '../components/Lista';
import { textoApagarTudo, textoCopiaDaSaude, textoPrazosNoCalendario, textoUltimaCopia } from '../logic/ajustes';
import { semViuva } from '../logic/texto';
import { cancelarTodosOsAvisos, exportarCalendario } from '../avisos';
import { contarNoCalendario } from '../avisos/calendario';
import { exportarDados, exportarSaude } from '../logic/exportarDados';
import { NO_COMPUTADOR, aoMudarInstalacao, jeitoDeInstalar, pedirInstalacao, passosDaTelaDeInicio, rotuloDeInstalar } from '../logic/telaDeInicio';
import { textoCopiaImportada, textoCopiaPronta, textoSaudeImportada, textoSaudePronta } from '../logic/resumoCopia';
import { aplicarCopia } from '../logic/copia';
import { escolherCopia } from '../logic/escolherArquivo';
import { atualizarAvisos } from '../avisos';
import { ComoFunciona } from './OnboardingScreen';
import { ColunaDaFaixa } from '../components/ColunaDaFaixa';
import { NavegacaoAba } from '../navigation/types';
import { useLarguraDaTela } from '../navigation/PilhaDividida';
import { LARGURA_MAXIMA_CONTEUDO } from '../logic/computador';
import { SYNC_NO_AR } from '../sync/clienteSync';
import { BotaoPequeno } from '../components/BotaoPequeno';
import { cor, fonte, raio } from '../theme/tokens';

// Mapa de navegação, 24/11/2026: "hoje é só a aba Sync; não tem tema, sobre
// o app, exportar dado". Essa tela vira o hub de config; Sincronização
// passa a ser um item dentro dela, não a aba inteira.
//
// Ajustes em blocos (01/01/2027, parte 168, proposta 42): a cópia continua sendo o único com
// cor; embaixo, quatro blocos com o desenho e a etiqueta no lugar das linhas com título e
// explicação. O que só aparece às vezes (instalar, a cópia da saúde) é um bloco na linha
// inteira, com a frase, porque ali a pessoa precisa saber o que acontece antes de tocar.
// Apagar fica fora dos blocos, sozinho no fim.
const NO_NAVEGADOR = Platform.OS === 'web';

// "Como funciona" nos Ajustes (19/12/2026, parte 99, pedido dela "põe o Como
// funciona nos Ajustes"): quem passou direto na primeira abertura não tinha
// como rever. Ela abre por cima do app, na tela inteira, como na
// primeira abertura (no computador, as duas colunas da capa); dentro de uma
// coluna da navegação as duas colunas não caberiam. Por isso Modal e não uma
// tela da pilha. Entre 800 e 1177 px ela fica numa coluna de 760 no
// meio, com papel dos lados (components/ColunaDaFaixa.tsx), como na primeira
// abertura; até 21/12/2026 a coluna tinha cinza e linha dos lados (parte 111).
function ComoFuncionaPorCima({ visivel, aoFechar }: { visivel: boolean; aoFechar: () => void }) {
  return (
    <Modal visible={visivel} animationType="fade" onRequestClose={aoFechar}>
      <View style={styles.porCima}>
        <ColunaDaFaixa>
          <ComoFunciona revendo onSair={aoFechar} onConcluir={aoFechar} />
        </ColunaDaFaixa>
      </View>
    </Modal>
  );
}

// Altura dos quatro blocos: o nome em duas linhas e a etiqueta, com folga pro desenho.
const ALTURA = 148;

function BlocoInteiro({ desenho, titulo, frase, expandida, aoTocar }: { desenho: NomeDesenho; titulo: string; frase: string; expandida?: boolean; aoTocar: () => void }) {
  return (
    <Bloco fundo="fosco" rotulo={`${titulo}. ${frase}`} expandido={expandida} style={styles.blocoInteiro} aoTocar={aoTocar}>
      <View style={styles.blocoTextos}>
        <Text style={styles.blocoTitulo}>{semViuva(titulo)}</Text>
        <Text style={styles.blocoFrase}>{semViuva(frase)}</Text>
      </View>
      <View aria-hidden>
        <Desenho nome={desenho} tamanho={56} corpo />
      </View>
    </Bloco>
  );
}

export function AjustesScreen() {
  const navigation = useNavigation<NavegacaoAba<'Ajustes'>>();
  const conteudo = Math.min(useLarguraDaTela(), LARGURA_MAXIMA_CONTEUDO);
  const medidas = medidasDosBlocos(conteudo);
  const colunas = medidas.colunas === 3 ? 4 : 2;
  const largura = Math.floor((conteudo - 2 * MARGEM_DO_BLOCO - (colunas - 1) * medidas.vao) / colunas);
  const [exportando, setExportando] = useState(false);
  const [importando, setImportando] = useState(false);
  const [ultimaCopia, setUltimaCopia] = useState<string | null>(null);
  const [ultimaDaSaude, setUltimaDaSaude] = useState<string | null>(null);
  const [contagem, setContagem] = useState({ pessoas: 0, prazos: 0, documentos: 0, saude: 0, noCalendario: 0 });
  const [vendoComoFunciona, setVendoComoFunciona] = useState(false);
  const [instalar, setInstalar] = useState(jeitoDeInstalar);
  const [verPassos, setVerPassos] = useState(false);
  const passos = passosDaTelaDeInicio(instalar, contagem.pessoas + contagem.prazos + contagem.documentos > 0);
  useEffect(() => aoMudarInstalacao(() => setInstalar(jeitoDeInstalar())), []);

  // Cada vez que a aba aparece: quando foi a última cópia e quanto tem
  // guardado, pras frases e os valores das linhas dizerem a verdade
  // (DESIGN.md, X3).
  const carregar = useCallback(async () => {
    try {
      const [ultima, daSaude, pendencias, documentos, pessoas, saude] = await Promise.all([
        lerConfig('ultima_copia'),
        lerConfig('ultima_copia_saude'),
        listarPendencias(),
        listarDocumentos(),
        listarPessoas(),
        contarSaude(),
      ]);
      setUltimaCopia(ultima);
      setUltimaDaSaude(daSaude);
      setContagem({
        pessoas: pessoas.length,
        prazos: pendencias.length,
        documentos: documentos.length,
        saude,
        noCalendario: contarNoCalendario(pendencias, new Date()),
      });
    } catch {
      // Sem a contagem, as linhas seguem funcionando com o texto geral.
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  async function exportar() {
    setExportando(true);
    try {
      const resumo = await exportarDados();
      const agora = new Date().toISOString();
      await salvarConfig('ultima_copia', agora);
      setUltimaCopia(agora);
      alerta('Cópia pronta', textoCopiaPronta(resumo));
    } catch (e) {
      alerta('Não deu pra exportar', (e as Error).message);
    } finally {
      setExportando(false);
    }
  }

  async function exportarDaSaude() {
    if (exportando) return;
    setExportando(true);
    try {
      const resumo = await exportarSaude();
      const agora = new Date().toISOString();
      await salvarConfig('ultima_copia_saude', agora);
      setUltimaDaSaude(agora);
      alerta('Cópia da saúde pronta', textoSaudePronta(resumo));
    } catch (e) {
      alerta('Não deu pra exportar', (e as Error).message);
    } finally {
      setExportando(false);
    }
  }

  async function importar() {
    if (importando) return;
    try {
      const copia = await escolherCopia();
      if (!copia) return;
      setImportando(true);
      const r = await aplicarCopia(copia);
      await atualizarAvisos();
      await carregar();
      alerta(
        'Cópia importada',
        r.daSaude ? textoSaudeImportada(r.saude) : textoCopiaImportada({ pessoas: r.pessoas, prazos: r.pendencias, documentos: r.documentos })
      );
    } catch (e) {
      alerta('Não deu pra importar', (e as Error).message);
    } finally {
      setImportando(false);
    }
  }

  async function porNoCalendario() {
    try {
      const quantos = await exportarCalendario();
      if (quantos === 0) {
        alerta('Nenhum prazo por enquanto', 'Quando você marcar um evento num guia, os prazos dele podem ir pro seu calendário.');
      }
    } catch (e) {
      alerta('Não deu pra gerar o calendário', (e as Error).message);
    }
  }

  function apagarConfirmando() {
    alerta(
      'Apagar todos os dados?',
      'As pessoas e os pets, as pendências, os documentos, as vacinas, a ficha de saúde e as fichas de emergência somem deste aparelho. Não dá pra desfazer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Apagar tudo',
          style: 'destructive',
          onPress: async () => {
            await apagarTodosOsDados();
            await cancelarTodosOsAvisos();
            await carregar();
            alerta('Pronto', 'Os dados deste aparelho foram apagados.');
          },
        },
      ]
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <CabecalhoDeAba titulo="Ajustes" />

      {/* Cartão do topo (DESIGN.md seção 7, X3): o desenho do aparelho, onde
          os dados moram, quando foi a última cópia e o botão de fazer uma.
          A ideia do R49 (dizer onde os dados ficam) mora aqui. */}
      <View style={styles.cartaoCopia}>
        <Desenho nome="aparelho" tamanho={44} />
        <View style={styles.cartaoCopiaTexto}>
          <Text style={styles.cartaoCopiaTitulo}>{semViuva('Seu Acervo mora neste aparelho')}</Text>
          <Text style={styles.cartaoCopiaFrase}>{semViuva(textoUltimaCopia(ultimaCopia))}</Text>
          <BotaoPequeno
            rotulo={exportando ? 'Fazendo a cópia…' : 'Fazer cópia agora'}
            aoTocar={exportar}
            desativado={exportando}
            style={styles.miniBotao}
            estiloTexto={styles.miniBotaoTexto}
          />
        </View>
      </View>

      {/* Só no navegador, e só enquanto o Acervo não está na tela de início
          (logic/telaDeInicio.ts, 23/12/2026). */}
      {instalar !== 'nenhum' ? (
        <View style={styles.inteiro}>
          <BlocoInteiro
            desenho={rotuloDeInstalar(instalar) === NO_COMPUTADOR ? 'caixaAberta' : 'casa'}
            titulo={rotuloDeInstalar(instalar)}
            frase="Abre como app, com ou sem internet"
            expandida={instalar === 'pedido' ? undefined : verPassos}
            aoTocar={() => (instalar === 'pedido' ? pedirInstalacao() : setVerPassos((v) => !v))}
          />
          {verPassos && passos.length > 0 ? (
            <View style={styles.passos}>
              <PassosNumerados passos={passos} />
            </View>
          ) : null}
        </View>
      ) : null}
      {contagem.saude > 0 ? (
        <View style={styles.inteiro}>
          <BlocoInteiro desenho="estetoscopio" titulo="Fazer a cópia da saúde" frase={textoCopiaDaSaude(ultimaDaSaude)} aoTocar={exportarDaSaude} />
        </View>
      ) : null}
      {SYNC_NO_AR ? (
        <View style={styles.inteiro}>
          <BlocoInteiro
            desenho="aparelho"
            titulo="Sincronizar entre aparelhos"
            frase="Pago, cifrado de ponta a ponta. Ninguém lê, nem o Acervo."
            aoTocar={() => navigation.navigate('Sincronizacao')}
          />
        </View>
      ) : null}

      <View style={styles.inteiro}>
        <Grade colunas={colunas} vao={medidas.vao}>
          <BlocoDeNumero
            desenho="calendario"
            // Em 320 e 360, "no calendário" não cabe numa linha e a última palavra ficava sozinha.
            nome={largura < 165 ? 'Calendário de avisos' : 'Avisos no calendário'}
            conta={textoPrazosNoCalendario(contagem.noCalendario).toLowerCase()}
            falado={`${textoPrazosNoCalendario(contagem.noCalendario).toLowerCase()}. ${NO_NAVEGADOR ? 'Baixa' : 'Gera'} um arquivo`}
            altura={ALTURA}
            largura={largura}
            aoTocar={porNoCalendario}
          />
          <BlocoDeNumero
            desenho="arquivo"
            nome={importando ? 'Importando…' : 'Importar uma cópia'}
            falado="traz de volta pessoas, prazos e documentos"
            altura={ALTURA}
            largura={largura}
            aoTocar={importar}
          />
          <BlocoDeNumero
            desenho="livro"
            nome="Como funciona"
            conta="uma tela"
            falado="o que o Acervo faz, numa tela"
            altura={ALTURA}
            largura={largura}
            aoTocar={() => setVendoComoFunciona(true)}
          />
          <BlocoDeNumero
            desenho="documento"
            nome="Sobre o Acervo"
            conta="versão 0.1"
            falado="versão 0.1, código aberto. Abre o GitHub"
            altura={ALTURA}
            largura={largura}
            aoTocar={() => Linking.openURL('https://github.com/lavinialencar/acervo')}
          />
        </Grade>
      </View>
      {/* O horário dos avisos do app de loja é fixo: fica escrito, sem interruptor. */}
      {NO_NAVEGADOR ? null : <Text style={styles.horario}>{semViuva('Os avisos saem às 9h: 7 dias antes, na véspera e no dia. A validade de documento avisa 30 dias antes.')}</Text>}

      <Pressable accessibilityRole="button" style={({ pressed }) => [styles.apagar, pressed && styles.apertado]} onPress={apagarConfirmando}>
        <Text style={styles.apagarTitulo}>Apagar todos os dados</Text>
        <Text style={styles.apagarFrase}>{semViuva(textoApagarTudo(contagem.prazos, contagem.documentos, contagem.pessoas, contagem.saude))}</Text>
      </Pressable>
      <ComoFuncionaPorCima visivel={vendoComoFunciona} aoFechar={() => setVendoComoFunciona(false)} />
      <EspacoDaBarra />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 24 },
  // O único com cor da tela: a cópia de segurança é o que não pode ficar pra depois.
  cartaoCopia: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginHorizontal: MARGEM_DO_BLOCO,
    padding: 18,
    borderRadius: raio.blocoCor,
    backgroundColor: cor.blocoCeu,
  },
  cartaoCopiaTexto: { flex: 1, gap: 2, alignItems: 'flex-start' },
  cartaoCopiaTitulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  cartaoCopiaFrase: { fontSize: 13.5, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta },
  // O toque de 44 sobra 4 em cima e 4 embaixo da pílula: a pílula fica a 8 da
  // frase, como antes, e o cartão não cresce.
  miniBotao: { marginTop: 4, marginBottom: -4 },
  miniBotaoTexto: { fontSize: 14 },
  inteiro: { marginHorizontal: MARGEM_DO_BLOCO, marginTop: 10 },
  blocoInteiro: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingLeft: 15, paddingRight: 13, paddingVertical: 14 },
  blocoTextos: { flex: 1, gap: 2 },
  blocoTitulo: { fontSize: 18, lineHeight: 23, fontFamily: fonte.titulo, letterSpacing: -0.2, color: cor.tinta },
  blocoFrase: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2 },
  passos: { paddingTop: 16 },
  horario: { marginHorizontal: MARGEM_DO_TEXTO, marginTop: 14, fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2 },
  // Fora dos blocos e longe do Importar, como nos Ajustes do iPhone.
  apagar: { alignSelf: 'flex-start', marginHorizontal: MARGEM_DO_TEXTO, marginTop: 24, paddingVertical: 8, maxWidth: 520 },
  apagarTitulo: { fontSize: 15.5, lineHeight: 21, fontFamily: fonte.semiNegrito, color: cor.ambarTexto },
  apagarFrase: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 2 },
  apertado: { opacity: 0.7 },
  porCima: { flex: 1, backgroundColor: cor.papel },
});

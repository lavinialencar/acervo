import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Linking, Platform, ScrollView, Modal } from 'react-native';
import { alerta } from '../logic/alerta';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { apagarTodosOsDados, lerConfig, listarPendencias, salvarConfig } from '../db';
import { listarDocumentos } from '../db/documentos';
import { listarPessoas } from '../db/pessoas';
import { contarSaude } from '../db/saude';
import { Desenho } from '../components/Desenhos';
import { IconeTema } from '../components/IconeTema';
import { Grupo, Linha, PassosNumerados, TituloDeGrupo } from '../components/Lista';
import { Simbolo } from '../components/Simbolo';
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
import { SYNC_NO_AR } from '../sync/clienteSync';
import { BotaoPequeno } from '../components/BotaoPequeno';
import { cor, fonte, tituloDeTela } from '../theme/tokens';

// Mapa de navegação, 24/11/2026: "hoje é só a aba Sync; não tem tema, sobre
// o app, exportar dado". Essa tela vira o hub de config; Sincronização
// passa a ser um item dentro dela, não a aba inteira.
//
// Ajustes em grupos (17/12/2026, R54 Fantastical e R56 Craft, proposta do
// painel de direções da Central, que ela abriu depois da direção 2): linhas
// agrupadas na mesma lista da aba Acervo, uma frase no topo de cada grupo
// dizendo o que ele faz e o valor de agora à direita. Os avisos do app de loja
// não têm interruptor (o horário é fixo), então o horário vai na frase do
// grupo, não numa linha que não faz nada.
//
// Revisão do impeccable (17/12/2026, parte 87, "Aplicar os três"): a seta
// "›" sai das linhas que fazem a ação ali mesmo (só Sincronizar abre outra
// tela), o Sobre ganha a seta pra fora porque abre o GitHub, o título "Sobre"
// em cima de "Sobre o Acervo" sai, e o valor do calendário diz "por vir".
// Desde 21/12/2026 (parte 111, "nenhum botão leva seta") a seta pra fora do
// Sobre também saiu: fica só "Versão 0.1" à direita, e a linha continua sendo
// um link pro leitor de tela (indicador "fora" em components/Lista.tsx).
const NO_NAVEGADOR = Platform.OS === 'web';

// "Como funciona" nos Ajustes (19/12/2026, parte 99, pedido dela "põe o Como
// funciona nos Ajustes"): quem apertou Pular na primeira abertura não tinha
// como rever os 3 passos. Eles abrem por cima do app, na tela inteira, como na
// primeira abertura (no computador, as duas colunas da capa); dentro de uma
// coluna da navegação as duas colunas não caberiam. Por isso Modal e não uma
// tela da pilha. Entre 800 e 1177 px os passos ficam numa coluna de 760 no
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

export function AjustesScreen() {
  const navigation = useNavigation<NavegacaoAba<'Ajustes'>>();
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
      'As pessoas e os pets, as pendências, os documentos, as vacinas, a ficha de saúde e a ficha de emergência somem deste aparelho. Não dá pra desfazer.',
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
      <View style={styles.cabecalho}>
        <Text style={styles.titulo} accessibilityRole="header">
          Ajustes
        </Text>
      </View>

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

      <TituloDeGrupo
        titulo="Avisos"
        frase={
          NO_NAVEGADOR
            ? 'No navegador, o Acervo avisa pelo seu calendário.'
            : 'Às 9h, 7 dias antes, na véspera e no dia. A validade de documento avisa 30 dias antes.'
        }
      />
      <Grupo>
        <Linha
          primeira
          icone={<Desenho nome="calendario" tamanho={30} />}
          titulo="Pôr no calendário"
          frase={NO_NAVEGADOR ? 'Baixa um arquivo com os avisos' : 'Gera um arquivo com os mesmos avisos'}
          valor={textoPrazosNoCalendario(contagem.noCalendario)}
          aoTocar={porNoCalendario}
          indicador="nenhum"
        />
      </Grupo>

      <TituloDeGrupo titulo="Seus dados" frase="A cópia abre em qualquer navegador, mesmo sem o Acervo." />
      <Grupo>
        <Linha
          primeira
          icone={<Desenho nome="pasta" tamanho={30} />}
          titulo={importando ? 'Importando…' : 'Importar uma cópia'}
          frase="Traz de volta pessoas, prazos e documentos"
          aoTocar={importar}
          indicador="nenhum"
        />
        {contagem.saude > 0 ? (
          <Linha
            icone={<IconeTema tema="saude" tamanho={30} />}
            titulo="Fazer a cópia da saúde"
            frase={textoCopiaDaSaude(ultimaDaSaude)}
            aoTocar={exportarDaSaude}
            indicador="nenhum"
          />
        ) : null}
        {SYNC_NO_AR ? (
          <Linha
            icone={<Desenho nome="celular" tamanho={30} />}
            titulo="Sincronizar entre aparelhos"
            frase="Pago, cifrado de ponta a ponta. Ninguém lê, nem o Acervo."
            aoTocar={() => navigation.navigate('Sincronizacao')}
          />
        ) : null}
      </Grupo>

      {/* Sobre sem título de grupo: "Sobre" em cima de "Sobre o Acervo"
          repetia a palavra só pra todo grupo ter título. "Como funciona"
          entra em cima dele (parte 99), com o desenho do documento, o mesmo do
          passo "Prazo com fonte", e o "›" porque abre outra tela. */}
      <View style={styles.respiro}>
        <Grupo>
          {/* Só no navegador, e só enquanto o Acervo não está na tela de
              início (logic/telaDeInicio.ts, 23/12/2026). */}
          {instalar !== 'nenhum' ? (
            <Linha
              primeira
              icone={<Desenho nome={rotuloDeInstalar(instalar) === NO_COMPUTADOR ? 'caixaAberta' : 'aparelho'} tamanho={30} />}
              titulo={rotuloDeInstalar(instalar)}
              frase="Abre como app, com ou sem internet"
              valor={instalar === 'pedido' ? undefined : verPassos ? 'Fechar' : 'Ver como'}
              aoTocar={() => (instalar === 'pedido' ? pedirInstalacao() : setVerPassos((v) => !v))}
              indicador="nenhum"
              expandida={instalar === 'pedido' ? undefined : verPassos}
            />
          ) : null}
          {verPassos && passos.length > 0 ? <PassosNumerados passos={passos} /> : null}
          <Linha
            primeira={instalar === 'nenhum'}
            icone={<Desenho nome="documento" tamanho={30} />}
            titulo="Como funciona"
            frase="O que o Acervo faz, em 3 telas"
            aoTocar={() => setVendoComoFunciona(true)}
          />
          <Linha
            icone={<Simbolo tamanho={30} />}
            titulo="Sobre o Acervo"
            // Hífen que não quebra (U+2011): com o valor à direita, a 360 px
            // o "3.0" descia sozinho pra linha de baixo; com "licença", a
            // quebra cai depois da vírgula e as duas linhas ficam inteiras.
            frase={'Código aberto, licença GPL‑3.0'}
            valor="Versão 0.1"
            aoTocar={() => Linking.openURL('https://github.com/lavinialencar/acervo')}
            indicador="fora"
          />
        </Grupo>
      </View>

      {/* Apagar fica sozinho no fim, longe de Importar, como nos Ajustes do
          iPhone, com a lixeira no traço dos outros desenhos (23/12/2026). */}
      <View style={styles.respiro}>
        <Grupo>
          <Linha
            primeira
            perigo
            icone={<Desenho nome="lixeira" tamanho={30} />}
            titulo="Apagar todos os dados"
            frase={textoApagarTudo(contagem.prazos, contagem.documentos, contagem.pessoas, contagem.saude)}
            aoTocar={apagarConfirmando}
            indicador="nenhum"
          />
        </Grupo>
      </View>
      <ComoFuncionaPorCima visivel={vendoComoFunciona} aoFechar={() => setVendoComoFunciona(false)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 40 },
  cabecalho: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 14 },
  titulo: tituloDeTela,
  // Mesmo fundo e contorno da lista (era `fosco` até 17/12/2026), com o
  // botão secundário sem contorno (seção 7).
  cartaoCopia: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginHorizontal: 24,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cor.linha,
    backgroundColor: cor.card,
  },
  cartaoCopiaTexto: { flex: 1, gap: 2, alignItems: 'flex-start' },
  cartaoCopiaTitulo: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  cartaoCopiaFrase: { fontSize: 13.5, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2 },
  // O toque de 44 sobra 4 em cima e 4 embaixo da pílula: a pílula fica a 8 da
  // frase, como antes, e o cartão não cresce.
  miniBotao: { marginTop: 4, marginBottom: -4 },
  miniBotaoTexto: { fontSize: 14 },
  respiro: { marginTop: 28 },
  porCima: { flex: 1, backgroundColor: cor.papel },
});

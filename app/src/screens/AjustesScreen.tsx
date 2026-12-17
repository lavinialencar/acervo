import React, { useCallback, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Linking, Platform, ScrollView } from 'react-native';
import { alerta } from '../logic/alerta';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { apagarTodosOsDados, lerConfig, listarPendencias, salvarConfig } from '../db';
import { listarDocumentos } from '../db/documentos';
import { Desenho } from '../components/Desenhos';
import { textoApagarTudo, textoUltimaCopia } from '../logic/ajustes';
import { semViuva } from '../logic/texto';
import { cancelarTodosOsAvisos, exportarCalendario } from '../avisos';
import { exportarDados } from '../logic/exportarDados';
import { textoCopiaImportada, textoCopiaPronta } from '../logic/resumoCopia';
import { aplicarCopia } from '../logic/copia';
import { escolherArquivoDeTexto } from '../logic/escolherArquivo';
import { atualizarAvisos } from '../avisos';
import { NavegacaoAba } from '../navigation/types';
import { SYNC_NO_AR } from '../sync/clienteSync';
import { cor, fonte, tituloDeTela } from '../theme/tokens';

// Mapa de navegação, 24/11/2026: "hoje é só a aba Sync; não tem tema, sobre
// o app, exportar dado". Essa tela vira o hub de config; Sincronização
// passa a ser um item dentro dela, não a aba inteira.
export function AjustesScreen() {
  const navigation = useNavigation<NavegacaoAba<'Ajustes'>>();
  const [exportando, setExportando] = useState(false);
  const [ultimaCopia, setUltimaCopia] = useState<string | null>(null);
  const [contagem, setContagem] = useState({ prazos: 0, documentos: 0 });

  // Cada vez que a aba aparece: quando foi a última cópia e quanto tem
  // guardado, pras frases das linhas dizerem a verdade (DESIGN.md, X3).
  const carregar = useCallback(async () => {
    try {
      const [ultima, pendencias, documentos] = await Promise.all([
        lerConfig('ultima_copia'),
        listarPendencias(),
        listarDocumentos(),
      ]);
      setUltimaCopia(ultima);
      setContagem({ prazos: pendencias.length, documentos: documentos.length });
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

  async function importar() {
    try {
      const texto = await escolherArquivoDeTexto();
      if (texto == null) return;
      const r = await aplicarCopia(texto);
      await atualizarAvisos();
      alerta('Cópia importada', textoCopiaImportada({ prazos: r.pendencias, documentos: r.documentos }));
    } catch (e) {
      alerta('Não deu pra importar', (e as Error).message);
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
      'Todas as pendências, os documentos e a ficha de emergência somem deste aparelho. Não dá pra desfazer.',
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
      <Text style={styles.titulo}>Ajustes</Text>

      {/* Cartão do topo (DESIGN.md seção 7, X3): fosco, com o desenho do
          celular, lembra da cópia e diz quando foi a última. */}
      <View style={styles.cartaoCopia}>
        <Desenho nome="celular" tamanho={64} />
        <View style={styles.cartaoCopiaTexto}>
          <Text style={styles.cartaoCopiaTitulo}>{semViuva('Seu Acervo mora neste aparelho')}</Text>
          <Text style={styles.cartaoCopiaFrase}>{semViuva(textoUltimaCopia(ultimaCopia))}</Text>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.miniBotao, pressed && { backgroundColor: cor.noClaro }]}
            onPress={exportar}
            disabled={exportando}
          >
            <Text style={styles.miniBotaoTexto}>{exportando ? 'Fazendo a cópia…' : 'Fazer cópia agora'}</Text>
          </Pressable>
        </View>
      </View>

      {Platform.OS !== 'web' ? (
        <Linha titulo="Avisos de prazo" frase="Às 9h, 7 dias antes, na véspera e no dia. A validade de documento avisa 30 dias antes." />
      ) : null}
      {SYNC_NO_AR ? (
        <Linha
          titulo="Sincronizar entre aparelhos"
          frase="Pago, cifrado de ponta a ponta. Ninguém lê, nem o Acervo."
          aoTocar={() => navigation.navigate('Sincronizacao')}
        />
      ) : null}
      <Linha titulo="Pôr os prazos no meu calendário" frase="Gera um arquivo com os mesmos avisos." aoTocar={porNoCalendario} />
      <Linha titulo="Importar uma cópia" frase="Traz de volta os prazos e os documentos de uma cópia feita antes." aoTocar={importar} />
      <Linha
        titulo="Sobre o Acervo"
        frase="Código aberto, GPL-3.0. Versão 0.1."
        aoTocar={() => Linking.openURL('https://github.com/lavinialencar/acervo')}
      />
      <Linha
        titulo="Apagar todos os dados"
        frase={textoApagarTudo(contagem.prazos, contagem.documentos)}
        perigo
        aoTocar={apagarConfirmando}
      />
    </ScrollView>
  );
}

// Linha de ajuste (DESIGN.md seção 7): título em Inter 600 14,5 e uma frase do
// que acontece em fraco. Linha sem ação não tem seta.
function Linha({
  titulo,
  frase,
  aoTocar,
  perigo,
}: {
  titulo: string;
  frase: string;
  aoTocar?: () => void;
  perigo?: boolean;
}) {
  const conteudo = (
    <>
      <View style={styles.linhaTextos}>
        <Text style={[styles.linhaTitulo, perigo && { color: cor.ambarTexto }]}>{titulo}</Text>
        <Text style={styles.linhaFrase}>{semViuva(frase)}</Text>
      </View>
      {aoTocar ? <Text style={styles.linhaSeta}>›</Text> : null}
    </>
  );
  return aoTocar ? (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [styles.linha, pressed && { backgroundColor: cor.card }]}
      onPress={aoTocar}
    >
      {conteudo}
    </Pressable>
  ) : (
    <View style={styles.linha}>{conteudo}</View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 40 },
  titulo: { ...tituloDeTela, marginBottom: 14 },
  cartaoCopia: {
    flexDirection: 'row',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: cor.fosco,
    marginBottom: 6,
  },
  cartaoCopiaTexto: { flex: 1, gap: 2, alignItems: 'flex-start' },
  cartaoCopiaTitulo: { fontSize: 15, fontFamily: fonte.negrito, color: cor.tinta },
  cartaoCopiaFrase: { fontSize: 13, fontFamily: fonte.regular, color: cor.tinta2, lineHeight: 18 },
  miniBotao: {
    marginTop: 8,
    minHeight: 34,
    paddingHorizontal: 12,
    borderWidth: 1.5,
    borderColor: cor.no,
    borderRadius: 10,
    justifyContent: 'center',
    backgroundColor: cor.papel,
  },
  miniBotaoTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    minHeight: 56,
    borderBottomWidth: 1,
    borderBottomColor: cor.linha,
  },
  linhaTextos: { flex: 1, gap: 2 },
  linhaTitulo: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.tinta },
  linhaFrase: { fontSize: 12.5, fontFamily: fonte.regular, color: cor.fraco, lineHeight: 17 },
  linhaSeta: { fontSize: 20, color: cor.fraco },
});

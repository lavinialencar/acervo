import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Linking } from 'react-native';
import { alerta } from '../logic/alerta';
import { useNavigation } from '@react-navigation/native';
import { apagarTodosOsDados } from '../db';
import { cancelarTodosOsAvisos, exportarCalendario } from '../avisos';
import { exportarDados } from '../logic/exportarDados';
import { aplicarCopia } from '../logic/copia';
import { escolherArquivoDeTexto } from '../logic/escolherArquivo';
import { atualizarAvisos } from '../avisos';
import { NavegacaoAba } from '../navigation/types';
import { cor, fonte } from '../theme/tokens';

// Mapa de navegação, 24/11/2026: "hoje é só a aba Sync; não tem tema, sobre
// o app, exportar dado". Essa tela vira o hub de config; Sincronização
// passa a ser um item dentro dela, não a aba inteira.
export function AjustesScreen() {
  const navigation = useNavigation<NavegacaoAba<'Ajustes'>>();
  const [exportando, setExportando] = useState(false);

  async function exportar() {
    setExportando(true);
    try {
      await exportarDados();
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
      alerta('Cópia importada', `${r.pendencias} pendência(s) e ${r.documentos} documento(s) neste aparelho. O que já estava aqui e era mais novo ficou como estava.`);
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
            alerta('Pronto', 'Os dados deste aparelho foram apagados.');
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ajustes</Text>

      <Pressable style={styles.linha} onPress={() => navigation.navigate('Sincronizacao')}>
        <Text style={styles.linhaTexto}>Sincronização entre aparelhos</Text>
        <Text style={styles.linhaSeta}>›</Text>
      </Pressable>
      <View style={styles.divisor} />

      <View style={styles.linha}>
        <Text style={[styles.linhaTexto, { color: cor.textoFraco }]}>Tema</Text>
        <Text style={styles.linhaValor}>Automático · em breve</Text>
      </View>
      <View style={styles.divisor} />

      <Pressable style={styles.linha} onPress={porNoCalendario}>
        <Text style={styles.linhaTexto}>Pôr os prazos no meu calendário</Text>
        <Text style={styles.linhaSeta}>›</Text>
      </Pressable>
      <View style={styles.divisor} />

      <Pressable style={styles.linha} onPress={exportar} disabled={exportando}>
        <Text style={styles.linhaTexto}>{exportando ? 'Exportando…' : 'Exportar meus dados'}</Text>
        <Text style={styles.linhaSeta}>›</Text>
      </Pressable>
      <View style={styles.divisor} />

      <Pressable style={styles.linha} onPress={importar}>
        <Text style={styles.linhaTexto}>Importar uma cópia</Text>
        <Text style={styles.linhaSeta}>›</Text>
      </Pressable>
      <View style={styles.divisor} />

      <Pressable
        style={styles.linha}
        onPress={() => Linking.openURL('https://github.com/lavinialencar/acervo')}
      >
        <Text style={styles.linhaTexto}>Sobre o Acervo</Text>
        <Text style={styles.linhaValor}>v0.1 ›</Text>
      </Pressable>
      <View style={styles.divisor} />

      <Pressable style={styles.linha} onPress={apagarConfirmando}>
        <Text style={[styles.linhaTexto, { color: '#B9801E' }]}>Apagar todos os dados</Text>
        <Text style={styles.linhaSeta}>›</Text>
      </Pressable>

      <View style={{ flex: 1 }} />
      <Text style={styles.rodape}>código aberto, GPL-3.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, padding: 20, paddingTop: 56 },
  titulo: { fontSize: 24, fontFamily: fonte.extraNegrito, color: cor.tinta, letterSpacing: -0.2, marginBottom: 16 },
  linha: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 },
  linhaTexto: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.tinta },
  linhaValor: { fontSize: 12.5, color: cor.textoFraco },
  linhaSeta: { fontSize: 14, color: cor.textoFracoMais },
  divisor: { height: 1, backgroundColor: cor.linha },
  rodape: { fontSize: 12, color: cor.textoFracoMais, textAlign: 'center', paddingBottom: 8 },
});

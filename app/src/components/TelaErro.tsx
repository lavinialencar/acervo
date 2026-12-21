import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { botaoPadrao, botaoPadraoTexto, cor, fonte, raio, tituloDeTela } from '../theme/tokens';

// Estado de erro genérico (mapa de navegação, 24/11/2026): toda tela que lê
// do banco local cai aqui se a leitura falhar, em vez de tela em branco ou
// crash silencioso. "Nada foi perdido" porque o erro é de leitura, nunca de
// escrita destrutiva nas funções de app/src/db.
export function TelaErro({
  mensagem = 'Algo falhou ao ler seus dados neste aparelho. Nada foi perdido.',
  onTentarDeNovo,
}: {
  mensagem?: string;
  onTentarDeNovo: () => void;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.icone}>
        <Text style={styles.iconeTexto}>!</Text>
      </View>
      <Text style={styles.titulo}>Não deu pra carregar</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>
      <Pressable accessibilityRole="button" style={styles.botao} onPress={onTentarDeNovo}>
        <Text style={styles.botaoTexto}>Tentar de novo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 10 },
  icone: { width: 56, height: 56, borderRadius: 28, backgroundColor: cor.ambarClaro, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  iconeTexto: { fontSize: 22, fontFamily: fonte.titulo, color: cor.ambarTexto },
  titulo: { fontSize: 18, fontFamily: fonte.titulo, color: cor.tinta },
  mensagem: { fontSize: 14, color: cor.fraco, textAlign: 'center', lineHeight: 20, maxWidth: 280 },
  botao: { ...botaoPadrao, marginTop: 14, paddingHorizontal: 28 },
  botaoTexto: botaoPadraoTexto,
});

import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Linking, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Desenho } from '../components/Desenhos';
import { Simbolo } from '../components/Simbolo';
import { lerConfig } from '../db';
import { SYNC_NO_AR } from '../sync/clienteSync';
import { NomeDesenho } from '../components/desenhosGerados';
import { semViuva } from '../logic/texto';
import { botaoApertado, botaoPadrao, botaoPadraoTexto, cor, fonte } from '../theme/tokens';

// Primeira abertura (mapa de navegação, 24/11/2026: "hoje cai direto numa
// Central vazia, sem explicar nada"). 3 passos, sem conta, sem permissão
// pedida aqui; só explica o que o app faz antes de mostrar a Central vazia.
// Desde 01/12/2026, a primeira entrada da camada "Cartões com Traço"
// (DESIGN.md seção 7, M5): desenho grande em cima, título em Rubik 600 30
// alinhado à esquerda, uma frase, os pontos de progresso, o botão de contorno
// e "Pular". A primeira tela usa o texto da tela final aprovada.
const PASSOS: { titulo: string; texto: string; desenho: NomeDesenho }[] = [
  {
    titulo: 'Os prazos da vida adulta, com a lei de cada um.',
    texto: 'Marque o que aconteceu. O Acervo mostra o que fazer, até quando e onde está escrito.',
    desenho: 'calendario',
  },
  {
    titulo: 'Prazo com fonte, não achismo.',
    texto: 'Cada passo vem de lei, decreto ou site oficial, com data de conferência.',
    desenho: 'documento',
  },
  {
    titulo: 'Tudo fica neste aparelho.',
    texto: 'Nada vai pra nuvem por padrão. Sincronizar entre aparelhos vai ser opcional e pago.',
    desenho: 'celular',
  },
];

// Capa (15/12/2026, reel de tela de entrada do helvio.dev, pedido dela "monta
// a abertura"): imagem de ponta a ponta em cima, símbolo e nome no meio, os
// botões cheios embaixo ao alcance do polegar, a etiqueta "Último" em quem já
// usou outro aparelho e a privacidade no pé. Os 3 passos continuam em
// "Como funciona".
// Desde 19/12/2026 (DECISOES parte 94, pedido dela "Tirar o Começar preto") o
// Começar é o botão principal do site, `no` cheio com texto branco (6,9:1),
// apertado ou com o mouse em cima `no-escuro` (10,5:1). Era `tinta`, e o
// Acervo nunca usa botão preto.
// A capa não tem +, então segue um botão cheio só por tela.
function Capa({ onComecar, onComoFunciona }: { onComecar: () => void; onComoFunciona: () => void }) {
  const insets = useSafeAreaInsets();
  const [jaSincronizou, setJaSincronizou] = useState(false);
  useEffect(() => {
    lerConfig('sync_ultimo_jeito').then((v) => setJaSincronizou(Boolean(v)));
  }, []);

  return (
    <View style={[estiloCapa.container, { paddingBottom: insets.bottom + 20 }]}>
      <View style={estiloCapa.imagem}>
        <Image
          source={require('../../assets/capa-abertura.jpg')}
          style={estiloCapa.foto}
          resizeMode="contain"
          accessibilityLabel="Calendário, documento, casa, carro, chave e flor desenhados à mão"
        />
      </View>

      <View style={estiloCapa.marca}>
        <View style={estiloCapa.logo}>
          <Simbolo tamanho={34} />
          <Text style={estiloCapa.nome}>acervo</Text>
        </View>
        <Text style={estiloCapa.frase}>{semViuva('Os prazos da vida adulta, com a lei de cada um.')}</Text>
      </View>

      <View style={estiloCapa.acoes}>
        <Pressable accessibilityRole="button" style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [estiloCapa.botaoCheio, (pressed || hovered) && estiloCapa.botaoCheioApertado]} onPress={onComecar}>
          <Text style={estiloCapa.botaoCheioTexto}>Começar</Text>
        </Pressable>
        {SYNC_NO_AR ? (
          <View>
            <Pressable accessibilityRole="button" style={({ pressed }) => [estiloCapa.botaoClaro, pressed && { opacity: 0.85 }]} onPress={onComecar}>
              <Text style={estiloCapa.botaoClaroTexto}>Já uso em outro aparelho</Text>
            </Pressable>
            {jaSincronizou ? <Text style={estiloCapa.ultimo}>Último</Text> : null}
          </View>
        ) : null}
        <Pressable accessibilityRole="button" style={estiloCapa.link} onPress={onComoFunciona}>
          <Text style={estiloCapa.linkTexto}>Como funciona</Text>
        </Pressable>
        <Text style={estiloCapa.pe}>
          {'Sem conta. Tudo fica neste aparelho. '}
          <Text accessibilityRole="link" style={{ textDecorationLine: 'underline' }} onPress={() => Linking.openURL('https://acervodocs.com/privacidade')}>
            Privacidade
          </Text>
        </Text>
      </View>
    </View>
  );
}

const estiloCapa = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  // Fundo medido na própria imagem (#EBEDFA), pra a capa aparecer inteira
  // (contain) sem emenda em tela mais estreita que 4:3.
  imagem: { flex: 1, backgroundColor: '#EBEDFA', overflow: 'hidden', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  foto: { width: '100%', height: '100%' },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  marca: { alignItems: 'center', paddingTop: 20, paddingHorizontal: 24, gap: 6 },
  nome: { fontSize: 30, lineHeight: 34, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.6 },
  frase: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.tinta2, textAlign: 'center', maxWidth: 250 },
  // De 1178 px pra cima o app usa a tela toda (D3, parte 93) e o botão ia de
  // ponta a ponta, 1.740 px a 1440. As ações ficam com até 400 px no meio, a
  // largura de um celular grande; no celular nada muda.
  acoes: { paddingHorizontal: 24, paddingTop: 18, gap: 10, width: '100%', maxWidth: 448, alignSelf: 'center' },
  botaoCheio: { minHeight: 52, borderRadius: 999, backgroundColor: cor.no, alignItems: 'center', justifyContent: 'center' },
  botaoCheioApertado: { backgroundColor: cor.noEscuro },
  botaoCheioTexto: { color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 16 },
  botaoClaro: { minHeight: 52, borderRadius: 999, backgroundColor: cor.fosco, alignItems: 'center', justifyContent: 'center' },
  botaoClaroTexto: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 16 },
  ultimo: { position: 'absolute', right: 14, top: -9, backgroundColor: cor.no, color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 11, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, overflow: 'hidden' },
  link: { alignItems: 'center', justifyContent: 'center', minHeight: 36 },
  linkTexto: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 14 },
  pe: { fontSize: 12, lineHeight: 17, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center' },
});

export function OnboardingScreen({ onConcluir }: { onConcluir: () => void }) {
  const [naCapa, setNaCapa] = useState(true);
  const [passo, setPasso] = useState(0);
  const ultimo = passo === PASSOS.length - 1;
  const atual = PASSOS[passo];

  if (naCapa) return <Capa onComecar={onConcluir} onComoFunciona={() => setNaCapa(false)} />;

  return (
    <View style={styles.container}>
      <View style={styles.conteudo}>
        <View style={styles.desenho}>
          <Desenho nome={atual.desenho} tamanho={200} />
        </View>
        <Text style={styles.titulo}>{semViuva(atual.titulo)}</Text>
        <Text style={styles.texto}>{semViuva(atual.texto)}</Text>
      </View>

      <View style={styles.rodape}>
        <View style={styles.pontos} accessibilityRole="image" accessibilityLabel={`Tela ${passo + 1} de ${PASSOS.length}`}>
          {PASSOS.map((_, i) => (
            <View key={i} style={[styles.ponto, i === passo && styles.pontoAtivo]} />
          ))}
        </View>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.botao, pressed && botaoApertado]}
          onPress={() => (ultimo ? onConcluir() : setPasso((p) => p + 1))}
        >
          <Text style={styles.botaoTexto}>{ultimo ? 'Começar' : 'Continuar'}</Text>
        </Pressable>
        {!ultimo ? (
          <Pressable accessibilityRole="button" style={styles.pular} onPress={onConcluir}>
            <Text style={styles.pularTexto}>Pular</Text>
          </Pressable>
        ) : (
          <View style={styles.pular} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel, paddingHorizontal: 24, paddingTop: 56, paddingBottom: 32 },
  conteudo: { flex: 1, justifyContent: 'center', gap: 14 },
  desenho: { marginLeft: -10, marginBottom: 6 },
  titulo: { fontSize: 30, lineHeight: 33, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.5 },
  texto: { fontSize: 16, lineHeight: 24, fontFamily: fonte.regular, color: cor.tinta2, maxWidth: 340 },
  rodape: { gap: 12 },
  pontos: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  ponto: { width: 6, height: 6, borderRadius: 3, backgroundColor: cor.linha },
  pontoAtivo: { width: 18, backgroundColor: cor.no },
  botao: botaoPadrao,
  botaoTexto: botaoPadraoTexto,
  pular: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  pularTexto: { color: cor.fraco, fontFamily: fonte.semiNegrito, fontSize: 14 },
});

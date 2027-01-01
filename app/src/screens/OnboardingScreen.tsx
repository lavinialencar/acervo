import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Linking, Platform, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Cena, Desenho } from '../components/Desenhos';
import type { NomeDesenho } from '../components/desenhosGerados';
import { Estante } from '../components/Estante';
import { NomeDaMarca, Simbolo } from '../components/Simbolo';
import { BotaoVoltar } from '../components/BotaoVoltar';
import { lerConfig } from '../db';
import { SYNC_NO_AR } from '../sync/clienteSync';
import { NomeCena } from '../components/cenasGeradas';
import { semViuva } from '../logic/texto';
import { ehComputador } from '../logic/computador';
import { ColunaDaFaixa } from '../components/ColunaDaFaixa';
import { cor, fonte, raio } from '../theme/tokens';

// "Como funciona" numa tela só (01/01/2027, parte 156, escolha dela): uma frase grande com os
// desenhos no meio, no lugar dos três passos de antes. A frase inteira é um texto só pro
// leitor de tela; os desenhos são enfeite.
const FRASE = ['Marque ', 'casa', ' o\u00A0que aconteceu. Veja o\u00A0que fazer, até ', 'calendario', ' quando e\u00A0onde ', 'livro', ' está escrito. A\u00A0papelada ', 'identidade', ' fica guardada aqui.'] as const;
const FRASE_FALADA = 'Marque o que aconteceu. Veja o que fazer, até quando e onde está escrito. A papelada fica guardada aqui.';
const RODAPE = 'Cada prazo com a lei e a data em que foi conferido. Tudo fica só neste aparelho.';

// A cena ocupa o espaço que sobra no painel, sem distorcer e sem encostar na
// borda. O tamanho vem da própria caixa, que muda com a altura da tela.
function CenaQueCabe({ nome }: { nome: NomeCena }) {
  const [caixa, setCaixa] = useState<{ width: number; height: number } | null>(null);
  return (
    <View
      style={estiloCapa.cena}
      onLayout={(e) => setCaixa(e.nativeEvent.layout)}
    >
      {caixa ? <Cena nome={nome} largura={Math.min(caixa.width, 620)} altura={Math.min(caixa.height, 520)} /> : null}
    </View>
  );
}

// Capa. Desde 24/12/2026 (parte 139) a imagem é a estante da vida, escolha dela:
// alguém em cada nicho e a papelada nas gavetas.
// A capa nasceu em 15/12/2026 (reel de tela de entrada do helvio.dev, pedido dela "monta
// a abertura"): imagem de ponta a ponta em cima, símbolo e nome no meio, os
// botões cheios embaixo ao alcance do polegar, a etiqueta "Último" em quem já
// usou outro aparelho e a privacidade no pé.
// Desde 19/12/2026 (DECISOES parte 94, pedido dela "Tirar o Começar preto") o
// Começar é o botão principal do site, `no` cheio com texto branco (6,9:1),
// apertado ou com o mouse em cima `no-escuro` (10,5:1). Era `tinta`, e o
// Acervo nunca usa botão preto.
// A capa não tem +, então segue um botão cheio só por tela.
// No computador (19/12/2026, parte 94, pedido dela olhando a entrada da
// Hotmart: "Elas usam 2 colunas") a capa vira duas colunas, como as telas de
// entrada da Hotmart, do Todoist e do Nu Empresas: à esquerda uma coluna de
// 400 px com a marca, a frase e os botões, no meio da altura; à direita a
// imagem num painel de cantos redondos, com 24 px de margem, como o desenho do
// Todoist. Começa no mesmo ponto da D3 (1178 px, `ehComputador`): abaixo disso
// a capa fica numa coluna de 760 (components/ColunaDaFaixa.tsx; até 21/12/2026
// era a do index.html), estreita demais pra duas colunas (a imagem ficaria com
// uns 330 px). Só no navegador; no celular e no app instalado, nada muda.
function Capa({ onComecar, onComoFunciona }: { onComecar: () => void; onComoFunciona: () => void }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const largo = Platform.OS === 'web' && ehComputador(width);
  const [jaSincronizou, setJaSincronizou] = useState(false);
  useEffect(() => {
    lerConfig('sync_ultimo_jeito').then((v) => setJaSincronizou(Boolean(v)));
  }, []);

  // A estante (parte 139): em pé e sangrando no alto do celular, quadrada no painel
  // do computador. No celular alto ela para na altura dela, pra não cortar ninguém
  // dos lados; no baixo, perde o pé.
  const imagem = (
    <View
      style={[estiloCapa.imagem, estiloCapa.estante, largo ? painelLargo(width, height) : { maxHeight: Math.round(width / 0.78) }]}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Uma estante desenhada à mão, com uma pessoa em cada nicho e as gavetas de documentos"
    >
      <Estante arranjo={largo || width >= 700 ? 'grande' : 'celular'} encaixe={largo ? 'xMidYMid slice' : 'xMidYMin slice'} />
    </View>
  );

  const texto = (
    <>
      <View style={[estiloCapa.marca, largo && estiloCapa.marcaLarga]}>
        <View style={estiloCapa.logo}>
          <Simbolo tamanho={largo ? 28 : 34} />
          <NomeDaMarca corpo={largo ? 25 : 30} />
        </View>
        {/* Quebrada na vírgula: solta na largura, ela partia em "com a lei de /
            cada um." No computador é o título da coluna, no tamanho do primeiro
            passo de "Como funciona" (DM Sans 700 30). */}
        <Text style={[estiloCapa.frase, largo && estiloCapa.fraseLarga]}>
          {'Os prazos da vida adulta,\ncom a lei de cada um.'}
        </Text>
      </View>

      <View style={[estiloCapa.acoes, largo && estiloCapa.acoesLargas]}>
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
        <Pressable accessibilityRole="button" style={[estiloCapa.link, largo && estiloCapa.linkLargo]} onPress={onComoFunciona}>
          <Text style={estiloCapa.linkTexto}>Como funciona</Text>
        </Pressable>
        <Text style={[estiloCapa.pe, largo && estiloCapa.peLargo]}>
          {'Sem conta. Tudo fica neste aparelho. '}
          <Text accessibilityRole="link" style={{ textDecorationLine: 'underline' }} onPress={() => Linking.openURL('https://acervodocs.com/privacidade')}>
            Privacidade
          </Text>
        </Text>
      </View>
    </>
  );

  // No computador o texto vem primeiro, à esquerda, e quem lê com leitor de
  // tela ouve a marca e os botões antes da descrição da imagem.
  if (largo) {
    return (
      <View style={[estiloCapa.container, estiloCapa.containerLargo]}>
        <View style={estiloCapa.colunaTexto}>
          <View style={estiloCapa.colunaDentro}>{texto}</View>
        </View>
        {imagem}
      </View>
    );
  }

  return (
    <View style={[estiloCapa.container, { paddingBottom: insets.bottom + 20 }]}>
      {imagem}
      {texto}
    </View>
  );
}

const estiloCapa = StyleSheet.create({
  // Em tela alta o que sobra se divide entre a imagem, a marca e os botões.
  container: { flex: 1, justifyContent: 'space-between', backgroundColor: cor.papel },
  imagem: { flex: 1, backgroundColor: cor.noClaro, overflow: 'hidden', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  estante: { backgroundColor: cor.tinta },
  cena: { flex: 1, margin: 24, alignItems: 'center', justifyContent: 'center' },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  marca: { alignItems: 'center', paddingTop: 20, paddingHorizontal: 24, gap: 6 },
  frase: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.tinta2, textAlign: 'center', maxWidth: 250 },
  // Entre 800 e 1177 px a capa fica na coluna de 760 (ColunaDaFaixa) e o botão
  // esticava nela toda; com até 400 px de conteúdo ele fica do tamanho de um
  // celular grande. No celular nada muda.
  acoes: { paddingHorizontal: 24, paddingTop: 18, gap: 10, width: '100%', maxWidth: 448, alignSelf: 'center' },
  // Duas colunas, de 1178 px pra cima (ver o comentário da Capa).
  containerLargo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', padding: 24, gap: 24 },
  colunaTexto: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  colunaDentro: { width: '100%', maxWidth: 400 },
  marcaLarga: { alignItems: 'flex-start', paddingTop: 0, paddingHorizontal: 0, gap: 28 },
  fraseLarga: { fontSize: 30, lineHeight: 36, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.5, textAlign: 'left', maxWidth: 400 },
  acoesLargas: { paddingHorizontal: 0, paddingTop: 32, maxWidth: 400, alignSelf: 'flex-start' },
  linkLargo: { alignItems: 'flex-start' },
  peLargo: { textAlign: 'left', marginTop: 4 },
  // Cantos de 12, os de todo botão do app (DESIGN.md seção 6). Até 21/12/2026
  // eram uma pílula (999), o único botão nesse formato, e o Começar do último
  // passo mudava de forma no lugar do Continuar (parte 111).
  botaoCheio: { minHeight: 52, borderRadius: raio.botao, backgroundColor: cor.no, alignItems: 'center', justifyContent: 'center' },
  botaoCheioApertado: { backgroundColor: cor.noEscuro },
  botaoCheioTexto: { color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 16 },
  botaoClaro: { minHeight: 52, borderRadius: raio.botao, backgroundColor: cor.fosco, alignItems: 'center', justifyContent: 'center' },
  botaoClaroTexto: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 16 },
  ultimo: { position: 'absolute', right: 14, top: -9, backgroundColor: cor.no, color: cor.papel, fontFamily: fonte.semiNegrito, fontSize: 11, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, overflow: 'hidden' },
  // 44 de toque no celular (auditoria de 21/12/2026, item 12; eram 36).
  link: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  linkTexto: { color: cor.tinta, fontFamily: fonte.semiNegrito, fontSize: 14 },
  pe: { fontSize: 12, lineHeight: 17, fontFamily: fonte.regular, color: cor.fraco, textAlign: 'center' },
});

// O painel do computador é quadrado, como a estante, e o texto fica no meio do que
// sobra. A coluna do texto tem pelo menos 448.
function painelLargo(largura: number, altura: number) {
  const lado = Math.min(altura - 48, largura - 448 - 72);
  return { flex: undefined, width: lado, height: lado, borderRadius: 28 };
}

export function OnboardingScreen({ onConcluir }: { onConcluir: () => void }) {
  const [naCapa, setNaCapa] = useState(true);
  return (
    <ColunaDaFaixa>
      {naCapa ? (
        <Capa onComecar={onConcluir} onComoFunciona={() => setNaCapa(false)} />
      ) : (
        <ComoFunciona onSair={() => setNaCapa(true)} onConcluir={onConcluir} />
      )}
    </ColunaDaFaixa>
  );
}

// Na primeira abertura vem da capa: a seta volta pra ela e o Começar abre o app. Dos Ajustes
// (`revendo`, parte 99), a seta e o "Entendi" voltam pra lá, porque a pessoa já começou.
export function ComoFunciona({ onSair, onConcluir, revendo = false }: { onSair: () => void; onConcluir: () => void; revendo?: boolean }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const largo = Platform.OS === 'web' && ehComputador(width);
  // Em tela estreita ou baixa a frase encolhe pra caber com o botão à vista.
  const letra = largo ? 34 : width < 350 || height < 640 ? 30 : 37;
  const frase = (
    <Text
      accessibilityRole="header"
      accessibilityLabel={FRASE_FALADA}
      style={[styles.frase, { fontSize: letra, lineHeight: Math.round(letra * 1.36), letterSpacing: -letra * 0.035 }]}
    >
      {FRASE.map((pedaco, i) =>
        i % 2 === 0 ? (
          pedaco
        ) : (
          <View key={pedaco} aria-hidden style={[styles.desenho, { width: letra * 1.56, height: letra * 1.22, borderRadius: letra * 0.4 }, Platform.OS === 'web' && NO_MEIO_DA_LINHA]}>
            <Desenho nome={pedaco as NomeDesenho} tamanho={Math.round(letra * 0.92)} corpo />
          </View>
        )
      )}
    </Text>
  );
  const pe = (
    <>
      <Text style={styles.rodapeTexto}>{semViuva(RODAPE)}</Text>
      <Pressable
        accessibilityRole="button"
        style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [estiloCapa.botaoCheio, styles.botao, (pressed || hovered) && estiloCapa.botaoCheioApertado]}
        onPress={onConcluir}
      >
        <Text style={estiloCapa.botaoCheioTexto}>{revendo ? 'Entendi' : 'Começar'}</Text>
      </Pressable>
    </>
  );
  const botaoVoltar = <BotaoVoltar aoVoltar={onSair} style={styles.voltar} />;

  // No computador segue o desenho da capa (parte 94): o texto na coluna e a cena no painel.
  if (largo) {
    return (
      <View style={[estiloCapa.container, estiloCapa.containerLargo]}>
        <View style={estiloCapa.colunaTexto}>
          <View style={estiloCapa.colunaDentro}>
            {botaoVoltar}
            <View style={styles.meioLargo}>{frase}</View>
            {pe}
          </View>
        </View>
        <View style={[estiloCapa.imagem, painelLargo(width, height)]}>
          <CenaQueCabe nome="celular" />
        </View>
      </View>
    );
  }
  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.conteudo, { paddingTop: 12 + insets.top, paddingBottom: 32 + insets.bottom }]}>
      {botaoVoltar}
      <View style={styles.meio}>{frase}</View>
      {pe}
    </ScrollView>
  );
}

// A pílula do desenho no meio da altura da linha; no app de loja ela senta na linha.
const NO_MEIO_DA_LINHA = { verticalAlign: 'middle', marginTop: -6 } as object;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { flexGrow: 1, paddingHorizontal: 24 },
  // O -18 alinha o traço da seta com o começo do texto.
  voltar: { alignSelf: 'flex-start', marginLeft: -18 },
  meio: { flexGrow: 1, justifyContent: 'center', paddingVertical: 20, maxWidth: 520 },
  meioLargo: { marginTop: 12, marginBottom: 28 },
  frase: { fontFamily: fonte.titulo, color: cor.tinta },
  desenho: { backgroundColor: cor.fosco, alignItems: 'center', justifyContent: 'center' },
  rodapeTexto: { fontSize: 15, lineHeight: 21, fontFamily: fonte.regular, color: cor.fraco, marginBottom: 20 },
  botao: { minHeight: 56, width: '100%', maxWidth: 448 },
});

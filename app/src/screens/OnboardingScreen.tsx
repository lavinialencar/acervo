import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Linking, Platform, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Cena } from '../components/Desenhos';
import { Estante } from '../components/Estante';
import { Simbolo } from '../components/Simbolo';
import { BotaoVoltar } from '../components/BotaoVoltar';
import { lerConfig } from '../db';
import { SYNC_NO_AR } from '../sync/clienteSync';
import { NomeCena } from '../components/cenasGeradas';
import { semViuva } from '../logic/texto';
import { ehComputador } from '../logic/computador';
import { ColunaDaFaixa } from '../components/ColunaDaFaixa';
import { botaoApertado, botaoPadrao, botaoPadraoTexto, cor, fonte, raio } from '../theme/tokens';

// Primeira abertura (mapa de navegação, 24/11/2026: "hoje cai direto numa
// Central vazia, sem explicar nada"). 3 passos, sem conta, sem permissão
// pedida aqui; só explica o que o app faz antes de mostrar a Central vazia.
// Desde 01/12/2026, a primeira entrada da camada "Cartões com Traço"
// (DESIGN.md seção 7, M5): desenho grande em cima, título em Rubik 600 30
// alinhado à esquerda, uma frase, os pontos de progresso, o botão de contorno
// e "Pular". A primeira tela usava o texto da tela final aprovada; desde
// 19/12/2026 (parte 97) a frase "Os prazos da vida adulta..." fica só na capa,
// e o primeiro passo começa pela ação, com a frase que já estava embaixo.
// Desde 24/12/2026 (parte 136, pedido dela com as referências de gente desenhada
// à mão: "tira muito a cara de IA") cada passo tem uma cena com alguém dentro,
// no lugar do objeto solto: marcando no celular, lendo a fonte, guardando na
// própria caixa.
const PASSOS: { titulo: string; texto: string; cena: NomeCena }[] = [
  {
    // "o que aconteceu." colado à mão (e sem semViuva, ver tituloDoPasso): no
    // celular a linha partia em "Marque o / que aconteceu."
    titulo: 'Marque o\u00A0que\u00A0aconteceu.',
    texto: 'O Acervo mostra o que fazer, até quando e onde está escrito.',
    cena: 'celular',
  },
  {
    titulo: 'Prazo com fonte, não achismo.',
    texto: 'Cada passo vem de lei, decreto ou site oficial, com data de conferência.',
    cena: 'leitura',
  },
  {
    titulo: 'Tudo fica neste aparelho.',
    texto: 'Nada vai pra nuvem por padrão. Sincronizar entre aparelhos vai ser opcional e pago.',
    cena: 'guardar',
  },
];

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
// usou outro aparelho e a privacidade no pé. Os 3 passos continuam em
// "Como funciona".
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
          <Text style={[estiloCapa.nome, largo && estiloCapa.nomeLargo]}>acervo</Text>
        </View>
        {/* Quebrada na vírgula: solta na largura, ela partia em "com a lei de /
            cada um." No computador é o título da coluna, no tamanho do primeiro
            passo de "Como funciona" (Rubik 600 30). */}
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
  nome: { fontSize: 30, lineHeight: 34, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.6 },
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
  nomeLargo: { fontSize: 25, lineHeight: 28, letterSpacing: -0.5 },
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

// Título que já vem com as palavras coladas à mão (espaço que não quebra) fica
// como está; o semViuva colaria também o espaço que sobrou e a palavra partiria
// no meio ("acontece / u.").
function tituloDoPasso(titulo: string): string {
  return titulo.includes('\u00A0') ? titulo : semViuva(titulo);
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

// Os 3 passos de "Como funciona". Na primeira abertura vêm da capa: a seta do
// primeiro passo volta pra capa, e Pular e Começar abrem o app. Desde
// 19/12/2026 (parte 99, pedido dela "põe o Como funciona nos Ajustes") eles
// também abrem dos Ajustes, pra quem pulou rever o que o Acervo faz
// (`revendo`): a seta do primeiro passo e o "Fechar" voltam pros Ajustes, e o
// último botão diz "Entendi", porque a pessoa já começou.
export function ComoFunciona({ onSair, onConcluir, revendo = false }: { onSair: () => void; onConcluir: () => void; revendo?: boolean }) {
  const insets = useSafeAreaInsets();
  const [passo, setPasso] = useState(0);
  const ultimo = passo === PASSOS.length - 1;
  const atual = PASSOS[passo];
  const { width, height } = useWindowDimensions();
  const largo = Platform.OS === 'web' && ehComputador(width);
  // No celular a cena mora numa caixa de altura fixa, encostada embaixo: as três
  // têm formatos diferentes, e assim o título não pula de lugar de um passo pro
  // outro. O texto e os botões ocupam uns 418 px: em tela baixa (iPhone SE com as
  // barras do navegador) a cena cede o lugar, e abaixo de 90 px ela sai.
  const alturaCena = Math.min(270, Math.round(height * 0.32), height - 418);
  const voltar = () => (passo === 0 ? onSair() : setPasso((p) => p - 1));
  // Seta de voltar no alto, a mesma do cabeçalho do resto do app (os passos
  // ficam fora da navegação): do primeiro passo volta pra capa (ou pros
  // Ajustes), dos outros pro anterior.
  const botaoVoltar = <BotaoVoltar aoVoltar={voltar} style={styles.voltar} />;

  // No computador "Como funciona" segue o desenho da capa (parte 94): texto e
  // botões na coluna de 400 px à esquerda, o desenho do passo no painel claro
  // à direita, no lugar da imagem. Antes o Continuar ia de ponta a ponta.
  if (largo) {
    return (
      <View style={[estiloCapa.container, estiloCapa.containerLargo]}>
        <View style={estiloCapa.colunaTexto}>
          <View style={estiloCapa.colunaDentro}>
            {botaoVoltar}
            <Text style={styles.titulo}>{tituloDoPasso(atual.titulo)}</Text>
            <Text style={[styles.texto, styles.textoLargo]}>{semViuva(atual.texto)}</Text>
            <View style={[styles.rodape, styles.rodapeLargo]}>{rodape()}</View>
          </View>
        </View>
        <View style={[estiloCapa.imagem, painelLargo(width, height)]}>
          <CenaQueCabe nome={atual.cena} />
        </View>
      </View>
    );
  }

  return (
    // A folga de cima e de baixo soma a área da câmera e da barra do sistema no
    // celular; no navegador ela é zero e nada muda.
    <View style={[styles.container, { paddingTop: 12 + insets.top, paddingBottom: 32 + insets.bottom }]}>
      {botaoVoltar}
      <View style={styles.conteudo}>
        {alturaCena >= 90 ? (
          <View style={[styles.desenho, { height: alturaCena }]}>
            <Cena nome={atual.cena} largura={Math.min(width - 48, 342)} altura={alturaCena} />
          </View>
        ) : null}
        <Text style={styles.titulo}>{tituloDoPasso(atual.titulo)}</Text>
        <Text style={styles.texto}>{semViuva(atual.texto)}</Text>
      </View>

      <View style={styles.rodape}>{rodape()}</View>
    </View>
  );

  function rodape() {
    return (
      <>
        <View style={styles.pontos} accessibilityRole="image" accessibilityLabel={`Tela ${passo + 1} de ${PASSOS.length}`}>
          {PASSOS.map((_, i) => (
            <View key={i} style={[styles.ponto, i === passo && styles.pontoAtivo]} />
          ))}
          <Text style={styles.pontosTexto}>{`${passo + 1} de ${PASSOS.length}`}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) =>
            ultimo
              ? [estiloCapa.botaoCheio, (pressed || hovered) && estiloCapa.botaoCheioApertado]
              : [styles.botao, (pressed || hovered) && botaoApertado]
          }
          onPress={() => (ultimo ? onConcluir() : setPasso((p) => p + 1))}
        >
          {/* O Começar do último passo é o mesmo botão cheio da capa (parte 97):
              mesmo rótulo e mesma ação, mesma cara. Continuar segue secundário. */}
          <Text style={ultimo ? estiloCapa.botaoCheioTexto : styles.botaoTexto}>{ultimo ? (revendo ? 'Entendi' : 'Começar') : 'Continuar'}</Text>
        </Pressable>
        {!ultimo ? (
          <Pressable accessibilityRole="button" style={styles.pular} onPress={onConcluir}>
            <Text style={styles.pularTexto}>{revendo ? 'Fechar' : 'Pular'}</Text>
          </Pressable>
        ) : (
          <View style={styles.pular} />
        )}
      </>
    );
  }
}

const styles = StyleSheet.create({
  // A seta de voltar (44 de altura) entra no alto: 12 + 44 dá os mesmos 56 de
  // antes. O -18 alinha o traço da seta com o começo do texto.
  container: { flex: 1, backgroundColor: cor.papel, paddingHorizontal: 24 },
  voltar: { alignSelf: 'flex-start', marginLeft: -18 },
  conteudo: { flex: 1, justifyContent: 'center', gap: 14 },
  desenho: { justifyContent: 'flex-end', marginBottom: 10 },
  titulo: { fontSize: 30, lineHeight: 33, fontFamily: fonte.titulo, color: cor.tinta, letterSpacing: -0.5 },
  texto: { fontSize: 16, lineHeight: 24, fontFamily: fonte.regular, color: cor.tinta2, maxWidth: 340 },
  rodape: { gap: 12 },
  pontos: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  pontosTexto: { marginLeft: 4, fontSize: 13, lineHeight: 16, fontFamily: fonte.regular, color: cor.fraco },
  ponto: { width: 6, height: 6, borderRadius: 3, backgroundColor: cor.linha },
  pontoAtivo: { width: 18, backgroundColor: cor.no },
  // Mesma altura do Começar do último passo: com 48 o texto subia 2 px ali.
  botao: { ...botaoPadrao, minHeight: 52 },
  botaoTexto: botaoPadraoTexto,
  pular: { alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  pularTexto: { color: cor.fraco, fontFamily: fonte.semiNegrito, fontSize: 14 },
  // Computador (ver o comentário de "Como funciona").
  textoLargo: { marginTop: 14 },
  rodapeLargo: { marginTop: 32, maxWidth: 400 },
});

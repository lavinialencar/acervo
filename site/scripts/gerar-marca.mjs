// Gera os arquivos de marca da identidade V2 a partir de src/lib/marca.ts (o mesmo desenho do
// site): ícones do site e do app, favicon, peças da loja e a imagem padrão de compartilhar.
// Rodar de dentro de site/: node scripts/gerar-marca.mjs
import sharp from "sharp";
import { writeFileSync, mkdirSync } from "node:fs";
import { simboloConteudo, iconeConteudo, nomeEmCurva, larguraNome, RUBIK, TITULO, textoEmCurva, larguraTexto, carregarFonte, TINTA, NO } from "../src/lib/marca.ts";
import { desenhoSvg } from "../src/data/desenhos.ts";
import { CENAS } from "../src/data/cenas.ts";


const PROD = "../docs/design/producao", PUB = "public", APP = "../app/assets";
mkdirSync(PROD, { recursive: true });
const png = (svg, arq, w, h = w) => sharp(Buffer.from(svg)).resize(w, h).png({ compressionLevel: 9 }).toFile(arq);
const svgDe = (conteudo, w, h, fundo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${fundo ? `<rect width="${w}" height="${h}" fill="${fundo}"/>` : ""}${conteudo}</svg>`;
const noQuadro = (conteudo, lado, x = 0, y = 0) => `<svg x="${x}" y="${y}" width="${lado}" height="${lado}" viewBox="0 0 400 400">${conteudo}</svg>`;

// 1. símbolo: grande (contorno 20) e pequeno (contorno 34, pra 32 px e menos)
const simbolo = (px) => `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">${simboloConteudo(px)}</svg>`;
writeFileSync(`${PROD}/simbolo-acervo.svg`, simbolo(400));
writeFileSync(`${PROD}/simbolo-acervo-pequeno.svg`, simbolo(32));
// favicon que acompanha o tema (19/12/2026, DECISOES parte 95, pedido dela "ajustar o favicon de acordo com o tema do
// navegador"): no tema escuro o contorno e a letra viram #F4F4F6 e o ponto #8C9AEC (6,1:1 sobre a aba escura #202124;
// o #4051B5 dava 2,4:1). O Safari ignora a regra e mostra o desenho claro, como antes. Site e app usam o mesmo arquivo;
// o símbolo fixo, sem tema, fica em simbolo.svg pra quando entra como imagem numa página clara.
const ESCURO = { tinta: "#F4F4F6", no: "#8C9AEC" };
const favicon = simbolo(32)
  .replace('viewBox="0 0 400 400">', `viewBox="0 0 400 400"><style>.t{fill:${TINTA}}.c{stroke:${TINTA}}.p{fill:${NO}}@media (prefers-color-scheme:dark){.t{fill:${ESCURO.tinta}}.c{stroke:${ESCURO.tinta}}.p{fill:${ESCURO.no}}}</style>`)
  .replace(`fill="none" stroke="${TINTA}"`, 'class="c" fill="none"')
  .replace(`Z" fill="${TINTA}"/>`, 'Z" class="t"/>')
  .replace(`r="26" fill="${NO}"/>`, 'r="26" class="p"/>');
writeFileSync(`${PUB}/favicon.svg`, favicon);
writeFileSync(`../app/public/favicon.svg`, favicon);
writeFileSync(`${PUB}/simbolo.svg`, simbolo(32));

// 2. assinatura: símbolo à esquerda e o nome em minúscula
const tamNome = 348, xNome = 500, xh = (RUBIK.tables.os2.sxHeight / RUBIK.unitsPerEm) * tamNome;
const W = Math.ceil(xNome + larguraNome(tamNome) + 20);
writeFileSync(`${PROD}/marca-acervo.svg`, svgDe(`${noQuadro(simboloConteudo(400), 400)}<path d="${nomeEmCurva(xNome, 200 + xh / 2, tamNome)}" fill="${TINTA}"/>`, W, 400));

// 3. ícone: só a letra e o ponto, a máscara do ícone faz o papel do bloco
const icone = (lado, fundo, escala = 1) => {
  const l = lado * escala, o = (lado - l) / 2;
  return svgDe(noQuadro(iconeConteudo(), l, o, o), lado, lado, fundo);
};
writeFileSync(`${PROD}/icone-app.svg`, icone(1024, "#FFFFFF"));
await png(icone(1024, "#FFFFFF"), `${PROD}/icone-app-1024.png`, 1024);
await png(icone(1024, "#FFFFFF"), `${PROD}/icone-play-512.png`, 512);
await png(icone(1024, "#FFFFFF"), `${APP}/icon.png`, 1024);
await png(icone(1024, "#FFFFFF"), `${PUB}/icone-512.png`, 512);
await png(icone(1024, "#FFFFFF"), `${PUB}/apple-touch-icon.png`, 180);
// Android adaptativo: o desenho fica dentro da zona segura (66% do centro)
const frente = icone(1024, null, 0.62), fundo = svgDe("", 1024, 1024, "#FFFFFF");
writeFileSync(`${PROD}/icone-adaptive-foreground.svg`, frente);
writeFileSync(`${PROD}/icone-adaptive-background.svg`, fundo);
await png(frente, `${PROD}/icone-adaptive-foreground.png`, 512);
await png(fundo, `${PROD}/icone-adaptive-background.png`, 512);
await png(frente, `${APP}/adaptive-icon-foreground.png`, 512);
await png(fundo, `${APP}/adaptive-icon-background.png`, 512);

// 4. peça da loja (1024 por 500)
const INTER = carregarFonte("@fontsource/inter", "inter-latin-400-normal.woff");
// a frase da home em dois tons: "em ordem." no azul da marca (DECISOES.md parte 142)
const doisTons = (x, y, tam) => {
  const a = "adulta, ", l = larguraTexto(TITULO, a, tam, -0.02);
  return `<path d="${textoEmCurva(TITULO, a, x, y, tam, -0.02)}" fill="${TINTA}"/><path d="${textoEmCurva(TITULO, "em ordem.", x + l, y, tam, -0.02)}" fill="${NO}"/>`;
};
const peca = svgDe(
  `${noQuadro(simboloConteudo(56), 56, 88, 84)}<path d="${nomeEmCurva(160, 124, 40)}" fill="${TINTA}"/>` +
  `<path d="${textoEmCurva(TITULO, "A papelada da vida", 88, 262, 64, -0.02)}" fill="${TINTA}"/>` +
  doisTons(88, 334, 64) +
  `<path d="${textoEmCurva(INTER, "Guias grátis, com prazo e fonte oficial.", 88, 404, 24)}" fill="#5B5F68"/>` +
  `<rect x="676" y="84" width="260" height="332" rx="28" fill="#F4F4F6"/>` +
  `<svg x="696" y="140" width="220" height="220" viewBox="0 0 400 400">${desenhoSvg("calendario")[1]}</svg>`,
  1024, 500, "#FFFFFF");
await png(peca, `${PROD}/feature-graphic-play.png`, 1024, 500);
await png(peca, `${PUB}/og.png`, 1024, 500);

// 5. imagem padrão de compartilhar do site (1200 por 630): a peça 15 do lançamento, com a cena do topo da home no lugar
// do calendário (24/12/2026, DECISOES parte 136). Quem abre o link encontra a mesma pessoa que viu no WhatsApp.
const { caixa, papel, tinta, cor, folhas } = CENAS.papelada;
const caminhos = (l) => l.map((d) => `<path d="${d}"/>`).join("");
const og = svgDe(
  `<rect x="24" y="24" width="1152" height="582" rx="64" fill="#C0CEF9"/>` +
  `${noQuadro(simboloConteudo(38), 38, 88, 81)}<path d="${nomeEmCurva(140, 111, 34)}" fill="${TINTA}"/>` +
  `<path d="${textoEmCurva(TITULO, "A papelada da vida", 88, 460, 68, -0.02)}" fill="${TINTA}"/>` +
  doisTons(88, 531, 68) +
  `<rect x="740" y="104" width="384" height="384" rx="48" fill="#FFFFFF"/>` +
  `<svg x="762" y="156" width="340" height="280" viewBox="0 0 ${caixa[0]} ${caixa[1]}" fill-rule="evenodd"><g fill="#FFFFFF">${caminhos(papel)}</g><g fill="${NO}">${caminhos(cor)}</g><g fill="${TINTA}">${caminhos(tinta)}${folhas.map(([a, b]) => `<path fill="#FFFFFF" d="${a}"/><path d="${b}"/>`).join("")}</g></svg>`,
  1200, 630, "#FFFFFF");
await png(og, `${PUB}/og-site.png`, 1200, 630);
console.log("marca gerada");

// Imagem de compartilhamento (1200x630) de cada guia: é o que aparece quando alguém manda o
// link no WhatsApp, no Facebook ou no X. Identidade V2: título em DM Sans 700, rótulos em Inter,
// símbolo "a." no bloco. O texto vira desenho vetorial com a fonte de verdade (opentype.js
// lendo o .woff do @fontsource), então sai igual em qualquer máquina. O sharp faz o PNG.
import opentype from "opentype.js";
import sharp from "sharp";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import type { GuiaSite } from "../data/tipos";
import type { Novidade } from "../data/novidades";
import { rotNovidade } from "./novidade";
import { dataBR, rotuloPrazo } from "../data/tipos";
import { ARTE_DO_TEMA } from "../data/arteDosBlocos";
import { CENAS } from "../data/cenas";
import { desenhos } from "../data/desenhos";
import { corpoBranco, tracoSvg } from "../data/icones";
import tokens from "../../../design/tokens.json";
import { TITULO, simboloConteudo, nomeEmCurva } from "./marca";

const req = createRequire(import.meta.url);
const carregar = (peso: number) => {
  const arq = req.resolve(`@fontsource/inter/files/inter-latin-${peso}-normal.woff`);
  const b = readFileSync(arq);
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const F700 = carregar(700), F600 = carregar(600);

const TINTA = "#15171C", FRACO = "#5B5F68";

function texto(fonte: opentype.Font, s: string, x: number, y: number, tam: number, cor: string, espaco = 0) {
  // letter-spacing negativo como no site (-0.035em no título)
  let cx = x, d = "";
  const glifos = fonte.stringToGlyphs(s);
  glifos.forEach((gl, i) => {
    d += gl.getPath(cx, y, tam).toPathData(2);
    cx += (gl.advanceWidth! / fonte.unitsPerEm) * tam + espaco * tam;
    if (i < glifos.length - 1) cx += (fonte.getKerningValue(gl, glifos[i + 1]) / fonte.unitsPerEm) * tam;
  });
  return `<path d="${d}" fill="${cor}"/>`;
}
const largura = (fonte: opentype.Font, s: string, tam: number, espaco = 0) =>
  fonte.getAdvanceWidth(s, tam) + espaco * tam * s.length;

function quebrar(fonte: opentype.Font, s: string, tam: number, max: number, espaco: number) {
  const linhas: string[] = [];
  let atual = "";
  for (const p of s.split(" ")) {
    const tenta = atual ? `${atual} ${p}` : p;
    if (largura(fonte, tenta, tam, espaco) > max && atual) { linhas.push(atual); atual = p; } else atual = tenta;
  }
  if (atual) linhas.push(atual);
  // equilibra: procura a menor largura que mantém o mesmo número de linhas (sem palavra órfã)
  let lo = 0, hi = max, melhor = linhas;
  while (hi - lo > 4) {
    const meio = (lo + hi) / 2, t: string[] = [];
    let a = "";
    for (const p of s.split(" ")) {
      const tenta = a ? `${a} ${p}` : p;
      if (largura(fonte, tenta, tam, espaco) > meio && a) { t.push(a); a = p; } else a = tenta;
    }
    if (a) t.push(a);
    if (t.length <= linhas.length && t.every((l) => largura(fonte, l, tam, espaco) <= max)) { melhor = t; hi = meio; } else lo = meio;
  }
  return melhor;
}

// Nenhuma palavra sozinha na última linha: as duas últimas andam juntas quando cabem.
function semOrfa(fonte: opentype.Font, s: string, tam: number, max: number, espaco: number) {
  const linhas = quebrar(fonte, s, tam, max, espaco);
  if (linhas.length < 2 || linhas[linhas.length - 1].includes(" ")) return linhas;
  const juntas = quebrar(fonte, s.replace(/ (\S+)$/, "\u00a0$1"), tam, max, espaco).map((l) => l.replace("\u00a0", " "));
  return juntas.length === linhas.length ? juntas : linhas;
}

// símbolo de 40 px e o nome em minúscula, no canto de cima
const marcaEm = (cor: string) => `<svg x="72" y="56" width="40" height="40" viewBox="0 0 400 400">${simboloConteudo(40).replaceAll(TINTA, cor)}</svg><path d="${nomeEmCurva(124, 88, 30)}" fill="${cor}"/>`;
const marca = marcaEm(TINTA);

// O prazo da imagem é um só e sai da linha do tempo do guia, com o texto e o tipo de lá (proposta 32, DECISOES.md parte
// 164). A regra: o primeiro marco que diz um tempo ("15 dias", "até 90 dias"); na falta, o primeiro com data ("até 31 de
// maio"). Marco que é só uma etapa, ou "antes" de alguma coisa, não serve. Sem linha do tempo, a imagem sai sem prazo.
type Marco = NonNullable<GuiaSite["linha"]>["marcos"][number];
const TEMPO = /^(até )?\d+ (horas?|dias?|semanas?|mês|meses|anos?)( |$)(?!antes)/i;
const DATA = /^(até |todo dia )?\d+(º)?(\/| de |$)/i;
// Onde a regra escolheria um prazo que confunde quem só vê a imagem, o marco certo vai pelo nome. `null`: nenhum serve.
const ESCOLHIDO: Record<string, string | null> = {
  "abono-salarial-pis-quem-tem-direito": "Começa o pagamento, pelos nascidos em janeiro",
  "fim-da-escala-6x1-o-que-muda": "Jornada de até 40 horas por semana",
  "inventario-extrajudicial": "Abrir o inventário",
  "golpe-do-pix-o-que-fazer": "Limite pra contestar a transação no MED",
  "seguro-desemprego-quem-tem-direito": "Último dia: trabalhador com carteira",
  "direitos-da-gestante-e-pre-natal": "Fim da licença-maternidade",
  "casamento-civil-documentos": "Fim da validade do certificado de habilitação",
  "salario-maternidade-quem-tem-direito": "Último prazo pra pedir no INSS, pela norma do INSS",
  "revisao-da-aposentadoria-prazo": "Fim do prazo pra pedir a revisão do benefício concedido",
  "ferias-clt-regras-e-prazos": "Fim do prazo pra empresa dar as férias; depois, pagamento em dobro",
  "cadastro-unico-como-fazer": "Fim do prazo máximo pra atualizar",
  "nova-carteira-de-identidade-cin": "Vence, se você tinha de doze a cinquenta e nove anos",
  "alistamento-militar-prazo": "Fim do prazo do alistamento sem multa",
  "declaracao-anual-do-mei-dasn-simei": "Entregar a DASN-Simei com os dados do ano anterior",
  "bolsa-familia-quem-tem-direito": null,
  "bpc-loas-quem-tem-direito": null,
  "lista-de-material-escolar-e-matricula": null,
};
export function marcoDaImagem(g: GuiaSite): Marco | null {
  const marcos = (g.linha?.marcos ?? []).filter((m) => m.tipoPrazo !== "sem_prazo");
  if (g.slug in ESCOLHIDO) {
    const nome = ESCOLHIDO[g.slug];
    const m = nome === null ? null : marcos.find((x) => x.titulo === nome);
    if (m === undefined) throw new Error(`imagem de compartilhar: ${g.slug} não tem mais o marco "${nome}"`);
    return m;
  }
  return marcos.find((m) => TEMPO.test(m.quando)) ?? marcos.find((m) => DATA.test(m.quando)) ?? null;
}

// A cor do assunto de fundo, com gente ou com o objeto do guia, igual aos blocos do site. Luto: cinza, com a flor.
const cam = (l: string[]) => l.map((d) => `<path d="${d}"/>`).join("");
function arteDoGuia(g: GuiaSite, W: number, H: number): string {
  const arte = ARTE_DO_TEMA[g.categoria];
  if (arte && "cena" in arte) {
    const { caixa: [cw, ch], papel = [], tinta, cor } = CENAS[arte.cena];
    const e = Math.min(430 / cw, 440 / ch), w = cw * e, h = ch * e;
    return `<svg x="${W - 40 - w}" y="${H - h + 4 * e}" width="${w}" height="${h}" viewBox="0 0 ${cw} ${ch}" fill-rule="evenodd"><g fill="#fff">${cam(papel)}</g><g fill="${arte.pintura}">${cam(cor)}</g><g fill="${TINTA}">${cam(tinta)}</g></svg>`;
  }
  const luto = g.categoria === "perda-e-luto";
  const traco = luto ? "flor" : (desenhos[g.desenho] ?? desenhos.documento)[0];
  const tam = luto ? 300 : 350;
  return `<svg x="${W - 64 - tam}" y="${(H - tam) / 2 + 20}" width="${tam}" height="${tam}" viewBox="0 0 24 24">${corpoBranco(traco)}${tracoSvg(traco, TINTA, arte?.pintura ?? tokens.cor.no.valor)}</svg>`;
}

export async function gerarOg(g: GuiaSite): Promise<Buffer> {
  const W = 1200, H = 630, X = 72, MAXT = 640;
  const nomeDaCor = (tokens.tema as Record<string, string>)[g.categoria] ?? "bloco-lilas-claro";
  const fundo = (tokens.cor as unknown as Record<string, { valor: string }>)[nomeDaCor].valor;
  const claro = ["no", "no-escuro", "bloco-noite"].includes(nomeDaCor);
  const cor = claro ? "#FFFFFF" : TINTA;
  let tam = 64, linhas = semOrfa(TITULO, g.pergunta, tam, MAXT, -0.025);
  while (linhas.length > 3 && tam > 46) { tam -= 3; linhas = semOrfa(TITULO, g.pergunta, tam, MAXT, -0.025); }
  // "Como / fazer testamento": encolhe até caber numa linha, em vez de deixar uma palavra sozinha.
  if (linhas.length === 2 && !linhas[0].includes(" ")) for (let t = tam; t >= 54; t -= 2) if (quebrar(TITULO, g.pergunta, t, MAXT, -0.025).length === 1) { tam = t; linhas = [g.pergunta]; break; }
  const alt = tam * 1.05, topoT = 136 + tam;
  const titulo = linhas.map((l, i) => texto(TITULO, l, X, topoT + i * alt, tam, cor, -0.025)).join("");

  const m = marcoDaImagem(g);
  let pe: string;
  if (m) {
    // "120 dias da licença, Fim da licença-maternidade" diz a mesma coisa duas vezes: fica "120 dias".
    const curto = m.quando.replace(/^(.*?\d+ (?:dias?|meses|anos?)(?: úteis)?) d[ao]s? (\S+)$/i, (tudo, tempo, palavra) => (m.titulo.toLowerCase().includes(palavra.toLowerCase()) ? tempo : tudo));
    const quando = curto[0].toUpperCase() + curto.slice(1), tipo = rotuloPrazo[m.tipoPrazo];
    const LARG = 660, DENTRO = LARG - 56;
    let tq = 56;
    while (largura(TITULO, quando, tq, -0.03) > DENTRO * 0.5 && tq > 38) tq -= 2;
    const wq = largura(TITULO, quando, tq, -0.03), resto = DENTRO - wq - 26;
    const lo = semOrfa(F600, m.titulo, 23, resto, 0);
    const wo = Math.max(...lo.map((l) => largura(F600, l, 23)), largura(F700, tipo, 19) + 28);
    const altura = 30 + lo.length * 30 + 12 + 36 + 24, y = H - 52 - altura, meio = y + altura / 2;
    const xo = X + 28 + wq + 26;
    pe = `<rect x="${X}" y="${y}" width="${Math.round(28 + wq + 26 + wo + 30)}" height="${altura}" rx="28" fill="#fff"/>`
      + texto(TITULO, quando, X + 28, meio + tq * 0.35, tq, TINTA, -0.03)
      + lo.map((l, i) => texto(F600, l, xo, y + 30 + 21 + i * 30, 23, TINTA)).join("")
      + `<rect x="${xo}" y="${y + 30 + lo.length * 30 + 10}" width="${Math.round(largura(F700, tipo, 19) + 28)}" height="36" rx="18" fill="#F4F4F6"/>`
      + texto(F700, tipo, xo + 14, y + 30 + lo.length * 30 + 35, 19, TINTA);
  } else {
    const n = g.secoes.reduce((a, s) => a + s.passos.length, 0);
    pe = texto(F600, `${n} passos, cada um com a fonte oficial`, X, H - 60, 27, cor);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${fundo}"/>
  ${arteDoGuia(g, W, H)}
  ${marcaEm(cor)}
  ${titulo}
  ${pe}
</svg>`;
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

// Imagem de compartilhamento de uma mudança do "O que mudou" (04/12/2026): o símbolo em cima, o tipo num selo,
// o título em DM Sans até 3 linhas na largura toda e, embaixo, a data. Sem desenho: o assunto é o título.
// o rótulo vem do mesmo lugar da lista e do post (rotNovidade); aqui só as cores do selo
const corTipo: Record<Novidade["tipo"], [string, string]> = {
  correcao: ["#F4F4F6", TINTA],
  prazo: ["#FBF1DE", "#8A5A0B"],
  novo: ["#ECEEF8", "#2D3980"],
};
export async function gerarOgNovidade(n: Novidade): Promise<Buffer> {
  const W = 1200, H = 630, X = 72, MAXT = W - 2 * X;
  const rot = rotNovidade[n.tipo], [fundo, cor] = corTipo[n.tipo];
  const ws = largura(F700, rot, 24);
  const selo = `<rect x="${X}" y="150" width="${Math.round(ws + 32)}" height="44" rx="8" fill="${fundo}"/>` + texto(F700, rot, X + 16, 180, 24, cor);
  let tam = 66, linhas = quebrar(TITULO, n.titulo, tam, MAXT, -0.02);
  while (linhas.length > 3 && tam > 40) { tam -= 4; linhas = quebrar(TITULO, n.titulo, tam, MAXT, -0.02); }
  const alt = tam * 1.08, topoT = 194 + 36 + tam;
  const titulo = linhas.map((l, i) => texto(TITULO, l, X, topoT + i * alt, tam, TINTA, -0.02)).join("");
  const pe = texto(F600, `O que mudou nos guias do Acervo, em ${dataBR(n.data)}.`, X, H - 48, 22, FRACO);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#fff"/>
  ${marca}
  ${selo}
  ${titulo}
  <path d="M${X} ${H - 96}H${W - X}" stroke="#E4E4E8" stroke-width="2"/>
  ${pe}
</svg>`;
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

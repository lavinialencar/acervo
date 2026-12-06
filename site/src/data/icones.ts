// Ícones de tema dos cartões de guia (Todos os guias e /categoria): um objeto do dia a dia por tema, traço à mão
// pequeno numa grade de 48, tinta e um nó colorido. Escolha dela em 05/12/2026 ("Tudo no recomendado", prancha
// https://claude.ai/artifact/6gH9p17nCui83pzqBNvmoQ, ícones 21 a 38), DECISOES.md parte 69, DESIGN.md seções 7 e 8.
// Traço à mão igual ao resto do site (correção dela de 05/12/2026: "no estilo de desenhado a mao igual todo o site",
// DECISOES.md parte 70): o filtro `seco-fino`, o mesmo do marcador numerado, com tremida e grão; traço de 2,7 e 1,9
// (era 2,1 e 1,45, só com uma tremida leve, e lia como linha limpa) pra o grão não comer a linha a 44 px.
// O nó é azul; verde em Documentos (documento conferido) e âmbar em Golpe e Acidente (evento que pede atenção).
// Nenhum ícone repete o desenho de categoria (data/categorias.ts): a chave de Moradia é o objeto inteiro, na Casa ela
// é só um detalhe da porta.
const TINTA = "#15171C";
const COR = { no: "#4051B5", verde: "#1F9D6C", ambar: "#E2A33B" };
const G = (d: string, w = 2.7) =>
  `<g filter="url(#seco-fino)" fill="none" stroke="${TINTA}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
const F = (d: string) => G(d, 1.9); // traço fino: linha de texto e detalhe
const no = (cx: number, cy: number, r = 2.6, cor = COR.no) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cor}"/>`;
const ponto = (cx: number, cy: number, r = 1.3) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${TINTA}"/>`;

// orelha do ursinho: só o arco do círculo da orelha que fica do lado de fora da cabeça
function arcoFora(oc: [number, number], or_: number, hc: [number, number], hr: number) {
  const [x1, y1] = oc, [x2, y2] = hc;
  const d = Math.hypot(x2 - x1, y2 - y1);
  const a = (or_ * or_ - hr * hr + d * d) / (2 * d);
  const h = Math.sqrt(or_ * or_ - a * a);
  const xm = x1 + (a * (x2 - x1)) / d, ym = y1 + (a * (y2 - y1)) / d;
  const p1 = [xm + (h * (y2 - y1)) / d, ym - (h * (x2 - x1)) / d];
  const p2 = [xm - (h * (y2 - y1)) / d, ym + (h * (x2 - x1)) / d];
  const f = (n: number) => n.toFixed(2);
  return `<path d="M${f(p1[0])} ${f(p1[1])}A${or_} ${or_} 0 1 0 ${f(p2[0])} ${f(p2[1])}"/>`;
}

const BOLETO_BARRAS: [number, number][] = [[10.6, 1.4], [13.2, 2.6], [16.4, 1.4], [18.8, 1.4], [21.8, 2.6], [25.2, 1.4], [27.8, 2.6], [31.2, 1.4], [33.6, 1.4], [36.6, 2.6]];
const TECLAS = [17.6, 24, 30.4].flatMap((x) => [23.6, 29.4, 35.2].map((y) => [x, y] as const)).filter(([x, y]) => !(x === 30.4 && y === 35.2));

export const icones = {
  bebe: { tema: "Bebê e gravidez", objeto: "mamadeira",
    svg: G(`<path d="M20.6 11.2c0-4.2 1.5-7.2 3.4-7.2s3.4 3 3.4 7.2"/><rect x="16.4" y="11.2" width="15.2" height="4.6" rx="1.4"/><path d="M17.6 15.8h12.8v22.4c0 3.2-2.1 5.4-5.2 5.4h-2.4c-3.1 0-5.2-2.2-5.2-5.4z"/>`) +
      F(`<path d="M21.4 23.2h3.6M21.4 28.6h3.6M21.4 34h3.6"/>`) + no(27.4, 37.8, 2.4) },
  filhos: { tema: "Filhos", objeto: "ursinho",
    svg: G(`<circle cx="24" cy="27.5" r="13"/>` + arcoFora([13.2, 15.4], 5.2, [24, 27.5], 13) + arcoFora([34.8, 15.4], 5.2, [24, 27.5], 13)) +
      F(`<ellipse cx="24" cy="32.6" rx="5.6" ry="4.2"/>`) + ponto(19.4, 24.6) + ponto(28.6, 24.6) + no(24, 31.2, 2.1) },
  casamento: { tema: "Casamento e divórcio", objeto: "alianças",
    svg: G(`<circle cx="18.6" cy="28.4" r="10.2"/><circle cx="29.6" cy="24.2" r="10.2"/>`) + no(29.6, 13.6, 2.7) },
  beneficio: { tema: "Benefício do governo", objeto: "moedas",
    svg: G(`<ellipse cx="19" cy="22.6" rx="11" ry="3.8"/><path d="M8 22.6v13.6c0 2.1 4.9 3.8 11 3.8s11-1.7 11-3.8V22.6"/><circle cx="35.4" cy="15.4" r="7.4"/>`) +
      F(`<path d="M8 27.2c0 2.1 4.9 3.8 11 3.8s11-1.7 11-3.8M8 31.8c0 2.1 4.9 3.8 11 3.8s11-1.7 11-3.8"/>`) + no(35.4, 15.4, 2.5) },
  justica: { tema: "Justiça", objeto: "martelo de juiz",
    svg: G(`<g transform="rotate(-45 19.5 17.5)"><rect x="10.5" y="13" width="18" height="9" rx="2.6"/></g><path d="M22.8 20.8L38 36"/><rect x="5.5" y="37.2" width="19" height="5" rx="1.6"/>`) +
      F(`<g transform="rotate(-45 19.5 17.5)"><path d="M14.6 13v9M24.4 13v9"/></g>`) + no(15, 34.6, 2.2) },
  luto: { tema: "Morte e herança", objeto: "vela",
    svg: G(`<rect x="18.4" y="20.4" width="11.2" height="20.8" rx="1.6"/><path d="M24 20.4v-3"/><path d="M24 3.8c3.2 4 5 6.6 5 9.4 0 2.8-2.2 4.6-5 4.6s-5-1.8-5-4.6c0-2.8 1.8-5.4 5-9.4z"/><path d="M12.4 41.6h23.2"/>`) +
      F(`<path d="M18.4 25.6c1.6 0 1.8 3.2 3.6 3.2"/>`) + no(24, 13.4, 2) },
  moradia: { tema: "Moradia", objeto: "chave",
    svg: G(`<circle cx="14" cy="24" r="8.2"/><path d="M22.2 24h20.6"/><path d="M35.4 24v5.8M40.8 24v4.2"/>`) + no(14, 24, 2.6) },
  contas: { tema: "Contas e dívidas", objeto: "boleto",
    svg: G(`<rect x="5.6" y="10.4" width="36.8" height="27.2" rx="2.4"/>`) + F(`<path d="M10.4 16.4h15M10.4 20.6h9.6"/>`) +
      `<g filter="url(#seco-fino)" stroke="${TINTA}" stroke-linecap="butt">` +
      BOLETO_BARRAS.map(([x, w]) => `<path d="M${x} 25.6v7" stroke-width="${w}"/>`).join("") + `</g>` + no(37.2, 16.6, 2.4) },
  emprego: { tema: "Emprego", objeto: "carteira de trabalho",
    svg: G(`<rect x="11" y="5" width="26.4" height="38" rx="2.6"/>`) +
      F(`<path d="M15.4 5v38"/><circle cx="26.6" cy="17.6" r="5.4"/><path d="M20.6 30h12.2M20.6 34.6h8.4"/>`) + no(26.6, 17.6, 2.3) },
  dinheiro: { tema: "Dinheiro do trabalhador", objeto: "cofrinho",
    svg: G(`<path d="M35.4 24.6c-1.4-6.4-7-10-13.8-10C14 14.6 8.4 19.8 8.4 26.6c0 4 1.9 7.4 5 9.6V41h5v-2.8c1.3.3 2.7.4 4.2.4 1.4 0 2.8-.1 4.1-.4V41h5v-4.8c1.5-1.1 2.7-2.5 3.5-4.1h3.2v-7.5z"/><path d="M14.6 16.4l1.4-5.4 4.6 3.2"/>`) +
      F(`<path d="M19.6 19.6h6.4"/>`) + ponto(30.2, 23) + no(22.8, 8.4, 2.5) },
  inss: { tema: "INSS e aposentadoria", objeto: "cadeira de balanço",
    svg: G(`<path d="M13.6 6.4l4 23.6h15.6"/><path d="M16.2 20.6h14.2v9.4"/><path d="M18.6 30l-.8 7.8M31.8 30l.8 7.8"/><path d="M9.6 36.4c8.4 6.2 22.6 6.2 31.4-.8"/>`) + no(24.6, 27.4, 2.2) },
  imposto: { tema: "Imposto e MEI", objeto: "calculadora",
    svg: G(`<rect x="11.6" y="5.4" width="24.8" height="37.2" rx="3"/>`) + F(`<rect x="16" y="10" width="16" height="7.4" rx="1.2"/>`) +
      TECLAS.map(([x, y]) => ponto(x, y, 1.45)).join("") + no(30.4, 35.2, 2.2) },
  documentos: { tema: "Documentos", objeto: "identidade com digital",
    svg: G(`<rect x="4.8" y="11" width="38.4" height="26" rx="3"/>`) +
      F(`<path d="M12.4 29.6c-1.4-1.6-2-3.4-2-5.6 0-3.6 2.8-6.4 6.4-6.4s6.4 2.8 6.4 6.4c0 2.6-.8 4.8-2.2 6.6"/><path d="M14.2 30.6c-.7-1.6-1.1-3.6-1.1-6 0-2.1 1.6-3.7 3.7-3.7s3.7 1.6 3.7 3.7c0 2.4-.5 4.6-1.4 6.6"/><path d="M16.8 24v7"/><path d="M27.4 19.6h11M27.4 24h8M27.4 28.4h10"/>`) +
      no(37.6, 32.4, 2.3, COR.verde) },
  golpe: { tema: "Golpe", objeto: "celular com alerta",
    svg: G(`<rect x="14" y="4.6" width="20" height="38.8" rx="4"/><path d="M24 15.6v10.6"/>`) + F(`<path d="M21.2 8.8h5.6"/>`) + no(24, 31.6, 2.5, COR.ambar) },
  saude: { tema: "Saúde", objeto: "estetoscópio",
    svg: G(`<path d="M12.6 6.4v10.2c0 6.6 3.6 10.8 8.2 10.8s8.2-4.2 8.2-10.8V6.4"/><path d="M20.8 27.4v4.4c0 5.2 3.6 8.6 8.6 8.6 4.6 0 8.2-3.2 8.2-8.2v-2.6"/><circle cx="37.6" cy="25.2" r="4.4"/>`) +
      F(`<path d="M10.6 6.2h4M27 6.2h4"/>`) + no(37.6, 25.2, 1.9) },
  dirigir: { tema: "Dirigir", objeto: "volante",
    svg: G(`<circle cx="24" cy="24" r="17.4"/><path d="M24 29.6v11.6M18.8 22.6L7 20.4M29.2 22.6L41 20.4"/>`) + F(`<circle cx="24" cy="24" r="5.4"/>`) + no(24, 24, 2.5) },
  acidente: { tema: "Acidente", objeto: "triângulo de sinalização",
    svg: G(`<path d="M24 5.6L42.4 37.6H5.6z"/><path d="M17.6 37.6l-3.4 5M30.4 37.6l3.4 5"/>`) + F(`<path d="M24 16.4l9.6 16.6H14.4z"/>`) + no(24, 27.4, 2.3, COR.ambar) },
  compras: { tema: "Compras e serviços", objeto: "sacola",
    svg: G(`<path d="M11.4 17.2h25.2l-2.2 23.4c-.1 1.6-1.4 2.8-3 2.8H16.6c-1.6 0-2.9-1.2-3-2.8z"/><path d="M18 17.2v-3.4c0-3.6 2.7-6.4 6-6.4s6 2.8 6 6.4v3.4"/>`) + no(24, 29.8, 2.6) },
} satisfies Record<string, { tema: string; objeto: string; svg: string }>;

export type Tema = keyof typeof icones;
export const temas = Object.keys(icones) as Tema[];

// O SVG inteiro do ícone, decorativo (o título do cartão já diz o assunto). Precisa do <Filtros /> na página.
// Guia sem tema, ou com um tema que não existe, quebra o build: nenhum cartão fica sem ícone.
export const iconeSvg = (t: Tema, tam = 44) => {
  const ic = icones[t];
  if (!ic) throw new Error(`Guia sem ícone: tema "${t}" não existe em data/icones.ts (temas: ${temas.join(", ")})`);
  return `<svg viewBox="0 0 48 48" width="${tam}" height="${tam}" aria-hidden="true" focusable="false">${ic.svg}</svg>`;
};

// Cadeado do bloco "Tudo fica no seu celular" da página do app (06/12/2026, DECISOES parte 75): mesmo traço e mesmo
// filtro dos ícones de tema, nó azul no buraco da chave. Fica fora de `icones` pra não virar tema de guia.
export const cadeadoSvg = (tam = 56) =>
  `<svg class="cadeado" viewBox="0 0 48 48" width="${tam}" height="${tam}" aria-hidden="true" focusable="false">` +
  G(`<path d="M16.2 21.4v-5.6c0-4.8 3.5-8.4 7.8-8.4s7.8 3.6 7.8 8.4v5.6"/><rect x="10.8" y="21.4" width="26.4" height="20.2" rx="3.6"/>`) +
  F(`<path d="M24 33v3.8"/>`) + no(24, 30.2) + `</svg>`;

// Ícone pequeno de interface, desenhado na grade de 24 (faixa de aviso, visto da fonte oficial, ícones dos contadores
// da home), com o traço à mão do site (06/12/2026, DECISOES.md parte 77): regra dela de 05/12, parte 70, "todo ícone,
// de qualquer tamanho, leva o traço à mão do site, com tremida e grão". O desenho vai pra grade de 48 com escala 2, pra
// tremida e grão do `seco-fino` caírem na mesma medida dos ícones de tema; traço e cor continuam vindo do CSS da página.
export const traco24 = (d: string) => `<g filter="url(#seco-fino)"><g transform="scale(2)">${d}</g></g>`;

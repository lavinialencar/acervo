// Ilustrações de traço seco do Acervo, usadas na página (Desenho.astro) e na imagem
// de compartilhamento de cada guia (lib/og.ts). Precisam dos filtros `seco` e `seco-fino`.
const G = (d: string, w = 8.5, f = "seco") =>
  `<g filter="url(#${f})" fill="none" stroke="#15171C" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
const no = (cx: number, cy: number, r = 16, cor = "#4051B5") =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cor}" filter="url(#seco-fino)"/>`;
export const desenhos: Record<string, [string, string]> = {
  flor: ["flor no copo d'água", G(`<path d="M200 352c-2-70 4-150-4-226"/><path d="M196 214c-34-8-60-34-66-66 34 2 60 26 66 66z"/><path d="M200 262c30-12 52-40 54-72-32 6-52 34-54 72z"/><path d="M150 300h100l-12 60c-2 10-10 16-20 16h-36c-10 0-18-6-20-16z"/>`) + G(`<path d="M168 320c22 6 44 6 64 0"/>`, 5, "seco-fino") + no(196, 108, 22)],
  berco: ["sapatinho de bebê", G(`<path d="M91 180c-7 37-12 74-7 104 2 16 16 26 35 26h155c35 0 56-21 53-53-2-35-32-56-72-63-26-5-42-14-53-28"/><path d="M72 147c44-19 100-19 139-2l-5 35c-39 14-86 14-128 2z"/>`) + G(`<path d="M110 289h174"/><path d="M116 149l-5 28M154 142v30M191 147l-5 28"/>`, 5, "seco-fino") + no(223, 138, 21)],
  casa: ["casa com chave", G(`<path d="M86 196l114-96 114 96"/><path d="M114 176v170h172V176"/><path d="M176 346v-82h48v82"/>`) + G(`<path d="M300 120v44"/><circle cx="300" cy="104" r="14"/>`, 5, "seco-fino") + no(214, 304, 9, "#E2A33B")],
  pasta: ["pasta de trabalho", G(`<rect x="76" y="150" width="248" height="180" rx="22"/><path d="M158 150v-28c0-10 8-18 18-18h48c10 0 18 8 18 18v28"/><path d="M78 214c78 26 166 26 244 0"/>`) + no(200, 236, 15)],
  documento: ["documento com carimbo", G(`<path d="M112 70h134l54 54v206c0 12-10 22-22 22H112c-12 0-22-10-22-22V92c0-12 10-22 22-22z"/><path d="M246 70v54h54"/>`) + G(`<path d="M132 168h96M132 202h132M132 236h112M132 270h70"/>`, 5, "seco-fino") + no(250, 300, 22, "#1F9D6C")],
  carro: ["carrinho visto de lado", G(`<path d="M62 268v-40c0-14 10-24 24-26l40-6 38-48c8-10 20-16 34-16h70c14 0 26 6 34 18l30 46 18 4c12 2 20 12 20 24v44c0 6-4 10-10 10h-28"/><path d="M128 278h120"/><circle cx="108" cy="282" r="28"/><circle cx="276" cy="282" r="28"/>`) + G(`<path d="M150 194l26-34h60l22 34z"/>`, 5, "seco-fino") + no(300, 214, 10, "#E2A33B")],
  tesoura: ["tesoura cortando um cartão", G(`<rect x="70" y="208" width="190" height="120" rx="16"/><circle cx="276" cy="110" r="30"/><circle cx="324" cy="168" r="30"/><path d="M258 132L150 250M300 152L176 266"/>`) + G(`<path d="M94 296h70"/>`, 5, "seco-fino") + no(118, 244, 13)],
  celular: ["celular com alerta", G(`<rect x="132" y="62" width="140" height="276" rx="24"/><path d="M186 92h32"/>`) + G(`<path d="M202 162v70"/><path d="M202 270v2"/>`, 9, "seco-fino") + no(202, 300, 10, "#E2A33B")],
  calendario: ["calendário marcado", G(`<rect x="72" y="98" width="256" height="240" rx="26"/><path d="M76 172c60-4 188-4 248 0"/><path d="M138 68c-3 16 3 34 0 52"/><path d="M262 66c3 18-2 36 1 54"/>`) + G(`<path d="M108 206h24M160 205h24M212 207h24M264 205h24"/><path d="M108 246h24M160 247h24M264 247h24"/><path d="M108 288h24M160 289h24M212 288h24"/>`, 5.5, "seco-fino") + no(224, 247, 18)],
  diploma: ["diploma enrolado", G(`<path d="M80 150h220c18 0 30 14 30 30s-12 30-30 30H80"/><path d="M80 150c-16 0-28 14-28 30s12 30 28 30 28-14 28-30-12-30-28-30z"/><path d="M110 210v80h220v-80"/>`) + G(`<path d="M150 246h120M150 270h80"/>`, 5, "seco-fino") + no(300, 262, 16)],
  balanca: ["ampulheta", G(`<path d="M120 70h160M120 330h160"/><path d="M136 70c0 80 64 90 64 130s-64 50-64 130"/><path d="M264 70c0 80-64 90-64 130s64 50 64 130"/>`) + G(`<path d="M168 300c16-20 48-20 64 0"/>`, 5, "seco-fino") + no(200, 200, 10, "#E2A33B")],
  aliancas: ["duas alianças", G(`<circle cx="160" cy="220" r="78"/><circle cx="252" cy="196" r="78"/>`) + G(`<path d="M118 168c14-16 34-24 54-24M210 142c14-14 32-20 50-18"/>`, 5, "seco-fino") + no(300, 118, 16)],
  cartao: ["cartão de documento com foto", G(`<rect x="64" y="118" width="272" height="176" rx="22"/><rect x="92" y="150" width="76" height="96" rx="12"/>`) + G(`<path d="M192 166h112M192 198h88M192 230h104M92 270h212"/><circle cx="130" cy="186" r="16"/><path d="M106 238c6-18 42-18 48 0"/>`, 5, "seco-fino") + no(300, 154, 12, "#E2A33B")],
  passaporte: ["passaporte com globo", G(`<rect x="110" y="66" width="184" height="268" rx="20"/><circle cx="202" cy="182" r="52"/>`) + G(`<path d="M150 182h104"/><path d="M202 130c-26 30-26 74 0 104M202 130c26 30 26 74 0 104"/><path d="M156 276h92M172 302h60"/>`, 5, "seco-fino") + no(268, 98, 13, "#E2A33B")],
  urna: ["cédula entrando na urna", G(`<path d="M92 204h216l-14 136c-1 10-9 16-19 16H125c-10 0-18-6-19-16z"/><path d="M164 204l6-118h80l-6 118"/>`) + G(`<path d="M186 124h46M184 156h40"/><path d="M146 240h108"/>`, 5, "seco-fino") + no(200, 296, 16)],
  estetoscopio: ["estetoscópio", G(`<path d="M130 72v74c0 48 30 84 70 84s70-36 70-84V72"/><path d="M200 230v42c0 30 22 50 50 50s48-20 48-46v-18"/><circle cx="298" cy="228" r="26"/>`) + G(`<path d="M114 64l30 12M286 64l-30 12"/>`, 5, "seco-fino") + no(298, 228, 11, "#1F9D6C")],
  recibo: ["recibo com total", G(`<path d="M112 62h176v272l-22-14-22 14-22-14-22 14-22-14-22 14-22-14-22 14z"/>`) + G(`<path d="M140 116h120M140 150h88M140 184h108M140 218h66"/><path d="M140 266h120"/>`, 5, "seco-fino") + no(248, 220, 14, "#E2A33B")],
  moedas: ["pilha de moedas", G(`<ellipse cx="170" cy="220" rx="80" ry="26"/><path d="M90 220v30c0 14 36 26 80 26s80-12 80-26v-30"/><path d="M90 250v30c0 14 36 26 80 26s80-12 80-26v-30"/><circle cx="292" cy="150" r="54"/>`) + G(`<circle cx="292" cy="150" r="32"/>`, 5, "seco-fino") + no(170, 220, 13, "#E2A33B")],
  coracao: ["coração com cruz de saúde", G(`<path d="M200 330c-70-48-130-96-130-160 0-40 30-70 66-70 28 0 50 16 64 40 14-24 36-40 64-40 36 0 66 30 66 70 0 64-60 112-130 160z"/>`) + G(`<path d="M200 168v74M163 205h74"/>`, 5, "seco-fino") + no(300, 104, 13, "#1F9D6C")],
  sacola: ["sacola de compras", G(`<path d="M104 150h192l-14 186c-1 10-9 16-19 16H137c-10 0-18-6-19-16z"/><path d="M160 150v-24c0-24 18-42 40-42s40 18 40 42v24"/>`) + G(`<path d="M140 206c40 8 80 8 120 0"/>`, 5, "seco-fino") + no(200, 276, 15)],
  lampada: ["lâmpada", G(`<path d="M200 66c-58 0-100 44-100 98 0 36 20 62 42 84 12 12 18 26 18 40h80c0-14 6-28 18-40 22-22 42-48 42-84 0-54-42-98-100-98z"/><path d="M160 290h80M166 322h68"/>`) + G(`<path d="M178 196l22 34 22-34M200 230v54"/><path d="M182 350c8 10 28 10 36 0"/>`, 5, "seco-fino") + no(268, 112, 13, "#E2A33B")],
  lupa: ["lupa", G(`<circle cx="174" cy="172" r="92"/><path d="M240 240l86 86"/>`) + G(`<path d="M126 150c12-26 34-40 60-42"/>`, 5, "seco-fino") + no(174, 172, 18)],
  casas: ["duas casas", G(`<path d="M52 222l74-62 74 62v118H52z"/><path d="M200 222l74-62 74 62v118H200"/>`) + G(`<path d="M106 340v-56h40v56M254 340v-56h40v56"/>`, 5, "seco-fino") + no(200, 150, 14)],
};

export const desenhoSvg = (nome: string): [string, string] => desenhos[nome] ?? desenhos.documento;
// O mesmo desenho pra caber em uns 48 px (cabeçalho do grupo em Todos os guias): o traço de 8,5 numa grade de 400
// encolhia pra 1 px com grão e o desenho quase sumia. Regra da seção 8 do DESIGN.md pra desenho pequeno: o traço
// grosso vai a 15 e o fino a 9 (uns 1,8 px e 1,1 px na tela) e o filtro é o seco-pequeno, só a tremida, sem grão
// (05/12/2026, item 39 da prancha dos ícones, DECISOES.md parte 69).
export const paraPequeno = (corpo: string) =>
  corpo
    .replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${w === "8.5" ? 15 : +(Number(w) * 1.8).toFixed(1)}"`)
    .replace(/url\(#seco(-fino)?\)/g, "url(#seco-pequeno)");

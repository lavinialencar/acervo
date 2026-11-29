// Ilustrações de traço seco do Acervo, usadas na página (Desenho.astro) e na imagem
// de compartilhamento de cada guia (lib/og.ts). Precisam dos filtros `seco` e `seco-fino`.
const G = (d: string, w = 8.5, f = "seco") =>
  `<g filter="url(#${f})" fill="none" stroke="#15171C" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
const no = (cx: number, cy: number, r = 16, cor = "#3A4DE8") =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cor}" filter="url(#seco-fino)"/>`;
export const desenhos: Record<string, [string, string]> = {
  flor: ["flor no copo d'água", G(`<path d="M200 352c-2-70 4-150-4-226"/><path d="M196 214c-34-8-60-34-66-66 34 2 60 26 66 66z"/><path d="M200 262c30-12 52-40 54-72-32 6-52 34-54 72z"/><path d="M150 300h100l-12 60c-2 10-10 16-20 16h-36c-10 0-18-6-20-16z"/>`) + G(`<path d="M168 320c22 6 44 6 64 0"/>`, 5, "seco-fino") + no(196, 108, 22)],
  berco: ["sapatinho de bebê", G(`<path d="M96 278c0-44 20-92 64-104l40-10c10 30 30 46 64 52 46 8 74 26 74 62 0 22-18 34-46 34H128c-20 0-32-12-32-34z"/><path d="M170 168c-6-26 6-50 30-56"/>`) + G(`<path d="M120 300h196"/><path d="M196 200l26 22M184 220l26 22"/>`, 5, "seco-fino") + no(300, 136)],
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
};

export const desenhoSvg = (nome: string): [string, string] => desenhos[nome] ?? desenhos.documento;

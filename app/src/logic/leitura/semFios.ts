// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Apaga os fios da tabela antes de ler a foto da carteira (24/12/2026, DECISOES parte 135). Com os fios, o leitor junta
// a tabela inteira num borrão e não acha dose nenhuma. Medido com 9 fotos de mentira (retas, tortas, na sombra e
// pequenas): sem os fios e sem a sombra, toda dose saiu na linha dela, com o nome e a data certos.
//
// Fio é o traço comprido e fino. A letra fica: o risco dela é curto, ou é grosso pra ser fio.
const VIZINHOS = 16; // o claro e o escuro saem da média em volta, senão a sombra da foto vira risco
const MAIS_ESCURO = 10;
const COMPRIDO_DEITADO = 45;
const COMPRIDO_EM_PE = 60;
const FINO = 6;
const VIZINHOS_DA_SOMBRA = 24;
const PAPEL = 235;

// O tom médio em volta de um ponto, sem somar os vizinhos de novo a cada ponto.
function mediaEmVolta(tons: Uint8Array, largura: number, altura: number, vizinhos: number): (x: number, y: number) => number {
  const w = largura + 1;
  const somas = new Float64Array(w * (altura + 1));
  for (let y = 0; y < altura; y++) {
    let daLinha = 0;
    for (let x = 0; x < largura; x++) {
      daLinha += tons[y * largura + x];
      somas[(y + 1) * w + x + 1] = somas[y * w + x + 1] + daLinha;
    }
  }
  return (x, y) => {
    const [x0, x1] = [Math.max(0, x - vizinhos), Math.min(largura, x + vizinhos + 1)];
    const [y0, y1] = [Math.max(0, y - vizinhos), Math.min(altura, y + vizinhos + 1)];
    return (somas[y1 * w + x1] - somas[y0 * w + x1] - somas[y1 * w + x0] + somas[y0 * w + x0]) / ((x1 - x0) * (y1 - y0));
  };
}

function emCinza(dados: Uint8ClampedArray): Uint8Array {
  const cinza = new Uint8Array(dados.length / 4);
  for (let i = 0; i < cinza.length; i++) cinza[i] = dados[i * 4] * 0.3 + dados[i * 4 + 1] * 0.59 + dados[i * 4 + 2] * 0.11;
  return cinza;
}

// O leitor decide o que é tinta com um corte só pra folha inteira, e na sombra o papel vira tinta. Aqui cada ponto fica
// claro ou escuro em relação ao papel em volta dele.
export function tirarSombra(dados: Uint8ClampedArray, largura: number, altura: number): void {
  const cinza = emCinza(dados);
  const media = mediaEmVolta(cinza, largura, altura, VIZINHOS_DA_SOMBRA);
  for (let y = 0; y < altura; y++) {
    for (let x = 0; x < largura; x++) {
      const i = y * largura + x;
      dados[i * 4] = dados[i * 4 + 1] = dados[i * 4 + 2] = Math.min(255, (cinza[i] / Math.max(1, media(x, y))) * PAPEL);
    }
  }
}

// `dados` é o RGBA da tela, mudado no lugar. Devolve quantos pontos de fio achou.
export function apagarFios(dados: Uint8ClampedArray, largura: number, altura: number): number {
  const total = largura * altura;
  const cinza = emCinza(dados);
  const media = mediaEmVolta(cinza, largura, altura, VIZINHOS);
  const escuro = new Uint8Array(total);
  for (let y = 0; y < altura; y++) {
    for (let x = 0; x < largura; x++) escuro[y * largura + x] = cinza[y * largura + x] < media(x, y) - MAIS_ESCURO ? 1 : 0;
  }

  const fino = (i: number, passo: number) => {
    let n = 1;
    for (let q = i - passo; q >= 0 && escuro[q] && n <= FINO; q -= passo) n++;
    for (let q = i + passo; q < total && escuro[q] && n <= FINO; q += passo) n++;
    return n <= FINO;
  };
  const DEITADO = 1;
  const EM_PE = 2;
  const fio = new Uint8Array(total);
  let achados = 0;
  // Uma falha de um ponto no meio não parte o fio.
  const procurar = (linhas: number, tamanho: number, passo: number, entre: number, minimo: number, marca: number) => {
    for (let l = 0; l < linhas; l++) {
      let inicio = -1;
      let fim = -1;
      for (let k = 0; k <= tamanho + 1; k++) {
        if (k < tamanho && escuro[l * entre + k * passo]) {
          if (inicio < 0) inicio = k;
          fim = k;
        } else if (inicio >= 0 && k - fim > 1) {
          if (fim - inicio + 1 >= minimo) {
            const finos: number[] = [];
            for (let q = inicio; q <= fim; q++) if (fino(l * entre + q * passo, entre)) finos.push(l * entre + q * passo);
            if (finos.length >= 0.8 * (fim - inicio + 1)) {
              for (const i of finos) fio[i] = marca;
              achados += finos.length;
            }
          }
          inicio = -1;
        }
      }
    }
  };
  procurar(altura, largura, 1, largura, COMPRIDO_DEITADO, DEITADO);
  procurar(largura, altura, largura, 1, COMPRIDO_EM_PE, EM_PE);

  // O fio some com a borda dele, dois pontos pra cada lado, e fica a cor do papel em volta.
  for (let y = 0; y < altura; y++) {
    for (let x = 0; x < largura; x++) {
      const qual = fio[y * largura + x];
      if (!qual) continue;
      for (let d = -2; d <= 2; d++) {
        const [xx, yy] = qual === DEITADO ? [x, y + d] : [x + d, y];
        if (xx < 0 || yy < 0 || xx >= largura || yy >= altura) continue;
        const i = (yy * largura + xx) * 4;
        dados[i] = dados[i + 1] = dados[i + 2] = Math.min(255, media(xx, yy) + 12);
      }
    }
  }
  return achados;
}

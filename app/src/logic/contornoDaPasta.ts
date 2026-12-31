// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// O contorno de uma pasta de papel: a aba à esquerda, que vai até `ate`, e a descida dela pro
// corpo. A pasta grande da carteira, a pequena da aba Acervo e a vazia do perfil saem daqui.
// `folga` afasta o traço da borda do desenho: metade da grossura dele, pra não sair cortado.
export interface MedidasDaPasta {
  canto: number;
  aba: number;
  ate: number;
  descida: number;
  folga?: number;
}

export function contornoDaPasta(largura: number, altura: number, { canto: c, aba, ate, descida, folga: f = 0 }: MedidasDaPasta): string {
  const x = (parte: number) => arredonda(ate + (descida * parte) / 44);
  const [esq, topo, dir, pe] = [f, f, arredonda(largura - f), arredonda(altura - f)];
  const arco = `A${c} ${c} 0 0 1`;
  return (
    `M${esq} ${topo + c}${arco} ${esq + c} ${topo}H${ate}C${x(12)} ${topo} ${x(16)} ${arredonda(topo + aba * 0.29)} ${x(22)} ${topo + aba / 2}` +
    `S${x(32)} ${topo + aba} ${x(44)} ${topo + aba}H${dir - c}${arco} ${dir} ${topo + aba + c}V${pe - c}${arco} ${dir - c} ${pe}H${esq + c}${arco} ${esq} ${pe - c}Z`
  );
}

const arredonda = (n: number) => Math.round(n * 10) / 10;

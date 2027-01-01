// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

interface Medida {
  largura: number;
  altura: number;
}

// O tamanho da foto na tela inteira. Foto deitada em tela em pé gira, porque assim o documento
// fica maior; a largura e a altura devolvidas são as da foto antes de girar.
export function fotoQueCabe(foto: Medida, lugar: Medida): Medida & { girada: boolean } {
  const escala = (l: number, a: number) => Math.min(l / foto.largura, a / foto.altura);
  const reta = escala(lugar.largura, lugar.altura);
  const virada = escala(lugar.altura, lugar.largura);
  const girada = foto.largura > foto.altura && lugar.altura > lugar.largura && virada > reta;
  const e = girada ? virada : reta;
  return { largura: Math.floor(foto.largura * e), altura: Math.floor(foto.altura * e), girada };
}

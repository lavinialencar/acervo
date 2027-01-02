// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { facesDaCarteira, nomesNaCarteira, paginasDaCarteira, temDuasFaces, type NaCarteira, nomeDeAntigo } from './carteira';

const arquivo = (nome: string, mime = 'image/jpeg'): NaCarteira => ({ id: nome, nome, mime, tamanho: 1, baixadoEm: null, documentoId: 'd' }) as NaCarteira;
const foto = { nome: 'IMG_0001.JPG', mime: 'image/jpeg' };

describe('a carteira de papel', () => {
  it('a primeira foto é a frente e a segunda o verso, e o PDF fica com o nome dele', () => {
    expect(nomesNaCarteira([], [foto, foto, foto, { nome: 'minha.pdf', mime: 'application/pdf' }])).toEqual(['Frente.jpg', 'Verso.jpg', 'Foto 3.jpg', 'minha.pdf']);
    expect(nomesNaCarteira([], [foto], 'Verso')).toEqual(['Verso.jpg']);
    expect(nomesNaCarteira([arquivo('Verso.jpg')], [foto])).toEqual(['Frente.jpg']);
    expect(nomesNaCarteira([arquivo('Frente.jpg'), arquivo('Verso.jpg'), arquivo('Foto 3.jpg')], [foto])).toEqual(['Foto 4.jpg']);
  });

  it('a foto que já estava guardada com outro nome ocupa a face livre', () => {
    const { frente, verso, outras, pdfs } = facesDaCarteira([arquivo('scan.png'), arquivo('Frente.jpg'), arquivo('c.pdf', 'application/pdf'), arquivo('x.png')]);
    expect([frente?.nome, verso?.nome, outras.map((o) => o.nome), pdfs.map((p) => p.nome)]).toEqual(['Frente.jpg', 'scan.png', ['x.png'], ['c.pdf']]);
  });

  it('o nome do arquivo que diz a face vale mais que a ordem', () => {
    const { frente, verso } = facesDaCarteira([arquivo('rgVerso.jpg'), arquivo('rgFrente.jpg')]);
    expect([frente?.nome, verso?.nome]).toEqual(['rgFrente.jpg', 'rgVerso.jpg']);
    expect(facesDaCarteira([arquivo('cnh anverso.jpg')]).frente?.nome).toBe('cnh anverso.jpg');
    expect(facesDaCarteira([arquivo('costas.jpg')])).toMatchObject({ frente: null, verso: { nome: 'costas.jpg' } });
  });

  it('escolhidos juntos, cada um entra na face que o nome diz, e a página tocada manda mais', () => {
    const v = { nome: 'cnh-verso.png', mime: 'image/png' };
    const f = { nome: 'cnh-frente.png', mime: 'image/png' };
    expect(nomesNaCarteira([], [v, f])).toEqual(['Verso.png', 'Frente.png']);
    expect(nomesNaCarteira([], [foto, f])).toEqual(['Verso.jpg', 'Frente.png']);
    expect(nomesNaCarteira([], [v], 'Frente')).toEqual(['Frente.png']);
  });

  it('a caderneta tem sempre frente e verso, e a terceira foto vem depois', () => {
    expect(paginasDaCarteira([]).map((p) => [p.nome, p.arquivo])).toEqual([['Frente', null], ['Verso', null]]);
    expect(paginasDaCarteira([arquivo('a.jpg'), arquivo('b.jpg'), arquivo('c.jpg')]).map((p) => p.nome)).toEqual(['Frente', 'Verso', 'Foto 3']);
    expect([temDuasFaces('RG ou CIN'), temDuasFaces('Passaporte'), temDuasFaces('')]).toEqual([true, false, false]);
  });
});

it('a foto de antes da renovação vai pro fim e não ocupa frente nem verso (parte 170)', () => {
  const papel = (nome: string) => ({ nome, mime: 'image/jpeg' });
  const antiga = papel(nomeDeAntigo('Frente.jpg', 1));
  expect(antiga.nome).toBe('Antes da renovação 1.jpg');
  expect(paginasDaCarteira([antiga, papel('Frente.jpg')]).map((p) => [p.nome, p.arquivo?.nome])).toEqual([
    ['Frente', 'Frente.jpg'],
    ['Verso', undefined],
    ['Antiga', 'Antes da renovação 1.jpg'],
  ]);
});

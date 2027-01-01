// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { getGuia } from '../data/guias';
import { CATEGORIA_DO_GUIA } from '../components/iconesTemaGerados';
import { cartaoDoPrazo, podeMandar, textoDoCartao } from './cartaoDoPrazo';
import { idPendenciaDoPasso } from './passoFeito';

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));
jest.mock('react-native', () => ({ Platform: { OS: 'web' }, StyleSheet: { create: (x: unknown) => x } }));

const HOJE = new Date(2027, 0, 1, 10);
const em = (a: number, m: number, d: number) => new Date(a, m - 1, d).toISOString();
const CRLV = getGuia('mudanca-endereco')!.passos.find((p) => /CRLV/.test(p.titulo))!;
const LUTO = Object.keys(CATEGORIA_DO_GUIA).find((g) => CATEGORIA_DO_GUIA[g] === 'perda-e-luto')!;
const GUIA = {
  id: idPendenciaDoPasso('mudanca-endereco', CRLV.id, 'ana'),
  titulo: 'Atualizar o CRLV, mesmo município',
  descricao: 'CTB, art. 123, § 2º',
  data_vencimento: em(2027, 1, 4),
  tipo_prazo: 'legal' as const,
  origem_guia_id: 'mudanca-endereco',
  origem_no_id: null,
  pessoa_id: 'ana',
};
const DOC = { ...GUIA, id: 'doc:1:validade', titulo: 'Vence: CNH da Ana', descricao: 'Documento guardado', origem_guia_id: null, origem_no_id: '1' };

it('o prazo do guia leva a data, a etiqueta e a lei', () => {
  const c = cartaoDoPrazo(GUIA, { dono: null, tipoDoDocumento: null }, HOJE);
  expect(textoDoCartao(c)).toBe('Atualizar o CRLV, mesmo município. até 04/01/2027. prazo da lei. CTB, art. 123, § 2º');
  expect(c.desenho).toBe('carro');
});

it('a data que passou diz que passou', () => {
  expect(cartaoDoPrazo({ ...GUIA, data_vencimento: em(2026, 12, 20) }, { dono: null, tipoDoDocumento: null }, HOJE).data).toBe('passou em 20/12/2026');
});

it('o nome que a pessoa escreveu no documento não vai, nem com a chave ligada', () => {
  for (const dono of [null, 'Ana']) {
    const c = cartaoDoPrazo(DOC, { dono, tipoDoDocumento: 'CNH' }, HOJE);
    expect(c.titulo).toBe('CNH');
    expect(c.data).toBe('vence em 04/01/2027');
    expect(c.lei).toBeNull();
    expect(c.etiqueta).toBeNull();
    expect(textoDoCartao(c).includes('Ana')).toBe(dono === 'Ana');
  }
  expect(cartaoDoPrazo(DOC, { dono: null, tipoDoDocumento: 'Outro' }, HOJE).titulo).toBe('Documento');
});

it('luto vai em cinza e sem desenho', () => {
  const c = cartaoDoPrazo({ ...GUIA, origem_guia_id: LUTO }, { dono: null, tipoDoDocumento: null }, HOJE);
  expect([c.deLuto, c.desenho]).toEqual([true, null]);
});

it('dose não se manda', () => {
  expect(podeMandar({ id: 'vac:1:proxima', origem_guia_id: null })).toBe(false);
  expect(podeMandar({ id: 'avulso', origem_guia_id: null })).toBe(false);
  expect(podeMandar(GUIA)).toBe(true);
  expect(podeMandar(DOC)).toBe(true);
});

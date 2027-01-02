// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { dadosDaCarteirinha, numeroPraDiscar, tipoSanguineoNaTela, tipoNoQuadro, tipoPraSocorro, TIPOS_SANGUINEOS } from './carteirinha';

describe('ficha de emergência em carteirinha', () => {
  it('cada coisa no lugar dela, e o que falta na lista de baixo', () => {
    const d = dadosDaCarteirinha({ nome: ' Ana Lima ', tipoSanguineo: 'o +', alergias: 'Dipirona', contatoNome: 'Rosa', contatoTelefone: '(91) 9 0000-0000' });
    expect([d.nome, d.tipo, d.alergias]).toEqual(['Ana Lima', 'O+', 'Dipirona']);
    expect(d.contato).toEqual({ nome: 'Rosa', telefone: '(91) 9 0000-0000', discar: '91900000000' });
    expect(d.anotados).toEqual([]);
    expect(d.faltam.map((f) => f.chave)).toEqual(['condicoes', 'medicamentos']);
  });
  it('em branco, tudo na lista do que falta, com uma linha só pro contato', () => {
    const d = dadosDaCarteirinha({ nome: '  ' });
    expect(d.contato).toBeNull();
    expect(d.faltam.map((f) => f.rotulo)).toEqual([
      'Nome completo',
      'Tipo sanguíneo',
      'Alergias',
      'Condições de saúde importantes',
      'Medicamentos em uso',
      'Contato de emergência',
    ]);
  });
  it('contato pela metade: aparece o que tem e falta o resto', () => {
    const d = dadosDaCarteirinha({ contatoNome: 'Rosa' });
    expect(d.contato).toEqual({ nome: 'Rosa', telefone: '', discar: null });
    expect(d.faltam.map((f) => f.rotulo)).toContain('Contato de emergência, telefone');
  });
  it('o que foi anotado sai da lista do que falta', () => {
    const d = dadosDaCarteirinha({ medicamentos: 'Um por dia' });
    expect(d.anotados).toEqual([{ chave: 'medicamentos', rotulo: 'Medicamentos em uso', texto: 'Um por dia' }]);
    expect(d.faltam.map((f) => f.chave)).not.toContain('medicamentos');
  });
  it.each([
    ['ab -', 'AB\u2212'],
    ['A+', 'A+'],
    ['O positivo', 'O positivo'],
    ['não sei', 'não sei'],
    ['', ''],
  ])('tipo sanguíneo %s: %s', (escrito, na) => expect(tipoSanguineoNaTela(escrito)).toBe(na));
  it.each([
    ['+55 91 90000-0000', '+5591900000000'],
    ['3222-0000', '32220000'],
    ['da vizinha', null],
    ['', null],
    ['91 90000-0000 ou 91 90000-0001', null],
  ])('telefone %s: %s', (escrito, numero) => expect(numeroPraDiscar(escrito)).toBe(numero));
});

describe('tipo sanguíneo num toque (parte 170)', () => {
  it('acende o quadro do que já estava escrito, mesmo por extenso', () => {
    expect(['O+', 'o +', 'AB -', 'a\u2212', 'B negativo', 'não sei', 'raro', ''].map(tipoNoQuadro)).toEqual(['O+', 'O+', 'AB-', 'A-', 'B-', 'Não sei', null, null]);
    expect(TIPOS_SANGUINEOS.every((t) => tipoNoQuadro(t) === t)).toBe(true);
  });
  it('"Não sei" não vai pra tela de bloqueio', () => {
    expect([tipoPraSocorro('O-'), tipoPraSocorro('Não sei'), tipoPraSocorro(undefined)]).toEqual(['O-', undefined, undefined]);
  });
});

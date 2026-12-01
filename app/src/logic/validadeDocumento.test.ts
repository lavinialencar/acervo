// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { formatarTamanho, ordenarPorVencimento, paraDataIso, rotuloArquivo, situacaoValidade } from './validadeDocumento';

const hoje = new Date(2026, 10, 29, 15, 30); // 29/11/2026, de tarde

describe('situacaoValidade', () => {
  it('sem validade não mostra nada', () => {
    expect(situacaoValidade(null, hoje)).toBeNull();
    expect(situacaoValidade('', hoje)).toBeNull();
    expect(situacaoValidade(undefined, hoje)).toBeNull();
  });

  it('longe de vencer mostra até quando vale, em tom neutro', () => {
    expect(situacaoValidade('2031-03-12', hoje)).toEqual({ texto: 'válido até 12/03/2031', tom: 'neutro' });
  });

  it('a 31 dias ainda é neutro; a 30 já chama atenção', () => {
    expect(situacaoValidade('2026-12-30', hoje)?.tom).toBe('neutro');
    expect(situacaoValidade('2026-12-29', hoje)).toEqual({ texto: 'vence em 30 dias', tom: 'atencao' });
  });

  it('amanhã e hoje têm frase própria, contando o dia e não a hora', () => {
    expect(situacaoValidade('2026-11-30', hoje)).toEqual({ texto: 'vence amanhã', tom: 'atencao' });
    expect(situacaoValidade('2026-11-29', hoje)).toEqual({ texto: 'vence hoje', tom: 'atencao' });
  });

  it('vencido diz quando venceu', () => {
    expect(situacaoValidade('2026-11-28', hoje)).toEqual({ texto: 'venceu em 28/11/2026', tom: 'vencido' });
  });

  it('data inválida não quebra a tela', () => {
    expect(situacaoValidade('2026-13-45', hoje)).toBeNull();
    expect(situacaoValidade('ontem', hoje)).toBeNull();
  });
});

describe('formatarTamanho', () => {
  it('KB arredondado e MB com uma casa, com vírgula', () => {
    expect(formatarTamanho(900)).toBe('1 KB');
    expect(formatarTamanho(850 * 1024)).toBe('850 KB');
    expect(formatarTamanho(2.34 * 1024 * 1024)).toBe('2,3 MB');
  });
});

describe('rotuloArquivo', () => {
  it('PDF ou foto', () => {
    expect(rotuloArquivo('application/pdf')).toBe('PDF');
    expect(rotuloArquivo('image/heic')).toBe('Foto');
  });
});

describe('paraDataIso', () => {
  it('usa o dia local', () => {
    expect(paraDataIso(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});

describe('ordenarPorVencimento (auditoria de 30/11/2026, P07)', () => {
  it('o que vence primeiro no topo, vencido incluído, e sem validade no fim pelo nome', () => {
    const docs = [
      { nome: 'RG', validade: null },
      { nome: 'Passaporte', validade: '2031-03-02' },
      { nome: 'CNH', validade: '2026-11-20' },
      { nome: 'Certidão', validade: undefined },
      { nome: 'Carteira do plano', validade: '2026-12-16' },
      { nome: 'Antigo', validade: 'data-torta' },
    ];
    expect(ordenarPorVencimento(docs).map((d) => d.nome)).toEqual([
      'CNH',
      'Carteira do plano',
      'Passaporte',
      'Antigo',
      'Certidão',
      'RG',
    ]);
  });

  it('mesma validade desempata pelo nome e não mexe na lista original', () => {
    const docs = [
      { nome: 'B', validade: '2027-01-01' },
      { nome: 'A', validade: '2027-01-01' },
    ];
    expect(ordenarPorVencimento(docs).map((d) => d.nome)).toEqual(['A', 'B']);
    expect(docs[0].nome).toBe('B');
  });
});

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { camposDaDataIncompleta, compararDatas, dataIncompletaBr, ehDataIncompleta, lerDataIncompleta } from './dataIncompleta';

const hoje = new Date(2026, 11, 24);

describe('data que a pessoa lembra', () => {
  it('aceita só o ano, mês e ano, ou o dia inteiro', () => {
    expect(lerDataIncompleta('', '', '2009', hoje)).toEqual({ iso: '2009', valida: true });
    expect(lerDataIncompleta('', '5', '2009', hoje).iso).toBe('2009-05');
    expect(lerDataIncompleta('2', '5', '2009', hoje).iso).toBe('2009-05-02');
    expect(lerDataIncompleta('', '', '', hoje)).toEqual({ iso: null, valida: true });
  });

  it('diz o que falta, e em qual campo', () => {
    expect(lerDataIncompleta('', '5', '', hoje)).toMatchObject({ valida: false, campo: 'ano', erro: 'Escreva pelo menos o ano.' });
    expect(lerDataIncompleta('2', '', '2009', hoje)).toMatchObject({ valida: false, campo: 'mes' });
    expect(lerDataIncompleta('31', '2', '2009', hoje)).toMatchObject({ valida: false, campo: 'dia' });
    expect(lerDataIncompleta('', '13', '2009', hoje)).toMatchObject({ valida: false, campo: 'mes' });
    expect(lerDataIncompleta('', '', '26', hoje)).toMatchObject({ valida: false, campo: 'ano' });
  });

  it('nunca depois de hoje, no tamanho que foi escrito', () => {
    expect(lerDataIncompleta('', '', '2027', hoje).valida).toBe(false);
    expect(lerDataIncompleta('', '', '2026', hoje).valida).toBe(true);
    expect(lerDataIncompleta('', '12', '2026', hoje).valida).toBe(true);
    expect(lerDataIncompleta('25', '12', '2026', hoje).valida).toBe(false);
    expect(lerDataIncompleta('24', '12', '2026', hoje).valida).toBe(true);
  });

  it('volta pros campos, pra tela e compara só o que dá', () => {
    expect(camposDaDataIncompleta('2009-05')).toEqual({ dia: '', mes: '05', ano: '2009' });
    expect(camposDaDataIncompleta(null)).toEqual({ dia: '', mes: '', ano: '' });
    expect(['2009', '2009-05', '2009-05-02'].map(dataIncompletaBr)).toEqual(['2009', '05/2009', '02/05/2009']);
    expect(compararDatas('2009', '2009-05-02')).toBe(0);
    expect(compararDatas('2009-04', '2009-05-02')).toBe(-1);
    expect(ehDataIncompleta('2009-13')).toBe(false);
    expect(ehDataIncompleta('02/05/2009')).toBe(false);
  });
});

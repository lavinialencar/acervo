// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { getGuia } from '../data/guias';
import { prazosDoEvento } from './marcarEvento';
import { estadosDoGuia } from './passoFeito';
import { blocoDoPrazo, dataDoEvento, diasDesde, fraseDoPasso, passoDeAgora, passosNaOrdem } from './guiaCartoes';

jest.mock('../db', () => ({}));

const hoje = new Date(2026, 10, 30, 15, 0); // 30/11/2026, a data da tela aprovada
const filho = getGuia('filho')!;
// O bebê da tela aprovada nasceu em 19/11.
const pendencias = prazosDoEvento(filho, '2026-11-19').map((p) => ({
  id: p.id,
  data_vencimento: p.vencimentoIso,
  concluida_em: null as string | null,
}));

describe('guia em cartões (DESIGN.md seção 7, M2)', () => {
  it('passos com prazo na ordem do tempo, os sem prazo depois', () => {
    const ordem = passosNaOrdem(filho).map((p) => p.id);
    const comPrazo = ordem.slice(0, 3);
    expect(comPrazo).toEqual(['teste-do-pezinho', 'registro-de-nascimento-dnv-e-certidao', 'incluir-no-plano-de-saude']);
    expect(ordem).toHaveLength(filho.passos.length);
  });

  it('o número grande do prazo', () => {
    const p = (extra: object) => ({ ...filho.passos[0], prazoDiasAPartirDoEvento: undefined, prazoMesesAPartirDoEvento: undefined, ...extra });
    expect(blocoDoPrazo(p({ prazoDiasAPartirDoEvento: 15 }))).toEqual({ numero: '15', unidade: 'dias' });
    expect(blocoDoPrazo(p({ prazoDiasAPartirDoEvento: 1 }))).toEqual({ numero: '1', unidade: 'dia' });
    expect(blocoDoPrazo(p({ prazoMesesAPartirDoEvento: 2 }))).toEqual({ numero: '2', unidade: 'meses' });
    expect(blocoDoPrazo(p({ prazoMesesAPartirDoEvento: 24 }))).toEqual({ numero: '2', unidade: 'anos' });
    expect(blocoDoPrazo(p({}))).toBeNull();
  });

  it('a data do evento sai das pendências, e o "Dia 11 do bebê"', () => {
    const evento = dataDoEvento(filho, pendencias)!;
    expect([evento.getDate(), evento.getMonth() + 1, evento.getFullYear()]).toEqual([19, 11, 2026]);
    expect(diasDesde(evento, hoje)).toBe(11);
    expect(dataDoEvento(filho, [])).toBeNull();
  });

  it('a frase de cada passo, como na tela aprovada', () => {
    const porId = new Map(pendencias.map((p) => [p.id, p]));
    const pend = (id: string) => porId.get(`guia:filho:${id}`);
    const passo = (id: string) => filho.passos.find((p) => p.id === id)!;
    expect(fraseDoPasso(passo('registro-de-nascimento-dnv-e-certidao'), 'aberto', pend('registro-de-nascimento-dnv-e-certidao'), hoje)).toBe('Até 04/12. Faltam 4 dias.');
    expect(fraseDoPasso(passo('incluir-no-plano-de-saude'), 'aberto', pend('incluir-no-plano-de-saude'), hoje)).toBe('Até 19/12. Faltam 19 dias.');
    expect(fraseDoPasso(passo('teste-do-pezinho'), 'aberto', pend('teste-do-pezinho'), hoje)).toBe('Passou há 6 dias, em 24/11/2026.');
    expect(fraseDoPasso(passo('licenca-paternidade'), 'feito', undefined, hoje)).toBe('Feito');
    expect(fraseDoPasso(passo('registro-de-nascimento-dnv-e-certidao'), 'sem-evento', undefined, hoje)).toBe('Até 15 dias depois do evento.');
    expect(fraseDoPasso(passo('licenca-paternidade'), 'aberto', undefined, hoje)).toBeNull();
  });

  it('o passo de agora é o primeiro aberto que ainda vence', () => {
    const estados = estadosDoGuia(filho, pendencias, []);
    expect(passoDeAgora(filho, estados, pendencias, hoje)).toBe('registro-de-nascimento-dnv-e-certidao');
    expect(passoDeAgora(filho, estadosDoGuia(filho, [], []), [], hoje)).toBeNull();
  });
});

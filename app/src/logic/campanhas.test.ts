// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => ({}));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));

import { campanhasDaCentral, campanhasDe, epoca, estadoDe, faltaNascimento, JANELAS, notaDaCampanha, notificacoesDeCampanha } from './campanhas';
import type { PessoaNaTela } from './pessoas';

type P = PessoaNaTela & { uf?: string | null; semCampanhas?: boolean };
const gente = (nome: string, nascimento: string | null, mais: Partial<P> = {}) => ({ id: nome, nome, perfil: 'filho', nascimento, ...mais }) as P;
const ana = gente('Ana', '1990-03-10', { perfil: 'titular', uf: 'BA' });
const bia = gente('Bia', '2024-02-01');
const leo = gente('Leo', '2014-05-20');
const vo = gente('Rosa', '1955-08-08');
const rex = gente('Rex', null, { perfil: 'pet', especie: 'Cachorro' });
const todas = [ana, bia, leo, vo, rex];
const em = (iso: string) => new Date(`${iso}T10:00:00`);
const hoje = em('2027-01-01');
const ids = (p: P, t = todas, d = hoje) => campanhasDe(p, t, d).map((c) => c.id);

describe('campanhas de vacinação', () => {
  it('cada um entra pela idade e pela espécie', () => {
    expect(ids(ana)).toEqual([]);
    expect(ids(bia)).toEqual(['gripe', 'multivacinacao']);
    expect(ids(leo)).toEqual(['multivacinacao']);
    expect(ids(vo)).toEqual(['gripe']);
    expect(ids(rex)).toEqual(['raiva']);
    expect(ids({ ...rex, especie: 'Coelho' })).toEqual([]);
    expect(ids({ ...vo, falecimento: '2020-01-01' })).toEqual([]);
  });
  it('faz 6 meses, 6 anos, 15 e 60 no meio da campanha: entra', () => {
    const gripe = (n: string) => ids(gente('x', n)).includes('gripe');
    expect(gripe('2026-11-30')).toBe(true);
    expect(gripe('2026-12-01')).toBe(false);
    expect(gripe('2021-03-29')).toBe(true);
    expect(gripe('2021-03-28')).toBe(false);
    expect(gripe('1967-05-30')).toBe(true);
    expect(gripe('1967-05-31')).toBe(false);
    expect(ids(gente('x', '2012-08-04'))).toContain('multivacinacao');
    expect(ids(gente('x', '2012-08-03'))).not.toContain('multivacinacao');
  });
  it('antes da data oficial, diz previsto e mostra a do ano anterior', () => {
    const [gripe] = campanhasDe(bia, todas, hoje);
    expect(gripe).toMatchObject({ previsto: true, inicio: '2027-03-28', fim: '2027-05-30' });
    expect(gripe.frase).toBe('Prevista pro fim de março. A de 2026 foi de 28/03 a 30/05. Fonte: Ministério da Saúde.');
    expect(campanhasDe({ ...rex, uf: 'DF' }, todas, hoje)[0].frase).toMatch(/^Prevista pra meados de agosto/);
    expect(epoca('2027-08-01')).toBe('começo de agosto');
  });
  it('com a data do ano, diz a certa; passada a época, vale a do ano que vem', () => {
    const [gripe] = campanhasDe(bia, todas, em('2026-04-10'));
    expect(gripe).toMatchObject({ previsto: false, frase: 'Até 30/05. Fonte: Ministério da Saúde.' });
    expect(campanhasDe(bia, todas, em('2026-05-31'))[0].inicio).toBe('2027-03-28');
  });
  it('estado: o dela, senão o de "Eu"; sem data lida, não inventa', () => {
    expect(estadoDe(rex, todas)).toBe('BA');
    expect(estadoDe({ ...rex, uf: 'SP' }, todas)).toBe('SP');
    const so = (uf?: string) => campanhasDe({ ...rex, uf }, [], hoje)[0];
    expect(so()).toMatchObject({ inicio: null, frase: expect.stringContaining('Escolha o estado') });
    expect(so('SP')).toMatchObject({ inicio: null, frase: expect.stringContaining('não faz campanha') });
    expect(so('CE')).toMatchObject({ inicio: null, frase: expect.stringContaining('ainda não tem a data') });
    expect(campanhasDe({ ...bia, uf: 'PA' }, [], hoje)[0]).toMatchObject({ inicio: null, frase: expect.stringContaining('No Norte') });
  });
  it('na Central só 15 dias antes e durante, com os nomes juntos', () => {
    const central = (d: string, doses: Parameters<typeof campanhasDaCentral>[1] = [], t = todas) => campanhasDaCentral(t, doses, em(d));
    expect(central('2027-01-01')).toEqual([]);
    expect(central('2027-03-12')).toEqual([]);
    const [a] = central('2027-03-13');
    expect(notaDaCampanha(a, em('2027-03-13'))).toBe('Bia e Rosa, fim de março');
    expect(central('2027-05-30')).toHaveLength(1);
    expect(central('2027-05-31')).toEqual([]);
  });
  it('desligado ou com a dose anotada, sai', () => {
    const dose = (pessoaId: string, nome: string, data: string) => ({ pessoaId, nome, data, tipo: 'vacina', categoria: 'vacina' }) as const;
    const d = em('2027-04-10');
    const nomes = (doses: Parameters<typeof campanhasDaCentral>[1], t = todas) => campanhasDaCentral(t, doses, d).flatMap((a) => a.pessoas.map((p) => p.nome));
    expect(nomes([dose('Bia', 'Influenza', '2027-04-02')])).toEqual(['Rosa']);
    expect(nomes([dose('Bia', 'Influenza', '2026-04-02'), dose('Rosa', 'Hepatite B', '2027-04-02')])).toEqual(['Bia', 'Rosa']);
    expect(nomes([], [{ ...bia, uf: 'BA', semCampanhas: true }, vo, ana])).toEqual(['Rosa']);
  });
  it('a notificação prevista não diz que começou', () => {
    const n = notificacoesDeCampanha(todas, [], hoje);
    expect(n.map((x) => x.id)).toEqual(['prazo:campanha:gripe:2027-03-28', 'prazo:campanha:raiva:2027-07-20', 'prazo:campanha:multivacinacao:2027-08-03']);
    expect(n[0]).toMatchObject({ titulo: 'Vacina: gripe, Bia e Rosa', corpo: 'A campanha de 2026 começou em 28/03. Veja na prefeitura se a deste ano já abriu.' });
    expect(notificacoesDeCampanha(todas, [], em('2026-03-01'))[0].corpo).toBe('A campanha começa hoje e vai até 30/05.');
  });
  it('sem data de nascimento, a tela pede; as janelas têm começo antes do fim', () => {
    expect(faltaNascimento(gente('x', null))).toBe(true);
    expect(faltaNascimento(rex)).toBe(false);
    for (const j of JANELAS) expect(j.inicio <= j.fim).toBe(true);
  });
});

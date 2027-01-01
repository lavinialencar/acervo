// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => require('../db/testFakeExpoSqlite'));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));

import { TIPOS_DOCUMENTO } from '../db/documentos';
import {
  buscarPessoas,
  comDonoNaFrente,
  donosDoGuia,
  essenciaisDe,
  filtrarPorDono,
  idadeEmTexto,
  etiquetaDoBloco,
  etiquetasDaPessoa,
  linhaDaPessoa,
  nomeCurto,
  nomesDoFiltro,
  opcoesDaFicha,
  donoSugerido,
  oQueTemNoPerfil,
  opcoesDoFiltro,
  perfisQuePodem,
  perguntasDaPessoa,
  PessoaNaTela,
  essencialNoQuadro,
  situacaoDoGuardado,
  pastasVazias,
  situacaoDosEssenciais,
  textoDosEssenciais,
  tituloComDono,
} from './pessoas';

const HOJE = new Date(2026, 11, 24);
const ana: PessoaNaTela = { id: 'a', nome: 'Ana Lima', perfil: 'filho', parentesco: 'filha', nascimento: '2022-03-10' };
const rex: PessoaNaTela = { id: 'r', nome: 'Rex', perfil: 'pet', especie: 'Cachorro' };
const eu: PessoaNaTela = { id: 'e', nome: 'Caio', perfil: 'titular' };

describe('idade e linha embaixo do nome', () => {
  it.each([
    ['2022-03-10', '4 anos'],
    ['2025-12-24', '1 ano'],
    ['2025-12-25', '11 meses'],
    ['2026-11-24', '1 mês'],
    ['2026-11-25', '29 dias'],
    ['2026-12-23', '1 dia'],
    ['2026-12-24', 'nasceu hoje'],
  ])('%s: %s', (nascimento, texto) => expect(idadeEmTexto(nascimento, HOJE)).toBe(texto));

  it('parentesco livre, com maiúscula; sem idade, só o parentesco; falecimento no lugar', () => {
    expect(linhaDaPessoa(ana, HOJE)).toBe('Filha, 4 anos');
    expect(etiquetasDaPessoa(ana, HOJE)).toEqual(['Filha', '4 anos']);
    expect(linhaDaPessoa(rex, HOJE)).toBe('Cachorro');
    expect(linhaDaPessoa(eu, HOJE)).toBe('Você');
    expect(linhaDaPessoa({ ...rex, falecimento: '2026-12-01' }, HOJE)).toBe('Faleceu em 01/12/2026');
  });
});

describe('quem já vem escolhido ao marcar a data', () => {
  const donos = [{ id: 'a' }, { id: 'b' }];
  it('a casa, a única que falta ou ninguém', () => {
    expect(donoSugerido([], [null])).toBeNull();
    expect(donoSugerido(donos, [])).toBeNull();
    expect(donoSugerido(donos, ['a'])).toBeNull();
    expect(donoSugerido(donos, [null, 'a'])).toBe('b');
    expect(donoSugerido(donos, [null])).toBeUndefined();
    expect(donoSugerido(donos, [null, 'a', 'b'])).toBeNull();
  });
});

describe('o que tem no perfil', () => {
  it('nome comprido vira o primeiro na linha com vários', () => {
    expect(nomeCurto('Vó Lu')).toBe('Vó Lu');
    expect(nomeCurto('Maria Aparecida da Conceição')).toBe('Maria');
  });

  it('conta só o que existe', () => {
    expect(oQueTemNoPerfil(1, 2)).toBe('1 documento, 2 prazos');
    expect(oQueTemNoPerfil(3, 0)).toBe('3 documentos');
    expect(oQueTemNoPerfil(0, null)).toBe('Nada guardado ainda');
    // No bloco cabe uma coisa só, e o prazo vem antes.
    expect(etiquetaDoBloco(1, 2)).toBe('2 prazos');
    expect(etiquetaDoBloco(3, null)).toBe('3 documentos');
    expect(etiquetaDoBloco(0, 0)).toBe('nada ainda');
  });
});

describe('de quem é', () => {
  it('põe o nome só quando o texto ainda não diz', () => {
    expect(tituloComDono('Vence: CNH', ana)).toBe('Vence: CNH (Ana Lima)');
    expect(tituloComDono('Vence: CNH da Ana', ana)).toBe('Vence: CNH da Ana');
    expect(tituloComDono('Vence: CNH', null)).toBe('Vence: CNH');
    expect(comDonoNaFrente('Rex', 'Sem validade')).toBe('Rex, sem validade');
    expect(comDonoNaFrente(undefined, 'Sem validade')).toBe('Sem validade');
  });

  const itens = [{ d: 'a' }, { d: null }, { d: 'sumiu' }, { d: 'r' }];
  const dono = (i: { d: string | null }) => i.d;
  it('filtro: cada um que tem algo e "Da família"; dono que não está aqui conta como da família', () => {
    expect(opcoesDoFiltro(itens, dono, [eu, ana, rex]).map((o) => o.rotulo)).toEqual(['Todos', 'Ana', 'Rex', 'Da família']);
    expect(opcoesDoFiltro(itens, dono, [eu, ana, rex]).map((o) => o.falado)).toEqual([undefined, 'Ana Lima', 'Rex', undefined]);
    expect(filtrarPorDono(itens, 'casa', dono, [ana, rex])).toHaveLength(2);
    expect(filtrarPorDono(itens, 'a', dono, [ana, rex])).toEqual([{ d: 'a' }]);
    expect(filtrarPorDono(itens, 'todos', dono, [])).toHaveLength(4);
  });
  it('no filtro vai o primeiro nome, sem confundir ninguém', () => {
    const nomes = (...lista: string[]) => [...nomesDoFiltro(lista.map((nome, i) => ({ id: String(i), nome }))).values()];
    expect(nomes('Maria Aparecida da Conceição', 'Rex')).toEqual(['Maria', 'Rex']);
    expect(nomes('Vó Lu', 'Tia Bete Souza', 'Dona Neide')).toEqual(['Vó Lu', 'Tia Bete', 'Dona Neide']);
    expect(nomes('Ana Lima', 'ana Souza', 'Davi')).toEqual(['Ana Lima', 'ana Souza', 'Davi']);
  });
  it('sem dois donos na lista, não tem filtro', () => {
    expect(opcoesDoFiltro([{ d: 'a' }], dono, [ana, rex])).toEqual([]);
    expect(opcoesDoFiltro([{ d: null }], dono, [ana])).toEqual([]);
  });

  it('dono de prazo de guia: gente viva; guia de morte nunca tem dono', () => {
    const todos = [eu, ana, rex, { ...ana, id: 'x', falecimento: '2026-01-01' }];
    expect(donosDoGuia('cnh-vencida', todos).map((p) => p.id)).toEqual(['e', 'a']);
    expect(donosDoGuia('pensao-morte-inventario', todos)).toEqual([]);
    expect(donosDoGuia('pensao-por-morte', todos)).toEqual([]);
  });

  it('busca pelo nome, pelo parentesco e pelo bicho, sem acento', () => {
    expect(buscarPessoas([eu, ana, rex], 'filha').map((p) => p.id)).toEqual(['a']);
    expect(buscarPessoas([eu, ana, rex], 'cach').map((p) => p.id)).toEqual(['r']);
    expect(buscarPessoas([eu, ana, rex], ' ')).toEqual([]);
  });
});

describe('de quem é a ficha de emergência', () => {
  const p = (id: string, nome: string, perfil: string, falecimento: string | null = null) => ({ id, nome, perfil, falecimento }) as never;
  const rotulos = (...lista: never[]) => opcoesDaFicha(lista).map((o: { valor: string; rotulo: string }) => [o.valor, o.rotulo]);

  it('sem outra pessoa viva não há escolha', () => {
    expect(rotulos()).toEqual([]);
    expect(rotulos(p('1', 'Ana Lima', 'titular'), p('2', 'Rex', 'pet'), p('3', 'João', 'outro', '2026-01-01'))).toEqual([]);
  });

  it('a de quem usa o aparelho vem primeiro, com o nome dele quando existe', () => {
    expect(rotulos(p('2', 'Bia Lima', 'filho'), p('1', 'Ana Lima', 'titular'))).toEqual([['aparelho', 'Ana'], ['2', 'Bia']]);
    expect(rotulos(p('2', 'Bia Lima', 'filho'))).toEqual([['aparelho', 'Eu'], ['2', 'Bia']]);
  });
});

describe('documentos essenciais', () => {
  it('escola só pra filho menor ou sem idade; RG Animal só pra cão e gato', () => {
    const ids = (p: PessoaNaTela) => essenciaisDe(p, HOJE).map((e) => e.id);
    expect(ids(ana)).toEqual(['identidade', 'certidao', 'saude', 'vacina', 'escola']);
    expect(ids({ ...ana, nascimento: null })).toContain('escola');
    expect(ids({ ...ana, nascimento: '2008-12-24' })).not.toContain('escola');
    expect(ids(eu)).toEqual(['identidade', 'certidao', 'saude', 'vacina']);
    expect(ids(rex)).toEqual(['rg-animal', 'vacina']);
    expect(ids({ ...rex, especie: 'Coelho' })).toEqual(['vacina']);
  });

  it('no lugar de sempre; "Não tem" sai da conta; casamento vale pra adulto', () => {
    const r = situacaoDosEssenciais(
      { ...eu, naoTem: ['saude'] },
      [{ tipoDocumento: 'Certidão de casamento' }, { tipoDocumento: 'CNH' }],
      HOJE
    );
    expect(r.itens.map((i) => [i.id, i.estado])).toEqual([
      ['identidade', 'falta'],
      ['certidao', 'guardado'],
      ['saude', 'nao-tem'],
      ['vacina', 'falta'],
    ]);
    expect([r.guardados, r.total]).toEqual([1, 3]);
    expect(textoDosEssenciais(1, 3)).toBe('Faltam 2 de 3.');
    expect(textoDosEssenciais(2, 3)).toBe('Falta 1 de 3.');
    expect(textoDosEssenciais(3, 3)).toBe('Os 3 estão guardados.');
  });
});

describe('pastas vazias do perfil sem documento', () => {
  const de = (p: PessoaNaTela) => pastasVazias(p, HOJE).map((x) => [x.nome, x.tipos.length]);
  it('adulto, criança e bicho têm as deles, só com tipo que existe', () => {
    expect(de(eu)).toEqual([['Identidade', 3], ['Registro civil', 2], ['Saúde', 3]]);
    expect(de(ana)).toEqual([['Identidade', 2], ['Registro civil', 1], ['Saúde', 3], ['Escola', 1]]);
    expect(de(rex)).toEqual([['Identidade', 2], ['Saúde', 3], ['Viagem', 3]]);
    expect(de({ ...rex, especie: 'Coelho' })).toEqual([['Saúde', 3]]);
    for (const p of [eu, ana, rex]) for (const x of pastasVazias(p, HOJE)) for (const t of x.tipos) expect(TIPOS_DOCUMENTO).toContain(t);
  });
  it('o que a pessoa não tem não vira pasta', () => {
    expect(de({ ...eu, naoTem: ['certidao', 'vacina'] })).toEqual([['Identidade', 3], ['Saúde', 2]]);
    expect(de({ ...rex, naoTem: ['rg-animal', 'vacina'] })).toEqual([]);
  });
});

describe('o quadro do essencial', () => {
  it('o fim do nome desce inteiro', () => {
    expect(essencialNoQuadro('Certidão de nascimento ou casamento')).toBe('Certidão de nascimento ou\u00a0casamento');
    expect(essencialNoQuadro('Carteira de vacinação')).toBe('Carteira de\u00a0vacinação');
    expect(essencialNoQuadro('RG ou CIN')).toBe('RG ou\u00a0CIN');
    expect(essencialNoQuadro('RG Animal')).toBe('RG Animal');
  });
  it('a validade só aparece quando vence logo ou já venceu', () => {
    expect(situacaoDoGuardado(null, HOJE)).toBe('guardado');
    expect(situacaoDoGuardado('2031-03-14', HOJE)).toBe('guardado');
    expect(situacaoDoGuardado('2027-01-14', HOJE)).toBe('vence em 21 dias');
    expect(situacaoDoGuardado('2026-12-01', HOJE)).toBe('venceu em 01/12/2026');
  });
});

describe('perguntas', () => {
  it('bicho e foto só no pet ao criar; depois a foto vale pra todos', () => {
    expect(perguntasDaPessoa('filho', true)).toEqual(['quem', 'nome', 'nascimento']);
    expect(perguntasDaPessoa('pet', true)).toEqual(['quem', 'nome', 'especie', 'nascimento', 'foto']);
    expect(perguntasDaPessoa('filho', false)).toEqual(['quem', 'nome', 'nascimento', 'foto']);
  });
  it('"Eu" some depois que já existe, menos pra quem está sendo editado', () => {
    expect(perfisQuePodem([eu]).map((o) => o.valor)).not.toContain('titular');
    expect(perfisQuePodem([eu], 'e').map((o) => o.valor)).toContain('titular');
  });
});

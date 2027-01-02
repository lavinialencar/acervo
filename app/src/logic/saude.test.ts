// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { carteiraEmPdf } from './carteiraEmPdf';
import { larguraDoTexto, quebrarTexto } from './pdf';
import {
  ajudaDaPerguntaSaude,
  oQueFalta,
  perguntasDaSaude,
  rascunhoDe,
  respostaDaSaude,
  respostasDe,
  rotuloDaPerguntaSaude,
  saudeEmBranco,
  textoDaPerguntaSaude,
} from './perguntasSaude';
import { avisoDoResumo, comecoDoPeriodo, contagemDoResumo, doPeriodo, resumoEmPdf } from './resumoDeSaude';
import {
  dosesPorVacina,
  carimboDaData,
  dosesAnteriores,
  ehDeSaude,
  fraseDaFicha,
  fraseDasVacinas,
  fraseDoArquivado,
  fraseDoRegistro,
  idDaProxima,
  doseDaProxima,
  limparSaude,
  ordenarPorData,
  ordenarRemedios,
  periodo,
  textoDaProxima,
  SAUDE_EM_BRANCO,
  TIPOS_SAUDE,
  type RegistroSaude,
  type TipoSaude,
  proximaNaCarteira,
} from './saude';

// Gente, bicho e registros inventados.
const hoje = new Date(2026, 11, 24);
let n = 0;
const reg = (tipo: TipoSaude, d: Partial<RegistroSaude>): RegistroSaude => ({
  ...SAUDE_EM_BRANCO,
  id: `r${++n}`,
  pessoaId: 'p1',
  tipo,
  arquivadoEm: null,
  criado_em: `2026-01-01T00:00:${String(n % 60).padStart(2, '0')}Z`,
  atualizado_em: '2026-01-01',
  nome: 'X',
  ...d,
});

describe('perguntas', () => {
  const tudo = { ...SAUDE_EM_BRANCO, toma: 'parou' as const };

  it('vermífugo e antipulgas só no pet; por que parou, só se parou; a marca, só depois', () => {
    const de = (tipo: TipoSaude, d = SAUDE_EM_BRANCO, pet = false, criando = true) => perguntasDaSaude(tipo, d, { pet, criando });
    expect(de('vacina')).toEqual(['nome', 'dose', 'data', 'lote', 'local', 'proxima', 'observacao']);
    expect(de('vacina', SAUDE_EM_BRANCO, true)[0]).toBe('categoria');
    expect(de('vacina', { ...SAUDE_EM_BRANCO, categoria: 'vermifugo' }, true)).not.toContain('dose');
    expect(de('vacina', SAUDE_EM_BRANCO, false, false)).toContain('marca');
    expect(de('remedio')).not.toContain('motivo');
    expect(de('remedio', tudo)).toEqual(expect.arrayContaining(['fim', 'motivo']));
  });

  it('toda pergunta tem texto, rótulo e resposta em branco', () => {
    for (const tipo of TIPOS_SAUDE) {
      for (const p of perguntasDaSaude(tipo, tudo, { pet: true, criando: false })) {
        expect(textoDaPerguntaSaude(p, tipo, tudo)).toMatch(/\?$/);
        expect(rotuloDaPerguntaSaude(p, tipo)).toBeTruthy();
        expect(respostaDaSaude(p, tudo)).toBeTruthy();
        if (p !== 'categoria') expect(saudeEmBranco(p, rascunhoDe())).toBe(true);
      }
    }
  });

  it('segura no nome, na data pela metade e nas datas trocadas', () => {
    const r = rascunhoDe();
    expect(oQueFalta('nome', r, hoje)).toBe('Escreva o nome.');
    expect(oQueFalta('lote', r, hoje)).toBeNull();
    expect(oQueFalta('data', r, hoje)).toBeNull();
    const comData = { ...r, datas: { ...r.datas, data: { dia: '10', mes: '', ano: '2026' } } };
    expect(oQueFalta('data', comData, hoje)).toMatch('Confira a data');
    const trocadas = { ...r, datas: { ...r.datas, data: { dia: '10', mes: '1', ano: '2026' }, proxima: { dia: '9', mes: '1', ano: '2026' } } };
    expect(oQueFalta('proxima', trocadas, hoje)).toMatch('a próxima é antes');
    expect(respostasDe(trocadas, hoje)).toMatchObject({ data: '2026-01-10', proxima: '2026-01-09' });
    // A próxima é o dia inteiro que está no papel: só o ano não vale.
    const soAno = { ...r, datas: { ...r.datas, proxima: { dia: '', mes: '', ano: '2027' } } };
    expect(oQueFalta('proxima', soAno, hoje)).toMatch('Confira a data');
  });

  it('diz que não calcula reforço', () => {
    expect(ajudaDaPerguntaSaude('proxima', 'vacina')).toMatch('não calcula reforço');
  });
});

describe('listas e frases', () => {
  it('a mais nova em cima, sem data no fim; o que toma e o destacado antes', () => {
    expect(ordenarPorData([reg('vacina', { nome: 'a', data: '2020' }), reg('vacina', { nome: 'b' }), reg('vacina', { nome: 'c', data: '2024-05' })]).map((r) => r.nome)).toEqual(['c', 'a', 'b']);
    const remedios = [
      reg('remedio', { nome: 'parou', toma: 'parou', continuo: true, data: '2026' }),
      reg('remedio', { nome: 'comum', toma: 'toma', data: '2025' }),
      reg('remedio', { nome: 'forte', toma: 'toma', forte: true, data: '2020' }),
    ];
    expect(ordenarRemedios(remedios).map((r) => r.nome)).toEqual(['forte', 'comum', 'parou']);
  });

  it('dose anterior é da mesma vacina, com data que dá pra comparar', () => {
    const nova = reg('vacina', { nome: 'Múltipla', data: '2026-05-10' });
    const outras = [
      reg('vacina', { nome: 'multipla', data: '2025' }),
      reg('vacina', { nome: 'Múltipla', data: '2026' }),
      reg('vacina', { nome: 'Múltipla' }),
      reg('vacina', { nome: 'Outra', data: '2025' }),
      reg('vacina', { nome: 'Múltipla', categoria: 'vermifugo', data: '2025' }),
    ];
    expect(dosesAnteriores(nova, outras)).toEqual([outras[0]]);
  });

  it('frases sem conta e sem julgamento', () => {
    expect(periodo({ data: '2024-05', fim: '2026-10-02', toma: 'parou' })).toBe('de 05/2024 a 02/10/2026');
    expect(periodo({ data: '2021', fim: null, toma: 'toma' })).toBe('desde 2021');
    expect(fraseDoRegistro(reg('vacina', { dose: '2ª dose', data: '2026-01-10', local: 'Posto Central' }))).toBe('2ª dose, 10/01/2026, Posto Central');
    expect(fraseDoRegistro(reg('vacina', { categoria: 'vermifugo', naoSeiData: true }))).toBe('Vermífugo, sem saber a data');
    expect(fraseDoRegistro(reg('condicao', {}))).toBe('');
    expect(fraseDoRegistro(reg('alergia', { reacaoDe: 'alergia', reacao: 'Mancha no braço' }))).toBe('Mancha no braço');
    expect(fraseDoArquivado(reg('alergia', { reacaoDe: 'nao-caiu-bem' }))).toBe('Não caiu bem');
    expect(fraseDoArquivado(reg('cirurgia', { data: '2015' }))).toBe('Cirurgia. 2015');
    expect(fraseDasVacinas([], [], false)).toBe('A foto da carteira e as doses');
    expect(fraseDasVacinas([reg('vacina', { data: '2026-01-10' })], ['2027-02-01', '2027-01-10'], true)).toBe('Próxima data anotada: 10/01/2027');
    expect(fraseDaFicha([reg('condicao', {}), reg('alergia', { reacaoDe: 'nao-caiu-bem' }), reg('remedio', { toma: 'parou' })])).toBe(
      '1 condição, 1 coisa que não caiu bem, 1 remédio de antes'
    );
  });

  it('o prazo da dose é reconhecido pelo id', () => {
    expect(ehDeSaude({ id: idDaProxima('abc') })).toBe(true);
    expect(doseDaProxima(idDaProxima('abc'))).toBe('abc');
    expect(ehDeSaude({ id: 'doc:abc:validade' })).toBe(false);
  });

  it('limpar guarda só o que é do tipo', () => {
    expect(limparSaude('cirurgia', { nome: 'X', lote: 'L', proxima: '2027-01-01', quem: 'Dra. Bia' })).toEqual({ ...SAUDE_EM_BRANCO, nome: 'X', quem: 'Dra. Bia' });
  });
});

describe('resumo pra consulta', () => {
  const todos = [
    reg('condicao', { nome: 'C', data: '2010' }),
    reg('alergia', { nome: 'A', reacaoDe: 'alergia' }),
    reg('remedio', { nome: 'atual', toma: 'toma', data: '2015' }),
    reg('remedio', { nome: 'velho', toma: 'parou', data: '2015', fim: '2018-03' }),
    reg('remedio', { nome: 'parou agora', toma: 'parou', data: '2015', fim: '2026-11' }),
    reg('vacina', { nome: 'nova', data: '2026-10-01' }),
    reg('vacina', { nome: 'velha', data: '2020-10-01' }),
    reg('cirurgia', { nome: 'sem data' }),
  ];

  it('condição e alergia sempre; o resto, se foi no período ou não tem data', () => {
    expect(comecoDoPeriodo('3', new Date(2026, 4, 31))).toBe('2026-02-28');
    expect(comecoDoPeriodo('12', hoje)).toBe('2025-12-24');
    expect(doPeriodo(todos, '3', hoje).map((r) => r.nome)).toEqual(['C', 'A', 'atual', 'parou agora', 'nova', 'sem data']);
    expect(doPeriodo(todos, 'tudo', hoje)).toHaveLength(8);
    expect(contagemDoResumo(todos).map((l) => l.quantos)).toEqual([1, 1, 0, 3, 2, 1]);
  });

  it('leva a frase da tela 4', () => {
    expect(avisoDoResumo({ perfil: 'titular' })).toBe('Registro feito pela própria pessoa. Não substitui avaliação profissional.');
    expect(avisoDoResumo({ perfil: 'pet' })).toBe('Registro feito pela família. Não substitui avaliação profissional.');
  });
});

describe('PDF', () => {
  it('mede e quebra o texto', () => {
    expect(larguraDoTexto('Ação', 1000)).toBe(667 + 500 + 556 + 556);
    expect(quebrarTexto('uma frase que não cabe', 60, 10).every((l) => larguraDoTexto(l, 10) <= 60)).toBe(true);
    expect(quebrarTexto('inconstitucionalissimamente', 40, 10).join('')).toBe('inconstitucionalissimamente');
  });

  it('o índice do arquivo aponta pra cada objeto, com várias folhas', () => {
    const pessoa = { id: 'p1', nome: 'Rex 🐶', perfil: 'pet' as const, especie: 'Cachorro' };
    const doses = Array.from({ length: 80 }, (_, i) => reg('vacina', { nome: `Vacina ${i}`, data: '2026-01-10', lote: 'L'.repeat(40) }));
    const bytes = carteiraEmPdf({ pessoa, fotoDoPerfil: null, doses, fotos: [], pdfs: 1, hoje });
    const texto = new TextDecoder('latin1').decode(bytes);
    expect(texto.startsWith('%PDF-1.4')).toBe(true);
    const indice = Number(/startxref\n(\d+)/.exec(texto)![1]);
    expect(texto.slice(indice, indice + 4)).toBe('xref');
    const lugares = [...texto.slice(indice).matchAll(/^(\d{10}) 00000 n /gm)].map((m) => Number(m[1]));
    lugares.forEach((l, i) => expect(texto.slice(l, l + 10)).toContain(`${i + 1} 0 obj`));
    expect(Number(/\/Count (\d+)/.exec(texto)![1])).toBeGreaterThan(3);
    expect(resumoEmPdf(pessoa, [], '3', hoje).length).toBeGreaterThan(500);
  });
});

describe('a data da próxima, dita como está no papel', () => {
  const em = (dias: number) => new Date(2026, 11, 24 + dias).toISOString();
  it.each([
    [-3, 'A data anotada era 21/12/2026'],
    [0, 'A data anotada é hoje, 24/12/2026'],
    [1, 'A data anotada é amanhã, 25/12/2026'],
    [6, 'A data anotada é 30/12/2026, daqui a 6 dias'],
  ])('a %i dias', (dias, texto) => {
    expect(textoDaProxima(em(dias), new Date(2026, 11, 24, 15))).toBe(texto);
  });
});

describe('os selos das doses (01/01/2027)', () => {
const dose = (id: string, nome: string, data: string | null, proxima: string | null = null) =>
    ({ ...rascunhoDe({ categoria: 'vacina' }).resp, id, pessoaId: 'p', tipo: 'vacina', nome, data, proxima, arquivadoEm: null, criado_em: '', atualizado_em: '' }) as unknown as RegistroSaude;

  it('o carimbo aceita data inteira, mês, ano e nenhuma', () => {
    expect(carimboDaData({ data: '2026-12-24' }).linhas).toEqual(['24/12', '2026']);
    expect(carimboDaData({ data: '2026-12' }).linhas).toEqual(['dez', '2026']);
    expect(carimboDaData({ data: '2009' }).linhas).toEqual(['2009']);
    expect(carimboDaData({ data: null })).toMatchObject({ escrita: false, falada: 'sem data' });
  });

  it('a próxima do papel sai quando a dose seguinte já está anotada', () => {
    const primeira = dose('1', 'Hepatite B', '2026-12-24', '2027-01-23');
    expect(proximaNaCarteira(primeira, [primeira])).toBe('23/01/2027');
    expect(proximaNaCarteira(primeira, [primeira, dose('2', 'BCG', '2027-01-25')])).toBe('23/01/2027');
    expect(proximaNaCarteira(primeira, [primeira, dose('3', 'hepatite b ', '2027-01-25')])).toBeNull();
    expect(proximaNaCarteira(dose('4', 'BCG', '2026-12-24'), [])).toBeNull();
  });
});

describe('as doses por vacina (parte 170)', () => {
  it('uma vacina por bloco, mesmo escrita de outro jeito; dentro, da mais antiga pra mais nova', () => {
    const d = (id: string, nome: string, data: string | null, categoria: 'vacina' | 'vermifugo' = 'vacina') => ({ ...reg('vacina', { nome, data, categoria }), id });
    const grupos = dosesPorVacina([d('a', 'gripe', '2025-06-20'), d('b', 'HPV', '2026-12-02'), d('c', 'Gripe', '2026-06-15'), d('e', 'Gripe', null), d('f', 'Gripe', '2026-07', 'vermifugo')]);
    expect(grupos.map((g) => [g.nome, g.doses.map((x) => x.id).join('')])).toEqual([
      ['HPV', 'b'],
      ['Gripe', 'f'],
      ['Gripe', 'ace'],
    ]);
  });
});

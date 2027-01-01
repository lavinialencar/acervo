// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => ({}));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));

import { TIPOS_DOCUMENTO } from '../db/documentos';
import type { Palavra } from './leitura/tipos';
import { linhasDoPdf } from './leitura/lerNoAparelho.web';
import { lerLinhaDaMaquina, reconhecer, segmentoDaConta } from './reconhecer';

// Uma folha de mentira: cada linha é uma lista de [coluna, texto], com letra de 8 de largura por 12 de altura e 20 entre
// uma linha e outra.
type Pedaco = [number, string];
const folha = (...linhas: (string | Pedaco[])[]): Palavra[][] =>
  linhas.map((l, n) =>
    (typeof l === 'string' ? ([[0, l]] as Pedaco[]) : l).flatMap(([x, texto]) =>
      [...texto.matchAll(/\S+/g)].map((m) => ({ t: m[0], x0: x + m.index * 8, x1: x + (m.index + m[0].length) * 8, y0: n * 20, y1: n * 20 + 12 }))
    )
  );
const HOJE = new Date(2026, 11, 24);
const gente = [
  { id: 'ana', nome: 'Ana', perfil: 'titular' as const, nascimento: '1990-03-11' },
  { id: 'joao', nome: 'João Exemplo', perfil: 'conjuge' as const },
  { id: 'pedro', nome: 'Pedro', perfil: 'filho' as const },
  { id: 'mel', nome: 'Mel', perfil: 'pet' as const },
];
const ler = (f: Palavra[][], pessoas = gente) => reconhecer(f, pessoas, HOJE);

const CNH = folha(
  'CARTEIRA NACIONAL DE HABILITAÇÃO',
  [[0, 'NOME E SOBRENOME'], [400, '1ª HABILITAÇÃO']],
  [[0, 'ANA EXEMPLO DA SILVA'], [400, '02/05/2009']],
  [[0, 'DATA EMISSÃO'], [200, 'VALIDADE'], [400, 'ACC']],
  [[0, '15/08/2026'], [200, '14/08/2031'], [400, '---']],
  'FILIAÇÃO',
  'JOÃO EXEMPLO DA SILVA'
);

describe('reconhecer', () => {
  it('CNH: a validade é a data embaixo do rótulo, não a primeira da linha; o pai na filiação não é o dono', () => {
    expect(ler(CNH)).toEqual({ certeza: 'certo', tipo: 'CNH', nome: 'CNH', donoId: 'ana', validade: '2031-08-14', olhar: [] });
  });

  it('data que não é a última do papel não vira validade: o rótulo pegou a coluna errada', () => {
    const torta = folha('CARTEIRA NACIONAL DE HABILITAÇÃO', [[0, 'VALIDADE'], [200, 'DATA EMISSÃO']], [[0, '15/08/2026'], [200, '14/08/2031']]);
    expect(ler(torta).validade).toBeNull();
  });

  it('duas datas à mesma distância do rótulo: nenhuma', () => {
    const dubia = folha('CARTEIRA NACIONAL DE HABILITAÇÃO', [[100, 'VALIDADE']], [[60, '15/08/2026'], [140, '14/08/2031']]);
    expect(ler(dubia).validade).toBeNull();
  });

  it('passaporte: a linha de baixo diz a validade e o nascimento, cada um com o dígito dele', () => {
    const maquina = 'ZZ000000<0BRA9003118F3409017<<<<<<<<<<<<<<00';
    expect(lerLinhaDaMaquina([maquina], HOJE)).toEqual({ tipo: 'Passaporte', nascimento: '1990-03-11', validade: '2034-09-01' });
    expect(ler(folha('PASSAPORTE PASSPORT', maquina))).toMatchObject({ certeza: 'certo', tipo: 'Passaporte', donoId: 'ana', validade: '2034-09-01' });
    // Um número lido errado: a conta não fecha, e o código não vale.
    expect(lerLinhaDaMaquina([maquina.replace('340901', '840901')], HOJE)).toBeNull();
    expect(lerLinhaDaMaquina(['9003118F3605200BRA<<<<<<<<<<<8'], HOJE)?.tipo).toBe('RG ou CIN');
  });

  it('conta de consumo pelo código de barras, sem data: vencimento é de pagar', () => {
    const conta = folha('LUZ DE MENTIRA S.A.', 'VENCIMENTO 10/01/2027', '83680000001 7 87420000000 6 00000000000 0 00000000000 0');
    expect(ler(conta)).toEqual({ certeza: 'certo', tipo: 'Comprovante de residência', nome: 'Conta de luz ou gás', donoId: null, validade: null, olhar: [] });
    expect(segmentoDaConta(['82680000001 7 87420000000 6 00000000000 0 00000000000 0'])).toBeNull();
  });

  it('apólice e contrato: vale o fim do período', () => {
    expect(ler(folha('APÓLICE DE SEGURO AUTO', 'SEGURADO', 'ANA EXEMPLO', 'VIGÊNCIA', 'Das 24h de 30/06/2026 às 24h de 30/06/2027'))).toMatchObject({
      certeza: 'confira',
      olhar: ['tipo'],
      validade: '2027-06-30',
      donoId: 'ana',
    });
    const contrato = folha('CONTRATO DE LOCAÇÃO', 'início em 1º de março de 2026 e término em 31 de agosto de 2028', 'Belém, 20 de fevereiro de 2026');
    expect(ler(contrato)).toMatchObject({ tipo: 'Contrato', nome: 'Contrato de aluguel', validade: '2028-08-31' });
  });

  // Achado em 31/12/2026 com um PDF de contrato no app no ar: "31 de março" no fim da linha e "de 2027" no começo da outra.
  // O app só lia data inteira numa linha, então sobrava o começo do contrato, e ele sugeria o começo como fim.
  describe('contrato com a data partida entre duas linhas', () => {
    const contrato = (...prazo: string[]) =>
      ler(folha('CONTRATO DE LOCAÇÃO', 'LOCATÁRIA: Ana', ...prazo, 'data em que o imóvel será devolvido.', 'Recife, 1º de outubro de 2024.')).validade;
    const inicio = 'com início em 1º de outubro de 2024 e término em';
    it.each([
      ['depois do dia', [`${inicio} 31`, 'de março de 2027,']],
      ['depois do primeiro "de"', [`${inicio} 31 de`, 'março de 2027,']],
      ['depois do mês', [`${inicio} 31 de março`, 'de 2027,']],
      ['depois do segundo "de"', [`${inicio} 31 de março de`, '2027,']],
      ['antes do dia', [inicio, '31 de março de 2027,']],
      ['no começo do contrato, e não no fim', ['com início em 1º de outubro', 'de 2024 e término em 31 de março de 2027,']],
    ])('quebra %s', (_, prazo) => expect(contrato(...prazo)).toBe('2027-03-31'));
    it('não junta o fim de uma linha com um ano solto da outra', () => {
      expect(contrato(`${inicio} 31 de março`, '2027 foi o ano combinado,')).toBeNull();
    });
    it('sem achar o fim, não sugere o começo nem o dia da assinatura', () => {
      expect(contrato(`${inicio} 31 de marco d`, 'e 2O27,')).toBeNull();
      expect(contrato('por 12 meses, com vigência a partir de 01/11/2024,')).toBeNull();
    });
    it('começo e fim na mesma linha ou em linhas seguidas: vale o fim', () => {
      expect(contrato('Início 01/10/2024 Término 31/03/2027')).toBe('2027-03-31');
      expect(contrato('Início da vigência 01/10/2024', 'Fim da vigência 31/03/2027')).toBe('2027-03-31');
      expect(contrato('Término: 31/03/2027')).toBe('2027-03-31');
      expect(contrato('Início: 01/10/2024 Término: 31/03/2027')).toBe('2027-03-31');
      expect(contrato('Vigência', 'Início: 01/11/2024')).toBeNull();
    });
  });

  it('a carteirinha do plano também traz o Cartão Nacional de Saúde, e continua sendo do plano', () => {
    const plano = folha('BENEFICIÁRIO', 'PEDRO EXEMPLO', [[0, 'ACOMODAÇÃO'], [200, 'VALIDADE']], [[0, 'ENFERMARIA'], [200, '31/12/2028']], 'CARTÃO NACIONAL DE SAÚDE');
    expect(ler(plano)).toMatchObject({ tipo: 'Carteirinha do plano de saúde', donoId: 'pedro', validade: '2028-12-31', olhar: ['tipo'] });
    expect(ler(folha('CARTÃO NACIONAL DE SAÚDE', 'NOME', 'ANA')).tipo).toBe('Cartão do SUS');
  });

  it('RG Animal é do bicho, mesmo com o tutor escrito', () => {
    expect(ler(folha('RG Animal, SinPatinhas', 'NOME', 'MEL', 'TUTOR', 'ANA EXEMPLO DA SILVA'))).toMatchObject({ certeza: 'certo', tipo: 'RG Animal', donoId: 'mel' });
  });

  it('papel de viagem do bicho não vira passaporte de gente', () => {
    expect(ler(folha('PASSAPORTE PARA TRÂNSITO DE CÃES E GATOS', 'REPÚBLICA FEDERATIVA DO BRASIL', 'NOME', 'MEL'))).toMatchObject({ tipo: 'Passaporte de cão ou gato', donoId: 'mel' });
    expect(ler(folha('CERTIFICADO VETERINÁRIO INTERNACIONAL', 'NOME', 'MEL', 'PROPRIETÁRIO', 'ANA EXEMPLO DA SILVA'))).toMatchObject({ tipo: 'Certificado Veterinário Internacional (CVI)', donoId: 'mel' });
    expect(ler(folha('ATESTADO DE SAÚDE', 'CRMV', 'NOME', 'MEL')).tipo).toBe('Atestado de saúde animal');
    // Sem o registro do veterinário, atestado de saúde é de gente, e não há tipo pra ele.
    expect(ler(folha('ATESTADO DE SAÚDE', 'NOME', 'ANA')).tipo).not.toBe('Atestado de saúde animal');
  });

  it('dois nomes da família sem rótulo que diga de quem é: confira, sem escolher nenhum', () => {
    const r = ler(folha('CERTIDÃO DE CASAMENTO', 'ANA EXEMPLO DA SILVA', 'JOÃO EXEMPLO DE MENTIRA'));
    expect(r).toMatchObject({ certeza: 'confira', donoId: null, olhar: ['dono'] });
    // Nome composto no perfil só casa com o nome inteiro.
    expect(ler(folha('CERTIDÃO DE CASAMENTO', 'JOÃO DE OUTRA FAMÍLIA')).donoId).toBeNull();
  });

  it('nome do pai e da mãe na certidão não são o dono', () => {
    expect(ler(folha('CERTIDÃO DE NASCIMENTO', 'NOME', 'PEDRO EXEMPLO', 'NOME DA MÃE', 'ANA EXEMPLO'))).toMatchObject({ certeza: 'certo', donoId: 'pedro' });
  });

  it('sem ninguém cadastrado, o dono não vira dúvida', () => {
    expect(ler(CNH, [])).toMatchObject({ certeza: 'certo', donoId: null });
  });

  it('uma letra errada, ou uma palavra partida, ainda é o título', () => {
    expect(ler(folha('CARTEIRA NACIONAL DE HABILITAGAO', 'NOME', 'ANA')).tipo).toBe('CNH');
    expect(ler(folha('CERTIDÃO DE C ASAMENTO')).tipo).toBe('Certidão de casamento');
  });

  it('documento só citado no meio de um texto comprido não conta', () => {
    const texto = folha('Relatório do ano', ...Array.from({ length: 40 }, () => 'uma linha qualquer do texto'), 'apresente a certidão de casamento e a carteira de identidade');
    expect(ler(texto).certeza).toBe('nao');
  });

  it('papel sem nada conhecido, ou vazio, não ganha palpite', () => {
    expect(ler(folha('Lista da feira: banana, tomate, café')).certeza).toBe('nao');
    expect(ler([]).certeza).toBe('nao');
  });

  it('todo tipo que sai daqui existe na lista do app', () => {
    const titulos = ['RG Animal', 'Certidão de óbito', 'Carteira de Trabalho', 'Título eleitoral', 'Comprovante de situação cadastral no CPF', 'Histórico escolar', 'DANFE', 'Termo de garantia', 'CRLV', 'Unidade consumidora'];
    for (const t of titulos) expect(TIPOS_DOCUMENTO).toContain(ler(folha(t)).tipo);
  });
});

describe('linhasDoPdf', () => {
  it('junta as palavras da mesma altura, da esquerda pra direita, e separa o que veio num pedaço só', () => {
    const pedaco = (str: string, x: number, y: number) => ({ str, transform: [10, 0, 0, 10, x, y], width: str.length * 5, height: 10 });
    const linhas = linhasDoPdf([pedaco('14/08/2031', 200, 700), pedaco('DATA EMISSÃO', 0, 720), pedaco(' ', 90, 720), pedaco('VALIDADE', 200, 721), pedaco('15/08/2026', 0, 700)], 800);
    expect(linhas.map((l) => l.map((p) => p.t))).toEqual([['DATA', 'EMISSÃO', 'VALIDADE'], ['15/08/2026', '14/08/2031']]);
    expect(linhas[0][1]).toMatchObject({ x0: 25, x1: 60 });
  });
});

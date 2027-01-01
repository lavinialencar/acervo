// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import {
  abrir,
  comUmaResposta,
  continuar,
  emQualPergunta,
  naPrimeiraPergunta,
  nasRespostas,
  perguntaNaTela,
  podePular,
  podeVoltar,
  pular,
  respondeu,
  voltar,
  type Estado,
} from './umaPorVez';
import { lerValidade } from './dataTresCampos';
import {
  documentoOpcional,
  fichaNaPrimeiraVez,
  nomeDoDocumento,
  perguntasDaFicha,
  perguntaDaFicha,
  CAMPOS_FICHA,
  perguntasDoDocumento,
  type PerguntaDocumento,
} from './formularios';

// Sem ninguém cadastrado, o caminho de sempre, com 5 perguntas.
const ORDEM = perguntasDoDocumento({ tipo: 'CNH', temPessoas: false, criando: true });
type E = Estado<PerguntaDocumento>;
const naPergunta = (indice: number): E => ({
  tela: { qual: 'pergunta', indice },
  faltou: false,
});

describe('uma pergunta por vez (regra 6, item 1 de 21/12/2026)', () => {
  it('não avança sozinho: escolher o tipo deixa a pessoa na pergunta do tipo', () => {
    const antes = naPrimeiraPergunta<PerguntaDocumento>();
    const depois = respondeu(antes);
    expect(perguntaNaTela(ORDEM, depois.tela)).toBe('tipo');
    expect(depois.tela).toEqual(antes.tela);
  });

  it('não avança sozinho: terminar de digitar a data deixa a pessoa na validade', () => {
    const naValidade = naPergunta(1);
    expect(lerValidade('10', '01', '2031')).toMatchObject({
      iso: '2031-01-10',
      valida: true,
    });
    const depois = respondeu(naValidade);
    expect(perguntaNaTela(ORDEM, depois.tela)).toBe('validade');
  });

  it('só o Continuar leva à próxima pergunta, na ordem tipo, validade, arquivo, nome, observação', () => {
    let e = naPrimeiraPergunta<PerguntaDocumento>();
    const vistas: (string | null)[] = [perguntaNaTela(ORDEM, e.tela)];
    for (let i = 0; i < ORDEM.length - 1; i++) {
      const passo = continuar(ORDEM, e, true);
      expect(passo.salvar).toBe(false);
      e = passo.estado;
      vistas.push(perguntaNaTela(ORDEM, e.tela));
    }
    expect(vistas).toEqual(['tipo', 'validade', 'arquivo', 'nome', 'observacao']);
    expect(emQualPergunta(ORDEM, e.tela)).toEqual({ numero: 5, total: 5 });
    // Na última, o botão é o Salvar: grava e vai pra lista das respostas.
    const fim = continuar(ORDEM, e, true);
    expect(fim.salvar).toBe(true);
    expect(fim.estado.tela).toEqual({ qual: 'respostas' });
  });

  it('sem o tipo, Continuar fica na pergunta e liga o aviso; mexer na resposta desliga', () => {
    const passo = continuar(ORDEM, naPrimeiraPergunta<PerguntaDocumento>(), false);
    expect(passo.salvar).toBe(false);
    expect(perguntaNaTela(ORDEM, passo.estado.tela)).toBe('tipo');
    expect(passo.estado.faltou).toBe(true);
    expect(respondeu(passo.estado).faltou).toBe(false);
  });

  it('data pela metade segura o Continuar e diz por escrito o que falta', () => {
    const metade = lerValidade('10', '01', '');
    expect(metade.valida).toBe(false);
    expect(metade.iso).toBeNull();
    expect(metade.lida).toEqual({
      erro: 'Preencha dia, mês e ano.',
      campo: 'ano',
    });
    const passo = continuar(ORDEM, naPergunta(1), metade.valida);
    expect(perguntaNaTela(ORDEM, passo.estado.tela)).toBe('validade');
    expect(passo.estado.faltou).toBe(true);
    expect(passo.salvar).toBe(false);
    // Data que não existe também segura.
    expect(lerValidade('31', '02', '2031').valida).toBe(false);
  });

  it('validade vazia passa: o documento fica sem validade', () => {
    expect(lerValidade('', '', '')).toEqual({
      iso: null,
      valida: true,
      lida: null,
    });
    const passo = continuar(ORDEM, naPergunta(1), lerValidade('', '', '').valida);
    expect(perguntaNaTela(ORDEM, passo.estado.tela)).toBe('arquivo');
  });

  it('Pular só na opcional em branco e nunca na última, onde o botão já salva', () => {
    expect(podePular(ORDEM, naPergunta(0).tela, documentoOpcional('tipo'), true)).toBe(false);
    expect(podePular(ORDEM, naPergunta(1).tela, documentoOpcional('validade'), true)).toBe(true);
    expect(podePular(ORDEM, naPergunta(1).tela, documentoOpcional('validade'), false)).toBe(false);
    expect(podePular(ORDEM, naPergunta(4).tela, documentoOpcional('observacao'), true)).toBe(false);
    expect(perguntaNaTela(ORDEM, pular(ORDEM, naPergunta(2)).tela)).toBe('nome');
  });

  it('Pergunta anterior volta uma; na primeira não há pra onde', () => {
    expect(podeVoltar(naPergunta(0).tela)).toBe(false);
    expect(perguntaNaTela(ORDEM, voltar(naPergunta(3)).tela)).toBe('arquivo');
    expect(voltar(naPergunta(0))).toEqual(naPergunta(0));
  });
});

describe('editar uma resposta só', () => {
  const guardadas = {
    tipo: 'CNH',
    nome: 'CNH da Ana',
    validade: '2031-01-10' as string | null,
    observacao: 'Original na gaveta',
  };

  it('tocar numa resposta abre só aquela pergunta, e Salvar volta pra lista', () => {
    const aberta = abrir<PerguntaDocumento>('validade');
    expect(perguntaNaTela(ORDEM, aberta.tela)).toBe('validade');
    expect(emQualPergunta(ORDEM, aberta.tela)).toBeNull();
    const passo = continuar(ORDEM, aberta, true);
    expect(passo.salvar).toBe(true);
    expect(passo.estado).toEqual(nasRespostas());
  });

  it('Salvar muda só a resposta aberta, mesmo com outras mexidas no rascunho', () => {
    const rascunho = {
      ...guardadas,
      validade: '2032-01-10',
      nome: 'mexido sem querer',
    };
    expect(comUmaResposta(guardadas, rascunho, 'validade')).toEqual({
      ...guardadas,
      validade: '2032-01-10',
    });
  });

  it('na pergunta sozinha, a data pela metade também segura o Salvar', () => {
    const passo = continuar(ORDEM, abrir<PerguntaDocumento>('validade'), lerValidade('', '03', '2032').valida);
    expect(passo.salvar).toBe(false);
    expect(passo.estado.tela).toEqual({ qual: 'uma', chave: 'validade' });
    expect(passo.estado.faltou).toBe(true);
  });

  it('Cancelar volta pra lista sem salvar', () => {
    expect(voltar(abrir<PerguntaDocumento>('nome'))).toEqual(nasRespostas());
  });
});

describe('respostas do documento e da ficha', () => {
  it('"De quem é" só com alguém cadastrado; o número, só no que se lê no balcão ou na edição', () => {
    const perguntas = (tipo: string, temPessoas: boolean, criando = true) => perguntasDoDocumento({ tipo, temPessoas, criando });
    expect(perguntas('CNH', true)).toEqual(['tipo', 'dono', 'validade', 'arquivo', 'nome', 'observacao']);
    expect(perguntas('Carteirinha do plano de saúde', false)).toEqual(['tipo', 'numero', 'validade', 'arquivo', 'nome', 'observacao']);
    expect(perguntas('CNH', true, false)).toHaveLength(7);
  });

  it('nome em branco vira o tipo, e o "Outro" vira "Documento"', () => {
    expect(nomeDoDocumento('  ', 'CNH')).toBe('CNH');
    expect(nomeDoDocumento('', 'Outro')).toBe('Documento');
    expect(nomeDoDocumento(' CNH da Ana ', 'CNH')).toBe('CNH da Ana');
  });

  it('a ficha pergunta a tela de bloqueio só no app de loja, por último', () => {
    expect(perguntasDaFicha(false)).toHaveLength(7);
    expect(perguntasDaFicha(true)).toHaveLength(8);
    expect(perguntasDaFicha(true)[7]).toBe('ativa');
  });

  it('a ficha de outra pessoa pergunta com o nome dela', () => {
    const campo = (chave: string) => CAMPOS_FICHA.find((c) => c.chave === chave)!;
    expect(perguntaDaFicha(campo('alergias'), 'Bia')).toBe('Bia tem alguma alergia?');
    expect(perguntaDaFicha(campo('alergias'), null)).toBe(campo('alergias').pergunta);
    expect(perguntaDaFicha(campo('contatoNome'), 'Bia')).toBe(campo('contatoNome').pergunta);
  });

  it('a ficha só abre nas perguntas quando nunca foi salva', () => {
    expect(fichaNaPrimeiraVez(null)).toBe(true);
    expect(fichaNaPrimeiraVez({ ativa: 0, dados: '{}' })).toBe(false);
  });
});

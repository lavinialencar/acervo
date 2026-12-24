// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import {
  comDataAchada,
  comLeitura,
  daPraLerDeNovo,
  documentosDoLote,
  gruposDoLote,
  ItemDoLote,
  juntar,
  marcarTodasAsDatas,
  nomeCurto,
  nomeLegivel,
  nomeNaTela,
  novoItem,
  oQueOlhar,
  parDe,
  porQueFora,
  responder,
  resumoDoLote,
  rotuloDeGuardar,
  separar,
  textoDosAvisos,
} from './lote';
import type { Reconhecido } from './reconhecer';

const arquivo = (nome: string, mime = 'image/jpeg') => ({ nome, mime, tamanho: 10, ler: async () => new Uint8Array() });
const item = (id: string, resto: Partial<ItemDoLote> = {}): ItemDoLote => ({ ...novoItem(id, arquivo(`IMG_${id}.jpg`), null), ...resto });
const rec = (r: Partial<Reconhecido>): Reconhecido => ({ certeza: 'certo', tipo: 'CNH', nome: 'CNH', donoId: 'ana', validade: null, olhar: [], ...r });

describe('nome de quem não foi reconhecido', () => {
  it.each([
    ['IMG_2041.HEIC', null],
    ['image.jpg', null],
    ['WhatsApp Image 2026-12-01 at 10.22.31.jpeg', null],
    ['20261201_102233.jpg', null],
    ['a1b2c3d4-e5f6-7890.pdf', null],
    ['Recibo_da_academia.pdf', 'Recibo da academia'],
    ['laudo joelho (1).pdf', 'Laudo joelho'],
    ['recibo-da-academia.pdf', 'Recibo da academia'],
  ])('%s vira %s', (nome, certo) => expect(nomeLegivel(nome)).toBe(certo));

  it('sem nome que preste, usa a posição na lista', () => {
    const itens = [item('1'), { ...item('2'), arquivo: arquivo('scan.pdf', 'application/pdf') }];
    expect(itens.map((i) => nomeNaTela(itens, i))).toEqual(['Foto 1', 'Documento 2']);
  });
});

describe('conferência', () => {
  const itens = [
    item('1', { lido: 'certo', certeza: 'certo', tipo: 'CNH', nome: 'CNH' }),
    item('2', { lido: 'confira', certeza: 'confira', tipo: 'Contrato', olhar: ['tipo'] }),
    item('3', { lido: 'nao' }),
  ];

  it('o resumo fecha a conta dos arquivos e diz que nada foi guardado', () => {
    const frase = 'Li 3 arquivos: 1 eu reconheci, 1 quero que você confira e 1 não reconheci. Nada foi guardado ainda.';
    expect(resumoDoLote(itens)).toBe(frase);
    // Responder muda o grupo, e não o que a leitura achou.
    expect(resumoDoLote(responder(itens, '3', { tipo: 'CPF' }))).toBe(frase);
    expect(resumoDoLote([...itens, item('4')])).toContain('Li 3 de 4 arquivos: 1 eu reconheci');
    expect(resumoDoLote([itens[0]])).toBe('Li 1 arquivo: 1 eu reconheci. Nada foi guardado ainda.');
    expect(resumoDoLote([item('1'), item('2')])).toBe('São 2 arquivos. Diga o que é cada um. Nada foi guardado ainda.');
  });

  it('os grupos vêm na ordem do que pede a pessoa, e cada arquivo aparece uma vez', () => {
    const lista = [...itens, item('4', { fora: true, repetido: { nome: 'RG', noAcervo: true } })];
    const grupos = gruposDoLote(lista);
    expect(grupos.map((g) => [g.titulo, g.itens.map((i) => i.id).join()])).toEqual([['Não reconheci', '3'], ['Confira', '2'], ['Tudo certo', '1'], ['Ficam de fora', '4']]);
    expect(porQueFora(lista[3])).toBe('Já está no Acervo, em "RG".');
    expect(gruposDoLote([item('1')])[0].titulo).toBe('Falta dizer o que é');
  });

  it('só volta a ler o que não foi lido nem respondido', () => {
    const lista = responder([itens[0], item('4'), item('5'), item('6', { quebrado: true, fora: true })], '5', { tipo: 'CPF' });
    expect(daPraLerDeNovo(lista).map((i) => i.id)).toEqual(['4']);
  });

  it('no fim, diz quantos têm aviso', () => {
    const v = (...datas: (string | null)[]) => textoDosAvisos(datas.map((validade) => ({ validade })));
    expect(v('2031-01-01', null, null)).toBe('1 tem aviso antes de vencer.');
    expect(v('2031-01-01', '2032-01-01', null)).toBe('2 têm aviso antes de vencer.');
    expect(v('2031-01-01')).toBe('O Acervo avisa antes de vencer.');
    expect(v(null, null)).toBe('Eles já estão na lista dos seus documentos.');
  });

  it('sem tipo entra como "Outro", com nome: nada trava o Guardar', () => {
    expect(documentosDoLote(itens).map((d) => [d.tipo, d.nome])).toEqual([['CNH', 'CNH'], ['Contrato', 'Contrato'], ['Outro', 'Foto 3']]);
    expect(rotuloDeGuardar(itens)).toBe('Guardar 3 documentos');
  });

  it('a data só entra no documento quando a pessoa marca', () => {
    const comData = [item('1', { tipo: 'CNH', validade: '2031-08-14' }), item('2', { tipo: 'CPF' })];
    expect(documentosDoLote(comData)[0].validade).toBeNull();
    expect(comDataAchada(comData)).toHaveLength(1);
    expect(documentosDoLote(marcarTodasAsDatas(comData, true)).map((d) => d.validade)).toEqual(['2031-08-14', null]);
  });

  it('o que ficou de fora não conta nem é guardado', () => {
    const lista = responder(itens, '1', { fora: true });
    expect(rotuloDeGuardar(lista)).toBe('Guardar 2 documentos');
    expect(rotuloDeGuardar(lista.map((i) => ({ ...i, fora: true })))).toBe('Nada pra guardar');
  });

  it('responder o que estava em dúvida tira o item de Confira; o nome escrito fica', () => {
    const duvida = [item('1', { certeza: 'confira', tipo: 'Contrato', nome: 'Contrato de aluguel', olhar: ['tipo', 'dono'] })];
    expect(oQueOlhar(duvida[0])).toBe('Confira o tipo e de quem é');
    const comTipo = responder(duvida, '1', { tipo: 'Apólice de seguro' });
    expect(comTipo[0]).toMatchObject({ certeza: 'confira', olhar: ['dono'], nome: '' });
    expect(nomeNaTela(comTipo, comTipo[0])).toBe('Apólice de seguro');
    expect(responder(comTipo, '1', { donoId: null })[0]).toMatchObject({ certeza: 'certo', olhar: [] });
    expect(responder(duvida, '1', { tipo: 'Contrato' })[0].nome).toBe('Contrato de aluguel');
  });

  it('aberto do perfil, o dono já está dito e não pede conferência', () => {
    const lido = comLeitura(novoItem('1', arquivo('a.jpg'), 'rex'), { linhas: [], miniatura: 'x' }, rec({ certeza: 'confira', olhar: ['dono'], donoId: 'ana' }), 'rex');
    expect(lido).toMatchObject({ donoId: 'rex', certeza: 'certo', miniatura: 'x' });
  });
});

describe('frente e verso', () => {
  const frente = item('f', { tipo: 'RG ou CIN', nome: 'RG ou CIN', certeza: 'confira', olhar: ['dono'] });
  const verso = item('v', { tipo: 'RG ou CIN', nome: 'RG ou CIN', certeza: 'certo', donoId: 'ana', validade: '2031-01-01', comValidade: true });

  it('sugere o par, e só quando é um só', () => {
    expect(parDe([frente, verso], frente)?.id).toBe('v');
    // Vários do mesmo tipo (o RG da casa toda): só o que foi fotografado logo antes ou logo depois.
    expect(parDe([frente, verso, { ...verso, id: 'w' }], frente)?.id).toBe('v');
    expect(parDe([{ ...verso, id: 'w' }, frente, verso], frente)).toBeNull();
    expect(parDe([{ ...frente, donoId: 'joao' }, verso], { ...frente, donoId: 'joao' })).toBeNull();
    const pdf = { ...frente, arquivo: arquivo('rg.pdf', 'application/pdf') };
    expect(parDe([pdf, verso], pdf)).toBeNull();
  });

  it('juntos viram um documento com os dois arquivos e a resposta mais completa', () => {
    const juntos = juntar([frente, verso], 'v', 'f');
    const docs = documentosDoLote(juntos);
    expect(docs).toHaveLength(1);
    expect(docs[0]).toMatchObject({ donoId: 'ana', validade: '2031-01-01', tipo: 'RG ou CIN' });
    expect(docs[0].arquivos.map((a) => a.nome)).toEqual(['IMG_f.jpg', 'IMG_v.jpg']);
    expect(juntos[0].certeza).toBe('certo');
    expect(rotuloDeGuardar(juntos)).toBe('Guardar 1 documento');
    expect(documentosDoLote(separar(juntos, 'v'))).toHaveLength(2);
  });

  it('juntar quem já tem outro junto leva todos, sem corrente', () => {
    const tres = juntar(juntar([frente, verso, item('x')], 'x', 'v'), 'v', 'f');
    expect(tres.filter((i) => i.juntoDe === 'f').map((i) => i.id)).toEqual(['v', 'x']);
    expect(juntar(tres, 'f', 'v')).toBe(tres);
  });
});

it('encurta o nome comprido no meio, com o fim à vista', () => {
  expect(nomeCurto('rgVerso-boa.jpg')).toBe('rgVerso-boa.jpg');
  expect(nomeCurto('WhatsApp Image 2026-12-01 at 10.22.31 (2).jpeg')).toBe('WhatsApp...2).jpeg');
});

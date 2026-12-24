// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { camposDaDataIncompleta, dataIncompletaBr, lerDataIncompleta } from './dataIncompleta';
import { lerValidade, type CampoDaData } from './dataTresCampos';
import {
  CATEGORIAS,
  DOSES,
  EFEITOS,
  erroEntreDatas,
  motivoDeParar,
  rotuloDe,
  SAUDE_EM_BRANCO,
  SITUACOES,
  TIPOS_DE_REACAO,
  TOMA_OU_PAROU,
  type DadosSaude,
  type TipoSaude,
} from './saude';
import { dataBr } from './validadeDocumento';

// As perguntas de cada registro de saúde (24/12/2026, DECISOES parte 133), uma por vez. Só o nome é obrigatório: papel
// antigo quase nunca tem tudo, e campo em branco é melhor que campo inventado.
export type PerguntaSaude =
  | 'categoria'
  | 'nome'
  | 'dose'
  | 'data'
  | 'lote'
  | 'marca'
  | 'local'
  | 'proxima'
  | 'quem'
  | 'situacao'
  | 'reacaoDe'
  | 'reacao'
  | 'comoToma'
  | 'destaque'
  | 'toma'
  | 'fim'
  | 'motivo'
  | 'efeito'
  | 'observacao';

const ORDEM: Record<TipoSaude, PerguntaSaude[]> = {
  condicao: ['nome', 'data', 'quem', 'situacao', 'observacao'],
  alergia: ['reacaoDe', 'nome', 'reacao', 'data', 'observacao'],
  remedio: ['nome', 'comoToma', 'destaque', 'data', 'toma', 'fim', 'motivo', 'efeito', 'observacao'],
  vacina: ['categoria', 'nome', 'dose', 'data', 'lote', 'marca', 'local', 'proxima', 'observacao'],
  cirurgia: ['nome', 'data', 'local', 'quem', 'observacao'],
};

export function perguntasDaSaude(
  tipo: TipoSaude,
  d: Pick<DadosSaude, 'categoria' | 'toma'>,
  { pet, criando }: { pet: boolean; criando: boolean }
): PerguntaSaude[] {
  return ORDEM[tipo].filter((p) => {
    // Vermífugo e antipulgas só existem no pet.
    if (p === 'categoria') return pet || d.categoria !== 'vacina';
    if (p === 'dose') return d.categoria === 'vacina';
    // A marca vem na etiqueta, junto do lote: quem quiser anota depois, na lista das respostas.
    if (p === 'marca') return !criando;
    if (p === 'fim' || p === 'motivo') return d.toma === 'parou';
    return true;
  });
}

export const saudeOpcional = (p: PerguntaSaude): boolean => p !== 'nome' && p !== 'reacaoDe' && p !== 'categoria';

const DO_TIPO: Record<TipoSaude, { nome: string; data: string }> = {
  condicao: { nome: 'Qual é a condição de saúde?', data: 'Quando veio o diagnóstico?' },
  alergia: { nome: 'Alergia a quê?', data: 'Quando foi?' },
  remedio: { nome: 'Qual é o remédio?', data: 'Quando começou?' },
  vacina: { nome: 'Qual vacina?', data: 'Quando foi?' },
  cirurgia: { nome: 'Qual foi a cirurgia?', data: 'Quando foi?' },
};

export function textoDaPerguntaSaude(p: PerguntaSaude, tipo: TipoSaude, d: DadosSaude): string {
  switch (p) {
    case 'nome':
      if (tipo === 'vacina' && d.categoria !== 'vacina') return `Qual ${rotuloDe(CATEGORIAS, d.categoria)!.toLowerCase()}?`;
      return tipo === 'alergia' && d.reacaoDe === 'nao-caiu-bem' ? 'O que não caiu bem?' : DO_TIPO[tipo].nome;
    case 'data':
      return DO_TIPO[tipo].data;
    case 'categoria':
      return 'O que foi aplicado?';
    case 'dose':
      return 'Qual dose?';
    case 'lote':
      return 'Qual é o lote?';
    case 'marca':
      return 'Qual é a marca?';
    case 'local':
      return 'Onde foi?';
    case 'proxima':
      return 'Tem próxima data escrita no papel?';
    case 'quem':
      return tipo === 'cirurgia' ? 'Quem operou?' : 'Quem deu o diagnóstico?';
    case 'situacao':
      return 'Como está hoje?';
    case 'reacaoDe':
      return 'É alergia ou não caiu bem?';
    case 'reacao':
      return 'O que aconteceu?';
    case 'comoToma':
      return 'Como está na receita?';
    case 'destaque':
      return 'Quer destacar esse remédio?';
    case 'toma':
      return 'Ainda toma?';
    case 'fim':
      return 'Quando parou?';
    case 'motivo':
      return 'Por que parou?';
    case 'efeito':
      return 'Funcionou?';
    case 'observacao':
      return 'Quer anotar mais alguma coisa?';
  }
}

export function ajudaDaPerguntaSaude(p: PerguntaSaude, tipo: TipoSaude): string | null {
  switch (p) {
    case 'nome':
      return tipo === 'vacina' ? 'Escreva como está na carteira.' : null;
    case 'data':
      return 'Se não lembrar do dia, só o ano já serve.';
    case 'fim':
      return 'Só o ano já serve.';
    case 'lote':
      return 'Fica na etiqueta colada na carteira.';
    case 'proxima':
      return 'Só a data que está escrita. O Acervo não calcula reforço. Com ela, o aviso vem 7 dias antes, na véspera e no dia.';
    case 'reacaoDe':
      return 'Ficam em listas separadas, pra ninguém confundir na consulta.';
    case 'comoToma':
      return 'Copie igual ao papel. O Acervo guarda e não confere.';
    case 'destaque':
      return 'Os destacados aparecem primeiro na ficha e no resumo pra consulta.';
    default:
      return null;
  }
}

export const EXEMPLO_DO_CAMPO: Partial<Record<PerguntaSaude, string>> = {
  quem: 'Nome ou especialidade',
  local: 'Posto, clínica ou hospital',
  comoToma: 'Quantidade, horário e por quanto tempo',
  observacao: 'O que você quiser lembrar',
};

export function rotuloDaPerguntaSaude(p: PerguntaSaude, tipo: TipoSaude): string {
  const rotulos: Record<PerguntaSaude, string> = {
    categoria: 'O que foi',
    nome: tipo === 'alergia' ? 'A quê' : 'Nome',
    dose: 'Dose',
    data: tipo === 'condicao' ? 'Diagnóstico' : tipo === 'remedio' ? 'Começou' : 'Data',
    lote: 'Lote',
    marca: 'Marca',
    local: 'Onde',
    proxima: 'Próxima data no papel',
    quem: tipo === 'cirurgia' ? 'Quem operou' : 'Quem deu o diagnóstico',
    situacao: 'Hoje',
    reacaoDe: 'Alergia ou não caiu bem',
    reacao: 'O que aconteceu',
    comoToma: 'Na receita',
    destaque: 'Destaque',
    toma: 'Ainda toma',
    fim: 'Parou',
    motivo: 'Por que parou',
    efeito: 'Funcionou',
    observacao: 'Anotação',
  };
  return rotulos[p];
}

// ---- O rascunho ----

export type CamposDeData = Record<CampoDaData, string>;
export type QualData = 'data' | 'fim' | 'proxima';

export interface Rascunho {
  resp: DadosSaude;
  // O que está escrito nos campos de data, mesmo pela metade.
  datas: Record<QualData, CamposDeData>;
  outraDose: boolean;
}

export function rascunhoDe(d: Partial<DadosSaude> = {}): Rascunho {
  const resp = { ...SAUDE_EM_BRANCO, ...d };
  return {
    resp,
    datas: {
      data: camposDaDataIncompleta(resp.data),
      fim: camposDaDataIncompleta(resp.fim),
      proxima: camposDaDataIncompleta(resp.proxima),
    },
    outraDose: Boolean(resp.dose) && !(DOSES as readonly string[]).includes(resp.dose!),
  };
}

export function lerData(qual: QualData, campos: CamposDeData, hoje: Date = new Date()): { iso: string | null; valida: boolean; erro?: string; campo?: CampoDaData } {
  if (qual !== 'proxima') return lerDataIncompleta(campos.dia, campos.mes, campos.ano, hoje);
  const { iso, valida, lida } = lerValidade(campos.dia, campos.mes, campos.ano, true);
  return { iso, valida, erro: lida?.erro, campo: lida?.campo };
}

// As respostas com as datas já lidas dos campos.
export function respostasDe(r: Rascunho, hoje: Date = new Date()): DadosSaude {
  return {
    ...r.resp,
    data: lerData('data', r.datas.data, hoje).iso,
    fim: lerData('fim', r.datas.fim, hoje).iso,
    proxima: lerData('proxima', r.datas.proxima, hoje).iso,
  };
}

// O que falta pra seguir desta pergunta, escrito em cima do botão.
export function oQueFalta(p: PerguntaSaude, r: Rascunho, hoje: Date = new Date()): string | null {
  if (p === 'nome') return r.resp.nome.trim() ? null : 'Escreva o nome.';
  if (p === 'reacaoDe') return r.resp.reacaoDe ? null : 'Escolha uma das opções.';
  if (p !== 'data' && p !== 'fim' && p !== 'proxima') return null;
  if (!lerData(p, r.datas[p], hoje).valida) return 'Confira a data, ou toque em "Tirar a data".';
  const entre = erroEntreDatas(respostasDe(r, hoje));
  if (entre === 'fim' && r.resp.toma === 'parou') return 'Confira as datas: parou antes de começar.';
  if (entre === 'proxima' && p !== 'fim') return 'Confira as datas: a próxima é antes desta dose.';
  return null;
}

const vazios = (c: CamposDeData) => !c.dia && !c.mes && !c.ano;

export function saudeEmBranco(p: PerguntaSaude, { resp, datas, outraDose }: Rascunho): boolean {
  switch (p) {
    case 'data':
      return vazios(datas.data) && !resp.naoSeiData;
    case 'fim':
      return vazios(datas.fim);
    case 'proxima':
      return vazios(datas.proxima) && !resp.proximaNaoSeAplica;
    case 'destaque':
      return !resp.continuo && !resp.forte;
    case 'motivo':
      return !resp.parouPorque;
    case 'dose':
      return !resp.dose && !outraDose;
    default:
      return !resp[p];
  }
}

const SEM_RESPOSTA = 'Sem resposta';

export function respostaDaSaude(p: PerguntaSaude, d: DadosSaude): string {
  switch (p) {
    case 'categoria':
      return rotuloDe(CATEGORIAS, d.categoria)!;
    case 'data':
      return d.data ? dataIncompletaBr(d.data) : d.naoSeiData ? 'Não sei a data' : SEM_RESPOSTA;
    case 'fim':
      return d.fim ? dataIncompletaBr(d.fim) : SEM_RESPOSTA;
    case 'proxima':
      return d.proxima ? dataBr(d.proxima) : d.proximaNaoSeAplica ? 'Não tem no papel' : SEM_RESPOSTA;
    case 'situacao':
      return rotuloDe(SITUACOES, d.situacao) ?? SEM_RESPOSTA;
    case 'reacaoDe':
      return rotuloDe(TIPOS_DE_REACAO, d.reacaoDe) ?? SEM_RESPOSTA;
    case 'toma':
      return rotuloDe(TOMA_OU_PAROU, d.toma) ?? SEM_RESPOSTA;
    case 'motivo':
      return motivoDeParar(d) ?? SEM_RESPOSTA;
    case 'efeito':
      return rotuloDe(EFEITOS, d.efeito) ?? SEM_RESPOSTA;
    case 'destaque':
      return [d.continuo && 'Uso contínuo', d.forte && 'Efeito mais forte'].filter(Boolean).join(', ') || 'Sem destaque';
    default:
      return d[p] || SEM_RESPOSTA;
  }
}

export const TITULO_DO_REGISTRO: Record<TipoSaude, { novo: string; um: string }> = {
  condicao: { novo: 'Nova condição', um: 'Condição' },
  alergia: { novo: 'Alergia ou não caiu bem', um: 'Alergia' },
  remedio: { novo: 'Novo remédio', um: 'Remédio' },
  vacina: { novo: 'Nova dose', um: 'Dose' },
  cirurgia: { novo: 'Nova cirurgia', um: 'Cirurgia' },
};

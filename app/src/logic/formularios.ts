// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// As perguntas do Novo documento e da Ficha de emergência, uma por tela
// (logic/umaPorVez.ts, 21/12/2026).

// Novo documento: o tipo, depois a validade, depois o arquivo e, no fim, o
// nome e a observação. Só o tipo é obrigatório; a validade pode ficar vazia
// ("Sem validade"), mas não pela metade.
export const PERGUNTAS_DOCUMENTO = ['tipo', 'validade', 'arquivo', 'nome', 'observacao'] as const;
export type PerguntaDocumento = (typeof PERGUNTAS_DOCUMENTO)[number];

export const TEXTO_DA_PERGUNTA_DOCUMENTO: Record<PerguntaDocumento, string> = {
  tipo: 'Qual documento é?',
  validade: 'Até quando ele vale?',
  arquivo: 'Quer guardar a foto ou o PDF?',
  nome: 'Que nome vai aparecer no Acervo?',
  observacao: 'Quer anotar mais alguma coisa?',
};

// O nome da resposta na lista de quem edita (os rótulos de antes).
export const ROTULO_DOCUMENTO: Record<PerguntaDocumento, string> = {
  tipo: 'Qual documento',
  validade: 'Validade',
  arquivo: 'Foto ou PDF',
  nome: 'Nome',
  observacao: 'Observação',
};

export const documentoOpcional = (p: PerguntaDocumento): boolean => p !== 'tipo';

// O nome ficou opcional: em branco, o documento leva o tipo ("CNH"), e o
// "Outro" leva "Documento", como no cartão da lista.
export function nomeDoDocumento(nome: string, tipo: string): string {
  const escrito = nome.trim();
  if (escrito) return escrito;
  return tipo && tipo !== 'Outro' ? tipo : 'Documento';
}

// Ficha de emergência: os 7 campos de sempre, cada um numa pergunta. No app
// de loja vem por último "Mostrar na tela de bloqueio?", com a prévia; no
// navegador essa pergunta não existe (auditoria de 21/12/2026, item 15).
export type CampoFicha = {
  chave: string;
  rotulo: string;
  pergunta: string;
  multilinha?: boolean;
};

export const CAMPOS_FICHA: CampoFicha[] = [
  {
    chave: 'nome',
    rotulo: 'Nome completo',
    pergunta: 'Qual é o seu nome completo?',
  },
  {
    chave: 'tipoSanguineo',
    rotulo: 'Tipo sanguíneo',
    pergunta: 'Qual é o seu tipo sanguíneo?',
  },
  {
    chave: 'alergias',
    rotulo: 'Alergias',
    pergunta: 'Tem alguma alergia?',
    multilinha: true,
  },
  {
    chave: 'condicoes',
    rotulo: 'Condições de saúde importantes',
    pergunta: 'Tem alguma condição de saúde importante?',
    multilinha: true,
  },
  {
    chave: 'medicamentos',
    rotulo: 'Medicamentos em uso',
    pergunta: 'Toma algum remédio?',
    multilinha: true,
  },
  {
    chave: 'contatoNome',
    rotulo: 'Contato de emergência, nome',
    pergunta: 'Quem avisar numa emergência?',
  },
  {
    chave: 'contatoTelefone',
    rotulo: 'Contato de emergência, telefone',
    pergunta: 'Qual é o telefone dessa pessoa?',
  },
];

export const PERGUNTA_TELA_DE_BLOQUEIO = 'ativa';

export function perguntasDaFicha(comTelaDeBloqueio: boolean): string[] {
  const campos = CAMPOS_FICHA.map((c) => c.chave);
  return comTelaDeBloqueio ? [...campos, PERGUNTA_TELA_DE_BLOQUEIO] : campos;
}

// A ficha abre nas perguntas, uma por vez, só quando nunca foi salva (sem
// linha no banco). Salva uma vez, mesmo com tudo pulado, ela abre na lista
// das respostas, e cada uma se muda sozinha.
export function fichaNaPrimeiraVez(salva: unknown | null): boolean {
  return salva == null;
}

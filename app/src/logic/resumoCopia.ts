// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// O que a pessoa lê depois de exportar ou importar a cópia (auditoria de
// 30/11/2026, P30): números de verdade, sem "pendência(s)", e o que ficou de
// fora dito na hora. Na tela, pendência é "prazo", como nas três direções
// visuais ("3 prazos e 3 documentos").

export interface ResumoCopia {
  // Pessoas e pets (24/12/2026). Zero não entra na frase: quem não cadastrou
  // ninguém não precisa ler "nenhuma pessoa".
  pessoas?: number;
  prazos: number;
  documentos: number;
  arquivos?: number;
  // Registros de vacina e de saúde que existem e não vão neste arquivo.
  saudeDeFora?: number;
}

function contagem(n: number, singular: string, plural: string, nenhum: string): string {
  if (n === 0) return nenhum;
  return n === 1 ? `1 ${singular}` : `${n} ${plural}`;
}

export function resumoCopia({ pessoas, prazos, documentos }: ResumoCopia): string {
  const comeco = pessoas ? `${contagem(pessoas, 'perfil', 'perfis', '')}, ` : '';
  return `${comeco}${contagem(prazos, 'prazo', 'prazos', 'nenhum prazo')} e ${contagem(documentos, 'documento', 'documentos', 'nenhum documento')}`;
}

const comArquivos = (n?: number) => (n ? `, com ${contagem(n, 'arquivo', 'arquivos', '')}` : '');

export function textoCopiaPronta(resumo: ResumoCopia): string {
  return (
    `Na cópia: ${resumoCopia(resumo)}${comArquivos(resumo.arquivos)}. ` +
    'Ela abre em qualquer navegador e não tem senha: guarde num lugar só seu. ' +
    'A ficha de emergência fica de fora de propósito: ela nunca sai deste aparelho.' +
    (resumo.saudeDeFora ? ' As doses anotadas e a ficha de saúde vão num arquivo separado: faça também a cópia da saúde, em Seus dados.' : '')
  );
}

// O arquivo de uma pessoa só (24/12/2026): costuma ir pra outra pessoa, então a
// frase diz o que ela vai ver.
export function textoPerfilExportado(resumo: ResumoCopia): string {
  const { prazos, documentos, arquivos } = resumo;
  return (
    `No arquivo: ${resumoCopia({ prazos, documentos })}${comArquivos(arquivos)}. ` +
    'Ele abre em qualquer navegador e não tem senha: quem receber vê tudo.' +
    (resumo.saudeDeFora ? ' As doses anotadas e a ficha de saúde não foram.' : '')
  );
}

export function textoCopiaImportada(resumo: ResumoCopia): string {
  // Só o que veio: "Entraram nenhum prazo e 1 documento" não é português.
  const { pessoas = 0, prazos, documentos } = resumo;
  const vieram = [
    pessoas ? contagem(pessoas, 'perfil', 'perfis', '') : null,
    prazos ? contagem(prazos, 'prazo', 'prazos', '') : null,
    documentos ? contagem(documentos, 'documento', 'documentos', '') : null,
  ].filter((p): p is string => p !== null);
  if (vieram.length === 0) return 'Esta cópia não tinha perfil, prazo nem documento.';
  const lista = vieram.length > 1 ? `${vieram.slice(0, -1).join(', ')} e ${vieram[vieram.length - 1]}` : vieram[0];
  return `${pessoas + prazos + documentos === 1 ? 'Entrou' : 'Entraram'} ${lista}. O que já estava aqui e era mais novo ficou como estava.`;
}

export const registrosDeSaude = (n: number) => contagem(n, 'registro de saúde', 'registros de saúde', 'nenhum registro de saúde');

export function textoSaudePronta({ registros: n, pessoas }: { registros: number; pessoas: number }): string {
  return (
    `No arquivo: ${registrosDeSaude(n)} de ${contagem(pessoas, 'perfil', 'perfis', 'nenhum perfil')}. ` +
    'Ele abre em qualquer navegador e não tem senha: guarde num lugar só seu. As fotos e os PDFs da carteira vão na cópia comum.'
  );
}

export function textoSaudeImportada(n: number): string {
  return `${n === 1 ? 'Entrou' : 'Entraram'} ${registrosDeSaude(n)}. O que já estava aqui e era mais novo ficou como estava.`;
}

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
    'A ficha de emergência fica de fora de propósito: ela nunca sai deste aparelho.'
  );
}

// O arquivo de uma pessoa só (24/12/2026): costuma ir pra outra pessoa, então a
// frase diz o que ela vai ver.
export function textoPerfilExportado(resumo: ResumoCopia): string {
  const { prazos, documentos, arquivos } = resumo;
  return (
    `No arquivo: ${resumoCopia({ prazos, documentos })}${comArquivos(arquivos)}. ` +
    'Ele abre em qualquer navegador e não tem senha: quem receber vê tudo.'
  );
}

export function textoCopiaImportada(resumo: ResumoCopia): string {
  return `Entraram ${resumoCopia(resumo)}. O que já estava aqui e era mais novo ficou como estava.`;
}

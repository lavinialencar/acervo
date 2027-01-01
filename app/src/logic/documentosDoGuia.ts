// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { corDoGuia } from './cores';
import { validadeNaFrase } from './validadeDocumento';
import { situacaoDoGuardado } from './pessoas';

// O que o guia procura cruzado com o que está guardado (01/01/2027, parte 156, escolha dela).
// A lista é escrita à mão, item por item, e nunca adivinhada pelo texto: "falta guardar" é uma
// afirmação. Fica de fora o que não é UM documento da pessoa do guia: papel de outra pessoa
// ("de cada noivo"), dois juntos ("RG e CPF"), o que só vale pra alguns ("se você tem"), senha,
// protocolo, e contrato ou apólice, que o tipo não diz qual é. Esses continuam na lista comum.

const COM_FOTO_OU_CTPS = ['RG ou CIN', 'CNH', 'Carteira de trabalho'];
const COM_FOTO = ['RG ou CIN', 'CNH'];
const RESIDENCIA = ['Comprovante de residência'];
const CERTIDOES = ['Certidão de nascimento', 'Certidão de casamento'];

interface Procurado {
  // Qualquer um destes serve.
  tipos: string[];
  // O guia pede o novo, e o Acervo não sabe se o guardado é ele.
  confira?: string;
}

export const PROCURADOS: Record<string, Record<string, Procurado>> = {
  aposentadoria: {
    'Documento de identificação com foto (RG, CIN, CNH ou CTPS)': { tipos: COM_FOTO_OU_CTPS },
    CPF: { tipos: ['CPF'] },
    'Certidão de nascimento ou casamento': { tipos: CERTIDOES },
  },
  'auxilio-incapacidade': {
    'Documento de identificação com foto (RG, CIN, CNH ou CTPS)': { tipos: COM_FOTO_OU_CTPS },
  },
  'bolsa-familia': {
    'Documento com foto do responsável, como RG ou carteira de trabalho': { tipos: ['RG ou CIN', 'Carteira de trabalho'] },
    'Comprovante de endereço, ou declaração de onde mora': { tipos: RESIDENCIA },
  },
  'bpc-loas': {
    'Documento de identificação de quem pede (RG, CIN, CNH ou CTPS)': { tipos: COM_FOTO_OU_CTPS },
  },
  'cartao-sus': {
    'Documento de identificação com foto': { tipos: COM_FOTO },
    'Comprovante de endereço': { tipos: RESIDENCIA },
  },
  'cadastro-unico': {
    'Documento com foto do responsável pela família, como a carteira de identidade ou a carteira de trabalho': { tipos: ['RG ou CIN', 'Carteira de trabalho'] },
    'Comprovante de residência, de preferência a conta de luz, ou declaração de onde mora assinada pelo responsável': { tipos: RESIDENCIA },
  },
  'carteira-identidade-cin': {
    'Certidão de nascimento ou de casamento, em papel ou digital': { tipos: CERTIDOES },
  },
  'carteira-trabalho-digital': { CPF: { tipos: ['CPF'] } },
  'divorcio-extrajudicial': { 'Certidão de casamento': { tipos: ['Certidão de casamento'] } },
  fgts: {
    'Documento de identificação com foto': { tipos: COM_FOTO },
    'CPF ou número do PIS/PASEP/NIS': { tipos: ['CPF'] },
    'Carteira de Trabalho': { tipos: ['Carteira de trabalho'] },
  },
  filho: {
    'Certidão de nascimento com CPF': { tipos: ['Certidão de nascimento'] },
    'Cartão de vacinação ou Caderneta da Criança': { tipos: ['Carteira de vacinação'] },
  },
  'mudanca-endereco': {
    'Comprovante de residência novo': { tipos: RESIDENCIA, confira: 'confira se é o novo' },
    'CRLV atualizado': { tipos: ['Documento do carro (CRLV)'], confira: 'confira se é o atual' },
    CNH: { tipos: ['CNH'] },
    'Título de eleitor': { tipos: ['Título de eleitor'] },
  },
  passaporte: {
    'Documento de identidade original (RG, CNH, carteira de trabalho, carteira de conselho ou passaporte antigo)': {
      tipos: [...COM_FOTO_OU_CTPS, 'Passaporte'],
    },
  },
  'pre-natal': { 'Cartão Nacional de Saúde (Cartão SUS)': { tipos: ['Cartão do SUS'] } },
  'prova-de-vida': { 'Documento oficial com foto, pra fazer no banco': { tipos: COM_FOTO } },
  'revisao-aposentadoria': {
    'Documento de identificação: RG, CIN, CNH ou carteira de trabalho': { tipos: COM_FOTO_OU_CTPS },
    CPF: { tipos: ['CPF'] },
  },
  'salario-maternidade': {
    'Documento com foto: RG, CIN, CNH ou carteira de trabalho': { tipos: COM_FOTO_OU_CTPS },
    CPF: { tipos: ['CPF'] },
  },
  'seguro-desemprego': {
    CPF: { tipos: ['CPF'] },
    'Documento de identificação com foto, no atendimento presencial': { tipos: COM_FOTO },
  },
  'transferencia-veiculo': {
    'Certificado de Licenciamento Anual (CRLV) do veículo': { tipos: ['Documento do carro (CRLV)'] },
  },
};

type Guardado = { id: string; tipoDocumento?: string | null; validade?: string | null; donoId?: string | null };

export interface ItemDoGuia<D> {
  nome: string;
  tipos: string[];
  documento: D | null;
  // "guardado", "guardado, vence em 21 dias", "falta guardar".
  situacao: string;
}

export interface DocumentosDoGuia<D> {
  itens: ItemDoGuia<D>[];
  // O que o guia também procura e não dá pra conferir.
  outros: string[];
}

// Os documentos de quem é o guia e os da família. Guia sem dono: os da família e os do perfil
// "Eu", nunca os de outra pessoa.
export function documentosDoGuia<D extends Guardado>(
  guia: { id: string; documentosProcurados: string[] },
  documentos: D[],
  donoId: string | null,
  pessoas: { id: string; perfil: string }[],
  hoje: Date = new Date()
): DocumentosDoGuia<D> {
  const mapa = corDoGuia(guia.id) === 'blocoCinza' ? undefined : PROCURADOS[guia.id];
  if (!mapa) return { itens: [], outros: guia.documentosProcurados };
  const eu = pessoas.find((p) => p.perfil === 'titular')?.id;
  const conhecidos = new Set(pessoas.map((p) => p.id));
  // Documento de perfil apagado volta a ser da família, como no resto do app.
  const serve = (d: D) => !d.donoId || !conhecidos.has(d.donoId) || d.donoId === (donoId ?? eu);
  const meus = documentos.filter(serve);
  const itens = guia.documentosProcurados
    .filter((nome) => mapa[nome])
    .map((nome) => {
      const { tipos, confira } = mapa[nome];
      const documento = melhor(meus.filter((d) => d.tipoDocumento && tipos.includes(d.tipoDocumento)));
      return { nome, tipos, documento, situacao: documento ? situacao(documento, tipos.length > 1, confira, hoje) : 'falta guardar' };
    });
  return { itens, outros: guia.documentosProcurados.filter((nome) => !mapa[nome]) };
}

// De dois que servem, o que vale por mais tempo; sem validade vale sempre.
function melhor<D extends Guardado>(lista: D[]): D | null {
  return [...lista].sort((a, b) => (b.validade ?? '9999').localeCompare(a.validade ?? '9999'))[0] ?? null;
}

function situacao(d: Guardado, qual: boolean, confira: string | undefined, hoje: Date): string {
  const pressa = situacaoDoGuardado(d.validade, hoje) !== 'guardado';
  return [qual ? `${d.tipoDocumento} guardado` : 'guardado', pressa ? validadeNaFrase(d.validade, hoje) : null, confira].filter(Boolean).join(', ');
}

// "Você já tem 3 dos 4 no Acervo."
export function textoDosProcurados(tem: number, total: number): string {
  if (total === 1) return tem === 1 ? 'Este já está no Acervo.' : 'Este ainda não está no Acervo.';
  if (tem === 0) return `Nenhum dos ${total} está no Acervo ainda.`;
  return tem === total ? `Você já tem os ${total} no Acervo.` : `Você já tem ${tem} dos ${total} no Acervo.`;
}

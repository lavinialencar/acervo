// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { ArquivoDoLote, Leitura } from './leitura/tipos';
import { nomeDoDocumento } from './formularios';
import type { Certeza, Reconhecido } from './reconhecer';

// Importar vários de uma vez (24/12/2026, DECISOES parte 132): a lista de conferência. Nada daqui está guardado: só vira
// documento no "Guardar", e o "Desfazer" depois dele tira tudo.
export const MAXIMO_NO_LOTE = 20;

export interface ItemDoLote {
  id: string;
  arquivo: ArquivoDoLote;
  miniatura: string | null;
  falta?: Leitura['falta'];
  // O que a leitura achou, sem mudar depois; nulo quando este arquivo não foi lido (sem leitor, ou a pessoa parou).
  lido: Certeza | null;
  // Como está agora, com o que a pessoa já respondeu.
  certeza: Certeza;
  olhar: Reconhecido['olhar'];
  tipo: string;
  nome: string;
  donoId: string | null;
  // A data achada é sugestão: só entra no documento se a pessoa marcar.
  validade: string | null;
  comValidade: boolean;
  // Igual a outro da lista, ou a um documento que já está no Acervo. Entra desmarcado.
  repetido: { nome: string; noAcervo: boolean } | null;
  // O aparelho não entregou o conteúdo (arquivo apagado ou mudado no meio): não há o que guardar.
  quebrado: boolean;
  fora: boolean;
  // Vai junto com outro item, no mesmo documento (frente e verso). Aponta sempre pro primeiro.
  juntoDe: string | null;
}

// ---- O nome de quem não foi reconhecido ----

// Nome que a câmera, o WhatsApp ou o sistema dão não diz nada: "IMG_2041", "WhatsApp Image 2026-12-01 at 10.22.31".
const NOME_DE_MAQUINA = /^(img|image|imagem|dsc|dscn|pxl|foto|photo|picture|scan|scanner|digitaliza\S*|documento?|doc|file|arquivo|download|screenshot|captura|whatsapp)\b/i;

export function nomeLegivel(nomeDoArquivo: string): string | null {
  const semExtensao = nomeDoArquivo.replace(/\.[a-z0-9]{2,5}$/i, '');
  const nome = semExtensao.replace(/[_+]+|(?<=\p{L})-(?=\p{L})/gu, ' ').replace(/\s*\(\d+\)$/, '').replace(/\s+/g, ' ').trim();
  const letras = nome.match(/\p{L}/gu)?.length ?? 0;
  const codigo = !/\s/.test(nome) && (nome.match(/\d/g)?.length ?? 0) >= 6;
  if (letras < 3 || codigo || NOME_DE_MAQUINA.test(nome)) return null;
  return nome[0].toUpperCase() + nome.slice(1);
}

export const ehFoto = (i: Pick<ItemDoLote, 'arquivo'>) => i.arquivo.mime !== 'application/pdf';

// "Foto 1", "Documento 2": quando o arquivo não tem nome que preste.
export function nomeSemReconhecer(arquivo: ArquivoDoLote, posicao: number): string {
  return nomeLegivel(arquivo.nome) ?? `${arquivo.mime === 'application/pdf' ? 'Documento' : 'Foto'} ${posicao}`;
}

export function novoItem(id: string, arquivo: ArquivoDoLote, donoInicial: string | null): ItemDoLote {
  return {
    id,
    arquivo,
    miniatura: null,
    falta: undefined,
    lido: null,
    certeza: 'nao',
    olhar: [],
    tipo: '',
    nome: '',
    donoId: donoInicial,
    validade: null,
    comValidade: false,
    repetido: null,
    quebrado: false,
    fora: false,
    juntoDe: null,
  };
}

export function comLeitura(item: ItemDoLote, leitura: Leitura, r: Reconhecido, donoInicial: string | null): ItemDoLote {
  const base = { ...item, miniatura: leitura.miniatura, falta: leitura.falta };
  if (leitura.falta === 'sem-leitor') return base;
  if (r.certeza === 'nao') return { ...base, lido: 'nao' };
  // Aberto do perfil de alguém, o dono já está dito.
  const olhar = donoInicial ? r.olhar.filter((o) => o !== 'dono') : r.olhar;
  const certeza = olhar.length ? 'confira' : 'certo';
  return {
    ...base,
    lido: certeza,
    certeza,
    olhar,
    tipo: r.tipo,
    nome: r.nome,
    donoId: donoInicial ?? r.donoId,
    validade: r.validade,
  };
}

// ---- A lista ----

export const principais = (itens: ItemDoLote[]) => itens.filter((i) => !i.juntoDe);
export const juntosDe = (itens: ItemDoLote[], id: string) => itens.filter((i) => i.juntoDe === id);

export interface GrupoDoLote {
  chave: Certeza | 'fora';
  titulo: string;
  frase: string;
  itens: ItemDoLote[];
}

// O que pede a pessoa vem primeiro, e o que fica de fora, por último.
export function gruposDoLote(itens: ItemDoLote[]): GrupoDoLote[] {
  const dentro = principais(itens).filter((i) => !i.fora);
  const por = (c: Certeza) => dentro.filter((i) => i.certeza === c);
  const semResposta = por('nao');
  const grupos: GrupoDoLote[] = [
    {
      chave: 'nao',
      titulo: semResposta.some((i) => i.lido) ? 'Não reconheci' : 'Falta dizer o que é',
      frase: 'Toque e diga qual documento é. Sem resposta, entra como "Outro".',
      itens: semResposta,
    },
    { chave: 'confira', titulo: 'Confira', frase: 'É o que parece. Toque no que estiver errado.', itens: por('confira') },
    { chave: 'certo', titulo: 'Tudo certo', frase: 'Toque pra mudar o nome, o dono ou a data.', itens: por('certo') },
    { chave: 'fora', titulo: 'Ficam de fora', frase: 'Estes não serão guardados.', itens: principais(itens).filter((i) => i.fora) },
  ];
  return grupos.filter((g) => g.itens.length > 0);
}

const quantos = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

// "Li 20 arquivos: 14 eu reconheci, 4 quero que você confira e 2 não reconheci." Conta arquivo, e conta o que a leitura
// achou: a frase não muda enquanto a pessoa responde.
export function resumoDoLote(itens: ItemDoLote[]): string {
  const total = itens.length;
  const lidos = itens.filter((i) => i.lido).length;
  if (!lidos) {
    return total === 1 ? 'Diga qual documento é. Nada foi guardado ainda.' : `São ${total} arquivos. Diga o que é cada um. Nada foi guardado ainda.`;
  }
  const n = (c: Certeza) => itens.filter((i) => i.lido === c).length;
  const partes = [
    n('certo') ? `${n('certo')} eu reconheci` : '',
    n('confira') ? `${n('confira')} quero que você confira` : '',
    n('nao') ? `${n('nao')} não reconheci` : '',
  ].filter(Boolean);
  const lista = partes.length > 1 ? `${partes.slice(0, -1).join(', ')} e ${partes.at(-1)}` : partes[0];
  const li = lidos === total ? quantos(total, 'arquivo', 'arquivos') : `${lidos} de ${total} arquivos`;
  return `Li ${li}: ${lista}. Nada foi guardado ainda.`;
}

// O que vai virar documento: um por item principal que não ficou de fora.
export interface DocumentoDoLote {
  item: ItemDoLote;
  nome: string;
  tipo: string;
  donoId: string | null;
  validade: string | null;
  arquivos: ArquivoDoLote[];
}

export function documentosDoLote(itens: ItemDoLote[]): DocumentoDoLote[] {
  return principais(itens)
    .filter((i) => !i.fora)
    .map((item) => ({
      item,
      nome: nomeNaTela(itens, item),
      tipo: item.tipo || 'Outro',
      donoId: item.donoId,
      validade: item.comValidade ? item.validade : null,
      arquivos: [item, ...juntosDe(itens, item.id)].map((i) => i.arquivo),
    }));
}

export function nomeNaTela(itens: ItemDoLote[], item: ItemDoLote): string {
  if (item.nome.trim()) return item.nome.trim();
  if (item.tipo && item.tipo !== 'Outro') return nomeDoDocumento('', item.tipo);
  return nomeSemReconhecer(item.arquivo, itens.findIndex((i) => i.id === item.id) + 1);
}

export function rotuloDeGuardar(itens: ItemDoLote[]): string {
  const n = documentosDoLote(itens).length;
  return n === 0 ? 'Nada pra guardar' : `Guardar ${quantos(n, 'documento', 'documentos')}`;
}

export const textoDoGuardado = (n: number) => quantos(n, 'documento guardado', 'documentos guardados');

// "2 deles com aviso antes de vencer."
export function textoDosAvisos(documentos: Pick<DocumentoDoLote, 'validade'>[]): string {
  const n = documentos.filter((d) => d.validade).length;
  if (n === 0) return 'Eles já estão na lista dos seus documentos.';
  if (documentos.length === 1) return 'O Acervo avisa antes de vencer.';
  return n === documentos.length ? 'O Acervo avisa antes de cada um vencer.' : `${n} ${n === 1 ? 'tem' : 'têm'} aviso antes de vencer.`;
}

// ---- Frente e verso ----

const DE_DUAS_FACES = new Set(['RG ou CIN', 'CNH', 'Título de eleitor', 'Carteirinha do plano de saúde', 'Cartão do SUS', 'Carteira de trabalho', 'Carteira de vacinação', 'RG Animal']);

// Duas fotos do mesmo documento da mesma pessoa parecem frente e verso. O Acervo só sugere: quem junta é a pessoa.
// Uma face costuma vir sem nome (a frente do RG antigo), então dono que não foi achado não atrapalha. Com mais de um
// candidato (o RG da casa toda), vale o vizinho: frente e verso são fotografados um depois do outro.
export function parDe(itens: ItemDoLote[], item: ItemDoLote): ItemDoLote | null {
  const serve = (i: ItemDoLote) => !i.juntoDe && !i.fora && ehFoto(i) && juntosDe(itens, i.id).length === 0;
  if (!serve(item) || !DE_DUAS_FACES.has(item.tipo)) return null;
  const pares = itens.filter(
    (i) => i.id !== item.id && serve(i) && i.tipo === item.tipo && (i.donoId === item.donoId || !i.donoId || !item.donoId)
  );
  if (pares.length < 2) return pares[0] ?? null;
  const lugar = (i: ItemDoLote) => itens.findIndex((x) => x.id === i.id);
  const vizinhos = pares.filter((i) => Math.abs(lugar(i) - lugar(item)) === 1);
  return vizinhos.length === 1 ? vizinhos[0] : null;
}

// Junta `id` em `com`. O que `id` já tinha junto vai também, e o documento fica com a resposta mais completa das duas
// faces.
export function juntar(itens: ItemDoLote[], id: string, com: string): ItemDoLote[] {
  const de = itens.find((i) => i.id === id);
  const alvo = itens.find((i) => i.id === com);
  if (!de || !alvo || id === com || alvo.juntoDe) return itens;
  return itens.map((i) => {
    if (i.id === id || i.juntoDe === id) return { ...i, juntoDe: com, fora: false };
    if (i.id !== com) return i;
    const respondido = i.tipo ? i : { ...i, tipo: de.tipo, nome: de.nome, certeza: de.certeza, olhar: de.olhar };
    const validade = respondido.validade ?? de.validade;
    const donoId = respondido.donoId ?? de.donoId;
    const olhar = respondido.donoId || !de.donoId || de.olhar.includes('dono') ? respondido.olhar : respondido.olhar.filter((o) => o !== 'dono');
    return {
      ...respondido,
      donoId,
      validade,
      comValidade: respondido.comValidade || (validade === de.validade && de.comValidade),
      olhar,
      certeza: respondido.certeza === 'confira' && olhar.length === 0 ? 'certo' : respondido.certeza,
    };
  });
}

export const separar = (itens: ItemDoLote[], id: string): ItemDoLote[] => itens.map((i) => (i.id === id ? { ...i, juntoDe: null } : i));

// ---- O que a pessoa muda ----

// Dizer o tipo ou o dono resolve a dúvida daquela resposta; sem dúvida nenhuma, o item sai de "Confira".
export function responder(
  itens: ItemDoLote[],
  id: string,
  resposta: Partial<Pick<ItemDoLote, 'tipo' | 'nome' | 'donoId' | 'validade' | 'comValidade' | 'fora'>>
): ItemDoLote[] {
  return itens.map((i) => {
    if (i.id !== id) return i;
    const olhar = i.olhar.filter((o) => !((o === 'tipo' && 'tipo' in resposta) || (o === 'dono' && 'donoId' in resposta)));
    const novo: ItemDoLote = { ...i, ...resposta, olhar };
    // Trocar o tipo troca o nome que era do tipo antigo; nome que a pessoa escreveu fica.
    if (resposta.tipo !== undefined && resposta.tipo !== i.tipo && resposta.nome === undefined) novo.nome = '';
    novo.certeza = !novo.tipo ? 'nao' : olhar.length ? 'confira' : 'certo';
    return novo;
  });
}

export const comDataAchada = (itens: ItemDoLote[]) => principais(itens).filter((i) => i.validade && !i.fora);

export const marcarTodasAsDatas = (itens: ItemDoLote[], comValidade: boolean): ItemDoLote[] =>
  itens.map((i) => (i.validade && !i.juntoDe && !i.fora ? { ...i, comValidade } : i));

// O que olhar no cartão de "Confira", em palavras.
export function oQueOlhar(item: ItemDoLote): string | null {
  if (item.certeza !== 'confira') return null;
  if (item.olhar.length === 2) return 'Confira o tipo e de quem é';
  return item.olhar[0] === 'dono' ? 'Confira de quem é' : 'Confira se é isso mesmo';
}

// Por que não foi lido, quando há o que dizer.
export function porQueNao(item: ItemDoLote): string | null {
  if (item.quebrado) return 'O arquivo não abriu. Escolha de novo.';
  if (item.falta === 'com-senha') return 'O PDF tem senha, e não deu pra ler.';
  if (item.falta === 'nao-abriu') return 'O navegador não abriu este arquivo pra ler.';
  return null;
}

// Nome de arquivo dentro de uma frase: o do WhatsApp tem 60 letras. Fica o começo e o fim, que é onde ele muda.
export function nomeCurto(nome: string): string {
  return nome.length <= 18 ? nome : `${nome.slice(0, 8).trimEnd()}...${nome.slice(-7).replace(/^[\s._-]+/, '')}`;
}

export function porQueFora(item: ItemDoLote): string {
  if (item.quebrado) return porQueNao(item)!;
  if (!item.repetido) return 'Você tirou da lista.';
  return item.repetido.noAcervo ? `Já está no Acervo, em "${item.repetido.nome}".` : `Igual a "${nomeCurto(item.repetido.nome)}", desta lista.`;
}

// O próximo arquivo a ler: nem lido, nem quebrado.
export const faltaLer = (itens: ItemDoLote[]) => itens.filter((i) => i.lido === null && !i.quebrado);

// Quem parou no meio, ou ficou sem o leitor por falta de internet, pode ler o resto depois. O que a pessoa já respondeu à
// mão não é lido por cima.
export const daPraLerDeNovo = (itens: ItemDoLote[]) => faltaLer(itens).filter((i) => i.certeza === 'nao' && !i.fora && !i.juntoDe);

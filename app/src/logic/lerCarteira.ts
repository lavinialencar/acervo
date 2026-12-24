// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { semAcento } from './buscaGuias';
import { dataIncompletaBr } from './dataIncompleta';
import type { Palavra } from './leitura/tipos';
import { dataValida, datasDaLinha, limpa } from './reconhecer';
import { DOSES, mesmaVacina, type CategoriaDaDose, type RegistroSaude } from './saude';
import { paraDataIso } from './validadeDocumento';

// As doses que dá pra achar no texto lido da carteira (tela 8 do painel, 24/12/2026, DECISOES parte 135). Uma linha com
// data que já passou vira uma dose, com a linha do papel junto, e a pessoa confere antes de guardar.
//
// A próxima data nunca é preenchida aqui: no papel ela costuma vir a lápis, e uma data trocada vira aviso errado. Quem
// anota a próxima é a pessoa.
export interface DoseLida {
  nome: string;
  categoria: CategoriaDaDose;
  dose: string | null;
  data: string; // AAAA-MM-DD
  lote: string | null;
  linha: string;
}

// Linha com data que não é de dose.
const OUTRA_DATA = /\b(nasc\w*|emiss\w*|emitid\w*|impress\w*|gerad\w*|consult\w*|atualiza\w*|valid\w*|venc\w*|fabrica\w*|pagina)\b/;

// Como os nomes aparecem nas carteiras do SUS, da clínica e do veterinário. Serve pra achar o nome na linha; o que vai
// pro registro é o que está escrito no papel.
const VACINAS = [
  'bcg', 'hepatite', 'hep', 'pentavalente', 'penta', 'hexavalente', 'hexa', 'vip', 'vop', 'poliomielite', 'polio', 'pneumococica',
  'pneumo', 'rotavirus', 'meningococica', 'meningo', 'febre amarela', 'triplice', 'tetraviral', 'tetra', 'dtp', 'dtpa', 'dt', 'hpv',
  'influenza', 'gripe', 'covid', 'covid 19', 'coronavirus', 'dengue', 'varicela', 'sarampo', 'tetano', 'raiva', 'antirrabica',
  'anti rabica', 'v3', 'v4', 'v5', 'v8', 'v10', 'v12', 'polivalente', 'multipla', 'quadrupla', 'quintupla', 'giardia', 'giardiase',
  'leishmaniose', 'herpes zoster', 'vsr', 'vermifugo', 'antipulgas',
];

const COLUNAS = {
  nome: ['vacina', 'vacinas', 'imunobiologico', 'produto', 'nome'],
  dose: ['dose'],
  data: ['data', 'aplicacao'],
  lote: ['lote'],
  outra: ['fabricante', 'laboratorio', 'estabelecimento', 'unidade', 'local', 'cnes', 'vacinador', 'profissional', 'proxima', 'retorno', 'etiqueta', 'estrategia', 'assinatura', 'validade', 'crmv', 'veterinario'],
} as const;
type Coluna = { qual: keyof typeof COLUNAS; x0: number; x1: number };

function cabecalhoDaTabela(linha: Palavra[]): Coluna[] | null {
  const colunas = linha.flatMap((p): Coluna[] => {
    const t = limpa(p.t);
    const qual = (Object.keys(COLUNAS) as (keyof typeof COLUNAS)[]).find((c) => (COLUNAS[c] as readonly string[]).includes(t));
    return qual ? [{ qual, x0: p.x0, x1: p.x1 }] : [];
  });
  const tem = (q: Coluna['qual']) => colunas.some((c) => c.qual === q);
  return tem('nome') && (tem('data') || tem('lote') || tem('dose')) && !linha.some((p) => /\d{2}\/\d{2}/.test(p.t)) ? colunas : null;
}

// Cada palavra fica com a coluna de título mais perto dela, pelo começo ou pelo meio.
function naColuna(palavras: Palavra[], colunas: Coluna[], qual: Coluna['qual']): Palavra[] {
  return palavras.filter((p) => {
    const longe = (c: Coluna) => Math.min(Math.abs(p.x0 - c.x0), Math.abs((p.x0 + p.x1) / 2 - (c.x0 + c.x1) / 2));
    const daEsquerda = colunas.filter((c) => c.x0 <= p.x1);
    const perto = (daEsquerda.length ? daEsquerda : colunas).reduce((a, b) => (longe(b) < longe(a) ? b : a));
    return perto.qual === qual;
  });
}

function datas(linha: Palavra[], hoje: Date): { iso: string; palavras: Palavra[] }[] {
  const inteiras = datasDaLinha(linha).map((d) => ({ iso: d.iso, palavras: linha.filter((p) => p.x0 >= d.x0 && p.x1 <= d.x1) }));
  // "10/01/26": na carteira de papel o ano vem com dois números.
  const curtas = linha.flatMap((p) => {
    const m = /(?:^|[^\d])(\d{2})[/.-](\d{2})[/.-](\d{2})(?!\d)/.exec(p.t);
    const iso = m ? dataValida((Number(m[3]) > (hoje.getFullYear() % 100) + 20 ? 1900 : 2000) + Number(m[3]), m[2], m[1]) : null;
    return iso && !/\d{2}[/.-]\d{2}[/.-]\d{4}/.test(p.t) ? [{ iso, palavras: [p] }] : [];
  });
  return [...inteiras, ...curtas];
}

function lerDose(linha: string): string | null {
  const t = semAcento(linha);
  if (/\bdose\s*unica\b|\bunica\b/.test(t)) return 'Dose única';
  if (/\breforco\b/.test(t)) return 'Reforço';
  const m = /\b([1-9])\s*[aªº°.]*\s*dose\b|\bd([1-9])\b|\bdose\s*([1-9])\b/.exec(t);
  const n = m ? Number(m[1] ?? m[2] ?? m[3]) : 0;
  return n ? (DOSES[n - 1] && n <= 3 ? DOSES[n - 1] : `${n}ª dose`) : null;
}

const pareceLote = (t: string) => /^[A-Za-z0-9/-]{4,}$/.test(t) && /\d/.test(t) && !/^\d{1,2}[/.-]\d{1,2}/.test(t);

// O leitor de foto deixa aspas e risco de fio grudados na palavra.
const semSujeira = (t: string | undefined) => (t ?? '').replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');

function lerLote(linha: Palavra[], colunas: Coluna[] | null): string | null {
  const i = linha.findIndex((p) => /^lote\b/.test(limpa(p.t)));
  if (i >= 0) {
    const junto = /^lote[:.\s]*(.+)$/i.exec(linha[i].t)?.[1];
    const valor = [junto, linha[i + 1]?.t].map(semSujeira).find(pareceLote);
    if (valor) return valor;
  }
  if (!colunas?.some((c) => c.qual === 'lote')) return null;
  return naColuna(linha, colunas, 'lote').map((p) => semSujeira(p.t)).find(pareceLote) ?? null;
}

const SEM_NOME = /^(dose|unica|reforco|lote|data|vacina|aplicacao|aplicada|em|[1-9][aªº°]?|d[1-9])$/;
const temLetra = (t: string) => /\p{L}{2}|\p{L}\d/u.test(t);
const conhecida = (t: string) => VACINAS.some((v) => ` ${limpa(t)} `.includes(` ${v} `));

function lerNome(linha: Palavra[], daData: Palavra[], lote: string | null, colunas: Coluna[] | null, antes: Palavra[] | undefined): string {
  const livres = (l: Palavra[]) => l.filter((p) => !daData.includes(p) && !SEM_NOME.test(limpa(p.t)) && !(lote && p.t.includes(lote)));
  // O leitor de foto troca o zero de V10 pela letra O, e lê o resto de um fio da tabela como uma letra solta ("Í Febre
  // Amarela"). O H fica, por causa de "H influenzae".
  const escrito = (l: Palavra[]) =>
    l
      .map((p) => p.t.replace(/^v1o$/i, 'V10'))
      .join(' ')
      .replace(/^[^\p{L}\d]+|[^\p{L}\d)]+$/gu, '')
      .replace(/^(?!h)\p{L}\s+(?=\p{L}{3})/iu, '');
  if (colunas) {
    const naDele = escrito(livres(naColuna(linha, colunas, 'nome')));
    if (temLetra(naDele)) return naDele;
  }
  const comeco = Math.min(...daData.map((p) => p.x0));
  const esquerda = escrito(livres(linha.filter((p) => p.x1 <= comeco)));
  if (temLetra(esquerda)) return esquerda;
  const direita = escrito(livres(linha.filter((p) => p.x0 > comeco)));
  if (conhecida(direita)) return direita;
  // O nome em cima e a data embaixo, como na carteira da criança.
  const deCima = antes ? escrito(livres(antes)) : '';
  return conhecida(deCima) ? deCima : '';
}

const categoriaDe = (linha: string, pet: boolean): CategoriaDaDose => {
  const t = semAcento(linha);
  if (pet && /vermifug/.test(t)) return 'vermifugo';
  return pet && /pulga|carrapat|ectoparasit/.test(t) ? 'antipulgas' : 'vacina';
};

export function dosesDaLeitura(linhas: Palavra[][], { pet = false, hoje = new Date() }: { pet?: boolean; hoje?: Date } = {}): DoseLida[] {
  const ateHoje = paraDataIso(hoje);
  const doses: DoseLida[] = [];
  let colunas: Coluna[] | null = null;
  linhas.forEach((linha, i) => {
    const cabecalho = cabecalhoDaTabela(linha);
    if (cabecalho) {
      colunas = cabecalho;
      return;
    }
    const texto = linha.map((p) => p.t).join(' ');
    if (OUTRA_DATA.test(limpa(texto))) return;
    const achadas = datas(linha, hoje);
    // A aplicação vem antes da próxima: vale a mais antiga da linha. Só data que vem pela frente não é dose aplicada.
    const passadas = achadas.filter((d) => d.iso <= ateHoje).sort((a, b) => (a.iso < b.iso ? -1 : 1));
    if (passadas.length === 0) return;
    const lote = lerLote(linha, colunas);
    const nome = lerNome(linha, achadas.flatMap((d) => d.palavras), lote, colunas, linhas[i - 1]);
    const dose: DoseLida = {
      nome: nome.slice(0, 80),
      categoria: categoriaDe(`${texto} ${nome}`, pet),
      dose: lerDose(texto),
      data: passadas[0].iso,
      lote,
      linha: texto,
    };
    if (dose.categoria !== 'vacina') dose.dose = null;
    // A frente e o PDF podem trazer a mesma dose.
    if (!doses.some((d) => d.data === dose.data && semAcento(d.nome) === semAcento(dose.nome))) doses.push(dose);
  });
  return doses;
}

// A dose que o perfil já tem: a mesma vacina no mesmo dia, ou o mesmo lote no mesmo dia.
export function jaAnotada(d: DoseLida, registros: RegistroSaude[]): boolean {
  return registros.some(
    (r) =>
      r.tipo === 'vacina' &&
      r.data === d.data &&
      (mesmaVacina(r, d) || Boolean(d.lote && r.lote && semAcento(d.lote) === semAcento(r.lote)))
  );
}

export function fraseDaDoseLida(d: Pick<DoseLida, 'dose' | 'data' | 'lote'>): string {
  return [d.dose, dataIncompletaBr(d.data), d.lote && `lote ${d.lote}`].filter(Boolean).join(', ');
}

export function rotuloDeGuardarDoses(n: number): string {
  return n === 1 ? 'Guardar 1 dose' : `Guardar ${n} doses`;
}

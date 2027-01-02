// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { compararDatas, dataIncompletaBr, ehDataIncompleta } from './dataIncompleta';
import { semAcento } from './buscaGuias';
import { isoDeData } from './dataTresCampos';
import { diasAte } from './prazo';
import { dataBr } from './validadeDocumento';

// Vacina e saúde de cada pessoa e de cada pet (24/12/2026, DECISOES parte 135).
// Só regra e texto; db/saude.ts grava e as telas desenham.
//
// O Acervo guarda o que a pessoa ou quem aplicou escreveu, e mostra igual. Ele
// não calcula reforço, não diz se está em dia, não cruza remédio com alergia e
// não aconselha: app que só registra não é dispositivo médico (Anvisa, RDC
// 657/2022).

export const TIPOS_SAUDE = ['condicao', 'alergia', 'remedio', 'vacina', 'cirurgia'] as const;
export type TipoSaude = (typeof TIPOS_SAUDE)[number];

export type CategoriaDaDose = 'vacina' | 'vermifugo' | 'antipulgas';
export type ParouPorque = 'efeito-colateral' | 'nao-fez-efeito' | 'medico-trocou' | 'acabou' | 'outro';

export interface DadosSaude {
  nome: string;
  // A data que a pessoa lembra (logic/dataIncompleta.ts): o diagnóstico, a
  // reação, o começo do remédio, a dose ou a cirurgia.
  data: string | null;
  naoSeiData: boolean;
  quem: string | null;
  local: string | null;
  observacao: string | null;
  // Condição
  situacao: 'tem' | 'passou' | null;
  // Alergia e o que não caiu bem, sempre separados.
  reacaoDe: 'alergia' | 'nao-caiu-bem' | null;
  reacao: string | null;
  // Remédio
  comoToma: string | null;
  continuo: boolean;
  forte: boolean;
  toma: 'toma' | 'parou' | null;
  fim: string | null;
  parouPorque: ParouPorque | null;
  parouOutro: string | null;
  efeito: 'funcionou' | 'em-parte' | 'nao-funcionou' | 'nao-sei' | null;
  // Vacina, e no pet também vermífugo e antipulgas
  categoria: CategoriaDaDose;
  dose: string | null;
  marca: string | null;
  lote: string | null;
  // AAAA-MM-DD, a que está escrita no papel. Nunca calculada.
  proxima: string | null;
  proximaNaoSeAplica: boolean;
  // De onde veio, e a linha do papel como foi lida.
  origem: 'digitado' | 'foto' | 'pdf';
  linhaOriginal: string | null;
}

export interface RegistroSaude extends DadosSaude {
  id: string;
  pessoaId: string;
  tipo: TipoSaude;
  arquivadoEm: string | null;
  criado_em: string;
  atualizado_em: string;
}

export const SAUDE_EM_BRANCO: DadosSaude = {
  nome: '',
  data: null,
  naoSeiData: false,
  quem: null,
  local: null,
  observacao: null,
  situacao: null,
  reacaoDe: null,
  reacao: null,
  comoToma: null,
  continuo: false,
  forte: false,
  toma: null,
  fim: null,
  parouPorque: null,
  parouOutro: null,
  efeito: null,
  categoria: 'vacina',
  dose: null,
  marca: null,
  lote: null,
  proxima: null,
  proximaNaoSeAplica: false,
  origem: 'digitado',
  linhaOriginal: null,
};

// ---- O aviso da próxima dose ----

// Um prazo na Central, com a data que está no papel. O título guardado não diz a
// vacina: ele vai pra notificação, pra tela de bloqueio e pro calendário do
// celular. Dentro do app, o nome entra na hora de mostrar (db/saude.ts,
// comNomeDaDose).
export const TITULO_DA_PROXIMA = 'Próxima dose anotada';
export const FONTE_DA_PROXIMA = 'Data escrita na carteira';

export const idDaProxima = (registroId: string): string => `vac:${registroId}:proxima`;
export const doseDaProxima = (pendenciaId: string): string | null => /^vac:(.+):proxima$/.exec(pendenciaId)?.[1] ?? null;

// Prazo que veio da saúde: fica fora da sincronização, da cópia comum e do
// "Adiar", em todo lugar que pergunta por aqui.
export function ehDeSaude(p: { id: string }): boolean {
  return p.id.startsWith('vac:');
}

// Dita como data anotada, nunca como prazo que vence ou atrasa: o Acervo não sabe se a dose ainda vale.
export function textoDaProxima(iso: string, hoje: Date = new Date()): string {
  const dias = diasAte(iso, hoje);
  const data = dataBr(isoDeData(new Date(iso)));
  if (dias < 0) return `A data anotada era ${data}`;
  if (dias === 0) return `A data anotada é hoje, ${data}`;
  if (dias === 1) return `A data anotada é amanhã, ${data}`;
  return `A data anotada é ${data}, daqui a ${dias} dias`;
}

// ---- O que vai pro banco ----

const DO_TIPO: Record<TipoSaude, (keyof DadosSaude)[]> = {
  condicao: ['nome', 'data', 'naoSeiData', 'quem', 'situacao', 'observacao'],
  alergia: ['reacaoDe', 'nome', 'reacao', 'data', 'naoSeiData', 'observacao'],
  remedio: ['nome', 'comoToma', 'continuo', 'forte', 'data', 'naoSeiData', 'toma', 'fim', 'parouPorque', 'parouOutro', 'efeito', 'observacao'],
  vacina: ['categoria', 'nome', 'dose', 'data', 'naoSeiData', 'lote', 'marca', 'local', 'proxima', 'proximaNaoSeAplica', 'observacao', 'origem', 'linhaOriginal'],
  cirurgia: ['nome', 'data', 'naoSeiData', 'local', 'quem', 'observacao'],
};

const texto = (v: unknown): string | null => (typeof v === 'string' ? v.trim() || null : null);
const umDe = <T extends string>(v: unknown, quais: readonly T[]): T | null => (quais.includes(v as T) ? (v as T) : null);
const dataCerta = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && ehDataIncompleta(v);

// O registro campo a campo: só entra no banco o que é do tipo dele, e o que não
// faz sentido junto sai (a data em que parou, de um remédio que a pessoa ainda
// toma). Só o nome é obrigatório.
export function limparSaude(tipo: TipoSaude, d: Partial<DadosSaude>): DadosSaude {
  const nome = texto(d.nome);
  if (!nome) throw new Error('Falta o nome.');
  for (const data of [d.data, d.fim]) {
    if (data && !ehDataIncompleta(data)) throw new Error('Data inválida. Confira dia, mês e ano.');
  }
  if (d.proxima && !dataCerta(d.proxima)) throw new Error('Próxima data inválida. Confira dia, mês e ano.');
  const parou = umDe(d.toma, ['toma', 'parou']) === 'parou';
  const proxima = d.proxima || null;
  const inteiro: DadosSaude = {
    nome,
    data: d.data || null,
    naoSeiData: Boolean(d.naoSeiData) && !d.data,
    quem: texto(d.quem),
    local: texto(d.local),
    observacao: texto(d.observacao),
    situacao: umDe(d.situacao, ['tem', 'passou']),
    reacaoDe: umDe(d.reacaoDe, ['alergia', 'nao-caiu-bem']),
    reacao: texto(d.reacao),
    comoToma: texto(d.comoToma),
    continuo: Boolean(d.continuo),
    forte: Boolean(d.forte),
    toma: umDe(d.toma, ['toma', 'parou']),
    fim: parou ? d.fim || null : null,
    parouPorque: parou ? umDe(d.parouPorque, ['efeito-colateral', 'nao-fez-efeito', 'medico-trocou', 'acabou', 'outro']) : null,
    parouOutro: parou && d.parouPorque === 'outro' ? texto(d.parouOutro) : null,
    efeito: umDe(d.efeito, ['funcionou', 'em-parte', 'nao-funcionou', 'nao-sei']),
    categoria: umDe(d.categoria, ['vacina', 'vermifugo', 'antipulgas']) ?? 'vacina',
    dose: umDe(d.categoria, ['vermifugo', 'antipulgas']) ? null : texto(d.dose),
    marca: texto(d.marca),
    lote: texto(d.lote),
    proxima,
    proximaNaoSeAplica: Boolean(d.proximaNaoSeAplica) && !proxima,
    origem: umDe(d.origem, ['digitado', 'foto', 'pdf']) ?? 'digitado',
    linhaOriginal: texto(d.linhaOriginal),
  };
  const erro = erroEntreDatas(inteiro);
  if (tipo === 'remedio' && erro === 'fim') throw new Error('Confira as datas: parou antes de começar.');
  if (tipo === 'vacina' && erro === 'proxima') throw new Error('Confira as datas: a próxima é antes desta dose.');
  const dele = new Set(DO_TIPO[tipo]);
  return Object.fromEntries(
    Object.entries(SAUDE_EM_BRANCO).map(([campo, vazio]) => [campo, dele.has(campo as keyof DadosSaude) ? inteiro[campo as keyof DadosSaude] : vazio])
  ) as unknown as DadosSaude;
}

export function erroEntreDatas(d: Pick<DadosSaude, 'data' | 'fim' | 'proxima'>): 'fim' | 'proxima' | null {
  if (d.data && d.fim && compararDatas(d.fim, d.data) < 0) return 'fim';
  if (d.data && d.proxima && compararDatas(d.proxima, d.data) < 0) return 'proxima';
  return null;
}

// ---- As listas da tela ----

// A mais nova em cima; sem data, no fim, pela ordem em que entrou.
export function ordenarPorData<T extends { data: string | null; criado_em: string }>(registros: T[]): T[] {
  return [...registros].sort((a, b) => {
    if (a.data && b.data && a.data !== b.data) return a.data < b.data ? 1 : -1;
    if (Boolean(a.data) !== Boolean(b.data)) return a.data ? -1 : 1;
    return a.criado_em < b.criado_em ? 1 : -1;
  });
}

// Remédio: o que toma agora vem antes, e o em destaque antes dos outros.
export function ordenarRemedios<T extends RegistroSaude>(remedios: T[]): T[] {
  const peso = (r: T) => (r.toma === 'parou' ? 2 : 0) + (emDestaque(r) ? 0 : 1);
  return ordenarPorData(remedios)
    .map((r, i) => ({ r, i }))
    .sort((a, b) => peso(a.r) - peso(b.r) || a.i - b.i)
    .map(({ r }) => r);
}

export const emDestaque = (r: Pick<DadosSaude, 'continuo' | 'forte'>): boolean => r.continuo || r.forte;

const igual = (a: string, b: string) => semAcento(a).trim() === semAcento(b).trim();

// A mesma vacina, do mesmo perfil, escrita do mesmo jeito.
export function mesmaVacina(a: Pick<RegistroSaude, 'categoria' | 'nome'>, b: Pick<RegistroSaude, 'categoria' | 'nome'>): boolean {
  return a.categoria === b.categoria && igual(a.nome, b.nome);
}

// A dose nova responde o aviso da anterior: são as doses da mesma vacina com
// data antes da nova. Com data que não dá pra comparar, nada muda.
export function dosesAnteriores<T extends RegistroSaude>(nova: RegistroSaude, doses: T[]): T[] {
  return doses.filter((d) => d.id !== nova.id && mesmaVacina(d, nova) && d.data && nova.data && compararDatas(d.data, nova.data) < 0);
}

export function temDoseDepois(dose: RegistroSaude, doses: RegistroSaude[]): boolean {
  return doses.some((d) => d.id !== dose.id && !d.arquivadoEm && dosesAnteriores(d, [dose]).length > 0);
}

// Uma vacina por bloco (proposta 47, 01/01/2027, parte 170): a de dose mais nova em cima e, dentro dela, as doses da mais
// antiga pra mais nova, com as sem data no fim.
export function dosesPorVacina(doses: RegistroSaude[]): { nome: string; doses: RegistroSaude[] }[] {
  const grupos: RegistroSaude[][] = [];
  for (const d of ordenarPorData(doses)) {
    const dela = grupos.find((g) => mesmaVacina(g[0], d));
    if (dela) dela.push(d);
    else grupos.push([d]);
  }
  return grupos.map((g) => ({
    nome: g[0].nome,
    doses: [...g.filter((d) => d.data).reverse(), ...g.filter((d) => !d.data).reverse()],
  }));
}

// ---- Texto ----

export const SITUACOES = [
  { valor: 'tem', rotulo: 'Tem hoje' },
  { valor: 'passou', rotulo: 'Já passou' },
] as const;
export const TIPOS_DE_REACAO = [
  { valor: 'alergia', rotulo: 'Alergia' },
  { valor: 'nao-caiu-bem', rotulo: 'Não caiu bem' },
] as const;
export const TOMA_OU_PAROU = [
  { valor: 'toma', rotulo: 'Ainda toma' },
  { valor: 'parou', rotulo: 'Parou' },
] as const;
export const PORQUES = [
  { valor: 'efeito-colateral', rotulo: 'Efeito colateral' },
  { valor: 'nao-fez-efeito', rotulo: 'Não fez efeito' },
  { valor: 'medico-trocou', rotulo: 'O médico trocou' },
  { valor: 'acabou', rotulo: 'Acabou o tratamento' },
  { valor: 'outro', rotulo: 'Outro motivo' },
] as const;
export const EFEITOS = [
  { valor: 'funcionou', rotulo: 'Funcionou' },
  { valor: 'em-parte', rotulo: 'Em parte' },
  { valor: 'nao-funcionou', rotulo: 'Não funcionou' },
  { valor: 'nao-sei', rotulo: 'Não sei' },
] as const;
export const CATEGORIAS = [
  { valor: 'vacina', rotulo: 'Vacina' },
  { valor: 'vermifugo', rotulo: 'Vermífugo' },
  { valor: 'antipulgas', rotulo: 'Antipulgas' },
] as const;
export const DOSES = ['1ª dose', '2ª dose', '3ª dose', 'Reforço', 'Dose única'] as const;

export const rotuloDe = <T extends string>(opcoes: readonly { valor: T; rotulo: string }[], valor: T | null): string | null =>
  opcoes.find((o) => o.valor === valor)?.rotulo ?? null;

export const ORIGEM: Record<DadosSaude['origem'], string> = {
  digitado: 'Digitado por você',
  foto: 'Lido da foto da carteira',
  pdf: 'Lido do PDF da carteira',
};

export const NOME_DO_GRUPO: Record<TipoSaude, string> = {
  condicao: 'Condições',
  alergia: 'Alergias e o que não caiu bem',
  remedio: 'Remédios',
  vacina: 'Vacinas',
  cirurgia: 'Cirurgias',
};

export function motivoDeParar(r: Pick<DadosSaude, 'parouPorque' | 'parouOutro'>): string | null {
  return r.parouPorque === 'outro' ? (r.parouOutro ?? 'Outro motivo') : rotuloDe(PORQUES, r.parouPorque);
}

// "de 05/2024 a 10/2026", "desde 2021", "até 03/2020".
export function periodo(r: Pick<DadosSaude, 'data' | 'fim' | 'toma'>): string | null {
  const [de, ate] = [r.data ? dataIncompletaBr(r.data) : null, r.fim ? dataIncompletaBr(r.fim) : null];
  if (de && ate) return de === ate ? `em ${de}` : `de ${de} a ${ate}`;
  if (de) return r.toma === 'parou' ? `começou em ${de}` : `desde ${de}`;
  return ate ? `até ${ate}` : null;
}

const maiuscula = (t: string) => t[0].toUpperCase() + t.slice(1);
const quando = (r: Pick<DadosSaude, 'data' | 'naoSeiData'>) => (r.data ? dataIncompletaBr(r.data) : r.naoSeiData ? 'sem saber a data' : null);
const junta = (partes: (string | null | false)[]) => {
  const cheias = partes.filter((p): p is string => Boolean(p));
  return cheias.length > 0 ? maiuscula(cheias.join(', ')) : '';
};

// A linha de baixo de cada registro, na lista da ficha.
const TIPO_NA_LISTA: Record<TipoSaude, string> = { condicao: 'Condição', alergia: 'Alergia', remedio: 'Remédio', vacina: 'Vacina', cirurgia: 'Cirurgia' };

// Nos arquivados, tudo junto na mesma lista, a frase começa dizendo o que é.
export function fraseDoArquivado(r: RegistroSaude): string {
  const tipo = (r.tipo === 'alergia' && rotuloDe(TIPOS_DE_REACAO, r.reacaoDe)) || TIPO_NA_LISTA[r.tipo];
  const frase = fraseDoRegistro(r);
  return frase ? `${tipo}. ${frase}` : tipo;
}

export function fraseDoRegistro(r: RegistroSaude): string {
  switch (r.tipo) {
    case 'condicao':
      return junta([rotuloDe(SITUACOES, r.situacao)?.toLowerCase() ?? null, r.data ? `diagnóstico em ${dataIncompletaBr(r.data)}` : null, r.quem]);
    case 'alergia':
      return junta([r.reacao, quando(r)]);
    case 'remedio':
      return junta([
        rotuloDe(TOMA_OU_PAROU, r.toma)?.toLowerCase() ?? null,
        periodo(r),
        r.continuo && 'uso contínuo',
        r.forte && 'efeito mais forte',
      ]);
    case 'vacina':
      return junta([r.categoria === 'vacina' ? null : rotuloDe(CATEGORIAS, r.categoria)!, r.dose, quando(r), r.local]);
    case 'cirurgia':
      return junta([quando(r), r.local]);
  }
}

const contar = (n: number, um: string, varios: string) => (n === 1 ? `1 ${um}` : `${n} ${varios}`);

// Na linha "Vacinas" do perfil.
export function fraseDasVacinas(doses: RegistroSaude[], proximas: string[], temCarteira: boolean): string {
  if (proximas.length > 0) return `Próxima data anotada: ${dataBr([...proximas].sort()[0])}`;
  const ultima = ordenarPorData(doses)[0];
  if (ultima) return ultima.data ? `A última em ${dataIncompletaBr(ultima.data)}` : contar(doses.length, 'dose anotada', 'doses anotadas');
  return temCarteira ? 'A carteira está guardada' : 'A foto da carteira e as doses';
}

// Na linha "Ficha de saúde" do perfil.
export function fraseDaFicha(registros: RegistroSaude[]): string {
  const de = (t: TipoSaude) => registros.filter((r) => r.tipo === t);
  const emUso = de('remedio').filter((r) => r.toma !== 'parou').length;
  const passados = de('remedio').length - emUso;
  const partes = [
    [de('condicao').length, 'condição', 'condições'],
    [de('alergia').filter((r) => r.reacaoDe !== 'nao-caiu-bem').length, 'alergia', 'alergias'],
    [de('alergia').filter((r) => r.reacaoDe === 'nao-caiu-bem').length, 'coisa que não caiu bem', 'coisas que não caíram bem'],
    [emUso, 'remédio', 'remédios'],
    [passados, 'remédio de antes', 'remédios de antes'],
    [de('cirurgia').length, 'cirurgia', 'cirurgias'],
  ] as const;
  const cheias = partes.filter(([n]) => n > 0).map(([n, um, varios]) => contar(n, um, varios));
  return cheias.length > 0 ? cheias.slice(0, 3).join(', ') : 'Condições, alergias, remédios e cirurgias';
}

const MES_NO_CARIMBO = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

// A data no carimbo da dose: "24/12" e "2026", "dez" e "2026", ou só "2009". Sem data, diz isso.
export function carimboDaData(r: Pick<DadosSaude, 'data'>): { linhas: string[]; falada: string; escrita: boolean } {
  if (!r.data) return { linhas: ['sem', 'data'], falada: 'sem data', escrita: false };
  const [ano, mes, dia] = r.data.split('-');
  return { linhas: dia ? [`${dia}/${mes}`, ano] : mes ? [MES_NO_CARIMBO[Number(mes) - 1], ano] : [ano], falada: dataIncompletaBr(r.data), escrita: true };
}

// A próxima data escrita na carteira, pra mostrar ao lado da dose. Sai quando já existe dose
// mais nova com o mesmo nome: aí a data do papel já foi cumprida ou trocada.
export function proximaNaCarteira(r: RegistroSaude, doses: RegistroSaude[]): string | null {
  return r.proxima && !temDoseDepois(r, doses) ? dataBr(r.proxima) : null;
}

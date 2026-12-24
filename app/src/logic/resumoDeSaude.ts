// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { corBase as c } from '../theme/tokensGerados';
import { quemEh, topoDoPdf } from './carteiraEmPdf';
import { compararDatas, dataIncompletaBr } from './dataIncompleta';
import { Pdf } from './pdf';
import type { PessoaNaTela } from './pessoas';
import {
  CATEGORIAS,
  EFEITOS,
  motivoDeParar,
  ordenarPorData,
  ordenarRemedios,
  periodo,
  rotuloDe,
  SITUACOES,
  TOMA_OU_PAROU,
  type RegistroSaude,
  type TipoSaude,
} from './saude';
import { dataBr, paraDataIso } from './validadeDocumento';

// O resumo pra levar na consulta (tela 4 do painel, 24/12/2026, DECISOES parte 133): a pessoa escolhe o período e sai um
// PDF com o que ela mesma anotou. Nenhuma palavra que interprete: o app não diz o que está em dia, nem o que mudou.

export const PERIODOS = [
  { valor: '3', rotulo: '3 meses' },
  { valor: '6', rotulo: '6 meses' },
  { valor: '12', rotulo: '1 ano' },
  { valor: 'tudo', rotulo: 'Tudo' },
] as const;
export type Periodo = (typeof PERIODOS)[number]['valor'];

export function comecoDoPeriodo(p: Periodo, hoje: Date = new Date()): string | null {
  if (p === 'tudo') return null;
  const meses = hoje.getFullYear() * 12 + hoje.getMonth() - Number(p);
  const [ano, mes] = [Math.floor(meses / 12), meses % 12];
  // 31 de maio menos 3 meses é o último dia de fevereiro.
  const ultimo = new Date(ano, mes + 1, 0).getDate();
  return paraDataIso(new Date(ano, mes, Math.min(hoje.getDate(), ultimo)));
}

export function textoDoPeriodo(p: Periodo, hoje: Date = new Date()): string {
  const de = comecoDoPeriodo(p, hoje);
  return de ? `De ${dataBr(de)} a ${dataBr(paraDataIso(hoje))}` : 'Tudo o que está anotado';
}

// Condição e alergia entram sempre: valem em qualquer consulta. O remédio entra se foi tomado em algum dia do período; a
// dose e a cirurgia, se foram nele. Sem data não dá pra saber, e deixar de fora calado seria pior: entra, escrito "sem
// data".
export function doPeriodo(registros: RegistroSaude[], p: Periodo, hoje: Date = new Date()): RegistroSaude[] {
  const de = comecoDoPeriodo(p, hoje);
  if (!de) return registros;
  const desde = (data: string | null) => !data || compararDatas(data, de) >= 0;
  return registros.filter((r) => {
    if (r.tipo === 'condicao' || r.tipo === 'alergia') return true;
    if (r.tipo === 'remedio') return r.toma !== 'parou' || desde(r.fim);
    return desde(r.data);
  });
}

const LINHAS: { tipo: TipoSaude; separado?: 'alergia' | 'nao-caiu-bem'; titulo: string }[] = [
  { tipo: 'condicao', titulo: 'Condições' },
  { tipo: 'alergia', separado: 'alergia', titulo: 'Alergias' },
  { tipo: 'alergia', separado: 'nao-caiu-bem', titulo: 'Não caiu bem' },
  { tipo: 'remedio', titulo: 'Remédios' },
  { tipo: 'vacina', titulo: 'Vacinas' },
  { tipo: 'cirurgia', titulo: 'Cirurgias' },
];

const daLinha = (registros: RegistroSaude[], l: (typeof LINHAS)[number]) =>
  registros.filter((r) => r.tipo === l.tipo && (!l.separado || (r.reacaoDe ?? 'alergia') === l.separado));

export function contagemDoResumo(registros: RegistroSaude[]): { titulo: string; quantos: number }[] {
  return LINHAS.map((l) => ({ titulo: l.titulo, quantos: daLinha(registros, l).length }));
}

// A frase da tela 4, no pé de toda folha. No perfil de outra pessoa ou de um pet, quem anotou foi a família.
export function avisoDoResumo(p: Pick<PessoaNaTela, 'perfil'>): string {
  return `Registro feito ${p.perfil === 'titular' ? 'pela própria pessoa' : 'pela família'}. Não substitui avaliação profissional.`;
}

const TRACO = '-';
// Fora da pergunta "Funcionou?", "Em parte" e "Não sei" sozinhos não dizem nada.
const efeitoNoPapel = (r: RegistroSaude) =>
  r.efeito === 'em-parte' ? 'Funcionou em parte' : r.efeito === 'nao-sei' ? 'Não sei se funcionou' : rotuloDe(EFEITOS, r.efeito);
const quando = (d: string | null) => (d ? dataIncompletaBr(d) : 'Sem data');
const juntar = (...partes: (string | null | false | undefined)[]) => partes.filter(Boolean).join('. ') || TRACO;

export function resumoEmPdf(pessoa: PessoaNaTela, todos: RegistroSaude[], p: Periodo, hoje: Date = new Date()): Uint8Array {
  const registros = doPeriodo(todos, p, hoje);
  const pdf = new Pdf(`Resumo pra consulta de ${pessoa.nome}`, avisoDoResumo(pessoa));
  topoDoPdf(pdf, 'Resumo pra consulta', pessoa, null, [...quemEh(pessoa), `${textoDoPeriodo(p, hoje)}. Feito em ${dataBr(paraDataIso(hoje))}.`]);
  for (const l of LINHAS) {
    const itens = daLinha(registros, l);
    if (itens.length === 0) continue;
    pdf.tituloDeParte(l.titulo);
    if (l.tipo === 'remedio') {
      pdf.tabela(
        [
          { titulo: 'Remédio', parte: 0.24, negrito: true },
          { titulo: 'Na receita', parte: 0.28 },
          { titulo: 'Quando', parte: 0.2 },
          { titulo: 'Como foi', parte: 0.28 },
        ],
        ordenarRemedios(itens).map((r) => [
          r.nome,
          r.comoToma ?? TRACO,
          [rotuloDe(TOMA_OU_PAROU, r.toma), periodo(r)].filter(Boolean).join(', ') || TRACO,
          juntar(r.continuo && 'Uso contínuo', r.forte && 'Efeito mais forte', motivoDeParar(r), efeitoNoPapel(r), r.observacao),
        ])
      );
    } else if (l.tipo === 'vacina') {
      pdf.tabela(
        [
          { titulo: 'Data', parte: 0.15 },
          { titulo: 'Nome', parte: 0.3, negrito: true },
          { titulo: 'Dose', parte: 0.17 },
          { titulo: 'Lote', parte: 0.16 },
          { titulo: 'Onde', parte: 0.22 },
        ],
        ordenarPorData(itens).map((r) => [
          quando(r.data),
          r.nome,
          (r.categoria === 'vacina' ? r.dose : rotuloDe(CATEGORIAS, r.categoria)) ?? TRACO,
          r.lote ?? TRACO,
          r.local ?? TRACO,
        ])
      );
    } else {
      pdf.tabela(
        [
          { titulo: 'Data', parte: 0.15 },
          { titulo: l.tipo === 'alergia' ? 'A quê' : 'Nome', parte: 0.35, negrito: true },
          { titulo: 'Anotado', parte: 0.5 },
        ],
        ordenarPorData(itens).map((r) => [
          quando(r.data),
          r.nome,
          juntar(rotuloDe(SITUACOES, r.situacao), r.reacao, r.quem, r.local, r.observacao),
        ])
      );
    }
  }
  if (registros.length === 0) {
    pdf.y += 20;
    pdf.paragrafo('Nada anotado nesse período.', { cor: c.tinta2 });
  }
  return pdf.bytes();
}

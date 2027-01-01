// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Campanhas de vacinação do governo, de gente e de pet (01/01/2027, parte 161; decididas
// nas partes 114 e 120: vem ligado, a pessoa desliga no perfil, falecido fica de fora).
//
// - Tudo é conta feita no aparelho: a idade, a espécie e o estado não saem daqui.
// - Não vira pendência e não entra na conta dos prazos.
// - Antes de a data do ano sair, o app diz "previsto" e mostra a do ano anterior. Quando
//   ela sai, entra uma linha nova em JANELAS e a tela passa a dizer a data certa.
// - Estado sem data lida na fonte não ganha data: a tela diz quem informa.
import { juntar } from './juntar';
import type { PessoaNaTela } from './pessoas';
import type { RegistroSaude } from './saude';
import { ehCaoOuGato } from './tiposDeDocumento';
import { dataBr, paraDataIso } from './validadeDocumento';

export const ESTADOS = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal',
  ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul', MG: 'Minas Gerais',
  PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte',
  RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima', SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
} as const;
export type Uf = keyof typeof ESTADOS;
export const UFS = Object.keys(ESTADOS) as Uf[];
export const ehUf = (x: unknown): x is Uf => typeof x === 'string' && Object.hasOwn(ESTADOS, x);

const NORTE: Uf[] = ['AC', 'AP', 'AM', 'PA', 'RO', 'RR', 'TO'];
// Ministério da Saúde, "Cobertura vacinal de cães e gatos" (lido em 01/01/2027): SC e RS
// sem campanha em massa desde 1995, PR só em cidades de fronteira até 2015, SP suspendeu em 2021.
const SEM_CAMPANHA_DE_RAIVA: Uf[] = ['PR', 'RS', 'SC', 'SP'];

export type IdCampanha = 'gripe' | 'multivacinacao' | 'raiva';

interface Janela {
  campanha: IdCampanha;
  ufs: Uf[] | null; // null: o país inteiro
  inicio: string;
  fim: string;
  fonte: string;
}

// Só data lida na fonte oficial, com o ano conferido no texto. Lidas em 01/01/2027.
export const JANELAS: Janela[] = [
  // Ministério da Saúde, informe técnico da vacinação contra a influenza de 2026 (Nordeste, Centro-Oeste, Sul e Sudeste).
  { campanha: 'gripe', ufs: UFS.filter((u) => !NORTE.includes(u)), inicio: '2026-03-28', fim: '2026-05-30', fonte: 'Ministério da Saúde' },
  // Agência Brasil e Secretaria da Saúde de Goiás, as duas de 03/08/2026. A página do Ministério não abriu na leitura.
  { campanha: 'multivacinacao', ufs: null, inicio: '2026-08-03', fim: '2026-09-01', fonte: 'Agência Brasil' },
  // saude.ms.gov.br, nota da campanha de 2026.
  { campanha: 'raiva', ufs: ['MS'], inicio: '2026-08-01', fim: '2026-11-30', fonte: 'Secretaria de Saúde de MS' },
  // ba.gov.br/saude, boletim da raiva de setembro de 2026.
  { campanha: 'raiva', ufs: ['BA'], inicio: '2026-07-20', fim: '2026-08-31', fonte: 'Secretaria da Saúde da Bahia' },
  // saude.al.gov.br, 11/11/2026.
  { campanha: 'raiva', ufs: ['AL'], inicio: '2026-11-03', fim: '2026-12-07', fonte: 'Secretaria da Saúde de Alagoas' },
  // agenciabrasilia.df.gov.br: 15, 22 e 29 de agosto.
  { campanha: 'raiva', ufs: ['DF'], inicio: '2026-08-15', fim: '2026-08-29', fonte: 'Governo do DF' },
  // Agência Brasil, 21/09/2026, ouvindo a Secretaria de Saúde do RJ: um dia só.
  { campanha: 'raiva', ufs: ['RJ'], inicio: '2026-09-26', fim: '2026-09-26', fonte: 'Agência Brasil' },
];

export const NOME_DA_CAMPANHA: Record<IdCampanha, string> = {
  gripe: 'Gripe',
  multivacinacao: 'Multivacinação',
  raiva: 'Raiva',
};
const QUEM: Record<IdCampanha, string> = {
  gripe: 'De 6 meses a 5 anos e a partir dos 60',
  multivacinacao: 'Pra pôr a caderneta em dia antes dos 15 anos',
  raiva: 'Cães e gatos',
};

type Pessoa = PessoaNaTela & { uf?: string | null; semCampanhas?: boolean };

export interface CampanhaNaTela {
  id: IdCampanha;
  nome: string;
  quem: string;
  // Sem data: o estado não foi dito, não faz, ou a data dele não foi achada.
  inicio: string | null;
  fim: string | null;
  previsto: boolean;
  frase: string;
}

const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const diaMes = (iso: string) => dataBr(iso).slice(0, 5);
// "fim de março": a previsão não finge saber o dia.
export function epoca(iso: string): string {
  const dia = Number(iso.slice(8, 10));
  return `${dia <= 10 ? 'começo' : dia <= 20 ? 'meados' : 'fim'} de ${MES[Number(iso.slice(5, 7)) - 1]}`;
}
const noAno = (iso: string, ano: number) => `${ano}${iso.slice(4)}`;

// O dia somado de meses, pra conta da idade.
function maisMeses(iso: string, meses: number): string {
  const [a, m, d] = iso.split('-').map(Number);
  const ultimo = new Date(a, m - 1 + meses + 1, 0).getDate();
  return paraDataIso(new Date(a, m - 1 + meses, Math.min(d, ultimo)));
}

// Entra quem está na idade em algum dia da campanha.
function naIdade(id: IdCampanha, nascimento: string, inicio: string, fim: string): boolean {
  const faz = (meses: number) => maisMeses(nascimento, meses);
  if (id === 'gripe') return (faz(6) <= fim && faz(72) > inicio) || faz(720) <= fim;
  return nascimento <= fim && faz(180) > inicio;
}

// O estado de quem ainda não disse o seu: o de "Eu", ou o de quem já disse.
export function estadoDe(pessoa: Pessoa, todas: Pessoa[]): Uf | null {
  if (ehUf(pessoa.uf)) return pessoa.uf;
  const outro = todas.find((p) => p.perfil === 'titular' && ehUf(p.uf)) ?? todas.find((p) => ehUf(p.uf));
  return outro && ehUf(outro.uf) ? outro.uf : null;
}

function janelaDe(id: IdCampanha, uf: Uf | null, hoje: string): (Janela & { previsto: boolean; de: Janela }) | null {
  const dela = JANELAS.filter((j) => j.campanha === id && (!j.ufs || (uf && j.ufs.includes(uf)))).sort((a, b) => a.inicio.localeCompare(b.inicio));
  const valendo = dela.find((j) => j.fim >= hoje);
  if (valendo) return { ...valendo, previsto: false, de: valendo };
  const de = dela.at(-1);
  if (!de) return null;
  const ano = Number(hoje.slice(0, 4));
  const quando = noAno(de.fim, ano) >= hoje ? ano : ano + 1;
  return { ...de, inicio: noAno(de.inicio, quando), fim: noAno(de.fim, quando), previsto: true, de };
}

function fraseDaJanela(j: NonNullable<ReturnType<typeof janelaDe>>, hoje: string): string {
  const umDia = j.de.inicio === j.de.fim;
  if (!j.previsto) {
    const quando = umDia ? `Dia ${diaMes(j.inicio)}` : j.inicio > hoje ? `De ${diaMes(j.inicio)} a ${diaMes(j.fim)}` : `Até ${diaMes(j.fim)}`;
    return `${quando}. Fonte: ${j.fonte}.`;
  }
  const ano = j.de.inicio.slice(0, 4);
  const antes = umDia ? `A de ${ano} foi dia ${diaMes(j.de.inicio)}` : `A de ${ano} foi de ${diaMes(j.de.inicio)} a ${diaMes(j.de.fim)}`;
  return `Prevista pro ${epoca(j.inicio)}. ${antes}. Fonte: ${j.fonte}.`.replace('pro meados', 'pra meados');
}

// As campanhas de um perfil. Vazio pra quem morreu, pra bicho que não é cão nem gato e pra
// quem está fora das idades.
export function campanhasDe(pessoa: Pessoa, todas: Pessoa[], agora: Date = new Date()): CampanhaNaTela[] {
  if (pessoa.falecimento) return [];
  const hoje = paraDataIso(agora);
  const uf = estadoDe(pessoa, todas);
  const monta = (id: IdCampanha, semData: string): CampanhaNaTela | null => {
    const j = janelaDe(id, uf, hoje);
    // Sem data do estado, a idade é vista hoje.
    if (id !== 'raiva' && (!pessoa.nascimento || !naIdade(id, pessoa.nascimento, j?.inicio ?? hoje, j?.fim ?? hoje))) return null;
    return {
      id,
      nome: NOME_DA_CAMPANHA[id],
      quem: QUEM[id],
      inicio: j?.inicio ?? null,
      fim: j?.fim ?? null,
      previsto: j?.previsto ?? false,
      frase: j ? fraseDaJanela(j, hoje) : uf ? semData : 'A época muda de um estado pra outro. Escolha o estado.',
    };
  };
  const lista =
    pessoa.perfil === 'pet'
      ? ehCaoOuGato(pessoa)
        ? [
            monta(
              'raiva',
              uf && SEM_CAMPANHA_DE_RAIVA.includes(uf)
                ? 'Seu estado não faz campanha, diz o Ministério da Saúde. O veterinário ou a prefeitura informam onde vacinar.'
                : 'O Acervo ainda não tem a data do seu estado. A prefeitura informa.'
            ),
          ]
        : []
      : [monta('gripe', 'No Norte a campanha é em outra época, e o Acervo ainda não tem a data. O posto de saúde informa.'), monta('multivacinacao', '')];
  return lista.filter((c) => c !== null);
}

// A idade decide as campanhas de gente: sem a data, a tela pede.
export const faltaNascimento = (p: Pessoa): boolean => p.perfil !== 'pet' && !p.falecimento && !p.nascimento;
// Só a multivacinação é igual no país inteiro.
export const precisaDoEstado = (lista: CampanhaNaTela[]): boolean => lista.some((c) => c.id !== 'multivacinacao');

// Uma dose anotada desde o começo da campanha tira o aviso. Não diz que está em dia.
const DA_VACINA: Record<IdCampanha, RegExp | null> = { gripe: /gripe|influenza/i, raiva: /raiva|antirr[aá]bica/i, multivacinacao: null };
function jaAnotou(c: CampanhaNaTela, pessoaId: string, doses: Pick<RegistroSaude, 'pessoaId' | 'tipo' | 'categoria' | 'nome' | 'data'>[]): boolean {
  const nome = DA_VACINA[c.id];
  return doses.some((d) => d.pessoaId === pessoaId && d.tipo === 'vacina' && d.categoria === 'vacina' && !!d.data && !!c.inicio && d.data >= c.inicio && (!nome || nome.test(d.nome)));
}

export interface AvisoDeCampanha {
  campanha: CampanhaNaTela & { inicio: string; fim: string };
  pessoas: { id: string; nome: string }[];
}

type Dose = Parameters<typeof jaAnotou>[2][number];

// Cada campanha com data, e quem entra nela, com o aviso ligado.
function comData(pessoas: Pessoa[], doses: Dose[], agora: Date): AvisoDeCampanha[] {
  const juntas = new Map<string, AvisoDeCampanha>();
  for (const p of pessoas) {
    if (p.semCampanhas) continue;
    for (const c of campanhasDe(p, pessoas, agora)) {
      const { inicio, fim } = c;
      if (!inicio || !fim || jaAnotou(c, p.id, doses)) continue;
      const chave = `${c.id}:${inicio}`;
      const ja = juntas.get(chave);
      if (ja) ja.pessoas.push({ id: p.id, nome: p.nome });
      else juntas.set(chave, { campanha: { ...c, inicio, fim }, pessoas: [{ id: p.id, nome: p.nome }] });
    }
  }
  return [...juntas.values()].sort((a, b) => a.campanha.inicio.localeCompare(b.campanha.inicio));
}

// Quantos dias antes do começo a campanha aparece na Central.
export const DIAS_ANTES = 15;

// O que a Central mostra: as que começam em até 15 dias e as que estão valendo.
export function campanhasDaCentral(pessoas: Pessoa[], doses: Dose[], agora: Date = new Date()): AvisoDeCampanha[] {
  const limite = new Date(agora);
  limite.setDate(limite.getDate() + DIAS_ANTES);
  return comData(pessoas, doses, agora).filter((a) => a.campanha.inicio <= paraDataIso(limite));
}

// "Ana e Bia, fim de março", com "previsto" embaixo, no lugar do tipo do prazo.
export function notaDaCampanha({ campanha: c, pessoas }: AvisoDeCampanha, agora: Date = new Date()): string {
  const quando = c.previsto
    ? epoca(c.inicio)
    : c.inicio === c.fim
      ? `dia ${diaMes(c.inicio)}`
      : c.inicio > paraDataIso(agora)
        ? `de ${diaMes(c.inicio)} a ${diaMes(c.fim)}`
        : `até ${diaMes(c.fim)}`;
  return `${juntar(pessoas.map((p) => p.nome))}, ${quando}`;
}

// A notificação do app de loja: às 9h do dia em que começa.
export function notificacoesDeCampanha(pessoas: Pessoa[], doses: Dose[], agora: Date = new Date(), hora = 9) {
  return comData(pessoas, doses, agora)
    .map(({ campanha: c, pessoas: quem }) => {
      const [a, m, d] = c.inicio.split('-').map(Number);
      const origem = JANELAS.filter((j) => j.campanha === c.id && j.inicio.slice(5) === c.inicio.slice(5)).at(-1);
      return {
        id: `prazo:campanha:${c.id}:${c.inicio}`,
        pessoaId: quem[0].id,
        quando: new Date(a, m - 1, d, hora),
        titulo: `Vacina: ${c.nome.toLowerCase()}, ${juntar(quem.map((p) => p.nome))}`,
        corpo:
          c.previsto && origem
            ? `A campanha de ${origem.inicio.slice(0, 4)} começou em ${diaMes(origem.inicio)}. Veja na prefeitura se a deste ano já abriu.`
            : c.inicio === c.fim
              ? 'A campanha é hoje.'
              : `A campanha começa hoje e vai até ${diaMes(c.fim)}.`,
      };
    })
    .filter((n) => n.quando.getTime() > agora.getTime());
}

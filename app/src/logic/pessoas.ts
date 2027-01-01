// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { Perfil } from '../types/modelo';
import { semAcento } from './buscaGuias';
import { dataBr, situacaoValidade } from './validadeDocumento';

// Pessoas e pets da família (24/12/2026, DECISOES.md partes 113, 114 e 129): gente
// e bicho na mesma lista (telas 24 e 6 do painel de referências), o perfil com
// contadores (tela 13) e os documentos essenciais que faltam (tela 29). Só conta
// e texto; as telas desenham e db/pessoas.ts grava.

export interface PessoaNaTela {
  id: string;
  nome: string;
  perfil: Perfil;
  parentesco?: string | null;
  especie?: string | null;
  nascimento?: string | null; // AAAA-MM-DD
  falecimento?: string | null; // AAAA-MM-DD
  naoTem?: string[];
}

export const OPCOES_DE_PERFIL: { valor: Perfil; rotulo: string }[] = [
  { valor: 'titular', rotulo: 'Eu' },
  { valor: 'conjuge', rotulo: 'Cônjuge' },
  { valor: 'filho', rotulo: 'Filho ou filha' },
  { valor: 'pai_mae', rotulo: 'Pai ou mãe' },
  { valor: 'pet', rotulo: 'Pet' },
  { valor: 'outro', rotulo: 'Outra pessoa' },
];

export const ESPECIES = ['Cachorro', 'Gato', 'Outro bicho'] as const;

// "Eu" é uma pessoa só: some da lista quando já existe.
export function perfisQuePodem(pessoas: Pick<PessoaNaTela, 'id' | 'perfil'>[], editandoId?: string) {
  const temTitular = pessoas.some((p) => p.perfil === 'titular' && p.id !== editandoId);
  return OPCOES_DE_PERFIL.filter((o) => o.valor !== 'titular' || !temTitular);
}

const PADRAO_DO_PERFIL: Record<Perfil, string> = {
  titular: 'Você',
  conjuge: 'Cônjuge',
  filho: 'Filho ou filha',
  pai_mae: 'Pai ou mãe',
  pet: 'Pet',
  outro: 'Outra pessoa',
};

// O que a pessoa escreveu vale mais que o tipo: "Sobrinha", "Madrinha".
export function parentescoNaTela(p: Pick<PessoaNaTela, 'perfil' | 'parentesco' | 'especie'>): string {
  const escrito = (p.perfil === 'pet' ? p.especie : p.parentesco)?.trim();
  if (!escrito || p.perfil === 'titular') return PADRAO_DO_PERFIL[p.perfil];
  return escrito[0].toUpperCase() + escrito.slice(1);
}

function partesDaData(iso: string | null | undefined): [number, number, number] | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

export function anosCompletos(nascimento: string | null | undefined, hoje: Date = new Date()): number | null {
  const n = partesDaData(nascimento);
  if (!n) return null;
  const fez = hoje.getMonth() + 1 > n[1] || (hoje.getMonth() + 1 === n[1] && hoje.getDate() >= n[2]);
  return hoje.getFullYear() - n[0] - (fez ? 0 : 1);
}

// "4 anos", "7 meses", "12 dias": a unidade que diz mais em cada idade.
export function idadeEmTexto(nascimento: string | null | undefined, hoje: Date = new Date()): string | null {
  const n = partesDaData(nascimento);
  const anos = anosCompletos(nascimento, hoje);
  if (!n || anos === null || anos < 0) return null;
  if (anos >= 1) return anos === 1 ? '1 ano' : `${anos} anos`;
  const meses = (hoje.getFullYear() - n[0]) * 12 + (hoje.getMonth() + 1 - n[1]) - (hoje.getDate() >= n[2] ? 0 : 1);
  if (meses >= 1) return meses === 1 ? '1 mês' : `${meses} meses`;
  const dias = Math.round(
    (Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - Date.UTC(n[0], n[1] - 1, n[2])) / 86_400_000
  );
  if (dias <= 0) return 'nasceu hoje';
  return dias === 1 ? '1 dia' : `${dias} dias`;
}

// No topo do perfil, uma etiqueta pra cada: "Filha" e "4 anos", ou "Faleceu em 12/03/2026".
export function etiquetasDaPessoa(p: PessoaNaTela, hoje: Date = new Date()): string[] {
  if (p.falecimento) return [`Faleceu em ${dataBr(p.falecimento)}`];
  return [parentescoNaTela(p), idadeEmTexto(p.nascimento, hoje)].filter((e): e is string => Boolean(e));
}

// Embaixo do nome, numa linha: "Filha, 4 anos", "Cachorro".
export function linhaDaPessoa(p: PessoaNaTela, hoje: Date = new Date()): string {
  return etiquetasDaPessoa(p, hoje).join(', ');
}

// Na etiqueta do bloco da pessoa cabe uma coisa só: o que corre vem antes do que está guardado.
export function etiquetaDoBloco(documentos: number, prazos: number | null): string {
  return prazos || documentos ? oQueTemNoPerfil(prazos ? 0 : documentos, prazos) : 'nada ainda';
}

// No cartão da lista: "3 documentos, 2 prazos". Quem morreu não tem prazo.
export function oQueTemNoPerfil(documentos: number, prazos: number | null): string {
  const partes = [
    documentos > 0 ? (documentos === 1 ? '1 documento' : `${documentos} documentos`) : null,
    prazos ? (prazos === 1 ? '1 prazo' : `${prazos} prazos`) : null,
  ].filter(Boolean);
  return partes.length > 0 ? partes.join(', ') : 'Nada guardado ainda';
}

// Na linha "Pessoas e pets", onde cabem vários: nome comprido vira o primeiro.
export function nomeCurto(nome: string): string {
  return nome.length <= 12 ? nome : nome.split(/\s+/)[0];
}

// Só o primeiro nome, pro filtro (parte 142). "Vó Lu" e "Tia Bete" vão inteiros, que o
// primeiro nome ali não diz quem é; e com dois xarás vai o nome todo dos dois.
const TRATAMENTO = /^(v[óôo]|vov[óôo]|m[ãa]e|pai|tia|tio|dona|seu|dra?\.?|irm[ãa]o?)$/i;
export function nomesDoFiltro(pessoas: { id: string; nome: string }[]): Map<string, string> {
  const curto = (nome: string) => {
    const partes = nome.trim().split(/\s+/);
    return partes.slice(0, TRATAMENTO.test(partes[0]) ? 2 : 1).join(' ');
  };
  const vezes = new Map<string, number>();
  for (const p of pessoas) vezes.set(curto(p.nome).toLowerCase(), (vezes.get(curto(p.nome).toLowerCase()) ?? 0) + 1);
  return new Map(pessoas.map((p) => [p.id, vezes.get(curto(p.nome).toLowerCase())! > 1 ? p.nome : curto(p.nome)]));
}

export const primeiroNome = (nome: string): string => nomesDoFiltro([{ id: '', nome }]).get('')!;

// De quem é a ficha de emergência (01/01/2027, parte 159): a de quem usa o aparelho vem primeiro,
// com o nome do "Eu" quando ele existe, e depois cada pessoa viva. Bicho não tem, e com uma
// pessoa só não há o que escolher.
export const FICHA_DO_APARELHO = 'aparelho';
export function opcoesDaFicha<P extends PessoaNaTela>(pessoas: P[]): { valor: string; rotulo: string; falado?: string; pessoa?: P }[] {
  const gente = pessoas.filter((p) => p.perfil !== 'pet' && !p.falecimento);
  const outros = gente.filter((p) => p.perfil !== 'titular');
  if (outros.length === 0) return [];
  const eu = gente.find((p) => p.perfil === 'titular');
  const nomes = nomesDoFiltro(gente);
  const opcao = (valor: string, p: P) => ({ valor, rotulo: nomes.get(p.id)!, falado: p.nome, pessoa: p });
  return [eu ? opcao(FICHA_DO_APARELHO, eu) : { valor: FICHA_DO_APARELHO, rotulo: 'Eu' }, ...outros.map((p) => opcao(p.id, p))];
}

export function inicialDoNome(nome: string): string {
  return (Array.from(nome.trim())[0] ?? '').toUpperCase();
}

// Titular primeiro, depois a ordem em que entraram; quem morreu, no fim.
export function ordenarPessoas<T extends Pick<PessoaNaTela, 'perfil' | 'falecimento'> & { criado_em: string }>(pessoas: T[]): T[] {
  const peso = (p: T) => (p.falecimento ? 2 : p.perfil === 'titular' ? 0 : 1);
  return [...pessoas].sort((a, b) => peso(a) - peso(b) || (a.criado_em < b.criado_em ? -1 : a.criado_em > b.criado_em ? 1 : 0));
}

// ---- De quem é cada coisa ----

export const DA_CASA = 'Da família';

// O dono, quando ele existe neste aparelho. Id de alguém que não está aqui (um
// prazo que veio de outro aparelho) conta como "Da família", pra nunca sumir do
// filtro.
export function donoDe<T extends { id: string }>(pessoas: T[], id: string | null | undefined): T | null {
  return id ? (pessoas.find((p) => p.id === id) ?? null) : null;
}

const palavras = (t: string) => semAcento(t).split(/[^a-z0-9]+/).filter(Boolean);
const jaDizONome = (texto: string, nome: string) => {
  const primeira = palavras(nome)[0];
  return !primeira || palavras(texto).includes(primeira);
};

// Na linha de baixo da busca: "Rex, sem validade".
export function comDonoNaFrente(nome: string | undefined, resto: string): string {
  return nome ? `${nome}, ${resto[0].toLowerCase()}${resto.slice(1)}` : resto;
}

// No aviso do celular e no calendário, onde só cabe o título: "Entregar a
// defesa (Ana)".
export function tituloComDono(titulo: string, dono: Pick<PessoaNaTela, 'nome'> | null): string {
  return !dono || jaDizONome(titulo, dono.nome) ? titulo : `${titulo} (${dono.nome})`;
}

// O filtro da Central e da carteira: "Todos", cada um que tem algo na lista e
// "Da família", se sobrar coisa sem dono. Com menos de dois donos não há o que
// filtrar, e as opções nem aparecem.
export type FiltroDeDono = 'todos' | 'casa' | (string & {});

export type OpcaoDoFiltro<P> = { valor: FiltroDeDono; rotulo: string; falado?: string; pessoa?: P };
export function opcoesDoFiltro<T, P extends PessoaNaTela>(
  itens: T[],
  idDoDono: (item: T) => string | null | undefined,
  pessoas: P[]
): OpcaoDoFiltro<P>[] {
  const ids = new Set(itens.map((i) => donoDe(pessoas, idDoDono(i))?.id ?? null));
  const donos = pessoas.filter((p) => ids.has(p.id));
  const nomes = nomesDoFiltro(donos);
  const opcoes: OpcaoDoFiltro<P>[] = donos.map((p) => ({ valor: p.id, rotulo: nomes.get(p.id)!, falado: p.nome, pessoa: p }));
  if (ids.has(null)) opcoes.push({ valor: 'casa', rotulo: DA_CASA });
  return opcoes.length < 2 ? [] : [{ valor: 'todos', rotulo: 'Todos' }, ...opcoes];
}

export function filtrarPorDono<T>(
  itens: T[],
  filtro: FiltroDeDono,
  idDoDono: (item: T) => string | null | undefined,
  pessoas: PessoaNaTela[]
): T[] {
  if (filtro === 'todos') return itens;
  return itens.filter((i) => (donoDe(pessoas, idDoDono(i))?.id ?? 'casa') === filtro);
}

export function buscarPessoas<T extends PessoaNaTela>(pessoas: T[], texto: string): T[] {
  const termos = palavras(texto);
  if (termos.length === 0) return [];
  return pessoas.filter((p) => {
    const dela = palavras(`${p.nome} ${parentescoNaTela(p)}`);
    return termos.every((t) => dela.some((w) => w.startsWith(t)));
  });
}

// Quem morreu não gera aviso, e o documento dele não entra em "Vence em breve".
export function ehDeFalecido(pessoas: PessoaNaTela[]): (doc: { donoId?: string | null }) => boolean {
  return (doc) => Boolean(donoDe(pessoas, doc.donoId)?.falecimento);
}

// ---- Documentos essenciais (tela 29) ----

// A lista é a da parte 119 e do mapa do arquivo da vida: RG, certidão, plano de
// saúde, vacina e escola; no pet, o RG Animal do SinPatinhas (só cão e gato) e a
// vacina. Não é exigência de lei: quem não tem marca "Não tem" e o item sai da
// conta.
export interface Essencial {
  id: string;
  nome: string;
  tipos: string[];
}

export function essenciaisDe(p: PessoaNaTela, hoje: Date = new Date()): Essencial[] {
  const vacina: Essencial = { id: 'vacina', nome: 'Carteira de vacinação', tipos: ['Carteira de vacinação'] };
  if (p.perfil === 'pet') {
    const temRg = ['cachorro', 'gato'].includes(semAcento(p.especie ?? '').trim());
    return [...(temRg ? [{ id: 'rg-animal', nome: 'RG Animal', tipos: ['RG Animal'] }] : []), vacina];
  }
  const anos = anosCompletos(p.nascimento, hoje);
  const crianca = p.perfil === 'filho' && (anos === null || anos < 18);
  return [
    { id: 'identidade', nome: 'RG ou CIN', tipos: ['RG ou CIN'] },
    crianca
      ? { id: 'certidao', nome: 'Certidão de nascimento', tipos: ['Certidão de nascimento'] }
      : { id: 'certidao', nome: 'Certidão de nascimento ou casamento', tipos: ['Certidão de nascimento', 'Certidão de casamento'] },
    { id: 'saude', nome: 'Plano de saúde ou SUS', tipos: ['Carteirinha do plano de saúde', 'Cartão do SUS'] },
    vacina,
    ...(crianca ? [{ id: 'escola', nome: 'Documento da escola', tipos: ['Documento da escola'] }] : []),
  ];
}

// Perfil sem documento nenhum (31/12/2026, parte 155, escolha dela): no lugar do aviso, as
// pastas que ele pode ter, vazias. Saem dos essenciais, então o que a pessoa marcou "Não tem"
// não vira pasta, e criança e bicho têm as deles.
export interface PastaVazia {
  nome: string;
  frase: string;
  // Os tipos que a pasta oferece; com um só, ele já vai respondido.
  tipos: string[];
}

export function pastasVazias(p: PessoaNaTela, hoje: Date = new Date()): PastaVazia[] {
  const essenciais = essenciaisDe(p, hoje);
  const crianca = essenciais.some((e) => e.id === 'escola');
  const tem = new Map(essenciais.filter((e) => !p.naoTem?.includes(e.id)).map((e) => [e.id, e]));
  const saude = [tem.get('saude'), tem.get('vacina')].flatMap((e) => e?.tipos ?? []);
  const daSaude = tem.has('saude') ? (tem.has('vacina') ? 'Plano, cartão do SUS, vacinas' : 'Plano ou cartão do SUS') : 'Carteira de vacinação';
  const pastas: (PastaVazia | null)[] = [
    tem.has('rg-animal') ? { nome: 'Identidade', frase: 'RG Animal e microchip', tipos: ['RG Animal', 'Comprovante do microchip'] } : null,
    tem.has('identidade')
      ? {
          nome: 'Identidade',
          frase: crianca ? 'RG e CPF' : 'RG, CPF, título de eleitor',
          tipos: ['RG ou CIN', 'CPF', ...(crianca ? [] : ['Título de eleitor'])],
        }
      : null,
    tem.has('certidao') ? { nome: 'Registro civil', frase: tem.get('certidao')!.nome, tipos: tem.get('certidao')!.tipos } : null,
    saude.length > 0
      ? p.perfil === 'pet'
        ? { nome: 'Saúde', frase: 'Vacinas, receitas e exames', tipos: [...saude, 'Receita ou exame do pet', 'Comprovante de castração'] }
        : { nome: 'Saúde', frase: daSaude, tipos: saude }
      : null,
    // Só cão e gato têm certificado e passaporte de viagem (parte 160).
    tem.has('rg-animal')
      ? { nome: 'Viagem', frase: 'Atestado, CVI e passaporte', tipos: ['Atestado de saúde animal', 'Certificado Veterinário Internacional (CVI)', 'Passaporte de cão ou gato'] }
      : null,
    tem.has('escola') ? { nome: 'Escola', frase: 'Matrícula, boletim, declaração', tipos: ['Documento da escola'] } : null,
  ];
  return pastas.filter((x): x is PastaVazia => x !== null);
}

export interface EssencialNaTela<D> extends Essencial {
  estado: 'falta' | 'guardado' | 'nao-tem';
  documento?: D;
}

// Na ordem de sempre, como num álbum (parte 155): o quadro não muda de lugar ao guardar nem ao
// marcar "Não tem". Até 31/12/2026 era uma lista, com o que faltava em cima.
export function situacaoDosEssenciais<D extends { tipoDocumento?: string | null }>(
  p: PessoaNaTela,
  documentosDela: D[],
  hoje: Date = new Date()
): { itens: EssencialNaTela<D>[]; guardados: number; total: number } {
  const itens = essenciaisDe(p, hoje).map((e): EssencialNaTela<D> => {
    const documento = documentosDela.find((d) => d.tipoDocumento && e.tipos.includes(d.tipoDocumento));
    if (documento) return { ...e, estado: 'guardado', documento };
    return { ...e, estado: p.naoTem?.includes(e.id) ? 'nao-tem' : 'falta' };
  });
  const guardados = itens.filter((i) => i.estado === 'guardado').length;
  return {
    itens,
    guardados,
    total: itens.filter((i) => i.estado !== 'nao-tem').length,
  };
}

// O nome no quadro estreito: "ou casamento", "ou SUS" e "de vacinação" descem inteiros.
export function essencialNoQuadro(nome: string): string {
  return nome.replace(/ (ou|de|da) (\S+)$/, ' $1\u00a0$2');
}

// Embaixo do guardado: a validade só entra quando pede alguma coisa.
export function situacaoDoGuardado(validade: string | null | undefined, hoje: Date = new Date()): string {
  const s = situacaoValidade(validade, hoje);
  return s && s.tom !== 'neutro' ? s.texto : 'guardado';
}

export function textoDosEssenciais(guardados: number, total: number): string {
  const faltam = total - guardados;
  if (total === 0) return 'Nada pra guardar por aqui.';
  if (faltam === 0) return total === 1 ? 'O essencial está guardado.' : `Os ${total} estão guardados.`;
  return faltam === 1 ? `Falta 1 de ${total}.` : `Faltam ${faltam} de ${total}.`;
}

// ---- As perguntas de quem é a pessoa ----

export const PERGUNTAS_PESSOA = ['quem', 'nome', 'especie', 'nascimento', 'foto'] as const;
export type PerguntaPessoa = (typeof PERGUNTAS_PESSOA)[number];

// Na criação, a foto só é perguntada pro pet; depois, qualquer um pode pôr a
// dele pela lista das respostas.
export function perguntasDaPessoa(perfil: Perfil | '', criando: boolean): PerguntaPessoa[] {
  const pet = perfil === 'pet';
  return PERGUNTAS_PESSOA.filter((q) => (q === 'especie' ? pet : q === 'foto' ? pet || !criando : true));
}

export const pessoaOpcional = (q: PerguntaPessoa): boolean => q === 'nascimento' || q === 'foto' || q === 'especie';

export function textoDaPerguntaPessoa(q: PerguntaPessoa, perfil: Perfil | ''): string {
  if (q === 'quem') return 'Quem você quer pôr no seu Acervo?';
  if (q === 'nome') return perfil === 'titular' ? 'Qual é o seu nome?' : perfil === 'pet' ? 'Qual é o nome do pet?' : 'Qual é o nome dessa pessoa?';
  if (q === 'especie') return 'Que bicho é?';
  if (q === 'nascimento') return perfil === 'titular' ? 'Quando você nasceu?' : 'Quando nasceu?';
  return 'Quer pôr uma foto?';
}

export const ROTULO_PESSOA: Record<PerguntaPessoa, string> = {
  quem: 'Quem é',
  nome: 'Nome',
  especie: 'Bicho',
  nascimento: 'Nascimento',
  foto: 'Foto',
};

// O guia de quem morreu fala da família que ficou: os prazos são de quem vai
// resolver, nunca de quem morreu. Com dono, registrar o falecimento calaria o
// prazo do inventário.
const GUIAS_SEM_DONO = new Set(['pensao-morte-inventario', 'pensao-por-morte']);

export function guiaPodeTerDono(guiaId: string): boolean {
  return !GUIAS_SEM_DONO.has(guiaId);
}

// Quem pode ser dono do prazo de um guia: gente viva. Os guias do app são todos
// de gente.
export function donosDoGuia<T extends PessoaNaTela>(guiaId: string, pessoas: T[]): T[] {
  return guiaPodeTerDono(guiaId) ? pessoas.filter((p) => p.perfil !== 'pet' && !p.falecimento) : [];
}

// Quem já vem escolhido ao marcar a data: "Da família", se ela ainda não tem essa
// marcação; senão, a única pessoa que falta. Com mais de uma, ninguém: quem diz
// é a pessoa (indefinido).
export function donoSugerido(donos: { id: string }[], comData: (string | null)[]): string | null | undefined {
  if (donos.length === 0 || !comData.includes(null)) return null;
  const faltam = donos.filter((p) => !comData.includes(p.id));
  if (faltam.length === 0) return null;
  return faltam.length === 1 ? faltam[0].id : undefined;
}

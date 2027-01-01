// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { semAcento } from './buscaGuias';
import { ehDocumentoDePet } from './familiaDocumento';
import type { Palavra } from './leitura/tipos';
import type { PessoaNaTela } from './pessoas';
import { paraDataIso } from './validadeDocumento';

// Que documento é, de quem é e até quando vale, a partir do texto lido no aparelho (24/12/2026, DECISOES parte 132).
//
// 1. Código vale mais que palavra: a linha de baixo do passaporte e o código de barras da conta têm dígito que confere a
//    si mesmo. Se a conta não fecha, o código não conta.
// 2. "certo" só quando o nome do documento está escrito nele e a grafia veio de norma ou de fonte oficial lida. O resto
//    é "confira": o Acervo mostra o palpite e a pessoa olha.
// 3. Na dúvida, nada. Data sem rótulo claro não vira validade, e nome que serve pra dois não escolhe nenhum.
export type Certeza = 'certo' | 'confira' | 'nao';

export interface Reconhecido {
  certeza: Certeza;
  tipo: string; // um dos TIPOS_DOCUMENTO; vazio quando não reconheceu
  nome: string; // o nome que o documento ganha no Acervo; vazio quando não reconheceu
  donoId: string | null;
  validade: string | null; // AAAA-MM-DD
  // O que a pessoa deve olhar, quando é "confira".
  olhar: ('tipo' | 'dono')[];
}

const NADA: Reconhecido = { certeza: 'nao', tipo: '', nome: '', donoId: null, validade: null, olhar: [] };

// ---- Palavras ----

export const limpa = (t: string) => semAcento(t).replace(/[^a-z0-9]+/g, ' ').trim();

// Uma letra errada em palavra comprida ainda é a palavra: "HABILITAGAO". Em palavra curta, não ("rg" e "rq").
function parecida(lida: string, certa: string): boolean {
  if (lida === certa) return true;
  if (certa.length < 7 || /\d/.test(certa) || Math.abs(lida.length - certa.length) > 1) return false;
  let i = 0;
  while (i < certa.length && lida[i] === certa[i]) i++;
  let [a, b] = [lida.length - 1, certa.length - 1];
  while (a >= i && b >= i && lida[a] === certa[b]) [a, b] = [a - 1, b - 1];
  return a - i < 1 && b - i < 1;
}

function achar(palavras: string[], frase: string, desde = 0): number {
  const alvo = frase.split(' ');
  for (let i = desde; i + alvo.length <= palavras.length; i++) {
    if (alvo.every((p, k) => parecida(palavras[i + k], p))) return i;
  }
  return -1;
}

// ---- Código que se confere sozinho ----

// Dígito da leitura por máquina do passaporte e da identidade nova (ICAO 9303): pesos 7, 3 e 1.
function digitoDaMaquina(texto: string): number {
  const valor = (c: string) => (c >= '0' && c <= '9' ? Number(c) : c >= 'A' && c <= 'Z' ? c.charCodeAt(0) - 55 : 0);
  return Array.from(texto).reduce((s, c, i) => s + valor(c) * [7, 3, 1][i % 3], 0) % 10;
}

interface DaMaquina {
  tipo: 'Passaporte' | 'RG ou CIN';
  nascimento: string;
  validade: string;
}

// Nascimento, sexo e validade vêm juntos nas duas, cada data com o dígito dela: "9003117F3409013". No passaporte o país
// vem antes; na identidade, depois.
export function lerLinhaDaMaquina(linhas: string[], hoje: Date = new Date()): DaMaquina | null {
  for (const linha of linhas) {
    const l = linha.toUpperCase().replace(/\s+/g, '').replace(/[«‹]/g, '<');
    for (const m of l.matchAll(/(\d{6})(\d)[MFX<](\d{6})(\d)/g)) {
      const [, nasc, dn, val, dv] = m;
      if (digitoDaMaquina(nasc) !== Number(dn) || digitoDaMaquina(val) !== Number(dv)) continue;
      const antes = l.slice(Math.max(0, m.index - 3), m.index) === 'BRA';
      const depois = l.slice(m.index + m[0].length, m.index + m[0].length + 3) === 'BRA';
      if (antes === depois) continue;
      const doisDigitos = hoje.getFullYear() % 100;
      const nascimento = dataValida(Number(nasc.slice(0, 2)) + (Number(nasc.slice(0, 2)) > doisDigitos ? 1900 : 2000), nasc.slice(2, 4), nasc.slice(4));
      const validade = dataValida(2000 + Number(val.slice(0, 2)), val.slice(2, 4), val.slice(4));
      if (nascimento && validade) return { tipo: antes ? 'Passaporte' : 'RG ou CIN', nascimento, validade };
    }
  }
  return null;
}

function modulo10(bloco: string): number {
  let soma = 0;
  Array.from(bloco).reverse().forEach((c, i) => {
    const n = Number(c) * (i % 2 === 0 ? 2 : 1);
    soma += n > 9 ? n - 9 : n;
  });
  return (10 - (soma % 10)) % 10;
}

function modulo11(bloco: string): number {
  const soma = Array.from(bloco).reverse().reduce((s, c, i) => s + Number(c) * (2 + (i % 8)), 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

// O número embaixo do código de barras da conta de consumo (Febraban, layout de arrecadação): 4 blocos de 11 com um
// dígito cada um. Começa com 8, e o segundo número diz de que conta é.
export function segmentoDaConta(linhas: string[]): string | null {
  for (const linha of linhas) {
    const digitos = linha.replace(/[^\d]/g, '');
    for (let i = 0; i + 48 <= digitos.length; i++) {
      if (digitos[i] !== '8') continue;
      const conta = digitos.slice(i, i + 48);
      const digito = conta[2] === '6' || conta[2] === '7' ? modulo10 : conta[2] === '8' || conta[2] === '9' ? modulo11 : null;
      if (digito && [0, 12, 24, 36].every((b) => digito(conta.slice(b, b + 11)) === Number(conta[b + 11]))) return conta[1];
    }
  }
  return null;
}

const CONTA_DO_SEGMENTO: Record<string, string> = { '2': 'Conta de água', '3': 'Conta de luz ou gás', '4': 'Conta de telefone ou internet' };

// ---- Que documento é ----

interface Regra {
  tipo: string;
  nome?: string;
  // Grafia confirmada em norma ou página oficial lida (pesquisa de 24/12/2026).
  firme?: boolean;
  // Basta uma das linhas; na linha, todas as frases têm que aparecer.
  frases: string[][];
}

// Na ordem em que são testadas: o mais específico primeiro. "RG Animal" antes de RG; plano antes do SUS, porque a
// carteirinha do plano também traz o número do Cartão Nacional de Saúde.
const REGRAS: Regra[] = [
  { tipo: 'RG Animal', firme: true, frases: [['rg animal'], ['sinpatinhas']] },
  // Os do bicho (parte 160): o nome como o Ministério da Agricultura escreve vem antes do passaporte de gente.
  { tipo: 'Passaporte de cão ou gato', firme: true, frases: [['passaporte para transito de caes e gatos']] },
  { tipo: 'Certificado Veterinário Internacional (CVI)', firme: true, frases: [['certificado veterinario internacional']] },
  { tipo: 'Atestado de saúde animal', frases: [['atestado de saude', 'crmv'], ['atestado sanitario', 'crmv']] },
  { tipo: 'Comprovante de castração', frases: [['atestado de castracao'], ['certificado de castracao'], ['comprovante de castracao']] },
  { tipo: 'Comprovante do microchip', frases: [['certificado de microchipagem'], ['comprovante de microchipagem'], ['atestado de microchipagem']] },
  { tipo: 'Pedigree ou termo de adoção', nome: 'Pedigree', frases: [['pedigree'], ['registro genealogico']] },
  { tipo: 'Outro', nome: 'Certidão de óbito', firme: true, frases: [['certidao de obito']] },
  { tipo: 'Certidão de nascimento', firme: true, frases: [['certidao de nascimento']] },
  { tipo: 'Certidão de casamento', firme: true, frases: [['certidao de casamento']] },
  { tipo: 'CNH', firme: true, frases: [['carteira nacional de habilitacao']] },
  { tipo: 'CNH', frases: [['permissao para dirigir'], ['driver license']] },
  { tipo: 'Documento do carro (CRLV)', firme: true, frases: [['certificado de registro e licenciamento']] },
  { tipo: 'Documento do carro (CRLV)', frases: [['crlv'], ['renavam', 'chassi'], ['renavam', 'placa', 'exercicio']] },
  { tipo: 'RG ou CIN', firme: true, frases: [['carteira de identidade'], ['registro geral cpf'], ['valida em todo o territorio nacional', 'registro geral']] },
  { tipo: 'Passaporte', frases: [['passaporte', 'passport'], ['passaporte', 'republica federativa do brasil']] },
  { tipo: 'Carteira de trabalho', frases: [['carteira de trabalho'], ['espelho de qualificacao civil']] },
  { tipo: 'Título de eleitor', frases: [['titulo eleitoral'], ['titulo de eleitor'], ['e titulo'], ['justica eleitoral', 'zona', 'secao']] },
  { tipo: 'CPF', frases: [['comprovante de situacao cadastral no cpf'], ['cadastro de pessoas fisicas', 'receita federal']] },
  {
    tipo: 'Carteira de vacinação',
    frases: [['carteira nacional de vacinacao'], ['certificado nacional de vacinacao'], ['carteira de vacinacao'], ['caderneta de vacinacao'], ['caderneta da crianca'], ['vacina', 'dose', 'lote']],
  },
  {
    tipo: 'Carteirinha do plano de saúde',
    frases: [['beneficiario', 'acomodacao'], ['beneficiario', 'segmentacao'], ['beneficiario', 'plano'], ['beneficiario', 'ans'], ['acomodacao', 'segmentacao'], ['acomodacao', 'abrangencia'], ['segmentacao', 'abrangencia']],
  },
  { tipo: 'Cartão do SUS', frases: [['cartao nacional de saude'], ['cartao sus']] },
  { tipo: 'Apólice de seguro', frases: [['apolice', 'segurado'], ['apolice', 'seguradora'], ['apolice de seguro']] },
  { tipo: 'Documento da escola', nome: 'Histórico escolar', frases: [['historico escolar']] },
  { tipo: 'Documento da escola', nome: 'Declaração de matrícula', frases: [['declaracao de matricula'], ['regularmente matriculado'], ['regularmente matriculada']] },
  { tipo: 'Documento da escola', nome: 'Boletim', frases: [['boletim escolar']] },
  { tipo: 'Contrato', nome: 'Contrato de aluguel', frases: [['contrato de locacao'], ['locador', 'locatario']] },
  { tipo: 'Contrato', frases: [['contrato de prestacao'], ['instrumento particular'], ['contrato de compra e venda'], ['contrato de trabalho'], ['contratante', 'contratada']] },
  { tipo: 'Comprovante de residência', nome: 'Conta de luz', frases: [['unidade consumidora'], ['energia eletrica', 'kwh'], ['danf3e']] },
  { tipo: 'Comprovante de residência', nome: 'Conta de água', frases: [['conta de agua'], ['agua', 'esgoto', 'vencimento']] },
  { tipo: 'Comprovante de residência', nome: 'Conta de telefone ou internet', frases: [['conta de telefone'], ['telecomunicacoes', 'vencimento']] },
  { tipo: 'Outro', nome: 'Nota fiscal', frases: [['danfe'], ['documento auxiliar da nota fiscal'], ['nota fiscal eletronica']] },
  { tipo: 'Outro', nome: 'Garantia', frases: [['certificado de garantia'], ['termo de garantia']] },
];

// Num texto comprido (contrato, apólice), o título está no começo; no meio, "certidão de casamento" é só uma menção.
const PALAVRAS_DO_COMECO = 70;

function acharRegras(palavras: string[]): Regra[] {
  const onde = palavras.length > PALAVRAS_DO_COMECO * 2 ? palavras.slice(0, PALAVRAS_DO_COMECO) : palavras;
  // Letra larga e espaçada parte a palavra na leitura ("CERTIDAO DE C ASAMENTO"): frase comprida também vale colada.
  const colado = onde.join('');
  const tem = (f: string) => achar(onde, f) >= 0 || (f.length >= 14 && f.includes(' ') && colado.includes(f.replaceAll(' ', '')));
  return REGRAS.filter((r) => r.frases.some((todas) => todas.every(tem)));
}

// ---- Datas ----

export function dataValida(ano: number, mes: string | number, dia: string | number): string | null {
  const [m, d] = [Number(mes), Number(dia)];
  const data = new Date(ano, m - 1, d);
  if (ano < 1900 || data.getFullYear() !== ano || data.getMonth() !== m - 1 || data.getDate() !== d) return null;
  return paraDataIso(data);
}

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export interface DataLida extends Omit<Palavra, 't'> {
  iso: string;
}

// "14/08/2031", "14.08.2031", "01 SET/SEP 2034" e "14 de agosto de 2031".
export function datasDaLinha(linha: Palavra[]): DataLida[] {
  const datas: DataLida[] = [];
  const junta = (iso: string | null, partes: Palavra[]) => {
    if (iso) datas.push({ iso, x0: partes[0].x0, x1: partes.at(-1)!.x1, y0: partes[0].y0, y1: partes[0].y1 });
  };
  linha.forEach((p, i) => {
    const numeros = /(?:^|[^\d])(\d{2})[/.-](\d{2})[/.-](\d{4})(?!\d)/.exec(p.t);
    if (numeros) return junta(dataValida(Number(numeros[3]), numeros[2], numeros[1]), [p]);
    if (!/^\d{1,2}[ºo°]?$/.test(p.t)) return;
    const resto = linha.slice(i + 1, i + 5).filter((q) => limpa(q.t) !== 'de');
    const mes = MESES.indexOf(limpa(resto[0]?.t ?? '').slice(0, 3));
    const ano = /^(\d{4})\D?$/.exec(resto[1]?.t ?? '');
    if (mes >= 0 && ano) junta(dataValida(Number(ano[1]), mes + 1, parseInt(p.t, 10)), [p, resto[1]]);
  });
  return datas;
}

// Em texto corrido a data quebra no fim da linha: "31 de março" em cima e "de 2027" embaixo. Só vale a data por extenso,
// com os dois "de", que começa no fim de uma linha e termina no começo da outra: juntar número solto seria adivinhar.
function dataPartida(linha: Palavra[], seguinte: Palavra[] = []): DataLida[] {
  for (let n = 1; n <= Math.min(4, linha.length); n++) {
    const cinco = [...linha.slice(-n), ...seguinte.slice(0, 5 - n)];
    if (cinco.length < 5 || limpa(cinco[1].t) !== 'de' || limpa(cinco[3].t) !== 'de') continue;
    const [data] = datasDaLinha(cinco);
    if (data) return [{ ...data, x1: linha.at(-1)!.x1 }];
  }
  return [];
}

// "com início em 1º de outubro" e "a partir de": essa data é o começo, nunca até quando vale. Decide a palavra mais perto
// da data, porque em "Início 01/10/2024 Término 31/03/2027" as duas estão na mesma linha.
const COMECO = /^(inicio|partir|desde)$/;
const OUTRA_COISA = /^(termino|fim|final|ate)$|\d/;
function ehComeco(data: DataLida, linha: Palavra[], anterior: Palavra[] = []): boolean {
  const antes = [...anterior, ...linha.filter((p) => p.x1 <= data.x0)].slice(-4).map((p) => limpa(p.t)).reverse();
  return COMECO.test(antes.find((t) => COMECO.test(t) || OUTRA_COISA.test(t)) ?? '');
}

// Onde a frase está na folha: a caixa das palavras dela.
function caixasDe(linhas: Palavra[][], frase: string): (Omit<Palavra, 't'> & { linha: number })[] {
  const caixas: (Omit<Palavra, 't'> & { linha: number })[] = [];
  linhas.forEach((l, linha) => {
    const partes = l.flatMap((p) => limpa(p.t).split(' ').filter(Boolean).map((t) => ({ t, p })));
    const textos = partes.map((x) => x.t);
    const tamanho = frase.split(' ').length;
    for (let i = achar(textos, frase); i >= 0; i = achar(textos, frase, i + 1)) {
      const [a, b] = [partes[i].p, partes[i + tamanho - 1].p];
      caixas.push({ x0: a.x0, x1: b.x1, y0: Math.min(a.y0, b.y0), y1: Math.max(a.y1, b.y1), linha });
    }
  });
  return caixas;
}

// O valor de um rótulo está à direita dele, na mesma linha, ou logo embaixo, começando na mesma borda.
function valorDoRotulo<T extends Omit<Palavra, 't'>>(rotulo: Omit<Palavra, 't'>, valores: T[], larguraDaFolha: number): T | null {
  const alto = Math.max(1, rotulo.y1 - rotulo.y0);
  let melhor: { v: T; custo: number } | null = null;
  let segundo = Infinity;
  for (const v of valores) {
    const meio = (v.y0 + v.y1) / 2;
    const naMesma = meio > rotulo.y0 - alto * 0.4 && meio < rotulo.y1 + alto * 0.4;
    const paraDireita = v.x0 - rotulo.x1;
    const paraBaixo = v.y0 - rotulo.y1;
    const borda = Math.abs(v.x0 - rotulo.x0);
    let custo = Infinity;
    if (naMesma && paraDireita > -alto && paraDireita < larguraDaFolha * 0.25) custo = Math.max(0, paraDireita);
    else if (paraBaixo > -alto && paraBaixo < alto * 5 && borda < larguraDaFolha * 0.12) custo = borda + Math.max(0, paraBaixo);
    if (custo < (melhor?.custo ?? Infinity)) {
      segundo = melhor?.custo ?? Infinity;
      melhor = { v, custo };
    } else if (custo < segundo) segundo = custo;
  }
  // Dois valores à mesma distância: não dá pra dizer qual é o do rótulo.
  if (!melhor || segundo - melhor.custo < alto * 0.5) return null;
  return melhor.v;
}

// Só nestes a data impressa é até quando o papel vale. Conta tem vencimento, que é de pagar; o RG antigo e a certidão
// não têm data; a declaração da escola tem só a do dia em que saiu.
const ROTULOS_DA_VALIDADE: Record<string, string[]> = {
  'RG ou CIN': ['data de validade', 'date of expiry', 'validade'],
  CNH: ['validade'],
  Passaporte: ['valido ate', 'date of expiry'],
  'Carteirinha do plano de saúde': ['validade', 'valido ate', 'valida ate'],
};
const COM_PERIODO: Record<string, string[]> = {
  'Apólice de seguro': ['vigencia'],
  Contrato: ['termino', 'vigencia'],
};

function acharValidade(tipo: string, linhas: Palavra[][], largura: number): string | null {
  const porLinha = linhas.map((l, i) => [...datasDaLinha(l), ...dataPartida(l, linhas[i + 1])]);
  const todas = porLinha.flat();
  const ultima = todas.map((d) => d.iso).sort().at(-1);
  if (!ultima) return null;
  const achadas = new Set<string>();
  for (const rotulo of ROTULOS_DA_VALIDADE[tipo] ?? []) {
    for (const caixa of caixasDe(linhas, rotulo)) {
      const v = valorDoRotulo(caixa, todas, largura);
      if (v) achadas.add(v.iso);
    }
  }
  const comeco = porLinha.flatMap((datas, i) => datas.filter((d) => ehComeco(d, linhas[i], linhas[i - 1]))).map((d) => d.iso).sort().at(-1) ?? '';
  for (const rotulo of COM_PERIODO[tipo] ?? []) {
    for (const caixa of caixasDe(linhas, rotulo)) {
      // O começo e o fim vêm perto do rótulo, um depois do outro: vale o fim. Se só deu pra ler o começo, ou o dia da
      // assinatura, não sugere nada: campo vazio a pessoa preenche, data errada ela pode deixar passar.
      const perto = porLinha.slice(caixa.linha, caixa.linha + 3).flat().map((d) => d.iso).filter((iso) => iso > comeco).sort();
      if (perto.length) achadas.add(perto.at(-1)!);
    }
  }
  // Nascimento, emissão e primeira habilitação vêm sempre antes da validade. Se a data achada não é a última do papel,
  // o rótulo pegou a coluna errada.
  return achadas.size === 1 && achadas.has(ultima) ? ultima : null;
}

// ---- De quem é ----

const ROTULOS_DO_NOME = ['nome', 'nome e sobrenome', 'nome completo', 'given names', 'beneficiario', 'titular', 'segurado', 'aluno', 'aluna', 'eleitor', 'associado'];
const DE_OUTRO = ['filiacao', 'mae', 'pai', 'avos', 'tutor', 'responsavel', 'locador', 'conjuges'];
// Papel da casa: se não achar o dono, "Da família" já é a resposta.
const DA_FAMILIA = new Set(['Comprovante de residência', 'Contrato', 'Apólice de seguro', 'Documento do carro (CRLV)', 'Outro']);

const LIGACAO = new Set(['de', 'da', 'do', 'das', 'dos', 'e']);
const nomesDe = (nome: string) => limpa(nome).split(' ').filter((p) => p && !LIGACAO.has(p));

// O nome do perfil cabe no nome escrito: o primeiro nome igual e os outros, se houver, na ordem em que vêm.
function cabeNoNome(perfil: string[], escrito: string[]): boolean {
  if (perfil.length === 0 || perfil[0] !== escrito[0]) return false;
  let i = 0;
  for (const p of escrito) if (p === perfil[i]) i++;
  return i === perfil.length;
}

function acharDono(
  tipo: string,
  linhas: Palavra[][],
  largura: number,
  pessoas: PessoaNaTela[],
  nascimento: string | null
): { donoId: string | null; certo: boolean } {
  const candidatos = pessoas.filter((p) => ehDocumentoDePet(tipo) === (p.perfil === 'pet') || tipo === 'Carteira de vacinação');
  const escritos = linhas.map((l) => ({ l, nomes: l.flatMap((p) => nomesDe(p.t).map((t) => ({ t, x0: p.x0, y0: p.y0, x1: p.x1, y1: p.y1 }))) }));

  const doRotulo = new Set<string>();
  for (const rotulo of ROTULOS_DO_NOME) {
    for (const caixa of caixasDe(linhas, rotulo)) {
      // "Nome do pai", "Nome da mãe": o rótulo é de outra pessoa.
      const depois = escritos[caixa.linha].nomes.filter((n) => n.x0 >= caixa.x1 - 1).map((n) => n.t);
      if (DE_OUTRO.includes(depois[0])) continue;
      for (const p of candidatos) {
        const nome = nomesDe(p.nome);
        const inicios = escritos.slice(caixa.linha, caixa.linha + 3).flatMap(({ nomes }) =>
          nomes.filter((n, i) => n.t === nome[0] && cabeNoNome(nome, nomes.slice(i).map((x) => x.t)))
        );
        if (inicios.length && valorDoRotulo(caixa, inicios, largura)) doRotulo.add(p.id);
      }
    }
  }
  if (nascimento) {
    for (const p of candidatos) if (p.nascimento === nascimento) doRotulo.add(p.id);
  }
  if (doRotulo.size === 1) return { donoId: [...doRotulo][0], certo: true };

  const emAlgumLugar = candidatos.filter((p) => {
    const nome = nomesDe(p.nome);
    return escritos.some(({ nomes }) => nomes.some((n, i) => n.t === nome[0] && cabeNoNome(nome, nomes.slice(i).map((x) => x.t))));
  });
  if (doRotulo.size === 0 && emAlgumLugar.length === 1) return { donoId: emAlgumLugar[0].id, certo: false };
  return { donoId: null, certo: false };
}

// ---- Tudo junto ----

export function reconhecer(linhas: Palavra[][], pessoas: PessoaNaTela[], hoje: Date = new Date()): Reconhecido {
  const textos = linhas.map((l) => l.map((p) => p.t).join(' '));
  const palavras = linhas.flat().flatMap((p) => limpa(p.t).split(' ')).filter(Boolean);
  const vivos = pessoas.filter((p) => p.nome.trim());

  const maquina = lerLinhaDaMaquina(textos, hoje);
  const segmento = CONTA_DO_SEGMENTO[segmentoDaConta(textos) ?? ''];
  const regras = acharRegras(palavras);
  let tipo: string;
  let nome: string;
  let firme: boolean;
  if (maquina) {
    [tipo, nome, firme] = [maquina.tipo, maquina.tipo, true];
  } else if (segmento) {
    const daPalavra = regras.find((r) => r.tipo === 'Comprovante de residência')?.nome;
    [tipo, nome, firme] = ['Comprovante de residência', daPalavra ?? segmento, true];
  } else if (regras.length) {
    const r = regras[0];
    // Dois documentos com nome firme no mesmo papel: o Acervo não escolhe calado.
    const outroFirme = regras.some((x) => x.firme && x.tipo !== r.tipo);
    [tipo, nome, firme] = [r.tipo, r.nome ?? r.tipo, Boolean(r.firme) && !outroFirme];
  } else return NADA;

  const xs = linhas.flat();
  const largura = Math.max(...xs.map((p) => p.x1)) - Math.min(...xs.map((p) => p.x0));
  const dono = acharDono(tipo, linhas, largura, vivos, maquina?.nascimento ?? null);
  const validade = maquina?.validade ?? acharValidade(tipo, linhas, largura);
  const donoResolvido = dono.certo || vivos.length === 0 || (DA_FAMILIA.has(tipo) && !dono.donoId);
  const olhar: Reconhecido['olhar'] = [...(firme ? [] : ['tipo' as const]), ...(donoResolvido ? [] : ['dono' as const])];
  return { certeza: olhar.length ? 'confira' : 'certo', tipo, nome, donoId: dono.donoId, validade, olhar };
}

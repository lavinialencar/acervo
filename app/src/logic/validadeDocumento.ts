// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Textos da área Documentos (29/11/2026). Prazo não é alarme (DESIGN.md V2,
// seção 2): vencido e perto de vencer ficam em âmbar, nunca em vermelho.
// A janela de 30 dias é a mesma do primeiro aviso de validade
// (ANTECEDENCIA_DOCUMENTO em app/src/avisos/calcularAvisos.ts).

export type TomValidade = 'neutro' | 'atencao' | 'vencido';

const DIAS_DE_ATENCAO = 30;
const DIA_EM_MS = 24 * 60 * 60 * 1000;

function diaLocal(d: Date): number {
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
}

export function lerDataIso(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  // new Date(2026, 12, 45) "anda" pro mês seguinte; data assim é inválida.
  if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) {
    return null;
  }
  return d;
}

export function paraDataIso(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function dataBr(iso: string): string {
  const d = lerDataIso(iso);
  return d ? d.toLocaleDateString('pt-BR') : iso;
}

export function situacaoValidade(
  validade: string | null | undefined,
  hoje: Date = new Date()
): { texto: string; tom: TomValidade } | null {
  if (!validade) return null;
  const d = lerDataIso(validade);
  if (!d) return null;
  const dias = Math.round((diaLocal(d) - diaLocal(hoje)) / DIA_EM_MS);
  if (dias < 0) return { texto: `venceu em ${d.toLocaleDateString('pt-BR')}`, tom: 'vencido' };
  if (dias === 0) return { texto: 'vence hoje', tom: 'atencao' };
  if (dias === 1) return { texto: 'vence amanhã', tom: 'atencao' };
  if (dias <= DIAS_DE_ATENCAO) return { texto: `vence em ${dias} dias`, tom: 'atencao' };
  return { texto: `válido até ${d.toLocaleDateString('pt-BR')}`, tom: 'neutro' };
}

export function formatarTamanho(bytes: number): string {
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.max(1, Math.round(kb))} KB`;
  return `${(kb / 1024).toFixed(1).replace('.', ',')} MB`;
}

export function rotuloArquivo(mime: string): string {
  return mime === 'application/pdf' ? 'PDF' : 'Foto';
}

// Ordem da lista de Documentos (auditoria de 30/11/2026, P07; igual nas três
// direções visuais): o que vence primeiro no topo, vencido incluído, e os sem
// validade no fim, pelo nome. Data ISO (AAAA-MM-DD) ordena como texto.
export function ordenarPorVencimento<T extends { nome: string; validade?: string | null }>(docs: T[]): T[] {
  const temData = (d: T) => (d.validade && lerDataIso(d.validade) ? d.validade : null);
  return [...docs].sort((a, b) => {
    const va = temData(a);
    const vb = temData(b);
    if (va && vb && va !== vb) return va < vb ? -1 : 1;
    if (va && !vb) return -1;
    if (!va && vb) return 1;
    return a.nome.localeCompare(b.nome, 'pt-BR');
  });
}

// Validade na faixa de cima do cartão da carteira (DESIGN.md seção 7, cartão
// de documento, 30/11/2026): "Venceu em 20/11", "Vence em 15 dias",
// "Até 02/03/2031", "Sem validade". O ano só aparece no vencido quando não é
// o ano de hoje. Prazo não é alarme: a palavra diz, a cor não grita.
export function validadeNoCartao(validade: string | null | undefined, hoje: Date = new Date()): string {
  const d = validade ? lerDataIso(validade) : null;
  if (!d) return 'Sem validade';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dias = Math.round((diaLocal(d) - diaLocal(hoje)) / DIA_EM_MS);
  if (dias < 0) {
    return d.getFullYear() === hoje.getFullYear() ? `Venceu em ${dd}/${mm}` : `Venceu em ${dd}/${mm}/${d.getFullYear()}`;
  }
  if (dias === 0) return 'Vence hoje';
  if (dias === 1) return 'Vence amanhã';
  if (dias <= DIAS_DE_ATENCAO) return `Vence em ${dias} dias`;
  return `Até ${dd}/${mm}/${d.getFullYear()}`;
}

// A mesma validade no meio de uma frase: "até 14/03/2031", "vence em 15 dias".
export function validadeNaFrase(validade: string | null | undefined, hoje: Date = new Date()): string {
  const texto = validadeNoCartao(validade, hoje);
  return texto.charAt(0).toLowerCase() + texto.slice(1);
}

// A validade no pé de um cartão de documento (parte 164): a data inteira sempre à vista, e o
// rótulo diz se ela já passou. Os dias saem da data local, como no resto deste arquivo:
// `new Date('2027-01-22')` é meia-noite em Londres, ou seja, dia 21 no Brasil.
export function validadeNoPe(validade: string | null | undefined, hoje: Date = new Date()): { rotulo: string; data: string | null; dias: number | null } {
  const d = validade ? lerDataIso(validade) : null;
  if (!d) return { rotulo: 'sem validade', data: null, dias: null };
  const dias = Math.round((diaLocal(d) - diaLocal(hoje)) / DIA_EM_MS);
  return { rotulo: dias < 0 ? 'venceu em' : 'vale até', data: d.toLocaleDateString('pt-BR'), dias };
}

// Os cartões da Central: os que ainda valem, o que vence primeiro na frente; depois os
// vencidos, que já estão em "A data já passou"; e no fim os sem validade.
export function documentosDaCentral<T extends { validade?: string | null }>(docs: T[], hoje: Date = new Date()): T[] {
  const peso = (d: T) => {
    const { dias } = validadeNoPe(d.validade, hoje);
    return dias === null ? 2 : dias < 0 ? 1 : 0;
  };
  return [...docs].sort((a, b) => peso(a) - peso(b) || (a.validade ?? '').localeCompare(b.validade ?? ''));
}

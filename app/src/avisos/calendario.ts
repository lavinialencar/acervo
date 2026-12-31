// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// "Pôr no meu calendário" (29/11/2026): no web app não existe aviso agendado
// sem servidor, então o Acervo entrega os prazos num arquivo de calendário
// (.ics, RFC 5545) e quem avisa é o calendário do próprio celular. Nada sai do
// aparelho: o arquivo é gerado aqui e aberto pela pessoa. Serve também no app
// de loja, pra quem prefere ver os prazos junto com a agenda.
//
// Cada pendência vira um evento de dia inteiro no dia do vencimento, com os
// mesmos alarmes do app (calcularAvisos.ts): 7 dias, véspera e o dia, às 9h;
// validade de documento com 30, 7 e o dia. O UID é estável por pendência, pra
// quem importar de novo atualizar em vez de duplicar (onde o calendário
// respeitar o UID).
//
// O primeiro aviso ainda por vir vai como compromisso próprio, às 9h do dia
// dele (31/12/2026, DECISOES parte 147): há relato de que o Google Agenda joga
// fora o alarme de arquivo importado, e aí o prazo entrava na agenda sem
// lembrete nenhum. Compromisso aparece em qualquer calendário.
import {
  ANTECEDENCIA_DOCUMENTO,
  ANTECEDENCIA_PRAZO,
  HORA_DO_AVISO,
  PendenciaParaAviso,
  ehValidadeDeDocumento,
} from './calcularAvisos';

export interface PendenciaParaCalendario extends PendenciaParaAviso {
  descricao?: string | null;
}

function doisDigitos(n: number): string {
  return String(n).padStart(2, '0');
}

function dataIcs(d: Date): string {
  return `${d.getFullYear()}${doisDigitos(d.getMonth() + 1)}${doisDigitos(d.getDate())}`;
}

function carimboUtc(d: Date): string {
  return (
    `${d.getUTCFullYear()}${doisDigitos(d.getUTCMonth() + 1)}${doisDigitos(d.getUTCDate())}` +
    `T${doisDigitos(d.getUTCHours())}${doisDigitos(d.getUTCMinutes())}${doisDigitos(d.getUTCSeconds())}Z`
  );
}

// RFC 5545, 3.3.11: barra, ponto e vírgula, vírgula e quebra de linha
// precisam de escape em texto.
export function escaparTexto(t: string): string {
  return t.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

// RFC 5545, 3.1: linha com mais de 75 octetos é dobrada com CRLF + espaço.
// Conta em bytes UTF-8 e nunca parte um caractere acentuado no meio.
export function dobrarLinha(linha: string): string {
  const partes: string[] = [];
  let atual = '';
  let bytes = 0;
  let limite = 75;
  for (const ch of linha) {
    const tam = new TextEncoder().encode(ch).length;
    if (bytes + tam > limite) {
      partes.push(atual);
      atual = '';
      bytes = 0;
      limite = 74; // a continuação começa com um espaço
    }
    atual += ch;
    bytes += tam;
  }
  partes.push(atual);
  return partes.join('\r\n ');
}

// Alarme relativo ao início do evento de dia inteiro (meia-noite do dia do
// vencimento): N dias antes, às 9h.
export function gatilhoAlarme(diasAntes: number): string {
  const horas = diasAntes * 24 - HORA_DO_AVISO;
  if (horas <= 0) return `PT${-horas}H`;
  const d = Math.floor(horas / 24);
  const h = horas % 24;
  return d > 0 ? `-P${d}DT${h}H` : `-PT${h}H`;
}

function uid(id: string): string {
  return `${id.replace(/[^A-Za-z0-9._:-]/g, '-')}@acervo`;
}

// "Vence em 30 dias: Passaporte", "Faltam 7 dias: Registro de nascimento".
export function tituloDoLembrete(titulo: string, dias: number): string {
  const conta = dias === 1 ? '1 dia' : `${dias} dias`;
  if (titulo.startsWith('Vence: ')) return `Vence em ${conta}: ${titulo.slice(7).trim()}`;
  return `${dias === 1 ? 'Falta' : 'Faltam'} ${conta}: ${titulo}`;
}

function inicioDoDia(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

// Quem vai pro arquivo: pendência não concluída, com data válida, de hoje em
// diante. A mesma regra conta o valor da linha "Pôr no calendário" nos
// Ajustes, pra linha nunca prometer mais prazos do que o arquivo leva.
export function entraNoCalendario(p: PendenciaParaCalendario, agora: Date): boolean {
  if (p.concluida_em) return false;
  const v = new Date(p.data_vencimento);
  if (Number.isNaN(v.getTime())) return false;
  return inicioDoDia(v).getTime() >= inicioDoDia(agora).getTime();
}

export function contarNoCalendario(pendencias: PendenciaParaCalendario[], agora: Date): number {
  return pendencias.filter((p) => entraNoCalendario(p, agora)).length;
}

export function gerarIcs(pendencias: PendenciaParaCalendario[], agora: Date): string {
  const linhas: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Acervo//Prazos//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Prazos do Acervo',
  ];
  for (const p of pendencias) {
    if (!entraNoCalendario(p, agora)) continue;
    const dia = inicioDoDia(new Date(p.data_vencimento));
    const fim = new Date(dia);
    fim.setDate(fim.getDate() + 1);
    const rodape = 'Do Acervo. Os detalhes e a fonte estão no app.';
    const descricao = [p.descricao, rodape].filter(Boolean).join('\n');
    // Aviso que já passou não entra (mesma regra dos avisos do app).
    const antecedencias = (ehValidadeDeDocumento(p) ? ANTECEDENCIA_DOCUMENTO : ANTECEDENCIA_PRAZO)
      .map((dias) => {
        const quando = new Date(dia);
        quando.setDate(quando.getDate() - dias);
        quando.setHours(HORA_DO_AVISO, 0, 0, 0);
        return { dias, quando };
      })
      .filter(({ quando }) => quando.getTime() > agora.getTime());
    const lembrete = antecedencias.find(({ dias }) => dias > 0);
    if (lembrete) {
      const { dias, quando } = lembrete;
      const titulo = tituloDoLembrete(p.titulo, dias);
      const dataPorExtenso = dia.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
      linhas.push(
        'BEGIN:VEVENT',
        `UID:${uid(`${p.id}-lembrete`)}`,
        `DTSTAMP:${carimboUtc(agora)}`,
        `DTSTART:${carimboUtc(quando)}`,
        `DTEND:${carimboUtc(new Date(quando.getTime() + 15 * 60000))}`,
        `SUMMARY:${escaparTexto(titulo)}`,
        `DESCRIPTION:${escaparTexto([`Data: ${dataPorExtenso}.`, descricao].join('\n'))}`,
        'TRANSP:TRANSPARENT',
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        `DESCRIPTION:${escaparTexto(titulo)}`,
        'TRIGGER;RELATED=START:PT0S',
        'END:VALARM',
        'END:VEVENT'
      );
    }
    linhas.push(
      'BEGIN:VEVENT',
      `UID:${uid(p.id)}`,
      `DTSTAMP:${carimboUtc(agora)}`,
      `DTSTART;VALUE=DATE:${dataIcs(dia)}`,
      `DTEND;VALUE=DATE:${dataIcs(fim)}`,
      `SUMMARY:${escaparTexto(p.titulo)}`,
      `DESCRIPTION:${escaparTexto(descricao)}`,
      'TRANSP:TRANSPARENT'
    );
    for (const { dias } of antecedencias) {
      if (dias === lembrete?.dias) continue; // esse já é o compromisso das 9h
      linhas.push(
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        `DESCRIPTION:${escaparTexto(p.titulo)}`,
        `TRIGGER;RELATED=START:${gatilhoAlarme(dias)}`,
        'END:VALARM'
      );
    }
    linhas.push('END:VEVENT');
  }
  linhas.push('END:VCALENDAR');
  return linhas.map(dobrarLinha).join('\r\n') + '\r\n';
}

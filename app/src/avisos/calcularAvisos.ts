// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Avisos de prazo (29/11/2026, pedido dela: "Sim, os dois", avisos e
// Documentos antes da loja). A ficha de loja promete "avisa o prazo certo" e,
// até aqui, nada tocava no celular perto do vencimento: a pendência só
// aparecia na Central. Este arquivo é só a conta (quais avisos, em que dia e
// hora, com que texto), sem tocar em notificação nem em banco, pra poder ser
// testado sozinho e usado pelos dois caminhos: notificação agendada no app de
// loja (agendarAvisos.ts) e arquivo de calendário no web app (calendario.ts).

import { ehDeSaude } from '../logic/saude';

export interface PendenciaParaAviso {
  id: string;
  titulo: string;
  data_vencimento: string; // ISO; o dia que conta é o dia local
  concluida_em: string | null;
  origem_no_id?: string | null; // aponta pro documento quando é validade de documento
}

export interface Aviso {
  id: string; // estável: `prazo:<pendencia>:<dias>`, pra reagendar sem duplicar
  pendenciaId: string;
  diasAntes: number;
  quando: Date;
  titulo: string;
  corpo: string;
}

// Prazo de guia costuma ser curto (5, 15, 30 dias): 7 dias, véspera e o dia.
export const ANTECEDENCIA_PRAZO = [7, 1, 0];
// Validade de documento pede mais folga (renovar passaporte ou CNH leva
// semanas): 30 dias, 7 dias e o dia.
export const ANTECEDENCIA_DOCUMENTO = [30, 7, 0];
export const HORA_DO_AVISO = 9;
// O iOS guarda no máximo 64 notificações locais pendentes por app
// (registrado no schema desde 05/10/2026). Fica folga pra outras.
export const LIMITE_AVISOS = 60;

export function ehValidadeDeDocumento(p: PendenciaParaAviso): boolean {
  return p.id.startsWith('doc:');
}

function diaLocal(iso: string): Date {
  const d = new Date(iso);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function dataBR(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

// A próxima dose que está no papel (DECISOES parte 133): a data de alguém, não um vencimento.
function fraseDaDose(dias: number): string {
  if (dias === 0) return 'A data anotada é hoje';
  return dias === 1 ? 'A data anotada é amanhã' : `A data anotada é daqui a ${dias} dias`;
}

function frase(dias: number): string {
  if (dias === 0) return 'Vence hoje';
  if (dias === 1) return 'Vence amanhã';
  return `Vence em ${dias} dias`;
}

export function calcularAvisos(
  pendencias: PendenciaParaAviso[],
  agora: Date,
  limite: number = LIMITE_AVISOS
): Aviso[] {
  const avisos: Aviso[] = [];
  for (const p of pendencias) {
    if (p.concluida_em) continue;
    const vencimento = diaLocal(p.data_vencimento);
    if (Number.isNaN(vencimento.getTime())) continue;
    const antecedencias = ehValidadeDeDocumento(p) ? ANTECEDENCIA_DOCUMENTO : ANTECEDENCIA_PRAZO;
    for (const dias of antecedencias) {
      const quando = new Date(vencimento);
      quando.setDate(quando.getDate() - dias);
      quando.setHours(HORA_DO_AVISO, 0, 0, 0);
      if (quando.getTime() <= agora.getTime()) continue;
      avisos.push({
        id: `prazo:${p.id}:${dias}`,
        pendenciaId: p.id,
        diasAntes: dias,
        quando,
        titulo: p.titulo,
        corpo: ehDeSaude(p)
          ? `${fraseDaDose(dias)}, ${dataBR(vencimento)}. Toque pra ver qual é.`
          : `${frase(dias)}, ${dataBR(vencimento)}. Toque pra ver o que fazer.`,
      });
    }
  }
  // Os mais próximos primeiro: se passar do limite do iOS, os que ficam de
  // fora são os mais distantes, que entram no próximo reagendamento.
  avisos.sort((a, b) => a.quando.getTime() - b.quando.getTime());
  return avisos.slice(0, limite);
}

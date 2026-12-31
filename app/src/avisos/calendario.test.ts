// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { contarNoCalendario, dobrarLinha, escaparTexto, gatilhoAlarme, gerarIcs, tituloDoLembrete } from './calendario';

const agora = new Date(2026, 11, 1, 12, 0);
const pendencia = {
  id: 'filho-registro de nascimento',
  titulo: 'Registro de nascimento',
  descricao: 'Guia "Filho" · Lei 6.015/1973, art. 50',
  data_vencimento: new Date(2026, 11, 20).toISOString(),
  concluida_em: null,
};

describe('gatilhoAlarme', () => {
  it('7 dias antes às 9h, contado da meia-noite do vencimento', () => {
    expect(gatilhoAlarme(7)).toBe('-P6DT15H');
  });
  it('véspera às 9h', () => {
    expect(gatilhoAlarme(1)).toBe('-PT15H');
  });
  it('no dia às 9h', () => {
    expect(gatilhoAlarme(0)).toBe('PT9H');
  });
  it('30 dias antes (validade de documento)', () => {
    expect(gatilhoAlarme(30)).toBe('-P29DT15H');
  });
});

describe('gerarIcs', () => {
  const ics = gerarIcs([pendencia], agora);

  it('é um calendário válido, com quebra de linha CRLF', () => {
    expect(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics.replace(/\r\n/g, '').includes('\n')).toBe(false);
  });

  it('o prazo vira evento de dia inteiro no dia do vencimento', () => {
    expect(ics).toContain('DTSTART;VALUE=DATE:20261220');
    expect(ics).toContain('DTEND;VALUE=DATE:20261221');
    expect(ics).toContain('SUMMARY:Registro de nascimento');
  });

  it('leva os 3 avisos do app: o primeiro como compromisso das 9h, os outros como alarme do prazo', () => {
    const gatilhos = ics.match(/TRIGGER;RELATED=START:[^\r]+/g);
    expect(gatilhos).toEqual([
      'TRIGGER;RELATED=START:PT0S',
      'TRIGGER;RELATED=START:-PT15H',
      'TRIGGER;RELATED=START:PT9H',
    ]);
  });

  it('o lembrete é um compromisso de 15 minutos às 9h, 7 dias antes, com a data do prazo', () => {
    const utc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    expect(ics).toContain(`DTSTART:${utc(new Date(2026, 11, 13, 9, 0))}\r\n`);
    expect(ics).toContain(`DTEND:${utc(new Date(2026, 11, 13, 9, 15))}\r\n`);
    expect(ics).toContain('SUMMARY:Faltam 7 dias: Registro de nascimento\r\n');
    expect(ics).toContain('DESCRIPTION:Data: 20 de dezembro de 2026.\\n');
    expect(ics).toContain('UID:filho-registro-de-nascimento-lembrete@acervo');
  });

  it('validade de documento: o lembrete sai 30 dias antes, e o de 7 dias segue no prazo', () => {
    const doc = gerarIcs([{ ...pendencia, id: 'doc:7:validade', titulo: 'Vence: Contrato de aluguel', data_vencimento: new Date(2027, 2, 31).toISOString() }], agora);
    expect(doc).toContain('SUMMARY:Vence em 30 dias: Contrato de aluguel\r\n');
    expect(doc).toContain(`DTSTART:${new Date(2027, 2, 1, 9, 0).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')}\r\n`);
    expect(doc).toContain('SUMMARY:Vence: Contrato de aluguel\r\n');
    expect(doc.match(/TRIGGER;RELATED=START:[^\r]+/g)).toEqual(['TRIGGER;RELATED=START:PT0S', 'TRIGGER;RELATED=START:-P6DT15H', 'TRIGGER;RELATED=START:PT9H']);
  });

  it('UID estável e sem espaço', () => {
    expect(ics).toContain('UID:filho-registro-de-nascimento@acervo');
  });

  it('deixa de fora pendência concluída e vencimento que já passou', () => {
    const vazio = gerarIcs(
      [
        { ...pendencia, concluida_em: '2026-12-01T10:00:00.000Z' },
        { ...pendencia, id: 'velha', data_vencimento: new Date(2026, 10, 20).toISOString() },
      ],
      agora
    );
    expect(vazio).not.toContain('BEGIN:VEVENT');
  });

  it('aviso que já passou fica de fora: no prazo curto, o lembrete é o próximo que ainda vem', () => {
    const curto = gerarIcs([{ ...pendencia, data_vencimento: new Date(2026, 11, 4).toISOString() }], agora);
    expect(curto).toContain('SUMMARY:Falta 1 dia: Registro de nascimento\r\n');
    expect(curto.match(/TRIGGER;RELATED=START:[^\r]+/g)).toEqual(['TRIGGER;RELATED=START:PT0S', 'TRIGGER;RELATED=START:PT9H']);
  });

  it('vencimento hoje ainda entra, sem lembrete', () => {
    const hoje = gerarIcs([{ ...pendencia, data_vencimento: new Date(2026, 11, 1).toISOString() }], agora);
    expect(hoje).toContain('DTSTART;VALUE=DATE:20261201');
    expect(hoje.match(/BEGIN:VEVENT/g)).toHaveLength(1);
  });
});

describe('tituloDoLembrete', () => {
  it('diz quanto falta, no singular quando é 1', () => {
    expect(tituloDoLembrete('Vence: Passaporte (Ana)', 30)).toBe('Vence em 30 dias: Passaporte (Ana)');
    expect(tituloDoLembrete('Vence: Passaporte', 1)).toBe('Vence em 1 dia: Passaporte');
    expect(tituloDoLembrete('Pagar o IPVA', 7)).toBe('Faltam 7 dias: Pagar o IPVA');
    expect(tituloDoLembrete('Pagar o IPVA', 1)).toBe('Falta 1 dia: Pagar o IPVA');
  });
});

describe('contarNoCalendario (valor da linha nos Ajustes)', () => {
  it('conta o mesmo que o arquivo leva: fora a concluída, a que passou e a data inválida', () => {
    const lista = [
      pendencia,
      { ...pendencia, id: 'hoje', data_vencimento: new Date(2026, 11, 1).toISOString() },
      { ...pendencia, id: 'feita', concluida_em: '2026-12-01T10:00:00.000Z' },
      { ...pendencia, id: 'velha', data_vencimento: new Date(2026, 10, 20).toISOString() },
      { ...pendencia, id: 'sem-data', data_vencimento: 'não é data' },
    ];
    const eventos = (gerarIcs(lista, agora).match(/DTSTART;VALUE=DATE:/g) ?? []).length;
    expect(contarNoCalendario(lista, agora)).toBe(2);
    expect(contarNoCalendario(lista, agora)).toBe(eventos);
  });
});

describe('escaparTexto e dobrarLinha', () => {
  it('escapa vírgula, ponto e vírgula, barra e quebra de linha', () => {
    expect(escaparTexto('a, b; c\\d\ne')).toBe('a\\, b\\; c\\\\d\\ne');
  });

  it('dobra linha longa em até 75 bytes sem partir acento', () => {
    const longa = 'DESCRIPTION:' + 'ção '.repeat(40);
    const dobrada = dobrarLinha(longa);
    for (const parte of dobrada.split('\r\n')) {
      expect(new TextEncoder().encode(parte).length).toBeLessThanOrEqual(75);
    }
    expect(dobrada.split('\r\n').map((p, i) => (i === 0 ? p : p.slice(1))).join('')).toBe(longa);
  });
});

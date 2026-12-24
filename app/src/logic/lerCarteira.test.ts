// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { Palavra } from './leitura/tipos';
import { dosesDaLeitura, fraseDaDoseLida, jaAnotada, rotuloDeGuardarDoses } from './lerCarteira';
import { SAUDE_EM_BRANCO, type RegistroSaude } from './saude';

const hoje = new Date(2026, 11, 24);
// Cada pedaço numa coluna: [x, texto]. As palavras de um pedaço vêm em seguida.
const linha = (...pedacos: [number, string][]): Palavra[] =>
  pedacos.flatMap(([x, texto]) => {
    let onde = x;
    return texto.split(' ').map((t) => {
      const p = { t, x0: onde, x1: onde + t.length * 6, y0: 0, y1: 10 };
      onde = p.x1 + 4;
      return p;
    });
  });

describe('doses lidas da carteira', () => {
  it('tabela com título de coluna', () => {
    const doses = dosesDaLeitura(
      [
        linha([0, 'Nome: Ana Teste'], [300, 'Nascimento: 10/01/1990']),
        linha([0, 'Emitido em 20/12/2026']),
        linha([0, 'Vacina'], [200, 'Dose'], [280, 'Data'], [380, 'Lote'], [480, 'Estabelecimento']),
        linha([0, 'Hepatite B'], [200, '2ª Dose'], [280, '10/03/2020'], [380, 'AB1234'], [480, 'UBS Exemplo']),
        linha([0, 'Influenza Trivalente'], [200, 'Dose Única'], [280, '05/05/2025'], [380, 'FL77X'], [480, 'UBS Exemplo']),
      ],
      { hoje }
    );
    expect(doses).toEqual([
      { nome: 'Hepatite B', categoria: 'vacina', dose: '2ª dose', data: '2020-03-10', lote: 'AB1234', linha: 'Hepatite B 2ª Dose 10/03/2020 AB1234 UBS Exemplo' },
      { nome: 'Influenza Trivalente', categoria: 'vacina', dose: 'Dose única', data: '2025-05-05', lote: 'FL77X', linha: 'Influenza Trivalente Dose Única 05/05/2025 FL77X UBS Exemplo' },
    ]);
  });

  it('pet: vale a aplicação, a próxima nunca entra, e vermífugo fica à parte', () => {
    const doses = dosesDaLeitura(
      [linha([0, '10/01/26'], [100, 'V10'], [200, 'Lote: 998877'], [320, '10/01/27']), linha([0, 'Vermífugo Bicho Bom 02/02/2026']), linha([0, 'Retorno 10/01/2027'])],
      { pet: true, hoje }
    );
    expect(doses.map((d) => [d.nome, d.categoria, d.data, d.lote])).toEqual([
      ['V10', 'vacina', '2026-01-10', '998877'],
      ['Vermífugo Bicho Bom', 'vermifugo', '2026-02-02', null],
    ]);
    expect(JSON.stringify(doses)).not.toContain('2027-');
  });

  it('sujeira da foto não entra no nome nem no lote', () => {
    const doses = dosesDaLeitura(
      [
        linha([0, 'Vacina'], [200, 'Dose'], [280, 'Data'], [380, 'Lote']),
        linha([0, '\u201cInfluenza Trivalente'], [200, 'DoseÚnica'], [280, '05/05/2025'], [380, '\u2014FL7789']),
        linha([0, 'V1O'], [200, '\u201c1ºDose'], [280, '06/05/2025'], [380, '\u201cVT998|']),
        linha([0, 'Í'], [20, 'Febre'], [70, 'Amarela'], [200, 'Reforço'], [280, '07/05/2025'], [380, 'FA3310']),
        linha([0, 'f'], [20, 'Hepatite'], [90, 'B'], [200, '2ª Dose'], [280, '08/05/2025'], [380, 'HB1002']),
        linha([0, 'H'], [20, 'influenzae'], [90, 'B'], [200, '1ª Dose'], [280, '09/05/2025'], [380, 'HI1002']),
      ],
      { hoje }
    );
    expect(doses.map((d) => [d.nome, d.dose, d.lote])).toEqual([
      ['Influenza Trivalente', 'Dose única', 'FL7789'],
      ['V10', '1ª dose', 'VT998'],
      ['Febre Amarela', 'Reforço', 'FA3310'],
      ['Hepatite B', '2ª dose', 'HB1002'],
      ['H influenzae B', '1ª dose', 'HI1002'],
    ]);
  });

  it('nome na linha de cima, e sem nome quando não dá pra saber', () => {
    expect(dosesDaLeitura([linha([0, 'BCG']), linha([0, '01/02/2019'])], { hoje })[0].nome).toBe('BCG');
    expect(dosesDaLeitura([linha([0, 'Rua das Flores']), linha([0, '01/02/2019'])], { hoje })[0].nome).toBe('');
  });

  it('papel sem data de dose não dá nada, e a mesma dose em dois arquivos entra uma vez', () => {
    expect(dosesDaLeitura([linha([0, 'Nasc. 01/02/2019']), linha([0, 'Ana Teste'])], { hoje })).toEqual([]);
    const l = linha([0, 'BCG 01/02/2019']);
    expect(dosesDaLeitura([l, l], { hoje })).toHaveLength(1);
  });

  it('acha a que já está anotada e escreve as frases', () => {
    const lida = dosesDaLeitura([linha([0, 'Tríplice viral 1ª dose 01/02/2019'])], { hoje })[0];
    const guardada = { ...SAUDE_EM_BRANCO, id: 'a', pessoaId: 'p', tipo: 'vacina', arquivadoEm: null, criado_em: '', atualizado_em: '', nome: 'triplice viral', data: '2019-02-01' } as RegistroSaude;
    expect(jaAnotada(lida, [guardada])).toBe(true);
    expect(jaAnotada(lida, [{ ...guardada, data: '2019' }])).toBe(false);
    expect(fraseDaDoseLida(lida)).toBe('1ª dose, 01/02/2019');
    expect(rotuloDeGuardarDoses(1)).toBe('Guardar 1 dose');
    expect(rotuloDeGuardarDoses(3)).toBe('Guardar 3 doses');
  });
});

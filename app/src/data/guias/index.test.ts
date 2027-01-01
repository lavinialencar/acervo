// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { guias, getGuia } from './index';

describe('getGuia', () => {
  it('encontra um guia existente pelo id', () => {
    const guia = getGuia('filho');
    expect(guia).toBeDefined();
    expect(guia?.id).toBe('filho');
  });

  it('retorna undefined para um id que não existe', () => {
    expect(getGuia('não-existe')).toBeUndefined();
  });
});

describe('integridade dos guias cadastrados', () => {
  it('tem pelo menos os 67 guias (3 da v0.1, 9 de 18/11/2026, 21 + 8 + 8 vindos do site em 29/11/2026, 18 em 01/01/2027)', () => {
    expect(guias.length).toBeGreaterThanOrEqual(67);
  });

  it('não repete id entre guias', () => {
    const ids = guias.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('todo passo tem id fixo, em minúsculas e sem acento, único dentro do guia (chave do "feito", 01/12/2026)', () => {
    for (const guia of guias) {
      const ids = guia.passos.map((p) => p.id);
      for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('cada guia tem pelo menos um passo', () => {
    for (const guia of guias) {
      expect(guia.passos.length).toBeGreaterThan(0);
    }
  });

  it('nenhum passo mistura prazoDiasAPartirDoEvento e prazoMesesAPartirDoEvento (regra do modelo.ts)', () => {
    for (const guia of guias) {
      for (const passo of guia.passos) {
        const temOsDois =
          passo.prazoDiasAPartirDoEvento != null && passo.prazoMesesAPartirDoEvento != null;
        expect(temOsDois).toBe(false);
      }
    }
  });

  it('todo prazo relativo declarado é um número positivo', () => {
    for (const guia of guias) {
      for (const passo of guia.passos) {
        if (passo.prazoDiasAPartirDoEvento != null) {
          expect(passo.prazoDiasAPartirDoEvento).toBeGreaterThan(0);
        }
        if (passo.prazoMesesAPartirDoEvento != null) {
          expect(passo.prazoMesesAPartirDoEvento).toBeGreaterThan(0);
        }
      }
    }
  });

  it('todo passo cita a fonte e a data em que foi conferido', () => {
    for (const guia of guias) {
      for (const passo of guia.passos) {
        expect(passo.fonte.trim().length).toBeGreaterThan(0);
        expect(passo.consultadoEm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it('tabela de passo tem 2 colunas com nome e toda fileira tem 2 células preenchidas (21/12/2026)', () => {
    let comTabela = 0;
    for (const guia of guias) {
      for (const passo of guia.passos) {
        if (!passo.tabela) continue;
        comTabela++;
        expect(passo.tabela.colunas).toHaveLength(2);
        for (const c of passo.tabela.colunas) expect(c.trim().length).toBeGreaterThan(0);
        expect(passo.tabela.linhas.length).toBeGreaterThan(0);
        for (const linha of passo.tabela.linhas) {
          expect(linha).toHaveLength(2);
          for (const c of linha) expect(c.trim().length).toBeGreaterThan(0);
        }
      }
    }
    // as duas tabelas de idade da pensão por morte (item 15 da revisão de design)
    expect(comTabela).toBeGreaterThanOrEqual(2);
  });

  it('concluir o inventário não vence a partir do óbito (CPC art. 611: 12 meses depois de aberto)', () => {
    const guia = guias.find((g) => g.id === 'pensao-morte-inventario');
    const concluir = guia?.passos.find((p) => p.titulo === 'Concluir o inventário');
    expect(concluir).toBeDefined();
    expect(concluir?.prazoMesesAPartirDoEvento).toBeUndefined();
    expect(concluir?.prazoDiasAPartirDoEvento).toBeUndefined();
    const abrir = guia?.passos.find((p) => p.titulo === 'Abrir o inventário');
    expect(abrir?.prazoMesesAPartirDoEvento).toBe(2);
  });

  it('guia com prazo automático pergunta a data certa quando ela não é "o dia do evento"', () => {
    for (const id of ['cnh-vencida', 'casamento-civil', 'passaporte', 'financiamento-consorcio-imovel', 'titulo-eleitor']) {
      expect(getGuia(id)?.perguntaData).toBeTruthy();
    }
    expect(getGuia('cnh-vencida')?.perguntaData).toBe('Qual é a data de validade da sua CNH?');
  });
});

// Prazo automático dos 21 guias que vieram do site (29/11/2026): só onde o
// prazo conta mesmo da data que o app pergunta e vale pra todo mundo que usa
// o guia. Este teste trava a escolha, passo a passo.
describe('prazo automático dos guias vindos do site', () => {
  const esperado: Record<string, Record<string, { dias?: number; meses?: number }>> = {
    rescisao: { 'A empresa tem 10 dias pra pagar e entregar os documentos': { dias: 10 } },
    'cnh-vencida': { 'Até 30 dias do vencimento, não há a infração': { dias: 30 } },
    'auxilio-incapacidade': { 'Pedir antes de completar 30 dias de afastamento': { dias: 30 } },
    'casamento-civil': { 'O certificado vale 90 dias': { dias: 90 } },
    passaporte: { 'A taxa paga vale por 5 anos': { meses: 60 } },
    'financiamento-consorcio-imovel': { 'Intimação: 15 dias pra pagar no cartório': { dias: 15 } },
    'titulo-eleitor': { '60 dias pra justificar': { dias: 60 } },
    'abono-salarial': { 'Recurso em até 120 dias depois do fim do calendário': { dias: 120 } },
    // 18 de 01/01/2027: só os que têm um prazo contado da data que o guia pergunta.
    'antecedentes-criminais': { 'Vale por 90 dias': { dias: 90 } },
    'cadastro-unico': { 'No máximo a cada 24 meses': { meses: 24 } },
    ferias: { 'A empresa tem 12 meses pra dar as férias': { meses: 24 } },
    'justa-causa': { '10 dias pra pagar e entregar os documentos': { dias: 10 } },
  };

  it('cada um dos 12 guias tem exatamente os passos escolhidos com prazo automático', () => {
    for (const [id, passos] of Object.entries(esperado)) {
      const guia = getGuia(id)!;
      const comPrazo = guia.passos.filter(
        (p) => p.prazoDiasAPartirDoEvento != null || p.prazoMesesAPartirDoEvento != null
      );
      expect(comPrazo.map((p) => p.titulo)).toEqual(Object.keys(passos));
      for (const p of comPrazo) {
        expect({ dias: p.prazoDiasAPartirDoEvento, meses: p.prazoMesesAPartirDoEvento }).toEqual({
          dias: passos[p.titulo].dias,
          meses: passos[p.titulo].meses,
        });
      }
    }
  });

  it('sem prazo automático quando o prazo muda conforme o caso: seguro-desemprego (doméstico 90, carteira 120), BPC (município 45 ou 90), Bolsa Família (2 ou 18 meses), CIN (5 ou 10 anos pela idade), transferência de veículo (comprador 30, vendedor 60)', () => {
    for (const id of [
      'seguro-desemprego', 'bpc-loas', 'bolsa-familia', 'carteira-identidade-cin', 'transferencia-veiculo',
      // leva 6: compra (7, 30 ou 90 dias conforme o produto), pensão por morte (90 ou 180 dias conforme quem pede)
      'compra-arrependimento-defeito', 'pensao-por-morte',
    ]) {
      const guia = getGuia(id)!;
      expect(guia.passos.some((p) => p.prazoDiasAPartirDoEvento != null || p.prazoMesesAPartirDoEvento != null)).toBe(false);
    }
  });

  it('nenhum dos 21 repete título de passo (o site acha o passo pelo título)', () => {
    for (const guia of guias) {
      const titulos = guia.passos.map((p) => p.titulo);
      expect(new Set(titulos).size).toBe(titulos.length);
    }
  });
});

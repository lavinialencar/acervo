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
  it('tem pelo menos os 12 guias (3 da v0.1 + 9 de 18/11/2026)', () => {
    expect(guias.length).toBeGreaterThanOrEqual(12);
  });

  it('não repete id entre guias', () => {
    const ids = guias.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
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
});

import { recorteDoAdesivo } from './adesivo';

describe('o recorte do adesivo', () => {
  const textos = ['novo', 'IPVA 2027', 'prazo da lei', 'regra do órgão', 'recomendação'];

  it('desenha três contornos fechados e diferentes, sempre iguais pro mesmo texto', () => {
    for (const t of textos) {
      const r = recorteDoAdesivo(t);
      for (const d of [r.papel, r.tinta, r.cor]) expect(d).toMatch(/^M[-\d. C]+Z$/);
      expect(new Set([r.papel, r.tinta, r.cor]).size).toBe(3);
      expect(recorteDoAdesivo(t)).toEqual(r);
    }
  });

  it('cabe inteiro na caixa, sem cortar o papel', () => {
    for (const t of textos) {
      const r = recorteDoAdesivo(t);
      const [x, y, w, h] = r.caixa.split(' ').map(Number);
      const n = (r.papel.match(/-?[\d.]+/g) ?? []).map(Number);
      n.forEach((v, i) => {
        const [de, ate] = i % 2 ? [y, y + h] : [x, x + w];
        expect(v).toBeGreaterThanOrEqual(de);
        expect(v).toBeLessThanOrEqual(ate);
      });
    }
  });

  it('texto comprido ganha recorte comprido', () => {
    const largura = (t: string) => Number(recorteDoAdesivo(t).caixa.split(' ')[2]);
    expect(largura('novo')).toBeLessThan(largura('IPVA 2027'));
    expect(largura('IPVA 2027')).toBeLessThan(largura('regra do órgão'));
  });
});

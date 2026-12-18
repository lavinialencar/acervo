// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import fs from 'fs';
import path from 'path';
import { corBase, raioBase } from './tokensGerados';
import { botaoPadrao, botaoPadraoTexto, cor } from './tokens';

// Trava da sincronia entre app e site (18/12/2026, DECISOES.md parte 89): as
// cores e os raios do app são os de design/tokens.json, os mesmos do site.
const json = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../design/tokens.json'), 'utf8'));
const camelo = (nome: string) => nome.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());

describe('tokens do app', () => {
  it('cada cor do design/tokens.json chega igual ao app', () => {
    const doJson = Object.fromEntries(Object.entries(json.cor).map(([n, v]) => [camelo(n), (v as { valor: string }).valor]));
    expect(corBase).toEqual(doJson);
  });

  it('cada raio do design/tokens.json chega igual ao app', () => {
    const doJson = Object.fromEntries(Object.entries(json.raio).map(([n, v]) => [camelo(n), (v as { valor: number }).valor]));
    expect(raioBase).toEqual(doJson);
  });

  it('o botão padrão é o secundário do site, sem contorno', () => {
    expect(botaoPadrao.backgroundColor).toBe(cor.noClaro);
    expect(botaoPadraoTexto.color).toBe(cor.noEscuro);
    expect(botaoPadrao).not.toHaveProperty('borderWidth');
  });
});

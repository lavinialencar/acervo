// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-sqlite', () => ({}));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'x' }));

import { TIPOS_DOCUMENTO } from '../db/documentos';
import type { PessoaNaTela } from './pessoas';
import { ehDocumentoDePet } from './familiaDocumento';
import { donoDoTipo, tiposDoPet, tiposPraEscolher } from './tiposDeDocumento';

const ana = { id: 'ana', nome: 'Ana', perfil: 'titular' } as PessoaNaTela;
const rex = { id: 'rex', nome: 'Rex', perfil: 'pet', especie: 'Cachorro' } as PessoaNaTela;
const mel = { id: 'mel', nome: 'Mel', perfil: 'pet', especie: 'Coelho' } as PessoaNaTela;
const CVI = 'Certificado Veterinário Internacional (CVI)';

describe('os tipos de documento do pet', () => {
  it('sem pet, a lista é a de antes, com 18', () => {
    const r = tiposPraEscolher([ana], null, '');
    expect(r.tipos).toHaveLength(18);
    expect(r.tipos.filter(ehDocumentoDePet)).toEqual(['RG Animal']);
    expect(r.temMais).toBe(false);
  });
  it('com pet, entram todos; no perfil de gente, não', () => {
    expect(tiposPraEscolher([ana, rex], null, '').tipos).toEqual([...TIPOS_DOCUMENTO]);
    expect(tiposPraEscolher([ana, rex], 'ana', '').tipos).toHaveLength(18);
  });
  it('no perfil do pet, só os dele, com o caminho pra todos', () => {
    const r = tiposPraEscolher([ana, rex], 'rex', '');
    expect(r).toEqual({ tipos: tiposDoPet(rex), temMais: true });
    for (const t of r.tipos) expect(TIPOS_DOCUMENTO).toContain(t);
    expect(tiposPraEscolher([ana, rex], 'rex', '', true)).toEqual({ tipos: [...TIPOS_DOCUMENTO], temMais: false });
  });
  it('certificado e passaporte de viagem são de cão e gato', () => {
    expect(tiposDoPet(mel)).not.toContain(CVI);
    expect(tiposDoPet(mel)).toContain('Atestado de saúde animal');
    expect(tiposDoPet({ especie: null })).toContain(CVI);
  });
  it('o tipo já escolhido nunca some', () => {
    expect(tiposPraEscolher([ana], 'ana', CVI).tipos[0]).toBe(CVI);
    expect(tiposPraEscolher([rex], 'rex', 'Contrato').tipos[0]).toBe('Contrato');
  });
  it('com um pet só, o documento de pet já vai com o dono', () => {
    expect(donoDoTipo([ana, rex], CVI, null)).toBe('rex');
    expect(donoDoTipo([ana, rex], 'CNH', null)).toBeNull();
    expect(donoDoTipo([ana, rex, mel], CVI, null)).toBeNull();
    expect(donoDoTipo([ana, rex], CVI, 'ana')).toBe('ana');
  });
});

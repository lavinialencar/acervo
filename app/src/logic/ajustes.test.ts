// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { textoApagarTudo, textoCopiaDaSaude, textoPrazosNoCalendario, textoUltimaCopia } from './ajustes';

const hoje = new Date(2026, 11, 1, 15, 0);

describe('Ajustes que explicam (DESIGN.md seção 7, X3)', () => {
  it('diz quando foi a última cópia', () => {
    expect(textoUltimaCopia(null, hoje)).toBe('Faça uma cópia de vez em quando. Você ainda não fez nenhuma.');
    expect(textoUltimaCopia(new Date(2026, 11, 1, 8).toISOString(), hoje)).toBe('Faça uma cópia de vez em quando. A última foi hoje.');
    expect(textoUltimaCopia(new Date(2026, 10, 30, 22).toISOString(), hoje)).toBe('Faça uma cópia de vez em quando. A última foi ontem.');
    expect(textoUltimaCopia(new Date(2026, 10, 19, 10).toISOString(), hoje)).toBe('Faça uma cópia de vez em quando. A última foi há 12 dias.');
  });

  it('a cópia da saúde diz por que é separada e quando foi a última', () => {
    const porque = 'Doses e ficha vão num arquivo separado, porque a cópia não tem senha.';
    expect(textoCopiaDaSaude(null, hoje)).toBe(`${porque} Você ainda não fez nenhuma.`);
    expect(textoCopiaDaSaude(new Date(2026, 11, 1, 8).toISOString(), hoje)).toBe(`${porque} A última foi hoje.`);
    expect(textoCopiaDaSaude(new Date(2026, 10, 19, 10).toISOString(), hoje)).toBe(`${porque} A última foi há 12 dias.`);
    expect(textoApagarTudo(1, 2, 1, 3)).toBe('1 perfil, 1 prazo e 2 documentos saem deste aparelho, com as vacinas e a ficha de saúde. Faça as duas cópias antes.');
  });

  it('apagar tudo diz quantos itens saem, como na tela aprovada', () => {
    expect(textoApagarTudo(3, 3)).toBe('3 prazos e 3 documentos saem deste aparelho. Faça a cópia antes.');
    expect(textoApagarTudo(1, 0)).toBe('1 prazo e nenhum documento saem deste aparelho. Faça a cópia antes.');
    expect(textoApagarTudo(0, 0, 1)).toBe('1 perfil, nenhum prazo e nenhum documento saem deste aparelho. Faça a cópia antes.');
    expect(textoApagarTudo(0, 0)).toBe('Não tem prazo nem documento guardado neste aparelho.');
  });

  it('o valor da linha do calendário diz quantos prazos ainda vêm, os que vão no arquivo (R54)', () => {
    expect(textoPrazosNoCalendario(0)).toBe('Nenhum');
    expect(textoPrazosNoCalendario(1)).toBe('1 por vir');
    expect(textoPrazosNoCalendario(4)).toBe('4 por vir');
  });
});

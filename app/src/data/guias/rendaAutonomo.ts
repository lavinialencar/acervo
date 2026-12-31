// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-renda-autonomo.md, reconferido em fonte oficial
// em 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md). São
// obrigações recorrentes mensais, não um prazo contado de uma data de
// evento única, por isso nenhum passo gera pendência automática aqui.
// Nenhum valor de imposto ou contribuição é calculado.
export const guiaRendaAutonomo: Guia = {
  id: 'renda-autonomo',
  evento: 'renda-autonomo',
  titulo: 'Virei autônomo',
  resumo: 'Carnê-leão, INSS, nota fiscal e declaração de IR pra quem passou a ter renda de autônomo.',
  passos: [
    {
      id: 'carne-leao-prazo-de-recolhimento',
      titulo: 'Carnê-leão, prazo de recolhimento',
      tipoPrazo: 'legal',
      descricao: 'Quem recebe de pessoa física ou do exterior, sem retenção na fonte, paga o carnê-leão até o último dia útil do mês seguinte ao recebimento.',
      fonte: 'Lei 7.713/1988, art. 8º; Lei 8.383/1991, art. 6º, II',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l7713.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'isencao-de-carne-leao-ate-r-5-000-por-mes',
      titulo: 'Isenção de carnê-leão até R$ 5.000 por mês',
      tipoPrazo: 'legal',
      descricao: 'Rendimento tributável mensal até R$ 5.000,00 não paga imposto. Entre R$ 5.000,01 e R$ 7.350,00 tem redução parcial. Vale desde janeiro de 2026.',
      fonte: 'Lei 15.270/2025, que insere o art. 3º-A na Lei 9.250/1995',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'multa-por-atraso-no-carne-leao',
      titulo: 'Multa por atraso no carnê-leão',
      tipoPrazo: 'legal',
      descricao: 'Multa isolada de 50% sobre o valor que deixou de ser recolhido no mês, mesmo sem imposto a pagar na declaração anual.',
      fonte: 'Lei 9.430/1996, art. 44, II, "a"',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9430.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'limite-de-faturamento-do-mei',
      titulo: 'Limite de faturamento do MEI',
      tipoPrazo: 'legal',
      descricao: 'R$ 110.000,00 por ano-calendário em 2027 (até 31/12/2026, R$ 81.000,00), sem poder ser titular, sócio ou administrador de outra empresa e com no máximo 2 empregados a partir de 1º/01/2027 (até 31/12/2026, 1). A lei condiciona o limite novo a ele ser considerado nos orçamentos de 2027 a 2029.',
      fonte: 'LC 123/2006, arts. 18-A e 18-C; LC 238/2026, arts. 1º a 3º',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm',
      consultadoEm: '2026-12-31',
    },
    {
      id: 'contribuicao-ao-inss-dia-15',
      titulo: 'Contribuição ao INSS, dia 15',
      tipoPrazo: 'legal',
      descricao: 'Como contribuinte individual, o autônomo recolhe a própria contribuição até o dia 15 do mês seguinte. Sem contribuir, não conta tempo nem tem direito a benefício.',
      fonte: 'Lei 8.213/1991, art. 11, V; Lei 8.212/1991, art. 30, II',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'nota-fiscal-e-regra-do-seu-municipio',
      titulo: 'Nota fiscal é regra do seu município',
      tipoPrazo: 'regulamento',
      descricao: 'Não existe lei federal única obrigando autônomo pessoa física a emitir nota. Quem cadastra e autoriza a emissão é a prefeitura, varia de cidade pra cidade.',
      // a FAQ saiu do PDF v1.3 (404 desde 30/11/2026) e virou página do gov.br, publicada em 24/11 e atualizada em
      // 26/11/2026; o item 2.2 traz o mesmo texto sobre a pessoa física cadastrada pelo município
      fonte: 'Perguntas frequentes do Sistema Nacional NFS-e, item 2.2',
      url: 'https://www.gov.br/nfse/pt-br/perguntas-frequentes#p-2-2',
      consultadoEm: '2026-12-05',
    },
    {
      id: 'declaracao-anual-de-ir',
      titulo: 'Declaração anual de IR',
      tipoPrazo: 'legal',
      descricao: 'Obrigatória pra quem teve rendimento tributável acima de R$ 35.584,00 no ano (renda de autônomo entra nessa conta), ou se encaixa em outros critérios de bens, ganho de capital ou bolsa. Prazo de 23/03 a 29/05/2026.',
      fonte: 'IN RFB nº 2.312/2026, resumida pelo gov.br/fazenda',
      url: 'https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/marco/receita-federal-anuncia-regras-para-declaracao-do-imposto-de-renda-da-pessoa-fisica-2026',
      consultadoEm: '2026-11-18',
    },
  ],
  documentosProcurados: ['Comprovantes de recebimento', 'DARF do carnê-leão', 'GPS do INSS', 'CCMEI, se for MEI'],
  naoVerificado: [
    'Se existe um artigo de lei federal que nomeie o RPA (Recibo de Pagamento Autônomo) como documento próprio',
    'Texto literal artigo por artigo da Instrução Normativa RFB 2.312/2026 (confirmado só pelo resumo oficial do gov.br/fazenda)',
    'Lista de CNAEs permitidos pro MEI (definida por resolução do CGSN, não na lei)',
  ],
};

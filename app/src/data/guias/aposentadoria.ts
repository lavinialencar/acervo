// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-aposentadoria.md, reconferido em fonte oficial em
// 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md). Guia de
// referência: o Acervo nunca calcula quando a pessoa pode se aposentar nem
// o valor do benefício, só aponta a regra e o simulador oficial. Nenhum
// passo gera pendência automática.
export const guiaAposentadoria: Guia = {
  id: 'aposentadoria',
  evento: 'aposentadoria',
  titulo: 'Aposentadoria',
  resumo: 'O que cada modalidade de aposentadoria exige em tese, sem dizer quando você pode se aposentar.',
  passos: [
    {
      id: 'modalidades-hoje-no-inss',
      titulo: 'Modalidades hoje no INSS',
      tipoPrazo: 'regulamento',
      descricao: 'Existem, entre outras: Aposentadoria Especial, por Idade (rural e urbana), por Idade da Pessoa com Deficiência, por Incapacidade Permanente, e Aposentadoria Programada.',
      fonte: 'gov.br/inss, "Aposentadorias"',
      url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'regra-permanente-aposentadoria-por-idade',
      titulo: 'Regra permanente, aposentadoria por idade',
      tipoPrazo: 'legal',
      descricao: 'Mulher com 62 anos e 15 anos de contribuição. Homem com 65 anos e 15 anos de contribuição, se já contribuía pro INSS até 13/11/2019, ou 20 anos, se começou depois dessa data. A carência (180 contribuições mensais) é igual pros dois.',
      fonte: 'EC 103/2019, arts. 18 e 19; Lei 8.213/1991, art. 25, II',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm',
      consultadoEm: '2026-12-31',
    },
    {
      id: 'regras-de-transicao-quem-ja-contribuia-antes-de-2019',
      titulo: 'Regras de transição, quem já contribuía antes da reforma de 2019',
      tipoPrazo: 'legal',
      descricao: 'Pra quem tem 30 anos de contribuição (mulher) ou 35 (homem). Por pontos, a soma de idade e contribuição é de 94 (mulher) ou 104 (homem) em 2027; em 2026, 93 ou 103. Por idade mínima, 60 anos (mulher) ou 65 (homem) em 2027; em 2026, 59 anos e 6 meses ou 64 anos e 6 meses. Os pontos sobem todo 1º de janeiro, até 100 e 105. A idade da mulher sobe 6 meses por ano, até 62; a do homem chega ao limite, 65, em 2027. Pro professor que comprova só tempo de magistério na educação infantil, no fundamental e no médio, são 25 anos de contribuição (mulher) ou 30 (homem), com pontos e idade também menores. Há ainda as regras com pedágio de 50% e de 100%, nos arts. 17 e 20 da emenda.',
      fonte: 'EC 103/2019, arts. 15 e 16',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm',
      consultadoEm: '2026-12-31',
    },
    {
      id: 'aposentadoria-por-incapacidade-permanente',
      titulo: 'Aposentadoria por incapacidade permanente',
      tipoPrazo: 'legal',
      descricao: 'Exige incapacidade total e permanente, atestada por perícia, mais 12 contribuições de carência (dispensada em caso de acidente ou doença profissional). Adicional de 25% pra quem precisa de ajuda permanente de outra pessoa.',
      fonte: 'Lei 8.213/1991, arts. 25, I, 26, II, 42 e 45',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'simulador-oficial-pra-consultar-o-seu-caso',
      titulo: 'Simulador oficial, pra consultar o seu caso',
      tipoPrazo: 'sem_prazo',
      descricao: 'O "Simular Aposentadoria" no Meu INSS usa os seus dados reais e diz quanto falta ou se você já cumpre os requisitos. É gratuito e exige conta gov.br. O resultado é só informativo, não garante o direito.',
      fonte: 'gov.br, "Simular Aposentadoria"',
      url: 'https://www.gov.br/pt-br/servicos/simular-aposentadoria',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'prazo-do-inss-pra-decidir-regra-geral',
      titulo: 'Prazo do INSS pra decidir, regra geral',
      tipoPrazo: 'legal',
      descricao: 'Concluída a instrução do processo, a Administração tem até 30 dias pra decidir, prorrogáveis por mais 30 com justificativa. Não achamos, na parte lida da Lei 8.213/1991, prazos específicos de 90/45/60 dias por tipo de benefício.',
      fonte: 'Lei 9.784/1999, art. 49',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm',
      consultadoEm: '2026-11-18',
      naoVerificado: true,
    },
    {
      id: 'prazo-de-pagamento-do-primeiro-beneficio',
      titulo: 'Prazo de pagamento do primeiro benefício',
      tipoPrazo: 'legal',
      descricao: 'Depois de aprovado o pedido, o primeiro pagamento sai em até 45 dias da apresentação dos documentos. Esse prazo é de pagamento, não de decisão sobre o pedido.',
      fonte: 'Lei 8.213/1991, art. 41-A, §5º',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm',
      consultadoEm: '2026-11-18',
    },
  ],
  documentosProcurados: [
    'Documento de identificação com foto (RG, CIN, CNH ou CTPS)',
    'CPF',
    'Extrato do CNIS',
    'Certidão de nascimento ou casamento',
    'Laudo médico, pra incapacidade permanente',
  ],
  naoVerificado: [
    'Lista de doenças que dispensam carência na aposentadoria por incapacidade (existência confirmada, lista em si não achada)',
    'Prazos específicos de 90/45/60 dias do INSS por tipo de benefício, citados em pesquisa anterior',
    'Prazo de 45 dias pro INSS corrigir vínculo faltante no CNIS (existe, sim, um prazo diferente de 180 dias pro INSS informar vínculos, mas não é confirmado que seja o mesmo procedimento)',
  ],
};

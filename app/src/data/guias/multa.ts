// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/hub-vida-adulta-guias-2.md, seção 5 "Multa de trânsito, processo e cobrança"
// (pesquisa de 05/10/2026). Base legal: CTB e Resolução Contran 918/2022.
export const guiaMulta: Guia = {
  id: 'multa',
  evento: 'multa',
  titulo: 'Recebi uma multa',
  resumo: 'O processo da multa de trânsito, passo a passo, com os prazos de defesa e recurso.',
  passos: [
    {
      id: 'notificacao-da-autuacao-na',
      titulo: 'Notificação da Autuação (NA)',
      tipoPrazo: 'legal',
      descricao:
        'Se a NA não sair em até 30 dias do auto de infração, o processo é arquivado. A NA traz prazo de defesa de no mínimo 30 dias. Notificação devolvida por endereço desatualizado ainda vale; a eletrônica vale 30 dias depois do envio.',
      fonte: 'Código de Trânsito Brasileiro (CTB); Resolução Contran 918/2022',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'indicar-o-condutor',
      titulo: 'Indicar o condutor',
      tipoPrazo: 'legal',
      descricao:
        'Prazo de 30 dias da NA para indicar quem dirigia. Pessoa jurídica que não indica recebe uma multa nova, de 2 vezes o valor da original, que continua valendo.',
      fonte: 'CTB art. 257, §7º e §8º',
      consultadoEm: '2026-12-11',
    },
    {
      id: 'defesa-previa',
      titulo: 'Defesa prévia',
      tipoPrazo: 'legal',
      descricao: 'Mesmo prazo da NA (mínimo 30 dias). Não é exigido documento do órgão autuador para apresentar a defesa.',
      fonte: 'CTB art. 285, §4º',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'notificacao-da-penalidade-np',
      titulo: 'Notificação da Penalidade (NP)',
      tipoPrazo: 'legal',
      descricao:
        'Até 180 dias da infração (ou 360 dias se houve defesa), senão decai o direito de penalizar. A NP traz a data final para recurso e para pagamento, com no mínimo 30 dias.',
      fonte: 'CTB; Resolução Contran 918/2022',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'valor-a-pagar',
      titulo: 'Valor a pagar',
      tipoPrazo: 'legal',
      descricao:
        '80% do valor (20% de desconto) se pagar até o vencimento da NP. 60% (40% de desconto) só para quem aderiu ao SNE antes da NA e não apresentou defesa nem recurso. Depois do vencimento, incide Selic mais 1%.',
      fonte: 'CTB art. 284; Resolução Contran 918/2022, arts. 20 a 23',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'recurso-a-jari',
      titulo: 'Recurso à JARI',
      tipoPrazo: 'legal',
      descricao:
        'Tem efeito suspensivo: pode recorrer sem pagar primeiro. Julgamento em até 24 meses. Se pagou e ganhou o recurso, o valor volta corrigido.',
      fonte: 'CTB art. 285',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'recurso-a-segunda-instancia',
      titulo: 'Recurso à segunda instância',
      tipoPrazo: 'legal',
      descricao:
        '30 dias a partir da decisão da JARI. Multa de órgão estadual ou municipal vai ao CETRAN; multa de órgão da União, como a PRF e o DNIT, vai a um colegiado especial de presidentes de JARI. Julgamento em até 24 meses; se não julgar nesse prazo, prescreve a pretensão punitiva.',
      fonte: 'CTB arts. 288, 289 e 289-A',
      consultadoEm: '2026-11-29',
    },
    {
      id: 'pontuacao-na-cnh',
      titulo: 'Pontuação na CNH',
      tipoPrazo: 'legal',
      descricao:
        'Pontos por infração: 7, 5, 4 ou 3. Suspensão ao chegar a 20 pontos com 2 ou mais infrações gravíssimas, 30 pontos com 1 gravíssima, ou 40 pontos sem nenhuma gravíssima, em 12 meses. A suspensão exige processo com direito de defesa.',
      fonte: 'CTB arts. 261 e 265',
      consultadoEm: '2026-10-05',
    },
  ],
  documentosProcurados: [
    'Notificação da Autuação (NA) e Notificação da Penalidade (NP), com datas',
    'Formulário de indicação de condutor',
    'Protocolos de defesa e de recurso',
    'Comprovante de pagamento',
    'Comprovante de adesão ao SNE',
    'Comunicação de venda do veículo, se for o caso',
    'Registro da pontuação na CNH',
  ],
  naoVerificado: [
    'Prazo de prescrição da pontuação em aplicação estadual e municipal (a Lei 9.873/1999 fixa 5 anos, 3 se o processo ficar parado, mas a aplicação local não foi confirmada)',
  ],
};

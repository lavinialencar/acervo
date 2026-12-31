// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-marca-e-sociedade.md, reconferido em fonte
// oficial em 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md). Guia
// de referência: os prazos aqui são do órgão decidir, não do usuário agir
// a partir de uma data de evento única, por isso nenhum gera pendência
// automática.
export const guiaMarcaSociedade: Guia = {
  id: 'marca-e-sociedade',
  evento: 'marca-e-sociedade',
  titulo: 'Registrar marca e abrir sociedade',
  resumo: 'O processo de registrar marca no INPI e abrir empresa, com os prazos reais de cada etapa.',
  passos: [
    {
      id: 'exigencia-formal-do-inpi',
      titulo: 'Exigência formal do INPI',
      tipoPrazo: 'regulamento',
      descricao: 'Se o INPI achar que falta algo no pedido de marca, você tem 5 dias pra responder a exigência formal, senão o pedido é considerado inexistente.',
      fonte: 'INPI, Guia Básico do Pedido de Marca',
      url: 'https://www.gov.br/inpi/pt-br/servicos/marcas/arquivos/guia-basico/Guiabsicodemarcas.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'publicacao-e-oposicao-de-terceiro',
      titulo: 'Publicação e oposição de terceiro',
      tipoPrazo: 'regulamento',
      descricao: 'Depois de publicado na Revista da Propriedade Industrial, terceiros têm 60 dias pra contestar seu pedido de marca. Se contestarem, você tem outros 60 dias pra responder.',
      fonte: 'INPI, Guia Básico do Pedido de Marca',
      url: 'https://www.gov.br/inpi/pt-br/servicos/marcas/arquivos/guia-basico/Guiabsicodemarcas.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'validade-do-registro-de-marca',
      titulo: 'Validade do registro de marca',
      tipoPrazo: 'legal',
      descricao: 'A marca vale 10 anos a partir da concessão, prorrogável sem limite de vezes.',
      fonte: 'Lei 9.279/1996, art. 133, caput',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l9279.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'renovar-antes-de-vencer-ou-nos-6-meses-de-graca',
      titulo: 'Renovar antes de vencer, ou nos 6 meses de graça',
      tipoPrazo: 'legal',
      descricao: 'O pedido de renovação tem que ser feito no último ano de vigência. Perdeu o prazo? Ainda dá nos 6 meses seguintes, pagando taxa adicional.',
      fonte: 'Lei 9.279/1996, art. 133, §§1º e 2º',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l9279.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'usar-sem-registro-concedido',
      titulo: 'Usar "®" sem registro concedido',
      tipoPrazo: 'sem_prazo',
      descricao: 'Não existe, na Lei de Propriedade Industrial, um dispositivo que torne crime usar "®" sem ter o registro concedido. A leitura mais defensável, só em tese, é publicidade enganosa pelo Código de Defesa do Consumidor.',
      fonte: 'Lei 9.279/1996, arts. 189, 190 e 195; CDC, art. 37 §1º',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l9279.htm',
      consultadoEm: '2026-11-18',
      naoVerificado: true,
    },
    {
      id: 'junta-comercial-decidir-registro-de-ltda',
      titulo: 'Junta Comercial decidir registro de LTDA',
      tipoPrazo: 'legal',
      descricao: 'A Junta Comercial tem 2 dias úteis pra decidir o registro de uma sociedade limitada, depois que o pedido está completo. Sociedade anônima e fusão/incorporação têm prazo próprio de 5 dias úteis.',
      fonte: 'Lei 8.934/1994, arts. 41 e 42 (redação da Lei 13.874/2019)',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l8934.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'teto-do-mei-vai-subir-em-2027-e-2028',
      titulo: 'Teto do MEI: R$ 110 mil em 2027 e R$ 140 mil em 2028',
      tipoPrazo: 'legal',
      descricao: 'Em 2027, o teto do MEI é de R$ 110.000,00 por ano, e em 2028 sobe pra R$ 140.000,00. Até 31/12/2026, vale o de R$ 81.000,00. A lei condiciona o aumento a ele ser considerado nos orçamentos de 2027 a 2029.',
      fonte: 'LC 238/2026, arts. 1º a 3º; LC 123/2006, art. 18-A',
      url: 'https://planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm',
      consultadoEm: '2026-12-31',
    },
  ],
  documentosProcurados: [
    'Comprovante do pedido de marca no INPI',
    'Contrato social',
    'Consulta de viabilidade do nome empresarial',
    'CCMEI, se for MEI',
  ],
  naoVerificado: [
    'Prazo médio real de análise de pedido de marca hoje (painel oficial do INPI não trouxe o número)',
    'Se existe regra brasileira específica sobre o uso do símbolo "TM"',
    'Fluxo completo do Portal do Empreendedor e da Redesim (bloqueado por proteção antirrobô)',
    'Lista oficial e completa de documentos pra abrir LTDA em cada estado',
  ],
};

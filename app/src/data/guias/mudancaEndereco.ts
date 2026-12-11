// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-mudanca-endereco.md, reconferido em fonte oficial
// em 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md).
export const guiaMudancaEndereco: Guia = {
  id: 'mudanca-endereco',
  evento: 'mudanca-endereco',
  titulo: 'Mudei de endereço',
  resumo: 'Quem precisa saber que você mudou, com que prazo, e o que a lei realmente exige.',
  passos: [
    {
      id: 'atualizar-o-crlv-mesmo-municipio',
      titulo: 'Atualizar o CRLV, mesmo município',
      tipoPrazo: 'legal',
      descricao:
        'Se a mudança é dentro do mesmo município, você tem 30 dias para comunicar o novo endereço ao Detran. O Certificado de Licenciamento Anual (CRLV) só muda no próximo licenciamento.',
      fonte: 'CTB (Lei 9.503/1997), art. 123, §2º',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
      consultadoEm: '2026-11-29',
      prazoDiasAPartirDoEvento: 30,
    },
    {
      id: 'atualizar-o-crlv-mudanca-de-municipio',
      titulo: 'Atualizar o CRLV, mudança de município',
      tipoPrazo: 'legal',
      descricao:
        'Se a mudança é pra outro município, a providência pra emitir novo CRLV é imediata, não tem prazo de dias fixado em lei.',
      fonte: 'CTB (Lei 9.503/1997), art. 123, §1º',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l9503.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'risco-de-multa-por-cadastro-desatualizado',
      titulo: 'Risco de multa por cadastro desatualizado',
      tipoPrazo: 'legal',
      descricao:
        'Deixar de atualizar o cadastro do veículo ou da CNH é infração leve, multa de R$ 88,38. O CTB não fixa um número de dias específico pra CNH, só pro veículo.',
      fonte: 'CTB, arts. 241 e 258, IV',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l9503.htm',
      consultadoEm: '2026-12-11',
    },
    {
      id: 'notificacao-vale-mesmo-com-endereco-velho',
      titulo: 'Notificação vale mesmo com endereço velho',
      tipoPrazo: 'legal',
      descricao:
        'Se uma notificação de trânsito voltar porque seu endereço está desatualizado, ela ainda é considerada válida. Atualizar o endereço é o que evita isso.',
      fonte: 'CTB, art. 282 (redação da Lei 14.229/2021)',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l9503.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'transferir-o-titulo-de-eleitor',
      titulo: 'Transferir o título de eleitor',
      tipoPrazo: 'legal',
      descricao:
        'Só dá pra transferir o título depois de 1 ano da inscrição ou transferência anterior, e com pelo menos 3 meses de residência no novo domicílio. O pedido fecha 150 dias antes de qualquer eleição.',
      documentos: ['Título de eleitor'],
      fonte: 'Código Eleitoral (Lei 4.737/1965), art. 55 §1º; Lei 9.504/1997, art. 91',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l4737.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'correios-nao-reenviam-sua-correspondencia',
      titulo: 'Correios não reenviam sua correspondência',
      tipoPrazo: 'sem_prazo',
      descricao:
        'Não existe serviço dos Correios que redirecione sua correspondência pro novo endereço. O que existe é a Caixa Postal, que é retirada em agência, outra coisa. O jeito real é avisar banco, Receita e assinaturas direto.',
      fonte: 'Correios, páginas oficiais de serviço',
      url: 'https://www.correios.com.br/receber',
      consultadoEm: '2026-11-18',
    },
  ],
  documentosProcurados: [
    'Comprovante de residência novo',
    'CRLV atualizado',
    'CNH',
    'Título de eleitor',
  ],
  naoVerificado: [
    'Se existe prazo em dias (não só dever genérico) pra atualizar o CPF após mudança de endereço (IN RFB 2.172/2024, texto não lido)',
    'Base legal exata do dever do beneficiário do INSS manter o endereço atualizado (a citação anterior, Decreto 10.046/2019, foi conferida e está errada; não achamos o substituto certo)',
    'Prazo pra MEI e CNPJ comum avisarem mudança de endereço (não reconferido)',
  ],
};

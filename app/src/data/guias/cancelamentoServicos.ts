// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-cancelamento-servicos.md, reconferido em fonte
// oficial em 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md). Os
// prazos aqui são da prestadora responder, não do usuário agir a partir de
// uma data de evento única, por isso nenhum passo gera pendência automática.
export const guiaCancelamentoServicos: Guia = {
  id: 'cancelamento-servicos',
  evento: 'cancelamento-servicos',
  titulo: 'Cancelar um serviço',
  resumo: 'Telecom, TV por assinatura e o direito de arrependimento: como a lei protege quem quer cancelar.',
  passos: [
    {
      id: 'cancelar-telecom-a-qualquer-momento',
      titulo: 'Cancelar telecom a qualquer momento',
      tipoPrazo: 'regulamento',
      descricao: 'Você pode pedir o cancelamento a qualquer hora, por qualquer canal, mesmo em atraso com os pagamentos.',
      fonte: 'Resolução Anatel 765/2023 (RGC), art. 82',
      url: 'https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'prazo-pra-efetivar-o-cancelamento',
      titulo: 'Prazo pra efetivar o cancelamento',
      tipoPrazo: 'regulamento',
      descricao: 'Pedido com atendente tem efeito imediato. Pedido sem atendente (app, site) leva até 2 dias úteis, e nesse intervalo você ainda pode desistir do próprio pedido de cancelamento.',
      fonte: 'Resolução Anatel 765/2023 (RGC), arts. 83 e 84',
      url: 'https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'direito-de-arrependimento-7-dias',
      titulo: 'Direito de arrependimento, 7 dias',
      tipoPrazo: 'legal',
      descricao: 'Contrato fechado fora do estabelecimento comercial (telefone, site, app) pode ser desfeito em até 7 dias, sem justificar, com devolução imediata do que já foi pago.',
      fonte: 'CDC (Lei 8.078/1990), art. 49',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'como-exercer-o-arrependimento',
      titulo: 'Como exercer o arrependimento',
      tipoPrazo: 'regulamento',
      descricao: 'Pode ser pelo mesmo canal da contratação. A própria empresa, não você, tem que avisar o banco ou a operadora do cartão pra cobrança não entrar na fatura.',
      fonte: 'Decreto 7.962/2013, art. 5º',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'fidelidade-em-telecom-maximo-12-meses',
      titulo: 'Fidelidade em telecom, máximo 12 meses',
      tipoPrazo: 'regulamento',
      descricao: 'A multa de fidelidade é proporcional ao tempo que falta, nunca maior que o próprio benefício dado. Renovação automática sem seu consentimento expresso é vedada.',
      fonte: 'Resolução Anatel 765/2023 (RGC), arts. 36 a 38',
      url: 'https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'cancelar-tv-por-assinatura-por-telefone-ou-internet',
      titulo: 'Cancelar TV por assinatura por telefone ou internet',
      tipoPrazo: 'legal',
      descricao: 'Lei federal específica garante isso só pra TV por assinatura hoje. Pra streaming e outras assinaturas, a mesma regra ainda é só projeto de lei.',
      fonte: 'Lei 13.828/2019, que altera a Lei 12.485/2011, art. 33, VII',
      url: 'https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2019/Lei/L13828.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'reclamacao-no-consumidor-gov-br',
      titulo: 'Reclamação no consumidor.gov.br',
      tipoPrazo: 'regulamento',
      descricao: 'A empresa tem até 10 dias pra analisar e responder sua reclamação na plataforma.',
      fonte: 'consumidor.gov.br',
      url: 'https://www.consumidor.gov.br/pages/principal/?1',
      consultadoEm: '2026-11-18',
    },
  ],
  documentosProcurados: ['Comprovante do pedido de cancelamento', 'Número de protocolo', 'Contrato original'],
  naoVerificado: [
    'Se há exceção ao direito de arrependimento pra serviço digital já consumido (streaming assistido): a lei não traz essa exceção, e não há posição judicial fechada sobre o tema',
    'Lei estadual de SP nº 16.383/2017 sobre cancelamento pelo mesmo canal da contratação',
    'Status do PL 4734/2024 pode mudar rápido (estava em regime de urgência em 17/11/2026); reconferir antes de qualquer afirmação',
  ],
};

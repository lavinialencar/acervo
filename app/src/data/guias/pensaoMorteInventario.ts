// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-pensao-morte-inventario.md, reconferido em fonte
// oficial em 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md).
// Tema sensível (luto): texto sóbrio, sem frase de efeito.
export const guiaPensaoMorteInventario: Guia = {
  id: 'pensao-morte-inventario',
  evento: 'pensao-morte-inventario',
  titulo: 'Faleceu um familiar',
  resumo: 'Pensão por morte e inventário: os prazos que mudam o que a família recebe, sem calcular valor nenhum.',
  passos: [
    {
      titulo: 'Quem tem direito à pensão por morte',
      tipoPrazo: 'legal',
      descricao:
        'Cônjuge, companheiro e filho não emancipado (menor de 21 anos, ou inválido, ou com deficiência) vêm primeiro. Só se não houver ninguém dessa classe, a vez passa pros pais, depois pros irmãos.',
      fonte: 'Lei 8.213/1991, art. 16',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm',
      consultadoEm: '2026-11-18',
    },
    {
      titulo: 'Pensão por morte não tem carência',
      tipoPrazo: 'legal',
      descricao:
        'Não precisa de um número mínimo de contribuições. Basta que a pessoa falecida tivesse qualidade de segurado no momento da morte.',
      fonte: 'Lei 8.213/1991, art. 26, I',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm',
      consultadoEm: '2026-11-18',
    },
    {
      titulo: 'Pedir a pensão: filho menor de 16 anos',
      tipoPrazo: 'legal',
      descricao:
        'Pedindo em até 180 dias do óbito, a pensão é paga desde a data da morte. Passado o prazo, paga só a partir da data do pedido, sem perder o direito, só as parcelas do meio.',
      fonte: 'Lei 8.213/1991, art. 74, I (redação da Lei 13.846/2019)',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm',
      consultadoEm: '2026-11-18',
      prazoDiasAPartirDoEvento: 180,
    },
    {
      titulo: 'Pedir a pensão: demais dependentes',
      tipoPrazo: 'legal',
      descricao:
        'Cônjuge, companheiro e dependentes maiores de 16 anos: pedindo em até 90 dias do óbito, a pensão é paga desde a data da morte.',
      fonte: 'Lei 8.213/1991, art. 74, I (redação da Lei 13.846/2019)',
      url: 'http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm',
      consultadoEm: '2026-11-18',
      prazoDiasAPartirDoEvento: 90,
    },
    {
      titulo: 'Duração da pensão do cônjuge ou companheiro',
      tipoPrazo: 'legal',
      descricao:
        'Com 18 contribuições e 2 anos de casamento ou união, a duração varia pela idade na data do óbito: de 3 anos (até 20 anos) até vitalícia (44 anos ou mais). Sem cumprir isso, dura só 4 meses.',
      fonte: 'Lei 8.213/1991, art. 77, §2º, V (redação da Lei 13.135/2015)',
      url: 'https://www.planalto.gov.br/ccivil_03/_Ato2015-2018/2015/Lei/L13135.htm',
      consultadoEm: '2026-11-18',
    },
    {
      titulo: 'Abrir o inventário',
      tipoPrazo: 'legal',
      descricao:
        'O inventário precisa ser aberto em até 2 meses a contar do óbito. O juiz pode prorrogar, de ofício ou a pedido.',
      fonte: 'CPC (Lei 13.105/2015), art. 611',
      url: 'http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm',
      consultadoEm: '2026-11-18',
      prazoMesesAPartirDoEvento: 2,
    },
    {
      titulo: 'Concluir o inventário',
      tipoPrazo: 'legal',
      descricao: 'Depois de aberto, o inventário precisa terminar nos 12 meses seguintes. O juiz pode prorrogar.',
      fonte: 'CPC (Lei 13.105/2015), art. 611',
      url: 'http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm',
      consultadoEm: '2026-11-18',
      // Sem prazoMesesAPartirDoEvento de propósito: o art. 611 diz "ultimando-se nos 12
      // meses subsequentes" à instauração, não ao óbito. A data de abertura não é a do
      // evento marcado, então este passo fica só pra consulta (correção de 29/11/2026).
    },
    {
      titulo: 'Inventário extrajudicial só sem testamento',
      tipoPrazo: 'legal',
      descricao:
        'Pra fazer o inventário em cartório (mais rápido), todos os herdeiros precisam ser capazes, estar de acordo, e não pode haver testamento. Havendo testamento ou herdeiro incapaz, é sempre judicial, sem exceção na lei.',
      fonte: 'CPC, art. 610; Lei 11.441/2007',
      url: 'http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm',
      consultadoEm: '2026-11-18',
    },
    {
      titulo: 'ITCMD: imposto estadual, sem valor calculado aqui',
      tipoPrazo: 'regulamento',
      descricao:
        'Cada estado tem sua própria alíquota e prazo pro ITCMD, até o teto nacional de 8%. O Acervo nunca calcula o valor, só aponta que existe e que atrasar o inventário pode gerar multa sobre esse imposto.',
      fonte: 'Resolução do Senado Federal nº 9/1992; EC 132/2023',
      url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm',
      consultadoEm: '2026-11-18',
    },
  ],
  documentosProcurados: [
    'Certidão de óbito',
    'RG e CPF do falecido e dos herdeiros',
    'Certidão de casamento ou união estável',
    'Certidão de nascimento dos filhos dependentes',
    'CTPS e comprovantes de contribuição do falecido',
    'Testamento, se houver',
    'Matrícula de imóveis e documentos de bens móveis',
    'Última declaração de IR do falecido',
    'Dados bancários do dependente',
  ],
  naoVerificado: [
    'Se existe prazo legal (e não só prática) pra avisar banco, plano de saúde ou empregador do óbito',
    'Percentual exato de 8% do teto do ITCMD no texto literal da Resolução do Senado 9/1992 (a existência e a data da resolução estão confirmadas, o número em si ainda não)',
    'Prazo e multa de pagamento do ITCMD por atraso, que varia por Sefaz estadual',
  ],
};

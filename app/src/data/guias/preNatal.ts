// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-pre-natal.md, reconferido em fonte oficial em
// 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md). Guia de
// referência: direitos da gestação, sem data de evento única que sirva de
// âncora limpa pra gerar pendência automática (ver guia "filho" pros prazos
// de ação logo após o nascimento).
export const guiaPreNatal: Guia = {
  id: 'pre-natal',
  evento: 'pre-natal',
  titulo: 'Pré-natal e direitos da gestante',
  resumo: 'O que a lei garante na gravidez: estabilidade, licença, consulta e carência de plano, sem calcular nada.',
  passos: [
    {
      id: 'estabilidade-no-emprego',
      titulo: 'Estabilidade no emprego',
      tipoPrazo: 'legal',
      descricao:
        'Veda demissão sem justa causa desde a confirmação da gravidez até 5 meses depois do parto. O STF entende que vale mesmo que a empresa não soubesse da gravidez (Tema 497).',
      fonte: 'ADCT, art. 10, II, "b"; CLT, art. 391-A',
      url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm',
      consultadoEm: '2026-11-18',
      naoVerificado: true,
    },
    {
      id: 'licenca-maternidade',
      titulo: 'Licença-maternidade',
      tipoPrazo: 'legal',
      descricao:
        '120 dias, sem prejuízo do emprego nem do salário. Começa entre 28 dias antes do parto e a data do parto, por atestado médico. Parto antecipado não reduz os 120 dias.',
      fonte: 'CLT, art. 392',
      url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'prorrogacao-pra-180-dias',
      titulo: 'Prorrogação pra 180 dias',
      tipoPrazo: 'regulamento',
      descricao:
        '60 dias a mais, só se a empresa aderir ao Programa Empresa Cidadã. O pedido tem que ser feito até o fim do primeiro mês depois do parto. Não é automático em toda empresa.',
      fonte: 'Lei 11.770/2008, art. 1º, §1º, I',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11770.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'dispensa-pra-consulta-e-exame',
      titulo: 'Dispensa pra consulta e exame',
      tipoPrazo: 'legal',
      descricao: 'Dispensa do trabalho, sem perder salário, pra no mínimo 6 consultas médicas durante a gravidez.',
      fonte: 'CLT, art. 392, §4º, II',
      url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'carencia-do-plano-de-saude-pra-parto',
      titulo: 'Carência do plano de saúde pra parto',
      tipoPrazo: 'legal',
      descricao:
        'A operadora pode cobrar, no máximo, 300 dias de carência pra parto a termo, 180 dias pros demais casos e 24 horas pra urgência e emergência. Pode cobrar menos, nunca mais.',
      fonte: 'Lei 9.656/1998, art. 12, V',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9656.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'direito-a-duas-maternidades-de-referencia',
      titulo: 'Direito a duas maternidades de referência',
      tipoPrazo: 'legal',
      descricao:
        'Quem é atendida pelo SUS tem direito a saber, ainda na gravidez, qual maternidade vai fazer o parto e qual é a de referência pra intercorrência.',
      fonte: 'Lei 11.634/2007, art. 1º',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11634.htm',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'direito-a-acompanhante-no-parto',
      titulo: 'Direito a acompanhante no parto',
      tipoPrazo: 'legal',
      descricao: 'A gestante e a parturiente têm direito a 1 acompanhante, escolhido por ela, no pré-natal, no trabalho de parto e no pós-parto imediato. Desde 2023, em consulta, exame ou procedimento, em unidade pública ou particular, toda mulher pode levar um acompanhante maior de idade.',
      fonte: 'ECA (Lei 8.069/1990), art. 8º, § 6º, e Lei 8.080/1990, art. 19-J (redação da Lei 14.737/2023)',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm',
      consultadoEm: '2026-12-11',
    },
    {
      id: 'caderneta-da-gestante',
      titulo: 'Caderneta da Gestante',
      tipoPrazo: 'sem_prazo',
      descricao:
        'A solicitação é feita pelo Meu SUS Digital, com conta gov.br prata ou ouro. Não é só entrega automática na UBS: existe um pedido formal, digital ou físico.',
      fonte: 'gov.br, "Solicitar a caderneta da gestante"',
      url: 'https://www.gov.br/pt-br/servicos/solicitar-a-caderneta-da-gestante',
      consultadoEm: '2026-11-18',
    },
  ],
  documentosProcurados: [
    'Cartão Nacional de Saúde (Cartão SUS)',
    'Caderneta da Gestante',
    'Atestado médico com data provável do parto',
    'Comprovante de inscrição no pré-natal',
    'Carteira do plano de saúde, se houver',
  ],
  naoVerificado: [
    'Texto literal do ADCT art. 10, II, "b" (confirmado só por citação direta no art. 391-A da CLT, o arquivo da Constituição é grande demais pra extração completa)',
    'Se a "Rede Alyne" (7 consultas) já substituiu oficialmente, em todo o país, o padrão de 6 consultas da Rede Cegonha',
    'Prazo adicional de 45 dias pra mãe registrar quando o pai está impedido',
    'Decreto que detalha acomodação e alimentação do acompanhante de parto',
  ],
};

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-cnh-vencida.md, lida na fonte oficial em 29/11/2026.
// Nasceu no site de guias (site/src/guias/cnh-vencida-o-que-fazer.ts) e veio pro app em
// 29/11/2026, com o ok dela ("Sim, leva"). O site agora puxa estes passos
// com `de:`: o texto, o tipo de prazo e a fonte moram só aqui.
export const guiaCnhVencida: Guia = {
  id: "cnh-vencida",
  evento: "cnh-vencida",
  titulo: "CNH vencida: o que fazer e até quando pode dirigir",
  resumo: "A CNH vence junto com o exame médico. Nos primeiros 30 dias depois do vencimento não há a infração de dirigir com ela vencida. Depois disso, há. Aqui estão a validade por idade, a prorrogação de 2026 e o que a renovação exige.",
  perguntaData: "Qual é a data de validade da sua CNH?",
  passos: [
    {
      id: "10-5-ou-3-anos-conforme-a-idade",
      titulo: "10, 5 ou 3 anos, conforme a idade",
      tipoPrazo: "legal",
      descricao: "O exame médico é renovado a cada 10 anos por quem tem menos de 50 anos, a cada 5 anos por quem tem de 50 a 69, e a cada 3 anos a partir dos 70. O médico pode indicar um prazo menor se houver doença que possa piorar a capacidade de dirigir.",
      fonte: "Código de Trânsito Brasileiro, art. 147, §§ 2º e 4º, e art. 159, § 10",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
      consultadoEm: "2026-11-29",
    },
    {
      id: "cnh-antiga-vale-ate-a-data-impressa",
      titulo: "CNH antiga vale até a data impressa",
      tipoPrazo: "legal",
      descricao: "Esses prazos vieram com a Lei 14.071/2020. A CNH emitida antes de a lei entrar em vigor manteve a validade que já tinha. Vale a data que está no documento.",
      fonte: "Lei 14.071/2020, art. 4º",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14071.htm",
      consultadoEm: "2026-11-29",
    },
    {
      id: "o-detran-avisa-30-dias-antes",
      titulo: "O Detran avisa 30 dias antes",
      tipoPrazo: "legal",
      descricao: "O Detran do estado tem de mandar, por meio eletrônico, um aviso de vencimento 30 dias antes da data de validade. É uma obrigação do órgão.",
      fonte: "Código de Trânsito Brasileiro, art. 159, § 12",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
      consultadoEm: "2026-11-29",
    },
    {
      id: "ate-30-dias-do-vencimento-nao-ha-a-infracao",
      titulo: "Até 30 dias do vencimento, não há a infração",
      tipoPrazo: "legal",
      descricao: "A infração de dirigir com a CNH vencida só existe quando ela está vencida há mais de 30 dias. Esses 30 dias não renovam a carteira: ela continua vencida e precisa ser renovada.",
      fonte: "Código de Trânsito Brasileiro, art. 162, V",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
      consultadoEm: "2026-11-29",
      prazoDiasAPartirDoEvento: 30,
    },
    {
      id: "passou-de-30-dias-infracao-gravissima",
      titulo: "Passou de 30 dias: infração gravíssima",
      tipoPrazo: "legal",
      descricao: "É infração gravíssima, com multa de R$ 293,47 e 7 pontos. O carro fica retido até chegar outra pessoa com habilitação pra dirigir.",
      fonte: "Código de Trânsito Brasileiro, arts. 162, V, 258, I, e 259, I",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
      consultadoEm: "2026-11-29",
    },
    {
      id: "vencimento-de-5-6-a-8-12-2026-vale-ate-9-12-2026",
      titulo: "Vencimento de 5/6 a 8/12/2026: vale até 9/12/2026",
      tipoPrazo: "regulamento",
      descricao: "A CNH com vencimento entre 5 de junho e 8 de dezembro de 2026 teve a validade prorrogada até 9 de dezembro de 2026. Depois dessa data, há mais 30 dias pra renovar. Não precisa pedir nada nem tirar documento novo. A prorrogação não vale pra quem está com o direito de dirigir suspenso ou cassado.",
      fonte: "Deliberação Contran 279/2026, aprovada pela Resolução Contran 1.033/2026",
      url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/deliberacoes/deliberacao2792026.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      id: "vale-como-identidade-mesmo-vencida",
      titulo: "Vale como identidade mesmo vencida",
      tipoPrazo: "sem_prazo",
      descricao: "A lei diz que a CNH equivale a documento de identidade em todo o país. A resolução do Contran completa: quando a CNH vence, ela deixa de valer só pra dirigir e continua valendo como documento oficial de identificação.",
      fonte: "Código de Trânsito Brasileiro, art. 159, III, e Resolução Contran 1.020/2025, art. 8º, § 1º",
      url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      id: "os-exames-da-renovacao",
      titulo: "Os exames da renovação",
      tipoPrazo: "regulamento",
      descricao: "Todo mundo faz o exame de aptidão física e mental. Quem tem categoria C, D ou E faz também o exame toxicológico. Quem exerce atividade remunerada ao volante faz ainda a avaliação psicológica.",
      documentos: ["Exame de aptidão física e mental","Exame toxicológico, se for categoria C, D ou E","Avaliação psicológica, se dirige por trabalho remunerado"],
      fonte: "Resolução Contran 1.020/2025, art. 92, e Código de Trânsito Brasileiro, art. 148-A",
      url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf",
      consultadoEm: "2026-11-29",
    },
    {
      id: "multa-em-aberto-trava-a-renovacao",
      titulo: "Multa em aberto trava a renovação",
      tipoPrazo: "legal",
      descricao: "A renovação só é feita depois de pagos os débitos que estão no seu prontuário de condutor.",
      fonte: "Código de Trânsito Brasileiro, art. 159, § 8º",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
      consultadoEm: "2026-11-29",
    },
    {
      id: "renovacao-automatica-ainda-pede-exame-medico",
      titulo: "Renovação automática ainda pede exame médico",
      tipoPrazo: "legal",
      descricao: "Quem está no Registro Nacional Positivo de Condutores, o cadastro de quem passou 12 meses sem infração com pontos, tem a CNH renovada automaticamente no fim da validade. Desde a Lei 15.428/2026, essa renovação dispensa os outros procedimentos, mas não o exame de aptidão física e mental. Entrar no cadastro depende de autorização sua.",
      fonte: "Código de Trânsito Brasileiro, art. 268-A, caput, §§ 2º e 7º",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
      consultadoEm: "2026-11-29",
    },
    {
      id: "cnh-vencida-ha-anos-nao-e-cancelada-por-isso",
      titulo: "CNH vencida há anos não é cancelada por isso",
      tipoPrazo: "regulamento",
      descricao: "A resolução do Contran lista os casos em que a CNH é cancelada: a pedido do condutor, por irregularidade na emissão ou por infração durante a Permissão para Dirigir. O vencimento não está entre eles. E a lista de exames da renovação não muda conforme o tempo de vencimento.",
      fonte: "Resolução Contran 1.020/2025, arts. 7º e 92",
      url: "https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf",
      consultadoEm: "2026-11-29",
    },
  ],
  documentosProcurados: ["Exame de aptidão física e mental, feito no lugar onde você mora","Exame toxicológico, se você tem categoria C, D ou E","Avaliação psicológica, se você dirige por trabalho remunerado","Multas e outros débitos do prontuário pagos","Autorização pro Registro Nacional Positivo de Condutores, se quiser a renovação automática"],
  naoVerificado: ["Como a renovação automática com exame médico funciona na prática: onde fazer o exame e como o resultado entra no sistema.","O canal de renovação, as taxas e o preço do exame em cada Detran.","Se alguma norma depois da Resolução Contran 1.020/2025 voltou a exigir curso ou prova pra CNH vencida há muito tempo. Não achamos.","Se haverá nova prorrogação depois da Deliberação Contran 279/2026.","Se cada lugar que pede identidade, como companhia aérea, banco ou seção eleitoral, aceita a CNH vencida na prática."],
};

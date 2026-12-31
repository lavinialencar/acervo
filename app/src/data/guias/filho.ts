// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/hub-vida-adulta-dossie-e-filho.md, seção "Guia 'filho'" (pesquisa de 05/10/2026).
// PL = legal, PR = pratica/recomendado, SP = sem_prazo, no original.
export const guiaFilho: Guia = {
  id: 'filho',
  evento: 'filho',
  titulo: 'Filho: do parto ao primeiro ano',
  resumo:
    'Documentos e prazos do nascimento ao primeiro ano: registro, plano de saúde, licença, vacinas e benefícios.',
  passos: [
    {
      id: 'licenca-paternidade',
      titulo: 'Licença-paternidade',
      tipoPrazo: 'legal',
      descricao:
        'Pra quem tem carteira, a partir de 01/01/2027 (Lei 15.371/2026): 10 dias em 2027, 15 em 2028, 20 em 2029. Os 20 dependem de meta fiscal; se ela não for cumprida, só valem a partir do segundo ano seguinte ao do cumprimento (art. 11). Até 31/12/2026: 5 dias consecutivos (CLT art. 473, III; ADCT art. 10, parágrafo 1º). Empresa Cidadã soma 15 dias, se a empresa aderiu e o empregado pedir em até 2 dias úteis depois do parto, comprovando participação em orientação sobre paternidade responsável (Lei 11.770/2008, art. 1º). A partir de 2027, doméstico, autônomo e MEI recebem o salário-paternidade direto do INSS, com pedido no Meu INSS ou no 135 (Lei 8.213/1991, art. 73-E).',
      fonte: 'Lei 15.371/2026, arts. 8º e 11; CLT art. 473, III; ADCT art. 10 §1º; Lei 11.770/2008, art. 1º; INSS, notícia de 23/12/2026',
      url: 'https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15371.htm',
      dataNorma: '2026-03-31',
      consultadoEm: '2026-12-31',
      validaAte: '2027-12-31',
    },
    {
      id: 'registro-de-nascimento-dnv-e-certidao',
      titulo: 'Registro de nascimento (DNV e certidão)',
      tipoPrazo: 'legal',
      descricao:
        '15 dias para registrar, até 3 meses se residir a mais de 30 km do cartório (Lei 6.015/1973, art. 50). Certidão e a primeira via são gratuitas (art. 30). Quem declara é o pai ou a mãe; se um faltar, o outro tem mais 45 dias.',
      documentos: ['Declaração de Nascido Vivo (via amarela)'],
      fonte: 'Lei 6.015/1973, arts. 30 e 50',
      consultadoEm: '2026-10-05',
      prazoDiasAPartirDoEvento: 15,
    },
    {
      id: 'incluir-no-plano-de-saude',
      titulo: 'Incluir no plano de saúde',
      tipoPrazo: 'legal',
      descricao:
        'Até 30 dias do nascimento, sem cumprir carência de novo e sem alegação de doença preexistente (Lei 9.656/1998, art. 12, III, b). Exige que o plano já tenha cobertura obstétrica.',
      fonte: 'Lei 9.656/1998, art. 12, III, b',
      consultadoEm: '2026-10-05',
      prazoDiasAPartirDoEvento: 30,
    },
    {
      id: 'licenca-e-salario-maternidade',
      titulo: 'Licença e salário-maternidade',
      tipoPrazo: 'legal',
      descricao:
        '120 dias (CLT art. 392; Lei 8.213/1991, art. 71). Empresa Cidadã soma 60 dias, se pedido até o fim do primeiro mês. Carência: desde 5/4/2024, depois de o STF derrubar a exigência (ADI 2110), o salário-maternidade não exige carência de nenhuma segurada (IN PRES/INSS 128/2022, art. 195, VI); continua exigida a qualidade de segurada. A página de serviço do gov.br ainda cita 10 meses e está desatualizada.',
      fonte: 'CLT art. 392; Lei 8.213/1991, art. 71; IN PRES/INSS 128/2022, art. 195, VI (IN 188/2025)',
      url: 'https://portalin.inss.gov.br/in/113',
      consultadoEm: '2026-11-29',
    },
    {
      id: 'teste-do-pezinho',
      titulo: 'Teste do pezinho',
      tipoPrazo: 'pratica',
      descricao:
        'Da 48ª hora até o 5º dia de vida; depois disso, "quanto mais cedo melhor". Gratuito no SUS.',
      fonte: 'Ministério da Saúde',
      consultadoEm: '2026-10-05',
      prazoDiasAPartirDoEvento: 5,
    },
    {
      id: 'vacinas-do-calendario-nacional-primeiro-ano',
      titulo: 'Vacinas do calendário nacional (primeiro ano)',
      tipoPrazo: 'pratica',
      descricao:
        '2 meses: penta, VIP, rotavírus, pneumocócica. 3 meses: meningocócica C. Rotavírus tem limite fixo de idade: 1ª dose até 11 meses e 29 dias, 2ª dose até 23 meses e 29 dias. 6 meses: influenza e covid. 9 meses: febre amarela. 12 meses: tríplice viral. Vacinar é obrigatório nos casos recomendados pelo calendário (ECA art. 14 §1º); os meses exatos são recomendação, não lei.',
      fonte: 'Ministério da Saúde, calendário nacional de vacinação; ECA art. 14 §1º',
      consultadoEm: '2026-10-05',
      naoVerificado: true,
    },
    {
      id: 'salario-familia',
      titulo: 'Salário-família',
      tipoPrazo: 'sem_prazo',
      descricao:
        'R$ 67,54 por filho até 14 anos, para quem recebe até R$ 1.980,38 por mês (Portaria MPS/MF 13/2026, valores de 2026).',
      fonte: 'Portaria MPS/MF 13/2026',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'dependente-no-imposto-de-renda',
      titulo: 'Dependente no Imposto de Renda',
      tipoPrazo: 'sem_prazo',
      descricao:
        'O filho precisa de CPF para entrar como dependente. Dedução anual de R$ 2.275,08 por dependente (tabela de 2026). Vale até 21 anos, ou 24 se estiver cursando faculdade.',
      fonte: 'Tabela do IRPF 2026',
      consultadoEm: '2026-10-05',
    },
  ],
  documentosProcurados: [
    'Declaração de Nascido Vivo (via amarela)',
    'Certidão de nascimento com CPF',
    'Comprovante de situação cadastral do CPF da criança',
    'Documento e CPF dos pais, e comprovante de residência',
    'Certidão de casamento ou escritura de união estável',
    'Cartão de vacinação ou Caderneta da Criança',
    'Resultados dos testes neonatais',
    'Cartão do plano, contrato e carta de inclusão do dependente',
    'CTPS, carnês ou GPS, e comprovante de qualidade de segurado',
    'Atestado médico com a data provável do parto',
    'Termo de guarda ou sentença de adoção, se for o caso',
    'Comprovante de adesão à Empresa Cidadã',
    'Comprovante de renda e CadÚnico',
    'Declaração de IR do ano anterior',
    'Comprovante de matrícula ou frequência escolar',
    'Passaporte dos pais e termos de autorização de viagem',
  ],
  naoVerificado: [
    'Pré-natal e Caderneta da Gestante (fora desta pesquisa)',
    'Regra de cada cartório e estado para o registro de nascimento',
    'Procedimento de paternidade tardia',
    'Valores atuais do Bolsa Família Primeira Infância',
    'Pensão alimentícia e guarda (fora da v1)',
  ],
};

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-diploma-digital-emec.md, reconferido em fonte
// oficial em 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md). Guia
// de referência, sem data de evento pessoal pra gerar pendência.
export const guiaDiplomaDigitalEmec: Guia = {
  id: 'diploma-digital-emec',
  evento: 'diploma-digital-emec',
  titulo: 'Diploma digital e consulta no e-MEC',
  resumo: 'O que é o diploma digital, quando é obrigatório, e como checar se um curso é reconhecido pelo MEC.',
  passos: [
    {
      id: 'o-que-e-o-diploma-digital',
      titulo: 'O que é o diploma digital',
      tipoPrazo: 'regulamento',
      descricao:
        'É o diploma (ou, na Residência em Saúde, o certificado de conclusão) emitido e guardado só em meio digital: um PDF (RVDD) mais um XML assinado com certificado ICP-Brasil e carimbo de tempo.',
      fonte: 'Portaria MEC nº 70/2025, que altera a Portaria MEC nº 554/2019',
      url: 'https://abmes.org.br/arquivos/legislacoes/Portaria-mec-070-2025-01-24.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'obrigatorio-so-pro-sistema-federal-de-ensino',
      titulo: 'Obrigatório só pro Sistema Federal de Ensino',
      tipoPrazo: 'regulamento',
      descricao:
        'A obrigação é da instituição emitir, não da pessoa formada. Vale pra instituições do Sistema Federal de Ensino (universidades federais e privadas reguladas pelo MEC): graduação desde 1º/07/2025. Na pós-graduação stricto sensu e na Residência em Saúde, a Portaria MEC 929/2025 adiou a data de 2/01/2026: o prazo passou a ser de até 180 dias depois que o MEC publicar a atualização técnica do padrão do diploma digital.',
      fonte: 'Portaria MEC nº 70/2025, art. 14, e Portaria MEC nº 929/2025 (DOU de 31/12/2025, cópia da ABMES)',
      url: 'https://abmes.org.br/arquivos/legislacoes/Portaria-mec-929-2025-12-30.pdf',
      consultadoEm: '2026-12-11',
    },
    {
      id: 'como-acessar-o-seu-diploma-digital',
      titulo: 'Como acessar o seu diploma digital',
      tipoPrazo: 'regulamento',
      descricao:
        'O acesso é pela própria instituição de ensino, num ambiente virtual de acesso restrito, não por um portal único do MEC.',
      fonte: 'Portaria MEC nº 554/2019, art. 9º (redação da Portaria 70/2025)',
      url: 'https://abmes.org.br/arquivos/legislacoes/Portaria-mec-070-2025-01-24.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'diploma-de-papel-antigo-continua-valido',
      titulo: 'Diploma de papel antigo continua válido',
      tipoPrazo: 'sem_prazo',
      descricao:
        'Não existe prazo nem obrigação de "converter" diploma de papel emitido antes da data de corte. Se pedir a versão digital depois, normalmente a instituição anula o diploma de papel e emite o digital no lugar.',
      fonte: 'Portaria MEC nº 70/2025 (ausência de cláusula retroativa)',
      url: 'https://abmes.org.br/arquivos/legislacoes/Portaria-mec-070-2025-01-24.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'verificador-oficial-do-diploma-digital',
      titulo: 'Verificador oficial do diploma digital',
      tipoPrazo: 'sem_prazo',
      descricao:
        'O verificador do MEC só confere se a estrutura do arquivo XML está correta, não confirma se o diploma é autêntico. Pra isso, o caminho é o Cadastro e-MEC, aba "Acervo Acadêmico".',
      fonte: 'MEC, verificador de diploma digital',
      url: 'https://verificadordiplomadigital.mec.gov.br/diploma',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'revalidacao-de-diploma-estrangeiro',
      titulo: 'Revalidação de diploma estrangeiro',
      tipoPrazo: 'regulamento',
      descricao:
        'Diploma de graduação estrangeiro precisa ser revalidado por universidade pública brasileira com curso equivalente. Pós-graduação stricto sensu estrangeira segue norma própria, mais recente.',
      fonte: 'LDB (Lei 9.394/1996), art. 48, §2º; Resolução CNE/CES nº 2/2024',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9394.htm',
      consultadoEm: '2026-11-18',
    },
  ],
  documentosProcurados: ['RVDD (PDF do diploma digital)', 'Arquivo XML assinado', 'Diploma de papel, se houver'],
  naoVerificado: [
    'Passo a passo exato da Consulta Avançada do e-MEC (página bloqueada por proteção antirrobô nas duas tentativas)',
    'Faixa exata de notas do Conceito Institucional (CI): a Lei do Sinaes confirma a escala de 5 níveis, mas não a tabela de interpretação',
    'Detalhes de interface da Plataforma Carolina Bori (existência confirmada em lei, página bloqueada)',
    'Se existe norma do CNE específica pra pós-graduação lato sensu estrangeira',
  ],
};

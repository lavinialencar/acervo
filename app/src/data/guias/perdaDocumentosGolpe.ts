// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-perda-documentos-golpe.md, reconferido em fonte
// oficial em 18/11/2026 (aprovado por ela em 18/11/2026, DECISOES.md). Guia
// cobre vários cenários diferentes (RG, CNH, Pix, cartão), cada um com data
// de referência própria, por isso nenhum passo gera pendência automática
// aqui — é consulta, não um evento único com um só relógio.
export const guiaPerdaDocumentosGolpe: Guia = {
  id: 'perda-documentos-golpe',
  evento: 'perda-documentos-golpe',
  titulo: 'Perdi documento ou fui vítima de golpe',
  resumo: 'RG, CNH, Pix e cartão: os prazos reais de cada situação, sem prometer isenção que não existe.',
  passos: [
    {
      id: 'boletim-de-ocorrencia',
      titulo: 'Boletim de Ocorrência',
      tipoPrazo: 'sem_prazo',
      descricao: 'Não existe lei federal fixando prazo pra registrar o B.O. de perda ou furto. O recomendado é fazer o quanto antes; o B.O. online tem a mesma validade do presencial.',
      fonte: 'Prática das Delegacias Eletrônicas estaduais',
      consultadoEm: '2026-11-18',
    },
    {
      id: '2-via-de-rg-em-sao-paulo',
      titulo: '2ª via de RG em São Paulo',
      tipoPrazo: 'regulamento',
      descricao: 'Quem já tem documento emitido no estado de São Paulo pede a 2ª via no Poupatempo, e ela já sai como Carteira de Identidade Nacional (CIN). A taxa é de uma UFESP e meia, a unidade fiscal do estado. Em 2026, isso deu R$ 57,63. Em 2027, cada UFESP vale R$ 40,07; o valor pronto da taxa não achamos até 31/12/2026. A entrega pelos Correios é à parte. Pronta em até 26 dias úteis. A isenção da taxa é só por idade, desemprego, hipossuficiência, erro de emissão ou catástrofe natural; não existe isenção por B.O. de furto ou roubo no Poupatempo.',
      fonte: 'Poupatempo, página oficial de 2ª via; Lei SP 15.266/2013, anexo; Comunicado DICAR 89/2026, da Fazenda de São Paulo',
      url: 'https://www.poupatempo.sp.gov.br/carta/4FC0FEE9-9E3F-4220-8A73-9C49BFDD7288',
      consultadoEm: '2026-12-31',
    },
    {
      id: 'isencao-de-taxa-por-desastre-natural-rg-e-cnh',
      titulo: 'Isenção de taxa por desastre natural (RG e CNH)',
      tipoPrazo: 'legal',
      descricao: 'Em São Paulo, quem teve a moradia afetada por catástrofe decretada tem 60 dias, a contar do fim do estado de calamidade, pra pedir isenção de taxa de 2ª via de RG e CNH. Não cobre perda ou roubo comum.',
      fonte: 'Lei estadual SP 15.293/2014, arts. 1º a 3º',
      url: 'https://www.al.sp.gov.br/repositorio/legislacao/lei/2014/lei-15293-08.01.2014.html',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'devolucao-de-pix-sem-precisar-provar-fraude',
      titulo: 'Devolução de Pix, sem precisar provar fraude',
      tipoPrazo: 'regulamento',
      descricao: 'Em até 90 dias corridos da transação, quem recebeu pode devolver o valor por vontade própria, sem precisar que ninguém prove fraude.',
      fonte: 'Regulamento do Pix (Resolução BCB nº 1/2020), art. 41-A',
      url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Pix_Regulation/Resolution_BCB_1.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'med-recuperar-valor-de-golpe-no-pix',
      titulo: 'MED: recuperar valor de golpe no Pix',
      tipoPrazo: 'regulamento',
      descricao: 'A transação contestada precisa ter no máximo 80 dias, contando da transação original ou de uma devolução anterior. O MED cobre fraude e golpe, mesmo que você mesma tenha autorizado por senha ou biometria; não cobre arrependimento de compra nem erro de valor.',
      fonte: 'Guia MED do Pix, versão 4.4',
      url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/versoes_futuras/Guia_MED-versao4-4.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'prazos-do-banco-dentro-do-med',
      titulo: 'Prazos do banco dentro do MED',
      tipoPrazo: 'regulamento',
      descricao: 'O banco de quem recebeu analisa a notificação em até 7 dias corridos. Se confirmar fraude, o banco de quem pagou inicia a devolução em até 72 horas, e quem recebeu efetiva em até 6 horas na maioria dos casos.',
      fonte: 'Guia MED do Pix, versão 4.4',
      url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'bloqueio-cautelar-do-valor',
      titulo: 'Bloqueio cautelar do valor',
      tipoPrazo: 'regulamento',
      descricao: 'O banco de quem recebeu pode bloquear o valor suspeito por até 72 horas, pra investigar com mais calma se é fraude mesmo.',
      fonte: 'Regulamento do Pix, art. 39-B, §4º',
      url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Pix_Regulation/Resolution_BCB_1.pdf',
      consultadoEm: '2026-11-18',
    },
    {
      id: 'reclamacao-formal-no-rdr-do-banco-central',
      titulo: 'Reclamação formal no RDR do Banco Central',
      tipoPrazo: 'regulamento',
      descricao: 'Se o banco não resolver, você pode registrar no RDR em até 45 dias corridos do fato. A instituição responde em até 10 dias úteis.',
      fonte: 'Manual de Resolução de Disputas do Pix, itens 3.2 e 3.6',
      url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/XI_Manual_de_resolucao_de_disputa.pdf',
      consultadoEm: '2026-11-18',
    },
  ],
  documentosProcurados: [
    'Boletim de Ocorrência',
    'Protocolo do pedido de 2ª via',
    'Comprovante da transação Pix contestada',
    'Protocolo do MED ou do RDR',
  ],
  naoVerificado: [
    'Número exato de horas pra bloqueio de IMEI pela Anatel (página bloqueada por verificação antirrobô)',
    'Isenção de taxa de 2ª via de RG por B.O. no Pará (não confirmada na fonte oficial, site com erro de DNS)',
    'Taxa e prazo de 2ª via de CNH no Detran-SP e Detran-PA (conteúdo bloqueado por login ou erro de conexão)',
    'Resolução CMN/BCB 4.753/2019 sobre responsabilidade por cartão clonado; regra de chargeback por bandeira',
  ],
};

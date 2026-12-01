// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/hub-vida-adulta-guias-2.md, seção 1 "Seguros e o guia 'aconteceu um sinistro'"
// (pesquisa de 05/10/2026). Base legal principal: Lei 15.040/2024, em vigor desde 11/12/2025.
export const guiaSinistro: Guia = {
  id: 'sinistro',
  evento: 'sinistro',
  titulo: 'Aconteceu um sinistro',
  resumo:
    'O que fazer e em quanto tempo depois de um sinistro de seguro: aviso, prazos da seguradora e o que guardar por caso.',
  passos: [
    {
      id: 'proteger-pessoas-e-reduzir-o-dano',
      titulo: 'Proteger pessoas e reduzir o dano',
      tipoPrazo: 'legal',
      descricao:
        'Antes de qualquer outro passo: proteger quem estiver envolvido e conter o dano. A lei trata isso como dever do segurado (contenção de danos, padrão de 20% do limite da apólice).',
      fonte: 'Lei 15.040/2024, art. 67',
      dataNorma: '2024-01-01',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'avisar-a-seguradora',
      titulo: 'Avisar a seguradora',
      tipoPrazo: 'legal',
      descricao:
        'Avisar "prontamente". A lei não fixa número de dias, mas omissão dolosa faz perder a indenização e omissão culposa reduz o valor. Guarde o protocolo do aviso.',
      fonte: 'Lei 15.040/2024, art. 66',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'nao-mexer-no-local',
      titulo: 'Não mexer no local',
      tipoPrazo: 'legal',
      descricao: 'Preservar o local e as evidências até a seguradora orientar, salvo o necessário para conter o dano.',
      fonte: 'Lei 15.040/2024, art. 68',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'esperar-a-resposta-sobre-cobertura',
      titulo: 'Esperar a resposta sobre cobertura',
      tipoPrazo: 'legal',
      descricao:
        'A seguradora tem 30 dias, a partir do aviso com todos os elementos, para dizer se cobre o sinistro. Se não responder nesse prazo, perde o direito de recusar depois.',
      fonte: 'Lei 15.040/2024, art. 86',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'receber-o-pagamento',
      titulo: 'Receber o pagamento',
      tipoPrazo: 'legal',
      descricao:
        'A indenização é paga em até 30 dias depois de aceita a cobertura. Atraso gera multa de 2% mais juros.',
      fonte: 'Lei 15.040/2024, arts. 87 e 88',
      consultadoEm: '2026-10-05',
    },
    {
      id: 'se-a-seguradora-recusar',
      titulo: 'Se a seguradora recusar',
      tipoPrazo: 'legal',
      descricao:
        'A recusa precisa vir com os documentos que a fundamentam. A partir da ciência da recusa expressa, o segurado tem 1 ano para reclamar na Justiça (prescrição). Essa é a data que o Acervo guarda: não a data do sinistro, a data em que você recebeu a recusa.',
      fonte: 'Lei 15.040/2024, arts. 83 e 126',
      consultadoEm: '2026-10-05',
    },
  ],
  documentosProcurados: [
    'Apólice e número do processo na SUSEP',
    'Protocolo do aviso de sinistro',
    'Boletim de Ocorrência, quando houver crime ou exigência da seguradora',
    'Fotos do local e dos danos',
    'Orçamentos de reparo',
    'Data em que recebeu a recusa, se houver',
    'Comprovante de pagamento da indenização',
  ],
  naoVerificado: [
    'Carência, franquia e exclusões típicas de seguro residencial, de celular, de viagem e fiança (sem fonte oficial lida)',
    'Se há seguro obrigatório de carro vigente: o SPVAT foi criado e depois revogado por leis complementares em sequência (LC 207/2024 e LC 211/2024); o efeito exato sobre a Lei 6.194 não foi confirmado',
  ],
};

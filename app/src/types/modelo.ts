// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Modelo de dados do Acervo: grafo (pessoa, item, documento, evento, regra, orgao).
// Fonte da verdade do desenho: docs/pesquisa/hub-vida-adulta-v1.md, seção "Modelo de dados".

export type TipoNo = 'pessoa' | 'item' | 'documento' | 'evento' | 'regra' | 'orgao';

export type TipoPrazo = 'legal' | 'regulamento' | 'pratica' | 'sem_prazo';

export interface No {
  id: string;
  tipo: TipoNo;
  criadoEm: string;
  atualizadoEm: string;
}

// Quem mora na casa, gente e bicho (24/12/2026, fase 1A do arquivo da vida). O
// que é gravado está em app/src/db/pessoas.ts. `parentesco` é livre: vale o que
// a pessoa escrever ("sobrinha", "madrinha").
export type Perfil = 'titular' | 'conjuge' | 'filho' | 'pai_mae' | 'pet' | 'outro';

export interface Pessoa extends No {
  tipo: 'pessoa';
  nome: string;
  perfil: Perfil;
  parentesco?: string;
  especie?: string;
  nascimento?: string;
  falecimento?: string;
}

export interface Item extends No {
  tipo: 'item';
  nome: string;
  categoria: string;
  donoId?: string;
  vigenciaInicio?: string;
  vigenciaFim?: string;
  valor?: number;
}

export interface Documento extends No {
  tipo: 'documento';
  nomeArquivo: string;
  caminhoArquivoCifrado?: string;
  tipoDocumento: string;
  validade?: string;
  tipoPrazoGuarda: TipoPrazo;
}

export interface EventoDeVida extends No {
  tipo: 'evento';
  nomeEvento: string;
  guiaId: string;
  dataInicio: string;
}

// Regra: carrega sempre a fonte e a data, como decidido em 05/10/2026.
// "O app nunca trata recomendação como obrigação."
export interface Regra extends No {
  tipo: 'regra';
  titulo: string;
  tipoPrazo: TipoPrazo;
  descricao: string;
  fonte: string;
  url?: string;
  dataNorma?: string;
  consultadoEm: string;
  validaAte?: string;
  abrangencia: 'nacional' | 'PA' | 'SP' | string;
  confianca: 'oficial_lido' | 'resumo_de_busca' | 'terceiro';
}

export interface OrgaoOficial extends No {
  tipo: 'orgao';
  nome: string;
  link: string;
  conferidoEm: string;
}

// Tabela de 2 colunas dentro de um passo (21/12/2026, item 15 da revisão de
// design): faixa e valor que, em frase corrida, viravam uma fila de números em
// negrito (idade e duração da pensão por morte). A tabela é parte do texto do
// passo: os números moram só nela, não se repetem na descricao, e quem lê só
// texto (o app, o Markdown, os dados estruturados) usa textoComTabela, de
// app/src/logic/tabelaDoPasso.ts. A fonte do passo vale pra tabela também.
export interface TabelaPasso {
  colunas: [string, string];
  linhas: [string, string][];
}

// Passo de um guia por evento. Cada passo é uma Regra em espírito,
// por isso carrega os mesmos campos de proveniência.
export interface PassoGuia {
  // Chave fixa do passo (01/12/2026): é por ela que o app guarda o "feito" e
  // monta o id da pendência. Saiu do título daquele dia e não muda mais,
  // mesmo que o título mude. Passo novo precisa de id único no guia (o teste
  // de app/src/data/guias confere).
  id: string;
  titulo: string;
  tipoPrazo: TipoPrazo;
  descricao: string;
  tabela?: TabelaPasso;
  documentos?: string[];
  fonte: string;
  url?: string;
  dataNorma?: string;
  consultadoEm: string;
  validaAte?: string;
  naoVerificado?: boolean;
  // Quando o passo tem prazo relativo claro ("N dias a partir do evento"),
  // isto permite ao app gerar uma pendência com data real ao marcar o evento.
  // Ausente quando o prazo é um período de direito (ex.: licença) ou depende
  // de outra data que não a do evento (ex.: data da notificação do órgão).
  prazoDiasAPartirDoEvento?: number;
  // Mesma ideia, mas pra prazo que a norma escreve em meses (ex. CPC art. 611,
  // "2 meses" pra abrir inventário) — não converter pra dias de cabeça, meses
  // têm tamanho variável. Nunca usar os dois campos no mesmo passo.
  prazoMesesAPartirDoEvento?: number;
}

export interface Guia {
  id: string;
  evento: string;
  titulo: string;
  resumo: string;
  // Pergunta do campo de data ao marcar o evento, quando a data que conta não é
  // "o dia do evento" (ex.: "Qual é a data de validade da sua CNH?"). Veio do
  // rótulo da linha do tempo do site em 29/11/2026. Sem ela, "Data do evento".
  perguntaData?: string;
  passos: PassoGuia[];
  documentosProcurados: string[];
  naoVerificado: string[];
}

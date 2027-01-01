-- Esquema do banco local do Acervo.
-- Modelo de grafo (ver docs/pesquisa/hub-vida-adulta-v1.md, "Modelo de dados"):
-- cada tipo de no (pessoa, item, documento, evento, regra, orgao) vira uma linha
-- em `nos`, com os campos especificos em `dados` (JSON). `arestas` liga os nos.
--
-- v0.1: sem sync, sem conta. Tudo neste banco fica so no aparelho.

CREATE TABLE IF NOT EXISTS nos (
  id TEXT PRIMARY KEY,
  tipo TEXT NOT NULL CHECK (tipo IN ('pessoa', 'item', 'documento', 'evento', 'regra', 'orgao')),
  dados TEXT NOT NULL, -- JSON com os campos especificos do tipo
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_nos_tipo ON nos (tipo);

CREATE TABLE IF NOT EXISTS arestas (
  id TEXT PRIMARY KEY,
  de_id TEXT NOT NULL REFERENCES nos (id) ON DELETE CASCADE,
  para_id TEXT NOT NULL REFERENCES nos (id) ON DELETE CASCADE,
  relacao TEXT NOT NULL, -- ex.: 'dono_de', 'documento_de', 'gerado_por_evento'
  criado_em TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_arestas_de ON arestas (de_id);
CREATE INDEX IF NOT EXISTS idx_arestas_para ON arestas (para_id);

-- Central de pendencias: cada pendencia aponta pro no que a gerou (regra, evento, documento)
-- e carrega sua propria data, pra funcionar sem depender so de notificacao
-- (decisao de 05/10/2026: iOS limita a 64 notificacoes locais pendentes).
CREATE TABLE IF NOT EXISTS pendencias (
  id TEXT PRIMARY KEY,
  titulo TEXT NOT NULL,
  descricao TEXT,
  data_vencimento TEXT NOT NULL,
  tipo_prazo TEXT NOT NULL CHECK (tipo_prazo IN ('legal', 'regulamento', 'pratica', 'sem_prazo')),
  origem_no_id TEXT REFERENCES nos (id) ON DELETE SET NULL,
  origem_guia_id TEXT, -- id do guia que gerou (app/src/data/guias), pra linkar de volta na tela de detalhe (25/11/2026)
  pessoa_id TEXT, -- de quem e: id de um no 'pessoa' (24/12/2026); nulo e "Da casa"
  concluida_em TEXT,
  criado_em TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_pendencias_vencimento ON pendencias (data_vencimento);

-- Ficha de emergencia: opt-in, nunca sincroniza (ver README, principio 2).
-- Guardada separada do grafo para poder zerar ou exportar sozinha.
CREATE TABLE IF NOT EXISTS ficha_emergencia (
  id INTEGER PRIMARY KEY CHECK (id = 1), -- uma so ficha por aparelho na v0.1
  ativa INTEGER NOT NULL DEFAULT 0,
  dados TEXT NOT NULL DEFAULT '{}', -- JSON: nome, tipo sanguineo, alergias, contato, etc.
  atualizado_em TEXT NOT NULL
);

-- A ficha de emergencia de cada pessoa da familia (01/01/2027, parte 159). A de
-- cima e a de quem usa o aparelho, a unica da tela de bloqueio. Nunca sincroniza
-- nem entra na copia.
CREATE TABLE IF NOT EXISTS fichas_emergencia (
  pessoa_id TEXT PRIMARY KEY,
  dados TEXT NOT NULL DEFAULT '{}',
  atualizado_em TEXT NOT NULL
);

-- Config geral do app (tela de Ajustes, 25/11/2026): onboarding_visto, tema.
-- Nunca dado pessoal, por isso fora do sync.
CREATE TABLE IF NOT EXISTS config (
  chave TEXT PRIMARY KEY,
  valor TEXT NOT NULL
);

-- Pessoas e pets (24/12/2026): cada um e um no `nos` de tipo 'pessoa' (nome,
-- perfil, parentesco livre, especie, nascimento, falecimento em `dados`); a
-- foto fica em `arquivos`, como a do documento. Ver app/src/db/pessoas.ts.

-- Arquivos dos documentos (29/11/2026): o documento em si e um no `nos` de
-- tipo 'documento' (nome, tipo, validade, observacao em `dados`); a foto ou o
-- PDF fica aqui, dentro do banco, igual no app de loja e no web app.
-- Nunca sincroniza (o sync leva so texto).
CREATE TABLE IF NOT EXISTS arquivos (
  id TEXT PRIMARY KEY,
  no_id TEXT NOT NULL,
  nome TEXT NOT NULL,
  mime TEXT NOT NULL,
  tamanho INTEGER NOT NULL,
  conteudo BLOB NOT NULL,
  criado_em TEXT NOT NULL,
  baixado_em TEXT -- AAAA-MM-DD em que o PDF foi baixado do Meu SUS (24/12/2026)
);

CREATE INDEX IF NOT EXISTS idx_arquivos_no ON arquivos (no_id);

-- Vacina e saude por perfil (24/12/2026): condicao, alergia, remedio, vacina e
-- cirurgia, um registro por linha, com os campos em `dados` (app/src/logic/saude.ts).
-- Fora do grafo, da sincronizacao e da copia comum. A proxima dose escrita no papel
-- vira pendencia com id `vac:<registro>:proxima`.
CREATE TABLE IF NOT EXISTS saude (
  id TEXT PRIMARY KEY,
  pessoa_id TEXT NOT NULL,
  tipo TEXT NOT NULL,
  dados TEXT NOT NULL,
  arquivado_em TEXT,
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_saude_pessoa ON saude (pessoa_id);

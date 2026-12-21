-- Contagem de visitas por origem (05/12/2026, DECISOES parte 71). Uma linha por dia, página, origem e utm_source,
-- com a soma em n. Nada da pessoa: sem IP, user agent, hora ou cookie. Criar uma vez em cada banco:
--   npx wrangler d1 execute acervo-visitas --remote --file scripts/visitas.sql
--   npx wrangler d1 execute acervo-visitas-previa --remote --file scripts/visitas.sql
CREATE TABLE IF NOT EXISTS visitas (
  dia TEXT NOT NULL,              -- AAAA-MM-DD no horário de Brasília
  pagina TEXT NOT NULL,           -- /guias/cartao-do-sus-como-tirar, sem consulta
  origem TEXT NOT NULL,           -- domínio do Referer (chatgpt.com), "direto" ou "interno"
  utm TEXT NOT NULL DEFAULT '',   -- utm_source, quando o link traz (o ChatGPT põe chatgpt.com)
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, pagina, origem, utm)
) WITHOUT ROWID;

-- Leituras por robô de IA e de busca (05/12/2026, DECISOES parte 72). Uma linha por dia, página e robô, com a soma
-- em n. O robô é um nome fixo da lista LEITORES de src/lib/contagem.mjs (ChatGPT-User, Googlebot...), nunca o user
-- agent. Gente nunca entra aqui.
CREATE TABLE IF NOT EXISTS leituras (
  dia TEXT NOT NULL,              -- AAAA-MM-DD no horário de Brasília
  pagina TEXT NOT NULL,           -- como foi pedida: /guias/x, /guias/x.md ou /llms.txt
  robo TEXT NOT NULL,             -- nome da lista LEITORES, "ChatGPT-agente" ou "Outro agente"
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, pagina, robo)
) WITHOUT ROWID;

-- Momentos contados dentro de uma página (21/12/2026, DECISOES parte 105). Uma linha por dia e evento, com a soma em
-- n. O evento é um nome fixo do código (hoje só "tenho-direito:resultado", o resultado do Tenho direito? na tela),
-- nunca texto que vem de quem visita. Nada da pessoa nem das respostas.
CREATE TABLE IF NOT EXISTS eventos (
  dia TEXT NOT NULL,              -- AAAA-MM-DD no horário de Brasília
  evento TEXT NOT NULL,           -- nome fixo, como EVENTO_RESULTADO de src/lib/contagem.mjs
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, evento)
) WITHOUT ROWID;

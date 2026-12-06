-- Contagem de visitas por origem (05/12/2026, DECISOES parte 70). Uma linha por dia, página, origem e utm_source,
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

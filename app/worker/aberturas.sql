-- Contagem de aberturas do app no navegador (18/12/2026, DECISOES parte 90). Uma linha por dia e origem, com a soma
-- em n. Nada da pessoa: sem IP, user agent, hora, cookie, endereço dentro do app nem nada do que ela guarda no Acervo.
-- É abertura por dia, não pessoa: quem abre duas vezes conta duas. Criar uma vez no banco do site:
--   npx wrangler d1 execute acervo-visitas --remote --file worker/aberturas.sql
CREATE TABLE IF NOT EXISTS aberturas_app (
  dia TEXT NOT NULL,              -- AAAA-MM-DD no horário de Brasília
  origem TEXT NOT NULL,           -- "site" (veio do acervodocs.com), "direto", "interno" ou o domínio do Referer
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (dia, origem)
) WITHOUT ROWID;

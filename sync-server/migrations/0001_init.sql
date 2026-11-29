-- Servidor de sync do Acervo. Guarda só o que precisa pra rotear o blob
-- cifrado entre aparelhos pareados; nunca guarda conteúdo legível (o servidor
-- não tem a chave de cifra, ela nunca sai do aparelho, ver app/src/sync/).

CREATE TABLE IF NOT EXISTS households (
  id TEXT PRIMARY KEY,
  -- HMAC-SHA256 da chave de cifra (app/src/sync/pareamento.ts,
  -- calcularVerificador), nunca a chave em si. Prova que quem está entrando
  -- tem a chave, não só o id (achado de segurança de 26/11/2026).
  verificador TEXT NOT NULL,
  criado_em TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS devices (
  token TEXT PRIMARY KEY,
  household_id TEXT NOT NULL REFERENCES households (id) ON DELETE CASCADE,
  criado_em TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_devices_household ON devices (household_id);

-- Um blob por "casa": última escrita vence (last-write-wins). Simples de
-- propósito pro v1; dado é texto (pendência, guia marcado), não é
-- colaboração em tempo real que precise de merge fino.
CREATE TABLE IF NOT EXISTS blobs (
  household_id TEXT PRIMARY KEY REFERENCES households (id) ON DELETE CASCADE,
  conteudo_cifrado BLOB NOT NULL,
  atualizado_em TEXT NOT NULL,
  atualizado_por_device TEXT NOT NULL
);

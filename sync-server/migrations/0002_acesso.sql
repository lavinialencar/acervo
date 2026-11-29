-- Quem pode sincronizar (29/11/2026, decisão dela: cobrança na estreia).
-- Uma linha por "casa" que pagou. O servidor continua sem saber quem é a
-- pessoa: a casa é só o householdId aleatório do pareamento. A fonte de
-- pagamento (loja ou checkout do web app) é consultada e o resultado fica
-- guardado aqui, pra não perguntar a cada sync.
CREATE TABLE IF NOT EXISTS acessos (
  household_id TEXT PRIMARY KEY REFERENCES households (id) ON DELETE CASCADE,
  -- 'assinatura' (mensal ou anual: tem fim), 'vitalicio' (sem fim) ou
  -- 'cortesia' (liberado à mão, ex.: testadores; sem fim até alguém tirar).
  -- A fonte de pagamento diz só se tem data de fim, não o período, por isso
  -- mensal e anual são o mesmo plano aqui (29/11/2026, entrou o anual).
  plano TEXT NOT NULL CHECK (plano IN ('assinatura', 'vitalicio', 'cortesia')),
  valido_ate TEXT, -- NULL = sem fim
  origem TEXT NOT NULL, -- de onde veio a confirmação (ex.: 'manual', nome da fonte de pagamento)
  conferido_em TEXT NOT NULL -- última vez que a fonte de pagamento confirmou
);

// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Servidor de sync do Acervo (decisão de 22-23/11/2026, DECISOES.md).
// Guarda só o blob cifrado de cada "casa" (household) e roteia aparelho pra
// aparelho por um token. Nunca vê o conteúdo: a chave de cifra fica só nos
// aparelhos (app/src/sync/criptografia.ts), nunca chega aqui.
export interface Env {
  DB: D1Database;
  // "ligada" só no servidor oficial. Quem hospeda o próprio servidor (AGPL,
  // grátis) deixa como está: sem cobrança, todo pareamento sincroniza.
  COBRANCA?: string;
  // RevenueCat (decisão dela em 29/11/2026: "Sim, RevenueCat"). A chave é
  // secreta (wrangler secret put REVENUECAT_SECRET), da API v2, só com a
  // permissão customer_information:customers:read. Projeto e entitlement
  // ficam em [vars] no wrangler.toml.
  REVENUECAT_SECRET?: string;
  REVENUECAT_PROJETO?: string;
  REVENUECAT_ENTITLEMENT?: string;
}

const TAMANHO_MAXIMO_BLOB = 2 * 1024 * 1024; // 2 MB. Sync é texto (pendência, guia marcado), não mídia.

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === 'POST' && url.pathname === '/pareamento/iniciar') {
      return pareamentoIniciar(request, env);
    }
    if (request.method === 'POST' && url.pathname === '/pareamento/entrar') {
      return pareamentoEntrar(request, env);
    }
    if (request.method === 'PUT' && url.pathname === '/sync') {
      return syncEnviar(request, env);
    }
    if (request.method === 'GET' && url.pathname === '/sync') {
      return syncBaixar(request, env);
    }
    if (request.method === 'GET' && url.pathname === '/acesso') {
      return acessoDaCasa(request, env);
    }
    return new Response('Não encontrado', { status: 404 });
  },
};

// Formato do verificador (app/src/sync/pareamento.ts, calcularVerificador):
// HMAC-SHA256 em hex, 32 bytes = 64 caracteres. Nunca a chave em si.
const VERIFICADOR_REGEX = /^[0-9a-f]{64}$/;

// Comparação em tempo constante: evita que a diferença de tempo de resposta
// vaze, byte a byte, se o verificador recebido está certo (ataque de timing).
// `timingSafeEqual` do Node não existe no runtime do Worker, por isso esta
// versão manual.
function compararConstante(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diferenca = 0;
  for (let i = 0; i < a.length; i++) {
    diferenca |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diferenca === 0;
}

// Primeiro aparelho: cria a "casa" com o householdId que ele mesmo gerou
// (app/src/sync/pareamento.ts), recebe de volta um token de aparelho.
async function pareamentoIniciar(request: Request, env: Env): Promise<Response> {
  const corpo = await request.json<{ householdId?: string; verificador?: string }>().catch(() => null);
  const householdId = corpo?.householdId;
  const verificador = corpo?.verificador;
  if (!householdId || !/^[0-9A-Z]{4,16}$/.test(householdId)) {
    return Response.json({ erro: 'householdId inválido' }, { status: 400 });
  }
  if (!verificador || !VERIFICADOR_REGEX.test(verificador)) {
    return Response.json({ erro: 'verificador inválido' }, { status: 400 });
  }

  const existente = await env.DB.prepare('SELECT id FROM households WHERE id = ?').bind(householdId).first();
  if (existente) {
    return Response.json({ erro: 'Este código já está em uso. Gere um código novo.' }, { status: 409 });
  }

  const agora = new Date().toISOString();
  const deviceToken = crypto.randomUUID();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO households (id, verificador, criado_em) VALUES (?, ?, ?)').bind(
      householdId,
      verificador,
      agora
    ),
    env.DB.prepare('INSERT INTO devices (token, household_id, criado_em) VALUES (?, ?, ?)').bind(
      deviceToken,
      householdId,
      agora
    ),
  ]);

  return Response.json({ deviceToken });
}

// Segundo aparelho (e seguintes): entra numa casa que já existe, a partir do
// householdId que tirou do código de pareamento que o primeiro aparelho
// mostrou. Exige também o verificador (prova de que tem a chave, não só o
// id): achado de segurança de 26/11/2026, ver comentário em `households`
// na migration e `calcularVerificador` em app/src/sync/pareamento.ts.
async function pareamentoEntrar(request: Request, env: Env): Promise<Response> {
  const corpo = await request.json<{ householdId?: string; verificador?: string }>().catch(() => null);
  const householdId = corpo?.householdId;
  const verificador = corpo?.verificador;
  if (!householdId || !verificador) {
    return Response.json({ erro: 'householdId ou verificador inválido' }, { status: 400 });
  }

  const casa = await env.DB.prepare('SELECT verificador FROM households WHERE id = ?')
    .bind(householdId)
    .first<{ verificador: string }>();
  // Mesma mensagem de erro pra id inexistente e pra verificador errado: não
  // dá pra um atacante descobrir, só pela resposta, se chegou a acertar o id.
  if (!casa || !compararConstante(casa.verificador, verificador)) {
    return Response.json({ erro: 'Código de pareamento não encontrado.' }, { status: 404 });
  }

  const deviceToken = crypto.randomUUID();
  await env.DB.prepare('INSERT INTO devices (token, household_id, criado_em) VALUES (?, ?, ?)')
    .bind(deviceToken, householdId, new Date().toISOString())
    .run();

  return Response.json({ deviceToken });
}

async function householdDoToken(request: Request, env: Env): Promise<string | null> {
  const auth = request.headers.get('Authorization') ?? '';
  const token = auth.startsWith('Bearer ') ? auth.slice('Bearer '.length) : null;
  if (!token) return null;
  const device = await env.DB.prepare('SELECT household_id FROM devices WHERE token = ?')
    .bind(token)
    .first<{ household_id: string }>();
  return device?.household_id ?? null;
}

async function syncEnviar(request: Request, env: Env): Promise<Response> {
  const householdId = await householdDoToken(request, env);
  if (!householdId) return Response.json({ erro: 'Não autenticado' }, { status: 401 });
  const bloqueio = await bloqueioPorPagamento(env, householdId);
  if (bloqueio) return bloqueio;

  const corpo = await request.arrayBuffer();
  if (corpo.byteLength === 0 || corpo.byteLength > TAMANHO_MAXIMO_BLOB) {
    return Response.json({ erro: 'Tamanho de blob inválido' }, { status: 413 });
  }

  const token = request.headers.get('Authorization')!.slice('Bearer '.length);

  await env.DB.prepare(
    `INSERT INTO blobs (household_id, conteudo_cifrado, atualizado_em, atualizado_por_device)
     VALUES (?, ?, ?, ?)
     ON CONFLICT (household_id) DO UPDATE SET
       conteudo_cifrado = excluded.conteudo_cifrado,
       atualizado_em = excluded.atualizado_em,
       atualizado_por_device = excluded.atualizado_por_device`
  )
    .bind(householdId, corpo, new Date().toISOString(), token)
    .run();

  return new Response(null, { status: 204 });
}

async function syncBaixar(request: Request, env: Env): Promise<Response> {
  const householdId = await householdDoToken(request, env);
  if (!householdId) return Response.json({ erro: 'Não autenticado' }, { status: 401 });
  const bloqueio = await bloqueioPorPagamento(env, householdId);
  if (bloqueio) return bloqueio;

  const linha = await env.DB.prepare('SELECT conteudo_cifrado, atualizado_em FROM blobs WHERE household_id = ?')
    .bind(householdId)
    .first<{ conteudo_cifrado: ArrayBuffer | number[]; atualizado_em: string }>();

  if (!linha) return new Response(null, { status: 204 });

  return new Response(paraBytes(linha.conteudo_cifrado), {
    headers: { 'Content-Type': 'application/octet-stream', 'X-Atualizado-Em': linha.atualizado_em },
  });
}

// Cobrança (29/11/2026, decisão dela: "Quero na estreia"). O pareamento
// continua livre; o que é pago é a sincronização em si (PUT e GET /sync).
// A casa paga uma vez (vitalício) ou assina (mensal ou anual), e vale pra todos os aparelhos
// dela. O servidor guarda só o resultado da conferência na tabela `acessos`.

export interface AcessoConsultado {
  plano: 'assinatura' | 'vitalicio';
  valido_ate: string | null;
}

// Fonte de pagamento: quem diz se a casa pagou (loja ou checkout do web app).
// Entra quando ela escolher como cobrar; até lá, não existe e só vale o que
// está na tabela (ex.: cortesia dada à mão).
export interface FonteDePagamento {
  nome: string;
  consultar(householdId: string): Promise<AcessoConsultado | null>;
}

export function fonteDePagamento(env: Env): FonteDePagamento | null {
  if (env.REVENUECAT_SECRET && env.REVENUECAT_PROJETO && env.REVENUECAT_ENTITLEMENT) {
    return fonteRevenueCat(env.REVENUECAT_SECRET, env.REVENUECAT_PROJETO, env.REVENUECAT_ENTITLEMENT);
  }
  return null;
}

// RevenueCat, API v2: "acessos ativos" do cliente. O cliente é a casa: o app
// compra com o householdId como app user id, um código aleatório, sem nome
// nem e-mail. GET nesse endpoint não cria cliente (a v1 criava). O acesso
// vitalício vem sem data de fim (expires_at nulo).
// Documentação lida em 29/11/2026: revenuecat.com/docs/api-v2/customer/resources.
export function fonteRevenueCat(
  segredo: string,
  projeto: string,
  entitlement: string,
  buscar: typeof fetch = fetch
): FonteDePagamento {
  return {
    nome: 'revenuecat',
    async consultar(householdId: string): Promise<AcessoConsultado | null> {
      const url =
        `https://api.revenuecat.com/v2/projects/${encodeURIComponent(projeto)}` +
        `/customers/${encodeURIComponent(householdId)}/active_entitlements?limit=20`;
      const r = await buscar(url, { headers: { Authorization: `Bearer ${segredo}` } });
      if (r.status === 404) return null; // casa que nunca comprou
      if (!r.ok) throw new Error(`RevenueCat respondeu ${r.status}`);
      const corpo = (await r.json()) as { items?: { entitlement_id: string; expires_at: number | null }[] };
      const ativo = corpo.items?.find((i) => i.entitlement_id === entitlement);
      if (!ativo) return null;
      return ativo.expires_at == null
        ? { plano: 'vitalicio', valido_ate: null }
        : { plano: 'assinatura', valido_ate: new Date(ativo.expires_at).toISOString() };
    },
  };
}

// Quanto tempo uma conferência positiva vale antes de perguntar de novo.
const RECONFERIR_DEPOIS_MS = 6 * 60 * 60 * 1000;

interface AcessoRow {
  plano: 'assinatura' | 'vitalicio' | 'cortesia';
  valido_ate: string | null;
  origem: string;
  conferido_em: string;
}

function vigente(a: { valido_ate: string | null } | null, agora: Date): boolean {
  return !!a && (a.valido_ate == null || new Date(a.valido_ate).getTime() > agora.getTime());
}

export async function temAcesso(
  env: Env,
  householdId: string,
  agora: Date = new Date(),
  fonte: FonteDePagamento | null = fonteDePagamento(env)
): Promise<'sim' | 'nao' | 'indisponivel'> {
  if (env.COBRANCA !== 'ligada') return 'sim';

  const guardado = await env.DB.prepare(
    'SELECT plano, valido_ate, origem, conferido_em FROM acessos WHERE household_id = ?'
  )
    .bind(householdId)
    .first<AcessoRow>();

  // Cortesia e vitalício não mudam sozinhos: valem sem perguntar de novo.
  if (guardado && (guardado.plano === 'cortesia' || guardado.plano === 'vitalicio') && vigente(guardado, agora)) {
    return 'sim';
  }
  const recente = guardado && agora.getTime() - new Date(guardado.conferido_em).getTime() < RECONFERIR_DEPOIS_MS;
  if (recente && vigente(guardado, agora)) return 'sim';
  if (!fonte) return vigente(guardado, agora) ? 'sim' : 'nao';

  let consultado: AcessoConsultado | null;
  try {
    consultado = await fonte.consultar(householdId);
  } catch {
    // Fonte fora do ar: vale o que já estava guardado; sem nada guardado, a
    // resposta é "tente depois", nunca "você não pagou".
    if (vigente(guardado, agora)) return 'sim';
    return guardado ? 'nao' : 'indisponivel';
  }
  if (!consultado) {
    if (guardado) await env.DB.prepare('DELETE FROM acessos WHERE household_id = ?').bind(householdId).run();
    return 'nao';
  }
  await env.DB.prepare(
    `INSERT INTO acessos (household_id, plano, valido_ate, origem, conferido_em) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (household_id) DO UPDATE SET plano = excluded.plano, valido_ate = excluded.valido_ate,
       origem = excluded.origem, conferido_em = excluded.conferido_em`
  )
    .bind(householdId, consultado.plano, consultado.valido_ate, fonte.nome, agora.toISOString())
    .run();
  return vigente(consultado, agora) ? 'sim' : 'nao';
}

async function bloqueioPorPagamento(env: Env, householdId: string): Promise<Response | null> {
  const r = await temAcesso(env, householdId);
  if (r === 'sim') return null;
  if (r === 'indisponivel') {
    return Response.json(
      { erro: 'Não deu pra conferir o pagamento agora. Seus dados continuam no aparelho; tente de novo daqui a pouco.' },
      { status: 503 }
    );
  }
  return Response.json(
    { erro: 'A sincronização é paga: assinatura ou vitalício, pra todos os aparelhos do seu Acervo.', codigo: 'sem_acesso' },
    { status: 402 }
  );
}

// O app pergunta se a casa tem acesso, pra mostrar a oferta ou o "sincronizado".
async function acessoDaCasa(request: Request, env: Env): Promise<Response> {
  const householdId = await householdDoToken(request, env);
  if (!householdId) return Response.json({ erro: 'Não autenticado' }, { status: 401 });
  if (env.COBRANCA !== 'ligada') return Response.json({ cobranca: false, temAcesso: true });
  const r = await temAcesso(env, householdId);
  const guardado = await env.DB.prepare('SELECT plano, valido_ate FROM acessos WHERE household_id = ?')
    .bind(householdId)
    .first<{ plano: string; valido_ate: string | null }>();
  return Response.json({
    cobranca: true,
    temAcesso: r === 'sim',
    plano: r === 'sim' ? guardado?.plano ?? null : null,
    validoAte: r === 'sim' ? guardado?.valido_ate ?? null : null,
  });
}

// D1 devolve BLOB como ArrayBuffer rodando de verdade, mas localmente
// (wrangler dev / Miniflare) às vezes devolve um array comum de números.
// `new Response(array)` sai vazio sem isso, sem erro nenhum, por isso o
// teste manual (nao so o typecheck) pegou o bug: wrangler dev --local +
// curl de ponta a ponta, ver docs/pesquisa/ do app.
function paraBytes(valor: ArrayBuffer | number[]): Uint8Array {
  return valor instanceof ArrayBuffer ? new Uint8Array(valor) : Uint8Array.from(valor);
}

// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Servidor de sync do Acervo (decisão de 22-23/11/2026, DECISOES.md).
// Guarda só o blob cifrado de cada "casa" (household) e roteia aparelho pra
// aparelho por um token. Nunca vê o conteúdo: a chave de cifra fica só nos
// aparelhos (app/src/sync/criptografia.ts), nunca chega aqui.
export interface Env {
  DB: D1Database;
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
    return Response.json({ erro: 'Este código já tem uma casa, gere um código novo.' }, { status: 409 });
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

  const linha = await env.DB.prepare('SELECT conteudo_cifrado, atualizado_em FROM blobs WHERE household_id = ?')
    .bind(householdId)
    .first<{ conteudo_cifrado: ArrayBuffer | number[]; atualizado_em: string }>();

  if (!linha) return new Response(null, { status: 204 });

  return new Response(paraBytes(linha.conteudo_cifrado), {
    headers: { 'Content-Type': 'application/octet-stream', 'X-Atualizado-Em': linha.atualizado_em },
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

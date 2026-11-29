// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Cobrança do sync (29/11/2026): só sincroniza a casa que pagou, no servidor
// oficial; quem hospeda o próprio servidor sincroniza de graça.
// Rodar: npm test (node --test, o Node tira os tipos sozinho).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import worker, { temAcesso, fonteRevenueCat, fonteDePagamento } from '../src/index.ts';
import { criarD1 } from './d1Falso.ts';

const MIGRATIONS = join(import.meta.dirname, '..', 'migrations');
const VERIFICADOR = 'a'.repeat(64);

async function casaPareada(cobranca: string) {
  const DB = criarD1(MIGRATIONS);
  const env = { DB: DB as any, COBRANCA: cobranca };
  const r = await worker.fetch(
    new Request('https://x/pareamento/iniciar', { method: 'POST', body: JSON.stringify({ householdId: 'CASA1', verificador: VERIFICADOR }) }),
    env
  );
  const { deviceToken } = (await r.json()) as { deviceToken: string };
  const enviar = () =>
    worker.fetch(new Request('https://x/sync', { method: 'PUT', headers: { Authorization: `Bearer ${deviceToken}` }, body: new Uint8Array([1, 2, 3]) }), env);
  const baixar = () => worker.fetch(new Request('https://x/sync', { headers: { Authorization: `Bearer ${deviceToken}` } }), env);
  const acesso = async () => (await worker.fetch(new Request('https://x/acesso', { headers: { Authorization: `Bearer ${deviceToken}` } }), env)).json();
  return { DB, env, enviar, baixar, acesso };
}

test('servidor sem cobrança (quem hospeda o próprio): sincroniza de graça', async () => {
  const c = await casaPareada('desligada');
  assert.equal((await c.enviar()).status, 204);
  assert.equal((await c.baixar()).status, 200);
  assert.deepEqual(await c.acesso(), { cobranca: false, temAcesso: true });
});

test('servidor oficial: casa que não pagou pareia, mas não sincroniza (402)', async () => {
  const c = await casaPareada('ligada');
  const r = await c.enviar();
  assert.equal(r.status, 402);
  assert.equal(((await r.json()) as any).codigo, 'sem_acesso');
  assert.equal((await c.baixar()).status, 402);
  assert.equal(((await c.acesso()) as any).temAcesso, false);
});

test('cortesia dada à mão libera a casa inteira, sem data de fim', async () => {
  const c = await casaPareada('ligada');
  c.DB.sqlite.prepare("INSERT INTO acessos VALUES ('CASA1', 'cortesia', NULL, 'manual', '2026-11-29T00:00:00.000Z')").run();
  assert.equal((await c.enviar()).status, 204);
  assert.deepEqual(await c.acesso(), { cobranca: true, temAcesso: true, plano: 'cortesia', validoAte: null });
});

test('assinatura vencida sem fonte de pagamento pra reconferir: bloqueia', async () => {
  const c = await casaPareada('ligada');
  c.DB.sqlite.prepare("INSERT INTO acessos VALUES ('CASA1', 'assinatura', '2026-11-01T00:00:00.000Z', 'loja', '2026-10-01T00:00:00.000Z')").run();
  assert.equal(await temAcesso(c.env, 'CASA1', new Date('2026-11-29T12:00:00Z'), null), 'nao');
});

test('fonte de pagamento: confirma a assinatura, guarda e não pergunta de novo por 6 horas', async () => {
  const c = await casaPareada('ligada');
  let perguntas = 0;
  const fonte = { nome: 'loja', consultar: async () => (perguntas++, { plano: 'assinatura' as const, valido_ate: '2026-12-29T00:00:00.000Z' }) };
  const agora = new Date('2026-11-29T12:00:00Z');
  assert.equal(await temAcesso(c.env, 'CASA1', agora, fonte), 'sim');
  assert.equal(await temAcesso(c.env, 'CASA1', new Date('2026-11-29T15:00:00Z'), fonte), 'sim');
  assert.equal(perguntas, 1);
  assert.equal(await temAcesso(c.env, 'CASA1', new Date('2026-11-29T19:00:00Z'), fonte), 'sim');
  assert.equal(perguntas, 2);
});

test('fonte diz que não pagou (assinatura cancelada): tira o acesso guardado', async () => {
  const c = await casaPareada('ligada');
  c.DB.sqlite.prepare("INSERT INTO acessos VALUES ('CASA1', 'assinatura', '2026-12-29T00:00:00.000Z', 'loja', '2026-11-01T00:00:00.000Z')").run();
  const fonte = { nome: 'loja', consultar: async () => null };
  assert.equal(await temAcesso(c.env, 'CASA1', new Date('2026-11-29T12:00:00Z'), fonte), 'nao');
  assert.equal(c.DB.sqlite.prepare("SELECT COUNT(*) n FROM acessos").get()!.n, 0);
});

test('fonte fora do ar: vale o que estava guardado; sem nada guardado, "tente depois" (503), nunca "não pagou"', async () => {
  const c = await casaPareada('ligada');
  const quebrada = { nome: 'loja', consultar: async () => { throw new Error('fora do ar'); } };
  const agora = new Date('2026-11-29T12:00:00Z');
  assert.equal(await temAcesso(c.env, 'CASA1', agora, quebrada), 'indisponivel');
  c.DB.sqlite.prepare("INSERT INTO acessos VALUES ('CASA1', 'assinatura', '2026-12-29T00:00:00.000Z', 'loja', '2026-11-01T00:00:00.000Z')").run();
  assert.equal(await temAcesso(c.env, 'CASA1', agora, quebrada), 'sim');
});

test('vitalício não reconfere com a fonte', async () => {
  const c = await casaPareada('ligada');
  c.DB.sqlite.prepare("INSERT INTO acessos VALUES ('CASA1', 'vitalicio', NULL, 'loja', '2020-01-01T00:00:00.000Z')").run();
  const fonte = { nome: 'loja', consultar: async () => { throw new Error('não devia perguntar'); } };
  assert.equal(await temAcesso(c.env, 'CASA1', new Date('2026-11-29T12:00:00Z'), fonte), 'sim');
});

// RevenueCat (API v2, active_entitlements). Resposta de mentira no formato
// da documentação lida em 29/11/2026.
function respostaRc(status: number, corpo?: unknown) {
  return async (url: string | URL | Request, init?: RequestInit) => {
    respostaRc.ultima = { url: String(url), auth: (init?.headers as Record<string, string>)?.Authorization };
    return new Response(corpo === undefined ? null : JSON.stringify(corpo), { status });
  };
}
respostaRc.ultima = null as null | { url: string; auth: string };

test('RevenueCat: assinatura (mensal ou anual) ativa vira assinatura com a data de fim', async () => {
  const fonte = fonteRevenueCat('sk_segredo', 'proj1', 'entlSync', respostaRc(200, {
    items: [{ object: 'customer.active_entitlement', entitlement_id: 'entlSync', expires_at: Date.parse('2026-12-29T00:00:00Z') }],
  }) as typeof fetch);
  assert.deepEqual(await fonte.consultar('CASA1'), { plano: 'assinatura', valido_ate: '2026-12-29T00:00:00.000Z' });
  assert.equal(respostaRc.ultima!.url, 'https://api.revenuecat.com/v2/projects/proj1/customers/CASA1/active_entitlements?limit=20');
  assert.equal(respostaRc.ultima!.auth, 'Bearer sk_segredo');
});

test('RevenueCat: vitalício vem sem data de fim', async () => {
  const fonte = fonteRevenueCat('s', 'p', 'entlSync', respostaRc(200, { items: [{ entitlement_id: 'entlSync', expires_at: null }] }) as typeof fetch);
  assert.deepEqual(await fonte.consultar('CASA1'), { plano: 'vitalicio', valido_ate: null });
});

test('RevenueCat: outro acesso que não o do sync, lista vazia ou casa que nunca comprou (404) = sem acesso', async () => {
  for (const r of [respostaRc(200, { items: [{ entitlement_id: 'outro', expires_at: null }] }), respostaRc(200, { items: [] }), respostaRc(404)]) {
    assert.equal(await fonteRevenueCat('s', 'p', 'entlSync', r as typeof fetch).consultar('CASA1'), null);
  }
});

test('RevenueCat fora do ar (500): erro, pro servidor cair no "tente depois" e nunca no "não pagou"', async () => {
  await assert.rejects(fonteRevenueCat('s', 'p', 'entlSync', respostaRc(500) as typeof fetch).consultar('CASA1'));
});

test('sem as 3 configurações do RevenueCat, não existe fonte (servidor de quem hospeda o próprio)', () => {
  assert.equal(fonteDePagamento({ DB: null as any, REVENUECAT_SECRET: 's', REVENUECAT_PROJETO: 'p' }), null);
  assert.equal(fonteDePagamento({ DB: null as any, REVENUECAT_SECRET: 's', REVENUECAT_PROJETO: 'p', REVENUECAT_ENTITLEMENT: 'e' })!.nome, 'revenuecat');
});

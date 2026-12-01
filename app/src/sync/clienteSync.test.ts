// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

jest.mock('expo-crypto', () => ({
  getRandomBytesAsync: async (n: number) => new Uint8Array(require('crypto').randomBytes(n)),
}));

const mockArmazenamento = new Map<string, string>();
jest.mock('expo-secure-store', () => ({
  getItemAsync: async (chave: string) => mockArmazenamento.get(chave) ?? null,
  setItemAsync: async (chave: string, valor: string) => {
    mockArmazenamento.set(chave, valor);
  },
  deleteItemAsync: async (chave: string) => {
    mockArmazenamento.delete(chave);
  },
}));

const mockBanco = {
  pendencias: [] as any[],
  aplicadas: [] as any[],
  passosFeitos: [] as any[],
  feitosAplicados: [] as any[],
};
jest.mock('../db', () => ({
  listarPendenciasParaSync: async () => mockBanco.pendencias,
  aplicarPendenciaDoSync: async (p: any) => {
    mockBanco.aplicadas.push(p);
  },
  listarPassosFeitos: async () => mockBanco.passosFeitos,
  aplicarPassoFeitoDeFora: async (r: any) => {
    mockBanco.feitosAplicados.push(r);
    return true;
  },
}));

import {
  parearComoPrimeiroAparelho,
  parearComCodigo,
  sincronizar,
  estaPareado,
  desparear,
  ErroSemAcesso,
} from './clienteSync';
import { cifrar, decifrar } from './criptografia';
import { deBase32 } from './base32';

const BASE_URL = 'https://teste.local';

function respostaJson(corpo: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => corpo,
  } as Response;
}

beforeEach(() => {
  mockArmazenamento.clear();
  mockBanco.pendencias = [];
  mockBanco.aplicadas = [];
  (globalThis as any).fetch = jest.fn();
});

describe('pareamento', () => {
  it('primeiro aparelho: chama /pareamento/iniciar com o verificador e salva o estado', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValueOnce(respostaJson({ deviceToken: 'token-1' }));

    const { codigoParaCompartilhar } = await parearComoPrimeiroAparelho(BASE_URL);

    expect(codigoParaCompartilhar.startsWith('ACV-')).toBe(true);
    const [, opcoes] = (globalThis.fetch as jest.Mock).mock.calls[0];
    expect(opcoes.method).toBe('POST');
    const corpo = JSON.parse(opcoes.body);
    expect(corpo.householdId).toBeDefined();
    expect(corpo.verificador).toMatch(/^[0-9a-f]{64}$/);
    expect(await estaPareado()).toBe(true);
  });

  it('segundo aparelho: interpreta o código e chama /pareamento/entrar com o mesmo verificador do primeiro', async () => {
    (globalThis.fetch as jest.Mock)
      .mockResolvedValueOnce(respostaJson({ deviceToken: 'token-primeiro' })) // primeiro aparelho gera
      .mockResolvedValueOnce(respostaJson({ deviceToken: 'token-segundo' })); // segundo aparelho entra

    const { codigoParaCompartilhar } = await parearComoPrimeiroAparelho(BASE_URL);
    const corpoPrimeiro = JSON.parse((globalThis.fetch as jest.Mock).mock.calls[0][1].body);
    await desparear(); // simula ser outro aparelho, sem o estado do primeiro

    await parearComCodigo(codigoParaCompartilhar, BASE_URL);

    const corpoSegundo = JSON.parse((globalThis.fetch as jest.Mock).mock.calls[1][1].body);
    expect(corpoSegundo.verificador).toBe(corpoPrimeiro.verificador);
    expect(await estaPareado()).toBe(true);
  });

  it('erro do servidor vira erro claro, não silencioso', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValueOnce(respostaJson({ erro: 'conflito' }, 409));

    await expect(parearComoPrimeiroAparelho(BASE_URL)).rejects.toThrow();
  });
});

describe('sincronizar', () => {
  it('recusa sincronizar sem ter pareado antes', async () => {
    await expect(sincronizar(BASE_URL)).rejects.toThrow('ainda não foi pareado');
  });

  it('envia o estado local e aplica o que vier do outro aparelho', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValueOnce(respostaJson({ deviceToken: 'token-1' }));
    await parearComoPrimeiroAparelho(BASE_URL);

    mockBanco.pendencias = [
      { id: 'a', titulo: 'Registro', atualizado_em: '2026-01-01T00:00:00.000Z' },
    ];

    // Resposta do PUT (envio) e do GET (download) de verdade: usa a MESMA
    // chave que acabou de ser gerada, cifrando o payload que o outro
    // aparelho teria mandado.
    const estadoSalvo = JSON.parse(mockArmazenamento.get('acervo_sync_estado')!);
    const chave = deBase32(estadoSalvo.chaveBase32);
    const blobDoOutroAparelho = await cifrar(
      JSON.stringify({ pendencias: [{ id: 'b', titulo: 'Multa', atualizado_em: '2026-02-02T00:00:00.000Z' }] }),
      chave
    );

    (globalThis.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, status: 204 } as Response) // PUT de envio
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        arrayBuffer: async () => blobDoOutroAparelho.buffer,
      } as unknown as Response); // GET de download

    const resultado = await sincronizar(BASE_URL);

    expect(resultado.enviadas).toBe(1);
    expect(resultado.recebidas).toBe(1);
    expect(mockBanco.aplicadas).toHaveLength(1);
    expect(mockBanco.aplicadas[0].id).toBe('b');
  });

  it('passos feitos vão e voltam dentro do mesmo pacote cifrado (01/12/2026)', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValueOnce(respostaJson({ deviceToken: 'token-1' }));
    await parearComoPrimeiroAparelho(BASE_URL);
    mockBanco.pendencias = [];
    mockBanco.passosFeitos = [
      { guia_id: 'filho', passo_id: 'licenca-paternidade', feito_em: '2026-11-21T10:00:00.000Z', atualizado_em: '2026-11-21T10:00:00.000Z' },
    ];
    mockBanco.feitosAplicados = [];
    const chave = deBase32(JSON.parse(mockArmazenamento.get('acervo_sync_estado')!).chaveBase32);
    const doOutro = await cifrar(
      JSON.stringify({
        pendencias: [],
        passosFeitos: [{ guia_id: 'filho', passo_id: 'vacinas', feito_em: null, atualizado_em: '2026-11-22T10:00:00.000Z' }],
      }),
      chave
    );
    (globalThis.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, status: 204 } as Response)
      .mockResolvedValueOnce({ ok: true, status: 200, arrayBuffer: async () => doOutro.buffer } as unknown as Response);

    await sincronizar(BASE_URL);

    const corpo = (globalThis.fetch as jest.Mock).mock.calls.at(-2)[1].body as Uint8Array;
    expect(new TextDecoder().decode(corpo)).not.toContain('licenca-paternidade');
    expect(JSON.parse(decifrar(corpo, chave)).passosFeitos[0].passo_id).toBe('licenca-paternidade');
    expect(mockBanco.feitosAplicados.map((r) => r.passo_id)).toEqual(['vacinas']);
  });

  it('não quebra quando o outro aparelho ainda não sincronizou nada (204)', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValueOnce(respostaJson({ deviceToken: 'token-1' }));
    await parearComoPrimeiroAparelho(BASE_URL);

    (globalThis.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, status: 204 } as Response) // PUT
      .mockResolvedValueOnce({ ok: true, status: 204 } as Response); // GET, nada ainda

    const resultado = await sincronizar(BASE_URL);

    expect(resultado.recebidas).toBe(0);
    expect(mockBanco.aplicadas).toHaveLength(0);
  });

  it('casa sem pagamento no servidor oficial (402): erro próprio pra tela mostrar a oferta, nada é apagado', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValueOnce(respostaJson({ deviceToken: 'token-1' }));
    await parearComoPrimeiroAparelho(BASE_URL);
    mockBanco.pendencias = [{ id: 'a', titulo: 'Registro', atualizado_em: '2026-01-01T00:00:00.000Z' }];

    (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 402,
      json: async () => ({ erro: 'A sincronização é paga.', codigo: 'sem_acesso' }),
    } as unknown as Response);

    const erro = await sincronizar(BASE_URL).catch((e) => e);
    expect(erro).toBeInstanceOf(ErroSemAcesso);
    expect(erro.message).toBe('A sincronização é paga.');
    expect(mockBanco.aplicadas).toHaveLength(0);
  });
});

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { carteirasDe, lerArquivo, listarDocumentos } from '../db/documentos';
import { listarSaude } from '../db/saude';
import { arquivosDaCarteira, ehPdf } from './carteira';
import { abrirLeitor } from './leitura/lerNoAparelho';
import type { Leitor } from './leitura/tipos';
import { dosesDaLeitura, jaAnotada, type DoseLida } from './lerCarteira';
import type { RascunhoAberto } from './rascunhoAberto';

export interface DoseNaConferencia extends DoseLida {
  id: string;
  origem: 'foto' | 'pdf';
  marcada: boolean;
  jaTem: boolean;
}

export interface LeituraDaCarteira {
  fase: 'inicio' | 'lendo' | 'conferir' | 'guardando' | 'pronto';
  feitos: number;
  total: number;
  doses: DoseNaConferencia[];
  // Os arquivos que não deu pra ler, pelo nome.
  falhas: string[];
  // Sem internet na primeira vez, o leitor não chega.
  semLeitor: boolean;
  aberta: string | null;
  faltaNome: boolean;
  leitor: Leitor | null;
}

export const LEITURA_NOVA: LeituraDaCarteira = {
  fase: 'inicio',
  feitos: 0,
  total: 0,
  doses: [],
  falhas: [],
  semLeitor: false,
  aberta: null,
  faltaNome: false,
  leitor: null,
};

// Carteira do Meu SUS de adulto passa de duas páginas; mais que isto já não é carteira.
const PAGINAS = 8;

// Lê cada foto e cada PDF da carteira no próprio aparelho, um por vez. O texto lido vive só na memória; do que a pessoa
// guardar, fica a linha do papel.
export async function lerCarteira(leitura: RascunhoAberto<LeituraDaCarteira>, pessoaId: string, pet: boolean): Promise<void> {
  const leitor = abrirLeitor();
  leitura.mudar({ ...LEITURA_NOVA, fase: 'lendo', leitor });
  const [documentos, registros] = await Promise.all([listarDocumentos(), listarSaude(pessoaId, { comArquivados: true })]);
  // O PDF vem antes: a letra dele é exata, e a mesma dose lida de novo na foto não entra.
  const arquivos = arquivosDaCarteira(carteirasDe(documentos, pessoaId)).sort((a, b) => Number(ehPdf(b)) - Number(ehPdf(a)));
  const doses: DoseNaConferencia[] = [];
  const falhas: string[] = [];
  let semLeitor = false;
  leitura.mudar({ total: arquivos.length });
  for (const [n, a] of arquivos.entries()) {
    const lido = await lerArquivo(a.id).catch(() => null);
    const r = lido
      ? await leitor.ler({ nome: a.nome, mime: a.mime, tamanho: a.tamanho, ler: async () => lido.bytes }, lido.bytes, { paginas: PAGINAS, tabela: true })
      : null;
    // Saiu da tela no meio.
    if (leitura.estado.leitor !== leitor) return;
    const achadas = r ? dosesDaLeitura(r.linhas, { pet }) : [];
    if (r?.falta === 'sem-leitor') semLeitor = true;
    else if (achadas.length === 0) falhas.push(a.nome);
    for (const d of achadas) {
      if (doses.some((x) => jaAnotada(d, [{ ...x, tipo: 'vacina' } as never]))) continue;
      const jaTem = jaAnotada(d, registros);
      doses.push({ ...d, id: `dose-${doses.length + 1}`, origem: ehPdf(a) ? 'pdf' : 'foto', jaTem, marcada: !jaTem && Boolean(d.nome) });
    }
    leitura.mudar({ feitos: n + 1 });
  }
  leitor.fechar();
  doses.sort((a, b) => (a.data < b.data ? 1 : -1));
  leitura.mudar({ fase: 'conferir', doses, falhas, semLeitor, leitor: null });
}

export function pararLeitura(leitura: RascunhoAberto<LeituraDaCarteira>): void {
  const { leitor } = leitura.estado;
  leitura.mudar({ leitor: null });
  leitor?.fechar();
}

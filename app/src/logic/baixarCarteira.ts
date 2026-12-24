// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { lerArquivo } from '../db/documentos';
import type { PessoaGuardada } from '../db/pessoas';
import { facesDaCarteira, type NaCarteira } from './carteira';
import { carteiraEmPdf } from './carteiraEmPdf';
import { nomeNoArquivo } from './exportarDados';
import { fotoParaPdf } from './fotoParaPdf';
import type { FotoJpeg } from './pdf';
import type { RegistroSaude } from './saude';
import { salvarArquivo } from './salvarArquivo';
import { paraDataIso } from './validadeDocumento';

async function foto(id: string): Promise<FotoJpeg | null> {
  const lida = await lerArquivo(id).catch(() => null);
  return lida ? fotoParaPdf(lida) : null;
}

// A carteira em PDF (tela 9 do painel, DECISOES parte 133), feita e guardada no próprio aparelho. Devolve quantas fotos
// não entraram, pra tela dizer.
export async function baixarCarteira(pessoa: PessoaGuardada, doses: RegistroSaude[], arquivos: NaCarteira[]): Promise<number> {
  const { frente, verso, outras, pdfs } = facesDaCarteira(arquivos);
  const doPerfil = pessoa.fotoId ? await foto(pessoa.fotoId) : null;
  const fotos: FotoJpeg[] = [];
  let ficaram = 0;
  for (const f of [frente, verso, ...outras]) {
    if (!f) continue;
    const pronta = await foto(f.id);
    if (pronta) fotos.push(pronta);
    else ficaram++;
  }
  const bytes = carteiraEmPdf({ pessoa, fotoDoPerfil: doPerfil, doses, fotos, pdfs: pdfs.length });
  const nome = `acervo-carteira-de-vacinacao-${nomeNoArquivo(pessoa.nome)}-${paraDataIso(new Date())}.pdf`;
  await salvarArquivo(nome, bytes, 'application/pdf', 'Carteira de vacinação');
  return ficaram;
}

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { ROTULO_PRAZO } from '../components/BadgeTipoPrazo';
import type { NomeDesenho } from '../components/desenhosGerados';
import type { PendenciaRow } from '../db';
import { ehValidadeDeDocumento } from './acervo';
import { dataDoPrazo } from './central';
import { corDoGuia } from './cores';
import { desenhoDoPrazo } from './desenhoDoPrazo';
import { doseDaProxima } from './saude';

// O que vai escrito na imagem de um prazo (01/01/2027, parte 156, escolha dela). Só o que a
// outra pessoa precisa: o que é, até quando e a lei. O nome de quem é só entra se a pessoa
// ligar, e por isso o documento vai pelo tipo ("CNH"), nunca pelo nome que alguém escreveu.
export interface CartaoDoPrazo {
  titulo: string;
  data: string;
  etiqueta: string | null;
  lei: string | null;
  dono: string | null;
  desenho: NomeDesenho | null;
  deLuto: boolean;
}

// Dose e o que é de saúde não se manda. Prazo sem guia nem documento também não.
export function podeMandar(p: Pick<PendenciaRow, 'id' | 'origem_guia_id'>): boolean {
  return !doseDaProxima(p.id) && (Boolean(p.origem_guia_id) || ehValidadeDeDocumento(p));
}

export function cartaoDoPrazo(
  p: Pick<PendenciaRow, 'id' | 'titulo' | 'descricao' | 'data_vencimento' | 'tipo_prazo' | 'origem_guia_id' | 'origem_no_id' | 'pessoa_id'>,
  quem: { dono: string | null; tipoDoDocumento: string | null },
  hoje: Date = new Date()
): CartaoDoPrazo {
  const deDocumento = ehValidadeDeDocumento(p);
  const deLuto = Boolean(p.origem_guia_id) && corDoGuia(p.origem_guia_id!) === 'blocoCinza';
  const tipo = quem.tipoDoDocumento && quem.tipoDoDocumento !== 'Outro' ? quem.tipoDoDocumento : 'Documento';
  return {
    titulo: deDocumento ? tipo : p.titulo,
    data: dataDoPrazo(p.data_vencimento, deDocumento ? 'documento' : 'prazo', hoje),
    etiqueta: deDocumento ? null : ROTULO_PRAZO[p.tipo_prazo],
    lei: deDocumento ? null : p.descricao,
    dono: quem.dono,
    desenho: deLuto ? null : desenhoDoPrazo(p, () => quem.tipoDoDocumento),
    deLuto,
  };
}

// O que o leitor de tela diz da prévia.
export function textoDoCartao(c: CartaoDoPrazo): string {
  return [c.dono, c.titulo, c.data, c.etiqueta, c.lei].filter(Boolean).join('. ');
}

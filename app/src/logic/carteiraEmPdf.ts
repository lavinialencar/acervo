// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { corBase as c } from '../theme/tokensGerados';
import { dataIncompletaBr } from './dataIncompleta';
import { Pdf, type FotoJpeg } from './pdf';
import { parentescoNaTela, type PessoaNaTela } from './pessoas';
import { CATEGORIAS, ordenarPorData, rotuloDe, type RegistroSaude } from './saude';
import { dataBr, paraDataIso } from './validadeDocumento';

// A carteira de vacinação em PDF (tela 9 do painel, 24/12/2026, DECISOES parte 135): pro hotel do pet, a escola, a viagem.
// Só o que está anotado e as fotos do papel. Quem morreu não ganha "próxima".

const TRACO = '-';

export function topoDoPdf(pdf: Pdf, titulo: string, pessoa: PessoaNaTela, foto: FotoJpeg | null, linhas: string[]): void {
  pdf.escrever('Acervo', pdf.esquerda, pdf.y + 9, { tamanho: 10, negrito: true, cor: c.no });
  pdf.y += 24;
  pdf.paragrafo(titulo, { tamanho: 20, negrito: true, entrelinha: 1.25 });
  pdf.y += 10;
  const LADO = 64;
  const alto = Math.max(foto ? LADO : 0, 20 + linhas.length * 14) + 24;
  pdf.caixa(pdf.esquerda, pdf.y, pdf.largura, alto, c.noClaro);
  if (foto) pdf.foto(foto, pdf.esquerda + 12, pdf.y + 12, LADO, LADO);
  const x = pdf.esquerda + (foto ? LADO + 28 : 16);
  pdf.escrever(pessoa.nome, x, pdf.y + 26, { tamanho: 14, negrito: true });
  linhas.forEach((l, i) => pdf.escrever(l, x, pdf.y + 44 + i * 14, { tamanho: 10, cor: c.tinta2 }));
  pdf.y += alto;
}

export const quemEh = (p: PessoaNaTela): string[] => [
  ...(p.perfil === 'pet' ? [parentescoNaTela(p)] : []),
  ...(p.nascimento ? [`Nascimento: ${dataBr(p.nascimento)}`] : []),
];

export function carteiraEmPdf({
  pessoa,
  fotoDoPerfil,
  doses,
  fotos,
  pdfs,
  hoje = new Date(),
}: {
  pessoa: PessoaNaTela;
  fotoDoPerfil: FotoJpeg | null;
  doses: RegistroSaude[];
  // As da carteira de papel, na ordem.
  fotos: FotoJpeg[];
  // Quantos PDFs a carteira tem: eles não entram neste arquivo.
  pdfs: number;
  hoje?: Date;
}): Uint8Array {
  const dia = dataBr(paraDataIso(hoje));
  const pdf = new Pdf(`Carteira de vacinação de ${pessoa.nome}`, `Feito no Acervo em ${dia} com o que foi anotado. Não substitui a carteira original.`);
  topoDoPdf(pdf, 'Carteira de vacinação', pessoa, fotoDoPerfil, quemEh(pessoa));
  const quando = (d: RegistroSaude) => (d.data ? dataIncompletaBr(d.data) : 'Sem data');
  const nome = (d: RegistroSaude) => (d.marca ? `${d.nome} (${d.marca})` : d.nome);
  const temProxima = (d: RegistroSaude) => Boolean(d.proxima) && !pessoa.falecimento;
  const proxima = (d: RegistroSaude) => (temProxima(d) ? dataBr(d.proxima!) : TRACO);
  const emOrdem = ordenarPorData(doses);
  const vacinas = emOrdem.filter((d) => d.categoria === 'vacina');
  const outros = emOrdem.filter((d) => d.categoria !== 'vacina');

  if (vacinas.length > 0) {
    pdf.tituloDeParte('Vacinas');
    pdf.tabela(
      [
        { titulo: 'Aplicação', parte: 0.14 },
        { titulo: 'Vacina', parte: 0.25, negrito: true },
        { titulo: 'Dose', parte: 0.13 },
        { titulo: 'Lote', parte: 0.14 },
        { titulo: 'Onde', parte: 0.2 },
        { titulo: 'Próxima', parte: 0.14, direita: true },
      ],
      vacinas.map((d) => [quando(d), nome(d), d.dose ?? TRACO, d.lote ?? TRACO, d.local ?? TRACO, proxima(d)])
    );
  }
  if (outros.length > 0) {
    pdf.tituloDeParte('Vermífugo e antipulgas');
    pdf.tabela(
      [
        { titulo: 'Aplicação', parte: 0.14 },
        { titulo: 'Tipo', parte: 0.16 },
        { titulo: 'Nome', parte: 0.36, negrito: true },
        { titulo: 'Lote', parte: 0.18 },
        { titulo: 'Próxima', parte: 0.16, direita: true },
      ],
      outros.map((d) => [quando(d), rotuloDe(CATEGORIAS, d.categoria)!, nome(d), d.lote ?? TRACO, proxima(d)])
    );
  }
  if (doses.some(temProxima)) {
    pdf.y += 6;
    pdf.paragrafo('"Próxima" é a data que está escrita no papel.', { tamanho: 8.5, cor: c.fraco });
  }
  if (doses.length === 0) {
    pdf.y += 20;
    pdf.paragrafo('Nenhuma dose anotada. As fotos da carteira estão abaixo.', { cor: c.tinta2 });
  }
  if (fotos.length > 0) {
    const ALTO = 330;
    pdf.tituloDeParte('Fotos da carteira', ALTO);
    for (const f of fotos) {
      pdf.reservar(ALTO);
      pdf.y += pdf.foto(f, pdf.esquerda, pdf.y, pdf.largura, ALTO) + 16;
    }
  }
  if (pdfs > 0) {
    pdf.y += 8;
    pdf.paragrafo(pdfs === 1 ? 'O PDF da carteira vai separado.' : `Os ${pdfs} PDFs da carteira vão separados.`, { tamanho: 8.5, cor: c.fraco });
  }
  return pdf.bytes();
}

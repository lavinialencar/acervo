// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// GERADO por app/scripts/gerar-icones-tema.mjs a partir de site/src/data/icones.ts
// e dos guias do site (site/src/guias). Não editar à mão: rode o script de novo.
import type { NomeDesenho } from './desenhosGerados';

export type TemaIcone = 'bebe' | 'filhos' | 'casamento' | 'beneficio' | 'justica' | 'luto' | 'moradia' | 'contas' | 'emprego' | 'dinheiro' | 'inss' | 'imposto' | 'documentos' | 'golpe' | 'saude' | 'dirigir' | 'acidente' | 'compras';

// O desenho de cada tema.
export const ICONES_TEMA: Record<TemaIcone, NomeDesenho> = {
  "bebe": "mamadeira",
  "filhos": "urso",
  "casamento": "aliancas",
  "beneficio": "moedas",
  "justica": "martelo",
  "luto": "vela",
  "moradia": "chave",
  "contas": "recibo",
  "emprego": "maleta",
  "dinheiro": "cofrinho",
  "inss": "bengala",
  "imposto": "calculadora",
  "documentos": "identidade",
  "golpe": "alerta",
  "saude": "estetoscopio",
  "dirigir": "volante",
  "acidente": "triangulo",
  "compras": "sacola"
};

// O tema de cada guia do app (id do guia), como nos guias do site.
export const TEMA_DO_GUIA: Record<string, TemaIcone> = {
  "abono-salarial": "dinheiro",
  "aluguel": "moradia",
  "aposentadoria": "inss",
  "auxilio-incapacidade": "inss",
  "aviso-previo": "emprego",
  "bolsa-familia": "beneficio",
  "bpc-loas": "beneficio",
  "cancelamento-servicos": "compras",
  "cartao-sus": "saude",
  "carteira-identidade-cin": "documentos",
  "carteira-trabalho-digital": "emprego",
  "casamento-civil": "casamento",
  "cnh-vencida": "dirigir",
  "compra-arrependimento-defeito": "compras",
  "corte-energia": "contas",
  "curatela": "justica",
  "decimo-terceiro": "dinheiro",
  "diploma-digital-emec": "documentos",
  "divorcio-extrajudicial": "casamento",
  "falta-justificada": "emprego",
  "fgts": "dinheiro",
  "filho": "bebe",
  "financiamento-consorcio-imovel": "moradia",
  "guarda-compartilhada": "filhos",
  "imposto-de-renda": "imposto",
  "licenca-paternidade": "bebe",
  "marca-e-sociedade": "imposto",
  "mudanca-endereco": "moradia",
  "multa": "dirigir",
  "nome-sujo": "contas",
  "passaporte": "documentos",
  "pensao-alimenticia": "filhos",
  "pensao-morte-inventario": "luto",
  "pensao-por-morte": "luto",
  "perda-documentos-golpe": "golpe",
  "plano-saude-negativa": "saude",
  "pre-natal": "bebe",
  "prova-de-vida": "inss",
  "renda-autonomo": "imposto",
  "rescisao": "emprego",
  "salario-maternidade": "bebe",
  "segunda-via-certidao": "documentos",
  "seguro-desemprego": "emprego",
  "sinistro": "acidente",
  "testamento": "luto",
  "titulo-eleitor": "documentos",
  "transferencia-veiculo": "dirigir",
  "uniao-estavel": "casamento",
  "usucapiao": "moradia"
};

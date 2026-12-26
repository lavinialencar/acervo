// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Que desenho cada passo do guia leva no canto do bloco (proposta 11, 'Sobe todas', 25/12/2026, DECISOES.md parte 143).
// O desenho sai do título do passo, pela primeira regra que bate; nenhuma bateu, o passo fica sem desenho, que é melhor do
// que um desenho que não tem a ver. Duas travas: guia de morte e luto não leva nenhum, e passo que fala de morte, crime,
// violência ou doença grave também não, em guia nenhum ('Gente nunca em guia de luto', parte 142). O mesmo desenho não
// aparece em dois passos seguidos nem mais de 3 vezes no guia, pra não virar papel de parede.
// Desde a parte 144 mora aqui e serve o site e o app: guia igual, desenho igual.
import type { NomeDesenho } from '../components/desenhosGerados';

const NUNCA = /mort[eo]|morre|desastre|desistirem|ficam? com a pessoa|óbito|falec|herdeir|heran[çc]a|invent[áa]rio|funer|vel[óo]rio|sepult|cremat|vi[úu]v|pens[ãa]o por morte|crime|viol[êe]n|abus|amea[çc]|agress|estupr|c[âa]ncer|doen[çc]a grave|aborto|perda gestacional|natimort|incapaz|interdi[çc]|acolhimento|pris[ãa]o|preso|acidente|v[íi]tima|feridos?/i;

// a ordem importa: do objeto mais específico pro mais geral
const REGRAS: [RegExp, NomeDesenho][] = [
  [/passaporte/i, 'passaporte'],
  [/t[íi]tulo de eleitor|\bvot(?:ar|o|a[çc][ãa]o)|elei[çc]/i, 'urna'],
  [/vacina|pezinho|pr[ée]-natal|consulta m[ée]dica|exame (?:m[ée]dico|toxicol)|atestado|per[íi]cia|hospital|\bSUS\b|posto de sa[úu]de/i, 'estetoscopio'],
  [/casamento|uni[ãa]o est[áa]vel|aliança/i, 'aliancas'],
  [/\bdiploma\b|faculdade|\bmatr[íi]cula\b(?! do im)|\bescola|\bcursos?\b/i, 'diploma'],
  [/^(?!.*certid[ãa]o).*(?:\bbeb[êe]\b)|rec[ée]m-nascid|^(?:no )?nascimento|pra nascimento|licen[çc]a-(?:maternidade|paternidade)|parto/i, 'sapatinho'],
  [/\bRG\b|\bCPF\b|\bCIN\b|carteira de identidade|\bCNH\b|\bPID\b/, 'identidade'],
  [/certid[ãa]o|cart[óo]rio|carimb|reconhecimento de firma|segunda via do certificado|\b2ª via\b/i, 'carimbo'],
  [/^registr(?:ar|o)\b/i, 'carimbo'],
  [/conta de luz|energia el[ée]trica|tarifa social/i, 'lampada'],
  [/nota fiscal|recibo|comprovante|boleto|extrato|\bfatura\b/i, 'recibo'],
  [/calend[áa]rio|dia do m[êe]s|datas? (?:de|do|dos)|feriado|\bm[êe]s a m[êe]s|a partir do dia|[úu]ltimo dia/i, 'calendario'],
  [/\bchaves?\b(?! pix)|vistoria (?:de sa[íi]da|do dono|do im[óo]vel)|mudan[çc]a de casa|entrega do im[óo]vel|devolver o im[óo]vel/i, 'chave'],
  [/casa pr[óo]pria|aluguel|alugu[ée]is|inquilino|condom[íi]nio|im[óo]vel/i, 'casas'],
  [/quem dirigia|condutor|ao volante|dirigir/i, 'volante'],
  [/\bcarro\b|ve[íi]culo|licenciamento|\bIPVA\b/i, 'carro'],
  [/senha|bloque(?:ar|io)|golpe/i, 'cadeado'],
  [/\bapp\b|aplicativo|pela internet|\bonline\b|no site|pelo site|Meu INSS|gov\.br|telefone|WhatsApp/i, 'celular'],
  [/\bju[íi]z(?:a|ado|o)?\b|justi[çc]a|a[çc][ãa]o na|defensoria|advogado|audi[êe]ncia|senten[çc]a|processo/i, 'martelo'],
  [/\bFGTS\b|poupan[çc]a|abono/i, 'cofrinho'],
  [/multa|taxa|quanto custa|sem custas?|R\$|sal[áa]rio m[íi]nimo|parcela|juros|desconto|reembolso|dinheiro|pagamento|\bpaga(?:r|m)?\b/i, 'moedas'],
  [/c[áa]lculo|calcul|soma|al[íi]quota|tabela/i, 'calculadora'],
  [/documentos|pap[ée]is|formul[áa]rio|requerimento/i, 'pasta'],
  [/contrato escrito|assinar o contrato|\b(?:por|em|fez|sem|novo) (?:acordo|contrato)|^acordo|^contrato|^o contrato/i, 'acordo'],
  [/confer(?:ir|e)|consultar|verificar|como saber|onde ver|acompanhar/i, 'lupa'],
  [/\bprodutos?\b|\blojas?\b|canal da compra|fornecedor/i, 'sacola'],
  [/empresa|empregad|patr[ãa]o|trabalh|\bCLT\b|demiss[ãa]o/i, 'maleta'],
  [/por escrito|\bnotifica[çc][ãa]o\b|defesa pr[ée]via|aviso|protocolo|carta|recurso|recorrer/i, 'documento'],
  // '65 anos ou mais' é idade, não prazo: não ganha calendário
  [/^(?!.*(?:\b(?:de|com|os|dos|tinha|faz|fazer|maior de) \d+ anos|\d+ anos (?:ou mais|mais velho)|at[ée] 18 anos|\bidade|\b(?:70|80) anos)).*(?:prazo|\bdias\b|\bmeses\b|\banos\b)/i, 'calendario'],
];

const MAXIMO = 3;

/** O desenho de um título solto, pela mesma regra (a lista de O que mudou usa). */
export const desenhoPeloTitulo = (t: string): NomeDesenho | undefined => (NUNCA.test(t) ? undefined : REGRAS.find(([r]) => r.test(t))?.[1]);

export const desenhosDosPassos = (categoria: string, titulos: string[]): (NomeDesenho | null)[] => {
  if (categoria === 'perda-e-luto') return titulos.map(() => null);
  const vezes = new Map<NomeDesenho, number>();
  let anterior: NomeDesenho | null = null;
  return titulos.map((t) => {
    const serve = NUNCA.test(t) ? undefined : REGRAS.find(([r, d]) => r.test(t) && d !== anterior && (vezes.get(d) ?? 0) < MAXIMO)?.[1];
    if (serve) vezes.set(serve, (vezes.get(serve) ?? 0) + 1);
    return (anterior = serve ?? null);
  });
};

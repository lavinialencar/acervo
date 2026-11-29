export interface Categoria { slug: string; nome: string; frase: string; desenho: string; }

export const categorias: Categoria[] = [
  { slug: "familia", nome: "Família", frase: "Filho, licenças, casamento, união estável, separação.", desenho: "berco" },
  { slug: "perda-e-luto", nome: "Morte e luto", frase: "O que fazer quando alguém da família morre.", desenho: "flor" },
  { slug: "casa", nome: "Casa", frase: "Mudança, aluguel, financiamento e consórcio.", desenho: "casa" },
  { slug: "trabalho-e-renda", nome: "Trabalho e renda", frase: "Imposto de renda, carteira de trabalho, MEI, aposentadoria.", desenho: "pasta" },
  { slug: "documentos-e-golpe", nome: "Documentos e golpe", frase: "Passaporte, título de eleitor, perdi, caí no golpe.", desenho: "documento" },
  { slug: "carro-e-transito", nome: "Carro e trânsito", frase: "Multa, acidente, CNH.", desenho: "carro" },
  { slug: "consumo", nome: "Consumo", frase: "Plano de saúde, cancelar assinatura e serviço.", desenho: "tesoura" },
];

export const categoriaPorSlug = (s: string) => categorias.find((c) => c.slug === s)!;

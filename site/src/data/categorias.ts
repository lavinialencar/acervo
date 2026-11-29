export interface Categoria { slug: string; nome: string; frase: string; desenho: string; }

export const categorias: Categoria[] = [
  { slug: "familia", nome: "Família", frase: "Filho, casamento, união estável, separação.", desenho: "berco" },
  { slug: "perda-e-luto", nome: "Perda e luto", frase: "O que fazer quando alguém da família morre.", desenho: "flor" },
  { slug: "casa", nome: "Casa", frase: "Mudança, aluguel, apartamento novo.", desenho: "casa" },
  { slug: "trabalho-e-renda", nome: "Trabalho e renda", frase: "MEI, autônomo, aposentadoria, diploma.", desenho: "pasta" },
  { slug: "documentos-e-golpe", nome: "Documentos e golpe", frase: "Perdi, roubaram, caí no golpe.", desenho: "documento" },
  { slug: "carro-e-transito", nome: "Carro e trânsito", frase: "Multa, acidente, CNH.", desenho: "carro" },
  { slug: "consumo", nome: "Consumo", frase: "Cancelar plano, assinatura e serviço.", desenho: "tesoura" },
];

export const categoriaPorSlug = (s: string) => categorias.find((c) => c.slug === s)!;

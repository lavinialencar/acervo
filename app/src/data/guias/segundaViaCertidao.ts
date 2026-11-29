// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar
// Conteúdo do guia (passos, prazos, fontes) sob CC BY-SA 4.0, ver README.md "Licenças".

import { Guia } from '../../types/modelo';

// Fonte: docs/pesquisa/guia-segunda-via-certidao.md, lida na fonte oficial em 29/11/2026.
// Nasceu no site de guias (site/src/guias/segunda-via-de-certidao.ts) e veio pro app em
// 29/11/2026, com o ok dela ("Sim, leva"). O site agora puxa estes passos
// com `de:`: o texto, o tipo de prazo e a fonte moram só aqui.
export const guiaSegundaViaCertidao: Guia = {
  id: "segunda-via-certidao",
  evento: "segunda-via-certidao",
  titulo: "Segunda via de certidão de nascimento, casamento ou óbito: como pedir",
  resumo: "A segunda via sai no cartório onde está o registro, em qualquer outro cartório de registro civil ou pela internet. Aqui está quem pode pedir, quanto tempo leva, quando é de graça e o que quer dizer certidão atualizada.",
  passos: [
    {
      titulo: "Qualquer pessoa, sem dizer o motivo",
      tipoPrazo: "sem_prazo",
      descricao: "Qualquer pessoa pode pedir a certidão de um registro sem explicar o motivo. A certidão comum, a de breve relato, sai sem pedido escrito e sem identificar quem pede. E não depende de juiz, salvo em poucos casos que a própria lei ressalva.",
      fonte: "Lei 6.015/1973, arts. 17 e 18, e Provimento CNJ 149/2023, art. 113",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Certidão de inteiro teor tem regra própria",
      tipoPrazo: "sem_prazo",
      descricao: "A de inteiro teor copia o registro inteiro e pede requerimento escrito e assinado, com firma reconhecida, assinatura digital, gov.br ou assinatura conferida com o documento. O pedido diz o motivo e o parentesco com a pessoa registrada. Se quem pede é outra pessoa e a certidão tem dado sensível, só com autorização do juiz; depois da morte da pessoa, os parentes em linha reta recebem sem juiz. A certidão de óbito não precisa de requerimento em nenhuma modalidade.",
      fonte: "Provimento CNJ 149/2023, arts. 114, 117 e 118",
      url: "https://atos.cnj.jus.br/atos/detalhar/5243",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "No cartório onde está o registro",
      tipoPrazo: "legal",
      descricao: "O cartório tem até 5 dias pra entregar a certidão. Ele também tem que atender pedido feito por correio, telefone ou internet, pagos os valores e a remessa.",
      fonte: "Lei 6.015/1973, art. 19, e Provimento CNJ 149/2023, art. 240",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Em qualquer outro cartório de registro civil",
      tipoPrazo: "sem_prazo",
      descricao: "Dá pra pedir, em qualquer cartório de registro civil, a certidão eletrônica de um registro feito em outro. Nesse caso, paga-se o valor de todos os cartórios envolvidos, a não ser que o pedido seja gratuito.",
      fonte: "Lei 6.015/1973, art. 19, § 6º, e Provimento CNJ 149/2023, art. 239, § 3º",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Pela internet, na central dos cartórios",
      tipoPrazo: "regulamento",
      descricao: "Todos os cartórios de registro civil fazem parte de uma central eletrônica, a CRC, mantida pelo operador nacional do registro civil. Por ela se acha o registro e se pede a certidão. Pagos os valores, a certidão eletrônica fica pronta em até 5 dias úteis.",
      fonte: "Provimento CNJ 149/2023, arts. 230, 231, 232 e 239",
      url: "https://atos.cnj.jus.br/atos/detalhar/5243",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "A digital vale o mesmo que a de papel",
      tipoPrazo: "sem_prazo",
      descricao: "A lei dá à certidão eletrônica e à impressa pelo próprio usuário a mesma validade e fé pública. A eletrônica vem em PDF ou XML, com assinatura digital e código de rastreamento.",
      fonte: "Lei 6.015/1973, art. 19, §§ 5º e 7º, e Provimento CNJ 149/2023, art. 239, § 1º",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Baixar a certidão digital em até 30 dias",
      tipoPrazo: "regulamento",
      descricao: "A certidão eletrônica fica 30 dias corridos disponível na central pra baixar. Ela não é mandada por e-mail comum.",
      fonte: "Provimento CNJ 149/2023, art. 239, § 2º",
      url: "https://atos.cnj.jus.br/atos/detalhar/5243",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Precisa em papel? Qualquer cartório da central imprime",
      tipoPrazo: "sem_prazo",
      descricao: "Qualquer cartório de registro civil ligado à central pode imprimir a certidão eletrônica em papel e assinar, cobrando por isso.",
      fonte: "Provimento CNJ 149/2023, art. 239, § 4º",
      url: "https://atos.cnj.jus.br/atos/detalhar/5243",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "A primeira certidão de nascimento e de óbito é gratuita pra todos",
      tipoPrazo: "sem_prazo",
      descricao: "O registro de nascimento, o de óbito e a primeira certidão de cada um não são cobrados.",
      fonte: "Lei 6.015/1973, art. 30",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Segunda via de graça pra quem declara pobreza",
      tipoPrazo: "sem_prazo",
      descricao: "Quem é pobre não paga as outras certidões do registro civil, inclusive a segunda via. Basta a declaração da própria pessoa, no papel ou pela internet. Se ela não sabe ler, alguém assina a pedido dela, com duas testemunhas. A certidão gratuita não pode trazer nenhuma palavra que indique pobreza. Declaração falsa gera responsabilidade civil e criminal.",
      fonte: "Lei 6.015/1973, art. 30, §§ 1º a 4º, e Provimento CNJ 149/2023, art. 239, § 5º",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Casamento: grátis só pra quem declara pobreza",
      tipoPrazo: "sem_prazo",
      descricao: "No casamento, a regra é outra. A habilitação, o registro e a primeira certidão só são isentos pra quem declara pobreza. A segunda via segue a regra de cima.",
      fonte: "Código Civil, art. 1.512, parágrafo único",
      url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Nos pedidos do registro civil: emitida há até 90 dias",
      tipoPrazo: "regulamento",
      descricao: "Pra mudar sobrenome no cartório e pra registrar união estável, a norma do CNJ considera atualizada a certidão emitida há, no máximo, 90 dias.",
      fonte: "Provimento CNJ 149/2023, arts. 515-I, § 3º, e 541",
      url: "https://atos.cnj.jus.br/atos/detalhar/5243",
      consultadoEm: "2026-11-29",
    },
    {
      titulo: "Fora disso, o prazo é de quem pede",
      tipoPrazo: "pratica",
      descricao: "Não achamos lei federal nem norma do CNJ que dê um prazo de validade geral pra certidão de nascimento, casamento ou óbito. Quando um banco, órgão ou consulado pede certidão emitida há menos de tantos dias, a exigência é dele. Confira com quem está pedindo antes de tirar a nova via.",
      fonte: "Exigência de cada órgão; não achamos norma geral",
      consultadoEm: "2026-11-29",
      naoVerificado: true,
    },
  ],
  documentosProcurados: ["Uma certidão antiga, se tiver: ela traz o livro do registro e ajuda a achar o registro","Declaração de pobreza assinada, se for pedir de graça","Requerimento escrito e assinado, se for certidão de inteiro teor","Documento de identidade original, se a assinatura do requerimento for conferida com ele","O arquivo da certidão digital, baixado dentro dos 30 dias"],
  naoVerificado: ["O que o portal registrocivil.org.br cobra e como funciona por dentro: a página só abre com JavaScript e reCAPTCHA, e não foi lida.","Valor da certidão e das taxas da central em cada estado.","Se os 5 dias da Lei 6.015 são úteis ou corridos.","Prazo de entrega da certidão em papel pelo correio.","Como fazer a declaração de pobreza pela central: a instrução do operador nacional não foi lida.","Certidão de registro feito no exterior, em consulado."],
};

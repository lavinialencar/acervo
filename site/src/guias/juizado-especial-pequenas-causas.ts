// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de Juizado, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-juizado-especial.md (consulta de 29/11/2026): Lei 9.099/1995 lida no texto
// atualizado da Câmara dos Deputados e conferida em fragmentos literais no Planalto e na cópia local; Lei 14.976/2024,
// Lei 10.259/2001 e Lei 12.153/2009 no Planalto; CPC de 1973, art. 275, e CPC de 2015, art. 1.063, no texto da Câmara;
// página do CNJ sobre os juizados especiais. A lei fala em salários mínimos: nada é convertido em reais nem calculado.
// Endereço, horário e pedido pela internet são de cada tribunal: o guia diz isso e não dá regra estadual.
import type { GuiaSite } from "../data/tipos";
import { guiaJuizadoEspecial as app } from "../../../app/src/data/guias/juizadoEspecial";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const JEC = { nome: "Juizado Especial Cível da sua cidade" };
const TJ = { nome: "Site do Tribunal de Justiça do seu estado" };

export const guia: GuiaSite = {
  slug: "juizado-especial-pequenas-causas",
  ordem: 58,
  categoria: "consumo",
  app,
  pergunta: "Juizado de pequenas causas: como funciona, até que valor e como entrar",
  tituloSeo: "Juizado de pequenas causas: valor, advogado e como entrar",
  descricao: "Causas de até 40 salários mínimos; até 20, sem advogado. O pedido pode ser falado, e o começo não tem custas. Como entrar e os prazos do processo.",
  resumo: "Juizado de pequenas causas é o nome popular do Juizado Especial Cível. Ele julga causas de até 40 salários mínimos e algumas outras pelo tipo, como batida de carro. Até 20 salários mínimos, dá pra ir sem advogado. O pedido pode ser escrito ou falado na Secretaria do Juizado, e a primeira fase não tem custas. O jeito de entrar, no balcão ou pela internet, é de cada tribunal.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "balanca",
  tema: "justica",
  linha: {
    titulo: "As etapas do processo no Juizado",
    resumo: "As etapas do processo",
    nota: "Os prazos contam de momentos diferentes: os 15 dias da conciliação, do registro do pedido; os 10 dias do recurso, de quando você fica sabendo da sentença; as 48 horas do preparo, da entrega do recurso. A lei dos Juizados conta em dias úteis os prazos dos atos do processo, por isso a gente não calcula datas. A lei não fixa quanto tempo o processo todo leva.",
    marcos: [
      { quando: "Pedido", titulo: "Você entrega o pedido na Secretaria do Juizado", tipoPrazo: "sem_prazo", ancora: "como-entrar" },
      { quando: "Até 15 dias", titulo: "Sessão de conciliação, contada do registro do pedido", tipoPrazo: "legal", ancora: "audiencias" },
      { quando: "Instrução", titulo: "Sem acordo: audiência na hora ou em até 15 dias", tipoPrazo: "legal", ancora: "audiencias" },
      { quando: "Sentença", titulo: "O juiz decide na própria audiência", tipoPrazo: "sem_prazo", ancora: "audiencias" },
      { quando: "10 dias úteis", titulo: "Prazo do recurso, contado da ciência da sentença", tipoPrazo: "legal", ancora: "recurso" },
      { quando: "48 horas", titulo: "Preparo do recurso, contado da entrega dele", tipoPrazo: "legal", ancora: "recurso" },
    ],
  },
  secoes: [
    {
      id: "o-que-julga",
      curto: "O que julga",
      nome: "Até que valor",
      resumo: "40 salários mínimos",
      titulo: "O que o Juizado de pequenas causas julga",
      intro: "O nome certo é Juizado Especial Cível, da Lei 9.099/1995. Ele cuida das causas cíveis de menor complexidade, com processo simples e foco em acordo.",
      passos: [
        { de: "Pequenas causas é o nome popular do Juizado Especial Cível" },
        { de: "Causas de até 40 salários mínimos", prazo: "até 40 salários mínimos" },
        { de: "Algumas causas entram pelo tipo" },
        { de: "O que fica de fora" },
        { de: "Escolher o Juizado é abrir mão do que passar do limite" },
      ],
    },
    {
      id: "quem-pode",
      curto: "Quem pode",
      nome: "Quem pode pedir",
      resumo: "E contra quem: empresa, INSS ou prefeitura",
      titulo: "Quem pode entrar com o pedido, e contra quem",
      passos: [
        { de: "Quem pode abrir o pedido" },
        { de: "Quem não pode ser parte" },
        { de: "Contra o INSS ou a União: Juizado Especial Federal", prazo: "até 60 salários mínimos" },
        { de: "Contra o estado ou a prefeitura: Juizado da Fazenda Pública", prazo: "até 60 salários mínimos" },
      ],
    },
    {
      id: "advogado",
      curto: "Advogado",
      nome: "Precisa de advogado?",
      resumo: "Até 20 salários mínimos, não",
      titulo: "Precisa de advogado?",
      passos: [
        { de: "Até 20 salários mínimos, dá pra ir sem advogado", prazo: "até 20 salários mínimos" },
        { de: "O outro lado veio com advogado", onde: JEC },
        { de: "A empresa pode mandar um preposto" },
      ],
    },
    {
      id: "como-entrar",
      curto: "Como entrar",
      resumo: "Pedido escrito ou falado",
      titulo: "Como entrar com o pedido",
      intro: "A lei diz o básico do pedido. Endereço, horário e se dá pra mandar pela internet são de cada tribunal.",
      passos: [
        { de: "Pedido escrito ou falado, na Secretaria do Juizado", onde: JEC },
        { de: "O que o pedido precisa dizer" },
        { de: "Em qual cidade" },
        { de: "Balcão ou internet: cada tribunal diz como", onde: TJ },
        { de: "Mudou de endereço: avisar o Juizado" },
      ],
    },
    {
      id: "audiencias",
      curto: "Audiências",
      nome: "Conciliação e audiência",
      resumo: "O acordo, as provas e quem falta",
      titulo: "A conciliação e a audiência",
      passos: [
        { de: "Conciliação marcada pra até 15 dias", onde: JEC, prazo: "até 15 dias" },
        { de: "A conciliação pode ser por vídeo" },
        { de: "Fez acordo: ele vale como sentença" },
        { de: "Se quem foi processado faltar" },
        { de: "Se quem pediu faltar, o processo acaba" },
        { de: "Sem acordo: audiência com provas e até 3 testemunhas", prazo: "até 15 dias" },
      ],
    },
    {
      id: "recurso",
      curto: "Recurso",
      nome: "Sentença e recurso",
      resumo: "10 dias úteis, com advogado",
      titulo: "Sentença, recurso e cobrança",
      passos: [
        { de: "Recurso em 10 dias úteis", prazo: "10 dias úteis" },
        { de: "No recurso, advogado é obrigatório" },
        { de: "Preparo do recurso em 48 horas", prazo: "48 horas" },
        { de: "Embargos de declaração em 5 dias úteis", prazo: "5 dias úteis" },
        { de: "Ganhou e o outro não pagou", onde: JEC },
      ],
    },
    {
      id: "custas",
      curto: "Custas",
      nome: "Tem custas?",
      resumo: "Não na primeira fase",
      titulo: "Quanto custa",
      passos: [
        { de: "Primeira fase sem custas" },
        { de: "Na sentença, sem custas e sem honorários" },
        { de: "No recurso, quem recorre e perde paga" },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão pra fazer o pedido",
    itens: [
      "Seu nome, sua qualificação e seu endereço",
      "Nome e endereço de quem você vai processar, pessoa ou empresa",
      "Um resumo do que aconteceu e por que você tem razão",
      "O que você pede e o valor, dentro de 40 salários mínimos",
      "As provas que tiver: documentos, notas, contratos, conversas e fotos",
      "Nome de até 3 testemunhas, se houver",
    ],
  },
  cuidados: [
    { titulo: "O teto é em salários mínimos", texto: "A lei fala em 40 salários mínimos, e em 20 pra ir sem advogado. A gente não converte em reais, porque o valor acompanha o salário mínimo." },
    { titulo: "O que passar de 40 se perde", texto: "Escolher o Juizado é abrir mão do valor acima do limite, salvo num acordo." },
    { titulo: "Faltar tem consequência", texto: "Se quem pediu falta, o processo acaba. Se quem foi processado falta, os fatos do pedido podem ser tidos como verdadeiros." },
    { titulo: "Recurso: prazo curto e com advogado", texto: "São 10 dias úteis da ciência da sentença, com preparo em 48 horas, e o advogado é obrigatório." },
    { titulo: "Prazo pra entrar não está nesta lei", texto: "A Lei 9.099/1995 não fixa prazo pra abrir o pedido. Esse prazo depende do tipo de caso e está em outras leis, que este guia não leu." },
  ],
  faq: [
    { p: "Juizado de pequenas causas: até que valor?", r: "O Juizado Especial Cível julga causas de até 40 salários mínimos, além de algumas pelo tipo, como [despejo pra uso próprio](/guias/acao-de-despejo-prazos) e ressarcimento por acidente de veículo. A gente não converte em reais." },
    { p: "Juizado de pequenas causas precisa de advogado?", r: "Até 20 salários mínimos, não: você vai pessoalmente e pode ter advogado, se quiser. Acima de 20, é obrigatório. No recurso, as duas partes precisam de advogado." },
    { p: "Juizado de pequenas causas tem custas processuais?", r: "No primeiro grau, não: entrar não depende de pagar custas, taxas ou despesas, e a sentença não condena em honorários, salvo má-fé. No recurso há o preparo, e quem recorre e perde paga custas e honorários." },
    { p: "Como entrar no juizado de pequenas causas pela internet?", r: "Depende do tribunal: cada estado organiza os seus Juizados, e o site do Tribunal de Justiça diz se recebe o pedido pela internet e como. Pela lei, o pedido pode ser escrito ou falado na Secretaria do Juizado." },
    { p: "Quem pode usar o juizado de pequenas causas?", r: "Pessoa física capaz, MEI, microempresa, empresa de pequeno porte, OSCIP e sociedade de crédito ao microempreendedor. Não podem ser parte o incapaz, o preso, o poder público, as empresas públicas da União, a massa falida e o insolvente civil." },
    { p: "Juizado de pequenas causas: quanto tempo demora?", r: "A lei não fixa a duração do processo. Ela diz que a conciliação é marcada pra até 15 dias depois do registro do pedido e que, sem acordo, a audiência acontece na hora ou num dos 15 dias seguintes." },
    { p: "Existe juizado de pequenas causas federal?", r: "Existe o Juizado Especial Federal Cível, pra causas da Justiça Federal de até 60 salários mínimos contra a União, autarquias, fundações e empresas públicas federais. Contra estado e município, há o Juizado Especial da Fazenda Pública, também até 60 salários mínimos." },
  ],
  ajuda: "Até 20 salários mínimos, dá pra ir ao Juizado sem advogado, e quem enfrenta empresa ou parte com advogado pode pedir a assistência judiciária do Juizado. Pra causa acima de 20 salários mínimos ou pra recorrer, procure a Defensoria Pública, se não tem como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui o atendimento do Juizado.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o pedido, os comprovantes e as provas do caso. O app avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "O teto do Juizado em reais: muda com o salário mínimo e não convertemos.",
    "Como cada tribunal recebe o pedido (balcão, internet), o endereço e o horário: não lemos o site dos tribunais estaduais pra este guia.",
    "Quanto tempo o processo leva na prática: a lei não fixa.",
    "Prazo pra abrir o pedido: depende do tipo de caso e está em outras leis, que não lemos pra este guia.",
    "Se as causas da lista do antigo Código de Processo Civil, como acidente de veículo, podem passar de 40 salários mínimos no Juizado: a lei não diz com todas as letras, e não lemos entendimento de tribunal.",
    "Se os 15 dias da sessão de conciliação contam em dias úteis.",
    "Valor do preparo do recurso: cada tribunal tem a sua tabela.",
  ],
  relacionados: ["compra-arrependimento-e-produto-com-defeito", "salario-minimo-2027-valor", "golpe-do-pix-o-que-fazer", "lista-de-material-escolar-e-matricula", "acidente-de-carro-o-que-fazer", "nome-sujo-negativacao-e-prazo", "como-cancelar-plano-ou-assinatura", "aluguel-direitos-do-inquilino"],
};

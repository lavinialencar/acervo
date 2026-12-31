// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de Juizado, então todo passo é inline.
// Os fatos vêm de docs/pesquisa/guia-juizado-especial.md (consulta de 29/11/2026): Lei 9.099/1995 lida no texto
// atualizado da Câmara dos Deputados e conferida em fragmentos literais no Planalto e na cópia local; Lei 14.976/2024,
// Lei 10.259/2001 e Lei 12.153/2009 no Planalto; CPC de 1973, art. 275, e CPC de 2015, art. 1.063, no texto da Câmara;
// página do CNJ sobre os juizados especiais. A lei fala em salários mínimos: nada é convertido em reais nem calculado.
// Endereço, horário e pedido pela internet são de cada tribunal: o guia diz isso e não dá regra estadual.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const URL9099 = "https://www.planalto.gov.br/ccivil_03/leis/l9099.htm";
const L9099 = (art: string) => P(`Lei 9.099/1995, ${art}`, URL9099);
const CNJ = "CNJ, página CNJ Serviço: para que servem os juizados especiais";
const L10259 = P("Lei 10.259/2001, arts. 3º, 6º e 10, e CNJ, página CNJ Serviço: para que servem os juizados especiais", "https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10259.htm");
const L12153 = P("Lei 12.153/2009, arts. 2º e 5º", "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12153.htm");
const LISTA = P("Lei 9.099/1995, art. 3º, II a IV; CPC de 1973, art. 275, II; CPC, art. 1.063, na redação da Lei 14.976/2024", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14976.htm");
const JEC = { nome: "Juizado Especial Cível da sua cidade" };
const TJ = { nome: "Site do Tribunal de Justiça do seu estado" };

export const guia: GuiaSite = {
  slug: "juizado-especial-pequenas-causas",
  ordem: 58,
  categoria: "consumo",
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
        {
          titulo: "Pequenas causas é o nome popular do Juizado Especial Cível",
          texto: "A Lei 9.099/1995 criou os Juizados Especiais Cíveis e revogou a lei de 1984 do antigo Juizado de Pequenas Causas. O CNJ diz que o Juizado Especial Cível é conhecido popularmente como juizado de pequenas causas. O processo segue a oralidade, a simplicidade e a rapidez, e busca o acordo sempre que possível.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L9099("arts. 1º, 2º e 97"), nome: `Lei 9.099/1995, arts. 1º, 2º e 97, e ${CNJ}` },
        },
        {
          titulo: "Causas de até 40 salários mínimos",
          texto: "O Juizado julga as causas cujo valor não passa de 40 vezes o salário mínimo. A lei fala em salários mínimos, e a gente não converte em reais.",
          prazo: "até 40 salários mínimos",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 3º, I"),
        },
        {
          titulo: "Algumas causas entram pelo tipo",
          texto: "A lei também manda pro Juizado o despejo pra uso próprio, a ação de posse de imóvel de até 40 salários mínimos e as causas de uma lista do antigo Código de Processo Civil, como ressarcimento por acidente de veículo, cobrança de seguro por acidente de veículo, cobrança de condomínio, dano em prédio e cobrança de honorários de profissional liberal. Uma lei de 2024 confirmou que essa lista continua no Juizado.",
          tipoPrazo: "sem_prazo",
          fonte: LISTA,
        },
        {
          titulo: "O que fica de fora",
          texto: "Não vão pro Juizado Especial Cível as causas de pensão alimentícia, de falência, as fiscais, as de interesse do poder público (Fazenda Pública), as de acidente de trabalho, as de resíduos e as sobre estado e capacidade das pessoas, mesmo quando envolvem dinheiro. O CNJ cita também as ações trabalhistas, as de família com crianças ou adolescentes e as de herança e inventário.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L9099("art. 3º, § 2º"), nome: `Lei 9.099/1995, art. 3º, § 2º, e ${CNJ}` },
        },
        {
          titulo: "Escolher o Juizado é abrir mão do que passar do limite",
          texto: "Quem escolhe o Juizado renuncia ao valor que passar do limite, a não ser num acordo. A sentença que condena acima do limite não vale na parte que passa dele. Pedidos somados só entram se forem ligados e a soma couber no limite.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 3º, § 3º, e arts. 15 e 39"),
        },
      ],
    },
    {
      id: "quem-pode",
      curto: "Quem pode",
      nome: "Quem pode pedir",
      resumo: "E contra quem: empresa, INSS ou prefeitura",
      titulo: "Quem pode entrar com o pedido, e contra quem",
      passos: [
        {
          titulo: "Quem pode abrir o pedido",
          texto: "Podem entrar com o pedido a pessoa física capaz, o microempreendedor individual (MEI), a microempresa, a empresa de pequeno porte, a OSCIP e a sociedade de crédito ao microempreendedor. Quem é maior de 18 anos pode entrar sozinho, sem assistência. Quem recebeu de uma empresa o direito que vai cobrar (cessionário) não pode.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 8º, §§ 1º e 2º"),
        },
        {
          titulo: "Quem não pode ser parte",
          texto: "Não podem ser parte no Juizado Especial Cível o incapaz, o preso, o poder público (pessoas jurídicas de direito público), as empresas públicas da União, a massa falida e o insolvente civil. As outras empresas podem ser processadas lá, mas não podem abrir o pedido, diz o CNJ.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L9099("art. 8º, caput"), nome: `Lei 9.099/1995, art. 8º, caput, e ${CNJ}` },
        },
        {
          titulo: "Contra o INSS ou a União: Juizado Especial Federal",
          texto: "Causa da Justiça Federal de até 60 salários mínimos vai pro Juizado Especial Federal Cível. Lá, são rés a União, as autarquias, as fundações e as empresas públicas federais. As partes podem indicar representante, advogado ou não. O CNJ diz que pedido de benefício negado pela Previdência está entre as causas mais comuns.",
          prazo: "até 60 salários mínimos",
          tipoPrazo: "sem_prazo",
          fonte: L10259,
        },
        {
          titulo: "Contra o estado ou a prefeitura: Juizado da Fazenda Pública",
          texto: "Causas de até 60 salários mínimos contra o estado, o Distrito Federal, o município e as autarquias, fundações e empresas públicas ligadas a eles vão pro Juizado Especial da Fazenda Pública. Pessoa física, microempresa e empresa de pequeno porte podem entrar com o pedido.",
          prazo: "até 60 salários mínimos",
          tipoPrazo: "sem_prazo",
          fonte: L12153,
        },
      ],
    },
    {
      id: "advogado",
      curto: "Advogado",
      nome: "Precisa de advogado?",
      resumo: "Até 20 salários mínimos, não",
      titulo: "Precisa de advogado?",
      passos: [
        {
          titulo: "Até 20 salários mínimos, dá pra ir sem advogado",
          texto: "Nas causas de até 20 salários mínimos, as partes vão pessoalmente e podem ter advogado, se quiserem. Acima disso, o advogado é obrigatório. No recurso, ele é sempre obrigatório.",
          prazo: "até 20 salários mínimos",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 9º, caput, e art. 41, § 2º"),
        },
        {
          titulo: "O outro lado veio com advogado",
          texto: "Se a outra parte vem com advogado, ou se quem você processa é uma empresa, você pode pedir a assistência judiciária do órgão que funciona junto ao Juizado, na forma da lei do seu estado. O juiz também avisa as partes quando a causa pede um advogado.",
          tipoPrazo: "sem_prazo",
          onde: JEC,
          fonte: L9099("art. 9º, §§ 1º e 2º"),
        },
        {
          titulo: "A empresa pode mandar um preposto",
          texto: "A empresa processada pode ser representada por um preposto, com carta de preposição e poder pra fazer acordo, mesmo que ele não seja empregado dela.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 9º, § 4º"),
        },
      ],
    },
    {
      id: "como-entrar",
      curto: "Como entrar",
      resumo: "Pedido escrito ou falado",
      titulo: "Como entrar com o pedido",
      intro: "A lei diz o básico do pedido. Endereço, horário e se dá pra mandar pela internet são de cada tribunal.",
      passos: [
        {
          titulo: "Pedido escrito ou falado, na Secretaria do Juizado",
          texto: "O processo começa com o pedido, escrito ou oral, entregue na Secretaria do Juizado. Se você fala o pedido, a Secretaria põe por escrito e pode usar fichas ou formulários.",
          tipoPrazo: "sem_prazo",
          onde: JEC,
          fonte: L9099("art. 14, caput e § 3º"),
        },
        {
          titulo: "O que o pedido precisa dizer",
          texto: "De forma simples e em linguagem comum: o nome, a qualificação e o endereço de quem pede e de quem é processado; os fatos e os fundamentos, em resumo; e o que você pede, com o valor. Se ainda não dá pra saber a extensão do que é devido, a lei aceita pedido genérico.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 14, §§ 1º e 2º"),
        },
        {
          titulo: "Em qual cidade",
          texto: "Pode ser no Juizado da cidade de quem é processado, ou de onde ele trabalha ou tem loja, filial ou escritório, ou do lugar onde a obrigação devia ser cumprida. No pedido de reparação de dano, também na sua cidade ou no lugar do fato.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 4º"),
        },
        {
          titulo: "Balcão ou internet: cada tribunal diz como",
          texto: "Quem organiza os Juizados de cada estado é a lei estadual. Por isso o endereço, o horário e se o tribunal recebe o pedido pela internet mudam de um estado pra outro, e estão no site do Tribunal de Justiça do seu estado.",
          tipoPrazo: "sem_prazo",
          onde: TJ,
          fonte: L9099("art. 93"),
        },
        {
          titulo: "Mudou de endereço: avisar o Juizado",
          texto: "Durante o processo, a mudança de endereço tem de ser comunicada ao Juizado. Sem esse aviso, valem as intimações mandadas pro endereço antigo.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 19, § 2º"),
        },
      ],
    },
    {
      id: "audiencias",
      curto: "Audiências",
      nome: "Conciliação e audiência",
      resumo: "O acordo, as provas e quem falta",
      titulo: "A conciliação e a audiência",
      passos: [
        {
          titulo: "Conciliação marcada pra até 15 dias",
          texto: "Registrado o pedido, a Secretaria marca a sessão de conciliação pra acontecer em até 15 dias. Quem é processado recebe cópia do pedido, o dia e a hora, e o aviso de que, se faltar, o que você disse pode ser tido como verdade.",
          prazo: "até 15 dias",
          tipoPrazo: "legal",
          onde: JEC,
          fonte: L9099("art. 16 e art. 18, § 1º"),
        },
        {
          titulo: "A conciliação pode ser por vídeo",
          texto: "Desde 2020, a lei permite a conciliação não presencial, feita pelo Juizado com som e imagem em tempo real. O resultado é posto por escrito.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 22, § 2º (Lei 13.994/2020)"),
        },
        {
          titulo: "Fez acordo: ele vale como sentença",
          texto: "Se as partes fazem acordo, ele é escrito e homologado pelo juiz por sentença, que pode ser cobrada como título executivo. Contra essa sentença não cabe recurso.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 22, § 1º, e art. 41, caput"),
        },
        {
          titulo: "Se quem foi processado faltar",
          texto: "Se a outra parte não vai à conciliação ou à audiência, os fatos do pedido são tidos como verdadeiros, salvo se o juiz se convencer do contrário. Se ela não comparece ou se recusa a participar da conciliação por vídeo, o juiz dá a sentença.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("arts. 20 e 23"),
        },
        {
          titulo: "Se quem pediu faltar, o processo acaba",
          texto: "Se você, que abriu o pedido, falta a qualquer audiência, o processo é extinto. Se provar que a falta foi por força maior, o juiz pode dispensar você das custas.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 51, I e § 2º"),
        },
        {
          titulo: "Sem acordo: audiência com provas e até 3 testemunhas",
          texto: "Sem acordo, vem a audiência de instrução e julgamento, na hora ou num dos 15 dias seguintes. Nela as partes são ouvidas, as provas são apresentadas e o juiz dá a sentença. Cada parte leva até 3 testemunhas; se precisar que o Juizado as chame, o pedido vai à Secretaria pelo menos 5 dias antes da audiência.",
          prazo: "até 15 dias",
          tipoPrazo: "legal",
          fonte: L9099("arts. 27, 28, 33 e 34"),
        },
      ],
    },
    {
      id: "recurso",
      curto: "Recurso",
      nome: "Sentença e recurso",
      resumo: "10 dias úteis, com advogado",
      titulo: "Sentença, recurso e cobrança",
      passos: [
        {
          titulo: "Recurso em 10 dias úteis",
          texto: "Da sentença cabe recurso pro próprio Juizado, em 10 dias contados da ciência da sentença, ou seja, de quando você fica sabendo dela. Quem estava na audiência já sai sabendo do que foi decidido nela. A lei dos Juizados conta os prazos só em dias úteis, inclusive o do recurso.",
          prazo: "10 dias úteis",
          tipoPrazo: "legal",
          fonte: L9099("arts. 12-A, 19, § 1º, 41 e 42, caput"),
        },
        {
          titulo: "No recurso, advogado é obrigatório",
          texto: "No recurso, as duas partes têm de ter advogado. Quem julga é uma turma de 3 juízes.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 41, §§ 1º e 2º"),
        },
        {
          titulo: "Preparo do recurso em 48 horas",
          texto: "O preparo, que é o pagamento das despesas do processo, inclusive as que não foram cobradas no começo, é feito nas 48 horas seguintes à entrega do recurso, sem aviso do Juizado. Sem ele, o recurso é perdido (deserção). Quem tem assistência judiciária gratuita não paga.",
          prazo: "48 horas",
          tipoPrazo: "legal",
          fonte: L9099("art. 42, § 1º, e art. 54, parágrafo único"),
        },
        {
          titulo: "Embargos de declaração em 5 dias úteis",
          texto: "Cabem embargos de declaração contra a sentença, nos casos do Código de Processo Civil, por escrito ou falados, em 5 dias da ciência da decisão. Eles interrompem o prazo do recurso. Erro material pode ser corrigido pelo juiz por conta própria.",
          prazo: "5 dias úteis",
          tipoPrazo: "legal",
          fonte: L9099("arts. 12-A, 48, 49 e 50"),
        },
        {
          titulo: "Ganhou e o outro não pagou",
          texto: "Se a sentença não é cumprida depois que ela fica definitiva, você pode pedir a execução no próprio Juizado, até falando, sem nova citação. Na obrigação de entregar ou de fazer algo, o juiz pode fixar multa por dia.",
          tipoPrazo: "sem_prazo",
          onde: JEC,
          fonte: L9099("art. 52, IV e V"),
        },
      ],
    },
    {
      id: "custas",
      curto: "Custas",
      nome: "Tem custas?",
      resumo: "Não na primeira fase",
      titulo: "Quanto custa",
      passos: [
        {
          titulo: "Primeira fase sem custas",
          texto: "No primeiro grau, entrar no Juizado não depende de pagar custas, taxas ou despesas.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 54, caput"),
        },
        {
          titulo: "Na sentença, sem custas e sem honorários",
          texto: "A sentença do primeiro grau não condena quem perde a pagar custas nem honorários de advogado, salvo em caso de má-fé.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 55, caput"),
        },
        {
          titulo: "No recurso, quem recorre e perde paga",
          texto: "No recurso, quem recorreu e perdeu paga as custas e os honorários do advogado da outra parte, fixados entre 10% e 20% do valor da condenação ou, sem condenação, do valor corrigido da causa. A gente não faz essa conta.",
          tipoPrazo: "sem_prazo",
          fonte: L9099("art. 55, caput"),
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o pedido, os comprovantes e as provas do caso, e avisa o que vence, como a validade de um documento.",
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

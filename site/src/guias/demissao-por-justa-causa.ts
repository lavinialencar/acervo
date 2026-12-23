// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de justa causa, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-justa-causa.md (consulta de 29/11/2026): Constituição, art. 7º,
// XXIX, Leis 13.467/2017, 10.270/2001, 5.562/1968, 7.998/1990 e 8.036/1990, Decreto 10.854/2021 e LC 150/2015
// lidos no Planalto; texto consolidado da CLT (arts. 158, 165, 474, 477, 482 a 484, 791 e 840) e do ADCT no
// texto atualizado da Câmara dos Deputados, porque a página da CLT no Planalto não chega a esses artigos;
// Portaria Consolidada MTE nº 1/2025 e perguntas frequentes do Ministério do Trabalho no gov.br; Livro de
// Súmulas do TST. Súmula do TST entra como entendimento do tribunal, nunca como prazo da lei. O guia não diz
// se uma conduta concreta é justa causa, e nenhum valor de rescisão, multa ou FGTS é calculado aqui.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const CAMARA = "https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html";
const ADCT = "https://www2.camara.leg.br/legin/fed/conadc/1988/constituicao.adct-1988-5-outubro-1988-322234-normaatualizada-pl.html";
const MTE = "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/acoes-e-programas/programas-projetos-acoes-obras-e-atividades/proteja/duvidas-frequentes";
const PORTARIA = "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/PDFPortariaMTEConsolidadan1de17dedezembrode2025compiladaem20.01.2026.pdf";
const TST = "https://www.tst.jus.br/documents/d/guest/livrointernet-12-pdf";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const CLT = (art: string) => P(`CLT, ${art} (texto atualizado da Câmara dos Deputados)`, CAMARA);
const L13467 = (art: string) => P(`CLT, ${art}, na redação da Lei 13.467/2017`, "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm");
const LC150 = (art: string) => P(`Lei Complementar 150/2015, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm");
const RH = { nome: "Setor de pessoal ou RH da empresa" };
const VARA = { nome: "Vara do Trabalho da sua cidade" };

export const guia: GuiaSite = {
  slug: "demissao-por-justa-causa",
  ordem: 54,
  categoria: "trabalho-e-renda",
  pergunta: "Demissão por justa causa: o que recebe, motivos e prazo",
  tituloSeo: "Demissão por justa causa: o que recebe e os motivos",
  descricao: "Na justa causa você recebe o saldo de salário e as férias vencidas, e a empresa tem 10 dias pra pagar. Ponha o último dia do contrato e veja cada prazo.",
  resumo: "Na justa causa, a empresa encerra o contrato por uma falta do empregado que está na lista da CLT, no art. 482. Pelo Ministério do Trabalho, quem sai assim recebe o saldo de salário e as férias vencidas, e fica sem aviso prévio, 13º e férias proporcionais, saque e multa do FGTS e seguro-desemprego. A empresa tem 10 dias pra pagar. Quem discorda tem até 2 anos pra entrar na Justiça do Trabalho.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "pasta",
  tema: "emprego",
  linha: {
    titulo: "Contado do último dia do contrato",
    resumo: "A partir do último dia do contrato",
    rotuloData: "Qual foi o último dia do contrato?",
    nota: "Os 10 dias e os 2 anos contam do fim do contrato. Os 2 anos são o limite pra entrar com a ação, e a gente não converte esse prazo em dias. Nada sai do seu aparelho.",
    marcos: [
      { quando: "Último dia", titulo: "A empresa encerra o contrato por justa causa", tipoPrazo: "sem_prazo", ancora: "motivos" },
      { quando: "10 dias", dias: 10, titulo: "Prazo pra empresa pagar a rescisão e entregar os documentos", tipoPrazo: "legal", ancora: "prazo" },
      { quando: "2 anos", titulo: "Limite pra entrar com ação na Justiça do Trabalho", tipoPrazo: "legal", ancora: "discordar" },
    ],
  },
  secoes: [
    {
      id: "motivos",
      curto: "Os motivos",
      nome: "Quais os motivos",
      resumo: "A lista do art. 482 da CLT",
      titulo: "Os motivos da justa causa na CLT",
      intro: "A CLT lista, no art. 482, as faltas do empregado que permitem à empresa encerrar o contrato por justa causa. A gente mostra a lista e não diz se um caso concreto se encaixa nela.",
      passos: [
        {
          titulo: "Improbidade, mau procedimento e concorrência",
          texto: "Estão na lista: ato de improbidade; incontinência de conduta ou mau procedimento; e negociação habitual, por conta própria ou de outra pessoa, sem permissão da empresa, quando faz concorrência a ela ou prejudica o serviço.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 482, a a c"),
        },
        {
          titulo: "Condenação criminal, desídia e embriaguez",
          texto: "Também estão: condenação criminal do empregado com sentença definitiva, quando a pena não foi suspensa; desídia no desempenho das funções; e embriaguez habitual ou em serviço.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 482, d a f"),
        },
        {
          titulo: "Segredo da empresa, indisciplina e abandono",
          texto: "Violação de segredo da empresa; ato de indisciplina ou de insubordinação; e abandono de emprego.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 482, g a i"),
        },
        {
          titulo: "Ofensa ou agressão, jogos de azar e perda da habilitação",
          texto: "Ato lesivo da honra ou da boa fama, ou ofensa física, praticado no serviço contra qualquer pessoa, ou contra a empresa e os superiores, salvo legítima defesa; prática constante de jogos de azar; e, desde a reforma trabalhista de 2017, a perda da habilitação ou dos requisitos que a lei exige pra profissão, por conduta dolosa (intencional) do empregado. A CLT também fala em atos contra a segurança nacional comprovados em inquérito administrativo.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L13467("art. 482, j a m"), nome: "CLT, art. 482, j a m (alínea m pela Lei 13.467/2017) e parágrafo único" },
        },
        {
          titulo: "Recusar o equipamento de proteção é ato faltoso",
          texto: "Fora do art. 482, a CLT diz que é ato faltoso do empregado recusar, sem justificativa, usar o equipamento de proteção individual (EPI) que a empresa fornece ou seguir as instruções de segurança dela.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 158, parágrafo único"),
        },
        {
          titulo: "Abandono de emprego: o que diz o TST",
          texto: "O art. 482 não diz quantos dias de ausência são abandono de emprego. O TST entende, na Súmula 32, que se presume o abandono quando o trabalhador não volta ao serviço em até 30 dias depois do fim do benefício do INSS e não justifica. É entendimento do tribunal, não está escrito na CLT.",
          tipoPrazo: "sem_prazo",
          fonte: P("TST, Súmula 32 (entendimento reafirmado no IRR 226, publicado em 02/09/2025)", TST),
        },
        {
          titulo: "Suspensão de mais de 30 dias vira dispensa sem justa causa",
          texto: "A CLT diz que a suspensão do empregado por mais de 30 dias seguidos importa na rescisão injusta do contrato.",
          prazo: "mais de 30 dias",
          tipoPrazo: "legal",
          fonte: CLT("art. 474"),
        },
        {
          titulo: "Empregado doméstico tem lista própria",
          texto: "Pro doméstico, a lista está na Lei Complementar 150/2015. Ela é parecida com a da CLT e inclui maus-tratos a idoso, doente, pessoa com deficiência ou criança sob os cuidados do empregado. Nessa lei, abandono de emprego é a ausência sem justificativa por pelo menos 30 dias corridos.",
          prazo: "30 dias corridos",
          tipoPrazo: "legal",
          fonte: LC150("art. 27, I e IX"),
        },
      ],
    },
    {
      id: "recebe",
      curto: "O que recebo",
      nome: "O que eu recebo",
      resumo: "Saldo de salário e férias vencidas",
      titulo: "O que entra na rescisão e o que fica de fora",
      intro: "O detalhe de cada parcela, em cada tipo de saída, está no guia da rescisão. Aqui fica só o que muda na justa causa.",
      passos: [
        {
          titulo: "Entram o saldo de salário e as férias vencidas",
          texto: "Pelo Ministério do Trabalho, quem é dispensado com justa causa recebe o saldo de salário, que são os dias trabalhados no mês da saída, e as férias vencidas, com um terço a mais. Se o prazo pra empresa dar essas férias já tinha acabado, elas são pagas em dobro. A CLT diz que as férias já adquiridas são devidas qualquer que seja a causa da saída.",
          tipoPrazo: "sem_prazo",
          onde: RH,
          fonte: { ...P("Ministério do Trabalho, Perguntas Frequentes (dispensa com justa causa), e CLT, art. 146, caput", MTE) },
        },
        {
          titulo: "Ficam de fora aviso prévio, 13º e férias proporcionais",
          texto: "Na justa causa, não há aviso prévio, 13º proporcional nem férias proporcionais. A CLT tira as férias do período incompleto de quem foi demitido por justa causa, e o decreto do 13º exclui a gratificação proporcional na rescisão com justa causa.",
          tipoPrazo: "sem_prazo",
          fonte: P("Ministério do Trabalho, Perguntas Frequentes; CLT, arts. 146, parágrafo único, e 147; Decreto 10.854/2021, art. 82", MTE),
        },
        {
          titulo: "FGTS: sem saque nem multa, o saldo fica na conta",
          texto: "A justa causa não libera o saque do FGTS nem tem a multa rescisória. A lei libera o saque na despedida sem justa causa, inclusive a indireta. O saldo continua na conta e pode sair por outro motivo da lei, como aposentadoria ou 3 anos seguidos fora do regime do FGTS. Os casos estão no guia do FGTS.",
          tipoPrazo: "sem_prazo",
          fonte: P("Lei 8.036/1990, art. 20, I, III e VIII, e Ministério do Trabalho, Perguntas Frequentes", "https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm"),
        },
        {
          titulo: "Sem seguro-desemprego",
          texto: "A lei dá o seguro-desemprego a quem foi dispensado sem justa causa, inclusive na rescisão indireta. Quem sai por justa causa não está nessa regra. Os detalhes estão no guia do seguro-desemprego.",
          tipoPrazo: "sem_prazo",
          fonte: P("Lei 7.998/1990, arts. 2º, I, e 3º, caput", "https://www.planalto.gov.br/ccivil_03/leis/l7998.htm"),
        },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo",
      nome: "Prazo pra pagar",
      resumo: "Até 10 dias, e multa se atrasar",
      titulo: "Prazo pra pagar e o termo de rescisão",
      passos: [
        {
          titulo: "10 dias pra pagar e entregar os documentos",
          texto: "Também na justa causa, a empresa tem até 10 dias, contados do fim do contrato, pra pagar o que está no termo de rescisão e entregar os documentos que provam a comunicação da saída aos órgãos. O Ministério do Trabalho fala em 10 dias corridos.",
          prazo: "até 10 dias",
          tipoPrazo: "legal",
          onde: RH,
          fonte: { ...L13467("art. 477, § 6º"), nome: "CLT, art. 477, § 6º, na redação da Lei 13.467/2017, e Ministério do Trabalho, Perguntas Frequentes" },
        },
        {
          titulo: "Atrasou: multa a seu favor",
          texto: "Se a empresa passa do prazo, a CLT prevê multa a favor do empregado, no valor do salário dele, corrigido, salvo se ficar provado que foi o trabalhador quem causou o atraso. A gente não calcula esse valor.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 477, § 8º"),
        },
        {
          titulo: "Cada parcela separada no termo",
          texto: "Em qualquer tipo de saída, o termo de rescisão tem de trazer o nome e o valor de cada parcela paga. A quitação vale só pras parcelas que estão nele.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 477, § 2º"),
        },
      ],
    },
    {
      id: "carteira",
      curto: "Carteira",
      nome: "Fica na carteira?",
      resumo: "Anotação desabonadora é proibida",
      titulo: "O que fica na carteira de trabalho",
      passos: [
        {
          titulo: "A empresa anota o fim do contrato",
          texto: "Na saída, a empresa tem de anotar o fim do contrato na Carteira de Trabalho, comunicar a dispensa aos órgãos e pagar a rescisão no prazo.",
          tipoPrazo: "legal",
          fonte: L13467("art. 477, caput"),
        },
        {
          titulo: "Anotação que fala mal da sua conduta é proibida",
          texto: "A CLT proíbe a empresa de fazer, na sua carteira, anotação desabonadora da sua conduta. Se fizer, fica sujeita a multa.",
          tipoPrazo: "sem_prazo",
          fonte: P("CLT, art. 29, §§ 4º e 5º, incluídos pela Lei 10.270/2001", "https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10270.htm"),
        },
        {
          titulo: "Na Carteira Digital vai a data da saída",
          texto: "Pela portaria do Ministério do Trabalho em vigor desde 2 de janeiro de 2026, na saída a empresa anota na carteira a data do desligamento e, se o aviso foi indenizado, a data projetada do fim do contrato, até o 10º dia seguinte. O motivo da saída está na lista do registro de empregados que a empresa manda ao governo, e não na lista do que se anota na carteira. A Carteira de Trabalho Digital não pode ter informação que contrarie a proibição de anotação desabonadora.",
          prazo: "até o 10º dia",
          tipoPrazo: "regulamento",
          fonte: P("Portaria Consolidada MTE nº 1/2025, arts. 13, VII, 14, V e § 3º, e 117", PORTARIA),
        },
      ],
    },
    {
      id: "discordar",
      curto: "Discordo",
      nome: "Discordo da justa causa",
      resumo: "Até 2 anos pra ir à Justiça",
      titulo: "Discordo da justa causa: a Justiça do Trabalho",
      passos: [
        {
          titulo: "Até 2 anos depois do fim do contrato",
          texto: "A ação sobre créditos do contrato de trabalho tem de ser aberta até 2 anos depois do fim do contrato, e pode cobrar o que é devido dos últimos 5 anos. Pela CLT, só a abertura da reclamação na Justiça interrompe esse prazo.",
          prazo: "até 2 anos",
          tipoPrazo: "legal",
          onde: VARA,
          fonte: { ...P("Constituição, art. 7º, XXIX, e CLT, art. 11, caput e § 3º", "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm") },
        },
        {
          titulo: "Dá pra reclamar sem advogado nas Varas do Trabalho",
          texto: "A CLT deixa o empregado reclamar pessoalmente na Justiça do Trabalho e acompanhar a reclamação até o fim, ou ser representado pelo sindicato ou por advogado. O TST entende, na Súmula 425, que reclamar sem advogado vale nas Varas do Trabalho e nos Tribunais Regionais, e não nos recursos ao TST e em algumas ações.",
          tipoPrazo: "sem_prazo",
          onde: VARA,
          fonte: P("CLT, art. 791 (texto atualizado da Câmara dos Deputados), e TST, Súmula 425", CAMARA),
        },
        {
          titulo: "A reclamação pode ser escrita ou falada",
          texto: "A reclamação pode ser escrita ou verbal. A escrita traz os fatos e o pedido, que tem de ser certo, determinado e com o valor indicado. A verbal é passada a termo, por escrito, na própria Justiça.",
          tipoPrazo: "sem_prazo",
          onde: VARA,
          fonte: CLT("art. 840, caput e §§ 1º e 2º"),
        },
        {
          titulo: "Culpa dos dois lados",
          texto: "Se a Justiça reconhece culpa recíproca, de empregado e empresa, a CLT manda reduzir pela metade a indenização que seria devida se a culpa fosse só da empresa.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 484"),
        },
      ],
    },
    {
      id: "estabilidade",
      curto: "Gestante e CIPA",
      resumo: "A proibição é da dispensa sem justa causa",
      titulo: "Gestante e membro eleito da CIPA",
      passos: [
        {
          titulo: "A proibição é da dispensa arbitrária ou sem justa causa",
          texto: "A Constituição proíbe a dispensa arbitrária ou sem justa causa da empregada gestante, da confirmação da gravidez até 5 meses depois do parto, e do empregado eleito pra direção da CIPA, do registro da candidatura até 1 ano depois do fim do mandato. Os prazos da gestante estão no guia da gestação.",
          tipoPrazo: "sem_prazo",
          fonte: P("ADCT, art. 10, II, a e b (texto atualizado da Câmara dos Deputados)", ADCT),
        },
        {
          titulo: "CIPA: na Justiça, a empresa prova o motivo",
          texto: "Pela CLT, o representante dos empregados na CIPA não pode ser dispensado sem motivo disciplinar, técnico, econômico ou financeiro. Se houver reclamação na Justiça do Trabalho, cabe à empresa provar o motivo, senão é condenada a reintegrar o empregado.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 165"),
        },
      ],
    },
    {
      id: "indireta",
      curto: "Falta da empresa",
      nome: "A falta é da empresa",
      resumo: "A rescisão indireta, pedida na Justiça",
      titulo: "Quando a falta é da empresa: rescisão indireta",
      intro: "A CLT também lista, no art. 483, faltas da empresa. Nelas, o empregado pode considerar o contrato rescindido e pedir a indenização.",
      passos: [
        {
          titulo: "As faltas da empresa no art. 483",
          texto: "Exigir serviço acima das suas forças, proibido por lei, contrário aos bons costumes ou fora do contrato; tratar você com rigor excessivo, a empresa ou os chefes; expor você a perigo manifesto de mal considerável; não cumprir as obrigações do contrato; praticar contra você ou sua família ato lesivo da honra e da boa fama; ofender você fisicamente, salvo legítima defesa; ou reduzir o trabalho por peça ou tarefa a ponto de afetar bastante o salário.",
          tipoPrazo: "sem_prazo",
          fonte: CLT("art. 483, a a g"),
        },
        {
          titulo: "É reconhecida numa ação na Justiça",
          texto: "Pelo Ministério do Trabalho, a rescisão indireta precisa de uma ação na Justiça do Trabalho, e, se for confirmada, o trabalhador tem os mesmos direitos da dispensa sem justa causa. Quando a falta é não cumprir o contrato ou reduzir o trabalho por peça, a CLT deixa o empregado continuar ou não no serviço até a decisão final.",
          tipoPrazo: "sem_prazo",
          onde: VARA,
          fonte: P("Ministério do Trabalho, Perguntas Frequentes (rescisão indireta), e CLT, art. 483, § 3º", MTE),
        },
        {
          titulo: "Doméstico: violência contra a mulher também é falta do empregador",
          texto: "Pra empregada doméstica, a lei inclui entre as faltas do empregador praticar qualquer forma de violência doméstica ou familiar contra mulheres da Lei Maria da Penha, além de tratamento com rigor excessivo ou de forma degradante.",
          tipoPrazo: "sem_prazo",
          fonte: LC150("art. 27, parágrafo único, II e VII"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "A comunicação da dispensa, com a data e o motivo informado",
      "O termo de rescisão, com cada parcela e o valor de cada uma",
      "O comprovante do pagamento da rescisão",
      "A data de saída na Carteira de Trabalho Digital",
      "Advertências, suspensões e outros papéis recebidos no contrato, se houver",
      "Holerites e o extrato do FGTS",
      "A data do fim do contrato, de onde contam os 2 anos pra ir à Justiça",
    ],
  },
  cuidados: [
    { titulo: "A lista é da lei, o caso é seu", texto: "O guia não diz se uma conduta concreta é justa causa. Ele mostra a lista da CLT e o prazo pra discordar na Justiça do Trabalho." },
    { titulo: "Súmula não é lei", texto: "A regra dos 30 dias do abandono (Súmula 32) e o alcance da reclamação sem advogado (Súmula 425) são entendimento do TST. Eles não estão escritos na CLT." },
    { titulo: "Férias vencidas entram", texto: "Mesmo na justa causa, as [férias](/guias/ferias-clt-regras-e-prazos) que você já tinha adquirido são pagas, com um terço a mais. As do período incompleto não." },
    { titulo: "Doméstico segue outra lei", texto: "Pro empregado doméstico, a lista de faltas e a rescisão indireta estão na Lei Complementar 150/2015, art. 27." },
  ],
  faq: [
    { p: "Demissão por justa causa: o que recebe?", r: "Pelo Ministério do Trabalho, o saldo de salário e as férias vencidas, com um terço a mais. Ficam de fora aviso prévio, 13º proporcional, férias proporcionais, multa e saque do FGTS e seguro-desemprego." },
    { p: "Demissão por justa causa: quais os motivos?", r: "Os da CLT, art. 482: improbidade, incontinência de conduta ou mau procedimento, negociação habitual que faz concorrência, condenação criminal definitiva, desídia, embriaguez habitual ou em serviço, violação de segredo, indisciplina ou insubordinação, abandono de emprego, ofensa ou agressão, jogos de azar constantes e perda dolosa da habilitação profissional." },
    { p: "Demissão por justa causa fica registrado na carteira?", r: "A CLT proíbe anotação desabonadora da conduta na carteira. Pela portaria do Ministério do Trabalho, na saída a empresa anota a data do desligamento; o motivo vai pro registro de empregados que ela manda ao governo, não pra lista do que se anota na carteira." },
    { p: "Demissão por justa causa recebe seguro-desemprego?", r: "Não. A lei dá o seguro a quem foi dispensado sem justa causa, inclusive na rescisão indireta." },
    { p: "Demissão por justa causa pode sacar FGTS?", r: "Não pela demissão, e não há multa rescisória. O saldo fica na conta e pode ser sacado por outro motivo da lei, como aposentadoria ou 3 anos seguidos fora do regime do FGTS." },
    { p: "Demissão por justa causa: quantos dias para pagar?", r: "Até 10 dias contados do fim do contrato, como em qualquer saída. Se atrasar, a CLT prevê multa a favor do empregado no valor do salário dele." },
    { p: "Como reverter demissão por justa causa?", r: "A gente não diz se dá pra reverter. O caminho é uma reclamação na Justiça do Trabalho, aberta até 2 anos depois do fim do contrato. A CLT deixa reclamar pessoalmente, ou com o sindicato ou um advogado." },
  ],
  ajuda: "Procure o sindicato da sua categoria, a Defensoria Pública, se não tem como pagar advogado, ou um advogado trabalhista se você discorda da justa causa, se a empresa não pagou no prazo ou se pensa em pedir a rescisão indireta. Esses casos vão pra Justiça do Trabalho. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a comunicação da dispensa, o termo de rescisão e outros documentos do trabalho, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Se a empresa precisa dar advertência ou suspensão antes da justa causa, e em quanto tempo depois da falta tem de aplicá-la: a CLT não fala disso, e não lemos súmula ou norma sobre isso.",
    "A forma da comunicação da justa causa, como por escrito, com testemunha ou por mensagem de celular: não achamos norma.",
    "Quem tem de provar a falta numa ação: a CLT divide o ônus da prova (art. 818), e não lemos súmula que trate da justa causa.",
    "Exame demissional na justa causa (NR-7).",
    "Se a justa causa impede concurso público ou investigação social: não achamos norma geral.",
    "Justa causa de quem tem garantia por acidente de trabalho, de dirigente sindical e de aprendiz.",
    "O que é devido se a Justiça afastar a justa causa.",
    "Se o motivo da saída aparece em alguma tela do app Carteira de Trabalho Digital: lemos só a portaria.",
    "Se o saque-aniversário do FGTS continua depois da justa causa.",
  ],
  relacionados: ["rescisao-o-que-receber-e-prazo", "fgts-quando-posso-sacar", "seguro-desemprego-quem-tem-direito", "aviso-previo-e-pedido-de-demissao", "carteira-de-trabalho-digital-primeiro-emprego", "direitos-da-gestante-e-pre-natal", "ferias-clt-regras-e-prazos"],
};

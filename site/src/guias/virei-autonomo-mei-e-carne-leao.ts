// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Passos com `de` vêm de app/src/data/guias/rendaAutonomo.ts
// (reconferido na fonte em 18/11/2026). Os inline seguem docs/pesquisa/guia-renda-autonomo.md
// e, só no teto do MEI pela LC 238/2026, docs/pesquisa/guia-marca-e-sociedade.md.
// Nenhum valor de imposto ou contribuição é calculado. O guia não diz se MEI é melhor que autônomo.
import type { GuiaSite } from "../data/tipos";
import { guiaRendaAutonomo as app } from "../../../app/src/data/guias/rendaAutonomo";

const LC123 = { nome: "LC 123/2006, art. 18-A", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm", consultadoEm: "2026-11-18", status: "lido" as const };
const LC238 = { nome: "LC 238/2026, que altera o art. 18-A da LC 123/2006", url: "https://planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm", consultadoEm: "2026-12-11", status: "lido" as const };
const RECEITA_CARNE = { nome: "Receita Federal, pagamento do carnê-leão", url: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/carne-leao" };
const PORTAL_MEI = { nome: "Portal do Empreendedor, no gov.br", url: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/pt-br" };

export const guia: GuiaSite = {
  slug: "virei-autonomo-mei-e-carne-leao",
  ordem: 9,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Virei autônomo: como pagar imposto e quando abrir MEI",
  tituloSeo: "Virei autônomo: carnê-leão, INSS e MEI, passo a passo",
  descricao: "Carnê-leão até o último dia útil do mês seguinte e INSS até o dia 15. Cada prazo do autônomo, com a lei, e o que muda se você abrir MEI.",
  resumo: "Quem passa a receber como autônomo ganha algumas obrigações todo mês e uma por ano. Aqui estão elas, com o prazo de cada uma, e o que muda se você abrir MEI.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-12-31",
  desenho: "pasta",
  tema: "imposto",
  linha: {
    titulo: "Todo mês, contando do mês em que você recebeu",
    resumo: "Todo mês, e a declaração do ano seguinte",
    rotuloData: "Quando você recebeu?",
    nota: "Esses prazos se repetem a cada mês em que entra dinheiro de autônomo. Eles contam do mês do recebimento, por isso a linha mostra a regra, sem dia calculado.",
    marcos: [
      { quando: "todo dia 15", titulo: "Pagar a contribuição ao INSS", tipoPrazo: "legal", ancora: "inss" },
      { quando: "mês seguinte", titulo: "Pagar o carnê-leão até o último dia útil do mês seguinte", tipoPrazo: "legal", ancora: "carne-leao" },
      { quando: "ano seguinte", titulo: "Entregar a declaração anual de IR", tipoPrazo: "legal", ancora: "declaracao" },
    ],
  },
  secoes: [
    {
      id: "carne-leao",
      curto: "Carnê-leão",
      nome: "Autônomo sem CNPJ",
      resumo: "O carnê-leão",
      titulo: "Carnê-leão: o imposto de quem recebe sem desconto na fonte",
      intro: "Quem trabalha como autônomo sem CNPJ continua pessoa física. Quando recebe de outra pessoa física, ou do exterior, ninguém desconta o imposto antes. Quem faz isso é você, todo mês, pelo carnê-leão.",
      passos: [
        { de: "Carnê-leão, prazo de recolhimento", titulo: "Pagar até o último dia útil do mês seguinte", prazo: "último dia útil do mês seguinte", onde: RECEITA_CARNE, texto: "Recebeu de pessoa física ou do exterior, sem imposto retido? O carnê-leão daquele mês vence no último dia útil do mês seguinte ao recebimento." },
        { de: "Isenção de carnê-leão até R$ 5.000 por mês", titulo: "Até R$ 5.000 no mês não paga imposto", texto: "Desde janeiro de 2026, rendimento tributável de até R$ 5.000,00 no mês não paga imposto. Entre R$ 5.000,01 e R$ 7.350,00 o imposto tem uma redução parcial. A gente não calcula o seu valor." },
        { de: "Multa por atraso no carnê-leão", titulo: "Atrasar dá multa, mesmo sem imposto no fim do ano", texto: "Deixar de pagar o carnê-leão do mês gera multa de 50% sobre o valor que não foi pago. A multa vale mesmo que, na declaração anual, não sobre imposto a pagar." },
      ],
    },
    {
      id: "inss",
      curto: "INSS",
      nome: "INSS do autônomo",
      resumo: "Até o dia 15",
      titulo: "Contribuição ao INSS",
      intro: "Quem trabalha por conta própria é segurado obrigatório do INSS, como contribuinte individual. Não existe desconto automático: o próprio autônomo paga.",
      passos: [
        { de: "Contribuição ao INSS, dia 15", titulo: "Pagar até o dia 15 do mês seguinte", prazo: "dia 15 do mês seguinte", onde: { nome: "Meu INSS (site ou app)", url: "https://meu.inss.gov.br" }, texto: "A contribuição de cada mês vence no dia 15 do mês seguinte. Sem contribuir, o tempo não conta e não há direito a benefício. O valor você confere no canal oficial: a gente não calcula." },
      ],
    },
    {
      id: "mei",
      curto: "MEI",
      nome: "Abrir MEI",
      resumo: "Teto e requisitos",
      titulo: "Se você abrir MEI",
      intro: "O MEI é uma empresa, com CNPJ, no Simples Nacional. O autônomo sem CNPJ continua pessoa física. O Acervo não diz qual caminho é melhor: mostra só as regras de cada um.",
      passos: [
        { de: "Limite de faturamento do MEI", titulo: "Quem pode ser MEI", texto: "Em 2027, o teto é de R$ 110.000,00 de faturamento no ano, desde que o aumento entre no Orçamento federal, como mostra um passo mais abaixo. Até 31/12/2026, é de R$ 81.000,00. O MEI também não pode ser titular, sócio ou administrador de outra empresa. Ele pode ter 1 empregado até 31/12/2026 e até 2 a partir de 1º de janeiro de 2027, cada um ganhando um salário mínimo ou o piso da categoria." },
        {
          titulo: "No ano em que abre, o teto é por mês",
          texto: "Pra quem abre em 2027, o limite do primeiro ano é de R$ 9.166,67 por mês de atividade, com a mesma condição do Orçamento que vale pro teto de R$ 110 mil. Pra quem abriu em 2026, é de R$ 6.750,00 por mês. Mês começado conta como mês inteiro.",
          tipoPrazo: "legal",
          fonte: { ...LC238, nome: "LC 123/2006, art. 18-A, §§ 1º e 2º; LC 238/2026, arts. 2º, parágrafo único, e 3º" },
        },
        {
          titulo: "O teto sobe em 2027 e em 2028",
          texto: "Já é lei: o teto de R$ 81.000,00 vale até 31/12/2026. Sobe pra R$ 110.000,00 em 2027 e pra R$ 140.000,00 em 2028. A própria lei condiciona a mudança a ela ser considerada nos orçamentos de 2027 a 2029. O de 2027 passou no Congresso em 17/12/2026, e não achamos a lei publicada até 31/12/2026.",
          tipoPrazo: "legal",
          fonte: { ...LC238, nome: "LC 238/2026, arts. 1º a 3º; página do Orçamento de 2027 no Congresso Nacional", consultadoEm: "2026-12-31" },
        },
        {
          titulo: "Onde abrir o MEI",
          texto: "O MEI é aberto no Portal do Empreendedor, no gov.br, e paga um boleto mensal, o DAS. Segundo orientação de terceiros, o sistema gera o CNPJ e o CCMEI, o certificado do MEI, no mesmo ato, sem passar pela Junta Comercial. A página oficial bloqueou a nossa leitura, então confira lá o passo a passo.",
          tipoPrazo: "sem_prazo",
          onde: PORTAL_MEI,
          fonte: { nome: "Orientação de terceiros, página oficial do MEI não lida", consultadoEm: "2026-11-18", status: "orientacao" },
        },
      ],
    },
    {
      id: "nota",
      curto: "Nota fiscal",
      nome: "Nota fiscal e recibo",
      resumo: "A prefeitura e o RPA",
      titulo: "Nota fiscal e recibo",
      passos: [
        { de: "Nota fiscal é regra do seu município", titulo: "Nota fiscal depende da prefeitura", onde: { nome: "Prefeitura da sua cidade" }, texto: "Não existe uma lei federal única que obrigue o autônomo pessoa física a emitir nota. Quem cadastra e autoriza a emissão é a prefeitura, e a regra muda de cidade pra cidade." },
        {
          titulo: "O recibo de autônomo (RPA) é da empresa que contrata",
          texto: "Quando uma empresa paga um autônomo sem CNPJ, quem costuma emitir o recibo, o RPA, é a empresa. Não achamos uma lei federal que crie o RPA com esse nome: é prática contábil.",
          tipoPrazo: "sem_prazo",
          fonte: { nome: "Orientação de terceiros, sem lei federal que nomeie o RPA", consultadoEm: "2026-11-18", status: "orientacao" },
        },
      ],
    },
    {
      id: "declaracao",
      curto: "Declaração",
      nome: "Declaração anual",
      resumo: "Quando o autônomo precisa declarar",
      titulo: "Declaração anual de Imposto de Renda",
      passos: [
        { de: "Declaração anual de IR", titulo: "Quando o autônomo precisa declarar", prazo: "em 2026: 23/03 a 29/05", texto: "Na declaração de 2026, era obrigado quem teve mais de R$ 35.584,00 de rendimento tributável no ano anterior, e a renda de autônomo entra nessa conta. Há outros critérios, de bens, ganho de capital e bolsa. O prazo em 2026 foi de 23/03 a 29/05." },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "Comprovantes de cada recebimento",
      "DARF de cada carnê-leão pago",
      "Guia de cada contribuição ao INSS (GPS)",
      "CCMEI, o certificado do MEI, se você abrir MEI",
      "Notas fiscais emitidas, se a sua prefeitura exigir",
    ],
  },
  cuidados: [
    { titulo: "Multa mesmo sem imposto no fim do ano", texto: "A multa de 50% pelo carnê-leão atrasado vale mesmo que a declaração anual não tenha imposto a pagar. Ela é cobrada à parte." },
    { titulo: "R$ 81 mil é o teto só até 2026", texto: "A lei já aprovou R$ 110 mil em 2027 e R$ 140 mil em 2028, com a condição dos orçamentos. Desconfie de conteúdo antigo com outro número." },
    { titulo: "Sócio de outra empresa não pode ser MEI", texto: "Quem é titular, sócio ou administrador de outra empresa fica fora do MEI pela lei." },
    { titulo: "Nota fiscal não é igual em todo lugar", texto: "Cadastro e emissão de nota do autônomo dependem da prefeitura. O que vale numa cidade pode não valer na outra." },
  ],
  faq: [
    { p: "Como abrir MEI pelo gov?", r: "Pelo Portal do Empreendedor, no gov.br. Segundo orientação de terceiros, o CNPJ e o certificado do MEI saem no mesmo ato. A página oficial bloqueou a nossa leitura, então o passo a passo confira lá." },
    { p: "Abrir MEI é de graça?", r: "Não conferimos. A página oficial do MEI bloqueou a nossa leitura. Confira direto no Portal do Empreendedor." },
    { p: "Nome sujo pode abrir MEI?", r: "Os requisitos do MEI publicados pelo Comitê Gestor do Simples Nacional incluem faturar até o teto, exercer atividade permitida, ter um só estabelecimento, não participar de outra empresa como titular, sócio ou administrador e ter no máximo 1 empregado (2 a partir de 1º de janeiro de 2027, pela LC 238/2026). Estar com o nome num cadastro de proteção ao crédito não aparece nessa lista." },
    { p: "Autônomo sem CNPJ paga imposto de renda?", r: "Paga pelo carnê-leão, quando recebe de pessoa física ou do exterior sem imposto retido. Vence no último dia útil do mês seguinte. Até R$ 5.000,00 de rendimento tributável no mês, não há imposto." },
    { p: "Imposto de renda autônomo: como declarar?", r: "Durante o ano, pelo carnê-leão mensal. Na declaração anual, a renda de autônomo entra no rendimento tributável: em 2026, quem passou de R$ 35.584,00 no ano anterior era obrigado a declarar." },
    { p: "Autônomo é obrigado a pagar INSS?", r: "Sim. Quem trabalha por conta própria é segurado obrigatório, como contribuinte individual, e paga até o dia 15 do mês seguinte." },
    { p: "Qual o limite do MEI em 2027?", r: "R$ 110.000,00 por ano, pela LC 238/2026. Em 2028 sobe pra R$ 140.000,00. A lei condiciona a mudança aos orçamentos de 2027 a 2029. O que mais muda pro MEI em 2027 está no [guia do MEI e do Simples Nacional em 2027](/guias/mei-e-simples-nacional-2027-o-que-muda)." },
    { p: "Carnê-leão de aluguel: como funciona?", r: "O aluguel recebido de pessoa física entra no carnê-leão: a Receita põe a locação de imóveis na lista de rendimentos sujeitos a ele. Quando o aluguel passa por uma administradora, como uma imobiliária, conta como data do pagamento o dia em que o inquilino pagou ao dono ou à administradora. Pela lei, não entram na base do imposto os impostos e taxas do imóvel, o aluguel pago pelo imóvel sublocado, as despesas pagas pra cobrar ou receber o aluguel e as despesas de condomínio." },
    { p: "Motorista de aplicativo paga carnê-leão?", r: "A Receita diz que o rendimento de transporte de passageiros recebido de pessoa física, inclusive o de motoristas de aplicativos, está sujeito ao carnê-leão quando quem presta o serviço é pessoa física. Nesse caso, a parte tributável é de, no mínimo, 60% do total recebido no transporte de passageiros. O livro-caixa não pode ser usado nos rendimentos de transporte." },
    { p: "Qual o código da guia do INSS de autônomo?", r: "Na agenda tributária da Receita de outubro de 2026, o código 1007 é o do contribuinte individual com recolhimento mensal, e o 1163 é o do contribuinte individual com a opção de [aposentadoria](/guias/como-dar-entrada-na-aposentadoria) apenas por idade, também mensal. Pra recolhimento trimestral, os códigos equivalentes são 1104 e 1180." },
    { p: "Como pagar INSS de autônomo atrasado?", r: "O contribuinte individual pode calcular e emitir a guia das contribuições em atraso dos últimos 5 anos no Meu INSS; períodos mais antigos são pedidos pela Central 135 ou numa agência do INSS. A guia paga em atraso tem juros pela Selic e multa de 0,33% por dia, limitada a 20%. Contribuição paga com atraso de meses anteriores ao primeiro pagamento em dia não conta pra carência." },
    { p: "Qual a diferença de contribuir com 11% ou 20%?", r: "20% é a alíquota geral do contribuinte individual, sobre o salário de contribuição. 11% é a opção de quem trabalha por conta própria, sem relação de trabalho com empresa, e do segurado facultativo: incide só sobre o limite mínimo do salário de contribuição e tira o direito à aposentadoria por tempo de contribuição. Pra contar esse tempo nessa aposentadoria ou em outro regime, a lei manda complementar a diferença até 20%, com juros." },
  ],
  ajuda: "Procure a Receita Federal pra dúvida de carnê-leão e de declaração, o INSS pelo Meu INSS pra contribuição, e a prefeitura da sua cidade pra nota fiscal. Se a sua renda vem de mais de um lugar ou você está entre MEI e autônomo, um contador pode olhar o seu caso. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar da sua situação.",
  appTexto: "No Acervo, este guia fica pra consulta e você guarda no celular, sem conta, os comprovantes, as guias pagas e o CCMEI. Como os prazos são mensais, o app não cria pendência com data a partir de um único dia.",
  naoVerificado: [
    "Se abrir MEI tem custo.",
    "O passo a passo oficial do Portal do Empreendedor: a página bloqueou a leitura com verificação anti-robô.",
    "A lista de atividades (CNAE) permitidas pro MEI, que fica numa resolução do Comitê Gestor do Simples Nacional.",
    "Se existe lei federal que nomeie o RPA como documento próprio.",
    "O texto, artigo por artigo, da Instrução Normativa RFB 2.312/2026 da declaração: conferimos pelo resumo oficial do gov.br.",
  ],
  relacionados: ["mei-e-simples-nacional-2027-o-que-muda", "declaracao-anual-do-mei-dasn-simei", "como-dar-entrada-na-aposentadoria", "como-registrar-marca-no-inpi", "imposto-de-renda-quem-precisa-declarar"],
};

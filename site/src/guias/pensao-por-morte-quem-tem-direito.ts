// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, todo passo inline. Os fatos vêm de
// docs/pesquisa/guia-pensao-por-morte.md (lidos na fonte oficial em 29/11/2026: Lei 8.213/1991, Lei 15.108/2025,
// Emenda Constitucional 103/2019 e Decreto 3.048/1999 no Planalto; notícia do STF sobre a ADI 7051; IN PRES/INSS
// 128/2022 e Portaria DIRBEN/INSS 991/2022 consolidadas no Portal IN do INSS; páginas do INSS e serviços do gov.br).
// A tabela de duração pela idade é a da Portaria ME 424/2020, lida na IN 128 e na página do INSS, pra óbitos
// desde 1º/01/2021. A regra das cotas aparece como regra: nenhum valor nem cota de ninguém é calculado aqui.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const L8213 = (art: string) => P(`Lei 8.213/1991, ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm");
const EC = (art: string) => P(`Emenda Constitucional 103/2019, ${art}`, "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm");
const L15108 = P("Lei 8.213/1991, art. 16, § 2º (Lei 15.108/2025), e Emenda Constitucional 103/2019, art. 23, § 6º", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15108.htm");
const RPS22 = P("Decreto 3.048/1999, art. 22, § 3º (Decreto 10.410/2020)", "https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm");
const STF7051 = P("STF, notícia de 27/06/2023 sobre o julgamento da ADI 7051", "https://noticias.stf.jus.br/postsnoticias/stf-valida-novo-calculo-de-pensao-por-morte-de-segurado-antes-da-aposentadoria/");
const IN = (art: string) => P(`IN PRES/INSS 128/2022, ${art} (texto consolidado no Portal IN do INSS)`, "https://portalin.inss.gov.br/in/113");
const INSS_PM = P("INSS, página Pensão por morte (atualizada em 03/11/2023)", "https://www.gov.br/inss/pt-br/direitos-e-deveres/pensoes/pensao-por-morte");
const INSS_VALOR = P("INSS, página Valor da pensão por morte", "https://www.gov.br/inss/pt-br/direitos-e-deveres/pensoes/valor-da-pensao-por-morte");
const INSS_ESP = P("INSS, página Pensão por morte do(a) segurado(a) especial", "https://www.gov.br/inss/pt-br/direitos-e-deveres/pensoes/pensao-por-morte-do-a-segurado-a-especial");
const GOV_PM = P("gov.br, serviço Solicitar Pensão por Morte Urbana (modificado em 19/08/2026)", "https://www.gov.br/pt-br/servicos/solicitar-pensao-por-morte-urbana");
const GOV_CERT = P("gov.br, serviço Solicitar Certidão de Inexistência de Dependentes Habilitados à Pensão por Morte", "https://www.gov.br/pt-br/servicos/solicitar-certidao-de-inexistencia-de-dependentes-habilitados-a-pensao-por-morte");
const MEU_INSS = { nome: "Meu INSS (site ou app) ou telefone 135", url: "https://meu.inss.gov.br" };

export const guia: GuiaSite = {
  slug: "pensao-por-morte-quem-tem-direito",
  ordem: 45,
  categoria: "perda-e-luto",
  pergunta: "Pensão por morte: quem tem direito e por quanto tempo",
  tituloSeo: "Pensão por morte: quem tem direito, prazo e duração",
  descricao: "Cônjuge e filhos vêm primeiro. Pedindo em até 90 dias (180 pro filho menor de 16), a pensão conta do óbito. Pro cônjuge, a duração vai pela idade.",
  resumo: "É o benefício do INSS pra quem dependia de quem morreu. Não exige carência, mas a pessoa precisava ser segurada no dia da morte. A lei diz quem tem direito e em que ordem, o prazo pra pedir e quanto tempo dura pro cônjuge. O valor aparece no Meu INSS: a gente não faz essa conta.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "flor",
  pressa: [
    { ancora: "quem", titulo: "Quem tem direito", sub: "a ordem das classes" },
    { ancora: "prazo", titulo: "Prazo pra pedir", sub: "90 ou 180 dias" },
    { ancora: "duracao", titulo: "Quanto tempo dura", sub: "a tabela pela idade" },
    { ancora: "uniao", titulo: "União estável", sub: "como provar" },
  ],
  linha: {
    titulo: "Contado da data do óbito",
    rotuloData: "Quando foi o óbito?",
    nota: "Os 90 e os 180 dias decidem desde quando a pensão é paga: depois deles o direito continua, mas a pensão conta do dia do pedido. Os 4 meses valem só pro cônjuge nos casos da lei. Nada sai do seu aparelho.",
    marcos: [
      { quando: "90 dias", dias: 90, titulo: "Pedir pra receber desde o óbito: todos, menos o filho menor de 16", tipoPrazo: "legal", ancora: "prazo" },
      { quando: "4 meses", meses: 4, titulo: "Fim da pensão do cônjuge, se faltavam 18 contribuições ou 2 anos de união", tipoPrazo: "legal", ancora: "duracao" },
      { quando: "180 dias", dias: 180, titulo: "Pedir pra receber desde o óbito: filho menor de 16", tipoPrazo: "legal", ancora: "prazo" },
    ],
  },
  secoes: [
    {
      id: "quem",
      curto: "Quem tem direito",
      titulo: "Quem tem direito e em que ordem",
      intro: "A lei divide os dependentes em três classes. Havendo alguém numa classe, as classes seguintes ficam de fora. Dentro da mesma classe, todos dividem em partes iguais.",
      passos: [
        {
          titulo: "1ª classe: cônjuge, companheiro e filhos",
          texto: "Cônjuge, companheira ou companheiro, inclusive de mesmo sexo, e filho não emancipado menor de 21 anos, ou inválido, ou com deficiência intelectual, mental ou grave. Pra essa classe, a dependência econômica é presumida: não precisa provar.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L8213("art. 16, I, §§ 1º e 4º"), nome: "Lei 8.213/1991, art. 16, I, §§ 1º e 4º, e página Pensão por morte do INSS" },
        },
        {
          titulo: "2ª classe: os pais, se não houver ninguém da 1ª",
          texto: "Os pais só entram se não houver cônjuge, companheiro nem filho com direito. Eles precisam provar que dependiam economicamente de quem morreu.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 16, II, §§ 1º e 4º"),
        },
        {
          titulo: "3ª classe: irmãos, se não houver pais",
          texto: "Irmão não emancipado menor de 21 anos, ou inválido, ou com deficiência intelectual, mental ou grave. Também precisa provar a dependência econômica.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 16, III, §§ 1º e 4º"),
        },
        {
          titulo: "Enteado, menor tutelado e menor sob guarda",
          texto: "Desde março de 2025, a lei equipara a filho o enteado, o menor sob tutela e o menor sob guarda judicial, com declaração do segurado e se eles não tiverem como se sustentar. A Emenda Constitucional 103, de 2019, fala só em enteado e menor tutelado, com dependência econômica comprovada, e a página do INSS repete isso. Não achamos norma do INSS dizendo como aplica a lei de 2025 ao menor sob guarda.",
          tipoPrazo: "sem_prazo",
          fonte: L15108,
        },
        {
          titulo: "Ex-cônjuge que recebia pensão alimentícia",
          texto: "O ex-cônjuge, divorciado ou separado, que recebia pensão alimentícia entra junto com a 1ª classe, em igualdade. Pela norma do INSS, ajuda financeira de qualquer forma conta como pensão alimentícia. Se a pensão alimentícia era temporária, fixada pela Justiça, a pensão por morte vai só até o fim do prazo que faltava.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L8213("art. 76, §§ 2º e 3º"), nome: "Lei 8.213/1991, art. 76, §§ 2º e 3º, e IN PRES/INSS 128/2022, art. 373, § 1º" },
        },
        {
          titulo: "Quem perde o direito",
          texto: "Perde quem foi condenado, com decisão definitiva, por homicídio doloso ou tentativa contra a pessoa que morreu, salvo absolutamente incapaz e inimputável. Perde também o cônjuge ou companheiro se a Justiça comprovar simulação ou fraude no casamento ou na união, ou que eles foram formalizados só pra gerar o benefício.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 74, §§ 1º e 2º"),
        },
      ],
    },
    {
      id: "requisitos",
      curto: "Quem morreu",
      titulo: "O que se exige de quem morreu",
      passos: [
        {
          titulo: "Não exige carência",
          texto: "Não existe número mínimo de contribuições pra deixar pensão por morte.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 26, I"),
        },
        {
          titulo: "Precisava ser segurada no dia da morte",
          texto: "A pensão é devida aos dependentes de quem, no dia da morte, era segurado do INSS, estava no período de graça, que é o tempo em que a qualidade de segurado continua mesmo sem contribuir, ou recebia benefício ou já tinha direito a um.",
          tipoPrazo: "sem_prazo",
          fonte: { ...INSS_PM, nome: "Página Pensão por morte do INSS e IN PRES/INSS 128/2022, art. 365, § 2º" },
        },
        {
          titulo: "Já tinha direito a se aposentar",
          texto: "Pela norma do INSS, há pensão mesmo se a pessoa tinha perdido a qualidade de segurado, quando já tinha cumprido todos os requisitos de uma aposentadoria até a morte, ou quando a perícia reconhece que ela tinha direito à aposentadoria por incapacidade permanente dentro do período de graça.",
          tipoPrazo: "regulamento",
          fonte: IN("art. 368"),
        },
        {
          titulo: "Vale a lei da data da morte",
          texto: "A regra aplicada é a que estava em vigor no dia do óbito, qualquer que seja a data do pedido.",
          tipoPrazo: "regulamento",
          fonte: IN("art. 365, § 1º"),
        },
      ],
    },
    {
      id: "prazo",
      curto: "Prazo",
      titulo: "Prazo pra pedir e desde quando a pensão é paga",
      intro: "O prazo não tira o direito. Ele decide desde quando a pensão é paga.",
      passos: [
        {
          titulo: "Até 90 dias: a pensão conta do dia do óbito",
          texto: "Pedindo em até 90 dias do óbito, a pensão é paga desde o dia da morte. Vale pra todos os dependentes, menos o filho com menos de 16 anos. Pela norma do INSS, o dependente inválido ou com deficiência é tratado como maior de 16 nesse prazo.",
          prazo: "até 90 dias",
          tipoPrazo: "legal",
          onde: MEU_INSS,
          fonte: { ...L8213("art. 74, I"), nome: "Lei 8.213/1991, art. 74, I (Lei 13.846/2019), e IN PRES/INSS 128/2022, art. 369, § 1º" },
        },
        {
          titulo: "Filho menor de 16: até 180 dias",
          texto: "Pro filho com menos de 16 anos, o prazo é de 180 dias do óbito pra pensão ser paga desde o dia da morte.",
          prazo: "até 180 dias",
          tipoPrazo: "legal",
          onde: MEU_INSS,
          fonte: L8213("art. 74, I (Lei 13.846/2019)"),
        },
        {
          titulo: "Depois do prazo: conta do dia do pedido",
          texto: "Passado o prazo, a pensão é paga a partir do dia do pedido. O direito continua; ficam de fora só as parcelas entre o óbito e o pedido.",
          tipoPrazo: "legal",
          fonte: L8213("art. 74, II"),
        },
        {
          titulo: "Filho que nasce depois da morte",
          texto: "Pela norma do INSS, de agosto de 2026, o filho nascido depois do óbito tem direito à pensão a partir do nascimento, seguindo a regra dos prazos acima pro pagamento. A norma não diz se os 180 dias contam do óbito ou do nascimento.",
          tipoPrazo: "regulamento",
          fonte: IN("art. 369-A (IN PRES/INSS 212/2026)"),
        },
        {
          titulo: "Outro dependente aparece depois",
          texto: "O INSS não espera todos os possíveis dependentes pra conceder. Quem se habilita depois só recebe a partir da habilitação. Quem pede na Justiça o reconhecimento como dependente pode pedir a habilitação provisória, só pra reservar a parte; ela só é paga depois da decisão definitiva, salvo decisão judicial em contrário.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 76, caput, e art. 74, § 3º"),
        },
        {
          titulo: "Morte presumida e desaparecimento",
          texto: "Com a morte presumida declarada pelo juiz depois de 6 meses de ausência, a pensão é provisória e conta da decisão. Em acidente, desastre ou catástrofe, com prova do desaparecimento, não precisa esperar a declaração nem os 6 meses. Se a pessoa reaparecer, a pensão para, sem devolução do que foi pago, salvo má-fé.",
          prazo: "6 meses de ausência",
          tipoPrazo: "legal",
          fonte: L8213("arts. 74, III, e 78"),
        },
      ],
    },
    {
      id: "duracao",
      curto: "Duração",
      titulo: "Quanto tempo dura a pensão",
      intro: "Pro filho e o irmão, até os 21 anos. Pro cônjuge ou companheiro, depende das contribuições, do tempo de casamento ou união e da idade no dia do óbito.",
      passos: [
        {
          titulo: "Filho e irmão: até os 21 anos",
          texto: "A parte do filho, de quem é equiparado a filho e do irmão acaba aos 21 anos, salvo se for inválido ou tiver deficiência intelectual, mental ou grave: aí dura enquanto durar a condição. Trabalhar, inclusive como MEI, não corta a parte do dependente com deficiência intelectual, mental ou grave.",
          prazo: "até 21 anos",
          tipoPrazo: "legal",
          fonte: L8213("art. 77, § 2º, II a IV, e § 6º"),
        },
        {
          titulo: "Cônjuge: 4 meses, se faltavam 18 contribuições ou 2 anos de união",
          texto: "A pensão do cônjuge ou companheiro dura 4 meses se a pessoa morreu sem ter 18 contribuições mensais, ou se o casamento ou a união tinha começado menos de 2 anos antes do óbito. Contribuições a regime próprio, de servidor, entram nas 18. Pela norma do INSS, se a pessoa já era aposentada, salvo por incapacidade permanente, as 18 contribuições não são conferidas.",
          prazo: "4 meses",
          tipoPrazo: "legal",
          fonte: { ...L8213("art. 77, § 2º, V, b, e § 5º"), nome: "Lei 8.213/1991, art. 77, § 2º, V, b, e § 5º, e IN PRES/INSS 128/2022, art. 375, § 3º" },
        },
        {
          titulo: "Morte por acidente: vale a tabela pela idade",
          texto: "Se a morte foi por acidente de qualquer natureza, ou por doença profissional ou do trabalho, vale a tabela pela idade, mesmo sem as 18 contribuições e sem os 2 anos de união.",
          tipoPrazo: "legal",
          fonte: L8213("art. 77, § 2º-A"),
        },
        {
          titulo: "A tabela pela idade, pra óbitos desde 2021",
          texto: "Com 18 contribuições e 2 anos de casamento ou união, a duração depende da idade do cônjuge no dia do óbito. Pra óbitos desde 1º de janeiro de 2021: menos de 22 anos, 3 anos; de 22 a 27, 6 anos; de 28 a 30, 10 anos; de 31 a 41, 15 anos; de 42 a 44, 20 anos; 45 anos ou mais, vitalícia. A contagem começa no dia do óbito.",
          tipoPrazo: "regulamento",
          fonte: { ...IN("art. 375, §§ 6º e 8º (Portaria ME 424/2020)"), nome: "IN PRES/INSS 128/2022, art. 375, §§ 6º e 8º, citando a Portaria ME 424/2020, e página Pensão por morte do INSS" },
        },
        {
          titulo: "Óbito até 31/12/2020: a tabela antiga da lei",
          texto: "Pra óbitos de 1º/03/2015 a 31/12/2020, vale a tabela escrita na lei: menos de 21 anos, 3 anos; de 21 a 26, 6 anos; de 27 a 29, 10 anos; de 30 a 40, 15 anos; de 41 a 43, 20 anos; 44 ou mais, vitalícia. A lei deixa o governo subir essas idades por ato do ministro, depois de pelo menos 3 anos e se a expectativa de vida aumentar; foi o que fez a portaria de 2020.",
          tipoPrazo: "legal",
          fonte: { ...L8213("art. 77, § 2º, V, c, e § 2º-B"), nome: "Lei 8.213/1991, art. 77, § 2º, V, c, e § 2º-B; IN PRES/INSS 128/2022, art. 375, caput; página Pensão por morte do INSS" },
        },
        {
          titulo: "Cônjuge inválido ou com deficiência",
          texto: "Pro cônjuge ou companheiro inválido ou com deficiência, a pensão dura enquanto durar a invalidez ou a deficiência, respeitados os prazos mínimos dos 4 meses e da tabela.",
          tipoPrazo: "legal",
          fonte: L8213("art. 77, § 2º, V, a"),
        },
        {
          titulo: "Casar de novo",
          texto: "A lei e a norma do INSS listam quando a pensão acaba: morte do pensionista, 21 anos pro filho e o irmão, fim da invalidez ou da deficiência, fim do prazo do cônjuge ou da pensão alimentícia temporária, adoção do filho e perda do direito. Novo casamento ou nova união não está nessa lista. Se o novo cônjuge também morrer, a lei não deixa receber duas pensões de cônjuge do INSS: há o direito de optar pela mais vantajosa.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L8213("art. 77, § 2º, e art. 124, VI"), nome: "Lei 8.213/1991, art. 77, § 2º, e art. 124, VI, e IN PRES/INSS 128/2022, art. 378" },
        },
      ],
    },
    {
      id: "cotas",
      curto: "Cotas",
      titulo: "As cotas: a regra do valor, sem a conta",
      intro: "A gente não calcula a pensão de ninguém. O valor aparece no Meu INSS. Esta é a regra da Emenda Constitucional 103, pra óbitos desde 14 de novembro de 2019.",
      passos: [
        {
          titulo: "Cota familiar de 50%, mais 10 pontos por dependente",
          texto: "A pensão é uma cota familiar de 50% do valor da aposentadoria que a pessoa recebia, ou da que teria se fosse aposentada por incapacidade permanente na data do óbito, mais 10 pontos percentuais por dependente, até 100%. O total é dividido em partes iguais entre os dependentes.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: { ...EC("art. 23, caput"), nome: "Emenda Constitucional 103/2019, art. 23, caput, e IN PRES/INSS 128/2022, art. 371" },
        },
        {
          titulo: "A cota que acaba não passa pros outros",
          texto: "Quando um dependente perde a qualidade, a cota dele acaba e não vai pros demais. A exceção: com 5 dependentes ou mais restantes, a pensão fica em 100%. Pra óbitos até 13/11/2019, as cotas que acabavam passavam pros outros dependentes.",
          tipoPrazo: "sem_prazo",
          fonte: { ...EC("art. 23, § 1º"), nome: "Emenda Constitucional 103/2019, art. 23, § 1º, e IN PRES/INSS 128/2022, art. 371, I e II" },
        },
        {
          titulo: "Com dependente inválido ou com deficiência: 100%",
          texto: "Havendo dependente inválido ou com deficiência intelectual, mental ou grave, a pensão é de 100% da aposentadoria, até o teto do INSS; acima do teto, vale a regra dos 50% mais 10 pontos. Quando não houver mais esse dependente, o valor é recalculado pela regra dos 50% mais 10 pontos.",
          tipoPrazo: "sem_prazo",
          fonte: EC("art. 23, §§ 2º e 3º"),
        },
        {
          titulo: "Não fica abaixo de um salário mínimo",
          texto: "A página do INSS diz que o valor da pensão por morte não é inferior a um salário mínimo.",
          tipoPrazo: "sem_prazo",
          fonte: INSS_VALOR,
        },
        {
          titulo: "O STF manteve essa regra",
          texto: "Em junho de 2023, o STF declarou constitucional a regra dos 50% mais 10 pontos, no julgamento da ADI 7051. É uma decisão de tribunal; a regra continua escrita na Emenda.",
          tipoPrazo: "sem_prazo",
          fonte: STF7051,
        },
        {
          titulo: "Tem 13º",
          texto: "Quem recebe pensão por morte tem direito ao abono anual, o 13º do INSS, com base no valor de dezembro.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 40"),
        },
      ],
    },
    {
      id: "acumular",
      curto: "Acumular",
      titulo: "Pensão junto com aposentadoria ou outra pensão",
      passos: [
        {
          titulo: "Duas pensões de cônjuge no mesmo regime: não",
          texto: "Não dá pra receber mais de uma pensão deixada por cônjuge ou companheiro no mesmo regime de previdência. A lei garante o direito de optar pela mais vantajosa.",
          tipoPrazo: "sem_prazo",
          fonte: { ...EC("art. 24, caput"), nome: "Emenda Constitucional 103/2019, art. 24, caput, e Lei 8.213/1991, art. 124, VI" },
        },
        {
          titulo: "Pensão com aposentadoria: pode, com redução no outro benefício",
          texto: "A pensão deixada por cônjuge pode ser recebida junto com uma aposentadoria, do INSS ou de regime próprio, ou com a pensão de outro regime. Recebe-se o valor inteiro do benefício mais vantajoso e uma parte de cada um dos outros, por faixas: 60% do que passar de 1 salário mínimo até 2; 40% do que passar de 2 até 3; 20% do que passar de 3 até 4; e 10% do que passar de 4. A gente não faz essa conta.",
          tipoPrazo: "sem_prazo",
          fonte: EC("art. 24, §§ 1º e 2º"),
        },
        {
          titulo: "Direito de antes da reforma de 2019",
          texto: "Essas restrições não valem se o direito aos dois benefícios foi adquirido antes da Emenda entrar em vigor, em 13/11/2019.",
          tipoPrazo: "sem_prazo",
          fonte: EC("art. 24, § 4º, e art. 36, III"),
        },
        {
          titulo: "Pensão do cônjuge com pensão de filho: pode",
          texto: "A página do INSS diz que a pensão de companheiro ou cônjuge pode ser recebida junto com a pensão por morte de filho.",
          tipoPrazo: "sem_prazo",
          fonte: INSS_PM,
        },
        {
          titulo: "Pensão com seguro-desemprego: pode",
          texto: "A lei proíbe juntar seguro-desemprego com benefício contínuo do INSS, mas abre exceção pra pensão por morte e auxílio-acidente.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 124, parágrafo único"),
        },
      ],
    },
    {
      id: "uniao",
      curto: "União estável",
      titulo: "União estável: como provar",
      passos: [
        {
          titulo: "Companheiro tem o mesmo lugar do cônjuge",
          texto: "Companheiro ou companheira é quem vivia em união estável com a pessoa, sem ser casado com ela. Fica na 1ª classe, com dependência presumida. Se a pessoa era casada com outra e esse cônjuge estava ausente, o companheiro não fica de fora: recebe a partir da habilitação, provando a dependência econômica.",
          tipoPrazo: "sem_prazo",
          fonte: L8213("art. 16, § 3º, e art. 76, § 1º"),
        },
        {
          titulo: "Prova em documento, não só testemunha",
          texto: "A lei exige início de prova material da época, produzida até 24 meses antes do óbito. Só testemunha não basta, salvo força maior ou caso fortuito. Pela norma do INSS, são duas provas, e pelo menos uma tem de ser desses 24 meses; se houver só uma, o resto pode ser suprido por justificação administrativa no INSS.",
          prazo: "até 24 meses antes do óbito",
          tipoPrazo: "legal",
          fonte: { ...L8213("art. 16, § 5º"), nome: "Lei 8.213/1991, art. 16, § 5º (Lei 13.846/2019), e IN PRES/INSS 128/2022, art. 180" },
        },
        {
          titulo: "Pra tabela pela idade, prova de 2 anos de união",
          texto: "Quando a duração depende dos 2 anos de união, é preciso também início de prova material de que a união existia pelo menos 2 anos antes do óbito.",
          tipoPrazo: "legal",
          fonte: L8213("art. 16, § 6º"),
        },
        {
          titulo: "Os documentos que servem de prova",
          texto: "O regulamento pede no mínimo dois documentos e dá exemplos. Outros também servem, se mostrarem o fato.",
          tipoPrazo: "regulamento",
          documentos: [
            "Certidão de nascimento de filho em comum",
            "Certidão de casamento religioso",
            "Declaração de imposto de renda de quem morreu, com o outro como dependente",
            "Testamento",
            "Declaração feita no tabelião",
            "Prova de mesmo endereço",
            "Conta bancária conjunta",
            "Procuração ou fiança dada um ao outro",
            "Apólice de seguro em que quem morreu aparece como instituidor",
            "Ficha de tratamento em instituição de assistência médica",
            "Escritura de imóvel comprado por quem morreu em nome do dependente",
          ],
          fonte: RPS22,
        },
        {
          titulo: "União de mesmo sexo",
          texto: "A página do INSS diz que a pensão é garantida ao companheiro ou companheira do mesmo sexo, pra óbitos desde 5 de abril de 1991, atendidas as demais condições.",
          tipoPrazo: "sem_prazo",
          fonte: INSS_PM,
        },
      ],
    },
    {
      id: "pedir",
      curto: "Como pedir",
      titulo: "Como pedir a pensão",
      passos: [
        {
          titulo: "No Meu INSS, pela internet",
          texto: "No Meu INSS, procure \"Pensão por morte urbana\" e siga as orientações. O pedido é feito todo pela internet e é gratuito. Se o sistema estiver fora do ar, ligue 135. A resposta aparece em \"Consultar pedidos\".",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          documentos: [
            "Certidão de óbito, ou documento da morte presumida",
            "Documento com foto da pessoa que morreu e de cada dependente: RG, CIN, CNH ou carteira de trabalho",
            "Documentos que provem a dependência",
            "Representante: procuração ou termo de tutela, curatela ou guarda",
          ],
          fonte: { ...GOV_PM, nome: "gov.br, serviço Solicitar Pensão por Morte Urbana (modificado em 19/08/2026), e página Pensão por morte do INSS" },
        },
        {
          titulo: "Segurado especial: trabalhador rural e pescador artesanal",
          texto: "Pro segurado especial, a página do INSS troca as 18 contribuições por 18 meses de atividade rural, de pesca ou extrativista. A tabela de idades é a mesma.",
          tipoPrazo: "sem_prazo",
          fonte: INSS_ESP,
        },
        {
          titulo: "Certidão de que ninguém recebe pensão",
          texto: "Quem precisa provar que nenhum dependente recebe pensão pela morte daquela pessoa pede, no Meu INSS, a certidão de inexistência de dependentes habilitados.",
          tipoPrazo: "sem_prazo",
          onde: MEU_INSS,
          fonte: GOV_CERT,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que separar pra pedir a pensão",
    itens: [
      "Certidão de óbito, ou a decisão da morte presumida",
      "Documento com foto da pessoa que morreu e de cada dependente: RG, CIN, CNH ou carteira de trabalho",
      "Certidão de casamento, ou pelo menos dois documentos que provem a união estável",
      "Certidão de nascimento dos filhos",
      "Pais e irmãos: documentos que provem a dependência econômica",
      "Se o INSS pedir: carteira de trabalho, carnês e outros comprovantes de contribuição de quem morreu",
      "Representante: procuração ou termo de tutela, curatela ou guarda",
      "Morte por acidente de trabalho: a página do INSS manda ver a Comunicação de Acidente de Trabalho (CAT)",
    ],
  },
  cuidados: [
    { titulo: "Passou dos 90 dias? O direito continua", texto: "O prazo muda só desde quando a pensão é paga. Depois dele, a pensão conta do dia do pedido." },
    { titulo: "A tabela de idades mudou em 2021", texto: "Pra óbitos desde 1º/01/2021, a pensão do cônjuge é vitalícia a partir de 45 anos, com 18 contribuições e 2 anos de união. Textos antigos ainda falam em 44." },
    { titulo: "Menor sob guarda: lei e Emenda dizem coisas diferentes", texto: "A lei, desde março de 2025, inclui o menor sob guarda judicial. A Emenda Constitucional 103 e a página do INSS falam só em enteado e menor tutelado." },
    { titulo: "O valor está no Meu INSS", texto: "O INSS calcula pelo cadastro de contribuições. A gente mostra a regra das cotas e não faz a conta de ninguém." },
  ],
  faq: [
    { p: "Pensão por morte: quem tem direito?", r: "Primeiro cônjuge, companheiro e filho menor de 21 anos, ou inválido, ou com deficiência. Sem ninguém desse grupo, os pais, e depois os irmãos, que precisam provar a dependência econômica." },
    { p: "Qual o prazo para pedir pensão por morte?", r: "Pedindo em até 90 dias do óbito, ou 180 dias pro filho menor de 16, a pensão é paga desde o dia da morte. Depois disso o direito continua, mas a pensão conta do dia do pedido." },
    { p: "Quando a pensão por morte é vitalícia?", r: "Pro cônjuge ou companheiro, em óbitos desde 2021, quando ele tinha 45 anos ou mais no dia da morte, a pessoa tinha 18 contribuições e a união durava 2 anos ou mais. Se a morte foi por acidente ou doença do trabalho, basta a idade. Abaixo dos 45, dura um prazo fixo pela idade." },
    { p: "Pensão por morte: o filho recebe até quantos anos?", r: "Até os 21 anos, se não for emancipado. Filho inválido ou com deficiência intelectual, mental ou grave recebe enquanto durar a condição." },
    { p: "Pode acumular pensão por morte e aposentadoria?", r: "Pode. Recebe-se inteiro o benefício mais vantajoso e uma parte do outro, por faixas de salário mínimo da Emenda Constitucional 103. A regra não vale pra quem já tinha os dois direitos antes de 13/11/2019." },
    { p: "Quanto tempo de união estável tem direito a pensão por morte?", r: "Com menos de 2 anos de união, ou menos de 18 contribuições, a pensão do companheiro dura 4 meses, salvo morte por acidente ou doença do trabalho. Com 2 anos ou mais, vale a tabela pela idade. A união precisa de prova em documento." },
    { p: "Quem recebe pensão por morte pode casar novamente?", r: "A lista de causas de fim da pensão, na lei e na norma do INSS, não inclui novo casamento. O que a lei proíbe é receber duas pensões de cônjuge do INSS ao mesmo tempo." },
  ],
  ajuda: "Pra dúvida sobre o pedido, ligue 135, do INSS, de segunda a sábado, das 7h às 22h. Se o INSS negar a pensão, ou se a união estável ou a dependência precisar ser reconhecida na Justiça, procure a Defensoria Pública, se não tiver como pagar advogado, ou um advogado. Este guia organiza as regras e aponta a lei. Ele não substitui o atendimento do INSS.",
  appTexto: "Este guia é só do site. No app Acervo, o guia de quando morre um familiar cria, a partir da data do óbito, as pendências dos 90 e dos 180 dias pra pedir a pensão, e guarda no celular, sem conta, a certidão de óbito e os outros documentos.",
  naoVerificado: [
    "Como o INSS aplica a lei de 2025 ao menor sob guarda judicial, diante da Emenda Constitucional 103: não achamos norma do INSS sobre isso.",
    "O texto da Portaria ME 424/2020 no Diário Oficial: lemos a tabela na norma e na página do INSS, que citam a portaria. Também não achamos portaria mais nova com outras idades, o que não prova que não exista.",
    "Se os 180 dias do filho nascido depois do óbito contam do óbito ou do nascimento.",
    "A página do serviço de pensão por morte rural no gov.br: não abrimos.",
    "Prazo e caminho do recurso contra a decisão do INSS, e quanto tempo o INSS leva pra decidir: o gov.br diz \"não estimado ainda\".",
    "Pensão de servidor público e de militar, que têm regras próprias.",
    "Se a pensão por morte conta como renda no Bolsa Família ou no BPC.",
  ],
  relacionados: ["o-que-fazer-quando-alguem-morre", "inventario-extrajudicial", "uniao-estavel-como-fazer", "como-dar-entrada-na-aposentadoria", "salario-maternidade-quem-tem-direito"],
};

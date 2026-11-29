// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de conta de luz, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-corte-de-energia.md (consulta de 29/11/2026). O site da ANEEL
// (www2.aneel.gov.br) bloqueou a leitura (403 da Cloudflare): a Resolução Normativa ANEEL 1.000/2021 foi lida
// no Diário Oficial da União de 20/12/2021 e cada artigo usado foi comparado com uma cópia do texto compilado
// de 2025 (de terceiro, última alteração listada: REN 1.115/2025). Só entrou artigo com o mesmo texto nas duas.
// Leis 8.987/1995, 14.015/2020 e 12.212/2010 lidas no Planalto; Lei 15.235/2025 lida no Diário Oficial.
// Nenhum valor de conta, multa, religação ou compensação é calculado aqui.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const DOU = (pag: number) => `https://pesquisa.in.gov.br/imprensa/servlet/INPDFViewer?jornal=515&pagina=${pag}&data=20/12/2021&captchafield=firstAccess`;
const REN = (art: string, pag: number) => ({ nome: `Resolução Normativa ANEEL 1.000/2021, ${art}`, url: DOU(pag), consultadoEm: D, status: "lido" as const });
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const L8987 = P("Lei 8.987/1995, art. 6º, § 4º (Lei 14.015/2020)", "https://www.planalto.gov.br/ccivil_03/leis/l8987cons.htm");
const L14015 = (art: string) => P(`Lei 13.460/2017, ${art}, na redação da Lei 14.015/2020`, "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14015.htm");
const TSEE = (art: string) => P(`Lei 12.212/2010 (Tarifa Social), ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12212.htm");
const L15235 = (art: string) => P(`Lei 15.235/2025, ${art}`, "https://pesquisa.in.gov.br/imprensa/servlet/INPDFViewer?jornal=515&pagina=3&data=09/10/2025&captchafield=firstAccess");
const ANEEL_RESOLVER = P("ANEEL, página Como resolver: principais dúvidas", "https://www.gov.br/aneel/pt-br/consumidores/como-resolver");
const DISTRIBUIDORA = { nome: "Distribuidora de energia da sua cidade" };
const OUVIDORIA = { nome: "Ouvidoria da distribuidora (lista de telefones no site da ANEEL)", url: "https://www.gov.br/aneel/pt-br/canais_atendimento/fale-com-a-sua-distribuidora" };
const RECLAME = { nome: "ANEEL, página Reclame da Distribuidora", url: "https://www.gov.br/aneel/pt-br/canais_atendimento/reclame-da-distribuidora" };

export const guia: GuiaSite = {
  slug: "corte-de-energia-falta-de-pagamento",
  ordem: 51,
  categoria: "casa",
  pergunta: "Corte de energia por falta de pagamento: prazo, aviso e religação",
  tituloSeo: "Corte de energia: aviso, dias proibidos e religação",
  descricao: "Aviso 15 dias antes, corte só em dia útil, das 8h às 18h, nunca na sexta. Após 90 dias da conta vencida, não pode cortar. Religação em 24h na cidade.",
  resumo: "Pela regra da ANEEL, a distribuidora só corta a luz por conta atrasada depois de avisar com pelo menos 15 dias, em dia útil, das 8h às 18h. A lei proíbe começar o corte na sexta, no fim de semana, em feriado e na véspera. Passados 90 dias do vencimento, o corte por aquela conta não pode mais ser feito. Paga a conta, a religação normal tem prazo de 24 horas na cidade e 48 no campo.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "lampada",
  pressa: [
    { ancora: "aviso", titulo: "Vão cortar minha luz", sub: "o aviso de 15 dias" },
    { ancora: "dias", titulo: "Pode cortar na sexta?", sub: "dias e horários proibidos" },
    { ancora: "religacao", titulo: "Paguei: quando religa", sub: "24h na cidade, 48h no campo" },
    { ancora: "outro", titulo: "Conta de outra pessoa", sub: "de quem morava antes" },
  ],
  linha: {
    titulo: "Contado do vencimento da conta não paga",
    rotuloData: "Quando venceu a conta que não foi paga?",
    nota: "O aviso de 15 dias conta da data da notificação, não do vencimento, por isso aparece sem data. Os 30 dias valem só pra casa com Tarifa Social (baixa renda). O limite de 60 meses é pra cobrar, não pra cortar, e a regra não diz de quando ele conta. Nada sai do seu aparelho.",
    marcos: [
      { quando: "vencimento", titulo: "A conta vence e não é paga", tipoPrazo: "sem_prazo", ancora: "aviso" },
      { quando: "15 dias do aviso", titulo: "O corte só pode vir depois de 15 dias do aviso", tipoPrazo: "regulamento", ancora: "aviso" },
      { quando: "30 dias", dias: 30, titulo: "Baixa renda: antes disso, não pode haver corte", tipoPrazo: "regulamento", ancora: "baixa-renda" },
      { quando: "90 dias", dias: 90, titulo: "Depois disso, o corte por essa conta é proibido", tipoPrazo: "regulamento", ancora: "dias" },
      { quando: "60 meses", titulo: "Limite pra cobrar uma conta atrasada", tipoPrazo: "regulamento", ancora: "dias" },
    ],
  },
  secoes: [
    {
      id: "aviso",
      curto: "O aviso",
      titulo: "O aviso antes do corte",
      intro: "A regra do corte está na Resolução Normativa 1.000/2021 da ANEEL. Duas leis federais também tratam do aviso e dos dias.",
      passos: [
        {
          titulo: "Aviso com pelo menos 15 dias de antecedência",
          texto: "Por falta de pagamento da conta, a distribuidora só pode cortar a energia depois de notificar você com pelo menos 15 dias de antecedência.",
          prazo: "15 dias antes",
          tipoPrazo: "regulamento",
          onde: DISTRIBUIDORA,
          fonte: REN("arts. 356, I, e 360, § 1º, II", 226),
        },
        {
          titulo: "O aviso diz a partir de que dia pode cortar",
          texto: "A notificação tem de dizer o dia a partir do qual o corte pode ser feito. A lei também manda avisar antes que o serviço será desligado por falta de pagamento e a partir de que dia, com o desligamento em horário comercial.",
          tipoPrazo: "sem_prazo",
          fonte: { ...L14015("art. 5º, XVI"), nome: "Lei 13.460/2017, art. 5º, XVI (Lei 14.015/2020), e Resolução Normativa ANEEL 1.000/2021, art. 360, I" },
        },
        {
          titulo: "Por carta ou em destaque na conta",
          texto: "A distribuidora escolhe como avisar: por documento escrito, específico e com entrega comprovada, ou impresso em destaque na própria conta de luz.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 360, § 2º", 226),
        },
        {
          titulo: "Sem aviso, a religação não é cobrada",
          texto: "A lei diz que a taxa de religação não é devida se a distribuidora não fez a notificação prévia, e que isso gera multa pra concessionária, conforme regulamento.",
          tipoPrazo: "sem_prazo",
          fonte: L14015("art. 5º, parágrafo único"),
        },
        {
          titulo: "Corte na hora só em emergência",
          texto: "Na falta de pagamento, o aviso vem antes. O corte imediato fica pra situação de emergência, quando há risco iminente de dano a pessoas, bens ou à rede, e a distribuidora tem de informar o motivo por escrito.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 353", 226),
        },
        {
          titulo: "Mostrou o comprovante pra equipe: o corte não pode ser feito",
          texto: "Se você apresenta o comprovante de pagamento da dívida à equipe que veio cortar, o corte não pode ser feito.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 356, § 1º", 226),
        },
        {
          titulo: "Não cortou depois do aviso: alerta nas contas seguintes",
          texto: "Se a distribuidora avisou e não cortou, ela tem de pôr em destaque nas contas seguintes que o corte ainda pode acontecer, dentro do prazo de 90 dias.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 356, § 2º", 226),
        },
      ],
    },
    {
      id: "dias",
      curto: "Dias e horários",
      titulo: "Quando o corte pode e não pode acontecer",
      passos: [
        {
          titulo: "Só em dia útil, das 8h às 18h",
          texto: "O corte por falta de pagamento só pode ser feito das 8h às 18h. O contrato de adesão que vem na resolução fala em dias úteis.",
          prazo: "8h às 18h",
          tipoPrazo: "regulamento",
          fonte: { ...REN("art. 359", 226), nome: "Resolução Normativa ANEEL 1.000/2021, art. 359, e Anexo I, cláusula 6.4" },
        },
        {
          titulo: "Nunca na sexta, no fim de semana, em feriado ou na véspera",
          texto: "A lei proíbe começar o corte por falta de pagamento na sexta-feira, no sábado, no domingo, em feriado ou no dia anterior a feriado. A resolução da ANEEL diz o mesmo.",
          tipoPrazo: "legal",
          fonte: { ...L8987, nome: "Lei 8.987/1995, art. 6º, § 4º, e Lei 13.460/2017, art. 6º, parágrafo único (ambos pela Lei 14.015/2020); Resolução Normativa ANEEL 1.000/2021, art. 359" },
        },
        {
          titulo: "Passados 90 dias da conta vencida, não pode cortar por ela",
          texto: "O corte por uma conta não paga é proibido depois de 90 dias, contados da data da conta vencida. Só pode passar disso se a distribuidora provar que foi impedida por ordem judicial ou outro motivo justificável; nesse caso, a contagem para durante o impedimento.",
          prazo: "90 dias",
          tipoPrazo: "regulamento",
          fonte: REN("art. 357", 226),
        },
        {
          titulo: "Conta antiga pode ser cobrada por até 60 meses",
          texto: "A distribuidora pode cobrar uma conta em atraso por até 60 meses. Cobrar não é o mesmo que cortar: o corte por aquela conta segue o limite de 90 dias.",
          prazo: "até 60 meses",
          tipoPrazo: "regulamento",
          fonte: REN("arts. 347 e 357", 225),
        },
        {
          titulo: "Multa e juros do atraso têm teto",
          texto: "No atraso, a distribuidora pode cobrar multa de até 2%, correção pelo IPCA e juros de 1% ao mês, proporcionais aos dias. Conta que vence em sábado, domingo ou feriado e é paga no primeiro dia útil seguinte não está atrasada. A gente não faz essa conta.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 343", 225),
        },
      ],
    },
    {
      id: "religacao",
      curto: "Religação",
      titulo: "Paguei: em quanto tempo a luz volta",
      passos: [
        {
          titulo: "Religação normal: 24 horas na cidade, 48 no campo",
          texto: "Depois do pagamento, a distribuidora tem até 24 horas pra religar em área urbana e até 48 horas em área rural, contadas sem interrupção.",
          prazo: "24h ou 48h",
          tipoPrazo: "regulamento",
          onde: DISTRIBUIDORA,
          fonte: REN("art. 362, IV e V", 226),
        },
        {
          titulo: "O prazo conta de quando o pagamento é informado",
          texto: "A contagem começa com a comunicação do pagamento, com a baixa da dívida no sistema da distribuidora ou com o seu pedido, se isso acontecer em dia útil, das 8h às 18h. Fora disso, começa às 8h do dia útil seguinte. Se o pagamento não aparecer no sistema, você mostra o comprovante.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 362, § 2º", 226),
        },
        {
          titulo: "De urgência: 4 horas na cidade, 8 no campo, onde existir",
          texto: "A religação de urgência é opcional pra distribuidora. Onde ela oferece, o prazo é de 4 horas em área urbana e 8 horas em área rural.",
          prazo: "4h ou 8h",
          tipoPrazo: "regulamento",
          fonte: REN("arts. 362, II e III, e 363", 226),
        },
        {
          titulo: "A religação é cobrada, e fora do prazo muda",
          texto: "A religação normal e a de urgência são cobradas pelos valores aprovados pela ANEEL pra cada distribuidora. Se passar do prazo, a distribuidora credita uma compensação; na normal fora do prazo, não cobra a religação; na de urgência fora do prazo, cobra o valor da normal se ainda estiver dentro do prazo desta.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 365, caput e § 1º", 226),
        },
        {
          titulo: "Religar por conta própria leva a novo corte",
          texto: "Religar a energia sem a distribuidora leva a novo corte imediato e pode gerar cobrança do custo administrativo de inspeção.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 367", 226),
        },
      ],
    },
    {
      id: "indevido",
      curto: "Corte indevido",
      titulo: "Paguei e cortaram mesmo assim",
      passos: [
        {
          titulo: "Quando o corte é indevido",
          texto: "O corte é indevido se a conta foi paga até a data limite que estava no aviso, ou se a distribuidora não seguiu as regras da resolução, como o aviso, os dias e os horários.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 361", 226),
        },
        {
          titulo: "Religação em 4 horas, sem cobrança",
          texto: "No corte indevido, a distribuidora tem 4 horas pra religar, contadas de quando ela constata ou de quando você avisa, em qualquer dia e horário. Ela não pode cobrar a religação e tem de creditar uma compensação na conta. A gente não calcula esse valor.",
          prazo: "4 horas",
          tipoPrazo: "regulamento",
          onde: DISTRIBUIDORA,
          fonte: REN("arts. 362, I e § 1º, e 365, § 3º", 226),
        },
      ],
    },
    {
      id: "saude",
      curto: "Aparelho de saúde",
      titulo: "Quem usa aparelho de saúde ligado na energia",
      passos: [
        {
          titulo: "A distribuidora faz o cadastro de imediato",
          texto: "A distribuidora tem de cadastrar de imediato a pessoa da casa que usa equipamento de autonomia limitada, vital pra preservar a vida e dependente de energia elétrica.",
          tipoPrazo: "regulamento",
          onde: DISTRIBUIDORA,
          fonte: REN("art. 6º", 207),
        },
        {
          titulo: "Casa cadastrada: aviso escrito, com entrega comprovada",
          texto: "Se a casa está cadastrada, o aviso de corte não pode vir só impresso na conta: tem de ser escrito, específico e com entrega comprovada. Não achamos lei federal que proíba o corte por falta de pagamento nesse caso.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 360, § 3º, II", 226),
        },
        {
          titulo: "Tarifa Social com renda de até 3 salários mínimos",
          texto: "Também tem direito à Tarifa Social a família do Cadastro Único com renda mensal de até 3 salários mínimos em que alguém tem doença cujo tratamento exige o uso contínuo de aparelho que funciona com energia elétrica, nos termos do regulamento.",
          tipoPrazo: "sem_prazo",
          fonte: TSEE("art. 2º, § 1º"),
        },
      ],
    },
    {
      id: "baixa-renda",
      curto: "Tarifa Social",
      titulo: "Tarifa Social e baixa renda",
      passos: [
        {
          titulo: "Quem tem direito à Tarifa Social",
          texto: "Tem direito a casa de família inscrita no Cadastro Único com renda de até meio salário mínimo por pessoa, ou a casa onde mora alguém que recebe o BPC. Vale pra uma casa só por família.",
          tipoPrazo: "sem_prazo",
          fonte: TSEE("art. 2º, I e II, e § 2º"),
        },
        {
          titulo: "100% de desconto até 80 kWh por mês",
          texto: "Pela Lei 15.235/2025, publicada em 09/10/2025, a Tarifa Social dá desconto de 100% na parte do consumo de até 80 kWh por mês, e nenhum desconto no que passar disso. Indígenas e quilombolas do Cadastro Único que se encaixam na regra também têm 100% até 80 kWh. O valor da sua conta está na fatura: a gente não faz essa conta.",
          prazo: "até 80 kWh",
          tipoPrazo: "sem_prazo",
          fonte: { ...L15235("art. 3º (novo art. 1º e art. 2º, § 4º, da Lei 12.212/2010)"), nome: "Lei 12.212/2010, art. 1º e art. 2º, § 4º, na redação da Lei 15.235/2025" },
        },
        {
          titulo: "Renda de meio a 1 salário mínimo por pessoa: isenção da CDE",
          texto: "Desde 01/01/2026, a família do Cadastro Único com renda por pessoa acima de meio e até 1 salário mínimo fica isenta, numa casa só, das quotas anuais da CDE (Conta de Desenvolvimento Energético) no consumo de até 120 kWh por mês.",
          prazo: "até 120 kWh",
          tipoPrazo: "sem_prazo",
          fonte: L15235("art. 1º (novo § 3º-I do art. 13 da Lei 10.438/2002)"),
        },
        {
          titulo: "A inclusão é automática pelo Cadastro Único",
          texto: "O governo e as distribuidoras têm de cruzar o Cadastro Único e incluir automaticamente como beneficiário quem se encaixa nos critérios.",
          tipoPrazo: "sem_prazo",
          fonte: TSEE("art. 4º, parágrafo único (Lei 14.203/2021)"),
        },
        {
          titulo: "Mudou de casa: informar o endereço novo",
          texto: "Quem tem a Tarifa Social e muda de casa tem de informar o endereço novo à distribuidora, sob pena de perder o benefício.",
          tipoPrazo: "sem_prazo",
          onde: DISTRIBUIDORA,
          fonte: TSEE("art. 5º"),
        },
        {
          titulo: "Baixa renda: corte só 30 dias depois do vencimento",
          texto: "Na casa com Tarifa Social, entre o vencimento da conta e o corte tem de haver pelo menos 30 dias.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          fonte: REN("art. 358", 226),
        },
        {
          titulo: "Baixa renda: parcelamento obrigatório, se você pedir",
          texto: "Na casa com Tarifa Social, a distribuidora é obrigada a parcelar, se você pedir, a dívida que ainda não foi parcelada antes, em pelo menos 3 parcelas, na conta de luz ou por outro meio que você pedir. Pros outros consumidores, parcelar é escolha da distribuidora. Quem parcela pode antecipar, com redução proporcional dos juros.",
          prazo: "mínimo de 3 parcelas",
          tipoPrazo: "regulamento",
          fonte: REN("art. 344", 225),
        },
      ],
    },
    {
      id: "outro",
      curto: "Conta de outra pessoa",
      titulo: "Conta atrasada de outro morador ou de antes de você",
      passos: [
        {
          titulo: "Dívida de outra pessoa não trava ligação, troca de nome nem religação",
          texto: "Ao pedir ligação nova, troca de titular ou religação, a distribuidora não pode exigir que você pague dívida que é de outra pessoa, nem fazer você assinar termo assumindo essa dívida, como confissão de dívida, nem passar a dívida de outra pessoa pro seu nome no sistema. O contrato de adesão da ANEEL diz que você responde só pelas dívidas da sua unidade ou ligadas a você.",
          tipoPrazo: "regulamento",
          fonte: { ...REN("art. 346, caput", 225), nome: "Resolução Normativa ANEEL 1.000/2021, art. 346, caput, e Anexo I, cláusula 4.1.7" },
        },
        {
          titulo: "A exceção: empresa que compra o comércio",
          texto: "A regra não vale quando a distribuidora prova que uma empresa comprou o comércio ou o estabelecimento e continuou a mesma atividade, com o mesmo nome ou outro.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 346, § 1º", 225),
        },
        {
          titulo: "O que pode ser cobrado: dívida sua",
          texto: "Na ligação nova ou na troca de titular, a distribuidora pode exigir dívida que seja do novo titular. Na religação, pode exigir dívida do titular daquela unidade. Se cobrar o que a regra proíbe, tem de devolver em dobro, com correção e juros.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 346, §§ 2º, 3º e 5º", 225),
        },
        {
          titulo: "Pra passar a conta pro seu nome",
          texto: "A ANEEL lista o que a distribuidora pede pra trocar o nome na conta de luz.",
          tipoPrazo: "regulamento",
          onde: DISTRIBUIDORA,
          documentos: [
            "Documento de identificação",
            "Documento com data que comprove a propriedade ou a posse do imóvel",
            "Endereço ou meio de contato pra receber a conta, as cartas e os avisos",
            "Declaração da carga instalada (os aparelhos que usam energia)",
            "Informação e documentos das atividades feitas no imóvel",
          ],
          fonte: { ...ANEEL_RESOLVER, nome: "ANEEL, página Como resolver, item Alteração de nome do consumidor na conta de luz" },
        },
      ],
    },
    {
      id: "reclamar",
      curto: "Onde reclamar",
      titulo: "Onde reclamar",
      passos: [
        {
          titulo: "Primeiro na distribuidora, com protocolo",
          texto: "A distribuidora tem de resolver a reclamação em até 5 dias úteis, contados do protocolo, ou em até 10 dias úteis quando precisa de visita técnica. Se negar, tem de explicar por escrito as razões e dizer que você pode reclamar na Ouvidoria.",
          prazo: "5 ou 10 dias úteis",
          tipoPrazo: "regulamento",
          onde: DISTRIBUIDORA,
          fonte: REN("arts. 408 e 416", 228),
        },
        {
          titulo: "Depois, na Ouvidoria da distribuidora",
          texto: "Se o prazo venceu ou você discorda da solução, dá pra reclamar na Ouvidoria da distribuidora, que atende por telefone gratuito pelo menos das 8h às 18h, em dias úteis. Ela tem até 10 dias úteis pra dizer o que fez e avisar que, se a discordância continuar, você pode procurar a agência estadual ou a ANEEL.",
          prazo: "10 dias úteis",
          tipoPrazo: "regulamento",
          onde: OUVIDORIA,
          fonte: REN("arts. 419, § 2º, e 421", 229),
        },
        {
          titulo: "Por último, na agência estadual ou na ANEEL",
          texto: "Sem Ouvidoria na distribuidora, com o prazo dela vencido ou se você discorda da resposta, a reclamação vai pra agência estadual conveniada ou, onde não houver, pra ANEEL. A página da ANEEL pra reclamar da distribuidora leva ao Consumidor.gov.br.",
          tipoPrazo: "regulamento",
          onde: RECLAME,
          fonte: { ...REN("art. 423", 229), nome: "Resolução Normativa ANEEL 1.000/2021, art. 423, e página Reclame da Distribuidora da ANEEL" },
        },
        {
          titulo: "Reclamou de cobrança de diferença: sem corte por ela até a resposta",
          texto: "Se você reclamou de uma cobrança de diferença de faturamento apurada pela distribuidora até a data limite do aviso de corte, ela não pode cortar por essa dívida nem exigir o pagamento dela pra fazer serviço até a Ouvidoria responder. As outras contas continuam devidas.",
          tipoPrazo: "regulamento",
          fonte: REN("art. 422", 229),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que ter à mão se a luz for cortada ou estiver pra ser",
    itens: [
      "O aviso de corte, ou a conta com o aviso impresso, com o dia a partir do qual o corte pode ser feito",
      "O comprovante de pagamento da conta",
      "O número de protocolo de cada contato com a distribuidora e com a Ouvidoria",
      "Se alguém da casa usa aparelho vital: o comprovante do cadastro na distribuidora",
      "Pra trocar o nome na conta: documento de identificação e documento com data que prove a propriedade ou a posse do imóvel",
    ],
  },
  cuidados: [
    { titulo: "O site da ANEEL não abriu pra gente", texto: "Lemos a resolução da ANEEL no Diário Oficial, no texto de 2021, e conferimos as mudanças numa cópia do texto compilado de 2025. Mudança feita depois de abril de 2025 pode não estar aqui." },
    { titulo: "Valores da religação e da compensação", texto: "São aprovados pela ANEEL pra cada distribuidora. O guia não dá número nem calcula." },
    { titulo: "Pagou fora do prazo do aviso", texto: "O corte é indevido quando a conta foi paga até a data limite do aviso. Depois disso, o comprovante mostrado à equipe no local ainda impede o corte." },
  ],
  faq: [
    { p: "Corte de energia: quantos dias de atraso?", r: "A regra não fixa um número de dias de atraso. O corte por falta de pagamento só pode vir depois de aviso com pelo menos 15 dias de antecedência e até 90 dias depois do vencimento da conta. Na casa com Tarifa Social, só depois de 30 dias do vencimento." },
    { p: "Pode cortar a energia na sexta-feira?", r: "Não. A lei proíbe começar o corte por falta de pagamento na sexta, no sábado, no domingo, em feriado e na véspera de feriado. A ANEEL diz o mesmo." },
    { p: "Corte de energia: até que horas?", r: "Das 8h às 18h, em dia útil, pela resolução da ANEEL." },
    { p: "Pode haver corte de energia sem aviso prévio?", r: "Por falta de pagamento, não. A distribuidora avisa por escrito ou em destaque na conta, com pelo menos 15 dias, dizendo o dia a partir do qual pode cortar. Sem esse aviso, a lei diz que a taxa de religação não é devida." },
    { p: "Corte de energia: quanto tempo para religar?", r: "Religação normal: até 24 horas na cidade e 48 no campo, contadas da comunicação do pagamento em dia útil. Se o corte foi indevido: 4 horas, sem cobrança." },
    { p: "Corte de energia por fatura antiga pode?", r: "Depois de 90 dias do vencimento, a distribuidora não pode mais cortar por aquela conta, salvo se uma ordem judicial ou outro motivo justificável a impediu. Ela ainda pode cobrar a conta atrasada por até 60 meses." },
    { p: "Tarifa social de energia: quem tem direito?", r: "Família do Cadastro Único com renda de até meio salário mínimo por pessoa, ou casa com alguém que recebe o BPC. Também família do Cadastro Único com renda de até 3 salários mínimos com alguém que precisa de aparelho elétrico de uso contínuo pra tratamento. A inclusão é automática pelo Cadastro Único." },
  ],
  ajuda: "Se a distribuidora não resolver, o passo seguinte é a Ouvidoria dela e, depois, a agência estadual conveniada ou a ANEEL. Se o corte põe em risco a saúde de alguém da casa, ou a cobrança não é explicada, dá pra procurar o Procon ou a Defensoria Pública. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento da distribuidora.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, os comprovantes de pagamento, os avisos e os protocolos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Mudanças na resolução da ANEEL depois de abril de 2025: o site da ANEEL bloqueou a leitura e não conseguimos conferir.",
    "Pagamento por Pix antes do corte: a cópia do texto compilado diz que torna o corte indevido (REN ANEEL 1.057/2023), mas não lemos essa resolução no Diário Oficial.",
    "Se o cadastro de quem usa aparelho vital exige comprovação médica: o texto de 2021 não fala nisso; a cópia do texto compilado diz que sim (REN ANEEL 1.042/2022), que não lemos no Diário Oficial.",
    "Lei federal que proíba o corte na casa de quem usa aparelho vital: não achamos.",
    "Telefone da ANEEL pra reclamação: não apareceu nas páginas da ANEEL que lemos.",
    "O que a página Como resolver da ANEEL diz sobre corte, religação e mudança pra imóvel com conta atrasada: o texto carrega por JavaScript e não veio na leitura.",
    "Valor da religação e da compensação de cada distribuidora.",
  ],
  relacionados: ["mudei-de-endereco", "bolsa-familia-quem-tem-direito", "bpc-loas-quem-tem-direito", "nome-sujo-negativacao-e-prazo", "aluguel-direitos-do-inquilino"],
};

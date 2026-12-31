// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Os passos vêm de app/src/data/guias/corteEnergia.ts (fonte única desde 29/11/2026);
// aqui fica só o que é do site (onde, selo de prazo, seções, perguntas). Os fatos vêm de docs/pesquisa/guia-corte-de-energia.md (consulta de 29/11/2026). O site da ANEEL
// (www2.aneel.gov.br) bloqueou a leitura (403 da Cloudflare): a Resolução Normativa ANEEL 1.000/2021 foi lida
// no Diário Oficial da União de 20/12/2021 e cada artigo usado foi comparado com uma cópia do texto compilado
// de 2025 (de terceiro, última alteração listada: REN 1.115/2025). Só entrou artigo com o mesmo texto nas duas.
// Leis 8.987/1995, 14.015/2020 e 12.212/2010 lidas no Planalto; Lei 15.235/2025 lida no Diário Oficial.
// Nenhum valor de conta, multa, religação ou compensação é calculado aqui.
import type { GuiaSite } from "../data/tipos";
import { guiaCorteEnergia as app } from "../../../app/src/data/guias/corteEnergia";

const DISTRIBUIDORA = { nome: "Distribuidora de energia da sua cidade" };
const OUVIDORIA = { nome: "Ouvidoria da distribuidora (lista de telefones no site da ANEEL)", url: "https://www.gov.br/aneel/pt-br/canais_atendimento/fale-com-a-sua-distribuidora" };
const RECLAME = { nome: "ANEEL, página Reclame da Distribuidora", url: "https://www.gov.br/aneel/pt-br/canais_atendimento/reclame-da-distribuidora" };

export const guia: GuiaSite = {
  slug: "corte-de-energia-falta-de-pagamento",
  ordem: 51,
  categoria: "casa",
  app,
  pergunta: "Corte de energia por falta de pagamento: prazo, aviso e religação",
  tituloSeo: "Corte de energia: aviso, quantos dias e religação da luz",
  descricao: "Pela regra da ANEEL, o aviso vem pelo menos 15 dias antes do corte. Ponha a data em que a conta venceu e veja o dia de cada prazo, até a religação.",
  resumo: "Pela regra da ANEEL, a distribuidora só corta a luz por conta atrasada depois de avisar com pelo menos 15 dias, em dia útil, das 8h às 18h. A lei proíbe começar o corte na sexta, no fim de semana, em feriado e na véspera. Passados 90 dias do vencimento, o corte por aquela conta não pode mais ser feito. Paga a conta, a religação normal tem prazo de 24 horas na cidade e 48 no campo.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "lampada",
  tema: "contas",
  linha: {
    titulo: "Contado do vencimento da conta não paga",
    resumo: "A partir do vencimento da conta",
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
      nome: "Vão cortar minha luz",
      resumo: "O aviso de 15 dias",
      titulo: "O aviso antes do corte",
      intro: "A regra do corte está na Resolução Normativa 1.000/2021 da ANEEL. Duas leis federais também tratam do aviso e dos dias.",
      passos: [
        { de: "Aviso com pelo menos 15 dias de antecedência", onde: DISTRIBUIDORA, prazo: "15 dias antes" },
        { de: "O aviso diz a partir de que dia pode cortar" },
        { de: "Por carta ou em destaque na conta" },
        { de: "Sem aviso, a religação não é cobrada" },
        { de: "Corte na hora só em emergência" },
        { de: "Mostrou o comprovante pra equipe: o corte não pode ser feito" },
        { de: "Não cortou depois do aviso: alerta nas contas seguintes" },
      ],
    },
    {
      id: "dias",
      curto: "Dias e horários",
      nome: "Pode cortar na sexta?",
      resumo: "Dias e horários proibidos",
      titulo: "Quando o corte pode e não pode acontecer",
      passos: [
        { de: "Só em dia útil, das 8h às 18h", prazo: "8h às 18h" },
        { de: "Nunca na sexta, no fim de semana, em feriado ou na véspera" },
        { de: "Passados 90 dias da conta vencida, não pode cortar por ela", prazo: "90 dias" },
        { de: "Conta antiga pode ser cobrada por até 60 meses", prazo: "até 60 meses" },
        { de: "Multa e juros do atraso têm teto" },
      ],
    },
    {
      id: "religacao",
      curto: "Religação",
      nome: "Paguei: quando religa",
      resumo: "24h na cidade, 48h no campo",
      titulo: "Paguei: em quanto tempo a luz volta",
      passos: [
        { de: "Religação normal: 24 horas na cidade, 48 no campo", onde: DISTRIBUIDORA, prazo: "24h ou 48h" },
        { de: "O prazo conta de quando o pagamento é informado" },
        { de: "De urgência: 4 horas na cidade, 8 no campo, onde existir", prazo: "4h ou 8h" },
        { de: "A religação é cobrada, e fora do prazo muda" },
        { de: "Religar por conta própria leva a novo corte" },
      ],
    },
    {
      id: "indevido",
      curto: "Corte indevido",
      nome: "Paguei e cortaram",
      resumo: "Religação em 4 horas, sem cobrança",
      titulo: "Paguei e cortaram mesmo assim",
      passos: [
        { de: "Quando o corte é indevido" },
        { de: "Religação em 4 horas, sem cobrança", onde: DISTRIBUIDORA, prazo: "4 horas" },
      ],
    },
    {
      id: "saude",
      curto: "Aparelho de saúde",
      nome: "Aparelho de saúde em casa",
      resumo: "Cadastro na distribuidora e aviso escrito",
      titulo: "Quem usa aparelho de saúde ligado na energia",
      passos: [
        { de: "A distribuidora faz o cadastro de imediato", onde: DISTRIBUIDORA },
        { de: "Casa cadastrada: aviso escrito, com entrega comprovada" },
        { de: "Tarifa Social com renda de até 3 salários mínimos" },
      ],
    },
    {
      id: "baixa-renda",
      curto: "Tarifa Social",
      resumo: "Quem tem direito e quanto desconta",
      titulo: "Tarifa Social e baixa renda",
      passos: [
        { de: "Quem tem direito à Tarifa Social" },
        { de: "100% de desconto até 80 kWh por mês", prazo: "até 80 kWh" },
        { de: "Renda de meio a 1 salário mínimo por pessoa: isenção da CDE", prazo: "até 120 kWh" },
        { de: "A inclusão é automática pelo Cadastro Único" },
        { de: "Mudou de casa: informar o endereço novo", onde: DISTRIBUIDORA },
        { de: "Baixa renda: corte só 30 dias depois do vencimento", prazo: "30 dias" },
        { de: "Baixa renda: parcelamento obrigatório, se você pedir", prazo: "mínimo de 3 parcelas" },
      ],
    },
    {
      id: "outro",
      curto: "Conta de outra pessoa",
      resumo: "De quem morava antes",
      titulo: "Conta atrasada de outro morador ou de antes de você",
      passos: [
        { de: "Dívida de outra pessoa não trava ligação, troca de nome nem religação" },
        { de: "A exceção: empresa que compra o comércio" },
        { de: "O que pode ser cobrado: dívida sua" },
        { de: "Pra passar a conta pro seu nome", onde: DISTRIBUIDORA },
      ],
    },
    {
      id: "reclamar",
      curto: "Onde reclamar",
      resumo: "Distribuidora, Ouvidoria e ANEEL",
      titulo: "Onde reclamar",
      passos: [
        { de: "Primeiro na distribuidora, com protocolo", onde: DISTRIBUIDORA, prazo: "5 ou 10 dias úteis" },
        { de: "Depois, na Ouvidoria da distribuidora", onde: OUVIDORIA, prazo: "10 dias úteis" },
        { de: "Por último, na agência estadual ou na ANEEL", onde: RECLAME },
        { de: "Reclamou de cobrança de diferença: sem corte por ela até a resposta" },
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
    { p: "Tarifa social de energia: quem tem direito?", r: "Família do [Cadastro Único](/guias/cadastro-unico-como-fazer) com renda de até meio salário mínimo por pessoa, ou casa com alguém que recebe o [BPC](/guias/bpc-loas-quem-tem-direito). Também família do Cadastro Único com renda de até 3 salários mínimos com alguém que precisa de aparelho elétrico de uso contínuo pra tratamento. A inclusão é automática pelo Cadastro Único." },
  ],
  ajuda: "Se a distribuidora não resolver, o passo seguinte é a Ouvidoria dela e, depois, a agência estadual conveniada ou a ANEEL. Se o corte põe em risco a saúde de alguém da casa, ou a cobrança não é explicada, dá pra procurar o Procon ou a Defensoria Pública. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento da distribuidora.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, os comprovantes de pagamento, os avisos e os protocolos. O app avisa o que vence, como a validade de um documento.",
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

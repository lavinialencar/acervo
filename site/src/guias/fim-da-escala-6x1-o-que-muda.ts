// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia da jornada e do repouso, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-escala-6x1.md (consultas de 29/11, 11/12 e 31/12/2026):
// Emenda Constitucional 141/2026, Constituição (art. 7º), CLT (arts. 11 e 67) e Decreto 13.173/2026, no Planalto;
// Portarias MTE 2.041 e 2.141/2026 (compiladas, com a 2.184), no Ministério do Trabalho; a página de 86 perguntas e
// respostas do ministério; e a certidão do julgamento do STF de 14 e 15/12/2026 (ADIs 8.041, 8.042, 8.051 e 8.052),
// que traz a decisão inteira, com a notícia do tribunal. O acórdão ainda não tinha saído. Os dias
// exatos são os da Portaria 2.041, art. 16. Nenhum valor é calculado aqui: os da hora são o exemplo do ministério.
import type { GuiaSite } from "../data/tipos";
import { guiaFimEscala6x1 as app } from "../../../app/src/data/guias/fimEscala6x1";

const D = "2026-12-31";
// esta página traz o texto de antes (riscado) e o de agora; a compilada só traz o de agora
const CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm";
const MTE = "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fim-da-escala-6-x-1/escala-5x2";
const STF = "https://noticias.stf.jus.br/postsnoticias/stf-tem-maioria-para-manter-inicio-da-jornada-5x2-nesta-quarta-feira-16/";
// página do processo; a certidão está em "Peças"
const DENUNCIA = { nome: "gov.br, Realizar Denúncia Trabalhista", url: "https://www.gov.br/pt-br/servicos/realizar-denuncia-trabalhista" };

export const guia: GuiaSite = {
  slug: "fim-da-escala-6x1-o-que-muda",
  ordem: 60,
  categoria: "trabalho-e-renda",
  app,
  pergunta: "Fim da escala 6x1: o que muda e quando começa a valer",
  tituloSeo: "Fim da escala 6x1: o que muda e quando começa a valer",
  descricao: "A Emenda 141/2026 dá 2 dias de repouso e 42 horas desde dezembro de 2026, e 40 horas em dezembro de 2027, sem corte de salário. As exceções e a fonte.",
  resumo: "Desde 16/12/2026, a regra geral pra quem trabalha com carteira é de 2 dias de repouso por semana, um de preferência no domingo, e jornada normal de até 42 horas por semana. A partir de 16/12/2027, o limite cai pra 40 horas. O salário não pode diminuir por causa disso. A mudança veio da Emenda Constitucional 141, e o STF manteve a data de início.",
  publicadoEm: "2026-11-29",
  conferidoEm: D,
  desenho: "calendario",
  tema: "emprego",
  linha: {
    titulo: "As etapas da emenda",
    resumo: "Dezembro de 2026 e dezembro de 2027",
    nota: "A emenda conta 2 meses da publicação, em 16/10/2026, e mais 1 ano até as 40 horas. Os dias exatos estão na Portaria MTE 2.041/2026.",
    marcos: [
      { quando: "16/10/2026", titulo: "Emenda publicada: o salário não pode cair", tipoPrazo: "legal", ancora: "quando" },
      { quando: "16/12/2026", titulo: "2 dias de repouso e até 42 horas por semana", tipoPrazo: "regulamento", ancora: "quando" },
      { quando: "16/12/2027", titulo: "Jornada de até 40 horas por semana", tipoPrazo: "regulamento", ancora: "quando" },
    ],
  },
  secoes: [
    {
      id: "muda",
      curto: "O que muda",
      resumo: "2 dias de repouso, 40 horas em etapas, mesmo salário",
      titulo: "O que a Emenda 141 muda",
      intro: "A emenda mudou o art. 7º da Constituição, que lista os direitos de quem trabalha na cidade e no campo. Ela não usa a expressão escala 6x1: o que ela muda é o repouso semanal e o limite de horas.",
      passos: [
        { de: "Repouso semanal de 2 dias, um de preferência no domingo" },
        { de: "Cada folga tem 24 horas, juntas ou separadas" },
        { de: "Jornada de até 8 horas por dia e 40 por semana" },
        { de: "O salário não pode diminuir, nem o piso" },
        { de: "Quem já trabalha até 40 horas não tem a jornada reduzida" },
        { de: "Empregada doméstica também tem as 2 folgas" },
      ],
    },
    {
      id: "quando",
      curto: "Quando vale",
      nome: "Quando começa a valer",
      resumo: "Desde 16/12/2026 e a partir de 16/12/2027",
      titulo: "Quando começa a valer",
      intro: "A emenda conta 2 meses da publicação no Diário Oficial, em 16/10/2026, e mais 1 ano até as 40 horas. Os dias exatos estão numa portaria do Ministério do Trabalho.",
      passos: [
        { de: "Desde 16/10/2026: a regra do salário", prazo: "desde 16/10/2026" },
        { de: "De 16/12/2026 a 15/12/2027: 2 folgas e até 42 horas", prazo: "desde 16/12/2026" },
        { de: "A partir de 16/12/2027: até 40 horas", prazo: "a partir de 16/12/2027" },
        { de: "O STF manteve o começo em 16/12/2026" },
        { de: "Convenção ou acordo coletivo contrário perde efeito", prazo: "desde 16/12/2026" },
        { de: "90 dias pra renegociar benefícios combinados" },
      ],
    },
    {
      id: "horas",
      curto: "Horas e extras",
      nome: "Horas por dia e hora extra",
      resumo: "8h24 por dia na fase de 42 horas",
      titulo: "Quantas horas por dia e quanto vale a hora",
      passos: [
        { de: "42 horas semanais em 5 dias: 8h24 por dia" },
        { de: "A hora vale mais, com o mesmo salário do mês" },
        { de: "Quem ganha por hora, dia, tarefa ou peça" },
        { de: "Banco de horas de antes da mudança" },
        { de: "Falta sem justificativa desconta 1 repouso, não 2" },
      ],
    },
    {
      id: "excecoes",
      curto: "Exceções",
      nome: "Domingo, 12x36 e exceções",
      resumo: "Comércio, plantão, compensação e salário alto",
      titulo: "Domingo, plantão 12x36 e as exceções",
      passos: [
        { de: "Domingo no comércio e nas outras áreas: quando é a folga" },
        { de: "Trabalho no dia da folga" },
        { de: "Compensação de folga: em regra, só por acordo ou convenção" },
        { de: "A escala 12x36 continua" },
        { de: "Mais de 7 dias longe de casa: folga depois do ciclo" },
        { de: "Outras categorias: acordo nos primeiros 180 dias" },
        { de: "Diploma e salário alto: sem controle de jornada, com as 2 folgas" },
        { de: "MEI e pequenas empresas: as mesmas datas, por enquanto" },
        { de: "Empresa contratada pelo poder público" },
      ],
    },
    {
      id: "cobrar",
      curto: "Se não cumprir",
      nome: "Se a empresa não cumprir",
      resumo: "Fiscalização, denúncia e prazo pra cobrar",
      titulo: "Se a empresa não der as folgas",
      passos: [
        { de: "Nos primeiros 90 dias, o fiscal orienta antes de multar" },
        { de: "Onde reclamar", onde: DENUNCIA },
        { de: "Prazo pra cobrar na Justiça", prazo: "até 2 anos após o fim" },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "O contrato ou a carteira de trabalho, com a jornada e os dias de folga",
      "A escala de trabalho de cada mês",
      "A convenção ou o acordo coletivo da sua categoria",
      "Os holerites de antes e de depois de 16/12/2026",
      "O registro de ponto, se a empresa usa",
    ],
  },
  cuidados: [
    { titulo: "Com acordo coletivo, pode ter semana de 1 folga", texto: "A regra geral são 2 folgas por semana. Em regra, só acordo ou convenção coletiva abre exceção, com a média de 2 por semana no mês. Acordo individual não basta." },
    { titulo: "Férias não começam nos 2 dias antes da folga", texto: "Quem folga sábado e domingo não começa as férias na quinta nem na sexta, segundo o Ministério do Trabalho. Veja o [guia de férias](/guias/ferias-clt-regras-e-prazos)." },
    { titulo: "Feriado no dia da folga não paga em dobro", texto: "Pra quem está de folga nesse dia, a remuneração do feriado e a da folga não se somam. Veja os [feriados de 2027](/guias/feriados-nacionais-2027)." },
    { titulo: "A CLT ainda tem o texto antigo", texto: "O art. 67 da CLT ainda fala em um descanso semanal de 24 horas. Vale a Constituição, que a emenda mudou. Até 31/12/2026, não achamos lei nova que mude os arts. 58, 59-A e 67 da CLT." },
  ],
  faq: [
    { p: "Escala 6x1 acabou?", r: "Como regra geral, sim, desde 16/12/2026. A Emenda Constitucional 141 garante 2 folgas por semana. Em regra, só acordo ou convenção coletiva pode deixar semanas com 1, sem baixar a média de 2 por semana no mês." },
    { p: "Como funciona a escala 5x2?", r: "São até 5 dias de trabalho e 2 folgas na mesma semana, juntas ou separadas. Quem marca os dias é a empresa, dentro do que dizem a convenção, o acordo coletivo e a regra da folga no domingo." },
    { p: "Fim da escala 6x1 afeta quem trabalha de segunda a sexta?", r: "Muda o limite de horas: até 42 por semana desde 16/12/2026 e até 40 a partir de 16/12/2027. Quem já faz 40 horas ou menos não tem a jornada reduzida." },
    { p: "Estagiário e jovem aprendiz também têm 2 folgas por semana?", r: "O aprendiz tem, porque tem contrato de trabalho. O estagiário não: a mudança não vale pro estágio, que segue a lei própria, segundo o Ministério do Trabalho." },
    { p: "Quem trabalha meio período também tem 2 folgas?", r: "Tem, sem redução de salário. O Ministério do Trabalho diz que as 2 folgas valem também pro tempo parcial." },
  ],
  ajuda: "Procure o sindicato da sua categoria, o Ministério do Trabalho e Emprego ou um advogado trabalhista se a empresa não aplicar o repouso ou a jornada novos, ou se o salário cair. Este guia organiza as regras e aponta a lei. Ele não substitui quem vai cuidar do seu caso.",
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, a carteira de trabalho, os holerites e outros documentos do trabalho. O app avisa o que vence.",
  naoVerificado: [
    "O acórdão do STF ainda não tinha saído em 31/12/2026. Lemos a certidão do julgamento, que traz a decisão inteira, e a notícia do tribunal, de 15/12/2026.",
    "Quantas horas valem no contrato de primeiro emprego: a Lei 15.601, de 28/12/2026, escreveu até 44 por semana, e o limite geral desde 16/12/2026 é de 42. A Agência Câmara disse, em 17/12/2026, que esse contrato terá de se adaptar à mudança da escala. Do Ministério do Trabalho, não achamos explicação até 31/12/2026.",
    "Se acordo coletivo pode passar dos 6 dias seguidos sem folga: o ministério diz que não, e o STF decidiu que a portaria não pode impedir a compensação negociada. Não achamos explicação oficial de como as duas coisas se combinam.",
    "Quando acabam os 180 dias pra outras categorias combinarem folga adiada: a emenda entrou em vigor em duas datas, 16/10 e 16/12/2026, e nenhuma fonte que lemos escreve o último dia.",
    "Contrato com o poder público assinado depois de 16/10/2026, de licitação que já corria: a decisão provisória do STF contava os 180 dias da assinatura, e a certidão do julgamento não diz se isso continua.",
    "A portaria conjunta de 3 ministérios que o STF permitiu, por até 90 dias, pra serviços essenciais em que a negociação travou: não achamos até 31/12/2026.",
    "Lei nova que mude a CLT (arts. 58, 59-A e 67) pra combinar com a emenda: não achamos até 31/12/2026.",
    "A lei complementar de transição pra MEI e pequenas empresas: não achamos até 31/12/2026. Um projeto no Senado, o PLP 201/2026, ainda estava em tramitação.",
    "As jornadas próprias de telefonista, teleatendimento, radialista, jornalista, artista, serviço auxiliar de transporte aéreo e mina de subsolo (Portaria MTE 2.141/2026, art. 3º): não detalhamos.",
    "O pagamento do repouso do trabalhador avulso e a jornada do turno ininterrupto de revezamento: têm regra própria, e não detalhamos. No turno, as 2 folgas por semana são garantidas.",
    "Servidor público estatutário: a Constituição também garante jornada e repouso semanal a ele, e a aplicação segue a lei de cada regime, que não lemos.",
  ],
  relacionados: ["ferias-clt-regras-e-prazos", "salario-minimo-2027-valor", "falta-justificada-licencas-clt", "feriados-nacionais-2027", "rescisao-o-que-receber-e-prazo", "carteira-de-trabalho-digital-primeiro-emprego", "aviso-previo-e-pedido-de-demissao", "demissao-por-justa-causa"],
};

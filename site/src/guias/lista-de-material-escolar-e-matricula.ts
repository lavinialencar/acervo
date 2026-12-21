// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-lista-de-material-escolar.md (consulta de 21/12/2026): Lei 9.870/1999 (art. 1º, §§ 1º, 3º, 5º,
// 6º e 7º, este incluído pela Lei 12.886/2013; arts. 2º, 5º e 6º) e Lei 8.907/1994 (art. 1º), lidas no Planalto
// (citação literal conferida com a cópia local); folheto "Material escolar" do Procon-SP (fevereiro de 2026), que é
// orientação do órgão de São Paulo e entra dito assim. Lista de item proibido é de cada Procon: o guia não faz lista.
// Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-21";
const URL_9870 = "https://www.planalto.gov.br/ccivil_03/leis/l9870.htm";
const URL_8907 = "https://www.planalto.gov.br/ccivil_03/leis/l8907.htm";
const URL_PROCON = "https://www.procon.sp.gov.br/wp-content/uploads/2026/07/MaterialEscolar-fev2026-corrigido-072026site.pdf";
const F = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const L9870 = (art: string) => F(`Lei 9.870/1999, ${art}`, URL_9870);
const PROCON = F("Procon-SP, folheto \"Material escolar\" (fevereiro de 2026, versão corrigida em julho de 2026), orientação do órgão de São Paulo", URL_PROCON);
const ESCOLA = { nome: "Secretaria da escola" };
const PROCON_ONDE = { nome: "Procon do seu estado ou da sua cidade" };

export const guia: GuiaSite = {
  slug: "lista-de-material-escolar-e-matricula",
  ordem: 66,
  categoria: "consumo",
  pergunta: "Lista de material escolar abusiva: o que a escola particular pode pedir",
  tituloSeo: "Lista de material escolar abusiva: o que a lei diz",
  descricao: "A lei proíbe cobrar à parte material de uso coletivo: o custo tem de entrar na anuidade. Também trata do prazo da matrícula, do reajuste e do atraso.",
  resumo: "A escola não pode obrigar a família a pagar a mais nem a levar material escolar de uso coletivo: esse custo tem de entrar no valor do ano, diz a Lei 9.870/1999. O Procon de São Paulo dá como exemplos papel higiênico e produtos de limpeza. A mesma lei dá prazo pra escola divulgar a proposta de contrato e o valor antes do fim da matrícula, limita o reajuste a um por ano e proíbe suspender prova, segurar documento escolar ou aplicar outra punição pedagógica por mensalidade atrasada.",
  publicadoEm: D,
  conferidoEm: D,
  desenho: "diploma",
  tema: "filhos",
  pressa: [
    { ancora: "lista", titulo: "O que a lista não pode ter", sub: "uso coletivo, loja e marca" },
    { ancora: "matricula", titulo: "Matrícula e mensalidade", sub: "45 dias e um reajuste por ano" },
    { ancora: "atraso", titulo: "Mensalidade atrasada", sub: "prova e documento" },
  ],
  linha: {
    titulo: "Os prazos das leis da escola",
    nota: "Os prazos contam de datas de cada escola (fim da matrícula, fixação do valor, adoção do uniforme, ano letivo), por isso o guia não calcula datas.",
    marcos: [
      { quando: "45 dias antes", titulo: "Mínimo pra escola mostrar contrato, valor e vagas, antes do fim da matrícula", tipoPrazo: "legal", ancora: "matricula" },
      { quando: "1 ano", titulo: "Tempo mínimo entre a fixação do valor e um reajuste", tipoPrazo: "legal", ancora: "matricula" },
      { quando: "Fim do ano letivo", titulo: "Só então a escola pode desligar o aluno por atraso (na faculdade semestral, no fim do semestre)", tipoPrazo: "legal", ancora: "atraso" },
      { quando: "5 anos", titulo: "Tempo mínimo antes de trocar o modelo do uniforme (Lei 8.907/1994)", tipoPrazo: "legal", ancora: "lista" },
    ],
  },
  secoes: [
    {
      id: "lista",
      curto: "Lista",
      titulo: "O que a lista de material não pode ter",
      intro: "A regra federal fala do material de uso coletivo. Os exemplos de item vêm da orientação do Procon de São Paulo, a única que lemos.",
      passos: [
        {
          titulo: "Material de uso coletivo: nem na lista, nem cobrado à parte",
          texto: "É nula (não vale) a cláusula do contrato que obriga a pagar a mais ou a levar material escolar de uso coletivo, dos alunos ou da escola, necessário ao serviço educacional contratado. Esse custo tem de estar dentro do valor da anuidade ou da semestralidade (o valor do ano ou do semestre).",
          tipoPrazo: "sem_prazo",
          fonte: L9870("art. 1º, § 7º (incluído pela Lei 12.886/2013)"),
          onde: PROCON_ONDE,
        },
        {
          titulo: "Exemplos que o Procon-SP dá",
          texto: "Segundo o Procon de São Paulo, a escola não pode exigir itens de uso coletivo como papel higiênico, copos descartáveis, produtos de limpeza e material de escritório. Também não pode cobrar taxa pra pagar despesas como água, luz e telefone.",
          tipoPrazo: "pratica",
          fonte: PROCON,
        },
        {
          titulo: "Loja e marca: a escola não escolhe, diz o Procon-SP",
          texto: "Segundo o Procon de São Paulo, a escola não pode determinar a loja ou o site da compra nem especificar marca. A exceção são as apostilas do sistema de ensino que a escola adota.",
          tipoPrazo: "pratica",
          fonte: PROCON,
        },
        {
          titulo: "Uniforme: o modelo vale por pelo menos 5 anos",
          texto: "A escola pública ou particular que obriga o uniforme não pode mudar o modelo antes de 5 anos da adoção.",
          prazo: "5 anos",
          tipoPrazo: "legal",
          fonte: F("Lei 8.907/1994, art. 1º", URL_8907),
        },
      ],
    },
    {
      id: "matricula",
      curto: "Matrícula",
      titulo: "Matrícula, mensalidade e reajuste",
      intro: "A Lei 9.870/1999 vale pras anuidades e semestralidades da pré-escola à faculdade. Ela trata do valor contratado na matrícula ou na renovação.",
      passos: [
        {
          titulo: "Contrato e valor divulgados no mínimo 45 dias antes do fim da matrícula",
          texto: "A escola tem de divulgar, em lugar de fácil acesso, o texto da proposta de contrato, o valor apurado e o número de vagas por sala. O mínimo é 45 dias antes da data final da matrícula do calendário da escola.",
          prazo: "45 dias antes",
          tipoPrazo: "legal",
          fonte: L9870("art. 2º"),
          onde: ESCOLA,
        },
        {
          titulo: "O valor do ano em 12 ou 6 parcelas iguais",
          texto: "O valor total vale por um ano e é dividido em 12 ou 6 parcelas mensais iguais. A escola pode oferecer outros planos de pagamento, desde que não passem do valor total.",
          tipoPrazo: "sem_prazo",
          fonte: L9870("art. 1º, § 5º"),
        },
        {
          titulo: "Reajuste: uma vez por ano, no máximo",
          texto: "É nula a cláusula de revisão ou reajuste do valor das parcelas em menos de um ano, contado da data em que o valor foi fixado, salvo previsão expressa em lei.",
          prazo: "1 ano",
          tipoPrazo: "legal",
          fonte: L9870("art. 1º, § 6º"),
        },
        {
          titulo: "De onde sai o valor do ano novo",
          texto: "A base é a última parcela do ano anterior multiplicada pelo número de parcelas. A escola pode somar a variação do custo com pessoal e com as despesas de funcionamento da escola (custeio), desde que comprove com uma planilha de custos.",
          tipoPrazo: "sem_prazo",
          fonte: L9870("art. 1º, §§ 1º e 3º"),
          onde: ESCOLA,
        },
        {
          titulo: "Renovação garantida, salvo atraso",
          texto: "O aluno já matriculado tem direito de renovar a matrícula, seguindo o calendário e as regras da escola. A exceção, pela lei, é o aluno inadimplente.",
          tipoPrazo: "sem_prazo",
          fonte: L9870("art. 5º"),
        },
      ],
    },
    {
      id: "atraso",
      curto: "Atraso",
      titulo: "Mensalidade atrasada: o que a escola não pode fazer",
      intro: "A lei proíbe penalidade pedagógica contra o aluno por mensalidade atrasada. Quem assinou o contrato fica sujeito às sanções legais se o atraso passar de 90 dias.",
      passos: [
        {
          titulo: "Nada de suspender prova ou segurar documento",
          texto: "São proibidas a suspensão de provas, a retenção de documentos escolares e qualquer outra punição pedagógica por causa de mensalidade atrasada.",
          tipoPrazo: "sem_prazo",
          fonte: L9870("art. 6º"),
        },
        {
          titulo: "Desligamento só no fim do ano letivo",
          texto: "O aluno só pode ser desligado por atraso no fim do ano letivo. Na faculdade com regime semestral, no fim do semestre.",
          prazo: "Fim do ano letivo",
          tipoPrazo: "legal",
          fonte: L9870("art. 6º, § 1º"),
        },
        {
          titulo: "Documento de transferência a qualquer momento",
          texto: "A escola de ensino fundamental, médio ou superior tem de entregar os documentos de transferência a qualquer tempo, esteja o pagamento em dia ou não, mesmo durante uma cobrança na Justiça.",
          tipoPrazo: "sem_prazo",
          fonte: L9870("art. 6º, § 2º"),
          onde: ESCOLA,
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que guardar",
    itens: [
      "O contrato de matrícula assinado, com o valor do ano",
      "A lista de material entregue pela escola, com a data",
      "As notas fiscais do material comprado",
      "Os boletos e comprovantes de pagamento das mensalidades",
      "Qualquer comunicado da escola sobre reajuste ou taxa nova",
    ],
  },
  cuidados: [
    { titulo: "Quantidade de material individual", texto: "Não achamos regra federal sobre a quantidade de material individual que a escola pode pedir." },
    { titulo: "Os exemplos são de São Paulo", texto: "A lei federal fala do uso coletivo. Os exemplos de item deste guia são do Procon de São Paulo. Não lemos a orientação dos Procons de outros estados." },
    { titulo: "Reajuste no meio do ano", texto: "Cláusula que reajusta em menos de um ano da fixação do valor é nula, salvo previsão expressa em lei." },
  ],
  faq: [
    { p: "O que é lista de material escolar abusiva?", r: "A lei não usa a expressão \"lista abusiva\". Ela diz que é nula (não vale) a cláusula que obriga a pagar a mais ou a levar material de uso coletivo, que tem de entrar no valor da anuidade. Segundo o Procon de São Paulo, a escola também não pode determinar a loja ou o site da compra nem especificar marca, salvo as apostilas do sistema de ensino." },
    { p: "O que é material escolar de uso coletivo?", r: "A lei fala do material de uso coletivo dos alunos ou da escola, necessário ao serviço educacional contratado. O Procon de São Paulo dá como exemplos papel higiênico, copos descartáveis, produtos de limpeza e material de escritório." },
    { p: "A escola pode pedir papel higiênico na lista de material?", r: "O Procon de São Paulo cita papel higiênico, copos descartáveis e produtos de limpeza como itens de uso coletivo que a escola não pode exigir." },
    { p: "A escola pode cobrar taxa de material?", r: "A cláusula que obriga a pagar a mais por material de uso coletivo é nula pela Lei 9.870/1999. Esse custo já tem de estar no valor da anuidade." },
    { p: "A escola pode segurar o histórico por falta de pagamento?", r: "Não. A lei proíbe reter documentos escolares por atraso e manda as escolas de ensino fundamental, médio e superior entregarem os documentos de transferência a qualquer tempo, com o pagamento em dia ou não." },
    { p: "A escola pode aumentar a mensalidade no meio do ano?", r: "A Lei 9.870/1999 diz que é nula a cláusula que reajusta as parcelas em prazo menor que um ano, contado da data em que o valor foi fixado, salvo previsão expressa em lei." },
  ],
  ajuda: "Se a escola não tirar da lista um item de uso coletivo, cobrar taxa pra material de uso coletivo ou reter documento por atraso, procure o Procon do seu estado ou da sua cidade. Se o problema continuar, a Defensoria Pública ou um advogado podem orientar, inclusive sobre levar o caso ao Juizado Especial Cível. Este guia organiza as regras e aponta a lei. Ele não substitui esse atendimento.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o contrato da escola, as notas fiscais e os outros documentos, e avisa o que vence.",
  naoVerificado: [
    "As listas de itens permitidos e proibidos dos Procons de cada estado: só lemos o folheto do Procon-SP de fevereiro de 2026.",
    "Se a escola pode pedir material individual em quantidade maior que o uso do aluno: não achamos regra federal.",
    "O ato do Poder Executivo que define a planilha de custos da Lei 9.870/1999 (art. 1º, § 4º): não lemos.",
    "Regras de material e uniforme de cada rede pública (estadual e municipal) e o dever do Estado de manter programas suplementares de material didático-escolar na educação básica (Constituição, art. 208, VII): não lemos.",
  ],
  relacionados: ["compra-arrependimento-e-produto-com-defeito", "como-cancelar-plano-ou-assinatura", "juizado-especial-pequenas-causas", "nome-sujo-negativacao-e-prazo"],
};

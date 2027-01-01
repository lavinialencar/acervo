// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site, passos inline. Os fatos seguem
// docs/pesquisa/guia-lista-de-material-escolar.md (consulta de 21/12/2026): Lei 9.870/1999 (art. 1º, §§ 1º, 3º, 5º,
// 6º e 7º, este incluído pela Lei 12.886/2013; arts. 2º, 5º e 6º) e Lei 8.907/1994 (art. 1º), lidas no Planalto
// (citação literal conferida com a cópia local); folheto "Material escolar" do Procon-SP (fevereiro de 2026), que é
// orientação do órgão de São Paulo e entra dito assim. Lista de item proibido é de cada Procon: o guia não faz lista.
// Nenhum valor é calculado.
import type { GuiaSite } from "../data/tipos";
import { guiaMaterialEscolarMatricula as app } from "../../../app/src/data/guias/materialEscolarMatricula";

const D = "2026-12-21";
const ESCOLA = { nome: "Secretaria da escola" };
const PROCON_ONDE = { nome: "Procon do seu estado ou da sua cidade" };

export const guia: GuiaSite = {
  slug: "lista-de-material-escolar-e-matricula",
  ordem: 66,
  categoria: "consumo",
  app,
  pergunta: "Lista de material escolar abusiva: o que a escola particular pode pedir",
  tituloSeo: "Lista de material escolar abusiva: o que a lei diz",
  descricao: "A lei proíbe cobrar à parte material de uso coletivo: o custo tem de entrar na anuidade. Também trata do prazo da matrícula, do reajuste e do atraso.",
  resumo: "A escola não pode obrigar a família a pagar a mais nem a levar material escolar de uso coletivo: esse custo tem de entrar no valor do ano, diz a Lei 9.870/1999. O Procon de São Paulo dá como exemplos papel higiênico e produtos de limpeza. A mesma lei dá prazo pra escola divulgar a proposta de contrato e o valor antes do fim da matrícula, limita o reajuste a um por ano e proíbe suspender prova, segurar documento escolar ou aplicar outra punição pedagógica por mensalidade atrasada.",
  publicadoEm: D,
  conferidoEm: D,
  desenho: "diploma",
  tema: "filhos",
  linha: {
    titulo: "Os prazos das leis da escola",
    resumo: "Contrato, reajuste e uniforme",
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
      nome: "O que a lista não pode ter",
      resumo: "Uso coletivo, loja e marca",
      titulo: "O que a lista de material não pode ter",
      intro: "A regra federal fala do material de uso coletivo. Os exemplos de item vêm da orientação do Procon de São Paulo, a única que lemos.",
      passos: [
        { de: "Material de uso coletivo: nem na lista, nem cobrado à parte", onde: PROCON_ONDE },
        { de: "Exemplos que o Procon-SP dá" },
        { de: "Loja e marca: a escola não escolhe, diz o Procon-SP" },
        { de: "Uniforme: o modelo vale por pelo menos 5 anos", prazo: "5 anos" },
      ],
    },
    {
      id: "matricula",
      curto: "Matrícula",
      nome: "Matrícula e mensalidade",
      resumo: "45 dias e um reajuste por ano",
      titulo: "Matrícula, mensalidade e reajuste",
      intro: "A Lei 9.870/1999 vale pras anuidades e semestralidades da pré-escola à faculdade. Ela trata do valor contratado na matrícula ou na renovação.",
      passos: [
        { de: "Contrato e valor divulgados no mínimo 45 dias antes do fim da matrícula", onde: ESCOLA, prazo: "45 dias antes" },
        { de: "O valor do ano em 12 ou 6 parcelas iguais" },
        { de: "Reajuste: uma vez por ano, no máximo", prazo: "1 ano" },
        { de: "De onde sai o valor do ano novo", onde: ESCOLA },
        { de: "Renovação garantida, salvo atraso" },
      ],
    },
    {
      id: "atraso",
      curto: "Atraso",
      nome: "Mensalidade atrasada",
      resumo: "Prova e documento",
      titulo: "Mensalidade atrasada: o que a escola não pode fazer",
      intro: "A lei proíbe penalidade pedagógica contra o aluno por mensalidade atrasada. Quem assinou o contrato fica sujeito às sanções legais se o atraso passar de 90 dias.",
      passos: [
        { de: "Nada de suspender prova ou segurar documento" },
        { de: "Desligamento só no fim do ano letivo", prazo: "Fim do ano letivo" },
        { de: "Documento de transferência a qualquer momento", onde: ESCOLA },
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
  appTexto: "No Acervo, este guia fica pra consulta, e você guarda no celular, sem conta, o contrato da escola, as notas fiscais e os outros documentos. O app avisa o que vence.",
  naoVerificado: [
    "As listas de itens permitidos e proibidos dos Procons de cada estado: só lemos o folheto do Procon-SP de fevereiro de 2026.",
    "Se a escola pode pedir material individual em quantidade maior que o uso do aluno: não achamos regra federal.",
    "O ato do Poder Executivo que define a planilha de custos da Lei 9.870/1999 (art. 1º, § 4º): não lemos.",
    "Regras de material e uniforme de cada rede pública (estadual e municipal) e o dever do Estado de manter programas suplementares de material didático-escolar na educação básica (Constituição, art. 208, VII): não lemos.",
  ],
  relacionados: ["compra-arrependimento-e-produto-com-defeito", "como-cancelar-plano-ou-assinatura", "juizado-especial-pequenas-causas", "nome-sujo-negativacao-e-prazo"],
};

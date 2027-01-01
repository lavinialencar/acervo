// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { Guia } from '../types/modelo';

// Busca dos guias (30/11/2026, auditoria do app). Antes, a busca procurava a
// frase inteira, com acento: "casei", o exemplo do próprio campo, não achava
// nada, nem "bebê", "nasceu", "separação" ou "morreu". Agora:
// 1. sem acento e sem diferença de maiúscula, como a busca do site;
// 2. palavra por palavra, e cada palavra vale pelo começo ("rescis" acha
//    "rescisão"); palavra de ligação ("meu", "de", "tive") não conta;
// 3. cada guia tem as palavras de quem está no susto (verbo conjugado,
//    sinônimo, sigla), na lista abaixo;
// 4. palavra que não acha guia nenhum é ignorada ("tive um bebê ontem" acha
//    pelo "bebê"); entre as que acham, fica o guia que bate com mais delas.
//
// A lista fica aqui, e não nos arquivos de guia, porque esses arquivos vêm do
// site e são regerados. O teste confere que todo id daqui existe nos guias.

const ACENTOS: Record<string, string> = {
  á: 'a', à: 'a', â: 'a', ã: 'a', ä: 'a',
  é: 'e', è: 'e', ê: 'e', ë: 'e',
  í: 'i', ì: 'i', î: 'i', ï: 'i',
  ó: 'o', ò: 'o', ô: 'o', õ: 'o', ö: 'o',
  ú: 'u', ù: 'u', û: 'u', ü: 'u',
  ç: 'c', ñ: 'n',
};

// Sem String.prototype.normalize de propósito: o motor do app de loja nem
// sempre tem, e o português cabe numa tabela.
export function semAcento(texto: string): string {
  return texto
    .toLowerCase()
    .replace(/[áàâãäéèêëíìîïóòôõöúùûüçñ]/g, (c) => ACENTOS[c] ?? c)
    .replace(/[ºª°]/g, '');
}

function palavras(texto: string): string[] {
  return semAcento(texto).split(/[^a-z0-9]+/).filter(Boolean);
}

const PALAVRAS_DE_LIGACAO = new Set(
  palavras(
    'a o as os um uma uns umas de do da dos das e em no na nos nas num numa ' +
      'pra pro pras pros para por pelo pela com sem que como se eu me mim meu minha ' +
      'meus minhas ele ela ja tive tenho ter fui foi sou estou esta to ta quero ' +
      'preciso vou vai ao aos ou mais muito sobre qual quais quando onde ontem hoje'
  )
);

export const TERMOS_POR_GUIA: Record<string, string[]> = {
  filho: ['bebê', 'nenê', 'neném', 'nasceu', 'nascimento', 'nascer', 'parto', 'recém-nascido', 'filha', 'registrar', 'registro', 'DNV', 'pezinho', 'vacina'],
  sinistro: ['batida', 'bati', 'bateram', 'acidente', 'colisão', 'roubo', 'roubaram', 'furto', 'furtaram', 'seguro', 'seguradora', 'enchente', 'incêndio', 'carro'],
  multa: ['multado', 'multada', 'multaram', 'infração', 'radar', 'Detran', 'recurso', 'pontos', 'CNH', 'trânsito'],
  'mudanca-endereco': ['mudei', 'mudança', 'mudar', 'endereço', 'casa nova', 'comprovante de residência'],
  'pensao-morte-inventario': ['morreu', 'morte', 'falecimento', 'faleceu', 'falecido', 'óbito', 'luto', 'inventário', 'herança', 'herdeiro', 'enterro', 'velório'],
  'pre-natal': ['grávida', 'gravidez', 'gestante', 'gestação', 'pré-natal', 'ultrassom', 'bebê'],
  'diploma-digital-emec': ['diploma', 'faculdade', 'formatura', 'formei', 'graduação', 'MEC'],
  'marca-e-sociedade': ['marca', 'INPI', 'empresa', 'sociedade', 'sócio', 'CNPJ', 'abrir empresa'],
  'renda-autonomo': ['autônomo', 'MEI', 'freelancer', 'freela', 'carnê-leão', 'conta própria', 'nota fiscal', 'INSS'],
  'cancelamento-servicos': ['cancelar', 'cancelamento', 'assinatura', 'internet', 'telefone', 'academia', 'operadora'],
  aposentadoria: ['aposentar', 'aposentei', 'aposentado', 'aposentada', 'INSS', 'tempo de contribuição'],
  'perda-documentos-golpe': ['perdi', 'perdeu', 'roubaram', 'furtaram', 'golpe', 'golpista', 'Pix', 'clonaram', 'clonado', 'boletim de ocorrência', 'BO', 'documento', 'RG', 'CPF'],
  aluguel: ['inquilino', 'locatário', 'despejo', 'proprietário', 'reajuste', 'caução', 'fiador', 'alugar', 'aluguei'],
  'auxilio-incapacidade': ['doente', 'doença', 'afastado', 'afastada', 'afastamento', 'atestado', 'perícia', 'acidente de trabalho', 'INSS'],
  'bpc-loas': ['BPC', 'LOAS', 'deficiência', 'idoso', 'benefício'],
  'carteira-trabalho-digital': ['carteira de trabalho', 'CTPS', 'primeiro emprego', 'contratado', 'contratada'],
  'casamento-civil': ['casei', 'casar', 'casou', 'casamos', 'casamento', 'casando', 'casado', 'casada', 'noivo', 'noiva', 'noivado', 'proclamas', 'cartório'],
  'cnh-vencida': ['CNH', 'carteira de motorista', 'habilitação', 'renovar', 'renovação', 'vencida', 'venceu', 'motorista', 'Detran'],
  'divorcio-extrajudicial': ['divórcio', 'divorciar', 'separação', 'separei', 'separar', 'separou', 'separado', 'separada', 'fim do casamento'],
  fgts: ['FGTS', 'saque', 'sacar', 'saque-aniversário', 'fundo de garantia', 'demitido', 'demitida', 'demissão'],
  'financiamento-consorcio-imovel': ['financiamento', 'financiar', 'consórcio', 'casa própria', 'imóvel', 'apartamento', 'comprar casa'],
  'imposto-de-renda': ['imposto', 'IR', 'IRPF', 'declaração', 'declarar', 'Receita Federal', 'leão', 'restituição'],
  'licenca-paternidade': ['pai', 'paternidade', 'bebê', 'nasceu', 'nascimento', 'filho', 'filha'],
  'nome-sujo': ['negativado', 'negativada', 'Serasa', 'SPC', 'dívida', 'devendo', 'nome sujo'],
  passaporte: ['viagem', 'viajar', 'exterior', 'Polícia Federal'],
  'pensao-alimenticia': ['pensão', 'alimentos', 'pai não paga', 'separação', 'separei', 'filho', 'filha'],
  'pensao-por-morte': ['viúva', 'viúvo', 'morreu', 'morte', 'faleceu', 'falecimento', 'óbito', 'INSS'],
  'plano-saude-negativa': ['plano de saúde', 'convênio', 'negou', 'negaram', 'negativa', 'cirurgia', 'exame', 'ANS'],
  rescisao: ['demitido', 'demitida', 'demissão', 'mandaram embora', 'acerto', 'verbas rescisórias', 'justa causa'],
  'salario-maternidade': ['maternidade', 'licença-maternidade', 'grávida', 'bebê', 'nasceu', 'mãe', 'adoção'],
  'segunda-via-certidao': ['certidão', 'segunda via', 'nascimento', 'casamento', 'óbito', 'cartório'],
  'seguro-desemprego': ['desemprego', 'desempregado', 'desempregada', 'demitido', 'demitida', 'demissão', 'mandaram embora'],
  testamento: ['herança', 'herdeiro', 'partilha', 'bens'],
  'titulo-eleitor': ['título', 'eleitor', 'votar', 'voto', 'eleição', 'TSE'],
  'uniao-estavel': ['juntar', 'juntamos', 'morar junto', 'moramos juntos', 'companheiro', 'companheira', 'casal', 'amigado', 'amigada'],
  'abono-salarial': ['abono', 'PIS', 'Pasep'],
  'bolsa-familia': ['CadÚnico', 'cadastro único', 'auxílio', 'benefício social'],
  'cartao-sus': ['SUS', 'CNS', 'saúde', 'posto de saúde'],
  'carteira-identidade-cin': ['RG', 'identidade', 'CIN', 'documento', 'CPF'],
  'decimo-terceiro': ['13', 'décimo terceiro', 'gratificação natalina'],
  'falta-justificada': ['falta', 'faltar', 'faltei', 'abonar', 'folga', 'casamento', 'casei', 'nascimento', 'nasceu', 'morreu', 'falecimento', 'luto', 'gala', 'nojo'],
  'prova-de-vida': ['INSS', 'aposentado', 'aposentada', 'pensionista', 'biometria'],
  'transferencia-veiculo': ['vendi', 'vender', 'comprei', 'transferência', 'veículo', 'carro', 'moto', 'Detran', 'CRV', 'ATPV'],
  'aviso-previo': ['pedi demissão', 'demissão', 'pedir demissão', 'sair do emprego', 'demitir'],
  'compra-arrependimento-defeito': ['arrependimento', 'arrependi', 'devolver', 'devolução', 'troca', 'trocar', 'defeito', 'estragou', 'quebrou', 'compra online', 'garantia', 'Procon'],
  'corte-energia': ['luz', 'energia', 'corte', 'cortaram', 'conta de luz', 'religação'],
  curatela: ['curador', 'interdição', 'interditar', 'Alzheimer', 'demência'],
  'guarda-compartilhada': ['guarda', 'separação', 'separei', 'divórcio', 'filhos', 'visita', 'convivência'],
  usucapiao: ['posse', 'terreno', 'escritura'],
  adocao: ['adotar', 'adoção', 'adotei', 'adotiva', 'adotivo', 'habilitação pra adoção', 'SNA'],
  'alistamento-militar': ['alistar', 'alistei', 'exército', 'quartel', 'reservista', 'certificado de dispensa', 'junta militar', '18 anos'],
  'antecedentes-criminais': ['antecedentes', 'ficha limpa', 'nada consta', 'Polícia Federal', 'homônimo', 'atestado'],
  'cadastro-unico': ['CadÚnico', 'CRAS', 'baixa renda', 'benefício social', 'atualizar cadastro'],
  'calendario-inss': ['INSS', 'pagamento', 'aposentado', 'aposentada', 'pensionista', 'quando cai', 'benefício'],
  'contrato-experiencia': ['experiência', 'período de experiência', 'contratado', 'contratada', 'emprego novo'],
  'declaracao-anual-mei': ['MEI', 'DASN', 'declaração', 'declarar', 'microempreendedor', 'faturamento'],
  feriados: ['feriado', 'folga', 'carnaval', 'ponto facultativo', 'emenda'],
  ferias: ['férias', 'abono', 'vender férias', 'descanso', 'terço'],
  'fim-escala-6x1': ['6x1', 'escala', 'jornada', '40 horas', 'folga', 'hora extra'],
  ipva: ['IPVA', 'carro', 'moto', 'veículo', 'placa', 'licenciamento', 'imposto'],
  'juizado-especial': ['processar', 'processo', 'pequenas causas', 'causa', 'juiz', 'audiência', 'conciliação', 'justiça', 'advogado'],
  'justa-causa': ['justa causa', 'demitido', 'demitida', 'demissão', 'mandaram embora'],
  'material-escolar-matricula': ['escola', 'matrícula', 'mensalidade', 'material escolar', 'uniforme', 'filho', 'filha'],
  'mei-simples': ['MEI', 'DAS', 'Simples Nacional', 'microempreendedor', 'CNPJ', 'limite'],
  'reforma-tributaria': ['imposto', 'CBS', 'IBS', 'cashback', 'nota fiscal', 'tributária'],
  'revisao-aposentadoria': ['revisão', 'aposentado', 'aposentada', 'aposentadoria', 'INSS', 'recurso'],
  'salario-minimo': ['salário', 'mínimo', 'piso', 'contracheque', 'reajuste'],
};

interface Indexado {
  guia: Guia;
  titulo: string[];
  todas: string[];
}

export function prepararBusca(guias: Guia[]): Indexado[] {
  return guias.map((guia) => {
    const titulo = palavras(guia.titulo);
    const extras = (TERMOS_POR_GUIA[guia.id] ?? []).join(' ');
    const todas = Array.from(new Set([...titulo, ...palavras(`${guia.resumo} ${guia.evento} ${extras}`)]));
    return { guia, titulo, todas };
  });
}

const bate = (lista: string[], termo: string) => lista.some((p) => p.startsWith(termo));

export function buscarGuias(indexados: Indexado[], texto: string): Guia[] {
  const termos = Array.from(new Set(palavras(texto))).filter((t) => !PALAVRAS_DE_LIGACAO.has(t));
  if (termos.length === 0) return indexados.map((i) => i.guia);

  // Palavra que não acha guia nenhum não derruba as outras.
  const uteis = termos.filter((t) => indexados.some((i) => bate(i.todas, t)));
  if (uteis.length === 0) return [];

  const pontuados = indexados.map((item, ordem) => {
    let acertos = 0;
    let pontos = 0;
    for (const t of uteis) {
      if (bate(item.todas, t)) {
        acertos += 1;
        pontos += bate(item.titulo, t) ? 3 : 1;
      }
    }
    return { item, ordem, acertos, pontos };
  });
  const melhor = Math.max(...pontuados.map((p) => p.acertos));
  return pontuados
    .filter((p) => p.acertos === melhor)
    .sort((a, b) => b.pontos - a.pontos || a.ordem - b.ordem)
    .map((p) => p.item.guia);
}

// Busca sem resultado (DESIGN.md seção 7, X4): "O mais perto do que você
// escreveu". Conta os pedaços de 3 letras que a busca divide com as palavras
// de cada guia; fica o guia que divide mais, se dividir pelo menos 3.
function tresLetras(palavra: string): string[] {
  const out: string[] = [];
  for (let i = 0; i + 3 <= palavra.length; i++) out.push(palavra.slice(i, i + 3));
  return out;
}

export function guiaMaisPerto(indexados: Indexado[], texto: string): Guia | null {
  const pedacos = new Set(
    palavras(texto)
      .filter((t) => !PALAVRAS_DE_LIGACAO.has(t))
      .flatMap(tresLetras)
  );
  if (pedacos.size === 0) return null;
  let melhor: Guia | null = null;
  let pontos = 0;
  for (const item of indexados) {
    const doGuia = new Set(item.todas.flatMap(tresLetras));
    let comum = 0;
    for (const p of pedacos) if (doGuia.has(p)) comum++;
    if (comum > pontos) {
      pontos = comum;
      melhor = item.guia;
    }
  }
  return pontos >= 3 ? melhor : null;
}

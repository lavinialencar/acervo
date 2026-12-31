// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia da jornada e do repouso, então todo
// passo é inline. Os fatos vêm de docs/pesquisa/guia-escala-6x1.md (consultas de 29/11, 11/12 e 31/12/2026):
// Emenda Constitucional 141/2026, Constituição (art. 7º), CLT (arts. 11 e 67) e Decreto 13.173/2026, no Planalto;
// Portarias MTE 2.041 e 2.141/2026 (compiladas, com a 2.184), no Ministério do Trabalho; a página de 86 perguntas e
// respostas do ministério; e a certidão do julgamento do STF de 14 e 15/12/2026 (ADIs 8.041, 8.042, 8.051 e 8.052),
// que traz a decisão inteira, com a notícia do tribunal. O acórdão ainda não tinha saído. Os dias
// exatos são os da Portaria 2.041, art. 16. Nenhum valor é calculado aqui: os da hora são o exemplo do ministério.
import type { GuiaSite } from "../data/tipos";

const D = "2026-12-31";
const EC = "https://www.planalto.gov.br/ccivil_03/constituicao/Emendas/Emc/emc141.htm";
// esta página traz o texto de antes (riscado) e o de agora; a compilada só traz o de agora
const CF = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm";
const CLT = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm";
const D13173 = "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13173.htm";
const P2041 = "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/Portaria2041de19denovembrode2026compiladaem11.12.26.pdf";
const P2141 = "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/PortariaMTE2.141de2026consolidadaem14.12.26.pdf";
const MTE = "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fim-da-escala-6-x-1/escala-5x2";
const STF = "https://noticias.stf.jus.br/postsnoticias/stf-tem-maioria-para-manter-inicio-da-jornada-5x2-nesta-quarta-feira-16/";
// página do processo; a certidão está em "Peças"
const ADI = "https://portal.stf.jus.br/processos/detalhe.asp?incidente=7740896";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const EMENDA = (art: string) => P(`Emenda Constitucional 141/2026, ${art}`, EC);
const CONST = (art: string) => P(`Constituição, art. 7º, ${art}, na redação da Emenda Constitucional 141/2026`, CF);
const PORTARIA = (art: string) => P(`Portaria MTE 2.041/2026, ${art}`, P2041);
const PERGUNTA = (n: string) => P(`Ministério do Trabalho, perguntas e respostas sobre a escala 5x2, ${n}`, MTE);
const DENUNCIA = { nome: "gov.br, Realizar Denúncia Trabalhista", url: "https://www.gov.br/pt-br/servicos/realizar-denuncia-trabalhista" };

export const guia: GuiaSite = {
  slug: "fim-da-escala-6x1-o-que-muda",
  ordem: 60,
  categoria: "trabalho-e-renda",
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
        {
          titulo: "Repouso semanal de 2 dias, um de preferência no domingo",
          texto: "Antes, a Constituição garantia um repouso semanal remunerado, de preferência no domingo. Agora são 2 dias de repouso semanal remunerado, um deles de preferência no domingo.",
          tipoPrazo: "sem_prazo",
          fonte: CONST("XV"),
        },
        {
          titulo: "Cada folga tem 24 horas, juntas ou separadas",
          texto: "As 2 folgas são dadas em cada semana de trabalho, cada uma com 24 horas seguidas. Podem ser em dias seguidos ou separados. O intervalo mínimo entre um dia de trabalho e outro continua, além das folgas. Quem define os dias é a empresa, dentro da convenção, do acordo coletivo e da regra do domingo.",
          tipoPrazo: "sem_prazo",
          fonte: P("Portaria MTE 2.041/2026, art. 4º, caput e §§ 1º e 2º, e Ministério do Trabalho, pergunta 6", P2041),
        },
        {
          titulo: "Jornada de até 8 horas por dia e 40 por semana",
          texto: "O limite da jornada normal passou de 8 horas por dia e 44 por semana para 8 horas por dia e 40 por semana. A compensação de horários e a redução da jornada por acordo ou convenção coletiva continuam permitidas. As 40 horas chegam em etapas.",
          tipoPrazo: "sem_prazo",
          fonte: CONST("XIII"),
        },
        {
          titulo: "O salário não pode diminuir, nem o piso",
          texto: "A jornada menor e os 2 dias de repouso valem pros contratos de trabalho que já existiam e entram sem qualquer redução de salário. A regra vale também pro piso salarial da categoria.",
          tipoPrazo: "sem_prazo",
          fonte: EMENDA("art. 2º e parágrafo único"),
        },
        {
          titulo: "Quem já trabalha até 40 horas não tem a jornada reduzida",
          texto: "Quem já trabalha 40 horas por semana ou menos continua com o mesmo total de horas na semana: a emenda não manda reduzir na proporção. Os 2 dias de repouso valem pra essa pessoa também.",
          tipoPrazo: "sem_prazo",
          fonte: EMENDA("art. 4º, e Constituição, art. 7º, XV"),
        },
        {
          titulo: "Empregada doméstica também tem as 2 folgas",
          texto: "Empregada doméstica, babá e cuidadora têm as 2 folgas e o limite de horas nas mesmas datas. A Constituição já estendia aos domésticos as regras de jornada e de repouso semanal.",
          tipoPrazo: "sem_prazo",
          fonte: P("Constituição, art. 7º, § 1º, na redação da Emenda Constitucional 141/2026, e Ministério do Trabalho, perguntas 4 e 29", CF),
        },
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
        {
          titulo: "Desde 16/10/2026: a regra do salário",
          texto: "A emenda foi publicada no Diário Oficial de 16/10/2026, em edição extra. Desde então, o salário não pode ser reduzido por causa da mudança. O repouso de 2 dias e o corte das horas vieram depois.",
          tipoPrazo: "legal",
          prazo: "desde 16/10/2026",
          fonte: EMENDA("arts. 2º e 10, II"),
        },
        {
          titulo: "De 16/12/2026 a 15/12/2027: 2 folgas e até 42 horas",
          texto: "Nesse período, o repouso é de 2 dias por semana e a jornada normal não passa de 42 horas por semana.",
          tipoPrazo: "regulamento",
          prazo: "desde 16/12/2026",
          fonte: PORTARIA("art. 16, I"),
        },
        {
          titulo: "A partir de 16/12/2027: até 40 horas",
          texto: "A jornada normal não passa de 40 horas por semana, com os mesmos 2 dias de repouso.",
          tipoPrazo: "regulamento",
          prazo: "a partir de 16/12/2027",
          fonte: PORTARIA("art. 16, II"),
        },
        {
          titulo: "O STF manteve o começo em 16/12/2026",
          texto: "O Supremo decidiu, por maioria, manter a data. Pela decisão, sem acordo coletivo as 40 horas não chegam antes da data delas: até lá, o limite é de 42 por semana. Quem já trabalhava menos de 42 horas não ganha direito a um corte proporcional.",
          tipoPrazo: "sem_prazo",
          fonte: P("STF, notícia de 15/12/2026 (ADIs 8.041, 8.042, 8.051 e 8.052)", STF),
        },
        {
          titulo: "Convenção ou acordo coletivo contrário perde efeito",
          texto: "Desde 16/12/2026, ficam sem efeito as cláusulas de convenção e de acordo coletivo que contrariam o limite de horas e os 2 dias de repouso. As outras cláusulas e as mais favoráveis ao trabalhador continuam valendo, e a compensação de folgas permitida também.",
          tipoPrazo: "regulamento",
          prazo: "desde 16/12/2026",
          fonte: PORTARIA("art. 13, caput e §§ 1º e 2º"),
        },
        {
          titulo: "90 dias pra renegociar benefícios combinados",
          texto: "Pela decisão do STF, empresas e sindicatos têm 90 dias, contados de 16/12/2026, pra renegociar benefícios e outras contrapartidas dos acordos. Esse prazo não adia as 2 folgas nem o limite de 42 horas. Sem negociação nova, o que foi combinado vale até o fim do acordo, e a empresa não muda sozinha.",
          tipoPrazo: "sem_prazo",
          fonte: PERGUNTA("pergunta 84"),
        },
      ],
    },
    {
      id: "horas",
      curto: "Horas e extras",
      nome: "Horas por dia e hora extra",
      resumo: "8h24 por dia na fase de 42 horas",
      titulo: "Quantas horas por dia e quanto vale a hora",
      passos: [
        {
          titulo: "42 horas semanais em 5 dias: 8h24 por dia",
          texto: "Pela decisão do STF, até 15/12/2027 a empresa pode dividir as 42 horas em 5 dias de 8 horas e 24 minutos, se acordo ou convenção coletiva não prevê outra divisão. Os 24 minutos não são pagos como hora extra. Pra dividir de um jeito desigual, precisa de negociação coletiva. Atividade insalubre e contrato de aprendiz têm regra própria.",
          tipoPrazo: "sem_prazo",
          fonte: PERGUNTA("perguntas 15, 31 e 83"),
        },
        {
          titulo: "A hora vale mais, com o mesmo salário do mês",
          texto: "O salário do mês é dividido por 210 na fase de 42 horas e por 200 na de 40; jornada menor ou especial tem o próprio número. Por isso a hora extra e o adicional noturno sobem, e o salário fica igual. Se a convenção, o acordo, o contrato ou a empresa já usa um número menor, ele continua. O exemplo é do Ministério do Trabalho, pra um salário de R$ 3.000 por mês:",
          tabela: {
            colunas: ["Jornada da semana", "Hora normal e hora extra de 50%"],
            linhas: [
              ["44 horas, até 15/12/2026", "R$ 13,64 a hora, R$ 20,45 a extra"],
              ["42 horas, até 15/12/2027", "R$ 14,29 a hora, R$ 21,43 a extra"],
              ["40 horas, depois disso", "R$ 15,00 a hora, R$ 22,50 a extra"],
            ],
          },
          tipoPrazo: "sem_prazo",
          fonte: P("Portaria MTE 2.041/2026, art. 10, e Ministério do Trabalho, pergunta 22", P2041),
        },
        {
          titulo: "Quem ganha por hora, dia, tarefa ou peça",
          texto: "O valor da hora, do dia, da tarefa ou da peça é ajustado pra manter a remuneração do mês. A conta usa a média dos 12 meses antes de 16/12/2026, ou do tempo de contrato, se ele for menor.",
          tipoPrazo: "sem_prazo",
          fonte: PORTARIA("art. 10, §§ 4º e 5º"),
        },
        {
          titulo: "Banco de horas de antes da mudança",
          texto: "As horas acumuladas até 15/12/2026 são compensadas ou pagas pelo que diz o acordo que criou o banco. As trabalhadas a partir de 16/12/2026 seguem os limites novos.",
          tipoPrazo: "sem_prazo",
          fonte: PORTARIA("art. 13, § 5º"),
        },
        {
          titulo: "Falta sem justificativa desconta 1 repouso, não 2",
          texto: "Quem falta sem motivo justificado continua com as 2 folgas, mas pode perder, além do dia da falta, a remuneração do repouso daquela semana. É um valor só, não dois.",
          tipoPrazo: "sem_prazo",
          fonte: P("Portaria MTE 2.041/2026, art. 12, e Ministério do Trabalho, pergunta 23", P2041),
        },
      ],
    },
    {
      id: "excecoes",
      curto: "Exceções",
      nome: "Domingo, 12x36 e exceções",
      resumo: "Comércio, plantão, compensação e salário alto",
      titulo: "Domingo, plantão 12x36 e as exceções",
      passos: [
        {
          titulo: "Domingo no comércio e nas outras áreas: quando é a folga",
          texto: "Quando há trabalho no domingo, a empresa organiza uma escala de revezamento por mês, menos nos elencos de teatro e parecidos. A frequência muda com a atividade:",
          tabela: {
            colunas: ["Quem", "Folga no domingo"],
            linhas: [
              ["Comércio em geral", "Pelo menos 1 vez a cada 3 semanas"],
              ["Outras atividades", "De preferência, pelo menos 1 vez a cada 4 semanas"],
              ["Mulheres, em qualquer área", "Revezamento a cada 15 dias, que favoreça a folga no domingo"],
            ],
          },
          tipoPrazo: "sem_prazo",
          fonte: PORTARIA("art. 5º, §§ 2º a 5º"),
        },
        {
          titulo: "Trabalho no dia da folga",
          texto: "Só vale nas atividades em que a lei permite trabalhar nesse dia. A empresa tem de dar outra folga na mesma semana. Se não der, paga o dia em dobro, e isso não substitui a folga.",
          tipoPrazo: "sem_prazo",
          fonte: P("Portaria MTE 2.041/2026, art. 5º, caput e § 6º, e Ministério do Trabalho, pergunta 10", P2041),
        },
        {
          titulo: "Compensação de folga: em regra, só por acordo ou convenção",
          texto: "Pela Constituição, acordo ou convenção coletiva pode, como exceção, deixar semanas com 1 folga só, se o mês fechar a média de 2 por semana. Pela regra do ministério, são pelo menos 8 folgas num mês de 28 dias e 9 nos outros, e ninguém passa de 6 dias seguidos de trabalho sem folga. Quem trabalha por ciclo longe de casa tem regra própria, mais abaixo. O STF manteve, sem acordo novo, a compensação que já estava em lei ou regulamento e combina com a emenda, como na plataforma de petróleo e na aviação comercial.",
          tipoPrazo: "sem_prazo",
          fonte: P("Portaria MTE 2.041/2026, art. 4º, §§ 3º, 4º e 6º, Constituição, art. 7º, § 2º, e STF, certidão da ADI 8.041, item V, e notícia de 15/12/2026", P2041),
        },
        {
          titulo: "A escala 12x36 continua",
          texto: "A média do mês não pode passar do limite da semana, de 42 horas agora e de 40 depois. O que passa é compensado, se acordo ou convenção coletiva prevê, ou pago como hora extra. No emprego doméstico, a 12x36 continua podendo ser combinada por acordo individual escrito.",
          tipoPrazo: "sem_prazo",
          fonte: P("Decreto 13.173/2026, art. 3º, e Ministério do Trabalho, pergunta 17", D13173),
        },
        {
          titulo: "Mais de 7 dias longe de casa: folga depois do ciclo",
          texto: "Quem passa mais de 7 dias seguidos fora por causa do trabalho pode ter folga adiada pro fim do ciclo. Precisa de acordo ou convenção coletiva, e o que já existe serve, se já autoriza adiar a folga e respeita as novas regras. Pro petroleiro, vale no mar ou em local de difícil acesso. Na mineração, em local remoto, com alojamento da empresa. Quantas folgas podem ser adiadas:",
          tabela: {
            colunas: ["Trabalho", "Folgas que podem ser adiadas"],
            linhas: [
              ["Petroleiro, aquaviário, aeronauta e mineração", "Até o número que o acordo fixar, dentro da lei da profissão"],
              ["Motorista de longa distância", "Só a 2ª folga da semana"],
              ["Outros trabalhadores em alojamento", "Só 1 das 2 folgas"],
            ],
          },
          tipoPrazo: "sem_prazo",
          fonte: P("Portaria MTE 2.141/2026, arts. 4º a 7º, e Ministério do Trabalho, perguntas 46, 50, 53 e 75", P2141),
        },
        {
          titulo: "Outras categorias: acordo nos primeiros 180 dias",
          texto: "Nos 180 dias depois que a emenda entrou em vigor, acordo ou convenção coletiva pode levar a regra do ciclo a outras categorias, quando a atividade, por um tempo, não deixa dar as 2 folgas na mesma semana. Esse prazo não adia o fim da escala 6x1: as 2 folgas valem desde 16/12/2026.",
          tipoPrazo: "sem_prazo",
          fonte: P("Portaria MTE 2.141/2026, art. 6º-A, e Ministério do Trabalho, perguntas 77 e 78", P2141),
        },
        {
          titulo: "Diploma e salário alto: sem controle de jornada, com as 2 folgas",
          texto: "Pra quem tem diploma de nível superior e ganha por mês pelo menos 2,5 vezes o teto dos benefícios do INSS (cerca de R$ 21,2 mil em 2026, segundo o Ministério do Trabalho), as regras de duração e controle de jornada não se aplicam, a não ser que a empresa queira ou que acordo ou convenção coletiva preveja. As 2 folgas continuam. A exceção não vale pra empregado público, salvo o de estatal que concorre com empresas privadas, pela decisão do STF.",
          tipoPrazo: "sem_prazo",
          fonte: P("Emenda Constitucional 141/2026, art. 8º, e Ministério do Trabalho, pergunta 27", EC),
        },
        {
          titulo: "MEI e pequenas empresas: as mesmas datas, por enquanto",
          texto: "A emenda deixa uma lei complementar criar medidas de transição pra quem emprega como MEI, microempresa ou empresa de pequeno porte, desde que os empregos sejam mantidos. Enquanto essa lei não existe, as datas são as mesmas pra todos.",
          tipoPrazo: "sem_prazo",
          fonte: P("Emenda Constitucional 141/2026, art. 5º, e Ministério do Trabalho, pergunta 26", EC),
        },
        {
          titulo: "Empresa contratada pelo poder público",
          texto: "Nos contratos do poder público que já valiam em 16/10/2026 e empregam mão de obra direta, a jornada menor começa quando o contrato é ajustado. A emenda dava até 1 ano pra isso, e o STF baixou o prazo máximo pra 180 dias, contados da publicação dela. Pela emenda, se o ajuste não sair, a jornada menor passa a valer no fim do prazo. Contrato ajustado nos 2 primeiros meses segue as datas gerais. O adiamento é só das horas: as 2 folgas valem desde 16/12/2026.",
          tipoPrazo: "sem_prazo",
          fonte: P("Emenda Constitucional 141/2026, art. 9º, e STF, certidão da ADI 8.041, item VIII", ADI),
        },
      ],
    },
    {
      id: "cobrar",
      curto: "Se não cumprir",
      nome: "Se a empresa não cumprir",
      resumo: "Fiscalização, denúncia e prazo pra cobrar",
      titulo: "Se a empresa não der as folgas",
      passos: [
        {
          titulo: "Nos primeiros 90 dias, o fiscal orienta antes de multar",
          texto: "São 90 dias pra cada mudança: contados de 16/12/2026 nas 2 folgas e nas 42 horas, e de 16/12/2027 nas 40 horas. Em contrato com o poder público, os 90 dias das horas contam de quando a jornada menor começa. Não vale pra falta de registro, fraude ou empresa que atrapalha a fiscalização. E não tira o direito de ninguém: folgas e horas devidas desde 16/12/2026 podem ser cobradas.",
          tipoPrazo: "sem_prazo",
          fonte: P("Portaria MTE 2.041/2026, art. 17, e Ministério do Trabalho, pergunta 37", P2041),
        },
        {
          titulo: "Onde reclamar",
          texto: "O Ministério do Trabalho lista 4 caminhos: o setor de recursos humanos da empresa, o sindicato da categoria, a denúncia ao ministério e a Justiça do Trabalho.",
          tipoPrazo: "sem_prazo",
          onde: DENUNCIA,
          fonte: PERGUNTA("pergunta 38"),
        },
        {
          titulo: "Prazo pra cobrar na Justiça",
          texto: "A ação pode cobrar os últimos 5 anos e precisa começar até 2 anos depois do fim do contrato.",
          prazo: "até 2 anos após o fim",
          tipoPrazo: "legal",
          fonte: P("CLT, art. 11", CLT),
        },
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
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, a carteira de trabalho, os holerites e outros documentos do trabalho, e avisa o que vence.",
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

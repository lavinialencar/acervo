// SPDX-License-Identifier: CC-BY-SA-4.0
// Conteúdo curado pelo Acervo. Guia só do site: o app ainda não tem guia de serviço militar, então todo passo é
// inline. Os fatos vêm de docs/pesquisa/guia-alistamento-militar.md (consulta de 29/11/2026): Lei 4.375/1964,
// Decreto 57.654/1966 e Decreto 12.154/2024 lidos no Planalto (pelo WebFetch, com citação literal, conferida na
// cópia local; o art. 175 do decreto foi lido na redação do Decreto 627/1992); páginas do gov.br, do Ministério da
// Defesa e do site de alistamento do Exército lidas direto. Multa e taxa (reconferência de 03/12/2026): as normas
// escrevem a multa em UFIR; o único valor oficial em reais achado é R$ 6,38, que o Ministério da Defesa dá pro
// 2º trimestre de 2025 (Perguntas frequentes, item 20) e que a carta de serviço do SMO repete pra taxa, sem trimestre.
// Nenhuma página do Exército, do Ministério ou do gov.br mostrava o valor de 2026: o guia dá o número com o
// trimestre e não calcula a correção.
import type { GuiaSite } from "../data/tipos";

const D = "2026-11-29";
const P = (nome: string, url: string) => ({ nome, url, consultadoEm: D, status: "lido" as const });
const LSM = (art: string) => P(`Lei 4.375/1964 (Lei do Serviço Militar), ${art}`, "https://www.planalto.gov.br/ccivil_03/leis/l4375.htm");
const RLSM = (art: string) => P(`Decreto 57.654/1966 (regulamento da Lei do Serviço Militar), ${art}`, "https://www.planalto.gov.br/ccivil_03/decreto/d57654.htm");
const SMIF = (art: string) => P(`Decreto 12.154/2024, ${art}`, "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d12154.htm");
const GOV = P("gov.br, Alistar-se no Serviço Militar Obrigatório (Ministério da Defesa)", "https://www.gov.br/pt-br/servicos/alistar-se-no-servico-militar-obrigatorio");
const FAQ = (n: string) => P(`Exército, Alistamento Militar Online, Perguntas Frequentes (${n})`, "https://alistamento.eb.mil.br/help/faq");
const EXTERIOR = P("gov.br, Alistar-se no serviço militar no exterior (Itamaraty)", "https://www.gov.br/pt-br/servicos/alistar-se-no-servico-militar-no-exterior");
const CARTA_SMIF = P("Ministério da Defesa, carta de serviço do Serviço Militar Inicial Feminino (SMIF)", "https://www.gov.br/defesa/pt-br/carta-de-servico/servico-militar-inicial-feminino-smif-voluntario");
// Reconferência da multa e da taxa em 03/12/2026.
const D2 = "2026-12-03";
const MD_FAQ = { nome: "Ministério da Defesa, Perguntas frequentes sobre o Serviço Militar (20)", url: "https://www.gov.br/defesa/pt-br/assuntos/servico-militar/perguntas-frequentes-servico-militar", consultadoEm: D2, status: "lido" as const };
const CARTA_SMO = { nome: "Ministério da Defesa, carta de serviço do Serviço Militar Obrigatório (custo da etapa 3)", url: "https://www.gov.br/defesa/pt-br/carta-de-servico/servico-militar-obrigatorio-smo", consultadoEm: D2, status: "lido" as const };
const SITE = { nome: "Alistamento Militar Online, do Exército (entra com a conta gov.br)", url: "https://alistamento.eb.mil.br/" };
const JSM = { nome: "Junta de Serviço Militar da sua cidade (lista no site do alistamento)", url: "https://alistamento.eb.mil.br/servico/jsm" };
const CONSULADO = { nome: "Repartição consular do Brasil no país onde você mora" };

export const guia: GuiaSite = {
  slug: "alistamento-militar-prazo",
  ordem: 52,
  categoria: "documentos-e-golpe",
  pergunta: "Alistamento militar: prazo, como fazer online e quem perdeu o prazo",
  tituloSeo: "Alistamento militar: prazo, valor da multa e como fazer",
  descricao: "Quem perdeu o prazo se alista na Junta e paga multa: R$ 6,38 no último valor oficial. O prazo normal vai de 1º de janeiro a 30 de junho do ano dos 18.",
  resumo: "Todo homem se alista no ano em que faz 18 anos, de 1º de janeiro a 30 de junho, pelo site do Exército ou na Junta de Serviço Militar. Quem perde o prazo continua obrigado: se alista na Junta e paga multa. Pra mulher, o alistamento é voluntário.",
  publicadoEm: "2026-11-29",
  conferidoEm: "2026-11-29",
  desenho: "documento",
  tema: "documentos",
  linha: {
    titulo: "No ano em que você faz 18 anos",
    resumo: "No ano em que você faz 18",
    nota: "Os prazos do alistamento não contam de uma data sua: valem pro ano em que você faz 18 anos, por isso aparecem sem data calculada. O fim da obrigação também conta pelo ano, o dos 45 anos. Nada sai do seu aparelho.",
    marcos: [
      { quando: "1º de janeiro", titulo: "Abre o alistamento do ano em que você faz 18", tipoPrazo: "legal", ancora: "quem" },
      { quando: "30 de junho", titulo: "Fim do prazo do alistamento sem multa", tipoPrazo: "regulamento", ancora: "quem" },
      { quando: "depois de 30/6", titulo: "Alistamento só na Junta, com multa", tipoPrazo: "regulamento", ancora: "perdeu" },
      { quando: "31/12 dos 45 anos", titulo: "Fim da obrigação com o serviço militar", tipoPrazo: "legal", ancora: "perdeu" },
    ],
  },
  secoes: [
    {
      id: "quem",
      curto: "Quem e até quando",
      nome: "Até quando me alistar",
      resumo: "1º de janeiro a 30 de junho",
      titulo: "Quem se alista e até quando",
      intro: "A regra está na Lei do Serviço Militar, de 1964, e no regulamento dela, de 1966. O alistamento é obrigatório pra homem e voluntário pra mulher.",
      passos: [
        {
          titulo: "Homem se alista no ano em que faz 18 anos",
          texto: "Todo brasileiro do sexo masculino tem de se apresentar pro alistamento no ano em que completa 18 anos, sem precisar de edital, aviso ou notificação. A obrigação com o serviço militar começa em 1º de janeiro desse ano e vai até 31 de dezembro do ano em que ele faz 45.",
          prazo: "no ano dos 18",
          tipoPrazo: "legal",
          fonte: LSM("arts. 2º, 5º e 13, parágrafo único"),
        },
        {
          titulo: "O prazo: de 1º de janeiro a 30 de junho",
          texto: "O regulamento manda fazer o alistamento nos primeiros seis meses do ano em que a pessoa faz 18 anos. O gov.br escreve o período como de 1º de janeiro a 30 de junho. Quem faz 18 anos em 2027 se alista entre 1º de janeiro e 30 de junho de 2027: o site do Exército avisa que o alistamento abre em 01/01/2027.",
          prazo: "1º/1 a 30/6",
          tipoPrazo: "regulamento",
          onde: SITE,
          fonte: { ...RLSM("art. 41, § 1º"), nome: "Decreto 57.654/1966, art. 41, § 1º; gov.br, Alistar-se no Serviço Militar Obrigatório; site Alistamento Militar Online, do Exército" },
        },
        {
          titulo: "Dentro do prazo, o alistamento é de graça",
          texto: "O Exército diz que o alistamento feito de janeiro a junho do ano dos 18 anos é gratuito. Pela lei, o Certificado de Alistamento Militar também é entregue de graça.",
          tipoPrazo: "sem_prazo",
          fonte: { ...FAQ("5"), nome: "Exército, Perguntas Frequentes (5), e Lei 4.375/1964, art. 37" },
        },
        {
          titulo: "Naturalizado: 30 dias depois do certificado",
          texto: "Quem se tornou brasileiro por naturalização ou por opção se alista em até 30 dias, contados de quando recebeu o certificado de naturalização ou assinou o termo de opção.",
          prazo: "30 dias",
          tipoPrazo: "regulamento",
          fonte: RLSM("art. 41, § 1º"),
        },
        {
          titulo: "Pessoa com deficiência também se alista",
          texto: "O Exército diz que o alistamento é obrigatório pra todo brasileiro do sexo masculino, inclusive com deficiência. Quem tem deficiência visível pode, depois de alistado, pedir na Junta de Serviço Militar o Certificado de Isenção, com parecer médico. Quem é absolutamente incapaz pode ser representado pelo tutor ou pelo curador.",
          tipoPrazo: "regulamento",
          onde: JSM,
          fonte: FAQ("16, 17 e 18"),
        },
      ],
    },
    {
      id: "como",
      curto: "Como fazer",
      nome: "Alistamento online",
      resumo: "Site do Exército ou Junta",
      titulo: "Como fazer o alistamento online ou na Junta",
      passos: [
        {
          titulo: "Online, no site do Exército, com a conta gov.br",
          texto: "O alistamento online é feito no site alistamento.eb.mil.br, entrando com a conta gov.br, de nível bronze, prata ou ouro. No site, você preenche o formulário e informa o CPF, que serve pra conferir os seus dados.",
          tipoPrazo: "regulamento",
          onde: SITE,
          fonte: { ...GOV, nome: "gov.br, Alistar-se no Serviço Militar Obrigatório, e Ministério da Defesa, página Serviço Militar Obrigatório" },
        },
        {
          titulo: "Sem CPF, só na Junta",
          texto: "Quem não tem CPF não consegue se alistar pela internet e vai à Junta de Serviço Militar. A Junta é um posto da prefeitura onde se faz o alistamento presencial, se recebe o documento militar e se regulariza a situação.",
          tipoPrazo: "regulamento",
          onde: JSM,
          fonte: FAQ("2 e 7"),
        },
        {
          titulo: "Na Junta: certidão de nascimento e comprovante de endereço",
          texto: "No alistamento presencial, você leva a certidão de nascimento (ou a prova de naturalização ou do termo de opção), o comprovante de residência ou uma declaração assinada e um documento oficial com foto, como a carteira de identidade ou a de trabalho. O atendimento é na hora.",
          tipoPrazo: "regulamento",
          onde: JSM,
          documentos: [
            "Certidão de nascimento; naturalizado ou por opção: prova de naturalização ou certidão do termo de opção",
            "Comprovante de residência, ou declaração assinada",
            "Documento oficial com foto, como carteira de identidade ou carteira de trabalho",
          ],
          fonte: GOV,
        },
        {
          titulo: "Mora fora do Brasil: no consulado",
          texto: "Quem mora no exterior se alista na repartição consular do Brasil, no primeiro semestre do ano em que faz 18 anos, e recebe ali o Certificado de Alistamento Militar. O atendimento é presencial, alguns postos pedem agendamento, e o serviço é de graça.",
          tipoPrazo: "regulamento",
          onde: CONSULADO,
          documentos: [
            "Foto 3x4 de frente, sem retoque",
            "Formulário de alistamento do posto consular",
            "Passaporte ou identidade brasileira, original e cópia",
            "Certidão de nascimento ou de casamento brasileira, original e cópia",
            "Certificado de naturalização, se for o caso",
            "Comprovante de residência na área do posto consular",
          ],
          fonte: EXTERIOR,
        },
        {
          titulo: "Depois do alistamento: acompanhar no site",
          texto: "Depois de alistado, a situação aparece no site do alistamento: lá você vê se foi dispensado ou chamado pra seleção. A seleção geral tem exames médicos e físicos, testes e entrevista. O Ministério da Defesa diz que ela ocorre, normalmente, de fevereiro a novembro, e a data de cada um aparece no site.",
          tipoPrazo: "sem_prazo",
          onde: SITE,
          fonte: { ...GOV, nome: "gov.br, Alistar-se no Serviço Militar Obrigatório (etapa Seleção Geral), e Ministério da Defesa, página Serviço Militar Obrigatório" },
        },
        {
          titulo: "Faculdade de saúde, arrimo de família e mudança de cidade",
          texto: "Quem cursa medicina, odontologia, veterinária ou farmácia pode pedir o adiamento até o fim do curso. Quem é o único sustento da família (arrimo) pode ser dispensado, levando à Junta provas como certidão de nascimento dos filhos, certidão de casamento e comprovante de renda. Quem mudou de cidade atualiza o endereço na Junta mais próxima, com comprovante da residência atual e documento de identidade.",
          tipoPrazo: "regulamento",
          onde: JSM,
          fonte: { ...GOV, nome: "gov.br, Alistar-se no Serviço Militar Obrigatório, e Exército, Perguntas Frequentes (20, e Dispensa, 1)" },
        },
      ],
    },
    {
      id: "perdeu",
      curto: "Perdi o prazo",
      resumo: "Multa e alistamento na Junta",
      titulo: "Perdi o prazo do alistamento",
      intro: "Perder o prazo não tira a obrigação. O alistamento continua possível, mas só na Junta e com multa.",
      passos: [
        {
          titulo: "Depois de 30 de junho, só na Junta e com multa",
          texto: "Passado o período, o alistamento só é feito presencialmente, na Junta de Serviço Militar mais próxima da sua casa. Quem não se apresentou no prazo paga a multa mínima e é alistado pela Junta a que for, por qualquer motivo.",
          tipoPrazo: "regulamento",
          onde: JSM,
          fonte: { ...RLSM("art. 41, § 5º"), nome: "Decreto 57.654/1966, art. 41, § 5º; gov.br, Alistar-se no Serviço Militar Obrigatório; Exército, Perguntas Frequentes (8)" },
        },
        {
          titulo: "Quanto é a multa: R$ 6,38 no último valor oficial",
          texto: "A lei cobra a multa mínima de quem não se alista no prazo, e o regulamento fixa essa multa em 1,3 UFIR. Em reais, o último valor publicado pelo Ministério da Defesa é R$ 6,38, do 2º trimestre de 2025. A multa é corrigida a cada três meses pela inflação (IPCA-e), e em 03/12/2026 nenhuma página do Exército, do Ministério ou do gov.br mostrava o valor de 2026. O valor do trimestre é o que a Junta cobra na hora de pagar: pelas normas das Juntas, de 2019, é ela que gera a guia no sistema do Exército. Dá pra pagar por Pix, cartão de crédito ou boleto (GRU) do Banco do Brasil. A gente não calcula a correção.",
          tipoPrazo: "sem_prazo",
          onde: JSM,
          fonte: { ...MD_FAQ, nome: "Ministério da Defesa, Perguntas frequentes (20); Lei 4.375/1964, art. 46, a; Decreto 57.654/1966, art. 175 (redação do Decreto 627/1992); Exército, Perguntas Frequentes (8 e 9); Normas Técnicas das Juntas de Serviço Militar (Portaria 326-DGP/2019), art. 49, II" },
        },
        {
          titulo: "Quem não pode pagar fica isento",
          texto: "A lei isenta de multa e de taxa quem provar que não pode pagar. O regulamento pede um atestado de pobreza, dado pelo serviço oficial de assistência social, onde houver, ou pela autoridade policial, sem custo.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LSM("art. 53, parágrafo único"), nome: "Lei 4.375/1964, art. 53, parágrafo único, e Decreto 57.654/1966, art. 225" },
        },
        {
          titulo: "Recurso contra a multa em 15 dias",
          texto: "Dá pra recorrer da multa à autoridade militar acima de quem aplicou, em até 15 dias de quando você soube dela. A lei exige depositar antes o valor da multa, que é devolvido se for o caso.",
          prazo: "15 dias",
          tipoPrazo: "legal",
          fonte: LSM("art. 54, § 1º"),
        },
        {
          titulo: "Dá pra se alistar até o ano dos 45 anos",
          texto: "O Exército diz que quem não se alistou pode se alistar até 31 de dezembro do ano em que faz 45 anos, e que fica em débito com o serviço militar enquanto não se regulariza. É o mesmo limite da obrigação na lei.",
          prazo: "até os 45 anos",
          tipoPrazo: "legal",
          onde: JSM,
          fonte: { ...FAQ("11"), nome: "Exército, Perguntas Frequentes (11), e Lei 4.375/1964, art. 5º" },
        },
        {
          titulo: "Faltou à seleção: refratário, com multa",
          texto: "Quem se alista e não vai à seleção da sua turma, ou sai antes de terminar, é considerado refratário e também paga a multa mínima. Se faltar de novo, a multa passa a cinco vezes a mínima, a cada vez.",
          tipoPrazo: "sem_prazo",
          fonte: LSM("arts. 24, 46, b, e 48"),
        },
        {
          titulo: "Chamado pro quartel e não foi: insubmisso",
          texto: "Quem é selecionado e designado pra servir e não se apresenta no quartel no prazo marcado é declarado insubmisso. O gov.br cita o Código Penal Militar nesse caso. O servidor público insubmisso fica suspenso do cargo e sem salário até regularizar a situação.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LSM("arts. 25 e 52"), nome: "Lei 4.375/1964, arts. 25 e 52, e gov.br, Alistar-se no Serviço Militar Obrigatório (etapa Incorporação)" },
        },
      ],
    },
    {
      id: "documento",
      curto: "Certificado",
      nome: "Certificado e 2ª via",
      resumo: "CAM, dispensa e reservista",
      titulo: "O documento militar: alistamento, dispensa e reservista",
      passos: [
        {
          titulo: "No alistamento: o Certificado de Alistamento Militar (CAM)",
          texto: "Ao se alistar, você recebe na hora, de graça, o Certificado de Alistamento Militar (CAM). Ele só prova a situação dentro da validade marcada nele. A validade vai até 1º de dezembro do ano anterior ao da incorporação da sua turma e é prorrogada enquanto você segue em dia: até servir, até receber o certificado de dispensa ou de isenção, ou enquanto a incorporação estiver adiada.",
          tipoPrazo: "regulamento",
          fonte: { ...RLSM("art. 42"), nome: "Decreto 57.654/1966, art. 42, e Lei 4.375/1964, arts. 37 e 75, a" },
        },
        {
          titulo: "Dispensado: taxa, juramento à Bandeira e certificado de dispensa",
          texto: "Quem é dispensado paga a taxa militar, faz o juramento à Bandeira numa Junta e recebe o Certificado de Dispensa de Incorporação, ficando quite com o serviço militar inicial. A taxa é paga por Pix, cartão ou boleto (GRU), no site do alistamento, em Emita seu certificado. Quem paga por boleto comprova na Junta; por Pix ou cartão, a comprovação é automática. A Junta marca a data da entrega.",
          tipoPrazo: "regulamento",
          onde: JSM,
          fonte: { ...GOV, nome: "gov.br, Alistar-se no Serviço Militar Obrigatório (etapa Jurar à Bandeira); Exército, Perguntas Frequentes (Dispensa, 3 a 7); Lei 4.375/1964, arts. 36 e 40" },
        },
        {
          titulo: "A taxa da dispensa: R$ 6,38, reajustada a cada trimestre",
          texto: "Pela lei, a taxa militar tem o valor da multa mínima e não é cobrada de quem prova que não pode pagar. A carta de serviço do Ministério da Defesa, publicada em 30/06/2026, põe a taxa em R$ 6,38 e diz que ela é reajustada a cada trimestre, sem dizer de qual trimestre é esse número. É o mesmo valor da multa do 2º trimestre de 2025. Ela é paga no site do alistamento, em Emita seu certificado, ou na Junta.",
          tipoPrazo: "sem_prazo",
          fonte: { ...CARTA_SMO, nome: "Ministério da Defesa, carta de serviço do Serviço Militar Obrigatório (etapa 3 e custo); Lei 4.375/1964, art. 69; gov.br, Alistar-se no Serviço Militar Obrigatório (custos)" },
        },
        {
          titulo: "Dispensado antes da seleção",
          texto: "O Exército explica que a dispensa antes da seleção acontece quando há muito mais alistados que vagas na região, ou quando a pessoa mora em município que não manda gente pro serviço militar (município não tributário). O alistamento é feito uma vez só: quem foi dispensado está quite com o serviço militar inicial.",
          tipoPrazo: "regulamento",
          fonte: FAQ("Dispensa, 4 e 5"),
        },
        {
          titulo: "Serviu: Certificado de Reservista",
          texto: "Quem presta o serviço militar recebe o Certificado de Reservista, de graça, no próprio quartel onde serviu. Quem é isento recebe o Certificado de Isenção, também de graça.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LSM("arts. 38 e 39"), nome: "Lei 4.375/1964, arts. 38 e 39, e gov.br, Alistar-se no Serviço Militar Obrigatório (etapa Incorporação)" },
        },
        {
          titulo: "Segunda via do certificado",
          texto: "A segunda via do certificado militar sai pelo site do alistamento, em Já me alistei e depois Certificados Militares, ou em qualquer Junta de Serviço Militar.",
          tipoPrazo: "regulamento",
          onde: SITE,
          fonte: { ...CARTA_SMIF, nome: "Ministério da Defesa, carta de serviço do SMIF, e gov.br, Alistar-se no Serviço Militar Obrigatório (etapa Incorporação)" },
        },
        {
          titulo: "Multa não paga: o certificado fica retido",
          texto: "Ninguém pode reter certificado militar, a não ser por suspeita de fraude ou quando há multa não paga. Nesse caso, o órgão militar segura o certificado até o pagamento.",
          tipoPrazo: "sem_prazo",
          fonte: LSM("arts. 42 e 55"),
        },
      ],
    },
    {
      id: "exigido",
      curto: "Quando pedem",
      nome: "Quando pedem o documento",
      resumo: "Passaporte, concurso e cargo público",
      titulo: "Quando pedem o documento militar",
      intro: "A exigência vale pro homem de 1º de janeiro do ano em que faz 19 anos até 31 de dezembro do ano em que faz 45.",
      passos: [
        {
          titulo: "Sem estar em dia: sem passaporte, concurso nem cargo público",
          texto: "Sem provar que está em dia com o serviço militar, a pessoa não pode: tirar ou renovar passaporte; entrar como funcionário ou empregado em órgão ou empresa oficial, ou que dependa de autorização do governo; assinar contrato com o governo; fazer prova ou se matricular em escola; tirar carteira profissional ou inscrição pra exercer profissão; se inscrever em concurso público; exercer cargo ou função pública; e receber prêmio ou favor do governo.",
          prazo: "dos 19 aos 45 anos",
          tipoPrazo: "legal",
          fonte: { ...LSM("art. 74"), nome: "Lei 4.375/1964, art. 74, e Decreto 57.654/1966, art. 210" },
        },
        {
          titulo: "Os documentos que provam",
          texto: "A lei aceita como prova o Certificado de Alistamento, dentro da validade, o Certificado de Reservista, o Certificado de Isenção e o Certificado de Dispensa de Incorporação. O regulamento soma outros, como a carteira de identidade militar e o atestado de situação militar.",
          tipoPrazo: "sem_prazo",
          fonte: { ...LSM("art. 75"), nome: "Lei 4.375/1964, art. 75, e Decreto 57.654/1966, art. 209" },
        },
        {
          titulo: "Diploma e conselho profissional",
          texto: "O órgão que fiscaliza uma profissão não pode dar a carteira profissional nem registrar diploma de profissão liberal sem a prova de que a pessoa está em dia com o serviço militar.",
          tipoPrazo: "sem_prazo",
          fonte: LSM("art. 67"),
        },
      ],
    },
    {
      id: "mulheres",
      curto: "Mulheres",
      nome: "Alistamento feminino",
      resumo: "Voluntário, de janeiro a junho",
      titulo: "Alistamento militar feminino",
      intro: "Em tempo de paz, a lei isenta as mulheres do serviço militar obrigatório. Desde o Decreto 12.154/2024, existe o alistamento voluntário.",
      passos: [
        {
          titulo: "É voluntário, não obrigatório",
          texto: "O serviço militar inicial feminino é pra mulher que se apresenta por vontade própria. O Exército confirma que o alistamento feminino não é obrigatório e que não tem custo.",
          tipoPrazo: "sem_prazo",
          fonte: { ...SMIF("art. 2º"), nome: "Decreto 12.154/2024, art. 2º; Lei 4.375/1964, art. 2º, § 2º; Exército, Perguntas Frequentes (alistamento feminino, 4 e 6)" },
        },
        {
          titulo: "Também de janeiro a junho do ano dos 18",
          texto: "O alistamento feminino vai de janeiro a junho do ano em que a mulher faz 18 anos, online ou na Junta. O Ministério da Defesa diz que quem já passou dos 18 não pode se alistar. Em 2027, o período é de 1º de janeiro a 30 de junho de 2027.",
          prazo: "1º/1 a 30/6",
          tipoPrazo: "regulamento",
          onde: SITE,
          fonte: { ...SMIF("art. 5º"), nome: "Decreto 12.154/2024, art. 5º; Ministério da Defesa, carta de serviço do SMIF; Exército, Perguntas Frequentes (alistamento feminino, 2 e 5)" },
        },
        {
          titulo: "Só em algumas cidades",
          texto: "Por enquanto, a voluntária precisa morar em município com quartel incluído no serviço militar feminino. A lista está no Plano Geral de Convocação do Ministério da Defesa.",
          tipoPrazo: "regulamento",
          fonte: { ...CARTA_SMIF, nome: "Ministério da Defesa, carta de serviço do SMIF, e Exército, Perguntas Frequentes (alistamento feminino, 8)" },
        },
        {
          titulo: "Dá pra desistir até a incorporação",
          texto: "A alistada pode desistir até o ato oficial de incorporação. Quem falta a qualquer etapa da seleção é considerada desistente de vez. Depois da incorporação, o serviço passa a ser obrigatório, com os direitos, os deveres e as penalidades da lei do serviço militar.",
          tipoPrazo: "regulamento",
          fonte: SMIF("arts. 6º, parágrafo único, 9º e 10"),
        },
        {
          titulo: "Na Junta, os mesmos documentos",
          texto: "No alistamento presencial, a voluntária leva certidão de nascimento (ou de naturalização), comprovante de residência e documento com foto. A incorporação dura normalmente 12 meses, e a militar pode ficar até 8 anos.",
          tipoPrazo: "regulamento",
          onde: JSM,
          fonte: CARTA_SMIF,
        },
      ],
    },
    {
      id: "reservista",
      curto: "Reservista",
      nome: "Depois de servir",
      resumo: "Os deveres do reservista",
      titulo: "Depois de servir: os deveres do reservista",
      passos: [
        {
          titulo: "Mudou de casa: avisar em 60 dias",
          texto: "O reservista comunica a mudança de residência à organização militar mais próxima, pessoalmente ou por escrito, em até 60 dias. Quem não avisa, ou avisa errado, paga multa de três vezes a mínima.",
          prazo: "60 dias",
          tipoPrazo: "legal",
          fonte: LSM("arts. 65, b, e 47, d"),
        },
        {
          titulo: "Apresentação anual e Dia do Reservista",
          texto: "O reservista se apresenta todo ano no local e na data fixados, pro exercício de apresentação das reservas ou pra cerimônia cívica do Dia do Reservista.",
          prazo: "todo ano",
          tipoPrazo: "legal",
          fonte: LSM("art. 65, c"),
        },
      ],
    },
  ],
  checklist: {
    titulo: "O que levar pro alistamento e pro certificado",
    itens: [
      "Pelo site: conta gov.br (bronze, prata ou ouro) e o CPF",
      "Na Junta: certidão de nascimento, ou prova de naturalização ou do termo de opção",
      "Na Junta: comprovante de residência, ou declaração assinada",
      "Na Junta: documento oficial com foto, como carteira de identidade ou de trabalho",
      "Arrimo de família: certidão de nascimento dos filhos, certidão de casamento e comprovante de renda",
      "Dispensado, no juramento: carteira de identidade e, se pagou por boleto, o comprovante da taxa",
    ],
  },
  cuidados: [
    { titulo: "Janeiro a junho, ou dias úteis?", texto: "O regulamento fala nos primeiros seis meses do ano, e o gov.br e o Exército, em 1º de janeiro a 30 de junho. A página do Ministério da Defesa fala do primeiro ao último dia útil desses meses." },
    { titulo: "Multa e taxa: o número é de 2025", texto: "O último valor oficial em reais, R$ 6,38, é do 2º trimestre de 2025. A multa e a taxa são corrigidas a cada três meses pelo IPCA-e, e o valor do trimestre é o cobrado na hora de pagar. O guia não calcula a correção." },
    { titulo: "Pela internet, só dentro do prazo", texto: "Depois de 30 de junho, o alistamento é só presencial, na Junta de Serviço Militar." },
    { titulo: "O que é de graça", texto: "O alistamento no prazo, o Certificado de Alistamento, o Certificado de Reservista, o de Isenção e o alistamento feminino são de graça. A taxa militar aparece no certificado de dispensa e no adiamento da incorporação." },
  ],
  faq: [
    { p: "Alistamento militar: até que dia?", r: "Até 30 de junho do ano em que você faz 18 anos. O período começa em 1º de janeiro. Pra quem faz 18 em 2027, vai de 1º de janeiro a 30 de junho de 2027." },
    { p: "Como fazer alistamento militar online?", r: "No site alistamento.eb.mil.br, com a conta gov.br (bronze, prata ou ouro): você preenche o formulário e informa o CPF. Sem CPF, ou depois de 30 de junho, só na Junta de Serviço Militar." },
    { p: "Alistamento militar para quem perdeu o prazo", r: "A pessoa vai à Junta de Serviço Militar mais próxima, paga a multa e se alista. Dá pra se alistar até 31 de dezembro do ano em que faz 45 anos; até lá, fica em débito com o serviço militar." },
    { p: "Quanto é a multa do alistamento militar em 2026?", r: "O último valor publicado pelo Ministério da Defesa é R$ 6,38, do 2º trimestre de 2025. A multa é corrigida a cada três meses pelo IPCA-e, e em 03/12/2026 nenhuma página do Exército, do Ministério ou do gov.br mostrava o valor de 2026: o valor do trimestre é o que a Junta cobra na hora de pagar. Na norma, é a multa mínima, de 1,3 UFIR. Quem prova que não pode pagar fica isento." },
    { p: "Alistamento militar feminino é obrigatório?", r: "Não. Desde 2024 existe o alistamento voluntário pra mulheres, de janeiro a junho do ano em que fazem 18 anos, só em municípios incluídos no programa. Depois da incorporação, o serviço passa a ser obrigatório." },
    { p: "Alistamento militar: como baixar o certificado de dispensa?", r: "No site do alistamento, em Emita seu certificado, você pede o certificado de dispensa e paga a taxa por Pix, cartão ou boleto. Depois do juramento à Bandeira, feito na Junta, o certificado é liberado." },
    { p: "Quanto custa o certificado de reservista ou de dispensa em 2026?", r: "O Certificado de Reservista, de quem serviu, é de graça. O certificado de dispensa sai com a taxa militar, que a carta de serviço do Ministério da Defesa, publicada em 30/06/2026, põe em R$ 6,38, reajustada a cada trimestre. Quem se alistou fora do prazo paga também a multa." },
    { p: "Sem certificado militar dá pra tirar passaporte ou fazer concurso?", r: "Não, pra homem de 1º de janeiro do ano em que faz 19 até 31 de dezembro do ano em que faz 45. Nesse período, a lei exige estar em dia com o serviço militar pra tirar ou renovar passaporte, se inscrever em concurso, exercer cargo público e se matricular em escola, entre outros casos." },
  ],
  ajuda: "Pra dúvida sobre a sua situação, a Junta de Serviço Militar da sua cidade e as ouvidorias da Marinha, do Exército e da Força Aérea, indicadas no gov.br, atendem. Se a multa ou a recusa de um documento não tiver explicação e o recurso à autoridade militar não resolver, dá pra procurar a Defensoria Pública. Este guia organiza as regras e aponta a norma. Ele não substitui o atendimento da Junta.",
  appTexto: "O app Acervo ainda não tem este guia. Ele guarda no celular, sem conta, o certificado militar e os outros documentos, e avisa o que vence, como a validade de um documento.",
  naoVerificado: [
    "Valor em reais da multa de alistamento fora do prazo em 2026: o último valor oficial achado é o do 2º trimestre de 2025 (R$ 6,38, Ministério da Defesa). As páginas de pagamento do site do alistamento pedem a conta gov.br, e a tabela de taxa e multa das normas das Juntas, de 2019, vem em imagem, que não lemos.",
    "Trimestre da taxa militar de R$ 6,38: a carta de serviço do Ministério da Defesa (30/06/2026) e o gov.br (15/12/2025) dão esse valor sem dizer de qual trimestre ele é.",
    "Página de certificados da Diretoria de Serviço Militar (dsm.dgp.eb.mil.br): não abriu em 29/11 nem em 03/12/2026 (o certificado de segurança do site não foi aceito).",
    "Se as normas técnicas das Juntas de 2019 (Portaria 326-DGP) ainda são a versão em vigor: lemos a cópia do site da Secretaria-Geral do Exército.",
    "Lista dos municípios do alistamento feminino de 2027: fica no Plano Geral de Convocação, que não lemos.",
    "Serviço alternativo pra quem alega imperativo de consciência: o Exército explica o pedido, mas não lemos a Constituição nem a lei sobre ele.",
    "Se o reservista homem também se apresenta por 5 anos seguidos, como o Exército diz pras mulheres, e como é feita a apresentação.",
    "O que o Código Penal Militar diz sobre a insubmissão: não lemos.",
  ],
  relacionados: ["como-tirar-passaporte", "titulo-de-eleitor-tirar-e-regularizar", "carteira-de-trabalho-digital-primeiro-emprego", "falta-justificada-licencas-clt", "certidao-de-antecedentes-criminais"],
};

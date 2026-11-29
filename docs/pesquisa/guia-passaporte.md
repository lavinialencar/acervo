# Guia "Como tirar passaporte", pesquisa, consulta em 29/11/2026

Pesquisa nova (guia só do site, tipo 2). As páginas da Polícia Federal no gov.br foram baixadas inteiras e lidas no texto, não por resumo de ferramenta. O Planalto derrubou a conexão direta: o Decreto 5.978/2006 foi lido pelo WebFetch pedindo a citação literal de cada dispositivo, e cada trecho foi conferido palavra por palavra com a cópia local em `~/Developer/leis-brasil/federal/` (o texto original do Decreto 5.978/2006 e o Decreto 8.374/2014, que deu a redação atual aos arts. 20, 27, 32 e 38).

Fontes abertas:

1. gov.br, serviço "Obter passaporte" (Polícia Federal), última modificação 27/11/2026: `https://www.gov.br/pt-br/servicos/obter-passaporte-comum-para-brasileiro` (o endereço `https://www.gov.br/pf/pt-br/assuntos/passaporte` redireciona pra ela)
2. Polícia Federal, "Documentação necessária" (solicitante brasileiro), atualizada em 14/01/2026: `https://www.gov.br/pf/pt-br/assuntos/passaporte/documentacao/lista-brasileiro`
3. Polícia Federal, "Dúvidas frequentes" do passaporte, atualizada em 01/10/2026: `https://www.gov.br/pf/pt-br/assuntos/passaporte/duvidas`
4. Polícia Federal, Instrução Normativa DG/PF 173/2020, texto publicado na página da PF (versão de 30/07/2024, com as redações das INs 261/2023 e 283/2024): `https://www.gov.br/pf/pt-br/assuntos/passaporte/legislacao/instrucao-normativa-173`
5. Decreto 5.978/2006 (Regulamento de Documentos de Viagem), texto no Planalto: `https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/decreto/d5978.htm`
6. Código Eleitoral (Lei 4.737/1965), art. 7º, texto compilado no Planalto: `https://www.planalto.gov.br/ccivil_03/leis/l4737compilado.htm` (lido para o guia do título de eleitor; vale aqui pela exigência eleitoral)

Bloqueios: nenhum nas páginas da PF. A conexão direta (curl) com o Planalto caiu por tempo esgotado; o WebFetch abriu a página.

Tipo de prazo: o Decreto 5.978/2006 é decreto regulamentar, por isso os prazos dele entram como **regulamento**, não como legal. A IN 173/2020 e as páginas da PF também são **regulamento**.

## Quem emite e como funciona

- `[li na fonte]` gov.br "Obter passaporte": é o "único site OFICIAL do governo brasileiro onde você pode solicitar Passaporte". O serviço é da Polícia Federal e é só para quem está no Brasil; quem está fora segue "Obter Passaporte Brasileiro no Exterior" (Ministério das Relações Exteriores).
- `[li na fonte]` gov.br "Obter passaporte", etapas: (1) preencher o formulário; (2) pagar a taxa; (3) agendar o atendimento depois da compensação do pagamento; (4) comparecer à unidade escolhida com os documentos originais; (5) consultar o andamento; (6) buscar o passaporte pronto no mesmo posto.
- `[li na fonte]` gov.br "Obter passaporte": "O atendimento presencial é obrigatório a todo solicitante de passaporte, inclusive no caso do solicitante menor de 18 anos." No atendimento são coletadas impressões digitais e foto.
- `[li na fonte]` Dúvidas frequentes da PF: "Não é permitida a solicitação de passaporte por procuração." Todo solicitante precisa estar presente na solicitação e na entrega, salvo as regras do menor.
- `[li na fonte]` Decreto 5.978/2006, art. 21: o requerimento de qualquer documento de viagem, no Brasil, é apresentado pessoalmente pelo interessado, com os documentos originais, que são devolvidos depois de conferidos. Tipo: regulamento.
- `[li na fonte]` gov.br "Obter passaporte": "A Polícia Federal não possui call center ou telefone para contato referente ao serviço Obter passaporte."
- `[li na fonte]` Dúvidas frequentes da PF, "Cuidado com assessorias!": a própria pessoa pode pedir o passaporte pelo computador ou celular, sem pagar assessoria; a PF alerta para sites e anúncios que prometem facilitação.

## Condições pra ter passaporte

- `[li na fonte]` Decreto 5.978/2006, art. 20 (redação do Decreto 8.374/2014), condições gerais no Brasil: ser brasileiro; comprovar identidade e dados pessoais; "III - estar quite com o serviço militar obrigatório;"; "IV - comprovar que votou na última eleição, quando obrigatório, pagou multa ou se justificou devidamente;"; recolher a taxa; submeter-se à coleta de dados biométricos; não ser procurado pela Justiça nem impedido judicialmente de obter passaporte. § 1º: documentos originais. Tipo: regulamento.
- `[li na fonte]` IN 173/2020, art. 3º: repete as condições (alistamento eleitoral quando obrigatório; ter votado, justificado ou pago multa na última eleição; quite com o serviço militar; taxa; identidade; biometria; não ser procurado nem impedido pela Justiça). Tipo: regulamento.
- `[li na fonte]` Dúvidas frequentes da PF, "Quais critérios o brasileiro deve atender": maior de 18 anos tem de ter feito o alistamento eleitoral; quem tinha entre 18 e 70 anos na última eleição tem de ter votado, justificado ou pago multa; homem entre 19 e 45 anos no ano tem de estar em dia com o serviço militar.
- `[li na fonte]` Lista de documentos da PF, "Situação eleitoral": o alfabetizado que tinha entre 18 e 70 anos na última eleição deve ter votado nos dois turnos, se houve, pago multa ou justificado; quem completou 18 anos depois da última eleição deve ter feito o alistamento. A PF consulta a base do TSE, e a pendência aparece no agendamento. Não alfabetizado é dispensado, com documento que comprove. IN 173/2020, art. 15, I: menor de 18 anos na data do atendimento é dispensado dessa comprovação.
- `[li na fonte]` Código Eleitoral, art. 7º, § 1º, V: sem prova de que votou, pagou a multa ou se justificou, o eleitor não pode "obter passaporte ou carteira de identidade". § 4º (Lei 13.165/2015): isso não se aplica ao eleitor no exterior que pede novo passaporte para identificação e retorno ao Brasil. Tipo: legal.
- `[li na fonte]` Lista de documentos da PF, "Regularidade Militar": homem que terá entre 19 e 45 anos em 31 de dezembro do ano deve estar regular com o serviço militar; a PF consulta a base do Serviço Militar.
- `[li na fonte]` Dúvidas frequentes da PF: negativação no Serasa ou pendência com a Receita Federal não impedem o passaporte, "pela inexistência de previsão legal". Processos cíveis e criminais podem impedir; a dúvida se resolve na Vara do processo.

## Documentos (adulto)

- `[li na fonte]` Lista de documentos da PF: documentos em via original; cópia não é aceita, nem autenticada. Segunda via de documento vale como primeira.
- `[li na fonte]` Lista de documentos da PF, "CPF válido": por causa da Lei 14.534/2023, todo solicitante, inclusive menor, precisa de CPF válido. CPF suspenso, cancelado ou nulo impede; CPF "pendente de regularização" não impede.
- `[li na fonte]` Lista de documentos da PF, "Documento de identificação", aceitos: carteira de identidade de qualquer estado ou de órgão militar, bombeiros, PM ou conselho profissional (OAB, CRM, CREA etc.); carteira funcional reconhecida por lei federal; CNH, mesmo vencida, se tiver local de nascimento ou vier com outro documento que tenha; passaporte brasileiro, mesmo vencido; CTPS; para menor de 12 anos, certidão de nascimento; carteira de identidade do indígena; documento digital com validade nacional e forma de validação (QR Code etc.), como CNH, DNI e Carteira de Identidade Digital. Recusados: protocolo de pedido de identidade, boletim de ocorrência de perda e passaporte de outro país. O documento tem de ter nome completo, data e cidade de nascimento e nome dos pais.
- `[li na fonte]` IN 173/2020, art. 5º: lista de documentos de identidade aceitos, igual em substância à da página.
- `[li na fonte]` Lista de documentos da PF: quem mudou de nome (casamento, divórcio, decisão judicial) apresenta a certidão que mostra cada nome anterior, no primeiro passaporte emitido pela PF. Certidão de óbito não serve pra isso.
- `[li na fonte]` Lista de documentos da PF: passaporte anterior ainda válido tem de ser levado; é cancelado e devolvido; vistos continuam válidos.
- `[li na fonte]` Lista de documentos da PF: "outros documentos poderão ser solicitados" se houver divergência; IN 173/2020, art. 38: exigência extra tem de ser justificada individualmente.

## Taxa e pagamento

- `[li na fonte]` gov.br "Obter passaporte", "Custos" (página modificada em 27/11/2026, lida em 29/11/2026): taxa comum a todas as solicitações **R$ 257,25**; urgência e emergência: taxa adicional de R$ 77,17 gerada no atendimento, total de R$ 334,42; passaporte anterior válido extraviado ou perdido: taxa adicional de R$ 257,25, total de R$ 514,50. Valor nacional, página oficial.
- `[li na fonte]` Dúvidas frequentes da PF: a taxa adicional de urgência ou emergência é a da Portaria 927/2015 do Ministério da Justiça; a lista de documentos cita a mesma portaria para a taxa por perda.
- `[li na fonte]` Decreto 5.978/2006, art. 30: as taxas são fixadas em tabelas aprovadas pelos Ministros da Justiça e das Relações Exteriores. Tipo: regulamento.
- `[li na fonte]` gov.br "Obter passaporte": pagamento pelo PagTesouro (Pix, cartão, carteira digital ou boleto); a compensação por Pix é imediata.
- `[li na fonte]` Dúvidas frequentes da PF, "PagTesouro": o QR Code Pix vale por até 20 dias corridos, sem taxa adicional; no cartão de crédito há taxa adicional de R$ 7,69 à vista; a compensação pode chegar a 24 horas úteis. Boleto GRU pelo código de barras: agendamento só 72 horas úteis depois da data programada. Pagamento por outra forma, como transferência, não é reconhecido.
- `[li na fonte]` Dúvidas frequentes da PF: taxa paga há menos de **5 anos**, contados da data do pagamento, pode ser usada; depois disso não vale nem pode ser devolvida. Tipo: regulamento.
- `[li na fonte]` Dúvidas frequentes da PF, golpe: o CNPJ do beneficiário da taxa começa com 00.394.494 e o destinatário é MINISTERIO DA JUSTIÇA ou TESOURO NACIONAL. Se for outro e a pessoa chegou por anúncio patrocinado no Google, provavelmente foi golpe: juntar comprovante, prints e endereço da página e procurar a Polícia Civil.

## Agendamento, atendimento e entrega

- `[li na fonte]` gov.br "Obter passaporte": depois da compensação, agendar o atendimento; escolher o posto pensando que a entrega é no mesmo posto. Duração estimada da etapa de agendamento: 1 a 15 dias úteis.
- `[li na fonte]` Dúvidas frequentes da PF: só 1 agendamento por CPF; pra marcar outro, cancelar o anterior.
- `[li na fonte]` IN 173/2020, art. 52: o passaporte é entregue ao titular, no posto, "em até seis dias úteis após o atendimento", com conferência biométrica; o prazo pode ser alterado por ato do órgão central da PF em casos excepcionais. Tipo: regulamento. A página do serviço fala em prazo "em geral, entre 6 e 10 dias úteis"; as Dúvidas frequentes falam em 6 dias úteis a partir do atendimento.
- `[li na fonte]` Decreto 5.978/2006, art. 29: "Serão cancelados os passaportes expedidos e não retirados no prazo de noventa dias." Tipo: regulamento. IN 173/2020, art. 51, III, e página do serviço: cancelado se não for buscado em até 90 dias corridos, "com total prejuízo da taxa paga". Nenhuma das fontes diz de que dia os 90 dias contam.
- `[li na fonte]` Dúvidas frequentes da PF, urgência: quem comprova que o prazo regular não atende pode ter passaporte de urgência (válido por até 10 anos, entregue em até 72 horas úteis) ou de emergência (válido por 1 ano, entregue em até 24 horas, não aceito por todos os países). Taxa adicional de R$ 77,17. Todas as capitais têm posto que emite. IN 173/2020, art. 60: pedido fundamentado e com documentos que comprovem a urgência.
- `[li na fonte]` Dúvidas frequentes da PF: dado errado no passaporte por erro do posto é corrigido sem custo; se o erro veio do documento apresentado ou de informação omitida, a nova emissão depende de nova taxa.

## Validade

- `[li na fonte]` Decreto 5.978/2006, art. 38 (redação do Decreto 8.374/2014): "Os prazos máximos e improrrogáveis de validade dos documentos de viagem são os seguintes:" inciso I: "de dez anos, para os passaportes comum, oficial e diplomático, e para a carteira de matrícula consular;". Inciso III: um ano para o passaporte de emergência. Tipo: regulamento. **Atenção:** a cópia local do Decreto 5.978 é o texto original, que dizia cinco anos; o Planalto e a cópia local do Decreto 8.374/2014 confirmam os dez anos.
- `[li na fonte]` IN 173/2020, art. 61: validade improrrogável de dez anos; § 2º, menor de 18 anos: de 0 a 1 ano incompleto, 1 ano; de 1 a 2 anos incompletos, 2 anos; de 2 a 3, 3 anos; de 3 a 4, 4 anos; de 4 a 18 anos incompletos, 5 anos. A tabela da página do serviço diz o mesmo (maior de 18 anos: 10 anos). Tipo: regulamento.
- `[li na fonte]` Dúvidas frequentes da PF: "No Brasil, não existe previsão legal para renovação ou revalidação de um passaporte." Vencido, é preciso emitir um novo (art. 38 do Decreto 5.978/2006).
- `[li na fonte]` Dúvidas frequentes da PF, Mercosul: em viagem a turismo para países do Mercosul, o passaporte é dispensado com cédula de identidade emitida há menos de 10 anos e com foto que ainda identifique; CNH, OAB, CRM e certidão são negados. Pra trabalho, estudo, residência ou saúde, passaporte é obrigatório.

## Perda, roubo e passaporte danificado

- `[li na fonte]` Decreto 5.978/2006, art. 33: "É dever do titular comunicar imediatamente, à autoridade expedidora mais próxima, a ocorrência de perda, extravio, furto, roubo, adulteração, inutilização, destruição total ou parcial do documento de viagem", e também a recuperação. Tipo: regulamento.
- `[li na fonte]` Lista de documentos da PF, "Passaporte anterior": passaporte válido furtado ou roubado: apresentar ocorrência ou certidão policial que cite o furto ou roubo, e só a taxa comum é cobrada. Apreendido: termo de apreensão, taxa comum. Perdido, extraviado, destruído ou retido por embaixada ou empresa: "não é necessário ir à Polícia Civil", basta preencher e imprimir uma comunicação de ocorrência e entregar no atendimento; há taxa adicional (total de R$ 514,50, Portaria MJ 927/2015). Extraviado ou danificado em calamidade pública decretada pelo Congresso: só a taxa comum, pra quem comprovar que mora na região.
- `[li na fonte]` IN 173/2020, art. 19, §§ 1º e 2º (redação da IN 283/2024): mesma regra (ocorrência policial ou comunicação de ocorrência; taxa majorada, salvo furto, roubo, apreensão ou calamidade).
- `[li na fonte]` Dúvidas frequentes da PF: a PF recomenda não viajar com passaporte rasurado ou danificado; desgaste natural não é problema.

## Passaporte de criança e adolescente

- `[li na fonte]` Decreto 5.978/2006, art. 27 (redação do Decreto 8.374/2014): pra menor de 18 anos, salvo cessação da incapacidade, "é vedada a emissão de documento de viagem sem a expressa autorização:" I, de ambos os pais ou responsável legal; II, de um só, em caso de óbito ou destituição do poder familiar do outro, comprovado por certidão ou decisão judicial; III, do único genitor registrado. Parágrafo único: se os pais divergem, o documento sai por decisão judicial. Tipo: regulamento.
- `[li na fonte]` Lista de documentos da PF, "Autorização para menor": pais presentes assinam o Formulário Simples (preenchido em casa) na frente do atendente; com 3 ou mais pessoas na filiação, todas autorizam. Um genitor ausente: Formulário Simples com a firma dele reconhecida em cartório, ou procuração pública, ou procuração particular com firma reconhecida. Nenhum presente: Formulário Simples com firmas reconhecidas, só pra quem tem de 16 a 18 anos, ou procuração pública dos dois a pessoa maior. A autorização tem de citar a "expedição do passaporte do menor" e quem acompanha. Dispensa: autorização judicial, termo de guarda com poderes específicos ou perda do poder familiar, certidão com um só genitor, certidão de óbito do ausente. Documento de identidade do genitor ausente não substitui o reconhecimento de firma.
- `[li na fonte]` Lista de documentos da PF: assinatura digital (inclusive gov.br) não substitui o reconhecimento de firma do genitor ausente; o reconhecimento eletrônico de firma é feito pelo e-Notariado (Dúvidas frequentes).
- `[li na fonte]` Lista de documentos da PF e IN 173/2020, art. 30: autorização ou procuração só vale se lavrada ou com firma reconhecida há menos de 1 ano. Tipo: regulamento.
- `[li na fonte]` Lista de documentos da PF: Formulário Simples Tipo 1 (autorização impressa pra viajar com os dois pais ou com um deles), Tipo 2 (viajar desacompanhado ou com um deles) e Tipo 3 (sem autorização impressa; pra viajar, precisa de autorização à parte, salvo com os dois pais). Depois do atendimento não dá pra mudar o tipo sem novo passaporte.
- `[li na fonte]` Lista de documentos da PF: menor de 5 anos leva foto 5x7 recente, fundo branco, e continua tendo de ir ao atendimento. Menor de 12 anos pode usar a certidão de nascimento como identidade. IN 173/2020: menor de 12 é dispensado da coleta de digitais.
- `[li na fonte]` gov.br "Obter passaporte", entrega: menor de 16 anos vai acompanhado do responsável legal; menor de 12 não precisa ir, e o passaporte é entregue ao responsável com o documento original do menor. Dúvidas frequentes: menor de 16 deve estar acompanhado de um dos pais ou de responsável com autorização ou procuração.
- `[li na fonte]` Lista de documentos da PF: menor emancipado (16 a 18 anos) não precisa de autorização dos pais, comprovando a emancipação por certidão; escritura sozinha não serve.

## Não verificado

- O texto da Portaria MJ 927/2015, que fixa as taxas: o valor usado no guia é o da página oficial da PF, lida em 29/11/2026.
- De que dia contam os 90 dias para buscar o passaporte (expedição ou chegada ao posto): nenhuma fonte lida diz.
- O texto da Lei 14.534/2023 (CPF como número único): a exigência de CPF entra pela página da PF.
- Autorização de viagem de criança ao exterior fora do passaporte (Resolução CNJ 131/2011 e ECA): não lida; fora do escopo do guia.
- Regras do passaporte pedido no exterior (Ministério das Relações Exteriores): não lidas.

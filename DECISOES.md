# Decisões

Ordem cronológica. Cada decisão é da autora, salvo indicação. Detalhe e contexto em `docs/pesquisa/hub-vida-adulta-mapa.md`.

## 03/10/2026
- O app é "pra tocar agora", em nível de produto; **sem código até a autora pedir claramente**.
- Modelo: grátis e aberto, dados locais por padrão, doação como apoio.

## 04/10/2026
- A casca do app é a linha do tempo do ano; família e vacinas como herói da v1 (proposta, ainda não aprovada).

## 05/10/2026
- **Largura fechada em 17 áreas.** Nenhuma área nova antes de a v1 existir.
- **Motor de guias por evento de vida** é o coração do app: a pessoa marca o evento e o app separa documentos que ela tem, o que falta e os passos com prazo.
- **Dossiê por situação** (alugar, financiar, matricular, admissão etc.) com marca d'água por destinatário, aviso de documento velho e lista que aprende com a comunidade.
- **Ficha de emergência** na tela de bloqueio: opt-in, campo a campo, com prévia e retirada em um toque; dado de saúde é sensível; nunca vai pra nuvem.
- **O app nunca guarda senha.** Parceria e integração com gerenciador externo, sem ganho do projeto.
- **Não vira controle financeiro.** Bancos e investimentos só como overview de onde estão as coisas; previdência e consórcio entram como contrato.
- **Sem afiliado e sem ganho com indicação.** Nunca empurrar compra. Seguro de vida e plano funerário: só registro, nunca sugestão de contratar.
- **Caminho oficial em cada ficha:** nome do app ou órgão, link e data de conferência.
- **Grafo como modelo de dados** (pessoa, item, documento, contrato, evento, regra, órgão oficial); visão de grafo para o usuário.
- **Central de pendências e datas** é a tela principal.
- **Frente digital:** inventário de setup, registro de backup que só aponta, checklist de segurança por dispositivo, herança digital, chaves de licença cifradas, contas de redes sociais. A seção Aprender (boas práticas, posts no site) fica no radar, fora da v0.1.
- **Redutores de atrito na v1:** leitura de QR, boleto, Pix e XML de nota; OCR com tela de confirmação. Extração de contrato por modelo local fica fora da v1. Avisos pelo mundo curados pra Pará e São Paulo; recall fora. Ficha de pai e mãe na v1.
- **Radar de futuro distante:** só gerenciador de senha, notas e controle financeiro.
- **Pesquisa antes de opinar.** Opinião de mercado ou regra legal sem pesquisa a fundo é palpite e não entra.
- **O GitHub é a fonte da verdade do projeto.** O Br[AI]n guarda pesquisa e decisões como arquivo. Repositório privado até haver revisão de dado pessoal.
- **Nome provisório, na época:** "App Vida Adulta". Fechado ainda hoje, ver "Confirmado em sessão de 05/10/2026" abaixo: o nome oficial é **Acervo**.

## Confirmado em sessão de 05/10/2026
- **Estados do primeiro pacote de regras: Pará e São Paulo.** Fechado, não é mais decisão aberta.
- **Licença do código: GPL-3.0.** Motivo dela: medo real de alguém pegar o código, fechar e cobrar sem avisar. GPL-3.0 obriga quem distribuir versão modificada a manter aberto também. Licença dos dados de regras fica separada, ainda não decidida.
- **Nome oficial: Acervo.** Percurso: nomes ligados aos traços dela (descartado, foco só no app), cuidado/proteção ("Zelo", já é nome de 4 apps BR), expressão do dia a dia ("Pingos", "Trinques"), verbo em 1ª pessoa estilo Nubank/Creditas/QuintoAndar ("Avisei", "Reuni", "Compilei") até ela apontar que o foco real é centralizar, não avisar. "Acervo" (coleção organizada de documentos importantes) foi o nome que bateu. Concorrente achado na pesquisa, "Guarda Digital", tem foco em sucessão e cofre de senha, eixo diferente do Acervo (vida em curso, não pós-morte). Pasta no Br[AI]n já renomeada e movida pra raiz do Drive por ela; repositório no GitHub também já renomeado pra `acervo`.
- **Recorte da v0.1 aprovado**, com a família como herói e os três guias iniciais.
- **Princípio "Guardar não basta" virou preferência, não regra fixa.** Guardar simples, só pra não perder, também é válido quando é só isso que a pessoa precisa; não precisa virar feature mais complexa. Transformar em saída útil continua sendo o padrão, sempre que der.

## Confirmado em sessão de 05/10/2026, parte 2
- **9 guias de evento de vida pesquisados em rascunho**, pedido dela: perda de documento/golpe, mudança de endereço, aposentadoria, renda de autônomo, cancelamento de serviço, marca e sociedade, diploma digital/e-MEC, pré-natal, pensão por morte/inventário. Todos em `docs/pesquisa/guia-*.md`.
- **Bloqueio de rede achado nesta sessão: gov.br inteiro (e boa parte de outros domínios) ficou inacessível** pro proxy do ambiente, em todos os 9 agentes de pesquisa. Nenhum fato dos 9 guias é `[li na fonte]`, tudo ficou `[terceiro]` (via busca) ou `[não verifiquei]`. **Nenhum dos 9 está pronto pra virar regra do app**, pela própria regra do `AGENTS.md` (guia sem fonte lida não entra). Precisa de sessão sem esse bloqueio pra reabrir cada fonte oficial e confirmar.

## 10/11/2026
Sessão em que a autora reconfirmou nome, licença do código, estados e recorte (já fechados em 05/10, ver acima, sem mudança) e resolveu duas pendências novas:
- **Item "notas" removido do radar de futuro distante.** Era dúvida em aberto desde 05/10 ("é gerenciador de notas?"); decisão: tira do radar em vez de confirmar. O radar de futuro distante fica só com gerenciador de senha (parceria) e controle financeiro; ver `docs/pesquisa/hub-vida-adulta-radar.md`.
- **Licença dos dados de regras colocada como pendência explícita pro futuro**, separada da licença do código.

## 12/11/2026
- **Licença do código revista: GPL-3.0 pro app local (sem CLA) e AGPL-3.0 pro servidor de sync.** Uma CLA chegou a ser cogitada nesta sessão, mas foi descartada: ela só valeria se a autora quisesse vender uma versão fechada, e o modelo real é cobrar pelo serviço de sync hospedado, não pelo código. AGPL no servidor trava quem quisesse rodar uma cópia do servidor de sync sem devolver as melhorias à comunidade (mesmo motivo de Nextcloud e Mastodon).
- **Modelo de monetização muda: entra assinatura paga de sincronização entre aparelhos**, além da doação. Revisa a decisão de 03/10 ("sem venda"); o app em si continua grátis e aberto, só o serviço de sync hospedado é pago. Autohospedar o servidor de sync continua possível e grátis, por ser AGPL.
- **Ficha de emergência e dado de saúde nunca entram no sync.** Ficam sempre só locais, confirmando o princípio 2 do README e a decisão de 05/10 sobre a ficha de emergência. Só o resto do acervo sincroniza.

## 18/11/2026
- **Código do app autorizado** ("me ajuda a fazer ele nascer, de fato"). Primeiro esqueleto em `app/`: Expo, React Native, TypeScript, SQLite local. Detalhe técnico no histórico do git, não aqui.
- **Motor de guias com data real:** marcar quando um evento aconteceu gera pendências na central com vencimento calculado, pros passos que têm prazo relativo claro. Aplicado ao guia "filho" (registro em 15 dias, plano de saúde em 30, teste do pezinho em 5).

## 18/11/2026, parte 2
**Os 9 guias pesquisados em 05/10 foram reconferidos em fonte oficial**, por 9 agentes em paralelo, cada um abrindo e lendo de verdade a lei, decreto, resolução ou página oficial (Planalto, gov.br, BCB, Anatel, INPI, TSE), sem o bloqueio de rede que travou a pesquisa original. Cada arquivo `docs/pesquisa/guia-*.md` tem a nota "Reconferido em 18/11/2026" e, seção por seção, diz o que virou `[li na fonte]` e o que continua `[terceiro]`/`[não verifiquei]` (algumas páginas bloquearam por CAPTCHA ou exigiram login; ninguém tentou contornar).

Correções de fato que vieram dessa rodada, porque mudam o que o app pode afirmar:
- **CNH e CRLV não têm o mesmo prazo.** O CTB art. 123 §2º fixa 30 dias só pro CRLV (veículo); não existe prazo numérico pra CNH no próprio CTB. Guia "mudança de endereço" corrigido.
- **Prazo de registro de óbito é o art. 78 da Lei 6.015/1973, não o art. 77** (o 77 só exige certidão pra sepultamento). Correção encontrada por mim antes de despachar os agentes, confirmada na fonte pelo agente do guia de pensão/inventário.
- **O art. 195 da Lei 9.279/96 não tipifica o uso indevido do símbolo "®"** (nem o inciso III nem o XIII, que fala de patente e desenho industrial, não marca). Guia "marca e sociedade" corrigido; o enquadramento mais defensável vira CDC art. 37 §1º, só em tese.
- **Não existe isenção de taxa de 2ª via de RG por B.O. de furto/roubo no Poupatempo** (SP) — só idade, desemprego, hipossuficiência e desastre natural. O rascunho de 05/10 tinha essa isenção errada. Guia "perda de documento/golpe" corrigido.
- **A Lei estadual SP 15.293/2014 isenta taxa de 2ª via por desastre natural pra RG e CNH**, não só CNH como o rascunho dizia.
- **Teto do MEI já tem lei nova**: LC 238/2026, sancionada, eleva pra R$ 110 mil em 2027 e R$ 140 mil em 2028. Não existia em 05/10.
- **O nome certo do sistema da Receita Federal na Redesim é "Coletor Nacional"**, não "MAT" como o rascunho supunha.
- **Existe prazo legal pra Junta Comercial decidir um registro de LTDA: 2 dias úteis** (Lei 8.934/1994 art. 42 §2º, com a redação da Lei 13.874/2019), não só estimativa de prática como o rascunho dizia.
- **Diploma digital só é obrigatório pras instituições do Sistema Federal de Ensino**, e pedir a versão digital anula o diploma de papel — nenhum dos dois pontos estava no rascunho.
- **O MED do Pix mudou de regra em 2026: o prazo de 80 dias ficou unificado** pra transação original e pra contestar devolução (antes eram 80 ou 30 dias, dependendo do caso).

## 18/11/2026, parte 3
**Os 9 guias reconfirmados foram aprovados por ela pra entrar no app.** Decisão simples e direta ("aprova os 9 guias pra entrar no app"), sem recorte menor. Ficam pra integrar como dado estruturado (`app/src/data/guias/*.ts`), no mesmo formato dos 3 guias da v0.1 (filho, sinistro, multa): perda de documento/golpe, mudança de endereço, aposentadoria, renda de autônomo, cancelamento de serviço, marca e sociedade, diploma digital/e-MEC, pré-natal, pensão por morte/inventário. Isso amplia o motor de guias de 3 pra 12 guias.

## 19/11/2026, parte 2
**Os 9 guias integrados no código.** Extração assistida por Gemini (conteúdo público, sem dado pessoal), mas cada fato foi conferido por mim direto contra o arquivo confirmado antes de virar TypeScript — o Gemini chegou a inventar número de artigo numa tentativa (prazo de 45 dias do art. 41-A da Lei 8.213/1991 pra aposentadoria, que na verdade é prazo de pagamento, não de decisão), corrigido antes de entrar no app.

O modelo de guia ganhou `prazoMesesAPartirDoEvento` (`app/src/types/modelo.ts` e `app/src/logic/marcarEvento.ts`), porque o CPC fala em "2 meses" e "12 meses" pro inventário, não em dias — converter errado pra dias seria pior que não converter. Testado: óbito marcado em 10/01/2026 gera inventário vencendo em 10/03/2026 (abrir) e 10/01/2027 (concluir), matemática de mês a mês, não de dias fixos.

Só os guias com uma única data de evento limpa geram pendência automática: "mudança de endereço" (CRLV, 30 dias) e "faleceu um familiar" (pensão 90/180 dias, inventário 2/12 meses). Os outros 7 guias novos (aposentadoria, renda de autônomo, cancelamento de serviço, marca e sociedade, diploma digital, pré-natal, perda de documento/golpe) são só consulta, sem botão de marcar evento — os prazos deles contam de outra data (requerimento, transação, notificação do órgão), não do evento de vida em si, mesma lógica já usada em sinistro e multa.

## 19/11/2026
**Identidade visual aprovada: Direção D, "Nós" (grafo).** Três direções com metáfora de papel (carimbo de cartório, fichário, régua) foram feitas e recusadas por ela ("odiei tudo, não parece identidade de aplicativo"). A direção aprovada nasceu de duas referências que ela apontou na hora: Evernote (já tinha sido capturado antes, `docs/pesquisa/referencias-design.md`) e Arc Browser / Linear. Sistema completo em `DESIGN.md`, na raiz do repositório. Paleta aplicada nos 5 componentes de tela que já existiam no código. LP em `site/index.html`. Texto de loja em `docs/loja/descricao-lojas.md`. Briefing de arte final (ícone, prints de loja, feature graphic) em `docs/design/briefing-antigravity.md`, pronto pra produção, ainda não enviado.

## 20/11/2026
- **Licença dos dados de regras fechada: CC BY-SA 4.0.** Cobre os guias de evento (passos, prazos, resumos e a curadoria das fontes oficiais), em `docs/pesquisa/guia-*.md` e `app/src/data/`. Mesmo motivo do copyleft no código (05/10, revisado 12/11): quem reusar ou modificar os guias precisa manter aberto e dar crédito ao Acervo. CC BY-SA é o padrão pra conteúdo e compilação de dados, não pra código-fonte (é a mesma licença da Wikipédia), por isso ficou separada da GPL-3.0/AGPL-3.0 do código. A lei, decreto ou norma citada continua sem dono nenhum (LDA art. 8º, IV, ato oficial não tem direito de autor); a licença protege só o trabalho de seleção, resumo e organização feito pelo Acervo, nunca o texto oficial em si. Registrado também em `README.md`, seção "Licenças".

## 22/11/2026
**Lançamento aprovado: crescimento 100% orgânico, sem anúncio pago, sem rede social obrigatória, sem parceria paga.** Motivo: guerra de lance de anúncio deixa a divulgação cara, e pagar criador pra falar do app está fora. A pesquisa (interna, fora do repositório público) trouxe 3 casos reais, fonte primária, de app solo que saiu de zero sem anúncio nem parceria: Lucas Montano ("Finanças Pessoais", BR, ASO de intenção literal + resposta rápida a avaliação da loja, 1 milhão+ de download orgânico), Kris Chase (PeptIQ, calculadora grátis no site que funilava busca do Google pra loja), Rasty Turek (Vaultaire, artigo técnico de SEO em vez de anúncio). Com isso, ela decidiu seguir com o Acervo e lançar de verdade. Estratégia aprovada: ficha da loja com palavra exata de busca (não nome criativo), pequenas calculadoras de prazo no site do Acervo funilando busca do Google, sync vendido como "backup com restauração em 1 clique" e "sincronização da família". Conta real: conversão de grátis pra pagante costuma ficar entre 1% e 3% nesse tipo de app (dado RevenueCat).
**Único bloqueio pro lançamento de verdade: contas de desenvolvedor Apple e Google**, ainda não abertas. Isso é ação dela (cadastro e pagamento são dela), não tarefa que se resolve sozinha pesquisando.

## 22 a 23/11/2026
**Monetização reaberta e fechada: pagamento único vira a peça central, não assinatura.** Rodada 2 do discoveryzão (mesma pesquisa, aprofundada) trouxe a conta que decidiu: com crescimento orgânico devagar (50 a 200 download/mês no primeiro ano), assinatura a R$9,90/mês precisa de ~50 mil usuário ativo pra virar receita relevante, anos pra chegar lá sem verba de tráfego. Pagamento único chega lá com uma fração do volume. Decidido:
- **Assinatura de sincronização: R$10/mês** (quem preferir mensal).
- **Acesso vitalício: R$149** (pagamento único, puxa a maioria, ~15 meses de assinatura equivalente, justificado pelo escopo do Acervo cobrir a vida adulta inteira, não só uma categoria).
- Risco de custo de servidor descartado: Acervo sincroniza só texto (SQLite/JSON), banco de um usuário fica abaixo de 100 KB, custo de infraestrutura pra milhares de usuário é fração de centavo por usuário/ano.

**Ficha de loja fechada** (nome do app "Acervo" nunca mudou, isso é só o campo de título/subtítulo da loja):
- Título: "Acervo: Prazos e Documentos"
- Subtítulo: "Multas, leis e certidões"
- Palavra-chave (Apple, 100 caracteres): ver `docs/loja/descricao-lojas.md`

**Primeiro usuário sem anúncio, plano concreto:** comunidade onde a dor já existe (BabyCenter Brasil, grupo de pai de primeira viagem, TabNews pro público técnico), avaliação pedida só depois de uso real (nunca popup na abertura), pedir pra amigo e família de verdade testar e avaliar é prática normal e aceita pelas lojas, não é fraude, desde que a pessoa use de fato antes de avaliar e não seja tudo no mesmo dia.

**Achado novo que entra no cronograma:** Google Play exige, desde novembro de 2023, teste fechado com 12 a 20 testador por 14 dias seguidos antes de liberar conta de pessoa física pra produção. Isso empurra o cronograma de lançamento, precisa de gente de verdade testando por 2 semanas antes de ir pro ar.

## 24/11/2026
**Sync cifrado de ponta a ponta: implementado, não é mais só decisão no papel.** Cliente (`app/src/sync/`: criptografia AES-256-GCM, pareamento sem conta por código único, cliente que envia/baixa/mescla) e servidor (`sync-server/`, Cloudflare Worker + D1) escritos e testados. Testado de ponta a ponta de verdade com `wrangler dev --local` + curl, não só typecheck: pareamento entre dois tokens, envio e download do blob, autenticação recusando token ausente/inválido, texto e binário aleatório íntegros na volta. Um bug real apareceu só nesse teste manual (D1 local devolve BLOB como array comum em vez de ArrayBuffer, `new Response()` saía vazio sem erro nenhum) e foi corrigido (`paraBytes()` em `sync-server/src/index.ts`). Falta só o deploy de verdade (ação dela, ver `sync-server/README.md`) e a tela de pareamento já existe no app (`SincronizacaoScreen`).

## Decisões abertas
1. Pontas que ficaram sem fonte mesmo na reconferência de 18/11 (listadas em cada arquivo, seção "Não verificado"): texto literal de algumas IN/resoluções bloqueadas por CAPTCHA ou login, data exata de 2026 do calendário eleitoral (TSE bloqueou leitura automatizada), prazo médio real de análise de marca no INPI.

## Resolvidas, fora de dúvida
- **Nome:** Acervo (05/10/2026, reconfirmado 10/11).
- **Recorte da v0.1:** família como herói, guias filho/sinistro/multa (05/10/2026, reconfirmado 10/11).
- **Licença do código:** GPL-3.0 no app, AGPL-3.0 no servidor de sync, sem CLA (05/10 e revisado em 12/11/2026).
- **Licença dos dados de regras:** CC BY-SA 4.0 (20/11/2026).
- **Estados do primeiro pacote:** Pará e São Paulo (05/10/2026, reconfirmado 10/11).
- **"Notas" no radar distante:** removido, não é mais dúvida (10/11/2026).
- **Repositório GitHub:** já se chama `acervo`, renomeação feita.
- **Sync cifrado de ponta a ponta:** sim, implementado e testado (12/11 decisão, 22-23/11 pagamento único + arquitetura, 24/11 código e teste de ponta a ponta).

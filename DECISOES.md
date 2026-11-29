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

## 25/11/2026, noite

**Discoveryzão completo, pedido dela em sessão: "pesquisa como é que se cria um app, vamos em partes, calma".** Antes de desenhar tela nova, rodou o processo padrão de produto (discovery → mapa de navegação → wireframe → design de alta fidelidade → construção), com aprovação dela em cada etapa:
- **Mapa de navegação**, achando o que faltava: onboarding, detalhe de pendência, Ajustes geral, busca de guia novo, estado de erro. Aprovado por ela ("Bate, segue pro wireframe").
- **Wireframe de baixa fidelidade** das 5 telas, sem cor de marca. Aprovado ("Segue").
- **Design de alta fidelidade** das mesmas 5, com a identidade real do `DESIGN.md`.

**Depois, ela pediu autonomia total, com dois pedidos que batiam de frente com decisão já fechada dela mesma:** "já faz a versão 2, bota feature" contra a largura fechada de 05/10 ("nenhuma área nova antes da v1 existir"), e "anúncio" contra o crescimento 100% orgânico de 22/11. Decisão tomada na hora, documentada aqui pra ela conferir: terminar a v1 de verdade (as 5 telas do mapa) em vez de abrir frente nova, e fazer material de venda orgânico (texto de loja, site), nunca anúncio pago.

**As 5 telas construídas e testadas de ponta a ponta no preview web:**
- **Primeira abertura**: 3 passos, símbolo real do app, sem conta nem permissão pedida.
- **Detalhe da pendência**: Central para de concluir na hora ao tocar; abre a tela com "de qual guia veio" (coluna nova `origem_guia_id` em `pendencias`), marcar concluída, adiar 7 dias, apagar com confirmação.
- **Ajustes**: vira o hub de config (saiu da aba Sync, que agora é só um item dentro). Sincronização, Tema (guardado, pintar a tela fica pra depois, por isso "em breve" no rótulo), Exportar meus dados (JSON local via `expo-sharing`, a ficha de emergência fica de fora de propósito), Sobre o Acervo, Apagar todos os dados.
- **Guias por evento**: busca por texto; quando não acha, pede pra guardar o pedido localmente (`config.pedidos_guia`), sem prometer aviso que o app não tem como cumprir ainda.
- **Estado de erro genérico** (`TelaErro`), ligado em Central e Ficha de emergência.

**Achado ao caminho, corrigido:** o texto de loja (`docs/loja/descricao-lojas.md`) e a landing page (`site/index.html`) ainda falavam só dos 3 primeiros guias (filho, sinistro, multa); os 12 já estavam integrados desde 19/11. Os dois corrigidos.

**Deixado pra ela, nada feito sozinho:** contas de desenvolvedor Apple/Google e pagamento delas (único bloqueio real pro lançamento, já registrado em 22/11); os 12 a 20 testadores do teste fechado do Google Play; deploy de verdade do servidor de sync no Cloudflare (ela roda o comando, `sync-server/README.md`); refresco dos 5 prints de loja e do `feature-graphic-play.png` pra refletir a barra de abas e as telas novas, que é trabalho de design de divulgação e por isso vai pro Antigravity, não fica comigo. Nada commitado: o diff inteiro de hoje está no working tree, esperando ela revisar.

## 26/11/2026

Ela perguntou "o que mais você pode tocar?" (tudo que restava em `pendencias.md` item 40 é ação dela: conta de loja, testadores, deploy, arte). Dois itens que não dependiam disso, feitos sem pedir:

- **Política de privacidade escrita e publicada** (`site/privacidade.html`), lacuna real: nenhuma das duas lojas pode publicar ficha sem esse link, e só existia uma frase solta sobre "aviso de privacidade" dentro do app. Texto fecha com fato real (local-first, sem conta, sync E2EE AES-256-GCM, ficha de emergência nunca sincroniza, zero SDK de analytics de terceiro). Linkada no rodapé do site. Falta só colar a URL final nas duas lojas quando o site subir.
- **Teste do banco local** (`app/src/db/index.test.ts`, 32 casos: config/upsert, CRUD de pendência, `aplicarPendenciaDoSync` last-write-wins, ficha de emergência, `apagarTodosOsDados`) e de `exportarDados.ts` (5 casos). Rodam contra SQLite de verdade em memória (`node:sqlite`, embutido no Node 22+), não um mock método a método, por isso pegam erro de SQL real (CHECK, UPSERT, ALTER TABLE duplicada). Suíte inteira: 7 arquivos, 57 testes, `npx tsc --noEmit` limpo.
- **Achado nos testes, decidido por ela (Sim, fecha):** `apagarTodosOsDados()` (`app/src/db/index.ts`) zerava pendências e ficha de emergência mas não zerava a tabela `config`; `onboarding_visto` e `pedidos_guia` sobreviviam a "Apagar todos os dados". Corrigido: a função agora inclui `DELETE FROM config` também. Teste atualizado pra cobrar o novo comportamento. Suíte continua 57/57, `tsc` limpo.
- **Achado de infraestrutura de teste, sem efeito no app:** mockar `expo-file-system` com `jest.mock` só funciona se o `require('./exportarDados')` for tardio (dentro do teste), não um `import` no topo do arquivo, nessa combinação de babel-preset-expo + TypeScript o `File` nativo de verdade vazava por baixo do mock com import no topo. Documentado em comentário no próprio teste, pra não se repetir achando que é bug do app.
- **Cabeçalho de licença em cada `.ts`** (pedido dela): `SPDX-License-Identifier` + copyright nos 34 arquivos `.ts` de `app/src` e `sync-server/src`. GPL-3.0-only na maioria, AGPL-3.0-only em `sync-server/src/index.ts`, e os 12 arquivos de conteúdo de guia (`app/src/data/guias/*.ts`, exceto `index.ts`) ganharam uma terceira linha apontando o CC BY-SA 4.0 do conteúdo curado, conforme já fechado no README. `tsc --noEmit` e a suíte (57/57) seguem limpos depois do cabeçalho.
- **Revisão de segurança pedida por ela**, focada em criptografia (`sync/criptografia.ts`, `pareamento.ts`, `clienteSync.ts`), banco local (`db/index.ts`), exportação (`exportarDados.ts`) e o worker de sync (`sync-server/src/index.ts`). Sólido em tudo, menos um ponto real:
- **Corrigido (ela aprovou, "Sim, implementa"): pareamento exigia só o `householdId`, nunca a chave.** `POST /pareamento/entrar` só checava se o id existia; quem descobrisse só o id (print parcial do código, cola em chat) ganhava token de aparelho com leitura e escrita no `/sync` daquela casa, podendo sobrescrever o blob de verdade (sem versão anterior guardada, a perda seria definitiva). Não vazava conteúdo (continua cifrado), mas destruía a sincronização de quem é de verdade. Corrigido com um verificador: `calcularVerificador` (`app/src/sync/pareamento.ts`) tira um HMAC-SHA256 da chave, nunca a chave em si, e os dois lados (`clienteSync.ts`) passam a mandar esse verificador tanto em `/pareamento/iniciar` quanto em `/pareamento/entrar`. O servidor (`sync-server/src/index.ts`) guarda o verificador na tabela `households` (coluna nova na migration `0001_init.sql`, nada deployado ainda então editei a migration direto) e só deixa entrar comparando em tempo constante; id inexistente e verificador errado devolvem a mesma mensagem de erro, pra não dar pista. Testado de ponta a ponta com `wrangler dev --local` + `curl` (iniciar sem verificador, entrar com verificador errado, entrar certo, sync completo), não só typecheck. Suíte do app: 60/60, `tsc --noEmit` limpo nos dois lados (`app` e `sync-server`).

Ela deu autonomia pra seguir no app depois disso. Continuei sozinho, sem comitar nada:

- **Mais teste, nos arquivos que ainda não tinham:** `base32.test.ts` (6 casos, a codificação que carrega a chave e o householdId no código de pareamento, sem teste próprio até então, só coberta de raspão), `fichaEmergencia.test.ts` (8 casos, a notificação fixa do Android que mostra tipo sanguíneo/alergia/contato na tela de bloqueio) e `fichaEmergenciaIOS.test.ts` (3 casos, o widget do iOS). Os arquivos de `app/src/data/guias/` continuam sem teste individual, mas `index.test.ts` já varre todos os 13 e confere estrutura, fonte e data de cada passo, redundância não ajudaria. Suíte: 10 arquivos, 77 testes, `tsc` limpo.
- **O achado do `jest.mock` + import no topo não é exclusivo do `expo-file-system`:** apareceu de novo mockando `react-native` (`Platform.OS`) nos dois testes de notificação, mesmo sintoma (propriedade undefined). Mesma correção (import tardio via `require`, depois do `jest.mock`). Vale generalizar: qualquer novo teste que mocka um pacote externo (não um arquivo local do projeto) deve usar `require` tardio por padrão, não `import` no topo, nessa combinação de babel-preset-expo + TypeScript.
- **Rascunho dos 3 posts de comunidade** já planejados em `descricao-lojas.md` (`docs/loja/posts-comunidade.md`): TabNews, BabyCenter/grupo de pais e Show HN, título e corpo prontos, passados pelo humanizer. Nenhum postado. Cada um lista o que falta pra poder ir ao ar (TabNews e Show HN travam no repositório `acervo` ainda privado e no site fora do ar; BabyCenter trava na loja, que precisa da conta de desenvolvedor e do teste fechado do Google Play).
- **Revisão de bug em `screens/` e `logic/` (agente), dois achados reais:**
  - **Corrigido: sync perdia o vínculo com o guia de origem.** `aplicarPendenciaDoSync` (`app/src/db/index.ts`) tinha `origem_guia_id` fora da lista de colunas do `INSERT OR REPLACE`; como esse comando reescreve a linha inteira, toda pendência vinda de outro aparelho (ou reaplicada no próprio aparelho num sync seguinte) perdia esse vínculo e o card "de qual guia veio" desaparecia da tela de detalhe, mesmo a pendência tendo nascido de um guia. `criarPendencia` já fazia certo, só o caminho do sync estava faltando. Corrigido (coluna adicionada, com `?? null` igual o resto do arquivo faz pra evitar passar `undefined` pro SQLite, que `tsc` pegou na hora). Teste novo cobrando isso em `db/index.test.ts`. Suíte: 78/78, `tsc` limpo.
  - **Decidido por ela (opção a: "tira a data do id, sobrescreve na marcação de novo"):** `marcarEvento` (`app/src/logic/marcarEvento.ts`) gravava a data do evento dentro do id da pendência (`guia.id-passo.titulo-data`); marcar o mesmo guia de novo com data corrigida nascia um segundo conjunto de pendências, o primeiro (com a data errada) ficava esquecido na Central. Corrigido: id agora é só `guia.id-passo.titulo`, sem a data; marcar de novo sempre sobrescreve (via `INSERT OR REPLACE`, que `criarPendencia` já fazia), inclusive reabre uma pendência já concluída com a data nova. Ela topou o efeito colateral sabido: isso também significa que marcar o MESMO guia duas vezes de propósito (segundo filho, segundo sinistro) sobrescreve em vez de abrir um segundo conjunto, não existe hoje um jeito de ter os dois ao mesmo tempo. Teste atualizado em `marcarEvento.test.ts` (id sem data, e id igual entre duas marcações do mesmo guia). Suíte: 79/79, `tsc` limpo.

## 29/11/2026
**Site de guias da vida adulta, aprovado por ela ("aprovo, constrói sem pena tudo isso").** Ideia dela no mesmo dia: juntar os guias do Acervo num site público; a busca do Google, do Bing e das IAs cai no guia, a pessoa usa de graça e o fim de cada guia leva ao app. Começa no Brasil, exterior depois. Pesquisa de concorrente e de procura em `docs/pesquisa/site-guias-proposta.md` (não achei nada no Brasil que junte guia por momento da vida, linguagem leiga, ilustrado, neutro e com app; o modelo mais perto é o GOV.UK "step by step").
- **Arquitetura aprovada:** 7 categorias (Família, Perda e luto, Casa, Trabalho e renda, Documentos e golpe, Carro e trânsito, Consumo) e 10 primeiros guias, todos saídos dos guias já conferidos do app.
- **Modelo de página aprovado:** pergunta da busca como título, "com pressa? pule pra cá", **linha do tempo** dos prazos com calculadora de data (ela amou), passos numerados com selo de tipo de prazo e fonte, "o que vão te pedir" marcável e imprimível, cuidados, perguntas frequentes, quando procurar ajuda, fecho no app, "o que ainda não conferimos".
- **Fonte única:** cada passo do site aponta pro passo do app (`de:`); fonte, tipo de prazo e data vêm de `app/src/data/guias/`. O build quebra se o título não existir. Passo que o app não tem entra só com fonte da pesquisa; item `[terceiro]` aparece como "orientação, sem lei lida", nunca como prazo da lei.
- **Ilustração: traço à mão da Cafuaçu** (escolha dela), com um nó colorido do Acervo em cada desenho. Exceção registrada no `DESIGN.md`, seção 8, só pro site.
- **Endereço:** Pages primeiro (escolha dela); domínio próprio depois, com redirecionamento. O nome `acervo.pages.dev` já era de outra conta: o Cloudflare deu **`acervo-1ys.pages.dev`**.
- **Lista de espera:** Brevo, em conta separada da Cafuaçu (escolha dela). A função `site/functions/api/espera.js` precisa de `BREVO_API_KEY` e `BREVO_LISTA_ID` no Cloudflare; sem elas o formulário diz "a lista ainda não abriu", nunca finge sucesso. A lista também serve pra recrutar os 12 a 20 testadores do Google Play.
- **Busca:** sitemap, `robots.txt` liberando os robôs de IA, `llms.txt` e `llms-full.txt` (texto inteiro dos guias em Markdown), dados estruturados Article + FAQPage + BreadcrumbList, chave IndexNow pro Bing em `site/public/`.
- **Site vivo (pedido dela, mesmo dia: "conferência semanal em tudo"):** `site/fontes.json` (e `/fontes.json` no ar) lista cada passo de cada guia com o link oficial, o que ele sustenta, o tipo de prazo, se foi lido e a data da conferência, mais a lista de links únicos. É gerado no build, nunca à mão. A tarefa `conferencia-semanal-fontes-oficiais` (segunda às 8h, só lê e avisa) usa esse arquivo. Dos 103 passos, 39 não têm link (orientação de terceiro ou passo do app sem URL) e por isso ficam fora da checagem automática.
- Site em Astro + GSAP (`site/`); a landing antiga e a privacidade em HTML puro ficaram em `site/_antigo/` como referência.

**Publicado em 29/11/2026, com o ok dela ("Publica"):** https://acervo-1ys.pages.dev, projeto `acervo` no Cloudflare Pages, deploy direto com `wrangler pages deploy` (sem Git ligado). 22 URLs no sitemap, avisadas ao Bing pelo IndexNow (202). Conferido no ar: as 15 rotas respondem, 404 certo, canonical e FAQPage no HTML, lista de espera respondendo 503 até a chave do Brevo entrar. A política de privacidade já tem URL pras lojas: https://acervo-1ys.pages.dev/privacidade.

**Corrigido no app, com o ok dela ("Corrige no app"):** o passo "Concluir o inventário" (`app/src/data/guias/pensaoMorteInventario.ts`) dizia "12 meses do óbito" e gerava pendência com `prazoMesesAPartirDoEvento: 12`. O CPC art. 611 (conferido no texto da lei) diz "instaurado dentro de 2 meses, a contar da abertura da sucessão, ultimando-se nos 12 meses subsequentes": os 12 meses contam da abertura do inventário, não do óbito, e a pendência vencia cedo demais. O passo perdeu o prazo automático (fica só pra consulta, mesma regra dos outros prazos que contam de outra data) e o texto virou "Depois de aberto, o inventário precisa terminar nos 12 meses seguintes. O juiz pode prorrogar." Abrir em 2 meses continua gerando pendência. Teste novo em `app/src/data/guias/index.test.ts` trava isso. Suíte 80/80, `tsc` limpo.

## 29/11/2026, parte 2: leva 2 do site e correção do inventário
**Pedido dela:** tudo no GitHub dela ("pode commitar tudo") e "subir várias coisas no site de uma vez" pra revisar tudo junto. Feito no ramo `site-guias`.
- **10 guias novos.** Quatro saem de guias que o app já tinha: acidente de carro, direitos da gestante, registrar marca no INPI e diploma digital. Seis são pesquisa nova, lida na fonte oficial em 29/11 (Planalto, CNJ, STF), cada uma com arquivo próprio em `docs/pesquisa/`: seguro-desemprego, CNH vencida, união estável, casamento civil, divórcio extrajudicial e segunda via de certidão. Esses seis ainda **não estão no app**: entrar no app pede o ok dela, como em 18/11.
- **Página `/prazos`:** todos os prazos de todos os guias numa tabela, gerada dos guias, com tipo e fonte.
- **Contador "fontes oficiais lidas"** passa a contar documento único (pelo link), não citação; antes inflava (o diploma mostrava 9, são 6).
- **Corrigido no app e no site, achado pelo agente do divórcio e lido por mim no CNJ** (https://atos.cnj.jus.br/atos/detalhar/179, 29/11/2026): a Resolução CNJ 35/2007, com os arts. 12-A e 12-B incluídos pela Resolução 571/2024, permite inventário em cartório com herdeiro menor ou incapaz (parte paga em fração de cada bem, Ministério Público a favor) e com testamento (juiz autoriza na ação de abertura, sentença definitiva, todos capazes, de acordo e com advogado; testamento que reconhece filho fica na Justiça). E o art. 15, na redação da Resolução 695/2026, tirou a exigência do ITCMD pago antes da escritura. O app dizia "sempre judicial, sem exceção na lei": o passo virou "Inventário em cartório: a regra do CPC" e ganhou dois passos novos, "Exceções do CNJ: herdeiro menor e testamento" e "Cartório não exige o ITCMD pago antes da escritura" (tipo regulamento). O texto do ITCMD no app deixou de citar 8% (número ainda não lido na letra da resolução do Senado). Suíte 80/80, `tsc` limpo.
- **Publicado e no GitHub:** leva 2 no ar em acervo-1ys.pages.dev (33 URLs, IndexNow 200). Tudo de 25 a 29/11 está no ramo `site-guias`, PR lavinialencar/acervo#19, pra ela revisar de uma vez e juntar ao `main`.
- **Pendente:** os passos de sinistro no app (Lei 15.040/2024) não têm link da lei; o Planalto não responde pelo terminal daqui, e o link não entra de memória.

## 29/11/2026, parte 3: leva 3 do site ("vai evoluindo o site SEM PENA")
PR 19 juntado ao `main` com o "sim" dela. Leva 3 no mesmo ramo `site-guias`, publicada e em PR novo pra revisão de uma vez.
- **8 guias novos, pesquisa lida na fonte em 29/11** (arquivo por tema em `docs/pesquisa/`): rescisão, FGTS, nome sujo, aluguel (inquilino), auxílio por incapacidade e perícia do INSS, BPC/LOAS, testamento, pensão alimentícia. Site com **28 guias, 427 passos, 389 lidos na fonte, 102 links oficiais, 118 prazos** em `/prazos`. Nenhum desses 8 está no app (entrar no app pede o ok dela).
- **Imagem de compartilhamento por guia** (`/og/<slug>.png`, 1200x630): título, desenho, mini linha do tempo e data de conferência, texto em vetor com a Inter (opentype.js + sharp), sem depender de fonte instalada.
- **Botão "Mandar pra alguém no WhatsApp"** no topo de cada guia.
- **`/novidades` e RSS `/novidades.xml`:** toda correção e guia novo, com data. É a parte visível do "site vivo".
- **Relacionados automáticos:** cada guia completa até 4 links com guias do mesmo assunto.
- **Inter servida pelo próprio site** (`@fontsource/inter`), sem Google Fonts: mais rápido e sem chamada a terceiro.
- **Páginas de texto alinhadas à esquerda** com o topo (O que mudou, Como conferimos, Privacidade), não mais coluna estreita centralizada (gosto dela já registrado).
- **Selo da Súmula 548 do STJ** (5 dias úteis pra tirar o nome) trocado de "prazo da lei" pra "regra do órgão": súmula não é lei.
- **Achados dos agentes, registrados nos guias:** a Lei 15.265/2025 limita o auxílio pelo Atestmed a 30 dias, e o INSS informa até 90 (o guia mostra os dois); a página de perguntas do MTE diz que a multa por atraso da rescisão é 1 salário mínimo, mas a CLT art. 477 § 8º diz "salário" do empregado (o guia segue a CLT).
- **Limites de leitura:** o Planalto recusa conexão direta pelo terminal; os agentes leram por citação literal e conferiram com a cópia local. O CPC só abre até o art. 737 por esse caminho.

## 29/11/2026, parte 4: SEO e leitura por IA ("já cria o SEO e ser achado por IA")
Feito num worktree separado (`site-seo`), pra não atropelar a sessão da leva 4, e publicado.
- **Conferido no ar:** GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended, Googlebot e Bingbot recebem 200 (o Cloudflare não bloqueia robô de IA neste projeto).
- **`/guias/<slug>.md`:** cada guia em Markdown, com fonte, tipo de prazo e data por passo, anunciado no `<head>` (`rel="alternate" type="text/markdown"`) e no `llms.txt`. Fica fora do índice do Google (`X-Robots-Tag: noindex`) pra não duplicar a página.
- **Dados estruturados:** Organization em toda página; nos guias, Article com palavras-chave, cobertura Brasil, público e `speakable`, mais HowTo (passos e documentos), FAQPage e BreadcrumbList; ItemList nas categorias. 0 JSON-LD inválido no build.
- **`hreflang` pt-BR** e x-default, pronto pro dia de ter versão em outro idioma.
- **Sitemap com a imagem de cada guia**; **robots.txt** com os robôs de IA nomeados e liberados.
- **Depende dela:** Google Search Console (verificar o site e mandar o sitemap) e Bing Webmaster Tools (dá pra importar do Search Console). O Google não aceita mais aviso de sitemap sem a conta.

## 29/11/2026, parte 5: leva 4 do site, temas pelo autocompletar do Google
Ramo `site-leva-4`, a partir do `main` (já com o SEO da parte 4), publicado e em PR pra ela revisar de uma vez.
- **Escolha pelo autocompletar do Google** (script em `docs/pesquisa/scripts/autocompletar-google.py`, método e números em `docs/pesquisa/site-leva-4-autocompletar.md`): dos 8 temas candidatos, 7 entraram. Conta e Pix pra menor ficou de fora: procura menor e quase toda puxada por marca de banco.
- **7 guias novos, pesquisa lida na fonte em 29/11** (arquivo por tema em `docs/pesquisa/`): quem precisa declarar imposto de renda, financiamento e consórcio de imóvel (só documentos e prazos), Carteira de Trabalho Digital e primeiro emprego, licença-paternidade, passaporte, título de eleitor (tirar e regularizar) e plano de saúde que negou cobertura. **164 passos, 160 lidos**; as 4 orientações são do título de eleitor (o TSE bloqueou a leitura; entram a Agência Senado e a Agência Brasil citando o TSE). Site com **35 guias, 591 passos, 550 lidos, 141 links oficiais, 170 prazos**. Nenhum dos 7 está no app.
- **4 desenhos novos** no traço seco (passaporte, urna, estetoscópio, recibo) e frases das categorias com os temas novos.
- **Linha do tempo no celular:** o selo desce pra baixo do prazo (rótulo longo ficava espremido em 4 linhas, inclusive nos guias antigos), e a legenda passa a explicar "regra do órgão".
- **Achados lidos na fonte:**
  - ANS: a RN 395/2016 foi revogada pela RN 623/2024 (em vigor desde 01/07/2025): negativa por escrito mesmo sem pedir, resposta em 5 ou 10 dias úteis, reanálise pela Ouvidoria em 7 dias úteis. Pela RN 657/2025, a falta do protocolo não impede a NIP desde 01/05/2026. O STF (ADI 7265, 18/09/2025) exige 5 critérios juntos pra cobertura fora do rol, e a Lei 14.454/2022 usa "ou": o guia mostra os dois, o do STF como entendimento do tribunal.
  - Licença-paternidade (Lei 15.371/2026 lida inteira): os números do app batiam, mas faltavam a condição do Empresa Cidadã (pedir em até 2 dias úteis depois do parto, com orientação sobre paternidade responsável) e a consequência da meta fiscal (os 20 dias só a partir do segundo exercício seguinte ao cumprimento). **Corrigido no app** (`app/src/data/guias/filho.ts`: texto, fonte com a CLT art. 473, III, link da lei e data de conferência; deixou de ser "não verificado") e no guia do bebê. A pesquisa do pré-natal dizia "exercício seguinte" e foi corrigida. Suíte 80/80, `tsc` limpo.
  - Código Eleitoral: o impedimento de pegar empréstimo em banco público sem quitação foi revogado pela Lei 14.690/2023.
  - Consórcio: a Resolução BCB 285/2023 substituiu a Circular 3.432/2009 pros grupos formados desde 01/07/2024.
  - Lei 15.270/2025: o que muda na declaração de 2027 (redução até R$ 60 mil no ano, imposto mínimo acima de R$ 600 mil). Os critérios de quem é obrigado em 2027 ainda não saíram.
  - Cuidado com a cópia local `leis-brasil`: o Decreto 5.978/2006 lá é o texto original (passaporte de 5 anos); o vigente diz 10 anos, pela redação do Decreto 8.374/2014.
- **Bloqueios:** TSE e TREs (403); Caixa (laço de redirecionamento, a lista de documentos da Caixa ficou de fora); texto da IN RFB 2.312/2026 (DOU 404, usadas as respostas oficiais da Receita); sistema de normas da ANS (só com JavaScript, lido no Saúde Legis do Ministério da Saúde).
- **Publicado:** 49 URLs no sitemap, todas respondendo 200; IndexNow 200.
- **Corrigido no caminho:** o commit do SEO tinha levado um atalho `app/node_modules` pro git e, ao juntar, a pasta real do app foi trocada por ele. Tirado do git (PRs 21 e 22) e dependências reinstaladas com `npm ci`.
- **Pendente dela:** os 7 guias novos entrarem no app, somados aos 14 de antes.

## 29/11/2026, parte 6: plano de crescimento orgânico, SEO e busca por IA ("o orgânico aqui precisa liderar")
Sessão própria, ramo `site-organico`. Plano inteiro em `docs/seo/plano.md`, passo a passo das contas em `docs/seo/ligar-contas.md`, dados em `docs/seo/dados/`.
- **Retrato:** o Google e o Bing têm **0 páginas** do Acervo no índice (`site:` vazio nos dois). O site está pronto por dentro (Lighthouse no celular 100 de desempenho, SEO e boas práticas) e invisível por fora: falta o Search Console, o Bing Webmaster e qualquer link de fora.
- **Quem ganha hoje as 25 perguntas dos guias:** Serasa (13 vagas de top 5), Jus.com.br (11), Migalhas (8), Caixa (6), Meutudo (5). Cerca de um terço é empresa com produto por trás; das 12 páginas que ganham, 0 linkam a lei e só 2 respondem nas duas primeiras frases. As Visões gerais de IA do Google citam até blog de escritório e post de Facebook: estar no índice e responder direto já basta pra entrar na briga.
- **Corrigido no código:** contraste do cinza claro (`--fraco-mais` 4,1:1 → 5,1:1) e da mensagem da lista de espera (acessibilidade 96 → 100); `lastmod` do sitemap deixa de ser data escrita à mão e sai dos guias e das novidades; `/prazos` vira `<table>` de verdade, mesmo visual; Dataset do `/prazos` com criador, data, cobertura e o `fontes.json` como download.
- **Palavra-chave:** 7,7 mil buscas do autocompletar e 96 perguntas do "as pessoas também perguntam", cruzadas com o texto de cada guia; mapa por guia na seção 3.1 do plano. Maior grupo de busca sem resposta: pensão por morte (30 buscas no guia de quando alguém morre); depois, quanto custa o divórcio em cartório (24).
- **Busca por IA:** o que tem prova é estar no índice (Google e Bing), fonte e número no texto (estudo de Princeton, até +41% de visibilidade), resposta no começo, data visível, menção de marca e quem responde pelo site. `llms.txt` e JSON-LD não têm prova de efeito: ficam, sem investir mais.
- **Medir sem rastrear:** Search Console e Bing Webmaster (o Bing tem, desde fevereiro de 2026, o relatório AI Performance com as citações em IA por página). Leitura só quando ela pedir.
- **Decidido por ela, mesmo dia: "Liga no pages.dev já", "depois migramos para o domínio".** Search Console verificado no `pages.dev` pelo arquivo `site/public/google2581875ec2b82496.html` (precisa ficar no site pra sempre), sitemap enviado, IndexNow com as 49 URLs (200). Publicado do ramo `site-organico` (já com a leva 4 do `main`), junto das correções da auditoria. Pedido de indexação barrado pela cota diária da conta Google; Bing esperando o login dela.

## 29/11/2026, parte 7: chat do app, lançamento, avisos, Documentos e os 21 guias no app
Chat dedicado do app aberto a pedido dela ("abre o chat do app também"), trabalhando no ramo `app-lancamento`, sem mexer em `site/`.
- **Contas das lojas no nome da empresa** (Lavs Criação e Tecnologia Ltda), decisão dela ("Sim, empresa"). Motivo: o teste fechado de 12 testadores por 14 dias do Google vale só pra conta pessoal criada depois de 13/11/2023 (ajuda oficial lida); com empresa, o nome e o endereço dela ficam fora da loja. Pede D-U-N-S (grátis, o mesmo serve pras duas lojas). Passo a passo em `docs/loja/lancamento.md`.
- **Web app primeiro, lojas em paralelo**, decisão dela ("loja? mas não será web app?"). O mesmo código sai pelo navegador, aberto do site de guias. Limites informados uma vez, com o conserto de cada um, em `docs/loja/lancamento.md`.
- **Achado grave, corrigido com o ok dela ("Sim, os dois"):** a ficha de loja e 15 dos 28 fechos de guia do site prometiam aviso de prazo, e 4 prometiam documento guardado no celular; o app não fazia nenhum dos dois.
  - **Avisos de prazo** (`app/src/avisos/`): no app de loja, notificação local agendada, sem servidor, às 9h, 7 dias antes, na véspera e no dia (validade de documento: 30 dias, 7 dias e no dia). Reagenda tudo a cada mudança e ao abrir o app, no máximo 60 avisos (limite de 64 do iOS), os mais próximos primeiro. Permissão pedida só depois de marcar um evento, nunca na abertura. Tocar no aviso abre a pendência. No web app, "Pôr os prazos no meu calendário" (Ajustes) gera um `.ics` com os mesmos alarmes.
  - **Documentos** (`app/src/db/documentos.ts`): o documento é nó `documento` do grafo; a foto ou o PDF fica dentro do banco (tabela `arquivos`), igual no app e no web app, e nunca sincroniza. Validade anotada vira pendência `doc:<id>:validade` com tipo "regra do órgão" (a validade é a que o órgão emissor imprime), provisório até a tela existir. "Apagar todos os dados" leva documentos e arquivos. Falta a tela, que sai com a identidade nova.
  - "Exportar meus dados" passa a funcionar no web app (baixa pelo navegador).
- **Os 21 guias que só existiam no site entraram no app** (ok dela: "Sim, leva"), com **437 passos** em `app/src/data/guias/`, um arquivo por guia: os 14 das levas 2 e 3 e os 7 da leva 4. O site passou a puxar esses passos com `de:` (fonte única); `onde` e o selo de prazo continuam no site. Conferido: o site construído depois da troca saiu **idêntico byte a byte** ao de antes (50 páginas, 0 diferença). App com **33 guias**.
  - **Prazo automático só em 7**, onde o prazo conta mesmo da data que o app pergunta e vale pra todo mundo que usa o guia: rescisão (10 dias pra empresa pagar), CNH vencida (30 dias), auxílio por incapacidade (pedir até o 30º dia), casamento (certificado vale 90 dias), passaporte (taxa vale 5 anos), financiamento (15 dias da intimação) e título de eleitor (60 dias pra justificar). Seguro-desemprego e BPC ficam sem prazo automático porque o prazo muda conforme o caso (doméstico 90, carteira 120; município pequeno 45, grande 90); prazo em dias úteis também fica de fora (o modelo conta dias corridos).
  - O guia ganhou `perguntaData` (a pergunta da data ao marcar, ex.: "Qual é a data de validade da sua CNH?"), vinda do rótulo da linha do tempo do site.
  - Texto de loja atualizado pra 33 guias.
- **Consertos do web app** (achados testando no preview):
  - O `Alert` do React Native não aparece no navegador (confirmação de apagar, "pendências criadas" e erros sumiam): `app/src/logic/alerta.ts` vira `confirm`/`alert` do navegador, e o app de loja segue igual.
  - O seletor de data não aparecia (marcar evento usava sempre hoje): no navegador entra o campo de data do próprio navegador. Data futura só vale quando o guia pergunta outra data (ex.: validade da CNH).
  - **Cópia de segurança completa:** "Exportar meus dados" passa a levar pendências e documentos com a foto ou o PDF (`app/src/logic/copia.ts`), e Ajustes ganha "Importar uma cópia" (seletor de arquivo do sistema, nada de digitar caminho). Serve pro navegador que apaga dado, pra trocar de celular e pra passar do web app pro app de loja. A ficha de emergência continua de fora.
  - O web app pede ao navegador armazenamento persistente ao abrir.
  - **Erro achado no teste e corrigido:** pendência que aponta pra um documento que não veio junto (validade de documento chegando pelo sync, porque documento não sincroniza) quebrava a gravação. Agora fica sem origem.
  - Conferido no preview: CNH com data futura gerou a pendência e a confirmação apareceu; exportar, apagar tudo e importar voltou com as 4 pendências.
- Suíte: **141 testes** (eram 80), `tsc` limpo.
- **Ainda abertos:** no web app, os cabeçalhos COOP/COEP no Cloudflare (o banco do navegador precisa), o manifesto pra instalar na tela de início e a publicação, que só sai com o "publica" dela. No app de loja, `ios.appleTeamId` (sai da conta Apple) e o SQLCipher (cifra do banco, decisão de 05/10/2026, antes de dado real).

## 29/11/2026, parte 8: leva 5 do site e a trava do build ("Leva 5 e trava")
PR 23 (leva 4) juntado ao `main` com o "s" dela. Leva 5 no ramo `site-leva-5`, publicada e em PR.
- **Escolha pelo autocompletar do Google** (mesmo script da parte 5): Bolsa Família (246 sugestões distintas), abono salarial (229), cartão do SUS (226), nova carteira de identidade (223), transferência de veículo (219), 13º salário (216), prova de vida do INSS (212), falta justificada (202). Regularizar CPF (178) ficou de reserva; conta pra menor (148) caiu de novo.
- **8 guias novos, pesquisa lida na fonte em 29/11** (arquivo por tema em `docs/pesquisa/`): **198 passos, 198 lidos**. Site com **43 guias, 790 passos, 750 lidos, 209 links oficiais, 218 prazos**. Nenhum dos 8 está no app.
- **Trava do build** (`site/scripts/conferir.mjs`, dentro do `npm run build` e sozinha em `npm run conferir`): lê o Markdown gerado de cada guia e quebra o build com travessão em qualquer texto (inclusive o que vem do app), frase de conselho, prazo da lei com fonte só de tribunal, desenho ou relacionado inexistente, novidade apontando pra guia inexistente e data de conferência no futuro. Avisa sem quebrar: rótulo longo na linha do tempo, título e descrição compridos, ordem repetida, passo lido sem link. Testada com um build adulterado (pegou os 3 erros plantados); no site real, 0 erro.
- **Linha do tempo:** o campo de data só aparece quando algum marco dá pra calcular (6 guias mostravam o campo sem calcular nada); 6 rótulos longos dos guias antigos encurtados, com o "de quê" no título do marco.
- **3 desenhos novos:** moedas, coração, sacola.
- **Achados lidos na fonte e corrigidos:**
  - Bolsa Família: o Decreto 13.120/2026 subiu os valores a partir de outubro de 2026 (R$ 164 por pessoa, complemento até R$ 691, primeira infância R$ 173, variável R$ 58; linha de renda segue R$ 218). A regra de proteção passou a 18 meses (Portaria MDS 1.191/2026). Calendário extraordinário de dezembro de 2026, de 10 a 14/12, pelo informe do MDS.
  - Abono salarial: a EC 135/2024 trocou o limite de 2 salários mínimos por correção pelo INPC desde 2026, com piso de 1,5 salário mínimo; a Lei 7.998 ainda diz 2. Calendário fixo na Resolução Codefat 1.032/2025; saque de 2026 até 30/12/2026.
  - 13º: o regulamento antigo (Decreto 57.155/1965) foi revogado pelo Decreto 10.854/2021; em 2026, 20/12 é domingo e não achamos norma sobre isso (fica em "não verificado").
  - Contran: a Resolução 1.027/2026 revogou a 809/2020 (ATPV-e sem assinatura à mão; comunicação de venda automática com as duas assinaturas eletrônicas). Vistoria obrigatória e laudo de 30 dias pela Resolução 1.032/2026.
  - SUS: Portaria GM/MS 12.263/2026, CPF como identificador preferencial e falta de documento não impede atendimento.
  - Prova de vida: desde a Portaria MPS 723/2024 conta da última prova processada (a lei ainda fala no aniversário).
  - Licença-paternidade: 20 dias pra criança com deficiência ligada ao Zika (CLT art. 473, § 2º, Lei 15.156/2025), acrescentado ao guia (e, depois do merge com a parte 7, como passo do app em `licencaPaternidade.ts`, que o site puxa com `de:`). A Lei 15.377/2026 obriga a empresa a avisar do direito de faltar pra exame preventivo de câncer.
  - **Corrigido no app** (`perdaDocumentosGolpe.ts`): a 2ª via em São Paulo já sai como CIN e são 5 isenções (faltava erro de emissão); tirado o travessão do texto. (`mudancaEndereco.ts`): na mudança dentro da cidade, os 30 dias são pra comunicar o endereço, e o CRLV muda no próximo licenciamento (CTB art. 123, § 2º). Suíte 80/80, `tsc` limpo.
  - **Corrigido no site:** guia do bebê com o CPF na certidão pela Lei 14.534/2023 (antes, terceiros); perdi meus documentos com as 5 isenções e o link pro guia da CIN.
- **Bloqueios:** Caixa (laço de redirecionamento, de novo), DOU (404 em portarias do INSS e do MS; lidas em cópias oficiais do MS e páginas do INSS), Governo Digital (uma notícia pede login), Planalto pelo terminal (lido por citação literal).
- **Publicado:** 57 URLs no sitemap, todas 200; IndexNow 200. Esse primeiro deploy saiu 5 minutos depois do deploy da sessão de SEO (parte 6) e tirou do ar o arquivo de verificação do Google; refeito com o ramo `site-organico` junto, e o arquivo voltou.
- **Pendente dela:** os 8 guias da leva 5 entrarem no app (os 21 de antes entraram na parte 7).

## 29/11/2026, parte 9: cobrança do sync na estreia
- **Decisão dela: a cobrança entra na estreia** ("Quero na estreia"), contra a recomendação de deixar pra 1.1 (o app não tinha código de cobrança nenhum). Informado uma vez, decidido.
- **Servidor** (`sync-server/`): migration `0002_acesso.sql` (tabela `acessos`: mensal com fim, vitalício e cortesia sem fim), PUT e GET `/sync` só pra casa com acesso (402 com mensagem clara, 503 se a fonte de pagamento estiver fora do ar e não houver nada guardado, nunca "não pagou" por falha de rede), `GET /acesso` pro app saber o estado. Conferência positiva vale 6 horas; vitalício e cortesia não reconferem. Variável `COBRANCA`: "ligada" só no servidor oficial; quem hospeda o próprio servidor sincroniza de graça (AGPL). A fonte de pagamento entra por uma interface (`FonteDePagamento`), ainda sem nenhuma ligada.
- **Testes do servidor:** 8 casos com `node --test` (`npm test`), num D1 de mentira em cima do SQLite de verdade do Node, rodando as mesmas migrations.
- **App:** `ErroSemAcesso` no cliente de sync (402 vira "falta pagar", não erro de código). Suíte do app 142.
- **Números das opções** em `docs/loja/lancamento.md`, seção "Cobrança na estreia": Apple no Brasil 15% (10% + 5%); Hotmart 9,9% + R$ 2,49, que come 35% da mensalidade de R$ 10; RevenueCat grátis até US$ 2.500/mês, depois 1%.

## 29/11/2026, parte 10: RevenueCat como porteiro das compras
- **Decisão dela: RevenueCat** ("Sim, RevenueCat"), em vez de o servidor conferir direto com cada loja. Grátis até US$ 2.500 de receita por mês, depois 1%.
- **Servidor:** `fonteRevenueCat` consulta a API v2 (`/v2/projects/{projeto}/customers/{casa}/active_entitlements`), que não cria cliente ao consultar (a v1 criava). Sem data de fim = vitalício. 404 = casa que nunca comprou. Erro do RevenueCat cai no "tente depois", nunca no "não pagou". Configuração: `REVENUECAT_SECRET` (segredo do Worker, chave v2 só com leitura de clientes), `REVENUECAT_PROJETO` e `REVENUECAT_ENTITLEMENT` (vars). 13 testes no servidor.
- **App** (`app/src/pagamento/`, SDK `react-native-purchases` 12, o mesmo pro iPhone, Android e web app): a compra é da casa (o householdId aleatório é o cliente), oferta com mensal e vitalício no preço da loja, "restaurar compras" (exigido pela Apple). Quem ainda não pareou vira o primeiro aparelho da casa na hora de assinar. Sem chave pública da plataforma, a assinatura aparece como "em breve". A tela da oferta sai com a identidade nova. Suíte do app: **155 testes**.
- **Achado e corrigido:** o `expo-secure-store` não existe no navegador (o módulo web dele é vazio), então o pareamento, e com ele o sync pago, quebrava no web app. No navegador o pareamento vai pro armazenamento do site (`app/src/sync/guardaSegura.ts`).
- **Política de privacidade** (`site/src/pages/_privacidade-corpo.html`): nova seção "Pagamento da sincronização" (Apple, Google, Stripe e RevenueCat, o que cada um recebe), o web app guardando no navegador, e o pedido de remoção também no RevenueCat. Build do site com a trava de conferência: 0 erro.
- **Formulários das lojas:** respostas prontas em `docs/loja/formularios-lojas.md`, com o que precisa ser conferido na hora marcado.
- **Passo dela, pode ser hoje:** RevenueCat em modo de teste (Test Store), passo a passo em `docs/loja/lancamento.md`. Com ele dá pra testar a compra inteira no web app antes de qualquer conta de loja.

## 29/11/2026, parte 11: leva de perguntas frequentes e 3 correções (SEO)
Aprovada por ela ("Sim, começa"; depois "Sim, corrige e publica"). Ramo `site-perguntas`, PR 30, publicado e conferido no ar.
- **117 perguntas novas em 28 guias**, saídas do autocompletar e do "as pessoas também perguntam" do Google (plano de SEO, seção 3.1). 5 agentes pesquisaram; cada resposta tem a fonte oficial lida em 29/11 e o trecho literal em `docs/pesquisa/perguntas/<slug>.md`, com o que ficou de fora e o motivo. Na revisão: 1 pergunta tirada (voto do inquilino, vigência não lida), 2 ajustadas (condição do pedágio de 50%, EC 103 art. 17; atribuição da nota do INSS). 5 títulos com mais de 60 caracteres encurtados.
- **Corrigido, achado pela pesquisa e conferido na fonte:**
  - Multa (app e site): recurso de multa de órgão da União (PRF, DNIT) vai a colegiado especial de presidentes de JARI, não ao CETRAN (CTB art. 289, I e II). O passo do app virou "Recurso à segunda instância". Parcelar no cartão: Resolução Contran 918/2022 (facultativo pro órgão; fora as multas em dívida ativa; o SNE não parcela).
  - Marca no INPI (site): a concessão sai sozinha, sem taxa, pros pedidos deferidos a partir da RPI 2.842, de 24/06/2025 (notícia do INPI; códigos 372 e 373 em R$ 0,00 na Portaria INPI/PR 10/2025). Pedido sem advogado (Lei 9.279, art. 216; procurador só pra quem mora no exterior, art. 217).
  - Gestante (app e site): "mesmo que a empresa não soubesse" passa a aparecer como entendimento do STF (Tema 497). "Mesmo em contrato por prazo determinado" saiu e foi pro naoVerificado: não lemos as decisões.
- **Conferido:** app com `tsc` limpo e 141/141 testes; build do site com a trava sem erro; IndexNow com as 57 URLs (200).

## 29/11/2026, parte 12: preço da sincronização com plano anual
- **Decisão dela:** plano anual de **R$ 129** ("pode ser 129") e o vitalício na casa dos R$ 300 ("tem que ir para a casa dos 300"), pra ele não esvaziar a assinatura. Com o mensal a R$ 10, 12 meses davam R$ 120, menos que o anual; ela fechou **mensal R$ 12,97, anual R$ 129, vitalício R$ 297** ("Sim, esses três"). Base: a pesquisa de preço de 29/11 (pesquisa interna): todo concorrente da App Store do Brasil tem anual; mensal de R$ 7,90 a R$ 15,99; vitalício até R$ 149,90. Substitui os R$ 10/mês e R$ 149 de 22/11/2026.
- **No código:** a oferta do app mostra mensal, anual e vitalício (o preço vem da loja, nunca escrito no código); o servidor chama mensal e anual de "assinatura" (a API do RevenueCat só diz se o acesso tem data de fim). RevenueCat de teste: produto `acervo_sync_anual` ligado ao `sync` e pacote anual na oferta `default`, conferido na API.
- **Atualizados com os preços novos:** política de privacidade, `docs/loja/descricao-lojas.md` e `docs/loja/lancamento.md` (com o que fica com Apple, Google e Hotmart em cada plano).

## 29/11/2026, parte 13: leva 6 do site, linhas retas e checagem no GitHub ("Leva 6 e checagem")
PR 26 (leva 5) juntado ao `main` com o "s" dela. Leva 6 no ramo `site-leva-6`, com o `site-perguntas` (SEO) e o `main` juntos, publicada e no PR 29.
- **8 guias novos pela procura do plano de SEO** (`docs/seo/plano.md`, 3.2): salário-maternidade (288 sugestões), usucapião (278), curatela (273), aviso prévio e pedido de demissão (262 e 254), guarda compartilhada (251), corte de energia (245), compra com arrependimento ou defeito (221 e 221) e pensão por morte. **260 passos, 260 lidos.** Site com **51 guias, 1.050 passos, 1.011 lidos, 249 links oficiais**. Nenhum dos 8 está no app.
- **Linhas retas (regra dela, "Só as linhas"):** linha e nós da linha do tempo sem o filtro de tremida; o filtro `traco` saiu de `Filtros.astro`. Os desenhos das ilustrações continuam à mão. A trava quebra o build se um estilo de interface usar filtro de tremida. `DESIGN.md`, seção 8, atualizado.
- **Checagem no GitHub** (`.github/workflows/checagem.yml`): em todo PR e push no `main`, testes e tipos do app e build do site com a trava. A primeira rodada falhou porque o build do site lê o `tsconfig` do app, que herda do Expo; o passo do site instala as dependências do app antes.
- **Título da linha do tempo alinhado no topo** (com nota longa ficava um vazio acima dele) e 2 desenhos novos (lâmpada, duas casas).
- **Corrigido no app e nos guias antigos, lido na fonte:**
  - Pensão por morte: pra óbitos desde 01/01/2021 vale a tabela da Portaria ME 424/2020 (3 anos abaixo de 22; vitalícia aos 45 ou mais), lida na IN 128 e na página do INSS. O app (`pensaoMorteInventario.ts`), o guia de quando alguém morre e a pesquisa antiga usavam a tabela da lei (44 anos).
  - Salário-maternidade: sem carência pra nenhuma segurada desde 5/4/2024 (STF, ADI 2110; IN 128, art. 195, VI). O app (`filho.ts`) e o guia do bebê diziam que as páginas não batiam; a página do gov.br com 10 meses está desatualizada. O passo do app deixou de ser "não verificado".
  - Arrependimento (CDC art. 49): o guia de cancelar plano dizia "o que vier depois"; virou "conforme o caso".
- **Outros achados:** Lei 15.415/2026 (salário-maternidade pago pelo INSS em até 30 dias, senão provisório e automático); Lei 15.235/2025 (Tarifa Social com 100% até 80 kWh); Provimento CNJ 65/2017 revogado pelo Código Nacional de Normas (usucapião em cartório sem ITBI e com defensor público); cartilha da Senacon de 2026 (frete de volta não é pago por quem desiste).
- **Bloqueios:** site da ANEEL (403; resolução lida no Diário Oficial e conferida com uma compilação de agosto de 2025, aviso no guia), Planalto pelo terminal, DOU (IN 188/2025).
- **Publicado** depois de conferir que o último deploy de produção (5209850, da sessão de SEO) estava dentro do ramo: 65 URLs, todas 200; IndexNow 200; arquivo do Google 200.
- **Pendente dela:** os 16 guias das levas 5 e 6 entrarem no app.

## 29/11/2026, parte 14: os 8 guias da leva 5 no app
- **Pedido dela:** "leva os 8 guias da leva 5 pro app". Abono salarial, Bolsa Família, cartão do SUS, 13º salário, falta justificada, nova carteira de identidade (CIN), prova de vida do INSS e transferência de veículo: **198 passos**, um arquivo por guia em `app/src/data/guias/`. App com **41 guias**.
- O site passou a puxar esses passos com `de:` (fonte única), como na parte 7. Conferido: o site construído depois da troca saiu **idêntico** ao de antes (58 páginas, 0 diferença), e a trava de conferência passou com 0 erro.
- **Prazo automático só no abono** (recurso em até 120 dias do fim do calendário, a data que o guia pergunta). Sem prazo automático porque o prazo muda conforme o caso: Bolsa Família (2 ou 18 meses, conforme a renda), CIN (5 ou 10 anos, conforme a idade), transferência de veículo (30 dias pra quem compra, 60 pra quem vende); o 13º tem datas fixas do ano. Teste trava a escolha.
- Texto de loja atualizado pra 41 guias.

## 29/11/2026, parte 15: os 8 guias da leva 6 no app
- **Ok dela:** "Sim, leva". Aviso prévio e pedido de demissão, compra (arrependimento e defeito), corte de energia, curatela, guarda compartilhada, pensão por morte, salário-maternidade e usucapião: **260 passos**, um arquivo por guia em `app/src/data/guias/`. App com **49 guias**.
- Site puxa esses passos com `de:`. Conferido: site construído depois da troca **idêntico** ao de antes (66 páginas, 0 diferença), trava de conferência com 0 erro.
- **Título repetido resolvido:** o guia de aviso prévio tinha 2 passos "Por escrito: orientação do Ministério do Trabalho" com textos diferentes (pedido de demissão e acordo). No app viraram "... (pedido de demissão)" e "... (acordo)"; no site o título que aparece continua o original (`titulo` no passo).
- **Nenhum prazo automático na leva 6:** compra (7, 30 ou 90 dias conforme o produto e onde comprou), pensão por morte (90 ou 180 dias conforme quem pede; o guia antigo "Faleceu um familiar" já gera essas pendências), energia e maternidade (as datas são de proteção ou de fim de benefício, não de ação), curatela e usucapião (prazos contados de atos do processo). Teste trava a escolha.
- Texto de loja com 49 guias.

## 29/11/2026, parte 16: identidade V2 e mídia kit final ("discutir profundamente identidade")
Sessão de identidade do produto inteiro (app e site), uma pergunta por vez, com pesquisa de referência real (`docs/pesquisa/identidade-v2.md`). Tudo registrado no `DESIGN.md` V2, com o que foi testado e descartado. Produto e público em `PRODUCT.md` (resumo confirmado por ela).
- **Momento de quem usa:** chega no susto, pela busca (site), e fica na rotina, pelo app.
- **Personalidade:** calmo e preciso. Mais contido no luto, um pouco mais de cor no bebê.
- **Voz:** entraram "morreu, não faleceu", sem pêsames, sem parabéns, prazo sem alarme, jargão explicado e "a fonte manda" (quem dita o prazo é a lei; o Acervo só reúne, com o link).
- **O Acervo nunca usa:** botão ou pílula preta, gradiente, mascote, foto de banco, cara de governo, papel como tema, pressão pra baixar o app, humor.
- **Traço à mão em todo o produto** (escolha dela, contra a minha recomendação de deixar só no site), mas **linha sempre reta** ("todas as linhas têm que ser reta normal"; "só as linhas": a ilustração continua à mão).
- **Cor:** azul `#3A4DE8` em pouca dose; o + é o único botão azul cheio, o resto vira contorno azul (pedido dela: o azul cheio pesava dentro do app); prazo da lei sai do vermelho e vai pra tinta com contorno; fundo do desenho azul claro só nos guias de coisa boa.
- **Símbolo:** o grafo de 5 nós saiu. Depois de duas rodadas recusadas (7 símbolos à mão e 5 fontes de título), ela escolheu num painel de marcas reais (Arc, Airbnb, Notion, Medium, Cora, Internet Archive) e, na terceira rodada, o **"a." minúsculo no bloco**, com o ponto azul como ponto final.
- **Fonte:** **Rubik 600 nos títulos**, Inter no corpo, número e rótulo. Archivo Expanded recusada ("cara de IA"); ponto médio como separador também.
- **Mídia kit final:** página de marca com a linha do tempo como espinha, feita com a skill `impeccable`, GSAP (o ponto azul cai no lugar e a espinha se desenha com a rolagem) e texto pelo `humanizer-pt-br`: https://claude.ai/artifact/PgFnRasvxXu5iL1miBSQXo. Canvas de trabalho com todas as pranchas e o caminho até aqui: https://claude.ai/artifact/EQ5PWjAxqXQQyg1CFj8akF.
- **Revisão de acabamento** (revisor da `impeccable`): 8 correções pedidas; 7 aplicadas. A oitava pedia tirar o rótulo de categoria e data de cima do título do guia; ficou, porque ela aprovou o rótulo nessa posição.
- **Nada mudou no código do app nem do site.** A aplicação da V2 está em `DESIGN.md`, seção 11, como pendência.

## 29/11/2026, parte 17: segurança, lista de espera protegida e bateria de testes ("Proteger o formulário")
Auditoria pedida por ela ("segurança do site está boa?", "contra bot como se comporta?", "já fez a bateria de teste?"). Ramo `site-formulario-protegido`, publicado.
- **Segurança, o que já estava bom:** cabeçalhos no ar (HSTS, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy), site estático sem banco nem login, dado marcado pela pessoa só no navegador, mensagem do formulário escrita como texto (sem injeção), chave do Brevo só no servidor, nenhuma chave no histórico do git nem no JS publicado. Falta só a política de conteúdo (CSP), camada extra sem ponto de injeção conhecido hoje.
- **Lista de espera protegida** (`site/functions/api/espera.js`): só aceita envio do próprio site (Origin), campo-isca, verificação de humano do Turnstile conferida no servidor (com o hostname) e confirmação por e-mail do Brevo (`doubleOptinConfirmation`): ninguém entra na lista sem clicar no link, nem robô nem quem inscreve o e-mail de outra pessoa. Fecha por padrão: sem as 4 variáveis, 503. O script do Turnstile só carrega quando a pessoa clica no campo de e-mail. Página `/lista-confirmada` (fora do índice) e parágrafo na privacidade. 14 testes (`npm test`, também na checagem do GitHub). Conferido no ar: envio de outro site e sem origem, 403; do próprio site, 503 (lista ainda fechada).
- **Pra ligar (login dela):** criar o Turnstile no Cloudflare e a lista e o modelo de confirmação no Brevo, rodar `bash scripts/ligar-lista-de-espera.sh` (confere cada chave antes de gravar) e publicar de novo. Passo a passo em `site/README.md`.
- **Bateria de testes em todas as páginas (29/11):** 68 páginas, 2.664 links internos e 835 âncoras sem nenhum quebrado; acessibilidade com o axe (WCAG A e AA) nas 67 páginas, no celular e no computador: 0 violação; nenhum erro de JavaScript. Lighthouse no celular com rede lenta: acessibilidade, boas práticas e SEO 100; velocidade 100 em `/guias`, `/prazos` e nos guias, 84 a 100 na página inicial; peso de 120 a 190 KB por página; sem deslocamento de layout (CLS 0). Uma primeira rodada com o Mac sobrecarregado deu 63 a 65 e foi descartada depois de repetir.
- **A trava agora confere todas as páginas do build** (links internos, âncoras, idioma, título, descrição, um `<h1>`, `alt`), em todo build e todo PR.
- **Design, auditado e não mexido:** as páginas de guia têm cara própria; a página inicial é a que mais parece modelo pronto (metade direita do topo vazia, quase só neutro, mosaico de categorias cinza, "por que confiar" em 3 colunas, parede de 51 cartões). Refazer a inicial espera ela escolher uma direção.
## 29/11/2026, parte 18: repositório aberto ("abre o repositório no GitHub", "Limpa e abre", "Sim, faz assim")
- **https://github.com/lavinialencar/acervo é público.** Antes de abrir, o histórico inteiro foi varrido: 0 segredo (gitleaks e busca pelas chaves dos serviços do projeto), 0 CPF, 0 e-mail pessoal.
- **Histórico limpo antes de abrir:** os commits passaram pro nome dela, sem linha de co-autoria; 9 pesquisas internas (monetização e as `hub-vida-adulta*.md`) e as frases pessoais deste arquivo saíram de todas as versões (guardadas no Br[AI]n). O site e o app não mudaram: testes, tipos e build passaram na versão limpa.
- **Repositório novo, o antigo virou `lavinialencar/acervo-privado`** (privado, com o histórico completo e os PRs antigos). Motivo: num repositório reescrito, as páginas de PR antigas continuam mostrando os commits velhos (documentação do GitHub). **Os números de PR citados acima deste registro se referem ao `acervo-privado`;** no repositório público a contagem recomeça (o PR 35 antigo virou o #1).
- **Regra daqui pra frente:** nenhum checkout feito antes de 29/11 empurra nada pro repositório público; toda sessão clona de novo. Empurrar ramo do histórico velho faria o conteúdo apagado voltar em público.
- **Incidente no mesmo dia:** uma sessão empurrou por engano o ramo `app-lancamento`, do histórico velho, pro repositório público, antes de receber o aviso da troca. O ramo foi apagado com o ok dela ("Sim, apaga"); não tinha PR apontando pra ele e o repositório tinha 0 forks. Os commits soltos ainda abrem por quem tiver o hash, até o GitHub limpar; o pedido de remoção ao suporte do GitHub é dela. O push dos checkouts antigos foi desligado (`git remote set-url --push origin NAO-EMPURRE-historico-velho-use-um-clone-novo`).
## 29/11/2026, parte 19: preço final, ficha da loja, Android principal e afiliado
Decisões dela depois da pesquisa de faturamento de apps parecidos ("Fecha a proposta").
- **Preço final da sincronização:** **R$ 12,97 por mês, R$ 99,90 por ano, R$ 197 vitalício** ("Vale 99,90 e 197"), com desconto em data forte (Ano Novo, Black Friday) por cima do anual ou do vitalício, nunca um preço novo. Substitui a parte 12 (R$ 129 e R$ 297), depois que a pesquisa mostrou o conflito pra ela. Plano família fica como próximo degrau, sem preço. Base: na App Store do Brasil todo app parecido tem anual; mensal de R$ 7,90 a R$ 15,99, anual de R$ 32,99 a R$ 129,90, vitalício até R$ 149,90.
- **Ficha da loja:** título "Acervo: Documentos e Prazos", subtítulo "Vencimento, certidão, rescisão" (sai "Multas, leis e certidões"), palavra-chave da Apple com 99 de 100 caracteres (`docs/loja/descricao-lojas.md`). Mesma lógica de palavra na ficha do Google Play.
- **Android é a loja principal** no lançamento: na pesquisa, a maior parte da receita de apps solo brasileiros parecidos veio da Google Play.
- **Afiliado com 40%, só no vitalício e no anual, vendidos pela Hotmart** ("40% só no vitalício e no anual"); o mensal fica só nas lojas. Conta em `docs/loja/lancamento.md`, seção "Afiliado".
- **Distinção que passa a valer:** o princípio "sem afiliado e sem ganho com indicação" (05/10/2026) é sobre o **app** não ganhar comissão indicando serviço de terceiro pra quem usa. Afiliado que **vende o próprio Acervo** é outra coisa e passa a valer. O app continua sem recomendar compra de nada de fora.
- **Proposta pra ela aprovar antes de construir: código de ativação da compra pela Hotmart.**
  1. A Hotmart avisa o servidor de sync a cada compra aprovada, reembolso ou chargeback (postback com o token da conta, conferido no servidor).
  2. Na compra aprovada, o servidor cria um código curto (10 letras e números) ligado à transação, sem guardar nome nem e-mail de quem comprou.
  3. A página de obrigado da Hotmart leva pra uma página do site que mostra o código daquela compra.
  4. No app, em Sincronização, "Tenho um código": o código liga a casa (o mesmo código aleatório do pareamento). Vitalício sem fim; anual com fim em um ano.
  5. Reembolso ou chargeback: o código perde a validade e a casa perde o acesso que veio dele.
  6. O servidor confere primeiro o que veio da Hotmart e depois o RevenueCat; quem paga por qualquer um dos dois sincroniza.

## 29/11/2026, parte 20: identidade V2 aplicada no app
- **Pedido dela:** "junta o PR 33 e aplica a identidade". PR 33 juntado (o conflito era só neste arquivo; a entrada da identidade ficou como parte 16).
- **Base** (`app/src/theme/tokens.ts`): cores da V2 (linha `#E4E4E8`, `no-escuro`, `no-claro`, `fosco`, `card`, `tinta-2`, verde e âmbar com claro e texto); `fraco-mais` só em ícone. Títulos em **Rubik 600** (`@expo-google-fonts/rubik`), corpo em Inter. Botão padrão com contorno azul; o **+ azul cheio, sem sombra**, é o único botão cheio da tela (Central, leva pra Guias).
- **Selo de prazo** sem vermelho, com os rótulos do site: "prazo da lei" (tinta com contorno), "regra do órgão" (âmbar), "recomendação" (verde), "sem prazo".
- **Símbolo novo** (`app/src/components/Simbolo.tsx`): "a." no bloco, com o "a" tirado da própria Rubik 600 como contorno (não depende da fonte no aparelho). Usado na primeira abertura.
- **Central:** atalho "Guias por evento" com contorno azul; card de prazo com nó na cor do tipo, **só a fonte** embaixo do passo, data em negrito com o selo ao lado. Pendência antiga com 'Guia "..." · fonte' na descrição é limpa ao abrir o banco.
- **Guia:** linha do tempo vertical, linha reta de 2 px e nó de 18 px na cor do tipo, o prazo ("Até 15 dias") acima do passo, legenda no topo, a frase da fonte oficial.
- **Sem ponto médio** em lugar nenhum do app (inclusive na notificação da ficha). **Sem botão preto.** Linhas sempre retas.
- **Quebra de linha:** título nunca deixa palavra sozinha na última linha (`app/src/logic/texto.ts`); primeira abertura com título e texto do passo 3 ajustados.
- **Corrigido no caminho:** resumo do guia do filho sem acento ("saude, licenca, beneficios") e o passo "Licenca paternidade" virou "Licença-paternidade" (o guia do bebê no site aponta pro título novo). Rótulos da barra de abas cortados embaixo no navegador.
- **Conferido no preview** (375 por 812): primeira abertura (3 passos), Central, Guias, guia do filho, detalhe de pendência, Ficha, Ajustes e Sincronização, sem erro no console. Suíte 158, `tsc` limpo, site com 0 erro na trava.
- **Fica pra próxima rodada:** ícones e desenhos à mão (barra de abas, +, telas vazias e erro), que no app pedem o desenho pré-renderizado (o filtro de traço do site não roda no React Native); tela de Documentos e tela da oferta da assinatura; ícone de loja e prints com o símbolo novo.

## 29/11/2026, parte 21: identidade V2 no site e nos arquivos de marca ("Aplicar a identidade V2")
Pedido dela: aplicar a V2 do `DESIGN.md` no código. O app ficou com a sessão do App (PR lavinialencar/acervo#2); aqui entrou o site e tudo o que é arquivo de marca.
- **Símbolo em curva:** `site/src/lib/marca.ts` desenha o "a." no bloco a partir da Rubik 600 de verdade (opentype.js), e `site/scripts/gerar-marca.mjs` gera dali o favicon, os ícones do site, do app e da Play, o adaptativo do Android e a peça da loja. Um desenho só pra tudo.
- **Site:** Rubik 600 nos títulos, nome "acervo" em minúscula, botões com contorno azul, selo da lei em tinta, linha do tempo com o tempo acima da linha, "Ir direto aos prazos", frase da fonte oficial, fundo azul claro nos guias de coisa boa e ponto médio fora do texto. Os três blocos azuis cheios viraram cinza claro.
- **"Perda e luto" virou "Morte e luto"** só no nome da categoria; o endereço não mudou.
- **Imagem de compartilhar** refeita com a V2 (as 51 do site saem no build).
- **Conferido:** build do site com 0 erro e a trava de linha reta, telas vistas em 1280 e 390.
- **Pendente:** os 5 prints de loja. Os ícones à mão da barra do app entraram no #2 (parte 20).

## 29/11/2026, parte 22: tela de Documentos no app
Pedido do coordenador do Acervo, com a fala dela ("e o que mais? bora evoluir"): o próximo passo do lançamento que não depende dela. O título da loja virou "Acervo: Documentos e Prazos" (parte 19) e o app não tinha tela de Documentos; o banco estava pronto desde a parte 7.
- **Entrada:** o segundo atalho da Central passa de "Ficha de emergência" pra **"Documentos"**. A Ficha tem aba própria logo abaixo; Documentos não tinha outra entrada. Fica no `DESIGN.md`, seção 7. Se ela preferir a Ficha de volta, é uma linha.
- **Lista:** nome, tipo, validade dita em palavra ("válido até", "vence em 21 dias", "vence amanhã", "venceu em") e quantos arquivos. Nó verde pra documento em dia, âmbar pro que pede atenção (30 dias, a mesma janela do primeiro aviso), cinza sem validade. Vencido em selo âmbar, nunca vermelho. O + da tela guarda um documento novo.
- **Guardar e editar:** tipo (lista fechada, o nome acompanha o tipo enquanto a pessoa não escreve outro), nome, validade opcional, foto ou PDF (até 15 MB cada) e observação. Nada grava antes de "Salvar"; voltar no meio não deixa documento pela metade. Apagar pede confirmação e leva a foto, o PDF e o aviso junto.
- **Arquivo:** no web app, o campo do navegador (no celular ele já oferece tirar a foto); abrir mostra o PDF ou a foto numa aba nova, e o HEIC desce como arquivo. No app de loja, o seletor de arquivos do sistema; abrir usa o menu de compartilhar, que mostra a prévia.
- **Pendência de validade** ganha o card "De qual documento veio", que leva ao documento. Pendência que some enquanto a tela dela está embaixo (documento apagado) fecha sozinha, em vez de ficar uma tela em branco.
- **Conferido no preview, em 375 px:** Central, lista vazia, guardar com validade e anexo, pendência na Central, caminho até o documento, abrir o arquivo, documento vencido e apagar até a Central vazia. Sem erro novo no console.
- **Fica pro próximo passo:** câmera e galeria direto no app de loja (`expo-image-picker`, com o texto de permissão da Apple), a oferta da assinatura ao guardar o primeiro documento (`docs/loja/lancamento.md`), e o desenho à mão da tela vazia.
## 29/11/2026, parte 23: links entre guias e resposta direta no topo ("e o que mais? bora evoluir")
Sessão de SEO, depois da conferência do site no ar (51 guias, 65 páginas, tudo com dado estruturado, `llms.txt` e versão `.md`; Google e Bing ainda com 0 página no índice, IndexNow avisado das 65).
1. **Link dentro do texto:** nenhum guia linkava outro no texto, só no "Veja também". Agora o texto das perguntas frequentes e dos cuidados (campos só do site) aceita `[trecho](/guias/slug)`; **52** links aplicados em 32 guias, na primeira menção do assunto de outro guia. A página mostra o link, o `.md` e o `llms-full.txt` levam o endereço completo e o dado estruturado leva o texto limpo. A trava do build quebra se o slug não existir.
2. **"Veja também":** de 4 pra até 6, e com link de volta (quem cita um guia aparece nele). Antes, 5 guias não recebiam link de guia nenhum (aviso prévio, corte de energia, falta justificada, prova de vida, usucapião); agora o que recebe menos tem 2. `relacionados` ajustado em 7 guias pros que ficavam com poucos.
3. **Resposta direta no topo (busca por IA):** 48 dos 51 resumos respondiam o título nas duas primeiras frases. Os 3 que não respondiam (nome sujo, quando alguém morre, pensão por morte) ganharam o prazo logo na primeira frase, com fatos que já estavam no guia com fonte.
4. **Amanhã (30/11):** passo a passo em `docs/seo/ligar-contas.md`, seção "Amanhã, 30/11".

## 29/11/2026, parte 24: web app primeiro, lojas depois
Respostas dela à lista do que é dela, pelo coordenador do Acervo.
- **Foco no web app** ("será focado em web app"): o Acervo estreia no navegador. D-U-N-S, contas Apple e Google, conta Expo e as chaves das lojas no RevenueCat saem da lista de agora e voltam quando o web app tiver venda. O que se perde e o que se ganha, com fonte, em `docs/loja/lancamento.md`, seção "Ordem nova".
- **E-mail do RevenueCat confirmado** por ela ("confirmei o email"). O RevenueCat fica pras lojas.
- **Código de ativação da Hotmart aprovado** ("sim", desenho da parte 19). Vira o jeito de cobrar na web: anual e vitalício pela Hotmart, com o afiliado de 40%.
- **Aberto:** o mensal na web (só anual e vitalício, mensal pela Hotmart com 29% de taxa, ou mensal pela Stripe).

## 29/11/2026, parte 25: código de acesso, assinatura que renova e mensal na estreia
Respostas dela à proposta de manter e derrubar o acesso, pelo coordenador do Acervo. Desenho técnico em `docs/loja/codigo-de-acesso.md`.
- **Um código só, sem conta e sem senha** ("pode ser por código de acesso, não?"; depois "concordo"). O código da Hotmart abre o seu Acervo em qualquer aparelho. O código também abre a chave da cifra, e o servidor guarda só uma impressão dele: segue sem ler os dados.
- **Mensal e anual renovam sozinhos** pela assinatura da Hotmart ("deixa só a renovação automática, sim, viu?"; e, perguntada sobre o anual, "Mensal e anual"). Vitalício segue pagamento único. Cancelar vale até o fim do período pago. Contra a queixa de renovação não esperada: a página de compra e o app dizem que renova, o app mostra a data da próxima cobrança e o caminho de cancelar.
- **Mensal entra já na estreia** ("mensal já entra"), pela Hotmart: ela fica com R$ 3,77 de R$ 12,97 (29%). A Stripe fica como troca futura; a taxa de cartão dela no Brasil não está na página oficial.
- **6 aparelhos por código** ("s"); no 7º, a lista de aparelhos pra tirar um antigo.
- **90 dias de guarda** do pacote cifrado depois que o acesso acaba ("s").
- **"Seu Acervo"** no lugar de "casa" em todo texto do usuário ("casa? e se a pessoa usar em outro endereço?"), PR #11 e `DESIGN.md` seção 10.

## 29/11/2026, parte 26: home nova e leva 7 de guias ("e o que mais? bora evoluir", "Segue com o que tu mesma apontou")
Sessão do site. As duas frentes que a auditoria de design e o plano de SEO apontaram, num PR e numa publicação só.
1. **Home nova, dentro da identidade V2 (skill `impeccable`, contrato em `.impeccable/surfaces/`):** o topo ganhou à direita 3 guias reais em abas (bebê, multa, golpe do Pix), cada um com 4 marcos da linha do tempo reta, o selo, a fonte lida e o botão "Abrir o guia". A linha fica horizontal a partir de 1.100 px e vertical abaixo disso, desenhada pelo GSAP sem esconder texto. A parede de cartões virou "Escolha o momento", com até 4 guias por categoria no computador e abre e fecha no celular, em contorno e sem círculo cheio. O "Por que confiar" mostra um passo de verdade anotado com linha reta e nó azul, mais as contagens tiradas dos dados no build. As chamadas viraram botão de contorno. **A página no celular foi de 23.149 px para 4.907 px; no computador, de 11.379 px para 3.772 px.** Passou por 2 rodadas do revisor de acabamento da `impeccable`, com 0 violação de acessibilidade (axe, WCAG A e AA) no celular e no computador.
2. **Leva 7, 8 guias novos pela procura do plano de SEO (`docs/seo/dados/autocompletar-lacunas.json`):** alistamento militar (242 sugestões no autocompletar), certidão de antecedentes criminais (217), demissão por justa causa (230), férias CLT (146), revisão da aposentadoria (151), Cadastro Único (256), Juizado Especial (229) e adoção (205). Somam **249** passos, todos lidos na fonte oficial em 29/11/2026. O site passa a ter 59 guias, com 1.299 passos, dos quais 1.260 foram lidos na fonte. Ação de despejo ficou fora porque o guia do aluguel já cobre. IPVA e auxílio-funeral ficaram fora por serem regra de cada estado ou município. Os passos estão no site (inline) e ainda não no app.
3. **Correção no ar:** desde a Portaria MDS 1.133/2025, o CPF é obrigatório pra todas as pessoas da família no Cadastro Único, e o título de eleitor não substitui mais o CPF do responsável. Corrigido no guia do Bolsa Família e no dado do app (`bolsaFamilia.ts`), conferido no art. 8º da Portaria 810 consolidada pelo MDS.
4. **Achados das pesquisas, sem mudança em guia publicado:** a EC 141/2026 passa o repouso semanal pra 2 dias, valendo 2 meses depois de 16/10/2026 (entrou nos cuidados do guia de férias); a Súmula 450 do TST foi cancelada (nenhum guia a citava); o processo da revisão da vida toda transitou em julgado em maio de 2026; e a Lei 14.976/2024 deixou permanente no Juizado a lista de causas do antigo CPC. As cópias locais em `leis-brasil` estão velhas no Decreto 57.654 (multa militar) e no Decreto 11.016 (faltam os arts. 9º-A e 11-A).

## 29/11/2026, parte 27: guia do fim da escala 6x1 ("Sim, faz o guia")
Sessão do site, depois de medir a procura: "escala 6x1" tem 250 sugestões no autocompletar e "fim da escala 6x1" tem 252, no patamar do tema mais procurado da lista (salário-maternidade, 288). As buscas são "foi aprovada", "quando começa a valer" e "o que muda". Nenhum guia cobria o tema.
1. **Guia novo `fim-da-escala-6x1-o-que-muda`:** a Emenda Constitucional 141, publicada em 16/10/2026, troca o repouso semanal de 1 dia por 2 dias (um de preferência no domingo) e baixa a jornada normal de 44 para até 40 horas, sem redução de salário, inclusive do piso. Etapas: repouso de 2 dias e até 42 horas 2 meses depois da publicação (dezembro de 2026); 40 horas 1 ano depois disso (dezembro de 2027). Exceções: compensação por acordo ou convenção (média de 2 dias no mês e pelo menos 1 por semana), lei pra regimes diferenciados, diploma e salário de 2,5 vezes o teto do INSS sem controle de jornada mas com os 2 dias, e transição de MEI e pequenas empresas por lei complementar.
2. **Fonte:** o curl direto no Planalto cai; a emenda e o art. 7º da Constituição foram lidos pelo WebFetch, em trechos literais (`docs/pesquisa/guia-escala-6x1.md`). A CLT ainda tem o texto antigo (art. 67, descanso de 24 horas), e isso aparece nos cuidados.
3. **O guia não diz que a escala 6x1 acabou sem ressalva**, porque com acordo coletivo pode haver semana com 1 dia de folga. As etapas aparecem pelo mês, já que a emenda não escreve o dia.

## 29/11/2026, parte 28: linha órfã no site ("Corrige")
No print do site no celular (390 px), a linha do tempo do guia de morte quebrava "Pedir a pensão: cônjuge e maiores de 16" com o "16" sozinho embaixo. A regra da dona é que linha órfã não passa.
1. **Título do passo da linha do tempo (`.m-t`) com quebra equilibrada** (`text-wrap: balance`): agora fica "cônjuge / e maiores de 16".
2. **A mesma regra do parágrafo vale pra lista, pergunta do FAQ, checklist e tabela** (`text-wrap: pretty` em `li`, `summary`, `label`, `td`, `th`, `dd`, `dt`, `figcaption` e `blockquote`, no `global.css`). Medido nas 77 páginas do build, contando uma palavra curta sozinha na última linha: 570 casos a 390 px antes, 19 depois.
3. **O que sobra** são palavras com hífen no fim ("e-MEC", "má-fé", "seguro-desemprego"), que o navegador conta como duas, e o endereço da página na nota de licença, que quebra no meio. Ficam anotados; corrigir pede mexer no texto.

## 29/11/2026, parte 29: revisão de design, busca no site todo e o site sem lista de e-mail ("Sim, publica tudo", "tira esse lance de e-mail e deixa só um chamado pra página do app")
Sessão do site.
1. **Revisão de design (PR #22, no ar desde be49231):** busca no cabeçalho de todas as páginas, com Ctrl ou Cmd+K e resultados enquanto digita (`src/lib/busca.js`, com testes). Home com o título e a frase lado a lado e o cartão dos guias de exemplo na largura toda; Escolha o momento em cartões, com o ver todos no cabeçalho e os prazos como cartão. No topo dos 60 guias, o desenho acompanha a altura do texto, a faixa de confiança vem embaixo, o sumário virou barra com a seção atual e lista em linha reta, e o Com pressa virou um bloco só. A rolagem com o dedo não trava mais na linha do tempo (PR #18). Referências: navbar.gallery, cta.gallery, GOV.UK, Our World in Data, Astro Docs, Stripe e Asana; land-book, godly e refero não abriram pra leitura automática.
2. **Sem lista de e-mail:** o app sai junto com o site em público, então saíram o formulário, a função `/api/espera`, os testes, o script de ligar, a página `/lista-confirmada`, a chave do Turnstile e a seção da privacidade. Toda chamada do app leva pra `/app`; com `APP_WEB_URL` preenchido, vira "Abrir o app".
3. **Página do app com tudo o que o app faz,** tirado do código (`app/src`): Central, os guias do app com a data marcada, documentos com validade e aviso, ficha de emergência na tela de bloqueio, avisos às 9h, calendário, cópia dos dados e a sincronização cifrada. O que ainda não existe no código (web app no ar, lojas, compra da sincronização) aparece como "em breve", sem data e sem preço. As telas são ilustrações em HTML, com dados de exemplo; as capturas antigas da V1 saíram.
4. **Achados pro app, sem mudança aqui:** "Apagar todos os dados" não tira a notificação da ficha no Android, não limpa o widget do iPhone, não despareia e não apaga o servidor, e a página de privacidade promete que apaga tudo; o comentário de preço em `app/src/pagamento/compras.ts` ainda diz R$ 129 por ano; o servidor de sincronização não está publicado (URL com SUBSTITUIR-DEPOIS-DO-DEPLOY).

## Decisões abertas
1. Pontas que ficaram sem fonte mesmo na reconferência de 18/11 (listadas em cada arquivo, seção "Não verificado"): texto literal de algumas IN/resoluções bloqueadas por CAPTCHA ou login, data exata de 2026 do calendário eleitoral (TSE bloqueou leitura automatizada), prazo médio real de análise de marca no INPI.
2. **Crescimento orgânico (plano de 29/11, seção 7):** quem aparece como responsável pelo site, leva de perguntas nos 28 guias, próximos guias pela procura, DOI no Zenodo, contagem agregada no servidor.

## Resolvidas, fora de dúvida
- **Nome:** Acervo (05/10/2026, reconfirmado 10/11).
- **Recorte da v0.1:** família como herói, guias filho/sinistro/multa (05/10/2026, reconfirmado 10/11).
- **Licença do código:** GPL-3.0 no app, AGPL-3.0 no servidor de sync, sem CLA (05/10 e revisado em 12/11/2026).
- **Licença dos dados de regras:** CC BY-SA 4.0 (20/11/2026).
- **Estados do primeiro pacote:** Pará e São Paulo (05/10/2026, reconfirmado 10/11).
- **"Notas" no radar distante:** removido, não é mais dúvida (10/11/2026).
- **Repositório GitHub:** já se chama `acervo`, renomeação feita.
- **Sync cifrado de ponta a ponta:** sim, implementado e testado (12/11 decisão, 22-23/11 pagamento único + arquitetura, 24/11 código e teste de ponta a ponta).

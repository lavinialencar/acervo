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

## 29/11/2026, parte 29: linha órfã com hífen e o endereço da nota de licença ("corrige também as palavras com hífen")
O que a parte 28 deixou: o `text-wrap: pretty` não trata como órfã a última palavra sozinha quando ela tem hífen, porque o navegador conta "e-MEC" como dois pedaços. Corrigido sem mudar nenhuma palavra do texto.
1. **Passo novo no build, `site/scripts/colar.mjs`** (roda depois do `astro build`, antes da trava): em cada bloco de texto (p, li, summary, label, td, th, dd, dt, figcaption, blockquote e `.m-t`), quando a última palavra tem hífen, o espaço antes dela vira espaço não separável e ela ganha `<sem-quebra>` (`white-space: nowrap`), pra não partir no hífen. O hífen nunca é trocado, então busca e cópia continuam iguais. Fica de fora: endereço, palavra com mais de 24 letras, par com mais de 24 caracteres (não cabe em coluna estreita) e bloco de até 2 palavras. Uma trava no próprio passo quebra o build se o HTML mudar além disso. Testes em `site/tests/colar.test.mjs`.
2. **`<sem-quebra>` é um elemento próprio**, não `span`, porque há regras de CSS por tag (`.pressa span`, `.meta span`) que pegariam a palavra. Sem o `nowrap`, "paternidade, salário-família" partia em "salário- / família".
3. **Nota de licença:** "A" colado a "versão" e o endereço vai num bloco que desce inteiro pra linha de baixo e, se não couber, quebra em linhas do mesmo tamanho (`text-wrap: balance`, com ponto de quebra depois de cada barra); o link "CC BY-SA 4.0" não parte mais no hífen (a 360 px ficava "CC BY- / SA 4.0"). O texto é o mesmo.
4. **Medido nas 77 páginas do build** (uma palavra curta sozinha na última linha): 390 px, 19 antes e 0 depois; 360 px, 27 e 0; 1280 px, 7 e 0. Nada estoura pro lado no celular.

## 29/11/2026, parte 30: revisão de design, busca no site todo e o site sem lista de e-mail ("Sim, publica tudo", "tira esse lance de e-mail e deixa só um chamado pra página do app")
Sessão do site.
1. **Revisão de design (PR #22, no ar desde be49231):** busca no cabeçalho de todas as páginas, com Ctrl ou Cmd+K e resultados enquanto digita (`src/lib/busca.js`, com testes). Home com o título e a frase lado a lado e o cartão dos guias de exemplo na largura toda; Escolha o momento em cartões, com o ver todos no cabeçalho e os prazos como cartão. No topo dos 60 guias, o desenho acompanha a altura do texto, a faixa de confiança vem embaixo, o sumário virou barra com a seção atual e lista em linha reta, e o Com pressa virou um bloco só. A rolagem com o dedo não trava mais na linha do tempo (PR #18). Referências: navbar.gallery, cta.gallery, GOV.UK, Our World in Data, Astro Docs, Stripe e Asana; land-book, godly e refero não abriram pra leitura automática.
2. **Sem lista de e-mail:** o app sai junto com o site em público, então saíram o formulário, a função `/api/espera`, os testes, o script de ligar, a página `/lista-confirmada`, a chave do Turnstile e a seção da privacidade. Toda chamada do app leva pra `/app`; com `APP_WEB_URL` preenchido, vira "Abrir o app".
3. **Página do app com tudo o que o app faz,** tirado do código (`app/src`): Central, os guias do app com a data marcada, documentos com validade e aviso, ficha de emergência na tela de bloqueio, avisos às 9h, calendário, cópia dos dados e a sincronização cifrada. O que ainda não existe no código (web app no ar, lojas, compra da sincronização) aparece como "em breve", sem data e sem preço. As telas são ilustrações em HTML, com dados de exemplo; as capturas antigas da V1 saíram.
4. **Achados pro app, sem mudança aqui:** "Apagar todos os dados" não tira a notificação da ficha no Android, não limpa o widget do iPhone, não despareia e não apaga o servidor, e a página de privacidade promete que apaga tudo; o comentário de preço em `app/src/pagamento/compras.ts` ainda diz R$ 129 por ano; o servidor de sincronização não está publicado (URL com SUBSTITUIR-DEPOIS-DO-DEPLOY).

## 30/11/2026, parte 31: as telas do app e do site, "Cartões com Traço" ("curti o B demais e misturaria com o A")
Sessão de identidade. Pedido dela: "um puta levantamento sobre o visual do app em si", com UI, UX e usabilidade, olhando os buscadores dela e as boas práticas. Tudo em `docs/pesquisa/ux-app-e-site.md`.
1. **Painel do app:** 69 telas reais de apps, em 9 tipos de tela, das páginas abertas do Mobbin e da App Store (https://claude.ai/artifact/8xUicPkJAip3q8fycvxtLs). **Painel do site:** 61 páginas reais (S01 a S61) nos 8 tipos de página do acervodocs.com (https://claude.ai/artifact/E6UHiKAxsGUjM7SYYaWU1k). Ela respondeu só o do app e disse que vale pros dois, uma identidade só.
2. **Os números dela:** início 01, 03, 05; documentos 08, 11, 14; prazos 16, 17, 20, 21 (a linha do tempo de hoje ela chamou de "tenebrosa"); guia 23, 25, 26 (tirou o 29 de propósito); busca 33, 34, 35; cadastro 40, 42; tela vazia 48, 50, 52; entrada 58, 59, 61; ajustes 63, 65, 66. Destaques: 01, 08, 48, 58, 61 e o estilo do 14 e do 42.
3. **40 boas práticas com fonte** (NN/g, Laws of UX, Apple HIG, Material 3, Baymard, WCAG 2.2, GOV.UK, Padrão Digital de Governo) e a **conferência do app de 29/11 rodando de verdade**: 11 falham, 22 atendem em parte, 7 atendem. As que mais pesavam: a busca não achava "casei" (o exemplo do próprio campo), "bebê" nem "nasceu"; prazo vencido aparecia como "vence em"; o + cobria o último cartão; o guia vinha sem número nem progresso; os 8 campos da Ficha não tinham nome pro leitor de tela.
4. **Três direções** (https://claude.ai/artifact/XcrhmtgMzmaskedoBiayGL): A, Traço; B, Cartões; C, Tinta. **Escolha dela: B misturado com A.** Prancha da mistura: https://claude.ai/artifact/8Wa8QPo6HYmLHJ4265AsMf.
5. **A regra da mistura:** cartão onde tem dado, traço à mão onde a tela está vazia ou onde a pessoa chega. Do B: Central, guia, Documentos e guia do site. Do A: documentos vazios, primeira entrada e início do site. A base vale pra tudo: o + abre a grade do que aconteceu, a data em três campos, Ajustes que explicam cada linha, a busca que acha palavra solta e sem acento.
6. **O que muda na V2:** cor cheia passa a valer só no cartão de documento (seção 2, regra 1), e a cor do cartão diz a família do documento (regra 6 nova). O cartão de identidade fica em `fosco` com contorno `tinta`, sem bloco preto (ajuste da sessão de identidade, a regra 5 não muda). O resumo da Central vai pra ela em duas versões lado a lado, azul cheio (M1a) ou `fosco` (M1b); só a M1a abre mais uma exceção. A aba Ficha ganha um coração com linha de batimento, e o que passou do prazo usa o texto do app desde o PR #27 ("Passou há 6 dias, em 24/11/2026"). Continua: botão de contorno, só o + cheio, papel no fundo, linha reta, nunca gente, Rubik.
7. **Fica de fora:** a direção C inteira, os cartões coloridos na home do site, a Central com a semana numa faixa e o guia com desenho em cada passo.
9. **Fechado em 01/12/2026, com a escolha dela no mockup final** (https://claude.ai/artifact/9ki27wWhQSo3Jkbc7ECoBy): "azul 3, cartão 1 / mas deixa o cartao1 com um pouco mais de cor solida e vai fica rbao". Azul da marca `#4051B5` (era `#3A4DE8`), `no-escuro` `#2D3980`, `no-claro` `#ECEEF8`: mesmo matiz, menos elétrico. Cartão de documento em tons claros e sólidos por família: identidade `#C8D2EA`, trânsito `#EADEC8`, viagem `#EAD1C8`, certidões `#C8EAD2`, os outros em papel com contorno. O resumo da Central usa a cor da identidade, nunca azul cheio. O M1a e o M1b saíram: a escolha de cor substituiu os dois. A viagem ficou com saturação 45, porque na tela não ficou rosa demais.
8. **Era aberto:** M1a ou M1b (resolvido no item 9); e onde entram os atalhos "Guias por evento" e "Documentos" na Central nova. Ela pediu "calma" antes de seguir: nada entra no `main` sem o ok dela na prancha. Aplicar no app e no site fica com as sessões App e Site, a partir deste `DESIGN.md`.

## 01/12/2026, parte 32: a identidade final no site (M6 e M7)
Sessão do site, a partir do `DESIGN.md` do PR lavinialencar/acervo#30 (identidade fechada por ela: "azul 3, cartão 1").
1. **Azul da marca** `#4051B5`, `no-escuro` `#2D3980`, `no-claro` `#ECEEF8` em `site/src/styles/global.css`, `site/src/lib/marca.ts` e no nó padrão dos desenhos. O azul de hover escrito à mão (`#DCE1FC`) virou o token `--no-claro-forte` `#E3E6F5`, o mesmo passo acima do `no-claro` no matiz novo.
2. **Marca gerada de novo** por `site/scripts/gerar-marca.mjs`: símbolo grande e pequeno, assinatura, ícone do app e da Play, adaptativo do Android, favicon, apple-touch-icon, ícone 512, peça da loja e a imagem padrão de compartilhar. A imagem de compartilhar de cada guia mantém a linha do tempo reta.
3. **Guia (M7):** a linha do tempo virou um cartão por prazo, na ordem do tempo, com o tempo em Rubik 600 56 px ("90" e "dias" embaixo; "Até" pequeno antes do número; texto inteiro quando não há número, como "Primeiros dias" ou "16/10/2026"), o passo, a data calculada, o selo e a lei. Colunas pela quantidade (5 e 6 viram 3 por fileira, 7 vira 4 mais 3), pra nenhum cartão ficar sozinho. No celular, o tempo num bloco à esquerda, como o M7 a 390 px.
4. **A lei de cada cartão só quando não há dúvida:** na seção do marco, entre os passos do mesmo tipo de prazo, e sempre com uma fonte só: (a) todos os passos; (b) os de prazo igual ao do cartão (sem número no prazo, só com 2 palavras de peso em comum com o título); (c) os que têm o número do cartão no prazo, se um deles divide uma palavra com o título; (d) um passo só divide 2 palavras com o título e o prazo dele não fala de outro número. Senão o cartão fica sem a linha da lei e o link leva ao passo. Resultado: 134 de 183 cartões com a lei, os 134 pares lidos um a um. A conferência pegou e corrigiu 4 pares de regras mais frouxas: o aviso de férias (vinha o art. 134 da CLT, é o 135), a admissão no eSocial (vinha a lei do exame admissional), a indenização do seguro e os 120 dias do salário-maternidade (os dois agora sem a linha).
5. **Início (M6):** título, frase, o campo "O que aconteceu?" e 4 atalhos (Bebê nasceu, Alguém morreu, Recebi uma multa, Caí num golpe) à esquerda; a flor grande num quadro `fosco` à direita, que se desenha com GSAP (a única animação do topo). O campo funciona sem JavaScript (vai pra lista filtrada) e, com ele, a primeira letra abre a busca do site com o texto. As três abas de exemplo com linha do tempo saíram: não estão no M6 e mostravam a linha que o guia deixou de usar.
6. **Ficou como estava:** o desenho grande no topo de cada guia (ela aprovou em 29/11; o M7 não mostra o topo do guia), os momentos com a lista aberta, "Por que confiar" e a chamada pro app.

## 01/12/2026, parte 33: o site inteiro na identidade final ("ok. finaliza o site pra eu revisar")
Sessão do site. Ela aceitou deixar iguais ao mockup as duas diferenças que tinham ficado de propósito.
1. **Momentos do início (M6):** um cartão por momento com o desenho pequeno num quadro `fosco`, o nome e quantos guias; 4 colunas no computador, 2 no tablet, 1 no celular. O oitavo cartão é "Todos os prazos", com contorno `no`. Saiu a lista de guias dentro de cada momento (a categoria lista todos).
2. **Topo do guia sem desenho grande** (DESIGN.md seção 8, guia com dado mostra cartão): no lugar do desenho, o cartão de confiança (fonte oficial, conferido em, fontes lidas, grátis e sem cadastro) ao lado do título.
3. **Página do app com as telas novas do app** (o app já tem, PRs do app de 01/12): a Central com o resumo do próximo prazo em `#C8D2EA` e os dias em grupos, o guia em cartões com "1 de 8 feitos", os documentos como carteira na cor de cada família (tipo, nome e validade à vista na pilha). O passo feito fica apagado pela cor, não pela transparência, pra passar no contraste.
4. **Tela vazia com desenho (seção 8):** a 404 e a busca sem resultado ganharam o desenho da lupa (novo em `desenhos.ts`), uma frase e um botão.
5. **Filtros do traço seco no layout**, uma vez por página, pra qualquer desenho funcionar em qualquer página (a busca do cabeçalho inclusive); a trava segue proibindo filtro fora do componente de desenho.
6. **A identidade de lançamento** (sessão própria) vai alimentar a página do app quando ficar pronta; pedido feito àquela sessão.

## 01/12/2026, parte 34: as imagens de link do lançamento no site ("agora fecha o site")
Sessão do site, com as peças da identidade de lançamento (https://claude.ai/artifact/MzueGMsfDrgaqdQtVVjPxg, arquivos em Lab/acervo/divulgacao/pecas-lancamento-2026-12-01).
1. **Imagem de compartilhar padrão:** `og-site.png`, a peça 15 (modelo C4, 1200 por 630). Corrige também a diferença antiga: o `og.png` tinha 1024 por 500 e o site anunciava 1200 por 630. O `og.png` continua sendo a peça da loja gerada pelo `gerar-marca.mjs`.
2. **Página do app:** `og-app.png`, a peça 13 (modelo A4, 1200 por 630).
3. **Cada guia** segue com a imagem própria (`/og/<guia>.png`), com os prazos dele.
4. **Ficou de fora, pelas regras do próprio lançamento:** os prints de loja 01 a 03 na página do app (o 01 tem o azul cheio de fundo, que a regra 2 deixa fora do site, e os três usam as telas do mockup, não as do app). A frase de lançamento "Os prazos da vida adulta, com a lei de cada um." fica como opção pra ela; o texto da página do app não mudou.

## 01/12/2026, parte 35: os momentos em toda página ("o agrupamento de guia só existe na home... como será a navegação disso?")
Sessão do site. Referências conferidas nos sites no ar em 01/12: GOV.UK (um menu no cabeçalho, em toda página, com 16 assuntos), Citizens Advice (9 assuntos à vista no cabeçalho), NHS (6 atalhos no cabeçalho).
1. **Menu Guias no cabeçalho, em toda página** (modelo do GOV.UK): abre os cartões dos 7 momentos, "Todos os prazos" e "Ver os 60 guias". É um `<details>` (abre sem JavaScript); com ele, fecha com Esc, clique fora ou ao escolher. No celular, o link "Prazos" sai do cabeçalho, porque está no menu.
2. **Os cartões de momento viraram um componente só** (`Momentos.astro`), usado no início e no menu.
3. **"Todos os guias" agrupado por momento:** atalhos pros grupos no topo, cada grupo com o desenho, o nome e quantos guias; o filtro esconde o grupo que fica vazio. O rótulo de categoria sai dos cartões nos grupos e na página do momento, porque o grupo já diz qual é.
4. **Títulos no Rubik 600** nas páginas que ainda declaravam peso 800 (Todos os guias, momento, Prazos, Novidades, Como conferimos, Privacidade); o global.css já forçava o 600, agora o código bate.

## 01/12/2026, parte 36: fim do guia na largura toda e "Por que confiar" reorganizado
Sessão do site, com as capturas dela.
1. **Fim do guia** ("por que isso não vai até o final da página?"): "O que ainda não conferimos" e a licença perderam o limite de 68 caracteres e vão até o fim da coluna, como o rodapé.
2. **"Por que confiar" no início** ("alocar melhor os elementos"): a frase solta virou três números na linha do título (guias, passos, passos com a lei ou a página oficial lida), alinhados pelo topo, e uma nota embaixo com os que são orientação. A linha do passo anotado que não tinha nota ganhou a sua ("O passo e o que fazer, numa frase só."), sem o vazio no canto. Até 1100 px a prova e as promessas ficam uma embaixo da outra, pra a coluna das anotações não apertar.

## 01/12/2026, parte 37: a fila de números do Freela em todo guia ("tem alguns elementos desenhados no Freela, tipo o number list... era essa fila de número em todos os guias")
Sessão do site. A referência é a fila de números do caso do Freela (lavinialencar.com.br/freela): número grande, a legenda embaixo, fio reto em cima e entre as colunas. Os números ficam na cor do texto, não no azul do Freela: no Acervo o azul é do nó, do + e do contorno.
1. **Em todo guia**, embaixo do título: passos, prazos escritos em lei, fontes oficiais lidas e itens pra separar, contados do próprio guia (conferido: o de morte tem 14 passos na página e 14 na fila). Embaixo, "Fonte oficial em cada passo", com a data da conferência. Sai o cartão de confiança do lado do título, que repetia esses dados.
2. **No início**, "Por que confiar" ganhou a mesma fila: guias, passos, passos com a lei lida e 0 anúncio ou link de afiliado.
3. **Analytics:** o site não tem nenhum script de análise, de propósito; a página de privacidade promete "não usa cookie, ferramenta de análise nem anúncio".

## 01/12/2026, parte 38: filtro na página de prazos ("sabe o filtro que tem no guias? poderia ter no prazo")
Sessão do site. A página de prazos ganhou o mesmo filtro de Todos os guias: o campo procura no prazo, no passo, no guia, no tipo e na lei, sem acento ("pensao" acha "pensão"); toda palavra tem de aparecer na linha; o momento sem linha some, e sem nenhuma aparece a frase de vazio. Em cima, os atalhos dos 7 momentos com quantos prazos cada um tem, e `?q=` no endereço já abre filtrado. Conferido: 349 linhas sem filtro, 11 com "pensao", 7 com `?q=multa`.

## 01/12/2026, parte 39: nenhuma palavra sozinha na última linha
Sessão do site, conferência pedida pelo coordenador depois da publicação de 01/12 ("0 linha órfã e 0 estouro a 390 e 360 px"). O `text-wrap: pretty` da parte 29 não segurou: no ar, o Chrome deixava palavra sozinha na última linha em célula da tabela de prazos, no rodapé ("Documentos e / golpe"), em parágrafo de passo e no botão. A trava da montagem (`scripts/colar.mjs`) passou a colar as duas últimas palavras de todo bloco de texto, não só quando a última tem hífen: o espaço antes da última palavra vira espaço não separável.
1. **Limites:** a última palavra até 14 letras; o par até 22 caracteres na célula de tabela (24 com hífen), pra caber na coluna estreita, e até 28 fora dela; endereço e bloco de até 2 palavras ficam como estão.
2. **Classe `cola`:** o elemento inline que a folha de estilo põe em linha própria (o título e o guia na célula de prazos, o prazo do passo, a norma lida, o título do cartão do celular, os links de Novidades) leva a classe; o `.botao`, o "Onde fazer" (`.onde`) e a data da fonte (`.f-data`) também contam como bloco.
3. **Conferido** nas 75 páginas a 390 e 360 px, com a medida da linha de verdade de cada caixa (a palavra sozinha que ocupa menos de 45% da linha mais larga).

## 01/12/2026, parte 40: lista numerada no desenho do Freela, nos guias e no app ("esse number list poderia ser desenhado estilo que tem no freela", "esse number list também dos guias")
Sessão do site, com o print dela da lista do Freela. A referência é a `ol.capac` de lavinialencar.com.br/freela/como-eu-trabalho: o número em azul dentro de um círculo de contorno desenhado à mão, com a tremida seco-fino, sem bolinha cheia.
1. **Um componente só, `.marcador`** (global.css): círculo de 42 px desenhado (o mesmo traço do Freela, em #4051B5), número em Rubik 600 azul, papel por dentro. Vale nos 1.313 passos dos 60 guias e no "Como funciona" do app. Sai a bolinha cheia, que era exceção à regra "só o + cheio".
2. **Exceção à linha reta (parte 29):** o círculo do marcador é desenho e leva a tremida; a trava aceita só essa linha (`.marcador::after`). A linha que liga os passos continua reta.
3. **"Como funciona" do app** ("que sobra na direita é esta?", "é melhor colocar no centro do texto"): cada marcador no centro do seu texto, a linha reta do centro do 1 ao centro do 3, o texto ocupa a coluna inteira; a composição fecha simétrica no miolo a 1280, 1440 e 1920 px. No celular a lista fica vertical, com o marcador à esquerda e a linha reta entre os centros.
4. **"Tudo o que o app faz"** ("por que 2 banners aqui?"): uma moldura só. Sai a caixa cinza de fora, fica o objeto do app (o cartão, a lista, a carteira) sozinho.

## 01/12/2026, parte 41: a barra "Neste guia" vira o cabeçalho enxuto ("coloque a logo do acervo aqui e botão de busca, etc")
Sessão do site, com o print dela no celular. O cabeçalho do site não fica preso; a barra do guia é a única presa, então ao rolar ela faz as vezes dele, sem duas barras empilhadas.
1. **Numa linha:** o símbolo "a." (leva ao início), um fio reto, "Neste guia" com a seção atual e a seta das seções, "Guias" e "Buscar". Toque de 44 px em tudo; a 360 px a seção cabe inteira ("Quem tem direito").
2. **Guias** abre o mesmo menu dos momentos do cabeçalho, preso logo embaixo da barra; Esc fecha e devolve o foco ao botão da barra, rolar a página fecha. **Buscar** abre a mesma busca. Sem JavaScript, os dois são links pra lista de guias.
3. **No celular**, "Neste guia" fica pequeno em cima da seção, o Buscar mostra só a lupa e o Guias perde a seta. A barra de progresso continua embaixo.

## 01/12/2026, parte 42: leitura no site todo ("por que o texto quebra antes de chegar no final?", "isso vale em todo o site", "poderia usar negrito pra palavra-chave")
Sessão do site, com os prints dela.
1. **Texto até o fim, parágrafo na medida (revisto em 02/12 com a escolha dela, "limita os parágrafos"):** saem 30 limites de largura de títulos e blocos; título, faixa, cartão, tabela, lista e as notas curtas embaixo de faixa vão até o fim do seu espaço. O parágrafo corrido fica numa medida de leitura (`--medida: 56ch`, de 62 a 77 caracteres por linha medidos), porque a linha de 115 caracteres no miolo de 1120 px cansava (WCAG 1.4.8 recomenda até 80). Onde a medida deixaria vazio à direita, um elemento ocupa: no passo do guia, "Onde fazer" e a fonte sobem pra uma coluna à direita do texto (a partir de 1100 px); em Como conferimos, "O que o Acervo não faz", "Licença" e "Achou um erro?" viram uma coluna à direita das regras; O que mudou fica em 2 colunas de cartões; na Privacidade, o resumo fica à direita do texto.
2. **Negrito no que se procura:** nos guias, o prazo, a data, o dinheiro e a porcentagem do texto do passo, dos cuidados e das perguntas saem em negrito na montagem (`src/lib/realce.ts`), sem mexer no texto do guia, que é o mesmo do app. Nas páginas escritas pelo site (início, app, Como conferimos), a palavra-chave de cada parágrafo vai em negrito à mão. A Privacidade, texto legal, fica como está.
3. **Como conferimos:** as cinco regras ganham o marcador desenhado do Freela (parte 40).
4. **"O que vão te pedir"** ("espaço livre demais embaixo do botão de imprimir"): título, frase e botão numa faixa em cima, e a lista na largura toda em 2 colunas; no celular, 1 coluna.
5. **"Por que confiar", fila de números:** "1.313" e "1.274" encostavam a partir de 1280 px. O número cresce com a largura da fila, não da tela, e cabe na coluna com folga de 360 a 1920 px.
6. **"Tudo o que o app faz":** a caixa cinza de fundo volta ("pode voltar aquele banner de fundo, ficava melhor mesmo"); desfaz o item 4 da parte 40.

## 02/12/2026, parte 43: e-mail do próprio domínio ("agora que temos domínio, vamos criar um e-mail próprio?")
Sessão do site, com o "sim, cria" dela. **contato@acervodocs.com** passa a existir pelo encaminhamento grátis da Cloudflare (Email Routing), igual ao contato@lavinialencar.com.br: cai na mesma caixa, a do Gmail de trabalho. Sem mensalidade.
1. **No site**, "Achou um erro?" (Como conferimos) e o contato da Privacidade passam a apontar pro endereço novo.
2. **No domínio:** o registro antigo `v=spf1 -all` (ninguém envia pelo domínio) troca pelo da Cloudflare (`include:_spf.mx.cloudflare.net`); o DMARC segue em `reject`.
3. **Responder como contato@acervodocs.com** pelo Gmail ("Enviar e-mail como") pede um passo a mais no domínio (SPF do Google e DMARC sem `reject`), que só sai com o ok dela, porque afrouxa a proteção contra quem se passa pelo domínio.

## 03/12/2026, parte 44: dois guias da fila 3.2 e a página "Quem faz o Acervo" (D3 do plano de SEO)
Ramo `site-guias-despejo-mei`, sem PR e sem publicar: ela revisa e publica. O plano de SEO (`docs/seo/plano.md`) deixava em aberto a decisão D3 (quem responde pelo site, porque tema de direito e dinheiro pesa quem responde pelo conteúdo) e, na fila 3.2, ação de despejo (240 sugestões) e declaração anual do MEI (212).
1. **Guia "Ação de despejo"** (`acao-de-despejo-prazos`), pros dois lados: motivos, aviso de 30 dias, 15 dias da citação pra pagar tudo, liminar de 15 dias, 6 meses quando o inquilino concorda e 30 ou 15 dias depois da sentença. Lei 8.245/1991 lida no texto vigente (cópia local de normas.leg.br, conferida com o Planalto). O art. 57 (aviso por escrito de 30 dias) é da locação não residencial; na moradia, a denúncia vazia é o art. 46, § 2º, e o guia separa os dois. Pesquisa em `docs/pesquisa/guia-acao-de-despejo.md`.
2. **Guia "Declaração anual do MEI"** (`declaracao-anual-do-mei-dasn-simei`): até o último dia de maio (tipo regulamento: a LC 123, art. 25-B, deixa o prazo pro CGSN), mesmo sem faturamento, multa da LC 123, art. 38 (2% ao mês, até 20%, mínimo de R$ 50 pro MEI), desenquadramento e baixa. O texto da Resolução CGSN 140/2018 não abriu (o sistema de normas da Receita só carrega com JavaScript): o guia cita a página do serviço no gov.br e o Perguntas e Respostas da Receita, que citam o art. 109. Duas pontas ficam em "não verificado": extinção nos 3 ou nos 4 primeiros meses do ano (o gov.br e a Receita divergem) e a nova redação do art. 38 pela LC 214/2025, com efeito futuro. Pesquisa em `docs/pesquisa/guia-declaracao-anual-mei.md`.
3. **Página `/quem-faz`:** a empresa (Lavs Criação e Tecnologia, sem CNPJ, sem nome de pessoa e sem endereço), o que o Acervo é e não é, o código aberto, o link pra Como conferimos e o contato@acervodocs.com. Organization com o mesmo `@id` do site, agora com `legalName` e e-mail, e AboutPage. Link no rodapé e em "Achou um erro?" de Como conferimos; entra no sitemap e no `llms.txt`.
4. Cada guia novo ganhou 3 links de chegada (despejo: aluguel, usucapião e Juizado; MEI: autônomo, imposto de renda e marca no INPI) e a novidade do dia. Site com 62 guias.

## 03/12/2026, parte 45: a multa do alistamento em reais (procura "quanto é a multa do alistamento militar 2026")
Sessão do site, pelo Search Console: as procuras do guia de alistamento são pelo valor da multa, e o guia dizia que ela não tem valor em reais. Nenhuma página do Exército, do Ministério da Defesa ou do gov.br mostra o valor de 2026.
1. **O número com o trimestre:** o guia passa a dar **R$ 6,38**, o último valor oficial, que o Ministério da Defesa dá pro 2º trimestre de 2025 ([Perguntas frequentes, item 20](https://www.gov.br/defesa/pt-br/assuntos/servico-militar/perguntas-frequentes-servico-militar), página atualizada em 28/07/2026). Diz que a multa é corrigida a cada três meses pelo IPCA-e e que o valor do trimestre é o que a Junta cobra na hora de pagar (pelas normas técnicas das Juntas, de 2019, Portaria 326-DGP, art. 49, é ela que gera a guia no sistema do Exército). Mantém a base de 1,3 UFIR e não calcula a correção.
2. **Taxa da dispensa:** R$ 6,38, pela [carta de serviço do Ministério da Defesa](https://www.gov.br/defesa/pt-br/carta-de-servico/servico-militar-obrigatorio-smo) publicada em 30/06/2026, que não diz o trimestre.
3. **Onde mudou:** o passo do valor da multa, o da taxa, o cuidado "Multa e taxa", a pergunta "Quanto é a multa do alistamento militar em 2026?" e uma pergunta nova sobre o custo do certificado de reservista ou de dispensa. A pesquisa ganha a reconferência de 03/12 com as citações literais.
4. **Fora:** o R$ 6,46 que a Prefeitura de Jundiaí deu em janeiro de 2026, sem dizer de onde veio, não entra como valor. A data de conferência do guia segue a de 29/11, porque só a multa e a taxa foram reconferidas.

## 04/12/2026, parte 46: botão sem contorno e o novo "Por que confiar" ("e1, e2, e16", "pode subir todos os ajustes pra eu conferir")
Sessão de identidade, com as respostas dela aos painéis C (03/12: "c09, c33, c24, c35, c28, c30, exemplo anotado TERRIVEL, traga mais") e E (04/12), repassadas pelo coordenador. Painel C: https://claude.ai/artifact/6kf9dpwcEUNSYSdfkabqdz. Painel E: https://claude.ai/artifact/QwmjtsXBwy5uLVyW3BbMsg.
1. **Escolhido pelos números dela:** botão secundário em azul claro, sem contorno (C28), e translúcido sobre a foto (C30); números em cartões com ícone (C09, C33); compromisso "X, não Y" com desenho e resultado com visto e link pra prova (C24, C35); um documento de verdade explicado com número em cada campo e linha reta até a nota (E01, E02); promessa com o número em destaque num cartão, ao lado de desenho (E16).
2. **Proposta desta sessão, que entra junto se ela juntar:** o botão principal `no` cheio no site, um à vista (C28 e C30 mostram um cheio ao lado do secundário, mas o grupo do painel era o do secundário); branco a 72% sobre cartão de cor (a leitura da C30 no Acervo, que não usa foto); o tom `no-claro-2` `#DFE2F4` pro hover e pro secundário em bloco `fosco`, onde o `no-claro` quase some (diferença de cor 4,6, contra 7,8 sobre `papel`); a certidão de nascimento como documento do exemplo anotado.
3. **Marcador numerado escrito no DESIGN.md:** o componente da parte 40 (PR lavinialencar/acervo#47, juntado em 01/12/2026) entra na seção 7, com a linha de que o app não tem passo numerado hoje e, se ganhar, usa o mesmo círculo.
4. **PR aberto pra ela conferir, sem juntar.** Junta só com o "junta" dela dito na sessão de identidade. O site monta a prévia em paralelo; o app aplica depois do junta.

## 04/12/2026, parte 47: "Por que confiar" com o exemplo anotado e o botão sem contorno (painéis C e E, em prévia)
1. **Pedido dela, pelo coordenador:** "sobre o painel novo. e1, e2,. e16," e "pode subir todos os ajustes pra eu conferir". Entrou em prévia; juntado em 04/12/2026 com o "junta" dela na sessão de identidade ("cara so mergea logo tudo"), sem publicar. O painel D ficou de fora porque ela ainda não respondeu.
2. **Exemplo anotado (E01 Enel e E02 Neoenergia):** o passo do guia Bebê nasceu vira uma folha desenhada em contorno de tinta. Cada parte leva um ponto azul na borda, uma linha reta até o marcador do Freela com o número e uma nota curta ao lado, alternando esquerda e direita. Abaixo de 960 px o número fica na borda de cada parte e as notas viram legenda embaixo. Substitui o cartão com 4 notas, que ela chamou de "TERRIVEL". O conteúdo segue sendo um passo de verdade, com a fonte e a data reais.
3. **Números em cartão com ícone (C09 Cloudflare e C33 Cloudflare Radar):** os 4 números ganham cartão fosco e um ícone de linha reta em azul.
4. **Promessas (E16 Mercado Livre, C24 DuckDuckGo e C35 Duolingo):** cada promessa tem um desenho de linha reta à esquerda, a frase no formato "X, não Y" quando cabe, um número quando existe e a prova com visto e link à direita. O número da primeira são as páginas oficiais que a conferência de segunda-feira abre (as mesmas de `fontes.json`), contadas no build. Os links levam a O que mudou, Quem faz o Acervo e O que o Acervo não faz (âncora `#nao-faz` em Como conferimos).
5. **Botão (C28 Notion e C30 Mercury):** o botão do site inteiro passa a ter fundo `no-claro` `#ECEEF8`, texto `no-escuro` `#2D3980` e nenhum contorno. O contraste do texto é de 9,1 por 1. A regra muda a V2: o DESIGN.md é atualizado pela sessão de identidade.
6. **Regras de sempre:** linha reta em tudo (só o círculo do marcador é à mão), nenhuma pessoa nos desenhos, nenhum botão preto, nenhum travessão, GSAP só no topo. Conferido: 0 órfã e 0 estouro de 360 a 1280 px, e axe 0 em 4 páginas a 1280 e 390.

## 04/12/2026, parte 48: a prévia do "Por que confiar" alinhada à parte 46, depois do merge do #56
1. **Por quê:** o #56 foi juntado com a primeira versão, feita antes da seção 7 do DESIGN.md. Esta parte acerta o site com ela e corrige a certidão; segue em prévia, sem publicar.
2. **Números em cartão** (C09, C33): cartão `card` com contorno `linha`, raio 16, ícone à mão de 26 px em `no` em cima, número em Rubik 600 tabular e rótulo embaixo.
3. **Exemplo anotado** (E01, E02): a certidão de nascimento do guia do bebê em modelo fictício, com "Modelo" escrito no topo, sem nome, número, rosto ou brasão (os valores são barras cinza). Quatro campos levam o marcador numerado, com linha reta de 1,5 px `no` até a nota. As notas ficam do lado só a partir de 1100 px: abaixo disso as colunas laterais ficavam estreitas e as notas 2 e 4 se sobrepunham em 960 px. Abaixo de 1100 px a folha vem sozinha (até 600 px), a linha sai, o marcador fica no campo e as notas viram a lista numerada embaixo. As notas seguem a Lei 6.015/1973 e o próprio guia.
4. **Compromissos** (C24, C35, E16): um cartão com 3 promessas, cada uma com um desenho do catálogo num quadro `fosco` ao lado, o título "X, não Y" e uma frase. Só a primeira tem número que o site confere: as páginas oficiais abertas de novo toda segunda-feira (as mesmas de `fontes.json`, contadas no build), em Rubik 600 grande. Cada uma leva o visto verde e o link pra prova (O que mudou, Quem faz o Acervo, O que o Acervo não faz, com a âncora `#nao-faz` em Como conferimos).
5. **Botões:** o secundário em `no-claro` com texto `no-escuro` em todo o site, com hover `no-claro-2`; em bloco `fosco`, `no-claro-2` com hover `#D5DAF1`. O principal `no` cheio só em "Ver os guias" do início (a página do app ainda não tem o botão de baixar).
6. **Conferido na prévia:** 0 nota sobreposta de 390 a 1440 px, 0 órfã e 0 estouro de 360 a 1280 px, e axe 0 em 4 páginas a 1280 e 390.

## 04/12/2026, parte 49: o botão na medida da seção 7
1. **Por quê:** conferindo a prévia do #57 contra a seção 7 do DESIGN.md, o botão do site inteiro estava com Inter 16 px e o foco com anel de 3 px. A regra pede Inter 600 15 px e anel `no` de 2 px a 3 px de distância.
2. **O que muda:** `.botao` passa a 15 px e ganha foco próprio de 2 px a 3 px de distância, com o raio do botão. Altura 48 e raio 12 já estavam certos. O foco dos links segue como era.
3. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 50: o "Por que confiar" mostra o guia, não a tela do app
1. **Por quê:** ela leu a certidão anotada como tela do app: "Tu botou a tela do app ... Só que aqui não é do app ... aqui a gente quer mostrar o guia. Então a gente só tem que mudar essa questão aqui para mostrar porque o guia é de confiança ... Pode ser o que é mais aberto, pode ser o do ... Por Hora do SUS, por exemplo."
2. **Guia escolhido:** o do cartão do SUS. No Search Console (29/11 a 02/12) ele é o mais aberto: 3 dos 6 cliques e 476 impressões. O de corte de energia tem 485 impressões e 0 clique; nenhum outro passa dele, então a prévia mostra um guia só.
3. **O que muda:** no lugar da certidão entra o começo do guia como ele está na página dele: título do guia (link), a linha "Fonte oficial em cada passo" com a data da conferência, o título da primeira seção e os 2 primeiros passos, com o marcador numerado, o selo, o texto e a fonte lida com a data. Tudo sai dos dados do guia no build. O passo virou um componente só (`Passo.astro`, CSS em `passo.css`), usado pela página do guia e pela home, pra os dois nunca ficarem diferentes.
4. **Fica como estava:** as 4 contagens, a nota dos passos de orientação, as 3 promessas e o botão "Como a gente confere cada guia".
5. **Limite deste guia:** todos os passos do cartão do SUS levam o selo "sem prazo". O trecho prova a fonte e a data, não um prazo.
6. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 51: parceria sempre escrita no lugar do "sem afiliado", e "Sobre o Acervo" sem a empresa
1. **Por quê, a promessa:** ela vai poder ter indicação discreta no fim de algum guia ("tipo, contabilidade ... bem no final vai ter assim, recomendação, Contabilizei. E aí vai estar claro que foi parceria"), então o site para de prometer "0 anúncios", "sem link de afiliado" e "não ganha comissão". No lugar entra a regra que ela aprovou: "Parceria sempre escrita: se um guia indicar um serviço, ele aparece no fim, marcado como parceria. O passo a passo nunca depende dele." É também o que o CDC pede (art. 36, publicidade identificável). Nenhuma indicação entra em guia agora.
2. **Onde mudou:** na home, o quarto número vira "passos com prazo escrito em lei" (contado no build, o mesmo selo da página do guia) e a segunda promessa vira "Parceria sempre escrita"; em Como conferimos, a caixa "O que o Acervo não faz"; na privacidade, saem os três "sem anúncio" (o resto segue: sem cookie, sem ferramenta de análise, sem rastreio, não vende dado) e a data passa a 04/12; no /app, "Sem anúncio" sai do "Nada de rastreio", pela mesma lógica.
3. **Por quê, a página:** ela pediu pra tirar a empresa da página ("tira isso da aqui"). Sem a empresa, "Quem faz o Acervo" fica sem resposta, então a página vira "Sobre o Acervo" em /sobre, com 301 de /quem-faz (no `_redirects`). Saem a abertura com o nome, a caixa "Quem responde", o nome no JSON-LD e na descrição; entra uma seção "Parceria sempre escrita" com âncora. Rodapé, Como conferimos, sitemap e llms.txt apontam pra /sobre.
4. **Decisão dela, em aberto:** sem a empresa em lugar nenhum, a política de privacidade fica sem identificar quem controla os dados (LGPD, art. 9º, III) e a página do app, que oferece a sincronização paga, fica sem nome empresarial e CNPJ (Decreto 7.962/2013, art. 2º, I).
5. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 52: texto corrido até a borda, sem medida de leitura, e Sobre e Como conferimos numa coluna
1. **Por quê:** ela viu Sobre e Como conferimos com o texto parando antes do fim e a coluna da direita quase vazia: "por que esses textos não vão até o final da página ... tudo fica uma coluna em vez de ser 2, com o lado direito quase sem nada". Sobre a medida de leitura: "Não é ruim, cara. É ruim se o texto estiver muito apertado. O espaçamento entre linhas está baixo. Ou o tamanho da fonte também está ruim ... Corta isso ... Isso aí só faz tu fazer texto que não vai até o final da página. Eu acho horrível."
2. **Regra nova, pro site do Acervo e qualquer site dela:** texto corrido vai até a borda do conteúdo, sem `max-width` de medida de leitura. Quem garante a leitura é a entrelinha e o tamanho da letra, que ficam como estão. Desfaz o "parágrafo na medida" da parte 42 (o "limita os parágrafos" de 02/12): sai `main p{max-width:var(--medida)}`, sai a variável `--medida` e sai o teto das listas da Privacidade e do texto da página 404. O DESIGN.md (tabela de tipo, linha do Corpo) passa a dizer isso.
3. **Sobre o Acervo e Como conferimos:** uma coluna só, sem a coluna da direita a partir de 1000 px. Em Sobre, o contato vira uma faixa de uma linha logo abaixo da abertura, na largura toda, em `fosco-forte`, raio 16, sem contorno, com o envelope do catálogo; no celular quebra em 2 linhas. Em Como conferimos, "O que o Acervo não faz" (mantém o `#nao-faz` que a home usa) e "Licença" viram seções depois das 5 regras, e "Achou um erro?" vira a mesma faixa, no fim.
4. **O que fica em 2 colunas:** o cartão do passo do guia a partir de 1100 px, porque a direita tem conteúdo ("Onde fazer" e a fonte). A coluna do texto deixa de usar a medida: vira `1fr` e a da direita vai até 300 px. A 1280 px as larguras ficam iguais às de hoje (602 e 300 px); a 1100 px o texto perde 19 px.
5. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 53: decisões dela sobre o #59 ("Pode seguir")
Ela respondeu no chat do coordenador "Pode seguir" à pergunta "Sigo as 3 recomendações e junto o #59 e depois o #60?".
1. **Quem controla os dados:** o nome da empresa entra só na política de privacidade, na seção "Quem cuida dos dados", como controladora (LGPD, art. 9º, III): "A controladora dos dados do Acervo é a Lavs Criação e Tecnologia Ltda.", com o contato@acervodocs.com. Sem CNPJ e sem endereço. JSON-LD, Sobre o Acervo, rodapé, llms.txt e o /app seguem sem a empresa: no site servido, "Lavs" aparece só em /privacidade. Fecha o item 4 das decisões abertas.
2. **Trecho do SUS:** fica, mesmo com todos os passos no selo "sem prazo".
3. **Como conferimos:** numa coluna, com a faixa de contato no fim, como está na prévia.

## 04/12/2026, parte 54: o trecho do guia volta a ter os marcadores do "Por que confiar"
1. **Por quê:** com o trecho do SUS no ar (parte 50), ela mandou o print e perguntou: "oxi, agora isso aqui ta pra que? nao era pra ser tipo uma marcador do porque confiar?". O pedido da parte 50 trocou a certidão pelo trecho e não disse pra manter as notas; sem elas, o trecho virou uma cópia do guia.
2. **O que muda:** o trecho fica com 1 passo só (o primeiro do guia do cartão do SUS), do jeito que está na página do guia. Quatro partes que provam a confiança ganham contorno no azul `no` e o marcador numerado (o círculo à mão da seção 7, em 26 px) logo ao lado, no fluxo do texto, pra nunca cobrir nada: 1, a linha "Fonte oficial em cada passo" com a data da conferência do guia; 2, o selo do prazo; 3, a norma lida com o link; 4, a data da leitura. Embaixo do passo, as 4 notas numa fileira (4 colunas no computador, 2 no tablet, 1 no celular), com o mesmo marcador.
3. **As notas descrevem o campo,** nunca a data ou a norma de hoje, pra continuarem certas depois da conferência de segunda. A do selo diz "como aqui" só se o passo do trecho for "sem prazo" (calculado no build).
4. **As páginas de guia não mudam:** o componente do passo só desenha os marcadores quando a home pede; o HTML das 62 páginas de guia saiu idêntico ao da main.
5. **Em aberto pra ela ver no print:** o passo mostra o próprio número (1) no círculo grande, e a nota 1 usa o mesmo círculo, menor. Se ela ler o 1 do passo como uma quinta nota, a saída é tirar o número do passo só no trecho.
6. **DESIGN.md seção 7, parte 2:** ainda diz "os 2 primeiros passos" e que o documento anotado saiu; passa a valer 1 passo com os marcadores. Fica com a sessão de identidade.
7. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 55: as 3 promessas na mesma grade, o 297 no tamanho do texto e a Privacidade numa coluna
1. **Promessas:** ela viu as 3 a uns 1470 px: "O de cima tá mais harmônico, né? Onde acontece a quebra. O segundo não. Ele vai até o final. No terceiro tem um outro padrão ... Vamos padronizar isso entre eles." Cada linha tinha a própria grade e a coluna do link mudava com o texto do link. Agora as 3 usam as colunas da lista (subgrid): ícone, texto e link, com a coluna do link na largura do maior link e os vistos um embaixo do outro. O texto das 3 tem a mesma largura e quebra antes da coluna do link, a exceção que ela aceitou ("Eu vou concordar de tu quebrar a linha") só onde tem coluna de link ao lado. Sem o equilíbrio automático de linha do navegador nas promessas, que encurtava a primeira linha da terceira. No tablet e no celular o link vai pra baixo do texto, igual nas 3.
2. **O 297:** "esse 297 estrondosamente grande? Eu acho que não precisava ... ele pode ter o tamanho normal." Vira parte da frase, no tamanho do texto, em `no`: "297 páginas oficiais abertas de novo toda segunda-feira. Se alguma mudou, o guia é revisto e ganha data nova." A primeira promessa fica no mesmo desenho das outras duas (título e texto).
3. **Privacidade:** "coloca toda essa página com uma coluna e esse resumo no topo. Pronto." O resumo sai da coluna da direita e vira uma faixa na largura toda logo abaixo da data, antes de "O que o Acervo guarda", com o fundo `fosco-forte` e o raio 16 da faixa de Sobre o Acervo, sem contorno. O texto do resumo não muda.
4. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 56: fios retos dos marcadores às notas no computador, promessas uma frase por linha com botão e "toda semana"
1. **Fios:** ela aprovou o trecho do SUS com marcadores ("Pô, agora sim, mano ... E tá funcionando super no celular"), mas no computador "não dá pra entender que isso que tá ali em cima é o para se conectar com de baixo ... o 2 ali com 2 e assim vai". A partir de 1000 px as notas saem da fileira e vão pra uma coluna à direita do passo, cada uma na altura do seu alvo, e um fio reto de 1 px em `no` liga o marcador do alvo ao da nota (o desenho do E01 e E02 do painel E, "linha reta até a nota"). Nota que não cabe na altura do alvo desce e o fio faz cotovelo em ângulo reto; o cotovelo do alvo mais baixo fica mais à esquerda, então nenhum fio cruza outro. Motivo: ligação por linha agrupa mais forte que proximidade e número igual (conectividade uniforme). O passo do trecho fica numa coluna só (como a página do guia no tablet) e a data ganha linha própria, pra cada alvo terminar a sua linha. Passar o mouse numa nota ou num alvo acende o fio dos dois. Sem script, as notas ficam empilhadas na coluna. Celular e tablet não mudaram.
2. **Promessas:** "A quebradinha aqui podia ser mais cedo ... Se alguma mudou, aí já pode quebrar para a linha de baixo. Assim como na restante". Uma frase por linha do tablet pra cima, a coluna do texto na largura da frase mais longa e um vão maior antes dos botões, igual nas 3 (exceção dela à regra do texto até a borda, só aqui). No celular a quebra cai onde couber. Os 3 links viram o botão secundário pequeno do DESIGN.md (`no-claro`, texto `no-escuro`, 36 px, seta no lugar do visto): "um botãozinho mais agradável".
3. **Toda semana:** "Não precisa botar a data, mano ... são abertas semanalmente, ponto." A promessa fica "297 páginas oficiais abertas toda semana."; a nota 1 do trecho e a regra 4 do Como conferimos trocam "segunda" por "toda semana", pra o site dizer a mesma coisa.
4. **Rodapé:** sai "Todos os prazos" da coluna Acervo ("eh que ja tem no topo da pagina saca"). A página /prazos continua no topo.
5. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 57: "O que mudou" vira lista por dia com página própria pra cada mudança
1. **Por quê:** ela achou a página de cartões em 2 colunas com o texto inteiro cansativa: "Eu sinto que poderia ser uma linha do tempo de coluna única ... a pessoa não precisa ver toda a alteração. Pode ser tipo um marcador ... se ela quiser ver mais, ela abre a página ... o que mudou é uma página de post". No painel de 11 referências reais ela escolheu o N04 (Plain): a data numa caixa à esquerda e o item curto que abre o post.
2. **A lista:** a data aparece uma vez por dia, numa caixa com contorno `linha` na coluna da esquerda, com quantas mudanças tem o dia embaixo; os itens daquele dia ficam empilhados ao lado (36 das 37 são de 29/11). Cada item tem o tipo num selo, o título e uma frase, e a linha inteira abre a página da mudança, com a seta no fim. Linha reta de 1 px entre um item e outro só na coluna do item, e entre um dia e outro de ponta a ponta. No computador a caixa da data acompanha a rolagem enquanto o grupo dela está na tela. No celular a data vai pra cima do grupo. A frase vai até a borda da coluna do item, sem corte com reticências como no Plain.
3. **A página de cada mudança** (`/novidades/<slug>`): a mesma grade, com a caixa da data à esquerda; à direita o tipo, o título, o texto inteiro, os guias que ela mudou (cada um com a data da conferência), a mudança mais antiga e a mais nova e o botão "Ver tudo o que mudou". Tem imagem de compartilhamento própria (1200 por 630, o tipo, o título e a data), JSON-LD de artigo e entra no sitemap com a data dela.
4. **Os dados:** cada mudança ganhou `slug` (escrito à mão, pra o endereço não mudar quando o título for corrigido), `resumo` (uma frase, só com fatos do texto: todo número da frase foi conferido contra o texto) e, quando o título passa de 60 caracteres, `tituloSeo` pra aba e o Google. A trava do build quebra se faltar slug, se ele repetir ou tiver acento, se o resumo tiver mais de uma frase ou se faltar o título curto.
5. **Feed RSS:** cada item leva pra página da mudança, e o identificador passa a ser o endereço dela. Antes era a data e a posição na lista, que mudava toda vez que entrava uma novidade no topo.
6. **Número junto da palavra:** na lista e na página, o espaço entre um número e a palavra seguinte ("2 dias", "R$ 164", "art. 289") não quebra.
7. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 58: o alvo do trecho sem número no computador, a parceria em 3 linhas e os números em cartão sem negrito
1. **Alvo sem número (a partir de 1000 px):** "talvez não precise do número, agora que tem essa linhazinha ... o número que tá em cima da informação, que no caso é do lado esquerdo, no PC, eu acho que ela pode sair ... A linha já ficou bem didático." O marcador numerado ao lado do alvo some; o contorno de 1,5 px em `no` fica, e o fio sai da borda direita do contorno (começa no meio do traço, então encosta sem fresta e nunca entra no vão de 3 px). As notas da direita continuam com o número, e passar o mouse no alvo ou na nota continua acendendo o fio. Abaixo de 1000 px nada muda: sem fio, o número do alvo é o que liga à nota, então ele continua no HTML.
2. **Nota na altura exata do alvo:** sem o número, o alvo tem altura quebrada (21,6 px), e o arredondamento de uma nota se somava no da seguinte (a nota 3 ficava 1,7 px acima do alvo a 1100 px). Agora cada nota é medida já com as de cima no lugar.
3. **Parceria em 3 linhas (a partir de 900 px):** quebra depois de "no fim,": "Se um guia indicar um serviço, ele aparece no fim," / "marcado como parceria." / "O passo a passo nunca depende dele." ("até onde vai marcado, já poderia ter quebrado para baixo a linha ... para dar um respiro entre o botão"). A coluna do texto encolhe pra frase mais longa que sobra ("Se alguma mudou, o guia é revisto e ganha data nova.") e o vão até os botões cresce igual nas 3. No celular a quebra cai onde couber.
4. **Números em cartão sem negrito, em teste:** "Tira o negrito deles, vamos dar uma testada". Os 4 números (guias, passos, passos com fonte lida, passos com prazo em lei) passam pra Rubik 400 no mesmo tamanho; a home carrega só a Rubik 400 latina pra isso. O 297 dentro da promessa não muda.
5. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 59: a home fechada (título numa linha, legenda colada, a animação da identidade e a página mais leve)
Pedido dela: "bora fechar a página home ... Sobe as animações que era pra ... todas as animações que era pra estar. Que vai ser bem que identidade do acervo. E já deixa a página home num trinco ... tudo 10/10 ... a página home fica de referência pro restante".
1. **Título do trecho numa linha (a partir de 1000 px):** "esse título, ele deveria ser uma linha só". O título do guia sai da coluna do passo e ocupa a largura toda do trecho, com a linha reta que abre o bloco. Cabe numa linha de 1000 a 1920 px (30 a 36 px). No celular quebra onde precisa.
2. **Legenda colada no passo:** "deixa ele um pouquinho mais pra cima ... mais perto do banner do SUS". "O primeiro dos 25 passos" fica 18 px embaixo do cartão (eram 86 px, empurrada pela coluna das notas). A coluna das notas desce ao lado da legenda; a terceira linha da grade é flexível, então só ela cresce.
3. **A segunda animação da página, a assinatura da marca:** a linha reta se desenha e o ponto azul pousa, a mesma do mídia kit e da flor do topo. No computador, cada fio do "Por que confiar" se desenha do alvo até a nota (0,8 s, um a cada 0,24 s) e o marcador da nota pousa quando o fio chega; no celular e no tablet, os números pousam no passo e depois nas notas. Toca uma vez, quando o bloco chega a 60% da altura da tela (IntersectionObserver, sem ScrollTrigger, que somaria uns 17 KB). Nenhum texto some; quem pede menos movimento vê tudo parado. Isso troca "GSAP só no topo" (parte 47, item 6) pela regra dela: o topo e um bloco-chave animam.
4. **Página mais leve, em todas as páginas:** (a) o CSS vai dentro do HTML (`inlineStylesheets: "always"`), sem pedido de folha de estilo antes do primeiro texto; (b) a Inter vem numa fonte variável só (`@fontsource-variable/inter`, 47 KB) no lugar de um arquivo por peso (4 na home, 94 KB). A `@fontsource/inter` fica no projeto pras imagens geradas. Medido no Lighthouse de celular, 5 rodadas por versão, mediana: produção 99 (texto em 1,39 s, 194 KB), só o CSS embutido 99 (1,16 s), CSS embutido e Inter variável **100** (1,07 s, **133 KB**).
5. **Fica com ela:** o Cloudflare injeta o script de medição (Web Analytics, `cloudflareinsights`) em toda página do acervodocs.com, configuração da zona, não do código. Contradiz a privacidade ("o site não tem nenhum script de análise"). As prévias em pages.dev não têm.
6. **Conferido:** ver o PR.

## 04/12/2026, parte 60: o checklist da home aplicado nas outras páginas, antes da revisão dela
1. **Por quê:** "com base no que tu já viu reclamando nessa página home, o que tu faria? Já para corrigir as outras e reduzir meu tempo de revisão". Toda página que não é a home passou pelos 17 itens do checklist de composição (Brain, `feedbacks/design-visual.md` item 20) e pelas 2 regras de texto (`site-e-pagina.md` itens 17 e 18): 3 guias de tamanhos diferentes (adoção, com 43 passos; auxílio por incapacidade; perdi meus documentos), Todos os guias, a categoria Casa, Prazos, O app, Como conferimos, Sobre, Privacidade, O que mudou com uma mudança e a 404, a 1440, 1280 e 390 px, rolando seção por seção. As regras de texto passam (dia da semana, parceria e razão social conferidos por busca no HTML).
2. **Corrigido, por ser aplicação direta de um item** (tabela completa no PR):
   1. Guia (vale pros 62): números da fila sem negrito, Rubik 400 no mesmo tamanho (17; a Rubik 400 passa a vir do Base.astro); "Onde fazer" vira caixa de texto corrido, com a seta colada na última palavra, sem encolher e sem partir em duas colunas quando há palavra colada (2); sem calculadora, a nota da linha do tempo desce pra baixo dos cartões, junto da legenda dos selos (3 e 4); "Quando procurar ajuda" em uma coluna (3); "Como a gente confere cada guia" vira botão com seta (15); a lista "Leve" e a de "O que ainda não conferimos" usam a mesma bolinha azul cheia (4); no celular, o prazo e o selo ficam sempre embaixo do título do passo (5 e 8).
   2. Todos os guias e categoria: o cartão mostra só a primeira frase do resumo (13; média de 108 caracteres contra 265, e a lista no celular cai de 23,2 mil px pra uns 17,1 mil); a contagem de cada momento fica colada no nome (2); o primeiro momento ganha respiro dos chips; título do cartão não parte no hífen ("DASN-Simei", pela cola de órfã).
   3. Prazos: o aviso "Prazo é ponto de partida" sai do fim da página (38 mil px abaixo) e vira faixa logo abaixo da abertura (4 e 12); "Baixar e citar" ganha o botão "Ver a planilha no Zenodo" (15); número e unidade do prazo não se separam na quebra. A primeira coluna da tabela vai de 130 pra 160 px: em 130, 3 prazos ("até 90 dias do reconhecimento", "até o fim do benefício original" e "graduação: desde 1º/07/2025") passavam até 22 px da caixa a partir de 768 px, achado pelo detector do impeccable.
   4. O app: o texto de "Nada de rastreio" volta pra perto do título (5); as datas do calendário de exemplo batem com a Central (04 e 19 de dezembro, antes 14 e 29); "faltam 4 dias" e "e-mail" não quebram no meio.
   5. Privacidade: as listas usam a bolinha azul e o vão das listas de O app (4); "R$", "AES-256-GCM", "crash report" e "e-mail" não quebram no meio.
   6. 404 e busca vazia: "Ver todos os guias" com seta, como todo botão (15).
   7. Menu: Prazos, O app e Como conferimos ganham a marca de página atual. Nunca ganhavam, porque o caminho chega como "/prazos.html" com o build em arquivo.
   8. Itens 19 e 20 do checklist (que passou a ter 20 itens depois da home fechada, parte 59): no guia, o título da linha do tempo sai da coluna ao lado da calculadora e ganha a largura toda, com a calculadora embaixo (57 dos 62 cabem numa linha de 1000 a 1920 px; os 5 de título longo ficam pra ela); em O app, o título de cada recurso de "Tudo o que o app faz" ganha uma linha própria, com texto e tela embaixo, lado a lado. O título do topo de O app fica em 2 linhas ao lado do celular, o mesmo desenho do topo da home. Item 20: nenhuma legenda longe do que descreve nas 13 páginas.
   9. Menos movimento (conferência da identidade): com menos movimento pedido no aparelho, a seta do menu Guias, as setas do sumário do guia e o + das perguntas frequentes só trocam de posição ao abrir, sem girar, como na /novidades.
   10. Título com palavra sozinha no celular (já estava assim no ar; o colar.mjs não trata título): "Política de privacidade" a 390 e 360 px e "Carro e trânsito" em Todos os guias a 360 px. As 2 últimas palavras descem juntas.
3. **Não corrigido, pede escolha dela:** listado no PR, cada uma com 2 opções e print. O cartão do passo em 2 colunas a partir de 1100 px ficou nessa lista mesmo sendo o item 3, porque a parte 52 decidiu manter as 2 colunas. A faixa de contato de Como conferimos continua no fim, como a parte 52 decidiu.
4. **Conferido na prévia:** ver o PR.
5. **Web Analytics da Cloudflare desligado (decisão dela, 04/12):** "não precisa mais desse lance do Analytics de antes, então desliga". Desligado no painel do acervodocs.com (RUM em Disable, com o histórico guardado); a promessa da /privacidade, sem cookie nem ferramenta de análise, volta a valer, e o texto da página não muda.

## 04/12/2026, parte 61: home aprovada; a data do "O que mudou", os números e o cartão do passo no guia, e respiro em volta do exemplo do SUS
1. **Home aprovada (decisão dela, 04/12):** "Oficialmente, página home aprovada. Aleluia!" A home passa a ser a referência das outras páginas. Mudança nela daqui pra frente só com pedido dela.
2. **Data do "O que mudou":** "melhorar o design data, tá bem apagado". A caixa de 14,5 px com contorno `linha` vira o dia e o mês em Rubik 600 30 px (28 no celular), com o ponto azul fechando a data como fecha o "a." do símbolo. O ano fica embaixo, em Inter 600 15 px `tinta-2`. É o mesmo tamanho do dia na Central do app. "36 mudanças" sobe pra 14,5 px `tinta-2`. Um componente só (`DataDia`) na lista e na página de cada mudança. Também foi testada a caixa com contorno de 1,5 px em `tinta` e data a 18 px; saiu porque parecia botão.
3. **Números do topo do guia:** "isso aqui em todo guia tá estrondoso demais". Os 4 números (passos, prazos em lei, fontes lidas, itens) iam até 88 px. Agora vão de 28 a 34 px em Rubik 400 (30 no celular), tamanho de dado e não de cartaz. O "Por que confiar" da home não muda.
4. **Cartão do passo no guia em coluna única (substitui a parte 52):** "a coluna do lado direito e a esquerda ... o restante ... ir para baixo ... uma coluna única ... esse texto ele vai até o final do banner ... e embaixo vai entrando informações complementares". O título e o prazo ficam no topo, com o prazo e o selo no canto direito. O texto vai até a borda do cartão. Embaixo, depois de um fio reto de 1 px, entra a linha complementar: "Onde fazer", a fonte lida e, depois de uma divisória de 1 px, "consultada em". O que não cabe desce um nível. No celular a data desce pra linha própria, sem divisória. O trecho do cartão do SUS na home já era de coluna única e fica como ela aprovou.
5. **Respiro em volta do exemplo do SUS na home:** "aumenta o espaço onde começa o cartão do SUS ... onde tem a lei, não achismo ... mesma coisa, espaça". Da nota dos números até a linha que abre o exemplo: de 40 pra 80 px (de 28 pra 56 no celular). Do fim do exemplo até "A lei, não o achismo": de 48 pra 96 px (de 40 pra 64 no celular).
6. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 62: a assinatura na linha do tempo do guia, no lugar dos cartões que sobem
1. **Por quê (decisão dela, 04/12):** "Troca pela assinatura". Os cartões de prazo subiam 18 px e o texto saía de um desfoque de 3 px. Agora cartões e texto nascem no lugar, e a animação é a mesma assinatura da home: a linha reta se desenha e o ponto azul pousa. A especificação está na seção 9 do DESIGN.md ("Guia, em prévia").
2. **O desenho, de 641 px pra cima:** um traço de 1 px `no` em cima de cada fileira de cartões, do primeiro ponto até a borda direita do último cartão, e um ponto de 12 px `no` cheio em cima do tempo de cada cartão (no começo do número no computador, no centro do bloco do tempo em 2 colunas). Em 2 colunas, o cartão que sobra sozinho ganha a linha só dele. Do ponto ao cartão são 14 px, e o vão entre fileiras cresce 26 px pra caber o eixo. O cartão não muda.
3. **No celular, sem eixo:** a especificação mandava tirar o eixo se os cartões, 24 px mais estreitos, quebrassem pior a 360 px. Teste nos 46 guias com linha do tempo, a 360 e 390 px: 158 textos de cartão (título, fonte, unidade) ganhavam uma linha. Nenhuma palavra ficou sozinha e nada estourou, mas a quebra piorou, então o celular fica como está, sem eixo e com os cartões parados.
4. **A animação:** o traço de cada fileira se desenha em 0,8 s (`power2.inOut`), e a fileira de baixo começa quando a de cima acaba. Cada ponto pousa (0,5 s, `back.out(2.6)`) no instante em que o traço chega nele, pela conta inversa da curva; o primeiro pousa junto com o começo do traço. Um IntersectionObserver só, quando o trilho chega a 60% da altura da tela, uma vez. Sai o ScrollTrigger, que só o guia usava: o script do guia cai de 47,5 KB pra 6,1 KB (sem gzip).
5. **O eixo mora no CSS, o JS só esconde:** a posição sai toda do CSS (top e left, nunca transform), então acompanha a calculadora, a fonte e a largura sem medir nada. Aparece pronto sem JS, na impressão (mesmo antes de rolar até os prazos), com menos movimento e com o guia aberto já abaixo do trilho (link pra uma seção, ou página recarregada ali). Se o trilho entra pela parte de cima da tela, também aparece pronto, sem tocar. Se a altura ou a largura muda no meio da animação (data digitada na calculadora, tela girada), ela termina na hora.
6. **Pra ela confirmar na prévia:** volta uma linha com pontos em cima dos cartões, parecida com a linha do tempo horizontal com nós que ela trocou pelos cartões em 30/11 (seções 0 e 7 do DESIGN.md, "Prazo no guia do site"). A diferença é que os cartões continuam sendo o conteúdo e o eixo não leva texto.
7. **Conferido na prévia:** ver o PR.

## 04/12/2026, parte 63: revisão geral do site, correções diretas

Revisão de todas as páginas fora do /app (114 páginas, 1440, 1000, 390 e 360), feita enquanto o /app anda na sessão do site. O que é correção vai direto (regra dela de 04/12: "prova tudo, não espera eu dar mais correção que eu mesma mandei tu fazer"); o que é gosto vai pra uma prancha numerada.

1. **Divisória da data no cartão de passo:** a parte 61 pôs a fonte e a data na mesma linha com um fio entre as duas. Quando a data quebrava pra linha de baixo, o fio abria a linha ("| consultada em"). Agora o fio é desenhado no vão entre as duas (`.f-data::before`, 11 px à esquerda) e a `.fonte` corta o que sobra na borda (`overflow-x:clip` com 6 px de folga, pra não cortar o anel de foco). Medido: 4.065 datas, 1.479 quebradas, nenhuma abre linha com o fio, nenhum anel de foco cortado. Só nos passos dos guias (`.passos:not(.tr-passos)`).
2. **Rodapé sem repetir o topo:** sai o link "O app" do rodapé, que já está no topo em toda largura. "Como conferimos cada guia" fica no rodapé só abaixo de 861 px, onde o topo esconde esse link no menu. Regra dela: "eh que ja tem no topo da pagina saca".
3. **Hífen que não quebra no título do guia citado em O que mudou:** "DASN-Simei" quebrava no hífen a 390. O título passa a usar o hífen que não quebra (U+2011) entre letras.
4. **Palavra sozinha no fim da linha, contada nas 114 páginas a 360 e 390:** eram 137 marcações. 78 são o ano da data embaixo do dia (desenho da data, parte 61), 21 são endereço no fim da licença e da citação (endereço não cola), 6 são falso alarme. As 32 de verdade vinham de três buracos da cola (`scripts/colar.mjs`), agora fechados:
   1. **Título (h1 a h4) não passava pela cola:** o `text-wrap: balance` deixava "Como fazer / testamento". Agora cola, com teto próprio pro par (h1 16, h2 22, h3 e h4 24 letras), medido a 360 px pra não estourar.
   2. **Palavra longa no fim do parágrafo** ("responsabilidades.", "redirecionamento."): o teto de 14 letras era da célula de tabela. Fora da tabela vai até 18; o teto do par (28) segue igual, então nada fica mais largo do que já ficava.
   3. **Penúltima palavra com hífen partia** ("e-/mail comum.", "pós-/parto imediato."): agora ganha `<sem-quebra>` também. Domínio curto sem caminho ("consumidor.gov.br") cola fora da tabela.
   Medido depois: 0 palavra sozinha de verdade a 360, 390 e 1440, 0 estouro de página e de bloco. Ficam dois casos de largura: "Aposentadoria por incapacidade permanente" (o par de 23 letras estoura 16 px a 360) e "licença-maternidade" no título do guia da gestante, mais largo que a tela a 36 px.

## 04/12/2026, parte 64: a página do app fechada no padrão da home

Pedido dela: "agora podemos focar na pagina do app. feito isso entramos em revisao geral do site e acaba!" (a página de venda do app, `/app`, não o app). A /app foi auditada a 1440, 1000, 390 e 360 contra a home aprovada (parte 61), com o checklist de composição (Brain, `feedbacks/design-visual.md` item 20) e as regras de página de venda. Correção vai direto; gosto vai pra prancha numerada.

1. **Topo na escala da home:** o título ia até 84 px (`6vw`) e a abertura até 21 px; agora são os da home, até 72 px (`5.4vw`) e até 20 px, com 20 px entre os dois. O vão até "Como funciona" é o da home até "Escolha o momento" (96 + 8 px; 64 no celular), e as seções seguintes ficam a 120 px uma da outra (96 no celular), como na home. Antes eram 110 e 90. O título continua em 2 linhas ao lado do celular de 900 a 1920 px.
2. **Texto colado no título em "Tudo o que o app faz":** o texto ficava centrado na altura da tela ao lado e caía até 100 px abaixo do próprio título (item 20 do checklist). Agora começa logo embaixo do título, e o quadro da tela ocupa a altura da linha. As larguras das colunas não mudaram (escolha 13 da prancha).
3. **Fonte no guia de exemplo:** "49 guias, com a fonte em cada passo" mostrava os passos sem a fonte. Cada cartão ganha a norma embaixo do selo, como o cartão do passo no app (`GuiaDetalheScreen`, `fonteTexto`): Lei 6.015/1973, arts. 30 e 50; Lei 9.656/1998, art. 12, III, b; e, no passo feito, CLT art. 473, III e ADCT art. 10 §1º (as normas dos 5 dias de hoje).
4. **A ficha como ela aparece na tela de bloqueio:** a ilustração era um formulário (Nome, Tipo sanguíneo...). Agora é o aviso fixo do Android com o texto que o app escreve (`app/src/notificacoes/fichaEmergencia.ts`, `montarCorpo`): "Ficha de emergência de Ana Souza", "Tipo sanguíneo: O+", "Alergias: Dipirona", "Contato: Marcos, (91) 9 0000-0000", com "Assim aparece na tela de bloqueio, no Android" em cima, a frase da prévia do app. O widget do iPhone existe no código (`app/targets/widget`), então a lista não muda.
5. **Link da fonte com o número de verdade:** "Link pra fonte oficial de cada passo" não valia pra todos: 963 dos 985 passos do app têm endereço, e o app só mostra o link nesses. A frase passa a "Link pra fonte oficial em 963 dos 985 passos", contada no build.
6. **Sem salto quando a fonte chega:** no celular, a abertura do topo quebrava numa linha a menos com a fonte de reserva e, quando a Inter chegava, o celular logo abaixo descia 27 px (Lighthouse no celular: CLS 0,12, já na main). A /app agora pré-carrega a Inter do texto pelo `slot="head"` do `Base.astro`, o mesmo arquivo que o CSS pede: CLS 0 e o primeiro texto 0,4 s mais cedo na medida local. A home (CLS 0,003) e os guias (0) não precisam.
7. **A assinatura da marca no topo e no "Como funciona"** (seção 9 do DESIGN.md, a parte 59 pra home e a 62 pro guia):

   | Onde | O que se mexe | Duração | Intervalo | Curva | Quando |
   |---|---|---|---|---|---|
   | Topo, Central do celular | as 2 linhas entre os dias se desenham da esquerda pra direita | 0,8 s | 0,18 s | `power2.inOut` | ao abrir a página, depois de 0,2 s |
   | Topo, Central do celular | o + azul pousa (`y` de -10 pra 0, `scale` de 0,6 pra 1, opacidade de 0 pra 1) | 0,5 s | 0,35 s antes da última linha acabar | `back.out(2.6)` | depois das linhas |
   | Como funciona, de 900 px pra cima | a linha reta do centro do 1 ao centro do 3 se desenha | 1,2 s | | `power2.inOut` | uma vez, quando a lista chega a 60% da altura da tela |
   | Como funciona, de 900 px pra cima | cada marcador pousa quando a linha chega nele (pela conta inversa da curva: 0, 0,6 e 1,2 s) | 0,5 s | | `back.out(2.6)` | junto com a linha |
   | Como funciona, abaixo de 900 px | o 1 pousa; cada trecho vertical se desenha de cima pra baixo e o marcador de baixo pousa quando o trecho chega nele | 0,8 s por trecho | um trecho depois do outro | `power2.inOut` e `back.out(2.6)` | uma vez, quando a lista chega a 60% da altura da tela |

   Texto nenhum some: só as linhas, o + e os marcadores, que são `aria-hidden`. A posição fica toda no CSS; as linhas usam as variáveis `--f`, `--x` e `--y`, que valem 1 sem o script, então aparecem inteiras sem JS, na impressão e com menos movimento. A lista usa a máquina de estado do guia (`movimento()`, parte 62): aberta já abaixo dela, recarregada no meio ou entrando por cima, aparece pronta; a tela mudando no meio (inclusive passando de 900 px) termina a animação na hora. A tabela da seção 9 do DESIGN.md ("Onde anima hoje") ganha estas linhas quando o DESIGN.md for atualizado.
8. **Na prancha, esperando os números dela:** 13 (colunas de "Tudo o que o app faz" nas linhas pares), 14 (a nota "As telas desta página são ilustrações"), 15 ("4 dias" em negrito no topo; o app real usa Rubik 600 em 48 px), 16 (marcadores numerados ligando a lista à tela, a decisão aberta 3) e 17 (a ficha dentro de uma tela de bloqueio desenhada). O PR sai com os 5 como estavam.
9. **Conferido na prévia:** ver o PR.

## 05/12/2026, parte 65: o número cola à unidade

Achado da revisão geral (parte 63), conferido no celular: a 390 px o número ficava numa linha e a unidade na outra ("até 3 / meses", "90 / dias", "art. / 50"). É correção, sem gosto: vai direto.

1. **A cola (`site/scripts/colar.mjs`) ganha um passo antes da última palavra:** o espaço entre o número e a unidade que vem depois (dias, meses, anos, horas, semanas, minutos, parcelas, vezes, salários, km, kg, reais, pontos, %) e entre a abreviação que pede número (art., §, nº, R$, Lei, inciso, alínea, Decreto, Resolução, Portaria, Súmula, Tema, RN, Provimento) e o número, ou o romano do inciso, vira espaço não separável (U+00A0). Nenhum caractere visível muda.
2. **Vale em todo texto da página**, fora do `<head>` e do desenho em svg, não só no bloco folha: o número parte em qualquer lugar. Também cola quando o número fecha um negrito e a unidade vem depois ("<strong>4</strong> dias").
3. **A trava conta as duas colas:** o total de U+00A0 novos tem de bater com a soma das últimas palavras e dos números colados. 2 testes novos (16 no total).
4. **Medido nas 114 páginas a 360, 390 e 1440 px, no ar contra a prévia:** número partido da unidade (ou abreviação partida do número) entre duas linhas, **1.093 no ar e 0 na prévia**. Palavra sozinha e estouro iguais nos dois (148 marcações, as mesmas, e 0 estouro). Acessibilidade 0 problema, fluxo de ponta a ponta 29 e 28 linhas ok, como antes. O build cola 6.575 números em 115 páginas.
5. **Correção da parte 63, item 4:** os falsos alarmes eram 6 e as palavras sozinhas de verdade, 32 (não 4 e 34).

## 05/12/2026, parte 66: as escolhas da prancha da revisão geral

A prancha da revisão geral (16 escolhas, `01 Projetos/Lab/acervo/prancha-revisao-geral-2026-12-04/` no Brain) voltou com a resposta dela: "tudo no recomendado". Todas no A, menos a 8b, que fica como está. As correções diretas da mesma revisão são a parte 63.

1. **WhatsApp no desenho do outro botão do topo:** botão secundário (`.botao`, fundo `no-claro`, sem contorno), com o ícone antes do texto. O verde saiu: no site, verde diz o tipo do passo e nunca vira botão (DESIGN.md seção 2, regra 2).
2. **"Imprimir a lista" logo depois da frase**, alinhado à esquerda, dentro da faixa de "O que vão te pedir" (a faixa da parte 42, item 4, fica). Era a regra do celular; vale em toda largura.
3. **"Onde fazer" sem link é texto:** sem caixa, sem fundo e sem respiro, no mesmo peso e cor. A pílula cinza parecia botão.
4. **Linha do tempo:** o traço de cada fileira termina no centro do último ponto (fileira de um cartão só fica com o ponto); as duas notas cinzas a 14 px com a bolinha azul; no computador, o tempo em palavra ("data da NA") sobe pro lugar do número. Traço e ponto não mudaram.
5. **"Quando procurar ajuda" e "Cuidado com isso" no desenho dos outros cartões:** contorno `linha`, `papel`, raio 20. O âmbar fica só no marcador redondo do título; o texto dos cuidados vai de `#4A3A1E` pra `tinta-2`.
6. **O fim do guia é o bloco do app da home:** saiu do `index.astro` pra `components/BlocoApp.astro` e fecha a home e o guia. A frase de cada guia (`appTexto`) e a tela de celular com os prazos não aparecem mais; o campo continua nos dados. O título de cada item da lista do bloco leva a última palavra colada no próprio componente: a cola do build pega só a última palavra do item, que é a da frase de baixo, e com a quebra normal (item 13) "certa" e "celular" ficavam sozinhas a 360 e 390 px.
7. **"Veja também" em grade de 2 colunas iguais;** no celular, uma coluna.
8. **8a: o número grande do tempo no cartão em Rubik 400,** como a fila de números do topo (parte 61). **8b fica:** o número dentro da frase do passo continua em negrito; azul leria como link.
9. **A licença do pé do guia só na impressão:** na tela, o rodapé do site já mostra.
10. **10a: os dois botões do topo do guia na largura toda no celular. 10b: a coluna com 0 na fila de números some**, número e legenda, e a fila fica com as que sobram (hoje, 6 guias sem prazo escrito em lei ficam com 3). Vale pra qualquer coluna, pela regra.
11. **Medidas do DESIGN.md:** 80 px entre seções (prazos, todos os guias, Sobre, Como conferimos, o guia e a página da mudança); título de topo a 60 px no computador em toda página menos o início e a /app, com o piso do celular de antes; abertura até 20 px em `tinta-2`; data em `fraco`, nunca `fraco-mais`, que reprova como texto. O "Conferido em" da lista de guias muda por uma regra no `global.css` enquanto a sessão dos ícones mexe no `ListaGuias.astro`.
12. **/prazos no celular:** cada assunto fechado, menos o primeiro, e abre pelo atalho do topo, pelo link direto ou tocando no título. Quem fecha é o script; sem ele, tudo aberto. Filtrando, todo assunto com resultado aparece aberto. Depois de um assunto fechado, 56 px até o título seguinte, como no A (os 80 px do item 11 deixavam a lista solta); depois de assunto aberto, filtrando, sem script e antes de "Como citar", seguem os 80. A página a 390 px cai de 76.376 (no ar) pra 16.436 px.
13. **Quebra normal no site todo** (`text-wrap: wrap` em parágrafo, lista, pergunta, rótulo e tabela, no lugar de `pretty`): o texto vai até a borda e a cola do build (`scripts/colar.mjs`) segue cuidando da última palavra. Título continua em `balance`.
14. **Página de cada mudança em uma coluna:** a data em cima, o texto até a borda do conteúdo. Desfaz a parte 57, item 3 (a data numa coluna de 184 px à esquerda).
15. **A tabela "Onde anima hoje" do DESIGN.md (seção 9) ganha as 5 linhas do /app**, copiadas da parte 64, item 7, no formato das outras, e o gatilho passa a citar a lista do "Como funciona". Pedido da coordenação junto deste PR.
16. **Conferido na prévia, 114 páginas a 360, 390, 768 e 1440 px:** palavra sozinha no teste de sempre (sem os falsos alarmes), **36 no ar e 23 na prévia**. Somem 19 (o endereço no fim da licença, que saiu da tela no item 9) e aparecem 6 marcações em 3 lugares, buracos da cola que a quebra normal (item 13) deixou à mostra: aspas que viram `&quot;` contam no tamanho do par ("Consultar Pedidos".), endereço no fim do parágrafo não cola (registrocivil.org.br.) e palavra com hífen dentro de link não ganha `<sem-quebra>` (seguro-desemprego, na resposta da pergunta). Numa varredura mais larga, que olha todo bloco e não só parágrafo e lista, aparecem mais 3 do mesmo tipo ("A.dot SNA" lido como endereço no /prazos e duas na linha da fonte). Ficam pra cola, fora deste PR. Acessibilidade 0 problema, fluxo de ponta a ponta 29 e 28 linhas ok, 0 estouro.

## 05/12/2026, parte 67: a cola fecha os buracos que a quebra normal mostrou

A quebra normal de linha (parte 66, item 13) tirou o `text-wrap: pretty`, que escondia palavra sozinha onde a cola (`site/scripts/colar.mjs`) desistia. A sessão das escolhas achou 4 casos e a coordenadora, medindo de 600 a 1000 px, achou um estouro que a parte 65 criou. É correção, sem gosto: vai direto.

1. **Entidade conta como um caractere:** o HTML do build traz aspas como `&quot;`, e a frase que termina em "Consultar Pedidos". passava do teto do par por causa das 12 letras das duas entidades. Agora a cola lê a entidade como o sinal que ela mostra.
2. **Endereço curto no fim cola fora da tabela:** até 24 letras, com ou sem caminho ("registrocivil.org.br.", "gov.br/fazenda"). Na tabela continua de fora; endereço longo também.
3. **Palavra com hífen depois de espaço fixo:** "do&nbsp;<a>seguro-desemprego</a>." partia no hífen, porque a palavra atravessa o link. O trecho com hífen ganha `<sem-quebra>` sozinho.
4. **Sigla com maiúscula antes do ponto não é endereço:** "A.dot" (o sistema de adoção) deixava "SNA" sozinho na célula do /prazos.
5. **Abreviação e número na célula de tabela só colam até 16 letras:** "Decreto 12.064/2024" e "(Provimento 149/2023)", colados pela parte 65, estouravam a coluna da fonte do /prazos de 700 a 820 px (137 px livres, 10 células). "Lei 15.371/2026" (15) cabe e cola; "Decreto-Lei 229/1967" (20) fica solto de propósito, porque colado estoura. Fora da tabela, nada muda.
6. **Lição, vira regra:** toda mudança na cola se mede a 360, 390, 600, 768, 1000 e 1440 px. A parte 65 foi medida só a 360, 390 e 1440 e o estouro do meio passou.
7. **Medido nas 114 páginas, nas 6 larguras:** as 6 palavras sozinhas novas que a quebra normal mostrou somem; sobram só as que já existiam antes da revisão (item 8). Estouro de célula no /prazos de 10 pra 0 (fica 1, o do item 8). Número partido da unidade: 7, todos "Decreto-Lei 229/1967" na tabela, de propósito. Acessibilidade 0 problema, fluxo de ponta a ponta 29 e 28 linhas ok.
8. **Fica como estava antes da revisão:** a célula "da licença-paternidade" do /prazos passa 8 px a 768 (já passava em 04/12, antes da parte 63); o título "Aposentadoria por incapacidade permanente" a 360 e o h1 da gestante seguem como na parte 63.
9. 2 testes novos, 18 no total.

## 05/12/2026, parte 68: as escolhas dela na prancha da /app

Resposta dela à prancha da parte 64 (escolhas 13 a 17): "Recomendado, 16A", ou seja 13A, 14B, 15B, 16A e 17A. 15B, 16A e 17A já eram o que estava no ar; mudam só a 13 e a 14.

1. **13A, colunas de "Tudo o que o app faz":** nas linhas pares o texto caía na coluna estreita (0,85) e a tela, que tem no máximo 340 px, ficava com a larga (1,15), com quadro sobrando em volta dela. Agora as larguras invertem junto com o lado: o texto fica sempre na coluna larga. Abaixo de 900 px nada muda (uma coluna).
2. **14B, a nota das ilustrações:** a linha "As telas desta página são ilustrações, com dados de exemplo." saiu de cima da lista e virou a legenda do celular do topo, no lugar de "Ilustração da Central, com datas de exemplo.". A página diz isso uma vez, no primeiro lugar onde aparece uma tela. O CSS `.rec-nota` saiu junto.
3. **15B, 16A e 17A ficam:** o "4 dias" em negrito (Rubik 600, como o `resumoNumero` do app), a lista sem marcadores numerados e a ficha como o aviso solto do Android. A 16A fecha a decisão aberta 3 pro /app.
4. **Conferido na prévia:** ver o PR.

## 05/12/2026, parte 69: ícone de tema nos cartões de guia e o desenho pequeno no cabeçalho do grupo

Resposta dela à prancha dos ícones (https://claude.ai/artifact/6gH9p17nCui83pzqBNvmoQ, números 19 a 39), trazida pelo coordenador: "Tudo no recomendado".

1. **21 a 38, os ícones:** entram os 18 como foram desenhados, um por tema (`site/src/data/icones.ts`). Cada guia ganha o campo `tema`; os 62 têm tema, e guia sem tema quebra o build. Aparecem nos cartões de Todos os guias e das 7 páginas de `/categoria`, que usam o mesmo componente (`ListaGuias.astro`).
2. **19 ou 20, o ícone ao lado ou em cima do título:** a prancha não marcava recomendado, então a escolha é do coordenador, como leitura do "recomendado": o 20, em cima, a 44 px. Ele mediu no /guias no ar com o ícone injetado: em cima, o título não muda de quebra em nenhuma largura; ao lado, perde uns 56 px e a 360 px os títulos de 4 linhas ou mais vão de 2 pra 22, contra a regra dela do texto até a borda (parte 52). O 20 também é o padrão do DESIGN.md: cartão com ícone à mão em cima, como os números do "Por que confiar".
3. **O custo do 20:** 58 px a mais por cartão (o ícone de 44, 8 px até o título e o vão de 6 da coluna). O /guias vai de 16.907 pra 20.503 px a 360 e de 7.767 pra 9.623 px a 1440. Não deu pra cortar sem mexer no que ela viu: o que sobra é o respiro entre o ícone e o título e o espaço interno do cartão, os dois iguais aos da prancha.
4. **39, o cabeçalho do grupo:** o desenho da categoria, no quadro de 56 px, vai a 48 px na versão pequena (seção 8 do DESIGN.md): traço 15 e 9 numa grade de 400, uns 1,8 px e 1,1 px na tela, e o filtro `seco-pequeno`, só a tremida, sem grão. Antes, o traço de 8,5 do desenho grande encolhia pra 1 px com grão e o desenho quase sumia.
5. **"Conferido em" em `fraco` no próprio componente:** a regra provisória do `global.css` (parte 66, item 11) sai, e o `.lg-d` do `ListaGuias.astro` passa a `fraco`.
6. **Conferido na prévia:** ver o PR.

## 05/12/2026, parte 70: ícone de tema à esquerda do título, com o traço à mão do site

Correção dela no mesmo dia da parte 69, dita na sessão do site com um print da `/categoria` a uns 1440 px e trazida ao coordenador: "esse icons e pra ficar ao lado esquerdo do titulo viu?" e "e no estilo de desenhado a mao igual todo o site viu?".

1. **À esquerda do título:** o ícone de 44 px e o título dividem a linha, a 14 px um do outro, alinhados pelo topo. O resumo e "Conferido em" voltam pra largura toda do cartão. Desfaz o item 2 da parte 69, em que o coordenador tinha ficado com o 20 (em cima) porque a prancha não marcava recomendado.
2. **O custo, medido nos 124 cartões das 8 páginas de lista** (Todos os guias e as 7 `/categoria`): o título perde 58 px, e os de 4 linhas ou mais passam de 4 pra 42 a 360 px, de 2 pra 18 a 390 e de 2 pra 34 a 768, onde as 2 colunas são estreitas. A 600 e de 1000 pra cima, nenhum. As páginas ficam mais curtas: somadas, de 50.196 pra 44.388 px a 360 e de 25.372 pra 22.001 px a 1440.
3. **Dois jeitos testados e deixados de lado:** o título contornando o ícone (passada a altura dele, a linha volta pra largura toda) baixava os de 4 linhas pra 34 a 360, mas a última linha caía embaixo do ícone e a margem esquerda do título ficava serrilhada. Ícone de 36 px no celular só tirava 6 títulos de 4 linhas a 360. Ficou a coluna reta e o ícone de 44 em toda largura.
4. **Até 400 px, respiro lateral do cartão de 20 (era 26) e ícone a 12 px do título:** a 360 px, "licença-maternidade", que a cola protege da quebra no hífen, passava 10 px da coluna do título no guia da gestante. Com o respiro menor cabe, e os títulos de 4 linhas a 360 caem de 56 pra 42.
5. **Traço à mão igual ao site:** o ícone troca o `seco-icone` (só uma tremida de 1,5, sem grão, que lia como linha limpa) pelo `seco-fino`, o filtro do marcador numerado e das linhas finas de todo desenho, com tremida e grão. O traço sobe de 2,1 e 1,45 pra 2,7 e 1,9, pra o grão não comer a linha a 44 px. O `seco-icone` sai do `Filtros.astro`. Foram 4 jeitos comparados ampliados, ao lado do marcador: o de hoje, o `seco-fino` com traço 1,3 vez, uma tremida média com grão leve e essa mesma com traço 1,5 vez. Ficou o `seco-fino` porque é a receita que o site já usa; os outros dois pediam filtro novo, e o de 1,5 vez engolia os detalhes.
6. **Regra geral, pra qualquer tela:** ícone que acompanha um título fica à esquerda dele, nunca em cima, e todo ícone leva o traço à mão do site, nunca linha limpa (DESIGN.md, seção 8). A regra de tirar o grão em tamanho pequeno fica só pro desenho de 400 encolhido.
7. **Conferido:** testes 18 de 18, build com 0 erro e, nas 8 páginas e nas 6 larguras (360, 390, 600, 768, 1000 e 1440), 0 palavra sozinha e 0 estouro, no cartão e na página inteira.

## 05/12/2026, parte 71: contagem de visitas por origem, sem cookie, e a Privacidade nova

Pergunta do coordenador: "Quer medir quem chega do ChatGPT e parecidos? Seria contar só de onde a visita vem, sem cookie, mas isso mexe na promessa de privacidade do site." Resposta dela: "Sim, mede". Os 2 bancos D1 foram criados com o ok dela na sessão que executou ("Pode criar").

1. **Sem código não dava:** o painel grátis da Cloudflare mostra só pedidos, banda, visitantes únicos e país; o filtro por origem (Referer) é do plano Pro em diante [li na fonte](https://developers.cloudflare.com/analytics/llms-full.txt). A API de análise (`httpRequestsAdaptiveGroups`) abre pro plano grátis, mas guarda uns 31 dias [li na fonte](https://developers.cloudflare.com/analytics/graphql-api/limits/), pede uma chave que ela teria de criar e mistura robô com gente. O Web Analytics (script `cloudflareinsights`) continua desligado (parte 60).
2. **O caminho:** uma função do Pages (`site/functions/_middleware.js`) que roda só nas páginas e soma num banco D1 (`acervo-visitas`). Imagem, CSS, JS, fonte, `.md`, `.txt`, `.json`, `.xml` e o redirecionamento `/quem-faz` nem passam por ela (`site/public/_routes.json`). D1 e não Analytics Engine: o Analytics Engine guarda só 3 meses [li na fonte](https://developers.cloudflare.com/analytics/analytics-engine/limits/) e só se lê com uma chave de API à parte [li na fonte](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/); o D1 guarda sem prazo e o Claude lê com o login da Cloudflare que já existe no Mac.
3. **O que fica guardado:** o dia no horário de Brasília, a página sem a consulta, o domínio do Referer (`chatgpt.com`, `google.com`), "direto" sem Referer, "interno" vindo de outra página do site, e o `utm_source` quando vem (o ChatGPT põe `utm_source=chatgpt.com` nos links). Uma linha por combinação, com a soma; nunca uma linha por visita. O banco guarda o domínio cru e o agrupamento (Google, ChatGPT, Gemini...) é feito na leitura, então um erro de grupo se corrige sem perder número.
4. **O que nunca é guardado:** IP, user agent, hora, cookie, o endereço completo de onde a pessoa veio e a consulta da página. O user agent é lido na hora só pra descartar robô e leitor de IA (GPTBot, ChatGPT-User, ClaudeBot, Perplexity-User, Googlebot, gerador de prévia de link, curl e parecidos). Pré-carregamento também não conta, só a abertura de verdade. `utm_source` fora do formato de nome ou domínio é descartado, pra ninguém gravar texto livre.
5. **Nunca atrapalha a página:** a resposta sai como o Pages serviu; a gravação vai depois (`waitUntil`) e qualquer erro é engolido. Sem o banco ligado a função só repassa (conferido numa prévia sem banco). Os cabeçalhos do `_headers` continuam saindo nas páginas que passam pela função, apesar do aviso da documentação [li na fonte](https://developers.cloudflare.com/pages/configuration/headers/): conferido na prévia, cabeçalho por cabeçalho contra o site no ar.
6. **Prévia separada:** a prévia grava em `acervo-visitas-previa` e responde com o cabeçalho `x-contagem` dizendo se contou e o que gravou. Em produção a resposta não muda.
7. **`site/wrangler.toml` passa a mandar no projeto `acervo`:** o painel da Cloudflare só mostra. O comando de publicar não muda. O projeto não tinha nenhuma configuração no painel além da data de compatibilidade, que foi mantida.
8. **Ler o número:** `node site/scripts/visitas.mjs` (30 dias; `7` pra 7 dias) traz por tipo, por origem, IA por página, por página e por dia, e avisa quando passa 2 dias sem visita, sinal de que a contagem parou. Quem roda é o Claude, quando ela pedir ou no "bom dia"; nada agendado.
9. **Limites do plano grátis, divididos com os outros Workers da conta:** 100 mil chamadas de função e 100 mil linhas gravadas no D1 por dia [li na fonte](https://developers.cloudflare.com/pages/functions/pricing/) [li na fonte](https://developers.cloudflare.com/d1/platform/pricing/). O site hoje fica muito abaixo. Se a cota de funções acabar, "Fail open" (Settings, Runtime, no projeto) mantém as páginas no ar sem a função [li na fonte](https://developers.cloudflare.com/pages/functions/routing/); a documentação não diz qual é o padrão, então conferir antes de publicar.
10. **Privacidade:** a seção "Este site" diz o que é contado e o que não é, e o resumo do topo ganhou uma frase. Última atualização em 5 de dezembro, e a data de `/privacidade` em `FIXAS` do sitemap também.
11. **Limitação conhecida:** visita do Google que o Chrome pré-carregou pode não contar, e alguns apps abrem link sem Referer, que vira "direto". O número do Google segue vindo do Search Console; a contagem existe pelas IAs, que não têm painel.
12. **Conferido na prévia:** ver o PR.

## 05/12/2026, parte 72: contagem das leituras dos robôs de IA e de busca

Pergunta dela: "e agora dara pra medir as buscas de IA ne?". Depois da resposta (a parte 71 só pega quem clica), a pergunta "Começo a contar também quantas vezes as IAs leem cada guia pra responder alguém?" e a resposta dela: "Sim, conta".

1. **Por quê:** a parte 71 conta só quem clica no link que a IA mostrou. Quem lê a resposta e não clica some. A leitura do guia pela IA na hora da pergunta é o sinal que faltava de que o Acervo está servindo de fonte.
2. **O que conta:** quando o pedido traz o nome de um robô da lista `LEITORES` (`site/src/lib/contagem.mjs`), soma na tabela `leituras` do mesmo banco D1 o dia, a página como foi pedida (`/guias/x`, `/guias/x.md`, `/llms.txt`) e o nome fixo do robô. Nunca o user agent, nunca IP. Gente nunca entra nessa tabela.
3. **Três tipos de robô.** Nome e tipo lidos na fonte de 4 empresas ([OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers), [Google](https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers)). Mistral, DuckDuckGo, Meta, Apple, Common Crawl, ByteDance e Amazon entraram pelo nome público conhecido, **sem fonte conferida** nesta sessão: nome errado só nunca bate, e tipo errado se corrige na leitura, porque o banco guarda o nome. Robô listado que também assina (`Signature-Agent`) fica com o próprio nome; assinatura de empresa desconhecida vira "Outro agente", fora da conta "pra responder".

| Tipo | Robôs | Pra quê |
|---|---|---|
| Pra responder alguém agora | ChatGPT-User, Claude-User, Perplexity-User, Google-NotebookLM (e o nome novo, Google-GeminiNotebook), Google-Agent, MistralAI-User, DuckAssistBot, Meta-ExternalFetcher, agente do ChatGPT | alguém perguntou e a IA foi ler a página na hora |
| Busca | OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, bingbot, Applebot, DuckDuckBot | monta o índice de onde a página sai na resposta depois |
| Treino | GPTBot, ClaudeBot, CCBot, Meta-ExternalAgent, Bytespider, Amazonbot | coleta texto pra treinar modelo |

4. **Gemini e Copilot não dá pra separar:** o Google-Extended é só uma palavra do robots.txt, sem pedido próprio; o Google lê com o Googlebot [li na fonte](https://developers.google.com/crawling/docs/google-extended) e a Microsoft com o bingbot. O leitor do número diz isso em vez de mostrar 0. A chegada de quem clicou no Gemini ou no Copilot segue contada (parte 71).
5. **O agente do ChatGPT deixa de contar como gente:** ele abre a página num Chrome de verdade e só se identifica pelo cabeçalho `Signature-Agent: "https://chatgpt.com"` [li na fonte](https://help.openai.com/en/articles/11845367-chatgpt-agent-allowlisting). Até aqui contava como visita; agora vai pra `leituras` como `ChatGPT-agente`, e a contagem de gente cai esse tanto. A assinatura não é conferida: é contagem, não porta de entrada.
6. **Rotas:** `.md` e `.txt` passam pela função (`public/_routes.json`), pra contar a leitura do texto puro dos guias e do `llms.txt`; `robots.txt` e a chave do IndexNow seguem fora. Conferido na prévia: `.md` e `llms.txt` mantêm o tipo e os cabeçalhos de segurança.
7. **Limite:** robô que esconde o nome não aparece (a Cloudflare flagrou a Perplexity fazendo isso [li na fonte](https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/)), e robô que finge ser outro conta como o outro. É número de tendência, não auditoria. Os robôs já passavam pela função nas páginas; agora cada leitura grava uma linha, dentro dos limites grátis da parte 71, item 9.
8. **Ler:** `node site/scripts/visitas.mjs` ganhou a parte "Leituras de robôs de IA e de busca": por tipo, por robô, lidas pra responder por página ao lado das chegadas vindas de IA, e por dia. O `.md` de um guia soma com o guia.
9. **Privacidade:** o resumo do topo diz que se conta quais robôs de IA leram a página; a seção "Este site" ganhou um parágrafo sobre a conta separada dos robôs, e a frase do tipo do navegador agora diz que ele é lido só pra separar gente de robô e não fica guardado. A data segue 5 de dezembro. As 8 letras sozinhas que caíam no fim da linha (O, A) ganharam espaço que não quebra (conferido em 360, 390, 414, 768 e 1280 px).
10. **Conferido na prévia:** ver o PR.

## 05/12/2026, parte 73: a /app fechada, com a palavra sozinha medida também nas telas desenhadas

Pedido dela: "queria fechar a pagina do app", "antes da revisao", "bora?". A /app no ar foi medida de novo a 360, 390, 600, 768, 1000 e 1440, porque as partes 65 a 72 mexeram no site inteiro depois da parte 68. Correção vai direto; nada de gosto apareceu.

1. **Palavra sozinha dentro das telas desenhadas:** a ferramenta de órfã lia parágrafo, item de lista, célula e título, e pulava o texto das ilustrações, que é marcado como decorativo pro leitor de tela. Lendo tudo, apareceram 5: "saúde" no calendário a 360, 390 e 1000, "cartório" no calendário e "§1º" no cartão do guia a 360. Os títulos das telas (Central, cartão do guia, carteira de documentos, calendário) e a linha da lei do cartão do guia ganham a classe `cola`, que o `colar.mjs` já trata como linha própria. Depois: 0 nas 6 larguras.
2. **A frase do fim dizia que o app tinha 62 guias:** "os 62 guias estão todos aqui no site, com os mesmos prazos e as mesmas fontes" dava a entender que eram os do app. O app tem 49, todos com página no site, e 11 guias só existem no site (dois guias do app viraram duas páginas cada, por isso a soma é 62). A frase passa a "os 49 guias dele estão todos aqui no site, com os mesmos prazos e as mesmas fontes, e mais 11 que só o site tem", com os dois números contados no build (`guiasApp.length` e os guias do site sem o campo `app`). O 49 cola em "guias".
3. **Conferido e certo, fica:** a licença-paternidade de 5 dias no cartão do guia é a regra até 31/12/2026 (a Lei 15.371/2026 só vale a partir de 2027), e a ilustração é de novembro de 2026. As datas de exemplo batem entre si: 30/11 é segunda, 04/12 é sexta, e os prazos de 15 e 30 dias contam do nascimento.
4. **Regra geral:** palavra sozinha se mede em todo texto visível, inclusive o de tela desenhada e o marcado como decorativo. Texto de ilustração que fica em linha própria leva `cola`.
5. **Fica pra revisão geral:** a mesma medida achou 3 casos na home ("imprimir" a 600, "trânsito" e "prazos" a 1000, em cartões e cabeçalhos). O endereço do Zenodo sozinho na última linha do /prazos fica de propósito, porque endereço não cola.
6. **Conferido no build:** site com 30 de 30 testes e build com 0 erro (os 5 avisos são de outros guias e já existiam); na /app, 0 palavra sozinha, 0 estouro e 0 corte nas 6 larguras. O "4 dias" do celular do topo aparece na medida, mas é o número grande ao lado do "dias" pequeno, na mesma linha.

## 05/12/2026, parte 74: revisão final do site com o impeccable e o humanizer

Pedido dela: "boas praticas de designs impeclable e humanizer em tudo". Correção vai direto; o que é escolha aprovada, regra dela ou termo da lei fica, com o motivo abaixo.

1. **Palavra sozinha:** rótulo de tempo do cartão do guia de 28 pra 16 casos (o par final desce junto quando cabe na caixa de 76 px: até 12 caracteres na unidade, 10 no texto; data sem quebra na barra). Home: "Carro e trânsito" e "Todos os prazos" a 1000 px e o título do cartão do SUS a 600 px (os 3 da parte 73, item 5). Sumário das partes do guia ("Morte, casamento ou nascimento" a 360 px). Lista de guias na página de cada mudança: "licença‑maternidade" tem 19 letras, passava do teto de palavra longa do colar e ficava sozinha a 360 e 600 px.
2. **Impeccable, corrigido:** o + das perguntas girava com repique (`cubic-bezier(.3,1.3,.5,1)`), que o impeccable barra; agora gira com a mesma saída suave das setas (`.22,1,.36,1`). Na página de cada mudança, o selo do tipo ficava em cima do título (rótulo de chamada, também barrado) e foi pra linha da data, na altura do dia. Na lista do O que mudou o selo continua em cima do título de cada item (ver item 3). Estas duas mudanças (selo e frase do bloco do app) mexem em peça aprovada: vão no PR com antes e depois pra ela ver.
3. **Impeccable, fica com motivo:** linha longa no texto corrido (regra dela de 04/12: texto até a borda, sem teto em ch); o bloco do app com o quadro do desenho e a lista em cartão dentro do bloco fosco (DESIGN.md seção 7, escolha dela na revisão geral, item 6); o desenho acima do título nos 3 pilares da home no celular (identidade); o contorno azul da anotação no trecho da home (desenho do bloco); a entrelinha 1,2 do título do cartão em Todos os guias (é título, e o ListaGuias é da identidade); o texto de 11,5 px no celular desenhado da /app (ilustração em escala); o selo do tipo na lista do O que mudou (etiqueta da lista, não chamada de título).
4. **Humanizer:** varredura das 116 páginas mais leitura das 9 páginas fixas. Zero travessão, aspas curvas, emoji, gerúndio de efeito e título em maiúsculas de inglês (os 76 candidatos são nome de órgão ou programa). Reescritos: 2 "Além disso" (aposentadoria e MEI); na gestante, o passo "Pedir a Caderneta da Gestante" trocou "Não é só uma entrega automática no posto: existe um pedido formal" por "A caderneta é entregue no pré-natal, e também dá pra pedir: o pedido é formal", conferido na página do serviço no gov.br (entrega no pré-natal e pedido pelo Meu SUS Digital); e o bloco do app não repete mais "Grátis e de código aberto". Também lidos: título, descrição e cabeçalho e rodapé das 116 páginas (só "jornada" e "produto essencial", termos da lei). Os 62 guias passaram pela varredura de padrões; as 9 páginas fixas foram lidas inteiras. Ficam por ser termo da lei: "ensino fundamental", "direitos fundamentais", "produto essencial", "em virtude de casamento" (CLT), "com o objetivo de constituir família" (Código Civil), "de forma simples" (Lei 9.099) e "jornada".
5. **Rótulos que não cabiam, trocados com o "Sim, troca" dela:** 4 rótulos de tempo deixavam a última palavra sozinha até 1000 px. Agora "a qualquer momento" é "quando quiser" (cancelar plano), "depois de compensar" é "após compensar" (passaporte), "dia 15 do mês seguinte" é "todo dia 15" (autônomo, cabe numa linha) e "Junho ou mês seguinte" é "depende da baixa" (declaração do MEI, o par "da baixa" desce junto). O texto de cada passo continua com a regra inteira. Na prévia, 0 palavra sozinha nos 4 guias nas 6 larguras; sobram 14 rótulos de 2 palavras empilhados um em cima do outro, que ficam.
6. **Ferramenta nova:** `~/Developer/acervo-visual-ferramentas/site-orfas-todo-texto.mjs <base> <larguras> [págs]` mede a palavra sozinha em todo texto visível do main, inclusive tela desenhada, por bloco tipográfico. Endereço sozinho na última linha não conta.
7. **Conferido na prévia (ed43c31):** build com 0 erro (os 5 avisos já existiam) e testes 30 de 30. Bateria nas 115 páginas, a 360, 390, 600, 768, 1000 e 1440 px (690 verificações): 0 erro de console, 0 arquivo quebrado, 0 imagem, 0 estouro, 0 problema de acessibilidade. Palavra sozinha por bloco em todo texto visível: 3, todas com motivo (2 endereços no "Onde fazer" e o h2 da aposentadoria a 360, que já ficava); os 4 rótulos do item 5 saíram depois da troca. Detector do impeccable sem repique e sem rótulo de chamada. Menu Guias do cabeçalho (os mesmos cartões, fechado na medida normal): no ar, "trânsito" e "prazos" sozinhos a 1000 px; na prévia, 0. Lição: com `cola` só no título de um item que tem texto embaixo, o colar para de colar o par final do item; os dois levam `cola`.

## 06/12/2026, parte 75: a /app no roteiro das páginas de app premiadas ("1, 2,4,8" e "sobe direto")

Pergunta dela: "nao seria melhor as LPs de app que tem por ai? a pagina atual eh bonita mas nao sei como apresenta um app em uma lp". Painel com 11 páginas de app premiadas (Apple Design Awards, App Store Awards e Awwwards Mobile & Apps): https://claude.ai/artifact/KrdZenYqyQZB6HBCZWghjz. Ela respondeu com as referências de que gostou, "1, 2,4,8": 01 Flighty, 02 Gentler Streak, 04 o bloco de privacidade do Gentler Streak e 08 Grail. Depois: "sobe os PRs cara" e "nao precisa esperar eu liberar. sobe direto". As escolhas 1 a 5 do painel saíram no recomendado.

1. **Topo (01 Flighty):** título, abertura e ação no centro; embaixo, o celular com a Central e três avisos do app em volta, cada um ligado ao celular por um fio reto com o nó azul na ponta (a assinatura da seção 9 do DESIGN.md: o fio se desenha e o nó pousa, depois do + da Central; só de 1000 px pra cima). O texto dos avisos é o que o app escreve (`app/src/avisos/calcularAvisos.ts` e `app/src/db/documentos.ts`) e as datas fecham com a Central de 30/11 e com a carteira. Abaixo de 1000 px, dois avisos em cima do celular, sem fio. A abertura do topo, centrada, quebra em linhas iguais (`text-wrap: balance`): é a exceção da regra do texto até a borda.
2. **Prova logo abaixo do texto (01 e 02, no lugar dos selos de prêmio):** 62 guias, 297 links pra fonte oficial, 1.355 passos com a fonte e a data conferida (contados no build com a conta do `fontes.json`) e "Sem conta, nem e-mail, nem senha". Nada de nota de loja, prêmio ou depoimento: o Acervo ainda não tem, e inventar seria pior.
3. **Funções enxutas:** os 6 recursos viraram cartões de 2 colunas, com título, uma frase e a tela no espaço que sobra. Os 14 tópicos que ficavam embaixo deles viraram a lista "E mais", com 8 itens: saíram os que já estão na frase do cartão ou nas perguntas, os dois da ficha (Android e iPhone) viraram um e os três da pendência (concluir, adiar, voltar pro guia) também.
4. **"Tudo fica no seu celular." (04 Gentler Streak):** frase grande com um cadeado no traço à mão dos ícones (`cadeadoSvg` em `src/data/icones.ts`, fora da trava de linha reta, à esquerda do título pela parte 70), fundo fosco sem gradiente nem sombra. Junta "Seus dados ficam com você" e "Nada de rastreio" do antigo "O que o Acervo promete"; os outros dois viraram a lista de 3 embaixo, com "Funciona sem internet".
5. **Perguntas frequentes no fim:** quando chega, quanto custa (grátis; a sincronização vai ser paga, por mês, por ano ou de uma vez, sem o valor), iPhone e Android (o navegador não avisa no horário, `agendarAvisos.ts`; lá, o calendário), os dados e a diferença pro site. Mesmo abre e fecha das perguntas do guia, com o FAQPage no JSON-LD.
6. **O 08 (Grail) sem a lista de espera:** a única ação do Grail é entrar numa lista de espera por e-mail. A lista de e-mail saiu do site a pedido dela em 29/11 (`BotaoApp.astro`) e a página promete "sem e-mail", então a ação continua "Ver os guias agora" até o web app entrar no ar, quando o botão de abrir o app aparece sozinho (`APP_WEB_URL`). Do Grail ficaram os cartões soltos em volta do app. Se ela quiser a lista de volta, o código da `/api/espera` está no histórico do repositório.
7. **Regra nova dela (06/12/2026): "sobe os PRs cara" e "nao precisa esperar eu liberar. sobe direto".** PR do Acervo com testes verdes, build sem erro e medido nas 6 larguras é juntado e publicado sem esperar a liberação dela. Leitura minha, ainda sem confirmação dela: escolha de gosto entre opções numeradas sai no recomendado, com as alternativas no relato. Desfazer uma decisão já tomada ainda pergunta antes; por isso o valor da sincronização, que entrou na pergunta "Quanto custa?" no #92, saiu no PR seguinte: a página nasceu "sem data e sem preço" (parte 30) e mostrar o preço é decisão dela.
8. **Conferido na prévia local, a 360, 390, 600, 768, 1000 e 1440 px:** 0 estouro, 0 erro de console, 0 palavra sozinha em todo texto visível, inclusive nas telas desenhadas e nos avisos (os falsos positivos conhecidos: o "4 dias" do celular e o círculo do marcador numerado). A 1000 px o segundo aviso saía 20 px da tela pelo recuo; ele agora desconta o recuo da largura. Trava do build: 0 erro. Testes do site: 30 de 30.
9. **No ar (#92, main 1d31f00, deploy b5b4722c) e o acerto depois (PR seguinte):** a mesma medida no acervodocs.com/app, IndexNow 200 e o axe (WCAG A e AA) com 0 problema a 1440 e 390. O checklist de página do Brain pegou o número da faixa de prova em negrito; ele foi pro peso normal, como os cartões de contagem da home (item 17). No mesmo PR: o valor saiu do "Quanto custa?" (item 7), a lista "E mais" ficou com 8 itens e o DESIGN.md ganhou o cadeado (seção 8) e os fios do topo da /app (seção 9).
10. **Números da faixa de prova na mesma linha:** no print do #93 a 1440 px o 1.355 ficava mais alto que os outros três, porque a legenda dele quebra em 2 linhas e a célula centralizava na vertical. A célula agora começa no topo, então os 4 números ficam alinhados em qualquer largura.

## 06/12/2026, parte 76: o app abre no navegador, a /app sem "em breve" e o fecho refeito

Pedidos dela, na ordem: "isso ta horroroso" (print do fecho da /app: moldura azul, frase comprida, botão claro pequeno), "ja deixa o app com acesso ao navegador", "tira o em breve", "deixa apenas que nao tem nas lojas oficiais, ainda. No FAQ" e "em seguida garanta boa velociade do site. Animaçoes e tudo certinho".

1. **App no navegador em app.acervodocs.com:** `npm run build:web` (Expo, saída em `app/dist-web`) e `npx wrangler deploy` (Worker só de arquivos, `app/wrangler.jsonc`, sem *.workers.dev). A Cloudflare não cria mais projeto Pages novo: o `wrangler pages project create` virou Worker sozinho e publicou um primeiro Worker `acervo-app` em acervo-app.lavinia-alencar.workers.dev. Publicado com o sim dela em 06/12: app.acervodocs.com responde 200 com COOP e COEP, qualquer caminho abre o app e o workers.dev passou a dar 404.
2. **Casa do app no navegador (`app/public/`):** página em pt-BR com descrição, ícones do site, manifesto pra pôr na tela de início , `robots.txt` (sem ele, pedir /robots.txt devolvia a página do app) e `_headers` com COOP e COEP (o banco do app no navegador precisa de SharedArrayBuffer; conferido na resposta da Cloudflare). No computador o app fica numa coluna de 760 px no meio da tela, com a linha do card dos lados: na largura toda, a lista de guias virava linha de 1.400 px.
3. **Sincronização escondida nos Ajustes** (conferido: a linha some) e a apresentação dizendo que ela "vai ser" opcional e paga, enquanto o servidor não está no ar (`SYNC_NO_AR` em `app/src/sync/clienteSync.ts`, pelo marcador do endereço): a entrada levava a uma tela que falha e, no navegador, a uma compra de teste do RevenueCat. Volta sozinha quando o endereço do servidor for preenchido.
4. **Site:** `APP_WEB_URL` = https://app.acervodocs.com, então "Abrir o app" aparece no início, no fim dos guias e na /app. Na /app o botão do topo e o do fecho são o cheio (`BotaoApp principal`).
5. **Sem "em breve":** o topo perde o aviso, o cartão da sincronização diz "Vai ser opcional e paga" e a categoria vazia diz que os guias "entram aqui depois de conferidos na fonte". As lojas só aparecem na pergunta "Está na App Store e no Google Play?" ("Ainda não. Por enquanto o Acervo abre no navegador..."). O dado estruturado passa a dizer "Navegador (celular e computador)", com o endereço do app.
6. **Fecho novo:** sem moldura. Seção própria depois das perguntas, com fio em cima, frase grande no tom do topo ("Abre no navegador, sem instalar."), uma linha de apoio e os dois botões: "Abrir o app" (cheio) e "Ver os guias".
7. **Conferido:** app com 249 testes e tipos sem erro; no navegador (390 e 1.440 px) abre, pula a apresentação, passa pelas abas, marca um passo e o passo continua marcado depois de recarregar, sem erro de console.
8. **Ordem de publicar:** o site só vai pro ar depois do app responder em app.acervodocs.com, senão o botão de todo o site leva a um endereço vazio.
9. **Velocidade (Lighthouse no celular, 06/12/2026):** o site tira 100 em desempenho, acessibilidade, boas práticas e SEO no início e na /app (no ar) e 100 em desempenho no guia, em Todos os guias e em Prazos (prévia). O app no navegador tirava 57, com a primeira tela em 8,5 s: baixava 920 KB de fonte em TTF. No navegador ele passa a usar as mesmas fontes em WOFF2 só com o alfabeto latino (`app/src/theme/fontesDoApp.web.ts`, `app/public/fonts`, licença OFL), uns 140 KB, pedidas junto com o JS: 73 e 4,2 s numa cópia local com compressão brotli. No endereço real, depois do deploy: **85 e 86** em duas rodadas, primeira tela em 4,2 s, acessibilidade e boas práticas 100 e o passo marcado continua marcado depois de recarregar. SEO fica em 63 de propósito: o app tem noindex, quem aparece na busca é o site. Baixar o banco (wa-sqlite) junto com o JS foi testado e piorou (5,7 s, os dois disputam a conexão); ficou de fora.
10. **Acessibilidade do app:** os pontinhos da apresentação tinham rótulo sem papel (o axe recusa `aria-label` em div comum); viraram imagem com o rótulo "Tela 1 de 3". Acessibilidade 95 pra 100.
11. **Palavra sozinha:** a bateria marca 37 casos, iguais no ar e na prévia; o script que mede bloco por bloco (`site-orfas-todo-texto.mjs`) dá 0 na /app e nos guias marcados, nas 6 larguras. A marca da bateria junta o número grande, o texto e a etiqueta do cartão da linha do tempo num bloco só.
12. **Animações conferidas na prévia:** fios da home com no máximo 0,5 px de desvio nas 4 larguras e nas recargas; trilho do guia com o ponto pousando quando o traço chega (desvio de 0,06 s), tudo no lugar no fim.

## 06/12/2026, parte 77: revisão final do site depois da /app nova ("agora revisao final do site")

A parte 74 já tinha passado o impeccable e o humanizer no site todo. Esta rodada mede o que mudou depois dela (a /app da parte 75) e passa o checklist de composição do Brain (design-visual, item 20) nas 115 páginas.

1. **Bateria no ar (main 384fe4b), 115 páginas x 6 larguras (690):** 0 erro de console, 0 arquivo quebrado, 0 imagem, 0 estouro, 0 problema de acessibilidade. Palavra sozinha em todo texto visível: os mesmos 3 da parte 74 (2 endereços e o h2 da aposentadoria a 360). O "status" da /404 é a página aberta pelo endereço direto, que a Cloudflare serve com 200; endereço que não existe devolve 404 com noindex.
2. **Checklist por script, 115 páginas a 1440 e 375:** 0 trava de largura em texto (item 1), 0 coluna com vão sobrando (item 3), 0 estouro. Número grande só nos cartões de contagem da home e na linha do tempo de prazo dos guias, onde o número é o assunto (itens 9 e 23); número em negrito só dentro das telas desenhadas da /app, que imitam o app (item 17). Rodapé: "Como conferimos cada guia" nunca aparece junto com o link do topo (some acima de 861 px, parte 66), conferido a 1440, 1000, 862, 860 e 375 (item 16).
3. **/app no detector do impeccable:** só as duas exceções da parte 74 (linha longa, regra dela; texto de 11,5 px no celular desenhado). Texto lido inteiro: 0 travessão, 0 aspas curvas, sem frase de efeito.
4. **Frase do fim da /app:** dizia "os 49 guias dele... e mais 11 que só o site tem", que soma 60 contra os 62 da faixa do topo (perda de documentos e pensão por morte são um guia no app e duas páginas no site). Não mexi: o PR lavinialencar/acervo#95 (parte 76, app no navegador) refaz o fecho da /app e tira essa frase.
5. **Corrigido, ícones com linha limpa (regra dela de 05/12, parte 70: "todo ícone, de qualquer tamanho, leva o traço à mão do site, com tremida e grão"):** os 4 ícones dos contadores do "Por que confiar" na home, o visto de "Fonte oficial em cada passo" no topo de todo guia e no trecho da home, e o ícone da faixa de aviso em /prazos, /como-fazemos e /sobre saíam sem filtro. Agora passam por `traco24` (`site/src/data/icones.ts`): o desenho de 24 vai pra grade de 48 com escala 2 e leva o `seco-fino`, como os ícones de tema e o cadeado. Mesmo tamanho, mesma cor e mesmo traço; conferido ampliado, o grão não come a linha.
6. **Corrigido, legenda do trecho do SUS no celular e no tablet (regra dela de 04/12, item 20 do checklist: "mais perto do banner do SUS"):** abaixo de 1000 px as 4 notas ficavam entre o cartão e a legenda, que descia de 219 a 360 px. Agora a legenda vem 18 px embaixo do passo em toda largura e a fileira de notas depois dela. O computador não muda.
7. **Achados que mexem em peça aprovada, pra ela escolher (não publicados):** (a) home, "Escolha o momento": o botão "Ver os 62 guias" fica na ponta direita, com um vão de 455 a 484 px até o título (checklist item 2); (b) bloco do app na home e no fim de todo guia: "E depois do guia, o Acervo" quebra em 2 linhas de 1000 px pra cima, com espaço sobrando no bloco (item 19); (c) /prazos até 760 px: os 6 assuntos fechados não têm sinal de que abrem, e as perguntas dos guias usam o +.
8. **Fica, com motivo:** o parágrafo cinza "Os outros 39 passos avisam..." embaixo dos contadores é a nota da parte 36, item 2; números grandes da linha do tempo dos guias são o assunto do item (item 23).

## 06/12/2026, parte 78: os 3 ajustes da revisão final ("Sim, os 3")

Ela aprovou os três achados da parte 77, item 7, como recomendei.

1. **Home, "Escolha o momento":** o botão "Ver os 62 guias" saiu da ponta direita do título e foi pra depois dos cartões, alinhado à esquerda, 28 px abaixo deles. Abaixo de 900 px continua na largura toda, como os outros botões de seção. O vão de 455 a 484 px entre título e botão (item 2 do checklist) acabou.
2. **Bloco do app, na home e no fim de todo guia:** de 900 px pra cima o título "E depois do guia, o Acervo" passa por cima das duas colunas e fica numa linha (era 2, item 19 do checklist). O quadro do celular desce pra coluna da esquerda, em cima da frase e do botão, com a lista à direita, as duas alinhadas pelo topo. Primeiro tentei o quadro em cima do título: a coluna da esquerda ficava com metade da altura da lista (155 contra 315 px, item 3); com o quadro nela, 269 contra 315. O bloco caiu de 597 pra 487 px a 1440. Abaixo de 900 px a ordem é a de antes: quadro, título, frase, botão e lista.
3. **/prazos até 760 px:** cada assunto fechado ganhou o + das perguntas dos guias, na mesma medida (círculo de 34 px, fosco). Aberto, gira pra x no verde claro, como na FAQ; com menos movimento pedido, troca sem girar. O + nasce no script junto com o botão, e no computador o título volta a ser só título.

## 06/12/2026, parte 79: botões da /app, faixa de números fora e a novidade do app no ar

Pedidos dela, com o print do topo da /app: "melhora urgente esse botoes aqui", "e o app ja coloca como publicado ok?" e "nao tem esse contador ai nao". Perguntada, escolheu "Faixa de números" (o "4 dias" do celular fica: o app de verdade mostra esse cartão quando tem prazo marcado, `app/src/logic/central.ts`) e "Nota em Novidades".

1. **Par de botões do topo e do fecho da /app:** o secundário ("Ver os guias agora", 207 px) era mais largo que o principal ("Abrir o app", 152 px), os dois levavam seta e ficavam em 48 px e 15 px embaixo de um título de 72 px. Agora é o `botao grande` (`global.css`: 56 px, 17 px, raio 14): o principal cheio com a seta e o secundário em `no-claro`, sem seta, com o rótulo curto "Ver os guias". O secundário segue sem contorno, como ela escolheu em 04/12 (C28 e C30). No celular os dois ocupam a largura toda: lado a lado a 390 px e um por linha a 360 px.
2. **Faixa de números fora:** saiu a faixa "62 guias, 297 links, 1.355 passos, Sem conta" de baixo dos botões, com a conta que ela fazia no build. O celular com os avisos fica a 64 px dos botões.
3. **Novidade do app no ar:** "O app do Acervo abre no navegador" em /novidades, com o botão "Abrir o app" depois do texto (campo `app` em `src/data/novidades.ts`). O texto diz o que o navegador não faz: não avisa sozinho no horário, e o app ainda não está nas lojas.
4. **Conferido na prévia (app-botoes.acervo-1ys.pages.dev):** palavra sozinha 0 (/app, /novidades, a novidade e o início, de 360 a 1.920 px), axe 0 a 1.440 e 390, estouro 0, sem erro de console; Lighthouse no celular com 100 em desempenho, acessibilidade e boas práticas na /app e na novidade.

## 06/12/2026, parte 80: o botão do app volta a dizer "Em breve"

Pedido dela: "no botao do app deixe: em breve? e eh isso". Perguntada, escolheu "Vira Em breve": o botão diz "Em breve" e não abre nada no site todo, a novidade do app no ar sai e o app segue no endereço, sem link no site.

1. **Botão do app:** `APP_EM_BREVE = true` em `src/data/config.ts`. Com ele, o `BotaoApp` vira um `span` "Em breve" no mesmo desenho (cheio na /app, claro no bloco do app do início e dos guias), sem seta, sem link e sem hover. No dia de liberar, trocar pra `false`: tudo volta a ser "Abrir o app" com o link de `APP_WEB_URL`.
2. **App no ar, sem link:** app.acervodocs.com continua publicado (parte 76), mas nenhuma página do site leva a ele (conferido no build: 0 arquivo com o endereço). O dado estruturado da /app perde o `url` do app.
3. **Texto sem prometer o navegador:** o fecho da /app passa a "Sem conta e sem nuvem." com "O app chega em breve. Enquanto isso, os 49 guias dele estão todos aqui no site, com os mesmos prazos e as mesmas fontes."; a pergunta das lojas responde "Ainda não. O app chega em breve, primeiro no navegador e depois nas lojas, ainda sem data marcada..."; a do iPhone e Android volta ao texto de antes da parte 76.
4. **Novidade fora:** "O app do Acervo abre no navegador" (parte 79) saiu; o campo `app` das novidades fica pro dia de liberar.
5. **Conferido na prévia (app-em-breve.acervo-1ys.pages.dev):** build e 30 testes ok, palavra sozinha 0 (/app, início e um guia, de 360 a 1.920 px), axe 0, estouro 0, sem erro de console.

## 06/12/2026, parte 81: o preço da sincronização na /app ("Sim, mostra")

Pergunta aberta desde a parte 75 (item 7): mostrar ou não o valor da sincronização na página do app. Ela respondeu "Sim, mostra". Isso desfaz o "sem preço" da parte 30 só pra sincronização; o app continua sem data.

1. **Valores da parte 19:** R$ 12,97 por mês, R$ 99,90 por ano ou R$ 197 uma vez só (vitalício).
2. **Onde:** no cartão "Sincronização cifrada, se você quiser" ("Vai ser opcional e paga: R$ 12,97 por mês, R$ 99,90 por ano ou R$ 197 uma vez só.") e na pergunta "Quanto custa?", que também diz que mensal e anual renovam sozinhos e que quem cancela segue até o fim do período pago, como a parte 25 pede da página.
3. **Sem promessa de data:** a compra abre junto com a sincronização, "ainda sem data marcada", no mesmo tom da pergunta das lojas. O dado estruturado da /app segue com o app a R$ 0: a sincronização é compra dentro do app, não o preço dele.
4. **Número sem negrito** (item 17 do checklist): os valores ficam no peso do texto.

## 08/12/2026, parte 82: zero palavra sozinha no site ("eu preciso que tu suba algum PR de ajuste, literalmente agora")

As 3 palavras sozinhas que sobravam desde a parte 74 ficavam por regra da ferramenta ("endereço sozinho na última linha não conta") e porque o título "já ficava", sem decisão dela por trás. Saem as 3.

1. **"Onde fazer" com link (Cadastro Único e cartão do SUS, do 360 ao 600 px):** o par final desce junto com a seta, não só a última palavra (`Passo.astro`). "meususdigital.saude.gov.br)" e "cadunico.dataprev.gov.br" ficavam sozinhos; agora descem "(ou meususdigital.saude.gov.br)" e "site cadunico.dataprev.gov.br". Teto de 32 caracteres pro par, pra caber com a seta e o recuo a 360 px; acima disso volta a prender só a última palavra.
2. **Título de seção dos guias a 360 px:** a 28 px, "incapacidade permanente" media 344 px numa caixa de 328, e "Aposentadoria por incapacidade permanente" caía em 3 linhas com "permanente" sozinha. Até 374 px o título de seção (`.corpo h2`) passa a 26 px; de 375 pra cima nada muda.

## 11/12/2026, parte 83: título e descrição dos 62 guias pela busca real ("Sim, testa" e "na real ja faz isso com todo o site, pra ser melhor nos buscadores")

1. **O dado (Search Console, 29/11 a 08/12):** 10 cliques em 5,38 mil impressões, CTR de 0,2%, posição média 15. O corte de energia teve 1.266 impressões na posição 8,6 e nenhum clique. Linha de base completa, por página e por busca, no Br[AI]n (`01 Projetos/Lab/acervo/busca/linha-de-base-2026-12-11.md`).
2. **O que o Google mostra (conferido em 11/12):** no corte de energia, a descrição aparece palavra por palavra e já entregava a resposta inteira (15 dias, dia útil, 8h às 18h, 90 dias, 24h); quem busca "com quantos dias cortam a luz" lê tudo ali. No cartão do SUS, o Google usa um trecho da página no lugar da descrição, então ali pesa o título. Nas buscas de pergunta, a resposta de IA do Google vem antes de tudo.
3. **A regra nova da descrição (até 155 caracteres):** abre com o fato que a pessoa procura e fecha com o que só a página tem. Onde existe a calculadora de datas, a frase é "Ponha a data ... e veja ..."; nos 4 guias com linha do tempo sem cálculo (transferência de veículo, plano de saúde, carteira de trabalho, autônomo), não. Nenhum fato novo: todo número das 62 descrições foi conferido por script contra o texto do próprio guia.
4. **Título (tituloSeo):** muda só onde a busca real pede palavra que faltava: cartão do SUS ("imprimir"; sai "app", que nenhuma busca usou), corte de energia ("quantos dias" e "luz"; sai "dias proibidos", com 1 busca sobre corte na sexta, e "aviso" fica, ajuste do mesmo dia), alistamento ("valor da multa", que o guia traz: R$ 6,38 no último valor oficial; sai "online") e testamento ("em vida", só acrescentado). Os outros 58 títulos ficam.
5. **Fonte da régua:** títulos de 40 a 60 caracteres tiveram o maior CTR no estudo de CTR do Backlinko (backlinko.com/google-ctr-stats); o Google diz que monta o título a partir do `<title>`, do h1 e de outras fontes ("Influencing your title links in search results") e que às vezes usa a descrição quando ela descreve a página melhor que o texto dela ("Control your snippets in search results"), ambos no Search Central.
6. **Como ler o teste:** comparar 28 dias depois da publicação com a linha de base, página a página, nas mesmas buscas e na mesma faixa de posição. Com 10 cliques de base e as impressões caindo desde 01/12, o resultado pode não ser conclusivo; nesse caso, a leitura continua por mais 28 dias.
7. **O que não muda:** nada visível na página. O corpo das 62 páginas montadas é igual ao do site no ar (a única diferença é o e-mail que a Cloudflare embaralha ao servir). Páginas fixas (/sobre, /app, /prazos, categorias) e novidades ficam como estão: têm de 1 a 4 impressões cada e texto que ela decidiu.
8. **Ajuste do mesmo dia (revisão depois de publicar):** "aviso" volta ao título do corte de energia; 5 descrições ficam mais fiéis ao guia: seguro-desemprego (parcelas conforme o tempo de trabalho, não "conforme o pedido"), FGTS (no saque-aniversário, a demissão libera só a multa de 40%), adoção ("maior de 18", não "mais de 18"), abono (volta o limite de renda) e CIN (a calculadora mostra o vencimento pela idade na expedição). Depois, a passada do humanizer troca 3 finais que soavam como lista de palavra-chave: antecedentes ("com homônimo, leva até 15 dias"), testamento ("como saber se há um") e FGTS ("o dinheiro cai em até 5 dias úteis"), tudo já escrito no guia.

## 14/12/2026, parte 84: guia novo do contrato de experiência ("pode subir algum pr e publicar?")

Sessão dos reels do Instagram de 13/12. Um reel (cofre com SEO, US$ 41 mil por mês só com Google) mostrou o ritmo de artigo novo em busca com pouca concorrência; a fila 3.2 do plano de SEO estava toda no ar, então a pauta saiu de nova medida.
1. **Pauta pela procura:** autocompletar de 15 assuntos novos em 13/12, com `docs/seo/dados/autocompletar.py`. Contrato de experiência teve 233 sugestões, abaixo de licença-maternidade (coberta), vale-transporte, auxílio-acidente, abrir MEI, restituição, insalubridade e malha fina, mas ganhou por ter prazo nacional escrito na lei e ligar em quatro guias que já existem. Os outros números ficam na pesquisa, pra próxima pauta.
2. **Guia `contrato-de-experiencia-prazo-e-direitos`:** 90 dias, uma prorrogação, saída antes da data pros dois lados, cláusula de saída antecipada, o que se recebe no fim, 10 dias pra pagar, contrato novo em até 6 meses, doméstico e gravidez e acidente pelas Súmulas 244 e 378 do TST (entendimento do tribunal, nunca prazo da lei). Normas lidas no texto compilado do Planalto; súmulas no livro do TST, edição de 2016 (a página de hoje não abriu, fica em "não verificado"). Sem calculadora de datas: a lei não fixa como dividir os 90 dias.
3. **Links de chegada:** rescisão (texto e "Veja também"), aviso prévio, carteira de trabalho e gestante. Novidade do dia. Pesquisa em `docs/pesquisa/guia-contrato-de-experiencia.md`. Site com 63 guias.

## 17/12/2026, parte 85: Central só com o dia e aba Acervo ("Direção 2")

Ela respondeu o painel "Acervo, direções da Central" (https://claude.ai/artifact/SQqsH55U4KXktdbyivwhQ8), com 3 direções montadas em cima das duas rodadas de referências de app, com "Direção 2".
1. **Central:** só a linha do tempo do dia, como o R08. Saem o cartão azul do próximo prazo da lei e os 2 botões de cima.
2. **Aba nova "Acervo"**, a segunda da barra (5 abas): busca em todo o Acervo, blocos 2x2 (Documentos, Prazos da lei, Guias abertos, Vence em breve), "Seus guias" e "Documentos por família". Documentos sai da pilha da Central e passa a abrir por aqui: inteira, por família ou só com o que vence nos próximos 30 dias. "Prazos da lei" abre a linha do tempo só com prazo da lei.
3. **O que valia pras três direções, aplicado:** ícone à esquerda do nome, contagem em 24 px, só o azul do Acervo, títulos dos grupos em caixa normal, fio reto de 1 px.
4. **Dois ajustes de leitura:** o nó azul dos desenhos de até 36 px cresce 2,2 vezes, como no mock (sem isso ficava com 1 px e sumia); a data de um prazo que passou fica em `tinta` (item 22 do checklist, data que abre um grupo não se apaga).
5. **Fica pra depois:** Ajustes (R54 e R56) esperam a resposta dela; ícone próprio da aba Acervo, se ela quiser, sai do gerador.
6. **A /app acompanha no mesmo dia:** o celular do topo desenha a Central nova (sem o cartão do próximo prazo, com nó, desenho e fio, 4 coisas pra resolver com a CNH e o plano de saúde em "Mais pra frente"); o cartão da função vira "Central, o que vence dia a dia"; o "E mais" ganha a aba Acervo. A animação do topo segue a mesma: o fio entre os nós se desenha no lugar da linha entre os dias.

## 17/12/2026, parte 86: Ajustes em grupos ("Abrir os Ajustes")

Ela pediu os Ajustes que tinham ficado de fora da parte 85, a proposta "Ajustes em grupos, com explicação" do mesmo painel, montada com o R54 (Fantastical: lista agrupada com o valor de agora à direita) e o R56 (Craft: cada grupo com título e uma frase do que faz).
1. **Três grupos na lista da aba Acervo:** Avisos, Seus dados e Sobre. A lista (grupo `card`, fio de 1 px, desenho de 30 px à esquerda, valor e seta à direita) saiu da aba Acervo pra `app/src/components/Lista.tsx` e as duas telas usam a mesma. As 42 fotos da aba Acervo nas 6 larguras ficaram iguais byte a byte.
2. **O valor à direita diz a verdade:** "Pôr no calendário" mostra quantos prazos o arquivo leva hoje, contados pela mesma regra do arquivo (`entraNoCalendario` em `app/src/avisos/calendario.ts`: sem os concluídos, sem os que passaram e sem data inválida). Antes, a conta de prazos da tela incluía os que não vão pro arquivo. O roteiro baixa o arquivo e confere: 5 prazos na linha, 5 eventos no arquivo, nas 6 larguras.
3. **Os avisos do app de loja não têm interruptor:** o horário é fixo, então ele vai na frase do grupo, e a linha "Avisos de prazo", que não fazia nada, saiu. No navegador a frase diz que o aviso vem pelo calendário.
4. **Apagar sozinho no fim**, longe de Importar, como nos Ajustes do iPhone. Sem desenho: a lixeira não existe no traço à mão e não entra círculo tracejado nem desenho feito à mão por código. Ela sai do gerador junto com o ícone da aba Acervo.
5. **O texto que ela aprovou em 01/12 fica:** quando foi a última cópia e quantos itens saem ao apagar. Em "Sobre", "Código aberto, GPL-3.0" virou "Código aberto, licença GPL‑3.0", com hífen que não quebra: com o valor à direita, a 360 px o "3.0" descia sozinho.
6. **Cartão do topo:** sai o `fosco` e o botão de contorno; entra o fundo `card` da lista e o botão secundário sem contorno (seção 7).

## 17/12/2026, parte 87: Ajustes depois da revisão do impeccable ("Aplicar os três")

A revisão do impeccable nos Ajustes da parte 86 deu 28 de 40. Três dos pontos vinham do mock que ela aprovou, então a decisão foi dela: "Aplicar os três".
1. **Seta só onde abre tela:** "›" no iPhone promete outra tela, e nenhuma das 4 linhas abria uma (baixa arquivo, abre o seletor, sai pro GitHub, abre a confirmação). Calendário, Importar e Apagar vão sem seta; o Sobre leva a seta pra fora (`IconeFora`, no traço dos ícones) e o papel de link; Sincronizar, que abre outra tela, segue com "›". A `Linha` ganhou `indicador` (`tela`, `fora`, `nenhum`); sem dizer, a linha que se toca abre tela, então a aba Acervo não muda.
2. **Sem o título "Sobre":** ele repetia a palavra em cima de "Sobre o Acervo" só pra todo grupo ter título. A linha fica sozinha no fim, como o Apagar.
3. **"5 por vir":** a linha do calendário dizia "5 prazos" e a do Apagar "6 prazos", sem dizer por quê. O arquivo só leva o que ainda vem; o Apagar conta tudo. Agora "5 por vir"; com zero, "Nenhum" ("Nenhum por vir" partia "Pôr no calendário" em duas linhas a 360 px).

Fica pro gerador: o celular do cartão do topo (o traço e o ponto parecem "!" a 44 px), junto com a lixeira e o ícone da aba Acervo.

## 18/12/2026, parte 88: "Ver os 63 guias" no canto do título, em secundário

Pedido dela, olhando a home no computador: "esse botão no lado direito superior e com uma cor mais discreta, seria MUITO melhor". Desfaz o item 1 da parte 78, que tinha levado o botão pra baixo dos cartões por causa do vão entre título e botão.
1. **Na linha do título, à direita:** de 600 px pra cima o botão divide a linha com "Escolha o momento" e termina na borda direita da grade (584, 744, 976 e 1256 px, iguais à grade). A 360 e 390 não cabe: desce pra logo abaixo do título, no tamanho do texto e alinhado à esquerda com a grade, 28 px antes dos cartões. Saiu a largura toda no celular.
2. **Secundário:** `no-claro` com texto `no-escuro`, no lugar do `no` cheio. O início ficou sem botão principal.
3. **Regra geral** (DESIGN.md seção 7, "Ver todos de uma seção"): botão que leva à lista inteira fica no canto do título, nunca cheio embaixo da grade. No site, só a home tinha esse caso; os outros "Ver todos os guias" (busca vazia, 404, menu) são a ação da própria tela.
4. **Conferido:** home nas 6 larguras com 0 palavra sozinha e 0 estouro; build com 0 erro na trava; 30 de 30 testes do site.

## 18/12/2026, parte 89: cor e raio num arquivo só, e o botão do app igual ao do site

Pergunta dela: "vejo que o design do app avançou mas não está em sincronia com o site, o que indicarias?". Indiquei um arquivo só de tokens e o botão do app no desenho do site, e depois o app com cara própria no computador. Resposta: "Pode seguir assim". Esta parte é a primeira metade; o computador vem com painel de referências.
1. **Um arquivo só:** `design/tokens.json` guarda as 18 cores e os 5 raios, cada um com o seu papel. `node design/gerar-tokens.mjs` escreve `site/src/styles/tokens.css` (importado no topo do `global.css`) e `app/src/theme/tokensGerados.ts` (espalhado em `cor` e `raio` do `tokens.ts`). Nenhum dos dois se edita à mão. No site, o raio do botão e do selo já sai do token; os outros raios seguem escritos no CSS.
2. **Trava:** `site/tests/tokens.test.mjs` e `app/src/theme/tokens.test.ts` reprovam se o gerado ficar diferente do JSON, e rodam nos 2 jobs do CI. Conferido trocando o `--fosco` à mão: o teste reprova. A trava não pega cor escrita à mão em outro arquivo, por isso os hex soltos que eram token viraram `cor.*` no app (selo e nó do prazo, título de tela) e `var(--...)` no CSS do site (texto em `tinta-2`, `verde-texto`, o nó âmbar do cartão de trânsito). Sobram 34 hex em 6 arquivos do site que não leem variável de CSS: os desenhos em SVG, os ícones, a marca, a imagem de compartilhar (`og.ts`), o `theme-color` e um traço do guia.
3. **Nomes do site desfeitos:** o site chamava de `--fosco` o que o DESIGN.md chama de `card` (#FAFAFB) e de `--fosco-forte` o `fosco` (#F4F4F6). As 40 linhas em 19 arquivos passaram pros nomes do DESIGN.md, com a mesma cor em cada lugar.
4. **`fraco-mais` volta a ser só forma:** o site tinha escurecido o token pra #6B6E76 porque o rodapé usava ele em texto. O rodapé passou pro `fraco` (#5B5F68, contraste maior) e o `fraco-mais` voltou ao #7A7D85, que no site só sobra no "/" da trilha, escondido do leitor de tela. Na comparação pixel a pixel de 13 páginas a 390 e 1440 px contra a main (início, lista de guias, 2 guias, uma categoria, /app, prazos, sobre, novidades e uma novidade, como fazemos, privacidade, 404), essas duas são as únicas diferenças: 5.077 px no texto do rodapé e 38 px no "/" dos guias.
5. **Botão do app sem contorno:** o DESIGN.md tirou o contorno em 04/12 e o app ficou pra trás. Agora o padrão do app é o secundário do site (`no-claro`, texto `no-escuro`, apertado `no-claro-2`) em todas as telas, inclusive o "Marcar feito" do guia aberto (só o botão; o resto do guia segue em espera). A segunda ação embaixo dele, que tinha contorno `linha`, ficou `fosco` com texto `tinta`.
6. **Raio de 20 nos cartões de lista do site fica:** o DESIGN.md diz cartão de 14 a 16, mas esses foram aprovados com 20 nas partes 69 e 70. É outro papel, não desvio.
7. **Conferido:** 264 testes do app e 33 do site; tipos sem erro; build do site com 0 erro na trava; app nas 6 larguras sem problema novo (os 2 avisos do guia de FGTS a 360 e 390 px, "saque-" partido e "Causa" sozinha, já estavam lá antes). Antes e depois a 390 px em 9 telas com botão: Central vazia, guia aberto, pendência, + (O que aconteceu), marcar evento, documento novo, Ficha, busca sem resultado e capa de abertura. Todo botão novo fica sobre `papel` ou `card`; nenhum sobre `no-claro`. A Sincronização não abre enquanto o sync não está no ar, mas usa os mesmos dois botões da pendência.
8. **Fica pra ela:** o "Começar" da capa de abertura (15/12, referência do helvio.dev) é pílula preta cheia, e a parte das regras de sempre diz "nunca botão preto". Não mexi sem ela.

## 18/12/2026, parte 90: botão do app liberado e contador de aberturas do app

O app precisa de número de uso pro Prêmio Sebrae Startups 2027. Respostas dela: "Pode liberar" (botão) e "Sim, pode criar. [...] O site não é mentir" (contador).
1. **Botão liberado (PR #126):** `APP_EM_BREVE` = false. Todo botão do app volta a ser "Abrir o app" e leva a app.acervodocs.com. Na /app, a pergunta das lojas e o fecho dizem que o app abre no navegador; os textos de em breve ficam atrás da mesma chave.
2. **Contador no servidor, não no app:** um script pequeno (`app/worker/contador.js`) roda na frente da página do app (`run_worker_first`; código, imagem e fonte passam direto) e soma 1 por dia e origem na tabela `aberturas_app` do banco `acervo-visitas`, o mesmo do site. As regras são as do contador do site (`site/src/lib/contagem.mjs`, partes 71 e 72): só navegação de verdade, sem robô, sem pré-carregamento. O app não manda nada, não ganha identificador e o que a pessoa guarda (prazos, avisos, documentos) fica fora.
3. **Origem:** "site" quando veio do acervodocs.com, "direto", "interno" (recarregou o app) ou o domínio de quem mandou. O endereço dentro do app não é gravado.
4. **O número é abertura por dia, não pessoa:** quem abre duas vezes conta duas. No formulário do prêmio vai como "aberturas do app", nunca como "usuários".
5. **Privacidade:** a página diz, no resumo e na parte do site, que o app no navegador conta só quantas vezes foi aberto por dia, sem cookie e sem nada de quem abriu.
6. **Conferido:** 5 testes novos (`site/tests/contador-app.test.mjs`, rodam no job do site), 264 do app, tipos sem erro. No `wrangler dev` local: a abertura vinda do site e a direta contaram 1 cada; curl sem navegador, o JS e o navegador com "Claude" no user agent não contaram; COOP e COEP seguem na resposta e o app abre na capa.
## 18/12/2026, parte 91: "Tenho direito?", página nova em /tenho-direito

Pedido dela pro grant da Terminal 3 (DoraHacks): uma função nova do Acervo, no molde do site ("já tem o design do acervo, é só copiar e colar"), com chamada na home e um fim que leve pro resto do Acervo. Ela pensou em publicar só em 23/12 (sem brecha pra cópia) e decidiu subir no mesmo dia, 18/12, depois de refazer o visual no roteiro do /app.
1. **Duas camadas:** perguntas, regras, limites e fontes saem de `site/src/lib/tenho-direito/regras.json` no build (o Google e as IAs leem tudo sem JS) e o motor roda no aparelho. O cofre na Terminal 3 é opcional, ligado por `TENHO_DIREITO_COFRE` em `data/config.ts`; o código dele mora no repositório `lavinialencar/tenho-direito` e chega aqui pronto em `public/tenho-direito/cofre/` (1,6 MB, só baixa quando a pessoa pede o código). Tirar o cofre: a chave em false, ou apagar o componente, a pasta e as funções `functions/t3n` e `functions/api/tenho-direito`.
2. **Voz:** o Acervo continua sem calcular benefício (como-fazemos, #nao-faz). A página compara as respostas com o limite de cada lei e o selo diz "pelas regras, sim", "talvez" ou "pelas regras, não", nunca "tem direito"; a faixa do resultado repete que quem decide é o órgão.
3. **Desenho:** pergunta no cartão do passo (marcador desenhado), campo no desenho da busca da home, opção no desenho dos atalhos, resultado e regras num cartão só com o complemento embaixo do fio, perguntas frequentes e fecho do jeito da página do app, com os momentos do início no fecho. Na home, um bloco fosco entre "Escolha o momento" e "Por que confiar".
4. **Busca e IA:** título e descrição próprios, JSON-LD (WebApplication e FAQPage), sitemap, llms.txt e link no rodapé.
5. **Privacidade:** o cofre é a única coisa do site que manda dado (e-mail, nome e as respostas cifradas) e guarda um cookie técnico (GCLB, só em /t3n). A página de privacidade ganhou a seção.

## 18/12/2026, parte 92: as três ações da pendência numa linha só

Pedido dela, olhando a direção D3 do app no computador: "estes botoes no final da pagina precisam melhorar urgente kkkkk. poderia ser linha unica com 3 colunas ja nao?"
1. **Com largura, uma linha:** a partir de 540 px de largura da tela (computador, tablet, celular deitado), "Marcar concluída", "Adiar 7 dias" e "Apagar" ficam lado a lado, em três colunas iguais, logo abaixo do conteúdo, e não mais no pé da tela. O Apagar vira botão neutro (fundo fosco) com o texto âmbar, da mesma altura dos outros dois.
2. **No celular em pé, como estava:** um embaixo do outro, no pé, perto do polegar. Num terço de 342 px, "Marcar concluída" quebraria em duas linhas.
3. **A tela mede a si mesma, não a janela:** no computador o app ocupa uma coluna de 760 px e, na D3, vai ocupar um painel; por isso a medida é a da própria tela (`onLayout`). No navegador o `onLayout` precisa estar na View desde a primeira montagem: a tela vazia do carregamento também mede, senão a medida nunca chega.
4. **Conferido:** 264 testes do app em UTC e em Belém, tipos sem erro. No app gerado, com a cópia de exemplo: em uma linha a 1440, 600 e 540 px; empilhados a 520 e 390 px; cada rótulo em uma linha só nas cinco larguras.

## 18/12/2026, parte 93: o app no computador, direção D3

Ela escolheu a D3 das três direções (artifact https://claude.ai/artifact/H3sYFDiTW1arintG2D1UPr), que juntou o gesto que se repetiu nas cinco referências escolhidas no painel R62 a R83 (Things, Sunsama, Day One, Bear, TickTick): as coleções da pessoa na barra lateral, a lista no meio e o item aberto à direita. Pedido de antes: "o app ele tem que funcionar, claro, muito bem nos celulares, mas também nos desktops".
1. **A partir de 1178 px, o app usa a tela toda.** A barra de abas vira uma barra à esquerda com as 5 abas (a Central com o número de pendências abertas) e, embaixo, o acervo da pessoa: "Seu acervo" (Documentos, Prazos da lei, Guias abertos, Vence em breve) e "Documentos por família". Os itens de baixo abrem dentro da aba Acervo, com o começo dela embaixo, pra seta de voltar levar ao Acervo inteiro; tocar na aba Acervo sempre abre o começo dela.
2. **Lista no meio, item à direita.** Central, Acervo e Guias mostram a mesma pilha de telas do celular em dois painéis (`app/src/navigation/PilhaDividida.tsx`): tocar noutra linha troca o item aberto em vez de empilhar, e sem nada aberto abre o primeiro da lista (no Acervo, o primeiro guia em andamento). A linha aberta fica marcada. Adiar uma pendência ou salvar um documento deixa o mesmo item aberto. Ficha e Ajustes ficam numa coluna de 760 px no meio. O + vai pro lado do título da lista.
3. **Por que 1178 e não 1000:** o item aberto precisa de 540 px pra as três ações da pendência caberem numa linha (parte 92), e a lista do meio não pode ficar mais estreita que os 390 px do celular em que as listas foram conferidas linha a linha (a 340, a Central quebrava em linha órfã, "Documento guardado no / Acervo"). Barra de 248, lista de 390 e item de 540 dão 1178. A 1000 px o item ficava com 412 e as ações voltavam a empilhar no pé do painel, justo o que ela pediu pra mudar. Entre 800 e 1177 px fica a coluna de 760 de hoje; um teste confere que o item nunca fica abaixo de 540 em nenhuma largura de 1178 a 3840.
4. **A lista sabe quando algo muda.** No celular cada tela recarrega quando volta pra frente; no computador a lista e a barra ficam à vista enquanto o item à direita conclui, adia, apaga ou salva. Toda gravação no banco avisa (`app/src/db/mudancas.ts`, ligado num lugar só em `getDb`) e a lista e a barra recarregam.
5. **Só no navegador.** No tablet com o app instalado, nada muda: a D3 não foi testada lá.
6. **Linha órfã no celular também:** o resumo de cada guia na aba Guias deixava a última palavra sozinha ("benefícios." no guia do bebê, a 390 px). Agora ela desce junto com a anterior, como nas outras linhas do app.
7. **Duas correções da crítica de design (skill impeccable), antes de publicar.** O rótulo miúdo em caixa alta espaçada, que ela vetou como cara de IA em 05/12, ainda aparecia em quatro lugares do app: "De qual guia veio" na pendência aberta (a primeira coisa que o computador mostra), o tipo no cartão de documento, a prévia da ficha e o código da sincronização. Virou Inter 600 13 px em caixa normal, com o mesmo texto, no celular também. E o + do título saiu do azul cheio pro secundário (`no-claro`, + em `no-escuro`), porque botão no canto de cima do título é discreto, como ela pediu pro "Ver os guias" (parte 88). No celular, o + que flutua continua cheio.
8. **Ficou de fora:** o formulário do documento não avisa de edição não salva. No computador, tocar noutro documento da lista com o formulário mexido perde a edição, como hoje acontece ao voltar no celular.
9. **Conferido:** 278 testes do app em UTC e em Belém, tipos sem erro. No app gerado, com a cópia de exemplo: 390 e 900 px iguais ao app de hoje, pixel a pixel, menos a aba Guias (item 6); 1000 e 1177 iguais menos a pendência (parte 92); 1178, 1440 e 1920 fotografados em todas as abas, sem linha órfã nas quatro listas a 1178. A 1440, quatro gravações pelo item aberto (criar os prazos pelo +, adiar uma pendência que não é a primeira, guardar um documento novo, editar o último documento da lista): a lista e a barra se atualizam, o item tocado continua aberto e marcado, sem erro no console. Atravessar 1178 px nos dois sentidos com um item aberto na Central e uma família aberta no Acervo mantém o que estava aberto. Num perfil novo, importar a cópia pelos Ajustes não puxa a tela pra Central. Depois das correções do item 7: 278 testes e tipos sem erro de novo; a 390 e 900 px mudam só a pendência e o cartão de documento, e o cartão empilhado continua mostrando o nome inteiro; a 1440, as oito telas sem erro no console.

## 19/12/2026, parte 94: a capa de abertura sem preto e em duas colunas no computador

Dois pedidos dela na mesma noite. Primeiro, "Tirar o Começar preto": o botão "Começar" da capa de abertura (15/12/2026) era `tinta` cheio, contra a regra do DESIGN.md "O Acervo nunca usa: botão ou pílula preta". Depois, olhando a capa no navegador largo, com a imagem em cima e o botão esticado na tela inteira: "meu deus. como sao as telas de onboarding em site hein? olha a hotmart por exempli. Elas usam 2 colunas", e logo depois "hotmart eh somente no site viu?". Li como: as duas colunas valem só no navegador; no celular e no app instalado a capa fica como está.
1. **O Começar agora tem o desenho do botão principal do site:** `no` cheio com texto branco (6,9:1), apertado ou com o mouse em cima `no-escuro` (10,5:1, o mesmo do hover do site). Antes, apertado só baixava a opacidade, e o mouse em cima não mudava nada.
2. **Por que cheio e não secundário:** a capa é a porta do app, como o topo da home é a do site, e lá o principal é cheio. A capa não tem +, então segue um botão cheio só por tela.
3. **Duas colunas no computador, como as entradas que olhei:** Hotmart, Todoist e Nu Empresas põem uma coluna estreita de texto e botões de um lado (uns 400 px de conteúdo, no meio da altura) e a imagem do outro, a Hotmart e o Nu de ponta a ponta, o Todoist num painel claro com margem e cantos redondos. O Duolingo faz o mesmo com a imagem à esquerda. Notion, Canva e Headspace usam uma coluna só no meio, mas sem imagem que conte o produto. No Acervo: à esquerda a marca, a frase como título (Rubik 600 30, o tamanho do primeiro passo de "Como funciona", quebrada na vírgula), o Começar com 400 px, "Como funciona" e a privacidade, tudo alinhado à esquerda; à direita a imagem num painel `#EBEDFA` de cantos 28, com 24 px de margem, como o do Todoist, porque a imagem já é desenho sobre esse fundo claro.
4. **Onde começa:** no mesmo ponto da D3, 1178 px (`ehComputador`, parte 93). Abaixo disso o app fica na coluna de 760 do index.html, e duas colunas ali deixariam a imagem com uns 330 px. Entre 800 e 1177 a capa fica como no celular, com o botão em até 400 px (antes ele esticava nos 712 da coluna). Só no navegador: no celular e no app instalado, nada muda.
5. **"Como funciona" no mesmo desenho:** no computador os 3 passos usam as mesmas duas colunas, com o desenho do passo (420 px) no painel claro no lugar da imagem, e o Continuar escurece com o mouse em cima. Antes o Continuar ia de ponta a ponta, como o Começar. Os botões dos passos seguem secundários (`botaoPadrao`), e o "Começar" do último passo também. "Já uso em outro aparelho" segue neutro (fosco).
6. **Conferido:** tipos sem erro e os 278 testes do app em UTC e em Belém. No app gerado, a capa a 390, 1000, 1178, 1440 e 1920 px e "Como funciona" nos 3 passos a 1178 e 1440 e a 390, sem erro no console e sem linha órfã; cor medida no botão (rgb(64, 81, 181), apertado rgb(45, 57, 128)) e largura (342 px no celular, 400 no resto). A 390 px a capa é igual pixel a pixel à de antes, só com o botão azul, e "Como funciona" é igual pixel a pixel.

## 19/12/2026, parte 95: "Tenho direito?" com fundo na home, um botão a menos e o favicon no tema escuro

Três pedidos dela na mesma noite, olhando a home e a aba do navegador.

1. **"Tenho direito?" com fundo.** Pedido: "ta solto DEMAIS, nao vale um banner de fundo ou de apenas com contorno em volta". O bloco da parte 91 já tinha fundo no desenho, mas o CSS chamava `--fosco-forte`, nome que a parte 89 trocou por `--fosco` no mesmo dia. As duas foram feitas em paralelo, e a variável sem dono deixou o fundo transparente no ar. Agora o fundo é `fosco` (#F4F4F6), raio 22, com o quadro das moedas em `papel`: o mesmo desenho da chamada pro app (`BlocoApp`). Fundo e não contorno porque os cartões de "Por que confiar", logo abaixo, já usam contorno; com fundo, a chamada parece uma ferramenta à parte, como a do app. O nome antigo estava também em 3 lugares do /tenho-direito, todos transparentes no ar: o anel cinza do celular de exemplo, a faixa de aviso do resultado e o + das perguntas. Os 3 passaram pra `--fosco`. Não sobrou `fosco-forte` no site nem no DESIGN.md.
2. **Saiu o botão solto "Como a gente confere cada guia"** embaixo do cartão de "Por que confiar" ("tira esse"). A página /como-fazemos continua ligada pelo "Como conferimos" do topo, pelo pé, pelo "O que o Acervo não faz" e pelo /sobre.
3. **Favicon no tema escuro.** Pedido: "dar pra ajustar o favicon de acordo com o tema do navegador/sistema?". O `favicon.svg` do site e do app ganhou uma regra `prefers-color-scheme: dark`: contorno e letra em `fosco` (#F4F4F6) e o ponto em #8C9AEC. O ponto dá 6,1:1 sobre a aba escura do Chrome (#202124) e 4,6:1 sobre a aba ativa (#35363A); o `no` (#4051B5) dava 2,4:1. No tema claro nada muda. A regra segue o tema do sistema ou do navegador, não a cor de cada aba. O Safari não aplica a regra em favicon (WebKit, bug 199134) e segue mostrando o desenho claro. `site/scripts/gerar-marca.mjs` gera os dois favicons e um `simbolo.svg` sem tema, que o aviso de exemplo do /app passou a usar: com o favicon novo, o símbolo sumiria no cartão claro pra quem usa o sistema no escuro. O favicon do app só muda no ar com um deploy do app.
4. **Conferido:** 38 testes do site, build com 0 erro. No site gerado, a 1440 e a 390 px: o bloco do "Tenho direito?" com fundo rgb(244,244,246), que no ar está transparente; o botão solto fora e o /como-fazemos ainda ligado no topo e no pé; no /tenho-direito, o anel do celular, a faixa e o + com o mesmo cinza, sem erro no console. Saída do gerador idêntica aos dois favicons e ao `simbolo.svg`. Favicon desenhado numa aba clara e numa escura, a 16 e a 48 px: legível nas duas.
## 19/12/2026, parte 96: colunas que a pessoa arrasta e o nome da aba do navegador

Dois pedidos dela sobre a D3 (parte 93), com print do app no computador: "coloque a opção do usuário arrastar para definir o tamanho em largura de cada barra/coluna" e, com print da aba do navegador mostrando "app.acervodocs.com", "arrume este nome aqui".

1. **A barra e a lista mudam de largura arrastando a linha da direita de cada uma.** O padrão é o da divisória de janela do WAI-ARIA (role `separator`, https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter), o mesmo gesto da barra do VS Code, do Finder e do Mail. A linha continua sendo a borda da coluna (1 px `linha`). A área de pegar tem 10 px e começa nessa linha, pra fora, sobre a margem da coluna seguinte: assim não cobre a barra de rolagem da própria coluna. Com o mouse em cima, no arrasto e com o foco do teclado, a linha fica `no` com 2 px. Clique duplo volta à largura padrão.
2. **Limites.** A barra vai de 232 a 360 px: em 232, "Vence em breve", o nome mais comprido da barra, ainda cabe inteiro com um número de dois dígitos ao lado (a 216 cortava). A lista vai de 390 (a largura do celular em que as listas foram conferidas, parte 93 item 3) a 640. O item aberto nunca fica com menos de 540 px, a largura das três ações da pendência numa linha: cada divisória só vai até onde o item ainda cabe. Enquanto a pessoa não mexeu na lista, ela segue a conta da parte 93 (36% do que sobra da barra), então alargar a barra estreita um pouco a lista; depois de arrastada, a lista fica onde a pessoa deixou. Com a janela estreitando, a lista cede primeiro e depois a barra, e a 1178 px tudo volta a 248 + 390 + 540. A conta fica em `limitarLarguras` e `limitesDasLarguras` (`app/src/logic/computador.ts`), com teste.
3. **Teclado e leitor de tela.** A divisória entra no Tab. Setas andam 16 px, Home e End levam ao mínimo e ao máximo, Enter volta ao padrão. O leitor de tela ouve "Largura da barra" ou "Largura da lista" com o valor atual. As abas que não estão na frente continuam montadas; a divisória delas sai do Tab e não responde a tecla.
4. **A escolha fica neste navegador** (`localStorage`, chave `acervo:larguras`). Ela depende do tamanho da tela, então não entra no banco do Acervo, na cópia nem na sincronização. Sem escolha, fica como antes: barra 248 e a lista pela conta da parte 93.
5. **O nome da aba.** As telas de dentro têm título vazio (o título aparece na própria tela), e o React Navigation punha esse vazio no título da página; sem título, o navegador mostra o endereço. Agora a aba diz a parte do app e o nome: "Central · Acervo", "Guias · Acervo", "Ficha · Acervo", "Ajustes · Acervo" e, na aba Acervo, só "Acervo". Nunca o nome de um documento ou de uma pendência, que ficaria no histórico do navegador de quem divide o computador. Vale no celular pelo navegador também.
6. **Ficou de fora:** na Ficha e nos Ajustes só a barra tem divisória (a coluna do meio é a de 760 px). Achado no teste, já existia antes desta parte: os botões das abas que não estão na frente continuam recebendo foco pelo Tab, mesmo escondidos. Fica pra uma correção própria.
7. **Conferido:** 283 testes do app em UTC e em Belém, tipos sem erro. Sem escolha salva, o app gerado foi fotografado ao lado do app no ar, nas mesmas telas, a 1440, 1178 e 390 px: 22 de 24 telas iguais pixel a pixel; na Central a 1440 e a 1178, cerca de 100 pixels no canto arredondado de um cartão mudam até 6 tons em 255, sem diferença a olho. A 1440: arrastar a barra 80 px leva a 328; arrastar a lista 400 px pra direita para em 572, com o item aberto em 540 e as três ações numa linha; recarregar mantém as duas larguras; clique duplo na lista volta à conta da parte 93; na barra, duas setas pra esquerda dão 296, Home dá 232 e Enter volta a 248. Com barra de rolagem clássica (a do Windows e a do Mac com "mostrar sempre"), os 8 px de dentro da borda de cada coluna continuam sendo da coluna. Andando com Tab na Ficha, o foco só passa pela divisória da barra. O título sai "Central · Acervo" já na abertura, sem tocar em nenhuma aba, num perfil novo e num perfil com dados. Sem erro no console.

## 19/12/2026, parte 97: "Como funciona" sem repetir a capa, com volta, e o foco do teclado

Ela pediu "mas eu quero nota 30 de 32 irmao" depois da crítica de design da capa e de "Como funciona" (23 de 32). O que a crítica apontou e o que mudou:
1. **O Começar do último passo é o mesmo da capa:** era claro (`botaoPadrao`) e o da capa é `no` cheio. Mesmo rótulo e mesma ação, agora a mesma cara, com `no-escuro` apertado ou com o mouse em cima. O Continuar segue secundário.
2. **O primeiro passo não repete a capa:** o título era "Os prazos da vida adulta, com a lei de cada um.", a mesma frase da capa. Agora o passo começa pela ação, com o texto que já estava embaixo: "Marque o que aconteceu." e "O Acervo mostra o que fazer, até quando e onde está escrito." Nenhuma frase nova. No celular o título quebra em "Marque / o que aconteceu.".
3. **Dá pra voltar:** seta no alto de cada passo, com o traço à mão dos ícones do app (`IconeVoltar`). Do primeiro passo volta pra capa, dos outros pro anterior. A seta do cabeçalho (`HeaderBackButton`) não serve aqui porque os passos ficam fora da navegação.
4. **"1 de 3" ao lado dos pontos:** o lugar no passo fica escrito, não só nos pontos.
5. **Foco do teclado:** anel de 2 px em `no-escuro` com 2 px de folga, só na navegação pelo teclado (`:focus-visible`, no index.html). Vale pra todo botão, link e aba do app; antes era o padrão do navegador, 1 px.
6. **No computador o desenho do passo cresce com o painel:** metade do lado menor do painel (426 px a 1440, 516 a 1920), nunca menor que os 200 do celular.
7. **Conferido:** tipos sem erro, 283 testes em UTC e em Belém. A 360, 390, 1000, 1178, 1440 e 1920 px, os 3 passos sem erro no console e sem palavra partida; a seta volta do passo 2 pro 1 e do 1 pra capa; no Tab o anel aparece em Começar, Como funciona e Privacidade. A capa ficou igual pixel a pixel à de antes a 390 e 1440. Crítica de novo: 30 de 32.

## 19/12/2026, parte 98: a divisória acende sem piscar, o dedo pega e o Tab fica na aba da frente

Depois da revisão de design da divisória da parte 96 (33 de 36, sem cara de IA, com dois ajustes de prioridade média e dois menores), ela respondeu "Corrige tudo aqui", junto com o foco do Tab que a parte 96 item 6 deixou pra uma correção própria.

1. **Com o mouse, a linha só acende depois de 300 ms parado em cima.** Antes, o mouse a caminho da lista cruzava a borda e acendia por um instante uma linha azul da altura da tela. O VS Code espera os mesmos 300 ms na divisória dele (`workbench.sash.hoverDelay`, https://github.com/microsoft/vscode/blob/main/src/vs/workbench/contrib/sash/browser/sash.contribution.ts). No arrasto e no foco do teclado a linha continua acendendo na hora.
2. **Quando o dedo é o ponteiro principal, a área de pegar tem 24 px** (`pointer: coarse`: o iPad deitado, que já mostra as três colunas). 24 px é o alvo mínimo do WCAG 2.2 (critério 2.5.8). A área fica centrada na borda, porque no iPad a barra de rolagem fica por cima do conteúdo e não se pega. Com mouse ou trackpad continua com 10 px, da borda pra fora, longe da barra de rolagem clássica; isso inclui o notebook com tela de toque, em que o ponteiro principal é o trackpad. O dedo não acende a linha só de tocar perto: acende no arrasto.
3. **O leitor de tela ouve "248 pixels"**, e não só o número (`aria-valuetext`).
4. **O cursor mostra pra que lado ainda dá.** No meio do caminho, a seta dupla; no mínimo, a seta só pra direita; no máximo, a seta só pra esquerda (`e-resize` e `w-resize`). Isso aparece no Mac; no Windows o sistema desenha a seta dupla nos três casos. Sem folga nenhuma (a lista com a janela em 1178 px vai de 390 a 390), o cursor normal.
5. **O Tab fica na aba da frente.** As abas que não estão na frente continuam montadas atrás dela, porque o React Navigation guarda a rolagem e o que estava aberto. No navegador o Tab passava pelos botões delas: andando com Tab na Ficha do app no ar, 80 de 90 paradas caíam em botões escondidos de outras abas. Agora a aba que não está na frente fica `inert`, fora do Tab, do clique e do leitor de tela, e volta ao normal quando a pessoa entra nela (`app/src/navigation/SoNaFrente.tsx`, ligado pelo `screenLayout` do navegador de abas). Vale no computador e no celular pelo navegador. No app instalado o sistema já esconde as abas de trás.
6. **Conferido:** 283 testes do app, tipos sem erro. O app gerado foi fotografado ao lado do app no ar nas mesmas 8 telas, a 1440, 1178 e 390 px: 24 de 24 iguais pixel a pixel, então parado nada mudou. A 1440, com o mouse parado na borda, a linha está apagada aos 120 ms, acesa aos 450 ms e apaga quando o mouse sai; o mouse cruzando a borda não acende a linha; o foco do teclado acende. Na barra, Home dá 232 com o cursor `e-resize`, End dá 360 com `w-resize`, Enter volta a 248, e o leitor de tela recebe "232 pixels", "360 pixels" e "248 pixels". Arrastar 80 px ainda leva a 328, e o clique duplo volta a 248. Com o toque como ponteiro principal a 1366 px, a área tem 24 px, a linha fica no mesmo lugar, e arrastar 80 px com o dedo leva a barra de 248 a 328, com a linha acesa durante o arrasto e apagada depois. Tab na Ficha, depois de passar pelas cinco abas: 0 de 90 paradas em coisa escondida (no app no ar, 80 de 90). No celular, na Central, nos Guias, com uma pendência aberta por cima da Central e depois de voltar pelo Voltar do app: o meio da tela nunca está `inert`, e o Tab não para em nada escondido. Sem erro no console em nenhuma das rodadas.

## 19/12/2026, parte 99: "Como funciona" nos Ajustes

Ela pediu "põe o Como funciona nos Ajustes". Era o que faltava na crítica de design da parte 97: quem apertava Pular na primeira abertura não tinha como rever os 3 passos.
1. **Onde:** uma linha "Como funciona" no grupo do Sobre o Acervo, em cima dele, com o desenho do documento (o do passo "Prazo com fonte"), a frase "O que o Acervo faz, em 3 telas" e o "›", porque abre outra tela.
2. **Como abre:** os mesmos 3 passos da primeira abertura, por cima do app e na tela inteira (Modal). No computador ficam as duas colunas da capa; numa tela da pilha eles cairiam dentro de uma coluna da navegação, onde as duas colunas não cabem. Entre 800 e 1177 px ficam na mesma coluna de 760 do resto do app.
3. **O que muda nos passos quando abrem dos Ajustes:** a seta do primeiro passo volta pros Ajustes, o "Pular" vira "Fechar", o Esc também fecha, e o último botão diz "Entendi" em vez de "Começar", porque a pessoa já começou. O foco do teclado fica preso nos passos e volta pra linha ao fechar.
4. **Celular:** os passos passaram a somar a área da câmera e da barra do sistema no alto e embaixo. No navegador essa área é zero, e a primeira abertura ficou igual pixel a pixel.
5. **Conferido:** tipos sem erro, 283 testes em UTC e em Belém. A 390, 1000 e 1440 px: abre pela linha, fecha pela seta, pelo Esc e pelo Entendi, sem erro no console. Capa e passos da primeira abertura iguais pixel a pixel aos da main.

## 19/12/2026, parte 100: os desenhos da home saem do quadro branco e os ícones vão pro lado do texto

Três pedidos dela olhando a home a 1440 px, trazidos pelo chat "[Acervo] App": "esse fundo branco so no icone ta terrivel" (o "Tenho direito?"), "alias esses icones.... nao vale ta ao lado esquerdo do texto?" (os cartões de número de "Por que confiar") e "esse icone de fundo branco de novo mas alem disso estou achando este icone largasao sabe?" (o celular da chamada pro app).

1. **O problema.** Na parte 95 o "Tenho direito?" ganhou a faixa `fosco`, mas o desenho das moedas continuou num quadrado `papel` de 168 px. Branco só ali, no meio da faixa cinza, parecia um buraco. Nos cartões de "Escolha o momento", logo acima, é o contrário: o ícone fica num quadro `fosco` dentro do cartão branco.
2. **O que mudou.** As moedas ficam direto no `fosco`, sem quadro. No computador o desenho cresceu (o svg ocupa 128% da coluna de 168 px, sem mudar a altura da faixa); no celular, 104 px, alinhado com o texto.
3. **Chamada pro app** (`BlocoApp`, na home e no início e no fim de cada guia): o celular saiu do quadro `papel` e do lugar. Ele ficava sozinho em cima da frase só pra coluna da esquerda chegar na altura da lista (parte 78), e por isso parecia largado. Agora fica ao lado esquerdo do título, com 76 px (64 no celular). A frase ocupa a largura toda, com o botão logo embaixo, junto do que ele fecha (como no "Tenho direito?"; testei o botão ao lado da frase, mas ele ia pra ponta direita do bloco, o item 2 do checklist). A partir de 900 px a lista vira 3 colunas com divisória, então nenhuma coluna fica mais alta que a outra. A bolinha da lista cai pra 8 px e o vão pra 10, pra os 3 títulos caberem numa linha de 1180 px pra cima; abaixo disso eles quebram, mas os textos continuam começando na mesma altura (subgrid). O bloco caiu de 486 pra 470 px a 1440. Testei antes o celular maior no mesmo lugar (equilibrava as colunas, mas continuava sozinho com vazio do lado) e o celular no título com a lista à direita (a frase ficava solta no meio da coluna).
4. **Cartões de número de "Por que confiar"**: o ícone saiu de cima e foi pro lado esquerdo do número, com 30 px (24 no celular), e a legenda fica embaixo do número; em cartão estreito (menos de 200 px por dentro, de 900 a uns 1050 px de tela) e no celular a legenda volta pra largura toda, pra não quebrar em 3 linhas. Número e legenda começam na mesma altura em todos os cartões da fileira (`align-content:start`; sem isso, o cartão mais baixo esticava e o número descia uns 15 px). O número é o título do cartão, então vale a regra dos ícones de título (05/12/2026). O número passa a crescer com a largura que sobra depois do ícone, de 50 px a 1440 (era 64). Testei o ícone ao lado da legenda: no celular a legenda ficava com 107 px e quebrava em 3 linhas nos 4 cartões.
5. **Conferido:** 38 testes do site, build com 0 erro. Antes (no ar) e depois (site gerado) a 1440 e a 390 px, na home e num guia: o fundo dos quadros passou de rgb(255,255,255) a transparente; medido em 10 larguras de 390 a 1440, na home e no guia: os 3 títulos da lista numa linha de 1180 pra cima (abaixo disso quebram juntos), legenda dos cartões em no máximo 2 linhas de 900 pra cima, número e legenda na mesma altura em cada fileira, nenhum número estoura o cartão, frase sem última linha de 1 ou 2 palavras de 900 pra cima, sem erro no console.

## 19/12/2026, parte 101: o favicon do site e o do app ficam travados como o mesmo arquivo

Pedido dela: "o favicon precisa ser o mesmo no site e app viu?".

1. **Conferido no ar antes de mexer.** O `favicon.svg`, o `apple-touch-icon.png` e o `icone-512.png` são o mesmo arquivo, byte a byte, em acervodocs.com e em app.acervodocs.com, e as duas páginas declaram os mesmos links de ícone. Não havia o que igualar.
2. **Por que a aba pode mostrar diferente.** O desenho mudou hoje (parte 95, tema escuro). O site deixa o navegador guardar o `favicon.svg` por 4 horas (`max-age=14400`, vem da Cloudflare) e o app pede pra conferir sempre (`max-age=0`). Até recarregar, uma aba pode mostrar o desenho antigo.
3. **Trava nova:** `app/src/theme/icones.test.ts` compara os três arquivos do `app/public` com os do `site/public`, e os links de ícone do `app/public/index.html` com os do `site/src/layouts/Base.astro`. O `site/scripts/gerar-marca.mjs` escreve o `favicon.svg` nos dois, mas os PNG só no site; a cópia do app é feita à mão, e o teste falha quando ela fica pra trás. Conferido: passa hoje e falha com um espaço a mais no `favicon.svg` do app.
4. **Fora desta parte:** o `/favicon.ico` não existe em nenhum dos dois (404 no site, a página do app no app). Só pesa em navegador que ignora o link do SVG. O ícone do app instalado (`manifest.webmanifest`) é a letra sem o bloco, de propósito, e não é o favicon.

## 21/12/2026, parte 102: nenhum botão do site leva a seta

Pedido dela, com a foto do "Responder as 6 perguntas": "onde tiver botao com esta seta . pode tirar de TODOS".

1. **Saiu a seta → de todo `.botao` do site:** o par grande do topo e do fecho (início, Tenho direito?, app), "Continuar" e "Ver o resultado" das perguntas, os botões pequenos de cartão (os três de "Por que confiar", "Como a gente confere cada guia", "Ver a planilha no Zenodo", "Ver tudo o que mudou"), o "Ver os guias" do menu, da busca e da 404, o botão do app (`BotaoApp.astro`) e as pílulas azuis de guia nos cartões do Tenho direito? (`.onde`), que têm desenho de botão. O CSS de tamanho da seta dentro do botão saiu junto.
2. **Ficaram, por não serem botão:** a seta de cada linha da lista do /novidades e dos guias de uma novidade, o "Mais antiga" e o "Mais nova" entre novidades, a seta de voltar da trilha, o ↗ do "Onde fazer" (avisa que abre outro site) e a seta pra baixo do "Ir direto aos prazos" no topo do guia (leva pra baixo na própria página). O app não tinha botão com seta; o `›` das listas é o de linha que abre tela, como no iPhone.
3. **Regra nova** no `DESIGN.md` seção 7: botão é só o rótulo. Desfaz a "seta opcional à direita" de 04/12 e o "principal cheio é o único com seta" de 06/12 (parte 79).

## 21/12/2026, parte 103: as 6 perguntas do Tenho direito? de novo, no padrão de pergunta por página

Pedido dela: "o questionario de perguntas esta com design e interatividade ruim". Base: o padrão de pergunta por página do GOV.UK (uma pergunta por vez, a pergunta como título, "Continuar" à esquerda logo embaixo da resposta, "Voltar" no alto, progresso só em texto), o de radios (empilhados, o círculo à esquerda) e o de conferir as respostas ("Change" em cada linha).

O que estava ruim, nas fotos de 1440 e 390 do site no ar:
1. Cartão branco dentro da caixa fosca, e o progresso três vezes (o título, "Pergunta 1 de 6" e 6 pontos numerados que pareciam clicáveis).
2. No computador, um campo de 340 px numa caixa de 1.000 px, com o "Continuar" lá na ponta direita e o vazio no meio.
3. No celular, "Não sei" quebrava em duas linhas dentro do botão.
4. **Erro de teclado:** andar pelas respostas com as setas disparava a troca e pulava de pergunta sozinho.
5. "Voltar" era um bloco lilás embaixo, do lado do "Continuar".

O que ficou:
1. **No computador, duas colunas:** o título "As 6 perguntas" e uma linha de apoio à esquerda ("Na dúvida, responda o mais perto do que é"), a caixa à direita em dois terços. Abaixo de 1000 px, uma coluna só e sem a linha de apoio, pra pergunta subir na tela do celular; a cada pergunta, se a caixa não cabe inteira na tela, ela rola pro alto.
2. **Uma superfície só,** a caixa fosca, sem cartão dentro. No alto, "Voltar" (link) e "Pergunta 2 de 6" em texto, e embaixo deles a linha reta que anda até a pergunta da vez com o ponto azul na ponta (a assinatura da seção 9 do `DESIGN.md`).
3. **Respostas de escolher em linhas largas,** uma embaixo da outra, com a bolinha à esquerda e 60 px de altura. "Continuar" logo embaixo da resposta, à esquerda; a caixa abraça a pergunta (com altura fixa, as curtas ficavam com 140 px de vazio antes do botão).
4. **Tocar numa resposta passa pra próxima só com dedo ou mouse.** Com o teclado, as setas escolhem e o Enter segue.
5. **Pessoas com − e +** dos lados do campo, desenhados com traço reto; **a renda vira "1.200,00"** quando a pessoa sai do campo.
6. **Depois do resultado, a caixa vira "Suas respostas":** cada uma com "Mudar", mais a renda por pessoa, que é o número que as leis comparam. "Mudar" abre só aquela pergunta e volta direto pro resultado. Sem "Começar de novo": o cofre ficaria com as respostas de antes, e o "Mudar" de cada linha já cobre.
7. **Contratos mantidos:** `#perguntas`, `#resultado`, `#res-lista`, o evento `tenho-direito:resultado` (o cofre), `window.tenhoDireito.mostrar` e as 6 perguntas em lista quando não há script.
8. **O vídeo da entrega do hackathon (18/12) mostra o desenho antigo** das perguntas. A conta e o resultado são os mesmos.

## 21/12/2026, parte 104: o topo dos Prazos e de Todos os guias com a busca e os assuntos numa faixa
Pedido dela, com a foto do topo dos Prazos a 1440: "o topo desta pagina como esta alocado cada elemento nao parece agradavel, harmonico e nem parece seguir as boas praticas de diagramaçao e UX". Hoje o campo de filtro parava em 744 px, os atalhos quebravam a linha cada um num ponto e a tabela ia de 184 a 1256: três bordas diferentes. Três arranjos em protótipo (1, tudo na mesma borda; 2, busca e assuntos numa faixa; 3, assuntos numa coluna ao lado da tabela); ela escolheu o **2**, com um ajuste: "deixa o consumo em tamanho normal no celular" (no protótipo o último atalho ia sozinho na linha toda).
1. **`site/src/components/FaixaFiltro.astro`**, o mesmo nos Prazos e em Todos os guias: faixa `fosco` raio 20 (16 no celular), padding 20 (12 no celular), 36 px abaixo do texto de abertura. Dentro, o campo com a lupa à mão (`traco24`, a lupa da barra do guia) na largura toda, 56 px de altura, e os atalhos embaixo. A dica do campo de Todos os guias encurtou pra "Filtrar: pensão, multa...": com a lupa, "documento" ficava cortado no celular. O id `filtro` e a classe `ir` continuam, os scripts das duas páginas não mudaram.
2. **Atalhos em grade de colunas iguais**, todas as linhas da mesma altura: a partir de 1120 px, uma linha só, cada botão do tamanho do nome mais uma parte igual da sobra; de 641 a 1119, colunas de pelo menos 208 px (2 a 4 por linha); até 640, 2 colunas. **O último nunca estica sozinho:** fica do tamanho dos outros.
3. **Nome longo quebra dentro do botão, nunca vaza:** "Documentos e golpe 47" pede 176 px e a coluna do celular tem de 147 a 172 px entre 360 e 410. O nome vai pra 2 linhas ("Documentos / e golpe", com o "e" preso à palavra seguinte) e a linha da grade inteira acompanha a altura. Letra abaixo de 13 px foi descartada. No computador, se um dia os 7 não couberem numa linha (os números crescem com guias novos), quebra o nome mais longo em vez de mandar um botão pra linha de baixo.
4. **Sem espaço solto entre o nome e o número:** o build troca o espaço por `&nbsp;`, que no flex vira um item a mais e comia 8 px de cada botão ("Trabalho e renda" quebrava em 390 px com folga). O espaço fica escondido dentro do número, pro leitor de tela ler "Trabalho e renda 129".
5. **O aviso dos Prazos perdeu a caixa:** virou uma linha com o ícone, logo abaixo da abertura. Duas caixas `fosco` seguidas pesavam, e a faixa da busca é a que importa ali.
6. **Conferido** nas 13 larguras (360, 375, 390, 402, 414, 430, 640, 768, 1024, 1119, 1120, 1280 e 1440), nas duas páginas: faixa e tabela na mesma borda, nenhum rótulo vazando, o último atalho do tamanho dos outros, filtro achando, atalho levando ao assunto, estouro 0, sem erro de script; sem script, o campo e os 7 atalhos continuam.

## 21/12/2026, parte 105: o Tenho direito? conta quantas vezes o resultado apareceu
Pedido dela: "conta o resultado visto no tenho direito". Até aqui só a abertura da página era contada (22 de 18 a 20/12), e não dava pra saber se alguém chegava ao fim das 6 perguntas. A tabela nova e a frase nova na privacidade esperavam o ok dela, que veio nesse pedido.
1. **Quando o resultado aparece**, a página manda um POST vazio pra `/api/tenho-direito/visto` (`functions/api/tenho-direito/visto.js`). Uma vez por abertura da página: "Mudar" e "Ver o resultado" de novo não somam. Sem cookie, sem `sessionStorage`: recarregar a página e refazer conta de novo, e isso é aceito pra não criar identificador.
2. **O que conta** é decidido por `resultadoVisto()` em `src/lib/contagem.mjs`: só POST, só do próprio site (`Sec-Fetch-Site: same-origin`; navegador sem esse cabeçalho, pela `Origin`) e só gente (a mesma lista de robôs das visitas, então navegador sem tela, como o dos testes, não entra). A rota responde 204 sempre e nunca lê o corpo do pedido.
3. **O que fica guardado:** tabela nova `eventos` (dia, evento, n) no mesmo banco das visitas (`acervo-visitas`, e `acervo-visitas-previa` na prévia), criada por `scripts/visitas.sql`. O evento é o nome fixo `tenho-direito:resultado`. Nem as respostas, nem o sim, talvez ou não de cada benefício, nem IP, aparelho ou hora. Contar o resultado por benefício seria derivar das respostas e precisa de outro ok dela.
4. **Privacidade e FAQ:** a política dizia "Nada é enviado" nas perguntas e a pergunta do FAQ (versão sem cofre) também. As duas agora dizem que as respostas não saem do aparelho e que a página avisa o servidor, com um aviso vazio, quando o resultado aparece. A política diz que o servidor lê o tipo do navegador só pra separar gente de robô e guarda um número por dia, igual às visitas. Não promete que nada da pessoa chega ao servidor, porque o pedido sempre chega com o tipo do navegador. Data da política: 21/12/2026.
5. **Leitura:** `node scripts/visitas.mjs` ganhou o bloco "Tenho direito?", com aberturas da página, resultados vistos e a parte, por dia. A contagem começa em 21/12/2026.

## 21/12/2026, parte 106: link do Tenho direito? que abre com as respostas de exemplo
Pedido dela, pro júri do grant da Terminal 3, que não lê português. `/tenho-direito?exemplo` preenche as 6 respostas do README do repositório `tenho-direito` (renda R$ 800, 4 pessoas, 34 anos, sem deficiência, no CadÚnico, sem BPC na casa) e mostra o resultado, com o aviso "Respostas de exemplo". O resultado de exemplo **não soma** no "Resultado visto" da parte 105; o primeiro "Mudar" tira o aviso e, daí em diante, a abertura conta como qualquer outra. Sem o `?exemplo`, a página é a mesma. PR 153.

## 21/12/2026, parte 107: a chamada do Tenho direito? nos guias dos benefícios
Pedido dela ("Pode colocar"). O bloco da home (`ChamadaDireito`, com `noGuia`) entra no molde `GuiaPagina.astro`, logo depois de "Com pressa? Pule pra cá", só nos guias da lista `COM_DIREITO`: Bolsa Família, BPC, Cadastro Único e corte de energia (não existe guia só da Tarifa Social; ela aparece no de corte de energia). O texto de nenhum guia mudou. **Pro agente dos guias:** ao criar um guia sobre um desses benefícios, ou trocar o slug de um deles, atualizar a lista `COM_DIREITO`. Pra medir: as aberturas do /tenho-direito e os resultados vistos (parte 105) a partir de 21/12/2026.

## 21/12/2026, parte 108: revisão de design do site inteiro com as skills de crítica
Pedido dela: "melhore mais o design agora com as novas skills o acervo inteiro". Duas auditorias sem janela, a 360, 390, 1000 e 1440 px, com as skills `critique-screen`, `responsive-audit`, `accessibility-audit` e `design-form`, filtradas pelas regras dela. Relatórios na pasta de notas do chat "[Acervo] App" (`design-site1.md` e `design-site2.md`). Refinamento dentro da identidade, sem cor, fonte ou desenho novo.

1. **Último item que esticava na linha toda:** o 5º cartão do resultado e das regras do Tenho direito? (952 px contra 466), o último documento de "O que vão te pedir" e o cartão de prazo que sobra entre 641 e 1100 px. Agora ficam do tamanho dos outros.
2. **Ícone à esquerda do título:** nos cartões das regras do Tenho direito? (o desenho de 32 px direto no fosco, sem o quadrado branco), no número do passo no celular (antes numa linha só dele, 54 px por passo: o guia da pensão caiu de 33.184 pra 31.173 px a 390), nas moedas do "Tenho direito?" da home, nas promessas de "Por que confiar" e no cabeçalho da categoria.
3. **Seta que saiu:** "Ir direto aos prazos" é `.botao`, então perde a seta pra baixo que a parte 102 tinha deixado (regra dela: nenhum botão leva seta). Ficam o ↗ do "Onde fazer" e as setas das linhas de "Com pressa?".
4. **Palavra sozinha em texto montado por script:** motivos, nome e resumo do resultado do Tenho direito? e resultados da busca ganham a mesma cola do build. O resumo só cita o que não deu zero ("3 benefícios dizem sim e 2 dizem não").
5. **Toque de 44 px no celular:** cabeçalho, atalhos da home, trilha, rodapé, títulos dos Prazos, Voltar e Mudar das perguntas, "A regra e a lei", "O que mudou" e o fechar da busca, que vira "Fechar" no toque e "Esc" no teclado.
6. **Formulário:** o erro das perguntas fica ligado ao campo (borda âmbar, `aria-invalid`, `aria-describedby`, foco no campo); tocar em "R$" ou "pessoas" abre o teclado; placeholders em `fraco`; a busca anuncia o item das setas ao leitor de tela.
7. **Limpeza:** barra "Neste guia" sem vidro e sem repetir o cabeçalho antes de grudar; datas em tabular; "Leve" em Rubik 600; linha do rodapé dentro da grade; linhas que não separavam dado (debaixo do grupo em /guias e no fim do guia) saíram; texto de exemplo da busca encurtado pra caber ("Ex.: multa, pensão, RG").
8. **/app:** o tipo do documento no cartão de exemplo saiu da caixa alta espaçada e os botões de exemplo ganharam o desenho do app (no-claro e fosco, sem contorno).
9. **Ficou de fora, de propósito:** o título de 72 px do Tenho direito? (segue o topo da /app, agora registrado no `DESIGN.md`), a linha de apoio das perguntas que some no celular (parte 103) e a linha acima do exemplo do SUS na home. **Pra ela decidir:** o código do cofre do Tenho direito? entra sozinho no 6º número; a regra dela diz que o teclado nunca avança sozinho.

## 21/12/2026, parte 109: revisão de design do app com as skills de crítica
Mesmo pedido da parte 108, agora no app (app.acervodocs.com). Auditoria sem janela a 360, 390, 1000 e 1440 (relatório `design-app.md` na pasta de notas do chat "[Acervo] App"): 25 achados. Entraram 19; 6 esperam a palavra dela.

1. **Uma seta de voltar só:** as telas de dentro usavam a seta da biblioteca, de 30 px e falada "Go back". Agora todas usam a seta desenhada à mão da primeira entrada, 26 px num toque de 44, falada "Voltar" (`BotaoVoltar.tsx`), também no topo dos painéis do computador.
2. **Grade do +:** dois cartões por fileira em qualquer largura (a 360 virava uma coluna e a tela ia de 680 pra 1.166 px) e o desenho à esquerda do nome.
3. **"sem prazo" só no passo sem prazo;** o passo com prazo da lei que não conta em dias diz "sem data".
4. **Palavra sozinha:** 205 casos nos 40 guias a 360 caíram pra 0; o hífen de "salário-maternidade" não quebra.
5. **Toque de 44 px** em "Marcar feito", "Fazer cópia agora", tipos de documento, Hoje, Ontem, Dia, Mês, Ano, "Tirar a data" e "Como funciona"; a pílula continua do mesmo tamanho (`BotaoPequeno.tsx`).
6. **Foco:** campo, opção e interruptor ganharam o anel da marca; as ações da pendência, o Salvar da Ficha e o "Tentar de novo" viraram botão pro leitor de tela.
7. **Uma borda só, 24 px,** em Guias, Documentos, O que aconteceu? e guia. No computador, campo até 480 px e botão à esquerda com pelo menos 280, em vez de 712 a 724 px.
8. **Validade do documento** com os mesmos três campos do Marcar evento, no navegador. Salvar com algo faltando escreve o aviso em cima do botão, nunca em janela do navegador (vale também pro "Qual documento é?", que abria janela).
9. **Ficha no navegador:** some a linha da tela de bloqueio, que o navegador não tem; a frase de abertura sai do âmbar e não fala mais do interruptor.
10. **Limpeza:** tela vazia e busca sem resultado num eixo só, à esquerda; títulos sem ponto; fonte da lei de 11,5 pra 12,5 px; título da Central na altura das outras abas.
11. **Pra ela decidir:** o passo feito a 60% (cinco textos abaixo do contraste mínimo), a borda clara dos campos (1,27:1), o "Começar" em pílula, a seta pra fora do "Sobre o Acervo", o zero na barra lateral e o layout entre 800 e 1177 px (hoje uma coluna de celular no meio, parte 93).

## 21/12/2026, parte 110: ajustes depois de conferir as partes 108 e 109 no ar
1. **Barra "Neste guia" sem pulo:** solta, "Neste guia" começa na borda do texto; quando gruda, o símbolo entra e empurra a seção uns 45 px. Em vez de pular, a seção desliza até o lugar novo em 0,2 s (GSAP, o tempo de abrir e fechar do DESIGN.md) e o símbolo acende depois que ela passou; com movimento reduzido só troca. Linha nova na tabela "Onde anima hoje" do DESIGN.md. A barra já sai solta no HTML, então nada pula antes do script rodar (`GuiaPagina.astro`, `scripts/guia.ts`).
2. **Grade do + no celular:** abaixo de 400 px, desenho de 28, vão de 6 e nome de 13 px; abaixo de 375, o cartão perde 2 px de respiro de cada lado. Folga do nome mais longo que cabe numa linha: 4 px a 360, 8 a 375, 15 a 390 (antes 2 px a 375 e a 390). "Recebi uma multa" quebra em "Recebi / uma multa" abaixo de 390.
3. **Aviso do Salvar:** mexer na data depois do aviso de validade tira o aviso, e o erro do campo volta a aparecer só com os três campos cheios.

## 21/12/2026, parte 111: 23 recomendações da revisão de design aplicadas ("Aplica todas")
Ela respondeu "Aplica todas" à lista de 26 itens das partes 108 a 110. Entraram 23. O grão nos ícones, o "Lemos a fonte" à mão e o "Ver o resultado guardado" só pra quem guardou ficaram pra depois (Decisões abertas, item 4). PRs lavinialencar/acervo#159 a #164, no ar em 21/12/2026.
1. **Uma pergunta por vez no app:** Novo documento (tipo, validade, arquivo, nome, observação) e Ficha (7 campos, cada um com Pular) seguem o ritmo do Marcar evento. Nada avança sozinho e nada é gravado antes do Salvar da última pergunta. Documento já salvo abre a lista das respostas, e cada resposta se muda sozinha (#164).
2. **Cofre do Tenho direito?:** o código não envia mais sozinho no 6º número; quem envia é o botão "Abrir" (#162).
3. **Setas fora:** da pílula "Onde fazer" do passo, que ganhou 44 px de altura, e do "Com pressa? Pule pra cá", onde o título virou azul-escuro sublinhado (#162); do "Sobre o Acervo" nos Ajustes, que continua sendo link pro leitor de tela (#160).
4. **Linhas fora:** acima do exemplo do SUS no início e acima do fecho do /app e do /tenho-direito, que ficou com 120 px de vão no computador e 96 no celular. Os fios até os avisos ficam (#162).
5. **Contraste no app:** o passo feito perdeu a transparência de 60%, e o texto mais fraco foi de 2,5:1 pra 5,3:1 (#160). O contorno de campo e de chip passou de `linha` (1,27:1) pra `fraco-mais` (4,1:1) (#159).
6. **Detalhes do app:** "Começar" com raio 12, como os outros botões; o zero sai da barra lateral, no número e no nome falado; na Central vazia, "Marcar o que aconteceu" abre a folha do "O que aconteceu?" (#160).
7. **Barra lateral a partir de 800 px:** entre 800 e 1177 ela tem 232 px, sem arrastar, e ao lado fica uma pilha só, numa coluna de até 760. Os dois painéis continuam em 1178. As linhas da barra têm 44 px de toque (#163).
8. **Ícone do tema na lista de Guias do app**, gerado do desenho do site, com a tremida e ainda sem o grão (#163).
9. **Site:** idade e duração da pensão por morte em tabela (passos 20 e 21); busca do cabeçalho com até 8 guias e a linha "Ver os N guias"; Prazos no celular com todo assunto fechado e a contagem ao lado (a página foi de 16.309 pra 2.959 px a 390); "Veja também" com ícone; flor do início com 140 px no celular; busca e atalhos do início até a borda do parágrafo; perguntas frequentes em Rubik 600; resultado do Tenho direito? com os "sim" primeiro (#161, #162).

Conferido no ar: site a 360, 390, 1000, 1181 e 1440, app a 390, 800, 1000, 1177, 1178 e 1440, sem rolagem lateral nas 120 páginas do site. iOS e Android só passaram no typecheck.

## 21/12/2026, parte 112: preço novo da sincronização ("deixe o anual por 97 e a mensalidade 9,97")
1. **Mensal R$ 9,97 e anual R$ 97.** O vitalício continua R$ 197. Antes: R$ 12,97 e R$ 99,90 (parte 19).
2. **Conta:** 12 meses no mensal dão R$ 119,64, e quem assina o ano economiza uns 19% (eram 36%). O vitalício segue perto de 2 anos do anual.
3. **Taxa:** pela Hotmart (9,9% + R$ 2,49), o mensal perde R$ 3,48 (35%, eram 29%) e sobram R$ 6,49; o anual perde R$ 12,09 (12,5%). Nas lojas, 15%: R$ 1,50 e R$ 14,55.
4. **Onde mudou:** /app (pergunta "Quanto custa?" e cartão da sincronização), /privacidade, `docs/loja/` (descrição das lojas, código de acesso e lançamento). No app, o preço vem da loja; nenhum produto foi criado na Hotmart nem nas lojas ainda, então não há preço a trocar lá.

## 21/12/2026, parte 113: o Acervo vira o arquivo da vida, de pessoas e pets
Decisão dela: tudo da vida burocrática da pessoa e do pet num lugar só, digital, pra acabar com o papel. "A pessoa não se preocupa com mais nada, a não ser abrir o acervo e ter tudo lá." Ela mandou fazer todos os caminhos.
1. **Pet como membro da família:** documentos (RG Animal do SinPatinhas, carteira de vacina, plano de saúde) e QR code pra coleira. O modelo de dados já tem o perfil "pet" desde 18/11; falta a tela.
2. **Ficha de saúde por pessoa e por pet**, além da ficha de emergência: alergias, condições, implantes com os dados que o profissional pede, cirurgias com data, remédios em uso e os que já foram tomados, com o que funcionou. Uma linha do tempo da saúde, sem consultas, que vai pro médico em um toque. Hoje a ficha de emergência é uma só por aparelho; vai precisar ser uma por perfil.
3. **Carteira de vacina** pra pessoa e pet, mesmo com app parecido no mercado: o que eles fazem bem vira referência de tela, no estilo do Acervo.
4. **Papel da casa:** contas pagas mês a mês com a data do pagamento, notas fiscais e contratos com aviso de vencimento.
5. **Importar muitos arquivos de uma vez,** com o Acervo separando cada um e a pessoa confirmando. Retoma os redutores de atrito de 05/10 (OCR com tela de confirmação, QR, boleto e nota).
6. **Descobrir o que a pessoa nem sabe** com o que é aberto na internet: quantas multas levou no ano, processos, pendências na Receita.
7. **Guia pra cada tema no site,** que ensina e traz gente pela busca do Google.

Continuam valendo duas regras de 05/10: dado de saúde fica no aparelho, e o Acervo não vira controle financeiro (a conta paga é comprovante guardado, sem total de gastos). Remédio e saúde entram como registro da pessoa, nunca como conselho. A "largura fechada em 17 áreas" se abre por decisão dela. Próximo passo: pesquisa de concorrentes e de dados abertos, depois um painel numerado de telas pra ela escolher, e só então a construção por fases.

## 21/12/2026, parte 114: só o Acervo e o gov.br, e o que o Acervo nunca faz
Decisões dela depois das primeiras pesquisas da parte 113.
1. **Só o Acervo e o gov.br.** A pessoa não precisa de um app pra cada coisa (CNH, título, vacina). Os outros apps servem pra baixar ou cadastrar uma vez e sair, e o resultado fica guardado no Acervo. Como cada documento chega até aqui está sendo pesquisado.
2. **O QR da coleira é o do governo.** O RG Animal do SinPatinhas já traz um QR com o telefone que o tutor autoriza. O Acervo guarda a carteirinha e não cria QR próprio.
3. **Nunca cobrar por pet nem por pessoa a mais.** O app é grátis, e a sincronização é cobrada por casa, não por perfil.
4. **Nenhum lembrete depois da morte.** Pet ou pessoa marcado como falecido para de gerar aviso de vacina, de prazo e de documento.
5. **Aviso de campanha de vacinação** do governo, pra gente e pra pet, pelo estado da pessoa, sem mandar dado dela pra fora.
6. **A ficha de saúde é o prontuário que a própria pessoa alimenta:** alergia a remédio, remédios que já tomou (com destaque pros de uso contínuo ou de efeito mais forte) e diagnóstico novo com a data em que o médico deu. Ela encaminha pro médico que quiser.
7. **Reclamação de concorrente vira regra.** Toda pesquisa de concorrente lê as avaliações ruins e transforma o que acha em "o que o Acervo nunca faz".

## 21/12/2026, parte 115: três guias de começo de ano, calendário de 2027 ("já sobe guias que é voltado para o início de ano, calendário de 2027")

Pedido dela de 21/12, passado pela sessão do app ao agente do site. Pacote no formato "calendário do ano seguinte" do caderno do agente, com o "pis 2027" em 1º lugar no Google desde dezembro como prova do formato.
1. **Pauta pela procura:** autocompletar do Google Brasil em 21/12 (`docs/seo/dados/autocompletar.py`). Feriados 2027 teve 300 sugestões únicas, lista de material escolar 218, salário mínimo 2027 209, mei 2027 199, imposto de renda 2027 192, pis 2027 165, reforma tributária 2027 150, simples nacional 2027 147, bolsa família 2027 140, calendário inss 2027 30 (semente longa). Ipva 2027 (244) fica fora: é regra de cada estado. Salário mínimo 2027 espera o decreto (o valor só saiu na imprensa até 21/12); Bolsa Família 2027 não tinha calendário publicado; MEI e Simples 2027 ficam pro item 13 da fila.
2. **`feriados-nacionais-2027`:** as 9 datas fixas das Leis 662/1949, 6.802/1980 e 14.759/2023 com o dia da semana (3 no sábado), Paixão pela Lei 9.093/1995, Carnaval e Corpus Christi pelo calendário de 2027 do CNJ (Portaria SG 81/2025, que vale pras unidades do CNJ), a lista federal de 2026 do Ministério da Gestão, feriado do estado e da cidade, Justiça Federal (Lei 5.010/1966, art. 62) e feriado trabalhado (Lei 605/1949, arts. 6º, 8º e 9º). A portaria federal de 2027 não achamos até 21/12: pendência pra 28 a 31/12.
3. **`calendario-inss-2027-pagamento`:** a tabela de 2027 publicada pelo INSS em 08/12/2026 (PDF "Corrigido"), uma tabela por final até um salário mínimo e uma por par de finais acima, do benefício de dezembro de 2026 ao de dezembro de 2027, mais a visão de janeiro. As 195 datas foram passadas por script e conferidas pelo segundo leitor contra o PDF e a imagem da notícia. O ano de cada data é deduzido da coluna do mês, e o guia diz isso. Reajuste pela Lei 8.213/1991 (arts. 33 e 41-A), sem percentual: índice e decreto do mínimo não achamos até 21/12.
4. **`lista-de-material-escolar-e-matricula`:** Lei 9.870/1999 (uso coletivo no § 7º do art. 1º, 45 dias do art. 2º, reajuste anual, renovação, atraso no art. 6º) e Lei 8.907/1994 (uniforme por 5 anos), com a orientação do Procon-SP dita como orientação. Sem lista de item por série e sem regra da escola pública (fica em "não verificado").
5. **Tabela no passo do site:** `PassoSite` ganhou o campo `tabela`, o mesmo desenho que já vinha dos guias do app (`TabelaPasso`), pra passo sem `de`. Nenhum componente novo.
6. **Régua:** segundo leitor até zero divergência nos três (feriados em 4 rodadas, INSS em 3, material em 4), auditor aprovado na volta 2 (notas finais 8 a 9). Links de chegada: feriados em férias, falta justificada e escala 6x1; INSS em aposentadoria, prova de vida e 13º; material em compra e defeito, Juizado e cancelar plano. Três novidades do dia. Pesquisas em `docs/pesquisa/guia-feriados-2027.md`, `guia-calendario-inss-2027.md` e `guia-lista-de-material-escolar.md`. Site com 66 guias.

## 21/12/2026, parte 116: dois tamanhos de sincronização ("4 pessoas e 6 aparelhos [...] pode ser 10 pessoas e 15 aparelhos")
Resposta dela à pergunta 1 da seção 8 do mapa do arquivo da vida: o que cabe numa casa.
1. **Até 4 pessoas, em 6 aparelhos:** R$ 9,97 por mês, R$ 97 por ano ou R$ 197 uma vez. Os 6 aparelhos já eram a regra do código de acesso (parte 25).
2. **Até 10 pessoas, em 15 aparelhos:** R$ 14,97 por mês, R$ 147 por ano ou R$ 297 uma vez. É pra quem "quer mais": passa pro tamanho de cima.
3. **Perfil não conta.** Pessoa e pet cadastrados continuam sem limite e de graça (parte 114, item 3). O tamanho mede quem usa a sincronização.
4. **O servidor conta aparelho, não pessoa.** O Acervo não tem conta nem login, então o limite que dá pra conferir é o de aparelhos pareados. As pessoas são o jeito de explicar o tamanho.
5. **Conta:** no tamanho maior, 12 meses no mensal dão R$ 179,64, e o anual economiza uns 18% (19% no menor). O vitalício fica perto de 2 anos do anual nos dois. O maior custa 50% a mais e leva 2,5 vezes as pessoas e os aparelhos.
6. **Taxa no tamanho maior:** nas lojas, 15%, R$ 2,25, R$ 22,05 e R$ 44,55. Pela Hotmart (9,9% + R$ 2,49), R$ 3,97 (26,5%), R$ 17,04 (11,6%) e R$ 31,89 (10,7%).
7. **Referência:** a casa brasileira tem 2,79 moradores em média (Censo 2022, IBGE), e o tamanho de 4 cobre a maioria com folga. O 1Password Families inclui 5 membros.
8. **Nunca cobrar o que era grátis** ("Eu odeio isso com todas as minhas forças. Então jamais isso vai acontecer"). O que é grátis hoje (o app inteiro no aparelho, perfis, guias, cópia exportada) fica grátis pra sempre.
9. **Onde mudou:** /app (pergunta "Quanto custa?" e cartão da sincronização), /privacidade e `docs/loja/` (descrição das lojas, lançamento e código de acesso). O limite de aparelhos no servidor e a oferta com os dois tamanhos no app entram junto com a compra, que ainda não abriu. Nenhum produto foi criado na Hotmart, no RevenueCat nem nas lojas.

## 21/12/2026, parte 117: MEI e Simples Nacional em 2027 ("já era pra ter criado")

Pedido dela de 21/12, passado pela sessão do app ao agente do site, junto com a reforma tributária e o IPVA de 2027 (outra sessão do agente). Rodada extra, fora da cota de 3 guias por semana.
1. **Pauta pela procura:** autocompletar de 21/12 (parte 115): mei 2027 com 199 sugestões únicas e simples nacional 2027 com 147, mais 418 frases medidas nesta rodada. As que o guia responde: "limite mei 2027 foi aprovado", "limite mei 2027 mensal", "limite mei caminhoneiro 2027", "reenquadramento mei 2027", "das mei 2027 valor", "mei 2027 o que muda", "simples nacional vai acabar em 2027", "teto do simples nacional 2027" e "prazo opção simples nacional 2027". "Mei em 2027 vai ser obrigado a emitir nota fiscal" ficou fora: não achamos norma que diga isso.
2. **`mei-e-simples-nacional-2027-o-que-muda`:** a LC 238/2026 (limite de R$ 110 mil em 2027 e R$ 140 mil em 2028, até 2 empregados, perdão das dívidas de INSS do MEI vencidas até 13/10/2026 com a condição de 6 meses, aumento amarrado ao Orçamento de 2027 a 2029), a LC 214/2025 com a redação da LC 227/2026 (CBS e IBS no DAS, valores fixos do Anexo VII pro MEI em 2027 e 2028, regime regular escolhido em março ou setembro, entrada no Simples em setembro, crédito de quem compra, nanoempreendedor), a LC 123/2006 (regra de 2026, MEI caminhoneiro, teto de R$ 4,8 milhões) e a Lei 8.212/1991 (INSS do MEI). Do lado do órgão: as notícias da Receita de 29/09 (prazos de 2027), 16/11 (perdão automático, DAS de janeiro a junho de 2027 em dia) e 24/11 (regime de caixa, Defis) e a do Portal do Simples de 18/12 (volta ao MEI em janeiro), o Roteiro da reforma no Simples, o Perguntas e Respostas do MEI e o Manual do PGMEI.
3. **Sem o valor do DAS de 2027:** a parte do INSS segue o salário mínimo, e o decreto de 2027 não achamos até 21/12. O guia traz as partes fixas (ICMS, ISS, CBS e IBS) e não soma nada. Sem calculadora: as datas do ano são fixas.
4. **Fora do guia:** o salário mínimo de 2027 (só imprensa até 21/12, guia próprio espera o decreto) e o Bolsa Família de 2027 (calendário não publicado pelo MDS nem pela Caixa até 21/12). Os dois ficam na fila com a data da conferência.
5. **Régua:** segundo leitor em 6 rodadas até zero divergência (achou atribuição errada ao Comitê Gestor, passos de lei cuja URL mostra a regra de 2026, nanoempreendedor menor que a lei, o "decreto não saiu" dito como fato, e regra geral sem a exceção da empresa nova e do excesso sobre R$ 3,6 milhões; tudo corrigido), auditor aprovado na volta 2 (8, 8, 8, 9, 8; a volta 1 pegou clareza, termo técnico sem explicação), humanizer e linha órfã zero em 6 larguras. Links de chegada na declaração anual do MEI, no guia do autônomo (link na FAQ do limite de 2027) e no de imposto de renda. O link `[trecho](/guias/slug)` só vira link na FAQ e nos cuidados: no texto do passo ele sai cru, e a trava não pega (pego na checagem de linha órfã, antes do PR). Novidade do dia. Pesquisa em `docs/pesquisa/guia-mei-e-simples-2027.md`. Site com 67 guias.

## 21/12/2026, parte 118: reforma tributária, IPVA 2027 nos 27 estados e o imposto de renda reconferido ("esses guias de início do ano tem que subir")

Pedido dela de 21/12, passado pela sessão do app a uma rodada do agente do site em paralelo com a da parte 117 (MEI e Simples). A parte 115 tinha deixado o IPVA de fora por ser regra de cada estado; ela pediu o IPVA nacional com os 27 estados, e essa ordem vence a regra só pra ele.
1. **Pauta pela procura:** autocompletar de 21/12: ipva 2027 com 244 sugestões (as de cima: estado, calendário, desconto, parcelado, "já saiu"), reforma tributária 2027 com 150 ("adiada", "o que muda", "stf", "pix", "cesta básica"), imposto de renda 2027 com 192.
2. **`reforma-tributaria-2027-o-que-muda`:** CBS no lugar do PIS e da Cofins e IPI a zero com exceções (ADCT, art. 126, na redação da EC 143/2026), Imposto Seletivo pela Lei 15.588/2026 (2 de fevereiro), o acordo homologado pelo ministro Dias Toffoli em 21/12/2026 que leva a cobrança pra 1º de março de 2027 (notícia da AGU; a decisão vale desde já e ainda vai a referendo do Plenário; a página do STF não abriu), CBS de 10,4% (Agência Senado, PRS 76/2026), IBS de 0,1% (ADCT, art. 127), valor do tributo na nota, Cesta Básica e remédios (LC 214/2025, arts. 125, 128 a 130, 133, 146 e 147), devolução às famílias do CadÚnico (arts. 113, 116, 118 e 123), salário e Pix fora (arts. 4º e 6º) e a transição até 2033. Sem previsão de preço. Os artigos da LC 214 depois do 255 não chegam pela página do Planalto: nesses pontos o guia segue a cartilha da Receita de 16/12/2026 e diz isso. MEI e Simples ficam com o guia da parte 116; o link entre os dois entra depois que os dois PRs forem juntados.
3. **`ipva-2027-calendario-por-estado`:** parte nacional pela Constituição (arts. 155, III e § 6º, com a alínea "e" da EC 137/2025, e 158, III), pelo CTB (arts. 131, § 2º, 134 e 230, V) e pela Súmula 585 do STJ, dita como entendimento do tribunal. Um passo por estado, agrupado por região, com a página do IPVA em "onde" e o ato ou a notícia lida em "fonte", mais uma tabela-resumo de 27 linhas. Em 21/12: 16 publicaram, 2 em parte (PA e RN, o ato saiu e não achamos as datas), 7 sem calendário nem desconto achado (AL, AM, MT, PE, RO, RR, TO) e 2 com a página oficial do calendário fechada pra nós (MA, RJ). Ceará e Alagoas abriram na segunda leitura, montando a cadeia do certificado que o servidor não manda. Número que só aparece em site de terceiro ficou de fora. Cada estado aberto virou item de "não verificado" e pendência do agente.
4. **`imposto-de-renda-quem-precisa-declarar`:** a Lei 15.270/2025 foi reaberta no Planalto e na cópia local (faixas de R$ 5.000,00 e R$ 7.350,00, R$ 60.000,00 e R$ 88.200,00, R$ 600.000,00) e bate com o guia. A instrução normativa da declaração de 2027 ainda não saiu: as três menções passaram de "até 14/12/2026" pra "até 21/12/2026", no site e nos dados do app.
5. **Links de chegada:** a reforma entra no "Veja também" do Cadastro Único, do Bolsa Família, da compra com defeito e do golpe do Pix; o IPVA, no da transferência de veículo, da multa e da CNH vencida.
6. **Novidades do dia:** os dois guias novos. Total: 69 guias, contando o da parte 117.
7. **Régua:** o segundo leitor rodou 12 voltas até zero divergência (a primeira com quatro leitores: reforma e três regiões do IPVA; as outras só sobre o que mudou). Os tipos que mais voltaram: fato de outro documento dentro do passo (resolvido com um passo por fonte, como em Goiás, Mato Grosso do Sul, Rio Grande do Sul e na EC 132 e 143), decisão de tribunal dita como condicional ou como lei, e generalização no resumo, no FAQ, no cuidado e na novidade. O auditor rodou 5 voltas, além do teto de 2 da seção 10 do manual: médias de 6,5 a 8,4 na reforma, 7,0 a 8,2 no IPVA e 7,0 a 8,2 nas novidades, com a clareza parada em 7,5 nas três (Comitê Gestor do IBS, ADI, CMED, UPF) e o resto em 8 ou mais. Pela régua, publicar fica com a decisão de quem junta. FAQ que repetia passo saiu dos dois guias (manual, seção 3, item 4).
8. **Link no texto do passo não vira link:** `src/lib/links.ts` só monta `[trecho](/guias/slug)` em pergunta e cuidado; no passo, a marcação saía crua na página e no dado estruturado, e a trava não pega. Os links do Cadastro Único e do golpe do Pix, que estavam em passos da reforma, foram pra um cuidado; o da transferência saiu do passo do IPVA, que já tem a transferência nos `relacionados`. A varredura do dist depois disso deu zero marcação crua nos 69 guias.
9. **Merge com o main (PR #177 do MEI e parte 116):** a reforma e o guia do MEI e do Simples se linkam (cuidado da reforma, FAQ e `relacionados` do MEI). O primeiro merge resolveu o conflito de `novidades.ts` por concatenação e juntou a novidade do MEI dentro da do IPVA, com chaves duplicadas; a trava e os testes passaram e o auditor pegou. Consertado: a lista ficou igual à do main mais as duas novidades deste PR.
10. **Antes de juntar (22/12, sessão do app):** o referendo andou depois do PR. Em 21/12, à noite, o ministro Flávio Dino pediu destaque, e o julgamento foi pro Plenário presencial, sem data; segundo o Migalhas, o destaque não suspende a decisão de Toffoli. A reforma ganhou um passo com isso (fonte: Migalhas, consultado em 22/12), e o resumo, o FAQ, a novidade e o "não verificado" dizem "julgamento presencial, ainda sem data" no lugar de "ainda vai a referendo". As siglas que seguravam a clareza ganharam explicação na primeira vez que aparecem: ADI (ação direta de inconstitucionalidade), Comitê Gestor do IBS (órgão de estados e municípios que vai administrar o IBS), CMED (regula o preço dos remédios), fantasy sport e UPF do Rio Grande do Sul. Os artigos de Goiás ficam só pelo número, como na instrução normativa. Com isso a sessão do app decidiu publicar sem nova volta do auditor, que já passava do teto. Os dois guias e as duas novidades saem com data de 22/12. O diploma digital entrou no "Veja também" de "Perdi meus documentos" e saiu do aviso de menos de 3 links de chegada.

## 21/12/2026, parte 119: a família que a pessoa monta, a senha do gov.br e o que abre sem internet

Decisões dela na noite de 21/12, em áudio, depois das pesquisas da parte 114. Pesquisas na pasta de notas do chat: `pesquisa-familia.md` (35 apps, 19.644 avaliações) e `pesquisa-api-governo.md`.
1. **A família é a que a pessoa monta.** Irmão, pai, mãe, filho, sobrinho, pet: o parentesco é livre e não tem lista fechada. Cada perfil guarda plano de saúde, escola, carteira de vacina, RG e certidão de nascimento.
2. **Vacina de gente e de pet** no mesmo desenho, com o aviso de campanha da parte 114, item 5.
3. **Nunca a senha do gov.br.** O Acervo não pede nem guarda a senha. O login gov.br em app privado não existe hoje: a página de dúvidas do gov.br, conferida em 21/12, diz que a integração é só pra órgão público e que é negada a serviço com concorrência, como o bancário.
4. **O que está guardado abre sem internet.** Carteirinha do plano, RG, vacina e o resto abrem sem conexão; a internet só entra pra sincronizar. Nos 35 apps lidos, só a Unimed Cerrado documenta carteirinha que abre sem conexão.
5. **API do governo: hoje o que dá é o arquivo oficial.** Quem integra o login gov.br recebe dado de cadastro e nenhum documento (nem CNH, nem vacina, nem FGTS). As portas pagas (Senatran, pela Portaria 139, e Open Finance) passam pelo servidor e quebram o "local por padrão". O Acervo guarda o PDF assinado (a CNH do Brasil exporta com assinatura ICP-Brasil), mostra que ele é assinado e aponta onde conferir (VALIDAR, do ITI). O que vale vigiar é a credencial verificável, que o governo testa num piloto com o CPQD.
6. **App de fora e daqui é inspiração, não concorrente.** O que eles fazem bem vira referência de tela, e as reclamações viram "o que o Acervo nunca faz" (parte 114, item 7).
7. **Os dois tamanhos da sincronização não cobram por pessoa.** O cadastro de pessoa e pet continua grátis e sem limite (parte 114, item 3); o tamanho mede aparelhos da casa (parte 116). Na pesquisa, as 19 queixas confirmadas de cobrança por membro vêm de apps que cobram de cada adulto (OurFamilyWizard, TalkingParents, AppClose); quem cobra pela família não levou essa queixa. A virada de grátis pra pago (AppClose e Cozi) também gerou reclamação, o que reforça a parte 116, item 8.

## 22/12/2026, parte 120: aviso de campanha ligado e DataJud no app de loja ("vem ligado", "sim entra")

Respostas dela às duas perguntas da seção 8 do mapa do arquivo da vida.
1. **O aviso de campanha de vacinação vem ligado** ao criar o perfil, de gente e de pet (parte 114, item 5). A pesquisa de concorrentes de fora propunha desligado, escolhido por tema e estado; ligado alcança mais gente. A pessoa desliga no próprio perfil, e perfil marcado como falecido fica fora.
2. **Avisar "previsto" antes da fonte oficial** continua aberto. Sem resposta, o aviso só sai depois que a fonte oficial publica a campanha.
3. **O DataJud entra no app de loja.** A consulta pelo número do processo sai do aparelho direto pro CNJ (no web não dá: a API não manda o cabeçalho de CORS). Ela decidiu sabendo que o termo de uso proíbe uso comercial e que o Acervo cobra a sincronização. A consulta fica do lado grátis, nunca atrás da sincronização paga, e o termo V1.2 é lido inteiro antes da fase 5 (validação 13 do mapa).

## 22/12/2026, parte 121: a pesquisa de família aprovada inteira e o aviso "previsto" ("dá pra fazer tudo, aprovado")

Ela leu a pesquisa de família (35 apps, 19.644 avaliações, `pesquisa-familia.md` na pasta de notas do chat do app) e aprovou as 22 propostas.
1. **Faz diferente, 11 itens:** carteirinha de cada pessoa que abre sem internet; a família numa tela, sem trocar de conta; dois responsáveis com o mesmo peso, cada um com o seu acesso; o filho que faz 18 ganha o próprio arquivo; separação sem perder nada; quando o titular morre, a família continua; o filho que o governo não ligou ao responsável existe no Acervo; prazos da família que o governo cobra (salário-família); exportar a família inteira, um pacote por pessoa; preço pela casa; cuidar de pai e mãe idosos sem o celular deles.
2. **Nunca faz, 11 itens:** prender o acesso de um adulto ao celular, à senha ou ao rosto de outro; bloquear print ou cópia; obrigar a sair e entrar pra ver outro membro; mostrar a um adulto o que é de outro sem que ele libere; esconder os aparelhos conectados; deixar a família sem acesso quando o dono morre; cobrar de cada responsável; tirar na atualização o que a família tinha; transformar em pago o que era grátis; depender de escola, RH, operadora ou governo pro filho existir; pôr pedido de dinheiro na tela de cuidado.
3. **Onde cada um entra:** o que roda só no aparelho vai pra fase 1A (família numa tela, carteirinha sem internet, filho sem vínculo oficial, exportar por pessoa) e pra fase 2 (prazos do salário-família). O que depende de sincronizar entre pessoas vira a **fase 6, família entre casas e aparelhos**: dois responsáveis, separação, 18 anos, morte do titular, pais idosos e a carteirinha no celular de quem cuida. A fase 6 espera a sincronização no ar e um desenho próprio, porque hoje a sincronização liga os aparelhos de uma casa.
4. **Antes de virar aviso:** a regra do salário-família (o decreto fala em frequência escolar a partir dos 4 anos e a página do gov.br em 7; os meses de maio e novembro só apareceram em terceiros) é conferida na fonte.
5. **Aviso de campanha "previsto":** aprovado. Antes de a fonte oficial publicar a campanha (a da gripe saiu de 3 a 8 dias antes do começo), o aviso sai pela data do ano anterior, escrito como previsto, e troca pela data oficial quando ela sai. A comparação entre a data prevista e a oficial é a validação 17 do mapa.

## 22/12/2026, parte 122: painel de tração do "Tenho direito?" ("faz o painel")

O critério de tração do grant Terminal 3 pede painel ou outra prova; até aqui a prova era só a linha `membros: N` no log do porteiro.
1. **Página `/tenho-direito/tracao`**, em inglês (quem lê é o júri) e fora do índice: tabela com pessoas de fora e testes da autora lado a lado, novas pessoas por dia e como conferir (última linha do registro com hash).
2. **De onde vem o número:** o workflow porteiro do repositório `lavinialencar/tenho-direito` roda `adaptador/painel.ts`, que lê o registro de atividade da Terminal 3 como admin e grava `traction.json` no ramo `painel`. A página lê esse arquivo no aparelho. Só contagem: nenhum DID inteiro, nenhuma resposta.
3. **Crédito é estimativa** pelo custo medido em 18/12 (guardar 90,8, conferir 57, concessão 190,5) e está escrito assim na página.

## 22/12/2026, parte 122: fim do guia, passo e botão solto ("o botão do como conferimos podia estar melhor alocado", "esse botão de abrir o app sozinho na linha inteira me agonia")
1. **Fim do guia:** o bloco "O que ainda não conferimos" estava a 136 px do bloco do app e a 28 px do "Veja também", com o botão a 24 px da lista. O botão parecia o começo do bloco seguinte. Agora são 80 px em cima e 80 até o "Veja também", como entre as seções (DESIGN.md seção 5). Os 40 px de padding eram da linha que saiu em 21/12.
2. **Botão de bloco à direita do texto, do tablet pra cima:** "Como a gente confere cada guia" (no centro do título), "Abrir o app", "Responder as 6 perguntas" (de 1000 px pra cima), "Imprimir a lista" e "Ver a planilha no Zenodo". No celular, embaixo e na largura toda. Regra nova em DESIGN.md seção 7, "Botão de bloco". Os dois botões do topo do guia ficam pra prancha do topo, que ela pediu na mesma conversa.
3. **Passo do guia:** prazo e selo alinhados pelo topo do título, não pela linha de base, onde desciam ("mais um pouquinho no topo"); a caixa do "Leve" com 24 px em volta, eram 18 ("um pouquinho colados").
4. Ficou de fora: no tablet (de 641 a 999 px), os cartões de "Por que confiar" e o "Tenho direito?" seguem com o botão embaixo, porque a coluna do texto ficaria estreita demais.

## 23/12/2026, parte 123: topo mínimo do guia ("o mínimo ficou muito melhor", "pode aplicar já")
Ela achou o topo com elementos demais: seis peças antes da barra, com os dois botões numa linha de 565 px vazios à direita. Viu três arranjos com 22 referências e escolheu o 3.
1. **Topo do guia:** trilha, título, resumo e a linha da fonte. Saíram "Ir direto aos prazos", "Mandar pra alguém no WhatsApp" e a fila dos 4 números. A barra "Neste guia" começa em 485 px no computador (era 688) e em 643 no celular (era 1.007), medido no guia do bebê.
2. **WhatsApp na barra:** "Mandar no WhatsApp" na borda direita, solta ou presa, com 44 px de altura; no celular, só o ícone. Com a barra solta, Guias e Buscar saem do fluxo. Abaixo de 360 px, Guias sai da barra presa, senão o nome da seção cortava em 13 guias (a 320 px ainda cortam 3, com reticências).
3. **"Com pressa? Pule pra cá" fica como estava** até ela escolher o sumário novo (título, link e resumo).

## 23/12/2026, parte 124: os três desenhos que faltavam no app ("pode subir")
1. **Aparelho:** o cartão do topo dos Ajustes troca o celular com traço e ponto, que a 44 px parecia "!", por um celular com uma pasta na tela. O desenho `celular` continua como está nos outros lugares.
2. **Lixeira:** "Apagar todos os dados" ganha a lixeira fechada em 30 px, alinhada com as outras linhas.
3. **Aba Acervo:** a pasta dá lugar a uma caixa de arquivo com tampa e puxador, no traço das outras abas (grade de 24). A pasta segue nos documentos e em "Importar uma cópia".
4. Os três saíram do gerador (6 opções cada) e viraram traço pelo meio da linha. Escolha: opções 5, 1 e 2.

## 23/12/2026, parte 125: linha do tempo do guia na vertical ("muito melhor, incomparável")
Ela viu duas versões e escolheu a B, a lista vertical. Pediu pra refinar o número com "dias" e "meses", que não conversava com o resto da linha.
1. **O que destoava:** o número em 34 px sem negrito ao lado do título em 19 px com negrito, a unidade em 16 px cinza começando em três posições, e o número e o título em linhas de base diferentes.
2. **O tempo virou uma frase só** ("15 dias", "Até 120 dias", "Na fila"), em Rubik 600 19 px, na linha de base do título e na cor do traço. Vale igual pro prazo sem número, que são vários. Troca o número sem negrito da parte 66, que era pra número grande.
3. **Coluna do tempo na medida do guia:** a largura é a do prazo mais comprido, então o título começa perto do tempo. A divisória não cruza mais o traço.
4. **Calculadora numa faixa** com pergunta, campo e nota na mesma linha.
5. **Animação:** o traço desce e o ponto pousa em cada prazo, agora no celular também.
6. **Conferido** nos 49 guias com linha do tempo a 1280, 1000, 700, 390 e 320: nenhum tempo em duas linhas, nenhuma palavra sozinha, tempo e título na mesma linha de base. De carona, os dois estouros antigos a 320 px (justa causa e segunda via da certidão).

## 23/12/2026, parte 126: chamada do app com a tela do app ("o A ganha disparado pra ficar no site")
Ela viu quatro arranjos do bloco "E depois do guia, o Acervo" e escolheu o A. Gostou também do D, pra usar "como complemento em alguns locais", onde a tela do app não funcione bem.
1. **Arranjo A no início e no fim dos 69 guias** (`BlocoApp.astro`): texto, os 3 pontos e o botão à esquerda; a tela Central do app à direita, saindo pelo pé do bloco. Saíram o desenho do celular e o cartão de 3 colunas (parte 66).
2. **O botão virou o principal** (azul cheio, 56 px). O de antes tinha contraste de 1,17 com o fundo do bloco; o de agora, 6,24. Ele fecha a coluna do texto, sem linha só dele.
3. **A tela mostra só dias inteiros:** 3 no computador e no tablet, 2 no celular. A altura fixa do protótipo partia um texto a 320 e a 899 px.
4. **`TelaCentral.astro`:** a tela que já existia no topo do /app virou componente, com os mesmos dados de exemplo. O /app ficou igual, medido antes e depois a 1280 e 390.
5. **Arranjo D** (`ChamadaApp.astro`), centrado, com "Abrir o app" e "Conhecer o app": entrou no fim da página de prazos, que não tinha chamada pro app.
6. **Animação:** as linhas entre os dias se desenham uma vez, quando o bloco entra na tela. Sem script, na impressão e com menos movimento, a tela aparece pronta.
7. **Conferido** a 1280, 1000, 899, 800, 721, 720, 390, 360, 340 e 320, no início, num guia e em /prazos: sem estouro, sem palavra sozinha e sem texto cortado.
8. **Linha do tempo:** ela confirmou o tempo como frase inteira (parte 125).
9. **Sumário do guia:** nenhum dos três desenhos ficou. O índice de livro agradou mais, mas ocupa muito da tela, e o pedido é de outra estrutura, não de tamanho menor.

## 23/12/2026, parte 127: sumário do guia na barra ("na barra")
Ela viu três estruturas novas de sumário e escolheu a 4: ele mora na barra que já existia, em vez de ocupar um bloco da página. Entrou nos 69 guias e tirou o "Com pressa? Pule pra cá".
1. **Parada**, logo depois do topo, a barra diz "Sumário" e quantas partes o guia tem. A primeira parte do guia começa a 48 px dela.
2. **Aberta**, mostra todas as partes com título e resumo, na ordem da página e por cima do texto: 2 colunas no computador, 1 no celular. Fecha ao escolher, com Esc e com clique fora. No celular, a página sobe só o que falta pro sumário aparecer inteiro.
3. **Presa**, diz o nome da parte que está na tela. Se o nome não cabe, entra o curto (`curto`). Até 640 px, Guias e Buscar saem da barra presa pra o nome caber e seguem no cabeçalho. De 641 a 1000 px, "Mandar no WhatsApp" fica só com o ícone.
4. **Dados:** cada seção ganhou `resumo` (obrigatório) e `nome` (quando o curto diz pouco), a linha do tempo ganhou `resumo`, e documentos e perguntas saem da contagem. `pressa` deixou de existir. Eram 274 partes com resumo; agora são as 575.
5. **Trava nova no `conferir.mjs`:** sem resumo o build para. Todo número do resumo tem de estar na própria seção: se o prazo mudar no passo e não no resumo, o build avisa. Na estreia ela achou 4 resumos antigos escritos de outro jeito ("20/12" pra "20 de dezembro").
6. **Conferido por um segundo leitor**, em duas passadas: 192 resumos contra o texto do guia, 19 trocados.
7. **Sem JavaScript**, o sumário aparece aberto no fluxo da página.
8. **Testado** nos 69 guias a 1280, 1100, 1000, 768, 390, 360 e 320: sem estouro, sem nome cortado (também rolando devagar), sem palavra sozinha, alvo de 44 px.

## 23/12/2026, parte 128: o app abre sem internet ("evolui o app, o que falta?")
O /app promete "Funciona sem internet" e a parte 119 decidiu que o guardado abre sem conexão. No navegador isso não era verdade: recarregar sem internet dava a página de erro. Agora abre.
1. **O navegador guarda o app** (`app/scripts/sw-modelo.js`): página, código, banco e fontes, 27 arquivos, 3 MB. A lista e a versão são escritas no fim do `npm run build:web`, e o build para se faltar uma peça que o app precisa pra abrir.
2. **Com internet, a página vem sempre da rede:** a pessoa abre a versão mais nova e o contador de aberturas segue contando. A cópia entra quando não há rede, quando o servidor dá erro ou depois de 4 segundos de espera.
3. **A cópia é inteira ou não existe.** O servidor devolve a página do app pra arquivo que não acha; cada resposta é conferida antes de guardar. A versão nova só vale com as abas fechadas, pra página e código serem sempre da mesma versão. A primeira publicação não guardava a cópia: a Cloudflare redireciona endereço com @ (11 desenhos do app) e o servidor de teste não fazia isso. Achado na conferência no ar e consertado no mesmo dia.
4. **"Pôr na tela de início" nos Ajustes** (no computador, "Instalar no computador"), pedido nas proteções do navegador de `docs/loja/lancamento.md`. Onde o navegador deixa, abre o pedido dele; onde não deixa, a linha abre os passos ali mesmo, com número na bolinha azul e o que tocar em negrito. No iPhone o app da tela de início começa vazio (ele separa os dados: web.dev/learn/pwa/installation), então quem já guardou algo vê também os passos da cópia, que leva os documentos junto. A linha some depois de instalado. O pedido automático do navegador fica desligado: o caminho é só esse.
5. **Foto e arquivo:** no celular e no tablet, "Tirar foto" abre a câmera direto, e "Escolher arquivo" aceita vários de uma vez. As fotos entram como "Foto 1", "Foto 2". Arquivo que não serve fica de fora sem perder os outros. "Tirar" na lista virou "Remover", pra não confundir com "Tirar foto".
6. **Quatro tipos novos de documento:** carteirinha do plano de saúde, Cartão do SUS, carteira de vacinação e RG Animal. Ficam na família "outros".
7. **Fonte que falha não segura mais a abertura:** uma fonte que não chegasse deixava a tela em branco.
8. **Testado** com clique e toque de verdade, no celular e no computador simulados: documento com foto guardado, internet cortada, navegador fechado e aberto de novo, todas as abas, foto abrindo, versão nova publicada, servidor com erro e rede parada. **Sem teste** no Safari do iPhone e num Android de verdade.

## 24/12/2026, parte 129: pessoas e pets no app ("Pode começar")
Ela respondeu ao painel de 30 telas com o sim aos 9 números separados: 24, 6, 13, 29, 18, 20, 8, 9 e 4. Esta entrega usa os quatro primeiros. O 18 (importar vários de uma vez), o 8, o 9 e o 4 (vacina e saúde) e o 20 (garantia) vêm depois, porque todos precisam saber de quem é cada coisa.
1. **A família numa lista só** (tela 24): gente e bicho, um cartão por perfil com foto ou inicial, quem é, a idade e o que já tem guardado. Sem limite de perfis e sem preço (parte 116). Mora na aba Acervo, numa linha com os rostos; no computador, também na barra da esquerda.
2. **O perfil** (tela 13): foto grande, quatro contadores (documentos, prazos, guias abertos, vence em breve), guias em andamento e histórico.
3. **Documentos essenciais** (tela 29): barra em pedaços e "Faltam 3 de 5". Adulto: RG ou CIN, certidão, plano de saúde ou SUS e vacinação. Até 18 anos, mais o documento da escola. Cachorro e gato: RG Animal e vacinação; outro bicho, só vacinação. A lista é nossa, não é exigência de lei: "Não tem" tira o item da conta.
4. **De quem é** (tela 6): o documento, a data marcada num guia e o prazo ganharam dono, que pode ser "Da família" (nunca "casa", palavra que ela já tinha recusado: "e se a pessoa usar em outro endereço?"). Marcar a data de um guia pergunta primeiro de quem é e depois o dia, uma por vez. A Central e a carteira mostram o filtro por perfil quando a lista tem dois donos ou mais. O mesmo guia pode valer pra duas pessoas, cada uma com seus passos feitos. Os dois guias de quem perdeu alguém nunca têm dono: o prazo é de quem ficou.
5. **Registrar falecimento** (parte 114): para todo aviso do perfil e guarda a data. Documentos e histórico ficam, e dá pra tirar o registro. No navegador, a tela avisa que o prazo já levado pro calendário do celular continua lá.
6. **Apagar perfil** só pela mão da pessoa, com confirmação: os documentos ficam, como "Da família"; os prazos dos guias daquele perfil saem.
7. **O que o cadastro pergunta:** quem é, nome e nascimento (dá pra pular); no pet, também o bicho e a foto. Nunca CPF, nunca dado de saúde. **A UF ficou de fora:** nada no app usa ainda, e a regra é não pedir o que a tarefa não precisa.
8. **Número do documento:** pergunta nova só na carteirinha do plano, no Cartão do SUS e no RG Animal, que são lidos em voz alta no balcão. Nos outros, dá pra anotar depois.
9. **Foto do perfil** cortada no quadrado do meio e guardada em até 512 px, no aparelho. Foto que o navegador não abre recebe aviso na hora.
10. **Cópia na versão 4:** leva os perfis, a foto e o dono de cada coisa. As cópias antigas continuam entrando. **Fora da sincronização:** nome, foto e nascimento ficam no aparelho. Por isso, no segundo aparelho o prazo de uma pessoa chega como "Da família", e o falecimento registrado num aparelho não cala o aviso no outro. A resolver antes de abrir a sincronização paga.
11. **Sem desenho novo:** quem não tem foto aparece com a inicial do nome.
12. **Testado** com clique e toque de verdade: 90 checagens no celular e no computador, 66 de largura entre 320 e 1440 px com nome comprido, 9 abrindo na versão nova um banco criado na antiga, e a foto de câmera gravada deitada, que sai em pé. **Sem teste** no Safari do iPhone e num Android de verdade.
13. **"Documentos por família" virou "Documentos por tipo"** na aba Acervo e no /app: com a família cadastrada, a palavra passou a dizer outra coisa.
14. **Falta da fase 1:** exportar por pessoa num arquivo que abre sem o Acervo e volta pelo Importar.

## 24/12/2026, parte 130: publicar o app sem deixar ninguém com a tela em branco
Achado na conferência no ar da parte 129. Uns dois minutos depois de publicar, o app abriu em branco uma vez, e um minuto depois já abria. O navegador daquela hora não foi examinado; a causa abaixo foi reproduzida no Mac.
1. **A causa:** a versão nova chega aos servidores da Cloudflare aos poucos. A página nova podia pedir um código que ainda não estava ali, e o servidor devolvia a página do app no lugar dele, com ordem de guardar por um ano. **Naquele navegador o app seguia em branco mesmo recarregando**, até a versão seguinte. Reproduzido com o código, com o trabalhador do banco e com o banco.
2. **Arquivo que não existe agora dá 404, sem cópia** (`app/worker/arquivos.mjs`). Recarregar resolve. Endereço de página continua abrindo o app em qualquer caminho.
3. **O Worker passou a rodar também em `/_expo` e `/assets`.** Fora dele, a Cloudflare responde o 404 sozinha e aplica o "guardar por um ano" do `_headers`. Custa mais execuções do Worker por visita nova; fonte, ícone e sw.js seguem fora.
4. **Publicar é `npm run publicar`, em dois passos** (`app/scripts/publicar.mjs`): primeiro os arquivos novos, com a página de antes; depois de um minuto firme, a página nova. Os arquivos da versão anterior ficam por mais uma versão, pra quem está com ela aberta. Descartado: a página tentar de novo sozinha, que não pegaria o arquivo do banco.
5. **Testado:** o Worker de verdade rodando no Mac (10 checagens), a publicação contra um servidor de mentira (5) e o app aberto com cada arquivo faltando.

## 24/12/2026, parte 131: a cópia abre sem o Acervo, da família ou de uma pessoa só ("Pode seguir")
Fecha a fase 1 do arquivo da vida (item 14 da parte 129): ninguém fica preso ao app pra ler o que guardou.
1. **O arquivo é uma página só** (`.html`), com os textos, as fotos e os PDFs dentro. Abre em qualquer navegador, sem internet, e volta pelo "Importar uma cópia". Descartado: um `.zip` com índice e originais, porque no celular a pessoa teria que descompactar antes de ver qualquer coisa.
2. **"Fazer cópia agora" passa a gerar essa página.** Um tipo de cópia só: a que se guarda por segurança é a mesma que se lê. A cópia em `.json` de antes continua entrando.
3. **"Exportar perfil"** fica no perfil, entre "Dados do perfil" e "Registrar falecimento", e leva só o que é daquela pessoa ou daquele pet. Não conta como cópia de segurança: "A última foi hoje" fala da família inteira.
4. **Sem senha, e dito antes e depois:** na linha do perfil, no aviso que aparece quando o arquivo sai e no pé da própria página. Senha na página exigiria um segredo que, perdido, trancaria a única cópia.
5. **A ficha de emergência continua de fora**, e a página avisa.
6. **Tudo o que se lê já está escrito na página;** o único código dela serve pra baixar PDF. Nada sai pra internet, e a regra da página proíbe (Content-Security-Policy). Nome com código dentro aparece como nome.
7. **Data, nunca "vence em 12 dias" nem "4 anos":** o arquivo fica guardado, e a conta de hoje estaria errada amanhã.
8. **Arquivo cortado é recusado antes de gravar qualquer coisa**, com o que fazer. O tamanho de cada foto anotado na página é o do que foi escrito, não o que o banco diz.
9. **Cópia grande:** a primeira versão derrubava a página com 280 MB de fotos. No navegador, o arquivo agora é escrito e lido uma foto de cada vez. Medido no computador: 630 MB saíram em 5 s e voltaram em 34 s. No celular de verdade, **sem teste**. No app de loja, que ainda não saiu, o arquivo é montado e lido inteiro na memória: a resolver antes de publicar nas lojas.
10. **Testado** com clique e toque de verdade, no celular e no computador simulados (94 checagens): ida e volta byte a byte, a página aberta sem código e sem internet, PDF de 12 MB, a página salva de novo pelo navegador e as larguras de 320 a 1440 px. **Sem teste** no Safari do iPhone e num Android de verdade; que a prévia de arquivos do iPhone não roda código vem de relato, não de teste nosso.

## 24/12/2026, parte 132: importar vários de uma vez, lido no aparelho e conferido antes de guardar ("Faça esta tarefa aqui")
Tela 18 do painel de 23/12, a mais pedida pelos relatos de quem larga app de documento: cadastrar um por um.
1. **Até 20 fotos e PDFs por vez.** O que passar de 20 fica esperando, e o botão "Ler os outros N" aparece depois de guardar.
2. **O app lê no próprio aparelho** o que está escrito e sugere tipo, dono e validade. Nada sai: os dois leitores (Tesseract.js pra foto, PDF.js pra PDF) são servidos do endereço do Acervo, nunca de fora. São baixados no primeiro uso, 2,9 MB o de foto e 0,55 MB o de PDF, e depois disso funcionam sem internet. Ficam fora da cópia que abre o app, pra ele não pesar pra quem não usa.
3. **Descartado:** mandar a foto pra um serviço de leitura (quebra "tudo fica no aparelho") e ler só PDF. A medida decidiu: uma foto leva perto de 1 s no computador e 2 s com a página freada 4 vezes.
4. **Nada é guardado antes do botão.** A conferência separa em "Não reconheci", "Confira" e "Tudo certo", e só o que ficou sem tipo pede resposta à mão. Sem resposta, entra como "Outro".
5. **Na dúvida, o app não chuta:** pergunta. Dono só é dado como certo quando o nome está no campo do nome do documento e serve pra uma pessoa só; solto no meio do texto, vira "Confira".
6. **Data achada é sugestão desmarcada.** O aviso só nasce no que a pessoa marcar, um a um ou todos.
7. **Repetido fica de fora**, com o motivo (igual a outro da lista, ou já guardado), e dá pra guardar mesmo assim.
8. **Frente e verso:** o app sugere juntar dois arquivos do mesmo tipo que ainda não têm donos diferentes. Com três ou mais, só os que vieram um depois do outro. Pode sugerir errado (duas fotos da mesma carteirinha), por isso quem junta é a pessoa.
9. **Um arquivo ruim não derruba os outros.** PDF com senha e HEIC que o navegador não abre entram sem leitura. Se um falhar na hora de guardar, nenhum entra.
10. **Depois de guardar dá pra desfazer**, e a conferência volta com as respostas.
11. **O lote mora fora da tela.** Deitar o celular troca a pilha de telas em 800 px, e a conferência inteira sumia. Na mesma obra: a lista do lado ficava em branco quando a janela era alargada com um item aberto.
12. **No app de loja a leitura ainda não existe:** o lote funciona, e a pessoa diz o que é cada arquivo.
13. **Medido com documentos de mentira**, feitos aqui: 54 de 54 tipos certos em PDF, foto boa e foto média; em foto ruim, 7 ou 8 de 18, e as outras viraram "Não reconheci". Nenhum palpite errado dado como certo, nem em 37 PDFs públicos. Navegador que embaralha a imagem por privacidade (Helium, Brave) pode ler a mesma foto de um jeito diferente a cada vez: num teste, a validade de um passaporte sumiu. **O acerto em documento de verdade não foi medido.**
14. **Testado** com clique e toque de verdade em celular e computador simulados: o caminho inteiro com 23 arquivos, sem internet, parar no meio, deitar o aparelho, 20 fotos de 12 megapixels e 8 MB com a página freada (20 s pra ler, 8 s pra guardar, até 561 MB de memória), larguras de 320 a 1440 px e nenhum pedido pra fora. **Sem teste** em iPhone e Android de verdade.

## 24/12/2026, parte 133: a página do site não pisca mais ao abrir ("o desenho já começa com ele pronto, depois volta")
Ela viu na home: o desenho aparecia pronto, sumia e se desenhava do zero, e os títulos pareciam mexer. Gravado quadro a quadro, eram dois defeitos diferentes, e os dois em todas as páginas.
1. **O desenho.** Quem escondia o desenho era o script da animação, que chega depois da página pintada: 0,1 s no computador rápido, 0,7 s no celular lento. Agora ele já nasce escondido, por um estilo que vale desde a primeira pintura (`styles/entrada.css`), e o script só dá a partida. Vale pra flor da home, "Por que confiar", o bloco do app, o topo do /app e do "Tenho direito?", "Como funciona" e a linha do tempo dos guias.
2. **O título.** Nascia na letra do sistema e virava Rubik 0,1 s depois, às vezes de 2 pra 3 linhas, com a página descendo. A Rubik dos títulos agora vai dentro do HTML, só com as letras do português: 12 KB a mais por página, 19 KB a menos de arquivo na primeira visita.
3. **O texto corrido.** A Inter é pedida no alto da página e entra só se chegar a tempo da primeira pintura. Se não chegar, aquela visita segue com a reserva, que ocupa o mesmo lugar, e a página seguinte já abre com ela. **Descartado:** pôr a Inter no HTML também (mais 27 KB em toda página) e deixar trocar depois de aparecer.
4. **O "Ctrl K" da busca** virava "⌘ K" no Mac depois de aparecer. A tecla certa entra antes da pintura.
5. **As saídas:** sem JavaScript, na impressão, com menos movimento ou com o script cortado, tudo aparece pronto. Script que chega depois de 3 s não esconde de novo o que a pessoa já viu.
6. **Teste novo** (`entrada-site.mjs`, no Brain): segura o script e a fonte de propósito e confere, quadro a quadro, que nada aparece antes da hora, some ou muda de lugar, em 11 páginas, no computador e no celular. O site de antes passava em 31 de 106. As páginas prontas ficaram iguais às de antes (diferença de até 0,13% dos pontos).

## 24/12/2026, parte 134: deitar o celular não apaga mais o cadastro pela metade ("Conserta agora")
Achado no teste da parte 132: com um cadastro pela metade, deitar o celular voltava pra primeira pergunta, sem as respostas.
1. **Causa:** o app no navegador tinha dois jeitos de empilhar telas, um abaixo e outro acima de 800 px de largura. Passar de um pro outro montava a tela de novo, vazia. Em 1178 px, onde aparecem os dois painéis, acontecia igual. Valia pra documento, pessoa, evento marcado, ficha, falecimento, buscas, trecho da lista e o passo do "Como funciona".
2. **Conserto na raiz:** uma pilha só no navegador, em qualquer largura. Cada tela tem lugar fixo, e a largura muda só o desenho em volta. Descartado: guardar rascunho em cada cadastro, porque toda tela nova teria que lembrar de fazer isso, e a que esquecesse perderia dado.
3. **A lista também fica no trecho em que estava.** A barra sai de baixo e vai pro lado, e o navegador jogava a rolagem pro alto. O app anota o primeiro item à vista antes da troca e põe ele de volta, com até 20 px de diferença. Anotar o número da rolagem não servia: com outra largura, o mesmo número mostra outro trecho.
4. **No celular de pé nada muda pra quem usa.** O cabeçalho é o mesmo da biblioteca. Comparadas 35 telas do app antigo e do novo em 390, 768, 900 e 1280 px e no celular deitado (844 por 390), com o recorte do iPhone fingido e usando o voltar e o avançar do navegador: nenhum ponto diferente, e o leitor de tela ouve o mesmo.
5. **No app de loja, sem mudança:** lá a pilha é a do sistema e não troca com a largura.
6. **Regra:** no navegador, a largura muda estilo, nunca o que envolve a tela. O teste marca os campos e as listas da página e acusa se um deles for montado de novo, mesmo que a tela pareça igual.
7. **Testado** com toque e clique de verdade no Helium sem janela: 10 telas pela metade, no celular, no tablet e no computador, girando e voltando (30 de 30; no app antigo, nenhuma passava no celular nem no tablet). A comparação de imagem foi no Chromium puro. **Sem teste** no iPhone e num Android de verdade, com o teclado aberto na hora de girar.

## 24/12/2026, parte 135: vacina e saúde em cada perfil, de gente e de bicho
Telas 4, 8 e 9 do painel de 23/12, na ordem do `mapa-arquivo-da-vida` (Fase 2).
1. **O Acervo mostra o que está escrito e para aí.** Não calcula reforço, não diz se a vacina está em dia, não compara com calendário de vacinação e não dá conselho. A próxima data só existe se a pessoa digitar a que está no papel. Descartado: calendário do SUS com "dose atrasada". Uma regra desatualizada viraria conselho errado, e app que interpreta dado de saúde pode cair na regra da Anvisa pra software médico (RDC 657/2022).
2. **A carteira de papel é o documento "Carteira de vacinação" que já existia.** A tela de Vacinas mostra a frente e o verso lado a lado, as outras fotos e cada PDF com o dia em que foi baixado, porque o PDF do Meu SUS é um retrato daquele dia. Quem já tinha guardado a carteira encontra ela lá.
3. **Dose:** vacina, dose, data, lote, marca, local, próxima data do papel e anotação, uma pergunta por vez. A data aceita só o ano, mês e ano, ou "Não sei a data". No pet entram vermífugo e antipulgas, em lista à parte.
4. **O app lê as doses da foto e do PDF, no aparelho**, e a pessoa confere uma por uma com a linha do papel do lado. A próxima data nunca vem da leitura: no papel ela costuma estar a lápis, e um número trocado viraria aviso no dia errado. Pra foto, o app apaga os fios da tabela e tira a sombra antes de ler. Sem isso, uma tabela de linhas juntas não dava dose nenhuma.
5. **O aviso da próxima dose** aparece na Central e vem 7 dias antes, na véspera e no dia. Diz "a data anotada é", nunca "vence", e não tem "Adiar 7 dias", porque adiar dose não é decisão do app. Na notificação e no calendário vai sem o nome da vacina, que qualquer um leria na tela bloqueada. Anotar a dose seguinte da mesma vacina dá o aviso como feito.
6. **Ficha de saúde:** condições, alergias, remédios, vacinas e cirurgias, na ordem do resumo internacional do paciente (IPS). "Não caiu bem" fica separado de alergia. O remédio tem o período, a frase da receita copiada como está e, se parou, o porquê e se funcionou.
7. **Resumo pra consulta em PDF**, de 3 meses, 6 meses, 1 ano ou tudo, com quem anotou e "Não substitui avaliação profissional." A carteira também sai em PDF, com as doses e as fotos. O PDF é montado no aparelho por código nosso, sem biblioteca nova.
8. **A ficha de saúde não entra na cópia comum.** A cópia não tem senha e costuma ir pra nuvem ou pra conversa de família. As doses e a ficha saem num arquivo só delas, em Ajustes, e voltam pelo mesmo "Importar uma cópia". As fotos e os PDFs da carteira continuam na comum, como qualquer documento. O app diz isso em Ajustes, ao exportar um perfil, no arquivo exportado e antes de apagar.
9. **O app antigo recusa a cópia da saúde** e pede pra atualizar, em vez de importar pela metade e ficar quieto. Descartado: pôr a saúde na cópia comum com uma pergunta "incluir?", que uma pessoa com pressa responde sem ler.
10. **Fora da sincronização**, mesmo quando ela existir. A tabela é à parte, e um teste acusa se um registro de saúde entrar no que é enviado.
11. **Sair pela metade pergunta antes**, e deitar o celular não apaga resposta.
12. **No app de loja ainda não existe a leitura da carteira.** O resto funciona.
13. **Medido com papel de mentira**, feito aqui: 5 de 5 doses com nome e data certos em foto reta, em foto torta na sombra e em PDF de três folhas; 2 de 2 numa carteira de pet. Um número de lote saiu com um caractere a mais na foto, e é pra isso que existe a conferência. Navegador que embaralha a imagem por privacidade (Helium, Brave) pode ler a mesma foto de um jeito diferente a cada vez: num teste, uma letra solta entrou no nome da vacina, e a mesma dose apareceu duas vezes, uma da foto e uma do PDF. O app passou a tirar essa letra no mesmo dia (PR #197). **O acerto em carteira de verdade e em letra de mão não foi medido.**
14. **Testado** com clique e toque de verdade em celular e computador simulados: o caminho inteiro, as duas cópias de ida e volta, banco da versão antiga aberto na nova, larguras de 320 a 1440 px e nenhum pedido pra fora. **Sem teste** em iPhone e Android de verdade.
15. **Ficou pra depois:** implante com etiqueta, tipos novos de documento de pet, dois números de registro no mesmo pet, um evento pra vários pets e ficha de emergência por perfil.

## 24/12/2026, parte 136: o desenho passa a ser de pincel, com gente ("tira muito a cara de IA que ainda tem")
Ela mandou quatro telas de um app com gente desenhada à mão, duas folhas de ícones de pincel (preto com uma parte em cor) e um quadro de 176 imagens, e pediu pra ir "colocando onde faz sentido".
1. **O que mudou na regra:** o desenho era linha fina com grão e um ponto azul, só objeto, "nunca gente". Agora é traço de pincel preto, com uma parte pintada de azul, e gente entra em cena. A regra inteira está na seção 8 do `DESIGN.md`.
2. **Onde entra gente:** topo da home, capa do app, os 3 passos de "Como funciona", Documentos e Pessoas vazios e a página que não existe. **Onde não entra:** ao lado de dado e dentro de guia. Parte de quem abre o Acervo acabou de perder alguém.
3. **Todos os ícones trocados de uma vez:** os 18 temas dos guias, as categorias, os blocos do app, as abas, o cadeado e a imagem de compartilhar de cada guia. Dois traços na mesma tela pareceriam descuido.
4. **De onde vêm:** da coleção da própria folha que ela mandou, a Freehand, da Streamline, e da Open Doodles, de Pablo Stanley. As duas são abertas. A coleção não tem carro, vela, chave, urna, sapatinho e mais 16; esses foram desenhados aqui, passados no mesmo pincel. **Descartado:** gerar tudo por IA, que daria um traço diferente a cada imagem.
5. **Licença da Freehand, conferida:** o repositório oficial da Streamline diz CC BY 4.0; a página de licença gratuita do site deles não põe a Freehand na lista das abertas. O uso daqui cabe nas duas: 28 ícones (o limite da gratuita é 50 por projeto), com crédito e link no README, em `/sobre` e em `desenhos/README.md`.
6. **Uma fonte só**, em `desenhos/`, grava o mesmo caminho no site e no app. Antes eram dois geradores e dois resultados quase iguais.
7. **A home não pisca** (parte 133): a pessoa está lá desde a primeira pintura, e só as folhas de papel esperam pra cair.
8. **Peso:** a home foi de 33 pra cerca de 70 KB na primeira visita. O desenho vai dentro da página de propósito: em arquivo separado, ele apareceria depois.
9. **Achado no teste da abertura:** em "Prazos", no celular, a primeira tabela aparecia inteira e sumia quando os assuntos se fechavam. Agora eles já nascem fechados. Sem JavaScript, continua tudo aberto.
10. **Imagem de compartilhar o site:** a pessoa da home entrou no lugar do calendário. A do /app não tem desenho e ficou como estava.
11. **Não entrou ainda:** cena própria do Acervo, feita pra ele. A coleção mostra gente lendo, no celular e com caixa, mas não alguém num balcão de cartório.

## 24/12/2026, parte 137: a barra de navegação volta a ter ícone clássico

Pedido dela, com o print do menu do computador: "este ícone da barra aqui precisa ser clássico mesmo".

1. **Barra de abas e barra lateral usam ícone de linha limpa**, da Phosphor (MIT): linha na aba fechada, cheio na aberta. O pincel fica nas cenas, nos temas e nos blocos.
2. **Por quê:** a 22 px o pincel vira ruído, e navegação se lê pela forma conhecida.
3. **Dois ícones repetidos resolvidos:** a casa valia pra Central e pra Pessoas, e o livro pra Guias e pra Guias abertos. Pessoas agora são duas pessoas, e Guias abertos, um marcador.
4. **Ajustes virou engrenagem**, no lugar dos controles deslizantes: é a forma que todo mundo já lê como ajustes.
5. **Uma cor só na barra:** cinza, e azul escuro no item aberto. O azul dentro de cada desenho disputava com a marca de "você está aqui".

## 24/12/2026, parte 138: blocos de cor, com a pessoa dentro

**Pedido dela.** Trazer pro site e pro app a interface do quadro de referência (a de blocos), e não só o traço do desenho. De uma prancha com três interfaces, seis aberturas de app e seis pessoas pra home, ela escolheu: os **blocos** ("gostei muito do blocos"), "Escolha o momento" do jeito que estava no computador e no celular, a Central em blocos, a **estante da vida** na abertura do app e a pessoa **em órbita** no topo da home. Uma mudança: "no topo [...] eu ia tirar esse fundo azul e deixar branco ainda".

**O que mudou no site.**
1. **Cor por assunto, numa tabela só** (`design/tokens.json`, `tema`): família amarelo, trabalho azul, casa rosa, documentos lilás, carro verde, consumo lilás claro, luto cinza, prazos azul-escuro. A home, a categoria, o topo do guia, a tabela de prazos e os ícones das listas leem dali.
2. **Home:** topo branco com a pessoa em órbita e as folhas chegando; "Escolha o momento" em blocos; os números, o "Tenho direito?" e a chamada do app sem contorno, em bloco de cor.
3. **Guia e categoria:** o cabeçalho é um bloco na cor do assunto, com o desenho dele. A linha do tempo, o sumário na barra e o topo sem botão, escolhidos por ela nas partes 123 a 127, ficaram como estavam.
4. **Prazos:** o cabeçalho de cada tabela na cor do assunto; no celular, os assuntos fechados são faixas de cor.
5. **Desenhos com corpo branco:** dentro de um bloco de cor a pessoa e o objeto precisam ser brancos por dentro, senão a cor passa por eles. O corpo mora junto da cena, em `desenhos/`, e `desenhos/corpos.json` guarda o dos ícones.

**Regras que isto revoga.** "Uma cor de assinatura, em pouca dose", "nunca pinta card ou fundo inteiro", "uma pessoa por tela" (dentro dos blocos) e a recusa de 30/11 aos cartões de cor cheia na home. Continuam valendo: nenhum botão preto, nenhuma seta, um botão principal à vista, prazo sem vermelho, linha só onde separa dado.

**Contraste.** Todo texto em cima de cor foi medido na página pronta: o menor é a etiqueta do bloco azul, 5,0:1. A primeira versão dessa etiqueta dava 4,3:1 e foi escurecida.

**Conferência:** `blocos-site.mjs`, em 20 páginas e 8 larguras: nada rola pro lado, nenhuma palavra sozinha, contraste, texto que não encosta no desenho, e cada bloco aberto com clique e com toque.

## 24/12/2026, parte 139: o app inteiro em blocos

**Pedido dela.** Depois da parte 138, "agora sim, vamos partir pra cima com essa escolha": os blocos no app, com a estante da vida na abertura, e a página do app no site mostrando o app como ele é.

**O que mudou no app.**
1. **Central:** o próximo prazo num bloco azul grande, com quanto falta em letra grande e a pessoa com o bicho; cada um dos outros num bloco de cor. Sai a linha do tempo da Central (parte 85); a do guia fica.
2. **A cor é do assunto, não do lugar:** o mesmo passo tem a mesma cor na Central, no guia e na tela dele, e o documento tem uma cor só no cartão da carteira, na lista por tipo e no bloco da validade. Os cinco tons que eram só dos documentos saíram. Os perfis ganham cor pela ordem em que foram criados, então os quatro primeiros nunca repetem. Mora em `app/src/logic/cores.ts`.
3. **Barra que flutua** no celular, com a aba aberta numa cápsula azul; no computador, a barra da esquerda é um bloco azul. Os ícones clássicos ficam (parte 137).
4. **O + vai pro título em toda largura.** Ele flutuava no canto de baixo, que agora é da barra.
5. **"O que aconteceu?"**, Acervo, guia, perfil, prazo, Ajustes e Ficha no mesmo desenho: bloco sem contorno, etiqueta clara, o bloco inteiro como botão.
6. **Abertura:** a estante da vida, desenhada em código.
7. **No computador** a Central, o Acervo e os Prazos usam a tela inteira e só se dividem quando um item abre.

**O que mudou no site.** O celular de exemplo (`TelaCentral.astro`), que aparece na página do app, na home e no fim de cada guia, mostra a Central nova; a página do app ficou em blocos de cor, com os textos da Central refeitos.

**O que não mudou.** Nenhum dado guardado: o banco é o mesmo, e quem já usa abre a versão nova com tudo no lugar. Prazo continua sem vermelho e sem "atrasado"; dose de vacina nunca "vence".

**Dois defeitos achados no teste e corrigidos antes de publicar:** todo prazo saía da mesma cor (o passo era procurado num campo que é vazio em prazo de guia) e a barra cobria o botão que recebia o foco do teclado no pé da tela.

**Peso:** o código do app foi de 640 para 688 KB já comprimido, quase tudo desenho em vetor.

## 25/12/2026, parte 140: a caixa de texto volta a ser branca

Pedido da autora, olhando a home no ar com os blocos da parte 138: "Deixa ele na cor normal, [...] não precisa ser um fundo azul nele nessa caixa de texto." E, sobre as cores dos blocos: "tem que harmonizar a cores principal do acervo, que é azul. [...] Que é azul, preto e branco."

**O que mudou agora, no site:**

| Onde | Antes | Depois |
|---|---|---|
| Campo de busca da home | `bloco-lilas-claro`, sem contorno | branco, contorno `tinta` 1,5 px; no foco, contorno `no` e halo `no-claro` |
| Busca do cabeçalho e a do guia aberto | `bloco-lilas-claro` | branca, contorno `linha` |
| Campo de Todos os guias e dos Prazos | `bloco-lilas-claro` | branco, contorno `linha` |
| "Tenho direito?" (home e guias) | `bloco-verde` | `fosco`, a cor de antes da parte 138 |
| Chamada do app (home, fim do guia e Prazos) | `bloco-lilas` | `fosco`, a cor de antes da parte 138 |
| Caixa da data no guia, perguntas do "Tenho direito?" e faixas de aviso | `bloco-lilas-claro` | `fosco` |
| Desenho do topo da home | encostado na coluna do texto | até 32 px mais à direita, de 1.000 px de tela pra cima |

**A regra que fica:** cor de fundo é de bloco de assunto. Caixa em que se escreve é branca, com contorno. Caixa que chama pra outra página é `fosco`.

**Em aberto (resolvido na parte 141):** a paleta dos blocos de assunto e das três promessas. O desenho e o arranjo ficam; as cores vão ser trocadas por uma paleta tirada de marcas que têm o azul como cor principal, medida e não chutada. Nada disso muda antes de ela escolher.

## 25/12/2026, parte 141: azul e um amarelo

A autora escolheu a paleta 2 entre três, montadas a partir de cores medidas no código de 32 sites de marca azul: "Azul e amarelo". E pediu: "mas o documentos fica como está ok?"

| Assunto | Antes | Depois |
|---|---|---|
| Família | amarelo | `no` `#4051B5` |
| Trabalho e renda | `no` | `bloco-noite` `#1B2148` |
| Casa | rosa | `bloco-ceu` `#C0CEF9` |
| Documentos e golpe | lilás | `bloco-medio` `#97ACF3` |
| Carro e trânsito | verde | `bloco-claro` `#D6DFFB` |
| Consumo, Morte e luto, Todos os prazos | sem mudança | sem mudança |

**O amarelo saiu do fundo e foi pro desenho.** Ele é a parte pintada, e só ela. De onde veio: o Mercado Pago usa o azul com quase preto e amarelo; o Headspace, azul e amarelo. A dose pequena é escolha nossa, não delas.

**O que mudou no site:** os blocos da home, o topo de cada guia, os ícones de Todos os guias, os três quadrados de "Por que confiar" (azuis escuros, traço branco e pintura amarela), a página do app, o celular de exemplo e a página que não existe.

**O que mudou no app:** Central, aba Acervo, Guias, "O que aconteceu?", perfis e a estante da abertura. Os prazos menores andam em quatro azuis claros; escuro, só o próximo. As buscas de Acervo, Documentos e Guias ficaram brancas com contorno, a regra da parte 140.

**O que não mudou:** o cartão de documento. Identidade, trânsito, viagem, registro civil e os outros seguem com as cores de antes, na carteira, na lista por tipo e na página do app. Elas ganharam nome próprio (`doc-*`) em `design/tokens.json`, pra ninguém trocar sem querer junto com os blocos. A validade que vence, na Central, ficou azul como os outros prazos.

## 25/12/2026, parte 142: oito detalhes do quadro de referências

A parte 138 tirou do quadro da autora o macro, que são os blocos. Esta tira o micro. Oito detalhes foram desenhados numa prancha em cima do site e do app de verdade, e ela aprovou os oito: "1. sobe 2. sobe 3. sobe 4. sobe 5. sobe 6. sobe 7. sobe 8. sobe". No mesmo dia pediu os atalhos embaixo da busca em uma linha só, três em vez de quatro.

| Nº | Detalhe | Site | App |
|---|---|---|---|
| 1 | Título em duas cores | "em ordem." em azul, na home e na imagem de compartilhar | não se aplica |
| 2 | "Buscar" dentro do campo | home | não se aplica |
| 3 | Atalhos com desenho | três, em uma linha, da largura de 320 em diante | não se aplica |
| 4 | Pílula | botão, campo, filtro, resposta; o + em círculo | igual; campo de várias linhas com canto de 26 |
| 5 | Etiqueta branca com texto em tinta | blocos da home e página do app | blocos da Central, da aba Acervo e do perfil |
| 6 | Adesivo amarelo inclinado | "IPVA 2027" em Carro e trânsito; "prazo da lei" na tela da página do app | "prazo da lei" no próximo prazo |
| 7 | Rosto da pessoa | não se aplica | filtro com rosto e primeiro nome; rostos sobrepostos em "Pessoas e pets" |
| 8 | DM Sans 700 nos títulos | no lugar da Rubik 600 | igual, e na cópia exportada |

**O que ficou como estava:** o nome "acervo" e o símbolo seguem na Rubik 600, desenhados em curva. São a marca. Nenhuma página baixa mais a Rubik.

**O atalho que saiu** foi "Recebi uma multa". Ele já é o exemplo escrito dentro da busca, e é o rótulo mais comprido dos quatro.

**O amarelo ganhou um segundo lugar.** Na parte 141 ele era só a parte pintada do desenho. Agora é também o adesivo, um por tela. Continua fora de fundo de bloco.

**O que apareceu no caminho:**
- A DM Sans é mais larga que a Rubik nas palavras compridas. A 320 px, "Documentos" deixava o "s" sozinho na linha de baixo; a letra do bloco agora diminui até a palavra caber.
- A etiqueta branca cobria a ponta do desenho nos celulares estreitos. O desenho agora cede tamanho.
- A DM Sans não tem algarismo de largura fixa. Número em coluna ou que muda na tela fica em Inter.
- A imagem de compartilhar da home ia sair com os papéis pretos: na parte 138 cada papel virou um par, o corpo branco e o traço, e o gerador ainda juntava os dois. Consertado em `site/scripts/gerar-marca.mjs`.
- A imagem de compartilhar da página do app ainda mostrava o site de 01/12. Agora mostra a Central.
- A publicação do app parou sozinha, porque a versão no ar ainda usava a fonte que saiu. O `publicar.mjs` agora leva junto todo arquivo que só a versão anterior usa, e quem está com ela aberta não perde nada.
- Alguns lugares tinham escapado dos oito detalhes. No guia do app, o selo "prazo da lei" ainda tinha contorno preto dentro do cartão com cor, e "De quem é" ainda ia sem rosto e com o nome inteiro. No site, o mesmo selo na página do app e o canto do selo na home. Ficaram iguais ao resto.
- O exemplo da busca do cabeçalho também era cortado a 320 px. Agora é "Ex.: multa, pensão", como na home.

## 25/12/2026, parte 143: os blocos nas outras páginas do site

Aprovados os oito detalhes da parte 142, ela pediu o mesmo pras outras páginas do site e depois pro app. Quatorze propostas foram desenhadas, oito do site (9 a 16) e seis do app (17 a 22), e ela respondeu "Sobe todas". Esta parte é a do site.

| Nº | Página | O que mudou |
|---|---|---|
| 9 | Todos os guias | sete gavetas, cada uma na cor do assunto, com quantos guias tem; a primeira nasce aberta |
| 10 | Página do assunto | um bloco de cor por guia, três por fileira, com o desenho do tema e quantos prazos tem |
| 11 | Passos do guia | cada passo num bloco de cor; o que tem objeto certo leva o desenho dele no canto |
| 12 | Prazos | o assunto num bloco de cor com a pessoa da home; o tempo na frente, em letra de título |
| 13 | Página do app | três blocos em leque no topo (CNH, bebê, Documentos) |
| 14 | Como conferimos e Sobre | a frase de abertura grande, com objetos num círculo no meio das palavras; nas cinco regras, um desenho no lugar do número |
| 15 | O que mudou | o dia num bloco de cor com a data grande; cada mudança num cartão com o desenho do assunto |
| 16 | Rodapé | bloco azul-noite com alguém deitado em cima |

**O celular com os três avisos foi pro fim da página do app**, logo antes de "Sem conta e sem nuvem" ("rola deixar no final da pagina entao?"). Ele se monta quando a pessoa chega nele.

**O botão do fim do guia virou bloco** ("esse botao ali de como conferimos ta solto demais", no mesmo dia). "O que ainda não conferimos" e "Como a gente confere cada guia" são agora dois blocos lado a lado, da mesma altura. No celular e no tablet em pé, um embaixo do outro.

**Onde não entra gente nem desenho:** nos quatro guias de Morte e luto os blocos ficam nos cinzas, os passos vão sem desenho e o rodapé vai sem a pessoa.

**Como o passo ganha desenho.** O título do passo decide, por uma lista de palavras (`site/src/data/desenhoDoPasso.ts`). Sem palavra certa, o passo fica sem desenho. O mesmo desenho aparece no máximo três vezes por guia e nunca em dois passos seguidos. Dos 1.516 passos, 591 levam desenho. Guia novo entra nessa conta sozinho.

**O que mudou de lugar:**
- O resumo e a data de conferência de cada guia saíram da lista e ficam no guia. O filtro continua achando pelas palavras do resumo.
- As telas de exemplo contam agora a partir de 31/12/2026. O exemplo antigo já tinha passado da data.
- O número grande das cinco regras deu lugar ao desenho.

**O que apareceu no caminho:**
- No computador, a data de cada dia em O que mudou acompanha a rolagem. O dia 29/11 tem 36 mudanças.
- O papel não imprime cor de fundo. Nos blocos escuros a letra branca sumiria, então na impressão ela volta pra tinta.
- O teste de tela media só o que estava à vista. Agora abre as gavetas e os assuntos antes de medir, e confere se algum texto sai do bloco dele.

## 25/12/2026, parte 144: os blocos nas outras telas do app

A segunda metade do "Sobe todas" da parte 143: as propostas 17 a 22, dentro do app.

| Nº | Tela | O que mudou |
|---|---|---|
| 17 | Guias | o primeiro num bloco azul grande; os outros em blocos de cor com o desenho e quantos passos tem |
| 18 | Guia aberto | o próximo prazo abre a lista num bloco azul, com quanto falta em letra grande; cada passo num bloco claro |
| 19 | Prazo aberto | o tempo em letra gigante e "Marcar concluída" como botão principal |
| 20 | Perfil | a cor atrás do rosto; vacinas e ficha de saúde entram na grade |
| 21 | Pessoas e pets | um bloco pra cada um; o último cadastra mais um |
| 22 | Formulários | a pergunta num cartão branco sobre o bloco de cor, com gente em cima |

**O app volta a ter botão cheio, um por tela.** Desde a parte 89 todos eram secundários, no desenho do site. Agora a ação que a tela existe pra fazer vai em azul cheio, uma por tela, e as outras vão em texto.

**Recomendação continua sem parecer obrigação.** No guia aberto o tempo ficou maior, então o tipo do prazo ("prazo da lei", "recomendação") está sempre escrito ao lado dele, no bloco fechado.

**Saúde só pela contagem.** Na grade do perfil aparece "2 doses" e "nada ainda". O que foi anotado só aparece ao abrir.

**Luto:** lista, topo e perfil no cinza, sem gente, sem o amarelo e com o próximo prazo no azul-noite.

**Uma regra só pro desenho do passo.** A lista de palavras da parte 143 mudou pra `app/src/logic/desenhoDoPasso.ts`, e o site lê de lá. O mesmo passo tem o mesmo desenho nos dois.

**O que mudou de lugar:**
- O resumo do guia saiu do topo do guia aberto. A lei de cada passo aparece ao abrir o passo; a do próximo prazo está sempre à vista.
- "Pular" subiu pra linha do "Pergunta 2 de 7". Antes ficava embaixo do botão, longe de quem já decidiu não responder.
- O bloco do formulário encolhe da segunda pergunta em diante. Com ele alto em todas, o teclado do celular cobriria o botão Continuar.

**O que apareceu no caminho:**
- Ao importar uma cópia sem prazo, o app dizia "Entraram nenhum prazo e 1 documento". Agora diz só o que veio.
- O cartão de quem é a tela de Vacinas era 8 px mais estreito que os blocos de baixo.
- Palavra composta que não cabia na coluna ("salário-maternidade" a 320 px) partia no meio de uma sílaba. Agora parte no hífen.
- Na grade, o bloco com mais respiro por dentro saía mais largo que o vizinho. Em Pessoas e pets, o "Adicionar" ficava uns 30 px mais estreito que o do lado. Agora toda coluna tem a mesma largura.

## 31/12/2026, parte 145: robô disfarçado de navegador sai da contagem de visitas

Pedido dela: "Conserta e publica". Em 24/12 o contador marcou 940 chegadas diretas em 132 páginas, com cara de varredura do site inteiro. A regra da parte 71 só barrava robô pelo nome; quem copia o nome de um Chrome passava.

- **Regra nova:** quem se diz Chrome 76 ou mais (Edge e Samsung juntos), Firefox 90 ou mais ou Safari 16.4 ou mais, e não manda o cabeçalho `Sec-Fetch-Mode`, não conta. Versões lidas nos dados de compatibilidade da MDN em 31/12/2026.
- **Na dúvida, é gente:** navegador mais antigo e app do iPhone que não diz a versão do Safari continuam contando.
- **Limite:** robô que copia também o cabeçalho, ou que abre um navegador de verdade, ainda passa. Não limpa o que já foi contado: comparar visitas só de 01/01/2027 em diante.
- **Privacidade igual:** nada novo é guardado, o cabeçalho é lido na hora e descartado.

## 31/12/2026, parte 146: contrato com a data partida entre duas linhas, e PDF depois de ficar sem internet

Achado ao conferir, no app no ar, o que a página /app promete. O contrato dizia "início em 1º de outubro de 2024 e término em 31 de março", e o "de 2027" caía na linha de baixo. O app só lia data inteira numa linha: sobrava o começo do contrato, e ele sugeria 01/10/2024 como o dia em que o contrato vence.

1. **Data partida:** a leitura junta o fim de uma linha com o começo da seguinte quando a data está por extenso, com os dois "de" ("31 de março de 2027"). Número de uma linha com ano solto de outra continua separado.
2. **Começo nunca vira fim:** a data que vem depois de "início", "a partir de" ou "desde" não é sugerida como validade, nem a do dia da assinatura. Se só der pra ler essas, o campo fica vazio e a pessoa preenche. Vale pra contrato e apólice de seguro.
3. **Continua igual:** toda data achada é sugestão, e só vira aviso depois que a pessoa marca.
4. **PDF depois de ficar sem internet:** sem rede na primeira importação, o leitor de PDF não carrega. No Chromium 153, "Tentar de novo" nem pedia o arquivo outra vez, e só a foto era lida. Agora pede com outro endereço, e os três são lidos.
5. **Limite:** o acerto em contrato de verdade continua sem medida (parte 132). Os testes usam contratos inventados: o mesmo texto em 5 larguras de PDF e 2 fotos, com a data quebrando em lugares diferentes.

## 31/12/2026, parte 147: o lembrete do calendário vira compromisso das 9h

"Pôr no calendário" gerava um evento de dia inteiro no dia do prazo, com os avisos como alarme dentro dele. Há relatos de que o Google Agenda joga fora o alarme de arquivo importado (comunidade do Google Agenda, Stack Overflow e a lista da API; não achei página oficial que diga sim ou não). Nesse caso o prazo entrava na agenda sem lembrete nenhum.

1. **O primeiro aviso ainda por vir vira um compromisso próprio**, de 15 minutos, às 9h do dia dele: "Vence em 30 dias: Contrato de aluguel", "Faltam 7 dias: Registrar o bebê no cartório". Aparece em qualquer calendário, com ou sem alarme. A descrição diz a data do prazo.
2. **Os outros avisos** seguem como alarme do evento de dia inteiro. O total de avisos não muda, e nenhum vem dobrado.
3. **Custo:** cada prazo ocupa duas linhas no calendário, a do lembrete e a do dia.
4. **Importar de novo** atualiza os dois, porque o identificador de cada um é fixo (onde o calendário respeitar).
5. **Não testado dentro do Google Agenda:** pede entrar numa conta e importar o arquivo nela.

## 31/12/2026, parte 148: na /app, "Como funciona" vira "O papel vira aviso"

Escolha dela: a versão 8 da quarta rodada, em imagem. Antes, três recusas (os 3 passos com mais detalhe, outros três arranjos dos passos e um modelo que se tocava) e um painel com 20 páginas reais, do qual ela escolheu a 1: documento de verdade, grande, num bloco de uma cor só.

1. **A cena:** um contrato de aluguel com o término em marca-texto, e por cima o lembrete que chega no calendário 30 dias antes. Nada pra tocar.
2. **É o que o app faz.** O contrato, a data e o lembrete são os do teste: o app lê este texto, em 5 larguras de PDF e em 2 fotos, e o arquivo do calendário sai com "Vence em 30 dias: Contrato de aluguel", 1º de março, 9h (partes 146 e 147).
3. **Quem põe no calendário é a pessoa.** A frase diz isso: o app no navegador não manda aviso sozinho, ele gera o arquivo do calendário.
4. **Os 3 passos saem da /app** e continuam no /tenho-direito. A regra dos avisos, que só estava no passo 3, foi pra "E mais": prazo com 7 dias, véspera e dia; documento com 30, 7 e o dia; sempre às 9h.
5. **Letra do contrato:** o Android não tem Times, e a que ele usa é mais larga. O cartão segue o fluxo do papel e desce junto, então a data nunca fica coberta. Medido de 320 a 1440 px com Times e com Georgia, que é mais larga.
6. **Entrada:** o marca-texto passa pela data e o cartão sobe, uma vez. Com menos movimento, sem script e na impressão, já aparece pronto.

## 31/12/2026, parte 149: a virada do ano nos guias

Nove itens do agente do site venciam até 01/01/2027. Esta rodada pôs os guias em dia lendo cada fonte em 31/12/2026: 19 guias do site, 12 do app e as regras do "Tenho direito?".

1. **O que saiu e entrou:** salário mínimo de R$ 1.743,00 (Decreto 13.219), salário-paternidade regulamentado (Decreto 13.213), feriados e pontos facultativos (Portaria MGI 10.334), Bolsa Família pago em 4 dias úteis (Portaria MDS 1.243, com o dia de cada NIS na imagem do ministério), UFESP de R$ 40,07 (Comunicado DICAR 89), CBS de 10,5%, ou 10,4% com o desconto da transição (Resolução do Senado 61 e Ato Conjunto RFB/CGIBS 29).
2. **IPVA: 23 estados e o DF com calendário lido.** Entraram Alagoas, Amazonas, Maranhão, Mato Grosso, Pernambuco, Rio de Janeiro, Rio Grande do Norte e Rondônia, e o começo do Pará, que por enquanto só tem data lida pras placas de final 01 a 31. Roraima e Tocantins: não achamos. O Rio de Janeiro quase ficou de fora: a página recusou a primeira leitura e abriu normalmente pro segundo leitor, no mesmo dia. Página que não abre se tenta de novo antes de publicar.
3. **Dois erros nossos no IPVA.** No Rio Grande do Norte, o guia citava a Portaria-SEI 136/2026, sem efeito desde 24/11/2026; vale a 1399, de 22/12. No Rio Grande do Sul, o Bom Cidadão começa em 50 notas, e não em 51.
4. **Dois erros nossos na aposentadoria.** As transições por pontos e por idade pedem também 30 anos de contribuição da mulher e 35 do homem (EC 103, arts. 15 e 16): o guia dizia só os pontos e a idade. E o homem que já contribuía até 13/11/2019 se aposenta por idade com 15 anos de contribuição, e não com 20 (art. 18): em 11/12 a correção entrou no cuidado e numa pergunta, e ficou de fora do passo, da outra pergunta e do app. Fica a regra: fato corrigido se procura no guia inteiro, no app e nas novidades.
5. **Escrito pra valer dos dois lados da meia-noite:** a frase diz de quando a quando a regra vale, com a data. Nada de "hoje" ou "este ano" solto.
6. **O que não saiu continua dito como não achado, com a data nova:** lei do Orçamento de 2027 (aprovada em 17/12, à sanção desde 22/12), valor oficial da guia do MEI (o guia cita o do Sebrae, dito como dele e marcado como orientação), portaria de reajuste do INSS e antecipação do 13º do INSS.
7. **"Tenho direito?" passa a usar o mínimo de 2027.** Sobem junto os limites do Cadastro Único, do BPC e do desconto na conta de luz. O do Bolsa Família é um valor fixo, na lei, e não muda. Troca de dado: nenhuma tela mudou.
8. **Três descrições trocadas durante o teste de busca, por fato:** a da falta justificada, porque os 5 dias do pai deixam de ser verdade em 01/01/2027; a da licença-paternidade, que parecia pôr a meta fiscal como condição das três etapas, e ela é só da de 2029; e uma palavra na do abono salarial, que pedia "carteira", e o servidor que recebe pelo Pasep não tem carteira. Os outros títulos e descrições dos 62 guias do teste ficam como estão até 08/01.
9. **Os `id` dos passos do app não mudam**, mesmo quando o título muda: quem já marcou o passo continua com ele marcado.
10. **Dois guias nossos se contradiziam, e o segundo leitor pegou.** O da reforma dizia que a CBS só é cobrada a partir de 1º de março de 2027; o do MEI dizia que ela entrava no DAS em 1º de janeiro. Vale março: a Resolução CGSN 200/2026 (Diário Oficial de 29/12/2026) suspende a CBS e o IBS no Simples em janeiro e fevereiro, com a tabela do MEI. A devolução da CBS pra família de baixa renda também conta a partir de março (Comunicado Conjunto da Receita e do Comitê Gestor do IBS, 24/12/2026). Fica a regra: mudou uma data num guia, procurar o mesmo tema em todos os outros no mesmo dia.
11. **Notícia do órgão não substitui a norma.** A notícia do INSS diz que quem tem carteira assinada recebe o salário-paternidade da empresa. O Decreto 13.213 abre quatro exceções, pagas pela Previdência: doméstico, intermitente, empregado do MEI e jornada parcial abaixo do limite mínimo de contribuição. Entraram nos três guias que tratam do assunto.
12. **"Não achamos" também envelhece.** O guia do 13º dizia que não havia página oficial sobre o dia 20 em fim de semana nem sobre a parcela única. A notícia do Ministério do Trabalho de 02/12/2026, atualizada em 15/12, responde às duas, e o segundo leitor achou. Fica a regra: em toda conferência, procurar de novo cada item de "O que não conseguimos conferir", e não só mudar a data.
13. **Data de desconto é a última, e o texto tem de dizer isso.** No IPVA do Pará, "a primeira data é 5 de janeiro" parecia o começo do prazo. É o fim do primeiro desconto.
14. **A lista do Planalto, lida pela ementa, acha o que a busca não acha.** Duas leis de 28/12/2026 mexem em guias nossos e não estavam na lista de pendências: a 15.601 (contrato de primeiro emprego, com FGTS de 2% a 6%) e a 15.600 (salário do contrato de safra fora da renda do Bolsa Família). Fica a regra: na virada do mês, ler as listas de leis, decretos e medidas provisórias inteiras, pela ementa.
15. **Aviso antigo com informação superada se corrige, com a data da correção no texto.** O aviso de 29/11 sobre o 13º dizia que não tínhamos achado a regra do dia 20 em fim de semana. Ele ficou no ar, corrigido.
16. **Exceção que a lei deixa pra outra norma não é exceção pronta.** O guia do Cadastro Único dizia que a renda eventual ou sazonal fica fora da conta. O decreto e a portaria dizem "na forma" de uma instrução normativa, que não achamos. O guia passa a dizer a condição.
17. **Regra que vem de tribunal leva o selo "regra do órgão".** Nunca "prazo da lei", que é só da lei, nem "recomendação", que faz a obrigação parecer opcional. É o caso do dia 20 do 13º em fim de semana e, antes dele, dos 5 dias úteis da Súmula 548 do STJ.

## 31/12/2026, parte 150: o guia do salário mínimo de 2027 e a escala 5x2 com o dia exato

O decreto do salário mínimo saiu em 23/12/2026, e o tema é o mais buscado da virada: 208 sugestões no autocompletar do Google em 31/12. É pauta de começo de ano, fora da cota de guia novo da semana.

1. **Guia novo, `salario-minimo-2027-valor`:** valor do mês, do dia e da hora, quando cai na conta, quem não pode ganhar menos, o que sobe junto, os descontos e como o reajuste é definido. São 70 guias no site.
2. **O guia não calcula o líquido.** Diz a alíquota do INSS, que não há imposto de renda nessa faixa e que o vale-transporte tem teto de 6%, cada um com a lei.
3. **Piso estadual sem valor.** São Paulo, Santa Catarina e Rio Grande do Sul têm piso próprio em lei, e o de 2026 segue valendo até sair lei nova. O do Paraná foi fixado até 31/12/2026. Nenhum de 2027 foi achado, e número que muda por estado fica fora do guia.
4. **Prazo pra cobrar diferença de salário:** vale a CLT, art. 11 (últimos 5 anos, até 2 anos depois do fim do contrato). O art. 119 ainda fala em 2 anos e é anterior à Constituição.
5. **Escala 5x2:** o guia dizia "dezembro de 2026" e "dezembro de 2027", porque a emenda conta em meses. O dia está na Portaria MTE 2.041/2026, art. 16: 16/12/2026 e 16/12/2027. O STF manteve o começo por maioria, e sai do guia a frase que citava a liminar. A decisão foi lida na certidão do julgamento, porque a notícia não traz tudo: é a certidão que baixa de 1 ano pra 180 dias o prazo dos contratos com o poder público.
6. **Entraram as dúvidas que o Ministério do Trabalho respondeu:** 8h24 por dia na fase de 42 horas, valor da hora extra, banco de horas, folga no domingo, 12x36, quem folga só depois do ciclo de trabalho e o que fazer se a empresa não cumprir.
7. **Férias:** com 2 folgas por semana, a regra que proíbe começar as férias nos 2 dias antes do repouso passa a valer pra cada folga (Portaria 2.041, art. 4º, § 5º). Estava como "não verificado" nos dois guias.
8. **O título e a descrição da escala não mudam:** o guia está no teste de busca que fecha em 08/01/2027.
9. **32 guias diziam que o app não tinha o tema, e tem.** A frase agora diz que o guia também fica no app, pra consulta sem internet. Conferido contra a lista de guias do app, um por um.
10. **Lei nova que parece contrariar a Constituição entra como pergunta aberta.** A Lei 15.601/2026 escreveu até 44 horas por semana no contrato de primeiro emprego, e o limite geral é de 42 desde 16/12/2026. O guia diz as duas coisas, cita a notícia da Agência Câmara de que o contrato terá de se adaptar e conta que não achou explicação do Ministério do Trabalho.
11. **Contrato de primeiro emprego (Lei 15.601/2026).** O passo com quem pode ter, a condição de estudo e a duração fica no guia da carteira de trabalho, até existir guia próprio. Os de contrato de experiência, rescisão e aviso prévio davam como geral uma regra que não vale pra ele (perder a data na segunda prorrogação, indenização da metade), e ganharam a exceção.
12. **Prova de vida:** o guia dizia "novembro de 2026" sobre o bloqueio do benefício. Procurado de novo em 31/12/2026, sem portaria nova: a frase ficou com a data nova.
13. **O selo "regra do órgão" cobre mais do que norma.** Ele também marca regra de tribunal (a Súmula 548 do STJ) e página oficial de órgão (INPI, Receita). A legenda e a página de como conferimos passam a dizer isso.
14. **Selo trocado no guia da gestante:** o prazo pra pedir os 60 dias do Empresa Cidadã está na lei (Lei 11.770/2008, art. 1º, § 1º, I) e aparecia como regra do órgão, no site e no app. Os outros selos com lei na fonte foram relidos: só mais um estava errado, no mesmo guia, e mudou junto.
15. **Guia que muda ganha a data nova da conferência,** como a página de como conferimos promete. Cada passo continua com a data em que a fonte dele foi lida.

## 31/12/2026, parte 151: a data da conferência aparecia um dia antes no app

O passo do guia dizia "Conferido em 30/12/2026" pra fonte lida em 31/12. Valia pra todos os passos dos 49 guias do app, desde que a data entrou na tela. O site sempre mostrou o dia certo.

1. **Causa:** a data do guia não tem hora. Lida com `new Date()`, vira meia-noite no horário UTC, que no Brasil ainda é o dia anterior.
2. **Conserto:** a tela usa `dataBr`, a função que o app já usava na validade dos documentos.
3. **Trava:** um teste confere o dia de todos os passos e recusa tela que passe `consultadoEm` por `new Date()`. Os prazos da pessoa não tinham o erro: são guardados com a hora.

## 31/12/2026, parte 152: menos azul no site

A autora aprovou o site e fez um pedido: "eu só acho que tem muito elemento azul, de fundo azul [...] parece que tudo é chamativo, nem tudo ele deveria ser tão chamativo, porque não é o mais prioritário". A leva de 25/12 (parte 143) pôs cor em quase todo bloco, e a página perdeu o que chama primeiro.

1. **A regra nova:** azul de fundo é da prioridade da tela, e o resto vai em `fosco`. O desenho a pincel, o adesivo, o símbolo e o botão continuam com a cor deles. Nenhuma cor mudou em `design/tokens.json`, então o app segue igual.
2. **Fica em azul:** "Escolha o momento" na home, o topo do guia e da página do assunto, os cartões e o bloco do papel no topo da /app, o próximo prazo na tela do app, o dia mais recente em O que mudou e o botão principal.
3. **Virou `fosco`:**

| Onde | Era |
|---|---|
| Passos do guia | três azuis alternados |
| Cartões da página do assunto | quatro azuis alternados |
| Todos os guias | uma faixa de cor por assunto; agora a cor fica só no quadro do desenho |
| Prazos | cabeçalho e atalhos na cor do assunto |
| O que mudou | a coluna da data em azul de ponta a ponta; agora o bloco tem o tamanho da data e acompanha a leitura |
| Home, "Por que confiar" e as três promessas | cartões lilás e quadros em azul cheio |
| /app, "Tudo o que o app faz" | seis cartões em azul |
| "Como a gente confere", no fim do guia | bloco lilás |
| Rodapé | bloco azul-noite |

4. **Medido na página pronta, ponto a ponto, quanto dela é azul:**

| Página | Computador, antes | Agora | Celular, antes | Agora |
|---|---|---|---|---|
| Home | 20% | 10,6% | 28,9% | 16,6% |
| Todos os guias | 38,8% | 1,8% | 45,1% | 3,4% |
| Assunto (Casa) | 51,9% | 13,5% | 70,6% | 16,5% |
| Guia do bebê | 29,7% | 4,7% | 38,2% | 6,9% |
| Guia do salário mínimo | 43,6% | 4% | 55,1% | 5,4% |
| Prazos | 4,1% | 1,8% | 43,2% | 5,6% |
| O que mudou | 20% | 1,9% | 12,2% | 4,1% |
| O app | 24,5% | 9,1% | 36,1% | 14,7% |

5. **Morte e luto** usa o mesmo `fosco` nos passos e nos cartões. O topo cinza, sem gente, não mudou.
6. **Todos os guias, Prazos e Sobre** ficam sem nenhum bloco azul grande: ali quem chama é o título de duas cores e os desenhos.
7. **Conferido:** 45 testes de unidade; os blocos medidos em 320, 360, 375, 390, 430, 768, 1024, 1280 e 1440 px (nada rola pro lado, contraste, palavra sozinha, texto em cima de desenho); cliques e toques de verdade em 390 e 1280.

## 31/12/2026, parte 153: o app em lista e em blocos, com um azul por tela

Depois do site (parte 152), a autora pediu a mesma volta no app: "é criar o design do app bebendo daquele Pinterest [...] a mesma coisa que a gente fez com o site". Viu três direções em imagem (blocos neutros, lista com quadro, tudo branco com número azul) e misturou duas: "gostei da Central em formato de lista [...] no restante, como o acervo, que a pessoa clica, quando ela abre também o perfil da pessoa, fica melhor os blocos do que a lista [...] mudei de casa, que acho que basicamente é o guia, é bem melhor no formato de lista". E deixou a regra pra achar: "tem que ver onde funciona melhor".

1. **A regra que saiu disso:** o que se compara é **lista** (prazo e passo têm nome comprido, data e quanto falta, e o olho desce por uma coluna só); o que se abre é **bloco** (um lugar ou uma pessoa, com nome curto e uma contagem).

| Tela | Formato | O azul da tela |
|---|---|---|
| Central, Prazos da lei, prazos de uma pessoa | lista | o próximo prazo |
| Guia aberto | lista, com o círculo de marcar na ponta | o próximo prazo |
| Aba Acervo | blocos neutros | Documentos |
| Perfil | blocos neutros | o próximo prazo da pessoa; sem prazo, Documentos |
| Pessoas e pets, O que aconteceu? | blocos neutros | nenhum |
| Guias | blocos neutros | o primeiro, que na busca é o que mais bate |
| Prazo aberto | como estava | o bloco do prazo |
| Formulários | como estavam, com o alto em `bloco-claro` | o botão |

2. **Um azul por tela.** Medido ponto a ponto na tela do celular (390 px), com os mesmos dados: Central de 57% pra 26%, Acervo de 45% pra 22%, guia aberto de 62% pra 27%, perfil de 68% pra 20%, O que aconteceu? de 54% pra 12%; no computador (1280 px), a Central foi de 67% pra 20%.
3. **Escolhido e aberto** passaram de azul cheio pra `bloco-claro` com texto `no-escuro`: chip do filtro, aba da barra de baixo, linha da barra lateral, linha da lista. A barra lateral ficou branca.
4. **O que passou tem grupo próprio** na Central, do mais recente pro mais antigo. Antes vinha misturado, na ordem da data, e o que passou faz meses ficava na frente do que vence semana que vem.
5. **A etiqueta do tipo de prazo está em toda linha e no nome falado**, porque recomendação nunca passa por obrigação.
6. **Luto na Central:** quando só há prazo de luto, o bloco grande mostrava gente com bicho e adesivo amarelo, contra a regra da casa. Agora é `bloco-noite` com a flor.
7. **Saiu:** os atalhos do fim da Central (Documentos e Guias estão na barra de baixo; seguem na Central sem prazos) e "Vence em breve" no perfil de gente, porque a validade já entra em Prazos. Na aba Acervo ele continua.
8. **Conserto no caminho:** o passo do guia não dizia pro leitor de tela, no navegador, se estava aberto ou fechado (o `accessibilityState` não vira `aria-expanded` no React Native Web 0.21).
9. **No site mudou só a imagem do app:** a Central de exemplo (`TelaCentral.astro`, na home, no fim do guia e na /app), o guia de exemplo da /app, as imagens do README e as de compartilhar agora mostram o app como ele é. Os guias do site seguem iguais. O desenho de cada passo sai da regra que os dois dividem; na lista do app, o que o site deixa sem desenho pra não repetir ganha o dele (`logic/desenhoDoPrazo.ts`).
10. **Quebra de linha:** a data, o "há 3 dias" e o que está entre parênteses descem inteiros (`logic/texto.ts`).

## 31/12/2026, parte 154: documentos em pastas, o ano em faixas e o documento com capa

A autora viu seis detalhes em imagem, antes e depois, tirados da mesma referência da parte 153, e respondeu por número: 4, 6 e 8 entram; 5, 7 e 9 não. E pediu: "deixa o prazo de lei reto em vez de inclinado".

1. **Documentos em pastas (4).** A tela abre numa pilha de pastas, uma por família, na cor que os cartões daquela família já tinham. Cada uma diz o nome, o que tem dentro e o que vence primeiro, e quantos são. Tocar abre os cartões daquela família, que não mudaram; voltar traz as pastas. **O cartão continua vindo direto** quando a pasta seria um toque à toa: buscando, com uma família só, no perfil de alguém e em "Vence em breve". No computador o primeiro documento continua abrindo ao lado, com a pasta dele marcada.
2. **O ano em faixas (6).** No fim da Central, "4 feitos em 2026" e uma faixa por assunto, do maior pro menor, com a largura na proporção. Conta prazo concluído e passo de guia marcado, pelo dia em que foram feitos no relógio do aparelho. Desmarcar tira da conta. Segue o filtro de pessoa. Sem nada feito, não aparece. **Em janeiro, enquanto o ano novo não tem nenhum, fica o que acabou**: senão a conta sumiria na virada. Luto entra como os outros, em cinza e com a flor. Não é botão, não tem meta nem sequência.
3. **O documento com capa (8).** Abrir um documento mostra a cor da família, o desenho do tipo (volante na CNH, passaporte no passaporte) e um cartão branco com nome, dono e validade, no lugar do título "Editar documento". Tocar numa resposta tira a capa e volta o título, pra pergunta ficar perto do teclado.
4. **O adesivo do tipo de prazo ficou reto**, na Central, no prazo aberto e nas telas do app que o site mostra. Os adesivos que não são prazo ("IPVA 2027" na home, "novo" em Novidades) seguem inclinados.
5. **Quebra de linha:** a sigla entre parênteses no fim do nome não entra no resumo da pasta, e a data da linha não parte mais no meio do ano em 320 px (`logic/texto.ts`).

O que ela recusou não volta sem pedido: 5, 7 e 9 da folha de 31/12.

## 31/12/2026, parte 155: quadros, álbum, pastinhas, assuntos e carteirinha

Segunda leva de antes e depois, com a mesma referência. Ela respondeu por número: 10, 11, 12, 15, 16 e 17 entram; 13 entra com um desenho só ("deixa apenas 1, o carro exemplo"); 14, o perfil com capa, não.

1. **Guardar documento em quadros (10).** "Qual documento é?" mostra os 18 tipos com o desenho de cada um, em duas colunas (três com largura). No quadro o nome vai curto ("Documento do carro"); o leitor de tela ouve o nome inteiro. Vale também na conferência do importar vários.
2. **Os essenciais em álbum (11).** O guardado ganha a cor da família e o desenho; o que falta fica em contorno tracejado, com o + e "Não tem"; o que a pessoa não tem fica cinza, com "Tem". A ordem agora é fixa: antes, o que faltava subia, e num álbum cada um precisa ter o seu lugar.
3. **Pastinhas na aba Acervo (12)**, no lugar da lista "Documentos por tipo". É o mesmo contorno das pastas da tela Documentos (`logic/contornoDaPasta.ts`).
4. **Um desenho por pilha (13).** Só o cartão de baixo, o único à vista por inteiro, leva o desenho do tipo. Em cima do nome, só de quem é: o tipo entra quando o nome escrito não diz qual documento é ("Bia, certidão de nascimento" em cima de "Papel do cartório").
5. **Guias por assunto (15).** Oito quadros embaixo da busca: Todos, Família, Casa, Trabalho, Trânsito, Consumo, Documentos e Luto. Cada guia do app está em um assunto só, e um teste cobra isso de guia novo. A busca continua em todos. Luto fica em cinza, sem azul.
6. **A ficha de emergência em carteirinha (16).** Tipo sanguíneo em letra de 84, alergias por inteiro, o contato com "Ligar" (só em aparelho de toque; no computador fica o número) e, embaixo, o que ainda falta, cada linha abrindo a pergunta dela. "Mudar as respostas" abre a lista de antes. Texto comprido desce de linha e nunca sai cortado: é uma tela pra outra pessoa ler com pressa. O rosto leva só a inicial, sem buscar o perfil. A ficha continua sem sair do aparelho.
7. **Pastas vazias (17).** O perfil sem documento mostra as pastas dele, tracejadas, no lugar de "Nenhum documento nesta lista agora". Saem dos essenciais: criança tem Escola, cão e gato têm RG Animal, e o que a pessoa marcou "Não tem" não vira pasta. A pasta abre o documento novo só com os tipos dela, e "Ver todos os tipos" traz os outros. Quem morreu não recebe pasta vazia.

O que ela recusou não volta sem pedido: 14 da segunda folha de 31/12.

## 01/01/2027, parte 156: o mês, os documentos do guia, a foto inteira, a busca, mandar um prazo, os selos e as boas-vindas

Terceira leva de antes e depois. Ela respondeu por número e as nove entram: 18 a 26. A 26 veio em branco nessa resposta e ela disse "sim" depois, no mesmo dia.

1. **Lista ou Mês na Central (18).** O dia com prazo fica marcado, o do próximo tem contorno, e tocar nele mostra só os prazos daquele dia. Os meses vizinhos aparecem pelo nome, embaixo, e só quando têm prazo entre eles e hoje. A escolha fica guardada no aparelho.
2. **Os documentos do guia conferidos com o Acervo (19).** "Você já tem 3 dos 4 no Acervo." A lista de quais itens entram é **escrita à mão** (`logic/documentosDoGuia.ts`), guia por guia, e não sai de busca no texto: "falta guardar" é uma afirmação, e o app não afirma o que não sabe. Fica de fora item que é de outra pessoa, dois documentos juntos, o que só vale pra alguns, senha, protocolo, contrato e apólice; esses seguem na lista comum. O app diz "guardado", nunca "atualizado": quando o guia pede o novo, acrescenta "confira se é o novo". Contam os documentos de quem é o guia e os da família, nunca os de outra pessoa. Guia de luto fica como era.
3. **A foto em tela cheia (20).** Só abre no toque, porque a capa esconde a foto de propósito. Foto deitada vira em pé no celular. Diz "1 de 2", e não "frente": o app não sabe qual é qual. O número vem embaixo com "Copiar", e nos documentos com que se identifica alguém vai o aviso de que a foto não vale no lugar do papel. HEIC e PDF continuam abrindo como arquivo.
4. **A busca chega com algo (21).** Ao tocar no campo: o que foi procurado (até cinco, com "Limpar"), o que vence primeiro e os tipos. As palavras procuradas ficam na tabela `config`, que **não entra na cópia nem na sincronização**, e somem com "Apagar todos os dados".
5. **Mandar um prazo (22).** Vira imagem, feita no aparelho, e quem escolhe pra onde vai é a pessoa. **O nome de quem é começa desligado.** O documento vai pelo tipo ("CNH"), nunca pelo nome que a pessoa escreveu, que pode ter o nome de alguém. Dose de vacina não tem "Mandar": o que a pessoa anota em Saúde não sai por aqui. O arquivo se chama sempre `prazo-acervo.png`. A imagem fica pronta antes do toque, porque o navegador só deixa compartilhar logo depois dele; onde não dá pra compartilhar arquivo, o botão diz "Baixar a imagem".
6. **As doses em selos (23).** A data no carimbo, inteira, só mês e ano, ou só o ano; sem data, diz isso. Ao lado, a próxima que está escrita na carteira, em contorno, até a dose seguinte com o mesmo nome ser anotada. Lote e marca ficam a um toque. A frase "ele não calcula reforço nem diz se está em dia" continua.
7. **"Como funciona" numa tela só (24)**, no lugar dos três passos. O leitor de tela ouve a frase inteira, sem os desenhos.
8. **Central sem prazo (25).** Pra quem nunca marcou nada, pergunta "O que aconteceu?" e mostra cinco momentos e "Ver todos". Pra quem já resolveu tudo, continua "Nada pendente.".
9. **Um fio branco entre os cartões da pilha (26).** Dois documentos da mesma família têm a mesma cor e pareciam um só. As cores, a altura e a parte à vista não mudam.

**Só no navegador por enquanto:** "Mandar" e "Copiar". No app de loja pedem módulos novos no binário, e os botões não aparecem (`logic/imagemDoPrazo.ts`, `logic/copiar.ts`).

## 01/01/2027, parte 157: os 18 guias que faltavam no app, e o dia de exemplo em 2027

Ela pediu os dois ("sim, faz todos").

1. **O app tem os mesmos guias do site.** Entraram os 18 que só existiam lá, com 494 passos: adoção, alistamento militar, antecedentes criminais, Cadastro Único, calendário do INSS, contrato de experiência, declaração anual do MEI, feriados, férias, fim da escala 6x1, IPVA, Juizado Especial, justa causa, material escolar e matrícula, MEI e Simples em 2027, reforma tributária, revisão da aposentadoria e salário mínimo. O app vai de 49 pra **67 guias**; o site tem 70 páginas porque 3 delas usam um guia que já era de outra. Ela tinha ouvido "20 guias": a conta certa é 18.
2. **Um lugar só.** Os passos mudaram de casa, do site pra `app/src/data/guias/`, e o site puxa cada um com `de:`. Nenhum texto foi reescrito, e nenhuma data de conferência mudou. Conferido: das 141 páginas do site, só a do app mudou, na conta de guias e de passos. **Quem atualizar um desses guias mexe no arquivo do app**, e o app precisa ser publicado junto com o site.
3. **Prazo automático em 4 deles**, só onde ele conta da data que o guia pergunta: 90 dias da certidão de antecedentes, 24 meses do Cadastro Único, 24 meses das férias (contados do começo do período aquisitivo) e 10 dias da rescisão por justa causa. Os outros 14 são de consulta.
4. **Busca e documentos.** Cada guia novo ganhou as palavras de quem procura ("quartel", "nada consta", "CRAS", "6x1"). Cadastro Único e revisão da aposentadoria conferem com o Acervo os documentos que o guia pede.
5. **Página do app:** o dia de exemplo era 31/12/2026 e agora é **11/03/2027**. As contas continuam fechando (bebê de 28/02, registro em 15/03, plano de saúde em 30/03, CNH em 26/03). Vale também pra chamada do app no fim dos guias.

## 01/01/2027, parte 158: o celular desenhado saiu do "Tenho direito?"

Ela: "esse celular tem que sair da aqui", "já nem combina com o estilo novo do Acervo". Ela já tinha recusado a mesma simulação em 25/12, e a página ficou esperando a escolha de um desenho novo.

1. **Saiu agora, sem esperar o desenho novo:** o celular com o resultado de exemplo, as três leis em volta e os fios. Ficam o título, a frase e os dois botões. As leis e as datas de leitura continuam em "As regras de cada benefício", na mesma página.
2. **"Como funciona" toca ao abrir.** A seção subiu pra primeira tela, e a linha só começava depois de rolar: o lugar dos números ficava vazio.
3. **Continua aberto:** qual dos três desenhos de 25/12 entra no topo e nas perguntas.
4. **Regra:** o que ela recusou sai do ar no mesmo dia, mesmo sem o substituto pronto.

## 01/01/2027, parte 159: uma ficha de emergência pra cada pessoa

Ela pediu a lista inteira ("sim, faz todos").

1. **Cada pessoa viva do Acervo pode ter a sua ficha.** A de quem usa o celular continua a mesma, na aba Ficha; quando há mais alguém cadastrado, pílulas em cima trocam de pessoa. O perfil também ganhou a linha "Ficha de emergência".
2. **Pet não entra:** a ficha de saúde dele já cobre, e a carteirinha é feita pra socorro de gente.
3. **Tela de bloqueio só pra dona do celular.** A ficha de outra pessoa nunca aparece ali.
4. **Nenhuma ficha sai do aparelho,** a nova inclusive: nem na cópia, nem na sincronização paga. Apagar o perfil apaga a ficha dele. Consequência: quem troca de celular preenche de novo.

## 01/01/2027, parte 160: os documentos do pet

1. **Sete tipos novos:** atestado de saúde animal, Certificado Veterinário Internacional (CVI), passaporte de cão ou gato, comprovante do microchip, comprovante de castração, pedigree ou termo de adoção, e receita ou exame.
2. **Quem não tem pet não vê nada disso:** a lista continua com os 18 de antes. No perfil do pet vêm só os dele, com "Ver todos os tipos". RG Animal, CVI e passaporte aparecem só pra cão e gato.
3. **De onde vieram:** perguntas frequentes do Ministério da Agricultura sobre viagem com cães e gatos, lidas em 01/01/2027. O atestado é pedido na viagem dentro do país, o CVI a cada viagem pra fora, e o passaporte exige microchip e 90 dias de vida.
4. **O app não calcula validade** de atestado nem de CVI: a pessoa põe a que está no papel.
5. **Na leitura da foto,** o passaporte de cão e gato e o CVI são reconhecidos pelo nome oficial e só podem ser de um pet.

## 01/01/2027, parte 161: as campanhas de vacinação

Decididas em 21 e 22/12 (partes 114 e 120): vem ligado, a pessoa desliga no perfil, e antes da data oficial sai como previsto.

1. **Três campanhas:** gripe, multivacinação e raiva. Entra quem está na idade em algum dia da campanha; a da raiva é de cão e gato. Quem morreu fica fora, e adulto fora das idades não vê a seção. Gestante e os outros grupos da gripe ficam sem aviso, porque o app não pergunta isso.
2. **Onde aparece:** sempre na tela Vacinas do perfil; na Central, de 15 dias antes até o fim. No app de loja, um aviso às 9h do primeiro dia. Não é prazo: não entra na contagem nem no calendário.
3. **Previsto diz a época, nunca o dia:** "Prevista pro fim de março. A de 2026 foi de 28/03 a 30/05." Quando a data do ano sair, entra uma linha em `JANELAS` (`app/src/logic/campanhas.ts`) e o app é publicado.
4. **O estado é perguntado ali mesmo,** porque a data muda. Quem ainda não disse usa o de "Eu". A idade, a espécie e o estado não são mandados pra buscar campanha nenhuma: a conta é no aparelho.
5. **Só data lida em fonte oficial, ou na Agência Brasil quando é ela que traz.** Da raiva, cinco: BA, AL, DF, RJ e MS. A data do RJ e a da multivacinação vêm da Agência Brasil; em Alagoas, não conferi se a campanha foi prorrogada. Pra 18 estados não achei data estadual de 2026, e a tela diz que a prefeitura informa. PR, RS, SC e SP não fazem, segundo o Ministério da Saúde. Gripe no Norte fica sem data: as fontes oficiais não batem (o Ministério fala em janeiro, o Acre em novembro).
6. **Dose anotada desde o começo da campanha tira o aviso daquela pessoa.** O app não diz que ela está em dia.

## Decisões abertas
1. Pontas que ficaram sem fonte mesmo na reconferência de 18/11 (listadas em cada arquivo, seção "Não verificado"): texto literal de algumas IN/resoluções bloqueadas por CAPTCHA ou login, data exata de 2026 do calendário eleitoral (TSE bloqueou leitura automatizada), prazo médio real de análise de marca no INPI.
2. **Crescimento orgânico (plano de 29/11, seção 7):** quem aparece como responsável pelo site, leva de perguntas nos 28 guias, próximos guias pela procura, DOI no Zenodo.
3. **Exemplo anotado no /app (ideia dela, 04/12/2026):** o passo em células com nota ao lado, que saiu da home na parte 50, "pode até funcionar melhor lá na página do app". O código está na main f5ef708, `site/src/pages/index.astro` (dados `campos` e a `figure.anat`, linhas 38 a 51 e 92 a 123; CSS `.anat` e `.an-*`). Sem mudança no /app por ora. Na prancha da parte 64, escolha 16, como marcador numerado na lista e na tela; ela escolheu 16A (sem marcadores, parte 68), então no /app fica fechada.
4. **Revisão de design de 21/12, o que ficou pra depois (parte 111).** Das 26 recomendações, 23 entraram. Ficaram: grão nos ícones no navegador (item 13; os ícones de tema do app têm só a tremida), o ícone "Lemos a fonte" desenhado à mão (item 25) e o "Ver o resultado guardado" só pra quem guardou (item 26). Relatórios `design-site1.md`, `design-site2.md` e `design-app.md` na pasta de notas do chat "[Acervo] App".

## Resolvidas, fora de dúvida
- **Nome:** Acervo (05/10/2026, reconfirmado 10/11).
- **Recorte da v0.1:** família como herói, guias filho/sinistro/multa (05/10/2026, reconfirmado 10/11).
- **Licença do código:** GPL-3.0 no app, AGPL-3.0 no servidor de sync, sem CLA (05/10 e revisado em 12/11/2026).
- **Licença dos dados de regras:** CC BY-SA 4.0 (20/11/2026).
- **Estados do primeiro pacote:** Pará e São Paulo (05/10/2026, reconfirmado 10/11).
- **"Notas" no radar distante:** removido, não é mais dúvida (10/11/2026).
- **Repositório GitHub:** já se chama `acervo`, renomeação feita.
- **Sync cifrado de ponta a ponta:** sim, implementado e testado (12/11 decisão, 22-23/11 pagamento único + arquitetura, 24/11 código e teste de ponta a ponta).

## 01/01/2027, parte 162: "Tenho direito?" com os três desenhos juntos

Ela recebeu os três desenhos de 25/12 em imagem e aprovou os três ("faz", "sim", "sim"). Onde dois pediam coisas diferentes pro mesmo lugar, ficou o primeiro.

1. **Topo (desenho 1):** um bloco azul com o título e uma pessoa de um lado e a primeira pergunta já na caixa branca do outro. Quem chega responde sem rolar. A cena muda a cada pergunta: seis cenas da coleção, uma por pergunta.
2. **Respostas (desenho 3):** cartões grandes. Pessoas da casa em seis cartões com bolinhas; o "6+" abre o menos e o mais, porque a renda por pessoa usa o número exato. Sim, Não e Não sei em cartões largos com desenho. A fila de seis desenhos no alto mostra onde a pessoa está, no lugar da linha com o ponto.
3. **Resultado (desenho 2):** abre com um bloco azul que diz "Pelas regras, 3 sim e 2 não" e, embaixo, um bloco por benefício com o motivo, o guia e a lei. Sim em `bloco-ceu`, talvez em `bloco-claro`, não em `bloco-cinza`, e a etiqueta branca sempre diz por escrito. O sexto bloco é "Mudar as respostas": o botão solto saiu.
4. **Um azul por vez:** com o resultado na tela, o bloco do topo clareia e vira "Suas respostas".
5. **A conta aparece na pergunta 2:** "R$ 800 dividido por 4: R$ 200 por pessoa. É esse valor que as leis comparam."
6. **Saiu o "Como funciona" em 1, 2 e 3.** O topo já é o passo 1, e ela recusou esse formato na página do app (parte 148). O que ele dizia de único ("a conta é feita no seu celular, as respostas não saem dele") ficou embaixo do bloco.
7. **Ficou de fora:** o resultado de exemplo no topo (desenho 2) e o topo com botão e adesivo (desenho 3), porque a pergunta ocupa o lugar. O exemplo continua em `/tenho-direito?exemplo`.
8. **Não mudou:** as perguntas, as regras, a conta, o cofre e o que sai do aparelho. Sem script, as seis perguntas aparecem em lista.
9. **Peso:** só a primeira cena vem na página. As outras são arquivos (`/cenas/nome.svg`) e cada uma é buscada uma pergunta antes.

## 01/01/2027, parte 163: perguntas frequentes são a última seção da página

Na página do app, as perguntas vinham antes do celular e do "Sem conta e sem nuvem", e ela achou estranho: pergunta frequente é fim de página. No "Tenho direito?" era igual, com "O Acervo tem muito mais" depois delas.

1. Nas duas páginas, as perguntas são agora a última seção, logo acima do rodapé. O convite (com os botões) vem antes.
2. Nenhum texto mudou.
3. Nos guias, a ordem continua a mesma por enquanto: depois das perguntas vêm "Quando procurar ajuda", o convite do app e o "Veja também".
4. Saiu de baixo do bloco do "Tenho direito?" a frase "A conta é feita no seu celular. As respostas não saem dele.": "conta" ali se lia como cadastro. Na chamada do início do site a frase virou "As respostas ficam no seu celular". Embaixo do bloco fica só a linha do resultado guardado, pra quem já guardou, e o link das regras. Que as respostas não saem do celular continua dito nas perguntas frequentes e no cartão de guardar.

## 01/01/2027, parte 164: oito melhorias, seis no site e duas no app

Ela viu o antes e o depois de cada uma em imagem e aprovou as oito, com uma ressalva na primeira.

1. **A chamada do app perdeu o celular desenhado** (início e fim dos guias). Agora é um bloco azul com a pessoa no pé e dois avisos do app por cima. Nos guias de luto ele é cinza, sem gente e sem aviso. **O celular do fim da página do app fica**, a pedido dela ("no final da página do app, quero este celular ainda").
2. **"E mais", na página do app:** as 17 frases seguidas viraram cinco blocos que abrem: Pessoas e pets, Saúde e vacinas, Documentos, Avisos e Guias. Saúde e vacinas vem aberta. Nenhuma função saiu; quatro frases ficaram mais curtas pra caber.
3. **Prazos:** quatro prazos que correm rápido no alto, só o primeiro azul, cada um com link pro passo. O número, o tipo e o link vêm do passo; se ele mudar, a montagem do site para. E todo assunto começa fechado também no computador. Sem script e na impressão, tudo aberto.
   - O quarto mudou de texto em relação à imagem aprovada. Lá estava "corrigir o cadastro do nome sujo"; o guia diz que a correção é imediata e que os 5 dias úteis são pra avisar os outros. Ficou o do mesmo guia que é mesmo um prazo de 5 dias úteis: o credor tirar o nome depois do pagamento, com a etiqueta "regra do órgão".
4. **O que mudou:** filtro por tipo, com a contagem. Filtrado, o dia conta só o que mostra e o dia vazio sai.
5. **Página que não existe:** busca dos guias e três atalhos, no lugar do botão sozinho.
6. **Imagem de compartilhar:** a cor do assunto de fundo, gente ou objeto grande e um prazo só em caixa branca, com o tipo. O prazo sai da linha do tempo: o primeiro que diz um tempo, ou o primeiro com data. Em 17 guias a regra escolheria um que confunde quem só vê a imagem, e o marco vai pelo nome (`ESCOLHIDO`, em `site/src/lib/og.ts`). Guia sem linha do tempo não ganha prazo inventado: diz quantos passos tem. Luto em cinza, com a flor.
7. **Novo documento, no app:** o cartão aparece depois do tipo e vai se preenchendo: nome, validade, quantos dias faltam, quantos arquivos. Validade que já passou diz "venceu em". O número do documento nunca aparece nele. Em tela de menos de 740 px de altura ele encolhe, e com menos de 600 não aparece, pra o "Continuar" não ir pra baixo da barra.
8. **Central no computador (onde o conteúdo tem 700 px ou mais, sem contar o menu do lado):** a lista e o mês juntos, sem o "Lista / Mês", que continua no celular. Embaixo do bloco azul, os documentos que vencem primeiro, na cor de cada um: três, ou dois onde a data não cabe. O vencido vai pro fim da fila, porque já está em "A data já passou".

## 01/01/2027, parte 165: o "Tenho direito?" não guarda mais o resultado

"tira essa porra de resultado guardado, usuário não vai precisar olhar isto". Saiu da página o link "Ver o resultado guardado" e também o bloco de guardar com e-mail e código: sem ter onde olhar depois, guardar não serve pra nada. A pergunta frequente responde só "Não. As respostas ficam no seu celular e nunca saem dele."

O cofre da Terminal 3 continua **só** em `/tenho-direito?exemplo`, o endereço de demonstração que já está no README do projeto do grant, com a avaliação em aberto. Nenhuma página que a pessoa usa leva até ele; a de privacidade explica o que ele manda e pra onde. Quando a avaliação acabar, dá pra apagar de vez com `TENHO_DIREITO_COFRE` em false e os arquivos listados em `site/src/data/config.ts`.

## 01/01/2027, parte 166: o adesivo é recortado à mão

Palavras da autora, com a foto do "IPVA 2027" na página inicial: "tem que deixar ele como se fosse tipo um adesivo [...] levemente menor se comparado ao título do lado [...] um estilo meio de adesivo, um pouco desenhado à mão". E depois: "onde tiver esse complemento [...] tipo um segundo elemento, pode colocar nesse mesmo estilo todos".

1. **O desenho:** papel branco em volta, contorno de pincel que engrossa e afina, amarelo por dentro e uma sombra curta. A borda é torta de propósito, e sempre a mesma: não muda a cada abertura.
2. **Uma conta só** pro site e pro app (`app/src/logic/adesivo.ts`); no site a peça é `Adesivo.astro`, no app é `Adesivo`, em `Bloco.tsx`.
3. **Onde:** "IPVA 2027" na página inicial, "novo" em O que mudou, "prazo da lei" na página do app, na Central de exemplo, na Central, no prazo aberto e no próximo passo do guia, no app.
4. **Menor que o título do lado**, em toda largura.
5. **O tipo do prazo continua reto** (parte 154). Os outros seguem tortos.
6. **Não viram adesivo** as contagens brancas ("5 guias", "7 mudanças"): são a informação do bloco, e aparecem em todos. O adesivo é um por tela, e luto segue sem nenhum.

## 01/01/2027, parte 167: folga entre a etiqueta e o desenho

Palavras da autora, com a foto do bloco "Todos os prazos": "esse calendario diminui um pouco seu tamanho pra ter uma folga de espaço do botao".

1. **O calendário** foi de 104 px pra 88 px no computador. A folga até a etiqueta "409 prazos" foi de 7 px pra 21 px.
2. **Os outros blocos foram medidos** em 24 larguras, de 320 a 1680 px, pela imagem da página. A sacola, o carro, o capim da Casa e a sombra de Documentos também encostavam, e diminuíram.
3. **Regra:** entre a etiqueta branca e o desenho sobram pelo menos 12 px, em toda largura. Vale também com a letra reserva, que aparece na primeira visita e é mais larga.

## 01/01/2027, parte 168: busca com desenho, cadernetas e perguntas que se respondem com um toque

Leva 35 a 42 de antes e depois. Palavras da autora: "Todos entram", "o que o Acervo é podia ser uma linha única, e o que o Acervo não é também, um debaixo do outro", "onde precisar colocar frente e verso, coloca assim nesse estilinho".

No site:

1. **Busca (35):** antes de digitar, seis momentos em quadros com desenho; no resultado, o desenho do assunto ao lado do título. As setas andam na grade, e Enter com o campo vazio não sai da página. Os desenhos vêm num arquivo só, baixado quando a busca abre.
2. **Os três motivos (36)** viram três blocos neutros, cada um com o botão dele no pé, em branco.
3. **Um passo por dentro (37):** o passo aparece como está no guia, com marca-texto no que importa, e quatro notas numeradas embaixo. Saíram os fios.
4. **Sobre o Acervo (38):** "O que o Acervo é" e "O que o Acervo não é" na linha inteira, um debaixo do outro; os outros quatro em duas colunas. Só o primeiro tem cor.

No app:

5. **De quem é? (39):** um quadro por pessoa, com o rosto e a idade, e a casa pra "Da família". Ao marcar um evento, tocar já leva pra data, e quem já tem data marcada aparece dito no quadro, antes do toque. "Outra pessoa" cadastra sem sair dali. No documento e na importação são os mesmos quadros, com "Continuar", porque ali um já vem escolhido.
6. **Quando foi? (40):** os últimos sete dias numa fila. "Outra data" abre os três campos embaixo, e tocar num dia fecha. Onde a data é de meses atrás ou do futuro (validade da CNH, período de férias, última atualização do cadastro), a tela abre direto nos campos.
7. **Caderneta aberta (41):** duas páginas lado a lado, com linhas e um + enquanto falta a foto. Vale na carteira de vacinação, no documento de duas faces (RG, CNH, título, cartão do SUS, carteirinha, carteira de trabalho, RG Animal) e na importação. O bloco tem a cor do documento. Da terceira foto em diante, outra caderneta embaixo.
8. **Qual é a frente:** a página que a pessoa tocou; senão, o que o nome do arquivo diz ("rg-verso"); senão, a ordem. A foto em tela cheia diz qual das duas está aberta. A capa do documento continua mostrando o desenho, nunca a foto (parte 154).
9. **Ajustes em blocos (42):** a cópia continua sendo o único bloco com cor. Instalar e a cópia da saúde ocupam a linha inteira, com a frase, porque a pessoa precisa saber o que acontece antes de tocar. Apagar fica sozinho no fim.

## 01/01/2027, parte 169: a mesma folga nos blocos do app

A parte 167 abriu a folga entre a etiqueta branca e o desenho na página inicial do site. No app o defeito era o mesmo: medidos Acervo, perfil, Guias e Ajustes em seis larguras, 275 blocos tinham menos de 12 px, e em 320 "Vence em breve" passava por cima do calendário.

1. **Conta nova:** `desenhoAoLado` deixa 22 no lugar de 12, o que dá pelo menos 12 px à vista no celular. De 768 em diante deixa 34, que dá pelo menos 20.
2. **Tela estreita:** quando não sobra lugar pra um desenho de 32, ele sobe pra cima da etiqueta e o bloco cresce, com folga também embaixo do título.
3. **Texto menor:** "1 em 30 dias" virou "1 vence". O nome do bloco já diz "Vence em breve".
4. **Guias em 320:** o bloco fica só com o título e a etiqueta, que o desenho ao lado sairia com menos de 28.
5. **Passo sem círculo de marcar:** o nome ia até a borda da tela; agora para antes.

## 01/01/2027, parte 170: lista de guias só com texto, respostas num toque e documento que diz o que falta

Leva 43 a 50 de antes e depois. Sobre os Guias no computador, a autora disse "achei um pouco poluído" e "tá ícone demais mesmo". Entraram a 43 e da 46 à 50. A 44 (tirar os desenhos só do guia aberto) e a 45 (guias em blocos por assunto) foram recusadas.

1. **Guias (43):** os desenhos ficam só nos oito quadros de assunto do topo. Embaixo é lista: o nome do guia e quantos passos ele tem. Saiu o bloco azul grande, "porque ele não é útil". Dentro do guia nada mudou: os passos continuam com desenho.
2. **Tipo sanguíneo (46):** oito quadros e "Não sei". Tocar responde e já vai pra próxima pergunta. "Não sei" não aparece na tela de bloqueio nem no widget. Quem tinha escrito de outro jeito vê o que escreveu e escolhe.
3. **Doses por vacina (47):** um bloco por vacina, com a conta e os carimbos em fila, da mais antiga pra mais nova. O + anota outra dose da mesma vacina, com o nome já respondido; quando a carteira traz a próxima data, ela aparece embaixo do +. O Acervo continua sem calcular reforço.
4. **Quando foi a dose? (48):** os sete dias da parte 168, com "Outra data" e "Não sei a data". Nenhum dia vem marcado, porque a dose que se anota costuma ser antiga, e a data de hoje entraria sem querer.
5. **O que falta no documento (49):** "Falta guardar" vem antes das respostas: a caderneta com frente e verso, e um bloco tracejado pra validade ou número. Ao lado, "Ou o PDF", porque a CNH digital vem assim e as páginas só aceitam foto. Só pede o que aquele tipo de documento tem. Depois que entra, o bloco some. CPF e carteira de trabalho não pedem número.
6. **Já renovei (50):** no aviso de documento, "Marcar concluída" deixava a data velha no documento. Agora são duas perguntas, a validade nova e a foto nova. A validade troca o aviso na hora. A foto antiga fica guardada, com o nome "Antes da renovação", ou sai, e quem decide é a pessoa. Pular a primeira pergunta conclui o aviso, como antes.
7. **Documento aberto em duas abas:** a tela lê o banco de novo quando a pessoa volta pra ela. Sem isso, salvar outra resposta devolvia a validade de antes da renovação. Com uma pergunta aberta, o que está sendo respondido não muda.

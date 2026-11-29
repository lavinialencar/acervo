# Rascunhos de post pra comunidade (sem anúncio)

Texto pronto, nenhum postado. Parte do plano "Comunidade, não anúncio" já fechado em
`descricao-lojas.md`. Cada post tem um pré-requisito antes de ir ao ar, listado no
começo da seção.

## TabNews

**Pré-requisito antes de postar:** o repositório `acervo` no GitHub está privado até
a revisão de dado pessoal (`DECISOES.md`, linha 27). Sem repo público não tem link
pra mostrar o código, e é exatamente isso que o público do TabNews vem ver. Também
precisa do site no ar (`site/index.html`), ainda não publicado.

**Título:**
> Acervo: app de papelada da vida adulta, local-first, sem conta, código aberto

**Corpo:**

```markdown
Fiz um app pra resolver um problema meu: toda vez que alguma coisa muda na vida
(nasceu um filho, bati o carro, troquei de endereço), tem um prazo em algum lugar
que eu não sei que existe até estourar.

O Acervo guarda a papelada e os prazos de 12 eventos da vida adulta (filho,
sinistro, multa, mudança de endereço, óbito de familiar, perda de documento,
pré-natal, autônomo, aposentadoria, cancelamento de serviço, marca e sociedade,
diploma digital). Cada passo vem com a lei, a norma ou a fonte oficial por trás, e a
data em que foi conferido. Não é um app de produtividade genérico com labels
coloridos, é feito pra esse problema específico.

Dado técnico pra quem gosta: SQLite no aparelho, sem conta, sem e-mail, sem senha,
100% offline desde a primeira abertura. A sincronização entre aparelhos é opcional
e paga, mas cifrada de ponta a ponta (AES-256-GCM via @noble/ciphers, sem
dependência nativa); o servidor nunca vê a chave nem o conteúdo, só o blob cifrado,
e o pareamento também é por código, sem conta. A ficha de emergência nunca
sincroniza, isso é decisão de design, não limitação técnica: dado médico fica só no
aparelho.

Código aberto, GPL-3.0 no app e AGPL-3.0 no servidor de sync (autohospedar é
grátis). Repo: [link quando for público].

O app em si é grátis e sempre vai ser. Só a sincronização entre aparelhos é paga
(assinatura ou pagamento único). Ainda não está nas lojas, mas o site é [link
quando publicar].

Feedback técnico é bem-vindo, principalmente em cima do esquema de sync.
```

## BabyCenter Brasil / grupo de pais de primeira viagem

**Pré-requisito antes de postar:** precisa de link de loja de verdade (App Store ou
Google Play). Esse público não vai baixar um APK ou clonar um repo, quer instalar e
usar. Bloqueado até: conta de desenvolvedor criada, teste fechado do Google Play
rodado (12 a 20 testadores por 14 dias, não é opcional desde nov/2023), app
aprovado.

**Mensagem pro grupo/fórum:**

```markdown
Gente, deixo aqui pra quem tiver passando pela mesma fase que eu passei: fiz (bem,
ajudei a fazer) um app que lista os prazos depois que o bebê nasce, com a fonte de
cada um. Licença paternidade, registro de nascimento, plano de saúde, carteira de
vacinação, salário-maternidade, essas coisas que ninguém te avisa que têm prazo até
você perder.

Não é conselho de médico nem advogado, é só organização: mostra o passo, o prazo e
de onde tirei a informação (lei, norma do SUS, site do governo), com a data em que
conferi. É grátis, não tem anúncio, não indica plano nem seguro de ninguém. [link da
loja quando publicar]

Se alguém testar e achar prazo errado ou faltando, me avisa que eu corrijo.
```

## Show HN

**Pré-requisito antes de postar:** mesmo do TabNews (repo público, site no ar), mas
HN também quer ver a coisa funcionando: idealmente a loja já publicada, não só o
site. Padrão real pesquisado (pesquisa interna,
linha 102): nome do produto, dois-pontos, frase direta, sem hype; título com "open
source", "privacy" ou "local-first" performa melhor.

**Título:**
> Show HN: Acervo, a local-first app for Brazilian bureaucratic deadlines, with E2EE sync

**Corpo:**

```markdown
Acervo tracks the paperwork and deadlines that come with specific life events in
Brazil (having a kid, a car accident, losing a document, moving) and tells you what
to do, by when, and cites the actual law or official source behind each step.

It's local-first: SQLite on-device, no account, works fully offline from first
launch. Cross-device sync is an optional paid feature, end-to-end encrypted
(AES-256-GCM via @noble/ciphers, no native crypto dependency), pairing by a
human-typed code, no account either. The sync server only ever sees ciphertext.
The app itself is GPL-3.0, the sync server is AGPL-3.0 (self-hosting is free).

Built this because Brazilian bureaucracy has a lot of deadlines that nobody warns
you about until you've missed them, and existing to-do apps don't carry the "which
law says so" context that actually matters here.

Repo: [link quando público]
Site: [link quando publicar]

Happy to answer questions about the sync protocol or the local-first setup.
```

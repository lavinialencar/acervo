# Lançamento: o passo a passo

**V1, 29/11/2026.** Caminho escolhido pela autora em 29/11/2026: **contas das duas lojas no nome da empresa** (Lavs Criação e Tecnologia Ltda), não pessoa física. Fontes no fim, todas lidas em 29/11/2026.

## Ordem nova: web app primeiro, lojas depois (decisão dela, 29/11/2026, noite)

Ela pediu foco no web app ("será focado em web app"). O Acervo estreia no navegador, aberto do site de guias. As lojas ficam pra quando o web app tiver venda.

**Sai da lista de agora:** D-U-N-S, conta Apple Developer (US$ 99 por ano), conta Google Play Console, conta Expo e as chaves das lojas no RevenueCat. Nada disso é preciso pra web. Os passos continuam abaixo, pra quando chegar a vez.

**O que se perde no navegador** (fontes no fim):
1. **Aviso de prazo sozinho:** no navegador não existe aviso agendado sem servidor. No iPhone, o web app só recebe aviso vindo de servidor, e só quando está na tela de início. O que o web app faz: "Pôr os prazos no meu calendário" (pronto), e quem avisa é o calendário do celular.
2. **Dado guardado:** no Safari, o site que a pessoa não usa por 7 dias pode ter o armazenamento apagado. O app adicionado à tela de início fica fora dessa regra. O que o web app faz: ensina a pôr na tela de início, pede armazenamento persistente e lembra de exportar a cópia (exportar e importar já estão prontos).
3. **Ficha na tela de bloqueio e cifra própria do banco:** só existem no app de loja.
4. **Uma aba por vez:** o banco do navegador abre numa aba só; a segunda fica em branco (visto no teste de 29/11/2026).

**O que se ganha:** lança sem esperar o D-U-N-S (até 5 dias úteis na Apple, o Google fala em até 30) nem a revisão das lojas; sem os US$ 99 por ano da Apple; sem comissão de loja; cada correção vai pro ar na hora.

**Como cobra na web:** pela Hotmart, com o código de acesso (`DECISOES.md` partes 19 e 25; desenho técnico em `docs/loja/codigo-de-acesso.md`). A pessoa compra, recebe o código e abre o seu Acervo em qualquer aparelho. **Mensal a R$ 9,97 e anual a R$ 97 como assinatura que renova sozinha**; vitalício a R$ 197, pagamento único. A Hotmart fica com R$ 3,48, R$ 12,09 e R$ 21,99. No tamanho de 10 pessoas e 15 aparelhos (parte 116), R$ 14,97, R$ 147 e R$ 297, e a Hotmart fica com R$ 3,97, R$ 17,04 e R$ 31,89. Afiliado de 40% no anual e no vitalício. O RevenueCat fica pras lojas.

**Mensal, decidido em 29/11/2026, noite:** entra já na estreia, pela assinatura da Hotmart, junto com o anual.

**O que é dela agora:**
1. Criar os 6 produtos na Hotmart, 3 por tamanho (mensal e anual como assinatura, vitalício como pagamento único). Eu passo o texto e a configuração.
2. Cadastrar o aviso da Hotmart (webhook) com a URL do servidor.
3. No dia de publicar: colar o token da Hotmart no terminal, num comando que eu deixo pronto, e dizer "publica".

**O que é comigo agora, nesta ordem:**
1. Código de acesso da Hotmart, como em `docs/loja/codigo-de-acesso.md`: servidor (aviso, código, renovação, reembolso, 6 aparelhos, 90 dias) e app ("Tenho um código", próxima cobrança, cancelar, sincronizar ao abrir).
2. Tela da oferta: planos, preço, link do checkout da Hotmart e "Tenho um código".
3. Proteções do navegador: tela de início (manifesto e o passo a passo do iPhone), armazenamento persistente e lembrete de cópia. **Feito** (o passo a passo entrou nos Ajustes em 23/12/2026, junto com abrir sem internet, `DECISOES.md` parte 128).
4. Publicar o web app e o servidor de sync no Cloudflare, com o "publica" dela.
5. Política de privacidade: a Hotmart recebe os dados de quem compra por ela.

## Por que conta de empresa

| | Pessoa física | Empresa |
|---|---|---|
| Teste fechado do Google (12 testadores por 14 dias) | obrigatório | **não se aplica** (a regra é só pra conta pessoal criada depois de 13/11/2023) |
| Nome que aparece na loja | o nome legal da autora (Apple) | o nome da empresa |
| Endereço que aparece no Google | o endereço completo da autora, se o app cobrar | o endereço legal da empresa |
| O que pede a mais | nada | número D-U-N-S (grátis), site com o domínio da empresa, e-mail nesse domínio, telefone da empresa |

O mesmo número D-U-N-S serve pras duas lojas.

## Caminho crítico das lojas (depois do web app)

```
D-U-N-S (até 5 dias úteis, Apple; o Google fala em até 30)
  └─> conta Apple Developer (empresa)  ┐
  └─> conta Google Play Console (empresa) ┴─> envio do app ─> revisão de cada loja
Em paralelo, sem esperar o D-U-N-S:
  conta Expo ─> primeiro build na nuvem ─> teste num celular de verdade
```

## Antes de enviar: o que o app ainda não faz (achado de 29/11/2026)

A ficha de loja promete "guarda sua papelada, avisa o prazo certo". No site, o fecho de **15 dos 28 guias** fala em aviso no app e **4** falam em documento guardado no celular. O código de hoje não faz nenhuma das duas coisas:

1. **Não avisa sozinho.** A única notificação agendada no app é a da ficha de emergência (`app/src/notificacoes/fichaEmergencia.ts`). As pendências com data aparecem na Central, mas nada toca no celular perto do vencimento.
2. **Não guarda documento.** As telas são Central, Guias, Ficha, Ajustes, detalhe de guia, detalhe de pendência e Sincronização. O tipo `Documento` existe no modelo (`app/src/types/modelo.ts`), mas nenhuma tela usa. A área Documentos estava no recorte aprovado da v0.1 (`docs/pesquisa/hub-vida-adulta-v1.md`).

**Estado em 29/11/2026, à tarde (ela aprovou os dois: "Sim, os dois"):** avisos prontos (notificação agendada no app de loja, arquivo de calendário no web app, `app/src/avisos/`); Documentos prontos no banco (`app/src/db/documentos.ts`: foto ou PDF dentro do banco, validade vira pendência com aviso 30 dias antes, 7 dias antes e no dia). **Tela de Documentos pronta em 29/11/2026, à noite** (`DECISOES.md`, parte 22): lista, guardar e editar com foto ou PDF, validade que vira pendência na Central. No app de loja a foto vem do seletor de arquivos; câmera e galeria direto ficam pro próximo passo.

Sem essas duas coisas, o app é um guia offline, e o site já entrega o guia de graça. São elas que justificam baixar o app. Também protegem a revisão: a Apple recusa ficha que promete o que o app não faz (diretriz 2.3, metadado preciso).

## Web app primeiro, lojas em paralelo (decisão dela, 29/11/2026, à tarde; a ordem nova, no topo, troca esta)

Ela pediu web app além das lojas, pra não travar nada (ideia vinda de um vídeo sobre app com IA). O mesmo código (Expo) sai como web app, aberto direto do site de guias, enquanto as contas de empresa das lojas andam. Os limites do navegador, informados uma vez, e o conserto de cada um:

1. **Aviso de prazo:** no navegador não existe aviso agendado sem servidor (a API de Notification Triggers foi abandonada; no iPhone o web app só recebe push vindo de servidor). Conserto: "Pôr os prazos no meu calendário" gera um arquivo de calendário com os alarmes, e quem avisa é o calendário do celular. Nada sai do aparelho.
2. **O navegador pode apagar os dados:** o WebKit guarda dado de site em modo "melhor esforço"; a persistência depende de heurística (melhora com o app na tela de início). Conserto: pedir armazenamento persistente e lembrar a pessoa de exportar uma cópia; o "Importar cópia" já está pronto.
3. **Ficha na tela de bloqueio** (widget no iPhone, notificação fixa no Android) só existe no app de loja.
4. **Sem cifra própria no banco do navegador:** o SQLCipher só existe no app de loja. No web app, o que protege o documento é o bloqueio do próprio aparelho.

A comissão das lojas pesa pouco no começo: no Brasil, desde junho de 2026, a Apple cobra 10% na maioria das compras (mais 5% se usar o pagamento dela) e 15% em venda por site linkado no app.

## Cobrança na estreia (decisão dela, 29/11/2026: "Quero na estreia")

**Como funciona:** o app continua grátis. O que é pago é a sincronização, por **casa** (todos os aparelhos pareados juntos): **R$ 9,97 por mês**, **R$ 97 por ano** ou **R$ 197 uma vez** (vitalício), pra até 4 pessoas em 6 aparelhos, preços de 21/12/2026 (antes R$ 12,97 e R$ 99,90). Pra até 10 pessoas em 15 aparelhos: **R$ 14,97**, **R$ 147** e **R$ 297** (parte 116). Perfil cadastrado não conta; o servidor confere aparelhos. **Android é a loja principal** do lançamento (decisão dela, 29/11/2026): na pesquisa, a maior parte da receita de apps solo brasileiros parecidos veio da Google Play. Parear é livre; o servidor oficial só sincroniza a casa que pagou. Quem hospeda o próprio servidor (código aberto, AGPL) sincroniza de graça. O servidor nunca sabe quem é a pessoa: a casa é só um código aleatório.

**Pronto no código (29/11/2026):** o servidor guarda quem tem acesso (mensal com data de fim, vitalício sem fim, cortesia dada à mão) e recusa o sync de quem não pagou, com mensagem clara; se a fonte de pagamento sair do ar, vale o que já estava confirmado. O app entende essa resposta como "falta pagar", não como erro. Falta ligar a fonte de pagamento e a tela da oferta (sai com a identidade nova).

### Onde a pessoa paga e quanto fica pelo caminho

| Onde | Como | No R$ 9,97/mês | No R$ 97/ano | No R$ 197 | Fonte |
|---|---|---|---|---|---|
| iPhone | compra no app, pela Apple | 15% (10% + 5% do pagamento da Apple): **R$ 1,50** | **R$ 14,55** | **R$ 29,55** | newsroom da Apple, jun/2026 `[li na fonte]` |
| Android | cobrança do Google Play | 15% na regra antiga: **R$ 1,50** | **R$ 14,55** | **R$ 29,55** | ajuda do Google; data do Brasil no modelo novo não saiu `[não verifiquei pro Brasil]` |
| Web app | checkout próprio | Hotmart: 9,9% + R$ 2,49 = **R$ 3,48 (35%)** | **R$ 12,09 (12,5%)** | **R$ 21,99 (11,2%)** | página de taxas da Hotmart `[terceiro, via busca]` |
| Web app | Stripe (cartão) | taxa a confirmar no painel da Stripe | idem | idem | a página oficial do Brasil não abriu; terceiros falam em 2,9% + R$ 0,30 `[não verifiquei]` |

No tamanho de 10 pessoas e 15 aparelhos (mesmas taxas e fontes):

| Onde | No R$ 14,97/mês | No R$ 147/ano | No R$ 297 |
|---|---|---|---|
| iPhone e Android (15%) | **R$ 2,25** | **R$ 22,05** | **R$ 44,55** |
| Hotmart (9,9% + R$ 2,49) | **R$ 3,97 (26,5%)** | **R$ 17,04 (11,6%)** | **R$ 31,89 (10,7%)** |

**Conclusão:** Hotmart serve pro anual e pro vitalício, mas come 35% da mensalidade (29% no preço antigo). Por isso, desde 29/11/2026, **a Hotmart entra só pra venda por afiliado** (anual e vitalício, seção abaixo); o mensal fica só nas lojas. No web app, o caminho é a Stripe, com a taxa conferida no painel antes de ligar.

### Quem confere se a casa pagou: RevenueCat (decisão dela, 29/11/2026: "Sim, RevenueCat")

Porteiro único das três compras (Apple, Google e Stripe). Grátis até US$ 2.500 de receita por mês, depois 1% `[li na fonte: revenuecat.com/pricing]`. Ele vê a compra ligada ao código aleatório da casa, sem nome e sem e-mail do nosso lado; a política de privacidade já diz isso (`site/src/pages/_privacidade-corpo.html`, seção "Pagamento da sincronização").

**Pronto no código (29/11/2026):**
- Servidor: consulta os acessos ativos da casa na API v2 do RevenueCat (`fonteRevenueCat` em `sync-server/src/index.ts`). Precisa de 3 coisas dela: a chave secreta, o id do projeto e o id do acesso "sync".
- App: `app/src/pagamento/` (oferta com mensal, anual e vitalício no preço da loja, compra como casa, "restaurar compras"). As chaves públicas ficam em `app/src/pagamento/chaves.ts`; vazias, o app mostra a assinatura como "em breve".
- Web app: o cofre do sistema não existe no navegador; lá o pareamento fica no armazenamento do site (`app/src/sync/guardaSegura.ts`).

### Afiliado (decisão dela, 29/11/2026: "40% só no vitalício e no anual")

- Criador de conteúdo de nicho (YouTube) vende o anual e o vitalício pela Hotmart e ganha **40%** de comissão; só recebe quando vende.
- Conta aproximada por venda, com a taxa da Hotmart (9,9% + R$ 2,49) e 40% sobre o preço: **vitalício** R$ 197, cerca de R$ 79 pro afiliado e R$ 96 pra Lavs; **anual** R$ 97, cerca de R$ 39 pro afiliado e R$ 46 pra Lavs. No tamanho maior: **vitalício** R$ 297, cerca de R$ 119 e R$ 146; **anual** R$ 147, cerca de R$ 59 e R$ 71. A Hotmart mostra o valor exato na configuração do programa de afiliados.
- O mensal não entra (a Hotmart come 35% dele).
- Captação de afiliado: conversa sobre o vídeo primeiro, proposta depois.
- **Falta no produto:** quem compra pela Hotmart precisa de um **código de ativação** pra ligar o sync no app, e o código precisa perder a validade em caso de reembolso. Desenho proposto pra ela aprovar antes de construir, em `DECISOES.md`, parte 19.
- **Falta na política de privacidade**, no dia em que a venda pela Hotmart abrir: a Hotmart recebe os dados de quem compra por ela.

### O que é dela, nesta ordem

**Passo A, feito em 29/11/2026:** conta criada por ela; projeto **Acervo** (`proj579af5b4`), acesso **`sync`** (`entlf21385feb2`), produtos de teste `acervo_sync_mensal`, `acervo_sync_anual` (entrou depois, no mesmo dia) e `acervo_sync_vitalicio` ligados ao `sync`, oferta `default` com os pacotes mensal, anual e vitalício (conferida na API). A chave da Test Store está em `app/src/pagamento/chaves.ts` e os ids no `sync-server/wrangler.toml`. O preço da Test Store ficou em US$ 9,99 (padrão dela); o preço real vem de cada loja. Falta dela: confirmar o e-mail da conta (link que o RevenueCat mandou).

<details><summary>Como era o passo A</summary>

**Passo A, pode ser hoje, não depende das lojas: o RevenueCat em modo de teste.** Com ele, dá pra testar a compra inteira no web app, com cartão de teste, antes de qualquer conta de loja.

1. Criar a conta em app.revenuecat.com com `contato@lavinialencar.com.br`.
2. Criar o projeto **Acervo**.
3. Em **Entitlements** (acessos), criar um com o identificador **`sync`**.
4. Em **Products**, na loja de teste (**Test Store**), criar os produtos: **`acervo_sync_mensal`** (assinatura mensal), **`acervo_sync_anual`** (assinatura anual) e **`acervo_sync_vitalicio`** (compra única). Ligar todos ao acesso `sync`.
5. Em **Offerings**, deixar a oferta padrão (**default**) com 2 pacotes: **Monthly** apontando pro mensal e **Lifetime** pro vitalício.
6. Me mandar 3 coisas, que não são segredo: a **chave pública da Test Store** (começa com `test_`), o **id do projeto** e o **id do acesso `sync`** (começa com `entl`).
7. **A chave secreta nunca vem pro chat.** Criar uma chave secreta da **API v2** só com a permissão de ler clientes (`customer_information:customers:read`). Quando o servidor for pro ar, ela cola essa chave uma vez no terminal, num comando que eu deixo pronto e que testa a chave antes de gravar.

</details>

**Passo B, depois das contas de empresa:**
1. **Stripe** no nome da Lavs, ligada ao RevenueCat em **Web Billing** (é o pagamento do web app).
2. **Apple, App Store Connect:** aceitar o contrato de apps pagos, cadastrar o banco e os impostos da Lavs, entrar no Small Business Program, criar os 6 produtos, 3 por tamanho, com os mesmos ids e preços (mensal R$ 9,97 e R$ 14,97 e anual R$ 97 e R$ 147 no mesmo grupo de assinatura "Sincronização", em dois níveis, pra a Apple fazer a troca de tamanho com a diferença proporcional; vitalício R$ 197 e R$ 297 como compra não consumível) e ligar a Apple ao RevenueCat.
3. **Google, Play Console:** perfil de pagamentos da Lavs, os mesmos 6 produtos (mensal e anual como assinatura; vitalício como produto de compra única) e ligar o Google ao RevenueCat.
4. Me mandar as chaves públicas da Apple (`appl_`), do Google (`goog_`) e do Web Billing (`rcb_`).
5. **Cloudflare:** subir o servidor de sync com a cobrança ligada (comando pronto aqui, junto com o da chave secreta).

### O que é comigo

- Ligar a fonte de pagamento escolhida no servidor e a compra no app (iPhone, Android e web app), com "restaurar compras", que a Apple exige.
- A oferta nos 3 momentos que mais convertem (pesquisa de 29/11, interna): na primeira abertura, ao guardar o primeiro documento e ao parear o segundo aparelho, sem travar nada do app. A tela sai com a identidade nova.
- A tela de oferta com o que a Apple pede pra assinatura: preço, período, renovação automática e os links de termos e privacidade.
- Atualizar a política de privacidade e as respostas dos formulários das lojas (passa a ter "compras").

## Passo 0: separar antes de começar

1. **Comprovante CNPJ, contrato social e certidão de inteiro teor.** Ficam guardados com os documentos da empresa. Os dados da empresa entram **exatamente como estão no Comprovante CNPJ** (nome sem abreviar, endereço da sede igual). Diferença de uma letra entre a D&B, a Apple e o Google trava a verificação.
2. **E-mail no domínio da empresa:** `contato@lavinialencar.com.br`. A Apple exige e-mail no mesmo domínio do site.
3. **Telefone da empresa:** o número de trabalho, nunca o pessoal. No Google ele fica público na página do app.
4. **Apple Account com verificação em duas etapas ligada** (a mesma do iPhone serve).
5. **Cartão pra pagar:** Apple, US$ 99 por ano (o valor em real aparece na inscrição); Google, taxa única (o valor aparece na tela de pagamento).
6. **Site com o nome da empresa à vista.** O lavinialencar.com.br já cita a Lavs no código da página e no `llms.txt`, mas não no rodapé visível. A Apple confere se o site é da empresa: uma linha "Lavs Criação e Tecnologia Ltda, CNPJ ..." no rodapé resolve.

## Passo 1: pedir o D-U-N-S (grátis, é o que mais demora)

1. Abrir a ferramenta de consulta de D-U-N-S da Apple (link na página de suporte D-U-N-S, nas fontes) e **entrar com a sua Apple Account**.
2. Procurar a Lavs pelo nome e endereço. Empresa aberta em outubro de 2026 provavelmente **não vai estar** na base.
3. Se não estiver, a própria ferramenta oferece **mandar os dados pra Dun & Bradstreet** pedindo o número de graça. Preencher com os dados do Comprovante CNPJ, letra por letra.
4. A D&B pode mandar e-mail ou ligar pra confirmar. **Responder rápido**, porque o prazo só anda depois disso.

**Como saber que deu certo:** chega um e-mail da D&B com um número de **9 dígitos**. Depois disso, a Apple leva até **2 dias úteis** pra enxergar o número.

**Se não chegar em 5 dias úteis:** responder o e-mail de confirmação da D&B ou abrir contato pela própria página da Apple. Pedir de novo não acelera (a Apple diz isso).

## Passo 2: conta Apple Developer como empresa

1. Entrar em developer.apple.com/programs/enroll e começar a inscrição com a mesma Apple Account.
2. Escolher **empresa ou organização** e preencher: nome legal (igual ao CNPJ), D-U-N-S, site (`lavinialencar.com.br`), e-mail de trabalho (`contato@lavinialencar.com.br`) e telefone.
3. A Apple pode ligar pra confirmar que você tem autoridade pra assinar pela empresa. Como você é dona de 100%, a resposta é sim.
4. Pagar a anuidade.

**Resultado:** o app aparece na App Store vendido pela Lavs, não pelo seu nome.

## Passo 3: conta Google Play Console como empresa

1. Entrar em play.google.com/console e criar a conta escolhendo **organização**.
2. Preencher o D-U-N-S e os dados da empresa **iguais aos da D&B**, mais o site e o telefone da empresa.
3. Confirmar por código cada e-mail e telefone pedido (o de contato e o de desenvolvedor).
4. Pagar a taxa única.

**O que fica público no Google:** nome legal da empresa, D-U-N-S, endereço legal (o do CNPJ), e-mail e telefone de desenvolvedor.

## Passo 4: conta Expo (pode ser hoje, não depende de nada)

1. Criar a conta em expo.dev (grátis).
2. Me mandar só o nome de usuário. O resto (configurar o build, gerar o primeiro arquivo do app) é comigo; a senha nunca passa por mim.

**Por quê:** este Mac não tem Xcode nem Android SDK, então o app é compilado na nuvem do Expo. O primeiro build Android sai como arquivo instalável direto num celular, antes de qualquer loja.

## O que é comigo, em paralelo

1. Primeiro build na nuvem e teste do app nativo (até hoje ele só rodou no preview web).
2. Respostas prontas dos formulários das lojas: segurança de dados (Google), privacidade do app (Apple), classificação etária e a declaração de criptografia (o app usa AES-256-GCM por conta própria; o `ITSAppUsesNonExemptEncryption: false` do `app.json` precisa ser conferido antes do primeiro envio).
3. Texto de loja atualizado com o número novo de guias; prints e ícone com a identidade nova, quando ela fechar.

## Fontes (lidas em 29/11/2026)

- Teste fechado do Google, só conta pessoal: https://support.google.com/googleplay/android-developer/answer/14151465?hl=en `[li na fonte]`
- Conta Google de organização (D-U-N-S, site, telefone, o que fica público): https://support.google.com/googleplay/android-developer/answer/13628312?hl=en `[li na fonte]`
- Endereço público na conta pessoal que cobra: https://support.google.com/googleplay/android-developer/answer/13634081 `[terceiro, via busca]`
- Inscrição na Apple (organização, nome do vendedor, US$ 99): https://developer.apple.com/programs/enroll/ `[li na fonte]`
- D-U-N-S pela Apple (grátis, até 5 dias úteis): https://developer.apple.com/support/D-U-N-S/ `[li na fonte]`
- Comissão da Apple no Brasil (10%, mais 5% no pagamento da Apple; 15% em site linkado): https://www.apple.com/newsroom/2026/06/apple-announces-changes-to-ios-in-brazil/ `[li na fonte]`
- Notification Triggers abandonada: https://developer.chrome.com/docs/web-platform/notification-triggers `[li na fonte]`
- Push em web app do iPhone, só por servidor: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/ `[li na fonte]`
- Remoção de dado de site no WebKit: https://webkit.org/blog/14403/updates-to-storage-policy/ `[li na fonte]`
- Regra dos 7 dias sem uso e a exceção do app na tela de início: https://webkit.org/tracking-prevention/ e https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/ `[via busca, 29/11/2026, noite]`
- Aviso de compra da Hotmart (webhook, com compra aprovada, reembolso e chargeback, e o token que prova que veio dela): https://help.hotmart.com/pt-br/article/como-configurar-sua-api-atraves-do-webhook-postback-/360001491352 `[via busca; os nomes exatos dos eventos, conferir na documentação de desenvolvedor antes de construir]`
- Taxa do Google no Brasil: o modelo novo (10% em assinatura) começou por EUA, Reino Unido e Espaço Econômico Europeu; o Brasil não aparece. `[não verifiquei a taxa do Brasil]`

## Não verificado

- Valor da taxa do Google em dólar e da anuidade da Apple em real (as páginas não dizem; aparecem na hora de pagar).
- Quanto tempo a Apple e o Google levam pra aprovar a conta de empresa depois do D-U-N-S (as páginas não dizem).
- Os campos exatos do formulário de D-U-N-S da Apple (a ferramenta só abre com login).

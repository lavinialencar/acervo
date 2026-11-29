# Lançamento nas lojas: o passo a passo

**V1, 29/11/2026.** Caminho escolhido pela autora em 29/11/2026: **contas das duas lojas no nome da empresa** (Lavs Criação e Tecnologia Ltda), não pessoa física. Fontes no fim, todas lidas em 29/11/2026.

## Por que conta de empresa

| | Pessoa física | Empresa |
|---|---|---|
| Teste fechado do Google (12 testadores por 14 dias) | obrigatório | **não se aplica** (a regra é só pra conta pessoal criada depois de 13/11/2023) |
| Nome que aparece na loja | o nome legal da autora (Apple) | o nome da empresa |
| Endereço que aparece no Google | o endereço completo da autora, se o app cobrar | o endereço legal da empresa |
| O que pede a mais | nada | número D-U-N-S (grátis), site com o domínio da empresa, e-mail nesse domínio, telefone da empresa |

O mesmo número D-U-N-S serve pras duas lojas.

## Caminho crítico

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

Sem essas duas coisas, o app é um guia offline, e o site já entrega o guia de graça. São elas que justificam baixar o app. Também protegem a revisão: a Apple recusa ficha que promete o que o app não faz (diretriz 2.3, metadado preciso).

## Descartado: web app como primeira porta (29/11/2026)

Proposta vinda de um vídeo sobre app com IA: lançar pelo navegador pra fugir da loja e da comissão. Não serve ao Acervo:

1. **O aviso de prazo não funciona no navegador sem servidor.** A API pra agendar notificação local foi abandonada pelo Chrome, e no iPhone o web app só recebe push vindo de servidor. Teria que mandar as datas da pessoa pra um servidor, o que quebra "dado pessoal fica no aparelho".
2. **O navegador pode apagar os dados.** O WebKit guarda dado de site em modo "melhor esforço" e pode removê-lo sozinho; a persistência depende de heurística. Pra um acervo de documento, perder dado é fatal.
3. **A ficha na tela de bloqueio é nativa:** widget no iPhone (`app/targets/widget`) e notificação fixa no Android.
4. **A comissão quase não pesa.** No Brasil, desde junho de 2026, a Apple cobra 10% na maioria das compras (mais 5% se usar o pagamento dela) e 15% em venda por site linkado no app. No começo, com poucos pagantes, isso dá centavos por mês. E a loja é o canal de busca escolhido (ASO, decisão de 22/11/2026).

A parte web do Acervo já existe: o site de guias, que leva a busca pro app.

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
- Taxa do Google no Brasil: o modelo novo (10% em assinatura) começou por EUA, Reino Unido e Espaço Econômico Europeu; o Brasil não aparece. `[não verifiquei a taxa do Brasil]`

## Não verificado

- Valor da taxa do Google em dólar e da anuidade da Apple em real (as páginas não dizem; aparecem na hora de pagar).
- Quanto tempo a Apple e o Google levam pra aprovar a conta de empresa depois do D-U-N-S (as páginas não dizem).
- Os campos exatos do formulário de D-U-N-S da Apple (a ferramenta só abre com login).

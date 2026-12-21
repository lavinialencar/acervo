# Código de acesso: especificação pra construir

**29/11/2026, noite.** Decisões dela em `DECISOES.md`, parte 25. Este arquivo é o desenho técnico, pra quem for construir. Nada daqui está no código ainda.

## O que ela decidiu

1. **Um código só, sem conta e sem senha.** O código que a Hotmart entrega é o que abre o seu Acervo em qualquer aparelho.
2. **Mensal (R$ 9,97) e anual (R$ 97) como assinatura da Hotmart, com renovação automática.** Vitalício (R$ 197) é pagamento único. No tamanho de 10 pessoas e 15 aparelhos (parte 116): R$ 14,97, R$ 147 e R$ 297. Cancelar vale até o fim do período pago.
3. **Transparência contra a queixa de renovação não esperada:** a página de compra e o app dizem que renova sozinho, o app mostra a data da próxima cobrança e o caminho de cancelar.
4. **6 aparelhos por código** no tamanho de 4 pessoas e **15** no de 10 pessoas (parte 116). Quem precisa de mais passa pro tamanho de cima.
5. **90 dias de guarda** do pacote cifrado depois que o acesso acaba.
6. **"Seu Acervo"** em todo texto que o usuário lê; nunca "casa" (no código, "casa" segue como nome técnico).

## O caminho da pessoa

1. Compra na Hotmart.
2. A página de obrigado (no site, `/obrigado`) mostra o código, no formato `XXXX-XXXX-XXXX`, e diz: "Renova sozinho em DD/MM/AAAA. Você cancela quando quiser, no app." (no vitalício: "Vale pra sempre.").
3. No Acervo, em Sincronização, "Tenho um código": digita e a sincronização liga.
4. Em outro aparelho, o mesmo código abre o mesmo Acervo e puxa as pendências.
5. Navegador apagado ou aparelho novo: digita o código de novo. Voltam pendências, guias marcados e prazos. Fotos e PDFs dos documentos não vão pro servidor; voltam só pela cópia exportada.

## Cifra (o servidor continua sem ler nada)

- **Código:** 12 caracteres em base32 Crockford (sem I, L, O, U), cerca de 60 bits. Normalização antes de qualquer conta: maiúscula, sem espaço nem hífen, O vira 0, I e L viram 1.
- **Busca:** `hex(SHA-256("acervo-codigo-busca-v1:" + codigo))`. É o que o aparelho manda pro servidor; o código em si nunca viaja depois da compra.
- **Chave de embrulho:** `PBKDF2-SHA256(codigo, sal = "acervo-codigo-embrulho-v1:" + householdId, 200.000 voltas, 32 bytes)`, com `@noble/hashes/pbkdf2.js` (já é dependência do app).
- **Chave embrulhada:** a chave da casa (a mesma de hoje, `app/src/sync/criptografia.ts`) cifrada com AES-256-GCM pela chave de embrulho. O servidor guarda só ela.
- **Texto claro do código no servidor:** só entre a compra e a primeira ativação, pra página de obrigado conseguir mostrar. Na primeira ativação ele é apagado. Assim o servidor nunca tem ao mesmo tempo o código e a chave embrulhada.
- Depois de ativado, o aparelho guarda o código (no mesmo lugar do pareamento, `app/src/sync/guardaSegura.ts`) pra mostrar em "Ver meu código".

## Servidor (`sync-server/`)

**Migração `0003_codigos.sql`:**
- `codigos`: `id`, `busca` (único), `codigo_para_mostrar` (texto claro, apagado na 1ª ativação), `transacao` (da Hotmart), `assinatura` (código da assinatura na Hotmart; vazio no vitalício), `plano` (`mensal`, `anual`, `vitalicio`), `situacao` (`ativo`, `cancela_no_fim`, `revogado`), `valido_ate` (vazio no vitalício), `proxima_cobranca`, `household_id` (vazio até a 1ª ativação), `chave_embrulhada`, `criado_em`, `atualizado_em`.
- `eventos_hotmart`: id do evento, pra não aplicar o mesmo aviso duas vezes (a Hotmart pode mandar repetido).
- `devices`: coluna nova `ultimo_uso`, atualizada a cada sync.

**Rotas novas:**
1. `POST /hotmart`: aviso da Hotmart. Confere o token da conta (segredo `HOTMART_HOTTOK`, comparação em tempo constante, como `compararConstante`). Efeitos:
   - compra aprovada, primeira de uma transação: cria o código, `valido_ate` = fim do primeiro período (mensal ou anual; vazio no vitalício);
   - compra aprovada de uma assinatura que já existe (renovação): soma um período a `valido_ate` e atualiza `proxima_cobranca`;
   - reembolso ou chargeback: `situacao = revogado`, `valido_ate = agora`. Disputa aberta não derruba; só o reembolso feito;
   - cancelamento da assinatura: `situacao = cancela_no_fim`; vale até `valido_ate`;
   - cobrança atrasada: nada muda; a folga de 7 dias depois de `valido_ate` cobre.
2. `GET /codigo/mostrar?transacao=...`: pra página de obrigado. Devolve o código em texto claro (se ainda não foi ativado), o plano e a data da próxima cobrança. Limite de pedidos por IP.
3. `POST /codigo/entrar` com `{ busca }`:
   - código inexistente, revogado ou vencido há mais de 7 dias: recusa, com mensagem clara;
   - primeira ativação: responde `{ primeira: true }`; o aparelho cria a casa como hoje e chama `POST /codigo/ativar` com `{ busca, householdId, verificador, chaveEmbrulhada }`. O servidor cria a casa, guarda a chave embrulhada, apaga o texto claro e devolve o token do aparelho;
   - já ativado: se a casa tem menos aparelhos que o limite do plano (6 ou 15), devolve `{ householdId, chaveEmbrulhada, deviceToken }`; se chegou no limite, recusa com a lista de aparelhos (apelido curto, criado em, último uso) e, no tamanho de 6, o caminho pra passar pro de 15.
   - limite de pedidos por IP contra tentativa de adivinhar código.
4. `POST /aparelhos/tirar` com `{ busca, aparelho }`: libera uma vaga. Quem tem o código é dona.
5. `POST /codigo/trocar` (com token de aparelho) com `{ buscaNova, chaveEmbrulhadaNova }`: o código velho para na hora; os aparelhos já dentro continuam.
6. `GET /acesso`: passa a dizer também `plano`, `situacao`, `valido_ate` e `proxima_cobranca`, pra tela do app.

**Quem tem acesso:** `temAcesso` passa a olhar primeiro `codigos` da casa (ativo ou `cancela_no_fim` com `valido_ate + 7 dias` no futuro, ou vitalício não revogado) e depois a fonte das lojas (RevenueCat), que continua pra quando o app for pras lojas.

**Guarda de 90 dias:** gatilho diário do Worker apaga o pacote cifrado e os aparelhos de casa sem acesso há mais de 90 dias.

**Testes:** `node --test` com o D1 falso de `sync-server/testes/d1Falso.ts`, um teste por efeito acima, mais aviso repetido, token errado e os limites de 6 e de 15 aparelhos.

## App (`app/`)

1. **Sincronização**, no servidor oficial:
   - sem código: campo "Tenho um código" e o botão pra ver os planos;
   - com código: o plano, "Renova sozinho em DD/MM/AAAA" (ou "Acaba em DD/MM/AAAA" se cancelou, ou "Vale pra sempre"), "Cancelar a renovação" (abre a página da Hotmart de gerenciar a assinatura, com a frase "vale até DD/MM/AAAA"), "Ver meu código", "Trocar o código" e a lista de aparelhos com "Tirar";
   - o código de parear (`ACV-...`) sai da tela no servidor oficial e fica só pra quem hospeda o próprio servidor.
2. **Oferta:** os 3 planos com preço, "Mensal e anual renovam sozinhos; cancele quando quiser no app", os links de checkout da Hotmart (configuráveis) e os links de termos e privacidade.
3. **Sincronizar ao abrir** o app (e ao voltar pra ele), sem travar a tela.
4. **Assinatura cancelada:** 7 dias antes do fim, pendência na Central "Sincronização acaba em DD/MM".

## Site (`site/`)

1. Página `/obrigado`: lê a transação na URL, busca o código em `/codigo/mostrar`, mostra o código, a frase de renovação e "Abrir o Acervo".
2. Política de privacidade: seção da Hotmart (ela recebe os dados de quem compra; o Acervo guarda só a transação, o plano, as datas e a impressão do código); sai a Stripe e o RevenueCat do web app.

## O que é dela

1. Criar na Hotmart os 6 produtos, 3 por tamanho: mensal (assinatura mensal, R$ 9,97 e R$ 14,97), anual (assinatura anual, R$ 97 e R$ 147) e vitalício (pagamento único, R$ 197 e R$ 297). Garantia de 7 dias. Página de obrigado apontando pra `/obrigado`. Afiliado de 40% no anual e no vitalício. Eu passo o texto de cada um, com a frase de renovação.
2. Cadastrar o aviso (webhook) com a URL do servidor e colar o token no terminal, num comando que eu deixo pronto.
3. Dizer "publica".

## A conferir antes de construir

1. Nomes exatos dos eventos e campos do aviso da Hotmart (versão 2), incluindo a renovação de assinatura e o código da assinatura: documentação de desenvolvedor da Hotmart.
2. Que parâmetros a Hotmart põe na URL da página de obrigado (o número da transação).
3. Endereço da página onde o comprador gerencia e cancela a assinatura.
4. Taxa da Hotmart em assinatura (a conta de hoje usa a de produto: 9,9% + R$ 2,49).

## Mensal: Hotmart ou Stripe (números de 29/11/2026, refeitos com o preço de 21/12/2026)

- **Hotmart:** fica com R$ 3,48 de R$ 9,97 (35%); sobra R$ 6,49 por mês. No mensal de R$ 14,97, fica com R$ 3,97 (26,5%) e sobram R$ 11,00. Mesmo código, mesmo aviso, nada novo pra abrir.
- **Stripe:** a taxa de cartão no Brasil não está na página oficial (a global diz 2,9% + US$ 0,30; o Pix no Brasil, 2%). Pede conta da Lavs na Stripe e um segundo caminho de aviso no servidor.
- **Escolha:** mensal pela Hotmart, junto com o anual ("Mensal e anual" renovam pela assinatura da Hotmart). A Stripe fica como troca futura se o volume de mensais justificar a diferença.

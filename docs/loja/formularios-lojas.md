# Formulários de privacidade das lojas: respostas prontas

**V1, 29/11/2026.** Rascunho das respostas da **Privacidade do app** (Apple, App Store Connect) e da **Segurança dos dados** (Google, Play Console), a partir do que o código faz hoje. Quem preenche é ela, no painel; os itens marcados **a conferir** dependem de uma regra da loja que não foi lida na fonte e precisam ser confirmados na hora, na própria ajuda do formulário.

## O que sai do aparelho, e pra onde

| Dado | Sai do aparelho? | Pra onde | Ligado à pessoa? |
|---|---|---|---|
| Pendências (inclui as de guia marcado e a de validade de documento) | Só com sync ligado, **cifrado de ponta a ponta** (o servidor não lê) | Servidor de sync do Acervo | Não: só o código aleatório da casa |
| Documentos (nome, validade, foto ou PDF) | **Não** (nunca sincronizam) | Nenhum lugar | |
| Pessoas e pets (nome, parentesco, nascimento, foto) | **Não** (nunca sincronizam) | Nenhum lugar | |
| Ficha de emergência (saúde) | **Não** (nunca sincroniza) | Nenhum lugar | |
| Compra da sincronização | Sim, quando a pessoa assina | Apple ou Google (quem cobra) e RevenueCat (quem confere) | Ao código aleatório da casa, não a nome ou e-mail |
| Código da casa (householdId) | Sim, com sync ou assinatura | Servidor de sync e RevenueCat | Não: é aleatório |

Não há anúncio, analytics, rastreio nem SDK de "crash report". Nada é usado pra rastrear entre apps de outras empresas.

## Apple: Privacidade do app

- **Rastreamento:** Não.
- **Compras > Histórico de compras:** coletado. Usado pra **funcionalidade do app**. **Não ligado à identidade** (o RevenueCat orienta "Não" quando o id do cliente não tem como ser ligado a uma pessoa; aqui é o código aleatório da casa) `[li na fonte: documentação do RevenueCat sobre a privacidade na Apple]`.
- **Identificadores > ID de usuário:** coletado (o RevenueCat orienta marcar quando o app usa um id próprio de cliente, que é o caso do código da casa). Funcionalidade do app. Não ligado à identidade.
- **Saúde:** não coletado (a ficha de emergência fica só no aparelho; a Apple considera coleta o que sai do aparelho).
- **Conteúdo do usuário (sync):** sai cifrado de ponta a ponta, sem a chave no servidor. **A conferir:** a regra da Apple pra dado cifrado de ponta a ponta antes de marcar "não coletado".
- **Contato (e-mail):** não coletado no app do iPhone (o e-mail do recibo só existe no web app, pela Stripe).

## Google: Segurança dos dados

- **O app coleta ou compartilha dados?** Sim (compras e o código da casa).
- **Informações financeiras > Histórico de compras:** coletado, não compartilhado (RevenueCat processa em nome do Acervo; **a conferir** se o Google trata prestador de serviço como "não compartilhado", que é o entendimento comum). Funcionalidade do app. Opcional (só quem assina).
- **IDs do app ou do aparelho:** o código da casa. **A conferir** se entra em "IDs de usuário" ou "IDs do aparelho ou outros".
- **Arquivos e documentos / conteúdo do sync:** cifrado de ponta a ponta. **A conferir** a regra do Google pra dado cifrado de ponta a ponta.
- **Dados cifrados em trânsito:** Sim (HTTPS, e o conteúdo do sync ainda vai cifrado por dentro).
- **A pessoa pode pedir pra apagar:** Sim, por e-mail (`contato@lavinialencar.com.br`), e "Apagar todos os dados" apaga o aparelho na hora.

## Classificação etária

Sem violência, sexo, jogo de azar, conteúdo gerado por outros usuários ou compra pra criança. O app fala de temas da vida adulta (óbito, divórcio, dívida) de forma informativa. **A conferir** no questionário de cada loja na hora: a resposta esperada é a faixa livre ou 12+, a depender de como cada loja trata "temas maduros informativos".

## Criptografia (Apple, exportação)

O app usa AES-256-GCM por biblioteca própria (`@noble/ciphers`), além do HTTPS do sistema. `ITSAppUsesNonExemptEncryption` está como `false` no `app.json`. **A conferir antes do primeiro envio**, no questionário de conformidade de exportação do App Store Connect: a página da Apple diz que a cifra do próprio sistema é isenta e a proprietária não é; algoritmo padrão por biblioteca é o caso intermediário.

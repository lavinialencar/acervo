# Servidor de sync do Acervo

Guarda só o blob cifrado de cada "casa" (household) e roteia aparelho pra
aparelho. **Nunca vê o conteúdo de verdade**: a chave de cifra é gerada no
aparelho e nunca é enviada pra cá (ver `app/src/sync/criptografia.ts` e
`app/src/sync/pareamento.ts`). Se o banco deste servidor vazar, o que vaza é
só blob cifrado, sem a chave.

Licença AGPL-3.0 (decisão de 05/10/2026): **autohospedar este servidor é
grátis**. A assinatura e o vitalício (DECISOES.md, 22-23/11/2026) pagam pelo
serviço hospedado oficial, não pelo código.

## Rodar local (desenvolvimento)

```bash
cd sync-server
npm install
npm run dev
```

## Primeira vez em produção (Cloudflare Workers + D1)

Comandos pra rodar você mesma, no seu terminal, com sua conta Cloudflare (eu
não crio recurso de nuvem por você):

```bash
cd sync-server
npm install
npx wrangler login
npm run db:criar
```

O `db:criar` imprime um `database_id`. Cole esse id em `wrangler.toml`, no
campo `database_id` (está com o texto `COLOQUE_AQUI_DEPOIS_DE_CRIAR_O_BANCO`).
Depois:

```bash
npm run db:migrar:local
npm run db:migrar:prod
npm run deploy
```

O último comando imprime a URL do worker (algo como
`https://acervo-sync.<sua-conta>.workers.dev`), que é o endereço que o app
vai chamar.

## Endpoints

| Rota | O que faz |
|---|---|
| `POST /pareamento/iniciar` | Primeiro aparelho cria a "casa" (manda `householdId` e `verificador`), recebe um token de aparelho |
| `POST /pareamento/entrar` | Aparelho seguinte entra numa casa existente, provando que tem a chave (mesmo `verificador`), recebe seu próprio token |
| `PUT /sync` | Envia o blob cifrado mais recente (autenticado por `Authorization: Bearer <token>`) |
| `GET /sync` | Baixa o blob cifrado mais recente da casa |

Última escrita vence (last-write-wins). Não tem merge fino porque o dado
sincronizado é texto simples (pendência, guia marcado), não edição
colaborativa em tempo real.

#!/usr/bin/env bash
# Liga a lista de espera do site do Acervo, num passo só, conferindo cada chave antes de gravar.
# Rodar no Terminal, dentro de ~/Developer/acervo/site:   bash scripts/ligar-lista-de-espera.sh
# Antes, criar no navegador (passo a passo em site/README.md, "Lista de espera"):
#   1. Cloudflare > Turnstile > Add widget, com os dois hostnames, acervodocs.com e acervo-1ys.pages.dev
#      (este pras prévias de cada deploy): chave pública e chave secreta.
#   2. Brevo: a lista de contatos (número da lista) e o modelo de e-mail de confirmação (número do modelo).
# Nada é gravado se alguma conferência falhar. As chaves secretas não aparecem na tela.
set -euo pipefail
cd "$(dirname "$0")/.."
PROJETO="acervo"

falha() { printf '\n  NÃO GRAVEI NADA: %s\n\n' "$1"; exit 1; }
limpa() { printf '%s' "$1" | tr -d '[:space:]'; }

printf '\nLigar a lista de espera do Acervo\n'
printf 'Cole cada valor e aperte Enter. Use o botão de copiar de cada tela, não o mouse.\n\n'

read -rsp "1/5  Chave da API do Brevo (começa com xkeysib-): " BREVO; echo; BREVO=$(limpa "$BREVO")
read -rp  "2/5  Número da lista no Brevo: " LISTA; LISTA=$(limpa "$LISTA")
read -rp  "3/5  Número do modelo de e-mail de confirmação no Brevo: " MODELO; MODELO=$(limpa "$MODELO")
read -rp  "4/5  Chave pública do Turnstile (site key, começa com 0x): " SITEKEY; SITEKEY=$(limpa "$SITEKEY")
read -rsp "5/5  Chave secreta do Turnstile (secret key, começa com 0x): " SEGREDO; echo; SEGREDO=$(limpa "$SEGREDO")

printf '\nConferindo...\n'
[[ "$BREVO" == xkeysib-* ]] || falha "a chave do Brevo não começa com xkeysib- (tem ${#BREVO} caracteres). Copie de novo em Brevo > SMTP & API > Chaves de API."
[[ "$LISTA" =~ ^[0-9]+$ ]] || falha "o número da lista tem que ser só número."
[[ "$MODELO" =~ ^[0-9]+$ ]] || falha "o número do modelo tem que ser só número."
[[ "$SITEKEY" == 0x* ]] || falha "a chave pública do Turnstile não começa com 0x."
[[ "$SEGREDO" == 0x* ]] || falha "a chave secreta do Turnstile não começa com 0x (tem ${#SEGREDO} caracteres)."
[[ "$SITEKEY" != "$SEGREDO" ]] || falha "a chave pública e a secreta do Turnstile estão iguais: a secreta é a outra."

conta=$(curl -s -o /dev/null -w '%{http_code}' https://api.brevo.com/v3/account -H "api-key: $BREVO" -H 'accept: application/json')
[[ "$conta" == 200 ]] || falha "o Brevo recusou a chave (resposta $conta)."
printf '  ok  chave do Brevo\n'

lista=$(curl -s -o /dev/null -w '%{http_code}' "https://api.brevo.com/v3/contacts/lists/$LISTA" -H "api-key: $BREVO" -H 'accept: application/json')
[[ "$lista" == 200 ]] || falha "a lista $LISTA não existe nessa conta do Brevo (resposta $lista)."
printf '  ok  lista %s\n' "$LISTA"

modelo=$(curl -s "https://api.brevo.com/v3/smtp/templates/$MODELO" -H "api-key: $BREVO" -H 'accept: application/json' || true)
printf '%s' "$modelo" | grep -q '"doiTemplate":true' || falha "o modelo $MODELO não é de confirmação (double opt-in). No Brevo, o modelo precisa ter o link {{ doubleoptin }}."
printf '  ok  modelo de confirmação %s\n' "$MODELO"

# Chave secreta certa: o Cloudflare responde "invalid-input-response" a um comprovante falso.
# Chave errada: responde "invalid-input-secret".
ts=$(curl -s https://challenges.cloudflare.com/turnstile/v0/siteverify --data-urlencode "secret=$SEGREDO" --data-urlencode "response=teste-falso" || true)
printf '%s' "$ts" | grep -q 'invalid-input-secret' && falha "o Cloudflare recusou a chave secreta do Turnstile."
printf '%s' "$ts" | grep -q 'invalid-input-response' || falha "não consegui conferir a chave secreta do Turnstile agora (sem internet?)."
printf '  ok  chave secreta do Turnstile\n'

printf '\nGravando no Cloudflare Pages (projeto %s)...\n' "$PROJETO"
grava() { printf '%s' "$2" | npx wrangler pages secret put "$1" --project-name "$PROJETO" >/dev/null && printf '  ok  %s\n' "$1"; }
grava BREVO_API_KEY "$BREVO"
grava BREVO_LISTA_ID "$LISTA"
grava BREVO_MODELO_DOI "$MODELO"
grava TURNSTILE_SECRET "$SEGREDO"

sed -i '' "s/^export const TURNSTILE_SITEKEY = \".*\";/export const TURNSTILE_SITEKEY = \"$SITEKEY\";/" src/data/config.ts
printf '  ok  chave pública em src/data/config.ts\n'

printf '\nPronto. Falta publicar o site de novo pra valer: avise o Claude ("liguei a lista").\n\n'

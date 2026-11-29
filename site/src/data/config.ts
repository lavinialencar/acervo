// Configuração pública do site. Nada aqui é segredo: vai pro navegador de qualquer visitante.

// Chave pública (site key) do Turnstile do Cloudflare, a verificação de humano da lista de espera.
// Vazia enquanto a verificação não for criada no painel do Cloudflare: o formulário continua
// aparecendo e a função responde "a lista ainda não abriu" (passo a passo em site/README.md).
export const TURNSTILE_SITEKEY = "";

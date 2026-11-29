// Configuração pública do site. Nada aqui é segredo: vai pro navegador de qualquer visitante.

// Chave pública (site key) do Turnstile do Cloudflare, a verificação de humano da lista de espera.
// Vazia enquanto a verificação não for criada no painel do Cloudflare: o formulário continua
// aparecendo e a função responde "a lista ainda não abriu" (passo a passo em site/README.md).
export const TURNSTILE_SITEKEY = "";

// Endereço do app no navegador (web app). Vazio enquanto ele não estiver no ar: a chamada do app
// mostra a lista de espera. Com o endereço aqui, todas as chamadas do app (início, guias e página
// do app) trocam a lista de espera pelo botão "Abrir o app". Quem passa o endereço é a sessão do app.
export const APP_WEB_URL = "";

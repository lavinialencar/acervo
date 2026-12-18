// Configuração pública do site. Nada aqui é segredo: vai pro navegador de qualquer visitante.

// Endereço do app no navegador (web app), no ar desde 06/12/2026 (Worker acervo-app, app/wrangler.jsonc).
// Com o endereço aqui, as chamadas do app (início, guias e página do app) viram o botão "Abrir o app".
// Vazio, elas voltam a levar pra página do app.
export const APP_WEB_URL = "https://app.acervodocs.com";
// Enquanto for true, o site não leva ao app: todo botão do app diz "Em breve" e não abre nada (pedido dela em
// 06/12/2026, "no botao do app deixe: em breve?", escolha "Vira Em breve"). O app segue no endereço acima, sem link
// no site. No dia de liberar, trocar pra false: os botões voltam a ser "Abrir o app".
// Liberado em 18/12/2026 com o ok dela ("Pode liberar"), pra o app começar a contar quem usa.
export const APP_EM_BREVE = false;

// Cópia dos prazos guardada no Zenodo, com DOI (https://zenodo.org/records/24671108).
// O DOI vale pra todas as versões e sempre leva à mais nova. Quando sair um depósito novo,
// troque só `versao` (número do registro novo) e `data`; o DOI e o `conceito` ficam.
export const ZENODO = {
  doi: "10.5281/zenodo.24671107",
  conceito: "24671107",
  versao: "24671108",
  data: "2026-11-30",
  titulo: "Prazos da vida adulta no Brasil, com a fonte oficial de cada um (Acervo)",
};

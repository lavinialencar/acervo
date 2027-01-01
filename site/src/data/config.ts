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

// "Tenho direito?" (/tenho-direito, 18/12/2026): o cofre na Terminal 3, só no endereço de demonstração
// (?exemplo) desde 01/01/2027, parte 165. Com false, a página fica só com a conta
// no aparelho e o cofre some sem deixar buraco; pra tirar de vez, apagar também components/CofreDireito.astro,
// public/tenho-direito/cofre/ e as funções functions/t3n e functions/api/tenho-direito. O código do cofre mora no
// repositório lavinialencar/tenho-direito. Nada aqui é segredo: são endereços públicos da rede da Terminal 3.
export const TENHO_DIREITO_COFRE = true;
export const COFRE_T3N = {
  modulo: "/tenho-direito/cofre/cofre.js",
  prefixo: "/t3n",
  orgDid: "did:t3n:494fe7d3bb5ef5e84d4a7d07ba5af6c7576c2d2b",
  agenteDid: "did:t3n:37ede489ce4ce265d500083cb791e082cba40b5b",
  contrato: "z:0ebb6f21ba7240d8d503d3ab1fcaead6da63a4ce:tenho-direito",
};

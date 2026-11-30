// Configuração pública do site. Nada aqui é segredo: vai pro navegador de qualquer visitante.

// Endereço do app no navegador (web app). Vazio enquanto ele não estiver no ar: as chamadas do app
// (início, guias e página do app) levam pra página do app. Com o endereço aqui, elas viram o botão
// "Abrir o app". Quem passa o endereço é a sessão do app.
export const APP_WEB_URL = "";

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

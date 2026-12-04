import { defineConfig } from "astro/config";

// Site estático dos guias do Acervo. Os passos, prazos e fontes de cada guia vêm
// direto de ../app/src/data/guias (a mesma fonte do app), por isso o Vite pode ler ".."
export default defineConfig({
  site: "https://acervodocs.com",
  trailingSlash: "never",
  build: { format: "file", inlineStylesheets: "always" },
  vite: { server: { fs: { allow: [".."] } } },
});

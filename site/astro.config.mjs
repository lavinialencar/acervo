import { defineConfig } from "astro/config";

// Site estático dos guias do Acervo. Os passos, prazos e fontes de cada guia vêm
// direto de ../app/src/data/guias (a mesma fonte do app), por isso o Vite pode ler ".."
export default defineConfig({
  site: "https://acervo-1ys.pages.dev",
  trailingSlash: "never",
  build: { format: "file" },
  vite: { server: { fs: { allow: [".."] } } },
});

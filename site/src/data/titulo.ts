// Título da aba, do Google e do compartilhamento: "Assunto | Acervo".
// Separador é a barra vertical, uma das três que o Google cita (hífen, dois-pontos ou barra).
// Nunca o ponto médio (·), que ela acha cara de IA, nem travessão ou hífen fazendo papel de travessão.
// A marca só entra se o título inteiro couber em 60 caracteres: acima disso o Google corta o fim,
// e ele já mostra o nome do site à parte no resultado. A trava (scripts/conferir.mjs) confere os dois.
export const MAX_TITULO = 60;

export function comMarca(assunto: string): string {
  const completo = `${assunto} | Acervo`;
  return completo.length <= MAX_TITULO ? completo : assunto;
}

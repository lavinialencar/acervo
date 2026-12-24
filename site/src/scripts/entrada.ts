// A entrada das animações, sem piscar. O estado de antes (escondido) vem do styles/entrada.css desde a primeira pintura,
// enquanto o <html> tiver data-anima (posto pelo script do <head>, no Base.astro). Aqui, os dois lados da passagem.

/** A página ainda está no estado de antes? Se não (menos movimento, impressão, ou o script demorou mais de 3 s e o <head>
 *  já mostrou tudo), o bloco fica pronto e não anima: esconder de novo o que a pessoa já viu é o defeito. */
export const podeAnimar = () => document.documentElement.hasAttribute("data-anima");

/** O script do bloco assumiu: chamar depois de pôr os valores de partida, ou quando decidir que ele aparece pronto. */
export const solta = (bloco: Element | null | undefined) => bloco?.setAttribute("data-solto", "");

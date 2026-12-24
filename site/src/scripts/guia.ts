// Comportamento da página de guia: sumário na barra + progresso, calculadora de prazos,
// lista de documentos que lembra o que foi marcado, imprimir, e a assinatura da marca na
// linha do tempo (GSAP). Tudo funciona sem animação; o GSAP só entra se houver movimento.
import { gsap } from "gsap";
import { podeAnimar, solta } from "./entrada";

const guarda = {
  ler(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  por(k: string, v: string) { try { localStorage.setItem(k, v); } catch {} },
};

function somar(base: Date, dias?: number, meses?: number) {
  const d = new Date(base.getTime());
  if (meses) {
    const dia = d.getDate();
    d.setDate(1); d.setMonth(d.getMonth() + meses);
    const ultimo = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(dia, ultimo));
  } else if (dias) d.setDate(d.getDate() + dias);
  return d;
}
const br = (d: Date) => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });

function sumario() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>(".sum-lista a")];
  const barra = document.querySelector<HTMLElement>(".progresso i");
  const alvos = links.map((a) => document.getElementById(a.dataset.alvo!)).filter(Boolean) as HTMLElement[];
  const artigo = document.querySelector<HTMLElement>(".guia");
  const botao = document.querySelector<HTMLButtonElement>(".sum-bt");
  const lista = document.querySelector<HTMLElement>(".sum-lista");
  const rotulo = document.querySelector<HTMLElement>("[data-sum-atual]");
  // barra ainda no fluxo (não grudou no alto): o CSS esconde o símbolo, Guias e Buscar, que repetiam o cabeçalho
  const nav = document.querySelector<HTMLElement>(".sumario");
  // A barra presa diz a parte que está na tela; o botão abre o sumário com título e resumo (23/12/2026). Nada aqui rola a
  // página: o scrollIntoView antigo puxava a página de volta e travava a rolagem com o dedo.
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const abrir = (sim: boolean) => {
    if (!botao || !lista) return;
    lista.hidden = !sim;
    botao.setAttribute("aria-expanded", String(sim));
    // No celular a barra parada fica no pé da tela e o sumário abriria pra fora dela: no toque, a página sobe só o
    // que falta pra ele aparecer inteiro, sem chegar a prender a barra.
    if (!sim || !nav) return;
    const falta = Math.min(lista.getBoundingClientRect().bottom + 12 - window.innerHeight, nav.getBoundingClientRect().top - 8);
    if (falta > 0) window.scrollBy({ top: falta, behavior: semMovimento ? "auto" : "smooth" });
  };
  botao?.addEventListener("click", () => abrir(lista?.hidden ?? false));
  links.forEach((a) => a.addEventListener("click", () => abrir(false)));
  document.addEventListener("click", (e) => { if (lista && !lista.hidden && !(e.target as HTMLElement).closest(".sum-in")) abrir(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lista && !lista.hidden) { abrir(false); botao?.focus(); } });
  let pedido = false;
  let anterior = -2, nomeada = -2;
  // Solta, a barra começa "Sumário" na borda do texto; presa, o símbolo
  // entra à esquerda e empurra a seção uns 45 px. Em vez de pular, a seção
  // desliza até o lugar novo e o símbolo acende depois (FLIP com GSAP,
  // 21/12/2026). É troca de estado, então segue o tempo de abrir e fechar
  // do DESIGN.md (0,2 s). Na primeira leitura, e com movimento reduzido, só troca.
  // O nome da parte na barra é o mesmo do sumário; quando não cabe na largura (celular), entra o nome curto dela.
  const nomear = () => {
    const a = links[anterior];
    if (!rotulo) return;
    rotulo.textContent = a?.querySelector(".sum-t")?.textContent ?? "";
    if (a && rotulo.scrollWidth > rotulo.clientWidth) rotulo.textContent = a.dataset.curto ?? "";
  };
  const secao = nav?.querySelector<HTMLElement>(".sum-sec");
  const casa = nav?.querySelector<HTMLElement>(".sum-casa");
  let primeira = true;
  const atualizar = () => {
    pedido = false;
    let virou = false;
    if (nav) {
      const solta = nav.getBoundingClientRect().top > 1;
      if (solta !== nav.classList.contains("solta")) {
        const antes = secao?.getBoundingClientRect().left ?? 0;
        nav.classList.toggle("solta", solta);
        virou = true;
        if (secao && !primeira && !semMovimento) {
          const dx = antes - secao.getBoundingClientRect().left;
          if (dx) gsap.fromTo(secao, { x: dx }, { x: 0, duration: 0.2, ease: "power3.out", overwrite: true, clearProps: "transform" });
          // O símbolo só acende quando a seção já saiu da frente dele.
          if (!solta && casa) gsap.fromTo(casa, { autoAlpha: 0 }, { autoAlpha: 1, delay: 0.1, duration: 0.15, ease: "power1.out", overwrite: true, clearProps: "opacity,visibility" });
        }
      }
      primeira = false;
    }
    const y = window.scrollY + 140;
    let atual = -1;
    alvos.forEach((el, i) => { if (el.getBoundingClientRect().top + window.scrollY <= y) atual = i; });
    if (atual !== anterior) {
      anterior = atual;
      links.forEach((a, i) => { a.classList.toggle("ativo", i === atual); if (i === atual) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      nav?.classList.toggle("sem-parte", atual < 0);
    }
    // Mede de novo quando a barra prende: rolando devagar, a parte muda com a barra ainda parada, e o nome escondido não tem
    // largura pra comparar.
    if (atual !== nomeada || virou) { nomeada = atual; nomear(); }
    if (barra && artigo) {
      const ini = artigo.offsetTop, fim = ini + artigo.offsetHeight - window.innerHeight;
      barra.style.transform = `scaleX(${Math.min(1, Math.max(0, (window.scrollY - ini) / Math.max(1, fim - ini)))})`;
    }
  };
  const pede = () => { if (!pedido) { pedido = true; requestAnimationFrame(atualizar); } };
  window.addEventListener("scroll", pede, { passive: true });
  window.addEventListener("resize", () => { nomear(); pede(); }, { passive: true });
  atualizar();
  document.fonts?.ready.then(nomear);
  barraComoCabecalho(() => abrir(false));
}

// Guias e Buscar na barra presa: o Guias abre o mesmo menu dos momentos do cabeçalho, preso logo
// embaixo da barra; o Buscar abre a mesma busca. Sem JavaScript os dois seguem como links.
function barraComoCabecalho(fechaSecoes: () => void) {
  const raiz = document.documentElement;
  const nav = document.querySelector<HTMLElement>(".sumario");
  const menu = document.querySelector<HTMLDetailsElement>("[data-menu-guias]");
  const painel = document.getElementById("menu-momentos");
  const guiasBt = document.querySelector<HTMLAnchorElement>("[data-sum-guias]");
  const buscaBt = document.querySelector<HTMLAnchorElement>("[data-sum-busca]");
  if (guiasBt && menu && painel && nav) {
    guiasBt.setAttribute("role", "button");
    guiasBt.setAttribute("aria-haspopup", "true");
    guiasBt.setAttribute("aria-controls", "menu-momentos");
    guiasBt.setAttribute("aria-expanded", "false");
    let yAbriu = 0;
    const pintar = () => {
      const daBarra = menu.open && raiz.classList.contains("menu-da-barra");
      guiasBt.setAttribute("aria-expanded", String(daBarra));
      if (!menu.open) { raiz.classList.remove("menu-da-barra"); painel.style.removeProperty("top"); painel.style.removeProperty("max-height"); }
    };
    menu.addEventListener("toggle", pintar);
    guiasBt.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation(); // o clique fora do cabeçalho fecharia o menu na mesma hora
      fechaSecoes();
      const abre = !(menu.open && raiz.classList.contains("menu-da-barra"));
      if (abre) {
        const fim = Math.max(0, Math.round(nav.getBoundingClientRect().bottom));
        painel.style.top = `${fim}px`;
        painel.style.maxHeight = `calc(100dvh - ${fim}px)`;
        raiz.classList.add("menu-da-barra");
        yAbriu = window.scrollY;
        menu.open = true;
        painel.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
      } else menu.open = false;
      pintar();
    });
    // rolar a página com o menu aberto pela barra fecha o menu (ele ficaria solto da barra)
    window.addEventListener("scroll", () => { if (menu.open && raiz.classList.contains("menu-da-barra") && Math.abs(window.scrollY - yAbriu) > 24) menu.open = false; }, { passive: true });
  }
  buscaBt?.addEventListener("click", (e) => {
    if (!document.querySelector("[data-busca-painel]")) return; // sem a busca, segue o link
    e.preventDefault();
    fechaSecoes();
    if (menu?.open) menu.open = false;
    document.dispatchEvent(new CustomEvent("acervo:buscar", { detail: "" }));
  });
}

function calculadora(slug: string) {
  const campo = document.getElementById("data-evento") as HTMLInputElement | null;
  if (!campo) return;
  const chave = `acervo:data:${slug}`;
  const pintar = () => {
    const v = campo.value;
    const base = v ? new Date(v + "T12:00:00") : null;
    document.querySelectorAll<HTMLElement>("[data-dias],[data-meses]").forEach((el) => {
      const dias = Number(el.dataset.dias) || undefined, meses = Number(el.dataset.meses) || undefined;
      const alvo = el.querySelector<HTMLElement>(".m-data, [data-data]");
      if (!alvo) return;
      if (!base || isNaN(base.getTime())) { if (alvo.classList.contains("m-data")) alvo.textContent = ""; return; }
      alvo.textContent = `até ${br(somar(base, dias, meses))}`;
    });
    if (v) guarda.por(chave, v);
  };
  const salvo = guarda.ler(chave);
  if (salvo) campo.value = salvo;
  campo.addEventListener("input", pintar);
  pintar();
}

function lista(slug: string) {
  const chave = `acervo:docs:${slug}`;
  let marcados: number[] = [];
  try { marcados = JSON.parse(guarda.ler(chave) || "[]"); } catch {}
  document.querySelectorAll<HTMLInputElement>(".check input").forEach((c) => {
    const i = Number(c.dataset.i);
    c.checked = marcados.includes(i);
    c.addEventListener("change", () => {
      marcados = c.checked ? [...new Set([...marcados, i])] : marcados.filter((x) => x !== i);
      guarda.por(chave, JSON.stringify(marcados));
    });
  });
  document.querySelector("[data-imprimir]")?.addEventListener("click", () => window.print());
}

// A assinatura da marca na linha do tempo (escolha dela em 04/12/2026, "Troca pela assinatura"; DESIGN.md seção 9; vertical
// desde 23/12/2026): o traço desce do primeiro prazo ao último e o ponto azul pousa quando o traço chega nele, com as curvas
// e o gatilho do início (power2.inOut no traço, back.out(2.6) no pouso, um IntersectionObserver só, sem o ScrollTrigger). O
// texto nasce no lugar; só o enfeite (aria-hidden) espera a vez, escondido pelo styles/entrada.css desde a primeira pintura.
// O eixo mora no CSS: aqui só se anima transform/opacity.
function movimento() {
  const trilho = document.querySelector<HTMLElement>(".trilho");
  // menos movimento pedido, ou o script chegou tarde e o eixo já apareceu: nada se esconde
  if (!trilho || !podeAnimar()) return;
  // guia aberto já rolado abaixo dos prazos (link direto pra uma seção): fica tudo pronto
  if (trilho.getBoundingClientRect().bottom < 0) return solta(trilho);

  const pontos = [...trilho.querySelectorAll<HTMLElement>(".eixo-pt")];
  const linhas = [...trilho.querySelectorAll<HTMLElement>(".eixo-tr")];
  const pousa = { y: 0, scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(2.6)" };
  const curva = gsap.parseEase("power2.inOut");
  // em que fração do tempo o traço chega a uma fração f do caminho (o inverso da curva; f/n daria o ponto adiantado)
  const chega = (f: number) => { let a = 0, b = 1; for (let k = 0; k < 24; k++) { const m = (a + b) / 2; if (curva(m) < f) a = m; else b = m; } return (a + b) / 2; };
  let estado: "espera" | "tocando" | "feito" = "espera";
  let tl: gsap.core.Timeline | null = null;
  let olho: IntersectionObserver | null = null;
  let tamanho: ResizeObserver | null = null;

  const pronto = () => {
    if (estado === "feito") return;
    estado = "feito";
    tl?.kill();
    gsap.set([...pontos, ...linhas], { clearProps: "transform,opacity,visibility" });
    olho?.disconnect();
    tamanho?.disconnect();
    window.removeEventListener("scroll", confere);
    window.removeEventListener("beforeprint", pronto);
  };
  // a restauração da rolagem (recarregar no meio do guia) pode pular o trilho sem o observador avisar
  const confere = () => { if (estado === "espera" && trilho.getBoundingClientRect().bottom < 0) pronto(); };

  const toca = () => {
    if (estado !== "espera") return;
    olho?.disconnect();
    estado = "tocando";
    // Cada item desenha o seu pedaço do traço. O caminho inteiro é um só: a altura vem de offsetHeight, que não muda com o
    // scaleY 0, e cada pedaço ocupa a sua parte dele.
    const alturas = linhas.map((l) => l.offsetHeight);
    const total = alturas.reduce((a, h) => a + h, 0) || 1;
    const inicio = alturas.map((_, i) => alturas.slice(0, i).reduce((a, h) => a + h, 0));
    const dura = Math.min(1.6, 0.5 + 0.2 * linhas.length); // 4 prazos em 1,3 s; de 6 pra cima, 1,6 s
    const passo = { p: 0 };
    tl = gsap.timeline({ onComplete: pronto });
    tl.to(passo, { p: 1, duration: dura, ease: "power2.inOut", onUpdate: () => {
      const y = passo.p * total;
      linhas.forEach((l, i) => gsap.set(l, { scaleY: alturas[i] ? Math.min(1, Math.max(0, (y - inicio[i]) / alturas[i])) : 1 }));
    } }, 0);
    // o ponto fica a --meio do alto do item, que é a altura do traço do último
    const meio = alturas[alturas.length - 1];
    pontos.forEach((p, i) => tl!.to(p, pousa, i === 0 ? 0 : dura * chega(Math.min(1, (inicio[i] + meio) / total))));
  };

  gsap.set(pontos, { y: -10, scale: 0.6, autoAlpha: 0 });
  gsap.set(linhas, { scaleY: 0 });
  solta(trilho);
  // Toca uma vez, quando o trilho chega a 60% da altura da tela. Se ele entra por cima (voltando a rolagem) ou já está
  // acima da tela, aparece pronto, sem tocar.
  olho = new IntersectionObserver((vistos) => {
    const v = vistos[vistos.length - 1];
    if (v.isIntersecting) { if (v.boundingClientRect.top < 0) pronto(); else toca(); }
    else if (v.boundingClientRect.bottom < 0) pronto();
  }, { rootMargin: "0px 0px -40% 0px" });
  olho.observe(trilho);
  window.addEventListener("scroll", confere, { passive: true });
  window.addEventListener("beforeprint", pronto);
  // a calculadora, a fonte ou a largura mudando no meio da animação: termina na hora (o eixo do CSS já está no lugar)
  let medida = "";
  tamanho = new ResizeObserver(() => {
    const r = trilho.getBoundingClientRect();
    const agora = `${Math.round(r.width)}x${Math.round(r.height)}`;
    if (medida && agora !== medida && estado === "tocando") pronto();
    medida = agora;
  });
  tamanho.observe(trilho);
}

export function iniciarGuia() {
  const slug = document.querySelector<HTMLElement>("[data-guia]")?.dataset.guia ?? "guia";
  sumario();
  calculadora(slug);
  lista(slug);
  movimento();
}

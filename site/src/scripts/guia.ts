// Comportamento da página de guia: sumário ativo + progresso, calculadora de prazos,
// lista de documentos que lembra o que foi marcado, imprimir, e o momento de animação
// da linha do tempo (GSAP). Tudo funciona sem animação; o GSAP só entra se houver movimento.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
  const links = [...document.querySelectorAll<HTMLAnchorElement>(".chips a")];
  const barra = document.querySelector<HTMLElement>(".progresso i");
  const alvos = links.map((a) => document.getElementById(a.dataset.alvo!)).filter(Boolean) as HTMLElement[];
  const artigo = document.querySelector<HTMLElement>(".guia");
  const botao = document.querySelector<HTMLButtonElement>(".sum-bt");
  const lista = document.querySelector<HTMLElement>(".sum-lista");
  const rotulo = document.querySelector<HTMLElement>("[data-sum-atual]");
  const inicial = rotulo?.textContent ?? "";
  // Barra com a seção atual; a lista abre numa linha reta com nós (29/11/2026). Nada aqui rola a
  // página: o scrollIntoView antigo puxava a página de volta e travava a rolagem com o dedo.
  const abrir = (sim: boolean) => {
    if (!botao || !lista) return;
    lista.hidden = !sim;
    botao.setAttribute("aria-expanded", String(sim));
  };
  botao?.addEventListener("click", () => abrir(lista?.hidden ?? false));
  links.forEach((a) => a.addEventListener("click", () => abrir(false)));
  document.addEventListener("click", (e) => { if (lista && !lista.hidden && !(e.target as HTMLElement).closest(".sum-in")) abrir(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lista && !lista.hidden) { abrir(false); botao?.focus(); } });
  let pedido = false;
  let anterior = -2;
  const atualizar = () => {
    pedido = false;
    const y = window.scrollY + 140;
    let atual = -1;
    alvos.forEach((el, i) => { if (el.getBoundingClientRect().top + window.scrollY <= y) atual = i; });
    if (atual !== anterior) {
      anterior = atual;
      links.forEach((a, i) => a.classList.toggle("ativo", i === atual));
      if (rotulo) rotulo.textContent = links[atual]?.textContent ?? inicial;
    }
    if (barra && artigo) {
      const ini = artigo.offsetTop, fim = ini + artigo.offsetHeight - window.innerHeight;
      barra.style.transform = `scaleX(${Math.min(1, Math.max(0, (window.scrollY - ini) / Math.max(1, fim - ini)))})`;
    }
  };
  window.addEventListener("scroll", () => { if (!pedido) { pedido = true; requestAnimationFrame(atualizar); } }, { passive: true });
  atualizar();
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

function movimento() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  const trilho = document.querySelector<HTMLElement>(".trilho");
  if (!trilho) return;
  // Texto nunca some: os cartões de prazo sobem de leve, um depois do outro, e o número assenta.
  // Quem não rola (robô, leitor de tela) vê tudo parado no lugar.
  const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
  tl.fromTo(trilho.querySelectorAll(".marco"), { y: 18 }, { y: 0, duration: 0.9, stagger: 0.08, immediateRender: false })
    .fromTo(trilho.querySelectorAll(".t-num, .t-txt"), { y: 8, filter: "blur(3px)" }, { y: 0, filter: "blur(0px)", duration: 0.7, stagger: 0.08, immediateRender: false }, 0.08);
  ScrollTrigger.create({ trigger: trilho, start: "top 88%", once: true, onEnter: () => tl.restart() });
  // sem rolar até lá (link direto pra uma seção abaixo), os cartões já ficam no lugar
  if (trilho.getBoundingClientRect().bottom < 0) tl.progress(1);
}

export function iniciarGuia() {
  const slug = document.querySelector<HTMLElement>("[data-guia]")?.dataset.guia ?? "guia";
  sumario();
  calculadora(slug);
  lista(slug);
  movimento();
}

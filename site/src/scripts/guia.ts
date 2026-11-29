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
  // Texto nunca some: só a linha se desenha e os nós brotam. Quem não rola (robô, leitor de tela) vê tudo.
  const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
  tl.fromTo(trilho, { "--trilho": 0 }, { "--trilho": 1, duration: 1.3, ease: "power3.inOut", immediateRender: false })
    .fromTo(trilho.querySelectorAll(".no"), { scale: 0.2 }, { scale: 1, duration: 0.7, stagger: 0.16, ease: "back.out(2.4)", immediateRender: false }, 0.1)
    .fromTo(trilho.querySelectorAll(".quando"), { y: 10, filter: "blur(4px)" }, { y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.16, immediateRender: false }, 0.2);
  ScrollTrigger.create({ trigger: trilho, start: "top 88%", once: true, onEnter: () => tl.restart() });
  // sem rolar até lá (link direto pra uma seção abaixo), a linha já aparece inteira
  if (trilho.getBoundingClientRect().bottom < 0) tl.progress(1);
}

export function iniciarGuia() {
  const slug = document.querySelector<HTMLElement>("[data-guia]")?.dataset.guia ?? "guia";
  sumario();
  calculadora(slug);
  lista(slug);
  movimento();
}

// Todo arquivo .ts desta pasta (menos este) que exporta `guia` vira página. Ordem: `ordem`, depois título.
import type { GuiaSite } from "../data/tipos";

const mods = import.meta.glob<{ guia: GuiaSite }>(["./*.ts", "!./index.ts"], { eager: true });
export const guias: GuiaSite[] = Object.values(mods)
  .map((m) => m.guia)
  .filter(Boolean)
  .sort((a, b) => (a.ordem ?? 99) - (b.ordem ?? 99) || a.pergunta.localeCompare(b.pergunta, "pt-BR"));
export const guiaPorSlug = (s: string) => guias.find((g) => g.slug === s);

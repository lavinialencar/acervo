// Modelo de um guia do site. Regra de proveniência (AGENTS.md): todo fato tem fonte,
// tipo de prazo e data de consulta. O jeito mais seguro é apontar pro passo do app
// (`de`), que já foi conferido; só o que o app ainda não tem entra inline, com a
// fonte completa. O build quebra se um `de` não existir no guia do app.
import type { Guia, TabelaPasso, TipoPrazo } from "../../../app/src/types/modelo";
import type { Tema } from "./icones";

export type { Guia, TabelaPasso, TipoPrazo };

export type Status = "lido" | "orientacao";

export interface Fonte {
  nome: string;
  url?: string;
  consultadoEm: string;
  status: Status; // lido = abrimos a lei ou a página oficial; orientacao = prática, sem lei lida
}

export interface PassoSite {
  de?: string;            // título exato do passo no guia do app
  titulo?: string;        // sobrescreve o título do app (linguagem de busca)
  texto?: string;         // explicação em linguagem leiga; se ausente, usa a do app
  onde?: { nome: string; url?: string };
  documentos?: string[];
  prazo?: string;         // como o prazo aparece no selo: "até 90 dias"
  tipoPrazo?: TipoPrazo;  // obrigatório quando não há `de`
  fonte?: Fonte;          // obrigatório quando não há `de`
  tabela?: TabelaPasso;   // só no passo sem `de` (21/12/2026): o mesmo desenho da tabela que vem do app
}

export interface MarcoLinha {
  quando: string;         // "24 horas", "90 dias"
  dias?: number;          // prazo em dias desde o evento (calcula a data)
  meses?: number;         // prazo em meses (CPC fala em meses; nunca converter)
  titulo: string;
  tipoPrazo: TipoPrazo;
  ancora: string;         // id da seção
}

export interface Secao {
  id: string;
  curto: string;          // nome curto, pra barra presa quando o nome não cabe
  nome?: string;          // título no sumário, quando o curto diz pouco ("Doméstico" vira "Empregado doméstico")
  resumo: string;         // a linha do sumário embaixo do título: um trecho, sem ponto final; número só se estiver na seção
  titulo: string;
  intro?: string;
  passos: PassoSite[];
}

export interface GuiaSite {
  slug: string;
  ordem?: number;         // posição na lista (menor primeiro)
  categoria: string;
  app?: Guia;             // guia do app de onde vêm os passos
  pergunta: string;       // H1: a frase que a pessoa digita
  tituloSeo: string;      // <title>, até ~60 caracteres
  descricao: string;      // meta description, até ~155 caracteres
  resumo: string;
  publicadoEm: string;
  conferidoEm: string;
  desenho: string;        // chave de components/Desenho.astro
  tema: Tema;             // ícone do cartão na lista de guias (data/icones.ts, DECISOES.md parte 69)
  linha?: { titulo: string; nome?: string; resumo: string; rotuloData?: string; nota?: string; marcos: MarcoLinha[] }; // rotuloData: pergunta do campo de data, padrão "Quando aconteceu?"
  secoes: Secao[];
  checklist: { titulo: string; resumo?: string; itens: string[] }; // resumo: só quando diz mais que "8 itens pra marcar e imprimir"
  cuidados: { titulo: string; texto: string }[];
  faq: { p: string; r: string }[];
  ajuda: string;          // quando procurar Defensoria ou advogado
  appTexto: string;       // o que o app faz com este guia
  naoVerificado?: string[];
  relacionados?: string[];
}

export interface PassoResolvido {
  titulo: string;
  texto: string;
  tabela?: TabelaPasso;   // vem do passo do app (21/12/2026); o Passo.astro desenha embaixo do texto
  onde?: { nome: string; url?: string };
  documentos?: string[];
  prazo?: string;
  tipoPrazo: TipoPrazo;
  fonte: Fonte;
}

export function resolverPasso(g: GuiaSite, p: PassoSite): PassoResolvido {
  if (p.de) {
    const base = g.app?.passos.find((x) => x.titulo === p.de);
    if (!base) throw new Error(`[${g.slug}] passo "${p.de}" não existe no guia do app`);
    return {
      titulo: p.titulo ?? base.titulo,
      texto: p.texto ?? base.descricao,
      // a tabela é parte do texto do app: quando o site escreve o próprio texto, ela fica de fora junto
      tabela: p.texto ? undefined : base.tabela,
      onde: p.onde,
      documentos: p.documentos ?? base.documentos,
      prazo: p.prazo,
      tipoPrazo: base.tipoPrazo,
      fonte: {
        nome: base.fonte,
        url: base.url,
        consultadoEm: base.consultadoEm,
        status: base.naoVerificado ? "orientacao" : "lido",
      },
    };
  }
  if (!p.titulo || !p.texto || !p.tipoPrazo || !p.fonte)
    throw new Error(`[${g.slug}] passo sem "de" precisa de titulo, texto, tipoPrazo e fonte`);
  return { titulo: p.titulo, texto: p.texto, tabela: p.tabela, onde: p.onde, documentos: p.documentos, prazo: p.prazo, tipoPrazo: p.tipoPrazo, fonte: p.fonte };
}

export const rotuloPrazo: Record<TipoPrazo, string> = {
  legal: "prazo da lei",
  regulamento: "regra do órgão",
  pratica: "recomendação",
  sem_prazo: "sem prazo",
};

export function dataBR(iso: string) {
  return iso.split("-").reverse().join("/");
}

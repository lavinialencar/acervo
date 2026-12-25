// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { sha256 } from '@noble/hashes/sha2.js';
import { guias } from '../data/guias';
import type { PassoFeitoRow, PendenciaRow } from '../db';
import { A_RUBIK, LARGURA_DO_NOME, NOME_RUBIK } from '../theme/simbolo';
import { corBase as c, raioBase as raio } from '../theme/tokensGerados';
import { ehValidadeDeDocumento, tituloNaLinha } from './acervo';
import { bytesParaBase64 } from './base64';
import type { ArquivoNaCopia, Copia, DocumentoNaCopia, PessoaNaCopia } from './copia';
import { nomeDoEvento } from './eventosGrade';
import { ABRE_DADOS, CARA, FECHA_DADOS, MARCA_DO_ARQUIVO, seguro } from './leituraDaCopia';
import { DA_CASA, donoDe, inicialDoNome, oQueTemNoPerfil, ordenarPessoas, parentescoNaTela } from './pessoas';
import {
  perguntasDaSaude,
  rascunhoDe,
  respostaDaSaude,
  rotuloDaPerguntaSaude,
  saudeEmBranco,
} from './perguntasSaude';
import { resumoCopia, registrosDeSaude } from './resumoCopia';
import { NOME_DO_GRUPO, ordenarPorData, ordenarRemedios, TIPOS_SAUDE, type RegistroSaude } from './saude';
import { semViuva } from './texto';
import { dataBr, formatarTamanho, ordenarPorVencimento } from './validadeDocumento';

// A cópia que abre sem o Acervo (24/12/2026, DECISOES.md parte 131): uma página
// só, com os textos, as fotos e os PDFs dentro, que se lê em qualquer navegador e
// volta pelo "Importar uma cópia" (leituraDaCopia.ts).
//
// Três regras seguram isso:
// 1. Tudo o que se lê já está escrito na página. O código só serve pra baixar PDF
//    grande (há relato de o Chrome recusar endereço "data:" acima de uns 2 MB),
//    então quem abre sem rodar código, como dizem ser a prévia de arquivos do
//    iPhone, vê os textos e as fotos.
// 2. A página nunca fala com a internet, e a regra dela (Content-Security-Policy)
//    proíbe: só entra o que já está no arquivo, e só roda o código que tem a
//    impressão digital certa. Um nome com código dentro não faz nada.
// 3. Data, nunca "vence em 12 dias" nem "4 anos": o arquivo fica guardado, e a
//    conta de hoje estaria errada amanhã.
//
// Os bytes de cada foto e PDF vão uma vez só, na própria página; os dados do fim
// levam o resto e o id de cada arquivo, e a importação junta os dois. A página é
// montada com uma vaga no lugar de cada arquivo, e quem escreve preenche uma de
// cada vez: a família com centenas de fotos não precisa caber inteira na memória.
// E ela só tem letra sem acento por dentro ("&#227;" é "ã"): o navegador lê esse
// texto na metade do espaço.

const VAGA = '\u0000';

const APARECEM_NA_PAGINA = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const frase = (texto: string) => seguro(semViuva(texto));
const diaDoInstante = (iso: string) => new Date(iso).toLocaleDateString('pt-BR');
const tipoSeguro = (mime: string) => (/^[\w.+-]+\/[\w.+-]+$/.test(mime) ? mime : 'application/octet-stream');

// ---- As partes da página ----

function arquivoNaPagina(a: ArquivoNaCopia, doc: string): string {
  const conteudo = `data:${tipoSeguro(a.mime)};base64,${VAGA}${a.id}${VAGA}`;
  const marca = `${MARCA_DO_ARQUIVO}${seguro(a.id)}"`;
  if (APARECEM_NA_PAGINA.includes(a.mime)) {
    return `<img ${marca} src="${conteudo}" alt="${seguro(`Foto de ${doc}: ${a.nome}`)}">`;
  }
  const tipo = a.mime === 'application/pdf' ? 'PDF' : a.mime.startsWith('image/') ? 'foto' : 'arquivo';
  return (
    `<div class="arquivo"><div><b>${seguro(a.nome)}</b><span>${tipo === 'PDF' ? 'PDF' : tipo === 'foto' ? 'Foto' : 'Arquivo'}${a.tamanho ? `, ${formatarTamanho(a.tamanho)}` : ''}${a.baixadoEm ? `, baixado em ${dataBr(a.baixadoEm)}` : ''}</span></div>` +
    `<a class="botao" ${marca} href="${conteudo}" download="${seguro(a.nome)}" aria-label="${seguro(`Baixar ${tipo}: ${a.nome}`)}">Baixar ${tipo}</a></div>`
  );
}

function documentoNaPagina(d: DocumentoNaCopia): string {
  const dados = [
    d.tipoDocumento && !['Outro', d.nome].includes(d.tipoDocumento) ? ['Tipo', d.tipoDocumento] : null,
    d.numero ? ['Número', d.numero] : null,
    d.validade ? ['Validade', dataBr(d.validade)] : null,
  ].filter((x): x is string[] => x !== null);
  return (
    `<article class="cartao"><h4>${frase(d.nome)}</h4>` +
    (dados.length > 0 ? `<dl>${dados.map(([r, v]) => `<div><dt>${r}</dt><dd>${seguro(v)}</dd></div>`).join('')}</dl>` : '') +
    (d.observacao ? `<p class="observacao">${seguro(d.observacao)}</p>` : '') +
    d.arquivos.map((a) => arquivoNaPagina(a, d.nome)).join('') +
    (d.arquivos.length === 0 ? '<p class="apoio">Sem foto nem PDF.</p>' : '') +
    '</article>'
  );
}

const linha = (titulo: string, apoio: string, fonte?: string | null) =>
  `<li><b>${frase(titulo)}</b><span>${frase(apoio)}</span>${fonte ? `<small>${frase(fonte)}</small>` : ''}</li>`;

const lista = (titulo: string, linhas: string[]) =>
  linhas.length > 0 ? `<h3>${titulo}</h3><ul class="grupo">${linhas.join('')}</ul>` : '';

// O passo sem prazo guarda só o id: o título vem do guia. Passo que saiu do guia
// continua nos dados, mas não tem o que escrever na página.
function passoNaPagina(r: PassoFeitoRow): { quando: string; html: string } | null {
  const guia = r.feito_em ? guias.find((g) => g.id === r.guia_id) : undefined;
  const passo = guia?.passos.find((p) => r.passo_id === p.id || r.passo_id.startsWith(`${p.id}:`));
  if (!guia || !passo || !r.feito_em) return null;
  return { quando: r.feito_em, html: linha(passo.titulo, `Feito em ${diaDoInstante(r.feito_em)}`, `Guia: ${nomeDoEvento(guia)}`) };
}

// Na cópia da saúde (24/12/2026, parte 135), cada registro com tudo o que a pessoa escreveu, nas palavras das perguntas
// do app. O arquivado também está aqui, dito que está.
function registroNaPagina(r: RegistroSaude, pet: boolean): string {
  const rascunho = rascunhoDe(r);
  const dados = perguntasDaSaude(r.tipo, r, { pet, criando: false })
    .filter((p) => p !== 'nome' && p !== 'observacao' && !saudeEmBranco(p, rascunho))
    .map((p) => [rotuloDaPerguntaSaude(p, r.tipo), respostaDaSaude(p, r)]);
  if (r.arquivadoEm) dados.push(['Arquivado em', diaDoInstante(r.arquivadoEm)]);
  return (
    `<article class="cartao"><h4>${frase(r.nome)}</h4>` +
    (dados.length > 0 ? `<dl>${dados.map(([rotulo, v]) => `<div><dt>${rotulo}</dt><dd>${seguro(v)}</dd></div>`).join('')}</dl>` : '') +
    (r.observacao ? `<p class="observacao">${seguro(r.observacao)}</p>` : '') +
    '</article>'
  );
}

function saudeDaPessoa(registros: RegistroSaude[], pet: boolean): string {
  return TIPOS_SAUDE.map((tipo) => {
    const itens = registros.filter((r) => r.tipo === tipo);
    if (itens.length === 0) return '';
    const emOrdem = tipo === 'remedio' ? ordenarRemedios(itens) : ordenarPorData(itens);
    return `<h3>${NOME_DO_GRUPO[tipo]}</h3>${emOrdem.map((r) => registroNaPagina(r, pet)).join('')}`;
  }).join('');
}

interface DoDono {
  documentos: DocumentoNaCopia[];
  prazos: PendenciaRow[];
  passos: PassoFeitoRow[];
}

function conteudoDoDono({ documentos, prazos, passos }: DoDono, morreu: boolean): string {
  // A validade já está no cartão do documento: não se repete na lista.
  const outros = prazos.filter((p) => !ehValidadeDeDocumento(p) || !documentos.some((d) => d.id === p.origem_no_id));
  const abertos = outros
    .filter((p) => !p.concluida_em && !morreu)
    .sort((a, b) => (a.data_vencimento < b.data_vencimento ? -1 : 1));
  const historico = [
    ...outros
      .filter((p) => p.concluida_em || morreu)
      .map((p) => ({
        quando: p.concluida_em ?? p.data_vencimento,
        html: linha(
          tituloNaLinha(p),
          p.concluida_em ? `Feito em ${diaDoInstante(p.concluida_em)}` : `A data era ${diaDoInstante(p.data_vencimento)}`,
          p.descricao
        ),
      })),
    ...passos.map(passoNaPagina).filter((x): x is { quando: string; html: string } => x !== null),
  ].sort((a, b) => (a.quando < b.quando ? 1 : -1));
  const partes =
    (documentos.length > 0 ? `<h3>Documentos</h3>${ordenarPorVencimento(documentos).map(documentoNaPagina).join('')}` : '') +
    lista('Prazos', abertos.map((p) => linha(tituloNaLinha(p), `Prazo: ${diaDoInstante(p.data_vencimento)}`, p.descricao))) +
    lista('Histórico', historico.map((h) => h.html));
  return partes || '<p class="apoio">Nada guardado neste perfil ainda.</p>';
}

// "Filha. Nasceu em 02/05/2020." O "Você" do app não serve aqui: quem lê o
// arquivo pode ser outra pessoa.
function quemEh(p: PessoaNaCopia): string {
  return [
    p.perfil === 'titular' ? null : parentescoNaTela(p),
    p.nascimento ? `Nasceu em ${dataBr(p.nascimento)}` : null,
    p.falecimento ? `Faleceu em ${dataBr(p.falecimento)}` : null,
  ]
    .filter(Boolean)
    .map((t) => `${t}.`)
    .join(' ');
}

function topoDaPessoa(p: PessoaNaCopia, titulo: 'h1' | 'h2'): string {
  const rosto =
    p.foto && APARECEM_NA_PAGINA.includes(p.foto.mime)
      ? `<img class="rosto" ${MARCA_DO_ARQUIVO}${seguro(p.foto.id)}" src="data:${tipoSeguro(p.foto.mime)};base64,${VAGA}${p.foto.id}${VAGA}" alt="">`
      : `<div class="rosto" aria-hidden="true">${seguro(inicialDoNome(p.nome))}</div>`;
  const quem = quemEh(p);
  // Foto que o navegador não mostra (HEIC) vira arquivo pra baixar: nada fica de fora.
  const solta = p.foto && !APARECEM_NA_PAGINA.includes(p.foto.mime) ? arquivoNaPagina(p.foto, p.nome) : '';
  return `<div class="pessoa">${rosto}<div><${titulo}>${frase(p.nome)}</${titulo}>${quem ? `<p>${frase(quem)}</p>` : ''}</div></div>${solta}`;
}

function sobreOArquivo(daSaude: boolean): string {
  const passos = [
    'Abra o Acervo em&nbsp;<a href="https://app.acervodocs.com" rel="noreferrer">app.acervodocs.com</a>.',
    'Toque em <b>Ajustes</b> e depois em <b>Importar uma&nbsp;cópia</b>.',
    'Escolha este arquivo. O que já estiver lá e for mais novo fica como&nbsp;está.',
  ];
  return (
    '<footer><h2>Sobre este arquivo</h2>' +
    '<p>Ele abre em qualquer navegador, sem internet e sem o Acervo. <b>Não tem senha:</b> quem tiver o arquivo vê tudo o que está&nbsp;aqui.</p>' +
    (daSaude
      ? '<p>Aqui estão as doses anotadas e a ficha de saúde. As fotos e os PDFs da carteira de vacinação estão na outra cópia, junto com os&nbsp;documentos.</p>'
      : '<p>As doses anotadas e a ficha de saúde não estão aqui: elas saem num arquivo separado, a cópia da saúde, em Ajustes. A ficha de emergência não entra em nenhuma cópia: ela nunca sai do&nbsp;aparelho.</p>') +
    `<h3>Pra levar de volta pro Acervo</h3><ol>${passos.map((p) => `<li><span>${p}</span></li>`).join('')}</ol></footer>`
  );
}

// ---- O único código da página ----

const CODIGO =
  "document.documentElement.className='com-codigo';" +
  "document.addEventListener('click',function(e){" +
  "var a=e.target.closest&&e.target.closest('a[data-arquivo]');if(!a)return;" +
  "var v=a.getAttribute('href'),i=v.indexOf(','),t=atob(v.slice(i+1)),b=new Uint8Array(t.length),n=0;" +
  'for(;n<t.length;n++)b[n]=t.charCodeAt(n);' +
  "var l=document.createElement('a');l.download=a.getAttribute('download');" +
  "l.href=URL.createObjectURL(new Blob([b],{type:v.slice(5,v.indexOf(';'))}));" +
  'e.preventDefault();document.body.appendChild(l);l.click();l.remove();' +
  'setTimeout(function(){URL.revokeObjectURL(l.href)},60000)});';

const REGRA =
  "default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; " +
  `script-src 'sha256-${bytesParaBase64(sha256(new TextEncoder().encode(CODIGO)))}'`;

const simbolo = (tamanho: number) =>
  `<svg width="${tamanho}" height="${tamanho}" viewBox="0 0 400 400" aria-hidden="true"><rect x="40" y="40" width="320" height="320" rx="80" fill="none" stroke="${c.tinta}" stroke-width="34"/><path d="${A_RUBIK}" fill="${c.tinta}"/><circle cx="284" cy="250" r="26" fill="${c.no}"/></svg>`;

// O nome é desenho da marca (Rubik 600 em curva), não texto na letra dos títulos.
const NOME = `<svg class="nome" width="${LARGURA_DO_NOME * 0.2}" height="20" viewBox="0 0 ${LARGURA_DO_NOME} 100" role="img" aria-label="Acervo"><path d="${NOME_RUBIK}" fill="${c.tinta}"/></svg>`;

const icone = () =>
  `data:image/svg+xml,${encodeURIComponent(simbolo(64).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}`;

const ESTILO = `
*{box-sizing:border-box}
html{color-scheme:light;-webkit-text-size-adjust:100%}
body{margin:0;background:${c.papel};color:${c.tinta};font:400 16px/1.5 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-variant-numeric:tabular-nums;overflow-wrap:break-word}
main{max-width:768px;margin:0 auto;padding:24px 24px 64px}
h1,h2,h3,h4,p,dl,dd,ul,ol{margin:0;padding:0}
h1,h2,h3{font-family:"DM Sans",Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-weight:700;letter-spacing:-.015em;line-height:1.2;text-wrap:balance}
h1{font-size:30px}h2{font-size:26px}h3{font-size:18px;margin:32px 0 12px}
h4{font-size:17px;line-height:1.35;font-weight:600}
b{font-weight:600}
p{color:${c.tinta2};text-wrap:pretty}
a{color:${c.noEscuro};text-underline-offset:3px}
a:focus-visible{outline:3px solid ${c.noEscuro};outline-offset:2px;border-radius:4px}
.marca{display:flex;align-items:center;gap:10px;margin-bottom:32px}
.marca .nome{flex:none;overflow:visible}
.marca span{margin-left:auto;font-size:14px;color:${c.fraco}}
.pessoa{display:flex;align-items:center;gap:18px}
.pessoa>div:last-child{min-width:0}
.pessoa p{margin-top:4px}
.rosto{flex:none;width:80px;height:80px;border-radius:50%;object-fit:cover;background:${c.noClaro};color:${c.noEscuro};display:flex;align-items:center;justify-content:center;font:700 32px/1 "DM Sans",Inter,system-ui,sans-serif}
.perfil{margin-top:56px;padding-top:40px;border-top:1px solid ${c.linha}}
.topo+.perfil{margin-top:40px}
.topo p{margin-top:6px}
.cartao{background:${c.card};border:1px solid ${c.linha};border-radius:${raio.card}px;padding:18px}
.cartao+.cartao{margin-top:14px}
dl{display:flex;flex-wrap:wrap;gap:10px 28px;margin-top:10px}
dt{font-size:13px;color:${c.fraco}}
dd{font-weight:600}
.observacao{margin-top:12px;white-space:pre-wrap}
.apoio{margin-top:10px;font-size:14px;color:${c.fraco}}
.cartao img{display:block;max-width:100%;max-height:900px;margin-top:14px;border-radius:10px;border:1px solid ${c.linha}}
.arquivo{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid ${c.linha}}
.arquivo>div{min-width:0;flex:1 1 120px}
.arquivo b,.arquivo span{display:block}
.arquivo span{font-size:14px;color:${c.fraco}}
.botao{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:${raio.botao}px;background:${c.noClaro};color:${c.noEscuro};font-weight:600;font-size:15px;text-decoration:none;white-space:nowrap}
.botao:hover{background:${c.noClaro2}}
.botao:focus-visible{border-radius:${raio.botao}px}
.grupo{list-style:none;background:${c.card};border:1px solid ${c.linha};border-radius:${raio.card}px;overflow:hidden}
.grupo li{padding:12px 18px}
.grupo li+li{border-top:1px solid ${c.linha}}
.grupo b,.grupo span,.grupo small{display:block}
.grupo span{font-size:14.5px;color:${c.tinta2}}
.grupo small{font-size:13px;color:${c.fraco}}
.grupo a{display:block;margin:-12px -18px;padding:12px 18px;color:inherit;text-decoration:none}
.grupo a:hover{background:${c.fosco}}
.grupo a:focus-visible{outline-offset:-3px;border-radius:${raio.card}px}
.aviso{margin-bottom:28px;padding:14px 18px;border-radius:${raio.card}px;background:${c.fosco}}
.com-codigo .aviso{display:none}
footer{margin-top:56px;padding:24px;border-radius:${raio.bloco}px;background:${c.fosco}}
footer h2{font-size:20px}footer p{margin-top:10px}footer h3{margin:24px 0 12px}
ol{list-style:none;counter-reset:passo}
ol li{display:flex;gap:12px;counter-increment:passo}
ol li+li{margin-top:12px}
ol li::before{content:counter(passo);flex:none;width:26px;height:26px;border-radius:50%;background:${c.no};color:${c.papel};font-weight:600;font-size:14px;line-height:26px;text-align:center}
@media(max-width:480px){main{padding:20px 16px 48px}h1{font-size:26px}h2{font-size:23px}.rosto{width:64px;height:64px;font-size:26px}.pessoa{gap:14px}.cartao{padding:16px}.grupo li{padding:12px 16px}.grupo a{margin:-12px -16px;padding:12px 16px}footer{padding:20px 16px}}
@media print{main{max-width:none;padding:0}.botao,.aviso,footer{display:none}.rosto{print-color-adjust:exact;-webkit-print-color-adjust:exact}.grupo li,h3,h4,dl{break-inside:avoid;break-after:avoid}.grupo li{break-after:auto}.cartao img{max-height:22cm;break-inside:avoid}}
`.trim();

// ---- A página inteira ----

// O tamanho é o do que foi escrito, não o que o banco diz: é por ele que a
// importação acha onde cada foto termina.
function dadosDoFim(copia: Copia, tamanhos: Map<string, number>): string {
  const semBytes = (a: ArquivoNaCopia): ArquivoNaCopia => {
    const tamanho = tamanhos.get(a.id);
    if (tamanho === undefined) throw new Error('Um arquivo ficou de fora da cópia. Tente de novo.');
    return { ...a, tamanho, base64: '' };
  };
  const dados: Copia = {
    ...copia,
    pessoas: copia.pessoas.map((p) => ({ ...p, foto: p.foto ? semBytes(p.foto) : null })),
    documentos: copia.documentos.map((d) => ({ ...d, arquivos: d.arquivos.map(semBytes) })),
  };
  return JSON.stringify(dados).replace(/[<\u0080-\uffff]/g, (l) => `\\u${l.charCodeAt(0).toString(16).padStart(4, '0')}`);
}

const tamanhoDe = (base64: string) => (base64.length / 4) * 3 - (/=*$/.exec(base64)?.[0].length ?? 0);
const semAcentoPorDentro = (html: string) => html.replace(/[^\0-\x7f]/gu, (l) => `&#${l.codePointAt(0)};`);

// Com `soDe`, a página de uma pessoa só; sem, a da família inteira, com a lista de
// quem está nela no topo. Volta com as vagas; quem preenche é escreverPagina.
function montarPagina(copia: Copia, { soDe, fontes = '' }: { soDe?: string; fontes?: string } = {}): string {
  const dia = diaDoInstante(copia.exportadoEm);
  const pessoas = ordenarPessoas(copia.pessoas);
  const so = soDe ? pessoas.find((p) => p.id === soDe) : undefined;
  const doDono = (id: string | null): DoDono => ({
    documentos: copia.documentos.filter((d) => (donoDe(pessoas, d.donoId)?.id ?? null) === id),
    prazos: copia.pendencias.filter((p) => (donoDe(pessoas, p.pessoa_id)?.id ?? null) === id),
    passos: copia.passosFeitos.filter((r) => (donoDe(pessoas, r.pessoa_id)?.id ?? null) === id),
  });

  const daSaude = copia.saude;
  let corpo: string;
  if (daSaude) {
    const de = (p: PessoaNaCopia) => daSaude.filter((r) => r.pessoaId === p.id);
    corpo =
      `<div class="topo"><h1>Saúde da família</h1><p>${frase('O que cada pessoa anotou, como anotou. O Acervo não calcula reforço nem dá conselho de saúde.')}</p></div>` +
      '<h3>Quem está aqui</h3><ul class="grupo">' +
      pessoas.map((p, i) => `<li><a href="#p${i + 1}"><b>${frase(p.nome)}</b><span>${registrosDeSaude(de(p).length)}</span></a></li>`).join('') +
      '</ul>' +
      pessoas
        .map((p, i) => `<section class="perfil" id="p${i + 1}">${topoDaPessoa(p, 'h2')}${saudeDaPessoa(de(p), p.perfil === 'pet')}</section>`)
        .join('');
  } else if (so) {
    corpo = topoDaPessoa(so, 'h1') + conteudoDoDono(doDono(so.id), Boolean(so.falecimento));
  } else {
    const daCasa = doDono(null);
    const temDaCasa = daCasa.documentos.length + daCasa.prazos.length + daCasa.passos.length > 0;
    const resumo = resumoCopia({ pessoas: pessoas.length, prazos: copia.pendencias.length, documentos: copia.documentos.length });
    corpo = `<div class="topo"><h1>Seu Acervo</h1><p>${frase(`${resumo[0].toUpperCase()}${resumo.slice(1)}.`)}</p></div>`;
    if (pessoas.length === 0) {
      corpo += conteudoDoDono(daCasa, false);
    } else {
      const noIndice = (id: string, nome: string, d: DoDono, morreu: boolean) =>
        `<li><a href="#${id}"><b>${frase(nome)}</b><span>${frase(oQueTemNoPerfil(d.documentos.length, morreu ? null : d.prazos.length))}</span></a></li>`;
      corpo +=
        '<h3>Quem está aqui</h3><ul class="grupo">' +
        pessoas.map((p, i) => noIndice(`p${i + 1}`, p.nome, doDono(p.id), Boolean(p.falecimento))).join('') +
        (temDaCasa ? noIndice('familia', DA_CASA, daCasa, false) : '') +
        '</ul>' +
        pessoas
          .map((p, i) => `<section class="perfil" id="p${i + 1}">${topoDaPessoa(p, 'h2')}${conteudoDoDono(doDono(p.id), Boolean(p.falecimento))}</section>`)
          .join('') +
        (temDaCasa ? `<section class="perfil" id="familia"><h2>${DA_CASA}</h2>${conteudoDoDono(daCasa, false)}</section>` : '');
    }
  }

  const temParaBaixar = corpo.includes('class="botao"');
  return (
    '<!DOCTYPE html>\n<html lang="pt-BR"><head><meta charset="utf-8">' +
    CARA +
    `<meta http-equiv="Content-Security-Policy" content="${REGRA}">` +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    `<title>${seguro(so ? so.nome : daSaude ? 'Saúde da família' : 'Seu Acervo')}, cópia de ${dia}</title>` +
    `<link rel="icon" href="${icone()}"><style>${fontes}${ESTILO}</style><script>${CODIGO}</script></head><body><main>` +
    `<header class="marca">${simbolo(30)}${NOME}<span>Cópia de ${dia}</span></header>` +
    (temParaBaixar ? '<p class="aviso">Pra baixar os PDFs, abra este arquivo num&nbsp;navegador.</p>' : '') +
    corpo +
    sobreOArquivo(Boolean(daSaude)) +
    '</main>'
  );
}

export async function escreverPagina(
  copia: Copia,
  opcoes: { soDe?: string; fontes?: string },
  lerBase64: (id: string) => Promise<string>,
  escrever: (pedaco: string) => void
): Promise<void> {
  // Pedaço par é página, ímpar é o id do arquivo que entra ali.
  const pedacos = montarPagina(copia, opcoes).split(VAGA);
  const tamanhos = new Map<string, number>();
  for (let i = 0; i < pedacos.length; i++) {
    if (i % 2 === 0) {
      escrever(semAcentoPorDentro(pedacos[i]));
      continue;
    }
    const base64 = await lerBase64(pedacos[i]);
    tamanhos.set(pedacos[i], tamanhoDe(base64));
    escrever(base64);
  }
  escrever(`${ABRE_DADOS}${dadosDoFim(copia, tamanhos)}${FECHA_DADOS}</body></html>\n`);
}

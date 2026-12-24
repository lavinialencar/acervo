// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

// Abre o seletor de arquivo do sistema e devolve de onde ler a cópia escolhida
// (29/11/2026, "Importar uma cópia"; por pedaços no navegador desde 24/12/2026).
// Nada de digitar caminho: no app de loja é o seletor do celular; no web app, o
// do navegador. Devolve null se a pessoa desistir.
import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import { FonteDaCopia, fonteDeTexto } from './leituraDaCopia';
import type { ArquivoDoLote } from './leitura/tipos';

function fonteDoNavegador(arquivo: Blob): FonteDaCopia {
  // Uma letra por byte, qualquer que seja o byte: a posição no texto é a posição
  // no arquivo, mesmo se o navegador salvou a página de novo com acento.
  const letras = new TextDecoder('latin1');
  return {
    tamanho: arquivo.size,
    ler: async (inicio, fim) => letras.decode(await arquivo.slice(inicio, fim).arrayBuffer()),
    texto: () =>
      arquivo.text().catch(() => {
        throw new Error('Esse arquivo é grande demais pra este aparelho. Faça uma cópia nova no Acervo e importe a nova.');
      }),
  };
}

export async function escolherCopia(): Promise<FonteDaCopia | null> {
  if (Platform.OS === 'web') {
    const doc = (globalThis as unknown as { document: any }).document;
    return new Promise((resolver) => {
      const campo = doc.createElement('input');
      campo.type = 'file';
      campo.accept = '.html,.json,text/html,application/json';
      campo.onchange = () => {
        const arquivo = campo.files?.[0];
        resolver(arquivo ? fonteDoNavegador(arquivo) : null);
      };
      campo.oncancel = () => resolver(null);
      campo.click();
    });
  }
  const r = await DocumentPicker.getDocumentAsync({
    type: ['text/html', 'application/json', 'text/plain', '*/*'],
    copyToCacheDirectory: true,
    multiple: false,
  });
  if (r.canceled || !r.assets?.[0]) return null;
  return fonteDeTexto(await new File(r.assets[0].uri).text());
}

// Área Documentos (29/11/2026): foto ou PDF de um documento, em bytes.
export interface ArquivoEscolhido {
  nome: string;
  mime: string;
  bytes: Uint8Array;
}

const MIME_POR_EXTENSAO: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  heic: 'image/heic',
  webp: 'image/webp',
  pdf: 'application/pdf',
};

export function mimeDoArquivo(nome: string, mimeInformado?: string | null): string {
  if (mimeInformado && mimeInformado !== 'application/octet-stream') return mimeInformado;
  const ext = nome.split('.').pop()?.toLowerCase() ?? '';
  return MIME_POR_EXTENSAO[ext] ?? (mimeInformado || 'application/octet-stream');
}

// O celular e o tablet têm câmera à mão; no computador o navegador ignora o
// pedido de câmera e abriria a mesma janela de arquivos do outro botão. No app
// de loja a câmera entra junto com a leitura de documento, no binário novo.
export function podeTirarFoto(): boolean {
  if (Platform.OS !== 'web') return false;
  const janela = globalThis as unknown as { matchMedia?: (regra: string) => { matches: boolean } };
  return janela.matchMedia?.('(pointer: coarse)').matches ?? false;
}

// Um ou vários de uma vez (frente e verso, por exemplo). Lista vazia se a
// pessoa desistir. Com `camera`, o navegador do celular abre a câmera de trás
// direto (23/12/2026): no Android novo, o campo de arquivo comum nem sempre
// mostra a câmera entre as opções. Com `soUmaFoto`, a foto do perfil: uma só, e
// sem PDF.
export async function escolherArquivosDeDocumento({ camera = false, soUmaFoto = false } = {}): Promise<ArquivoEscolhido[]> {
  if (Platform.OS === 'web') {
    const doc = (globalThis as unknown as { document: any }).document;
    return new Promise((resolver, falhar) => {
      const campo = doc.createElement('input');
      campo.type = 'file';
      campo.accept = camera || soUmaFoto ? 'image/*' : 'image/*,application/pdf';
      if (camera) campo.setAttribute('capture', 'environment');
      else campo.multiple = !soUmaFoto;
      // Dentro da página, escondido: fora dela, o Safari pode descartar o campo
      // com a câmera aberta, e a foto se perde.
      campo.style.display = 'none';
      doc.body.appendChild(campo);
      campo.onchange = async () => {
        campo.remove();
        try {
          const lidos: ArquivoEscolhido[] = [];
          for (const arquivo of Array.from((campo.files ?? []) as ArrayLike<any>)) {
            lidos.push({
              nome: arquivo.name,
              mime: mimeDoArquivo(arquivo.name, arquivo.type),
              bytes: new Uint8Array(await arquivo.arrayBuffer()),
            });
          }
          resolver(lidos);
        } catch (e) {
          falhar(e);
        }
      };
      campo.oncancel = () => {
        campo.remove();
        resolver([]);
      };
      campo.click();
    });
  }
  const r = await DocumentPicker.getDocumentAsync({
    type: soUmaFoto ? ['image/*'] : ['image/*', 'application/pdf'],
    copyToCacheDirectory: true,
    multiple: !soUmaFoto,
  });
  if (r.canceled) return [];
  return Promise.all(
    (r.assets ?? []).map(async (asset) => ({
      nome: asset.name,
      mime: mimeDoArquivo(asset.name, asset.mimeType),
      bytes: await new File(asset.uri).bytes(),
    }))
  );
}

// Importar vários de uma vez (24/12/2026, DECISOES parte 132): só o nome e o tamanho de cada um. O conteúdo é lido
// depois, um por vez: 20 fotos de celular na memória ao mesmo tempo derrubam a página.
export async function escolherLote(): Promise<ArquivoDoLote[]> {
  if (Platform.OS === 'web') {
    const doc = (globalThis as unknown as { document: any }).document;
    return new Promise((resolver) => {
      const campo = doc.createElement('input');
      campo.type = 'file';
      campo.accept = 'image/*,application/pdf';
      campo.multiple = true;
      campo.style.display = 'none';
      doc.body.appendChild(campo);
      campo.onchange = () => {
        campo.remove();
        resolver(
          Array.from((campo.files ?? []) as ArrayLike<any>).map((f) => ({
            nome: f.name,
            mime: mimeDoArquivo(f.name, f.type),
            tamanho: f.size,
            ler: async () => new Uint8Array(await f.arrayBuffer()),
            blob: f,
          }))
        );
      };
      campo.oncancel = () => {
        campo.remove();
        resolver([]);
      };
      campo.click();
    });
  }
  const r = await DocumentPicker.getDocumentAsync({ type: ['image/*', 'application/pdf'], copyToCacheDirectory: true, multiple: true });
  if (r.canceled) return [];
  return (r.assets ?? []).map((asset) => {
    const arquivo = new File(asset.uri);
    return { nome: asset.name, mime: mimeDoArquivo(asset.name, asset.mimeType), tamanho: asset.size ?? arquivo.size ?? 0, ler: () => arquivo.bytes() };
  });
}

// A câmera dá o mesmo nome pra toda foto ("image.jpg") ou um número sem
// sentido. Na lista do documento fica "Foto 1", "Foto 2".
export function nomeDaFoto(nomesNaLista: string[], nomeOriginal: string): string {
  const ext = nomeOriginal.includes('.') ? nomeOriginal.split('.').pop()!.toLowerCase() : 'jpg';
  const usados = nomesNaLista.map((n) => Number(/^Foto (\d+)\./.exec(n)?.[1] ?? 0));
  return `Foto ${Math.max(0, ...usados) + 1}.${ext}`;
}

// Separa o que entra do que não entra, com o motivo escrito uma vez só pra
// lista toda: escolher 10 arquivos com 2 errados guarda os 8.
export function separarAceitos<T extends { nome: string; mime: string } & ({ bytes: Uint8Array } | { tamanho: number })>(
  escolhidos: T[],
  mimesAceitos: readonly string[],
  tamanhoMaximo: number
): { aceitos: T[]; aviso: { titulo: string; frase: string } | null } {
  const tamanho = (a: T) => ('bytes' in a ? a.bytes.length : a.tamanho);
  const tipoErrado = escolhidos.filter((a) => !mimesAceitos.includes(a.mime));
  const grandes = escolhidos.filter((a) => mimesAceitos.includes(a.mime) && tamanho(a) > tamanhoMaximo);
  const aceitos = escolhidos.filter((a) => !tipoErrado.includes(a) && !grandes.includes(a));
  const foraDaLista = [...tipoErrado, ...grandes];
  if (foraDaLista.length === 0) return { aceitos, aviso: null };
  const frases = [];
  if (tipoErrado.length > 0) frases.push('Use foto (JPG, PNG, HEIC) ou PDF.');
  if (grandes.length > 0) frases.push('O máximo é 15 MB por arquivo. Tente uma foto com menos resolução.');
  if (escolhidos.length > 1) frases.push(`Não entrou: ${foraDaLista.map((a) => a.nome).join(', ')}.`);
  const titulo =
    foraDaLista.length > 1
      ? `${foraDaLista.length} arquivos não entraram`
      : tipoErrado.length > 0
        ? 'Esse tipo de arquivo não entra'
        : 'Arquivo grande demais';
  return { aceitos, aviso: { titulo, frase: frases.join(' ') } };
}

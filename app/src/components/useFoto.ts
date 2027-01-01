// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { lerArquivo } from '../db/documentos';
import { bytesParaBase64 } from '../logic/base64';

async function enderecoDaFoto(qual: FotoDaTela): Promise<{ uri: string; soltar?: () => void } | null> {
  if (typeof qual !== 'string' && 'uri' in qual) return qual;
  const foto = typeof qual === 'string' ? await lerArquivo(qual) : qual;
  if (!foto) return null;
  if (Platform.OS !== 'web') return { uri: `data:${foto.mime};base64,${bytesParaBase64(foto.bytes)}` };
  const uri = URL.createObjectURL(new Blob([foto.bytes as BlobPart], { type: foto.mime }));
  return { uri, soltar: () => URL.revokeObjectURL(uri) };
}

// A foto pode ainda não estar no banco: a que acabou de ser escolhida (bytes) ou a miniatura pronta (uri).
export type FotoDaTela = string | { bytes: Uint8Array; mime: string } | { uri: string };

// O endereço de uma foto, lida uma por vez e solta quando sai da tela.
export function useFoto(foto: FotoDaTela | null): string | null {
  const [uri, setUri] = useState<string | null>(null);
  useEffect(() => {
    let vivo = true;
    let soltar: (() => void) | undefined;
    setUri(null);
    if (foto) {
      enderecoDaFoto(foto)
        .then((e) => {
          if (!vivo) return e?.soltar?.();
          soltar = e?.soltar;
          setUri(e?.uri ?? null);
        })
        .catch(() => {
          // Sem a foto, quem mostra põe outra coisa no lugar.
        });
    }
    return () => {
      vivo = false;
      soltar?.();
    };
    // O objeto é refeito a cada desenho da tela; o que muda de verdade é o que está dentro dele.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeof foto === 'string' || !foto ? foto : 'uri' in foto ? foto.uri : foto.bytes]);
  return uri;
}

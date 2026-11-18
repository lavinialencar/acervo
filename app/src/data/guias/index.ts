import { Guia } from '../../types/modelo';
import { guiaFilho } from './filho';
import { guiaSinistro } from './sinistro';
import { guiaMulta } from './multa';

export const guias: Guia[] = [guiaFilho, guiaSinistro, guiaMulta];

export function getGuia(id: string): Guia | undefined {
  return guias.find((g) => g.id === id);
}

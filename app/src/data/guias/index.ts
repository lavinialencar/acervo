// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import { Guia } from '../../types/modelo';
import { guiaFilho } from './filho';
import { guiaSinistro } from './sinistro';
import { guiaMulta } from './multa';
import { guiaMudancaEndereco } from './mudancaEndereco';
import { guiaPensaoMorteInventario } from './pensaoMorteInventario';
import { guiaPreNatal } from './preNatal';
import { guiaDiplomaDigitalEmec } from './diplomaDigitalEmec';
import { guiaMarcaSociedade } from './marcaSociedade';
import { guiaRendaAutonomo } from './rendaAutonomo';
import { guiaCancelamentoServicos } from './cancelamentoServicos';
import { guiaAposentadoria } from './aposentadoria';
import { guiaPerdaDocumentosGolpe } from './perdaDocumentosGolpe';
import { guiaAluguel } from './aluguel';
import { guiaAuxilioIncapacidade } from './auxilioIncapacidade';
import { guiaBpcLoas } from './bpcLoas';
import { guiaCarteiraTrabalhoDigital } from './carteiraTrabalhoDigital';
import { guiaCasamentoCivil } from './casamentoCivil';
import { guiaCnhVencida } from './cnhVencida';
import { guiaDivorcioExtrajudicial } from './divorcioExtrajudicial';
import { guiaFgts } from './fgts';
import { guiaFinanciamentoConsorcioImovel } from './financiamentoConsorcioImovel';
import { guiaImpostoDeRenda } from './impostoDeRenda';
import { guiaLicencaPaternidade } from './licencaPaternidade';
import { guiaNomeSujo } from './nomeSujo';
import { guiaPassaporte } from './passaporte';
import { guiaPensaoAlimenticia } from './pensaoAlimenticia';
import { guiaPlanoSaudeNegativa } from './planoSaudeNegativa';
import { guiaRescisao } from './rescisao';
import { guiaSegundaViaCertidao } from './segundaViaCertidao';
import { guiaSeguroDesemprego } from './seguroDesemprego';
import { guiaTestamento } from './testamento';
import { guiaTituloEleitor } from './tituloEleitor';
import { guiaUniaoEstavel } from './uniaoEstavel';
import { guiaAbonoSalarial } from './abonoSalarial';
import { guiaBolsaFamilia } from './bolsaFamilia';
import { guiaCartaoSus } from './cartaoSus';
import { guiaCarteiraIdentidadeCin } from './carteiraIdentidadeCin';
import { guiaDecimoTerceiro } from './decimoTerceiro';
import { guiaFaltaJustificada } from './faltaJustificada';
import { guiaProvaDeVida } from './provaDeVida';
import { guiaTransferenciaVeiculo } from './transferenciaVeiculo';
import { guiaAvisoPrevio } from './avisoPrevio';
import { guiaCompraArrependimentoDefeito } from './compraArrependimentoDefeito';
import { guiaCorteEnergia } from './corteEnergia';
import { guiaCuratela } from './curatela';
import { guiaGuardaCompartilhada } from './guardaCompartilhada';
import { guiaPensaoPorMorte } from './pensaoPorMorte';
import { guiaSalarioMaternidade } from './salarioMaternidade';
import { guiaUsucapiao } from './usucapiao';
import { guiaAdocao } from './adocao';
import { guiaAlistamentoMilitar } from './alistamentoMilitar';
import { guiaAntecedentesCriminais } from './antecedentesCriminais';
import { guiaCadastroUnico } from './cadastroUnico';
import { guiaCalendarioInss } from './calendarioInss';
import { guiaContratoExperiencia } from './contratoExperiencia';
import { guiaDeclaracaoAnualMei } from './declaracaoAnualMei';
import { guiaFeriados } from './feriados';
import { guiaFerias } from './ferias';
import { guiaFimEscala6x1 } from './fimEscala6x1';
import { guiaIpva } from './ipva';
import { guiaJuizadoEspecial } from './juizadoEspecial';
import { guiaJustaCausa } from './justaCausa';
import { guiaMaterialEscolarMatricula } from './materialEscolarMatricula';
import { guiaMeiSimples } from './meiSimples';
import { guiaReformaTributaria } from './reformaTributaria';
import { guiaRevisaoAposentadoria } from './revisaoAposentadoria';
import { guiaSalarioMinimo } from './salarioMinimo';

// Ordem: os 3 da v0.1 primeiro (filho, sinistro, multa), depois os 9
// aprovados em 18/11/2026 (DECISOES.md), na mesma ordem em que foram
// reconferidos em fonte oficial; depois, os 21 que vieram do site.
export const guias: Guia[] = [
  guiaFilho,
  guiaSinistro,
  guiaMulta,
  guiaMudancaEndereco,
  guiaPensaoMorteInventario,
  guiaPreNatal,
  guiaDiplomaDigitalEmec,
  guiaMarcaSociedade,
  guiaRendaAutonomo,
  guiaCancelamentoServicos,
  guiaAposentadoria,
  guiaPerdaDocumentosGolpe,
  // 21 guias que nasceram no site (levas 2, 3 e 4) e vieram pro app em
  // 29/11/2026, com o ok dela ("Sim, leva"). Ordem alfabética do id.
  guiaAluguel,
  guiaAuxilioIncapacidade,
  guiaBpcLoas,
  guiaCarteiraTrabalhoDigital,
  guiaCasamentoCivil,
  guiaCnhVencida,
  guiaDivorcioExtrajudicial,
  guiaFgts,
  guiaFinanciamentoConsorcioImovel,
  guiaImpostoDeRenda,
  guiaLicencaPaternidade,
  guiaNomeSujo,
  guiaPassaporte,
  guiaPensaoAlimenticia,
  guiaPlanoSaudeNegativa,
  guiaRescisao,
  guiaSegundaViaCertidao,
  guiaSeguroDesemprego,
  guiaTestamento,
  guiaTituloEleitor,
  guiaUniaoEstavel,
  // 8 guias da leva 5 do site, vindos pro app em 29/11/2026 ("leva os 8
  // guias da leva 5 pro app"). Ordem alfabética do id.
  guiaAbonoSalarial,
  guiaBolsaFamilia,
  guiaCartaoSus,
  guiaCarteiraIdentidadeCin,
  guiaDecimoTerceiro,
  guiaFaltaJustificada,
  guiaProvaDeVida,
  guiaTransferenciaVeiculo,
  // 8 guias da leva 6 do site, vindos pro app em 29/11/2026 ("Sim, leva").
  // Ordem alfabética do id.
  guiaAvisoPrevio,
  guiaCompraArrependimentoDefeito,
  guiaCorteEnergia,
  guiaCuratela,
  guiaGuardaCompartilhada,
  guiaPensaoPorMorte,
  guiaSalarioMaternidade,
  guiaUsucapiao,
  // 18 guias que só existiam no site, vindos pro app em 01/01/2027, com o ok dela.
  // Ordem alfabética do id.
  guiaAdocao,
  guiaAlistamentoMilitar,
  guiaAntecedentesCriminais,
  guiaCadastroUnico,
  guiaCalendarioInss,
  guiaContratoExperiencia,
  guiaDeclaracaoAnualMei,
  guiaFeriados,
  guiaFerias,
  guiaFimEscala6x1,
  guiaIpva,
  guiaJuizadoEspecial,
  guiaJustaCausa,
  guiaMaterialEscolarMatricula,
  guiaMeiSimples,
  guiaReformaTributaria,
  guiaRevisaoAposentadoria,
  guiaSalarioMinimo,
];

export function getGuia(id: string): Guia | undefined {
  return guias.find((g) => g.id === id);
}

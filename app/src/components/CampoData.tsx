// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { cor, fonte, raio } from '../theme/tokens';
import { dataBr, paraDataIso } from '../logic/validadeDocumento';
import { camposDeData, lerValidade, type CampoDaData } from '../logic/dataTresCampos';
import { DataEmTresCampos } from './DataEmTresCampos';

// Campo de data que pode ficar vazio (validade de documento, 29/11/2026).
// No navegador, desde 21/12/2026 (auditoria, item 16), a data em três campos
// do Marcar evento, sem os atalhos Hoje e Ontem (validade é data que vem);
// antes era o campo de data do próprio navegador, outro desenho e outro jeito
// de digitar. No Android, o calendário do sistema num toque; no iPhone, o
// calendário aberto na tela.
export function CampoData({
  valor,
  aoMudar,
  rotulo,
  textoVazio,
  aoMudarValida,
  mostrarErro,
  jaPassou = false,
}: {
  valor: string | null; // AAAA-MM-DD
  aoMudar: (iso: string | null) => void;
  rotulo: string;
  textoVazio: string;
  // No navegador, diz se o que está nos campos dá pra salvar: vazio ou uma
  // data que existe. Data pela metade não vira null calado.
  aoMudarValida?: (valida: boolean) => void;
  // A tela tentou salvar com a data pela metade: mostra o erro já.
  mostrarErro?: boolean;
  // Nascimento e falecimento: a data não pode ser depois de hoje.
  jaPassou?: boolean;
}) {
  if (Platform.OS === 'web') {
    return (
      <TresCamposNoNavegador
        valor={valor}
        aoMudar={aoMudar}
        rotulo={rotulo}
        aoMudarValida={aoMudarValida}
        mostrarErro={mostrarErro}
        jaPassou={jaPassou}
      />
    );
  }
  return <CampoDoAparelho valor={valor} aoMudar={aoMudar} rotulo={rotulo} textoVazio={textoVazio} jaPassou={jaPassou} />;
}

type Campos = Record<CampoDaData, string>;
const SEM_DATA: Campos = { dia: '', mes: '', ano: '' };
const camposDoValor = (valor: string | null): Campos => (valor ? camposDeData(new Date(valor + 'T00:00:00')) : SEM_DATA);
const vazios = (c: Campos) => !c.dia && !c.mes && !c.ano;

function TresCamposNoNavegador({
  valor,
  aoMudar,
  rotulo,
  aoMudarValida,
  mostrarErro,
  jaPassou,
}: {
  valor: string | null;
  aoMudar: (iso: string | null) => void;
  rotulo: string;
  aoMudarValida?: (valida: boolean) => void;
  mostrarErro?: boolean;
  jaPassou: boolean;
}) {
  const [campos, setCampos] = useState<Campos>(() => camposDoValor(valor));
  // A última data que veio de fora ou que saiu daqui. Quando a tela carrega a
  // validade depois (documento aberto pra editar), os campos se ajustam; o
  // que a pessoa digita não volta reformatado.
  const ultima = useRef(valor);
  useEffect(() => {
    if (valor !== ultima.current) {
      ultima.current = valor;
      setCampos(camposDoValor(valor));
    }
  }, [valor]);

  function mudar(novos: Campos) {
    setCampos(novos);
    const { iso, valida } = lerValidade(novos.dia, novos.mes, novos.ano, !jaPassou);
    ultima.current = iso;
    aoMudar(iso);
    aoMudarValida?.(valida);
  }

  const { lida } = lerValidade(campos.dia, campos.mes, campos.ano, !jaPassou);
  // O erro só aparece com os três campos cheios, como no Marcar evento, ou
  // quando a pessoa toca em Continuar ou Salvar com a data pela metade
  // (mostrarErro): aí o campo que falta fica marcado, em vez de um aviso em
  // janela do navegador.
  const cheios = (campos.dia.length > 0 && campos.mes.length > 0 && campos.ano.length === 4) || Boolean(mostrarErro);
  return (
    <View>
      <DataEmTresCampos
        valores={campos}
        aoMudar={(campo, v) => mudar({ ...campos, [campo]: v })}
        erro={cheios && lida?.erro ? lida.erro : undefined}
        campoErrado={lida?.campo}
        rotulo={rotulo}
        idDoErro="erro-data-validade"
      />
      {vazios(campos) ? null : (
        <Pressable accessibilityRole="button" style={estilos.limpar} onPress={() => mudar(SEM_DATA)}>
          <Text style={estilos.limparTexto}>Tirar a data</Text>
        </Pressable>
      )}
    </View>
  );
}

function CampoDoAparelho({
  valor,
  aoMudar,
  rotulo,
  textoVazio,
  jaPassou,
}: {
  valor: string | null;
  aoMudar: (iso: string | null) => void;
  rotulo: string;
  textoVazio: string;
  jaPassou: boolean;
}) {
  const [aberto, setAberto] = useState(false);
  const data = valor ? new Date(valor + 'T00:00:00') : new Date();

  function aoEscolher(_e: DateTimePickerEvent, nova?: Date) {
    if (Platform.OS !== 'ios') setAberto(false);
    if (nova) aoMudar(paraDataIso(nova));
  }

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={rotulo}
        style={estilos.campo}
        onPress={() => setAberto((a) => !a)}
      >
        <Text style={[estilos.campoTexto, !valor && estilos.campoVazio]}>{valor ? dataBr(valor) : textoVazio}</Text>
      </Pressable>
      {aberto ? (
        <DateTimePicker
          value={data}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          locale="pt-BR"
          maximumDate={jaPassou ? new Date() : undefined}
          onChange={aoEscolher}
        />
      ) : null}
      {valor ? (
        <Pressable accessibilityRole="button" style={estilos.limpar} onPress={() => aoMudar(null)}>
          <Text style={estilos.limparTexto}>Tirar a data</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  // Contorno em fracoMais (4,1:1): borda de campo pede 3:1, e linha dava
  // 1,27:1 (auditoria de 21/12/2026, item 11).
  campo: {
    minHeight: 48,
    borderRadius: raio.botao,
    borderWidth: 1,
    borderColor: cor.fracoMais,
    backgroundColor: cor.papel,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  campoTexto: { fontSize: 15, color: cor.tinta, fontFamily: fonte.regular },
  campoVazio: { color: cor.fraco },
  // 44 de toque no celular (auditoria de 21/12/2026, item 12; eram 32).
  limpar: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  limparTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
});

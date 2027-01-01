// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { diaFalado, diasDoMes, mesAntes, mesmoDia, mesmoMes, nomeDoMes, nomeDoVizinho, outroMes, SEMANA, type DiaDoMes, type Mes } from '../logic/calendario';
import { cor, fonte, raio } from '../theme/tokens';

// O mês da Central (01/01/2027, parte 156, escolha dela): os dias com prazo num círculo azul
// claro, o próximo com um anel azul, hoje com um anel fino. O que já passou fica em cinza, sem
// vermelho. Só o dia com prazo se toca. Os meses vizinhos vêm pelo nome, embaixo.
export function CalendarioDoMes<T extends { id: string; data_vencimento: string }>({
  mes,
  prazos,
  proximoId,
  limites,
  dia,
  nomeDoPrazo,
  aoMudarMes,
  aoEscolherDia,
}: {
  mes: Mes;
  prazos: T[];
  // O próximo prazo, o do bloco azul.
  proximoId?: string;
  limites: { primeiro: Mes; ultimo: Mes };
  // O dia tocado, que filtra a lista embaixo.
  dia: Date | null;
  nomeDoPrazo: (p: T) => string;
  aoMudarMes: (mes: Mes) => void;
  aoEscolherDia: (dia: Date | null) => void;
}) {
  const dias = useMemo(() => diasDoMes(mes, prazos), [mes, prazos]);
  const vizinho = (passo: 1 | -1) => {
    const outro = outroMes(mes, passo);
    const existe = passo < 0 ? !mesAntes(outro, limites.primeiro) : !mesAntes(limites.ultimo, outro);
    if (!existe) return <View />;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Ver ${nomeDoMes(outro)}`}
        style={({ pressed }) => [estilos.vizinho, pressed && estilos.vizinhoApertado]}
        onPress={() => aoMudarMes(outro)}
      >
        <Text style={estilos.vizinhoTexto}>{nomeDoVizinho(outro, mes)}</Text>
      </Pressable>
    );
  };
  return (
    <View style={estilos.cartao}>
      <Text style={estilos.nome} accessibilityRole="header" aria-live="polite">
        {nomeDoMes(mes)}
      </Text>
      <View style={estilos.fileira} aria-hidden>
        {SEMANA.map((s) => (
          <Text key={s} style={estilos.semana}>
            {s}
          </Text>
        ))}
      </View>
      <View style={estilos.fileira}>
        {dias.map((d) => (
          <Dia
            key={d.data.toDateString()}
            dia={d}
            proximo={d.prazos.some((p) => p.id === proximoId)}
            escolhido={dia !== null && mesmoDia(d.data, dia)}
            nomes={d.prazos.map(nomeDoPrazo)}
            aoTocar={aoEscolherDia}
          />
        ))}
      </View>
      {mesmoMes(limites.primeiro, limites.ultimo) ? null : (
        <View style={estilos.pe}>
          {vizinho(-1)}
          {vizinho(1)}
        </View>
      )}
    </View>
  );
}

function Dia<T>({
  dia,
  proximo,
  escolhido,
  nomes,
  aoTocar,
}: {
  dia: DiaDoMes<T>;
  proximo: boolean;
  escolhido: boolean;
  nomes: string[];
  aoTocar: (dia: Date | null) => void;
}) {
  const { data, doMes, hoje, passou } = dia;
  // Dia do mês vizinho fica sem marca: ele se vê no mês dele.
  const comPrazo = doMes && nomes.length > 0;
  const circulo = (
    <View
      style={[
        estilos.circulo,
        doMes && hoje && estilos.hoje,
        comPrazo && (passou ? estilos.comPrazoPassado : estilos.comPrazo),
        comPrazo && proximo && !passou && estilos.proximo,
        comPrazo && escolhido && estilos.escolhido,
      ]}
    >
      <Text
        style={[
          estilos.numero,
          (!doMes || passou) && estilos.apagado,
          comPrazo && estilos.numeroComPrazo,
          comPrazo && passou && estilos.numeroPassado,
          comPrazo && escolhido && estilos.numeroEscolhido,
        ]}
      >
        {data.getDate()}
      </Text>
    </View>
  );
  if (!comPrazo) {
    return (
      <View style={estilos.dia} aria-hidden={!hoje} accessibilityLabel={hoje ? `Hoje, ${diaFalado(data)}` : undefined}>
        {circulo}
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${hoje ? 'Hoje, ' : ''}${diaFalado(data)}: ${nomes.join('; ')}`}
      aria-pressed={escolhido}
      style={({ pressed }) => [estilos.dia, pressed && estilos.apertado]}
      onPress={() => aoTocar(escolhido ? null : data)}
    >
      {circulo}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  cartao: { borderRadius: raio.blocoCor, backgroundColor: cor.fosco, paddingTop: 16, paddingHorizontal: 10, paddingBottom: 6 },
  nome: { fontSize: 17, lineHeight: 22, fontFamily: fonte.titulo, letterSpacing: -0.2, color: cor.tinta, paddingHorizontal: 12, paddingBottom: 12 },
  fileira: { flexDirection: 'row', flexWrap: 'wrap' },
  semana: { width: `${100 / 7}%`, textAlign: 'center', fontSize: 12.5, lineHeight: 16, fontFamily: fonte.medio, color: cor.fraco, paddingBottom: 4 },
  // 44 de altura de toque; a largura é a da coluna (uns 38 em 320 px).
  dia: { width: `${100 / 7}%`, height: 44, alignItems: 'center', justifyContent: 'center' },
  apertado: { opacity: 0.7 },
  circulo: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  hoje: { borderWidth: 1.5, borderColor: cor.tinta },
  comPrazo: { backgroundColor: cor.blocoClaro },
  comPrazoPassado: { backgroundColor: cor.linha },
  proximo: { borderWidth: 2, borderColor: cor.no },
  escolhido: { backgroundColor: cor.no, borderColor: cor.no },
  numero: { fontSize: 15.5, lineHeight: 20, fontFamily: fonte.medio, color: cor.tinta, fontVariant: ['tabular-nums'] },
  apagado: { color: cor.fracoMais },
  numeroComPrazo: { fontFamily: fonte.negrito, color: cor.noEscuro },
  numeroPassado: { color: cor.tinta2 },
  numeroEscolhido: { color: cor.papel },
  pe: { flexDirection: 'row', justifyContent: 'space-between', minHeight: 44 },
  vizinho: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 },
  vizinhoApertado: { opacity: 0.7 },
  vizinhoTexto: { fontSize: 14.5, fontFamily: fonte.semiNegrito, color: cor.noEscuro },
});

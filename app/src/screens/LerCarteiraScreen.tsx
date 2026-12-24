// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { usePreventRemove } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BotaoPequeno } from '../components/BotaoPequeno';
import { Caixinha } from '../components/Caixinha';
import { DataEmTresCampos } from '../components/DataEmTresCampos';
import { estilosDaSaude } from '../components/saude/estilosDaSaude';
import { TopoDoPerfil } from '../components/saude/TopoDoPerfil';
import { TelaErro } from '../components/TelaErro';
import { buscarPessoa, PessoaGuardada } from '../db/pessoas';
import { salvarVarios } from '../db/saude';
import { alerta } from '../logic/alerta';
import { camposDaDataIncompleta } from '../logic/dataIncompleta';
import { lerTresCampos, type CampoDaData } from '../logic/dataTresCampos';
import { fraseDaDoseLida, rotuloDeGuardarDoses } from '../logic/lerCarteira';
import { LEITURA_NOVA, lerCarteira, pararLeitura, type DoseNaConferencia } from '../logic/leituraDaCarteira';
import { esquecerRascunho, useRascunho } from '../logic/rascunhoAberto';
import { semViuva } from '../logic/texto';
import { useComputador } from '../navigation/PilhaDividida';
import { RootStackParamList } from '../navigation/types';
import {
  botaoApertado,
  botaoNeutro,
  botaoNeutroApertado,
  botaoNeutroTexto,
  botaoNoComputador,
  botaoPadrao,
  botaoPadraoTexto,
  campoNoComputador,
  cor,
  fonte,
  raio,
} from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'LerCarteira'>;

// As doses lidas da carteira (tela 8 do painel, 24/12/2026, DECISOES parte 135): cada uma com a caixinha, o que foi lido e
// a linha do papel embaixo, pra comparar. Nada é guardado antes do botão, e a próxima data nunca vem preenchida.
export function LerCarteiraScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const computador = useComputador();
  const chave = `${route.key}/ler`;
  const leitura = useRascunho(chave, () => LEITURA_NOVA);
  const { fase, feitos, total, doses, falhas, semLeitor, aberta, faltaNome } = leitura.estado;
  const [pessoa, setPessoa] = useState<PessoaGuardada | null>(null);
  const [erro, setErro] = useState(false);

  const comecar = useCallback(async () => {
    setErro(false);
    try {
      const dono = await buscarPessoa(id);
      if (!dono) return navigation.goBack();
      setPessoa(dono);
      if (leitura.estado.fase === 'inicio') await lerCarteira(leitura, id, dono.perfil === 'pet');
    } catch {
      setErro(true);
    }
  }, [id, leitura, navigation]);
  useEffect(() => {
    void comecar();
  }, [comecar]);

  const segura = fase === 'guardando' || (fase === 'conferir' && doses.some((d) => d.marcada));
  usePreventRemove(segura, ({ data }) => {
    if (fase === 'guardando') return;
    alerta('Sair sem guardar?', 'As doses lidas não foram guardadas ainda.', [
      { text: 'Ficar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => {
          navigation.dispatch(data.action);
          esquecerRascunho(chave);
        },
      },
    ]);
  });
  useEffect(() => {
    if (segura) return;
    return navigation.addListener('beforeRemove', () => {
      pararLeitura(leitura);
      esquecerRascunho(chave);
    });
  }, [navigation, leitura, chave, segura]);
  useEffect(() => {
    if (fase === 'pronto') navigation.goBack();
  }, [fase, navigation]);

  const mudarDose = (qual: string, muda: Partial<DoseNaConferencia>) =>
    leitura.mudar((e) => ({ doses: e.doses.map((d) => (d.id === qual ? { ...d, ...muda } : d)), faltaNome: false }));

  function marcar(d: DoseNaConferencia, marcada: boolean) {
    mudarDose(d.id, { marcada });
    if (marcada && !d.nome.trim()) leitura.mudar({ aberta: d.id });
  }

  const marcadas = doses.filter((d) => d.marcada);

  async function guardar() {
    if (fase !== 'conferir') return;
    const semNome = marcadas.find((d) => !d.nome.trim());
    if (semNome) return leitura.mudar({ aberta: semNome.id, faltaNome: true });
    leitura.mudar({ fase: 'guardando' });
    try {
      await salvarVarios(
        marcadas.map(({ nome, categoria, dose, data, lote, linha, origem }) => ({
          pessoaId: id,
          tipo: 'vacina' as const,
          nome,
          categoria,
          dose,
          data,
          lote,
          origem,
          linhaOriginal: linha,
        }))
      );
      leitura.mudar({ fase: 'pronto' });
    } catch (e) {
      leitura.mudar({ fase: 'conferir' });
      alerta('Não deu pra guardar', e instanceof Error ? e.message : undefined);
    }
  }

  if (erro) return <TelaErro onTentarDeNovo={comecar} />;
  if (!pessoa) return <View style={estilosDaSaude.container} />;

  const digitar = () => navigation.replace('RegistroDeSaude', { pessoaId: id, tipo: 'vacina' });

  return (
    <ScrollView style={estilosDaSaude.container} contentContainerStyle={estilosDaSaude.conteudo} keyboardShouldPersistTaps="handled">
      <TopoDoPerfil titulo="Ler a carteira" pessoa={pessoa} />
      <View style={estilos.corpo}>
        {fase === 'inicio' || fase === 'lendo' ? (
          <>
            <Text style={estilos.destaque} accessibilityLiveRegion="polite">
              {total > 1 ? `Lendo ${Math.min(feitos + 1, total)} de ${total}…` : 'Lendo a carteira…'}
            </Text>
            <Text style={estilos.texto}>A leitura é feita neste aparelho. A foto não vai pra lugar nenhum.</Text>
          </>
        ) : doses.length === 0 ? (
          <>
            <Text style={estilos.destaque}>{semViuva(semLeitor ? 'O leitor não carregou' : 'Nenhuma dose encontrada')}</Text>
            <Text style={estilos.texto}>
              {semViuva(
                semLeitor
                  ? 'Na primeira vez ele precisa de internet. A carteira continua guardada.'
                  : 'Letra de mão e foto tremida nem sempre dão pra ler. A carteira continua guardada, e você pode digitar as doses.'
              )}
            </Text>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [botaoPadrao, estilos.botao, computador && botaoNoComputador, pressed && botaoApertado]}
              onPress={digitar}
            >
              <Text style={botaoPadraoTexto}>Digitar uma dose</Text>
            </Pressable>
            {semLeitor ? (
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [botaoNeutro, estilos.segundo, computador && botaoNoComputador, pressed && botaoNeutroApertado]}
                onPress={() => void lerCarteira(leitura, id, pessoa.perfil === 'pet')}
              >
                <Text style={botaoNeutroTexto}>Tentar de novo</Text>
              </Pressable>
            ) : null}
          </>
        ) : (
          <>
            <Text style={estilos.destaque} accessibilityLiveRegion="polite">
              {doses.length === 1 ? '1 dose encontrada' : `${doses.length} doses encontradas`}
            </Text>
            <Text style={estilos.texto}>
              {semViuva('Compare com o papel e corrija o que veio errado. A próxima data você anota depois, abrindo a dose.')}
            </Text>
            {doses.map((d) => (
              <CartaoDaDose
                key={d.id}
                dose={d}
                aberta={aberta === d.id}
                faltaNome={faltaNome && aberta === d.id}
                computador={computador}
                aoMarcar={(m) => marcar(d, m)}
                aoAbrir={() => leitura.mudar({ aberta: aberta === d.id ? null : d.id, faltaNome: false })}
                aoMudar={(muda) => mudarDose(d.id, muda)}
              />
            ))}
            {falhas.length > 0 ? (
              <Text style={[estilos.texto, estilos.falhas]}>{semViuva(`Nenhuma dose achada em: ${falhas.join(', ')}.`)}</Text>
            ) : null}
            {marcadas.length > 0 ? (
              <Pressable
                accessibilityRole="button"
                disabled={fase === 'guardando'}
                style={({ pressed }) => [botaoPadrao, estilos.botao, computador && botaoNoComputador, pressed && botaoApertado]}
                onPress={guardar}
              >
                <Text style={botaoPadraoTexto}>{fase === 'guardando' ? 'Guardando...' : rotuloDeGuardarDoses(marcadas.length)}</Text>
              </Pressable>
            ) : (
              <Text style={[estilos.texto, estilos.falhas]}>Marque as doses que quer guardar.</Text>
            )}
          </>
        )}
      </View>
      <EspacoDaBarra />
    </ScrollView>
  );
}

function CartaoDaDose({
  dose,
  aberta,
  faltaNome,
  computador,
  aoMarcar,
  aoAbrir,
  aoMudar,
}: {
  dose: DoseNaConferencia;
  aberta: boolean;
  faltaNome: boolean;
  computador: boolean;
  aoMarcar: (marcada: boolean) => void;
  aoAbrir: () => void;
  aoMudar: (muda: Partial<DoseNaConferencia>) => void;
}) {
  const nome = dose.nome.trim() || 'Sem nome';
  return (
    <View style={estilos.cartao}>
      <Caixinha marcada={dose.marcada} aoMudar={aoMarcar} rotulo={nome} />
      <View style={estilos.dentro}>
        <Text style={estilos.frase}>{semViuva(fraseDaDoseLida(dose))}</Text>
        {dose.jaTem ? <Text style={estilos.jaTem}>Já está nas suas doses</Text> : null}
        <Text style={estilos.linhaDoPapel}>{semViuva(`No papel: ${dose.linha}`)}</Text>
        {aberta ? <Corrigir dose={dose} faltaNome={faltaNome} computador={computador} aoMudar={aoMudar} /> : null}
        <BotaoPequeno rotulo={aberta ? 'Pronto' : 'Corrigir'} accessibilityLabel={`${aberta ? 'Pronto' : 'Corrigir'}: ${nome}`} aoTocar={aoAbrir} />
      </View>
    </View>
  );
}

function Corrigir({
  dose,
  faltaNome,
  computador,
  aoMudar,
}: {
  dose: DoseNaConferencia;
  faltaNome: boolean;
  computador: boolean;
  aoMudar: (muda: Partial<DoseNaConferencia>) => void;
}) {
  const [campos, setCampos] = useState<Record<CampoDaData, string>>(() => camposDaDataIncompleta(dose.data));
  const lida = lerTresCampos(campos.dia, campos.mes, campos.ano, { podeSerFutura: false });
  const campo = (rotulo: string, valor: string, aoEscrever: (v: string) => void) => (
    <View style={estilos.campo}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        style={[estilos.input, computador && campoNoComputador]}
        value={valor}
        onChangeText={aoEscrever}
        accessibilityLabel={rotulo}
        autoCapitalize={rotulo === 'Lote' ? 'characters' : 'sentences'}
      />
    </View>
  );
  return (
    <View style={estilos.corrigir}>
      {campo('Nome', dose.nome, (nome) => aoMudar({ nome }))}
      {faltaNome ? (
        <Text style={estilos.falta} accessibilityLiveRegion="polite">
          Escreva o nome desta dose.
        </Text>
      ) : null}
      <View style={estilos.campo}>
        <Text style={estilos.rotulo}>Data</Text>
        <DataEmTresCampos
          valores={campos}
          aoMudar={(qual, v) => {
            const novos = { ...campos, [qual]: v };
            setCampos(novos);
            // Pela metade, a dose fica com a última data que existia.
            const nova = lerTresCampos(novos.dia, novos.mes, novos.ano, { podeSerFutura: false });
            if (nova.iso) aoMudar({ data: nova.iso });
          }}
          erro={lida.erro}
          campoErrado={lida.campo}
          rotulo="Data da dose"
          idDoErro={`erro-${dose.id}`}
        />
      </View>
      {campo('Lote', dose.lote ?? '', (lote) => aoMudar({ lote: lote || null }))}
    </View>
  );
}

const estilos = StyleSheet.create({
  corpo: { paddingHorizontal: 24, paddingTop: 24 },
  destaque: { fontSize: 18, lineHeight: 23, fontFamily: fonte.titulo, color: cor.tinta },
  texto: { fontSize: 14, lineHeight: 20, fontFamily: fonte.regular, color: cor.tinta2, marginTop: 6 },
  falhas: { marginTop: 16 },
  botao: { marginTop: 20 },
  segundo: { marginTop: 10 },
  cartao: { marginTop: 14, paddingHorizontal: 14, paddingTop: 6, paddingBottom: 8, borderRadius: raio.bloco, backgroundColor: cor.blocoLilasClaro },
  dentro: { paddingLeft: 32, gap: 4 },
  frase: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.tinta2, fontVariant: ['tabular-nums'] },
  jaTem: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.tinta },
  linhaDoPapel: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
  // Na largura do cartão: com o recuo da caixinha, o ano sai pra fora em tela de 320.
  corrigir: { gap: 14, marginLeft: -32, paddingTop: 10, paddingBottom: 6 },
  campo: { gap: 8 },
  rotulo: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  falta: { fontSize: 13, lineHeight: 18, fontFamily: fonte.semiNegrito, color: cor.ambarTexto },
  input: {
    borderWidth: 1,
    borderColor: cor.fracoMais,
    borderRadius: raio.botao,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: cor.tinta,
    backgroundColor: cor.papel,
    fontFamily: fonte.regular,
  },
});

import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Switch, ScrollView, StyleSheet, Pressable, Platform } from 'react-native';
import { alerta } from '../logic/alerta';
import { semViuva } from '../logic/texto';
import { lerFichaEmergencia, salvarFichaEmergencia } from '../db';
import { TelaErro } from '../components/TelaErro';
import { useComputador } from '../navigation/PilhaDividida';
import { botaoApertado, botaoPadrao, botaoPadraoTexto, campoNoComputador, botaoNoComputador, cor, fonte, raio, tituloDeTela } from '../theme/tokens';
import { mostrarNotificacaoFichaEmergencia, removerNotificacaoFichaEmergencia } from '../notificacoes/fichaEmergencia';
import { atualizarWidgetFichaEmergencia } from '../notificacoes/fichaEmergenciaIOS';

// Decisão de 05/10/2026: ficha de emergência é opt-in, campo a campo, com
// aviso de que fica legível fora do app, e nunca vai pra nuvem (nem no sync
// pago decidido em 12/11/2026).
const CAMPOS: { chave: string; rotulo: string; multilinha?: boolean }[] = [
  { chave: 'nome', rotulo: 'Nome completo' },
  { chave: 'tipoSanguineo', rotulo: 'Tipo sanguíneo' },
  { chave: 'alergias', rotulo: 'Alergias', multilinha: true },
  { chave: 'condicoes', rotulo: 'Condições de saúde importantes', multilinha: true },
  { chave: 'medicamentos', rotulo: 'Medicamentos em uso', multilinha: true },
  { chave: 'contatoNome', rotulo: 'Contato de emergência, nome' },
  { chave: 'contatoTelefone', rotulo: 'Contato de emergência, telefone' },
];

const NO_NAVEGADOR = Platform.OS === 'web';

export function FichaEmergenciaScreen() {
  const computador = useComputador();
  const [ativa, setAtiva] = useState(false);
  const [dados, setDados] = useState<Record<string, string>>({});
  const [carregado, setCarregado] = useState(false);
  const [erro, setErro] = useState(false);

  function carregar() {
    setErro(false);
    lerFichaEmergencia()
      .then((row) => {
        if (row) {
          setAtiva(!!row.ativa);
          setDados(JSON.parse(row.dados));
        }
        setCarregado(true);
      })
      .catch(() => setErro(true));
  }

  useEffect(carregar, []);

  async function salvar() {
    await salvarFichaEmergencia(ativa, dados);
    if (ativa) {
      await mostrarNotificacaoFichaEmergencia({
        nome: dados.nome,
        tipoSanguineo: dados.tipoSanguineo,
        alergias: dados.alergias,
        contatoNome: dados.contatoNome,
        contatoTelefone: dados.contatoTelefone,
      });
    } else {
      await removerNotificacaoFichaEmergencia();
    }
    atualizarWidgetFichaEmergencia({
      ativa,
      nome: dados.nome,
      tipoSanguineo: dados.tipoSanguineo,
      contatoNome: dados.contatoNome,
      contatoTelefone: dados.contatoTelefone,
    });
    alerta('Salvo', 'Ficha de emergência atualizada. Fica só neste aparelho.');
  }

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!carregado) {
    return <View style={styles.container} />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>Ficha de emergência</Text>
      {/* No navegador não há tela de bloqueio nem o interruptor (item 15), então
          a frase não fala dele. */}
      <Text style={styles.aviso}>
        {NO_NAVEGADOR
          ? semViuva('Opcional: preencha só o que quiser. O dado nunca sai deste aparelho, nem pro sync pago.')
          : semViuva('Opcional: só liga se você quiser. O dado fica legível fora do app pra quem socorrer você, e nunca sai deste aparelho, nem pro sync pago.')}
      </Text>

      {/* A tela de bloqueio só existe no app de loja (notificação no Android,
          widget no iPhone); no navegador a linha prometia o que não faz e
          some, com a prévia (auditoria de 21/12/2026, item 15). No app, a
          linha inteira é o toque, porque o interruptor sozinho tem 40 por 20. */}
      {NO_NAVEGADOR ? null : (
        <Pressable
          accessibilityRole="switch"
          accessibilityLabel="Mostrar na tela de bloqueio"
          accessibilityState={{ checked: ativa }}
          style={styles.linhaAtiva}
          onPress={() => setAtiva((a) => !a)}
        >
          <Text style={styles.linhaAtivaTexto}>Mostrar na tela de bloqueio</Text>
          <Switch
            pointerEvents="none"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            // Trilho desligado em fracoMais, 4,1:1 (auditoria de 21/12/2026,
            // item 11; era linha, 1,27:1). No iPhone o trilho desligado é o
            // ios_backgroundColor.
            trackColor={{ false: cor.fracoMais, true: cor.no }}
            ios_backgroundColor={cor.fracoMais}
            thumbColor={cor.papel}
            value={ativa}
          />
        </Pressable>
      )}

      {CAMPOS.map((campo) => (
        <View key={campo.chave} style={styles.campo}>
          <Text style={styles.rotulo}>{campo.rotulo}</Text>
          {/* O rótulo acima é só texto na tela; o nome falado vai no próprio
              campo, senão o leitor de tela diz só "campo de texto". */}
          <TextInput
            accessibilityLabel={campo.rotulo}
            style={[styles.input, campo.multilinha && styles.inputMultilinha, computador && styles.campoNoComputador]}
            value={dados[campo.chave] ?? ''}
            onChangeText={(texto) => setDados((d) => ({ ...d, [campo.chave]: texto }))}
            multiline={campo.multilinha}
          />
        </View>
      ))}

      {ativa && !NO_NAVEGADOR ? (
        <View style={styles.previa}>
          <Text style={styles.previaTitulo}>Assim aparece na tela de bloqueio</Text>
          <Text style={styles.previaTexto}>{dados.nome || 'Nome'}</Text>
          {dados.tipoSanguineo ? <Text style={styles.previaTexto}>Tipo: {dados.tipoSanguineo}</Text> : null}
          {dados.alergias ? <Text style={styles.previaTexto}>Alergias: {dados.alergias}</Text> : null}
          {dados.contatoNome ? (
            <Text style={styles.previaTexto}>
              Contato: {dados.contatoNome}{dados.contatoTelefone ? `, ${dados.contatoTelefone}` : ''}
            </Text>
          ) : null}
        </View>
      ) : null}

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.botaoSalvar, computador && styles.botaoNoComputador, pressed && botaoApertado]}
        onPress={salvar}
      >
        <Text style={styles.botaoSalvarTexto}>Salvar</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 56 },
  titulo: tituloDeTela,
  // Abertura em tinta2, como nas outras telas: o âmbar é do "regulamento" e
  // a ficha é só opcional (auditoria de 21/12/2026, item 22).
  aviso: { fontSize: 14, color: cor.tinta2, marginTop: 8, marginBottom: 16, lineHeight: 20 },
  // Sem fio em cima e embaixo: o vão de 16 já separa (regra 11, nada de linha
  // de enfeite).
  linhaAtiva: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 48,
    marginBottom: 16,
  },
  linhaAtivaTexto: { fontSize: 15, fontFamily: fonte.semiNegrito, color: cor.tinta },
  campo: { marginBottom: 14 },
  rotulo: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.tinta, marginBottom: 6 },
  // Contorno em fracoMais (4,1:1): borda de campo pede 3:1, e linha dava
  // 1,27:1 (auditoria de 21/12/2026, item 11).
  input: { borderWidth: 1, borderColor: cor.fracoMais, borderRadius: raio.botao, paddingHorizontal: 12, paddingVertical: 12, fontSize: 15, color: cor.tinta, backgroundColor: cor.papel },
  inputMultilinha: { minHeight: 60, textAlignVertical: 'top' },
  previa: { backgroundColor: cor.fosco, borderRadius: raio.card, padding: 16, marginTop: 8, marginBottom: 20 },
  previaTitulo: { color: cor.fraco, fontSize: 13, fontFamily: fonte.semiNegrito, marginBottom: 8 },
  previaTexto: { color: cor.tinta, fontSize: 14, marginBottom: 2, lineHeight: 20 },
  botaoSalvar: botaoPadrao,
  botaoSalvarTexto: botaoPadraoTexto,
  campoNoComputador,
  botaoNoComputador,
});

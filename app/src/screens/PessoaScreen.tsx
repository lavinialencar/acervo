// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EspacoDaBarra } from '../components/BarraFlutuante';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { listarPassosFeitos, listarPendencias, PassoFeitoRow, PendenciaRow } from '../db';
import { carteirasDe, Documento, listarDocumentos } from '../db/documentos';
import { apagarPessoa, buscarPessoa, marcarNaoTem, PessoaGuardada } from '../db/pessoas';
import { comNomeDaDose, listarSaude } from '../db/saude';
import { guias } from '../data/guias';
import { atualizarAvisos } from '../avisos';
import { Avatar } from '../components/Avatar';
import { ROTULO_PRAZO } from '../components/BadgeTipoPrazo';
import { Bloco, Etiqueta, Grade } from '../components/Bloco';
import { BlocoDeNumero, contar } from '../components/BlocoDeNumero';
import { Desenho } from '../components/Desenhos';
import { IconeCerto, IconeMais } from '../components/Icones';
import { Grupo, Linha, TituloDeGrupo } from '../components/Lista';
import { Progresso } from '../components/Progresso';
import { TelaErro } from '../components/TelaErro';
import { alerta } from '../logic/alerta';
import { exportarDados } from '../logic/exportarDados';
import { textoPerfilExportado } from '../logic/resumoCopia';
import { desenhoDoGuia, ehValidadeDeDocumento, guiasAbertos, textoFeitos, tituloNaLinha, vencePerto } from '../logic/acervo';
import { EssencialNaTela, etiquetasDaPessoa, situacaoDosEssenciais, textoDosEssenciais } from '../logic/pessoas';
import { ordemDaCentral, tempoDoPrazo } from '../logic/central';
import { corDoGuia } from '../logic/cores';
import { ehDeSaude, fraseDaFicha, fraseDasVacinas, type RegistroSaude } from '../logic/saude';
import { semViuva, tituloQueCabe } from '../logic/texto';
import { MARGEM_DO_BLOCO, medidasDosBlocos } from '../logic/blocos';
import { dataBr, validadeNoCartao } from '../logic/validadeDocumento';
import { useBarraLateral, useLarguraDaTela, useRecarregarAoMudar } from '../navigation/PilhaDividida';
import { NavegacaoAba, RootStackParamList } from '../navigation/types';
import { cor, fonte } from '../theme/tokens';

type Props = NativeStackScreenProps<RootStackParamList, 'Pessoa'>;
type Dados = {
  pessoa: PessoaGuardada;
  documentos: Documento[];
  abertas: PendenciaRow[];
  historico: PendenciaRow[];
  passos: PassoFeitoRow[];
  saude: RegistroSaude[];
};

// O guia de quem fica, quando alguém da família morre.
const GUIA_DE_QUEM_FICA = 'pensao-morte-inventario';
const HISTORICO_A_VISTA = 5;
const ALTURA_DO_BLOCO = 140;

// O perfil (24/12/2026; em blocos neutros desde a parte 153): o rosto e o nome no branco,
// o próximo prazo da pessoa no único bloco azul, a grade com o que ela tem, os documentos
// essenciais que faltam (tela 29), os guias em andamento e o que já passou. No perfil de quem morreu ficam a data, os
// documentos e o histórico; nada ali vence nem cobra.
export function PessoaScreen({ route, navigation: daPilha }: Props) {
  const navigation = useNavigation<NavegacaoAba>();
  const rolagem = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [yDosGuias, setYDosGuias] = useState(0);
  const { id } = route.params;
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState(false);
  const [historicoInteiro, setHistoricoInteiro] = useState(false);
  const [exportando, setExportando] = useState(false);
  const largura = useLarguraDaTela();
  const lateral = useBarraLateral();
  const medidas = medidasDosBlocos(largura);
  // Apagar grava várias vezes, e cada gravação recarrega a tela: a volta
  // acontece uma vez só, pra lista de onde a pessoa veio.
  const saiu = useRef(false);
  const sair = useCallback(() => {
    if (saiu.current) return;
    saiu.current = true;
    if (navigation.canGoBack()) navigation.goBack();
  }, [navigation]);

  const carregar = useCallback(async () => {
    setErro(false);
    try {
      const [pessoa, documentos, todas, passos, saude] = await Promise.all([
        buscarPessoa(id),
        listarDocumentos(),
        listarPendencias({ incluirConcluidas: true, incluirDeFalecidos: true }),
        listarPassosFeitos(),
        listarSaude(id),
      ]);
      if (!pessoa) {
        sair();
        return;
      }
      const dela = await comNomeDaDose(todas.filter((p) => p.pessoa_id === id));
      setDados({
        pessoa,
        documentos: documentos.filter((d) => d.donoId === id),
        abertas: pessoa.falecimento ? [] : dela.filter((p) => !p.concluida_em),
        historico: dela.filter((p) => pessoa.falecimento || p.concluida_em).reverse(),
        passos: passos.filter((p) => p.pessoa_id === id),
        saude,
      });
    } catch {
      setErro(true);
    }
  }, [id, sair]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );
  useRecarregarAoMudar(carregar);

  // Registrar ou tirar o falecimento muda a tela inteira: ela volta pro topo.
  const falecimento = dados?.pessoa.falecimento;
  useEffect(() => {
    rolagem.current?.scrollTo({ y: 0, animated: false });
  }, [id, falecimento]);
  // Quem morreu fica no cinza, que é a cor do luto no app inteiro.
  useEffect(() => {
    daPilha.setOptions({ headerStyle: { backgroundColor: falecimento ? cor.blocoCinza : cor.papel } });
  }, [daPilha, falecimento]);
  useEffect(() => {
    saiu.current = false;
  }, [id]);

  const guiasDela = useMemo(
    () =>
      !dados || dados.pessoa.falecimento
        ? []
        : guiasAbertos(guias, [...dados.abertas, ...dados.historico], dados.passos),
    [dados]
  );

  if (erro) return <TelaErro onTentarDeNovo={carregar} />;
  if (!dados || dados.pessoa.id !== id) return <View style={estilos.container} />;
  const { pessoa, documentos, abertas, historico, saude } = dados;
  const morreu = Boolean(pessoa.falecimento);
  const pet = pessoa.perfil === 'pet';
  const essenciais = situacaoDosEssenciais(pessoa, documentos);
  const vencem = documentos.filter((d) => vencePerto(d.validade)).length;
  const verDocumentos = () => navigation.navigate('Documentos', { donoId: id });
  const doses = saude.filter((r) => r.tipo === 'vacina');
  const daFicha = saude.filter((r) => r.tipo !== 'vacina');
  const temCarteira = carteirasDe(documentos, id).some((d) => d.arquivos.length > 0);

  // Não conta como cópia de segurança: a frase "A última foi hoje" dos Ajustes
  // fala da família inteira.
  async function exportar() {
    if (exportando) return;
    setExportando(true);
    try {
      const resumo = await exportarDados(new Date(), pessoa);
      alerta('Perfil exportado', textoPerfilExportado(resumo));
    } catch (e) {
      alerta('Não deu pra exportar', (e as Error).message);
    } finally {
      setExportando(false);
    }
  }

  function apagarConfirmando() {
    alerta(
      `Apagar o perfil de ${pessoa.nome}?`,
      'Os documentos continuam no seu Acervo, como "Da família". Os prazos, as doses anotadas e a ficha de saúde desse perfil saem. Não dá pra desfazer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Apagar perfil',
          style: 'destructive',
          onPress: async () => {
            await apagarPessoa(id);
            await atualizarAvisos();
            sair();
          },
        },
      ]
    );
  }

  const rosto = largura < 350 ? 76 : 92;
  const nome = tituloQueCabe(pessoa.nome, largura - 48 - rosto - 18, pessoa.nome.length > 16 || largura < 350 ? 29 : 36, 18);
  const etiquetas = etiquetasDaPessoa(pessoa);
  // A dose anotada conta como prazo, mas o nome dela não aparece no perfil: a saúde entra
  // só pela contagem.
  const proximo = ordemDaCentral(abertas.filter((p) => !ehDeSaude(p))).destaque;
  const temPrazos = abertas.length > 0;
  const larguraDaGrade = largura - 2 * MARGEM_DO_BLOCO;
  // Com espaço, os quatro blocos ficam numa fileira só.
  const colunas = medidas.colunas === 3 ? 4 : 2;

  const noHistorico = historicoInteiro ? historico : historico.slice(0, HISTORICO_A_VISTA);

  return (
    <ScrollView ref={rolagem} style={estilos.container} contentContainerStyle={estilos.conteudo}>
      {/* O rosto e o nome, no branco. Quem morreu fica no cinza, que vem do alto da tela. */}
      <View style={[estilos.topo, morreu && estilos.topoDeQuemMorreu, morreu && lateral && estilos.topoSolto]}>
        <Avatar pessoa={pessoa} tamanho={rosto} />
        <View style={estilos.quem}>
          <Text style={[estilos.nome, { fontSize: nome.letra, lineHeight: Math.round(nome.letra * 1.12) }]} accessibilityRole="header">
            {nome.texto}
          </Text>
          <Text style={estilos.sobre}>
            {etiquetas.map((e, i) => (
              <React.Fragment key={e}>
                {i > 0 ? ', ' : null}
                {/* A última não deixa palavra sozinha embaixo ("gente"). */}
                <Text>{i === etiquetas.length - 1 ? semViuva(e) : e}</Text>
              </React.Fragment>
            ))}
          </Text>
        </View>
      </View>

      {morreu ? (
        <View style={estilos.respiro}>
          <Text style={estilos.semAviso}>{semViuva('Nenhum prazo deste perfil avisa mais. Os documentos continuam guardados.')}</Text>
          <Grupo>
            <Linha
              primeira
              icone={<Desenho nome="pasta" tamanho={30} />}
              titulo="Documentos"
              valor={String(documentos.length)}
              aoTocar={verDocumentos}
            />
            {pet ? null : (
              <Linha
                icone={<Desenho nome="flor" tamanho={30} />}
                titulo="O que a família precisa fazer"
                frase="Pensão, inventário e os prazos de cada um"
                aoTocar={() => navigation.navigate('GuiaDetalhe', { guiaId: GUIA_DE_QUEM_FICA, donoId: null })}
              />
            )}
          </Grupo>
        </View>
      ) : (
        <View style={{ paddingHorizontal: MARGEM_DO_BLOCO, paddingTop: 22, gap: medidas.vao }}>
          {/* Um azul por perfil: o próximo prazo; sem nenhum, os documentos. */}
          {temPrazos ? (
            <BlocoDoProximo
              prazo={proximo}
              total={abertas.length}
              largura={larguraDaGrade}
              aoTocar={() => navigation.navigate('Prazos', { donoId: id })}
            />
          ) : (
            <BlocoDeNumero
              desenho="arquivo"
              fundo="no"
              altura={ALTURA_DO_BLOCO}
              inteiro
              numero={documentos.length}
              conta={documentos.length === 0 ? 'nenhum' : `${documentos.length} no total`}
              nome="Documentos"
              aoTocar={verDocumentos}
            />
          )}
          <Grade colunas={colunas} vao={medidas.vao}>
            {[
              temPrazos ? (
                <BlocoDeNumero
                  key="documentos"
                  desenho="arquivo"
                  altura={ALTURA_DO_BLOCO}
                  colunas={colunas}
                  numero={documentos.length}
                  conta={documentos.length === 0 ? 'nenhum' : `${documentos.length} no total`}
                  nome="Documentos"
                  aoTocar={verDocumentos}
                />
              ) : (
                <BlocoDeNumero
                  key="prazos"
                  desenho="prazo"
                  altura={ALTURA_DO_BLOCO}
                  colunas={colunas}
                  numero={0}
                  conta="nenhum"
                  nome="Prazos"
                  aoTocar={() => navigation.navigate('Prazos', { donoId: id })}
                />
              ),
              // Os guias do app são todos de gente: no pet, no lugar deles entra o que vence.
              pet ? (
                <BlocoDeNumero
                  key="vence"
                  desenho="calendario"
                  altura={ALTURA_DO_BLOCO}
                  colunas={colunas}
                  numero={vencem}
                  conta={vencem === 0 ? 'nenhum' : `${vencem} em 30 dias`}
                  nome="Vence em breve"
                  aoTocar={() => navigation.navigate('Documentos', { donoId: id, vencendo: true })}
                />
              ) : (
                <BlocoDeNumero
                  key="guias"
                  desenho="livro"
                  altura={ALTURA_DO_BLOCO}
                  colunas={colunas}
                  numero={guiasDela.length}
                  conta={contar(guiasDela.length, 'guia', 'guias')}
                  nome="Guias abertos"
                  aoTocar={() =>
                    guiasDela.length > 0
                      ? rolagem.current?.scrollTo({ y: yDosGuias, animated: true })
                      : navigation.navigate('Guias')
                  }
                />
              ),
              // A saúde entra só pela contagem: o que foi anotado aparece ao abrir.
              <BlocoDeNumero
                key="vacinas"
                desenho="carimbo"
                altura={ALTURA_DO_BLOCO}
                colunas={colunas}
                numero={doses.length}
                conta={doses.length === 0 && temCarteira ? 'carteira' : contar(doses.length, 'dose', 'doses', 'nenhuma')}
                nome="Vacinas"
                falado={doses.length === 0 && temCarteira ? 'carteira guardada' : undefined}
                aoTocar={() => navigation.navigate('Vacinas', { id })}
              />,
              <BlocoDeNumero
                key="saude"
                desenho="estetoscopio"
                altura={ALTURA_DO_BLOCO}
                colunas={colunas}
                numero={daFicha.length}
                conta={contar(daFicha.length, 'anotado', 'anotados', 'nada ainda')}
                nome="Ficha de saúde"
                aoTocar={() => navigation.navigate('FichaDeSaude', { id })}
              />,
            ]}
          </Grade>
        </View>
      )}

      {!morreu || (saude.length === 0 && !temCarteira) ? null : (
        <>
          <TituloDeGrupo titulo="Saúde" />
          <Grupo>
            <Linha
              primeira
              icone={<Desenho nome="documento" tamanho={30} />}
              titulo="Vacinas"
              frase={fraseDasVacinas(doses, [], temCarteira)}
              aoTocar={() => navigation.navigate('Vacinas', { id })}
            />
            <Linha
              icone={<Desenho nome="estetoscopio" tamanho={30} />}
              titulo="Ficha de saúde"
              frase={fraseDaFicha(daFicha)}
              aoTocar={() => navigation.navigate('FichaDeSaude', { id })}
            />
          </Grupo>
        </>
      )}

      {morreu ? null : (
        <>
          <TituloDeGrupo titulo="Documentos essenciais" frase={textoDosEssenciais(essenciais.guardados, essenciais.total)} />
          {essenciais.total > 0 ? <Progresso feitos={essenciais.guardados} total={essenciais.total} style={estilos.progresso} /> : null}
          <Grupo>
            {essenciais.itens.map((e, i) => (
              <LinhaDoEssencial
                key={e.id}
                item={e}
                primeira={i === 0}
                aoGuardar={() => navigation.navigate('Documento', { donoId: id, tipo: e.tipos[0] })}
                aoAbrir={(documentoId) => navigation.navigate('Documento', { id: documentoId })}
                aoMudarNaoTem={(naoTem) => marcarNaoTem(id, e.id, naoTem)}
              />
            ))}
          </Grupo>
        </>
      )}

      {guiasDela.length > 0 ? (
        <View onLayout={(e) => setYDosGuias(e.nativeEvent.layout.y)}>
          <TituloDeGrupo titulo="Guias em andamento" />
          <Grupo>
            {guiasDela.map((g, i) => (
              <Linha
                key={g.guia.id}
                primeira={i === 0}
                icone={<Desenho nome={desenhoDoGuia(g.guia.id)} tamanho={30} />}
                titulo={g.nome}
                frase={textoFeitos(g.feitos, g.total)}
                aoTocar={() => navigation.navigate('GuiaDetalhe', { guiaId: g.guia.id, donoId: id })}
              />
            ))}
          </Grupo>
        </View>
      ) : null}

      {historico.length > 0 ? (
        <>
          <TituloDeGrupo titulo="Histórico" />
          <Grupo>
            {noHistorico.map((p, i) => (
              <Linha
                key={p.id}
                primeira={i === 0}
                titulo={tituloNaLinha(p)}
                frase={
                  p.concluida_em
                    ? `Feito em ${new Date(p.concluida_em).toLocaleDateString('pt-BR')}`
                    : `A data era ${new Date(p.data_vencimento).toLocaleDateString('pt-BR')}`
                }
              />
            ))}
            {noHistorico.length < historico.length ? (
              <Linha titulo={`Ver os ${historico.length}`} indicador="nenhum" aoTocar={() => setHistoricoInteiro(true)} />
            ) : null}
          </Grupo>
        </>
      ) : null}

      <View style={estilos.respiro}>
        <Grupo>
          <Linha
            primeira
            titulo="Dados do perfil"
            frase={pessoa.nascimento ? `Nome, foto e nascimento, ${dataBr(pessoa.nascimento)}` : 'Nome, foto e nascimento'}
            aoTocar={() => navigation.navigate('PessoaDados', { id })}
          />
          <Linha
            titulo={exportando ? 'Exportando…' : 'Exportar perfil'}
            frase="Um arquivo que abre sem o Acervo, sem senha"
            aoTocar={exportar}
            indicador="nenhum"
          />
          <Linha
            titulo={morreu ? 'Falecimento registrado' : 'Registrar falecimento'}
            frase={morreu ? 'Mudar a data ou tirar o registro' : 'Para os avisos deste perfil e guarda a data'}
            aoTocar={() => navigation.navigate('Falecimento', { id })}
          />
        </Grupo>
      </View>
      <View style={estilos.respiro}>
        <Grupo>
          <Linha
            primeira
            perigo
            icone={<Desenho nome="lixeira" tamanho={30} />}
            titulo="Apagar perfil"
            frase="Os documentos continuam no seu Acervo"
            aoTocar={apagarConfirmando}
            indicador="nenhum"
          />
        </Grupo>
      </View>
      <EspacoDaBarra />
    </ScrollView>
  );
}

// O próximo prazo da pessoa, com quanto falta em letra de título. Abre a lista inteira. Só
// com dose anotada, ele conta sem dizer o nome. Prazo de luto vai no azul escuro.
function BlocoDoProximo({ prazo, total, largura, aoTocar }: { prazo: PendenciaRow | null; total: number; largura: number; aoTocar: () => void }) {
  const deLuto = Boolean(prazo) && corDoGuia(prazo!.origem_guia_id) === 'blocoCinza';
  const tempo = prazo ? tempoDoPrazo(prazo.data_vencimento) : 'Prazos';
  const doTexto = largura - 40 - 84;
  const letra = Math.min(largura < 330 ? 38 : 46, Math.floor(doTexto / (tempo.length * 0.53)));
  const outros = total - 1;
  const mais = outros === 0 ? null : outros === 1 ? 'e mais 1 prazo' : `e mais ${outros} prazos`;
  // Recomendação nunca passa por obrigação: o tipo do prazo fica escrito. Validade de
  // documento não tem tipo, e a etiqueta diz quantos há.
  const tipo = prazo && !ehValidadeDeDocumento(prazo) ? ROTULO_PRAZO[prazo.tipo_prazo] : null;
  return (
    <Bloco fundo={deLuto ? 'blocoNoite' : 'no'} rotulo={`Prazos: ${total}`} aoTocar={aoTocar} style={estilos.proximo}>
      <View style={estilos.proximoDesenho} aria-hidden pointerEvents="none">
        <Desenho nome="prazo" tamanho={78} corTraco={cor.papel} corNo={deLuto ? cor.blocoMedio : cor.amarelo} />
      </View>
      {prazo ? <Text style={[estilos.proximoTitulo, { maxWidth: doTexto }]}>{tituloQueCabe(tituloNaLinha(prazo), doTexto, 15.5).texto}</Text> : null}
      <Text style={[estilos.proximoTempo, { fontSize: letra, lineHeight: Math.round(letra * 1.1), letterSpacing: -letra * 0.03 }]}>{tempo}</Text>
      <View style={estilos.cresce} />
      <View style={estilos.proximoPe}>
        <Etiqueta texto={tipo ?? (prazo ? (mais ?? 'só este') : `${total} correndo`)} />
        {tipo && mais ? <Text style={estilos.proximoMais}>{mais}</Text> : null}
      </View>
    </Bloco>
  );
}

// O que falta tem o + no círculo tracejado e o "Não tem" ao lado; o guardado, o
// certo e a validade; o que a pessoa não tem fica quieto e fora da conta.
function LinhaDoEssencial({
  item,
  primeira,
  aoGuardar,
  aoAbrir,
  aoMudarNaoTem,
}: {
  item: EssencialNaTela<Documento>;
  primeira: boolean;
  aoGuardar: () => void;
  aoAbrir: (documentoId: string) => void;
  aoMudarNaoTem: (naoTem: boolean) => void;
}) {
  if (item.estado === 'guardado') {
    return (
      <Linha
        primeira={primeira}
        icone={
          <View style={[estilos.marca, estilos.marcaCerta]}>
            <IconeCerto corTraco={cor.verdeTexto} tamanho={18} />
          </View>
        }
        titulo={item.nome}
        frase={validadeNoCartao(item.documento!.validade)}
        aoTocar={() => aoAbrir(item.documento!.id)}
      />
    );
  }
  const falta = item.estado === 'falta';
  return (
    <View style={[estilos.essencial, !primeira && estilos.essencialComFio]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Guardar: ${item.nome}`}
        disabled={!falta}
        style={({ pressed }) => [estilos.essencialToque, pressed && estilos.essencialApertado]}
        onPress={aoGuardar}
      >
        <View style={[estilos.marca, falta && estilos.marcaFalta]}>
          {falta ? <IconeMais corTraco={cor.no} tamanho={18} /> : null}
        </View>
        <View style={estilos.essencialTexto}>
          <Text style={[estilos.essencialNome, !falta && estilos.essencialQuieto]}>{semViuva(item.nome)}</Text>
          <Text style={estilos.essencialFrase}>{falta ? 'Guardar foto ou PDF' : 'Fora da conta'}</Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={falta ? `Não tem: ${item.nome}` : `Tem, pôr na conta: ${item.nome}`}
        style={estilos.naoTem}
        onPress={() => aoMudarNaoTem(falta)}
      >
        <Text style={estilos.naoTemTexto}>{falta ? 'Não tem' : 'Tem'}</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: cor.papel },
  conteudo: { paddingBottom: 48 },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 18, paddingHorizontal: 24, paddingTop: 10 },
  topoDeQuemMorreu: { paddingBottom: 24, backgroundColor: cor.blocoCinza, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  // Ao lado da barra lateral, um bloco solto da borda.
  topoSolto: { marginHorizontal: MARGEM_DO_BLOCO, paddingTop: 24, borderRadius: 32 },
  quem: { flex: 1, gap: 4 },
  nome: { fontFamily: fonte.titulo, letterSpacing: -0.8, color: cor.tinta },
  sobre: { fontSize: 15.5, lineHeight: 21, fontFamily: fonte.regular, color: cor.tinta2, fontVariant: ['tabular-nums'] },
  cresce: { flexGrow: 1, minHeight: 10 },
  proximo: { minHeight: 150, paddingHorizontal: 17, paddingTop: 16, paddingBottom: 14 },
  proximoTitulo: { fontSize: 15.5, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.papel },
  proximoTempo: { fontFamily: fonte.titulo, color: cor.papel, marginTop: 2, fontVariant: ['tabular-nums'] },
  proximoDesenho: { position: 'absolute', right: 16, bottom: 14 },
  proximoPe: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 10, rowGap: 4, marginLeft: -2, paddingRight: 84 },
  proximoMais: { fontSize: 14, lineHeight: 19, fontFamily: fonte.regular, color: cor.papel, fontVariant: ['tabular-nums'] },
  respiro: { marginTop: 24 },
  semAviso: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonte.regular,
    color: cor.tinta2,
    paddingHorizontal: 24,
    paddingBottom: 14,
  },
  progresso: { marginHorizontal: 24, marginBottom: 12 },
  marca: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  marcaCerta: { backgroundColor: cor.verdeClaro },
  marcaFalta: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: cor.no },
  essencial: { flexDirection: 'row', alignItems: 'stretch', minHeight: 56 },
  essencialComFio: { borderTopWidth: 1, borderTopColor: cor.linha },
  essencialToque: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11, paddingLeft: 14 },
  essencialApertado: { backgroundColor: cor.fosco },
  essencialTexto: { flex: 1, gap: 1 },
  essencialNome: { fontSize: 15, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta },
  essencialQuieto: { color: cor.fraco },
  essencialFrase: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
  naoTem: { minWidth: 72, justifyContent: 'center', alignItems: 'flex-end', paddingLeft: 10, paddingRight: 14 },
  naoTemTexto: { fontSize: 13, fontFamily: fonte.semiNegrito, color: cor.no },
});

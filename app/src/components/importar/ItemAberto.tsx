// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BotaoPequeno } from '../BotaoPequeno';
import { CampoData } from '../CampoData';
import { MARGEM_DO_BLOCO, MARGEM_DO_TEXTO } from '../../logic/blocos';
import { paginasDaCarteira, temDuasFaces } from '../../logic/carteira';
import { corDoDocumento } from '../../logic/cores';
import { Caderneta } from '../Caderneta';
import { QuadrosDePessoa } from '../QuadrosDePessoa';
import { Grupo, Linha } from '../Lista';
import { CabecalhoDaPergunta, RodapeDaPergunta } from '../PerguntaPorVez';
import { QuadrosDeTipo } from '../QuadrosDeTipo';
import { Miniatura } from './Miniatura';
import type { PessoaGuardada } from '../../db/pessoas';
import { alerta } from '../../logic/alerta';
import { TEXTO_DA_PERGUNTA_DOCUMENTO } from '../../logic/formularios';
import { ehFoto, juntosDe, nomeNaTela, oQueOlhar, porQueFora, porQueNao, principais, type ItemDoLote } from '../../logic/lote';
import { DA_CASA, donoDe } from '../../logic/pessoas';
import { abrirArquivo } from '../../logic/salvarArquivo';
import { semViuva } from '../../logic/texto';
import { tiposPraEscolher } from '../../logic/tiposDeDocumento';
import {
  abrir,
  continuar,
  ehUltima,
  emQualPergunta,
  naPrimeiraPergunta,
  nasRespostas,
  perguntaNaTela,
  podeVoltar,
  respondeu,
  voltar,
  type Estado,
} from '../../logic/umaPorVez';
import { dataBr, formatarTamanho, rotuloArquivo } from '../../logic/validadeDocumento';
import {
  botaoApertado,
  botaoNoComputador,
  botaoPadrao,
  botaoPadraoTexto,
  campoNoComputador,
  cor,
  fonte,
  tituloDeTela,
  campoDeTexto,
} from '../../theme/tokens';

type Pergunta = 'tipo' | 'nome' | 'dono' | 'validade' | 'juntar';
type Resposta = Partial<Pick<ItemDoLote, 'tipo' | 'nome' | 'donoId' | 'validade' | 'comValidade' | 'fora'>>;

const TEXTO: Record<Pergunta, string> = {
  tipo: TEXTO_DA_PERGUNTA_DOCUMENTO.tipo,
  nome: TEXTO_DA_PERGUNTA_DOCUMENTO.nome,
  dono: TEXTO_DA_PERGUNTA_DOCUMENTO.dono,
  validade: TEXTO_DA_PERGUNTA_DOCUMENTO.validade,
  juntar: 'Com qual arquivo ele vai junto?',
};
const AVISO_TIPO = 'Falta dizer qual documento é. Se não estiver na lista, use "Outro".';
const AVISO_VALIDADE = 'Confira a validade: preencha dia, mês e ano com uma data que existe, ou toque em "Tirar a data".';

// Um arquivo do lote, aberto. O que não foi reconhecido faz as perguntas na ordem, uma por vez; o resto mostra as
// respostas, e tocar numa muda só ela (o mesmo jeito do Documento).
export function ItemAberto({
  item,
  itens,
  pessoas,
  computador,
  aoResponder,
  aoJuntar,
  aoSeparar,
  aoFechar,
}: {
  item: ItemDoLote;
  itens: ItemDoLote[];
  pessoas: PessoaGuardada[];
  computador: boolean;
  aoResponder: (resposta: Resposta) => void;
  aoJuntar: (com: string) => void;
  aoSeparar: (id: string) => void;
  aoFechar: () => void;
}) {
  const [primeiraVez] = useState(item.certeza === 'nao' && !item.fora);
  const [estado, setEstado] = useState<Estado<Pergunta>>(() => (primeiraVez ? naPrimeiraPergunta() : nasRespostas()));
  const [rascunho, setRascunho] = useState(() => doItem(item));
  const [validadeOk, setValidadeOk] = useState(true);
  const temPessoas = pessoas.length > 0;
  const juntos = juntosDe(itens, item.id);
  const outros = principais(itens).filter((i) => i.id !== item.id && !i.fora);
  // Documento de duas faces em foto: a caderneta aberta, com a outra face à espera (parte 168). Os nomes e os botões ficam embaixo.
  const fotos = [item, ...juntos].filter((i) => i.miniatura && ehFoto(i));
  const naCaderneta = !item.fora && fotos.length > 0 && (juntos.length > 0 || temDuasFaces(item.tipo));
  const podeJuntar = outros.length > 0 && [item, ...juntos].some(ehFoto);

  // Juntou ou separou: as respostas do documento podem ter mudado.
  useEffect(() => setRascunho(doItem(item)), [item]);

  const ordem: Pergunta[] = ['tipo', ...(rascunho.tipo === 'Outro' ? (['nome'] as const) : []), ...(temPessoas ? (['dono'] as const) : [])];
  const pergunta = perguntaNaTela(ordem, estado.tela);

  function mudar(r: Partial<typeof rascunho>) {
    setRascunho((atual) => ({ ...atual, ...r }));
    setEstado(respondeu);
  }

  function aoContinuar() {
    if (!pergunta) return;
    const completa = pergunta === 'tipo' ? Boolean(rascunho.tipo) : pergunta === 'validade' ? validadeOk : true;
    const passo = continuar(ordem, estado, completa);
    setEstado(passo.estado);
    if (!passo.salvar) return;
    if (estado.tela.qual === 'pergunta') {
      const { tipo, nome, donoId } = rascunho;
      aoResponder({ tipo, donoId, ...(tipo === 'Outro' ? { nome } : {}) });
      aoFechar();
      return;
    }
    if (pergunta === 'tipo') aoResponder({ tipo: rascunho.tipo });
    if (pergunta === 'nome') aoResponder({ nome: rascunho.nome });
    if (pergunta === 'dono') aoResponder({ donoId: rascunho.donoId });
    // Quem escreve a data na mão quer o aviso; tirar a data tira o aviso.
    if (pergunta === 'validade') aoResponder({ validade: rascunho.validade, comValidade: rascunho.validade !== null });
  }

  function aoVoltar() {
    if (estado.tela.qual === 'uma') setRascunho(doItem(item));
    setValidadeOk(true);
    setEstado(voltar(estado));
  }

  async function abrirPapel(i: ItemDoLote) {
    try {
      await abrirArquivo(i.arquivo.nome, i.arquivo.mime, await i.arquivo.ler());
    } catch {
      alerta('Não deu pra abrir o arquivo');
    }
  }

  function folha(i: ItemDoLote) {
    return (
      <View key={i.id} style={estilos.folha}>
        {naCaderneta && fotos.includes(i) ? null : <Miniatura uri={i.miniatura} largura={72} />}
        <View style={estilos.folhaTexto}>
          <Text style={estilos.arquivo} numberOfLines={2}>
            {i.arquivo.nome}
          </Text>
          <Text style={estilos.info}>
            {rotuloArquivo(i.arquivo.mime)}, {formatarTamanho(i.arquivo.tamanho)}
          </Text>
          <View style={estilos.acoes}>
            {i.quebrado ? null : <BotaoPequeno rotulo="Abrir" accessibilityLabel={`Abrir ${i.arquivo.nome}`} aoTocar={() => abrirPapel(i)} />}
            {i.juntoDe ? <BotaoPequeno rotulo="Separar" accessibilityLabel={`Separar ${i.arquivo.nome}`} aoTocar={() => aoSeparar(i.id)} /> : null}
          </View>
        </View>
      </View>
    );
  }

  function campo(p: Pergunta) {
    if (p === 'tipo') {
      return <QuadrosDeTipo tipos={tiposPraEscolher(pessoas, null, rascunho.tipo).tipos} valor={rascunho.tipo} aoEscolher={(tipo) => mudar({ tipo })} />;
    }
    if (p === 'dono') {
      return (
        <QuadrosDePessoa pessoas={pessoas} valor={donoDe(pessoas, rascunho.donoId)?.id ?? null} aoEscolher={(donoId) => mudar({ donoId })} />
      );
    }
    if (p === 'nome') {
      return (
        <TextInput
          style={[estilos.input, computador && campoNoComputador]}
          value={rascunho.nome}
          onChangeText={(nome) => mudar({ nome })}
          placeholder={nomeNaTela(itens, { ...item, nome: '', tipo: rascunho.tipo })}
          placeholderTextColor={cor.fraco}
          accessibilityLabel="Nome do documento"
        />
      );
    }
    if (p === 'validade') {
      return (
        <View style={computador && campoNoComputador}>
          <CampoData
            valor={rascunho.validade}
            aoMudar={(validade) => mudar({ validade })}
            aoMudarValida={setValidadeOk}
            mostrarErro={estado.faltou}
            rotulo="Validade do documento"
            textoVazio="Sem validade"
          />
          <Text style={estilos.ajuda}>{semViuva('Com a data, o Acervo avisa 30 dias antes, 7 dias antes e no dia.')}</Text>
        </View>
      );
    }
    return (
      <View style={estilos.lista}>
        <Grupo>
          {outros.map((o, n) => (
            <Linha
              key={o.id}
              primeira={n === 0}
              icone={<Miniatura uri={o.miniatura} largura={36} />}
              titulo={o.certeza === 'nao' ? o.arquivo.nome : nomeNaTela(itens, o)}
              frase={o.certeza === 'nao' ? `${rotuloArquivo(o.arquivo.mime)}, ${formatarTamanho(o.arquivo.tamanho)}` : o.arquivo.nome}
              indicador="nenhum"
              aoTocar={() => aoJuntar(o.id)}
            />
          ))}
        </Grupo>
      </View>
    );
  }

  function perguntaAberta(p: Pergunta) {
    const aviso = !estado.faltou ? null : p === 'tipo' ? AVISO_TIPO : p === 'validade' ? AVISO_VALIDADE : null;
    const ultima = estado.tela.qual === 'uma' || ehUltima(ordem, estado.tela);
    // Com o tipo por escolher, a conta das perguntas ainda pode mudar ("Outro" pede o nome): some até saber.
    const progresso = ordem.length > 1 && rascunho.tipo ? emQualPergunta(ordem, estado.tela) : null;
    // Na primeira pergunta não há anterior: volta pra lista, que no computador não tem seta do alto.
    const volta = podeVoltar(estado.tela)
      ? { rotulo: estado.tela.qual === 'uma' ? 'Cancelar' : 'Pergunta anterior', aoTocar: aoVoltar }
      : { rotulo: 'Voltar pra lista', aoTocar: aoFechar };
    return (
      <>
        <CabecalhoDaPergunta pergunta={TEXTO[p]} progresso={progresso} />
        {campo(p)}
        {p === 'juntar' ? (
          <Pressable accessibilityRole="button" style={estilos.textoBotao} onPress={aoVoltar}>
            <Text style={estilos.textoBotaoTexto}>Cancelar</Text>
          </Pressable>
        ) : (
          <RodapeDaPergunta rotulo={ultima ? 'Pronto' : 'Continuar'} aoContinuar={aoContinuar} aviso={aviso} volta={volta} computador={computador} />
        )}
      </>
    );
  }

  const olhar = item.fora ? porQueFora(item) : (oQueOlhar(item) ?? porQueNao(item));
  const tirar = item.quebrado ? null : (
    <Pressable accessibilityRole="button" style={estilos.textoBotao} onPress={() => { aoResponder({ fora: !item.fora }); aoFechar(); }}>
      <Text style={estilos.textoBotaoTexto}>{item.fora ? 'Guardar este também' : 'Não guardar este'}</Text>
    </Pressable>
  );

  function respostas() {
    const linhas: { p: Pergunta; titulo: string; frase: string }[] = item.fora
      ? []
      : [
          { p: 'tipo', titulo: 'Qual documento é', frase: item.tipo || 'Falta dizer' },
          ...(temPessoas ? [{ p: 'dono' as const, titulo: 'De quem é', frase: donoDe(pessoas, item.donoId)?.nome ?? DA_CASA }] : []),
          { p: 'nome', titulo: 'Nome', frase: nomeNaTela(itens, item) },
          {
            p: 'validade',
            titulo: 'Validade',
            frase: !item.validade ? 'Sem data' : item.comValidade ? `${dataBr(item.validade)}, com aviso` : `Achei ${dataBr(item.validade)}, sem aviso ainda`,
          },
          ...(podeJuntar
            ? [{ p: 'juntar' as const, titulo: 'Juntar com outro arquivo', frase: 'Pra frente e verso, ou outra página' }]
            : []),
        ];
    return (
      <>
        {olhar ? <Text style={estilos.olhar}>{semViuva(olhar)}</Text> : null}
        {linhas.length > 0 ? (
          <View style={estilos.lista}>
            <Grupo>
              {linhas.map((l, n) => (
                <Linha key={l.p} primeira={n === 0} titulo={l.titulo} frase={l.frase} aoTocar={() => setEstado(abrir(l.p))} />
              ))}
            </Grupo>
          </View>
        ) : null}
        <View style={[estilos.rodape, computador && botaoNoComputador]}>
          <Pressable accessibilityRole="button" style={({ pressed }) => [botaoPadrao, pressed && botaoApertado]} onPress={aoFechar}>
            <Text style={botaoPadraoTexto}>Voltar pra lista</Text>
          </Pressable>
        </View>
        {tirar}
      </>
    );
  }

  return (
    <View style={estilos.conteudo}>
      <Text style={estilos.titulo}>{semViuva(nomeNaTela(itens, item))}</Text>
      {naCaderneta ? (
        <Caderneta
          fundo={corDoDocumento(item.tipo)}
          style={[estilos.caderneta, computador && campoNoComputador]}
          paginas={paginasDaCarteira(fotos.map((i) => ({ nome: i.arquivo.nome, mime: i.arquivo.mime, item: i }))).map(({ nome, arquivo }) => ({
            chave: arquivo?.item.id ?? nome,
            nome,
            foto: arquivo ? { uri: arquivo.item.miniatura! } : null,
            rotulo: arquivo ? `Abrir a foto: ${nome.toLowerCase()}` : `Juntar com outro arquivo: ${nome.toLowerCase()}`,
            aoTocar: arquivo ? () => abrirPapel(arquivo.item) : podeJuntar ? () => setEstado(abrir('juntar')) : undefined,
          }))}
        />
      ) : null}
      <View style={estilos.folhas}>{[item, ...juntos].map(folha)}</View>
      {pergunta ? perguntaAberta(pergunta) : respostas()}
      {pergunta && estado.tela.qual === 'pergunta' && estado.tela.indice === 0 ? (
        <>
          {podeJuntar ? (
            <Pressable accessibilityRole="button" style={estilos.textoBotao} onPress={() => setEstado(abrir('juntar'))}>
              <Text style={estilos.textoBotaoTexto}>É a outra face de um que já está na lista</Text>
            </Pressable>
          ) : null}
          {tirar}
        </>
      ) : null}
    </View>
  );
}

const doItem = (i: ItemDoLote) => ({ tipo: i.tipo, nome: i.nome, donoId: i.donoId, validade: i.validade });

const estilos = StyleSheet.create({
  conteudo: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 48 },
  titulo: tituloDeTela,
  caderneta: { marginTop: 16, marginHorizontal: MARGEM_DO_BLOCO - MARGEM_DO_TEXTO },
  folhas: { marginTop: 16, gap: 12 },
  folha: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  folhaTexto: { flex: 1, gap: 2 },
  arquivo: { fontSize: 14, lineHeight: 19, fontFamily: fonte.semiNegrito, color: cor.tinta },
  info: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco },
  acoes: { flexDirection: 'row', gap: 16 },
  olhar: { fontSize: 14, lineHeight: 20, fontFamily: fonte.semiNegrito, color: cor.tinta, marginTop: 16 },
  // O grupo da lista já tem a borda de 24 dele.
  lista: { marginHorizontal: -24, marginTop: 16 },
  ajuda: { fontSize: 13, lineHeight: 18, fontFamily: fonte.regular, color: cor.fraco, marginTop: 8 },
  input: campoDeTexto,
  rodape: { marginTop: 24 },
  textoBotao: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', paddingHorizontal: 2, marginTop: 4 },
  textoBotaoTexto: { fontSize: 14, fontFamily: fonte.semiNegrito, color: cor.fraco },
});

// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 Lavínia Alencar

import type { CompositeNavigationProp, NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { FamiliaDocumento } from '../logic/familiaDocumento';
import type { FiltroDeDono } from '../logic/pessoas';
import type { DadosSaude, TipoSaude } from '../logic/saude';

// Desde 01/12/2026 cada aba tem a própria pilha de telas, pra barra de abas
// ficar visível no guia, na pendência e em Documentos (DESIGN.md seção 7).
// Todas as pilhas usam esta lista; cada uma registra só as telas que abre.
export type RootStackParamList = {
  CentralInicio: undefined;
  AcervoInicio: undefined;
  GuiasInicio: undefined;
  FichaInicio: undefined;
  AjustesInicio: undefined;
  // donoId: de quem é a marcação aberta. Sem dizer, a primeira que existir;
  // nulo é "Da família" (24/12/2026).
  GuiaDetalhe: { guiaId: string; donoId?: string | null };
  PendenciaDetalhe: { id: string };
  Sincronizacao: undefined;
  // Documentos abre inteiro, ou só uma família ou só o que vence em breve
  // (blocos e linhas da aba Acervo, 17/12/2026).
  // Com donoId, só os de uma pessoa ou pet (blocos do perfil). `deQuem` é o filtro que
  // já vem escolhido: a pasta aberta com "Ana" marcada mostra os da Ana (parte 154).
  Documentos: { familia?: FamiliaDocumento; vencendo?: boolean; donoId?: string; deQuem?: FiltroDeDono } | undefined;
  // A linha do tempo da Central só com os prazos da lei (bloco da aba Acervo)
  // ou só com os de uma pessoa ou pet (bloco do perfil).
  Prazos: { filtro?: 'legal'; donoId?: string };
  // Documento novo pode já vir com o tipo e o dono (documentos essenciais do
  // perfil): as perguntas começam na primeira que falta.
  // Com `tipos`, a pergunta do tipo mostra só os da pasta vazia que foi tocada (parte 155).
  Documento: { id?: string; donoId?: string; tipo?: string; tipos?: string[] };
  // Importar vários de uma vez (DECISOES parte 132). Os arquivos escolhidos vêm
  // por logic/loteEscolhido.ts; com donoId, o lote inteiro é daquela pessoa.
  ImportarVarios: { donoId?: string } | undefined;
  // Pessoas e pets da família (24/12/2026): a lista, o perfil, as perguntas de quem
  // é (sem id, perfil novo) e o registro do falecimento.
  Pessoas: undefined;
  Pessoa: { id: string };
  // `voltar`: cadastro no meio de outra coisa (Marcar evento); salvar volta pra ela, e não abre o perfil (parte 168).
  PessoaDados: { id?: string; voltar?: boolean };
  Falecimento: { id: string };
  // Vacina e saúde de um perfil (DECISOES parte 135). `id` é o do perfil; no
  // registro, o dele, e sem id é um novo.
  Vacinas: { id: string };
  FichaDeSaude: { id: string };
  // A ficha de emergência aberta pelo perfil (parte 159); a aba Ficha escolhe de quem é.
  FichaDaPessoa: { id: string };
  // `nome` e `categoria` já vêm respondidos quando a dose nova é de uma vacina que está anotada.
  RegistroDeSaude: { id?: string; pessoaId: string; tipo: TipoSaude; nome?: string; categoria?: DadosSaude['categoria'] };
  // O documento que vencia foi renovado: a validade nova e a foto nova (parte 170).
  RenovarDocumento: { id: string };
  LerCarteira: { id: string };
  ResumoDeSaude: { id: string };
  // Folha do + e a data em três campos (DESIGN.md seção 7, X1 e X2).
  OQueAconteceu: undefined;
  // Com donoId (ou nulo, "Da família"), muda a data daquela marcação; sem dizer,
  // a tela pergunta de quem é.
  MarcarEvento: { guiaId: string; donoId?: string | null };
};

export type TabParamList = {
  Central: NavigatorScreenParams<RootStackParamList> | undefined;
  Acervo: NavigatorScreenParams<RootStackParamList> | undefined;
  Guias: NavigatorScreenParams<RootStackParamList> | undefined;
  FichaEmergencia: NavigatorScreenParams<RootStackParamList> | undefined;
  Ajustes: NavigatorScreenParams<RootStackParamList> | undefined;
};

// Tela de qualquer pilha navega pra outra tela da mesma pilha
// (`navigate('PendenciaDetalhe', ...)`) e pra outra aba (`navigate('Guias')`).
// O parâmetro de tipo ficou por compatibilidade com quem já escrevia
// `NavegacaoAba<'Central'>`.
export type NavegacaoAba<_Aba extends string = string> = CompositeNavigationProp<
  NativeStackNavigationProp<RootStackParamList>,
  BottomTabNavigationProp<TabParamList>
>;

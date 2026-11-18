# Decisão Arquitetural: Sincronização Local-First com Criptografia de Ponta a Ponta (E2EE)

Documento técnico e regulatório para embasamento de decisão de sincronização em aplicativo móvel local-first e de código aberto (GPL-3.0 no cliente e AGPL-3.0 no servidor) destinado ao armazenamento de documentos pessoais, com serviço opcional pago de sincronização entre dispositivos e suporte a autohospedagem.

Data de elaboração: 13/11/2026. Pesquisa delegada e revisada pelo Maestro.

> **Atenção à seção 4 (LGPD):** é leitura do pesquisador sobre a norma, não parecer jurídico. As frases "afasta o risco de responsabilização" e "o controlador exclusivo é o usuário" são interpretação [terceiro]; armazenar dado cifrado ainda é tratamento (art. 5º, X) e quem opera o sync segue controlador ou operador dos dados de conta e cobrança. Conferir com advogado antes de usar em texto público.

***

## 1. Como Fazem Apps Abertos com Sincronização Paga ou Autohospedável

### Obsidian Sync
* Criptografia de ponta a ponta (E2EE): Sim, utiliza criptografia E2EE do lado do cliente com o padrão AES-256 GCM como configuração recomendada ao criar um cofre remoto. [dito pelo produto, https://help.obsidian.md/Sync/Security+and+privacy, consultado em 13/11/2026]
* Preço: Plano Standard por 4 dólares por mês faturados anualmente (ou 5 dólares mensais) com 1 cofre e 1 GB; plano Plus por 8 dólares por mês faturados anualmente (ou 10 dólares mensais) com 10 cofres e 50 GB. [dito pelo produto, https://obsidian.md/pricing, consultado em 13/11/2026]
* Perda de senha e recuperação: A senha da conta do site pode ser redefinida por e-mail, mas a senha personalizada de criptografia E2EE do cofre não pode ser recuperada pela equipe do Obsidian. Se o usuário esquecer a senha de criptografia e não tiver um dispositivo logado com os arquivos locais, os dados remotos ficam permanentemente inacessíveis. Se houver um dispositivo com os arquivos abertos, o usuário pode fazer backup local, excluir o cofre remoto, criar um novo com nova chave e reupar os dados. [li na fonte, https://help.obsidian.md/Sync/Troubleshoot+Obsidian+Sync, consultado em 13/11/2026]
* Licença: Proprietária e fechada para o aplicativo e para o servidor de sincronização oficial; apenas os plugins e temas comunitários possuem código aberto. [li na fonte, https://obsidian.md/license, consultado em 13/11/2026]

### Standard Notes
* Criptografia de ponta a ponta (E2EE): Sim, arquitetura de conhecimento zero estrita utilizando XChaCha20-Poly1305 e derivação Argon2id. [dito pelo produto, https://standardnotes.com/help/security, consultado em 13/11/2026]
* Preço: Plano gratuito básico; plano Productivity por aproximadamente 90 dólares por ano; plano Professional por 120 dólares por ano (empresa adquirida pelo grupo Proton em abril de 2024). [dito pelo produto, https://standardnotes.com/pricing, consultado em 13/11/2026]
* Perda de senha e recuperação: Não existe recuperação de senha por e-mail nem suporte humano capaz de reverter o acesso. Se a senha for esquecida, os dados cifrados nos servidores são matematicamente irrecuperáveis e são perdidos para sempre, a não ser que exista um backup local prévio. A única opção disponível é resetar a conta, o que apaga todos os dados anteriores do servidor. [li na fonte, https://standardnotes.com/help/forgot-password, consultado em 13/11/2026]
* Licença: AGPL-3.0 tanto para as aplicações cliente quanto para o servidor oficial. [li na fonte, https://github.com/standardnotes/app, consultado em 13/11/2026]

### Joplin
* Criptografia de ponta a ponta (E2EE): Sim, suportado e implementado via chave mestra criptografada do lado do cliente, porém desativado por padrão nas configurações iniciais. [dito pelo produto, https://joplinapp.org/help/apps/e2ee, consultado em 13/11/2026]
* Preço: Joplin Cloud com plano Basic por 1,99 euro por mês; plano Pro por 5,99 euros por mês; plano Teams por 7,99 euros por mês. Autohospedagem totalmente gratuita via contêiner do Joplin Server. [dito pelo produto, https://joplinapp.org/plans, consultado em 13/11/2026]
* Perda de senha e recuperação: A senha da conta do Joplin Cloud pode ser redefinida via e-mail. Contudo, se a senha mestra de criptografia (E2EE) for esquecida, os dados no servidor não podem ser decifrados por ninguém. Caso o usuário possua ao menos um dispositivo com os dados em cache local, pode exportar as notas, revogar a chave antiga, gerar uma nova chave mestra e re-sincronizar. [li na fonte, https://joplinapp.org/help/apps/e2ee, consultado em 13/11/2026]
* Licença: AGPL-3.0 para o Joplin Server; licença MIT para os clientes desktop e mobile. [li na fonte, https://github.com/laurent22/joplin, consultado em 13/11/2026]

### Anytype
* Criptografia de ponta a ponta (E2EE): Sim, arquitetura nativa local-first com criptografia ponta a ponta integral baseada no protocolo Anysync e redes descentralizadas libp2p. [dito pelo produto, https://anytype.io, consultado em 13/11/2026]
* Preço: Gratuito para uso local ilimitado com 100 MB de armazenamento em nós de backup; plano Plus por aproximadamente 4 dólares por mês (1 GB de nuvem); plano Pro por 8 dólares por mês (10 GB); plano Ultra por 16 dólares por mês (100 GB). Autohospedagem de nó de sincronização (`any-sync`) gratuita. [dito pelo produto, https://anytype.io/pricing, consultado em 13/11/2026]
* Perda de senha e recuperação: A autenticação dispensa e-mail e senha convencionais, gerando uma frase mnemônica de recuperação de 12 palavras exclusivamente no dispositivo do usuário. Se as 12 palavras forem perdidas e não houver aparelho previamente conectado, a conta e todos os dados são irrecuperáveis. [li na fonte, https://doc.anytype.io, consultado em 13/11/2026]
* Licença: Any Source Available License 1.0 para os clientes; bibliotecas de protocolo sob licenças permissivas Apache 2.0 e MIT. [li na fonte, https://github.com/anyproto/anytype-ts, consultado em 13/11/2026]

### Logseq
* Criptografia de ponta a ponta (E2EE): Sim, o serviço oficial Logseq Sync adota criptografia E2EE do lado do cliente utilizando o formato criptográfico Age. [dito pelo produto, https://logseq.com, consultado em 13/11/2026]
* Preço: Gratuito para uso local e autohospedagem em diretórios locais; Logseq Sync disponível para patrocinadores e apoiadores a partir de 5 dólares por mês via Open Collective. [dito pelo produto, https://logseq.com, consultado em 13/11/2026]
* Perda de senha e recuperação: Cada grafo remoto exige uma senha de criptografia definida pelo criador. Os servidores não guardam cópia dessa chave. Se esquecida, os dados na nuvem ficam travados, mas os arquivos locais no aparelho original permanecem legíveis por se tratar de estrutura local-first em arquivos de texto ou banco local. [li na fonte, https://discuss.logseq.com, consultado em 13/11/2026]
* Licença: AGPL-3.0 para o ecossistema do cliente e do servidor. [li na fonte, https://github.com/logseq/logseq, consultado em 13/11/2026]

### Bitwarden
* Criptografia de ponta a ponta (E2EE): Sim, sistema de conhecimento zero com criptografia AES-256 CBC ou AES-256 GCM e derivação de chave com PBKDF2 SHA-256 ou Argon2id no dispositivo cliente. [dito pelo produto, https://bitwarden.com/help/security-faqs/, consultado em 13/11/2026]
* Preço: Plano gratuito com senhas ilimitadas em todos os aparelhos; plano Premium individual por 10 dólares ao ano; plano Families por 40 dólares ao ano. Autohospedagem oficial e projeto compatível comunitário (Vaultwarden) totalmente gratuitos. [dito pelo produto, https://bitwarden.com/pricing/, consultado em 13/11/2026]
* Perda de senha e recuperação: A Bitwarden não possui cópia da senha mestra. Em caso de esquecimento, o suporte técnico não pode redefinir o acesso nem descriptografar os dados. A conta precisa ser excluída para recomeço, exceto se o usuário configurou previamente um contato para Acesso de Emergência com permissão de tomada de conta, ou se fizer parte de uma organização corporativa com política de redefinição administrativa ativada. [li na fonte, https://bitwarden.com/help/forgot-master-password/, consultado em 13/11/2026]
* Licença: GPL-3.0 para os clientes (web, extensões de navegadores, desktop e mobile); AGPL-3.0 para o servidor oficial. [li na fonte, https://github.com/bitwarden/server, consultado em 13/11/2026]

### Ente (ente.io)
* Criptografia de ponta a ponta (E2EE): Sim, armazenamento de fotos e autenticação com criptografia de ponta a ponta estrita utilizando XChaCha20-Poly1305 e derivação Argon2id. [dito pelo produto, https://ente.io/architecture/, consultado em 13/11/2026]
* Preço: Plano gratuito com 5 GB de espaço; planos pagos a partir de 50 GB por 2,99 dólares por mês (ou 35,88 dólares ao ano) e 200 GB por 6,99 dólares por mês. Autohospedagem gratuita via código aberto no repositório oficial. [dito pelo produto, https://ente.io/pricing/, consultado em 13/11/2026]
* Perda de senha e recuperação: No momento do registro, o sistema obriga a anotação de uma chave de recuperação com 24 palavras. Se o usuário esquecer a senha, essa chave de 24 palavras permite criar uma nova senha e restaurar a chave mestra. Se perder tanto a senha quanto as 24 palavras e não possuir sessões abertas, a equipe da Ente não tem meio técnico de decifrar o acervo e a recuperação é impossível. [li na fonte, https://ente.io/help/, consultado em 13/11/2026]
* Licença: AGPL-3.0 para todos os componentes (clientes e servidor). [li na fonte, https://github.com/ente-io/ente, consultado em 13/11/2026]

### Proton Drive
* Criptografia de ponta a ponta (E2EE): Sim, proteção de arquivos e metadados com criptografia OpenPGP baseada em curvas elípticas ECC e AES-256 sob o modelo de conhecimento zero. [dito pelo produto, https://proton.me/drive, consultado em 13/11/2026]
* Preço: Plano gratuito com 5 GB compartilhados; plano Drive Plus por 3,99 euros por mês (ou cerca de 48 euros ao ano por 200 GB); plano Proton Unlimited por 9,99 euros por mês (500 GB). Servidor não permite autohospedagem. [dito pelo produto, https://proton.me/drive/pricing, consultado em 13/11/2026]
* Perda de senha e recuperação: O usuário pode redefinir a senha de acesso à conta por e-mail ou SMS alternativo, porém os arquivos do Drive continuam criptografados e bloqueados. Para recuperar a legibilidade dos arquivos antigos, é mandatório fornecer a frase de recuperação de 12 palavras gerada na criação da conta ou um arquivo de chave privada previamente exportado. Sem isso, os arquivos antigos permanecem permanentemente inacessíveis. [li na fonte, https://proton.me/support/reset-password, consultado em 13/11/2026]
* Licença: GPL-3.0 para os clientes (código aberto); o código dos servidores de infraestrutura é fechado e operado com exclusividade pela Proton AG na Suíça. [li na fonte, https://github.com/ProtonMail, consultado em 13/11/2026]

***

## 2. Bibliotecas e Motores Prontos para Sync Local-First Cifrado

### Automerge
* Maturidade: Alta. Motor de CRDT com núcleo reescrito em Rust de alto rendimento e empacotamento para WebAssembly, JavaScript e Swift, amplamente adotado em pesquisas e ferramentas colaborativas de ponta. [terceiro, https://inkandswitch.com, consultado em 13/11/2026]
* Licença: MIT. [li na fonte, https://github.com/automerge/automerge/blob/main/LICENSE, consultado em 13/11/2026]
* Suporte a E2EE: Não possui camada E2EE nativa embutida. O motor mescla operações e estruturas de dados abertas. Para utilizá-lo com E2EE, o aplicativo precisa criptografar os blocos de alterações (changes) ou os pacotes de sincronização antes de trafegar pelo protocolo de rede (como o `automerge-repo`), impedindo que o servidor inspecione o documento. [li na fonte, https://automerge.org/docs, consultado em 13/11/2026]
* Última versão e data: Versão 3.5.0 lançada em 16 de setembro de 2026. [li na fonte, https://github.com/automerge/automerge/releases/tag/v3.5.0, consultado em 13/11/2026]

### Yjs
* Maturidade: Altíssima. É o ecossistema de CRDT mais consolidado e utilizado na indústria de software para colaboração em texto, estruturas ricas e desenho compartilhado. [terceiro, https://github.com/yjs/yjs, consultado em 13/11/2026]
* Licença: MIT. [li na fonte, https://github.com/yjs/yjs/blob/main/LICENSE, consultado em 13/11/2026]
* Suporte a E2EE: A biblioteca central é agnóstica quanto ao transporte. O provedor `y-webrtc` suporta nativamente salas criptografadas com senha; para sincronização através de servidores centrais (como `y-websocket`), as atualizações binárias de estado (updates) precisam ser cifradas pelo cliente antes do despacho com bibliotecas como libsodium. [dito pelo produto, https://docs.yjs.dev, consultado em 13/11/2026]
* Última versão e data: Série estável v13.6.33 mantida com correções em 2024 a 2026; pré-lançamento v14.0.0-rc.29 publicado em outubro de 2026. [li na fonte, https://github.com/yjs/yjs/releases, consultado em 13/11/2026]

### PowerSync
* Maturidade: Alta. Especializado na replicação em tempo real entre SQLite no cliente móvel (Flutter, React Native, Swift, Kotlin) e bancos relacionais em nuvem (como PostgreSQL). [dito pelo produto, https://powersync.com, consultado em 13/11/2026]
* Licença: SDKs clientes distribuídos sob licença Apache 2.0; serviço de backend PowerSync Service Open Edition sob licença de fonte disponível Functional Source License (FSL-1.1-ALv2). [li na fonte, https://github.com/powersync-ja/powersync-service/blob/master/LICENSE.md, consultado em 13/11/2026]
* Suporte a E2EE: O motor sincroniza tabelas e linhas relacionais avaliando regras de filtragem no servidor. Não suporta E2EE de forma transparente para dados relacionais consultáveis; suporta apenas criptografia no cliente no nível de colunas ou registros específicos (Field-Level Encryption), onde os campos são guardados como textos cifrados opacos para o servidor. [dito pelo produto, https://docs.powersync.com, consultado em 13/11/2026]
* Última versão e data: PowerSync Service versão 1.28.1 lançada em novembro de 2026. [li na fonte, https://github.com/powersync-ja/powersync-service/releases/tag/v1.28.1, consultado em 13/11/2026]

### ElectricSQL
* Maturidade: Média para Alta. Plataforma de replicação reativa que sincroniza fatias parciais de dados (Shapes) a partir do Postgres para instâncias locais de SQLite. [dito pelo produto, https://electric-sql.com, consultado em 13/11/2026]
* Licença: Apache 2.0. [li na fonte, https://github.com/electric-sql/electric/blob/main/LICENSE, consultado em 13/11/2026]
* Suporte a E2EE: Não possui suporte nativo a E2EE para dados estruturados, pois a infraestrutura do servidor precisa inspecionar valores de colunas para resolver permissões e particionamento dos Shapes. Para ter E2EE, os registros devem ser tratados como objetos binários criptografados pelo cliente antes da gravação no banco. [dito pelo produto, https://electric-sql.com/docs, consultado em 13/11/2026]
* Última versão e data: Pacotes `@electric-sql/client` na série v1.5.x com versões publicadas ativamente em setembro e outubro de 2026. [li na fonte, https://github.com/electric-sql/electric/releases, consultado em 13/11/2026]

### CR-SQLite
* Maturidade: Baixa a Média. Extensão C desenvolvida pelo projeto vlcn.io que transforma tabelas comuns do SQLite em estruturas com suporte a CRDT no nível de colunas. [terceiro, https://github.com/vlcn-io/cr-sqlite, consultado em 13/11/2026]
* Licença: MIT e Apache 2.0. [li na fonte, https://github.com/vlcn-io/cr-sqlite/blob/main/LICENSE, consultado em 13/11/2026]
* Suporte a E2EE: Não possui mecanismo próprio de cifragem. Se as colunas armazenarem texto cifrado, a capacidade de mesclagem fina de texto em conflito é perdida, restando apenas a resolução de concorrência por última escrita (Last-Write-Wins) no nível do registro cifrado. [li na fonte, https://vlcn.io/docs, consultado em 13/11/2026]
* Última versão e data: Versão 0.16.3 lançada em 17 de janeiro de 2024. Não foram registrados novos lançamentos de versões maiores em 2025 ou 2026. [li na fonte, https://github.com/vlcn-io/cr-sqlite/releases/tag/v0.16.3, consultado em 13/11/2026]

### libsodium
* Maturidade: Máxima. Biblioteca criptográfica auditada, de altíssima velocidade e adotada globalmente como padrão em sistemas seguros. [terceiro, https://doc.libsodium.org, consultado em 13/11/2026]
* Licença: ISC License. [li na fonte, https://github.com/jedisct1/libsodium/blob/master/LICENSE, consultado em 13/11/2026]
* Suporte a E2EE: É uma biblioteca de primitivas criptográficas puras, e não um motor de sincronização. Fornece os blocos de construção exatos para viabilizar E2EE em qualquer transporte: criptografia autenticada simétrica (como XChaCha20-Poly1305 via `crypto_secretbox`), criptografia assimétrica de chaves públicas (Curve25519 via `crypto_box`) e derivação de senhas com resistência a hardware dedicado (Argon2id). [li na fonte, https://doc.libsodium.org, consultado em 13/11/2026]
* Última versão e data: Versão 1.0.22 (identificada como `1.0.22-RELEASE`) lançada em 10 de abril de 2026. [li na fonte, https://github.com/jedisct1/libsodium/releases/tag/1.0.22-RELEASE, consultado em 13/11/2026]

### Signal Protocol (libsignal)
* Maturidade: Máxima. Protocolo de referência para mensagens seguras ponto a ponto com sigilo progressivo (Forward Secrecy) através do algoritmo Double Ratchet. [terceiro, https://signal.org/docs/, consultado em 13/11/2026]
* Licença: AGPL-3.0. [li na fonte, https://github.com/signalapp/libsignal/blob/main/LICENSE, consultado em 13/11/2026]
* Suporte a E2EE: Projetado especificamente para comunicações seguras de ponta a ponta. Pode ser adaptado para sincronizar estados entre dispositivos do mesmo usuário através de canais assíncronos cifrados, porém a arquitetura foi desenhada para fluxos de mensageria linear, exigindo grande esforço de desenvolvimento para gerenciar sincronização de arquivos e bases de dados complexas. [li na fonte, https://github.com/signalapp/libsignal, consultado em 13/11/2026]
* Última versão e data: Versão 0.106.1 lançada em 28 de outubro de 2026. [li na fonte, https://github.com/signalapp/libsignal/releases/tag/v0.106.1, consultado em 13/11/2026]

***

## 3. Custo de Cada Caminho: Arquitetura Sem E2EE versus Com E2EE

| Aspecto Avaliado | Caminho Sem E2EE (Criptografia no Servidor / Repouso) | Caminho Com E2EE (Conhecimento Zero no Servidor) |
| :--- | :--- | :--- |
| **Complexidade de Implementação** | Baixa a Média. Motores convencionais de sincronização relacional (PowerSync, ElectricSQL) ou bancos SQLite com réplica direta no servidor funcionam sem modificações. O servidor consegue processar consultas e concorrências de forma tradicional. | Alta. Exige criar um protocolo de troca e derivação de chaves criptográficas no cliente (usando libsodium), empacotamento de dados cifrados em envelopes opacos e sincronização de CRDTs ou snapshots sem permitir que o servidor veja o conteúdo. |
| **O que se perde Sem E2EE** | Perde-se a blindagem de privacidade contra invasões e ordens judiciais. O operador do servidor tem acesso ao conteúdo dos documentos civis, notas e certidões dos usuários, assumindo responsabilidade legal direta em caso de vazamento. | O usuário não perde privacidade; os dados permanecem matematicamente protegidos mesmo que o servidor ou o banco de dados sejam integralmente comprometidos. |
| **O que se ganha Sem E2EE** | 1. Busca textual no servidor (Full-Text Search indexada remotamente).<br>2. Recuperação de conta tradicional via e-mail ou SMS.<br>3. Facilidade para construir clientes web leves.<br>4. Processamento de documentos por inteligência artificial ou OCR no servidor. | Máxima segurança e tranquilidade institucional para quem opera o servidor, pois a base de dados em repouso contém apenas lixo criptográfico sem as chaves dos usuários. |
| **O que se perde Com E2EE** | Não se perde a busca no servidor nem a recuperação facilitada. | 1. **Busca no servidor:** Impossível indexar texto no servidor. Toda pesquisa precisa ser executada localmente no dispositivo móvel do usuário.<br>2. **Recuperação de conta:** Não existe botão "Esqueci minha senha" que restaure os dados. O usuário precisa guardar uma frase de recuperação (12 ou 24 palavras); se esquecer a senha e perder a frase, os dados são destruídos.<br>3. **Clientes Web:** Criar uma versão web exige baixar a biblioteca criptográfica no navegador e processar toda a decifragem em JavaScript ou WebAssembly na máquina do usuário.<br>4. **Complexidade de mesclagem:** O servidor não consegue resolver conflitos internos em documentos de texto; a sincronização opera por blocos inteiros ou exige arquiteturas CRDT com envelopes cifrados. |

***

## 4. Impacto da LGPD (Lei nº 13.709/2018) para o Operador do Servidor

A escolha entre sincronização com E2EE ou sem E2EE altera radicalmente o enquadramento jurídico e o passivo de responsabilidade do operador do serviço de sincronização sob a legislação brasileira.

### 1. Papel dos Agentes de Tratamento: Controlador versus Operador
* **Norma:** Artigo 5º, incisos VI e VII da LGPD.
* **Se o servidor VÊ o conteúdo (Sem E2EE):** Ao hospedar e indexar documentos pessoais em texto claro, o operador do serviço de sincronização atua como operador e pode ser equiparado a co-controlador caso processe metadados para fins próprios. Ele mantém posse de dados civis identificados (como RG, CPF, comprovantes de residência e contratos).
* **Se o servidor NÃO VÊ o conteúdo (Com E2EE):** O operador do servidor comercial atua unicamente como prestador de infraestrutura técnica e conduto cego de dados criptografados. Ele não possui acesso a chaves de decifragem nem realiza tratamento sobre o conteúdo dos documentos. Perante a legislação, o controlador exclusivo das decisões sobre aqueles documentos pessoais é o próprio usuário do aplicativo.

### 2. Dados Pessoais Sensíveis
* **Norma:** Artigo 5º, inciso II e Artigo 11 da LGPD.
* **Se o servidor VÊ o conteúdo (Sem E2EE):** Aplicativos voltados para a vida adulta guardam rotineiramente dados de saúde (laudos médicos, prescrições de remédios de pais idosos, histórico de vacinas) e dados biométricos. Sob o Artigo 11 da LGPD, o tratamento de dados pessoais sensíveis exige consentimento específico e destacado ou enquadramento em hipóteses legais estritas. Em caso de infração, as multas e sanções administrativas da ANPD são agravadas pelo dano potencial aos direitos fundamentais.
* **Se o servidor NÃO VÊ o conteúdo (Com E2EE):** O servidor armazena apenas sequências de bytes cifrados (blobs). O operador não tem acesso aos dados sensíveis e não tem capacidade técnica de categorizá-los ou lê-los, afastando o risco de responsabilização por tratamento indevido de dados sensíveis na camada de infraestrutura.

### 3. Incidentes de Segurança e Dever de Comunicação
* **Norma:** Artigo 46 e Artigo 48 da LGPD; Resolução CD/ANPD nº 15/2024 (Regulamento de Comunicação de Incidentes de Segurança).
* **Se o servidor VÊ o conteúdo (Sem E2EE):** Se a infraestrutura for invadida e os dados vazarem, o incidente acarreta risco e dano relevante direto aos titulares. O operador é obrigado a notificar a ANPD e todos os usuários afetados no prazo estipulado pela Resolução nº 15/2024 (em regra, 3 dias úteis), ficando exposto a processos coletivos e sanções do Artigo 52 da LGPD (multas de até 2% do faturamento ou 50 milhões de reais por infração).
* **Se o servidor NÃO VÊ o conteúdo (Com E2EE):** O Artigo 46 exige medidas técnicas eficazes para proteção de dados, destacando expressamente a criptografia. Na ocorrência de uma invasão ou vazamento do banco de dados remoto, os invasores obtêm unicamente registros cifrados sem acesso às chaves privadas. Conforme a Resolução CD/ANPD nº 15/2024 e o Artigo 48, § 1º, inciso I da LGPD, o uso de criptografia robusta onde as chaves não foram comprometidas neutraliza o risco de dano relevante ao titular, podendo desobrigar a comunicação pública e afastando sanções punitivas.

### 4. Cumprimento de Ordens Judiciais e Marco Civil da Internet
* **Norma:** Lei nº 12.965/2014 (Marco Civil da Internet), Artigo 10 e Artigo 11; Código de Processo Penal.
* **Se o servidor VÊ o conteúdo (Sem E2EE):** Diante de ordem judicial brasileira, o operador é obrigado a fornecer cópia inteligível de todos os documentos arquivados do usuário.
* **Se o servidor NÃO VÊ o conteúdo (Com E2EE):** O operador cumpre a ordem judicial entregando registros de conexão (endereços IP, horários e portas) e os arquivos exatamente como estão no servidor: criptografados. Como a chave reside unicamente no dispositivo do cliente, o operador não pode ser forçado a quebrar matematicamente o algoritmo sob alegação de impossibilidade técnica material.

***

## 5. Não Verificado

Nesta seção estão listados elementos técnicos, métricas comerciais ou dados de fontes secundárias que não puderam ser validados diretamente em código-fonte ou documentação primária na data da pesquisa:

1. **Número total de assinantes pagantes do Obsidian Sync e Joplin Cloud:** Não foram encontrados relatórios contábeis abertos com a quantidade exata de usuários pagantes ativos de cada plataforma. [não verifiquei, dado financeiro privado]
2. **Implementação de homomorphic encryption ou CRDTs cifrados comerciais:** Não achei nenhuma biblioteca de produção de código aberto voltada para dispositivos móveis que execute mesclagem matemática direta de CRDTs em texto cifrado sem decifrar no cliente. [não achei]
3. **Custo operacional exato por usuário de servidores autohospedados:** Varia amplamente de acordo com a escolha de provedores de computação em nuvem (como Hetzner, AWS ou servidores caseiros), não havendo métrica universal verificada. [não verifiquei]

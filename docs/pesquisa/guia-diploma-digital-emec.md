# Guia: diploma digital e validação de curso superior (e-MEC), 05/10/2026

**Aviso importante sobre o método desta pesquisa:** o ambiente onde esta pesquisa foi feita bloqueia por política de rede o acesso a `gov.br`, `mec.gov.br`, `emec.mec.gov.br`, `in.gov.br` e também a outros domínios de terceiros (ex.: `semesp.org.br`, blogs, `archive.org`, até `wikipedia.org`). Não consegui abrir nenhuma página diretamente, nem a oficial nem a de terceiros — todas as tentativas de leitura de página (WebFetch e `curl`) voltaram `EGRESS_BLOCKED`. Por isso **nenhum fato abaixo é `[li na fonte]`**. Tudo vem de resultados de busca (trechos indexados, não a página aberta), rotulado `[terceiro]`. **Antes de este conteúdo entrar como guia do app** (regra do `AGENTS.md`: "guia sem fonte não entra"), alguém com acesso de rede liberado precisa abrir as páginas oficiais listadas em "Fontes" e confirmar cada data e cada regra. Consulta feita em 05/10/2026.

## O que é o diploma digital

- Diploma digital é o diploma (ou, na pós-graduação stricto sensu e na residência em saúde, o certificado de conclusão) que existe, é emitido e fica guardado inteiramente em meio digital. Tem dois arquivos: a **RVDD** (Representação Visual do Diploma Digital, um PDF) e um **XML** assinado digitalmente. A validade jurídica vem da assinatura com certificado digital no padrão **ICP-Brasil** e de **carimbo do tempo**, no formato XML/XAdES. `[terceiro]` — não achei a página oficial (bloqueada) para ler a definição exata; resumo de busca.
- A regra está na **Portaria MEC nº 70, de 24 de janeiro de 2025**, que altera a Portaria MEC nº 554, de 11 de março de 2019 (a portaria original do diploma digital, de 2019, hoje alterada pela de 2025). `[terceiro]`, não achei o texto oficial em `in.gov.br` (bloqueado) — recomendo confirmar o número e a data direto no Diário Oficial da União antes de publicar.

## Desde quando é obrigatório

| Nível | Obrigatório desde | Tipo de prazo |
|---|---|---|
| Graduação (diploma digital) | 1º de julho de 2025 | **Regulamento** (Portaria MEC, norma infralegal) |
| Pós-graduação stricto sensu (mestrado e doutorado) e residência em saúde (certificado de conclusão digital) | 2 de janeiro de 2026 | **Regulamento** (mesma Portaria MEC nº 70/2025) |

- Essas duas datas apareceram de forma consistente em várias fontes de terceiros (sites de instituições de ensino, consultorias educacionais, imprensa) que citam a Portaria MEC nº 70/2025. `[terceiro]` — **não confirmei abrindo o texto oficial**, porque `in.gov.br` e `gov.br` estão bloqueados neste ambiente. O arquivo `hub-vida-adulta-mapa.md` deste repositório já citava "1/7/2025" para o superior; esta pesquisa não conseguiu confirmar a data direto na fonte oficial como foi pedido, só achou o mesmo número repetido por terceiros. **Tratar como não confirmado até alguém abrir a Portaria no Diário Oficial.**
- Prazo é de obrigação pra **instituição emitir** no formato digital a partir dessas datas — não é prazo que recai sobre a pessoa formada.

## Como a pessoa acessa o diploma digital dela

- O acesso é pela própria instituição de ensino, não por um portal único do MEC. Depois da colação de grau, a instituição libera um ambiente virtual (geralmente o portal do aluno) onde a pessoa baixa os dois arquivos: a RVDD (PDF) e o XML. `[terceiro]`
- Existe um verificador do MEC para checar se o arquivo XML está no padrão exigido: `verificadordiplomadigital.mec.gov.br/diploma` (achei o endereço num resultado de busca; não abri a página — `[não verifiquei]` se está ativa e o que exatamente ela mostra).
- A verificação de quem recebe o diploma (ex.: empregador) normalmente é feita lendo o QR Code ou o código de validação que vem na RVDD ou no XML, apontando para o site da própria instituição. `[terceiro]`

## Diploma em papel emitido antes da obrigatoriedade: ainda vale?

- Segundo fontes de terceiros, **sim, continua válido**: diploma em papel emitido antes de 1º/7/2025 não perde validade e não precisa ser trocado ou "digitalizado" em nenhum sistema oficial. A obrigação de emitir em formato digital vale só para quem colar grau a partir da data de corte. `[terceiro]`
- Se a pessoa quiser mesmo assim migrar o diploma antigo para o formato digital, teria que pedir diretamente à instituição que emitiu — não é um trâmite que a pessoa faz sozinha num sistema do MEC. `[terceiro]`, não achei a regra exata desse pedido (se existe, se tem custo, se toda instituição aceita) — `[não verifiquei]`.
- **Tipo de prazo:** sem prazo. Não há data limite para a pessoa "regularizar" ou trocar diploma de papel.

## Como consultar no e-MEC se um curso ou instituição é reconhecido pelo MEC

Pedido comum de quem vai validar diploma de terceiro (ex.: RH checando currículo). O sistema é o **e-MEC**, endereço `emec.mec.gov.br` (não abri a página, bloqueada; endereço confirmado em múltiplos resultados de busca). `[terceiro]`

Passo a passo encontrado em fontes de terceiros (não confirmado abrindo o site):

1. Acessar `emec.mec.gov.br`.
2. Escolher "Consulta Avançada".
3. Em "Buscar por", escolher **Instituição de Ensino Superior** ou **Curso de Graduação**.
4. Pra instituição: preencher nome, sigla ou código; informar UF e município; em "situação" marcar "Ativa"; preencher o código de verificação (captcha) e pesquisar.
5. O resultado traz a instituição e, abrindo o detalhe, o **ato autorizativo** (autorização, reconhecimento ou renovação de reconhecimento do curso) e indicadores de qualidade do MEC: **IGC** (Índice Geral de Cursos, da instituição) e **CI** (Conceito Institucional). Nota 1 ou 2 é considerada abaixo do padrão; 3 é padrão básico; 4 ou 5 é boa ou excelente. `[terceiro]`

O e-MEC é descrito como um cadastro público: qualquer pessoa pode consultar, sem precisar de login. `[terceiro]`

## Reconhecimento de diploma estrangeiro no Brasil (resumo, não é o foco deste guia)

- Base legal citada por terceiros: **art. 48, §2º da Lei nº 9.394/1996 (LDB)** — diploma de graduação expedido por universidade estrangeira só tem validade nacional depois de **revalidado por universidade pública brasileira** que tenha curso reconhecido de mesmo nível e área ou equivalente (respeitando acordo internacional de reciprocidade, quando houver). Tipo de prazo: **legal** (está na lei). `[terceiro]` — não abri o texto da LDB pra confirmar a redação exata; recomendo conferir em `planalto.gov.br` (bloqueado neste ambiente).
- Regulamentação: **Resolução CNE/CES nº 1/2022** e, mais recente, **Resolução CNE/CES nº 2/2024** (19/12/2024), que teria consolidado as normas de revalidação de graduação e reconhecimento de pós-graduação stricto sensu estrangeira. Tipo de prazo: **regulamento**. `[terceiro]`, não confirmado na fonte.
- Desde 2023 o processo passou a ser centralizado numa plataforma do MEC, a **Plataforma Carolina Bori** (`carolinabori.mec.gov.br`): a pessoa se cadastra, escolhe a universidade que revalida ou reconhece o diploma na área equivalente, sobe os documentos pedidos e acompanha o pedido ali. `[terceiro]`
- Pós-graduação **lato sensu** (especialização) estrangeira: segundo um resultado de busca, a LDB não trata disso e o CNE não teria norma específica — `[não verifiquei]`, merece confirmação separada se o app for cobrir esse caso.
- Este resumo é só uma porta de entrada. Processo detalhado (documentos exigidos, prazo de análise, custo) não foi pesquisado a fundo aqui porque não é o foco deste guia.

## Fontes (nenhuma foi aberta e lida diretamente; ver aviso no topo)

- `gov.br/mec` — FAQ "Diploma Digital": `https://www.gov.br/mec/pt-br/acesso-a-informacao/perguntas-frequentes/diploma-digital` — bloqueada, não lida.
- `gov.br/mec` — Cadastro Nacional de Cursos e IES: `https://www.gov.br/mec/pt-br/politica-regulacao-supervisao-educacao-superior/cadastro-nacional-de-cursos-e-ies` — bloqueada, não lida.
- e-MEC: `https://emec.mec.gov.br` — bloqueada, não lida.
- Verificador de Diploma Digital: `https://verificadordiplomadigital.mec.gov.br/diploma` — bloqueada, não lida.
- Plataforma Carolina Bori: `https://carolinabori.mec.gov.br/` — bloqueada, não lida.
- Portaria MEC nº 70/2025, cópia de terceiro: `https://anec.org.br/wp-content/uploads/2025/01/PORTARIA-MEC-No-70-DE-24-DE-JANEIRO-DE-2025.pdf` — bloqueada, não lida; achada só no resultado de busca.
- Diário Oficial da União (`in.gov.br`) — bloqueado, não tentei texto específico.
- Planalto (LDB, Lei nº 9.394/1996) — bloqueado, não lido.
- Data da consulta (via busca, não via leitura de página): 05/10/2026.

## Não verificado

- A data exata da obrigatoriedade (1º/7/2025 pra graduação, 2/1/2026 pra pós-graduação stricto sensu e residência em saúde) não foi confirmada abrindo a Portaria MEC nº 70/2025 nem o Diário Oficial — só por repetição em fontes de terceiros. Confirmar antes de usar no app.
- Se existe ou não um trâmite oficial e sistemático pra quem tem diploma de papel pedir a "conversão" pro formato digital hoje, e se toda instituição aceita esse pedido.
- Se o verificador `verificadordiplomadigital.mec.gov.br` está ativo e o que exatamente ele mostra pra quem não é a instituição.
- Processo completo de revalidação/reconhecimento de diploma estrangeiro: documentos exigidos, prazo de análise, custo, o que muda entre revalidação de graduação e reconhecimento de pós-graduação.
- Situação de diploma estrangeiro de pós-graduação lato sensu (especialização): se há ou não norma do CNE.
- Toda a navegação em `emec.mec.gov.br` (passo a passo, nomes exatos dos campos e filtros) vem de blogs de terceiros, não da página do sistema.
- Este arquivo não pode virar guia publicado do app enquanto nenhum fato estiver `[li na fonte]` — é pesquisa de rascunho, não guia pronto.

## Próximo passo

Reabrir esta pesquisa numa sessão com acesso de rede liberado a `gov.br` (e, se possível, `in.gov.br` e `planalto.gov.br`), abrir cada página listada em "Fontes", confirmar cada data e cada regra, e então trocar os rótulos `[terceiro]` por `[li na fonte]` onde a leitura direta confirmar o conteúdo. Só depois disso o guia pode entrar como guia do app, conforme a regra do `AGENTS.md`.

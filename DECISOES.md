# Decisões

Ordem cronológica. Cada decisão é da autora, salvo indicação. Detalhe e contexto em `docs/pesquisa/hub-vida-adulta-mapa.md`.

## 03/10/2026
- O app é "pra tocar agora", em nível de produto; **sem código até a autora pedir claramente**.
- Modelo: grátis e aberto, dados locais por padrão, doação como apoio.

## 04/10/2026
- A casca do app é a linha do tempo do ano; família e vacinas como herói da v1 (proposta, ainda não aprovada).

## 05/10/2026
- **Largura fechada em 17 áreas.** Nenhuma área nova antes de a v1 existir.
- **Motor de guias por evento de vida** é o coração do app: a pessoa marca o evento e o app separa documentos que ela tem, o que falta e os passos com prazo.
- **Dossiê por situação** (alugar, financiar, matricular, admissão etc.) com marca d'água por destinatário, aviso de documento velho e lista que aprende com a comunidade.
- **Ficha de emergência** na tela de bloqueio: opt-in, campo a campo, com prévia e retirada em um toque; dado de saúde é sensível; nunca vai pra nuvem.
- **O app nunca guarda senha.** Parceria e integração com gerenciador externo, sem ganho do projeto.
- **Não vira controle financeiro.** Bancos e investimentos só como overview de onde estão as coisas; previdência e consórcio entram como contrato.
- **Sem afiliado e sem ganho com indicação.** Nunca empurrar compra. Seguro de vida e plano funerário: só registro, nunca sugestão de contratar.
- **Caminho oficial em cada ficha:** nome do app ou órgão, link e data de conferência.
- **Grafo como modelo de dados** (pessoa, item, documento, contrato, evento, regra, órgão oficial); visão de grafo para o usuário.
- **Central de pendências e datas** é a tela principal.
- **Frente digital:** inventário de setup, registro de backup que só aponta, checklist de segurança por dispositivo, herança digital, chaves de licença cifradas, contas de redes sociais. A seção Aprender (boas práticas, posts no site) fica no radar, fora da v0.1.
- **Redutores de atrito na v1:** leitura de QR, boleto, Pix e XML de nota; OCR com tela de confirmação. Extração de contrato por modelo local fica fora da v1. Avisos pelo mundo curados pra Pará e São Paulo; recall fora. Ficha de pai e mãe na v1.
- **Radar de futuro distante:** só gerenciador de senha, notas e controle financeiro.
- **Pesquisa antes de opinar.** Opinião de mercado ou regra legal sem pesquisa a fundo é palpite e não entra.
- **O GitHub é a fonte da verdade do projeto.** O Br[AI]n guarda pesquisa e decisões como arquivo. Repositório privado até haver revisão de dado pessoal.
- **Nome provisório, na época:** "App Vida Adulta". Fechado em 05/10, ver "Confirmado em sessão de 05/10/2026" abaixo: o nome oficial é **Acervo**.

## Confirmado em sessão de 05/10/2026
- **Estados do primeiro pacote de regras: Pará e São Paulo.** Fechado, não é mais decisão aberta.
- **Licença do código: GPL-3.0.** Motivo dela: medo real de alguém pegar o código, fechar e cobrar sem avisar. GPL-3.0 obriga quem distribuir versão modificada a manter aberto também. Licença dos dados de regras fica separada, ainda não decidida.
- **Nome oficial: Acervo.** Percurso: nomes ligados aos traços dela (descartado, foco só no app), cuidado/proteção ("Zelo", já é nome de 4 apps BR), expressão do dia a dia ("Pingos", "Trinques"), verbo em 1ª pessoa estilo Nubank/Creditas/QuintoAndar ("Avisei", "Reuni", "Compilei") até ela apontar que o foco real é centralizar, não avisar. "Acervo" (coleção organizada de documentos importantes) foi o nome que bateu. Concorrente achado na pesquisa, "Guarda Digital", tem foco em sucessão e cofre de senha, eixo diferente do Acervo (vida em curso, não pós-morte). Pasta no Br[AI]n já renomeada e movida pra raiz do Drive por ela; falta só o repositório no GitHub.
- **Recorte da v0.1 aprovado**, com a família como herói e os três guias iniciais.
- **Princípio "Guardar não basta" virou preferência, não regra fixa.** Guardar simples, só pra não perder, também é válido quando é só isso que a pessoa precisa; não precisa virar feature mais complexa. Transformar em saída útil continua sendo o padrão, sempre que der.

## Confirmado em sessão de 05/10/2026, parte 2
- **9 guias de evento de vida pesquisados em rascunho**, pedido dela: perda de documento/golpe, mudança de endereço, aposentadoria, renda de autônomo, cancelamento de serviço, marca e sociedade, diploma digital/e-MEC, pré-natal, pensão por morte/inventário. Todos em `docs/pesquisa/guia-*.md`.
- **Bloqueio de rede achado nesta sessão: gov.br inteiro (e boa parte de outros domínios) ficou inacessível** pro proxy do ambiente, em todos os 9 agentes de pesquisa. Nenhum fato dos 9 guias é `[li na fonte]`, tudo ficou `[terceiro]` (via busca) ou `[não verifiquei]`. **Nenhum dos 9 está pronto pra virar regra do app**, pela própria regra do `AGENTS.md` (guia sem fonte lida não entra). Precisa de sessão sem esse bloqueio pra reabrir cada fonte oficial e confirmar.

## Decisões abertas
1. Licença dos dados de regras (separada da licença do código). **Pendência pro futuro**, ela não quis decidir em 05/10 sem entender direito; retomar com calma, talvez com exemplo mais concreto.
2. Confirmar se "notas" no radar distante é gerenciador de notas. Baixa prioridade, fica no radar de qualquer jeito.
3. Renomear o repositório GitHub (`app-vida-adulta` → `acervo`?); sem ferramenta aqui pra fazer sozinho, ela faz em Settings do repositório.
4. **Confirmar os 9 guias em fonte oficial**, numa sessão sem o bloqueio de rede a gov.br.

# Segurança

O Acervo guarda papelada da vida de alguém no próprio aparelho, e o sync entre aparelhos leva só dado cifrado de ponta a ponta. Falha de segurança aqui é assunto sério, e o aviso é bem-vindo.

## Como avisar

**Não abra issue pública** pra falha de segurança.

Escreva pra **contato@lavinialencar.com.br** com o assunto "Segurança Acervo" e conte:
1. o que encontrou e em qual parte (app, site ou servidor do sync);
2. como reproduzir, passo a passo;
3. o impacto que você enxerga (que dado fica exposto, pra quem).

Mande só o necessário pra mostrar a falha. Não baixe, não guarde e não altere dado de ninguém.

## O que acontece depois

1. Resposta confirmando o recebimento em até **5 dias úteis**.
2. Correção priorizada pelo impacto. Você recebe notícia do andamento.
3. Depois da correção publicada, a falha pode ser descrita em público. Se quiser, o seu nome entra no agradecimento.

## O que entra

1. **App** (`app/`): vazamento de dado guardado no aparelho, backup ou exportação expondo mais do que deveria.
2. **Servidor do sync** (`sync-server/`): qualquer forma de ler conteúdo, de acessar a casa de outra pessoa ou de burlar o pareamento.
3. **Site** (`site/`): o formulário da lista de espera e as funções em `site/functions/`.

## O que não entra

1. Falha em serviço de terceiro (Cloudflare, lojas de app, GitHub): avise direto a quem mantém.
2. Erro de prazo ou de conteúdo num guia: isso é issue pública, pelo modelo "Erro em guia".

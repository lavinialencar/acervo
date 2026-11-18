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
- **Nome provisório:** "App Vida Adulta", pendente. O nome da pasta no Br[AI]n e o do repositório mudam quando a autora escolher o nome definitivo, a partir dos traços e valores dela, não de variação do nome.

## 10/11/2026
- **Recorte da v0.1 aprovado como estava** (família como herói; guias filho, sinistro e multa; leitores de QR, boleto e Pix; avisos pra Pará e São Paulo; ficha de emergência).
- **Nome definitivo: Acervo.** Deixa de ser "App Vida Adulta". README atualizado; a pasta de origem no Br[AI]n já se chamava `acervo.md`, sem precisar renomear.
- **Estados do primeiro pacote de avisos: Pará e São Paulo**, confirmado.
- **Item "notas" removido do radar de futuro distante.** O radar de futuro distante fica só com gerenciador de senha (parceria) e controle financeiro; ver `docs/pesquisa/hub-vida-adulta-radar.md`.

## 12/11/2026
- **Licença do código revista: GPL-3.0 pro app local (sem CLA) e AGPL-3.0 pro servidor de sync.** A CLA de 10/11 foi descartada: ela só valeria se a autora quisesse vender uma versão fechada, e o modelo real é cobrar pelo serviço de sync hospedado, não pelo código. AGPL no servidor trava quem quisesse rodar uma cópia do servidor de sync sem devolver as melhorias à comunidade (mesmo motivo de Nextcloud e Mastodon).
- **Modelo de monetização muda: entra assinatura paga de sincronização entre aparelhos**, além da doação. Revisa a decisão de 03/10 ("sem venda"); o app em si continua grátis e aberto, só o serviço de sync hospedado é pago. Autohospedar o servidor de sync continua possível e grátis, por ser AGPL.
- **Ficha de emergência e dado de saúde nunca entram no sync.** Ficam sempre só locais, confirmando o princípio 2 do README e a decisão de 05/10 sobre a ficha de emergência. Só o resto do acervo sincroniza.

## Decisões abertas
1. Licença dos dados de regras (guias de evento, prazos, fontes oficiais): GPL-3.0 do código, CC-BY-SA, ou outra. Pendente por decisão da autora em 10/11/2026.
2. Se o sync (fora da ficha de emergência e saúde) vai ser cifrado de ponta a ponta ou não. Levantado em 12/11/2026, ainda sem decisão.

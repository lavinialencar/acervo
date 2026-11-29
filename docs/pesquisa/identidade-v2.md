# Pesquisa de identidade, V2 (29/11/2026)

Pesquisa feita na sessão de identidade de 29/11/2026, por agentes que abriram as páginas citadas; o que não abriu está marcado "não conferido". A citação principal do GOV.UK (assunto sensível pede estilo mais contido) foi conferida direto na página oficial: https://brand.design-system.service.gov.uk/introduction. Decisões que saíram daqui em `DESIGN.md` (V2) e `DECISOES.md` (29/11/2026, parte 14).


## Parte 1: marcas de momento sensível (GOV.UK, gov.br, Farewill, Empathy, Monzo, Nubank, apps de saúde)

Data da pesquisa: 29/11/2026. Só leitura na web. Convenção: "(CSS do site)" significa hex lido direto do CSS publicado em 29/11/2026, não de guia de marca (vale como o que a marca usa hoje, não como regra declarada). "Não conferido" significa que não consegui ler na fonte.

Páginas que falharam: Design Week sobre Farewill (403), gov.br/ds/* (o site é renderizado por JS, só veio o título; usei os tokens do pacote npm), repositório GitHub/GitLab do govbr-ds (404 ou não aberto), joincake.com (redireciona para altogetherfuneral.com, Cake foi adquirida em set/2024, não li o site novo), Atticus e Lantern (não abri nada oficial), guia de tom do Monzo sobre "vulnerável" (existe só como trecho dentro do guia geral, ver abaixo), guias de marca de Flo e Ada (não existem públicos que eu tenha achado).

---

### 1. GOV.UK

**Fontes:** [Design principles](https://www.gov.uk/guidance/government-design-principles), [A-Z style guide](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/), [Step by step navigation](https://design-system.service.gov.uk/patterns/step-by-step-navigation/), [When someone dies](https://www.gov.uk/when-someone-dies), [Brand intro](https://brand.design-system.service.gov.uk/introduction), [Brand guidelines (resumo)](https://www.gov.uk/government/publications/govuk-brand-guidelines), [Changes to GOV.UK (2025)](https://www.gov.uk/guidance/changes-to-govuk), [DWP: designing content for people dealing with a death](https://dwpdigital.blog.gov.uk/2020/02/06/designing-content-for-people-dealing-with-a-death/), [Content Design London](https://www.contentdesign.london/blog/designing-for-death-and-bereavement).

**Paleta (hex real, [brand web palette](https://brand.design-system.service.gov.uk/colour/web)):**
- Azul primário #1D70B8 (marca). Tints: #5694CA, #8EB8DC, #D2E2F1, #F4F8FB. Shades: #1A65A6, #16548A, #0F385C.
- Preto #0B0C0C, texto secundário #484949, borda #CECECE, fundo da página #FFFFFF, fundo de superfície #F4F8FB.
- Link #1A65A6, link visitado #54319F, foco amarelo #FFDD00, erro #CA3535, sucesso #0F7A52.
- Outras primárias: verde #0F7A52, teal #158187, roxo #54319F, magenta #CA357C, laranja #F47738, marrom #99704A. Acento teal #00FFE0.
- A página de cor da marca diz que o acento é para uso esparso e que "o sentido nunca é transmitido só pela cor" ([colour](https://brand.design-system.service.gov.uk/colour)).

**Tipografia:** GDS Transport ([typography](https://brand.design-system.service.gov.uk/typography)). Fallback: não conferido (a página promete alternativas mas não as nomeia). Histórico "New Transport" vem do resumo de busca, não li a fonte primária.

**Marca 2025:** coroa Tudor mantida (desde 2024), ponto entre GOV e UK passa a azul-claro sobre azul ([Changes to GOV.UK](https://www.gov.uk/guidance/changes-to-govuk)). O ponto é um "dispositivo gráfico" que fica vertical e centralizado na wordmark e vira "guia e companheiro" nas imagens e animações, descrito como "guiding hand, for life" ([graphic device](https://brand.design-system.service.gov.uk/graphic-device)). Hex do ponto: não conferido. A página de mudanças foi marcada como retirada em 17/11/2026.

**Princípio de marca que importa pro Acervo:** "Mood-responsive: sensitive topics get a more muted, reserved style, while positive content can be brighter and bolder" ([brand intro](https://brand.design-system.service.gov.uk/introduction)). Ou seja, a própria marca do governo britânico escreve que muda de registro conforme o assunto.

**Ilustração ([illustration](https://brand.design-system.service.gov.uk/illustration)):** cor chapada sem sombra, geometria derivada do ponto e do círculo, rostos e mãos feitos de seções de círculo, equilibrados com os botões quadrados do design system, inclusiva, "para quem tem dificuldade com texto ou não tem inglês como primeira língua", sempre acompanhada de texto claro. Tem pessoas (personagens simples). Cores por peça: exemplos usam sol amarelo sobre azul, cofre vermelho, check verde, mas a página não define regra de paleta.

**Voz (guia de estilo, [A-Z](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide/)):** inglês simples é obrigatório; voz ativa; frases acima de 25 palavras, checar e quebrar; "you" direto; "select", não "click"; "please" com parcimônia; sem negrito para ênfase (frase na frente, títulos e listas); sem metáfora e buzzword ("hub", "portal", "one-stop shop"); sem ponto e vírgula; "cannot" em vez de "can't".

**Luto, voz (DWP, [blog](https://dwpdigital.blog.gov.uk/2020/02/06/designing-content-for-people-dealing-with-a-death/) e [Content Design London](https://www.contentdesign.london/blog/designing-for-death-and-bereavement)):**
- "Be direct wherever possible": usar "death" e "died", não "passed away", "deceased", "loss".
- Evitar sentimento padrão ("Please accept our sympathies for your loss"): pode ferir quem não está de luto.
- Não presumir emoção: "Not everyone is upset in the same way by a death."
- Suavizar pela escolha de palavra, não por condolência ("When you're ready..." funcionou melhor que "Send now").
- Se a pessoa usa eufemismo, espelhar a palavra dela em vez de corrigir.
- Estrutura: dizer o que vai precisar antes de começar, quanto tempo leva, o que acontece depois, permitir pausar, confirmar cada tarefa concluída, deixar disponível de madrugada, oferecer papel/offline.

**Padrão "step by step" ([doc](https://design-system.service.gov.uk/patterns/step-by-step-navigation/)):** jornada com começo e fim, em passos numerados e expansíveis, cada passo com tarefas que são links, "and" para passos simultâneos e "or" para escolha, custo depois do link, texto de passo só com contexto essencial. Tratamento visual: a página não descreve (remete a imagens), não conferido. A página "When someone dies" ([link](https://www.gov.uk/when-someone-dies)) é uma sequência numerada: registrar o óbito, avisar o governo (Tell Us Once), funeral, benefícios, impostos e pensões, apoio ao luto, herança, inventário, partilha. Tom da página: calmo, prático, imperativo curto, termo técnico explicado entre parênteses.

**O que nunca faz:** metáfora, buzzword, jargão sem explicação, sentimentalismo padrão, negrito como ênfase, informar de uma vez o que ainda não é necessário.

**GESTO:** transformar o caos burocrático numa sequência numerada e curta, em palavras diretas ("death", não "passed away"), com o ponto como a única "mão" afetiva da marca.

**Onde não serve pro Acervo:** a paleta é institucional (azul de Estado) e o ponto/coroa carregam autoridade do governo; o Acervo é app local de uma pessoa, não o Estado. Aproveita a estrutura (passos, "e/ou", estimativa de tempo) e as regras de voz, não a cara.

---

### 2. gov.br (Padrão Digital de Governo, DSGov)

**Fontes:** tokens publicados no pacote npm [@govbr-ds/core (CSS)](https://cdn.jsdelivr.net/npm/@govbr-ds/core/dist/core-tokens.min.css), [guia de estilo gov.br](https://www.gov.br/gestaodeconteudo/pt-br/arquivos/guia-de-estilo), [Guia de edição de serviços (escrevendo para o usuário)](https://www.gov.br/pt-br/guia-de-edicao-de-servicos-do-gov.br/escrevendo-para-o-seu-usuario), [Serpro: Design System 4.0](https://www.serpro.gov.br/menu/noticias/noticias-2024/design-system-4.0). As páginas gov.br/ds/fundamentos-visuais/* não abriram (só o título), então a paleta vem dos tokens, não da página de fundamentos.

**Paleta (tokens do core):** azul interativo `--blue-warm-vivid-70` #1351B4 (também é `--interactive`), branco #FFFFFF, cinzas neutros: gray-90 #1B1B1B, 80 #333, 70 #555, 60 #636363, 50 #757575, 20 #CCC, 10 #E6E6E6, 5 #F0F0F0, 2 #F8F8F8. Cinzas "cool" (#3D4551 a #FBFCFD) e "warm" (#454540 a #FCFCFB) também existem. Hex de amarelo e verde da marca gov.br: não conferido (o manual de marca em PDF tem o azul #183EFF segundo o resultado de busca, divergente do token do DS, não abri o PDF).

**Tipografia:** `--font-family-base: Rawline, Raleway, sans-serif` (tokens). Manual de marca recomenda Verdana quando a Rawline não está disponível ([resultado de busca sobre o manual](https://www.gov.br/governodigital/pt-br/legislacao/gov-br/govbr-manualmarca.pdf), não abri o PDF). Pesos Rawline Light a Black segundo manual do Ministério da Saúde (via resultado de busca, não abri).

**Voz:** o guia de edição de serviços pede texto "mais claro e útil para o usuário" e diz que "seu texto tem impacto direto na qualidade do serviço"; fala com "você"; dicas, não regra rígida ([guia](https://www.gov.br/pt-br/guia-de-edicao-de-servicos-do-gov.br/escrevendo-para-o-seu-usuario)). Há uma política nacional de linguagem simples (Lei 15.263, 14/11/2025, citada por resultado de busca, não abri o texto). Tom por traços (simples, prestativa, confiável) é do manual de São Paulo, não do federal.

**Ilustração:** não conferido (não achei regra de ilustração do DSGov).

**Princípio declarado:** aprender o fluxo uma vez e achar a mesma lógica em todos os serviços ([Serpro](https://www.serpro.gov.br/menu/noticias/noticias-2024/design-system-4.0)).

**O que nunca faz:** não consegui confirmar regra de "nunca" na fonte.

**GESTO:** consistência de padrão acima de personalidade: o mesmo azul, a mesma fonte, o mesmo componente em milhares de serviços, para a pessoa não reaprender nada.

**Onde não serve pro Acervo:** é o rosto do Estado. Se o Acervo parecer gov.br, vira "app do governo" e confunde (golpista também imita gov.br). Serve como referência de acessibilidade e de linguagem simples. Vale reaproveitar que o brasileiro já reconhece Rawline-ish + azul como "oficial" para decidir se quer ou não essa associação.

---

### 3. Farewill (UK)

**Fontes:** [home](https://farewill.com), [blog de marca "Rebranding death"](https://farewill.com/blog/rebranding-death-how-farewill-is-using-design-to-change-the-way-the-world), [Creative Boom](https://www.creativeboom.com/work/animade-death/), [Design Week](https://www.designweek.co.uk/issues/27-january-2-february-2020/rebranding-death-farewill-identity/) (403, só o resumo de busca: ilustradora e diretora criativa Anna Charity, paleta mais suave em amarelo e branco, mascote Blob).

**Paleta (CSS do site, farewill.com):** amarelo primário #FFDF4E (variações #FFD30B, #FFEC95, #FFF9DC, #FFFCED); secundário azul-índigo #3E487D (#323A64, #8B91B1); fundo quente #FBF5D9; texto #495456; preto #000; sucesso #04724D, erro #D00E01; ativo/azul de link #4579FF. Logo: símbolo azul-marinho sobre amarelo (Creative Boom).

**Tipografia (CSS do site):** corpo Visuelt (fallback Helvetica); decorativa Arbutus Slab (serifa de slab).

**Ilustração:** desenho de linha solto, feito à mão, mascote "Blob", descrito como "big friendly giant", rosto muito expressivo, com gato e tartaruga como elenco; folhas caindo e peixe no aquário simbolizam morte e perda ([Creative Boom](https://www.creativeboom.com/work/animade-death/)). Motivo declarado: evitar foto de banco e o "fifty shades of blue" dos concorrentes advogados, e fazer o tema "feel softer and more friendly" ([blog Farewill](https://farewill.com/blog/rebranding-death-how-farewill-is-using-design-to-change-the-way-the-world)).

**Voz:** a home usa a palavra "death" no título: "The simpler way to deal with death" ([home](https://farewill.com)). Tom amigável, prático, com humor leve (Creative Boom fala em "humour and empathy"). Objetivo do CEO: "warm people up" para escrever o testamento.

**O que nunca faz:** foto de banco, azul corporativo, aparência fria e sem rosto do setor funerário.

**GESTO:** um personagem gigante e fofo (Blob) em amarelo que põe rosto humano em burocracia de morte.

**Onde não serve pro Acervo:** o humor e o mascote funcionam para planejar a própria morte (testamento, ainda em vida). Aplicado ao luto agudo (alguém da família morreu há dois dias), um mascote sorridente pode soar desrespeitoso. Também é marca paga, de conversão.

---

### 4. Empathy (EUA) e outros de luto

**Fontes:** [fontsinuse: Empathy](https://fontsinuse.com/uses/46147/empathy), [empathy.com loss support](https://www.empathy.com/solutions/loss-support), CSS do site. Cake: [MIT News](https://news.mit.edu/2019/cake-planning-death-1206) (via busca), o site oficial redireciona para outra empresa desde a aquisição. Lantern e Atticus: não conferido, não abri fonte oficial.

**Empathy, paleta (CSS do site, ordem de frequência):** #121212 (quase preto), #1E1928 (ameixa muito escuro), #FFFFFF, #193C30 (verde escuro), #A0B4C6 (azul-acinzentado), #E8ECFF (lavanda clara). Guia de marca: não conferido.

**Empathy, tipografia:** fonte própria "Empathy", feita com a Playtype, e Inter no site ([fontsinuse](https://fontsinuse.com/uses/46147/empathy)); o CSS também carrega Neue Haas Grotesk Text.

**Empathy, símbolo:** o ponto final (full stop) é o motivo central na marca, nas comunicações e na fonte: representa o fechamento que a marca quer ajudar a pessoa a alcançar, e que o serviço está sempre a uma ligação de distância ([fontsinuse](https://fontsinuse.com/uses/46147/empathy)). Promessa de marca: "With You".

**Empathy, imagem e voz:** fotografia suave de fim de tarde, mar, ramo de eucalipto sobre água parada, mais prints do app (checklist de plano de cuidado, thread da equipe); título "From the chaos of loss to clarity and care"; "avalanche of tasks" ([loss support](https://www.empathy.com/solutions/loss-support)). Tom calmo, apoia a logística e o luto. Nota: o site mistura dois públicos (família e empresas/seguradoras) e a copy muda, o que é o inverso do que o Acervo precisa.

**Cake (via notícias, não pelo site):** nome e símbolo do bolo para dizer que planejar o fim é um presente e algo "easy"; fundadora diz que não precisa ser "doom and gloom" ([MIT News](https://news.mit.edu/2019/cake-planning-death-1206)). Hex e fonte: não conferido.

**O que Empathy nunca faz:** linguagem clínica ou alarmante (inferência do texto do site, não regra publicada).

**GESTO (Empathy):** o ponto final como símbolo: a marca é a promessa de "fechar" a tarefa.

**Onde não serve pro Acervo:** a fonte própria e a produção de áudio têm custo e marca de empresa; o foco é só luto (sem o lado feliz); tem camada B2B (seguradora).

---

### 5. Monzo e Nubank

### Monzo
**Fontes:** [guia de tom de voz](https://monzo.com/tone-of-voice/), [equipe de clientes vulneráveis](https://monzo.com/blog/2018/05/15/meet-vulnerable-customers-team), CSS do site.

**Paleta (CSS do site):** coral #FF4F40 (a cor da marca, aparece 35 vezes), azul-marinho #091723 e #112231, verde-claro #F2F8F3, azul #218FB7 e #009ACE, verde-água #BBF6E2.
**Tipografia (CSS do site):** MonzoSansDisplay e MonzoSansText (próprias).

**Voz (do guia, trechos curtos):** três princípios, "Straightforward kindness" (todo texto), "Everyday magic" e "Warm wit" (só marca e marketing). Regras: "Serious isn't formal"; "It's never 'We'd like to apologise', it's 'We're sorry'"; pedir desculpa uma vez e de verdade; explicar toda palavra técnica; voz ativa; lidar com emoção ligada a dinheiro "with care and never make light of them".
**Mesma marca, dois registros:** tabela por canal: atendimento tem gentileza alta e humor "None" (zero); operacional "Kindness maxed out, wit none"; campanhas e rede social têm humor alto ([guia](https://monzo.com/tone-of-voice/)). Esse é o mecanismo que resolve a tensão feliz/triste.
**Em vulnerabilidade ([blog](https://monzo.com/blog/2018/05/15/meet-vulnerable-customers-team)):** "without judgement or stigma", evitar cartas e ligações pressionando, "assumir que a pessoa não pode pagar, não que não quer", e encaminhar pra apoio externo.
**Nunca faz:** trocadilho batido, piada que passa por cima da mensagem, "punching down", mostrar-se como vítima, arrogância com o cliente.
**GESTO:** o humor é um botão por canal, e no atendimento e em notícia ruim ele vai a zero, mas a cor coral e a fonte continuam as mesmas.
**Onde não serve:** marca de banco, com conta e dinheiro; a graça de "everyday magic" precisa de motivo para celebrar, e o Acervo não tem produto financeiro para festejar.

### Nubank
**Fontes:** [Pentagram](https://www.pentagram.com/work/nubank), [blog Nubank: brand refresh](https://blog.nubank.com.br/brand-refresh-como-renovamos-a-identidade-visual-do-nubank/), [blog Nubank: Nu Sans](https://blog.nubank.com.br/nu-sans/), CSS do site.

**Atenção de data:** o rebrand que a Pentagram assinou é o de 2021 (a página não dá o ano, não conferido). A fonte própria Nu Sans é posterior: o post oficial é de 05/03/2026 (atualizado 26/05/2026) e fala de 14 meses de desenvolvimento ([Nu Sans](https://blog.nubank.com.br/nu-sans/)); o "brand refresh" com Ultravioleta e container no logo também é recente (data exata no post: não conferido). Ou seja, em 2021 a fonte própria não existia.

**Paleta (CSS de nubank.com.br em 29/11/2026):** roxo da marca #820AD1 (primário), #5A0894, #3A0564, tints #A040E0, #C07AF0, #D2A5FF, #ECD9FF; a nova família "core" usa #8D0DE3, #5D0599, #3F026A, #AF63FD, #CBA5FD, #ECDFFF, #0B0019 (quase preto) e #F3EFE6 (areia). O blog diz que no Ultravioleta entram UV Purple, Brown, Sand, Purple 100 e Tan.
**Tipografia:** Nu Sans Display e Text, 32 variações; desenhada a partir da curva do "laço" entre n e u do logo; "forma suave, foge da rigidez geométrica"; tem traços proprietários para dificultar cópia em golpe de phishing ([Nu Sans](https://blog.nubank.com.br/nu-sans/)).
**Logo:** Pentagram retirou "bank" do nome; "Nu" quer dizer "nu/naked" em português; sistema modular; fotos de gente "natural"; paleta que "enfatiza o DNA latino-americano" ([Pentagram](https://www.pentagram.com/work/nubank)). O refresh recente prefere o símbolo dentro de um container roxo para o roxo estar sempre presente.
**Ilustração:** o texto não descreve (não conferido).
**Voz declarada:** "frank and human" (Pentagram); Nu Sans quer transmitir simplicidade, proximidade humana e confiança; o texto diz que a marca se coloca "contra a complexidade". Os guias de tom de voz do Nubank: não conferido.
**GESTO:** uma cor única e muito saturada (roxo) como assinatura inconfundível, com a fonte própria carregando o jeito humano.
**Onde não serve:** roxo saturado é cor de banco e de entretenimento; um app de luto + bebê com roxo vivo vira "o Nubank da papelada". Fonte própria é cara. Mas serve de exemplo de marca brasileira que fala de forma direta com o povo.

---

### 6. App de saúde em momento sensível: Flo, Clue, Ada

**Fontes:** CSS dos sites, [Raw Studio sobre Flo](https://raw.studio/blog/flos-empathetic-design-hacks-crafting-data-driven-experiences-for-female-health-apps/) (análise de terceiro, não documento da Flo), [Clue: building brand](https://helloclue.com/articles/about-clue/now-you-know-building-brand-for-clue), [prêmios KBS sobre Ada](https://www.adsoftheworld.com/campaigns/i-m-ada-i-can-help) (via busca). Nenhuma das três tem guia de marca público que eu tenha achado.

**Flo (CSS de flo.health):** teal #0E7270, rosa #FF5A7D, azul-violeta #5665EC, cinza-azulado #4E5B73, rosa clarinho #FFF3F5. Fontes no CSS: Roboto e Inter. Análise de terceiro: "a seamless blend of data and empathy", fóruns anônimos "without fear of judgment", privacidade como tranquilidade. Cor, ilustração e voz por regra declarada: não conferido.

**Clue (CSS e SVG de helloclue.com):** vermelho do logo #E13336, vinho #93010F, rosa-pálido #FFB3AA e #F4B4BF, azul-arroxeado das flores #647BB8, cinza de ícone #7D7A78. Fonte: não conferido. Ilustração: motivo de flor. Voz: direta e convidativa ("Start tracking today."). Missão: "help you understand your body". Tagline "Now You Know" e posicionamento científico, empático ([helloclue](https://helloclue.com/articles/about-clue/now-you-know-building-brand-for-clue)).

**Ada (CSS de ada.com):** azul-marinho #293754 (e #0F1C2D), azul #1266C7 e #3F9FFF, cinza-azulado #97A7BF, coral #FF9173. Fonte: Noto Sans. Pelo que li, o DNA é "turquesa, azul e coral" (resumo de terceiro, não oficial). Premiada pela KBS como marca "empática e totalmente profissional" (via busca, não li o case).

**Equilíbrio calor/confiança (o que os três fazem, observado nos CSS e nas fontes):** base azul ou teal (confiança médica) com uma cor quente em pouca quantidade (rosa, coral, vermelho); fontes sem serifa neutras (Roboto, Inter, Noto Sans), sem personalidade extravagante.
**GESTO (Flo e Ada):** base azul-clínica de confiança com um acento quente só na marca e nos pontos de apoio, a ciência fica na estrutura e o calor fica no detalhe.
**Onde não serve:** são bancos de dados de sintomas e conta pessoal, com assinatura, e o público é uma condição de saúde. Não tem regra aproveitável para papelada. Vale o princípio do acento quente pontual.

---

### Padrão que se repete

1. **Palavra direta, sem eufemismo.** GOV.UK escreve "death" e "died" e proíbe "passed away" ([DWP](https://dwpdigital.blog.gov.uk/2020/02/06/designing-content-for-people-dealing-with-a-death/)); Farewill põe "death" na manchete ([home](https://farewill.com)); Content Design London diz que "dying, died, death" são o padrão ([CDL](https://www.contentdesign.london/blog/designing-for-death-and-bereavement)). Monzo: "Serious isn't formal".
2. **Não presumir sentimento nem despejar condolência.** GOV.UK, CDL e Monzo ("without judgement or stigma", pedir desculpa uma vez e de verdade) convergem: ajudar com a tarefa, não encenar emoção.
3. **Texto curto, voz ativa, termo técnico explicado na primeira vez.** GOV.UK (25 palavras), Monzo (explicar todo jargão), gov.br ("mais claro e útil").
4. **Ordem e previsibilidade.** Passos numerados (GOV.UK), "clarity and care" (Empathy), dizer o que vem antes de começar e quanto leva (GOV.UK/CDL), consistência de padrão (gov.br).
5. **Fundo neutro, cor de assinatura em pouca quantidade.** GOV.UK (branco, azul, acento só esparso), Farewill (amarelo + fundo quente), Monzo (coral sobre marinho), Flo/Ada (base azul/teal + acento quente).
6. **Fonte sem serifa legível; personalidade vem de uma fonte própria ou de um detalhe.** GDS Transport, Rawline, Visuelt, Monzo Sans, Nu Sans, Empathy (custom), Inter/Roboto/Noto.
7. **Ilustração plana, formas simples, no máximo um personagem; nunca foto de banco.** GOV.UK (cor chapada, círculos), Farewill (Blob, rejeita stock photo), Clue (flor). Empathy usa foto de paisagem calma (descrição das imagens do site, não regra declarada).
8. **O que evitam:** metáfora e buzzword (GOV.UK), humor que atropela a mensagem (Monzo), azul corporativo e foto de banco (Farewill), tom clínico (Empathy), pressão e culpa em situação de dificuldade (Monzo).
9. **Um único elemento gráfico de marca simples e repetível:** ponto (GOV.UK), ponto final (Empathy), Blob (Farewill), laço n-u (Nubank), container roxo (Nubank).

### Tensão: marca única, momento feliz e triste

Ninguém na amostra atende bebê e luto com a mesma marca, então não achei caso resolvido por completo. O que existe de mais próximo, com fonte:

- **GOV.UK (melhor resposta):** o guia de marca escreve a regra: "sensitive topics get a more muted, reserved style, while positive content can be brighter and bolder", e diz que a marca "adapt[s] its tone, visuals and motion" por canal e público ([brand intro](https://brand.design-system.service.gov.uk/introduction)). Mesma marca, mesma fonte, mesmo ponto; muda a saturação, o movimento e o tom.
- **Monzo:** tom em botão por canal: atendimento e notícia ruim com humor zero e gentileza máxima, campanha com humor alto ([guia](https://monzo.com/tone-of-voice/)). Mesma coral e mesma fonte.
- **Nubank (2026):** uma marca com duas "expressões" (Masterbrand com energia, Ultravioleta com precisão) sob o mesmo símbolo e a mesma fonte ([brand refresh](https://blog.nubank.com.br/brand-refresh-como-renovamos-a-identidade-visual-do-nubank/)). Não resolve alegre/triste, resolve popular/premium.
- **Farewill e Cake:** apostam em suavizar a morte com humor e doçura, o que só funciona quando a pessoa está planejando, não em luto agudo. Não servem de modelo para o caso "alguém da família morreu".
- **Empathy:** tom de luto o tempo todo e público só triste; não resolve a tensão.

Leitura para o Acervo (inferência minha a partir dessas fontes, não afirmação de uma fonte): o que resolve nas referências é manter fixo o que identifica (símbolo, fonte, cor-base, forma de falar clara) e variar só o que "esquenta ou esfria": saturação do acento, quantidade de ilustração/movimento e grau de humor. Isso depende do momento que a pessoa escolheu, não de adivinhar o estado emocional (GOV.UK e CDL avisam para não presumir emoção).



## Parte 2: ilustração à mão junto de interface, e auditoria do símbolo de grafo

Pesquisa só leitura, 29/11/2026. Regra: link ao lado da afirmação; o que não abriu ou não deu pra confirmar está marcado "não conferido". Várias páginas oficiais deram 403 (Medium da Dropbox, Design Week, Medium do Evernote, Fast Company, LinkedIn). Nada foi baixado.

---

### PARTE 1. Ilustração desenhada convivendo com UI geométrica

### Notion

- **Origem:** as ilustrações originais em preto e branco, com traço solto e gestual, são de Roman Muradov, feitas quando a empresa tinha poucos funcionários. Muitos usuários antigos disseram que entraram por causa das ilustrações. [Notion, "the thinking behind our latest brand campaign"](https://www.notion.com/blog/the-thinking-behind-our-latest-brand-campaign)
- **Onde aparece:** campanha "Think it. Make it." em outdoor e mídia de trânsito (São Francisco, Londres, Seul). O post apresenta a ilustração como ativo de marca e marketing. [mesmo post](https://www.notion.com/blog/the-thinking-behind-our-latest-brand-campaign)
- **Onde NÃO aparece cor viva:** o app evita cores vivas, o anúncio é que é mais excitante. [mesmo post](https://www.notion.com/blog/the-thinking-behind-our-latest-brand-campaign)
- **Cores por ilustração:** o original era preto e branco. A cor (amarelo, azul, vermelho fortes) entrou pela primeira vez só na campanha, porque preto e branco some em cidade cheia. Quantas cores por peça: não conferido. [mesmo post](https://www.notion.com/blog/the-thinking-behind-our-latest-brand-campaign)
- **Cor da marca dentro do desenho:** não conferido. O post só diz que cores primárias foram adicionadas à paleta da campanha.
- **Regra que impede a bagunça:** princípios criativos "Stay true / Show don't tell / Move in closer" (manter a essência, visualizar a ideia, aproximar a câmera). Regra escrita de mistura com UI: não conferido. [mesmo post](https://www.notion.com/blog/the-thinking-behind-our-latest-brand-campaign)
- **Ilustração dentro do produto (empty state):** só encontrei comentário de terceiros dizendo que Notion usa ilustração amigável e monocromática que se mistura à interface. Fonte secundária, não oficial. [busca sobre empty states, resultado do saasui.design](https://www.saasui.design/empty-state-ui-design) (não conferido na página)

### Dropbox (2017, com a Collins)

- **Estilo:** ilustração "sketchy", a lápis, pra manter aspecto cru, contrastando com os blocos de cor e formas do resto da marca. [It's Nice That](https://www.itsnicethat.com/news/dropbox-rebrand-collins-graphic-design-041017)
- **Princípio de camadas:** um sistema só pra cor, tipo, foto e ilustração, com a expressividade regulada pelo contexto. Marketing pode ser "ligado no máximo" pra provocar, produto é "abaixado" pra pessoa focar no trabalho. [It's Nice That](https://www.itsnicethat.com/news/dropbox-rebrand-collins-graphic-design-041017) e, no mesmo sentido, [MacRumors](https://www.macrumors.com/2017/10/03/dropbox-new-brand-design/) (conferido só via resumo de busca)
- **Frase do próprio time:** o sistema deixa escolher "a quantidade certa de expressividade", e a cor "vai do azul Dropbox padrão até o whoa". [citado em resumo de busca de dezembro, origem Dropbox Design](https://blog.dropbox.com/topics/company/creative-energy-keep-it-flowing) (a página aberta não traz a frase; frase não conferida na fonte primária)
- **Onde aparece no produto:** uso esparso e de apoio: boas-vindas, estados vazios, erros (404, doc arquivado), onboarding do Paper. [It's Nice That](https://www.itsnicethat.com/news/dropbox-rebrand-collins-graphic-design-041017)
- **Guia oficial de imagem:** ilustração serve pra explicar conceito abstrato, complexo ou seco, com "cenas simples e metáforas"; usos listados: descrição de produto, onboarding, mensagens de erro. Sem regra de cor ali. [brand.dropbox.com/imagery](https://brand.dropbox.com/imagery)
- **Cores por ilustração:** número não declarado. Exemplos descritos usam várias cores. [It's Nice That](https://www.itsnicethat.com/news/dropbox-rebrand-collins-graphic-design-041017)
- **Cor da marca dentro do desenho:** a Collins descreve o sistema como kit de peças (tipo, cor, ilustração, foto) que combinam de forma surpreendente "mas sempre voltando ao azul". Isso vem de resumo de busca da Collins, não abri a página. [wearecollins.com/work/dropbox](https://wearecollins.com/work/dropbox) (não conferido na página)
- Medium do Dropbox Design (partes 1 e 2 de "Illustrating a more human brand"): 403, não conferido. [parte 1](https://medium.com/dropbox-design/illustrating-a-more-human-brand-part-1-e1cfe3c28d9)

### Mailchimp (2018, com a Collins)

- **Estilo:** inspirado em "outsider art", cru, expressivo, aceita imperfeição. [Collins](https://wearecollins.com/work/mailchimp)
- **Traço:** linha preta e branca, com exemplos surreais; amarelo Cavendish como cor principal da marca. [It's Nice That](https://www.itsnicethat.com/news/mailchimp-collins-brand-system-graphic-design-270918)
- **Cor da marca dentro do desenho:** um resumo de busca cita que os ilustradores trabalham "principalmente em preto e branco com acentos amarelos", mas a origem é um guia de terceiros. Não conferido em fonte oficial. [madegooddesigns](https://madegooddesigns.com/?p=57192)
- **Papel declarado da ilustração:** "contraponto aos elementos padronizados da marca principal" e explicar ferramentas complexas de forma mais humana. [Mailchimp Design Lab, "Crafting Mailchimp's new design"](https://designlab.mailchimp.com/ex.js) (via resumo de busca, a página redirecionou pra mailchimp.com/design, que não traz isso)
- **Produto x marketing:** a página de anúncio diz que, fora cores e ilustrações novas, o que há dentro da conta do cliente fica "em grande parte igual". [Mailchimp, anúncio da marca 2018](https://mailchimp.com/en/resources/new-brand-announcement-2018/)
- **Âncora fixa:** o mascote Freddie sempre vem junto do nome. [mailchimp.com/design](https://mailchimp.com/design/)
- **Regra escrita de mistura / contagem de cores por desenho:** não conferido.

### Headspace (escolhido por ser o mais pertinente: ilustração é fundamento da marca e entra no app)

- **Ilustração no app e no marketing:** arte de curso no app, anúncios, e-mail, blog, animação. Time central de ilustração: duas pessoas, o que ajuda a consistência. [Blush, entrevista com Karen Hong](https://blush.design/blog/post/headspace-mindfulness-app)
- **Personagem âncora:** o rosto sorridente laranja, laranja como cor líder, paleta de apoio pra mais emoções, combinações checadas pra contraste. [It's Nice That, rebrand Italic Studio e Order](https://www.itsnicethat.com/articles/italic-studio-headspace-graphic-design-project-250424)
- **Produto:** a linguagem de ilustração e animação segue dentro do app (telas com formas coloridas, personagem laranja). Diferente de Notion e Dropbox: aqui a ilustração é colorida e dominante também no produto. [It's Nice That](https://www.itsnicethat.com/articles/italic-studio-headspace-graphic-design-project-250424)
- **Regra anti-bagunça:** consistência por processo (reunião semanal, time pequeno). Regra escrita de formas e cores: só em guia de terceiros ("formas arredondadas, círculos e ovais como primitivas"), não oficial. [blakecrosley.com](https://blakecrosley.com/guides/design/headspace) (não conferido)
- **Cores por ilustração, cor da marca dentro do desenho:** o laranja aparece nos personagens; número por peça não conferido.
- **Tokens:** cor de marca no produto vem de sistema de tokens do Figma, com modo claro e escuro. [Figma, case Headspace](https://www.figma.com/blog/building-a-design-system-that-breathes-with-headspace/)

### Extra útil: Superhuman Docs (ex-Coda), mesmo princípio em outra marca

- Roxo da marca "reservado pra momentos de marca", não pra linha selecionada ou aba; ícones sob medida, "spot icons" pra estados vazios; expressão de marca "de apoio, não alta, porque a tela é onde se trabalha". [Superhuman, "The Making of Superhuman Docs"](https://blog.superhuman.com/docs-new-visual-identity)

### O padrão que se repete: regra de camadas

1. **Camada de moldura (precisa):** UI, tipografia, grade, cor funcional. Calma, geométrica, sem personalidade de desenho. Notion: app sem cor viva. Dropbox: produto "abaixado". Superhuman: marca só em momentos de marca.
2. **Camada de personalidade (solta):** a ilustração à mão vive nos momentos em que a pessoa NÃO está trabalhando: campanha, boas-vindas, estado vazio, erro, onboarding. Dropbox lista exatamente esses usos. Notion mostra no outdoor e na marca.
3. **Uma âncora fixa liga as duas camadas:** Dropbox "sempre volta ao azul", Mailchimp tem o Freddie e o amarelo Cavendish, Headspace tem o rosto laranja, Notion tem o traço de nanquim e o N.
4. **Intensidade é um botão, não um estilo diferente:** Dropbox e Collins falam de "dosar a expressividade pelo contexto". O mesmo desenho pode ficar mais quieto (produto) ou mais cheio de cor (marketing). Notion só adicionou cor quando saiu pra rua.
5. **Mistura vigiada por processo, não por regra longa:** time pequeno e dono único do desenho (Headspace: dois ilustradores; Notion: um ilustrador de origem).
6. **Exceção honesta:** Headspace mostra que dá pra deixar ilustração colorida dominar o produto, mas aí a marca inteira é a ilustração, o que não é o caso do Acervo.

Observação pro Acervo: a regra "traço preto à mão + UM nó colorido" combina com o padrão acima (camada solta com UMA âncora de cor). Não achei fonte de nenhuma das quatro marcas com número de cores por desenho, então "um nó colorido" é decisão sua, não regra de mercado.

---

### PARTE 2. Auditoria do símbolo (grafo de 5 nós)

### 2.1 Logos que usam rede, nó, grafo ou molécula

Aviso: texto de página quase nunca descreve logo. Só marquei como conferido o que uma página aberta disse. O resto está como "não conferido".

| Marca | O que consegui conferir | Link |
|---|---|---|
| Neo4j (banco de grafos) | Estudo de caso do designer diz que o novo logo nasceu da ideia de "conectividade" e usa um símbolo de nós conectados em versões azul e preto (via resumo de busca, página do estudo fechada pra mim). Fórum de usuário diz que o logo antigo lembrava "nós conectados". O blog oficial da marca não descreve a forma. | [Richard Koscher, Neo4j Brand ID](https://www.richardkoscher.com/neo4jbrandid) (404 ao abrir, só via busca), [blog Neo4j](https://neo4j.com/blog/news/neo4j-introduces-new-brand-visual-id/) |
| Cardano (blockchain) | Logo feito de círculos azuis dispostos como hipociclóides, descrito como "rede de círculos que se dissipam". Significado declarado: homenagem a Gerolamo Cardano. | [DailyCoin](https://dailycoin.com/cardano-logo-what-is-ada-hidden-meaning/) |
| Chainlink (blockchain) | Hexágono azul. A página oficial só entrega arquivos e cores (#0847F7), sem explicar a forma. Explicação "hexágono = cubo/bloco girado" vem de matéria geral sobre cripto, não de Chainlink. | [chain.link/brand-assets](https://chain.link/brand-assets), resultado da Fast Company (403 ao abrir) |
| GraphQL | Marca "hexagraph": hexágono com triângulo interno, cor Rhodamine #E10098. A página não explica o simbolismo. | [graphql.org/brand](https://graphql.org/brand/) |
| Polygon | Página oficial não descreve a forma nem o significado. Descrição "formas angulares que se encaixam" vem de site de terceiros. | [polygon.technology/brandguidelines](https://polygon.technology/brandguidelines) |
| Obsidian | NÃO é grafo: é uma pedra de obsidiana lascada (knapping), ligada a ferramenta e clareza. Importante porque o app tem "graph view" mas o símbolo não usa grafo. | [obsidian.md/blog/new-obsidian-icon](https://obsidian.md/blog/new-obsidian-icon/), [obsidian.md/brand](https://obsidian.md/brand) |
| Kumu, Roam, Logseq, Heptabase, Tana, Anytype, Capacities | Não conferido. As buscas só trouxeram páginas de comparação sem descrição de logo. Só achei que concursos de logo do Logseq propunham "L" de blocos e anéis de tronco, não grafo (não é o logo final). | [Logseq, concurso de logo](https://discuss.logseq.com/t/logseq-logo-community-contest-submission-thread/18011?page=5) |
| Molécula (química) | Não conferido. Não abri nenhum logo de química com rede de átomos. |  |
| Logos de IA em geral | Matéria de design diz que o vocabulário se repete: anel com centro vazio, linhas e pontos saindo do centro, lidos como axônios ou "nós interligados", e degradês roxo, azul, verde-água, magenta. E que desenhar rede com pontos e linhas converge pra poucos padrões reaproveitados. Nenhuma marca é citada pelo nome. | [braindetox, convergência de logos de IA](https://braindetox.kr/en/posts/ai_logo_design_convergence_2026.html), [Creative Bloq](https://www.creativebloq.com/design/logos-icons/why-do-all-ai-company-logos-look-the-same) (só a chamada abriu: "conformidade corporativa tomou conta") |

### 2.2 Categorias onde é comum, e o que comunica pra leigo

- **Comum em:** banco de dados de grafo (Neo4j, fonte acima), blockchain e cripto (Cardano, Chainlink, hexágonos como padrão do setor segundo a Fast Company, não aberta), IA (matéria acima). Química/molécula: não conferido.
- **O que comunica pra leigo:** não achei pesquisa com leigos. Leitura inferida das fontes acima: o motivo declarado pelos próprios designers é "conexão" e "inteligência"; o código visual é de **tecnologia de infraestrutura/dados**, não de papelada ou vida pessoal. Pra quem lê "papelada da vida adulta", o símbolo diz "software técnico" antes de dizer "prazos e documentos". Isso é inferência minha, não dado.
- **Risco concreto:** genérico no conceito (grafo de nós é o desenho padrão de "rede"), distintivo só na execução (5 nós de cores e tamanhos diferentes, chapados, sem degradê). O degradê e o anel brilhante, que são o clichê de IA descrito na matéria, o Acervo já evita.
- Busca por matéria que chame especificamente "rede de nós" de clichê de logo: não encontrei. Só listas genéricas de clichê (globo, engrenagem, quebra-cabeça), que não citam nós. Então "é clichê" não está comprovado por fonte, só "é recorrente em dados, blockchain e IA".

### 2.3 Como apps de organização e documento resolveram o símbolo (gesto em uma frase)

| App | Gesto | Fonte |
|---|---|---|
| Things | Uma caixa azul (a caixinha de marcar do app), mantida e só refinada em 2025; o gesto é "o objeto da tarefa, sozinho". Origem do símbolo não conferida. | [Cultured Code, Things for OS 26](https://culturedcode.com/things/blog/2025/09/things-for-os-26/) |
| Bear | Um urso, ligado ao nome "bear in mind" (ter em mente); o ícone padrão não tem explicação oficial, e há ícones alternativos feitos por designers convidados. | [bear.app/faq/bear-app-icons](https://bear.app/faq/bear-app-icons), explicação do nome via resumo de busca (não conferido na página) |
| Craft | Não conferido. A página oficial só diz que o ícone "incorpora profissionalismo", sem gesto. | [craft.do/brand](https://craft.do/brand) |
| Evernote | Um elefante (memória), mantido em 2018 e simplificado em 2025 (tromba mais limpa, orelhas e olhos refinados, verde mais vivo). Gesto: animal-mascote que "não esquece". A frase "elefante não esquece" não está em nenhuma fonte aberta. | [Design Compass, 2025](https://designcompass.org/en/2025/10/31/evernote-new-logo/), [Design Week, 2018](https://www.designweek.co.uk/issues/13-19-august-2018/designstudio-refreshes-note-taking-app-evernotes-elephant-logo) (resumos de busca, páginas não abertas) |
| Obsidian | Pedra lascada de obsidiana: ferramenta que corta o excesso e dá clareza; legível em uma cor só. | [Obsidian, novo ícone](https://obsidian.md/blog/new-obsidian-icon/) |
| Day One | Ícone azul com marcador de livro, que ficou azul no Day One 3.0 e depois ganhou versão 3D e atualização pro macOS Big Sur. Sem fonte sobre intenção. | [Sweet Setup](https://thesweetsetup.com/day-one-3-0-for-mac-introduces-cleaner-design-and-simplified-ui/) (resumo de busca, não aberta) |
| Dropbox (e Paper) | De caixa literal pra "coleção de superfícies" (caixa aberta feita de losangos), pra dizer plataforma aberta de criação, não só armazenamento. Logo do Paper em si: não conferido. | [It's Nice That](https://www.itsnicethat.com/news/dropbox-rebrand-collins-graphic-design-041017), [TechCrunch](https://techcrunch.com/2017/10/03/dropbox-brand-update-streamlines-its-logo-and-takes-aim-at-creatives/) (via resumo de busca) |
| Brasileiros | Não procurei com profundidade suficiente: nenhum app brasileiro de documento ou organização pessoal foi aberto. Não conferido. |  |

Padrão das respostas: nenhum desses usa diagrama de conexão. Todos escolhem **um objeto único e concreto** ou um **animal/mascote** (caixa, urso, elefante, pedra, livro). É o contrário do grafo: um objeto reconhecível pelo leigo, que a pessoa sabe nomear. O grafo de 5 nós é o único conceito abstrato da lista, e o mais próximo de dados e infraestrutura.

---

### Lacunas deste relatório

- Quase nenhuma contagem de cores por ilustração em fonte primária.
- Medium do Dropbox Design e da Evernote, Design Week, Fast Company e LinkedIn bloquearam a leitura (403). Itens que dependiam deles estão citados como "via resumo de busca".
- Logos de Kumu, Roam, Heptabase, Tana, Anytype, Capacities e logos de química: não conferidos.
- Nenhum teste com leigos sobre o que o símbolo comunica; a leitura de "software técnico" é inferência.
- App brasileiro de organização: não conferido.



## Parte 3: símbolos e fontes de identidades humanizadas, e o que é cara de IA em tipografia

Método: abri a página (WebFetch) antes de afirmar. Onde a página não abriu (403, 404, 429) ou só havia resultado de busca, está escrito. "Não conferido" = não consegui confirmar em página aberta. Observação: a ferramenta de leitura devolve resumo da página, não o texto bruto; por isso nada aqui é citação literal.

### Achado principal (leia primeiro)

1. Entre as marcas conferidas, o traço à mão quase sempre mora na ILUSTRAÇÃO, não no símbolo. O símbolo costuma ser geométrico (ponto, letra, losangos) ou um mascote. Nenhuma das marcas conferidas usa "objeto do dia a dia desenhado" como símbolo.
2. Mailchimp é o aviso: em 2018 apostou em ilustração expressiva feita caso a caso, e em 2020 a Dia removeu a camada de ilustração porque não escalava no produto. Fonte: https://dia.tv/project/mailchimp/
3. Dois símbolos de "ponto" existem em produtos de momento sensível: Headspace (ponto laranja com rosto) e Empathy (ponto final). Ambos são geométricos e funcionam pequenos.
4. O melhor encaixe com a ideia do Acervo (ponto azul em cada desenho) é Empathy + Headspace + Dropbox: símbolo geométrico simples convivendo com ilustração rabiscada.

---

### PARTE 1. Símbolos

Legenda: "à mão" = desenhado à mão de verdade; "geométrico" = construído; "?" = não conferido.

### 1. Mailchimp (2018, Collins + time interno)
- Símbolo: mascote Freddie (sempre piscando) + logotipo. Fontes: https://mailchimp.com/design/ (Freddie sempre ao lado do nome, sempre piscando) e https://www.itsnicethat.com/news/mailchimp-collins-brand-system-graphic-design-270918 (wordmark "chunky, off-kilter" no lugar do script; Freddie atualizado).
- À mão? Wordmark: Fonts In Use diz "hand-lettered logo" (https://fontsinuse.com/uses/39539/mailchimp-identity-2018-redesign). Outras fontes (Design Week, Its Nice That) não dizem se é à mão ou construído; tratar como "à mão segundo uma fonte". Ilustração: linhas pretas em estilo de expressão pessoal (Its Nice That, mesmo link).
- Conversa com a ilustração: tudo preto e branco com amarelo Cavendish de acento (https://mailchimp.com/design/ confirma o amarelo e o Peppercorn). O gesto: mascote rabiscado + ilustração solta, sistema de "personalidade excêntrica".
- Gesto em uma frase: um bichinho piscando que assina todo desenho feito por vários ilustradores.
- Aviso: em 2020 a camada de ilustração foi removida por exigir direção de arte sob medida a cada uso (https://dia.tv/project/mailchimp/).

### 2. Notion
- Símbolo: cubo com um N serifado. Fonte do logo é só terciária (sites de catálogo de logos, desconfiáveis, via busca): geométrico, contorno grosso. Não conferi página oficial. Marcado como "não conferido (oficial)".
- Ilustração: Roman Muradov, "ilustrações minimalistas com traço gestual", originalmente preto e branco; campanha nova acrescentou amarelo, azul e vermelho (https://www.notion.com/blog/the-thinking-behind-our-latest-brand-campaign). A página não diz literalmente "à mão", diz "drawings"/"sketches".
- Conversa: logo geométrico e fechado + desenho gestual solto. A página do blog sobre a identidade (https://www.notion.com/blog/making-the-brand) fala em biblioteca de "formas modulares digitais inspiradas em Tangram" para padrões e letras, ou seja, há dois sistemas convivendo.
- Gesto: cubo sóbrio como carimbo, personagens de traço preto como voz.

### 3. Headspace (refresh 2024, Italic Studio + time interno)
- Símbolo: o ponto laranja com sorriso (inspirado nas túnicas de meditação, segundo a marca). https://www.itsnicethat.com/articles/italic-studio-headspace-graphic-design-project-250424
- À mão? Não conferido. A página não diz se foi desenhado ou construído. Uma fonte de busca (Fabrik) diz que o ponto "não é um círculo perfeito, de propósito", não abri essa página, então: não conferido.
- Conversa: o sorriso é a raiz do sistema; os rostos ampliam a faixa emocional (estresse, tristeza, contentamento) e as curvas da tipografia ecoam o sorriso (mesma página).
- Gesto: um ponto com cara que vira todas as emoções do produto.

### 4. Farewill (2020, ilustradora Anna Charity)
- Símbolo: mascote Blob, "macio, protetor, amigável", com gato e tartaruga de apoio. https://farewill.com/blog/rebranding-death-how-farewill-is-using-design-to-change-the-way-the-world
- À mão? A página não diz. Não conferido. Ilustração foi escolhida em vez de foto de banco de imagem (mesma página).
- Observação: um resultado de busca descreve um símbolo "&" estilizado azul-marinho no logo (legenda do Creative Boom). Não abri essa página: não conferido. Design Week deu 403 (https://www.designweek.co.uk/issues/27-january-2-february-2020/rebranding-death-farewill-identity/), então a leitura do artigo não foi possível.
- Gesto: um personagem em forma de bolha que acompanha a conversa sobre morte com leveza.

### 5. Dropbox (2017, Collins + time interno)
- Símbolo: a caixa aberta virou losangos chapados (geométrico). Ilustração: esboço a lápis/grafite, "cru, inacabado", em contraste deliberado com o logo de blocos de cor. https://www.itsnicethat.com/news/dropbox-rebrand-collins-graphic-design-041017
- Conversa: contraste. Marketing pode ser mais ousado; produto fica no azul calmo.
- Gesto: símbolo de blocos fixos + esboços de lápis que mostram o trabalho em andamento.

### 6. Empathy (app para quando alguém morre; e-Types, Dinamarca)
- Símbolo: o ponto final ("full stop"), presente no logo, na comunicação e na tipografia, representa o fechamento. Geométrico (ponto). https://creativecircle.dk/?p=71356 e https://fontsinuse.com/uses/46147/empathy
- Ilustração: não conferido (as páginas não citam).
- Gesto: um ponto final que encerra a frase e simboliza o luto resolvido.
- Dado útil para a Lavínia: o site usa Inter, e a marca tem tipografia própria feita com a Playtype (mesma página do Fonts In Use).

### 7. QuintoAndar (2022, Estúdio Porto Rocha)
- Símbolo: logotipo tipográfico, conceito de "porta aberta" e planta baixa (https://www.quintoandar.com.br/newsroom/?p=1306). Se o logo é só tipográfico: segundo perfil de LinkedIn na busca, não conferido.
- Ilustração: "mais manual e tátil, com traços e preenchimentos imperfeitos e texturas variadas" (mesma página da newsroom, confirmado). À mão: sim, segundo a marca.
- Gesto: nome em tipo + ilustração imperfeita que dá calor.

### 8. Banco Inter (Brasil)
- Símbolo: o "&" de "Inter & Co", ponto focal que inspirou a tipografia Citrina (geométrico, influência de Futura; variável em peso e tamanho óptico). https://abduzeedo.com/node/88585
- Ilustração: sistema do Estúdio Caxa para o Super App com "super objetos" (objetos ampliados), "linhas orgânicas e humanizadas, texturas, sobreposição de cor e detalhes feitos à mão". Fonte: posts de LinkedIn do estúdio e de designers (resultado de busca, https://br.linkedin.com/in/fernandapiveta); não abri o case oficial: parcial.
- Gesto: símbolo geométrico fixo + objetos do cotidiano ampliados e texturizados.
- Relevância direta: é a única marca BR com "objeto do dia a dia" como motor da ilustração.

### 9. Nubank (refresh)
- Símbolo: o logo foi "refinado", versão preferida dentro de quadrado roxo; a tipografia NuSans (Display e Text) nasceu das curvas e do "laço" entre n e u do logo. https://blog.nubank.com.br/brand-refresh-como-renovamos-a-identidade-visual-do-nubank/
- À mão: a página não diz; ilustração: não mencionada.
- Útil: símbolo-letra dentro de um container (funciona em 16 px).

### 10. Are.na
- Símbolo: não conferido. A página abre só tipografia: Areal, revival do Arial feita pela Dinamo, com as "estrelas" do Are.na como caracteres (https://www.are.na/editorial/introducing-areal-are-nas-new-typeface). Não afirmo qual é o logo.

### 11. Gumroad
- Parcial: em 2022 trocou o selo "G" por logo só com o nome (Logos-World, via busca, não abri). Blog oficial "Exploring Gumroad's New Look" abriu vazio (https://gumroad.com/blog/p/exploring-gumroad-s-new-look). Ilustração e à mão: não conferido.

### 12. Gupy
- Mascote Gaia, "robozinha simpática" da versão de 2018 (https://www.gupy.io/blog/evolucao-da-marca-da-gupy). Se é à mão ou geométrico: a página não diz, não conferido.

### Não conferidos (sem página que abrisse ou sem fonte primária)
- Readwise: busca só trouxe sites de terceiros e homenagem de fã, nada oficial. Não conferido.
- Day One: busca só trouxe histórico de ícone (marcador branco, versão 3D). Sem guia de marca. Não conferido.
- Ever Loved: https://www.everloved.com/about/ deu 403; busca não achou case de marca. Não conferido.
- Cake (joincake.com): busca não achou case de identidade; atenção, brand.cake.com é de outra empresa (CAKE.com). Não conferido.
- Cora: Behance deu 403 (https://behance.net/gallery/182876455/Cora); busca só citou a campanha institucional com Tullece. Não conferido.

---

### Tabela: tipos de símbolo (só marcas conferidas, 12 linhas acima menos as 4 sem símbolo claro)

| Tipo de símbolo | Quantas | Quais |
|---|---|---|
| Mascote / personagem | 3 | Mailchimp (Freddie), Farewill (Blob), Gupy (Gaia) |
| Ponto (com ou sem rosto) | 2 | Headspace, Empathy |
| Letra ou glifo (N, &, n-u) | 3 | Notion (N no cubo), Inter (&), Nubank (n-u) |
| Forma abstrata geométrica | 1 | Dropbox |
| Só nome (wordmark) | 2 | QuintoAndar, Gumroad (parcial) |
| Rabisco / assinatura | 0 | nenhum encontrado |
| Objeto do dia a dia como símbolo | 0 | nenhum (Inter usa objetos só na ilustração) |

Quanto ao desenho do símbolo: geométrico confirmado ou provável em Empathy (ponto), Dropbox (losangos), Inter (&), Nubank (n-u); à mão só no wordmark do Mailchimp, e ainda assim segundo uma única fonte (Fonts In Use). Headspace, Farewill, Notion (oficial) e Gupy: não conferido.

### Quais funcionam em 16 px
Nenhuma fonte testou 16 px. A coluna abaixo é inferência minha pela forma, não afirmação das páginas.
- Funcionam: ponto (Headspace, Empathy), letra em container (Nubank, Notion N), "&" (Inter), losango simples (Dropbox).
- Mascote funciona se for silhueta simplificada: Mailchimp diz ter simplificado Freddie para uma cor (busca de Design Week/Creative Bloq, não confirmado em página aberta).
- Não funcionam: ilustração de objeto com traço fino e texturas, como o sistema do Inter e os esboços do Dropbox. Isso apoia usar o ponto azul #3A4DE8 como símbolo e o desenho só em tamanho grande.

### Os 5 gestos mais parecidos com o Acervo
1. Empathy: um ponto final como ideia central da marca, mais tipografia sob medida e Inter no site.
2. Headspace: um ponto que é a raiz de tudo, e a ilustração só amplia o que o ponto já diz.
3. Dropbox: símbolo geométrico fixo contra esboço de grafite, contraste de propósito.
4. Mailchimp: preto e branco com um acento de cor e um bichinho assinando; lição: a ilustração precisa de regra para não virar custo infinito.
5. Farewill: tema difícil (morte, papelada) tratado por ilustração e um personagem leve, sem foto.
Extras próximos: QuintoAndar (traço imperfeito sobre marca tipográfica) e Inter (objeto ampliado do cotidiano).

---

### PARTE 2. Fonte de título

### Marcas conferidas
| Marca | Família do título | Sob medida? | Serifa | Peso | Fonte |
|---|---|---|---|---|---|
| Mailchimp 2018 | Cooper BT Light (versão digital do Cooper Black) | Não, licenciada | Com serifa | Light | https://fontsinuse.com/uses/39539/mailchimp-identity-2018-redesign |
| Mailchimp depois | Means (Commercial Type, Greg Gazdowicz, redesenho do Cooper Old Style) | Sim, sob medida | Com serifa | não conferido | mesma página e https://dia.tv/project/mailchimp/ |
| Notion | NotionInter (corte próprio do Inter) e Lyon (serifada) | Parcial | Sem + com | não conferido | https://notion.notion.site/Typography-55a8984fad2f472eb14287b98d84010c (só lista os dois nomes; uso exato: não conferido) |
| Headspace 2024 | Tipografia própria da Colophon, baseada no Aperçu | Sim | Sem serifa | não conferido | https://www.itsnicethat.com/articles/italic-studio-headspace-graphic-design-project-250424 |
| Dropbox | Sharp Grotesk (Sharp Type), logotipo desenhado a partir dela | Família comprada, logotipo sob medida | Sem serifa | família de 259 fontes | https://www.itsnicethat.com/news/dropbox-rebrand-collins-graphic-design-041017 |
| Empathy | Empathy (com Playtype); Inter no site | Sim | não conferido | não conferido | https://fontsinuse.com/uses/46147/empathy |
| Inter (banco) | Citrina | Sim | Sem serifa (influência Futura) | variável em peso | https://abduzeedo.com/node/88585 |
| Nubank | NuSans Display e Text | Sim | não conferido | não conferido | https://blog.nubank.com.br/brand-refresh-como-renovamos-a-identidade-visual-do-nubank/ |
| Are.na | Areal (Dinamo, revival do Arial) | Sim | Sem serifa | não conferido | https://www.are.na/editorial/introducing-areal-are-nas-new-typeface |
| Gumroad | Mabry (Typewolf, 2021); ABC Favorit só em fonte não oficial | Não | Sem serifa | não conferido | https://www.typewolf.com/site-of-the-day/fonts/mabry |
| Farewill, QuintoAndar, Gupy, Cora, Readwise, Day One, Ever Loved, Cake | não conferido | | | | |

Leitura: das conferidas, sob medida pesa (Means, Headspace, Empathy, Citrina, NuSans, Areal). Serifadas só em Mailchimp (Cooper, Means) e Notion (Lyon). A única que combina traço quente de serifa suave com ilustração à mão é o Mailchimp de 2018.

### O que designers chamam de "cara de IA" em tipografia (2024 a 2026)
Ressalva: quase tudo vem de blogs de agência e de produto, não de pesquisa. Nenhuma fonte diz que Inter sozinha prova que um site é de IA.

1. Inter em tudo, sobretudo no título centralizado do herói. "A Helvetica da era dos LLMs." https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it . Também https://www.925studios.co/blog/ai-slop-design-tells (virou padrão por ser a fonte de interface mais comum no treino do modelo) e https://uxskill.laithjunaidy.com/blog/why-ai-uses-inter-font.html (Tailwind UI, Vercel e shadcn usam Inter).
2. O problema é o default sem decisão, não Inter. https://www.bruvora.com/blog/stop-ai-slop-typography (Inter pode ficar no corpo) e https://maxiality.com/how-to-spot-an-ai-generated-website/ (Linear usa Inter com sistema deliberado). Isso protege a escolha dela de Inter no corpo, número e rótulo.
3. Uma fonte só para tudo, sem hierarquia, pesos e espaçamento padrão. https://www.bruvora.com/blog/stop-ai-slop-typography
4. Combinações repetidas: Space Grotesk, Instrument Serif, Geist. https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it . A própria Anthropic diz que o modelo ainda converge para Space Grotesk "entre gerações" e lista Inter, Roboto, Arial e fonte do sistema como genéricas: https://claude.com/blog/improving-frontend-design-through-skills
5. Serifa de contraste alto grande no título + fundo creme + acento terracota, e palavra isolada em itálico serifado ou cor no título, repetida em todo título. https://falia.co/en/insights/web-design/spot-ai-built-website/ , https://maxiality.com/how-to-spot-an-ai-generated-website/ , https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it (padrão 3). Atenção: isso significa que trocar a grotesca por serifa de alto contraste também vira clichê em 2026.
6. Rótulo em caixa alta com espaçamento largo acima de todo título ("eyebrow"), às vezes em mono. https://maxiality.com/how-to-spot-an-ai-generated-website/ (autor contou 313 em 105 páginas do próprio site) e https://falia.co/en/insights/web-design/spot-ai-built-website/
7. Ponto médio (o caractere de ponto no meio da linha) como separador de detalhes: listado como padrão do Claude em 2026 na falia: https://falia.co/en/insights/web-design/spot-ai-built-website/ . O sitepeel usa esse ponto na própria linha de autor mas não o classifica como tell: https://sitepeel.dev/guides/check-if-website-looks-ai-generated/ . Evidência fraca e de uma fonte só.
8. Travessão: sinal de texto, não de fonte; fraco sozinho. https://falia.co/en/insights/web-design/spot-ai-built-website/ (cita análise da Economist de julho de 2026 que não verifiquei), https://maxiality.com/how-to-spot-an-ai-generated-website/ ("sinal fraco").
9. Seta no fim de link e botão, preto levemente tingido, texto com gradiente. https://falia.co/en/insights/web-design/spot-ai-built-website/ ; gradiente no título também em https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
10. Sans geométrica macia e arredondada "que parece saída de um prompt" e blanding: https://www.whatfontis.com/blog/designers-are-punishing-ai-fonts-in-2026-and-its-making-type-more-human/ e https://www.dandad.org/insights/features/beyond-sans-serif-how-type-can-move-blanding-awards-insights (Paul Barnes, da Commercial Type, diz que o público quer algo mais "macio" e "brincalhão"; Chobani 2018 com serifa macia citada como saída).

Não conferido: "grotesca larga/expandida" como sinal de IA. Procurei e achei apenas um artigo que trata fontes largas como tendência neobrutalista, sem ligar a IA: https://webdesign.tutsplus.com/wide-fonts-trend-in-web-design--cms-108264a (título só; não abri). Então não dá para afirmar com fonte que Archivo Expanded "tem cara de IA", só que é fonte larga de tendência e que a Lavínia reagiu a ela.

Também não conferido: Creative Bloq sobre "marcas de IA e serifas" (https://www.creativebloq.com/design/fonts-typography/why-ai-brands-are-obsessed-with-serif-fonts): só abriu o cabeçalho (6 mai 2026, "tendência de tipos humanos", legenda dizendo que o Claude usa serifa na interface e nos anúncios).

### Fontes gratuitas candidatas para título com Inter no corpo
Critérios: licença OFL conferida via API da Fontsource (https://api.fontsource.org/v1/fonts/NOME) e repositório do autor; subconjuntos latin e latin-ext (cobrem a escrita do português; inferência minha: testar com "Ação, órfã, não, é, ç, õ" antes de fechar). Nenhuma fonte abaixo tem fonte independente dizendo "combina com Inter"; o único dado de pareamento é a Typewolf (https://typewolf.com/google-fonts) que não sugere pares. O raciocínio de combinar vem da regra de contraste de pares da Anthropic (https://claude.com/blog/improving-frontend-design-through-skills: serifa com sans geométrica) e de https://uxskill.laithjunaidy.com/blog/why-ai-uses-inter-font.html (serifa para texto, grotesca para rótulo).

1. Fraunces (OFL 1.1, latin + latin-ext + vietnamita, 9 pesos, variável)
   - Por quê: serifa suave "Old Style" inspirada em Windsor, Souvenir e na série Cooper, a mesma família do Cooper do Mailchimp 2018. Eixos SOFT e WONK; deixe WONK desligado para ficar calmo e preciso. https://github.com/undercasetype/Fraunces
   - Onde vi: Typewolf, nº 16 e "amigável para texto" (https://typewolf.com/google-fonts).
   - Cuidado: no máximo peso médio, sem itálico em palavra solta.
2. Newsreader (OFL 1.1, latin + latin-ext + vietnamita, variável, pesos 200 a 800)
   - Por quê: feita para leitura longa em tela, tom editorial calmo, contraste moderado, o mais "preciso" da lista. https://github.com/productiontype/Newsreader (Production Type).
   - Onde vi: Typewolf cita entre os "lançamentos novos, muito bons" (sem exemplos): https://typewolf.com/google-fonts
3. Young Serif (OFL 1.1, latin + latin-ext, só peso 400)
   - Por quê: serifa old style com b e f arredondados, "terna e generosa"; é a mais "humana" e menos usada pelos sites de IA. Autor Bastien Sozeau (NoirBlancRouge). https://github.com/noirblancrouge/YoungSerif
   - Onde vi: repositório do autor e API Fontsource; não aparece na lista da Typewolf. Peso único: só serve para título curto.
4. Bricolage Grotesque (OFL 1.1, latin + latin-ext + vietnamita, variável com peso, largura e tamanho óptico)
   - Por quê: grotesca com personalidade (inspirada em Antique Olive e Grotesque Nº9, "ink traps" exagerados em tamanhos pequenos). Mathieu Triay. https://github.com/ateliertriay/bricolage
   - Onde vi: sugerida como fonte de título pela https://www.bruvora.com/blog/stop-ai-slop-typography e citada pela Typewolf. Risco: está em alta, vira clichê rápido.
5. Source Serif 4 (OFL 1.1, latin + latin-ext + vietnamita, variável, pesos 200 a 900)
   - Por quê: serifa neutra e precisa, a mais sóbria para um app de papelada; a Typewolf lista a versão Pro (nº 14) como amigável para texto: https://typewolf.com/google-fonts . Fica ao fundo, sem gesto de desenho.
   - Cuidado: justamente por ser neutra, pode parecer padrão.

Não recomendar: Instrument Serif (citada como combinação repetida de site de IA em https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it), Space Grotesk, Geist, Playfair Display (apontada como alternativa pelo bruvora, mas é de alto contraste e entra no padrão serifa grande de título).

Observação sobre "traço seco à mão": nenhuma fonte candidata é desenhada à mão de verdade; Fraunces e Young Serif são as que carregam calor de mão (curvas macias) sem virar fonte manuscrita.

### Páginas que não abriram
- https://www.designweek.co.uk/issues/27-january-2-february-2020/rebranding-death-farewill-identity/ (403)
- https://www.designweek.co.uk/issues/1-7-october-2018/mailchimp-rebrand-aims-to-unify-bran (403)
- https://collins.co/mailchimp (404)
- https://www.sharptype.co/case-studies/dropbox (429)
- https://behance.net/gallery/182876455/Cora (403)
- https://www.everloved.com/about/ (403)
- https://www.creativebloq.com/news/mailchimp-rebrand-does-away-with-script-wordmark e https://www.creativebloq.com/design/fonts-typography/why-ai-brands-are-obsessed-with-serif-fonts (só cabeçalho)
- Páginas oficiais de guia do Notion (conteúdo vazio no leitor) e Google Fonts "about" (renderização por JavaScript, sem conteúdo)


# Guia "Ação de despejo", pesquisa, consulta em 03/12/2026

Pesquisa nova (guia só do site). Plano de SEO, fila 3.2 ("ação de despejo", 240 sugestões do autocompletar). Visão do inquilino e do dono do imóvel. Nenhum valor de aluguel, caução ou honorário é calculado.

Como li:

1. Lei 8.245/1991 (Lei do Inquilinato): li no próprio texto a cópia local `~/Developer/leis-brasil/federal/leis-ordinarias/1991/lei-8245-1991-10-18.md` (versão "compilada (texto vigente)", baixada de normas.leg.br em 13/10/2026), arts. 4º, 5º, 8º, 9º, 39, 40, 45 a 66.
2. Planalto, `https://www.planalto.gov.br/ccivil_03/leis/l8245.htm`: o `curl` direto teve a conexão derrubada (como nas outras levas); li pelo WebFetch com citação curta e resumo dos arts. 5º, 9º, 46, 57, 59, 61, 62, 63, 65 e 66. Bateu com a cópia local, e nenhum desses dispositivos tem redação posterior à Lei 12.112/2009. Pela regra do AGENTS.md, o resumo do WebFetch conta como conferência, não como leitura: a leitura é a da cópia local.
3. Lei 9.099/1995, art. 3º, III, na cópia local `~/Developer/leis-brasil/federal/leis-ordinarias/1995/lei-9099-1995-09-26.md` (o guia do Juizado já tinha lido no Planalto e na Câmara em 29/11/2026).

## Motivos (arts. 4º, 5º, 8º, 9º, 40, 46, 47, 56 e 57)

- `[li na fonte]` Art. 5º: seja qual for o fundamento do término da locação, a ação do locador pra reaver o imóvel é a de despejo. Art. 58, II: foro do lugar do imóvel, salvo se o contrato elegeu outro. Sem prazo.
- `[li na fonte]` Art. 4º: durante o prazo do contrato o locador não pode reaver o imóvel. Art. 9º: a locação pode ser desfeita por mútuo acordo, infração legal ou contratual, falta de pagamento do aluguel e encargos, e reparações urgentes determinadas pelo poder público. Sem prazo.
- `[li na fonte]` Art. 46: contrato escrito de 30 meses ou mais termina no fim do prazo sem aviso; § 1º, inquilino que fica mais de 30 dias sem oposição prorroga por prazo indeterminado; § 2º, prorrogado, o locador denuncia a qualquer tempo, com 30 dias pra desocupar. O § 2º não fala em "por escrito". Legal, 30 dias.
- `[li na fonte]` Art. 47: contrato verbal ou escrito de menos de 30 meses prorroga sozinho; retomada só nos casos do art. 9º, extinção do contrato de trabalho ligado à moradia, uso próprio, do cônjuge ou companheiro, ou de ascendente ou descendente sem imóvel próprio, demolição ou obra aprovada que aumente a área em 20%, ou vigência ininterrupta de mais de 5 anos. Legal.
- `[li na fonte]` Art. 8º: imóvel vendido, o adquirente denuncia com 90 dias pra desocupar, salvo contrato por prazo determinado com cláusula de vigência em caso de alienação e averbado na matrícula; § 2º, a denúncia tem de ser feita em 90 dias do registro. Legal.
- `[li na fonte]` Art. 40, parágrafo único: o locador pode notificar pra apresentar nova garantia em 30 dias, sob pena de desfazimento. Art. 59, § 1º, VII: cabe liminar. Legal.
- `[li na fonte]` Art. 57: contrato por prazo indeterminado pode ser denunciado por escrito, com 30 dias pra desocupar. **Atenção: o art. 57 fica na Seção III, "Da locação não residencial"** (depois do art. 56). Pra moradia, o prazo de 30 dias da denúncia vazia é o do art. 46, § 2º. O guia mostra o art. 57 só como regra do imóvel comercial.

## Falta de pagamento (art. 62)

- `[li na fonte]` Inciso I: pedido de rescisão pode vir junto com a cobrança; locatário citado pra rescisão, locatário e fiadores pra cobrança. Sem prazo.
- `[li na fonte]` Inciso II: locatário e fiador evitam a rescisão pagando, em 15 dias contados da citação, o débito atualizado por depósito judicial, com aluguéis vencidos até o depósito, multas, juros, custas e honorários de 10% se o contrato não disser outro. Legal, 15 dias.
- `[li na fonte]` Inciso III: complemento do depósito em 10 dias contados da intimação; inciso IV, sem complemento, a ação segue pela diferença. Legal, 10 dias.
- `[li na fonte]` Inciso V: aluguéis que vencem até a sentença são depositados. Sem prazo.
- `[li na fonte]` Parágrafo único: não se admite a emenda da mora se usada nos 24 meses anteriores à ação. Legal.

## Liminar (art. 59)

- `[li na fonte]` § 1º: liminar pra desocupação em 15 dias, sem ouvir a outra parte, com caução de 3 meses de aluguel, quando o fundamento for exclusivamente um dos incisos I a IX (acordo escrito com 2 testemunhas e prazo mínimo de 6 meses; fim do contrato de trabalho; temporada, ação em até 30 dias; morte do locatário sem sucessor; sublocatário; reparos urgentes; falta de nova garantia; fim da locação não residencial, ação em até 30 dias; falta de pagamento em contrato sem garantia). Legal, 15 dias.
- `[li na fonte]` § 3º: no caso do inciso IX, o locatário evita a rescisão e a liminar depositando tudo dentro dos 15 dias. Legal.

## Concordância (art. 61)

- `[li na fonte]` Nas ações do art. 46, § 2º, e do art. 47, III e IV, se o locatário concorda em sair no prazo da contestação, o juiz dá 6 meses contados da citação; saindo no prazo, fica isento das custas e dos honorários de 20%. Legal, 6 meses.
- `[li na fonte]` Lei 9.099/1995, art. 3º, III: a ação de despejo pra uso próprio é causa do Juizado Especial Cível. Sem prazo.

## Sentença e execução (arts. 58, 63 a 66)

- `[li na fonte]` Art. 63, caput: mandado de despejo com 30 dias pra desocupação voluntária. § 1º: 15 dias se passaram mais de 4 meses entre a citação e a sentença, ou se o despejo foi pelo art. 9º ou pelo art. 46, § 2º. Legal. (O passo do app "Depois da sentença: 30 dias, ou 15, pra sair" cita só o art. 9º e os 4 meses; o caso do art. 46, § 2º, não aparece lá.)
- `[li na fonte]` Art. 58, V: recurso contra a sentença só com efeito devolutivo. Art. 64: execução provisória depende de caução de 6 a 12 aluguéis, salvo nas ações do art. 9º. Sem prazo.
- `[li na fonte]` Art. 65: findo o prazo, contado da notificação, despejo com força se preciso; § 1º, móveis com depositário; § 2º, não se executa até o 30º dia depois da morte de cônjuge, ascendente, descendente ou irmão de quem mora no imóvel. Legal, 30 dias.
- `[li na fonte]` Art. 66: imóvel abandonado depois da ação, o locador pode se imitir na posse. Sem prazo.

## Conferência com outros textos do repositório

- Os prazos batem com os passos de despejo do app (`app/src/data/guias/aluguel.ts`, consulta de 29/11/2026): 15 dias da citação (art. 62), liminar de 15 dias sem garantia (art. 59, § 1º, IX, e § 3º), 30 ou 15 dias depois da sentença (art. 63), 30 dias pela morte na família (art. 65, § 2º).

## Não verificado

- Se os prazos contam em dias corridos ou úteis: a Lei do Inquilinato não diz, e o CPC não foi lido pra este guia.
- Custas e honorários de cada caso.
- Decisões de tribunal sobre despejo (pessoa vulnerável, suspensão em pandemia já encerrada): nenhuma lida.
- Locação por temporada, de escolas, hospitais e entidades religiosas (art. 63, §§ 2º e 3º): só citadas.
- Leis estaduais e municipais e o funcionamento de cada fórum.

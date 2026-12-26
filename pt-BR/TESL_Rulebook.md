# The Elder Scrolls: Legends · Regras do Jogo

Jogo original · edição 1.0 · reconstrução não oficial. Referências no formato 104.4d levam a regras. As designações A-105 e B-911 levam a uma análise e a uma questão em aberto. Exemplos e notas esclarecem os limites das regras.

Sobre esta edição. Esta é uma tradução do texto original em inglês da edição 1.0; ela acompanha o texto em inglês linha por linha. Os números das regras, os números das análises e das questões e os identificadores das fontes são os mesmos em todos os idiomas. Os nomes de cartas, recursos e termos do jogo são os nomes oficiais do cliente do jogo neste idioma, retirados dos seus arquivos de localização; quando o cliente não tem um nome neste idioma, o nome em inglês é mantido. As palavras When e After, as citações de fontes em inglês e os textos dos links são deixados em inglês. O registro de fontes e as páginas complementares estão disponíveis apenas em inglês. O índice de termos é ordenado alfabeticamente, por isso a sua ordem difere da do índice em inglês.

Depois de cada regra, uma linha informa quão bem ela está fundamentada. Provado: a publicadora, um desenvolvedor ou o próprio texto do cliente o afirma, ou isso é visto em uma gravação do cliente original, ou é lido no código do cliente e pelo menos uma fonte independente concorda. Deduzido: decorre de indícios indiretos, apenas da wiki de referência ou das palavras de jogadores, ou é uma definição editorial. Desconhecido: ninguém o estabeleceu. O estado refere-se à afirmação principal; uma parte mais fraca é indicada na linha. Os identificadores levam às próprias fontes; o registro descreve cada uma delas.

As notas com citações e dúvidas estão em um documento separado, [Evidence](../en/TESL_Evidence.html). Tudo o que não está resolvido está em uma única lista, [Open questions](../en/TESL_Open_questions.html).

## Sumário

1. Conceitos básicos
2. Cartas e características
3. Tipos de carta
4. Áreas e zonas
5. Turno e combate
6. Jogadas, habilidades e efeitos
7. Ações e estados do jogo
8. Recursos e mecânicas

## 1. Conceitos básicos

### 100. Abrangência

**100.1** O livro de regras descreve uma partida de dois jogadores do The Elder Scrolls: Legends original na edição tardia das regras, incluindo a atualização 2.16.

> **Deduzido.** Declaração editorial sobre o alcance do livro de regras. Nenhuma fonte o declara.

**100.2** Se um modo define zonas especiais, valores iniciais, composição do deck ou o objetivo do jogo, as condições indicadas se aplicam a esse modo.

> **Deduzido.** Princípio geral editorial sobre os modos de jogo. Nenhuma fonte o declara desta forma.

**100.2a** A condição de quebra-cabeça “vencer neste turno” limita o tempo para alcançar a vitória. Uma partida normal não tem esse limite.

> **Provado.** Um artigo oficial diz que um quebra-cabeça pode exigir vencer em um único turno. A observação sobre uma partida normal é editorial.　[E401](https://web.archive.org/web/20201109041235/https://legends.bethesda.net/en/article/5QNbW0yNPyy0ue0wyK4Oe8/introducing-puzzle-sets)

### 101. Aplicação das regras

**101.1** Se uma instrução de uma carta altera uma regra geral, a alteração se aplica dentro dos limites indicados na carta.

> **Deduzido.** Princípio geral editorial de que o texto das cartas altera as regras gerais. Nenhuma fonte o declara.

**101.1a** A permissão para realizar uma ação fora do seu momento normal altera apenas o momento da sua realização. Os demais requisitos permanecem, exceto aqueles que o efeito também altera.

> **Deduzido.** Generalização editorial, ilustrada por Profecia. Nenhuma fonte a declara como regra geral.

> **Exemplo.** Profecia permite que a carta comprada por uma runa seja jogada imediatamente e de graça. As restrições à escolha de um alvo permanecem. Ver 703.2.

**101.2** Quando uma habilidade é verificada, todas as condições do seu texto são levadas em conta, incluindo o jogador, a fonte do evento, a área e o turno indicado.

> **Deduzido.** Princípio editorial de leitura do texto das cartas. Nenhuma fonte o declara como regra geral.

**101.2a** Se uma habilidade especifica uma forma particular de realizar uma ação, alcançar o mesmo resultado de outra forma não cumpre, por si só, a condição.

> **Deduzido.** Generalizado a partir de alguns casos: a wiki de referência sobre Perícia e uma distinção oficial entre Jogar e Invocar para missões.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Exemplo.** Se for exigido jogar um item, equipar por meio da habilidade de uma criatura não conta. Ver 601.3.

**101.3** Se vários efeitos se aplicam a um mesmo evento, o jogo determina a ordem deles. Para combinações conhecidas, aplicam-se os esclarecimentos em 604 e 605.

> **Provado.** Notas de atualização oficiais falam da ordem de classificação e da prioridade dos efeitos que o jogo estabelece. O código do cliente tem uma comparação para essa ordem; o seu uso não é visto.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [CC08](TESL_client_code.txt)

### 102. Jogadores e controle

**102.1** Cada jogador tem um oponente. O jogador cujo turno está em andamento é considerado o jogador ativo.

> **Deduzido.** Definição editorial de oponente e de jogador ativo. Nenhuma linha do registro a declara.

**102.2** O controlador de uma carta em jogo é o jogador de cujo lado ela está. As palavras “you” e “your” em uma habilidade em jogo referem-se ao seu controlador.

> **Deduzido.** Definição editorial de controlador. O código do cliente mostra apenas que o retorno à mão segue o controlador atual.　[CC10](TESL_client_code.txt)

**102.2a** Criaturas aliadas estão sob o controle do jogador indicado. Criaturas inimigas estão sob o controle do oponente desse jogador.

> **Deduzido.** Definição editorial de criaturas aliadas e inimigas. Nenhuma linha do registro a declara.

**102.2b** Quando o controle muda, as verificações seguintes de a qual lado uma carta pertence são feitas de acordo com o novo controle. Ver 404 e 502.3.

> **Deduzido.** Generalizado a partir de casos isolados: um Vivec roubado deixa de proteger o seu antigo lado em uma gravação, e o código devolve uma carta ao seu controlador atual.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [CC10](TESL_client_code.txt)

### 103. Preparação da partida

**103.1** Em uma partida normal, cada jogador começa com 30 de saúde, cinco runas e três cartas na mão.

> **Provado.** Gravações mostram 30 de saúde e três cartas iniciais. A parte sobre as cinco runas baseia-se na wiki de referência.　[E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s) · [H66](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**103.1a** O cliente informa a cada jogador quem começa: “YOU GO FIRST” ou “YOU GO SECOND”. Em uma gravação, a mensagem está na tela enquanto a mão inicial está sendo substituída (H66). A forma como o primeiro jogador é escolhido não é declarada nas linhas do registro disponíveis.

> **Provado.** As duas mensagens estão no texto do cliente, e gravações as mostram durante a substituição.　[H66](../en/TESL_Solo_2023.html) · [E33](TESL_client_strings.txt) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s)

**103.2** Antes do primeiro turno, cada jogador pode, uma vez, escolher qualquer número de cartas iniciais para substituir. É permitido manter a mão inteira.

> **Provado.** Gravações e o texto do cliente mostram a substituição das cartas escolhidas e o botão Manter as cartas.　[H66](../en/TESL_Solo_2023.html) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s) · [E33](TESL_client_strings.txt)

**103.2a** A substituição da mão inicial tem tempo limitado: o cliente mostra “Time remaining”. Desde a versão 2.6, esse temporizador é desativado nas Challenge Matches. Ver 107.2.

> **Provado.** O texto do temporizador está no arquivo do cliente, e a mudança na 2.6 é uma nota de atualização. A duração dos temporizadores não é informada.　[E33](TESL_client_strings.txt) · [E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538)

**103.2b** Desde a versão 2.2.1, uma carta separada na substituição não pode ser comprada de volta na mesma substituição. Outra cópia dessa carta que estava no deck pode ser comprada.

> **Provado.** Declarado pela nota de atualização 2.2.1. Contradito pela lembrança de um jogador: E239.　[E48](https://en.uesp.net/wiki/Legends:Patch/2.2.1) · [E350](https://discord.com/channels/186207370303504384/186207370303504384/226109422676475905) · [E239](https://discord.com/channels/186207370303504384/186207370303504384/525753460885553164) · [E72](https://discord.com/channels/186207370303504384/620315959730765846/632626131484278816)

**103.3** O segundo jogador recebe o Anel de Magia com três usos. Ver 106.3.

> **Provado.** Um artigo oficial dá ao segundo jogador um anel com três usos, e gravações o mostram.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [H66](../en/TESL_Solo_2023.html) · [E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s)

**103.4** Cada jogador realiza a compra normal também no seu primeiro turno. Ver 500.

> **Provado.** Os desenvolvedores declaram que cada jogador compra uma carta no primeiro turno.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

### 104. Fim da partida

**104.1** Em uma partida de dois jogadores, a vitória de um deles encerra a partida. Os fundamentos da vitória podem ser a derrota do oponente ou um efeito que conceda a vitória diretamente.

> **Provado.** Gravações mostram a partida terminando com uma vitória. As vitórias diretas vêm de textos de cartas citados pela wiki de referência.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.1a** Se um jogador desiste, a partida termina com a vitória do oponente, independentemente da saúde do jogador que desistiu e da proteção de Vivec.

> **Provado.** O código do cliente encerra imediatamente uma partida em que houve desistência e não verifica a proteção contra derrota; o cliente tem um texto para uma partida com desistência (E33). A parte sobre Vivec baseia-se no código; uma gravação é compatível com ela, mas não mostra a causa (E32).　[CC05](TESL_client_code.txt) · [E33](TESL_client_strings.txt) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5)

**104.1b** Se um jogador é desconectado e não se reconecta antes de passarem três dos seus próprios turnos, o cliente desiste da partida por esse jogador, e o oponente vence. Os desenvolvedores declaram isso desde a versão 2.5. Por inferência a partir de uma gravação, a proteção de Vivec não o impede.

> **Provado.** Uma nota de atualização declara a desistência automática após três turnos. A parte sobre Vivec é inferida.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E402](TESL_sources.html#E402) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E294](https://discord.com/channels/186207370303504384/186207370303504384/507876571349254144)

> **Nota.** O cliente também pode desconectar um jogador por inatividade (E41).

**104.2** Um jogador vence a partida com base em um dos seguintes fundamentos, além da desistência sob 104.1a e da desistência automática sob 104.1b.

> **Deduzido.** Introdução editorial à lista dos fundamentos de vitória.

**104.2a** O oponente perde a partida, e o jogador não a perde ao mesmo tempo. Ver 104.3. Se a condição de derrota for cumprida por ambos os jogadores ao mesmo tempo, aplica-se 104.6.

> **Provado.** Gravações mostram um jogador vencendo quando apenas o oponente perde.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s)

**104.2b** É executado um efeito que instrui esse jogador a vencer a partida. Essa vitória não exige que a condição de derrota do oponente seja cumprida antes.

> **Provado.** O código do cliente tem um efeito que vence a partida; um texto de carta citado pela wiki de referência diz “you win the game” (H24). Não há no registro nenhuma gravação de uma vitória desse tipo.　[CC05](TESL_client_code.txt) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H24](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/)

**104.3** Um jogador perde a partida nos seguintes casos, a menos que o resultado seja impedido.

> **Deduzido.** Introdução editorial à lista dos casos de derrota.

**104.3a** A saúde do jogador é zero ou menor que zero.

> **Provado.** Gravações mostram um jogador perdendo com saúde zero ou menor.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis)

**104.3b** Se um jogador precisa comprar uma carta de um deck vazio e, no momento dessa tentativa, não tem runas intactas, a saúde desse jogador é reduzida a zero e aplica-se 104.3a. Um deck vazio não causa, por si só, a derrota. Ver 701.

> **Provado.** Gravações mostram a saúde caindo para 0 em uma compra de um deck vazio sem runas. O código do cliente e a wiki de referência concordam.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis) · [CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**104.4** O efeito de Vivec protege o seu controlador de perder sob 104.3 enquanto a habilidade de Vivec está em vigor e esse jogador controla pelo menos uma criatura com o estado Exaltada. O texto da carta é mais amplo: “you can’t lose the game”. Os limites da proteção em relação a uma vitória direta do oponente são dados em 104.4d.

> **Provado.** O texto da carta dá a proteção com uma criatura Exaltada, e gravações mostram o jogo continuando sob ela.　[X11](https://legends-decks.com/archives/29387) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**104.4a** A condição pode ser cumprida pelo próprio Vivec ou por outra criatura. A presença de uma habilidade Exaltar em uma carta sem que ela ganhe o estado Exaltada não basta. Ver 804.1.

> **Provado.** O texto da carta exige qualquer criatura Exaltada. Uma nota de atualização também menciona Vivec com outra criatura Exaltada.　[X11](https://legends-decks.com/archives/29387) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Exemplo.** Na solução do quebra-cabeça D08, um jogador com 1 de saúde e Vivec em jogo primeiro paga para Exaltar no Guardião de Enamor, depois joga Alit Afligido e continua a partida.

**104.4b** A proteção preserva a possibilidade de continuar a partida com saúde não positiva. O jogador ainda sofre dano, e a saúde do jogador pode ser negativa.

> **Provado.** Gravações mostram saúde negativa sob a proteção; notas de atualização e um artigo de ajuda dizem o mesmo.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [N07](https://web.archive.org/web/20200921181740id_/https://help.bethesda.net/app/answers/detail/a_id/43060/~/why-did-i-lose-a-match-when-my-opponent-had-negative-health-in-the-elder) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s)

**104.4c** Se a proteção terminou e a saúde do jogador ainda não excede zero, aplica-se 104.3a. Não é necessário novo dano para isso.

> **Provado.** Uma gravação mostra a derrota imediata quando a criatura protetora é roubada com saúde negativa, sem novo dano.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E252](https://discord.com/channels/186207370303504384/186207370303504384/548040814551629824) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**104.4d** A proteção contra derrota não impede o controlador de Vivec de vencer. Também não impede uma vitória direta do oponente sob 104.2b. Para União de Casas, um jogador que testou o par e um que perdeu uma partida dessa forma relatam isso. Para Jarl Balgruuf também há um que o testou e um que perdeu. Para O tempo está acabando!, a wiki de referência afirma isso. Não há gravações.

> **Deduzido.** Baseia-se em relatos de jogadores, na wiki de referência e em uma solução escrita de quebra-cabeça. Não há gravações.　[H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [H80](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [H20](https://en.uesp.net/wiki/Legends:Vivec) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Exemplo.** A tem −2 de saúde, Vivec está em vigor. A pode vencer com um ataque normal se B perder. Se B cumprir a condição de União de Casas, B vence. Se, em vez disso, B remover a habilidade do único Vivec com Silêncio, A perde sob 104.3a na ausência de outra proteção.

**104.4e** Desde a versão 2.15, o acionamento de Coração Mecânico não cancela a proteção de Vivec. Se a saúde cair a zero novamente e as condições de 104.4 ainda forem cumpridas, o jogador continua a partida. Antes da 2.15, o jogador podia perder nesse caso.

> **Provado.** A nota de atualização 2.15 corrige a derrota com um Vivec ativo após Coração Mecânico. Não há gravação.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

**104.4f** Desde a versão 2.9, o Coração Mecânico invocado enquanto a saúde do seu controlador é 0 ou menor sob a proteção de Vivec é acionado imediatamente.

> **Provado.** A nota de atualização 2.9 declara o acionamento imediato. Não há gravação da 2.9 ou posterior.　[H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [E309](https://discord.com/channels/186207370303504384/186207370303504384/429697537864368138)

**104.5** As condições das cartas que concedem a vitória diretamente são verificadas no momento que elas especificam.

> **Deduzido.** Generalização editorial a partir das cartas de vitória.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.5a** União de Casas verifica, quando a ação é executada, se todos os cinco atributos estão representados entre as cartas em jogo do jogador que a jogou. Se estiverem, esse jogador vence. Ver 105 e 403.

> **Deduzido.** O texto da carta é conhecido apenas por um catálogo de cartas; um jogador e uma solução escrita de quebra-cabeça concordam. Não há gravação.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**104.5b** Jarl Balgruuf verifica, no início do turno do seu controlador, se as zonas desse jogador estão cheias. Se estiverem, esse jogador vence. Encher as zonas durante um turno não concede, por si só, a vitória. Ver 402.2.

> **Deduzido.** O texto da carta é conhecido apenas por um catálogo de cartas; um jogador relata uma derrota desse tipo. Não há gravação.　[W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/)

**104.6** Se um efeito reduz simultaneamente a saúde de ambos os jogadores a zero ou menos, a proteção em vigor é aplicada a cada jogador separadamente. Se apenas um jogador se enquadrar na condição de derrota, aplica-se 104.2a.

> **Deduzido.** Generalização editorial. A aplicação da proteção a cada jogador separadamente não foi observada diretamente.

**104.6a** Se ambos os jogadores se enquadrarem na condição de derrota, perde o jogador cuja saúde após o efeito for menor. Com saúde igual, vence o jogador cujo efeito causou isso, se isso aconteceu no turno desse próprio jogador.

> **Provado.** Gravações mostram tanto o caso desigual quanto o igual no turno do jogador que age. Contradito pela lembrança de um jogador: E13.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E122](https://www.youtube.com/watch?v=Ij8XlyH-DPs&t=159s) · [E121](https://www.youtube.com/watch?v=0TBHAIveT7U&t=234s) · [X09](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [E278](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E13](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/)

> **Exemplo.** Cliente 2.10–2.11, turno de A. A com 2 de saúde joga Alit Afligido contra B com 2 de saúde. Ambos ficam com 0, A vence. Se A tivesse 1 de saúde, após o Alit A teria −1 contra 0, e A perderia.

**104.7** O cliente tem textos que nomeiam o motivo de uma derrota. Eles distinguem a derrota causada pelo oponente, o fim das cartas, o fim do tempo e a desistência.

> **Provado.** Os textos de derrota estão no arquivo de localização do cliente. Quando cada um é mostrado não foi observado.　[E33](TESL_client_strings.txt)

**104.7a** O cliente também tem um texto para uma partida que termina em empate: “The game ended in a draw.” Nenhuma partida com esse resultado foi observada, e não está estabelecido quando o cliente usa o texto. Ver 104.6 e B-935.

> **Provado.** O texto de empate está no arquivo de localização do cliente. Nenhuma partida com uma tela de empate foi observada.　[E33](TESL_client_strings.txt)

### 105. Atributos

**105.1** O jogo tem cinco atributos — Força, Inteligência, Determinação, Agilidade e Resistência. Uma carta neutra não adiciona um atributo.

> **Provado.** O glossário do cliente nomeia os cinco atributos. Que uma carta neutra não adiciona nenhum decorre do seu verbete sobre cartas neutras.　[N22](TESL_client_strings.txt) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [W06](https://legends-decks.com/archives/29048) · [E428](https://discord.com/channels/915948762638221362/915948762638221366/1102729898285617202)

**105.2** Se um efeito exige que cada atributo esteja presente, determina-se o conjunto combinado de atributos das cartas elegíveis. Basta representar cada atributo uma vez.

> **Deduzido.** Generalizado a partir de União de Casas, cujo texto pede pelo menos uma carta de cada atributo.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**105.2a** Uma carta com vários atributos representa cada um deles. Várias cartas de um mesmo atributo não substituem um atributo ausente.

> **Deduzido.** Baseia-se na wiki de referência, no relato de um jogador e em uma solução escrita de quebra-cabeça.　[W06](https://legends-decks.com/archives/29048) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**105.2b** Para União de Casas, contam-se as criaturas, os itens equipados e os suportes do jogador em questão. Cartas na mão, no deck e na pilha de descarte não são contadas.

> **Deduzido.** Baseia-se na wiki de referência, no relato de um jogador e em uma solução escrita de quebra-cabeça. Não há gravação.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W09](https://tesl-decks.com/en/cards/heavy-battleaxe-hX)

> **Exemplo.** No quebra-cabeça D09, quatro atributos são representados por criaturas, e Força é fornecida por Machado de Batalha no Espectro da Memória. Se a única fonte de Força for removida antes de a ação ser executada, a condição de 104.5a não será cumprida.

### 106. Magia e custo

**106.1** A magia atual determina quanta magia o jogador pode gastar agora. A magia máxima determina a restauração normal da magia atual.

> **Deduzido.** O glossário do cliente diz que a magia é gasta em custos e que a magia máxima cresce a cada turno. O restante é uma definição editorial.　[N22](TESL_client_strings.txt) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A)

**106.2** No início do seu turno, o jogador aumenta a magia máxima normal em 1, até 12, e restaura a magia atual até o máximo. A magia que sobrou do turno anterior não é somada a esse valor.

> **Provado.** Uma gravação mostra o crescimento de 1 e a restauração; um artigo de ajuda confirma que o crescimento para após o décimo segundo turno. A perda das sobras é inferida.　[H66](../en/TESL_Solo_2023.html) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**106.2a** Um efeito de carta pode elevar a magia máxima acima de 12.

> **Provado.** Um artigo de ajuda diz que efeitos de cartas podem levar o número além do máximo; gravações mostram de 13 a 16.　[N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [E186](https://www.youtube.com/watch?v=GKZKrZBm92k&t=3471s) · [E197](https://discord.com/channels/186207370303504384/186207370303504384/809398874263257108)

**106.3** Um jogador pode, uma vez em cada um dos seus próprios turnos, gastar um uso do Anel de Magia para ganhar 1 de magia adicional naquele turno. O anel não ocupa um espaço de suporte. A magia máxima normal não muda nesse caso: a magia atual pode ficar acima do máximo.

> **Provado.** Gravações e textos oficiais mostram os usos, a magia adicional e a ausência de espaço de suporte. O limite de uma vez por turno não é declarado diretamente.　[H66](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [E460](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0)

> **Exemplo.** No quarto turno do segundo jogador, após um uso do anel, o cliente mostra a magia como “5/4”. O momento da ativação não está no quadro; o resultado é visível.

**106.4** Para pagar pela jogada de uma carta, usa-se o custo em vigor, levando em conta as alterações. O pagamento adicional por Exaltar é regido pela regra 804.1.

> **Deduzido.** Generalizado a partir de cartas isoladas e de uma zona em que se usa um custo alterado. Nenhuma fonte declara a regra geral.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [E446](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E256](https://discord.com/channels/186207370303504384/186207370303504384/566944494398734356)

> **Nota.** Desde a 2.14, jogadas consecutivas de Soulrest Marshal não acumulam mais as suas reduções de custo (E164).

> **Nota.** O Anel de Magia não pode ser destruído por remoção de suportes e não aciona cartas que se importam com suportes (E460).

### 107. Temporizador de turno e conexão

**107.1** Em uma partida contra outro jogador, um turno tem tempo limitado, exceto no primeiro turno de cada jogador (107.1a) e em uma partida Friend Challenge sem o temporizador (107.1b). Quando o tempo está acabando, o cliente avisa o jogador e mostra os segundos restantes. Quando ele se esgota, o turno termina.

> **Provado.** Textos de temporizador do cliente e notas de atualização declaram um temporizador de turno. Que o turno termina sozinho quando o tempo se esgota é inferido; os desenvolvedores não informam a duração.　[E33](TESL_client_strings.txt) · [E42](https://en.uesp.net/wiki/Legends:Patch/2.11) · [E449](https://web.archive.org/web/20191207080729id_/https://legends.bethesda.net/en/article/3ysg6x1KyQCIeKUe0cg0Gu/game-update-1-67-patch-notes) · [E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E183](https://www.youtube.com/watch?v=GKZKrZBm92k&t=7567s)

**107.1a** O temporizador de turno nunca está ativo no primeiro turno de nenhum dos jogadores.

> **Deduzido.** Os desenvolvedores dizem isso apenas para Friend Challenge. Para os outros modos é uma conclusão, e as palavras de jogadores a contradizem (E280, E79, E146).　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538) · [E79](https://discord.com/channels/186207370303504384/210450466914566144/447355661702135808) · [E146](https://discord.com/channels/186207370303504384/186207622909788161/479750199657627676)

**107.1b** Em uma partida Friend Challenge, o temporizador de turno é usado apenas se foi ativado quando a partida foi criada. A opção existe desde a versão 1.72.0.

> **Provado.** Notas de atualização dos desenvolvedores e o texto da opção no cliente; um artigo de ajuda confirma que antes não havia temporizador.　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [N14](https://web.archive.org/web/20200921181606id_/https://help.bethesda.net/app/answers/detail/a_id/35439/~/why-do-the-turn-timers-not-work-when-playing-a-friend-in-the-elder-scrolls%3A) · [E33](TESL_client_strings.txt) · [E412](https://discord.com/channels/186207370303504384/212992054526083072/1182402241341161482)

**107.1c** Desde a versão 2.11, uma carta que foi enviada da mão para o jogo, mas não chegou ao tabuleiro quando o temporizador termina, retorna à mão. Desde a versão 2.1, o pedido para escolher uma criatura a sacrificar desaparece se nenhuma criatura for escolhida antes de o temporizador terminar.

> **Provado.** Notas de atualização dos desenvolvedores 2.11 e 2.1, recontadas pela UESP e encontradas nas notícias da Steam. Sem gravação.　[E42](https://en.uesp.net/wiki/Legends:Patch/2.11)

**107.2** A substituição da mão inicial e a decisão sobre uma carta com Profecia comprada por uma runa destruída têm seus próprios limites de tempo. Desde a versão 2.6, o temporizador da substituição é desativado nas Challenge Matches (103.2a). A Profecia do oponente não encurta o temporizador de turno do jogador ativo.

> **Provado.** Notas dos desenvolvedores e textos do cliente nomeiam esses temporizadores e correções; sem durações. A última frase é contradita por palavras de jogadores: E193.　[E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [E33](TESL_client_strings.txt) · [E193](https://discord.com/channels/186207370303504384/186207370303504384/649303389917675562)

**107.3** No cliente anterior à 2.0, um jogador que deixasse um turno inteiro se esgotar recebia menos tempo nos turnos seguintes. Isso baseia-se em uma nota de atualização e no relato de um jogador; não há fonte para o cliente posterior.

> **Deduzido.** Uma nota de atualização menciona um temporizador separado para um jogador ausente (AFK); que ele é mais curto vem de palavras de jogadores. Sem gravação.　[E38](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E43](https://steamcommunity.com/app/364470/discussions/0/2425614539590860096/) · [E406](https://discord.com/channels/186207370303504384/186207370303504384/212675180193906688) · [E353](https://discord.com/channels/186207370303504384/186207370303504384/227163048882733088)

**107.4** Se um jogador perde a conexão, a partida continua, e o oponente vê “Waiting for opponent to reconnect...”. Um jogador que retorna continua a mesma partida. Se o jogador não retorna antes de passarem três dos seus próprios turnos, aplica-se 104.1b.

> **Provado.** Nota dos desenvolvedores sobre a desistência automática, texto do cliente e uma gravação da tela de espera. O retorno à mesma partida baseia-se em parte no relato de um jogador.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E33](TESL_client_strings.txt) · [E227](https://discord.com/channels/186207370303504384/186207370303504384/631573534056906762)

**107.5** Desde a versão 2.13, uma carta na mão do oponente que ambos os jogadores já conhecem é mostrada com a face para cima enquanto permanecer nessa mão.

> **Provado.** Nota de atualização dos desenvolvedores 2.13. Sem gravação.　[E45](https://en.uesp.net/wiki/Legends:Patch/2.13) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

### 108. Arena e Gauntlet

**108.1** Arena e Gauntlet são modos de 100.2. Neles, um jogador joga uma série: várias partidas seguidas com um deck mantido de partida para partida. Dentro de cada partida estas regras se aplicam, exceto onde o modo declara o contrário.

> **Provado.** Artigos oficiais descrevem séries com um único deck. Que estas regras se aplicam dentro de cada partida é uma declaração editorial.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder)

**108.2** Um deck de Arena é montado no início da série. O jogador escolhe uma de três classes oferecidas e depois, repetidas vezes, uma de três cartas oferecidas, até que o deck tenha 30 cartas. Na Versus Arena, as três cartas são da mesma raridade. O deck é usado até o fim da série. Os limites de tamanho de 201 não se aplicam a ele.

> **Provado.** Artigos oficiais dão a escolha da classe e as escolhas de uma entre três até 30 cartas. A mesma raridade e o uso durante toda a série baseiam-se principalmente na wiki.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E390](https://web.archive.org/web/20201109034713/https://legends.bethesda.net/en/article/67ZaA0Ht3G82CGOoMAcsEU/morrowind-comes-to-arena) · [E392](https://web.archive.org/web/20201108013532/https://legends.bethesda.net/en/article/3szThclff23G9s3HWPRXUf/the-alliance-war-comes-to-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena) · [E484](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682864512)

**108.3** Na Versus Arena, as partidas são jogadas contra outros jogadores. A série termina com a sétima vitória ou a terceira derrota.

> **Provado.** Artigos oficiais nomeiam a série de 7 vitórias e o fim após três derrotas; a wiki declara o mesmo. Sem gravação.　[E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder) · [E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E463](https://web.archive.org/web/20261214224229id_/https://bethesda.net/en-EU/news/the-elder-scrolls-legends-enter-the-chaos-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena)

**108.4** Na Solo Arena, as partidas são jogadas contra oponentes controlados pelo cliente: oito oponentes e um chefe final. A série termina com a terceira derrota ou com uma vitória sobre o chefe. Após cada vitória, o jogador adiciona ao deck uma de três cartas oferecidas.

> **Provado.** Um artigo oficial da beta dá oito oponentes, um chefe, três derrotas e a carta adicionada; a wiki concorda para o período posterior.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E58](https://en.uesp.net/wiki/Legends:Solo_Arena)

**108.5** Um Gauntlet é um evento no qual um jogador entra com um deck montado de antemão e usado durante todo o evento. Um evento pode mudar o tamanho mínimo do deck, o número de cópias de uma carta, o conjunto de cartas permitidas, os valores iniciais e as zonas.

> **Provado.** Anúncios oficiais de eventos dão o deck próprio e cada um dos tipos de mudança listados.　[E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E388](https://web.archive.org/web/20200925015050/https://legends.bethesda.net/en/article/53av8yRncmXuhnlsJrLamP/the-micro-gauntlet-begins-november-29) · [E495](https://web.archive.org/web/20200311203145id_/https://legends.bethesda.net/en/article/1V2lvoCObkMhpGypPSp55u/skyrim-gauntlet) · [E488](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861319) · [E497](https://web.archive.org/web/20200921220055id_/https://legends.bethesda.net/en/article/7kdLK3M63nyXOuFglxDMXc/mage-tower-gauntlet) · [E59](https://en.uesp.net/wiki/Legends:Gauntlet)

> **Nota.** A duração de uma série depende do evento: por exemplo, 9 vitórias ou 3 derrotas, 7 vitórias ou 3 derrotas, ou 12 partidas (E385, E386, E384).

## 2. Cartas e características

### 200. Nome da carta e exemplar da carta

**200.1** Um nome designa uma carta, mas várias cartas com o mesmo nome podem ter itens, modificadores e dano sofrido diferentes.

> **Deduzido.** Uma declaração editorial; nenhuma fonte a declara desta forma. A descrição de um jogador sobre uma cópia sem itens apenas concorda com ela.　[Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/)

**200.2** Se um efeito invoca uma criatura pelo nome, os bônus de outro exemplar do mesmo nome não são transferidos para a carta invocada. Sobre uma cópia, ver 706.2.

> **Deduzido.** Uma conclusão editorial; nenhuma das fontes listadas declara que uma invocação pelo nome ignora os bônus de outro exemplar.

### 201. Composição do deck

**201.1** Um deck construído normal tem de 50 a 100 cartas. São permitidas cartas neutras e cartas de no máximo dois atributos, exceto no caso de 201.2.

> **Provado.** Artigos oficiais e notas de atualização dão de 50 a 100 cartas e o limite de atributos.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&)

**201.2** Uma carta com três atributos permite usar a combinação deles. Um deck assim tem de 75 a 100 cartas.

> **Provado.** Anúncio oficial de Houses of Morrowind: um deck de três atributos precisa de pelo menos 75 cartas, o máximo é 100.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind)

**201.3** Um deck pode conter até três cópias de uma carta. Para uma carta marcada como Única, o limite é uma.

> **Provado.** Artigos oficiais sobre a montagem de decks dão três cópias e uma para Única.　[B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [E387](https://web.archive.org/web/20200921220057/https://legends.bethesda.net/en/article/3xZdI9tlPb2r09VZSK49tB/double-up-for-the-twin-gauntlet-november-8)

**201.3a** A verificação de 201.3 se aplica à montagem do deck. Ela não proíbe criar uma cópia adicional durante uma partida.

> **Deduzido.** Decorre de textos de cartas que criam cópias, como Therana; nenhuma fonte declara a regra geral.　[BT04](https://tesl-decks.com/en/cards/therana-qt) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building)

### 202. Poder e saúde

**202.1** O poder de uma criatura determina o seu dano de combate normal. A saúde de uma criatura determina quanto dano mais ela pode suportar.

> **Provado.** O glossário do cliente define poder e saúde desta forma.　[N22](TESL_client_strings.txt) · [U04](https://en.uesp.net/wiki/Legends:Creatures) · [E34](TESL_client_strings.txt)

**202.1a** No cliente tardio, o poder, a saúde e o custo de uma carta param em 999, e a saúde de um jogador também para em 999.

> **Provado.** Código do cliente 2.5.2 e 2.17.0; capturas de tela mostram uma carta com custo 999 e criaturas com 999/999. O limite da saúde do jogador baseia-se apenas no código.　[CC07](TESL_client_code.txt) · [P05](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [E196](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E88](https://discord.com/channels/186207370303504384/395334200053465088/1555332339536756797)

**202.2** O dano reduz a saúde atual. Uma alteração da saúde máxima e a causação de dano são eventos diferentes. Ver 704.1.

> **Provado.** O código do cliente mantém o dano separado das mudanças de saúde máxima, e o glossário do cliente e a wiki concordam.　[CC06](TESL_client_code.txt) · [E34](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**202.3** A notação +X/+Y altera o poder em X e a saúde em Y. O primeiro valor refere-se ao poder, o segundo à saúde.

> **Deduzido.** Uma explicação editorial da notação usada em textos de cartas e textos oficiais; nenhuma fonte listada define a ordem.　[E464](https://web.archive.org/web/20161222102713id_/https://legends.bethesda.net/articles/exploring-the-chaos-arena?locale=en) · [BT09](https://tesl-decks.com/en/cards?role=draw.discard)

### 203. Cartas duplas

**203.1** Uma carta dupla conta como uma única carta no deck. Após uma compra normal, as suas metades tornam-se cartas independentes na mão.

> **Provado.** Uma gravação mostra uma carta dupla comprada dividindo-se em duas cartas. Que ela conta como uma carta no deck é inferido.　[E120](https://www.youtube.com/watch?v=WhqOlILrnzM&t=468s) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**203.1a** Uma carta dupla no deck tem um custo igual aos custos das suas duas metades somados.

> **Provado.** O glossário do cliente diz isso; um jogador disse o mesmo em 2019.　[N23](TESL_client_strings.txt) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

**203.2** Se um efeito altera ou descarta o par antes de ele se dividir, o resultado do efeito pode aplicar-se ao par inteiro. Após a divisão, escolher uma metade não escolhe, por si só, a outra.

> **Deduzido.** Decorre de palavras de jogadores e de uma correção oficial para o descarte de uma metade; nenhuma fonte declara a regra geral.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [E231](https://discord.com/channels/186207370303504384/186207370303504384/1049908145302032424) · [E246](https://discord.com/channels/186207370303504384/186207370303504384/602124428729516034) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

> **Exemplo.** Com nove cartas na mão, comprar uma carta dupla pode deixar onze cartas na mão. Ver 700.3.

## 3. Tipos de carta

### 300. Disposições gerais

**300.1** Os principais tipos de carta são Criatura, Ação, Item e Suporte. O tipo de uma carta determina a forma como ela é normalmente usada.

> **Provado.** O glossário do cliente lista esses quatro tipos.　[N22](TESL_client_strings.txt) · [U03](https://en.uesp.net/wiki/Legends:Card_Types) · [E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes)

**300.2** O tipo de uma carta e os seus atributos são verificados separadamente. A palavra “card” abrange todos os tipos aplicáveis, a menos que a condição seja restringida.

> **Deduzido.** Uma convenção editorial de leitura; nenhuma fonte a declara.

### 301. Criaturas · Criatura

**301.1** Uma criatura em jogo ocupa um espaço do lado do seu controlador em uma zona. Ver 402.

> **Provado.** Notas de atualização oficiais sobre zonas cheias e a wiki mostram que as criaturas ocupam espaços nas zonas.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E60](https://en.uesp.net/wiki/Legends:Lanes) · [U05](https://en.uesp.net/wiki/Legends:Lanes)

**301.2** Quando uma criatura é jogada, ela é invocada. Se a criatura tem uma habilidade Invocar, ela é executada segundo as regras 601 e 605.

> **Provado.** Notas de atualização oficiais falam de habilidades Invocar e distinguem jogar de invocar. Nenhum texto isolado o define.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**301.3** Uma criatura pode atacar nos termos de 503. Ela pode tornar-se a portadora de um item sob 303.

> **Provado.** Os textos de recusa do cliente referem-se a ataques de criaturas, e notas oficiais falam de itens em criaturas.　[E35](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**301.4** Alguns textos de cartas nomeiam um grupo de tipos de criatura. Animal abrange Fera, Peixe, Mamute, Caranguejo do lodo, Netch, Réptil, Skeever, Aranha e Lobo. Morto-Vivo abrange Múmia, Esqueleto, Espírito e Vampiro.

> **Provado.** O glossário do cliente dá as duas listas palavra por palavra; uma nota de atualização concorda em parte quanto a Animal.　[E34](TESL_client_strings.txt) · [E443](https://web.archive.org/web/20170709135510id_/https://legends.bethesda.net/articles/game-update-164-patch-notes?locale=en)

> **Nota.** Uma criatura pode ter mais de um tipo de criatura (E514).

### 302. Ações · Ação

**302.1** Quando uma ação é jogada, as suas instruções são executadas. A invocação, a causação de dano, a compra e outros eventos nelas indicados são verificados separadamente.

> **Provado.** Gravações mostram ações jogadas executando as suas instruções. A verificação separada de cada evento é inferida.　[H63](../en/TESL_Solo_2023.html) · [E08](https://www.youtube.com/watch?v=2SIWvQpLsJA)

**302.2** Jogar uma ação e executar o seu efeito podem acionar habilidades diferentes. Ver 602–604.

> **Provado.** Notas oficiais separam a jogada de uma carta dos eventos que o seu efeito produz e lhes dão acionamentos diferentes.　[A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364)

### 303. Itens · Item

**303.1** Quando um item é jogado normalmente, o jogador escolhe uma criatura elegível e a equipa com esse item.

> **Provado.** O glossário do cliente diz que uma criatura equipa um item quando o item é jogado. Que o jogador escolhe a criatura é comum a todas as fontes, mas não é declarado ali.　[N22](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [U16](https://en.uesp.net/wiki/Legends:Expertise) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**303.2** O portador ganha as alterações indicadas de características, recursos e habilidades. O item não ocupa um espaço separado na zona.

> **Provado.** O glossário do cliente diz que o portador ganha os bônus de estatísticas e os Recursos. Que ele ganha também outras habilidades, e que um item não ocupa um espaço na zona, é inferido.　[N22](TESL_client_strings.txt) · [E514](https://web.archive.org/web/20201109032933id_/https://bethesda.net/community/topic/137621/game-update-68-patch-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [CC12](TESL_client_code.txt)

**303.2a** Se o texto de um item diz que o portador causa o dano, a fonte desse dano é a criatura. Ver 603.2.

> **Deduzido.** Notas oficiais sobre o estado do portador e uma correção de dano de item apontam nesse sentido, mas não declaram a regra.　[E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

**303.3** Sobre jogar um item em uma zona vazia com Mobilizar, ver 805.2.

> **Deduzido.** Uma referência cruzada editorial; o glossário do cliente apenas nomeia Mobilizar entre os recursos dos itens.　[E34](TESL_client_strings.txt) · [PZS17](https://www.elderscrollsportal.de/almanach/Legends%3AMobilisieren_f%C3%BCr_den_Krieg)

### 304. Suportes · Suporte

**304.1** Um suporte jogado ocupa um dos quatro espaços de suporte do seu controlador. Ele não usa um espaço em nenhuma das zonas.

> **Provado.** A nota de atualização oficial da compilação 60 reduz os espaços de suporte de seis para quatro.　[E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**304.1a** Se todos os quatro espaços de suporte estão ocupados, ao jogar um novo suporte o jogador escolhe um dos seus próprios suportes para sacrificar. O novo suporte ocupa o espaço liberado.

> **Provado.** Uma gravação do cliente original mostra a escolha de um suporte para sacrificar e o novo ocupando o seu espaço.　[H63](../en/TESL_Solo_2023.html) · [E89](https://discord.com/channels/186207370303504384/542218194434129930/544044199016661012)

> **Nota.** A janela para escolher o suporte a sacrificar tem um botão Cancelar (H63).

**304.2** Habilidades com Ativar são usadas à escolha do jogador. Uma habilidade normal desse tipo pode ser usada uma vez em cada um dos turnos do próprio jogador, se os usos necessários estiverem disponíveis.

> **Provado.** Textos do cliente dizem que Ativar é usado uma vez por turno. As partes sobre os próprios turnos e os usos são inferidas.　[E34](TESL_client_strings.txt) · [E35](TESL_client_strings.txt)

**304.3** A habilidade de um suporte com uma condição de acionamento é aplicada quando essa condição é cumprida, sem escolher Ativar.

> **Deduzido.** Generalizado a partir de uma gravação, em que Anel de Namira age segundo a sua condição sem Ativar.　[H63](../en/TESL_Solo_2023.html)

## 4. Áreas e zonas

### 400. Áreas

**400.1** O deck, a mão, o tabuleiro e a pilha de descarte são distintos. A posição de uma carta determina quais efeitos podem referir-se a ela.

> **Deduzido.** Definição editorial das áreas, apoiada apenas pela wiki de referência. Nenhuma fonte a declara como regra.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U03](https://en.uesp.net/wiki/Legends:Card_Types)

**400.2** Se uma habilidade nomeia explicitamente uma área, uma carta em outra área não satisfaz essa especificação.

> **Deduzido.** Consequência editorial das definições de área. Nenhuma fonte a declara.

### 401. Deck, mão e pilha de descarte

**401.1** Uma compra normal move a carta do topo do deck para a mão. Casos especiais são dados em 203, 700 e 701.

> **Deduzido.** As compras são vistas em uma gravação e nomeadas em textos oficiais. Que a carta comprada é a do topo não é declarado por nenhuma fonte aqui.　[H65](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**401.2** Um jogador normalmente joga cartas da mão. Se um efeito coloca uma carta na mão de outra forma, a condição “draw a card” é verificada em relação à operação especificada.

> **Deduzido.** A jogada a partir da mão é declarada oficialmente. A parte sobre verificar “draw a card” em relação à operação é generalizada a partir de textos de cartas.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E508](https://web.archive.org/web/20170204034628id_/https://bethesda.net/community/topic/22977/game-update-1-61-patch-notes) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

**401.3** A pilha de descarte contém cartas colocadas ali por destruição, por descarte da mão e por outros movimentos especificados. Sobre Banir e Consumir, ver 705.

> **Deduzido.** Os deslocamentos por destruição e por descarte baseiam-se na wiki de referência. Apenas o caso da mão cheia é lido no código do cliente, com um relato de jogador.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [CC11](TESL_client_code.txt) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

### 402. O tabuleiro e as zonas

**402.1** Em uma partida normal, a zona da esquerda é a Zona de Campo e a zona da direita é a Zona das Sombras. Cada jogador tem o seu próprio lado de cada zona.

> **Provado.** Textos oficiais e uma gravação: a Zona das Sombras é a da direita, e a outra zona normal é a Zona de Campo.　[E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E35](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**402.1a** A Zona de Campo não tem regras especiais. Zonas especiais são usadas nos modos de 100.2; o cliente descreve cada uma delas na dica na tela da zona.

> **Provado.** O texto do cliente diz que a Zona de Campo não tem regras especiais e dá os textos das zonas especiais.　[E35](TESL_client_strings.txt) · [E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle)

**402.2** Um lado de uma zona comporta quatro criaturas. Para um jogador, uma zona está cheia se todos os quatro espaços do seu lado estiverem ocupados.

> **Provado.** Artigo oficial: até quatro criaturas por zona. Gravações mostram uma zona cheia com a nova criatura no quarto espaço.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.2a** Quando se exige que ambas as zonas normais estejam cheias, verificam-se os quatro espaços de cada uma. As criaturas do oponente não são contadas.

> **Deduzido.** Decorre do limite de quatro espaços. O caso das duas zonas é apoiado apenas pela wiki de referência.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**402.3** Ao jogar uma criatura em uma zona cheia, o jogador pode sacrificar uma das suas criaturas nessa zona para liberar um espaço.

> **Provado.** Gravações do cliente original mostram a janela de sacrifício quando uma carta é jogada em uma zona cheia.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.3a** Em uma invocação por um efeito, o direito de sacrificar uma criatura de 402.3 não é concedido automaticamente. Ver 605.4.

> **Deduzido.** Nenhuma fonte enuncia isso para invocações por efeito em geral. É tirado de correções de cartas individuais.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

**402.3b** A escolha do sacrifício sob 402.3 pode ser cancelada antes da confirmação: a carta retorna à mão e nenhuma magia é gasta. Após o sacrifício, a nova criatura ocupa o último espaço da zona e as outras se deslocam.

> **Provado.** Gravações mostram Cancelar devolvendo a carta sem gasto de magia, e a nova criatura no último espaço.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.4** Ao entrar na Zona das Sombras, uma criatura sem Guarda normalmente ganha Cobertura até o início do próximo turno do seu controlador. Sobre a escolha do alvo de um ataque, ver 503.3.

> **Provado.** Texto de zona do cliente, artigos oficiais, uma gravação e o código do cliente. Um artigo da versão beta também exclui Investida (E503).　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E503](https://web.archive.org/web/20160604174928id_/https://legends.bethesda.net/articles/duck-and-cover-lane-strategies?locale=en&)

> **Nota.** Uma criatura sem Cobertura roubada da Zona das Sombras não ganha Cobertura (E454).

**402.4a** Um Transformar no próprio lugar não conta como entrar novamente na Zona das Sombras para fins de ganhar Cobertura.

> **Provado.** Os desenvolvedores declaram na atualização 2.3 que criaturas transformadas na Zona das Sombras não ganham mais Cobertura novamente.　[E470](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2407631646372555052) · [E127](https://www.youtube.com/watch?v=JmSmgePYhis&t=432s) · [E285](https://discord.com/channels/186207370303504384/186207370303504384/491780994521890816) · [E410](https://discord.com/channels/186207370303504384/186207370303504384/210470196048166912)

**402.4b** Quando a Língua-de-Mel dos Afiliados se move para a Zona das Sombras no final do turno, a Cobertura que ela ganha é removida no início do turno do novo controlador.

> **Deduzido.** A nota de atualização diz apenas que Língua-de-Mel dos Afiliados ganha Cobertura. Quando ela termina é derivado da regra geral de Cobertura.　[Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**402.5** Quando uma criatura se move, ela é retirada da zona que ocupa e colocada na outra zona. Se não puder ser colocada lá porque esse lado da zona está cheio, ela permanece onde está, e isso não conta como mover-se.

> **Provado.** O glossário do cliente enuncia a primeira frase. A segunda é uma generalização da nota dos desenvolvedores da atualização 1.69 sobre uma única carta; um jogador diz o mesmo sobre Predador Supremo.　[N19](TESL_client_strings.txt) · [E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E223](https://discord.com/channels/186207370303504384/186207370303504384/1113366415441940541)

**402.5a** Uma criatura que um roubo coloca na outra zona de quem rouba, sob 404.3, conta como tendo se movido.

> **Provado.** A nota dos desenvolvedores da atualização 1.68 diz isso. Uma linha posterior sobre Euraxia Tharn não diz se o roubo dela conta como movimento (A-208).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

### 403. Cartas em jogo

**403.1** Para verificar as cartas em jogo de um jogador, contam-se as suas criaturas em jogo, os itens nelas e os seus suportes, a menos que o efeito exija um conjunto mais restrito.

> **Deduzido.** Generalizado a partir da wiki de referência e do relato de um jogador sobre União de Casas.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**403.2** Um item em uma criatura pode fornecer um atributo para 105.2b, embora não conte como mais uma criatura para 402.2.

> **Deduzido.** Baseia-se no relato de um jogador de que um item equipado deu o quinto atributo.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh)

### 404. Mudança de controle e roubo

**404.1** Quando uma criatura em jogo é roubada, o seu controlador muda. Se houver um espaço livre, ela permanece na mesma zona.

> **Provado.** O glossário do cliente diz que uma carta roubada se move para o seu lado da mesma zona; um artigo de suporte concorda. Para uma zona cheia, ver 404.3.　[N19](TESL_client_strings.txt) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [U19](https://en.uesp.net/wiki/Legends:Steal) · [E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

**404.1a** Uma criatura roubada que é retornada à mão vai para a mão do seu controlador atual. Uma criatura roubada que é destruída vai para a pilha de descarte desse jogador.

> **Provado.** O código do cliente devolve a carta ao seu controlador atual; um artigo e jogadores dizem o mesmo. O glossário do cliente diz que uma carta roubada vai para a sua pilha de descarte quando é destruída.　[CC10](TESL_client_code.txt) · [N19](TESL_client_strings.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/) · [E63](https://discord.com/channels/186207370303504384/233312983734943744/571774004222885889) · [E559](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2415540140456756825)

**404.2** Roubar uma carta do deck a move para a mão de quem roubou. Jogar essa carta é um evento separado.

> **Provado.** O glossário do cliente diz que uma carta roubada do deck vai para a mão. A segunda frase é editorial.　[N19](TESL_client_strings.txt) · [U19](https://en.uesp.net/wiki/Legends:Steal)

**404.3** Se o seu lado dessa zona estiver cheio, a criatura roubada se move para a sua outra zona. Se essa zona também estiver cheia, o roubo não faz nada e a criatura permanece com o seu controlador. O procedimento de 402.3 para uma zona cheia em uma jogada normal não se aplica ao roubo.

> **Provado.** A nota dos desenvolvedores da atualização 1.68 diz isso para uma zona cheia; o caso das duas zonas cheias baseia-se no código do cliente e em jogadores (E523). No código, a outra zona é definida carta por carta. Antes da 1.68, a criatura permanecia (N01, E364).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [CC01](TESL_client_code.txt) · [E523](https://discord.com/channels/186207370303504384/186207370303504384/655767166901026816) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

> **Nota.** Os desenvolvedores escrevem que, desde a atualização 1.68, uma criatura roubada para uma zona cheia se move para a sua outra zona (E450); na 2.2.1, eles corrigiram o roubo a partir de zonas cheias para Miraak, Dragonborn, Detenção, Vontade de Mecinar e Traição de Chodala (X01).

## 5. Turno e combate

### 500. Início do turno

**500.1** No início do turno, aplicam-se a restauração de magia sob 106.2, a compra normal sob 401.1 e as habilidades de início do turno aplicáveis.

> **Provado.** Notas de atualização oficiais nomeiam a compra do turno e os efeitos de início do turno. A parte sobre a restauração de magia é inferida aqui.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [H65](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**500.2** O Ferreiro-Mestre fortalece um item antes da compra normal. A compra normal precede as habilidades de início do turno que adicionam cartas à mão.

> **Provado.** Enunciado pelas notas de atualização 2.7 e 2.2.1. Contradito, para o cliente 2.0 anterior à 2.2.1, pelo relato de um jogador: E26.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

**500.3** Regeneração tem efeito no início do turno do controlador da criatura. Ver 704.3.

> **Provado.** O glossário do cliente diz isso.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

> **Nota.** A lista em 500.1 não define uma ordem completa para todos os pares de eventos. Por exemplo, a ordem relativa de Regeneração e do Ferreiro-Mestre não é estabelecida por esta regra.

### 501. Ações do jogador ativo

**501.1** No seu turno, um jogador pode, na sequência que escolher, jogar cartas, atacar, usar habilidades Ativar disponíveis e usar o Anel de Magia.

> **Deduzido.** A ordem livre das ações não é enunciada por nenhum texto oficial aqui. Ela se baseia na wiki de referência e na observação geral.　[U02](https://en.uesp.net/wiki/Legends:Getting_Started) · [E35](TESL_client_strings.txt) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

**501.1a** Um jogador pode jogar uma carta entre dois ataques. Não é exigida uma declaração separada de todos os atacantes.

> **Deduzido.** Nenhuma fonte aqui enuncia ou mostra como regra uma carta jogada entre dois ataques.　[U04](https://en.uesp.net/wiki/Legends:Creatures)

**501.2** Uma oportunidade concedida durante o turno do oponente estende-se apenas à ação prevista. Ver 703.

> **Deduzido.** Resumo editorial da oportunidade de Profecia. Nenhuma fonte enuncia o limite em geral.　[U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**501.3** Um jogador pode encerrar o seu turno mesmo que ainda tenha ataques, cartas ou magia disponíveis.

> **Deduzido.** Nenhuma fonte aqui o enuncia diretamente. É um enunciado editorial da jogada comum.

### 502. Final do turno e Perícia

**502.1** No final do turno, Perícia verifica se o jogador jogou pelo menos uma carta do tipo Ação, Item ou Suporte durante aquele turno.

> **Provado.** Diário de desenvolvimento oficial: Perícia funciona no final do seu turno se você jogou uma ação, um item ou um suporte.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2** Cada habilidade Perícia aplicável é resolvida uma vez naquele final de turno, independentemente do número de jogadas que a satisfaçam.

> **Deduzido.** A redação oficial não diz quantas vezes. Que é resolvida uma única vez é lido a partir da forma da condição.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2a** Equipar sem jogar um item não satisfaz a condição. Com Mobilizar, a jogada do item é contada.

> **Deduzido.** Equipar por um efeito baseia-se na wiki de referência. A parte sobre Mobilizar não tem fonte direta.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower)

**502.3** Se a Perícia da Língua-de-Mel dos Afiliados e a da Amazona dos Afiliados ou da Sedenta de Sangue dos Afiliados forem aplicáveis ao mesmo tempo, a troca da Língua-de-Mel acontece primeiro. Depois, o controle alterado é levado em conta.

> **Provado.** A atualização oficial 2.12 coloca Língua-de-Mel dos Afiliados antes de Amazona dos Afiliados e Sedenta de Sangue dos Afiliados.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 503. Ataque e escolha do alvo

**503.1** Uma criatura com poder positivo normalmente pode atacar uma vez em cada um dos turnos do seu controlador, a partir do primeiro turno desse controlador após a invocação.

> **Provado.** As mensagens de recusa do cliente abrangem a falta de poder, uma criatura recém-jogada e um ataque já usado.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E516](https://web.archive.org/web/20181119032538id_/https://legends.bethesda.net/en/article/tk87e42hmScco4s0aEucw/the-elder-scrolls-legends-2-3-patch-notes)

**503.1a** Investida remove a restrição de atacar no turno da invocação. As restrições quanto ao alvo e ao número de ataques permanecem.

> **Provado.** Uma gravação mostra uma criatura com Investida atacando no turno em que é jogada. A parte sobre outros limites é inferida.　[E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.1b** Prender proíbe atacar enquanto durar o efeito Prender. Ver 704.4.

> **Provado.** Mensagem do cliente: criaturas sob Prender não podem atacar.　[E35](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle)

**503.2** Um alvo válido de um ataque normal é o oponente ou uma criatura inimiga disponível na zona do atacante.

> **Provado.** Mensagens de recusa do cliente e um artigo oficial: não há ataques através da barreira entre as zonas.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.3** Uma criatura com Cobertura não pode ser escolhida como alvo de um ataque. Cobertura, por si só, não protege contra ser escolhida por uma ação ou uma habilidade.

> **Provado.** Mensagem do cliente e artigos oficiais: Cobertura impede ataques, mas não feitiços nem habilidades.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.3a** Uma criatura com Guarda não pode ganhar Cobertura.

> **Provado.** O glossário do cliente diz isso, e no código do cliente Cobertura não é adicionada a uma criatura com Guarda. A atualização 1.70.1 corrigiu uma carta que dava Cobertura a uma Guarda.　[N23](TESL_client_strings.txt) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E373](https://discord.com/channels/186207370303504384/186207370303504384/321207316084948992)

> **Nota.** Um artigo sobre decks no site do jogo e um jogador dizem que Guarda concedida a uma criatura com Cobertura a torna atacável (E465, E373). Nenhuma gravação disso foi encontrada.

**503.3b** Quando uma criatura com Cobertura ataca, ela perde Cobertura.

> **Provado.** O glossário do cliente diz isso. Em uma gravação, uma criatura com uma marca que parece Cobertura ataca, e a marca desaparece depois do ataque.　[N23](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**503.4** Se houver uma Guarda inimiga disponível na zona do atacante, o alvo do ataque deve ser uma dessas Guardas.

> **Provado.** Mensagem do cliente “Guards must be attacked” e um guia da versão beta que liga Guarda à zona.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E465](https://web.archive.org/web/20161213000319id_/https://legends.bethesda.net/articles/wisdom-of-ancients-halls-of-the-dwemer?locale=en) · [E95](https://www.youtube.com/watch?v=4Us9MLKkdxI&t=249s)

> **Exemplo.** Uma Guarda na Zona de Campo não impede uma criatura na Zona das Sombras de atacar o oponente.

> **Nota.** Desde o patch 71, Serpentine Stalker não pode ignorar Guardas para atacar na outra zona (E515).

**503.5** O cliente recusa um ataque que não é permitido e informa o motivo. As suas mensagens abrangem 503.1–503.4 e os casos seguintes.

> **Provado.** As mensagens de recusa estão no arquivo de localização do cliente.　[E35](TESL_client_strings.txt)

**503.5a** Uma criatura não pode atacar uma criatura inimiga na outra zona: “You can’t attack across a lane barrier.” Ver 503.2.

> **Provado.** Mensagem do cliente citada palavra por palavra, confirmada por um artigo oficial.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.5b** Uma criatura que usou o seu ataque no turno não pode atacar novamente: “This creature can’t attack again.” Ver 503.1. Um efeito pode conceder um ataque adicional.

> **Provado.** Mensagem do cliente. Que um efeito pode conceder um ataque adicional é inferido de um registro oficial sobre Mestre dos Ladrões e Ataque Rápido.　[E35](TESL_client_strings.txt) · [H14](https://en.uesp.net/wiki/Legends:Patch/1.64)

**503.5c** Algumas criaturas não podem atacar o oponente, e algumas não podem ser atacadas: “This creature can’t attack your opponent.”, “This creature can’t be attacked.”

> **Provado.** Mensagens do cliente dão as duas restrições. Quais cartas as causam não foi examinado.　[E35](TESL_client_strings.txt)

**503.5d** Desde a versão 2.6, uma criatura ou um jogador imune a dano não pode ser atacado: “That is immune to damage.” Ver A-415.

> **Provado.** Nota de atualização 2.6 e a mensagem do cliente.　[E55](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E35](TESL_client_strings.txt)

### 504. Dano de combate e Batalha

**504.1** Quando um jogador é atacado, a criatura atacante causa a esse jogador dano igual ao seu poder.

> **Provado.** O glossário do cliente define o poder como o dano causado em combate; gravações mostram a saúde do jogador caindo com os ataques.　[N22](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [U04](https://en.uesp.net/wiki/Legends:Creatures)

**504.2** Quando uma criatura é atacada, os participantes do combate causam simultaneamente dano uns aos outros igual ao seu poder. O dano de cada fonte é processado levando em conta as habilidades dela e a proteção de quem o recebe.

> **Deduzido.** O dano de retorno baseia-se na wiki de referência e no relato de um jogador. A simultaneidade não é enunciada por nenhuma fonte.　[U04](https://en.uesp.net/wiki/Legends:Creatures) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E202](https://discord.com/channels/186207370303504384/186207370303504384/858874721898856469)

**504.3** Se um efeito determina uma Batalha, as criaturas especificadas trocam dano de combate. Esse combate, por si só, não consome o ataque normal e não concede um ataque adicional.

> **Provado.** Uma gravação mostra uma Batalha em que ambas as criaturas causam dano. A parte sobre não usar o ataque normal é inferida.　[E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E425](https://discord.com/channels/915948762638221362/915948762638221366/1191381321260470354) · [J08](https://tesl-decks.com/en/cards/squish-the-wimpy-pe)

**504.3a** Uma habilidade com uma condição de ataque exige um ataque. Para uma habilidade com uma condição de causar dano, o dano qualificado de uma Batalha também é contado.

> **Deduzido.** No código do cliente, Matança e condições semelhantes dependem do dano e não de um ataque. Nenhuma fonte fala diretamente de condições de Batalha.　[CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

**504.4** O dano de combate fatal pode destruir uma criatura antes do próximo bônus. O ganho de saúde do jogador e a sobrevivência da criatura são verificados separadamente.

> **Provado.** Atualização 2.2.1: Dragão Imortal recebe o dano de combate fatal antes do bônus. A parte sobre verificações separadas é editorial.　[B11](https://legends-decks.com/archives/30659) · [Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Exemplo.** Em um contragolpe fatal, o +5/+5 posterior não salva o Dragão Imortal. Na zona Monastério, o +1/+1 posterior também não salva uma criatura com Drenar.

## 6. Jogadas, habilidades e efeitos

### 600. Jogada · Jogar

**600.1** Um jogador que joga uma carta deve ter permissão para jogá-la, fazer as escolhas válidas exigidas e pagar o custo em vigor, a menos que a jogada seja gratuita.

> **Deduzido.** Formulação geral tirada de uma nota oficial sobre uma carta e da memória de jogadores. Nenhuma fonte enuncia a regra inteira.　[E520](https://web.archive.org/web/20190804205338id_/https://legends.bethesda.net/en/article/1wn8v5BiABbER7ObqOLy7v/the-elder-scrolls-legends-2-12-patch-notes) · [E297](https://discord.com/channels/186207370303504384/186207370303504384/505742493015605259)

> **Nota.** Desde a 2.12, Winter’s Grasp e Winter’s Touch não podem ser jogadas se todas as criaturas inimigas já estiverem sob Prender (E520).

**600.2** A permissão para jogar uma carta de graça isenta-a do custo normal. A jogada em si continua sendo um evento Jogar.

> **Provado.** A editora conta as jogadas a partir da área de Profecia como jogadas, e notas de atualização tratam uma jogada de custo 0 como uma jogada. A isenção do custo é o sentido de uma jogada gratuita.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**600.3** O resultado da jogada é determinado pelo tipo de carta sob 301–304. Os eventos adicionais causados pela carta são contados separadamente.

> **Deduzido.** Referência cruzada editorial que fixa os termos. Nenhuma fonte a enuncia.

**600.4** Uma carta invocada do deck, da pilha de descarte ou de fora do jogo não conta como jogada para habilidades que se referem à jogada de uma carta. Uma jogada a partir da mão e a jogada imediata de uma carta comprada por uma runa sob 703.1 são contadas por essas habilidades. Ver 601.1. Sobre jogar novamente por meio de Trair, ver 803.1a.

> **Provado.** A nota do patch 71 da editora diz que apenas cartas jogadas da mão ou da área de Profecia contam como jogadas.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

### 601. Invocar e equipar

**601.1** Invocar uma criatura a coloca em jogo. A jogada normal de uma criatura inclui uma invocação. Uma invocação por meio de um efeito que não especifica jogar a carta não cria um evento Jogar para essa criatura.

> **Provado.** A editora diz que criaturas invocadas do deck, do descarte ou de fora do jogo não foram jogadas. A parte sobre uma invocação da mão por um efeito é inferida.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**601.2** Uma habilidade Invocar é resolvida quando a criatura com essa habilidade é invocada. Um efeito pode determinar separadamente que a habilidade Invocar de uma criatura já em jogo seja executada.

> **Provado.** O glossário do cliente diz que Invocar é acionado quando a carta é jogada, e que uma criatura invocada por Substituir também o aciona. O texto de uma carta e uma nota de atualização oficial mostram a habilidade Invocar de criaturas já em jogo sendo executada novamente.　[N21](TESL_client_strings.txt) · [N19](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Nota.** Thief of Dreams jogada contra uma mão adversária vazia entra em jogo e o seu custo é pago, mas a sua habilidade Invocar não faz nada (E236).

> **Nota.** Desde a 1.62, a escolha de uma habilidade Invocar pode ser cancelada para todas as criaturas, exceto Ravenous Crocodile (E509).

**601.2a** Executar novamente uma habilidade Invocar não cria, por si só, uma nova entrada da criatura em jogo nem uma nova jogada. Se a habilidade Invocar executada novamente transforma a criatura, aplica-se 706.3 à nova criatura.

> **Deduzido.** Lido a partir da redação de Insurreição de Ulfric. Nenhuma fonte ou observação enuncia que não há nova entrada nem nova jogada.　[Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Nota.** Desde a 2.10, Back-Alley Footpad não pode escolher como alvo uma criatura que já tem Cobertura (E163).

> **Exemplo.** Insurreição de Ulfric aciona a habilidade Invocar das criaturas aliadas. Se uma dessas habilidades Invocar invoca outra criatura, essa é uma invocação separada para as habilidades que a aguardam.

**601.3** Equipar anexa um item ao portador. Um evento Jogar para um item só surge quando ele é jogado.

> **Deduzido.** Baseia-se principalmente na wiki de referência, que separa jogar um item de equipar por um efeito.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Nota.** Telekinesis que move um item para uma criatura não repete a habilidade Invocar de um item que ela já usa (E132).

### 602. Condição e resolução de uma habilidade

**602.1** A condição de uma habilidade define o evento ao qual ela reage. Quando uma condição é verificada, jogar uma carta, causar dano, destruir e sair do jogo são eventos distintos.

> **Deduzido.** Definição editorial de termos. Correções oficiais para cartas individuais apenas ilustram que os eventos diferem.　[E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E451](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

> **Nota.** Grappling Hook usado em uma criatura que não pode se mover porque a zona está cheia não conta como movimento (E453). Cartas recebidas de Blackmail contam como compradas (E451).

**602.2** Acionar significa que a condição da reação foi cumprida. Resolução significa a aplicação das suas instruções. Esses conceitos descrevem a ordem dos resultados e não pressupõem uma implementação específica de uma fila.

> **Deduzido.** Definição editorial. A nota de atualização de Caça ao Tesouro apenas ilustra que o cumprimento de uma condição e a resolução podem estar separados.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**602.3** When vincula a reação ao evento nomeado. Essa palavra não define uma ordem única para todas as cartas. Para Forma de Fera e para o Arauto dos Companheiros na destruição de uma runa, o momento é estabelecido em 703.3. Na jogada de uma ação e na destruição de uma Barreira, o momento em que When é resolvido não é estabelecido por uma regra geral. Ver 602.4b, 602.4c e 602.6.

> **Deduzido.** Generalização editorial: uma nota oficial mostra que uma habilidade When podia ser resolvida depois do efeito. Os casos em aberto são declarados como não estabelecidos.　[A01](https://legends-decks.com/archives/30443) · [H02](https://en.uesp.net/wiki/Legends:Patch/1.66.0)

**602.4** After coloca a resolução da reação no momento posterior ao evento nomeado. Os limites do evento são estabelecidos para cartas individuais. Para a Saqueadora Incansável e o Curandeiro de Dawnstar, a destruição de uma runa inclui a resposta concedida por meio de Profecia. Ver 703.4. Para o Artesão da Torre, o Sábio de Artaeum e a Feiticeira de Lilandril, a jogada de uma ação inclui a aplicação do seu efeito. Ver 602.4a. Para as outras cartas, a palavra After sozinha não estabelece nem uma ordem nem requisitos para a fonte.

> **Provado.** Notas de atualização oficiais mudaram para After ou confirmaram After para fixar o momento da resolução. O código do cliente tem uma fila separada para habilidades depois de uma runa. O limite para outras cartas é editorial.　[R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A01](https://legends-decks.com/archives/30443) · [CC08](TESL_client_code.txt)

**602.4a** Para o Artesão da Torre, o Sábio de Artaeum e a Feiticeira de Lilandril, a habilidade com a condição After you play an action é resolvida depois que o efeito da ação é aplicado. As habilidades do Chantre de Akatosh e da Estalajadeira Delphine são marcadas como After. O Chantre leva em conta o estado do tabuleiro depois da ação. Ver 603.3a. A ordem para Delphine quando um Dragão é jogado não está estabelecida.

> **Provado.** Notas oficiais para estas cartas, e gravações mostram a Feiticeira de Lilandril agindo depois do efeito. O ponto em aberto sobre Delphine é declarado como tal.　[A01](https://legends-decks.com/archives/30443) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [A03](https://legends-decks.com/archives/31059)

> **Exemplo.** Se Tempestade de Gelo destrói um Artesão da Torre com 3 de saúde, o bônus pela ação não o salva.

**602.4b** Para uma habilidade com a condição When you play, a ordem entre o seu resultado e o efeito da carta jogada não é estabelecida por uma regra geral.

> **Desconhecido.** A própria regra diz que nenhuma ordem geral está estabelecida.　[A01](https://legends-decks.com/archives/30443) · [J07](https://tesl-decks.com/en/cards/auridon-paladin-bm)

> **Exemplo.** Antes da atualização 1.63, o Artesão da Torre tinha a condição When, e recebia o bônus somente depois do efeito da ação. A substituição da palavra por After não mudou o comportamento.

**602.4c** A habilidade de Mercado dos Vigaristas é resolvida antes que o efeito da ação gratuita que a acionou seja aplicado. Se o mesmo jogador também tiver a Feiticeira de Lilandril em jogo, a ordem é: Mercado dos Vigaristas, o efeito da ação, Feiticeira de Lilandril.

> **Provado.** Visto em várias gravações do cliente original. A ordem com a Feiticeira de Lilandril é vista apenas antes da 2.11.　[E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E29](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30](https://www.youtube.com/watch?v=s57llLpZSGk) · [E126](https://www.youtube.com/watch?v=UBHUnesIGf4&t=1041s)

> **Exemplo.** O oponente tem 15 de saúde. O jogador joga um Debilitate gratuito com Mercado dos Vigaristas e Feiticeira de Lilandril em jogo. O Mercado deixa o oponente com 14, depois Debilitate enfraquece as criaturas e duas delas morrem, depois a Feiticeira causa os seus 2 de dano (E28).

**602.5** Uma mudança de controlador por uma ação não dá ao novo controlador a reação do Sábio de Artaeum ou da Feiticeira de Lilandril à jogada da própria ação de roubo.

> **Provado.** As notas de atualização 2.7 da editora enunciam esta correção para as duas cartas.　[A05](https://legends-decks.com/archives/30865) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**602.6** Uma reação à destruição de uma Barreira exige que a Barreira seja destruída. Roubar uma Barreira com a habilidade de Ahnassi não a destrói e não causa essa reação.

> **Provado.** A nota de atualização 1.63 diz que Ahnassi toma uma Barreira sem destruí-la. Um jogador relatou o contrário para a versão beta de 2016 (E357).　[H01](https://en.uesp.net/wiki/Legends:Patch/1.63) · [E407](https://discord.com/channels/186207370303504384/186207370303504384/214098024488501248) · [E357](https://discord.com/channels/186207370303504384/186207370303504384/231071851382571008)

**602.7** O Bibliotecário do Arcanaeum recebe o bônus por uma carta comprada mesmo que essa carta seja depois descartada.

> **Provado.** Nota de atualização 1.70.0 da editora conforme recontada pela UESP. Refere-se a esta única carta.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

### 603. Fonte, alvo e magnitude de um efeito

**603.1** A fonte de uma habilidade é a carta à qual a habilidade pertence. O alvo é o objeto ou jogador escolhido para o efeito. A carta que causou o evento e a fonte da habilidade que reage podem ser diferentes.

> **Deduzido.** Definição editorial de fonte e alvo. Nenhuma fonte a enuncia.

**603.2** Se uma instrução determina que uma criatura cause dano, a criatura especificada é considerada a fonte desse dano.

> **Deduzido.** Decorre de soluções escritas de quebra-cabeças e do texto de uma carta. Nenhuma gravação ou declaração dos desenvolvedores dá a regra geral.　[H51](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [RM02](https://tesl-decks.com/en/cards/renegade-magister-sn)

> **Exemplo.** Na solução do quebra-cabeça C03, o Cônsul das Lâmpadas Gêmeas com Letal é movido por meio de Gambito do Arqueiro e causa 1 de dano a um Tirano da Montanha 6/6. O Tirano é destruído.

> **Exemplo.** O Mestre Renegado causa o seu próprio dano adicional depois do dano da ação. Quando a fonte é verificada, esses dois casos de dano são distinguidos. Ver B-920.

**603.3** Se partes diferentes de um efeito se referem a um valor e ao estado do tabuleiro, o momento em que cada condição é verificada é estabelecido separadamente.

> **Deduzido.** Princípio editorial tirado das duas correções do Chantre de Akatosh.　[A03](https://legends-decks.com/archives/31059) · [A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

**603.3a** O Chantre de Akatosh leva em conta o custo da ação quando ela é jogada. Se há um espaço livre é verificado no momento da invocação.

> **Provado.** Notas de atualização oficiais: o custo é fixado no momento do lançamento, e um espaço liberado pela ação permite a invocação.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A03](https://legends-decks.com/archives/31059)

> **Exemplo.** Se ambas as zonas estavam cheias, mas a ação liberou um espaço e o Chantre permaneceu em jogo, o fato de as zonas estarem cheias no início não impede a invocação.

**603.4** A saída da fonte do jogo, a perda da sua habilidade e o desaparecimento do alvo são mudanças diferentes. Uma consequência estabelecida para uma delas não se estende automaticamente às outras.

> **Deduzido.** Cautela editorial tirada de duas correções oficiais diferentes. Nenhuma fonte a enuncia em geral.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes)

> **Nota.** Desde o patch 70.1, o bônus de Skeleton do Bone Colossus é removido quando ele sai do jogo (E400).

**603.4a** Se uma habilidade Invocar com alvo já foi acionada, a saída da fonte do jogo não cancela, por si só, a escolha prevista por essa habilidade Invocar, quando essa escolha ainda pode ser feita. Sobre acioná-la novamente, ver 601.2.

> **Provado.** A nota de atualização 2.3 enuncia que a habilidade Invocar com alvo funciona depois que a criatura saiu do jogo. As gravações concordam.　[S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [E01](https://www.youtube.com/watch?v=vL63fiSBGEw) · [H67](https://www.youtube.com/watch?v=otTRhd6c8WI) · [V25](../en/TESL_Sun_in_Shadow.html) · [H55](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29)

> **Exemplo.** Durante a Insurreição de Ulfric, Sol-na-Sombra pode retornar à mão antes de ser concluída a busca que já foi iniciada. Jogar a carta retornada criaria uma nova habilidade Invocar.

**603.4b** Para a perda de uma habilidade pela fonte por meio de Silêncio durante uma resposta à destruição de uma runa, aplica-se 703.4a.

> **Deduzido.** Referência cruzada editorial a 703.4a. O caso subjacente é enunciado nas notas de atualização oficiais 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC03](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

**603.4c** Caminho das Sombras no final do turno não move uma criatura que já saiu do jogo até esse momento.

> **Provado.** A nota de atualização 1.68.0 da editora corrige exatamente isso para Caminho das Sombras.　[H08](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**603.5** Uma habilidade pode consistir em partes sucessivas. Se as consequências da parte anterior são executadas entre as partes é estabelecido para cada carta separadamente. Ver 603.5a.

> **Deduzido.** Generalização editorial a partir de cartas individuais. Nenhuma fonte a enuncia.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**603.5a** Assassinos Caçadores executa duas Batalhas como duas partes. Se for destruído depois da primeira Batalha, a segunda Batalha não é executada. Uma criatura invocada depois da primeira pode tornar-se o alvo da segunda Batalha.

> **Provado.** Notas de atualização da editora: duas partes, morte por Letal antes da segunda Batalha, e uma criatura posterior como alvo.　[H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H18](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

**603.5b** Dedos da Montanha causa três instâncias de dano em sequência. Uma criatura destruída pela primeira instância sai do jogo antes da segunda.

> **Provado.** Visto em uma gravação: a primeira criatura sai antes do segundo raio. A ordem das animações é tomada como a ordem de resolução.　[H60](../en/TESL_Solo_2023.html)

**603.6** Desde a versão 1.69.0, Caça ao Tesouro não interrompe um efeito que está sendo executado. Se a carta que completa a Caça ao Tesouro é comprada no decorrer de um efeito, a habilidade é resolvida depois que esse efeito é concluído.

> **Provado.** Nota de atualização 1.69.0 da editora conforme recontada pela UESP, com o mesmo exemplo de duas cartas.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

> **Exemplo.** Um efeito compra duas cartas, e a primeira completa a Caça ao Tesouro. A habilidade Caça ao Tesouro é resolvida depois que a segunda carta é comprada.

### 604. Vários efeitos aplicáveis

**604.1** Se várias habilidades se relacionam com um mesmo evento, o jogo determina a ordem em que são resolvidas. Um jogador faz apenas as escolhas que lhe são dadas.

> **Provado.** Notas de atualização oficiais definem as ordens de classificação. Uma gravação mostra duas respostas em sequência. O código do cliente tem uma comparação para essa ordem; o seu uso não é visto.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E100](https://www.youtube.com/watch?v=Yc5Gm9VdmtA&t=139s) · [CC08](TESL_client_code.txt)

**604.1a** Se a condição de duas cópias de A Mãe Noturna controladas por um mesmo jogador é cumprida por um mesmo evento, elas são resolvidas uma de cada vez, na ordem em que foram jogadas. A primeira executa todo o seu efeito, incluindo a compra, antes que a segunda comece.

> **Provado.** Visto em uma gravação de duas cópias. A comparação no código do cliente também coloca cartas iguais na ordem em que foram jogadas.　[H62](../en/TESL_Solo_2023.html) · [E431](https://discord.com/channels/915948762638221362/915948762638221366/1100516406648389693) · [CC08](TESL_client_code.txt)

**604.1b** A Mãe Noturna é acionada assim que a sua condição é cumprida pela morte de uma criatura. Ela não espera o final do turno. Se várias criaturas morrem ao mesmo tempo, o seu efeito vem depois da morte delas.

> **Provado.** Visto em gravações: o suporte reage enquanto a morte ainda está sendo animada, e depois de várias mortes de uma vez.　[H74](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75](https://www.youtube.com/watch?v=XH-IGIcR1l8) · [H62](../en/TESL_Solo_2023.html)

**604.2** A resolução de uma habilidade pode alterar o estado verificado por outra. Se uma regra especial define a ordem relativa delas, ela se aplica ao par especificado. Ver 502.3 e 605.

> **Deduzido.** Princípio editorial que remete a outras regras. Correções oficiais isoladas de pares de cartas apenas o ilustram.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

> **Nota.** Com Altar of Despair, a nova criatura entra e executa a sua habilidade Invocar antes do Último Suspiro da criatura sacrificada, a julgar pela animação (E94, E93).

**604.3** Quando várias criaturas são invocadas simultaneamente, para a habilidade de Dragão de Lança Flamejante considera-se uma delas como a última invocada. A posição na zona não determina, por si só, essa escolha.

> **Provado.** As notas de atualização oficiais 2.13 dizem que o Dragão escolhe uma única última criatura em uma invocação em grupo. A parte sobre a posição na zona é inferida.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

> **Nota.** Com Raise Dead, as duas criaturas entram em jogo antes que a habilidade Invocar da primeira seja executada (E131).

**604.4** Para uma habilidade que reage a um evento da sua própria carta, aplicam-se as condições dessa habilidade.

> **Deduzido.** Princípio editorial. Correções oficiais e a solução de um quebra-cabeça mostram que as cartas diferem.　[J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H53](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29)

> **Exemplo.** Segundo a solução do quebra-cabeça D07, a habilidade de Atromante Suprema que reage à invocação de outra criatura também é acionada pelas criaturas Atronach de Fogo invocadas pela sua própria habilidade Invocar. A inferência foi obtida por cálculo a partir da solução escrita.

**604.4a** O Mercado dos Vigaristas não reage à sua própria jogada gratuita.

> **Provado.** A nota de atualização oficial 1.62 o enuncia para um custo reduzido a 0.　[E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**604.4b** Uma Bênção de Leafwater jogada de graça não retorna a si mesma em resposta à cura que o Mercado concede por essa jogada. Outra cópia na pilha de descarte pode retornar.

> **Provado.** As notas de atualização 1.65.1 da editora corrigem o retorno de si mesma. A parte sobre outra cópia é inferida.　[J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H05](https://en.uesp.net/wiki/Legends:Patch/1.65.1)

### 605. Ordem em uma invocação

**605.1** A Estratega da Guarda Leão concede Barreira antes que a habilidade Invocar de Dragão Caído seja resolvida.

> **Provado.** A nota de atualização oficial 2.12 enuncia essa ordem.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**605.2** A Artesã do Império do Leste verifica a saúde do Aliado Robusto levando em conta o bônus que o Aliado Robusto recebe da sua própria habilidade.

> **Provado.** A nota de atualização oficial 2.14 enuncia que Aliado Robusto recebe o bônus condicional.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

**605.2a** Alto Hrothgar aplica o seu efeito depois das habilidades de Dragão Automatizado e Barão da Fenda.

> **Provado.** A nota de atualização 2.7 fixa essa ordem para as duas criaturas.　[S05](https://legends-decks.com/archives/30865) · [H50](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**605.2b** A Artesã do Império do Leste dá +1/+1 e Guarda ao Encrenqueiro antes da Batalha realizada pela habilidade Invocar desse Encrenqueiro.

> **Provado.** Visto em uma gravação e exigido por duas soluções escritas de quebra-cabeças. A previsão de um jogador discorda (E319).　[H69](https://www.youtube.com/watch?v=k8si48VnEbk) · [H54](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [E319](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154)

> **Nota.** Outras cartas podem reagir antes da habilidade Invocar da criatura que entra: Berserker of the Pale fortalece Mulaamnir antes da sua Batalha (E98), suportes curam antes de Blackreach Rebuilder (E99).

**605.3** Fabricante Servo, Fabricante de Nix-Hound e Fabricante Kagouti levam em conta uma carta neutra criada na invocação deles.

> **Provado.** A nota de atualização oficial 2.15 corrige isso para os três Fabricantes.　[S02](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [S01](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/)

> **Nota.** Desde a 2.3, efeitos que verificam o poder ou a saúde na invocação têm os outros bônus aplicados primeiro (E471).

**605.4** Quando não há espaço suficiente, o tipo de invocação e as restrições do efeito que a cria são levados em conta.

> **Deduzido.** Generalização editorial: correções oficiais mostram que cartas diferentes se comportam de modo diferente quando as zonas estão cheias.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E469](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3167611029753566696) · [E457](https://web.archive.org/web/20180621161705id_/https://legends.bethesda.net/en/article/2CqOPfim24IaU2QqCEaOkc/game-update-72-patch-notes-may-2-2018)

> **Nota.** Raise Dead coloca as duas criaturas na única zona com espaço; Conscription não descarta mais as cartas que não pode colocar (E469). Genius Pathmage em uma zona cheia invoca na outra (E457).

**605.4a** Se a zona do Erudito de Conjuração está cheia, o seu Atronach de Gelo pode aparecer na outra zona.

> **Provado.** A nota de atualização oficial 2.2.1 o enuncia para Erudito de Conjuração.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**605.4b** Se ambas as zonas estão cheias, o Bosque Hist não é sacrificado no início do turno por uma invocação que não pode acontecer.

> **Provado.** Nota de atualização oficial 2.2.1: Bosque Hist não é sacrificado sem efeito quando as duas zonas estão cheias.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E507](https://web.archive.org/web/20171228123236id_/https://legends.bethesda.net/articles/letter-from-the-devs-jan-2017)

**605.5** A habilidade Invocar de Promesseiro do Pacto é resolvida depois que ele foi totalmente colocado em jogo.

> **Provado.** Nota de atualização 2.10 da editora conforme recontada pela UESP. Refere-se a esta única carta.　[H11](https://en.uesp.net/wiki/Legends:Patch/2.10)

**605.6** A Mãe Fátua cria cópias da criatura jogada antes que a habilidade Invocar dessa criatura peça um alvo. Depois, as habilidades Invocar da original e das cópias são resolvidas na ordem do seu aparecimento.

> **Provado.** Visto em uma gravação: as cópias aparecem antes do pedido de alvo. A ordem das habilidades Invocar depois disso é inferida.　[H59](../en/TESL_Solo_2023.html) · [E269](https://discord.com/channels/186207370303504384/186207370303504384/447912624341123085)

**605.6a** Desde a versão 1.59.2, Mãe Fátua não copia a si mesma, mesmo que o seu custo seja 2.

> **Provado.** Nota de atualização 1.59.2 da editora conforme recontada pela UESP. Ela fala de si mesma, não de outra Mãe Fátua.　[H76](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E378](https://discord.com/channels/186207370303504384/186207370303504384/214873850750566400)

**605.6b** Mãe Fátua também copia uma criatura jogada por meio de Profecia no turno do oponente.

> **Provado.** Visto em uma gravação do cliente anterior à 2.0. Nenhuma gravação do cliente final é citada.　[E10](https://www.youtube.com/watch?v=K37fjiH11HE)

## 7. Ações e estados do jogo

### 700. Compra e limite da mão

**700.1** Em uma compra normal, o jogador pega a carta do topo do seu deck. Se o deck estiver vazio, aplica-se 701.

> **Deduzido.** Definição editorial: nenhuma fonte enuncia que a carta do topo é pega. A referência sobre o deck vazio concorda com o código do cliente e um artigo de dicas.　[CC02](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2** O limite normal da mão é de dez cartas. Se a mão já estiver cheia, uma compra normal não acrescenta outra carta a ela.

> **Provado.** O glossário do cliente enuncia o limite de dez cartas; o código do cliente concorda que uma carta comprada com a mão cheia não permanece nela.　[H58](../en/TESL_Solo_2023.html) · [CC11](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2a** Uma carta que um efeito compra do deck enquanto a mão está cheia não vai para a mão. O cliente mostra “Sua mão está cheia”, e a carta é queimada.

> **Provado.** Gravações mostram a mensagem e a carta queimada; um artigo de suporte e o código do cliente concordam e nomeiam a pilha de descarte.　[CC11](TESL_client_code.txt) · [N04](https://web.archive.org/web/20200921181835id_/https://help.bethesda.net/app/answers/detail/a_id/38161/~/why-did-the-card-i-drew-disappear-and-not-go-into-my-hand-in-the-elder-scrolls%3A) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E07](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [H65](../en/TESL_Solo_2023.html) · [E238](https://discord.com/channels/186207370303504384/186207370303504384/529887476106657812)

> **Nota.** Uma carta queimada com a mão cheia vai para a pilha de descarte (N04, CC11).

**700.3** Este limite não exige que a mão seja reduzida a dez imediatamente depois que uma carta Dupla se divide. Ver 203.

> **Deduzido.** Baseia-se em relatos de jogadores sobre mãos acima de dez depois de uma divisão e em uma dica do cliente recontada pela wiki. Nenhuma gravação mostra uma divisão.　[F03](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**700.3a** De acordo com o glossário do cliente, uma carta com Profecia não jogada pode aumentar a mão acima de dez.

> **Provado.** O próprio glossário do cliente e um artigo de suporte dizem isso. Contradito, para a versão beta, pela memória de um jogador: E356.　[H58](../en/TESL_Solo_2023.html) · [N03](https://web.archive.org/web/20200921180502id_/https://help.bethesda.net/app/answers/detail/a_id/35431/~/why-was-my-opponent-able-to-have-more-than-10-cards-in-their-hand-in-the-elder) · [E377](https://discord.com/channels/186207370303504384/186207370303504384/215536857679790080) · [E69](https://discord.com/channels/186207370303504384/233312983734943744/432841884269019139) · [E356](https://discord.com/channels/186207370303504384/186207370303504384/218459687580860416)

> **Nota.** Gravações mostram mãos muito acima de dez; as cartas que Mecinar coloca na mão parecem, por inferência, não estar sujeitas ao limite (H65).

**700.4** Quando a mão está cheia, uma Bênção de Leafwater que deveria retornar com uma cura permanece na pilha de descarte. Recuperar não retorna mais cópias do que há espaços livres.

> **Provado.** A nota oficial 2.10 e o anúncio de um hotfix dizem que esses dois efeitos não adicionam cartas a uma mão cheia.　[L06](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L03](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04](https://legends-decks.com/archives/31218)

### 701. Deck vazio · Sem Cartas

**701.1** Se um jogador precisa comprar uma carta de um deck vazio e tem uma runa intacta, uma runa intacta é destruída.

> **Provado.** Visto em gravações do cliente original e lido no seu código; uma nota oficial concorda.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**701.1a** Nenhuma nova compra é realizada pela destruição de uma runa segundo 701.1. As runas restantes não são destruídas automaticamente pela mesma tentativa.

> **Provado.** A nota oficial 2.6 enuncia que não há compra repetida; o código do cliente e as gravações concordam que uma runa é perdida por tentativa.　[CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe)

**701.1b** Uma mão cheia não cancela 701.1 e 701.2.

> **Provado.** Gravações mostram Sem Cartas sendo resolvida com dez cartas na mão.　[E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [E02](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [CC02](TESL_client_code.txt) · [E16](https://steamcommunity.com/app/364470/discussions/0/3109141414219557899/)

> **Nota.** Sem Cartas também reduz a saúde até o limiar da runa destruída (de 48 para 20 com quatro runas restantes); sem nenhuma runa restante, a saúde cai para 0 (E528, CC02).

**701.1c** 701.1 e 701.2 aplicam-se a toda compra para a qual o deck não tem carta, uma vez para cada compra dessas, seja a compra normal ou o efeito de uma carta. Para Lockpick, isso vale desde a versão 1.66.0; para Recruta da Guilda dos Ladrões, Fate Weaver e Nahkriin, desde a versão 1.69.0.

> **Provado.** O código do cliente aplica a regra uma vez para cada compra que falta, seja qual for a sua causa; notas oficiais corrigem cartas de compra individuais da mesma forma. Uma ação de compra pode ter a regra desativada; não se sabe se alguma carta faz isso.　[CC02](TESL_client_code.txt) · [E50](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [E49](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [E455](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861751) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553)

**701.2** Se já não havia runas intactas antes da tentativa de compra, aplica-se 104.3b, sujeita a 104.4.

> **Provado.** Lido no código do cliente e visto em gravações em que a saúde cai para 0 quando não resta nenhuma runa.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

> **Exemplo.** Um jogador tem uma runa e nenhuma carta no deck. A primeira tentativa de compra destrói a runa. Somente a tentativa seguinte, sem runa, satisfaz a condição de 104.3b.

### 702. Runas

**702.1** Os limiares de runa iniciais são 25, 20, 15, 10 e 5 de saúde. Quando a saúde cai até um limiar ou abaixo dele, a runa intacta correspondente é destruída.

> **Provado.** Gravações mostram runas destruídas nesses limiares; um artigo de suporte e a wiki concordam.　[H63](../en/TESL_Solo_2023.html) · [E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2** Cada runa intacta que é ultrapassada é contada uma vez. A cura posterior não restaura as runas destruídas.

> **Provado.** Uma gravação mostra que, depois de uma cura, cruzar o mesmo limiar de novo não faz comprar nenhuma carta.　[H64](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2a** Uma runa restaurada enquanto a saúde do seu dono já está abaixo do limiar dessa runa permanece intacta até que esse jogador volte a perder saúde.

> **Provado.** Visto em uma gravação: uma runa restaurada com saúde negativa permanece até a próxima perda de saúde.　[H79](https://www.youtube.com/watch?v=fBi3BqqJ3_4)

**702.2b** Desde a versão 2.10, se um jogador recebe dano fatal e é curado dele, as runas cruzadas por esse dano são destruídas e o jogador compra as cartas correspondentes.

> **Provado.** Declarado na nota de atualização oficial 2.10. Não há gravação do cliente.　[H95](https://en.uesp.net/wiki/Legends:Patch/2.10)

> **Exemplo.** Um jogador tem 26 de saúde. Depois de 7 de dano, restam 19. Se as duas runas em 25 e 20 estiverem intactas, ambas são destruídas.

**702.3** Para cada runa destruída, o seu dono normalmente compra uma carta. A exceção para Sem Cartas é dada em 701.1a.

> **Provado.** Gravações mostram uma carta comprada por uma runa destruída; a exceção de Sem Cartas está no código do cliente e em uma nota oficial.　[E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**702.4** Se uma habilidade exige apenas que uma runa seja destruída, a destruição por dano de uma zona especial também vale. Se uma criatura aliada for especificada, essa própria criatura precisa destruir a runa.

> **Provado.** A nota oficial 2.12 declara a parte sobre zonas especiais. A parte sobre uma criatura aliada especificada é inferida.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**702.5** Se um efeito exige que uma runa de um jogador seja destruída e esse jogador não tem runas intactas, a saúde desse jogador é reduzida a zero, e aplica-se 104.3a, sujeita a 104.4 e a Coração Mecânico. Para uma compra de um deck vazio, aplica-se 701.2.

> **Deduzido.** Uma publicação oficial sobre Lyris Titanborn e a resposta de um desenvolvedor sobre The Ultimate Heist dizem que um jogador nessa situação perde. Que a saúde é reduzida a zero, e a parte sobre Coração Mecânico, apoiam-se na wiki de referência e em jogadores.　[E187](https://discord.com/channels/186207370303504384/186207370303504384/636242643348750366) · [E169](https://discord.com/channels/186207370303504384/360856235676925952/563462855685308489) · [H23](https://en.uesp.net/wiki/Legends:Runes) · [E14](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E15](https://en.uesp.net/wiki/Legends:The_Ultimate_Heist) · [E68](https://discord.com/channels/186207370303504384/233312983734943744/699606508043894885)

> **Exemplo.** O oponente tem 40 de saúde e nenhuma runa intacta. The Ultimate Heist reduz a saúde do oponente a zero e ainda rouba uma carta.

### 703. Resposta de runa · Profecia

**703.1** Quando um jogador compra uma carta com Profecia pela destruição de uma runa, ele pode jogá-la imediatamente de graça. Se não o fizer, a carta normalmente permanece na mão.

> **Provado.** Gravações mostram a jogada imediata; um artigo de suporte diz que ela não custa nada; o glossário mostra uma carta não jogada na mão.　[E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [H58](../en/TESL_Solo_2023.html) · [E472](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3316234163929076582) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.1a** O cliente tem o aviso “REACTION” para a decisão pendente. A decisão tem tempo limitado. Ver 107.2.

> **Provado.** O aviso está no arquivo de texto do cliente, e o temporizador, nas notas de atualização. A ligação do aviso com Profecia é lida no nome interno da string.　[E33](TESL_client_strings.txt) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64)

**703.1b** Uma carta comprada por uma runa e jogada por meio de Profecia é considerada como tendo sido comprada. Uma habilidade que se aplica a uma carta quando ela é comprada é considerada aplicável a essa carta.

> **Deduzido.** Uma generalização a partir de três correções oficiais de cartas individuais; nenhuma fonte declara a regra geral.　[E51](https://en.uesp.net/wiki/Legends:Patch/2.3) · [H39](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40](https://en.uesp.net/wiki/Legends:Patch/2.11)

**703.1c** Desde a versão 2.6.1, Seducer Darkfire também impede que uma carta do custo escolhido seja jogada por meio de Profecia.

> **Provado.** Declarado na nota de atualização oficial 2.6.1. Não há gravação do cliente.　[E52](https://en.uesp.net/wiki/Legends:Patch/2.6.1)

**703.2** A jogada imediata também é permitida no turno do oponente. As condições obrigatórias para escolher um alvo e um espaço continuam se aplicando. A compra normal de uma carta com Profecia não dá essa permissão.

> **Provado.** Gravações mostram uma Profecia jogada no turno do outro jogador. As partes sobre alvos, espaços e uma compra normal são inferidas.　[E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.3** Quando uma runa inimiga é destruída, uma Forma de Fera aplicável muda a criatura antes da resposta por meio de Profecia. O Arauto dos Companheiros dá +1/+1 aos Lobisomens aliados antes dessa resposta.

> **Deduzido.** A ordem de Forma de Fera é inferida a partir da sua redação com When e de relatos de jogadores. A parte sobre Arauto dos Companheiros é declarada na nota oficial 1.66.1.　[R01](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [E341](https://discord.com/channels/186207370303504384/186207370303504384/330024306329255936) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

**703.4** O dano adicional da Saqueadora Incansável e a cura do Curandeiro de Dawnstar por aquela runa são executados depois que a oportunidade de jogar a Profecia foi dada e a resposta escolhida foi concluída.

> **Provado.** Notas oficiais mudaram ambas as habilidades para After por causa de uma resposta por meio de Profecia; gravações mostram a cadeia em espera.　[R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E105](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s)

**703.4a** Se, durante essa resposta, a fonte for privada da habilidade relevante por meio de Silêncio, a habilidade não é executada para aquela runa.

> **Provado.** Declarado na nota de atualização oficial 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

> **Exemplo.** Um jogador responde à destruição de uma runa e aplica Silêncio na Saqueadora Incansável. O dano que já destruiu a runa permanece. Não há ponto de dano adicional da Saqueadora por ela.

> **Nota.** A regra 703.4a está estabelecida para Silêncio. O resultado quando a fonte é destruída, retornada à mão ou muda de controlador durante uma resposta de runa não está fixado por uma declaração dos desenvolvedores. Ver B-929.

### 704. Ferimento, cura e restrições

**704.1** Uma criatura pode ficar Ferida por causa de dano ou de um modificador de saúde negativo. Sair do jogo remove Ferida.

> **Provado.** O glossário do cliente define Ferida assim; uma nota oficial diz que sair do jogo a remove.　[N20](TESL_client_strings.txt) · [E34](TESL_client_strings.txt) · [E473](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2462808914513937186) · [E474](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2480825216207337357) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

> **Nota.** Desde a 2.7, fortalecimentos posteriores não removem o estado Ferida causado por uma penalidade de saúde (E474).

**704.2** Cura remove dano dentro da saúde máxima atual da criatura. Uma penalidade de estatísticas permanece.

> **Provado.** O glossário do cliente diz que uma criatura curada tem a saúde totalmente restaurada. Que uma penalidade de estatísticas permanece apoia-se na wiki de referência.　[N20](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal)

**704.3** Regeneração restaura a saúde no início do turno do controlador. Uma penalidade ativa de uma Maldição permanece.

> **Provado.** O glossário do cliente diz isso. Que uma Maldição permanece apoia-se na wiki de referência.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**704.4** Um Prender normal priva a criatura da sua próxima oportunidade de atacar no próprio turno. Ele termina no final de um turno no qual a criatura perdeu um ataque por causa dele. Um Prender permanente não é removido quando a duração normal expira.

> **Provado.** O glossário do cliente declara o Prender normal e o seu fim. Um Prender permanente que perdura é visto em uma gravação.　[N20](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle) · [E334](https://discord.com/channels/186207370303504384/186207370303504384/378935721030975489) · [E119](https://www.youtube.com/watch?v=mgCSbcc1UC8&t=115s) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes)

> **Nota.** Dres Renegade remove o Prender permanente de Vigilant Ancestor somente enquanto Dres Renegade estiver em jogo; ele retorna quando Dres Renegade sai (E518).

**704.5** Silêncio remove habilidades, itens, modificadores de estatísticas, Cobertura e Prender. Ele não cura dano; para um bônus de saúde perdido, ver 704.5c.

> **Provado.** O glossário do cliente nomeia itens, modificadores de estatísticas, habilidades, Recursos e Cobertura; o código do cliente concorda. Prender apoia-se na wiki de referência; que o dano permanece, no código (CC06). No código, alterações de custo, poder e saúde armazenadas como permanentes continuam; não se sabe quais cartas as fazem.　[N20](TESL_client_strings.txt) · [CC12](TESL_client_code.txt) · [CC06](TESL_client_code.txt) · [N06](https://web.archive.org/web/20200921180330id_/https://help.bethesda.net/app/answers/detail/a_id/35443/~/why-did-one-of-my-creatures-lose-both-its-abilities-and-keywords-when-it-was) · [U08](https://en.uesp.net/wiki/Legends:Silence) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [E380](https://discord.com/channels/186207370303504384/186207370303504384/214501310970593281)

> **Nota.** Duas correções oficiais mostram que uma criatura silenciada ainda pode receber fortalecimentos posteriores e recuperar Recursos roubados (E477, E448).

**704.5a** Quando recursos são concedidos e Silêncio é aplicado ao mesmo tempo, os recursos são concedidos primeiro e depois Silêncio é aplicado.

> **Provado.** Declarado na nota de atualização oficial 1.69.　[E452](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [T02](https://legends-decks.com/archives/30854)

**704.5b** Enquanto o controlador de Umaril tiver em jogo uma Guardiã dos Sussurros que não esteja Silenciada, Umaril the Unfeathered retorna sem Silêncio e pode retornar de novo. Se essa Guardiã dos Sussurros estiver Silenciada, Umaril entra em jogo e depois é Silenciado.

> **Provado.** Uma gravação do cliente original mostra os dois casos. O registro de fontes anota um resultado oposto em K04.　[V26](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K04](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/)

**704.5c** Quando um bônus de saúde máxima é perdido, por meio de Silêncio ou de qualquer outra forma, a saúde atual é reduzida ao novo máximo somente se estiver acima dele. Caso contrário, a saúde atual não muda.

> **Provado.** O código do cliente das versões 2.5.2 e 2.17.0; exemplos de jogadores de 2017 a 2024 dão os mesmos resultados. Não há gravação.　[CC06](TESL_client_code.txt) · [E64](https://discord.com/channels/186207370303504384/233312983734943744/584643112022835201) · [E170](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [E249](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E314](https://discord.com/channels/186207370303504384/186207370303504384/336844994818080768)

> **Exemplo.** Uma criatura 1/1 foi fortalecida para 3/3 e recebeu 2 de dano, de modo que resta 1 de saúde. Depois de Silêncio, ela é uma 1/1 com a saúde completa. Se não tivesse recebido dano, também seria uma 1/1.

### 705. Destruição, sacrifício e banimento

**705.1** Uma criatura destruída normalmente vai para a pilha de descarte. Último Suspiro é acionado quando uma criatura com essa habilidade é destruída.

> **Provado.** O glossário do cliente diz que Último Suspiro é acionado quando a carta é destruída; capturas de tela e notas oficiais mostram cartas mortas na pilha de descarte.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E477](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2451574645855155847)

**705.2** Com Sacrifício, o jogador destrói a própria carta. Se uma criatura com Último Suspiro for destruída dessa forma, aplica-se 705.1.

> **Provado.** O glossário do cliente define Sacrifício como destruir a sua própria carta, e Último Suspiro como acionando na destruição. Gravações mostram o sacrifício.　[N19](TESL_client_strings.txt) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [H64](../en/TESL_Solo_2023.html) · [H63](../en/TESL_Solo_2023.html)

**705.3** Banir remove uma carta do jogo. Banir, por si só, não satisfaz uma condição de destruição.

> **Provado.** O glossário do cliente diz que uma carta banida é removida do jogo. Que isso não é destruição é inferido.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E198](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [U18](https://en.uesp.net/wiki/Legends:Consume)

> **Nota.** Banir ainda conta como sair do jogo: Umaril atingido por Cast Into Time aparece na outra zona com Silêncio. Os quadros não mostram o texto da carta (E125).

> **Nota.** Segundo palavras de jogadores e capturas de tela, Banir por meio de Matança não cancela Último Suspiro: a criatura morre, Último Suspiro é acionado e depois a carta sai da pilha de descarte (E414).

**705.4** Com Consumir, a carta escolhida é removida da própria pilha de descarte do jogador. Não há uma segunda destruição.

> **Provado.** O glossário do cliente diz isso. Que não há uma segunda destruição é inferido.　[N19](TESL_client_strings.txt) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

**705.4a** A escolha de uma carta para Consumir pode ser cancelada. A criatura cujo Invocar ofereceu Consumir permanece em jogo, a magia gasta não é devolvida, e Consumir não é executado.

> **Provado.** Visto em gravações: a janela de Consumir é fechada com Cancelar e nada é consumido. O clique em si não é visível.　[H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s) · [E123](https://www.youtube.com/watch?v=AE6eFBwU1-E&t=149s)

### 706. Mudança, substituição e cópia

**706.1** Com Mudar, o dano recebido, os itens e os modificadores são mantidos. Forma de Fera é um tipo de Mudar.

> **Provado.** O patch 1.63 diz que Mudar mantém o dano, os itens e as modificações; o glossário do cliente diz que Forma de Fera muda a criatura.　[E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [N21](TESL_client_strings.txt) · [U11](https://en.uesp.net/wiki/Legends:Change) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

> **Nota.** Whiterun Protector ainda ganha Guarda quando a sua Forma de Fera é acionada sob Detenção (E166).

> **Nota.** Segundo um quadro e palavras de jogadores, Underforge usado em Aela the Huntress a transforma em um Lobisomem, mas não dá bônus de Forma de Fera (E429).

> **Nota.** Uma carta que muda de forma depois de se tornar um lobisomem mantém o tipo de criatura Lobisomem (E512).

**706.2** Uma cópia de uma carta não tem nenhuma das alterações de estatísticas nem os Recursos adicionados do original. Suas outras propriedades, e qualquer exceção, são determinadas pelo efeito de cópia. A invocação por nome é regida por 200.2.

> **Provado.** O glossário do cliente declara a primeira frase. A segunda é extraída de cartas individuais.　[N19](TESL_client_strings.txt) · [Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [X06](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes)

> **Nota.** Renascimento Negro não copia permanentemente a imunidade contínua, e Fabricantes personalizados copiados mantêm o seu texto (E515).

**706.3** Com Transformar, a criatura anterior é substituída por uma nova, sem os itens e modificadores anteriores. Se a nova criatura tiver Invocar, essa habilidade é executada.

> **Provado.** O glossário do cliente e o patch 1.63 descrevem Transformar como a substituição por uma nova criatura que executa o seu Invocar. Contraditado pela memória de um jogador: E149.　[H58](../en/TESL_Solo_2023.html) · [E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E149](https://discord.com/channels/186207370303504384/186207622909788161/814557671247708191)

> **Nota.** Uma criatura transformada em outra com uma habilidade estática, como Hist Speaker ou Covenant Marauder, recebe essa habilidade (E514).

**706.3a** Para Cobertura em Transformar na Zona das Sombras, ver 402.4a.

> **Deduzido.** Uma referência cruzada a 402.4a; não declara nada por si mesma.

### 707. Busca e criação de cartas

**707.1** Uma busca em um deck só pode encontrar uma carta que esteja no deck especificado e atenda às condições da busca. Criar uma carta não exige que ela esteja no deck.

> **Deduzido.** Uma definição editorial de busca e criação. O texto do cliente sobre cartas Criadas é compatível com a segunda frase; nenhuma fonte declara a regra inteira.　[Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [E34](TESL_client_strings.txt)

**707.2** Ser do tipo Atronach é suficiente para a verificação de tipo correspondente. O conjunto de resultados possíveis da geração aleatória é determinado separadamente para o efeito que cria.

> **Deduzido.** Extraído de algumas cartas e linhas de patch sobre o tipo Atronach. Nenhuma fonte declara o que cada conjunto aleatório contém.　[Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y12](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11](https://tesl-decks.com/en/cards/alfiq-conjurer-vD) · [Y01](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

> **Exemplo.** A Maga de High Rock cria uma carta na mão. O Tutor de Conjuração verifica uma invocação. Ter o tipo Atronach não garante que uma carta possa ser obtida por meio da Maga de High Rock.

**707.3** Se não houver carta adequada, aplica-se o resultado que o efeito especifica para esse caso.

> **Deduzido.** Uma generalização editorial: cada efeito nomeia o seu próprio resultado quando nada se encaixa. Nenhuma fonte declara isso como regra.　[Y13](https://legends-decks.com/archives/30402)

**707.3a** Quando não há criatura adequada para o Chantre de Akatosh, pode aparecer um Pão Doce 0/1 especial com custo 1. Isso não estabelece o custo original da ação.

> **Deduzido.** Apoia-se na wiki de referência e em relatos de jogadores. Nenhum texto oficial nem gravação mostra o resultado alternativo para Chantre de Akatosh.　[Y13](https://legends-decks.com/archives/30402) · [Y14](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y15](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y37](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**707.3b** Quando não há criatura neutra adequada, o Coletor de Peças invoca o Gigante Antigo, levando em conta o número de acionamentos de Furto. Na zona Loucura, uma criatura com custo 12 se transforma, depois de Furto, em um Gigante Antigo com custo 13.

> **Deduzido.** A nota de atualização 2.14 declara que uma criatura de custo 12 na zona Loucura se torna um Gigante Antigo de custo 13. O resultado alternativo de Coletor de Peças em si não é citado.　[Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

## 8. Recursos e mecânicas

### 800. Barreira, Letal e Atravessar

**800.1** Barreira impede a primeira instância de dano que a criatura receberia e desaparece. As instâncias de dano posteriores são verificadas separadamente.

> **Provado.** O glossário do cliente define Barreira assim, e o código do cliente concorda.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt)

> **Nota.** Um jogador também pode ter Barreira, por exemplo de Tel Vos Magister (E458).

**800.2** Letal destrói uma criatura à qual uma fonte com Letal causou dano. Se todo o dano for impedido, Letal não destrói o alvo.

> **Provado.** O glossário do cliente define Letal. Que um dano totalmente impedido não destrói segue da sua redação sobre criaturas danificadas.　[H58](../en/TESL_Solo_2023.html)

**800.2a** Letal também se aplica ao dano que uma criatura causa com o seu próprio Invocar.

> **Provado.** O glossário do cliente diz que Letal funciona por meio de combate ou de outras habilidades. O dano de Invocar não é nomeado separadamente.　[H58](../en/TESL_Solo_2023.html)

**800.3** Quando uma criatura atacante com Atravessar causa dano a uma criatura, o excedente sobre a saúde restante do alvo é causado ao controlador dele.

> **Provado.** A definição da publicadora no patch 1.64, coincidente com o código do cliente.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt)

**800.3a** O contragolpe de uma criatura defensora não transfere o excedente. Letal não reduz o limiar para o cálculo do excedente. Se Barreira impediu o golpe inteiro, não há excedente.

> **Provado.** O patch 1.64 diz que Atravessar não se aplica na defesa; o código sustenta a parte sobre Barreira. A parte sobre Letal apoia-se na wiki de referência.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

> **Nota.** Uma criatura com Atravessar levada a uma Batalha no turno do oponente não causou nenhum dano excedente ao oponente (E137).

**800.3b** Para uma ação com Atravessar, o excedente é calculado separadamente para cada alvo que recebe dano.

> **Deduzido.** Somente o código do cliente mostra que o excedente é contado para cada alvo, e não apenas em um ataque. Uma carta que dá Atravessar a ações é compatível com isso.　[CC09](TESL_client_code.txt) · [PC17](https://tesl-decks.com/en/cards/ancano-aA) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough) · [N21](TESL_client_strings.txt)

> **Exemplo.** O atacante tem 5 de poder, Letal e Atravessar. O alvo tem 3 de saúde. Sem outros efeitos, o oponente receberá 2 de dano. Se o alvo estiver protegido por Barreira, ele sobreviverá ao golpe e o oponente não receberá dano.

### 801. Drenar, Furto e Matança

**801.1** No turno do controlador da fonte, Drenar restaura a esse controlador saúde igual ao dano causado pela fonte.

> **Provado.** O glossário do cliente declara isso; o código do cliente e duas capturas de tela concordam.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt) · [E413](https://discord.com/channels/915948762638221362/915948762638221366/1033345578958073898)

**801.2** Furto é acionado quando uma criatura com Furto causa dano ao oponente, inclusive fora de um ataque ou por meio de Atravessar. Dano apenas a uma criatura não é suficiente.

> **Provado.** O glossário do cliente fala de qualquer dano ao seu oponente; notas de atualização mostram Furto por meio de Atravessar.　[N21](TESL_client_strings.txt) · [B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [B10](https://legends-decks.com/archives/30437) · [E423](https://discord.com/channels/915948762638221362/918993525939523624/1005221502691594281) · [E342](https://discord.com/channels/186207370303504384/186207370303504384/388101363877281792)

**801.2a** A morte do Líder da Matilha quando Furto é acionado por meio de Atravessar ou do Subchefe de Skooma não impede a invocação do Lobo Filhote.

> **Provado.** Declarado nas notas de atualização 2.13 da publicadora.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

**801.3** Para Matança, a criatura precisa destruir outra criatura no turno do seu controlador. Essa criatura pode ser aliada ou inimiga. Uma eliminação fora do combate também conta.

> **Provado.** O anúncio da publicadora e o patch 1.63 declaram isso; o código do cliente concorda.　[E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E53](https://en.uesp.net/wiki/Legends:Patch/1.63) · [CC03](TESL_client_code.txt) · [E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903)

**801.3a** Se duas criaturas destruíram uma à outra, a condição é verificada separadamente para cada uma, levando em conta de quem é o turno. A morte do Lorde da Garra Noturna ao mesmo tempo que a sua vítima não cancela a sua Matança.

> **Provado.** A nota do patch 1.65 diz que a Matança de Lorde da Garra Noturna é acionada mesmo que ele morra ao mesmo tempo; o código do cliente concorda. Contra isso, para o cliente antigo: um clipe com uma Matança concedida (E561) e palavras de jogadores (E359, E348).　[B10](https://legends-decks.com/archives/30437) · [CC03](TESL_client_code.txt) · [E358](https://discord.com/channels/186207370303504384/186207370303504384/227913404948545536) · [E561](https://www.twitch.tv/justalazygamer/clip/CrackySpikyDelicataOMGScoots) · [E359](https://discord.com/channels/186207370303504384/186207370303504384/285757132073205762) · [E348](https://discord.com/channels/186207370303504384/186207370303504384/336420879221260288)

**801.3b** Destruir a si mesma, destruir um suporte e descartar uma carta não satisfazem a condição de Matança.

> **Provado.** A publicadora diz que Matança precisa de outra criatura. Para suportes e descartes, há também uma linha do patch 2.2 conhecida apenas como citada por um jogador.　[E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903) · [CC03](TESL_client_code.txt) · [E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E288](https://discord.com/channels/186207370303504384/186207370303504384/495091614700666880) · [E148](https://discord.com/channels/186207370303504384/186207622909788161/494739854668595202)

> **Exemplo.** No quebra-cabeça N10, o portador de Besta de Mercúrio mata outra Aspirante a Morag Tong aliada. Matança é executada para o portador. Se o portador destruir a si mesmo, aplica-se 801.3b.

> **Nota.** Antes do patch 2.8, uma criatura que destruísse a si mesma podia acionar a sua própria Matança (E500).

### 802. Reunião e Veterano

**802.1** Quando uma criatura ataca, cada Reunião nela dá +1/+1 a uma criatura aleatória na mão do controlador. Se houver apenas uma criatura na mão, ela recebe todos esses bônus.

> **Provado.** O glossário do cliente diz isso. Várias Reunião em uma mesma criatura apoiam-se na wiki de referência.　[N21](TESL_client_strings.txt) · [U15](https://en.uesp.net/wiki/Legends:Rally) · [E300](https://discord.com/channels/186207370303504384/186207370303504384/517181198519500801)

**802.2** Veterano concede o seu bônus depois do primeiro ataque, se a criatura sobreviveu a ele.

> **Provado.** O glossário do cliente diz isso; uma gravação mostra o marcador depois de um ataque.　[N21](TESL_client_strings.txt) · [U14](https://en.uesp.net/wiki/Legends:Veteran) · [E136](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

**802.3** Receber de novo um recurso que já possui não dá outro +1/+1 a Jack Maníaco. Receber um novo recurso também pode fortalecê-lo enquanto está fora do jogo.

> **Provado.** As notas de atualização 2.7 da publicadora declaram as duas partes. Contraditado pela memória de um jogador: E220.　[Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E220](https://discord.com/channels/186207370303504384/186207370303504384/1209136244618170368)

### 803. Trair e Plano

**803.1** Depois de jogar uma ação com Trair, o jogador pode sacrificar uma criatura própria para jogar essa ação novamente. Alvos legais são escolhidos para a jogada repetida.

> **Provado.** Os artigos da publicadora descrevem Trair. A escolha de novos alvos para a repetição não tem fonte direta aqui.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [E517](https://web.archive.org/web/20181125164328id_/https://legends.bethesda.net/en/article/8wRqlkUnCgSoUMqCykmqs/the-elder-scrolls-legends-2-4-patch-notes)

> **Nota.** Trair ainda é oferecido quando a própria ação enche as suas zonas (E456, E475).

**803.1a** A repetição por Trair está disponível uma vez. A jogada repetida também conta como a jogada de uma ação para as habilidades aplicáveis que ainda estiverem em jogo.

> **Provado.** A publicadora limita a repetição a uma vez. A parte sobre contar como a jogada de uma ação apoia-se na wiki e em jogadores.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E11](https://en.uesp.net/wiki/Legends:Betray) · [E73](https://discord.com/channels/186207370303504384/620315959730765846/634413261168574484) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

**803.1b** Nenhuma magia é gasta na jogada repetida. Uma alteração de custo que se aplicava apenas à primeira jogada não passa para a repetição; alterações de custo em vigor para todas as ações ou todas as cartas são levadas em conta.

> **Deduzido.** Apoia-se somente na wiki de referência; não há gravação.　[E11](https://en.uesp.net/wiki/Legends:Betray)

> **Nota.** Reparo de Baslizar não pode Trair a sua última criatura (E517); desde a 2.6 você pode sacrificar a única criatura depois de transformá-la, se houver uma criatura inimiga (Y37).

**803.2** Plano exige que este jogador tenha jogado anteriormente outra carta no mesmo turno. A mera invocação de outra carta por um efeito não satisfaz essa condição.

> **Provado.** O glossário do cliente diz isso. Que uma mera invocação não conta é extraído do patch 71 e de um jogador.　[N21](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E324](https://discord.com/channels/186207370303504384/186207370303504384/432354625270841344)

> **Nota.** Balmora Puppeteer recebe +1/+1 mesmo quando a carta que a invoca é a que ativaria o Plano dela naquele turno (E518).

### 804. Exaltar, Empoderar e Grito

**804.1** Ao jogar uma criatura com Exaltar, o jogador pode pagar o custo adicional especificado. Se o fizer, o efeito de Exaltar é aplicado e a criatura recebe o estado Exaltada.

> **Provado.** O glossário do cliente diz isso.　[N21](TESL_client_strings.txt) · [U22](https://en.uesp.net/wiki/Legends:Exalt) · [X11](https://legends-decks.com/archives/29387) · [E154](https://discord.com/channels/186207370303504384/186207622909788161/1298299007814205452)

**804.1a** Patriarca do Templo aciona separadamente o Exaltar das criaturas aliadas sem o pagamento adicional normal. A condição da proteção de Vivec é verificada segundo 104.4.

> **Deduzido.** Os textos das cartas são conhecidos apenas por catálogos de cartas. Que nenhum pagamento é necessário segue da redação.　[PC06](https://tesl-decks.com/en/cards/temple-patriarch-qi) · [X11](https://legends-decks.com/archives/29387)

**804.2** Cada ocasião separada em que se causa dano ao oponente aumenta um Empoderar aplicável neste turno.

> **Provado.** O glossário do cliente e o patch 2.9 definem Empoderar; uma gravação mostra dois golpes separados dando dois passos.　[H58](../en/TESL_Solo_2023.html) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [H62](../en/TESL_Solo_2023.html)

> **Exemplo.** Dois golpes de 20 de dano cada, de duas cópias de A Mãe Noturna, reduziram o custo de Espólios da Guerra na mão de 5 para 4 e para 3: o total é menos 2 por duas ocasiões de dano, não por quarenta pontos de dano. Ambas as reduções são mostradas depois do início do segundo acionamento (00:36,3 e 00:37,5). A atribuição de cada passo ao seu próprio golpe é uma inferência.

**804.3** Jogar um Grito eleva o nível das outras cópias desse Grito. O nível máximo é o nível três.

> **Provado.** O glossário do cliente diz isso. O terceiro nível como último apoia-se na wiki de referência.　[N21](TESL_client_strings.txt) · [U23](https://en.uesp.net/wiki/Legends:Shouts)

### 805. Minguar, Esvaecer e Mobilizar

**805.1** No ciclo normal, Minguar está ativo nos turnos ímpares e Esvaecer nos turnos pares.

> **Provado.** Declarado nas notas de atualização 2.11 da publicadora.　[E519](https://web.archive.org/web/20190630020505id_/https://legends.bethesda.net/en/article/c4KdbrBH2EINvGELZT0An/the-elder-scrolls-legends-2-11-patch-notes) · [U21](https://en.uesp.net/wiki/Legends:Wax_and_Wane)

**805.2** Mobilizar permite jogar um item em uma zona vazia. Um Recruta 1/1 é então invocado e é equipado com esse item. O jogador joga o item e invoca o Recruta.

> **Provado.** O patch 2.9 e um diário de desenvolvedor declaram isso.　[E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E397](https://web.archive.org/web/20201107225742/https://legends.bethesda.net/en/article/5Tg22iag2BluIwDATa0QQB/alliance-war-developer-diary-making-mobilize)

> **Nota.** O tipo de criatura do Recruta depende da carta com Mobilizar que o invoca (E397).

### 806. Caça ao Tesouro

**806.1** Caça ao Tesouro conta as compras adequadas no turno do controlador da criatura. A lista pode ser completada ao longo de vários turnos.

> **Provado.** O glossário do cliente declara isso.　[H58](../en/TESL_Solo_2023.html)

**806.2** A recompensa é dada uma vez. Quando a criatura sai do jogo, o progresso acumulado é reiniciado.

> **Provado.** O glossário do cliente diz que a recompensa vem uma vez; o patch 2.4 diz que sair do jogo reinicia o progresso.　[H58](../en/TESL_Solo_2023.html) · [Y36](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

**806.3** Se a primeira carta de uma única compra de duas cartas completa a lista, a recompensa é dada depois que a segunda carta é comprada.

> **Provado.** Declarado nas notas de atualização 1.69.0.　[T02](https://legends-decks.com/archives/30854)

### 807. Outros termos do cliente

**807.1** As regras desta seção repetem as descrições do próprio cliente para termos que não têm uma seção própria. São texto do cliente, não observações de comportamento.

> **Deduzido.** Uma declaração editorial sobre a origem das formulações da seção.　[E34](TESL_client_strings.txt)

**807.2** Montar. O jogador escolhe um bônus. Ele é dado à criatura com Montar e a todos os Factotums na mão e no deck desse jogador.

> **Provado.** Texto do cliente. Uma gravação mostra um desvio com Bedeviling Scamp que se lê como um erro do cliente: E90.　[E34](TESL_client_strings.txt) · [E90](https://www.youtube.com/watch?v=3Bb6UcboK8k&t=4s)

**807.3** Indestrutível. Uma carta com Indestrutível não pode ser destruída nem retornada à mão.

> **Provado.** Texto do cliente.　[E34](TESL_client_strings.txt)

**807.4** Pilhar. Pilhar é destruir uma runa aliada.

> **Provado.** Texto do cliente.　[E34](TESL_client_strings.txt)

**807.5** Substituir. Uma criatura é removida do jogo, e uma nova criatura é invocada no seu lugar. A nova criatura aciona as suas próprias habilidades de Invocar, mas outras cartas não reagem à sua invocação.

> **Provado.** O glossário do cliente diz isso por completo.　[N19](TESL_client_strings.txt) · [E34](TESL_client_strings.txt)

**807.6** Criada. Uma carta criada é uma carta colocada na mão de um jogador que não vem do deck desse jogador. Ver 707.

> **Provado.** Texto do cliente.　[E34](TESL_client_strings.txt)

**807.7** Recursos. Quando um texto fala de recursos em geral, o cliente lista Atravessar, Investida, Drenar, Guarda, Letal, Reunião, Regeneração e Barreira. Para itens, a lista também tem Mobilizar.

> **Provado.** Texto do cliente.　[E34](TESL_client_strings.txt)

**807.8** Imortal. O cliente tem um estado com esse nome e a descrição “You can’t lose the game.” Segundo a wiki de referência, a habilidade de Vivec dá ao jogador esse efeito (H20). Ver 104.4.

> **Provado.** O nome e a descrição do estado são texto do cliente. Que Vivec o concede apoia-se na wiki de referência.　[E34](TESL_client_strings.txt) · [H20](https://en.uesp.net/wiki/Legends:Vivec)

**807.9** Invadir. Invadir é melhorar o Portão do Oblivion de nível mais alto do jogador. Se o jogador não tiver um Portão do Oblivion, um é invocado na zona da direita. Para os níveis do portão, ver A-710.

> **Provado.** O glossário do cliente diz isso; o artigo dos desenvolvedores de 27.09.2019 descreve o mesmo.　[N23](TESL_client_strings.txt) · [E396](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [Y22](https://legends-decks.com/archives/29067)

> **Nota.** Um jogador diz que, com a zona da direita cheia, o Portão do Oblivion é invocado na zona da esquerda (E209). É um único comentário sem teste; nenhuma gravação foi encontrada.

**807.9a** Se vários Portões do Oblivion do jogador tiverem o mesmo nível mais alto, Invadir melhora o portão na zona mais à direita; dentre vários portões nessa situação em uma mesma zona, o mais à esquerda.

> **Provado.** A publicação oficial de 21.11.2019 diz isso; ela foi lida na incorporação de uma mensagem do Discord. Nenhuma gravação da escolha foi encontrada.　[E56](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539)

**807.10** Inspire. O arquivo do cliente tem um termo Inspire com a mesma descrição de Reunião (802.1). O glossário do cliente gravado em 2023 não o lista.

> **Provado.** Texto do cliente e uma gravação do glossário. Não está estabelecido se alguma carta do jogo lançado teve Inspire.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

**807.11** Frenesi. Segundo o arquivo do cliente, uma criatura com Frenesi precisa atacar durante o seu turno, ou é destruída no final desse turno. O glossário do cliente gravado em 2023 não lista Frenesi.

> **Provado.** Texto do cliente e uma gravação do glossário. Nenhuma carta com Frenesi foi encontrada, e o comportamento não foi observado.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

## Índice de termos

**Ação** · 302　Quando uma ação é jogada, suas instruções são executadas. A invocação, a causação de dano, a compra e outros eventos indicados nelas são verificados separadamente.

**Acionamento e resolução** · 602.2　Acionamento significa que a condição da reação foi satisfeita. Resolução significa a aplicação das suas instruções.

**After** · 602.4　Indica que a reação é resolvida depois do evento nomeado. Os limites do evento são estabelecidos para cartas individuais: para uma resposta de runa, ver 703.4; para a jogada de uma ação, 602.4a.

**Alvo** · 603.1　Um objeto ou jogador escolhido para que um efeito seja aplicado a ele.

**Anel de Magia** · 106.3　Um jogador pode, uma vez em cada um dos próprios turnos, gastar um uso do Anel de Magia para receber 1 de magia adicional naquele turno. O anel não ocupa um espaço de suporte.

**Arena** · 108.2　Um modo em que o jogador monta por seleção um deck de 30 cartas e joga uma série de partidas com ele: Solo Arena contra o computador, Versus Arena contra outros jogadores. Conhecido pela wiki.

**Ataque** · 503　Uma criatura com poder positivo normalmente pode atacar uma vez em cada um dos turnos do seu controlador, a partir do primeiro turno desse controlador depois da invocação.

**Ativar** · 304.2　Habilidades com Ativar são usadas à escolha do jogador. Uma habilidade normal desse tipo pode ser usada uma vez em cada um dos próprios turnos do jogador, se os usos necessários estiverem disponíveis.

**Atravessar** · 800.3　Quando uma criatura atacante com Atravessar causa dano a uma criatura, o excedente sobre a saúde restante do alvo é causado ao controlador dele.

**Atributos** · 105　Força, Inteligência, Determinação, Agilidade, Resistência.

**Banir** · 705.3　Remoção de uma carta do jogo. Por si só, não conta como destruição.

**Barreira** · 800.1　Barreira impede a primeira instância de dano que a criatura receberia e desaparece. As instâncias de dano posteriores são verificadas separadamente.

**Batalha** · 504.3　Uma troca de dano de combate determinada por um efeito, sem gastar o ataque normal.

**Caça ao Tesouro** · 806　Caça ao Tesouro conta as compras adequadas no turno do controlador da criatura. A lista pode ser completada ao longo de vários turnos.

**Carta Dupla** · 203.1　Uma carta Dupla é contada como uma carta no deck. Depois de uma compra normal, suas metades se tornam cartas independentes na mão.

**Cobertura** · 402.4　Proteção contra ser escolhida como alvo de um ataque.

**Compra** · 700　Em uma compra normal, o jogador pega a carta do topo do seu deck. Se o deck estiver vazio, aplica-se 701.

**Consumir** · 705.4　Com Consumir, a carta escolhida é removida da própria pilha de descarte do jogador. Não há uma segunda destruição.

**Controle** · 102　De qual lado de jogador uma carta está em um dado momento.

**Cópia** · 706.2　Uma cópia de uma carta não tem nenhuma das alterações de estatísticas nem os Recursos adicionados do original. Suas outras propriedades, e qualquer exceção, são determinadas pelo efeito de cópia. A invocação por nome é regida por 200.2.

**Criatura** · 301　Uma carta que, enquanto está em jogo, ocupa um espaço do lado do seu controlador em uma zona. Ver 402.

**Cura** · 704.2　Cura remove dano dentro da saúde máxima atual da criatura. Uma penalidade de estatísticas permanece.

**Custo** · 106.4　Para pagar pela jogada de uma carta, usa-se o custo em vigor, levando em conta as alterações. Uma jogada gratuita está isenta do custo normal; ver 600.2.

**Deck** · 201.1　Um deck construído normal tem de 50 a 100 cartas. Para uma compra do deck, ver 700; para um deck vazio, 701.

**Derrota** · 104.3　A derrota ocorre com saúde 0 ou menos. Uma compra de um deck vazio sem runas intactas reduz a saúde a zero. Para a proteção de Vivec, ver 104.4.

**Desfaz Invocação** · 603.4a　A expressão do cliente para retornar uma criatura do jogo para a mão: o pedido “Desfaz Invocação de uma criatura.” Para o Invocar de uma criatura retornada dessa forma, ver 603.4a.

**Desistência** · 104.1a　Se um jogador desiste, a partida termina com a vitória do oponente, independentemente da saúde do jogador que desistiu e da proteção de Vivec.

**Drenar** · 801.1　No turno do controlador da fonte, Drenar restaura a esse controlador saúde igual ao dano causado pela fonte.

**Empoderar** · 804.2　Cada ocasião separada em que se causa dano ao oponente aumenta um Empoderar aplicável neste turno.

**Equipar** · 601.3　Equipar anexa um item ao portador. Um evento Jogar para um item surge somente quando ele é jogado.

**Exaltar / Exaltada** · 804.1　Ao jogar uma criatura com Exaltar, o jogador pode pagar o custo adicional especificado. Se o fizer, o efeito de Exaltar é aplicado e a criatura recebe o estado Exaltada.

**Ferida** · 704.1　Uma criatura pode ficar Ferida por causa de dano ou de um modificador de saúde negativo. Sair do jogo remove Ferida.

**Fonte** · 603　A fonte de uma habilidade é a carta à qual a habilidade pertence. O alvo é o objeto ou jogador escolhido para o efeito. A carta que causou o evento e a fonte da habilidade que reage podem ser diferentes.

**Forma de Fera** · 703.3　Um tipo de Mudar. Quando uma runa inimiga é destruída, uma Forma de Fera aplicável muda a criatura antes da resposta por meio de Profecia. Ver 706.1.

**Frenesi** · 807.11　Segundo o arquivo do cliente, uma criatura com Frenesi precisa atacar durante o seu turno, ou é destruída no final desse turno.

**Furto** · 801.2　Furto é acionado quando uma criatura com Furto causa dano ao oponente, inclusive fora de um ataque ou por meio de Atravessar. Dano apenas a uma criatura não é suficiente.

**Gauntlet** · 108.5　Um evento por tempo limitado com regras próprias para decks ou zonas. Conhecido pela wiki e pelos anúncios dos eventos.

**Grito** · 804.3　Jogar um Grito eleva o nível das outras cópias desse Grito. O nível máximo é o nível três.

**Guarda** · 503.4　Restringe a escolha do alvo de um ataque na zona do atacante.

**Indestrutível** · 807.3　Uma carta com Indestrutível não pode ser destruída nem retornada à mão.

**Inspire** · 807.10　Um termo do arquivo do cliente com a mesma descrição de Reunião (802.1).

**Invadir** · 807.9　Invadir é melhorar o Portão do Oblivion de nível mais alto do jogador. Se o jogador não tiver um Portão do Oblivion, um é invocado na zona da direita.

**Investida** · 503.1a　Investida suspende a restrição de atacar no turno da invocação. As restrições sobre o alvo e sobre o número de ataques permanecem.

**Invocar** · 601　A invocação de uma criatura, ou o rótulo de uma habilidade que é executada na invocação.

**Item** · 303　Quando um item é jogado normalmente, o jogador escolhe uma criatura elegível e a equipa com esse item. O portador recebe as alterações indicadas. Para jogar um item em uma zona vazia com Mobilizar, ver 303.3.

**Jogar** · 600　A jogada de uma carta. Para a diferença em relação a uma invocação, ver 601.

**Letal** · 800.2　Letal destrói uma criatura à qual uma fonte com Letal causou dano. Se todo o dano for impedido, Letal não destrói o alvo.

**Magia** · 106　A magia atual determina quanta magia o jogador pode gastar agora. A magia máxima determina a restauração normal da magia atual.

**Maldição** · 704.3　Uma penalidade ativa de uma Maldição permanece quando Regeneração restaura a saúde. As regras não têm uma seção separada sobre Maldição.

**Mão** · 700.2　O limite normal da mão é de dez cartas. Um jogador normalmente joga cartas da mão; ver 401.2.

**Matança** · 801.3　Para Matança, a criatura precisa destruir outra criatura no turno do seu controlador. Essa criatura pode ser aliada ou inimiga. Uma eliminação fora do combate também conta.

**Minguar / Esvaecer** · 805.1　No ciclo normal, Minguar está ativo nos turnos ímpares e Esvaecer nos turnos pares.

**Mobilizar** · 805.2　Mobilizar permite jogar um item em uma zona vazia. Um Recruta 1/1 é então invocado e é equipado com esse item. O jogador joga o item e invoca o Recruta.

**Montar** · 807.2　O jogador escolhe um bônus. Ele é dado à criatura com Montar e a todos os Factotums na mão e no deck desse jogador.

**Mover** · 402.5　Quando uma criatura se move, ela é retirada da zona que ocupa e colocada na outra zona.

**Mudar** · 706.1　Com Mudar, o dano recebido, os itens e os modificadores são mantidos. Forma de Fera é um tipo de Mudar.

**Perícia** · 502　No final do turno, Perícia verifica se o jogador jogou pelo menos uma carta do tipo Ação, Item ou Suporte durante aquele turno.

**Pilha de descarte** · 401.3　A pilha de descarte contém as cartas colocadas ali por destruição, por descarte da mão e por outros movimentos especificados. Para Banir e Consumir, ver 705.

**Plano** · 803.2　Plano exige que este jogador tenha jogado anteriormente outra carta no mesmo turno. A mera invocação de outra carta por um efeito não satisfaz essa condição.

**Poder** · 202.1　O poder de uma criatura determina o seu dano de combate normal. Na notação +X/+Y, o primeiro valor se refere ao poder; ver 202.3.

**Portador** · 303.2　A criatura equipada com um item. O portador recebe as alterações indicadas em características, recursos e habilidades.

**Prender** · 704.4　Um Prender normal priva a criatura da sua próxima oportunidade de atacar no próprio turno. Ele termina no final de um turno no qual a criatura perdeu um ataque por causa dele. Um Prender permanente não é removido quando a duração normal expira.

**Profecia** · 703　Quando um jogador compra uma carta com Profecia pela destruição de uma runa, ele pode jogá-la imediatamente de graça. Se não o fizer, a carta normalmente permanece na mão.

**Regeneração** · 704.3　Regeneração restaura a saúde no início do turno do controlador. Uma penalidade ativa de uma Maldição permanece.

**Reunião** · 802.1　Quando uma criatura ataca, cada Reunião nela dá +1/+1 a uma criatura aleatória na mão do controlador. Se houver apenas uma criatura na mão, ela recebe todos esses bônus.

**Roubar** · 404.1　Quando uma criatura em jogo é roubada, o controlador dela muda. Roubar uma carta do deck a move para a mão de quem rouba; ver 404.2.

**Runas** · 702　Os limiares de runa iniciais são 25, 20, 15, 10 e 5 de saúde. Quando a saúde cai até um limiar ou abaixo dele, a runa intacta correspondente é destruída.

**Sacrifício** · 705.2　Com Sacrifício, o jogador destrói a própria carta. Se uma criatura com Último Suspiro for destruída dessa forma, aplica-se 705.1.

**Saúde** · 202　Para uma criatura, quanto dano a mais ela pode suportar; ver 202.1. Para um jogador, a saúde determina a derrota (104.3) e os limiares de runa (702).

**Sem Cartas** · 701　Se um jogador precisa comprar uma carta de um deck vazio e tem uma runa intacta, uma runa intacta é destruída.

**Silêncio** · 704.5　Silêncio remove habilidades, itens, modificadores de estatísticas, Cobertura e Prender. Ele não cura dano; para um bônus de saúde perdido, ver 704.5c.

**Suporte** · 304　Um suporte jogado ocupa um dos quatro espaços de suporte do seu controlador. Ele não usa um espaço em nenhuma das zonas.

**Temporizador de turno** · 107　O limite de tempo de um turno. Para um jogador desconectado e a desistência automática, ver 107.4 e 104.1b.

**Trair** · 803.1　Depois de jogar uma ação com Trair, o jogador pode sacrificar uma criatura própria para jogar essa ação novamente. Alvos legais são escolhidos para a jogada repetida.

**Transformar** · 706.3　Com Transformar, a criatura anterior é substituída por uma nova, sem os itens e modificadores anteriores. Se a nova criatura tiver Invocar, essa habilidade é executada.

**Último Suspiro** · 705.1　Uma habilidade que é acionada quando uma criatura com ela é destruída.

**Única** · 201.3　Um limite de uma cópia da carta na montagem de um deck.

**Veterano** · 802.2　Veterano concede o seu bônus depois do primeiro ataque, se a criatura sobreviveu a ele.

**Vitória** · 104.2　A partida termina com a derrota do oponente, a desistência do oponente ou um efeito que concede diretamente a vitória.

**When** · 602.3　When liga uma reação ao evento nomeado. Esta palavra não estabelece uma ordem única para todas as cartas. Para uma runa, ver 703.3; para uma ação, 602.4b e 602.4c; para Barreira, 602.6.

**Zona das Sombras** · 402.4　Ao entrar na Zona das Sombras, uma criatura sem Guarda normalmente recebe Cobertura até o início do próximo turno do seu controlador. Para a escolha do alvo de um ataque, ver 503.3.

**Zona de Campo** · 402　A zona da esquerda em uma partida normal; a zona da direita é a Zona das Sombras. Cada jogador tem o próprio lado de cada zona.

**Zona e espaço** · 402.2　Um lado de uma zona comporta quatro criaturas. Para um jogador, uma zona está cheia se todos os quatro espaços do seu lado estiverem ocupados.

## Apêndice A · Fontes e análises

Apêndice de referência. Os números são mantidos para comparação com as edições anteriores. Observações, explicações, cálculos e propostas de verificação não são regras por si mesmos.

### 101 · Deck normal

Para uma partida normal com um deck pronto, use de 50 a 100 cartas. Normalmente, até dois atributos e cartas neutras estão disponíveis. São permitidas até três cópias de uma carta, e uma de uma carta Única. O limite se aplica à composição do deck quando a partida começa.

**Regra**　[B02 · Official](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 102 · Três atributos

Uma carta com três atributos libera essa combinação para o deck inteiro. O tamanho mínimo passa a ser 75, o máximo continua 100. Esta regra se aplica desde Casas de Morrowind. O artigo introdutório da UESP ainda descreve o antigo sistema de duas cores.

**Regra**　[B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U01 · Patch](https://en.uesp.net/wiki/Legends:Patch) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 103 · Início e mulligan

Cada jogador tem 30 de saúde e três cartas iniciais. Qualquer número delas pode ser substituído, inclusive todas as três. Cada jogador compra uma carta no início do seu primeiro turno, inclusive o jogador que começa.

**Regra**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 104 · Magia e o anel

A magia máxima normal cresce em um por turno até 12, e a magia atual é restaurada até o máximo. Cartas podem elevar a magia máxima ainda mais. A magia que sobra não é transferida. O segundo jogador tem o Anel de Magia com três usos. Um pode ser gasto por turno para obter um de magia adicional naquele turno. O anel não ocupa um espaço de suporte.

**Regra**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 105 · Condição de vitória

Em uma partida normal, o resultado é determinado por 104. Reduzir a saúde é um dos caminhos para a vitória. Uma discussão de 2020 descreve uma vitória por meio de União de Casas com Vivec presente. Em 2023, o autor da pergunta removeu Vivec antes da jogada, e outro comentarista relatou uma verificação com Vivec. Para Jarl Balgruuf, há o texto da carta, relatos de 2018 de um jogador que testou o par e de um jogador que perdeu uma partida para Jarl Balgruuf (H80, H81), e uma declaração direta da wiki de referência UESP de 18.08.2019, em que Jarl Balgruuf, União de Casas e O tempo está acabando! são citadas como vitórias contra as quais Vivec não protege. Não há gravação de uma vitória de Jarl Balgruuf contra Vivec, e o episódio de União de Casas não a substitui.

Verificação cruzada · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [W03](https://www.reddit.com/r/elderscrollslegends/comments/cxybhy/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/)

**Regra**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H24 · Time is Running Out!](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!)

### 201 · Quatro tipos de carta

Uma Criatura coloca uma criatura em jogo. Uma Ação executa um efeito único. Um Item equipa uma criatura. Um Suporte permanece no seu espaço de suporte e age de acordo com o seu texto. Cada jogador tem até quatro suportes. Uma habilidade normal de Ativar pode ser usada uma vez por turno, sujeita aos usos restantes.

**Regra**　[U03 · Card Types](https://en.uesp.net/wiki/Legends:Card_Types) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 202 · Zonas e espaços livres

O tabuleiro padrão consiste na Zona de Campo à esquerda e na Zona das Sombras à direita. Cada jogador tem quatro espaços em cada zona. Ao jogar manualmente uma carta em uma zona cheia, você pode sacrificar uma criatura própria. Uma invocação automática por um efeito é tratada separadamente. Ver 605.4.

**Regra**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [A03 · 1.68.0](https://legends-decks.com/archives/31059)

### 203 · Cobertura e Guarda

Na Zona das Sombras, uma criatura que entrou sem Guarda normalmente recebe Cobertura por um turno. Para Transformar e mudança de controle, ver A-307. Uma criatura com Cobertura não pode ser atacada, mas continua sendo um alvo para ações e habilidades se o texto delas permitir esse alvo. Guarda protege a sua zona. Enquanto houver uma Guarda inimiga disponível, um atacante naquela zona precisa escolher uma Guarda adequada. Uma Guarda não recebe Cobertura.

**Regra**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [D06 · various](https://legends-decks.com/archives/29299)

### 204 · Roubar e a pilha de descarte

Quando Roubar toma uma criatura, ela normalmente passa para o lado de quem rouba, na mesma zona. Se não houver espaço, ver A-208. Uma carta roubada do deck de outro jogador é colocada na mão de quem rouba. Uma carta roubada destruída vai para a pilha de descarte de quem roubou. Desfaz Invocação instrui você a retornar a carta à mão do seu dono. Para o caso específico de um roubo seguido de um retorno, ver B-904.

Em 01.05.2023, jogadores discutiram como sai do jogo uma Abomination feita de duas criaturas roubadas: um sustentou que as suas partes vão para as pilhas de descarte dos antigos donos, outros dois, que ela vai para a pilha de descarte como uma única Abomination; um teste rápido feito por uma delas mostrou uma única Abomination na própria pilha de descarte dela, mas ela mesma excetuou os roubos, de modo que o teste não resolve o caso das criaturas roubadas (E426). As capturas de tela mostram uma única carta Abomination com as duas partes nomeadas na dica na tela e nenhum segundo componente separado na parte visível da lista de descarte. Um deles disse que Mecinar sem criaturas nos decks dá uma Abomination 1/1 com figuras defeituosas (E427). Em setembro de 2023, um jogador viu orbes continuarem fortalecendo um Colossus roubado, o que foi explicado pela ligação deles com a criatura em particular (E433).

**Regra**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [E426 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1102652166524637255) · [E427 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1173674851354026057) · [E433 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1156971629931397181)

### 205 · Destruição, sacrifício e remoção

Quando uma criatura morre normalmente, ela vai para a pilha de descarte. Sacrifício destrói a sua própria carta. Último Suspiro reage à destruição. Banir remove uma carta do jogo. Consumir remove uma carta escolhida da sua pilha de descarte. Esses eventos não devem ser substituídos uns pelos outros na leitura de uma condição.

**Regra**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U18 · Consume](https://en.uesp.net/wiki/Legends:Consume) · [D06 · various](https://legends-decks.com/archives/29299)

### 206 · Mudança de forma e substituição

Quando uma criatura passa por Mudar, o dano recebido, os itens e os modificadores são mantidos. Forma de Fera é um caso especial de Mudar. Quando uma criatura passa por Transformar, uma nova criatura com o seu próprio Invocar toma o lugar da criatura anterior, sem os itens e modificadores da antecessora. Para cópia, confira a operação com o texto da carta (A-211). Saída, substituição e morte normal podem gerar reações diferentes (A-210).

**Regra**　[U11 · Change](https://en.uesp.net/wiki/Legends:Change) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form) · [D06 · various](https://legends-decks.com/archives/29299)

### 207 · Cartas Duplas

No deck, o par conta como uma carta. Depois que uma compra normal é concluída, há duas metades independentes na mão. Se o efeito que obteve a carta ainda estiver em andamento, ambas as metades podem receber um mesmo modificador ou ir juntas para a pilha de descarte. Ver A-212–A-213 e A-512.

Em outubro de 2024, um jogador relatou que uma carta Dupla com Profecia se recusa a entrar em jogo (E434). A captura de tela dela mostra a carta segurada, no próprio turno, sobre a sua zona que já tem quatro criaturas; a zona cheia provavelmente explica a recusa, e não está demonstrada uma falha.

**Regra**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [E434 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1291870157257441330)

### 208 · Roubar quando não há espaços suficientes

Na 2.2.1, o roubo a partir de zonas cheias foi corrigido para Miraak, Detenção, Vontade de Mecinar e Traição de Chodala. Se o seu próprio lado da zona correspondente estiver cheio e a zona vizinha estiver livre, jogadores relatam um movimento para ela. Para Predador Supremo, é descrito um acionamento pelo movimento. Um caso diferente é o Último Suspiro de Euraxia Tharn. Quando os espaços de suporte do controlador anterior estão cheios, o autor de um experimento relata que o suporte permaneceu com quem roubou. Confira os espaços no momento de roubar de volta.

Para o cliente antigo (anterior à 2.0, da Dire Wolf), há mais dois relatos, sem gravações: com a própria zona cheia, a Vontade de Mecinar moveu a criatura roubada para a outra zona, e ela permaneceu lá depois de retornar (E326); Miraak não conseguia roubar para uma zona cheia, mesmo com espaço na outra (E336).

O patch 2.15 tem uma linha oficial para um caso na 2.x: “When Euraxia Tharn steals a creature from the right lane, that creature is now properly put into the left lane if the enemy’s right lane is full.” (Y39). A linha não diz de quem é o lado que “enemy” indica, nem se isso conta como um movimento.

Já na beta de 2016, jogadores do cliente antigo (Dire Wolf) escreveram que Miraak não roubava para uma zona cheia e não oferecia sacrifício (E364). Sem gravação.

**Observação**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [X13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gh1jvg/) · [X23 · Catalogue](https://tesl-decks.com/en/cards/apex-predator-wz) · [V20 · YouTube](https://www.youtube.com/watch?v=-sbWExmwa9Q&t=230s) · [X14 · Catalogue](https://legends-decks.com/archives/31033) · [V21 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=102s) · [E326 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/403341818491568128) · [E336 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/350698350946942977) · [E364 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

### 209 · O que é mantido depois de sair

Desde a 2.2.1, o estado Ferida é removido quando uma criatura sai do jogo. Não use o estado Ferida anterior para uma nova verificação depois do retorno. O patch confirma separadamente que uma criatura que acabou de ser sacrificada pode ser retornada quando Necromante Black Worm, Necromante Odirniran e Aranha de Engrenagens são jogados em uma zona cheia, se as condições da habilidade correspondente forem atendidas. Com uma única carta elegível, Necromante Odirniran a invocou sem janela de escolha em uma gravação de 2018 (E118).

Para itens há apenas respostas de jogadores de abril de 2018: Mentor’s Ring não volta à mão quando o seu portador é retornado por Por um Triz (E86). Não há gravação.

Jogadores do cliente antigo (anterior à 2.0, da Dire Wolf) também escreveram em setembro de 2017 que uma criatura que sofre Desfaz Invocação perde o seu item, que vai para a pilha de descarte (E333). Sem gravação.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E118 · YouTube](https://www.youtube.com/watch?v=dpj-nXXpp7k&t=771s) · [E333 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/361251543405821952)

### 210 · Quando uma substituição não conta como saída para uma habilidade

Em uma discussão de 13 de outubro de 2019, jogadores descreveram um Umaril adicional aparecendo em Transformar. O patch 2.15, de 31 de outubro, exclui explicitamente esse resultado. Segundo a 2.7, Mansão Assombrada não conta transformações ao calcular o seu bônus. Na 2.11, foi corrigida uma marcação falsa, no histórico, da morte do alvo do Arauto dos Pesadelos. Para Uma Nova Era, Desfaz Invocação e Transformar, confira os diferentes casos.

**Patch**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH)

### 211 · Cópia, invocação por nome e recuperação de itens

Para Duplo, jogadores descrevem uma cópia básica sem os itens do alvo. Na 2.12, cinco cartas, incluindo Santa Dourada, receberam um texto sobre invocar uma carta por nome em vez de criar uma cópia. Para o Mestre de Armas depois de Renascimento Negro, o patch 2.7 garante separadamente o acesso aos itens anteriores para reequipar. Se os itens voltarem a ficar visíveis, isso ainda não prova que a própria cópia herda itens.

**Inferência**　[Y23 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 212 · Um efeito de compra, duas metades

Participantes de duas discussões relatam que Promesseiro da Coalizão, quando ambas as condições são atendidas, fortalece as duas metades de Capa/Adaga. Quando Elytra Nobre e Felldew são compradas por meio de Recruta da Guilda dos Ladrões, um jogador descreve uma verificação do custo combinado de 8 e um desconto de 1 para cada metade. Isso é consistente com o par ser processado antes de ser dividido. Pelos números finais, não se pode descartar uma transferência do modificador para ambas as metades na divisão.

**Observação**　[Y24 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bn2kam/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 213 · Descartar um par e revelar a carta restante

Para o Furto da Ladra Perspicaz, um jogador relatou que, no passo de descarte, o Jack Maníaco recém-comprado e Mutação Maníaca ainda formavam uma única opção de escolha. Depois da divisão, é possível descartar uma metade. Na 2.14, foi corrigida a revelação da outra metade quando a primeira é jogada; na 2.15, o mesmo foi corrigido para o caso em que a primeira é descartada por meio de Apostadora do Cornerclub ou Conspirador do Palácio. Essas duas correções dizem respeito à visibilidade de informações para o oponente.

**Observação**　[Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 214 · Umaril depois de Por um Triz

Relatos de 2019 e 2020 descrevem o retorno do próprio Umaril da mão para o jogo. O autor do segundo relato especificou que, depois de Por um Triz, a criatura foi da mão para a outra zona, Silenciado. Nenhuma cópia permaneceu na mão. Isso distingue um retorno da criação de uma cópia adicional. Para Transformar, aplica-se A-210. Para Uma Nova Era, X05 trata da criatura de outro jogador e de uma área de destino diferente.

**Observação**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Z13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 215 · Retorno e cópia de Umaril

Renascimento Negro cria explicitamente uma cópia. Portanto, quando Umaril é sacrificado, o seu próprio retorno e a criação de uma cópia são compatíveis. Segundo um relato de 8 de outubro de 2019, o jogador obteve um Umaril adicional. Para Ilusionista de Winterhold, o texto promete o retorno da criatura que desapareceu. No relato desse mesmo jogador, Umaril apareceu Silenciado na outra zona e, no final do turno, não apareceu uma segunda cópia. No episódio de TES MEISTERS de 1 de março de 2020, o apresentador também relata a ausência de uma segunda cópia (V36). A correção da 2.15 diz respeito a Transformar. Uma verificação dos quadros desse episódio mostra Umaril aparecendo de imediato na outra zona e nenhum segundo no final do turno; um segundo Ilusionista sobre esse Umaril não traz nada para a outra zona, e Umaril retorna à sua própria zona no final do turno (E128). Uma gravação de 2019 com Cast Into Time mostra a mesma mudança para a outra zona (E125).

**Observação**　[K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [K15 · Catalogue](https://tesl-decks.com/en/cards/winterhold-illusionist-rT) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V36 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=165s) · [E128 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=193s) · [E125 · YouTube](https://www.youtube.com/watch?v=vWAb_HEfJqc&t=43s)

### 301 · Início do turno

O bônus de item do Ferreiro-Mestre vem antes da compra normal. A própria compra normal precede os efeitos de início do turno que acrescentam cartas à mão. Para Regeneração, a fase é conhecida, mas a sua posição em relação ao Ferreiro não é estabelecida por essas correções.

**Patch**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [B11 · 2.2.1](https://legends-decks.com/archives/30659) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 302 · Jogada e resultado

Distinga Jogar, Invocar e Equipar. Uma criatura pode aparecer pela habilidade de outra carta. Ela foi invocada, mas o jogador não necessariamente jogou essa carta. Da mesma forma, equipar um item por meio de um efeito não é o mesmo que jogar um item. Não conte automaticamente esses eventos para condições de jogada.

**Regra**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 303 · Ataques e ações

No seu turno, você pode jogar cartas com a magia disponível e atacar com as criaturas prontas. A ordem das decisões individuais importa. Por exemplo, para que Forma de Fera seja acionada quando uma runa é destruída, primeiro coloque em jogo uma criatura com esse efeito. Profecia cria uma oportunidade separada de jogar uma carta durante o turno de outro jogador.

**Regra**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 304 · Final do turno

Perícia verifica se o jogador jogou pelo menos uma Ação, um Item ou um Suporte no seu turno. O bônus é aplicado no final do turno. Três cartas adequadas em um turno não dão, por si sós, três acionamentos de uma habilidade de Perícia. Equipar por um efeito sem jogar um item não atende à condição. Um retorno no final do turno pode chegar tarde demais para outra habilidade de final do turno. Em setembro de 2018, um jogador explicou que Tel Vos Magister, retornado por Ilusionista de Winterhold, não concede Barreira nesse mesmo final do turno, porque só reaparece depois dele (E25). Não há gravação.

**Regra**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [E25 · Steam](https://steamcommunity.com/app/364470/discussions/0/1734338354736797104/)

### 305 · Ordem dentro de Perícia

Desde o patch 2.12, a habilidade da Língua-de-Mel dos Afiliados é processada antes das habilidades da Amazona dos Afiliados e da Sedenta de Sangue dos Afiliados. A ordem relativa das duas últimas não é informada neste verbete.

**Patch**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 306 · Zonas especiais

No início do seu turno, o jogador que controla a criatura com o maior poder em Demência causa 3 de dano ao oponente. Em Mania, verifica-se a maior saúde, e a recompensa é uma carta. Essas condições substituem a propriedade normal da zona. Para valores iguais, não há aqui uma decisão. Para interações individuais de outras zonas, ver A-308.

**Regra**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes)

### 307 · Cobertura na mudança de estado e de controle

Desde a 2.3, Transformar na Zona das Sombras não concede, por si só, Cobertura novamente. Na 2.11, a troca da Língua-de-Mel dos Afiliados no final do turno é ilustrativa. Ao chegar à Zona das Sombras, a Língua-de-Mel recebe Cobertura e depois a perde imediatamente no início do turno do novo controlador. A ausência do ícone na posição final não mostra que Cobertura não foi concedida.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 308 · Monastério e Loucura

Em Monastério, uma criatura com Drenar que morre pelo contragolpe não recebe o +1/+1 salvador antes da morte, segundo a correção da 2.7. Em Loucura, desde a 2.14, o Furto de uma criatura com custo 12 leva a um Gigante Antigo com custo 13. Um novo aumento de custo é possível. A regra de Loucura não determina o comportamento da Zona das Sombras normal.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 309 · Estalajadeira Delphine e Dragões invocados por um efeito

Primeiro determine o que o jogador jogou. Segundo duas discussões, o aparecimento de um Dragão por meio de Reanimar ou do efeito de Alduin, e o aparecimento de Autômato Refletido por meio de Ataque do Velho Salobro, não transformaram Delphine. A própria jogada de Alduin como um Dragão seria um evento separado. Esses casos testam a condição de jogada. O patch 2.4 informa separadamente o momento After para Delphine e o Chantre. Testar esse momento exige a jogada de uma carta adequada em que a ordem mude o resultado.

**Observação**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [K01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/daryt4/) · [K02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e0vsgz/)

### 401 · Direito de atacar

Uma criatura normal com poder positivo ataca uma vez em cada um dos turnos do seu controlador, a partir do turno seguinte ao do seu aparecimento. Investida permite que ela ataque imediatamente. Prender faz com que ela perca um ataque. O alvo é o oponente ou uma criatura inimiga disponível na mesma zona. Ver A-203.

**Regra**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle) · [D06 · various](https://legends-decks.com/archives/29299)

### 402 · Dano e Batalha

Quando uma criatura é atacada, ambos os participantes causam um ao outro dano igual ao seu poder. Quando um jogador é atacado, o jogador recebe o dano. Batalha também causa uma troca de dano. A mera presença de uma troca ainda não prova que a condição “attacks” foi atendida. Para Atravessar durante Batalha há uma instrução separada. Uma gravação de 2019 não mostra excesso para o jogador quando uma criatura com Atravessar é obrigada a entrar em Batalha no turno do oponente dela (E137).

**Regra**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [E137 · YouTube](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s)

### 403 · Barreira e Letal

Barreira impede o primeiro dano e desaparece. Letal destrói uma criatura à qual a fonte realmente causou dano. Se todo o dano for absorvido por Barreira, esse golpe não dá a Letal motivo para destruir a criatura protegida.

**Inferência**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 404 · Atravessar

Ao atacar, o excedente sobre a saúde restante do alvo é recebido pelo oponente. Ao defender, essa transferência não se aplica. Letal não reduz o limiar de cálculo para um. Barreira na criatura defensora absorve o golpe por inteiro. O dano transferido pode acionar Furto e destruir uma runa.

**Regra**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 405 · Drenar e Furto

Drenar restaura ao jogador saúde igual ao dano causado pela fonte no turno desse jogador. Furto pode ser acionado por qualquer dano dessa criatura ao oponente, incluindo Atravessar e dano fora de um ataque (ver A-810). Dano causado apenas a uma criatura não satisfaz, por si só, Furto. Cartas individuais podem acionar explicitamente a habilidade de outra forma.

**Regra**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 406 · Reunião, Matança e Veterano

Reunião no ataque dá +1/+1 a uma criatura aleatória na mão e pode ocorrer várias vezes. Matança exige destruir outra criatura no seu turno. Veterano exige sobreviver ao primeiro ataque e concede o bônus depois dele. A morte antes da verificação de sobrevivência exclui Veterano.

**Regra**　[U13 · Slay](https://en.uesp.net/wiki/Legends:Slay) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U15 · Rally](https://en.uesp.net/wiki/Legends:Rally)

### 407 · Morte no decorrer de um efeito

Para o Lorde da Garra Noturna, Matança ainda é acionada se ele morrer simultaneamente com a sua vítima. Para o Líder da Matilha, quando ele morre durante Furto por meio de Atravessar ou do Subchefe de Skooma, o Lobo Filhote ainda aparece. Ambos os resultados estão registrados para essas cartas. Ver também A-607.

Um jogador escreveu em novembro de 2019 que, quando Cicero e a criatura que ele destrói morrem ambos e ambos têm Matança, as duas habilidades são acionadas (E74). Não há gravação.

**Patch**　[B10 · 1.65](https://legends-decks.com/archives/30437) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 408 · Ferimento e cura

O dano recebido e um modificador de saúde negativo podem dar o estado Ferida. Cura remove o dano até o máximo atual. Regeneração faz isso no início do turno do controlador. Ambas mantêm a redução de estatísticas de uma Maldição.

**Regra**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 409 · Silêncio

Silêncio remove habilidades, itens, modificadores de estatísticas, Cobertura e Prender. Por si só, não cura dano normal. Se um bônus positivo de saúde for removido, ver B-906. Quando recursos e Silêncio são dados simultaneamente, os recursos são concedidos primeiro e depois Silêncio é aplicado. Esta é uma correção separada da 1.69.

**Regra**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 410 · Duração de Prender

Um Prender normal priva uma criatura do seu próximo ataque. Quando a duração importar, leia a carta específica: por exemplo, Detenção aplica um Prender permanente.

**Regra**　[U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle)

### 411 · Furto e Veterano com uma runa destruída

Segundo relatos de jogadores, o Furto por dano ao oponente é resolvido antes da resposta de runa. Para Veterano, é descrito o resultado oposto. Precursor do Pacto destrói uma runa no seu primeiro ataque e morre por um Relâmpago vindo de Profecia. Segundo o relato de um participante, o jogador não recebe a cópia adicional. Para descartar outros motivos para a ausência da compra, são necessários espaço na mão e mais uma cópia no deck. Uma ordem única para todas as habilidades When e After não pode ser inferida deste relato. Uma gravação de abril de 2021 mostra o marcador de Veterano permanecendo enquanto uma Profecia está pendente (E136); ela não mostra se uma cópia ficou no deck.

**Observação**　[T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ezme8m/) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [X20 · Catalogue](https://tesl-decks.com/en/cards/forerunner-of-the-pact-sX) · [E136 · YouTube](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

### 412 · Dano fatal e um bônus subsequente

Na 2.2.1, está explicitamente estabelecido para o Dragão Imortal que o dano de combate fatal é processado antes do bônus de +5/+5. Se o dano original for fatal, esse bônus não salva o Dragão. O mesmo patch exclui acionamentos de Matança por destruir um suporte e por descartar cartas. Para Santuário da Irmandade e Destilaria de Blackwood, é registrada uma correção para a morte de quem mata, mas o resultado exato não é divulgado. Na 2.12.1, um caso separado foi corrigido: enquanto um Subchefe de Skooma aliado está em jogo, o Furto de Destilaria de Blackwood é acionado se ela morrer durante Matança.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [U13 · UESP](https://en.uesp.net/wiki/Legends:Slay) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1)

### 413 · A Barreira do jogador e Embaixada de Thalmor

Para Tempestade de Gelo com Ancano presente, o dano que excede a saúde de vários alvos pode afetar o jogador. Em um experimento com a Barreira do jogador, o autor relata que parte do dano passou. Em um experimento separado com Embaixada de Thalmor, o jogador não recebeu dano. O suporte proíbe dano de ações. Barreira protege contra uma instância de dano. Para o número exato de golpes separados, são necessários os valores em cada passo.

**Observação**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [V22 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=220s) · [V24 · YouTube](https://www.youtube.com/watch?v=4suuDm8U6_k&t=106s) · [X22 · Catalogue](https://tesl-decks.com/en/cards/thalmor-embassy-ql)

### 414 · Autodestruição e Matança

Desde a 2.8, uma criatura que destrói a si mesma não aciona a própria Matança. Em uma morte mútua, verifique separadamente a eliminação da outra criatura (A-407). Para Besta de Mercúrio e Espada do Inferno, o próprio portador é levado em conta quando o alvo é escolhido. Por exemplo, um Dragão inimigo com um item desses não contorna a proteção de Grã-Mestra Delphine. Uma gravação de 2025 mostra o ganho de Dawnfang contado seis vezes por criaturas que morreram depois que o seu portador foi sacrificado (E111).

**Patch**　[Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [B10 · Patch archive](https://legends-decks.com/archives/30437) · [E111 · YouTube](https://www.youtube.com/watch?v=QaTMhM5xX-s&t=8645s)

### 415 · Invulnerabilidade e alvos disponíveis

Na 2.6, a seleção de criaturas e jogadores com imunidade a dano foi corrigida para ataques e efeitos que apenas causam dano. Na 2.7, cartas temporariamente invulneráveis foram excluídas dos alvos de dano aleatório. Desde a 2.11, quando Matador de Mago é a única criatura, é proibido jogar Tempestade de Gelo, Tempestade de Fogo, Queimar e Pilhar, Explosão de Chamas, Chamas do Traidor e O Ano Vermelho. Confira separadamente o alcance da imunidade e a presença de outros alvos.

Em maio de 2023, jogadores observaram de passagem que uma ação de tempestade não pode ser jogada em um tabuleiro vazio, embora um relâmpago possa ser apontado para si mesmo (E441). É uma conversa, e não um teste.

Para uma carta, isso está nas notas de atualização: desde a 2.10, “Debilitate can no longer be played while the board is empty.” (E555).

**Patch**　[Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E441 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1108340870295605268)

### 416 · Quando o seu próprio Último Suspiro mata uma criatura retornada

Um Lorde da Garra Noturna 8/8 ataca um Arquimago de Indoril 6/6. Depois da troca, o Lorde tem 2 de saúde restantes. Segundo o relato, Matança retorna o Arquimago no lado do Lorde. Então o Último Suspiro do Arquimago morto causa 6 de dano ao lado do Lorde, incluindo o Arquimago retornado. A sua segunda morte causa 6 de dano de volta aos seus antigos aliados na mesma zona. Se a primeira onda tivesse terminado antes da invocação, ela não poderia ter matado o Arquimago retornado. A observação sugere que o primeiro efeito mantém o lado ao qual foi direcionado quando o controle da criatura muda.

**Observação**　[K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx) · [K12 · Catalogue](https://tesl-decks.com/en/cards/indoril-archmage-iR) · [B10 · Patch archive](https://legends-decks.com/archives/30437)

### 417 · Banir por meio de Luz da Alvorada

Desde 27 de junho de 2019, o portador de Luz da Alvorada bane, por meio de Matança, o Morto-Vivo que matou. Segundo um relato de 7 de novembro, Espírito Assombrado deu +3/+3 embora tenha sido banido. Ao verificar o resultado, distinga a morte seguida de banimento da morte substituída por banimento. Este caso é compatível com duas ordens. O bônus poderia ter sido aplicado antes do banimento ou mantido até uma execução posterior. Compare com A-416, onde o resultado distingue a ordem.

Antes dessa data, em 04.06.2019, jogadores responderam que a Matança do portador não é acionada quando Luz da Alvorada destrói um Morto-Vivo: a destruição é feita pelo item (E75). Não há gravação.

Sobre a ordem entre destruição e banimento há uma declaração de um jogador de 04.04.2023: Luz da Alvorada ainda aciona o Último Suspiro (E145). Ela fala em favor de morte seguida de banimento. Não há gravação.

Outros jogadores descrevem a mesma ordem em 2019, 2021 e 2022, um deles citando um vídeo de 27 de junho de 2019 que não foi aberto (E198). Em dezembro de 2021, outro jogador escreveu que o banimento substitui a destruição e que o Último Suspiro não é acionado, e mais tarde no mesmo dia admitiu que estava errado, depois que o outro jogador falou de um vídeo (E199). Não há gravação que tenha sido verificada.

Em junho e julho de 2019, um jogador colocou o link de uma gravação (não aberta) e escreveu que Luz da Alvorada não contorna o Último Suspiro, e outro relatou que o Último Suspiro do seu Skeletal Dragon foi acionado embora Luz da Alvorada o tivesse banido (E248). Não há gravação que tenha sido verificada.

**Observação**　[K09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dt0hkb/) · [K10 · 2.11 · effective date](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [E145 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/1092854227296079882) · [E198 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [E199 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/923932798132310058) · [E248 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/595816856686821386)

### 501 · Limiares

As runas padrão correspondem a 25, 20, 15, 10 e 5 de saúde. Quando a saúde cai pela primeira vez até um limiar ou abaixo dele, a runa intacta correspondente é destruída e normalmente dá uma carta (para a exceção Sem Cartas, ver A-507). Restaurar saúde não traz, por si só, uma runa de volta.

**Regra**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [D05 · various](https://legends-decks.com/archives/29038)

### 502 · A escolha em uma compra

Uma carta com Profecia recebida pela destruição de uma runa pode ser jogada de graça imediatamente ou mantida na mão. Uma compra normal da mesma carta não dá essa opção. Na gravação de uma partida, o verso da carta não prova que o jogador recebeu uma Profecia.

**Regra**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 503 · Antes da resposta do oponente

Quando uma runa inimiga é destruída, suas criaturas com Forma de Fera mudam de forma. Para o Arauto dos Companheiros, os desenvolvedores estabeleceram especificamente que +1/+1 é dado aos Lobisomens aliados antes que qualquer Profecia seja jogada. Na 1.66 o glossário foi esclarecido; na 1.66.1 o bônus foi corrigido.

**Patch**　[R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 504 · Depois da resposta do oponente

A Saqueadora Incansável e o Curandeiro de Dawnstar, após as respectivas mudanças, permitem que uma Profecia intervenha antes do dano ou da cura adicional. Desde a 2.10, se o oponente tiver aplicado Silêncio, por meio de uma Profecia, à fonte de um After desse tipo, a habilidade não é executada para aquela runa.

**Patch**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 505 · Quem destruiu a runa

Desde a 2.12, a destruição de uma runa pelo dano de uma zona especial também aciona as reações aplicáveis. Verifique a condição completa. As frases “a rune is destroyed” e “a friendly creature destroyed a rune” exigem provas diferentes. O dano de zona não estabelece, por si só, a identidade de uma criatura.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [D05 · various](https://legends-decks.com/archives/29038)

### 506 · Várias runas

Um golpe de 26 para 19 cruza os limiares 25 e 20. Se as duas runas estiverem intactas, há normalmente dois motivos para uma compra. Esta é uma inferência aritmética; para a exceção com deck vazio, ver A-507. A ordem de duas Profecias, da cura e do dano repetido do Anel de Namira não pode ser determinada a partir do número de runas.

**Inferência**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227)

### 507 · Deck vazio

Segundo relatos de jogadores, uma tentativa de comprar uma carta de um deck vazio destrói uma runa restante. Se já não houver runas no momento da tentativa, o jogador perde a partida, a menos que esteja protegido contra a derrota (A-511). O simples fato de a última carta ter sido retirada não significa derrota imediata.

**Observação**　[F01 · Article](https://legends-decks.com/archives/1310) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/)

### 508 · Mão cheia

Normalmente, dez cartas é o ponto de referência para a compra. São descritos casos com onze, quando a décima era uma carta dupla ou o jogador manteve uma Profecia. No quadro P09 há 100 cartas na mão (ver A-510). Para a Bênção de Leafwater e Recuperar, uma tentativa de adicionar além do limite normal é proibida desde o hotfix 2.9.1 de maio. Ver A-509. Não estenda uma restrição específica a todos os efeitos.

**Observação**　[F01 · Article](https://legends-decks.com/archives/1310) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [F04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/kj8poh/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 509 · Mão cheia antes da tentativa de compra

Se a mão estiver cheia no momento da cura, a Bênção de Leafwater permanece na pilha de descarte e não tenta retornar. Não há uma nova compra dessa cópia que possa causar o dano de Ayrenn. Recuperar compra apenas quantos itens couberem. A correção foi relatada em 3 de maio de 2019; o arquivo a data de 4 de maio. A publicação da 2.10, de 28 de maio, repete o resultado. No período de 3–4 de maio, a data de um vídeo, por si só, não é suficiente.

**Patch**　[L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04 · Patch archive](https://legends-decks.com/archives/31218) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 510 · Cem cartas na mão

A dica na tela de Kisel999-OTK mostra 182 cartas no deck e 100 na mão. Portanto, o cliente original podia exibir um estado com mais de dez cartas. Para decidir sobre uma carta específica, estabeleça qual operação adiciona cartas à mão. Separadamente, Solo_mag descreve como manter as ações de Hannibal Traven e repetir o Cerco de Stros M'Kai por meio de Therana. A data do seu quadro, segundo a legenda, é 6 de dezembro de 2019; a publicação é datada de 24 de abril de 2023. Não se sabe como o número cem foi obtido. Em outra gravação com o mesmo oponente (A-817), Solo_mag tem 79 cartas no deck e 10 na mão, e a ação escolhida é queimada. São estados de partida diferentes. A leitura do contador não anula a verificação específica de A-509.

Em outubro de 2021, um jogador no canal russo viu 16 cartas na mão do oponente, e outro respondeu que as cartas de Hannibal Traven e do Cerco podem ser colocadas na mão além de dez. Em novembro, Solo_mag objetou que as cartas ainda começam a queimar por volta da carta número 29, ou 32 segundo uma contagem posterior (E70). Esse limite aproximado não concorda com as 100 cartas acima; as capturas de tela não foram abertas e não há gravação.

Um jogador em outro canal cita as mesmas formas de passar de dez: uma Profecia não jogada, Cerco de Stros M'Kai (junho de 2020) e Hannibal Traven (março de 2022) (E171); em 2020, outro participante chamou de falha a via por meio de Traven. Não há gravação.

Em setembro de 2021, um jogador que testou com Hannibal Traven deu um limite diferente: “The true maximum is 37”, depois do qual a carta adicionada desaparece (E195). Isso difere da queima por volta da carta número 29 ou 32 citada acima (E70); nenhum dos dois valores é confirmado por uma gravação.

**Observação**　[P09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17ui4ul/new_stupid_world_record_by_otk_clan/) · [P07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12xvnov/not_a_bug_but_a_feature/) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [E195 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/888872469115576350) · [E171 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/957366134187917363)

### 511 · Vivec e o deck vazio

Vivec protege com saúde não positiva e em uma compra sem cartas e sem runas. Em uma gravação de junho de 2019, o jogador tem 0 de saúde, o deck está vazio, o cliente mostra “Seu deck está vazio” (na tela: «Ваша колода пуста»), a saúde permanece em 0, e o jogador continua a jogar cartas. Em uma gravação de julho de 2019 sem Vivec, a saúde com deck vazio passa por 10 → 5 → 0, e depois disso o jogador perde a partida. A Sentinela de Debandada não impede isso. A wiki de referência UESP descreve o mesmo: sem runas, a saúde é reduzida a 0. A discrepância com a discussão de 2023 pode ser explicada por uma saúde inicial diferente; isso não foi verificado. Vivec não impede a vitória direta do oponente por meio de União de Casas. Ver 104.3b, 104.4 e 701.

Um jogador que testava em abril de 2018 escreveu que, sob Vivec com saúde negativa, a sua runa permaneceu intacta enquanto o deck estava vazio, e que ela pôde ser destruída de novo quando a sua saúde voltou a ser positiva, estando apenas fora de alcance até 5 ou mais de saúde (E274). Capturas de tela, não uma gravação, mostram uma runa ainda acesa em −209, e em −944 com Sem Cartas; elas não mostram o que a quebrou depois.

Verificação cruzada · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**Observação**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [X12 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/151e1g7/) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H23 · Runes](https://en.uesp.net/wiki/Legends:Runes) · [E274 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/440260550220447744)

### 512 · Oito cartas e duas compras

Há oito cartas na mão. A primeira carta comprada é uma carta dupla, a segunda é normal. Se o efeito pegar as duas cartas antes da divisão, o resultado são dez cartas, depois onze. Se a primeira se dividir a tempo, a mão já está cheia antes da segunda compra. Os dois resultados são dados na resposta de um jogador, mas sem os nomes das fontes. Para uma carta específica, a ordem está em aberto por enquanto.

**Em aberto**　[Y26 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dmdvkx/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y35 · Developer diary](https://bethesda.net/en-AU/news/dev-diary-double-cards-and-the-art-of-lane-conditions) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/)

### 513 · Para onde vai o bônus quando a mão transborda

Se, por causa da mão cheia, for destruída uma criatura que uma Lágrima da Alma de segundo ou terceiro nível tentou devolver, o bônus não passa para a criatura mais à direita na mão. Isso foi corrigido na 2.7. Compare com a Bênção de Leafwater (A-509), para a qual a verificação de capacidade consegue impedir a própria tentativa de retorno.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/)

### 601 · O que o texto indica

Primeiro leia a condição por inteiro. No cliente original, os desenvolvedores destacaram explicitamente o momento After para várias cartas. When não garante, por si só, a resolução antes do efeito principal (A-602). Distinga o momento do evento, a ordem dos efeitos e os requisitos sobre a fonte (A-609, B-610). Uma única palavra não estabelece uma ordem geral entre duas cartas quaisquer. Um evento pode ter condições adicionais, por exemplo sobrevivência ou a fonte do dano.

**Inferência**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran)

### 602 · Texto e comportamento podem divergir

Na 1.63, o texto de três reações a ações foi esclarecido sem mudar como funcionam. As primeiras redações em inglês são reconstruídas em A-620. Na 2.4, ao contrário, para o Chantre de Akatosh e a Estalajadeira Delphine os desenvolvedores corrigiram o próprio momento para corresponder ao texto. Para um vídeo antigo, verifique a data das duas mudanças.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 603 · Quem viu a jogada

Se um jogador toma o Sábio de Artaeum ou a Feiticeira de Lilandril com uma ação, a nova carta aliada não reage à própria ação que a roubou. Uma verificação de a quem a carta pertence no momento em que a ação termina não basta, por si só, para prever esse resultado.

**Patch**　[A05 · 2.7](https://legends-decks.com/archives/30865) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 604 · Quais dados são lembrados

Segundo o patch 2.10, o Chantre de Akatosh registra o custo da ação quando ela é jogada. Para um desconto dinâmico, há um relato posterior contestado (B-815). Compare com o desaparecimento da sobretaxa em A-818. O espaço disponível para a invocação leva em conta o resultado da ação. Se as duas zonas estavam cheias, e a ação liberou um espaço e o Chantre permaneceu em jogo, o fato de as zonas estarem cheias no início não impede a invocação.

**Patch**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 605 · Ações aninhadas

Trair permite sacrificar uma criatura para jogar a ação de novo. O anúncio da Bethesda permite uma única repetição desse tipo. Ela não inicia uma série interminável de novas ofertas de Trair. Para o cálculo do Artesão, ver B-926. Para habilidades que observam jogadas, cada jogada conta separadamente. Com um sacrifício, distinga a reação à primeira jogada da possibilidade de notar a segunda (B-612). A ordem exata em que Hannibal lembra um Cerco aninhado permanece em aberto.

**Regra**　[D06 · various](https://legends-decks.com/archives/29299) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/) · [BT01 · Official](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Official](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now)

### 606 · Prioridade dentro de um evento

A condição de uma habilidade e a ordem em que ela é executada são questões diferentes. Na 2.4, a prioridade superestimada da destruição para Alduin e Mantícora foi corrigida. Na 2.12, a ordem de três habilidades de Perícia foi alterada explicitamente. Isso é suficiente para comparações entre cartas específicas. Uma escala numérica de prioridades não é publicada nessas fontes.

**Patch**　[B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 607 · Se a habilidade persiste

Não cancele um efeito automaticamente se a carta tiver saído do jogo. Desde a 2.3, os desenvolvedores dão suporte, separadamente, a um Invocar com alvo quando a fonte sai antes de a habilidade ser resolvida. O Líder da Matilha tem seu próprio caso de um efeito que sobrevive. Para uma habilidade After que reage a uma runa, depois de Silêncio o resultado é o oposto. São eventos diferentes e maneiras diferentes de perder uma habilidade.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 608 · Como tomar uma decisão

Anote a versão, o estado inicial, a ação, quem a executou e o que mudou. Indique separadamente os dados conhecidos quando a carta é jogada e as condições que devem ser verificadas depois. Ordene apenas os pares de efeitos para os quais há uma base. Se duas ordens admissíveis derem resultados diferentes, deixe a questão em aberto.

**Inferência**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 609 · Como distinguir momento de prioridade

Em uma análise, pergunte se o oponente teve a oportunidade de intervir. Depois descubra quais dos efeitos podem ser executados e em que ordem. Por fim, verifique as condições da carta específica quando a fonte sai. Essas são perguntas para a análise, não uma descrição do código. Na 2.4, os desenvolvedores ajustaram separadamente o Chantre e Delphine ao momento After e reduziram a prioridade superestimada da destruição. Portanto, o significado de After não pode ser limitado às duas cartas de runa. Na 2.10, o Silêncio de uma Profecia é declarado explicitamente para runas. Daí não se segue uma regra universal de cancelamento na morte.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC02 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455594640244867215) · [DC03 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

### 613 · O que resta do Dragão de Shearpoint original?

Na 2.7, foi corrigida uma situação em que a aura do antigo Dragão de Shearpoint, depois do Renascimento Negro, continuava a afetar o Invocar do novo. No mesmo patch, os antigos itens do Mestre de Armas já estão disponíveis para o seu novo Invocar. Segue-se que diferentes propriedades de uma mesma posição são verificadas de forma independente. Para o caso do Chantre, isso é motivo para distinguir o original da cópia, mas esse patch não decide se um After que já foi acionado persiste.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 614 · Vínculo escolhido, progresso e um Invocar pendente

Na 2.12, roubar Zumog Phoom deixou de quebrar o vínculo com a criatura escolhida. Desde a 2.4, a saída da fonte reinicia a Caça ao Tesouro. Para um Invocar com alvo, o funcionamento depois que a fonte sai está previsto separadamente desde a 2.3. Na 2.4, foi corrigido um caso em que duas cópias do Arauto dos Pesadelos eram acionadas ao mesmo tempo: a segunda era transformada antes de o seu Invocar ser usado, deixando um efeito visual sem resultado. O patch não contém a sequência completa após a correção.

**Patch**　[Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y31 · Catalogue](https://tesl-decks.com/en/cards/bringer-of-nightmares-ct)

### 616 · Acionar um Invocar sem jogar a carta de novo

A Insurreição de Ulfric aciona o Invocar de cada uma das suas criaturas. O patch 2.8 menciona explicitamente o acionamento conjunto de Thadon e Syl. Para o Rei Supremo Emeric, na 2.11, o número de Barreiras antes da ativação repetida afeta o novo dano. Essa é uma questão diferente da preservação de dados entre o início e a conclusão de um único Invocar. Na gravação analisada em A-817, o autor confirmou a Insurreição, e, depois da busca por uma ação, aparece na tela um pedido de Trair para a própria Insurreição. O início da jogada ficou fora do quadro.

**Inferência**　[Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z16 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Z17 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP)

### 620 · Quatro condições idênticas antes da 1.63

O cards.json indica a data dos dados como 28 de fevereiro de 2017. A publicação de 24 de março é anterior à 1.63. O Artesão da Torre, o Sábio de Artaeum, a Feiticeira de Lilandril e o Paladino de Auridon têm When você joga uma ação. Na mudança de 5 de abril, os três primeiros receberam After sem mudança de mecânica. Na tabela posterior, o Paladino mantém When. Para o Artesão, o resultado com uma Tempestade de Gelo fatal é conhecido. Para o Sábio e a Feiticeira, a mudança de texto, por si só, é muito pouco para decidir se o efeito externo acontecerá na morte. Para os registros de data das gravações antigas, ver B-921.

**Inferência**　[J01 · Catalogue](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J02 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3AListe_aller_Karten_%28englisch%29) · [J03 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [A08 · Patch archive](https://legends-decks.com/archives/29695)

### 621 · O que as duas correções do Mercado descartam

Na 1.62, um Mercado dos Vigaristas reduzido a custo zero deixou de ser acionado pela própria jogada. Desde a 1.65.1, uma Bênção de Leafwater gratuita não devolve a si mesma a partir da cura do Mercado causada por essa própria carta. Outra cópia na pilha de descarte pode retornar. Em uma mensagem de 23 de agosto de 2019, um jogador explica por que a segunda carta é necessária. Esses fatos limitam o resultado. Eles não permitem determinar se a primeira Bênção de Leafwater já havia chegado à pilha de descarte no momento da cura. Verifique separadamente se a mão está cheia, conforme A-509.

**Patch**　[J04 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 701 · Invocar próprio e um efeito externo

Para o Dragão Caído, a Barreira da Estratega da Guarda Leão é aplicada primeiro, depois o seu Invocar. Para o Aliado Robusto, a verificação da Artesã do Império do Leste leva em conta a saúde depois do bônus do próprio Invocar do Aliado. O patch não diz se a ordem no tempo mudou no processo. A regra geral “o efeito próprio vem sempre primeiro” já é refutada pelo exemplo do Dragão Caído. Se a ordem para o Aliado Robusto de fato mudou, o par também refuta a regra oposta “o efeito externo vem sempre primeiro”. Ver 605.2, 605.2b e B-937.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 702 · Outras verificações na invocação

O Alto Hrothgar é processado depois dos efeitos do Dragão Automatizado e do Barão da Fenda. O Fabricante Servo, o Fabricante de Nix-Hound e o Fabricante Kagouti levam em conta uma carta neutra criada quando são invocados. Isso faz a interação com o Barco Corsário depender do momento da verificação.

**Patch**　[S05 · 2.7](https://legends-decks.com/archives/30865) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [S02 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 703 · Invocação simultânea

Se várias cartas são invocadas simultaneamente, uma delas conta como a última invocada para o Dragão de Lança Flamejante. O patch não diz como determiná-la a partir das coordenadas, do momento de colocação ou da ordem no deck. Para a destruição completa de zonas cheias, o número de invocações do Entreposto foi corrigido separadamente.

**Patch**　[U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 704 · Caça ao Tesouro

A criatura verifica as compras no seu turno. A lista pode ser completada ao longo de vários turnos. A recompensa é dada uma única vez. Se a primeira de duas cartas de uma mesma compra completou a lista, a recompensa espera pela segunda carta. O evento de a condição ser cumprida precede a própria recompensa. Para o reinício do progresso quando a fonte sai, ver A-614.

**Regra**　[D06 · various](https://legends-decks.com/archives/29299) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 705 · Grito, Empoderar e Exaltar

Um Grito é uma ação. Jogá-lo aumenta o nível das outras cópias, até o terceiro. Cada instância separada de dano ao oponente aumenta o efeito correspondente de Empoderar neste turno. Exaltar dá a opção de pagar a mais ao jogar para obter um efeito adicional.

**Regra**　[U23 · Shouts](https://en.uesp.net/wiki/Legends:Shouts) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U17 · Empower](https://en.uesp.net/wiki/Legends:Empower) · [U22 · Exalt](https://en.uesp.net/wiki/Legends:Exalt)

### 706 · Minguar, Esvaecer e Plano

No ciclo normal, Minguar fica ativo em um turno ímpar e Esvaecer em um turno par. Para Plano, outra carta precisa ter sido jogada antes no mesmo turno. O simples aparecimento de uma criatura por efeito não prova que uma carta nova foi jogada.

**Regra**　[U21 · Wax and Wane](https://en.uesp.net/wiki/Legends:Wax_and_Wane) · [D06 · various](https://legends-decks.com/archives/29299) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 707 · Itens e Mobilizar

Um item jogado dá ao portador as estatísticas e os recursos que ele fornece. Mobilizar permite jogar um item em uma zona vazia, invocar um Recruta 1/1 e equipá-lo com o item. Aqui uma carta do tipo Item é jogada, diferentemente do que ocorre ao equipar por meio de um suporte que já está em jogo.

**Regra**　[D06 · various](https://legends-decks.com/archives/29299) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 708 · Espaço livre para uma invocação automática

Para o Erudito de Conjuração, o patch 2.2.1 permite diretamente que o Atronach de Gelo apareça na zona adjacente se a sua própria zona estiver cheia. Para o Bosque Hist com duas zonas cheias, o sacrifício inútil no início do turno foi corrigido. Não tente derivar dessas duas correções uma maneira universal de escolher a zona.

Para o cliente antigo (da Dire Wolf), em 2016 (beta) e 2017, jogadores escreveram que os efeitos que invocam em cada zona perdem a cópia de uma zona cheia em vez de movê-la (E365). Sem gravação.

Duas declarações de jogadores tocam nisso. Em 30.09.2018, antes do patch, um relatou que Erudito de Conjuração já não invocava na outra zona. Em maio de 2019, outro escreveu que todo efeito de invocação usa a outra zona quando a sua própria está cheia e não invoca nada quando ambas estão (E71). Não há gravações.

Também de 2018: uma linha de patch colada por um jogador em maio de 2018 envia a criatura de Genius Pathmage para a outra zona quando a própria está cheia (E267), e no lançamento do cliente 2.0 jogadores escreveram que ações como Conscription enviavam as criaturas sem espaço para a pilha de descarte (E287), uma falha que as notas de atualização da 2.1, coladas em 29.09.2018 (mensagem 495585220398022668), dizem ter sido corrigida para a Conscription de Tullius. A primeira é sobre uma carta, a segunda sobre uma falha de lançamento.

Os relatos de jogadores também citam Adoring Fan: Solo_mag descreveu um turno sem fim quando os fãs retornam junto com outras cartas. A sua gravação mostra o turno sem avançar a partir de cerca de 2:28, enquanto criaturas continuam a desaparecer e reaparecer por vários minutos; uma segunda gravação dele não mostra nenhuma falha, e a causa não está estabelecida (E419). Em janeiro de 2025, ele lembrou que, quando 9 cartas tinham de aparecer de uma vez, o jogo repetia o mesmo turno (E420); isso não tem gravação. Em fevereiro de 2024, ele e outro jogador observaram que o retorno de uma criatura escondida por Alfiq Illusionist também precisa de um espaço livre e que o Illusionist não pode esconder a si mesmo; uma gravação feita então mostra o pedido vindo de novo para um Illusionist retornado ou copiado e não testa esses dois pontos (E436).

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E267 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/441602234841694208) · [E287 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/495085796085334017) · [E365 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/312809538799665164) · [E419 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1025361059445489746) · [E420 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1334435162758578228) · [E436 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1211243700957483018)

### 709 · Jack Maníaco fora do jogo

Segundo a 2.7, ganhar um recurso que o Jack Maníaco já tem não lhe dá outro +1/+1. Um recurso novo pode dar o bônus fora do jogo. Na 2.7, um problema conhecido com o Eco de Akatosh ao comprar uma carta dupla é anotado separadamente. Na 2.8, foi corrigido o ganho de +1/+1 quando um recurso é concedido durante uma compra. Para um vídeo com essa combinação, a data de corte de 21 de março de 2019 é importante.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

### 710 · Invadir depois das correções do outono

Se não houver um Portão do Oblivion, um portão é invocado na zona direita. Na descrição tardia, Invadir melhora um único portão de nível mais alto. Os jogadores discutiram a correção desse comportamento em 21 de novembro de 2019. Separadamente, em 31 de outubro, é descrito o retorno ao nível 1 ao sair do jogo e ao ser copiado. O custo normal do portão passou a ser 3. Relatos de outubro, anteriores à correção, registram o nível sendo mantido na mão. Para portões do mesmo nível, a publicação oficial de 21 de novembro de 2019 indica a ordem: “If you have multiple Oblivion Gates at the same level, Invading will upgrade the gate in the right-most lane. If you have multiple gates in the same lane, Invading will upgrade the left-most gate.” Nenhuma gravação dessa escolha foi encontrada.

Uma gravação de agosto de 2020 mostra o texto de um portão de nível 4, “Immune to Silence. Permanently Shackled.”, e a dica sobre os níveis: +1/+1 para os Daedra invocados e +0/+2 por nível para o portão a partir do nível 2, a redução de 1 a partir do nível 3, recursos a partir do nível 4 (E530). Declarações de jogadores acrescentam o seguinte; nenhuma tem gravação própria. Um portão não pode ser Silenciado (outubro de 2019, fevereiro de 2020; E142). Um portão tomado por meio de Detenção manteve o nível alto para o seu novo controlador (outubro de 2020; E143; a captura de tela mostra um portão 0/13 danificado do lado dele, não a tomada). Em outubro–novembro de 2019, os níveis foram recontados assim: um 0/4 que dá +0/+1 aos Daedra aliados; cada melhoria acrescenta 2 de saúde; +1/+1 no nível 2; também uma redução de custo de 1 no nível 3; recursos aleatórios a partir do nível 4; e as reduções de vários portões se somam (E144).

Um desenvolvedor da Sparkypants, [participant 23], declarou em 6 de outubro de 2019 que uma cópia de um portão mantém o seu nível atual, “Copying a lvl 2 0/6 with doppel makes a second lvl 2 0/6.” (considera-se que a carta é Duplo), e que um portão não vem do conjunto aleatório: “Can you pull a gate from the rng pool? If that's what you are asking, nope.” (E160). A declaração é anterior à descrição de 31 de outubro dada acima, pela qual um portão retorna ao nível 1 ao ser copiado; portanto, ela não é evidência de como a cópia funciona depois dessa mudança. Não há gravação.

Outros relatos de jogadores, nenhum com gravação. Antes da correção de 21 de novembro de 2019, um único Invadir melhorava todos os Portões do Oblivion no tabuleiro (outubro e novembro de 2019; relembrado em 2021; E205). Unexpected Arrival dá uma carta conforme o nível do Portão do Oblivion; um jogador viu que no nível 20 a carta não passou do custo 12, que ele tomou por Iron Atronach (outubro de 2019; E206; a sua captura de tela mostra o texto de custo 12, Iron Atronach e um portão 0/42). Um Portão do Oblivion de nível alto roubado por meio de Miraak continuou a dar recursos às criaturas Atronach invocadas (dezembro de 2019; E207), em linha com E143. Um Portão do Oblivion embaralhado em um deck por Uma Nova Era não tem nível (novembro de 2023; E208). Com a zona direita cheia, o Portão do Oblivion vem para a esquerda (outubro de 2019; E209).

O artigo dos desenvolvedores de 27 de setembro de 2019, antes do lançamento de Jaws of Oblivion, afirma: “When you Invade, if you don’t have an Oblivion Gate, you summon one in the right lane.” Cada Invadir adicional melhora o portão em dois de saúde e uma habilidade: o nível 1 dá +0/+1 a um Daedra invocado, o nível 2 +1/+1, o nível 3 também custo 1 a menos, o nível 4 também um recurso aleatório, o nível 5 dois recursos aleatórios, e depois do nível 5 o portão continua a ganhar dois de saúde e mais um recurso. Um portão não pode atacar (E396). Esta é a fonte oficial dos níveis recontados acima; as mudanças de 31 de outubro e 21 de novembro de 2019 são posteriores ao artigo.

Jogadores relembraram em 2022 que, antes das correções, um portão mantinha o nível ao ser devolvido à mão, que os portões se acumulavam e custavam 0 (E439). São lembranças de anos depois, em parte de ouvir dizer; quanto ao nível, concordam com E205.

**Observação**　[Y18 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/di5tti/) · [Y19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dpojow/) · [Y20 · Catalogue](https://legends-decks.com/archives/29281) · [Y21 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzlt7p/) · [Y22 · Catalogue](https://legends-decks.com/archives/29067) · [E56 · Discord](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539) · [E142 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/632101306848509973) · [E143 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/761692849242243142) · [E144 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/646641965479493643) · [E160 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/630210495604850698) · [E205 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631280347514011658) · [E206 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/634591697665261568) · [E207 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/657325313809842188) · [E208 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1178672390016880651) · [E209 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631183145168797716) · [E396 · 2019](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [E439 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1045996469867511848) · [E530 · Twitch](https://clips.twitch.tv/KathishBlazingChowderSoBayed)

### 801 · Por que o Artesão não se salva?

Você tem um Artesão da Torre 3/3 sem Barreira. Você joga a Tempestade de Gelo. Os 3 de dano matam o Artesão antes que ele ganhe +1/+1. Esse resultado é dado diretamente na descrição da 1.63. A antiga redação com When na captura de tela não o altera por si só.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443)

### 802 · Quem a Amazona vai fortalecer?

Você tem a Língua-de-Mel dos Afiliados e a Amazona dos Afiliados. O oponente tem uma criatura normal 2/2. A condição de Perícia é cumprida. Você aceita a troca. Se nada mais intervier, a criatura recebida já é aliada no momento do +1/+1 e se torna 3/3. O patch confirma a ordem, enquanto 3/3 é uma inferência a partir dos textos.

**Inferência**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 803 · Por que o Chantre procura um dez?

O Cerco de Stros M'Kai é jogado com custo 10 e traz a Obra prima de Seht. O deck contém uma criatura adequada com custo 10 e há um espaço livre. O Chantre usa 10. O relato de maio sobre Red Bramman com custo 9 descreve um bug anterior à 2.10. Ele não refuta a regra posterior.

**Inferência**　[A06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bl6pvg/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 804 · Quanto passará pelo defensor?

O poder do atacante é 5, e ele tem Letal e Atravessar. O alvo tem 3 de saúde restante. Sem Barreira, o oponente receberá 2, não 4. Com Barreira no alvo, o oponente receberá 0. No primeiro caso, o Furto do atacante pode ser acionado. No segundo, não há dano excedente.

**Inferência**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [D06 · various](https://legends-decks.com/archives/29299)

### 805 · Como distinguir Maldição de dano?

A criatura é 4/4. Depois de uma Maldição de −1/−1 e um dano normal, ela é 3/2. Cura dá 3/3. Se então for aplicado Silêncio, a Maldição desaparece e as estatísticas se tornam 4/4. Os dois números importam para a verificação.

**Inferência**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal)

### 806 · O que uma resposta de runa cancela?

Um ataque que leva a saúde de 26 para 25 destrói uma runa. Há uma Saqueadora Incansável. Com um Silêncio bem-sucedido de uma Profecia e nenhum outro efeito, o oponente permanecerá em 25. Sem resposta, a Saqueadora causará mais um dano, até 24. Esta é uma inferência a partir das correções; não há uma gravação separada dessa partida.

**Inferência**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 807 · O que resta após a morte mútua?

O Líder da Matilha causa dano excedente por meio de Atravessar e morre pelo dano causado em troca. Se Furto foi acionado e há um espaço, um Lobo Filhote aparece. No patch 2.13, essa situação é citada diretamente. Para Veterano, o resultado seria diferente, porque nele a sobrevivência faz parte da condição.

**Patch**　[B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 808 · Perícia pelo Barco Corsário?

O suporte está em jogo desde o turno anterior. Neste turno o jogador jogou apenas uma criatura, que recebeu um item do suporte. Isso não cumpre a condição de Perícia. Se, em vez disso, o próprio jogador jogar um item com Mobilizar, a condição é cumprida.

**Inferência**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [D06 · various](https://legends-decks.com/archives/29299)

### 809 · Ayrenn e duas cópias da Bênção de Leafwater

Há dez cartas na mão, incluindo Ayrenn, Dominion Queen. As únicas ações na sua pilha de descarte são duas cópias da Bênção de Leafwater. Você joga Ayrenn, e há nove cartas na mão. Invocar pega uma cópia, e a mão fica cheia de novo. Se nada impedir, Ayrenn causa 1 de dano e cura por meio de Drenar. A segunda cópia permanece na pilha de descarte conforme A-509. O total, sem outras reações, é um dano. Para comparação, comece com nove cartas. Depois de Invocar, há nove na mão, a segunda cópia cabe e dá mais um acionamento. Dois de dano no total. Este é um cálculo a partir das regras, sem que as próprias Bênçãos sejam jogadas. Supõe-se que runas e outros efeitos não mudam a posição.



Jogadores no Discord descreveram o loop em 26 de abril e 2 de maio de 2019: ele ignorava as runas e continuava depois que o temporizador de turno se esgotava, embora dois sustentassem que um efeito para nesse momento, um deles sem certeza, e outro respondesse que atualmente não para (E250). Se o outro jogador podia desistir é algo contestado ali: um disse que não, outros que sair ou render-se continua possível. Na mesma conversa, o loop foi chamado de não intencional e prestes a receber um hotfix, e um hotfix de Bênção de Leafwater foi anunciado em 03.05.2019; o que ele mudou não é visto (E250). 104.1a não é alterada. Não há gravação.

**Inferência**　[L10 · Catalogue](https://legends-decks.com/archives/29307) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [E250 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/571405038162018328)

### 810 · Furto sem ataque

Uma criatura com Furto causa ela mesma 1 de dano ao oponente com a própria habilidade, fora de um ataque. Segundo a dica do cliente no segundo quadro de P11, isso basta para a condição de Furto. Se o mesmo dano foi causado por uma ação separada do jogador, a criatura não tem um evento de dano próprio. Para distinguir esses casos em uma gravação, verifique a fonte do dano e a mudança causada por Furto. O quadro contém a dica; ele não mostra a partida em si.

**Inferência**　[P11 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1idozo7/thats_it/)

### 812 · Uma Profecia pode escolher o atacante?

O Diabrete Ígneo destrói uma runa com o dano adicional do seu ataque. O oponente obtém uma Profecia com alvo. Após a correção da 2.4, a etapa atual do ataque não impede, por si só, escolher o Diabrete, se ele for um alvo legal. Decida separadamente o que acontece com o golpe principal se o atacante tiver sido removido. O patch responde apenas à questão de se o alvo está disponível.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [DC17 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467133569871773778)

### 813 · Açoite Flamejante e o Mestre Renegado

Suponha que o Açoite Flamejante cause 2 de dano e cure 2. O alvo tem 5 de saúde, não há Barreira, e o Mestre Renegado permanece em jogo. Depois da primeira instância, o alvo tem 3 de saúde. Segundo a descrição do jogador, o Mestre Renegado causa mais 2, e o alvo fica com 1. A cura é de 2, uma única vez. O exemplo separa o dano adicional de uma jogada repetida da ação inteira. Para as condições de verificação da saída do Mestre Renegado do jogo no cliente original, ver B-910.

**Inferência**　[DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [X21 · Catalogue](https://tesl-decks.com/en/cards/dragonfire-wizard-yR)

### 814 · Dois itens e uma animação

Uma criatura tem duas cópias do Garfo da Abominação. Ela executa Matança. Com espaço suficiente na mão e seis cartas disponíveis, duas habilidades de três cada dão seis cartas. O apresentador do experimento relata exatamente esse resultado, embora tenha notado apenas uma animação característica. É mais confiável contar os acionamentos pelo número de cartas antes e depois.

**Observação**　[V23 · YouTube](https://www.youtube.com/watch?v=gFXVJt0QYTU&t=317s) · [X18 · Catalogue](https://legends-decks.com/archives/29095)

### 816 · Maldição e a remoção de um bônus positivo

Depois de uma Maldição, uma 3/3 fica como uma 2/2 com o máximo reduzido. Segundo o relato de um jogador, Expungir pode dar uma carta, embora a cura não devolva o terceiro ponto. Silêncio remove a Maldição e devolve 3/3. Em outro relato, o Mamute Filhote, depois de 2 de dano, um bônus de +2/+2 e Silêncio, termina em 4/4. Para um bônus puramente positivo como esse, um limite da saúde atual no máximo base é coerente com a observação. Não estenda esse modelo a efeitos mistos.

**Observação**　[Y27 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d6j8gp/) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [Y28 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzpda7/) · [U09 · UESP](https://en.uesp.net/wiki/Legends:Heal)

### 817 · Sol-na-Sombra e a Guia Forsworn

No início de V25, Sol-na-Sombra já está na mão. Em 00:10–00:16, o jogador explica que o devolveu com o Nativo de Reach a um custo de duas de magia. O ponteiro da carta na mão está apontado para uma Guia Forsworn 5/5. Em 00:16–00:17, correntes aparecem na Guia e uma lista de ações se abre. Em 00:35,7, o jogador escolhe a Negação do Feiticeiro. A carta é queimada com a mão cheia (00:38–00:39). Em seguida, o cliente oferece copiar a Insurreição de Ulfric por meio de Trair. Portanto, depois que a fonte saiu, o jogador ainda toma uma decisão que afeta o resultado. Essa é uma forte evidência de que um Invocar com alvo continua, conforme a 2.3. Os limites da inferência estão em B-915.

**Observação**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP) · [Z02 · Catalogue](https://tesl-decks.com/en/cards/forsworn-guide-gF) · [Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 818 · O Nadador Noturno e a sobretaxa que desaparece

Segundo a 2.9, o Nadador Noturno não recebe o bônus quando uma carta originalmente gratuita que ficou mais cara devolve ela mesma a fonte da sobretaxa para a mão. Um exemplo a partir dos textos das cartas, sem outros modificadores, é Por um Triz, com custo 0 + 2, jogada na sua própria Cultista de Withered Hand. Depois do retorno, a sobretaxa desaparece, e nenhum +1/+1 é devido por essa jogada. Os nomes do par são reconstruídos. Tanto uma verificação da condição ao jogar quanto uma verificação tardia do custo armazenado explicam o resultado. O patch descarta um recálculo apenas a partir do tabuleiro final. O próprio Nadador permanece em jogo.

**Inferência**　[Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [Z12 · Catalogue](https://tesl-decks.com/en/cards/withered-hand-cultist-rW) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1001 · De onde vem a carta

Para cada efeito, estabeleça de onde ele tira a carta. O Chantre procura uma criatura no deck, a Maga de High Rock cria uma carta na mão, e o Tutor de Conjuração reage a uma invocação que já aconteceu. A Conjuradora Alfiq verifica o tipo da carta consumida e escolhe entre dois resultados definidos. Para provar a inclusão em um conjunto aleatório, é preciso ver uma saída exatamente do efeito em estudo.

**Inferência**　[X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [Y12 · Catalogue](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1002 · Quem é reconhecido como um Atronach

Em junho de 2017, a Bethesda descreveu a duplicação do Atronach de Lava, do Atronach de Tempestade da Fenda Sombria e do Atronach de Carne com a ajuda do Tutor de Conjuração. Em julho de 2024, Solo_mag escreveu que o Orb of Vaermina pega cartas da lista original do deck e não do deck restante (E435). Na 2.8, o Golem Fetcherfly recebeu o tipo Atronach, e as cartas Atronach passaram a mostrar esse tipo. Um jogador descreveu mais tarde a duplicação do Golem. Na 2.14, foi corrigido o destaque de todos os Atronachs para Consumir da Conjuradora Alfiq. Quando consome um Atronach, a Conjuradora Alfiq invoca o Atronach de Tempestade em vez do Atronach de Fogo. O destaque mostra o que é adequado para a escolha. Daí não se segue que o Golem possa surgir da Maga de High Rock.

**Regra**　[Y01 · Original](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cec9sa/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1004 · O que o Pão Doce informa

Quando o Chantre não encontra uma criatura adequada no deck, um Pão Doce especial pode aparecer. Ele tem custo 1 e estatísticas 0/1. O zero indica o poder. O custo da busca não pode ser reconstruído a partir dessa carta (B-815). Com o Wabbajack, a situação é diferente. Na 2.6, os desenvolvedores adicionaram diretamente o Pão Doce à lista de resultados possíveis da transformação. Em uma gravação, primeiro estabeleça exatamente qual efeito foi acionado.

**Inferência**　[Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1005 · Quando o Gigante Antigo aparece

O patch 2.14 descreve dois casos. Se não houver uma criatura neutra adequada para o Coletor de Peças, ele invoca o Gigante Antigo, levando em conta o número de acionamentos de Furto. Na zona Loucura, uma criatura com custo 12 se transforma em um Gigante Antigo com custo 13 depois de Furto. O custo também pode crescer ainda mais. Esses exemplos não estabelecem um limite geral de custo para outros efeitos.

**Patch**　[Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 622 · Três explicações de When e After

Três modelos são comparados. O primeiro é tirado do documento original de Solo (o arquivo When and After TESL.docx na pasta de origem do pacote 0.16; ele não faz parte do registro de fontes): When é resolvido imediatamente após o evento que o causou, After é resolvido depois que o evento e todas as habilidades When que ele causou, incluindo Profecia, terminaram, e apenas se a fonte ainda estiver em jogo. O segundo: as palavras não têm significado, a ordem é definida separadamente para cada carta. O terceiro: a palavra reflete uma marcação de momento que os desenvolvedores colocaram na habilidade. O significado da marcação é confirmado para famílias individuais de eventos, e o texto e a marcação podem diferir.

O primeiro modelo prevê corretamente a família das runas. Segundo a declaração dos desenvolvedores, o Arauto dos Companheiros é resolvido antes da Profecia, a Saqueadora e o Curandeiro depois dela. Isso é estendido a Forma de Fera por inferência. Ver 703.3. Há um contraexemplo direto a ele: antes da 1.63, o Artesão com uma condição When já recebia o seu bônus depois do efeito da ação, ou seja, When não garantia a resolução antecipada. Outras duas partes dele não são refutadas, mas também não são comprovadas. Na 1.66, quatro cartas com Barreira mudaram de After para When pela primeira vez sem uma mudança de comportamento anunciada, e a consequência do modelo para elas não foi verificada (B-928). O requisito sobre a fonte é confirmado apenas para Silêncio por meio de Profecia, isto é, para a perda da habilidade, não para a saída do jogo (B-929).

O segundo modelo não explica por que os desenvolvedores mudaram a palavra para obter um resultado declarado para a Saqueadora e o Curandeiro, nem por que, na 2.4, eles colocaram o Chantre e Delphine no momento After “as dictated by the card text”. Este último registro mostra que After é uma propriedade separada da habilidade. Os desenvolvedores consideraram um erro a divergência entre essa propriedade e o texto.

O terceiro modelo é coerente com todos os registros listados. Seu preço é um menor poder preditivo. Para uma carta fora das famílias confirmadas, a palavra dá uma expectativa, não uma regra. Por isso, o livro de regras define a ordem apenas para as cartas citadas (602.3–602.7, 703.3–703.4a).

**Inferência**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 623 · Auditoria do capítulo 6

Cada regra das seções 600–605 e 703.3–703.4a é atribuída a um de cinco níveis. Desde a edição 0.19, três regras, desde a 0.22 quatro, desde a 0.23 cinco e desde a 0.25 seis se apoiam na observação direta de uma gravação do cliente. Declaração dos desenvolvedores: 600.4, 602.4a, 602.5, 602.6, 602.7, 603.3a, 603.4a, 603.4b, 603.4c, 603.5a, 603.6, 604.3, 604.4a, 604.4b, 605.1, 605.2, 605.2a, 605.3, 605.4a, 605.4b, 605.5, 605.6a, 703.3, 703.4, 703.4a. Texto da carta e wiki de referência: 600.1, 600.2, 601.2, 601.3, 603.2. Generalização editorial: 600.3, 601.1, 601.2a, 602.1, 602.2, 602.3, 602.4, 602.4b, 603.1, 603.3, 603.4, 603.5, 604.1, 604.2, 604.4, 605.4. Solução escrita de um quebra-cabeça: 605.2b. Observação de uma gravação do cliente: 602.4c, 603.5b, 604.1a, 604.1b, 605.6, 605.6b. Desde a edição 0.21, a regra 605.2b também é vista na gravação de uma resolução (H69); seu nível não foi alterado, porque a segunda criatura não foi identificada nos quadros. Desde a edição 0.24, a regra 703.4 também é vista em gravações (E19, E20, E21, E22); seu nível permanece, porque a regra foi tirada da declaração dos desenvolvedores. Desde a edição 0.25, o mesmo vale para 602.4a: para a Feiticeira, a ordem é vista em gravações (E27, E28).

As generalizações são mantidas como uma moldura para as regras específicas. Para cada uma delas, exceto as regras terminológicas e de remissão 600.3, 602.1, 603.1 e 605.4, a matriz indica uma observação que a refutaria. As regras 602.3 e 602.4 foram reescritas na edição 0.17 para não prometer uma ordem para cartas sem fonte própria. Notas com o mesmo sentido foram acrescentadas a 603.4a e 703.4a. As regras de primeiro nível são redigidas dentro dos limites das cartas citadas na fonte. Em 703.3, a declaração direta diz respeito ao Arauto dos Companheiros; para Forma de Fera, a ordem é inferida a partir dela. Para cada regra, a explicação concorrente e a observação que a refutaria estão registradas no arquivo TESL_rule_matrix.csv.

As notas de atualização dizem o que deve acontecer depois de uma correção. Elas não mostram uma partida. As regras do primeiro nível continuam sendo declarações; uma gravação que concorda com uma delas, como no caso de 703.4, não altera por si só o seu nível. As seis regras com observação descrevem o que é visível nos quadros: 603.5b, 604.1a, 605.6 e 605.6b em uma gravação cada, 604.1b em três, 602.4c em quatro. O número da compilação não é visível nessas gravações.

**Verificação cruzada**　[H10 · 1.71.0](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H11 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk)

### 624 · Barreira: de After para When

Antes do patch 1.66, quatro cartas com Barreira traziam After. No despejo de dados de fevereiro de 2017, isso aparece como After … loses a Ward. O patch 1.63 substituiu a redação por After … Ward is broken e vinculou a edição a “the proper timing of breaking a Ward”. Com o mesmo patch, Ahnassi passou a roubar uma Barreira sem quebrá-la. O patch 1.66, sem explicação, deu a essas cartas When pela primeira vez. No mesmo patch, a descrição de Forma de Fera recebeu When, e um mês depois o Arauto dos Companheiros foi definido para ser resolvido antes da Profecia.

Disso decorre um limite do método. A palavra em uma carta não pode ser lida sem uma versão. Gravações anteriores à 1.66 mostram essas cartas com After, gravações posteriores com When. A afirmação do documento original de que essas cartas pertencem a When é verdadeira para o texto a partir da 1.66 e falsa para versões anteriores. Nenhuma nova mudança nesse texto foi encontrada nas notas de atualização depois da 1.66.

O motivo da mudança de palavra na 1.66 é desconhecido. A verificação do comportamento é descrita em B-928.

**Patch**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792)

### 625 · O que foi confirmado no documento original

Confirmado por declarações dos desenvolvedores: After para uma runa na Saqueadora e no Curandeiro é resolvido depois da resposta por meio de Profecia. O Arauto dos Companheiros é resolvido antes dela; isso é estendido a Forma de Fera por inferência (703.3). After para a jogada de uma ação no Artesão, no Sábio e na Feiticeira é resolvido depois do efeito da ação; o Chantre e Delphine são marcados como After (602.4a). Silêncio por meio de Profecia cancela After para uma runa. Para cartas com When impresso para uma runa, como o Executor de Morthal, a ordem não é mostrada separadamente (B-919).

Não confirmado como regra geral: o requisito “a fonte de um After precisa permanecer em jogo”. Há um registro direto apenas para Silêncio, isto é, para a perda da habilidade, não para a saída do jogo. O registro da 1.65 sobre o Chantre destruído por uma ação admite as duas leituras. Ver B-929.

Refutado como regra geral: “When sempre antes de After”. Antes da 1.63, o Artesão, com o texto When, recebia o seu bônus depois do efeito da ação. O Paladino de Auridon e o Mercado dos Vigaristas mantêm When. Para o Paladino, a ordem não é estabelecida separadamente. O Mercado é de fato resolvido antes do efeito da ação e antes da Feiticeira com After (602.4c); esta é uma observação sobre uma carta, não um retorno à regra geral.

Exige uma ressalva sobre a versão: as listas de cartas When e After. A Saqueadora e o Curandeiro traziam When até meados de 2017, as cartas com Barreira traziam After até a 1.66.

**Inferência**　[R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J07 · Auridon Paladin](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J12 · Swindler’s Market](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 626 · Registros de patches sobre a ordem fora das regras do capítulo 6

A árvore de notas de atualização contém registros sobre a ordem dos eventos. Exceto os registros sobre a Caça ao Tesouro (603.6) e o Alto Hrothgar (605.2a), eles não foram incluídos nas regras do capítulo 6. Cada um fala de uma carta citada, de um par de cartas ou de uma única mecânica e descreve o comportamento depois da mudança. Nenhuma regra geral pode ser inferida deles.

Uma reação espera o fim do efeito. Desde a 1.69.0, a Caça ao Tesouro não interrompe um efeito que está sendo executado.

A fonte ou um participante morreu. Uma criatura com Matança não recebe o bônus da própria Matança se for destruída. O Coletor de Peças, morto por uma criatura cuja Matança compra uma carta, invoca uma criatura com o custo correto. Lucien Lachance, tendo morrido pelo Invocar de Alduin junto com as criaturas inimigas, ainda fortalece Alduin. O Mensageiro do Pacto de Sangue compra duas cartas se morreu em uma troca de dano de combate enquanto o Subchefe de Skooma está presente. O Roubo Ousado pode ser jogado se uma criatura com Atravessar causou dano ao oponente e morreu. A Mestra de Incunábulos não usa a Perícia de uma Língua-de-Mel dos Afiliados destruída por outra habilidade de Perícia. Para o Ashlander Brutal, foi corrigida a aplicação de dano depois da destruição dos alvos possíveis; o registro não dá detalhes.

Ordem dentro de uma mesma habilidade. Se o Invocar da Fiadora de Ossos aplica Silêncio a uma criatura e a mata, a Espada Herdada não retorna à mão do dono. A Investida do Mago de Batalha compra cartas na ordem citada no texto da carta. O Capitão Mercenário, ao consumir a Erudita Desafortunada, primeiro coloca o Espírito Insidioso em jogo, e o Espírito Insidioso recebe +1/+1.

Runas. Uma criatura com Forma de Fera roubada pelo Lorde da Garra Noturna não muda por uma runa que o mesmo Lorde da Garra Noturna destruiu. Uma criatura transformada por meio do Wabbajack em uma criatura com Forma de Fera não pode atacar no mesmo turno depois que Forma de Fera é acionada. Uma carta com Profecia comprada pela destruição de uma runa recebe o bônus dos Portões da Loucura. A Lança das Brasas e os itens com Mobilizar e Profecia, jogados a partir de uma runa, recebem um recurso do Encantador Arcano.

Final do turno. A Contemplação Bilunar é acionada depois do dano da Guandira Infectada e do Acampamento de Stormcloak. O Espírito do Conjurador não conta a cura do turno anterior e conta a cura da Revitalizadora dos Afiliados no final do turno. Desde a 2.11, a Discípula de Namira compra cartas no final de cada turno pelas criaturas aliadas que morreram na sua zona.

Outros. O Trono de Rubi não dá a coroa a várias criaturas Únicas invocadas ao mesmo tempo. A Maça de Sentinela e a Obra-prima da Coalizão não devolvem uma Barreira quebrada no recálculo do Ferreiro Talentoso. Desde a 1.60.1, o Bosque Hist é acionado no início do turno. Desde a 1.68.0, o Alto Hrothgar conta um bônus recebido por uma criatura na invocação.

A lista completa de registros com o texto literal está nos arquivos patch_chronology.csv e patch_timing.csv, e as cadeias por carta estão em TESL_patch_tree.html.

**Declarações dos desenvolvedores**　[H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H28 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H29 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H30 · 1.65.1](https://en.uesp.net/wiki/Legends:Patch/1.65.1) · [H31 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H32 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H33 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0) · [H34 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H35 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H36 · 2.4](https://en.uesp.net/wiki/Legends:Patch/2.4) · [H37 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [H38 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H39 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H41 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H42 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H43 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H44 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H45 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H46 · 2.11.1](https://en.uesp.net/wiki/Legends:Patch/2.11.1) · [H47 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H49 · 1.60.1](https://en.uesp.net/wiki/Legends:Patch/1.60.1) · [H50 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

### 627 · Quebra-cabeças diante do capítulo 6

Seis quebra-cabeças foram conferidos com soluções escritas: C03, N10, D07, S10, D11 e D09. As inferências foram obtidas por cálculo: sem o acionamento citado, o dano ou a magia não fecham. Para D11 e S10, gravações de resoluções foram assistidas na edição 0.21 (A-632); para os outros quatro, nenhuma resolução foi assistida. Fora essas gravações, existem quadros do último cliente apenas para as posições iniciais. Para esses quatro, os únicos quadros de resoluções são ilustrações isoladas de um artigo de 2018.

O cálculo confirma 601.1, 601.2, 603.2 e 604.2. Criaturas invocadas por meio de Matança são visíveis para habilidades que observam uma invocação (N10). Invocar é resolvido para criaturas devolvidas ou copiadas por um efeito (D07, D11), e novamente por meio da Insurreição de Ulfric (D09). O dano por meio do Gambito do Arqueiro e da Besta de Mercúrio é causado pela criatura movida ou equipada, portanto o seu Letal e a sua Matança se aplicam (C03, N10, D07).

Nenhum quebra-cabeça exige a ordem geral “When antes de After”. A Artesã do Império do Leste em S10 age antes do Invocar do Encrenqueiro, e com o Aliado Robusto ela conta a saúde já aumentada pelo próprio Invocar dessa criatura. Se a correção da 2.14 mudou a ordem no tempo, esse par impede um esquema único para When na invocação. Se ela mudou apenas a saúde que é contada, não se comprova uma contradição. Ver B-937.

A solução de D11 de 15.04.2018 já contém o comportamento de 603.4a. Para 13 de dano em D11, também é necessário o dano das duas cópias do Caranguejo Quebra-Perna, uma das quais a Guia Forsworn devolve à mão na mesma Insurreição de Ulfric. Ou as habilidades Invocar dos Caranguejos são resolvidas antes do Invocar da Guia, ou um Invocar sem alvo é resolvido mesmo depois que a sua fonte saiu. Em duas gravações de D11 de 2018, o dano dos Caranguejos vem depois de todos os pedidos, o que pesa contra a primeira hipótese. Da gravação de abril, infere-se que o Caranguejo devolvido também causa o seu dano. Em uma gravação do cliente 2.0 de outubro de 2018, o Caranguejo devolvido não causa dano (E01), portanto ali falta 1 para a solução. A regra 603.4a não é estendida a esse caso. Ver A-632 e B-936.

Magia inicial nos quadros de 17.01.2025: C03 10, N10 12, D07 12, D09 40. Para N10, D07 e D09, isso é 1, 1 e 5 a mais que os valores nos textos das wikis de referência escritos antes do desligamento dos servidores, e nas linhas do registro. Para C03, um quadro de 2018, o texto antigo da UESP e o catálogo Legends Decks dão 9, a wiki de referência alemã dá 10. A diferença compensa mudanças feitas nas cartas por patches: um aumento de custo e, em D09, uma redução da magia do Invocar do Nix-Ox. A data da mudança não está estabelecida. Na edição 0.19, o atlas de quebra-cabeças é corrigido de acordo com esses quadros: os títulos de N10, D07 e D09 mostram 12, 12 e 40. Gravações de dezembro de 2021 já mostram 12 de magia máxima em N10 (E97) e D07 (E96), portanto a mudança desses dois é mais antiga que isso.

**Cálculo a partir de soluções escritas**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H51 · C03](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52 · N10](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [H53 · D07](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [H56 · D09](https://en.uesp.net/wiki/Legends:Unite_the_Houses_%28puzzle%29) · [H57 · frames](https://www.elderscrollsportal.de/almanach/Datei:LG_R%C3%A4tsel_Hlaalu-Initiation.jpg) · [PQ02 · GameSkinny](https://www.gameskinny.com/tips/elder-scrolls-legends-houses-of-morrowind-puzzles-solutions-guide/) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [E97 · YouTube](https://www.youtube.com/watch?v=qoLjMioUtQQ&t=24s) · [E96 · YouTube](https://www.youtube.com/watch?v=N4zZX8y94o8&t=20s)

### 628 · O que as gravações de Solo_mag de 2023 mostraram para o capítulo 6

Dez clipes e quatro gravações curtas de 2023 foram reexaminados quadro a quadro. Trata-se do cliente original; o número da compilação não é visível em nenhuma gravação, e a data é tirada do nome do arquivo. Abaixo está o que se relaciona com a ordem dos eventos. Para cada observação, indica-se o que não está no quadro.

Mãe Fátua e Ancano. Ancano é jogado na zona esquerda. Duas cartas Mãe Fátua, por sua vez, criam cópias dele na zona direita; a segunda cópia aparece em 00:22,9. O pedido de alvo “Causa 5 de dano.” do original aparece em 00:23,0, quando ambas as cópias já estão no lugar. Em seguida, três habilidades Invocar causam 5 de dano cada: a do original, a da primeira cópia, a da segunda cópia. Não é visível: por que apenas duas das cinco cartas Mãe Fátua foram acionadas, e o que teria acontecido se houvesse espaços livres para as demais. Ver 605.6 e B-942.

Dedos da Montanha. Os três raios vão separadamente. A criatura 1/1 que recebeu o primeiro é removida do jogo antes do segundo, e a zona se desloca. Não é visível: as janelas de seleção de alvo (a carta foi jogada pelo oponente) e as habilidades acionadas de outras cartas entre as instâncias. Ver 603.5b. Uma gravação de 2024 com três raios mostra o Último Suspiro de uma criatura eliminada pelo segundo raio somente depois do terceiro (E112).

Duas cópias de A Mãe Noturna. Ambas são jogadas antes da primeira morte de criaturas inimigas e contam as mesmas mortes. Depois do terceiro lote de oito Recrutas, o suporte esquerdo, jogado primeiro, executa todo o seu efeito: 20 de dano, 20 de cura, uma compra de oito cartas até completar a mão. Só então o direito causa 20 de dano e cura 20; não há compra: a mão está cheia. Não é visível: em qual morte o contador chegou a 20. Ver 604.1a, 604.1b e B-940.

Batalha de Chalman Keep. Em duas gravações, as zonas são preenchidas na mesma ordem: a esquerda do oponente, a direita do oponente, a esquerda do próprio jogador, a direita do próprio jogador, e depois Guarda. Na gravação de 31.01.2023, o preenchimento das zonas esquerda e direita de um jogador se sobrepõe em 0,1 s, e há uma pausa entre os jogadores. Na gravação curta de 23.04.2023 (H62) há pausas entre todas as etapas. Esta é a ordem da animação. Nos quadros dessas gravações não é visível nenhuma carta cujo resultado dependeria dessa ordem, portanto a regra 604.3 não foi alterada.

Morte simultânea. Na gravação de 31.01.2023, depois do Invocar de Dragão Incendiário (“Summon: Deal 1 damage to all other creatures.”; Letal concedido por um efeito externo), oito criaturas ficam com 0 de saúde por cerca de 25 segundos. Depois, elas e mais sete criaturas com saúde diferente de zero são destruídas em um único quadro. Durante esse tempo, dois suportes idênticos do jogador piscam 15 vezes cada. A Matança do Dragão concede seus bônus de +1/+1 um de cada vez. Não é visível: os textos dos suportes e a causa da morte das criaturas que ainda tinham saúde após 1 de dano. Ver 800.2a e B-939. Na mesma gravação curta de 23.04.2023, os oito Recrutas de Ataque Reverberante também morrem em um único quadro.

Fim da partida. O cliente mostra a saúde do perdedor como negativa: “-25” depois de um golpe de 51 com 26, “-4”, “-10”, “-2”. Em um golpe assim, nenhuma carta é comprada pelos limiares de runa ultrapassados; a partida termina imediatamente. Não é visível: um caso em que um golpe assim seja causado a um jogador que teria comprado uma carta com Profecia por uma runa ultrapassada.

**Observação quadro a quadro · limites indicados**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H61 · Chalman Keep](../en/TESL_Solo_2023.html) · [H64 · end of the game 12.04.2023](../en/TESL_Solo_2023.html) · [E112 · YouTube](https://www.youtube.com/watch?v=CPUfEdeTh0Q&t=1265s)

### 629 · O glossário do cliente em 23.04.2023

Na gravação da transmissão de 23.04.2023, percorre-se a seção Glossário → Termos do jogo. Este é o texto do próprio cliente, no nível “texto de carta e do cliente”. Ele não mostra o comportamento e não descreve a ordem dos eventos.

As formulações são coerentes com as regras 700.2, 704, 706.1, 706.3, 801.1, 801.3, 804.2 e 806.1. Três verbetes acrescentam esclarecimentos. Tamanho da mão nomeia uma exceção ao limite da mão: uma carta com Profecia não jogada (700.3a). Letal se aplica ao dano “through combat or other abilities”, isto é, não apenas em combate (800.2). Caça ao Tesouro verifica as cartas compradas no seu próprio turno, não necessariamente no mesmo turno, e o efeito acontece uma vez (806.1, 806.2).

O glossário não acrescenta nada às questões em aberto. O verbete de Barreira (“The first time a creature with a Ward takes damage, that damage is prevented and the Ward is destroyed.”) não diz quando é resolvida uma reação à destruição da Barreira (B-928). Não há verbetes sobre a exigência de que a fonte de um After esteja em jogo (B-929). O texto de Alit Afligido na coleção na mesma data é “Summon: Deal 2 damage to each player.”; ele não nomeia uma regra para derrota simultânea (B-911, B-935).

Ambas as transmissões de 2023 não contêm partidas. A gravação de 13.03.2023 (69 minutos) não se relaciona com o jogo: foi examinada em folhas de contato a intervalos de 10 segundos, e não tem linha no registro. A transmissão de 23.04.2023 (3,2 horas) é o menu, a coleção e o glossário até 60:42, e depois uma tela preta com sobreposições.

**Texto do cliente**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit)

### 630 · V25 após a reverificação: o que de fato está no clipe

O clipe V25 foi examinado novamente quadro a quadro. A inferência para 603.4a se mantém: o Invocar de Sol-na-Sombra escolhe um alvo e executa a busca quando a própria carta já está na mão. A seta e as correntes vêm da carta na mão. O momento do retorno não está no quadro; é reconstruído a partir do registro da partida e dos dois bônus Guia dos Nativos de Reach na Guia Forsworn.

Esclarecimentos à descrição anterior. O registro em 00:26 mostra uma jogada normal anterior de Sol-na-Sombra: daquela vez, ela Prendeu Therana e comprou Insurreição de Ulfric. Durante a cadeia atual, o registro não muda, e é reescrito por completo em 01:13,5. Inferência: a cadeia é escrita no registro quando termina, portanto não entra em conflito com o par “Guia e Negação do Feiticeiro”.

Therana é acionada duas vezes. Na primeira, três cópias de Insurreição de Ulfric (0) vão para o deck em 00:39,2–00:40,3, depois do efeito do original e antes do pedido de Trair. A segunda é em 01:13,5–01:14,8, depois do efeito da cópia de Trair e de todas as suas habilidades Invocar, inclusive a cancelada. Entre elas: o sacrifício de Fornecedor Determinado, o seu Último Suspiro (magia máxima 44, depois 50), o efeito da cópia. O tamanho do deck após os embaralhamentos não é mostrado no quadro, portanto a medição de B-927 não foi realizada.

Na cópia de Trair, Sol-na-Sombra não tem habilidade acionada: ela está na mão. A criatura 8/8, no seu próprio Invocar, a escolhe na mão e mostra três cópias (5, 7/9), que vão para o deck. O pedido “Desfaz Invocação de uma criatura.” da Guia Forsworn é cancelado com o botão Cancelar. Em 01:15–01:17, a carta Sol-na-Sombra foi arrastada sobre o tabuleiro e devolvida à mão; ela não foi jogada.

**Observação quadro a quadro**　[V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 631 · Mão, sacrifício, runas e o anel nas gravações de 2023

Limite da mão. Com dez cartas na mão, uma carta que um efeito compra do deck é queimada com a mensagem “Sua mão está cheia” (V25). Uma carta comprada pelo oponente no início do turno é queimada com a mensagem “A mão de seu oponente está cheia”; o tamanho da mão do oponente naquele momento não é mostrado. Nas mesmas gravações, as dicas na tela mostram uma mão de até 45 cartas e uma mão do oponente de 100 cartas. A mão cresceu depois de acionamentos de Mecinar, cujo Invocar coloca a carta criada na mão; o deck não mudou no processo. Inferência: o limite se aplica à compra de uma carta do deck, não a qualquer chegada de uma carta à mão. Na gravação de 13.11.2023, quatro leituras da mão do oponente, 84, 92, 97 e 100, correspondem ao número de ciclos do oponente entre elas, uma carta por ciclo (A-632). O glossário nomeia apenas uma exceção — Profecia.

Sacrifício com uma zona cheia. A janela de sacrifício aparece quando uma criatura é jogada em uma zona cheia. Antes da escolha, ela tem apenas um botão Cancelar; o botão de confirmação aparece depois da escolha. Cancelar devolve a carta à mão, e nenhuma magia é gasta. Depois do sacrifício, a nova criatura fica no último, o quarto espaço, e as outras são deslocadas (gravações de 12.04.2023 e 07.11.2023). Com duas zonas cheias, escolhe-se primeiro o sacrifício, depois o alvo do Invocar.

Quinto suporte. Com quatro suportes, jogar um quinto abre a mesma janela de sacrifício. O novo suporte ocupou o espaço do sacrificado.

Cancelar Consumir. O Invocar de Ceifadora Dro-m’Athra abriu uma janela para escolher da pilha de descarte. Depois do cancelamento, a criatura permaneceu em jogo como 3/2, a magia foi gasta, e a saúde do jogador não mudou. Uma verificação posterior de outra gravação mostra Cancel na janela de Consumir de um Veterano, onde ele parece ser usado (E113).

Furto e outra pilha. Uma gravação de julho de 2021 mostra uma carta movida pelo Furto da pilha de descarte do oponente perdendo o seu “+2/+2” (4/5 para 2/3), e Ceifadora Dro-m’Athra reagindo a uma criatura que Mannimarco tirou de uma pilha que não é a do próprio jogador, embora o seu texto diga “your discard pile” (E115).

Runas. A saúde do jogador caiu 20 → 14; o jogador comprou uma carta, curou-se até 20 e caiu novamente 20 → 14: na segunda vez não há carta. Isso é coerente com 702.2. Anel de Namira, depois de curar 42, causa dano em instâncias de 1 e para quando a saúde do oponente chega a 0, na 27ª instância. A série de golpes não é interrompida nos limiares de runa. Nos quadros examinados, nenhuma carta com Profecia é jogada a partir de uma runa, portanto as gravações não acrescentam nada a 703. Ver B-941. Gravações de 2019 e 2024 mostram a mesma série depois de Journey to Sovngarde: a cura como um único número a cada vez, depois o dano em instâncias de 1 sem Profecia (E103, E102).

Anel de Magia. O segundo jogador tem três usos. Depois de um uso, o cliente mostra “5/4”: a magia atual está acima da máxima, e a máxima não muda. A ativação em si não está no quadro.

Mulligan. O primeiro jogador tem três cartas. Uma marca pode ser colocada e removida. Todas as cartas marcadas são substituídas em uma única passagem. Uma das cartas substitutas tinha o mesmo nome de uma posta de lado; não é visível se é a mesma cópia.

**Observação quadro a quadro · limites indicados**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [H65 · hand](../en/TESL_Solo_2023.html) · [H64 · sacrifice and runes](../en/TESL_Solo_2023.html) · [H63 · Consume and Ring of Namira](../en/TESL_Solo_2023.html) · [H66 · ring and mulligan](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E115 · YouTube](https://www.youtube.com/watch?v=gWcpflipHCk&t=204s) · [E103 · YouTube](https://www.youtube.com/watch?v=lSZlt42qsnQ&t=215s) · [E102 · YouTube](https://www.youtube.com/watch?v=dSl1Ud-KD34&t=3790s) · [E113 · YouTube](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

### 632 · D11 e S10 em gravações, e as gravações de 2023 vistas até o fim

Duas gravações do quebra-cabeça D11 e uma de S10 foram vistas quadro a quadro em um navegador, sem download. Todas as três são do cliente original; o número da compilação não é visível em nenhuma delas, e a data é a data de publicação. As duas gravações de Solo_mag de 2023 que tinham sido vistas apenas em parte foram vistas até o fim.

D11, o Caranguejo devolvido. Na gravação publicada em 06.04.2018, Insurreição de Ulfric é jogada com duas cópias do Caranguejo Quebra-Perna em jogo. O primeiro pedido da Guia Forsworn devolve um Caranguejo à mão, o segundo devolve Sol-na-Sombra. Depois vêm os pedidos da Sol-na-Sombra devolvida: a seta vem da sua carta, mostrada fora das zonas, e seguem-se as buscas no deck. A saúde do oponente permanece 11 durante todos os pedidos. Depois da última busca, há dois golpes de 1: o primeiro sem um clarão em nenhuma criatura em jogo, o segundo após um clarão no Caranguejo restante. A magia não muda entre a Insurreição e os golpes, portanto nenhuma carta foi jogada. Inferência: o Invocar do Caranguejo que tinha saído do jogo foi executado, e ambos os Caranguejos causaram seu dano depois de todos os pedidos, não antes do Invocar da Guia. Este é o cliente anterior à 2.0. No cliente 2.0 é diferente. Ver B-936.

D11, a ordem. Na gravação publicada em 05.06.2018, os pedidos da Guia devolvem ambas as cópias de Sol-na-Sombra, e ambos os Caranguejos permanecem em jogo. A ordem é a mesma: os dois pedidos da Guia, os pedidos e buscas das duas Sol-na-Sombra devolvidas, e só então os dois Caranguejos, cada um com um clarão na carta e um golpe de 1. O dano dos Caranguejos vem cerca de 4 s depois da última busca, quando o botão de fim do turno já está aceso e o jogador está mirando a próxima ação. A ordem não segue a posição na zona: a Sol-na-Sombra na zona esquerda estava antes das Guia Forsworn, e os Caranguejos estavam antes da Sol-na-Sombra na zona direita. O que define a ordem não é visível. Em ambas as gravações, a saúde do oponente é mostrada como 14 no início e passa a 13 alguns segundos depois; na gravação de junho, nenhuma carta é jogada antes disso. A wiki dá 13.

S10. Na gravação publicada em 15.04.2022, o Encrenqueiro é jogado com uma criatura 2/4 na outra zona. O rótulo “Guarda” aparece no Encrenqueiro em 00:34,0, e o pedido “Batalha contra uma criatura.” em 00:36,0. Na Batalha com o Vigia da Fortaleza 5/4, seu poder é mostrado como 4, ele recebe 5 de dano e fica como 4/1. A gravação concorda com 605.2b, desde que a criatura 2/4 seja a Artesã do Império do Leste. O texto da criatura 2/4 não foi lido; que se trata da Artesã do Império do Leste é tirado da descrição do quebra-cabeça. O Aliado Robusto não está no vídeo, portanto B-937 continua em aberto.

Uma mão de 100 cartas. Na gravação de 13.11.2023, a dica na tela com a mão do oponente foi aberta entre os ciclos do oponente (um efeito repetido de cerca de 9 s com um portal roxo na mão do oponente) e mostrou 84, 92, 97 e 100. Entre as leituras há oito, cinco e três portais roxos na mão do oponente. Um portal acrescenta uma carta. As contagens nas bordas dos intervalos têm precisão de uma unidade. Depois de 100, os ciclos param; se 100 é um limite não é visível.

A gravação de 12.04.2023. A dica na tela em 10:03 pertence ao item “Mapa do Tesouro” (na tela: «Карта сокровищ») anexado a uma criatura. Seu texto menciona Caça ao Tesouro, mas nenhuma criatura com Caça ao Tesouro está em jogo, e cada uma das duas jogadas do item compra uma carta. A gravação não diz nada sobre a própria Caça ao Tesouro. O único Último Suspiro encontrado está na Mensageira de Varanis (na tela: «Посланница Вараниса»): ela morre três vezes em combate, e em cada vez a carta é comprada depois dos números de dano e depois que a explosão começou, inclusive quando a criatura do oponente morre na mesma explosão. Nenhuma carta com Matança é visível, portanto a ordem entre Último Suspiro e Matança não pode ser tirada desta gravação.

**Observação quadro a quadro · limites indicados**　[H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [H70 · hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023](../en/TESL_Solo_2023.html)

## Apêndice B · Questões em aberto e teste de hipóteses

Apêndice de referência. Os números são mantidos para comparação com edições anteriores. Observações, explicações, cálculos e propostas de verificação não são regras por si sós.

### 610 · O que significa a ordem favorável

Os desenvolvedores indicaram uma diretriz: a magia primeiro, depois novos objetos, movimentos, mudanças de estatísticas, e por último destruição e roubo. O código do cliente tem uma escada do mesmo tipo (CC08): toda habilidade acionada carrega um lugar nela, embora o código que usa a escada tenha sido cortado. O lugar de uma carta específica está escrito em dados de cartas que não foram lidos, portanto a diretriz não prevê todos os pares.

> Necessário: Dados de cartas do cliente original, ou uma gravação do par em questão.

**Observação**　[DC11 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1487821700182704288) · [DC12 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1483556755333185646) · [DC24 · Discord](https://discord.com/channels/186207370303504384/1432535406171390014/1515855149610963074) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [E94 · YouTube](https://www.youtube.com/watch?v=zSsh4EHUL44&t=365s) · [E93 · YouTube](https://www.youtube.com/watch?v=76NwYUl24ag&t=826s) · [CC08](TESL_client_code.txt)

### 611 · O Chantre durante o embaralhamento e a substituição

Uma Nova Era com custo 11 embaralha todas as criaturas no deck do jogador. O apresentador do TES MEISTERS relata que o Chantre sai antes do seu efeito e que a Guardiã Ayleid não aparece. Separadamente, uma publicação no Reddit descreve a ausência de uma criatura de custo três depois de Renascimento Negro no próprio Chantre. A cópia apareceu no decorrer da ação. A presença de uma carta com o mesmo nome no final não basta para uma previsão segura. Nenhum dos relatos estabelece o momento exato em que a reação é registrada. Ver B-912.

**Observação**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 612 · Trair e a disponibilidade da própria ação

Segundo o relato de um jogador, se a ação é retirada da pilha de descarte entre a primeira jogada e a repetição, a oferta de um sacrifício pode permanecer enquanto a repetição não acontece. Para Therana, verifique separadamente se as cópias da primeira jogada foram adicionadas e se houve uma segunda jogada. Sem isso, a ausência de novas cópias após o sacrifício pode ser explicada de várias maneiras. X08 contém uma solução completa, mas não está estabelecido que V13 e X08 mostrem um único e mesmo turno. Para a análise dos passos e do ramo alternativo, ver B-925–B-927.

**Em aberto**　[X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 615 · Quando a fonte saiu do jogo

O patch 2.3 permite que um Invocar com alvo seja resolvido depois que a sua fonte saiu. No mesmo patch, Discípula de Namira deixou de dar uma compra quando morre junto com outras criaturas. A ausência de uma compra não prova que um efeito pronto foi cancelado. Uma jogadora de 2016 diz que já então não comprou nada em um caso desses (E405).

> Necessário: Nada para o cliente tardio: desde a 2.11, a Discípula compra no final de cada turno. Para gravações antigas, verifique o texto da carta.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z14 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z15 · 2.11 announcement](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E405 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/213381918882791425)

### 617 · O que uma animação vinda de outra área prova

Na 2.7, foram corrigidas as correntes de Pandemônio Gelado que vinham do retrato do jogador após a morte da fonte. Antes da correção da 2.13, o retorno de Insurreição de Ulfric da pilha de descarte por meio de Ayrenn podia parecer uma compra do deck. Portanto, verifique a mudança no estado do alvo e a nova escolha disponível. O ponto de partida de uma animação não pode ser usado para determinar onde e quando o jogo registrou a habilidade.

**Inferência**　[Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Z08 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 618 · Duas habilidades reivindicam a mesma criatura

Três relatos descrevem pares diferentes de habilidades. Para Umaril e Zumog Phoom, a 1/1 esperada não apareceu. Quando Umaril foi morto pelo Lorde da Garra Noturna, a criatura voltou Silenciada para o seu lado anterior, na outra zona. Quando um Mago Hist de Thorn marcado foi morto pelo Lorde, o autor obteve uma única 1/1. Os três resultados são compatíveis com o primeiro retorno bem-sucedido tornar a carta indisponível para o segundo. Eles não bastam para uma escala geral de prioridade. Para Umaril, o evento é a saída; para Zumog, é a morte; para o Lorde, é a Matança.

**Inferência**　[K05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/drzfys/) · [K06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K13 · Catalogue](https://tesl-decks.com/en/cards/zumog-phoom-vZ) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx)

### 619 · Como distinguir um cancelamento da ausência de um alvo

Registre separadamente a fonte, o objeto afetado e o resultado. Para uma invocação repetida, verifique se a própria carta ainda estava na área exigida. Se outro efeito já a pegou, a ausência de uma segunda criatura é compatível mesmo com ambas as habilidades tendo começado. Em A-817, depois que a fonte saiu, um alvo disponível e a escolha de uma ação permaneceram. Em A-416, a criatura recém-invocada foi atingida por dano em massa. Para o Mestre Renegado no original, é necessário um quadro com um alvo vivo no momento em que a fonte é removida (B-910).

**Inferência**　[K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 811 · O que decorre do 999/999 de Sombroso?

Respondida para o cliente tardio. O código do cliente corta o poder, a saúde máxima e o custo de uma carta em 999, e a saúde de uma criatura ou de um jogador também não pode subir acima de 999; este é um limite do valor armazenado, não da exibição (CC07, versões 2.5.2 e 2.17.0). Um quadro de Sombroso com custo 999 e 999/999 (P05), uma captura de tela de 999/999 (E196) e as palavras de um jogador de longa data (E88) concordam. A saúde de um jogador não tem limite inferior no código. Em dezembro de 2018, antes da 2.5.2, um jogador relatou um poder acima de um bilhão (H88); não há gravação, portanto não se sabe quando o limite surgiu.

> Necessário: Nada para o cliente tardio. Para o cliente anterior à 2.0: um artigo do suporte da Bethesda diz que os números não eram limitados (N10), enquanto uma captura de tela de abril de 2018 mostra 999 (E139).

**Respondida**　[P05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [P06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12vev9w/999999_shadowmere/) · [P01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12mb7hs/brand_new_otk_shadowmere/) · [V38 · YouTube](https://www.youtube.com/watch?v=PSe16z-5q74&t=30s) · [V39 · YouTube](https://www.youtube.com/watch?v=0TBHAIveT7U&t=148s) · [E196 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E139 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/431530740002586627) · [CC07](TESL_client_code.txt) · [N10](https://web.archive.org/web/20200921181720id_/https://help.bethesda.net/app/answers/detail/a_id/35442/~/why-do-i-have-an-issue-in-the-elder-scrolls%3A-legends-where-triple-digits-are)

### 815 · Defesa de Bruma e o custo para o Chantre

Quando um bônus da própria ação altera o custo dela, não se sabe se Chantre de Akatosh considera o custo de antes ou de depois. Um jogador com uma criatura de custo dois no deck recebeu um Pão Doce mais de uma vez; isso discorda de 603.3a para uma ação desse tipo. Não há captura de tela.

> Necessário: Uma gravação com criaturas conhecidas de custo 0 e 2 no deck, um espaço livre e o custo visível no momento da jogada.

**Em aberto**　[A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y16 · Catalogue](https://tesl-decks.com/en/cards/defense-of-bruma-yj) · [Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [H90 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bdhfdf/)

### 901 · Housecarl e Profecia

Não se sabe se, no cliente antigo, Housecarl do Ulfric comprava antes da resposta de Profecia. Um pedido de dezembro de 2017 sugere que esse jogador viu a compra primeiro (H91). Isso é indireto.

> Necessário: Uma gravação histórica com a mão do atacante, Housecarl, uma runa destruída e uma resposta real de Profecia.

**Em aberto**　[V10 · YouTube](https://www.youtube.com/watch?v=51P1XFwXCb8&t=1380s) · [D05 · various](https://legends-decks.com/archives/29038) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H91 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/7jdmgj/)

### 902 · Veterano e Profecia

A wiki de referência exige que a criatura sobreviva. Jogadores descrevem Veterano sendo interrompido por meio de Profecia (X05, A-411). Isso mostra que a criatura deve sobreviver à resposta, não quando a habilidade é acionada.

> Necessário: Um quadro em que o efeito de sobrevivência mude o resultado da resposta, por exemplo ao elevar a saúde acima do dano.

**Em aberto**　[U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 903 · Ações antigas

Antes da 2.11, a Feiticeira de Lilandril causava 2 de dano por ação; depois, 1. Para a datação, as estatísticas visíveis, o texto e o número do cliente têm mais peso. Em V07, a fonte do dano que destruiu a runa não é determinada. Em A09, o Cerco repetido continua sem esclarecimento.

**Em aberto**　[A08 · 2.11](https://legends-decks.com/archives/29695) · [V07 · YouTube](https://www.youtube.com/watch?v=n0znEUAVKQI&t=263s) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 904 · Áreas e estados-limite

Respondida: uma criatura roubada que é devolvida à mão vai para a mão do seu controlador atual. O código do cliente a envia para lá (CC10), um artigo do beta diz o mesmo sobre a mão e a pilha de descarte (N13), e jogadores de 2017 e 2019 concordam (E63). O glossário do cliente diz “its owner’s hand” (N19); no código, o dono é o controlador atual. Esta é agora a regra 404.1a. Para um deck vazio, ver A-507 e A-511; para dano fatal aos dois jogadores, B-911.

> Necessário: Nada para esta questão. A ordem de várias respostas a um único golpe faz parte de B-941.

**Respondida**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [CC10](TESL_client_code.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/)

### 905 · O que refutaria uma decisão específica?

Para A-806, bastaria uma gravação da versão original depois da 2.10, em que um Silêncio bem-sucedido pela mesma runa ainda deixasse em vigor o dano adicional da própria Saqueadora Incansável. Para A-802, o que importa é um quadro antes e depois da troca sem outros bônus. Em ambos os casos, guarde o link, o tempo, os sinais da versão e as alternativas. A ordem dos clarões sem uma mudança no estado do jogo é mais fraca.

**Nota de método**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 906 · Como contar a saúde perdida?

Respondida para o cliente tardio. Quando um bônus de saúde máxima é perdido, a saúde atual só é reduzida até o novo máximo; se já estiver abaixo, não muda. O código do cliente faz isso para Silêncio e para qualquer outra perda de um bônus (CC06, versões 2.5.2 e 2.17.0). Os exemplos de jogadores de 2017, 2019 e 2024 dão os mesmos resultados (E64, E170, E249). A regra é a 704.5c. Uma Maldição reduz o máximo, portanto o mesmo limite se aplica.

> Necessário: Nada. Uma gravação com todos os valores antes e depois ainda seria bem-vinda.

**Respondida**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [F01 · Article](https://legends-decks.com/archives/1310) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [E249 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E170 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [CC06](TESL_client_code.txt)

### 907 · Que momento observamos no antigo loop?

Em discussões sobre um clipe em 2 de maio de 2019, jogadores descreveram Bênção de Leafwater estando novamente disponível na pilha de descarte no momento da cura de Ayrenn. Isso basta para explicar o ciclo. O momento interno em que When é registrado e a possibilidade de jogar uma Profecia específica não podem ser estabelecidos a partir desses comentários. Em 12 de outubro de 2026, Solo_mag publicou um vídeo sobre o loop em Reborn e citou Beta 1.2.1. Em novembro, ele se referiu a essa publicação e à mudança no original. O arquivo contém um link para o YouTube, mas a gravação não foi verificada. Em 1 de dezembro, o link apareceu no Discord. Em 6 de dezembro, uma mudança na compra com a mão cheia foi anunciada em Reborn (DC13, DC23). Para uma prova em vídeo, são necessárias uma mão visível, a pilha de descarte e uma Profecia de fato em um mesmo trecho de gravação.

**Em aberto**　[L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk1f2x/) · [L08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1x49ded/bug_otk_leafwater_blessing/) · [L09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1y69nlo/game_exploit_with_fix_suggestion_leafwater/) · [L05 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-1)

### 908 · O que exatamente é limitado?

Respondida para o cliente tardio. O poder, a saúde e o custo de uma carta param em 999 (ver B-811). A magia de um jogador não tem limite superior no código além do tamanho do número, um inteiro de 32 bits com sinal (CC07); o quadro com 10,199,292 de magia é compatível (P02). A legenda sobre 103 bilhões não cabe em um número desse tipo e não é confirmada pelo quadro. Outros valores de uma carta, como a Reunião do Capitão de Balmora (P10), não são cortados em 999.

> Necessário: Os usos da Oficina de Yagrum (P08) não foram consultados no código. O que acontece quando o número estoura foi descrito apenas por um jogador em 2018 (H88).

**Respondida**　[P02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12nm8zy/maximum_magika_maximum_power/) · [P08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17po5rh/workshops_cringe_but/) · [P10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1eb2fav/new_otk_clan_stupid_record/) · [H88 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/a5n6n9/) · [CC07](TESL_client_code.txt)

### 909 · Reborn · O teste de Solo_mag com o Mestre Renegado e Expulsar

Em 23 de dezembro de 2026, Solo_mag confirmou que ele mesmo gravou DC19 em Reborn. O episódio é excluído das provas sobre o original. Relâmpago muda as estatísticas do alvo de 3/5 para 3/1. A saúde do oponente cai de 26 para 22. Expulsar é jogado por meio de Profecia. No segundo 13, o Mestre Renegado já está na mão, o alvo ainda está em jogo. No segundo 15, o alvo desapareceu, e o oponente está com 18. Duas vezes 4 é coerente com o Encrenqueiro, que redireciona o dano que recebe para o seu controlador. O resultado se relaciona apenas com a compilação de Reborn mostrada. O seu número é desconhecido. Não se pode determinar quando o servidor calculou o segundo dano. A destruição por meio de Javelin de DC07 continua sendo uma questão separada.

**Somente Reborn**　[DC19 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455611165399846954) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC20 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1476310733179588679) · [DC21 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1487865895358566550)

### 910 · Que material resolveria a disputa sobre o Mestre Renegado?

Procure uma gravação datada do original com Relâmpago em um Encrenqueiro 3/5, com 26 de saúde, a runa em 25 intacta e um alvo vivo após a primeira instância de dano. A variante com Expulsar testa o retorno, Javelin testa a morte, Silêncio testa a perda de texto. Com o alvo em 3/1 e o seu controlador com 22, o segundo dano ser mantido significa a morte do Encrenqueiro e 18 de saúde; o cancelamento deixa 3/1 e 22. Exclua Barreira, prevenção e outras fontes de dano. Quando ambos os modelos permitem o mesmo resultado, a partida não estabelece como a fila é construída.

**Em aberto**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC22 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456345004229263552) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479)

### 911 · Ambos os jogadores recebem dano fatal

Os dois jogadores com 0 ou menos por um mesmo efeito. Para o cliente 2.10–2.11, dois testes gravados resolvem a questão: perde quem tiver a saúde final mais baixa e, com saúde igual, venceu o jogador que causou isso no próprio turno (104.6a). Os relatos de jogadores desde 2016 concordam em sua maioria (E376, E278, E188). Três pontos estão em aberto. Primeiro, saúde igual no turno do oponente do iniciador: um relato diz que venceu o jogador de quem era o turno (E189). Segundo, o cliente anterior à 2.0: os relatos se contradizem (H84, E12, E13, E65, E372). Terceiro, o empate: o cliente tem um texto para ele (E33) e o seu código tem um fim de partida sem vencedor, mas a parte que o chamaria não está no cliente (CC05). B-935 foi unida a este item.

> Necessário: Uma gravação do cliente tardio em que Alit Afligido ou Capa de Fogo atue no turno do oponente com saúde igual; qualquer gravação anterior à 2.0 em que o iniciador tenha menos saúde; qualquer gravação da tela “DRAW”.

**Em aberto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [X09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [X10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/qwuame/) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [H85 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/aev0tz/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E188 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/718511233501888632) · [E189 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1138445605656604753) · [E312 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/330598359012474884) · [E313 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/366232425489104896) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176) · [E411 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/210579091789840406) · [CC05](TESL_client_code.txt)

### 912 · O que prova um tabuleiro vazio depois de Uma Nova Era?

Um tabuleiro vazio é compatível com nenhuma invocação e com uma invocação antes do embaralhamento. Para distingui-las, você precisa do histórico de invocações, de um espaço disponível, de um custo real de 11 e de um alvo confirmado de custo 11 no deck antes da ação. Se a única Guardiã Ayleid está em jogo, uma busca antecipada não a encontrará. Verifique também se um Pão Doce aparece, mesmo que brevemente (A-1004). Para Umaril, a condição é a própria saída do jogo. O seu retorno Silenciado durante a mesma ação testa um evento diferente. A ação dada por Faculdade de Winterhold no 11º uso é uma seleção separada de um conjunto diferente.

**Nota de método**　[V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/)

### 913 · O que verificar em uma gravação do Depredador de Haafingar?

Na discussão de um vídeo de Justin Larson, por volta de 28:00, afirma-se que, com 18 de saúde, um ataque ultrapassou o limiar de 15, que a Luz da Alvorada recebida destruiu o Templário Incansável, e que a cura devolveu o oponente a 18. Depois, outro golpe teria supostamente ativado o mesmo limiar outra vez. O que é necessário: o número de runas, ambas as compras, o ícone da zona e a fonte de cada item. Esta é a antiga Arena do Caos, e a compilação é desconhecida. O link leva a um relato de segunda mão.

**Em aberto**　[Y33 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ohe705/) · [Y32 · Original](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-july-monthly-card)

### 914 · Que resultado distinguiria um efeito cancelado de uma cadeia quebrada?

Com 26 de saúde, um golpe de 1 deixa 25. Se uma de cinco cópias da Saqueadora Incansável foi removida por uma Profecia, cinco pontos adicionais levariam a saúde a 20, e quatro deixariam 21. Com 24 logo depois do golpe, com a runa em 25 já destruída, ambos os resultados destroem a próxima runa. Para verificar pelo vídeo, conte a saúde antes da próxima resposta e descarte cura, outro dano e prevenção. Para um Silêncio de uma runa depois da 2.10, aplica-se A-504. Javelin e Expulsar precisam de observações próprias.

**Inferência**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y34 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/k7b1cw/) · [V14 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=512s) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/)

### 915 · O que sobreviveu ao retorno de Sol-na-Sombra?

A hipótese “restou apenas a animação” não explica a livre escolha de uma ação e a queima exatamente da carta escolhida. No entanto, tanto um Invocar separado retido quanto uma lista de efeitos salva quando a Insurreição foi jogada dão esse resultado. O clipe começa depois do retorno. Um comentário durante a partida confirma a reconstrução, mas não substitui um quadro do Desfaz Invocação. O registro em 00:26 mostra Therana e Insurreição, ao passo que o alvo atual é a Guia. A reverificação da 0.19 explica a discrepância: o registro mostra a jogada normal anterior de Sol-na-Sombra. Durante a cadeia atual, ele não muda, e é reescrito por completo em 01:13,5. Que a cadeia é registrada só quando termina é uma inferência. Ver A-630. Em 01:13, o pedido de Desfaz Invocação é cancelado. Não há teste repetido aqui. Para verificar a ordem, é necessário um trecho anterior dessa partida. Para a disputa When/After, é necessário um episódio diferente (B-910). Um link para um anexo específico do Discord não foi estabelecido.

**Em aberto**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [Z04 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456316172764057771) · [Z05 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467122602660331574) · [Z06 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467131414138061044) · [Z18 · October 2020 reward](https://bethesda.net/en-US/news/the-elder-scrolls-legends-october-2020-monthly-reward-card) · [Z19 · OBS release date](https://obsproject.com/blog/obs-studio-27-released)

### 916 · A Guardiã dos Sussurros e um retorno Silenciado

Resolvido para o cliente tardio por uma gravação (V26, publicada em 13.09.2022). A Guardiã dos Sussurros está em jogo, e o seu texto “Other friendly creatures are immune to Silence” está legível. Umaril é destruído na zona direita e volta na esquerda com o texto completo, Guarda e nenhuma marca de Silêncio. Depois de uma segunda destruição, ele volta na zona direita, novamente sem Silêncio. Em seguida, a própria Guardiã é Silenciada. Na terceira vez, Umaril aparece com Guarda, e cerca de 0,6 s depois o Silêncio é aplicado a ele. Portanto, a proteção se estende ao Umaril devolvido, e o Silêncio é um passo separado depois da entrada. A regra é a 704.5b.

Limites. Em 10 de outubro de 2019, um jogador relatou o contrário (K04), sem gravação; o apresentador do TES MEISTERS descreveu a proteção em 1 de dezembro de 2019 (V35). Não se sabe se o comportamento mudou entre essas datas ou se o relato descreve uma posição diferente. O patch 2.15 corrige Transformar e não menciona a Guardiã. Uma verificação dos quadros desse episódio mostra uma 6/3 voltando para a outra zona pelo menos quatro vezes sem Silêncio, e um efeito semelhante a Silêncio somente depois que uma criatura vizinha morre; os nomes das cartas são dados apenas pela legenda (E133).

**Observação**　[K04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/) · [V26 · YouTube](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K14 · Catalogue](https://tesl-decks.com/en/cards/keeper-of-whispers-jl) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V35 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s) · [E133 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s)

### 917 · O Paladino ganhará Drenar antes da Batalha?

Ganhar Drenar depois de Silêncio é analisado em B-922. Para determinar o momento da cura em uma partida arquivada, procure a primeira Ação do turno sem Drenar anterior. Esmaga o Fracote lança um Paladino de Auridon 4/4 contra uma 4/5 sem Barreira ou outros efeitos. O oponente ficará com uma 4/1, e o Paladino morrerá. Com um Drenar antecipado e cura normal no seu próprio turno, o jogador ganhará 4 de saúde. Cura zero é ambígua sem uma comparação com um combate a que o Paladino sobrevive e com uma morte quando Drenar já estava presente. Mesmo +4 provará que Drenar foi ganho até o momento do golpe, não que a habilidade foi executada depois da morte. Ainda não há um quadro assim.

**Em aberto**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/fyu3e7/) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action)

### 918 · Como verificar o dano da Feiticeira de Lilandril quando ela morre

A Feiticeira de Lilandril causa o seu dano quando morre pela mesma ação? Os relatos se contradizem: sim para o cliente de março de 2018 (H86); não quando Renascimento Negro a sacrifica, tanto no cliente antigo (E318) quanto em dezembro de 2018 (E17). Todos são palavras sem gravação.

> Necessário: Uma gravação posterior à 2.11: Esmaga o Fracote com uma única Feiticeira de Lilandril 5/4 contra uma 4/6, sem outros efeitos, longe de uma runa. A Feiticeira morre; observar se o oponente perde 1 de saúde.

**Em aberto**　[J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E318 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/369625372787998722)

### 919 · Uma runa e dois limiares de poder

Mercado dos Vigaristas (When), Nadador Noturno (After) e Executor de Morthal (When uma runa é destruída) podem reagir a uma mesma carta gratuita. O dano do Mercado vem antes do efeito da ação (602.4c), mas a Profecia pela runa só foi oferecida depois desse efeito (E29). A ordem do Nadador e do Executor em relação à Profecia não está estabelecida.

> Necessário: Uma gravação: um Nadador Noturno 2/2 e um Executor de Morthal 2/4 sob o mesmo jogador, uma Barreira Inferior gratuita, o oponente com 26 e a runa em 25 intacta, e um Nix-Hound saindo dessa runa. Qual dos dois ele Prende mostra qual bônus já estava lá.

**Em aberto**　[J10 · Catalogue](https://tesl-decks.com/en/cards/morthal-executioner-kQ) · [J11 · Catalogue](https://tesl-decks.com/en/cards/nix-hound-lA) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [J16 · Before 1.64](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-lane-effects-and-prophecies) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg)

### 920 · O Mestre Renegado e duas razões para um dano ausente

Por que o Mestre Renegado às vezes não repete o dano: o alvo pode ter morrido primeiro, ou o próprio Mestre pode ter saído. Um relato de erro de 2019 diz que ele nunca repete Tempestade de Fogo (H89), sem dizer quem sobreviveu. Ver também B-910.

> Necessário: Uma gravação com um único alvo como o Encrenqueiro (B-910), ou dano em massa em que se veja que um alvo com 4–6 de saúde perdeu 3 antes de o Mestre sair. Considerar Silêncio e devolução separadamente.

**Em aberto**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [J15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cq1miw/) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [H89 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ajfd2j/)

### 921 · Como ler o dano em vídeos antigos

A ordem do Mercado e da Feiticeira está estabelecida. Antes da 2.11, uma única Feiticeira de Lilandril causava 2 por ação e o Mercado 1, portanto os dois golpes diferem em tamanho. Em uma gravação publicada em abril de 2019, uma Maldição gratuita é jogada com o oponente com 14 de saúde: o Mercado deixa 13, a criatura então recebe −1/−1, e a Feiticeira então deixa 11 (E27). Em uma gravação publicada em maio de 2019, um Debilitate gratuito é jogado com o oponente com 15: o Mercado deixa 14, as criaturas são enfraquecidas e duas morrem, e a Feiticeira então deixa 12 (E28). A regra é a 602.4c. Em uma gravação publicada em setembro de 2019, depois da 2.11, dois Mercados da mesma forma golpeiam antes de Debilitate; a Feiticeira não está em jogo ali (E30).

O lugar da runa continua em aberto. Em E27, a runa em 10 se apaga logo depois do golpe do Mercado, antes que o resultado da Maldição seja visto, e a Feiticeira golpeia mais tarde. Em E29, dois Mercados reduzem a saúde do oponente de 26 para 24 com um Cruel Firebloom gratuito, a runa em 25 permanece acesa até o dano da ação chegar, e só então uma Profecia é oferecida; o oponente joga Shrieking Harpy. A Feiticeira não está em jogo ali. É necessária uma gravação em que o Mercado destrua uma runa com uma Profecia e a Feiticeira esteja em jogo.

O lugar da runa pode ser lido pela saúde. O oponente tem 26 de saúde e uma runa intacta em 25, o Mercado e a Feiticeira estão em jogo, e uma única ação gratuita sem dano próprio é jogada. Se a saúde for 25 na janela de Profecia, a janela se abriu antes do golpe da Feiticeira; se for 23, depois dele. Depois da 2.11, a Feiticeira causa 1, e o segundo número é 24. Em V29, a ordem em que o Mercado e a Feiticeira são listados já muda na introdução. Em V27, V28 e V30, as palavras Tempestade de Gelo e Feiticeira em um mesmo vídeo não estabelecem, por si sós, a presença conjunta no momento necessário.

**Observação**　[V27 · YouTube](https://www.youtube.com/watch?v=R1f7U2MAruE&t=120s) · [V28 · YouTube](https://www.youtube.com/watch?v=9D2AdO0jBfY&t=948s) · [V29 · YouTube](https://www.youtube.com/watch?v=MW1IdvT0RS8&t=33s) · [V30 · YouTube](https://www.youtube.com/watch?v=8hlkEloguF8&t=215s) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [J14 · Catalogue](https://tesl-decks.com/en/cards/lightning-bolt-jH) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 922 · Paladino de Auridon · o que Silêncio distingue

Segundo o depoimento de Solo, no TES MEISTERS o Paladino ganha Drenar depois de Silêncio. O episódio com esse quadro ainda não foi identificado. V31 e V32 contêm conselhos sobre aplicar Silêncio às próprias criaturas; as legendas não contêm confirmação dessa combinação. Se a própria primeira ação do turno aplica Silêncio ao Paladino e um novo Drenar é então visível sem outras fontes, o modelo simples “When concede o bônus antes da ação, uma vez” prevê um resultado errado. Com a concessão do bônus e a aplicação de Silêncio simultâneas, a ordem de A-409 também deixaria a carta sem Drenar. Um registro antecipado com concessão tardia do bônus, ou uma ordem especial para essa carta, é possível. Verifique a presença de Drenar antes e depois, o desaparecimento do texto original e a ausência de uma segunda ação. A questão separada sobre o momento da Batalha permanece em B-917.

**Depoimento de Solo · busca nos quadros**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [T02 · Patch archive](https://legends-decks.com/archives/30854) · [V31 · YouTube](https://www.youtube.com/watch?v=30TjfGUsYl4&t=22s) · [V32 · YouTube](https://www.youtube.com/watch?v=-z-8Ye7s8hI&t=85s)

### 923 · Chef da Mão Sangrenta · Silêncio duplo

No TES MEISTERS nº 12, em 01:37, o apresentador cita TESLA175 a partir dos comentários do nº 11. Primeiro o Silêncio remove um bônus de uma criatura, depois afeta o Chef. Segundo o relato, o Chef mantém o bônus que ganhou. Este é um único depoimento. A carta Silenciar se encaixa pelo seu texto; ela precisa ser identificada no quadro. Se a criatura inimiga perde um bônus +3/+0, então, para um Chef originalmente 2/2 sem outros efeitos, dois totais podem ser distinguidos. Com um bônus imediato e sua remoção subsequente, permanecerá 2/2. Com o bônus aplicado depois do Silêncio, o resultado será 5/2. O segundo resultado também admite o processamento conjunto de ambos os alvos, com o bônus concedido depois. A escolha dos alvos não data por si só a aplicação dos efeitos. Diferentemente do Paladino, a condição When aqui surge quando as estatísticas mudam dentro da ação. A expiração do bônus de outra carta também poderia ter produzido o aumento, portanto é necessário um quadro antes do final do turno. Verificações dos quadros de gravações de 2019–2021 mostram um único efeito −1/−1 dando ao Chef tanto +1 de poder quanto +1 de saúde (E108, E107). No próprio vídeo V11, em 02:04, uma ação de dois alvos deixa uma 14/10 inimiga em 1/1 com Silêncio, e a 2/2 do jogador, chamada de Chef pela legenda, termina em 15/11 (E109): o ganho é mantido, embora não se possa ler se o Chef foi Silenciado.

**Fala e comentários · cálculo de exemplo**　[V33 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=97s) · [V34 · YouTube](https://www.youtube.com/watch?v=a9UGY1eV37s&t=0s) · [TM01 · Catalogue](https://tesl-decks.com/en/cards/bloody-hand-chef-yl) · [TM02 · Catalogue](https://tesl-decks.com/en/cards/mute-yq) · [TM03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [T04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dx25h6/) · [E108 · YouTube](https://www.youtube.com/watch?v=1ohO2h8sc_c&t=813s) · [E107 · YouTube](https://www.youtube.com/watch?v=tI9e5hpg2Uw&t=213s) · [E109 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=124s)

### 924 · Duas cópias de Umaril · quando o sacrifício para Trair está disponível

No episódio de 13 de outubro de 2020, o apresentador descreve um Umaril de cada lado. Depois de Uma Nova Era, ambos acabam com o jogador que a jogou. O apresentador fala em sacrificar um deles para uma ação repetida por meio de Torre de Cogumelo. Esta é uma descrição anterior a X05. Se o menu de Trair permite escolher exatamente o Umaril devolvido, ele já está disponível na escolha do sacrifício, antes que a repetição seja executada. Para verificar, procure espaços vazios nas zonas, ambas as cartas antes da ação, o destaque dos sacrifícios permitidos e o desaparecimento da carta escolhida. A identidade das instâncias e a presença de cópias no deck não podem ser estabelecidas a partir da fala. Para o Chantre, a condição está ligada à jogada de uma ação; para Umaril, à saída do jogo. Uma comparação de V11 e V37 não estabelece uma prioridade geral de When sobre After. Uma verificação dos quadros do episódio mostra que, depois de Uma Nova Era, dois Umaril 6/3 com Silêncio aparecem na zona direita do jogador que a jogou; o pedido de Trair vem somente depois que ambos voltaram, um Umaril devolvido é elegível, e depois da cópia de Trair nenhum dos dois volta (E92). Não se pode dizer qual dos dois era o do oponente.

Sobre os itens das criaturas tomadas por Uma Nova Era, um jogador escreveu em dezembro de 2024 que eles vão para a pilha de descarte do jogador que as tomou, não do dono anterior (E210). A sua captura de tela mostra uma pilha de descarte com itens, mas não de quem ela é, nem Uma Nova Era, nem o roubo, portanto a afirmação se apoia somente nas palavras dele.

**Observação quadro a quadro · limites indicados**　[V37 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=60s) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [E92 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=84s) · [E210 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1323781456668917840)

### 925 · Trair e Therana · duas habilidades After na primeira jogada

No anúncio da Bethesda, a condição de Trair começa com After you play this action. Therana tem After you play an action. Para uma ação sob Torre de Cogumelo, ambas as condições se referem a uma mesma jogada. Se o jogador sacrifica Therana, a palavra After sozinha não basta para prever se três cópias vão para o deck. O patch 2.6 dá um ponto de referência separado. Depois que a única criatura aliada é transformada por meio de Reparo de Baslizar, o resultado pode ser sacrificado para transformar um inimigo. Assim, para essa decisão, o que importa é a posição após o primeiro efeito. O patch não define a ordem entre duas habilidades After. No clipe V25, Therana não é sacrificada, mas a ordem é visível: três cópias de Insurreição de Ulfric vão para o deck depois do efeito da ação e antes do pedido de Trair, e depois do efeito da cópia de Trair, Therana é acionada mais uma vez. Ver A-630. Uma gravação de agosto de 2024, o vídeo V13 verificado quadro a quadro, mostra cópias de uma ação jogada enquanto uma criatura 5/10, tida como Therana, está em jogo, e nenhuma depois que essa criatura é sacrificada para Trair e a ação é repetida (E106). O nome da criatura e o contador do deck não são visíveis, e os quadros não excluem que a repetição de Trair não seja uma jogada para ela. Uma gravação de dezembro de 2024 mostra que o Speaker Terenus, criado por Reparo de Baslizar, não dá nenhuma ação por essa jogada e dá uma depois da repetição de Trair (E91).

**Regra oficial e seus limites**　[BT01 · Houses of Morrowind announcement](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Houses of Morrowind release](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [V25 · Video](../en/TESL_Sun_in_Shadow.html) · [E106 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [E91 · YouTube](https://www.youtube.com/watch?v=PRsZX6i7Ytc&t=2306s)

### 926 · Torre de Cogumelo · uma verificação por dano fatal exato

Na solução escrita X08, o oponente tem 21 de saúde. Therana ataca por 3 no passo 12. O Artesão começa com 1 de poder. Ele recebe quatro bônus diretos da Bênção de Leafwater nos passos 1, 6, 7 e 15. Dos 16 passos, excluímos a criatura do passo 3 e os dois ataques dos passos 12 e 16. Isso deixa 13 jogadas de ações. Oito jogadas sem repetições dão ao Artesão oito bônus. Mais cinco vêm das repetições nos passos 5, 7, 9, 11 e 14. Obtemos 1 + 4 + 8 + 5 = 18 de poder. Junto com o ataque de Therana, isso chega a exatamente 21. Se os efeitos das cartas são repetidos, mantendo os quatro bônus diretos da Bênção de Leafwater, mas removendo as reações do Artesão às repetições, saem apenas 16 de dano. Este é um cálculo a partir do percurso publicado, com estatísticas normais e sem outros bônus. Em uma gravação, são necessários 18 de poder antes do golpe e a confirmação do percurso.

**Reconstrução a partir de uma solução**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [BT08 · Catalogue](https://legends-decks.com/archives/30286) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s)

### 927 · O que medir quando Therana é sacrificada

Em X08, Therana é sacrificada a Força Implacável. Antes do passo 13, esperamos 14 de poder no Artesão; depois da Força Implacável repetida, 16; depois da última Bênção de Leafwater, 18. Para a própria Therana, compare o tamanho do deck imediatamente antes do passo 13, na janela de sacrifício, e depois do passo 14, antes da Bênção de Leafwater. Se não houver outros movimentos, um aumento de 3 antes da escolha provará que as cópias já estão no deck. Se o tamanho do deck não é visível entre as jogadas, um aumento final de 3 não determinará o momento do registro. Um aumento zero com dois Gritos contados descartará a ausência de uma repetição como a única causa. Para o turno completo, considere separadamente a compra de Mentor e os retornos da Bênção de Leafwater da pilha de descarte. DC08 mostra Therana fortalecida até 4/9 e um bônus em outra criatura depois que ela sai. Na linha escrita, o sacrifício é acompanhado de um Grito sem tal bônus. As evidências dessas fontes não devem ser emendadas em uma única sequência. Em V25, ambos os embaralhamentos de Therana são visíveis pela animação, mas o tamanho do deck depois de 00:30 não é mostrado, portanto o aumento não foi medido.

**Critérios para verificar uma gravação**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT06 · Catalogue](https://tesl-decks.com/en/cards/greybeard-mentor-hC) · [BT07 · Catalogue](https://tesl-decks.com/en/cards/dragon-aspect-eJ) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 1003 · Que Atronachs saíram ao acaso

Para a Maga de High Rock (para a mão) e Retiro dos Magos (para o jogo), jogadores em 2019 listaram Atronach de Fogo, Atronach de Gelo e Atronach de Tempestade. Para cada efeito, esta é uma lista de trabalho. Um único caso confirmado de Atronach de Carne, Atronach de Lava ou outro Atronach sendo concedido refutaria a completude do trio correspondente para aquela versão. Ainda não há uma tabela oficial exaustiva nem dados sobre se as chances são iguais.

**Observação**　[Y03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/c2jiej/) · [Y05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dep72w/) · [Y06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e3ok46/) · [Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y09 · Catalogue](https://tesl-decks.com/en/cards/mages-guild-retreat-kd) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types)

### 1006 · Verificando a direção

Um jogador relatou que Chamar Dragão invocou Paarthurnax. A questão inversa continua em aberto. Para confirmar que o próprio Paarthurnax concede Chamar Dragão, a origem do Grito precisa ser vista. O fato de ele não aparecer em várias partidas distingue mal entre uma proibição e um resultado raro. Da mesma forma, os relatos de Visão do Décimo Olho em vez de Uma Nova Era no décimo primeiro uso de Faculdade de Winterhold dizem respeito apenas a Faculdade. Um relato antigo de 18 de julho de 2019 (V40) dá o resultado de referência antes de Uma Nova Era aparecer. V12 e X07 concordam com ele. As observações não permitem escolher entre uma lista inalterada e uma restrição das cartas disponíveis.

**Observação**　[Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/f1rxo4/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/) · [V40 · YouTube](https://www.youtube.com/watch?v=4gkvrRWJM4o&t=69s)

### 928 · Barreira: o que distingue When e After

É necessária uma gravação em que a reação à destruição de uma Barreira possa mudar o resultado do mesmo evento. O combate normal não serve para isso: segundo 504.2, os participantes causam dano simultaneamente, e a duplicação do poder do Feiticeiro da Ilíaca não afeta o resultado da troca. Um efeito de duas instâncias consecutivas de dano no Campeão de Shornhelm com Barreira é adequado. A primeira instância remove a Barreira, a segunda não é menor que a sua saúde atual e é menor que a sua saúde com o bônus +3. Se o Campeão sobreviveu, o bônus veio entre as instâncias. Verifique a versão do cliente e o texto da carta no quadro. São necessárias gravações de antes da 1.66 e de depois dela. O mesmo resultado é compatível com uma mudança editorial, mas não a comprova. Um resultado diferente mostraria que a palavra mudou o comportamento. Nos quadros vistos das gravações de 2023 de Solo_mag, nenhum episódio assim foi encontrado. O verbete de Barreira no glossário do cliente em 23.04.2023 não nomeia o momento da reação.

O patch 1.63 explica a palavra After nessas cartas como um esclarecimento: “to help clarify the proper timing of breaking a Ward”. A mudança de comportamento no mesmo item diz respeito apenas a Ahnassi. O patch 1.66 devolveu When sem explicação. Isso fala a favor de uma mudança editorial, mas não a prova.

Um relato no Steam de 04.07.2017, quando o texto do Conjurador Breton tinha After, descreve um caso relacionado: o Conjurador ataca o Ashlander Brutal, a Barreira é quebrada, e a habilidade do Ashlander causa 3 de dano e mata o Conjurador antes que o Atronach seja invocado (E18). Se o relato for exato, sob After a reação à Barreira veio depois da habilidade adversária; não há gravação. Para o texto com When, a partir da 1.66, o mesmo par não foi encontrado.

**Em aberto**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E18 · Steam](https://steamcommunity.com/app/364470/discussions/1/1368380934290860184/)

### 929 · A fonte de um After precisa permanecer em jogo?

A fonte de uma habilidade After precisa ainda estar em jogo quando a habilidade é resolvida? Indícios a favor: um desenvolvedor escreveu em outubro de 2019 que Hannibal Traven precisa sobreviver à ação para aprendê-la (N08); relatos sobre a Feiticeira de Lilandril (E17) e o Chantre de Akatosh (E158, E302). Indícios contra: um relato de março de 2018 sobre o Chantre e o Speaker Terenus (H86), antes de o Chantre receber o momento After na 2.4. O desenvolvedor fala de uma única carta, portanto nenhuma regra geral é escrita. O cliente tem um método pelo qual toda habilidade, exceto Último Suspiro, exigiria presença em jogo, mas nada no cliente o chama (CC03).

> Necessário: O cliente original a partir da 2.4: o Chantre em uma zona cheia, a outra zona cheia, uma ação destrói o Chantre, e sabe-se que há no deck uma criatura do mesmo custo. Para a família das runas: uma Profecia que destrua ou devolva a Saqueadora Incansável.

**Em aberto**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [A03 · 1.68.0](https://legends-decks.com/archives/31059) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E158 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/579696991618203649) · [E302 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/510828243885228042) · [N08](https://web.archive.org/web/20191020225130/https://twitter.com/wrapter/status/1185967576712712192)

### 930 · Mestre dos Ladrões e Ataque Rápido na 1.64

A entrada da 1.64 pode ser tomada como um argumento sobre o destino de um efeito depois que a sua fonte saiu. Ela trata de outra coisa. Mestre dos Ladrões permite continuamente às criaturas com Furto um ataque adicional. Ataque Rápido dá a uma criatura um ataque adicional por meio de uma ação. Antes da correção, remover Mestre dos Ladrões por meio de Profecia também privava a criatura do ataque que Ataque Rápido tinha dado. Esta é uma interação de duas permissões de ataque. A entrada não se relaciona com o momento de When e After nem com a regra 603.4.

**Ressalva**　[H14 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 931 · Desistência sob Vivec

Respondida: um jogador sob Vivec que desiste perde. No código do cliente, uma desistência encerra a partida imediatamente; nenhuma proteção contra a derrota é consultada (CC05, versões 2.5.2 e 2.17.0). Uma gravação de 2019 é compatível com isso: uma derrota sob um Vivec Exaltado com 39 de saúde (E32). A causa não é mostrada ali; pelas palavras do autor e pela nota do patch 2.5 (E36), foi provavelmente uma desistência automática. A resposta se apoia no código.

> Necessário: Nada. Não foi encontrada uma gravação de uma desistência escolhida no menu sob Vivec.

**Respondida**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [E32 · YouTube](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E33 · Client text](TESL_client_strings.txt) · [CC05](TESL_client_code.txt)

### 932 · A proteção de Vivec sob dano fatal simultâneo

A regra 104.6 não foi observada para o caso em que ambos os jogadores chegaram a 0 ou menos e Vivec está em vigor para um deles. É necessária uma gravação: Alit Afligido ou Capa de Fogo, ambos os jogadores ao alcance de dano fatal, um deles tem Vivec e uma criatura com o estado Exaltada.

**Em aberto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [PZD08 · D08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

### 933 · Jarl Balgruuf e a ordem do início do turno

Que Jarl Balgruuf vence contra Vivec é dito por jogadores que testaram isso ou perderam assim (H80, H81, E31) e pela wiki de referência; não há gravação (104.4d). Não se sabe o que vem primeiro no início do turno: a verificação de Jarl Balgruuf, a compra de um deck vazio ou o dano do Alit Infectado. Um relato diz que tais efeitos ocorrem um a um e que uma vitória no meio interrompe os demais (E12).

> Necessário: Uma gravação do início de um turno assim.

**Em aberto**　[H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [W02 · Catalogue](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H80 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [H81 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E31 · Steam](https://steamcommunity.com/app/364470/discussions/0/1692669912387551036/)

### 934 · Compra sem runas: uma condição separada ou saúde 0

Dois dos três casos são respondidos pelo código do cliente (CC02); para o primeiro deles há também uma fonte fora dele. Uma compra de um deck vazio sem runas define a saúde como 0 mesmo que o jogador a tenha curado muito acima disso (a descrição de um vídeo de 2017 diz o mesmo, E44). Sob Vivec, saúde positiva se torna 0 e saúde negativa não muda. O terceiro caso está em aberto: se o Coração Mecânico salva o jogador de uma compra assim. Pelo relato de um jogador, ele foi acionado quando The Ultimate Heist levou um jogador sem runas a 0 (E14), mas a instrução do próprio Coração é um dado de carta que não foi lido.

> Necessário: Uma gravação de uma compra de um deck vazio sem runas com o Coração Mecânico em jogo.

**Em aberto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H26 · 2.9](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H78 · YouTube](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [H79 · YouTube](https://www.youtube.com/watch?v=fBi3BqqJ3_4) · [H92 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9tbr8q/) · [E02 · YouTube](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [E14 · Steam](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E44 · YouTube](https://www.youtube.com/watch?v=RDUmDUo3Dig) · [E33 · Client text](TESL_client_strings.txt) · [E362 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/242747571326550017) · [CC02](TESL_client_code.txt)

### 935 · A regra da derrota simultânea mudou entre os clientes?

Unida a B-911: se a regra mudou entre o cliente anterior à 2.0 e o posterior é o segundo ponto em aberto ali, e o empate é o terceiro.

> Necessário: Ver B-911.

**Unida a B-911**　[H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E372 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/290572905836969985) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176)

### 936 · D11: o Caranguejo Quebra-Perna devolvido no cliente a partir da 2.0

Resolvido para o cliente 2.0, outubro de 2018, por uma gravação (E01). Na Insurreição de Ulfric no tabuleiro deste quebra-cabeça, o Caranguejo devolvido à mão não causa dano: apenas o Caranguejo restante golpeia, e a saúde do oponente vai de 12 para 11. A Guia Forsworn devolvida executa, sim, o seu Invocar: a seta de seleção vem da mão. O autor escreve que isso difere do cliente antigo.

Comparação com observações anteriores. As gravações de abril e junho de 2018 são do cliente anterior à 2.0, onde os Caranguejos causam seu dano depois de todos os pedidos, e da gravação de abril infere-se que o Caranguejo devolvido também causa o seu dano (A-632). O relato de outubro de 2018 de que a solução ficou 1 abaixo concorda com E01, embora seu autor não tenha nomeado o passo que falhou. A nota da UESP de 13.06.2022 diz que uma criatura devolvida ainda ativa o seu Invocar a partir da mão, mas o seu exemplo é a Guia Forsworn (H77), e quanto à Guia a gravação concorda.

Limites. O autor chama o comportamento de erro. O patch 2.3 de 01.11.2018 nomeia apenas o Invocar com alvo, e não se sabe se o Caranguejo foi corrigido mais tarde: não foi encontrada nenhuma gravação de 2019 ou posterior. A solução de D11 dá 13 de dano no cliente anterior à 2.0; para versões posteriores isso não está confirmado. O que define a ordem em que a Insurreição executa as habilidades Invocar não é visível; não é a posição na zona.

Sobre a ordem em si há afirmações de jogadores de 2018 e 2019: a Insurreição de Ulfric segue uma ordem fixa embutida nas criaturas, enquanto Conscription as invoca uma após a outra (E138). Ninguém informou a ordem, e não há gravação.

Outras afirmações de 2018, do cliente da Dire Wolf, nomeiam pares de criaturas (E270) e uma prioridade de cada carta com Nix-Ox primeiro, que um jogador aplica também a Conscription (E271). São memória, não um teste.

**Observação**　[H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H77 · Ulfric’s Uprising](https://en.uesp.net/w/index.php?title=Legends:Ulfric%27s_Uprising&oldid=2642138) · [E01 · 20.10.2018](https://www.youtube.com/watch?v=vL63fiSBGEw) · [E270 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/446154361660375041) · [E271 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/481256781373505536) · [E138 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/467338099140067329)

### 937 · O que distingue 605.2 e 605.2b

A Artesã do Império do Leste atua antes do Invocar da criatura invocada (605.2b), mas leva em conta a saúde que o Aliado Robusto recebe do seu próprio Invocar (605.2). Ou um Invocar desse tipo com alvo vem depois de uma simples mudança de estatísticas, ou a correção da 2.14 mudou apenas o que a verificação da Artesã observa. O texto do patch está mais próximo da segunda opção. Relatos anteriores à 2.14 mostram que cartas semelhantes se comportavam de forma diferente (H87), o que fala a favor de uma ordem definida carta por carta.

> Necessário: Uma gravação em que a ordem do bônus da própria criatura e do bônus da Artesã seja visível.

**Em aberto**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H69 · S10, recording](https://www.youtube.com/watch?v=k8si48VnEbk) · [H87 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cx3p2b/) · [E162 · 1.60](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E319 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154) · [E403 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/212057308723675136)

### 938 · O que está ausente das gravações de 2023 de Solo_mag

Dez clipes, quatro gravações curtas e duas transmissões foram vistos. Não encontrados nos quadros vistos: Chantre de Akatosh, Vivec, Paladino de Auridon, Mestre Renegado, Artesã do Império do Leste, Alit Afligido em uma partida, Barreira sob duas instâncias de dano, uma carta com Profecia jogada a partir de uma runa, derrota simultânea de ambos os jogadores, uma compra de um deck vazio, uma criatura com Caça ao Tesouro, uma carta com Matança. A dica na tela em 10:03 da gravação de 12.04.2023, anotada anteriormente como “Caça ao Tesouro”, pertence ao item “Mapa do Tesouro” (na tela: «Карта сокровищ»), cujo texto menciona Caça ao Tesouro (na tela: «Охота за сокровищами»); ver A-632. Essas gravações não encerram as questões B-910, B-922, B-928, B-929, B-936 e B-937. As transmissões não contêm partida alguma. Ver A-629.

Desde a edição 0.21, as gravações de 12.04.2023 e 13.11.2023 foram vistas até o fim. Na primeira, nem toda morte foi verificada em passos de 0,1 segundo: os sacrifícios e parte dos combates foram verificados em seis quadros cada. Uma mão de mais de 100 cartas e uma tentativa de adicionar uma carta a uma mão de 100 não estão nas gravações.

**Nota de método**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H59 · 17.04.2023](../en/TESL_Solo_2023.html) · [H61 · 31.01.2023](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H65 · 07.11 and 13.11.2023](../en/TESL_Solo_2023.html) · [H70 · 13.11.2023, hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023, whole](../en/TESL_Solo_2023.html)

### 939 · Letal se aplica ao dano de um Invocar?

Sim. Em uma gravação publicada em 26.11.2018, o Dragão Incendiário com Letal causa 1 de dano com o seu Invocar a sete criaturas inimigas. Elas ficam com 2 ou 8 de saúde, e todas as sete são então destruídas com o efeito verde de Letal (H73). O artigo da Bethesda sobre esse clipe atribui o resultado a Letal (H72). A regra é a 800.2a.

A gravação foi publicada em novembro de 2018, e o número da compilação não é visível. Para o cliente tardio, duas coisas concordam com ela. O glossário do cliente diz que Letal destrói uma criatura que sofreu dano “through combat or other abilities”. Na gravação de 31.01.2023, o Dragão Incendiário com um Letal concedido causa 1 de dano a quinze criaturas, e todas as quinze morrem, incluindo as que ainda tinham saúde; a causa da morte não é nomeada na tela ali.

**Observação**　[H61 · Wildfire Dragon](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H72 · Bethesda](https://bethesda.net/en-US/news/top-highlights-of-the-month-november-2018) · [H73 · YouTube](https://www.youtube.com/watch?v=gU_7-ZQXaWM)

### 940 · Quando A Mãe Noturna verifica o contador

Resolvido para uma morte única. Em uma gravação publicada em 06.01.2019, o autor diz a contagem em voz alta: 16. Duas criaturas inimigas morrem, depois mais uma, e o suporte não é acionado. Depois morre uma única criatura, e A Mãe Noturna pisca enquanto a animação de morte ainda está em andamento; seguem-se dano, cura e a compra. Por essa contagem, é a vigésima morte. A habilidade não espera o final do turno. A regra é a 604.1b.

Limites. O contador não é mostrado no quadro, e pouco antes da última morte o autor diz um número que é um a menos que a contagem de mortes. Para mortes simultâneas, restam duas leituras que parecem iguais de fora: a condição é cumprida na vigésima morte e o efeito é mostrado depois do lote, ou o contador é verificado depois do lote inteiro. Em ambas as gravações com um lote (H62, H75), o efeito vem depois que todas as criaturas do lote morreram.

**Observação**　[H62 · Night Mother](../en/TESL_Solo_2023.html) · [H74 · single death](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75 · Ice Storm](https://www.youtube.com/watch?v=XH-IGIcR1l8)

### 941 · Compra por runas em uma série de golpes

Uma Profecia de fato interrompe uma cadeia construída sobre After: gravações mostram a Saqueadora Incansável e o Curandeiro de Dawnstar esperando a resposta do oponente e depois continuando (E19, E22, também E20, E21, E105). O código do cliente tem uma fila separada para tais habilidades (CC08); que ela espera por uma Profecia não se vê ali. Duas coisas estão em aberto: o que acontece se a Profecia remove a própria Saqueadora ou o Curandeiro (em uma gravação, a Saqueadora desapareceu depois da janela de Profecia e não causa nenhum ponto de dano, E104), e se uma série de golpes independentes também espera.

> Necessário: Uma gravação em que a Profecia remova a Saqueadora ou o Curandeiro e a remoção seja visível; uma gravação de vários golpes independentes com uma Profecia de uma runa no meio.

**Em aberto**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H63 · Ring of Namira](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H93 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/6o1cse/) · [H94 · YouTube](https://www.youtube.com/watch?v=wx6vyaL4CNw) · [E03 · 08.05.2017](https://www.youtube.com/watch?v=A6n9WDyEwNw) · [E04 · 02.07.2017](https://www.youtube.com/watch?v=RC5la-HVKSE) · [E05 · 09.04.2018](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E06 · 01.10.2018](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [E07 · 22.08.2019](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [E19 · 16.03.2019](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E20 · 17.03.2018](https://www.youtube.com/watch?v=ppmfWCVc7m0) · [E21 · 09.10.2017](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E22 · 21.12.2018](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E23 · Steam](https://steamcommunity.com/app/364470/discussions/0/1470840994980124364/) · [E105 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s) · [E104 · YouTube](https://www.youtube.com/watch?v=nYHVG_v1tbo&t=776s) · [CC08](TESL_client_code.txt)

### 942 · Quais cartas Mãe Fátua criam uma cópia

Com cinco Mães Fátuas em jogo apareceram duas cópias, e então a outra zona ficou cheia (H59). Duas Mães Fátuas dão duas cópias (H82, E09). Isso concorda com uma cópia de cada Mãe Fátua enquanto houver espaço (605.4), mas um limite de duas não está excluído.

> Necessário: O cliente tardio: pelo menos três Mães Fátuas e três espaços livres.

**Em aberto**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H82 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4ymlx6/) · [H83 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4zijt8/) · [H76 · 1.59.2](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E09 · 21.08.2016](https://www.youtube.com/watch?v=hyHNQ2ePSmg) · [E110 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=173s) · [E116 · YouTube](https://www.youtube.com/watch?v=UUu093qxKOE&t=263s) · [E237 · Twitch](https://www.twitch.tv/eolis/clip/ExpensiveStupidHummingbirdSwiftRage)

A estrutura e a numeração são preparadas com base no modelo das Magic Comprehensive Rules de 06.11.2026. Os termos do jogo, as condições de vitória e a ordem dos eventos pertencem a TESL. As regras de MTG não são aplicadas para preencher lacunas. [Formatting model](https://magic.wizards.com/en/rules) · [Atlas](../en/TESL_Puzzles.html) · [Sources](../en/TESL_sources.html)

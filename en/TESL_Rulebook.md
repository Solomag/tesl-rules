# The Elder Scrolls: Legends · Game Rules

Original game · edition 1.1 · unofficial reconstruction. References of the form 104.4d lead to rules. The designations A-105 and B-911 lead to an analysis and an open question. Examples and notes clarify the limits of the rules.

About this edition. English is the master text of the project: every change is made in the English text first, and the Russian edition follows it line for line. Rule numbers, analysis and question numbers and source IDs are the same in both. Appendix references are written with Latin letters here: A-105 is «А-105» and B-911 is «Б-911» of the Russian text. Dates are written day.month.year. Card names and keywords follow the English client. The index of terms is sorted alphabetically, so its order differs from the Russian index.

After each rule one line says how well it is supported. Proven: the publisher, a developer or the client’s own text states it, or it is seen in a recording of the original client, or it is read in the client code and at least one independent source agrees. Inferred: it follows from indirect evidence, from the reference wiki or players’ words alone, or it is an editorial definition. Unknown: nobody has established it. The status concerns the main statement; a weaker part is named in the line. The identifiers link to the sources themselves; the register describes each of them.

The notes with quotations and doubts are in a separate document, [Evidence](TESL_Evidence.html). Everything that is not settled is in one list, [Open questions](TESL_Open_questions.html).

## Contents

1. Basic concepts
2. Cards and characteristics
3. Card types
4. Zones and lanes
5. Turn and combat
6. Playing, abilities and effects
7. Game actions and states
8. Keywords and mechanics

## 1. Basic concepts

### 100. Scope

**100.1** The rulebook describes a two-player game of the original The Elder Scrolls: Legends in the late edition of the rules, including update 2.16.

> **Inferred.** Editorial statement of the scope of the rulebook. No source states it.

**100.2** If a mode sets special lanes, starting values, deck composition or the goal of the game, the stated conditions apply to that mode.

> **Inferred.** Editorial general principle about game modes. No source states it in this form.

**100.2a** The puzzle condition “win this turn” limits the time for achieving victory. A normal game has no such limit.

> **Proven.** An official article says a puzzle may require winning within a single turn. The remark about a normal game is editorial.　[E401](https://web.archive.org/web/20201109041235/https://legends.bethesda.net/en/article/5QNbW0yNPyy0ue0wyK4Oe8/introducing-puzzle-sets)

### 101. Application of the rules

**101.1** If an instruction of a card changes a general rule, the change applies within the limits stated on the card.

> **Inferred.** Editorial general principle that card text changes general rules. No source states it.

**101.1a** Permission to perform an action outside its normal time changes only the time of its performance. Other requirements remain, except those that the effect also changes.

> **Inferred.** Editorial generalisation, illustrated by Prophecy. No source states it as a general rule.

> **Example.** Prophecy allows the card drawn for a rune to be played immediately and for free. The restrictions on choosing a target remain. See 703.2.

**101.2** When an ability is checked, all the conditions of its text are taken into account, including the player, the source of the event, the zone and the stated turn.

> **Inferred.** Editorial principle of reading card text. No source states it as a general rule.

**101.2a** If an ability specifies a particular way of performing an action, achieving the same result in another way does not by itself meet the condition.

> **Inferred.** Generalised from a few cases: the reference wiki on Expertise and an official distinction between Play and Summon for quests.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Example.** If playing an item is required, equipping through a creature’s ability does not count. See 601.3.

**101.3** If several effects apply to one event, the game determines their order. For known combinations the clarifications in 604 and 605 apply.

> **Proven.** Official patch notes speak of the sort order and priority of effects that the game sets. The client code has a comparison for this order; its use is not seen.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [CC08](TESL_client_code.txt)

### 102. Players and control

**102.1** Each player has one opponent. The player whose turn it is counts as the active player.

> **Inferred.** Editorial definition of opponent and active player. No register row states it.

**102.2** The controller of a card in play is the player on whose side it is. The words “you” and “your” in an ability in play refer to its controller.

> **Inferred.** Editorial definition of controller. The client code only shows that return to hand follows the current controller.　[CC10](TESL_client_code.txt)

**102.2a** Friendly creatures are under the control of the stated player. Enemy creatures are under the control of that player’s opponent.

> **Inferred.** Editorial definition of friendly and enemy creatures. No register row states it.

**102.2b** When control changes, subsequent checks of which side a card belongs to are made according to the new control. See 404 and 502.3.

> **Inferred.** Generalised from single cases: a stolen Vivec stops protecting its former side in a recording, and the code returns a card to its current controller.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [CC10](TESL_client_code.txt)

### 103. Game setup

**103.1** In a normal game each player starts with 30 health, five runes and three cards in hand.

> **Proven.** Recordings show 30 health and three starting cards. The part about five runes rests on the reference wiki.　[E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s) · [H66](TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**103.1a** The client tells each player who goes first: “YOU GO FIRST” or “YOU GO SECOND”. In a recording the message is on screen while the starting hand is being replaced (H66). How the first player is chosen is not stated in the register rows at hand.

> **Proven.** Both messages are in the client text, and recordings show them during the replacement.　[H66](TESL_Solo_2023.html) · [E33](TESL_client_strings.txt) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s)

**103.2** Before the first turn each player may once choose any number of starting cards to replace. Keeping the whole hand is allowed.

> **Proven.** Recordings and client text show the replacement of chosen cards and the Keep Hand button.　[H66](TESL_Solo_2023.html) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s) · [E33](TESL_client_strings.txt)

**103.2a** The replacement of the starting hand is limited in time: the client shows “Time remaining”. Since version 2.6 this timer is turned off in Challenge Matches. See 107.2.

> **Proven.** The timer text is in the client file, and the change in 2.6 is a patch note. Timer lengths are not given.　[E33](TESL_client_strings.txt) · [E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538)

**103.2b** Since version 2.2.1, a card set aside in the replacement cannot be drawn back in the same replacement. Another copy of that card which was in the deck can be drawn.

> **Proven.** Stated by the 2.2.1 patch note. Contradicted by a player's memory: E239.　[E48](https://en.uesp.net/wiki/Legends:Patch/2.2.1) · [E350](https://discord.com/channels/186207370303504384/186207370303504384/226109422676475905) · [E239](https://discord.com/channels/186207370303504384/186207370303504384/525753460885553164) · [E72](https://discord.com/channels/186207370303504384/620315959730765846/632626131484278816)

**103.3** The second player receives Ring of Magicka with three charges. See 106.3.

> **Proven.** An official article gives the second player a ring with three charges, and recordings show it.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [H66](TESL_Solo_2023.html) · [E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s)

**103.4** Each player performs the normal draw on their first turn as well. See 500.

> **Proven.** The developers state that each player draws a card on turn one.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

### 104. End of the game

**104.1** In a two-player game, the victory of one of the players ends the game. The grounds for victory may be the opponent’s defeat or an effect that directly awards the win.

> **Proven.** Recordings show the game ending with a victory. Direct wins come from card texts quoted by the reference wiki.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.1a** If a player concedes, the game ends with the opponent’s victory regardless of the conceding player’s health and of Vivec’s protection.

> **Proven.** The client code ends a conceded game at once and does not check protection from losing; the client has a text for a conceded game (E33). The part about Vivec rests on the code; a recording fits it but does not show the cause (E32).　[CC05](TESL_client_code.txt) · [E33](TESL_client_strings.txt) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5)

**104.1b** If a player is disconnected and does not reconnect before three of their own turns pass, the client concedes the game for that player, and the opponent wins. The developers have stated this since version 2.5. By inference from one recording, Vivec’s protection does not prevent it.

> **Proven.** A patch note states the automatic concession after three turns. The part about Vivec is inferred.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E402](TESL_sources.html#E402) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E294](https://discord.com/channels/186207370303504384/186207370303504384/507876571349254144)

> **Note.** The client can also disconnect a player for being idle (E41).

**104.2** A player wins the game on one of the following grounds, apart from concession under 104.1a and the automatic concession under 104.1b.

> **Inferred.** Editorial introduction to the list of winning grounds.

**104.2a** The opponent loses the game, and the player does not lose it at the same time. See 104.3. If the loss condition is met for both players at the same time, 104.6 applies.

> **Proven.** Recordings show a player winning when the opponent alone loses.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s)

**104.2b** An effect is carried out that instructs this player to win the game. Such a victory does not require the opponent’s loss condition to be met first.

> **Proven.** The client code has an effect that wins the game; a card text quoted by the reference wiki says “you win the game” (H24). No recording of such a win is in the register.　[CC05](TESL_client_code.txt) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H24](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/)

**104.3** A player loses the game in the following cases, unless the result is prevented.

> **Inferred.** Editorial introduction to the list of losing cases.

**104.3a** The player’s health is zero or less than zero.

> **Proven.** Recordings show a player losing at health of zero or less.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis)

**104.3b** If a player must draw a card from an empty deck and at the moment of that attempt has no intact runes, that player’s health is reduced to zero and 104.3a applies. An empty deck does not by itself cause a loss. See 701.

> **Proven.** Recordings show health dropping to 0 on an empty-deck draw without runes. The client code and reference wiki agree.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis) · [CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**104.4** The effect of Vivec protects its controller from losing under 104.3 while Vivec’s ability is in effect and that player controls at least one creature with the Exalted status. The card text is broader: “you can’t lose the game”. The limits of the protection with respect to a direct win by the opponent are given in 104.4d.

> **Proven.** The card text gives the protection with an Exalted creature, and recordings show play continuing under it.　[X11](https://legends-decks.com/archives/29387) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**104.4a** The condition may be met by Vivec itself or by another creature. The presence of an Exalt ability on a card without gaining the Exalted status is not enough. See 804.1.

> **Proven.** The card text requires any Exalted creature. A patch note also mentions Vivec with another exalted creature.　[X11](https://legends-decks.com/archives/29387) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Example.** In the solution of puzzle D08, a player with 1 health and Vivec in play first pays for Exalt on Enamor’s Keeper, then plays Afflicted Alit and continues the game.

**104.4b** The protection preserves the possibility of continuing the game at non-positive health. The player still takes damage, and the player’s health can be negative.

> **Proven.** Recordings show negative health under the protection; patch notes and a support article say the same.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [N07](https://web.archive.org/web/20200921181740id_/https://help.bethesda.net/app/answers/detail/a_id/43060/~/why-did-i-lose-a-match-when-my-opponent-had-negative-health-in-the-elder) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s)

**104.4c** If the protection has ended and the player’s health still does not exceed zero, 104.3a applies. New damage is not required for this.

> **Proven.** A recording shows the loss at once when the protecting creature is stolen at negative health, with no new damage.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E252](https://discord.com/channels/186207370303504384/186207370303504384/548040814551629824) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**104.4d** The protection from losing does not prevent Vivec’s controller from winning. It also does not prevent a direct win by the opponent under 104.2b. For Unite the Houses, one player who tested the pair and one who lost a game this way report this. For Jarl Balgruuf there is likewise one who tested it and one who lost. For Time is Running Out!, the reference wiki states this. There are no recordings.

> **Inferred.** Rests on players' reports, the reference wiki and a written puzzle solution. There are no recordings.　[H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [H80](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [H20](https://en.uesp.net/wiki/Legends:Vivec) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Example.** A has −2 health, Vivec is in effect. A can win with a normal attack if B loses. If B meets the condition of Unite the Houses, B wins. If B instead removes the ability of the only Vivec with Silence, A loses under 104.3a in the absence of other protection.

**104.4e** Since version 2.15, the trigger of The Mechanical Heart does not cancel Vivec’s protection. If health falls to zero again and the conditions of 104.4 are still met, the player continues the game. Before 2.15 the player could lose in this case.

> **Proven.** The 2.15 patch note fixes the loss with an active Vivec after The Mechanical Heart. There is no recording.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

**104.4f** Since version 2.9, The Mechanical Heart summoned while its controller’s health is 0 or lower under Vivec’s protection triggers immediately.

> **Proven.** The 2.9 patch note states the immediate trigger. There is no recording of 2.9 or later.　[H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [E309](https://discord.com/channels/186207370303504384/186207370303504384/429697537864368138)

**104.5** The conditions of cards that directly award a win are checked at the moment they specify.

> **Inferred.** Editorial generalisation from the winning cards.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.5a** Unite the Houses checks, when the action is carried out, whether all five attributes are represented among the cards in play of the player who played it. If so, that player wins. See 105 and 403.

> **Inferred.** The card text is known only from a card catalogue; a player and a written puzzle solution agree. There is no recording.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**104.5b** Jarl Balgruuf checks at the start of its controller’s turn whether that player’s lanes are full. If so, that player wins. Filling the lanes during a turn does not by itself give a win. See 402.2.

> **Inferred.** The card text is known only from a card catalogue; one player reports such a loss. There is no recording.　[W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/)

**104.6** If one effect simultaneously reduces the health of both players to zero or below, the protection in effect is applied to each player separately. If only one player falls under the loss condition, 104.2a applies.

> **Inferred.** Editorial generalisation. Applying the protection to each player separately has not been observed directly.

**104.6a** If both players fall under the loss condition, the player whose health after the effect is lower loses. At equal health, the player whose effect caused this wins, if this happened on that player’s own turn.

> **Proven.** Recordings show both the unequal and the equal case on the acting player's turn. Contradicted by a player's memory: E13.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E122](https://www.youtube.com/watch?v=Ij8XlyH-DPs&t=159s) · [E121](https://www.youtube.com/watch?v=0TBHAIveT7U&t=234s) · [X09](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [E278](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E13](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/)

> **Example.** Client 2.10–2.11, A’s turn. A with 2 health plays Afflicted Alit against B with 2 health. Both have 0, A wins. If A had 1 health, after Alit A has −1 against 0, and A loses.

**104.7** The client has texts that name the reason for a defeat. They distinguish a defeat by the opponent, running out of cards, running out of time and concession.

> **Proven.** The defeat texts are in the client localization file. When each is shown is not observed.　[E33](TESL_client_strings.txt)

**104.7a** The client also has a text for a game that ends in a draw: “The game ended in a draw.” No game with this result has been observed, and it is not established when the client uses the text. See 104.6 and B-935.

> **Proven.** The draw text is in the client localization file. No game with a draw screen has been observed.　[E33](TESL_client_strings.txt)

### 105. Attributes

**105.1** The game has five attributes — Strength, Intelligence, Willpower, Agility and Endurance. A neutral card does not add an attribute.

> **Proven.** The client glossary names the five attributes. That a neutral card adds none follows from its entry on Neutral cards.　[N22](TESL_client_strings.txt) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [W06](https://legends-decks.com/archives/29048) · [E428](https://discord.com/channels/915948762638221362/915948762638221366/1102729898285617202)

**105.2** If an effect requires each attribute to be present, the combined set of attributes of the eligible cards is determined. It is enough to represent each attribute once.

> **Inferred.** Generalised from Unite the Houses, whose text asks for at least one card of each attribute.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**105.2a** A card with several attributes represents each of them. Several cards of one attribute do not replace a missing attribute.

> **Inferred.** Rests on the reference wiki, a player's report and a written puzzle solution.　[W06](https://legends-decks.com/archives/29048) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**105.2b** For Unite the Houses, the creatures, equipped items and supports of the relevant player are counted. Cards in the hand, deck and discard pile are not counted.

> **Inferred.** Rests on the reference wiki, a player's report and a written puzzle solution. There is no recording.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W09](https://tesl-decks.com/en/cards/heavy-battleaxe-hX)

> **Example.** In puzzle D09 four attributes are represented by creatures, and Strength is provided by Heavy Battleaxe on Memory Wraith. If the only source of Strength is removed before the action is carried out, the condition of 104.5a will not be met.

### 106. Magicka and cost

**106.1** Current magicka determines how much magicka the player can spend now. Max magicka determines the normal restoration of current magicka.

> **Inferred.** The client glossary says that magicka is spent on costs and that max magicka grows each turn. The rest is an editorial definition.　[N22](TESL_client_strings.txt) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A)

**106.2** At the start of their turn, the player increases normal max magicka by 1 up to 12 and restores current magicka to the max. Magicka left over from the previous turn is not added to this value.

> **Proven.** A recording shows the growth by 1 and the restoring; a support article confirms that the growth stops after the twelfth turn. The loss of leftovers is inferred.　[H66](TESL_Solo_2023.html) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**106.2a** A card effect can raise max magicka above 12.

> **Proven.** A support article says that card effects can push the number beyond the max; recordings show 13 to 16.　[N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [E186](https://www.youtube.com/watch?v=GKZKrZBm92k&t=3471s) · [E197](https://discord.com/channels/186207370303504384/186207370303504384/809398874263257108)

**106.3** A player may, once on each of their own turns, spend one charge of Ring of Magicka to gain 1 additional magicka for that turn. The ring does not occupy a support slot. Normal max magicka does not change in this case: current magicka may end up above the max.

> **Proven.** Recordings and official texts show the charges, the extra magicka and no support slot. The once-per-turn limit is not directly stated.　[H66](TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [E460](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0)

> **Example.** On the second player’s fourth turn, after a ring charge, the client shows magicka as “5/4”. The moment of activation is not in the frame; the result is visible.

**106.4** To pay for playing a card, the cost in effect is used, with changes taken into account. The additional payment for Exalt is governed by rule 804.1.

> **Inferred.** Generalised from single cards and a lane where a changed cost is used. No source states the general rule.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [E446](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E256](https://discord.com/channels/186207370303504384/186207370303504384/566944494398734356)

> **Note.** Since 2.14, consecutive plays of Soulrest Marshal no longer stack their cost reductions (E164).

> **Note.** Ring of Magicka cannot be destroyed by support removal and does not trigger cards that care about supports (E460).

### 107. Turn timer and connection

**107.1** In a game against another player a turn is limited in time, except on each player’s first turn (107.1a) and in a Friend Challenge game without the timer (107.1b). When the time is running out, the client warns the player and shows the seconds left. When it has run out, the turn ends.

> **Proven.** Client timer texts and patch notes state a turn timer. That the turn ends by itself on time-out is inferred; the developers give no length.　[E33](TESL_client_strings.txt) · [E42](https://en.uesp.net/wiki/Legends:Patch/2.11) · [E449](https://web.archive.org/web/20191207080729id_/https://legends.bethesda.net/en/article/3ysg6x1KyQCIeKUe0cg0Gu/game-update-1-67-patch-notes) · [E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E183](https://www.youtube.com/watch?v=GKZKrZBm92k&t=7567s)

**107.1a** The turn timer is never active on either player’s first turn.

> **Inferred.** The developers say this only for Friend Challenge. For other modes it is a conclusion, and players’ words speak against it (E280, E79, E146).　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538) · [E79](https://discord.com/channels/186207370303504384/210450466914566144/447355661702135808) · [E146](https://discord.com/channels/186207370303504384/186207622909788161/479750199657627676)

**107.1b** In a Friend Challenge game the turn timer is used only if it was turned on when the game was created. The option has existed since version 1.72.0.

> **Proven.** Developer patch notes and the client option text; a support article confirms that there was no timer before.　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [N14](https://web.archive.org/web/20200921181606id_/https://help.bethesda.net/app/answers/detail/a_id/35439/~/why-do-the-turn-timers-not-work-when-playing-a-friend-in-the-elder-scrolls%3A) · [E33](TESL_client_strings.txt) · [E412](https://discord.com/channels/186207370303504384/212992054526083072/1182402241341161482)

**107.1c** Since version 2.11, a card that has been sent into play from the hand but has not reached the board when the timer ends returns to the hand. Since version 2.1, the prompt to choose a creature to sacrifice disappears if no creature is chosen before the timer ends.

> **Proven.** Developer patch notes of 2.11 and 2.1, retold by UESP and found in Steam news. No recording.　[E42](https://en.uesp.net/wiki/Legends:Patch/2.11)

**107.2** The replacement of the starting hand and the decision on a card with Prophecy drawn for a destroyed rune have their own time limits. Since version 2.6 the timer of the replacement is turned off in Challenge Matches (103.2a). The opponent’s Prophecy does not shorten the turn timer of the active player.

> **Proven.** Developer notes and client texts name these timers and fixes; no lengths. The last sentence is contradicted by players' words: E193.　[E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [E33](TESL_client_strings.txt) · [E193](https://discord.com/channels/186207370303504384/186207370303504384/649303389917675562)

**107.3** In the client before 2.0, a player who let a whole turn run out got less time on their following turns. This rests on a patch note and a player’s report; there is no source for the later client.

> **Inferred.** A patch note mentions a separate timer for an AFK player; that it is shorter comes from players' words. No recording.　[E38](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E43](https://steamcommunity.com/app/364470/discussions/0/2425614539590860096/) · [E406](https://discord.com/channels/186207370303504384/186207370303504384/212675180193906688) · [E353](https://discord.com/channels/186207370303504384/186207370303504384/227163048882733088)

**107.4** If a player loses the connection, the game goes on, and the opponent sees “Waiting for opponent to reconnect...”. A player who returns continues the same game. If the player does not return before three of their own turns pass, 104.1b applies.

> **Proven.** Developer note on auto-concede, client text and a recording of the waiting screen. Return to the same game rests partly on a player's account.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E33](TESL_client_strings.txt) · [E227](https://discord.com/channels/186207370303504384/186207370303504384/631573534056906762)

**107.5** Since version 2.13, a card in the opponent’s hand that both players already know is shown face up for as long as it stays in that hand.

> **Proven.** Developer patch note of 2.13. No recording.　[E45](https://en.uesp.net/wiki/Legends:Patch/2.13) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

### 108. Arena and Gauntlet

**108.1** Arena and Gauntlet are modes of 100.2. In them a player plays a run: several games in a row with a deck kept from game to game. Within each game these rules apply, except where the mode states otherwise.

> **Proven.** Official articles describe runs with one deck. That these rules apply inside each game is an editorial statement.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder)

**108.2** An Arena deck is built at the start of the run. The player chooses one of three offered classes and then, again and again, one of three offered cards, until the deck has 30 cards. In Versus Arena the three cards are of the same rarity. The deck is used until the end of the run. The size limits of 201 do not apply to it.

> **Proven.** Official articles give the choice of class and picks of one of three up to 30 cards. The same rarity and use for the whole run rest mainly on the wiki.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E390](https://web.archive.org/web/20201109034713/https://legends.bethesda.net/en/article/67ZaA0Ht3G82CGOoMAcsEU/morrowind-comes-to-arena) · [E392](https://web.archive.org/web/20201108013532/https://legends.bethesda.net/en/article/3szThclff23G9s3HWPRXUf/the-alliance-war-comes-to-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena) · [E484](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682864512)

**108.3** In Versus Arena the games are played against other players. The run ends with the seventh win or the third loss.

> **Proven.** Official articles name the 7-win run and the end after three losses; the wiki states the same. No recording.　[E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder) · [E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E463](https://web.archive.org/web/20261214224229id_/https://bethesda.net/en-EU/news/the-elder-scrolls-legends-enter-the-chaos-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena)

**108.4** In Solo Arena the games are played against opponents controlled by the client: eight opponents and a final boss. The run ends with the third loss or with a win over the boss. After each win the player adds to the deck one of three offered cards.

> **Proven.** An official article of the beta gives eight opponents, a boss, three losses and the added card; the wiki agrees for later.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E58](https://en.uesp.net/wiki/Legends:Solo_Arena)

**108.5** A Gauntlet is an event that a player enters with a deck built beforehand and used for the whole event. An event may change the minimum deck size, the number of copies of a card, the set of permitted cards, the starting values and the lanes.

> **Proven.** Official announcements of events give the own deck and each of the listed kinds of changes.　[E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E388](https://web.archive.org/web/20200925015050/https://legends.bethesda.net/en/article/53av8yRncmXuhnlsJrLamP/the-micro-gauntlet-begins-november-29) · [E495](https://web.archive.org/web/20200311203145id_/https://legends.bethesda.net/en/article/1V2lvoCObkMhpGypPSp55u/skyrim-gauntlet) · [E488](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861319) · [E497](https://web.archive.org/web/20200921220055id_/https://legends.bethesda.net/en/article/7kdLK3M63nyXOuFglxDMXc/mage-tower-gauntlet) · [E59](https://en.uesp.net/wiki/Legends:Gauntlet)

> **Note.** The length of a run depends on the event: for example, 9 wins or 3 losses, 7 wins or 3 losses, or 12 matches (E385, E386, E384).

## 2. Cards and characteristics

### 200. Card name and card instance

**200.1** A name designates a card, but several cards with one name can have different items, modifiers and damage taken.

> **Inferred.** An editorial statement; no source states it in this form. A player's description of a copy without items only agrees with it.　[Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/)

**200.2** If an effect summons a creature by name, the buffs of another instance of the same name are not carried over to the summoned card. For a copy see 706.2.

> **Inferred.** An editorial conclusion; none of the listed sources states that a summon by name ignores the buffs of another instance.

### 201. Deck composition

**201.1** A normal constructed deck has from 50 to 100 cards. Neutral cards and cards of no more than two attributes are allowed, except in the case of 201.2.

> **Proven.** Official articles and patch notes give 50 to 100 cards and the attribute limit.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&)

**201.2** A card with three attributes allows their combination to be used. Such a deck has from 75 to 100 cards.

> **Proven.** Official announcement of Houses of Morrowind: a three-attribute deck needs at least 75 cards, the maximum is 100.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind)

**201.3** A deck may contain up to three copies of one card. For a card marked Unique the limit is one.

> **Proven.** Official deck-building articles give three copies and one for Unique.　[B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [E387](https://web.archive.org/web/20200921220057/https://legends.bethesda.net/en/article/3xZdI9tlPb2r09VZSK49tB/double-up-for-the-twin-gauntlet-november-8)

**201.3a** The check of 201.3 applies to deck building. It does not forbid creating an additional copy during a game.

> **Inferred.** Follows from card texts that create copies, such as Therana; no source states the general rule.　[BT04](https://tesl-decks.com/en/cards/therana-qt) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building)

### 202. Power and health

**202.1** A creature’s power determines its normal combat damage. A creature’s health determines how much more damage it can withstand.

> **Proven.** The client glossary defines power and health this way.　[N22](TESL_client_strings.txt) · [U04](https://en.uesp.net/wiki/Legends:Creatures) · [E34](TESL_client_strings.txt)

**202.1a** In the late client the power, health and cost of a card stop at 999, and a player’s health stops at 999 too.

> **Proven.** Client code of 2.5.2 and 2.17.0; screenshots show a card with cost 999 and creatures at 999/999. The limit for the player’s health rests on the code alone.　[CC07](TESL_client_code.txt) · [P05](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [E196](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E88](https://discord.com/channels/186207370303504384/395334200053465088/1555332339536756797)

**202.2** Damage reduces current health. A change of maximum health and the dealing of damage are different events. See 704.1.

> **Proven.** The client code keeps damage apart from changes of maximum health, and the client glossary and wiki agree.　[CC06](TESL_client_code.txt) · [E34](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**202.3** The notation +X/+Y changes power by X and health by Y. The first value refers to power, the second to health.

> **Inferred.** An editorial explanation of the notation used in card and official texts; no listed source defines the order.　[E464](https://web.archive.org/web/20161222102713id_/https://legends.bethesda.net/articles/exploring-the-chaos-arena?locale=en) · [BT09](https://tesl-decks.com/en/cards?role=draw.discard)

### 203. Double cards

**203.1** A double card is counted as one card in the deck. After a normal draw its halves become independent cards in hand.

> **Proven.** A recording shows a drawn double card splitting into two cards. That it counts as one card in the deck is inferred.　[E120](https://www.youtube.com/watch?v=WhqOlILrnzM&t=468s) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**203.1a** A double card in the deck has a cost equal to the costs of both its halves combined.

> **Proven.** The client glossary says this; a player said the same in 2019.　[N23](TESL_client_strings.txt) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

**203.2** If an effect changes or discards the pair before it splits, the effect’s result may apply to the whole pair. After the split, choosing one half does not by itself choose the other.

> **Inferred.** Follows from players' words and an official fix for discarding one half; no source states the general rule.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [E231](https://discord.com/channels/186207370303504384/186207370303504384/1049908145302032424) · [E246](https://discord.com/channels/186207370303504384/186207370303504384/602124428729516034) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

> **Example.** With nine cards in hand, drawing one double card can leave eleven cards in hand. See 700.3.

## 3. Card types

### 300. General provisions

**300.1** The main card types are Creature, Action, Item and Support. A card’s type determines the way it is normally used.

> **Proven.** The client glossary lists these four types.　[N22](TESL_client_strings.txt) · [U03](https://en.uesp.net/wiki/Legends:Card_Types) · [E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes)

**300.2** A card’s type and its attributes are checked separately. The word “card” covers all applicable types unless the condition is narrowed.

> **Inferred.** An editorial reading convention; no source states it.

### 301. Creatures · Creature

**301.1** A creature in play occupies one slot on its controller’s side in one lane. See 402.

> **Proven.** Official patch notes on full lanes and the wiki show that creatures take slots in lanes.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E60](https://en.uesp.net/wiki/Legends:Lanes) · [U05](https://en.uesp.net/wiki/Legends:Lanes)

**301.2** When a creature is played, it is summoned. If the creature has a Summon ability, it is carried out under rules 601 and 605.

> **Proven.** Official patch notes speak of Summon abilities and tell playing apart from summoning. No single text defines Summon.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**301.3** A creature may attack subject to 503. It may become the wielder of an item under 303.

> **Proven.** Client refusal texts concern creature attacks, and official notes speak of items on creatures.　[E35](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**301.4** Some card texts name a group of creature types. Animal covers Beast, Fish, Mammoth, Mudcrab, Netch, Reptile, Skeever, Spider and Wolf. Undead covers Mummy, Skeleton, Spirit and Vampire.

> **Proven.** The client glossary gives both lists word for word; a patch note agrees on part of Animal.　[E34](TESL_client_strings.txt) · [E443](https://web.archive.org/web/20170709135510id_/https://legends.bethesda.net/articles/game-update-164-patch-notes?locale=en)

> **Note.** A creature can have more than one creature type (E514).

### 302. Actions · Action

**302.1** When an action is played, its instructions are carried out. The summon, dealing of damage, draw and other events stated in them are checked separately.

> **Proven.** Recordings show played actions carrying out their instructions. The separate check of each event is inferred.　[H63](TESL_Solo_2023.html) · [E08](https://www.youtube.com/watch?v=2SIWvQpLsJA)

**302.2** Playing an action and carrying out its effect can trigger different abilities. See 602–604.

> **Proven.** Official notes separate playing a card from the events its effect makes and give them different triggers.　[A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364)

### 303. Items · Item

**303.1** When an item is played normally, the player chooses an eligible creature and equips it with that item.

> **Proven.** The client glossary says that a creature equips an item when the item is played. That the player chooses the creature is common to all sources but not stated there.　[N22](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [U16](https://en.uesp.net/wiki/Legends:Expertise) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**303.2** The wielder gains the stated changes to characteristics, keywords and abilities. The item does not occupy a separate slot in the lane.

> **Proven.** The client glossary says that the wielder gains the stat bonuses and Keywords. That it gains other abilities too, and that an item takes no lane slot, is inferred.　[N22](TESL_client_strings.txt) · [E514](https://web.archive.org/web/20201109032933id_/https://bethesda.net/community/topic/137621/game-update-68-patch-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [CC12](TESL_client_code.txt)

**303.2a** If the text of an item says that the wielder deals the damage, the source of that damage is the creature. See 603.2.

> **Inferred.** Official notes on the wielder's state and an item damage fix point this way but do not state the rule.　[E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

**303.3** For playing an item to an empty lane with Mobilize see 805.2.

> **Inferred.** An editorial cross-reference; the client glossary only names Mobilize among the keywords of items.　[E34](TESL_client_strings.txt) · [PZS17](https://www.elderscrollsportal.de/almanach/Legends%3AMobilisieren_f%C3%BCr_den_Krieg)

### 304. Supports · Support

**304.1** A played support occupies one of its controller’s four support slots. It does not use a slot in either lane.

> **Proven.** Official patch note of build 60 reduces support slots from six to four.　[E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**304.1a** If all four support slots are occupied, when a new support is played the player chooses one of their own supports to sacrifice. The new support occupies the freed slot.

> **Proven.** A recording of the original client shows the choice of a support to sacrifice and the new one taking its slot.　[H63](TESL_Solo_2023.html) · [E89](https://discord.com/channels/186207370303504384/542218194434129930/544044199016661012)

> **Note.** The window for choosing the support to sacrifice has a Cancel button (H63).

**304.2** Abilities with Activate are used at the player’s choice. A normal ability of this kind can be used once on each of the player’s own turns if the required charges are available.

> **Proven.** Client texts say Activate is used once per turn. The parts about own turns and charges are inferred.　[E34](TESL_client_strings.txt) · [E35](TESL_client_strings.txt)

**304.3** A support’s ability with a trigger condition is applied when that condition is met, without choosing Activate.

> **Inferred.** Generalised from one recording, where Ring of Namira acts on its condition without Activate.　[H63](TESL_Solo_2023.html)

## 4. Zones and lanes

### 400. Zones

**400.1** The deck, the hand, the board and the discard pile are distinct. The position of a card determines which effects can refer to it.

> **Inferred.** Editorial definition of the zones, backed only by the reference wiki. No source states it as a rule.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U03](https://en.uesp.net/wiki/Legends:Card_Types)

**400.2** If an ability explicitly names a zone, a card in another zone does not satisfy that specification.

> **Inferred.** Editorial consequence of the zone definitions. No source states it.

### 401. Deck, hand and discard pile

**401.1** A normal draw moves the top card of the deck to the hand. Special cases are given in 203, 700 and 701.

> **Inferred.** Draws are seen in a recording and named in official texts. That the drawn card is the top one is not stated by any source here.　[H65](TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**401.2** A player normally plays cards from the hand. If an effect puts a card into the hand in another way, the condition “draw a card” is checked against the operation specified.

> **Inferred.** Playing from hand is officially stated. The part about checking “draw a card” against the operation is generalised from card texts.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E508](https://web.archive.org/web/20170204034628id_/https://bethesda.net/community/topic/22977/game-update-1-61-patch-notes) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

**401.3** The discard pile contains cards put there by destruction, by discarding from the hand and by other specified moves. For Banish and Consume see 705.

> **Inferred.** Destruction and discard moves rest on the reference wiki. Only the full-hand case is read in client code with a player report.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [CC11](TESL_client_code.txt) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

### 402. The board and lanes

**402.1** In a normal game the left lane is the Field Lane and the right lane is the Shadow Lane. Each player has their own side of each lane.

> **Proven.** Official texts and a recording: the Shadow Lane is the right one, the other normal lane is the Field Lane.　[E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E35](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**402.1a** The Field Lane has no special rules. Special lanes are used in the modes of 100.2; the client describes each of them in the tooltip of the lane.

> **Proven.** Client text says the Field Lane has no special rules and gives the texts of special lanes.　[E35](TESL_client_strings.txt) · [E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle)

**402.2** A side of a lane holds four creatures. For a player a lane is full if all four slots on their side are occupied.

> **Proven.** Official article: up to four creatures per lane. Recordings show a full lane with the new creature in the fourth slot.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [H64](TESL_Solo_2023.html) · [H65](TESL_Solo_2023.html)

**402.2a** When both normal lanes are required to be filled, the four slots in each are checked. The opponent’s creatures are not counted.

> **Inferred.** Follows from the four-slot limit. The case of both lanes is backed only by the reference wiki.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**402.3** When playing a creature into a full lane, the player may sacrifice one of their creatures in that lane to free a slot.

> **Proven.** Recordings of the original client show the sacrifice window when a card is played into a full lane.　[H64](TESL_Solo_2023.html) · [H65](TESL_Solo_2023.html)

**402.3a** For a summon by an effect, the right to sacrifice a creature from 402.3 is not granted automatically. See 605.4.

> **Inferred.** No source states this for effect summons in general. It is drawn from single-card fixes.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

**402.3b** The choice of the sacrifice under 402.3 can be canceled before confirmation: the card returns to the hand and no magicka is spent. After the sacrifice the new creature takes the last slot in the lane and the others shift.

> **Proven.** Recordings show Cancel returning the card with no magicka spent, and the new creature in the last slot.　[H64](TESL_Solo_2023.html) · [H65](TESL_Solo_2023.html)

**402.4** On entering the Shadow Lane a creature without Guard normally gains Cover until the start of its controller’s next turn. For choosing the target of an attack see 503.3.

> **Proven.** Client lane text, official articles, a recording and client code. A beta article also excludes Charge (E503).　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E503](https://web.archive.org/web/20160604174928id_/https://legends.bethesda.net/articles/duck-and-cover-lane-strategies?locale=en&)

> **Note.** A creature without Cover that is stolen from the Shadow Lane gains no Cover (E454).

**402.4a** A Transform in place does not count as entering the Shadow Lane again for the purpose of gaining Cover.

> **Proven.** The developers state in patch 2.3 that creatures transformed in the Shadow Lane no longer gain Cover again.　[E470](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2407631646372555052) · [E127](https://www.youtube.com/watch?v=JmSmgePYhis&t=432s) · [E285](https://discord.com/channels/186207370303504384/186207370303504384/491780994521890816) · [E410](https://discord.com/channels/186207370303504384/186207370303504384/210470196048166912)

**402.4b** When Guildsworn Honeytongue moves to the Shadow Lane at the end of the turn, the Cover it gains is removed at the start of the new controller’s turn.

> **Inferred.** The patch note only says Guildsworn Honeytongue gains Cover. When it ends is derived from the general Cover rule.　[Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**402.5** When a creature moves, it is taken from the lane it occupies and placed into the other lane. If it cannot be placed there because that side of the lane is full, it stays where it is, and this does not count as moving.

> **Proven.** The client glossary states the first sentence. The second is a generalization of the developers’ note of patch 1.69 about one card; a player says the same of Apex Predator.　[N19](TESL_client_strings.txt) · [E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E223](https://discord.com/channels/186207370303504384/186207370303504384/1113366415441940541)

**402.5a** A creature that a steal puts into the stealer’s other lane under 404.3 counts as having moved.

> **Proven.** The developers’ note of patch 1.68 says this. A later line about Euraxia Tharn does not say whether her steal counts as a move (A-208).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

### 403. Cards in play

**403.1** To check a player’s cards in play, count their creatures in play, the items on them and their supports, unless the effect requires a narrower set.

> **Inferred.** Generalised from the reference wiki and a player's account of Unite the Houses.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**403.2** An item on a creature can provide an attribute for 105.2b, although it does not count as one more creature for 402.2.

> **Inferred.** Rests on a player's account that an equipped item gave the fifth attribute.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh)

### 404. Change of control and steal

**404.1** When a creature in play is stolen, its controller changes. If there is a free slot, it stays in the same lane.

> **Proven.** The client glossary says that a stolen card moves to your side of the same lane; a support article agrees. For a full lane see 404.3.　[N19](TESL_client_strings.txt) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [U19](https://en.uesp.net/wiki/Legends:Steal) · [E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

**404.1a** A stolen creature that is returned to hand goes to the hand of its current controller. A stolen creature that is destroyed goes to that player’s discard pile.

> **Proven.** The client code returns the card to its current controller; an article and players say the same. The client glossary says that a stolen card goes to your discard pile when it is destroyed.　[CC10](TESL_client_code.txt) · [N19](TESL_client_strings.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/) · [E63](https://discord.com/channels/186207370303504384/233312983734943744/571774004222885889) · [E559](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2415540140456756825)

**404.2** Stealing a card from the deck moves it to the stealer’s hand. Playing such a card is a separate event.

> **Proven.** The client glossary says that a card stolen from the deck goes into the hand. The second sentence is editorial.　[N19](TESL_client_strings.txt) · [U19](https://en.uesp.net/wiki/Legends:Steal)

**404.3** If your side of that lane is full, the stolen creature moves into your other lane. If that lane is full too, the steal does nothing and the creature stays with its controller. The procedure for a full lane in a normal play from 402.3 does not apply to stealing.

> **Proven.** The developers’ note of patch 1.68 says this for one full lane; the case of both lanes full rests on the client code and players (E523). In the code the other lane is set card by card. Before 1.68 the creature stayed (N01, E364).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [CC01](TESL_client_code.txt) · [E523](https://discord.com/channels/186207370303504384/186207370303504384/655767166901026816) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

> **Note.** The developers write that since patch 1.68 a creature stolen into a full lane moves into your other lane (E450); in 2.2.1 they fixed stealing from full lanes for Miraak, Dragonborn, Arrest, Mecinar’s Will and Chodala’s Treachery (X01).

## 5. Turn and combat

### 500. Start of turn

**500.1** At the start of the turn, the restoration of magicka under 106.2, the normal draw under 401.1 and the applicable start-of-turn abilities are applied.

> **Proven.** Official patch notes name the turn draw and start-of-turn effects. The part about restoring magicka is inferred here.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [H65](TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**500.2** Master Swordsmith buffs an item before the normal draw. The normal draw precedes start-of-turn abilities that add cards to the hand.

> **Proven.** Stated by the patch notes of 2.7 and 2.2.1. Contradicted for client 2.0 before 2.2.1 by a player's report: E26.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

**500.3** Regenerate takes effect at the start of the turn of the creature’s controller. See 704.3.

> **Proven.** The client glossary says this.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

> **Note.** The list in 500.1 does not set a complete order for all pairs of events. For example, the relative order of Regenerate and Master Swordsmith is not established by this rule.

### 501. Actions of the active player

**501.1** On their turn a player may, in the sequence they choose, play cards, attack, use available Activate abilities and use the Ring of Magicka.

> **Inferred.** The free order of actions is not stated by any official text here. It rests on the reference wiki and general observation.　[U02](https://en.uesp.net/wiki/Legends:Getting_Started) · [E35](TESL_client_strings.txt) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

**501.1a** A player may play a card between two attacks. No separate declaration of all attackers is required.

> **Inferred.** No source here states or shows a card played between two attacks as a rule.　[U04](https://en.uesp.net/wiki/Legends:Creatures)

**501.2** An opportunity granted during the opponent’s turn extends only to the action provided for. See 703.

> **Inferred.** Editorial summary of the Prophecy opportunity. No source states the limit in general.　[U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**501.3** A player may end their turn even if they still have attacks, cards or magicka available.

> **Inferred.** No source here states it directly. It is an editorial statement of ordinary play.

### 502. End of turn and Expertise

**502.1** At the end of the turn, Expertise checks whether the player played at least one card of type Action, Item or Support during that turn.

> **Proven.** Official developer diary: Expertise works at the end of your turn if you played an action, item or support.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2** Each applicable Expertise ability resolves once for that end of turn, regardless of the number of qualifying plays.

> **Inferred.** The official wording does not say how many times. Resolving once is read from the form of the condition.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2a** Equipping without playing an item does not satisfy the condition. With Mobilize, the play of the item is counted.

> **Inferred.** Equipping by an effect rests on the reference wiki. The part about Mobilize has no direct source.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower)

**502.3** If the Expertise of Guildsworn Honeytongue and that of Guildsworn Cavalier or Guildsworn Bloodluster are applicable at the same time, the exchange of Honeytongue happens first. Then the changed control is taken into account.

> **Proven.** Official patch 2.12 sets Guildsworn Honeytongue before Cavalier and Bloodluster.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 503. Attack and choice of target

**503.1** A creature with positive power can normally attack once on each of its controller’s turns, starting with that controller’s first turn after the summon.

> **Proven.** Client refusal messages cover no power, a newly played creature and a used attack.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E516](https://web.archive.org/web/20181119032538id_/https://legends.bethesda.net/en/article/tk87e42hmScco4s0aEucw/the-elder-scrolls-legends-2-3-patch-notes)

**503.1a** Charge lifts the restriction on attacking on the turn of the summon. The restrictions on the target and on the number of attacks remain.

> **Proven.** A recording shows a creature with Charge attacking on the turn it is played. The part about other limits is inferred.　[E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.1b** Shackle forbids attacking for the duration of the Shackle. See 704.4.

> **Proven.** Client message: shackled creatures cannot attack.　[E35](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle)

**503.2** A legal target of a normal attack is the opponent or an available enemy creature in the attacker’s lane.

> **Proven.** Client refusal messages and an official article: no attacks across the lane barrier.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.3** A creature with Cover cannot be chosen as the target of an attack. Cover by itself does not protect against being chosen by an action or an ability.

> **Proven.** Client message and official articles: Cover stops attacks but not spells or abilities.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.3a** A creature with Guard cannot gain Cover.

> **Proven.** The client glossary says this, and in the client code Cover is not added to a creature with Guard. Patch 1.70.1 fixed one card that gave Cover to a Guard.　[N23](TESL_client_strings.txt) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E373](https://discord.com/channels/186207370303504384/186207370303504384/321207316084948992)

> **Note.** A deck article on the game’s site and a player say that Guard given to a creature with Cover makes it attackable (E465, E373). No recording of this was found.

**503.3b** When a creature with Cover attacks, it loses Cover.

> **Proven.** The client glossary says this. In a recording a creature with a mark that looks like Cover attacks, and the mark is gone after the attack.　[N23](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**503.4** If there is an available enemy Guard in the attacker’s lane, the target of the attack must be one of those Guards.

> **Proven.** Client message “Guards must be attacked” and a beta guide tying Guard to the lane.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E465](https://web.archive.org/web/20161213000319id_/https://legends.bethesda.net/articles/wisdom-of-ancients-halls-of-the-dwemer?locale=en) · [E95](https://www.youtube.com/watch?v=4Us9MLKkdxI&t=249s)

> **Example.** A Guard in the Field Lane does not prevent a creature in the Shadow Lane from attacking the opponent.

> **Note.** Since patch 71 Serpentine Stalker cannot bypass Guards to attack in the other lane (E515).

**503.5** The client refuses an attack that is not allowed and names the reason. Its messages cover 503.1–503.4 and the following cases.

> **Proven.** The refusal messages are in the client localization file.　[E35](TESL_client_strings.txt)

**503.5a** A creature cannot attack an enemy creature in the other lane: “You can’t attack across a lane barrier.” See 503.2.

> **Proven.** Client message quoted word for word, matched by an official article.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.5b** A creature that has used its attack for the turn cannot attack again: “This creature can’t attack again.” See 503.1. An effect can grant an additional attack.

> **Proven.** Client message. That an effect can grant an additional attack is inferred from an official entry on Master of Thieves and Swift Strike.　[E35](TESL_client_strings.txt) · [H14](https://en.uesp.net/wiki/Legends:Patch/1.64)

**503.5c** Some creatures cannot attack the opponent, and some cannot be attacked: “This creature can’t attack your opponent.”, “This creature can’t be attacked.”

> **Proven.** Client messages give both restrictions. Which cards cause them is not examined.　[E35](TESL_client_strings.txt)

**503.5d** Since version 2.6, a creature or player that is immune to damage cannot be attacked: “That is immune to damage.” See A-415.

> **Proven.** Patch note of 2.6 and the client message.　[E55](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E35](TESL_client_strings.txt)

### 504. Combat damage and Battle

**504.1** When a player is attacked, the attacking creature deals damage to that player equal to its power.

> **Proven.** The client glossary defines power as the damage dealt in combat; recordings show player health dropping on attacks.　[N22](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [U04](https://en.uesp.net/wiki/Legends:Creatures)

**504.2** When a creature is attacked, the participants in the combat simultaneously deal damage to each other equal to their power. The damage of each source is processed taking into account its abilities and the protection of the recipient.

> **Inferred.** Return damage rests on the reference wiki and a player's account. Simultaneity is not stated by any source.　[U04](https://en.uesp.net/wiki/Legends:Creatures) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E202](https://discord.com/channels/186207370303504384/186207370303504384/858874721898856469)

**504.3** If an effect prescribes a Battle, the specified creatures exchange combat damage. Such combat by itself does not use up the normal attack and does not grant an additional attack.

> **Proven.** A recording shows a Battle in which both creatures deal damage. The part about not using the normal attack is inferred.　[E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E425](https://discord.com/channels/915948762638221362/915948762638221366/1191381321260470354) · [J08](https://tesl-decks.com/en/cards/squish-the-wimpy-pe)

**504.3a** An ability with an attack condition requires an attack. For an ability with a condition of dealing damage, qualifying damage from a Battle is also counted.

> **Inferred.** In the client code Slay and similar conditions depend on damage and not on an attack. No source speaks of Battle conditions directly.　[CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

**504.4** Fatal combat damage can destroy a creature before the next buff. The player gaining health and the creature surviving are checked separately.

> **Proven.** Patch 2.2.1: Undying Dragon takes lethal combat damage before the bonus. The part about separate checks is editorial.　[B11](https://legends-decks.com/archives/30659) · [Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Example.** On a fatal return blow, the subsequent +5/+5 does not save Undying Dragon. In the Monastery lane, the subsequent +1/+1 likewise does not save a creature with Drain.

## 6. Playing, abilities and effects

### 600. Playing · Play

**600.1** A player playing a card must have permission to play it, make the required legal choices and pay the cost in effect, unless the play is free.

> **Inferred.** General wording drawn from one official card note and players' memory. No source states the whole rule.　[E520](https://web.archive.org/web/20190804205338id_/https://legends.bethesda.net/en/article/1wn8v5BiABbER7ObqOLy7v/the-elder-scrolls-legends-2-12-patch-notes) · [E297](https://discord.com/channels/186207370303504384/186207370303504384/505742493015605259)

> **Note.** Since 2.12 Winter’s Grasp and Winter’s Touch cannot be played if all enemy creatures are already shackled (E520).

**600.2** Permission to play a card for free exempts it from the normal cost. The play itself is still a Play event.

> **Proven.** The publisher counts plays from the Prophecy zone as plays, and patch notes treat a play at cost 0 as a play. The exemption from cost is the meaning of a free play.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**600.3** The result of the play is determined by the card type under 301–304. Additional events caused by the card are counted separately.

> **Inferred.** Editorial cross-reference that sets the terms. No source states it.

**600.4** A card summoned from the deck, from the discard pile or from outside the game does not count as played for abilities that refer to the play of a card. A play from the hand and the immediate play of a card drawn from a rune under 703.1 are counted by such abilities. See 601.1. For playing again through Betray see 803.1a.

> **Proven.** Publisher's patch 71 note says that only cards played from hand or the Prophecy zone count as played.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

### 601. Summon and equip

**601.1** Summoning a creature puts it into play. The normal play of a creature includes a summon. A summon through an effect that does not specify playing the card does not create a Play event for that creature.

> **Proven.** The publisher says creatures summoned from deck, discard or outside the game were not played. The part about a summon from hand by an effect is inferred.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**601.2** A Summon ability resolves when the creature with that ability is summoned. An effect may separately prescribe that the Summon of a creature already in play be carried out.

> **Proven.** The client glossary says that Summon triggers when the card is played, and that a creature summoned by Replace triggers it too. A card text and an official patch note show the Summon of creatures already in play being carried out again.　[N21](TESL_client_strings.txt) · [N19](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Note.** Thief of Dreams played against an empty opposing hand enters play and its cost is paid, but its Summon does nothing (E236).

> **Note.** Since 1.62 the choice of a Summon can be canceled for every creature except Ravenous Crocodile (E509).

**601.2a** Carrying out a Summon again does not by itself create a new entry of the creature into play or a new play. If the Summon carried out again transforms the creature, 706.3 applies to the new creature.

> **Inferred.** Read from the wording of Ulfric’s Uprising. No source or observation states that there is no new entry or play.　[Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Note.** Since 2.10 Back-Alley Footpad cannot target a creature that already has Cover (E163).

> **Example.** Ulfric’s Uprising triggers the Summon of friendly creatures. If one such Summon summons another creature, that is a separate summon for abilities watching for it.

**601.3** Equipping attaches an item to the wielder. A Play event for an item arises only when it is played.

> **Inferred.** Rests mainly on the reference wiki, which separates playing an item from equipping by an effect.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Note.** Telekinesis that moves an item onto a creature does not repeat the Summon of an item it already wears (E132).

### 602. Condition and resolution of an ability

**602.1** The condition of an ability defines the event it reacts to. When a condition is checked, playing a card, dealing damage, destruction and leaving play are distinct events.

> **Inferred.** Editorial definition of terms. Official fixes for single cards only illustrate that events differ.　[E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E451](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

> **Note.** Grappling Hook used on a creature that cannot move because the lane is full does not count as a move (E453). Cards received from Blackmail count as drawn (E451).

**602.2** Triggering means that the condition of the reaction is met. Resolution means the application of its instructions. These concepts describe the order of results and do not presuppose a particular implementation of a queue.

> **Inferred.** Editorial definition. The Treasure Hunt patch note only illustrates that meeting a condition and resolving can be apart.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**602.3** When ties the reaction to the named event. This word does not set a single order for all cards. For Beast Form and Companion Harbinger on the destruction of a rune, the moment is established in 703.3. For the play of an action and the destruction of a Ward, the moment at which When resolves is not established by a general rule. See 602.4b, 602.4c and 602.6.

> **Inferred.** Editorial generalisation: an official note shows that a When ability could resolve after the effect. The open cases are stated as not established.　[A01](https://legends-decks.com/archives/30443) · [H02](https://en.uesp.net/wiki/Legends:Patch/1.66.0)

**602.4** After places the resolution of the reaction at the moment after the named event. The boundaries of the event are established for individual cards. For Relentless Raider and Dawnstar Healer the destruction of a rune includes the response granted through Prophecy. See 703.4. For Crystal Tower Crafter, Artaeum Savant and Lillandril Hexmage the play of an action includes the application of its effect. See 602.4a. For the other cards the word After alone establishes neither an order nor requirements for the source.

> **Proven.** Official patch notes changed or confirmed After to fix the moment of resolution. The client code has a separate queue for abilities after a rune. The limit for other cards is editorial.　[R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A01](https://legends-decks.com/archives/30443) · [CC08](TESL_client_code.txt)

**602.4a** For Crystal Tower Crafter, Artaeum Savant and Lillandril Hexmage, the ability with the condition After you play an action resolves after the effect of the action is applied. The abilities of Chanter of Akatosh and Innkeeper Delphine are marked as After. Chanter takes into account the board state after the action. See 603.3a. The order for Delphine when a Dragon is played is not established.

> **Proven.** Official notes for these cards, and recordings show Hexmage acting after the effect. The open point about Delphine is stated as such.　[A01](https://legends-decks.com/archives/30443) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [A03](https://legends-decks.com/archives/31059)

> **Example.** If Ice Storm destroys a Crystal Tower Crafter with 3 health, the buff for the action does not save it.

**602.4b** For an ability with the condition When you play, the order of its result and the effect of the played card is not established by a general rule.

> **Unknown.** The rule itself says that no general order is established.　[A01](https://legends-decks.com/archives/30443) · [J07](https://tesl-decks.com/en/cards/auridon-paladin-bm)

> **Example.** Before update 1.63 Crystal Tower Crafter had the condition When, and it received the buff only after the effect of the action. Replacing the word with After did not change the behavior.

**602.4c** The ability of Swindler’s Market resolves before the effect of the free action that triggered it is applied. If the same player also has Lillandril Hexmage in play, the order is: Market, the effect of the action, Hexmage.

> **Proven.** Seen in several recordings of the original client. The order with Hexmage is seen only before 2.11.　[E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E29](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30](https://www.youtube.com/watch?v=s57llLpZSGk) · [E126](https://www.youtube.com/watch?v=UBHUnesIGf4&t=1041s)

> **Example.** The opponent has 15 health. The player plays a free Debilitate with Market and Hexmage in play. Market leaves the opponent at 14, then Debilitate weakens the creatures and two of them die, then Hexmage deals its 2 damage (E28).

**602.5** A change of controller by an action does not give the new controller the reaction of Artaeum Savant or Lillandril Hexmage to the play of the stealing action itself.

> **Proven.** Publisher's 2.7 patch notes state this fix for both cards.　[A05](https://legends-decks.com/archives/30865) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**602.6** A reaction to the destruction of a Ward requires that the Ward be destroyed. Stealing a Ward with the ability of Ahnassi does not destroy it and does not cause such a reaction.

> **Proven.** The 1.63 patch note says Ahnassi takes a Ward without destroying it. A player reported the opposite for the 2016 beta (E357).　[H01](https://en.uesp.net/wiki/Legends:Patch/1.63) · [E407](https://discord.com/channels/186207370303504384/186207370303504384/214098024488501248) · [E357](https://discord.com/channels/186207370303504384/186207370303504384/231071851382571008)

**602.7** Arcanaeum Librarian receives the buff for a drawn card even if that card is then discarded.

> **Proven.** Publisher's patch note of 1.70.0 as retold by UESP. It concerns this one card.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

### 603. Source, target and magnitude of an effect

**603.1** The source of an ability is the card to which the ability belongs. The target is the object or player chosen for the effect. The card that caused the event and the source of the reacting ability may differ.

> **Inferred.** Editorial definition of source and target. No source states it.

**603.2** If an instruction prescribes that a creature deal damage, the specified creature is considered the source of that damage.

> **Inferred.** Follows from written puzzle solutions and one card text. No recording or developer statement gives the general rule.　[H51](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [RM02](https://tesl-decks.com/en/cards/renegade-magister-sn)

> **Example.** In the solution of puzzle C03, Twin Lamps Consul with Lethal is moved through Archer’s Gambit and deals 1 damage to a 6/6 Mountain Tyrant. Tyrant is destroyed.

> **Example.** Renegade Magister deals its own additional damage after the damage of the action. When the source is checked, these two cases of damage are distinguished. See B-920.

**603.3** If different parts of an effect refer to a value and to the board state, the moment at which each condition is checked is established separately.

> **Inferred.** Editorial principle drawn from the two Chanter of Akatosh fixes.　[A03](https://legends-decks.com/archives/31059) · [A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

**603.3a** Chanter of Akatosh takes into account the cost of the action when it is played. Whether a slot is free is checked at the time of the summon.

> **Proven.** Official patch notes: the cost is locked in at casting, and a slot freed by the action allows the summon.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A03](https://legends-decks.com/archives/31059)

> **Example.** If both lanes were full, but the action freed a slot and Chanter remained in play, the fact that the lanes were full at first does not prevent the summon.

**603.4** The source leaving play, the loss of its ability and the disappearance of the target are different changes. A consequence established for one of them does not automatically extend to the others.

> **Inferred.** Editorial caution drawn from two different official fixes. No source states it in general.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes)

> **Note.** Since patch 70.1 the Skeleton buff from Bone Colossus is removed when it leaves play (E400).

**603.4a** If a targeted Summon has already been triggered, the source leaving play does not by itself cancel the choice provided for by that Summon, when that choice can still be carried out. For triggering it again see 601.2.

> **Proven.** The 2.3 patch note states that targeted Summon works after the creature has left play. Recordings agree.　[S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [E01](https://www.youtube.com/watch?v=vL63fiSBGEw) · [H67](https://www.youtube.com/watch?v=otTRhd6c8WI) · [V25](TESL_Sun_in_Shadow.html) · [H55](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29)

> **Example.** During Ulfric’s Uprising, Sun-in-Shadow may return to the hand before the search that has already been started is completed. Playing the returned card would create a new Summon.

**603.4b** For the loss of an ability by the source through Silence during a response to the destruction of a rune, 703.4a applies.

> **Inferred.** Editorial cross-reference to 703.4a. The underlying case is stated in the official 2.10 patch notes.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC03](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

**603.4c** Move in Shadows at the end of the turn does not move a creature that has left play by that moment.

> **Proven.** Publisher's patch note of 1.68.0 fixes exactly this for Move in Shadows.　[H08](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**603.5** An ability may consist of successive parts. Whether the consequences of the previous part are carried out between the parts is established for each card separately. See 603.5a.

> **Inferred.** Editorial generalisation from single cards. No source states it.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**603.5a** Hunter-Killers carries out two Battles as two parts. If it is destroyed after the first Battle, the second Battle is not carried out. A creature summoned after the first may become the target of the second Battle.

> **Proven.** Publisher's patch notes: two parts, death by Lethal before the second Battle, and a later creature as a target.　[H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H18](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

**603.5b** Fingers of the Mountain deals three instances of damage in turn. A creature destroyed by the first instance leaves play before the second.

> **Proven.** Seen in one recording: the first creature leaves before the second bolt. Animation order is taken as resolution order.　[H60](TESL_Solo_2023.html)

**603.6** Since version 1.69.0 Treasure Hunt does not interrupt an effect that is being carried out. If the card that completes the Treasure Hunt is drawn in the course of an effect, the ability resolves after that effect is completed.

> **Proven.** Publisher's patch note of 1.69.0 as retold by UESP, with the same two-card example.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

> **Example.** An effect draws two cards, and the first completes the Treasure Hunt. The Treasure Hunt ability resolves after the second card is drawn.

### 604. Several applicable effects

**604.1** If several abilities relate to one event, the game determines the order in which they resolve. A player makes only the choices that are given to them.

> **Proven.** Official patch notes set sort orders. A recording shows two answers in turn. The client code has a comparison for this order; its use is not seen.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E100](https://www.youtube.com/watch?v=Yc5Gm9VdmtA&t=139s) · [CC08](TESL_client_code.txt)

**604.1a** If the condition of two copies of The Night Mother controlled by one player is met by one event, they resolve in turn in the order in which they were played. The first carries out its whole effect, including the draw, before the second begins.

> **Proven.** Seen in one recording of two copies. The comparison in the client code also puts equal cards in the order of play.　[H62](TESL_Solo_2023.html) · [E431](https://discord.com/channels/915948762638221362/915948762638221366/1100516406648389693) · [CC08](TESL_client_code.txt)

**604.1b** The Night Mother triggers as soon as its condition is met by the death of a creature. It does not wait for the end of the turn. If several creatures die at the same time, its effect follows their death.

> **Proven.** Seen in recordings: the support reacts while the death is still animating, and after several deaths at once.　[H74](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75](https://www.youtube.com/watch?v=XH-IGIcR1l8) · [H62](TESL_Solo_2023.html)

**604.2** The resolution of one ability may change the state checked by another. If a special rule sets their relative order, it applies to the specified pair. See 502.3 and 605.

> **Inferred.** Editorial principle that points to other rules. Single official pair fixes only illustrate it.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

> **Note.** With Altar of Despair the new creature enters and carries out its Summon before the Last Gasp of the sacrificed creature, judging by the animation (E94, E93).

**604.3** When several creatures are summoned simultaneously, for the ability of Flamespear Dragon one is considered the last summoned. Position in the lane does not by itself determine this choice.

> **Proven.** Official 2.13 patch notes say the Dragon picks out one last creature in a group summon. The part about lane position is inferred.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

> **Note.** With Raise Dead both creatures enter play before the Summon of the first one is carried out (E131).

**604.4** For an ability that reacts to an event of its own card, the conditions of that ability apply.

> **Inferred.** Editorial principle. Official fixes and a puzzle solution show that cards differ.　[J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H53](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29)

> **Example.** According to the solution of puzzle D07, the ability of Supreme Atromancer that reacts to the summon of another creature also triggers for the Flame Atronach creatures summoned by its own Summon. The inference was obtained by calculation from the written solution.

**604.4a** Swindler’s Market does not react to its own free play.

> **Proven.** Official 1.62 patch note states it for a cost reduced to 0.　[E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**604.4b** A Leafwater Blessing played for free does not return itself in response to the healing that Market gives for that play. Another copy in the discard pile may return.

> **Proven.** Publisher's 1.65.1 patch notes fix the self-return. The part about another copy is inferred.　[J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H05](https://en.uesp.net/wiki/Legends:Patch/1.65.1)

### 605. Order at a summon

**605.1** Lion Guard Strategist grants Ward before the Summon of Fallen Dragon resolves.

> **Proven.** Official 2.12 patch note states this order.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**605.2** East Empire Crafter checks the health of Stalwart Ally taking into account the buff that Stalwart Ally receives from its own ability.

> **Proven.** Official 2.14 patch note states that Stalwart Ally receives the conditional buff.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

**605.2a** High Hrothgar applies its effect after the abilities of Clockwork Dragon and Rift Thane.

> **Proven.** The 2.7 patch note fixes this order for the two creatures.　[S05](https://legends-decks.com/archives/30865) · [H50](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**605.2b** East Empire Crafter gives Trouble Seeker +1/+1 and Guard before the Battle conducted by the Summon of that Trouble Seeker.

> **Proven.** Seen in one recording and required by two written puzzle solutions. A player's prediction disagrees (E319).　[H69](https://www.youtube.com/watch?v=k8si48VnEbk) · [H54](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [E319](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154)

> **Note.** Other cards can react before the entering creature’s Summon: Berserker of the Pale buffs Mulaamnir before his Battle (E98), supports heal before Blackreach Rebuilder (E99).

**605.3** Shalk Fabricant, Nix-Hound Fabricant and Kagouti Fabricant take into account a neutral card created at their summon.

> **Proven.** Official 2.15 patch note fixes this for the three Fabricants.　[S02](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [S01](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/)

> **Note.** Since 2.3 effects that check power or health on summon have other buffs applied first (E471).

**605.4** When there is not enough room, the kind of summon and the restrictions of the effect creating it are taken into account.

> **Inferred.** Editorial generalisation: official fixes show that different cards behave differently when lanes are full.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E469](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3167611029753566696) · [E457](https://web.archive.org/web/20180621161705id_/https://legends.bethesda.net/en/article/2CqOPfim24IaU2QqCEaOkc/game-update-72-patch-notes-may-2-2018)

> **Note.** Raise Dead puts both creatures into the only lane with room; Conscription no longer discards cards it cannot place (E469). Genius Pathmage in a full lane summons into the other (E457).

**605.4a** If the lane of Conjuration Scholar is full, its Frost Atronach may appear in the other lane.

> **Proven.** Official 2.2.1 patch note states it for Conjuration Scholar.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**605.4b** If both lanes are full, Hist Grove is not sacrificed at the start of the turn for a summon that cannot happen.

> **Proven.** Official 2.2.1 patch note: Hist Grove is not sacrificed with no effect when both lanes are full.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E507](https://web.archive.org/web/20171228123236id_/https://legends.bethesda.net/articles/letter-from-the-devs-jan-2017)

**605.5** The Summon of Pact Oathman resolves after it has been fully put into play.

> **Proven.** Publisher's 2.10 patch note as retold by UESP. It concerns this one card.　[H11](https://en.uesp.net/wiki/Legends:Patch/2.10)

**605.6** Wispmother creates copies of the played creature before the Summon of that creature asks for a target. Then the Summon abilities of the original and of the copies resolve in the order of their appearance.

> **Proven.** Seen in one recording: copies appear before the target prompt. The order of the Summons after that is inferred.　[H59](TESL_Solo_2023.html) · [E269](https://discord.com/channels/186207370303504384/186207370303504384/447912624341123085)

**605.6a** Since version 1.59.2 Wispmother does not copy itself, even if its cost is 2.

> **Proven.** Publisher's 1.59.2 patch note as retold by UESP. It speaks of itself, not of another Wispmother.　[H76](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E378](https://discord.com/channels/186207370303504384/186207370303504384/214873850750566400)

**605.6b** Wispmother also copies a creature played through Prophecy on the opponent’s turn.

> **Proven.** Seen in one recording of the client before 2.0. No recording of the final client is cited.　[E10](https://www.youtube.com/watch?v=K37fjiH11HE)

## 7. Game actions and states

### 700. Draw and hand limit

**700.1** In a normal draw the player takes the top card of their deck. If the deck is empty, 701 applies.

> **Inferred.** Editorial definition: no source states that the top card is taken. The empty-deck reference agrees with the client code and a tips article.　[CC02](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2** The normal hand limit is ten cards. If the hand is already full, a normal draw does not add another card to it.

> **Proven.** The client glossary states the limit of ten cards; the client code agrees that a card drawn into a full hand does not stay there.　[H58](TESL_Solo_2023.html) · [CC11](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2a** A card that an effect draws from the deck while the hand is full does not go to the hand. The client shows “Your hand is full”, and the card is burned.

> **Proven.** Recordings show the message and the burned card; a support article and the client code agree and name the discard pile.　[CC11](TESL_client_code.txt) · [N04](https://web.archive.org/web/20200921181835id_/https://help.bethesda.net/app/answers/detail/a_id/38161/~/why-did-the-card-i-drew-disappear-and-not-go-into-my-hand-in-the-elder-scrolls%3A) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E07](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [H65](TESL_Solo_2023.html) · [E238](https://discord.com/channels/186207370303504384/186207370303504384/529887476106657812)

> **Note.** A card burned with a full hand goes to the discard pile (N04, CC11).

**700.3** This limit does not require the hand to be reduced to ten immediately after a double card splits. See 203.

> **Inferred.** Rests on players' reports of hands above ten after a split and a client tip retold by the wiki. No recording shows a split.　[F03](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**700.3a** According to the client glossary, an unplayed card with Prophecy can increase the hand above ten.

> **Proven.** The client’s own glossary and a support article say this. Contradicted for the beta by a player’s memory: E356.　[H58](TESL_Solo_2023.html) · [N03](https://web.archive.org/web/20200921180502id_/https://help.bethesda.net/app/answers/detail/a_id/35431/~/why-was-my-opponent-able-to-have-more-than-10-cards-in-their-hand-in-the-elder) · [E377](https://discord.com/channels/186207370303504384/186207370303504384/215536857679790080) · [E69](https://discord.com/channels/186207370303504384/233312983734943744/432841884269019139) · [E356](https://discord.com/channels/186207370303504384/186207370303504384/218459687580860416)

> **Note.** Recordings show hands far above ten; cards that Mecinar puts into the hand appear, by inference, not to be held to the limit (H65).

**700.4** When the hand is full, a Leafwater Blessing that should return on healing stays in the discard pile. Salvage returns no more copies than there are free slots.

> **Proven.** The official 2.10 note and a hotfix announcement say these two effects do not add cards to a full hand.　[L06](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L03](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04](https://legends-decks.com/archives/31218)

### 701. Empty deck · Out of Cards

**701.1** If a player must draw a card from an empty deck and has an intact rune, one intact rune is destroyed.

> **Proven.** Seen in recordings of the original client and read in its code; an official note agrees.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**701.1a** No new draw is carried out for the destruction of a rune under 701.1. The remaining runes are not destroyed automatically by the same attempt.

> **Proven.** The official 2.6 note states there is no repeated draw; the client code and recordings agree that one rune goes per attempt.　[CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe)

**701.1b** A full hand does not cancel 701.1 and 701.2.

> **Proven.** Recordings show Out of Cards resolving with ten cards in hand.　[E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [E02](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [CC02](TESL_client_code.txt) · [E16](https://steamcommunity.com/app/364470/discussions/0/3109141414219557899/)

> **Note.** Out of Cards also lowers health to the threshold of the destroyed rune (48 to 20 with four runes left); with no rune left, health drops to 0 (E528, CC02).

**701.1c** 701.1 and 701.2 apply to every draw for which the deck has no card, once for each such draw, whether it is the normal draw or a card’s effect. For Lockpick this has been so since version 1.66.0; for Thieves Guild Recruit, Fate Weaver and Nahkriin, since version 1.69.0.

> **Proven.** The client code applies the rule once for each missing draw, whatever caused it; official notes repair single drawing cards in the same way. A draw action can have the rule switched off; whether any card does is not known.　[CC02](TESL_client_code.txt) · [E50](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [E49](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [E455](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861751) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553)

**701.2** If there were already no intact runes before the draw attempt, 104.3b applies, subject to 104.4.

> **Proven.** Read in the client code and seen in recordings where health drops to 0 once no rune is left.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

> **Example.** A player has one rune and no cards in the deck. The first draw attempt destroys the rune. Only the next attempt, without a rune, satisfies the condition of 104.3b.

### 702. Runes

**702.1** The starting rune thresholds are 25, 20, 15, 10 and 5 health. When health drops to a threshold or below it, the corresponding intact rune is destroyed.

> **Proven.** Recordings show runes destroyed at these thresholds; a support article and the wiki agree.　[H63](TESL_Solo_2023.html) · [E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](TESL_Solo_2023.html) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2** Each intact rune that is crossed is counted once. Later healing does not restore destroyed runes.

> **Proven.** A recording shows that after healing, crossing the same threshold again draws no card.　[H64](TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2a** A rune restored while its owner’s health is already below that rune’s threshold stays intact until that player next loses health.

> **Proven.** Seen in one recording: a rune restored at negative health stays until the next loss of health.　[H79](https://www.youtube.com/watch?v=fBi3BqqJ3_4)

**702.2b** Since version 2.10, if a player takes fatal damage and is healed out of it, the runes crossed by that damage are destroyed and the player draws the cards for them.

> **Proven.** Stated in the official 2.10 patch note. There is no client recording.　[H95](https://en.uesp.net/wiki/Legends:Patch/2.10)

> **Example.** A player has 26 health. After 7 damage, 19 remains. If both runes at 25 and 20 are intact, both are destroyed.

**702.3** For each destroyed rune its owner normally draws a card. The exception for Out of Cards is given in 701.1a.

> **Proven.** Recordings show a card drawn for a destroyed rune; the Out of Cards exception is in the client code and an official note.　[E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](TESL_Solo_2023.html) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**702.4** If an ability requires only that a rune be destroyed, destruction by damage from a special lane also qualifies. If a friendly creature is specified, that creature itself must destroy the rune.

> **Proven.** The official 2.12 note states the part about special lanes. The part about a specified friendly creature is inferred.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**702.5** If an effect requires a rune of a player to be destroyed and that player has no intact runes, that player’s health is reduced to zero, and 104.3a applies, subject to 104.4 and The Mechanical Heart. For a draw from an empty deck, 701.2 applies.

> **Inferred.** An official post on Lyris Titanborn and a developer’s answer on The Ultimate Heist say that such a player loses. That health is reduced to zero, and the part about The Mechanical Heart, rest on the reference wiki and players.　[E187](https://discord.com/channels/186207370303504384/186207370303504384/636242643348750366) · [E169](https://discord.com/channels/186207370303504384/360856235676925952/563462855685308489) · [H23](https://en.uesp.net/wiki/Legends:Runes) · [E14](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E15](https://en.uesp.net/wiki/Legends:The_Ultimate_Heist) · [E68](https://discord.com/channels/186207370303504384/233312983734943744/699606508043894885)

> **Example.** The opponent has 40 health and no intact runes. The Ultimate Heist reduces the opponent’s health to zero and still steals a card.

### 703. Rune response · Prophecy

**703.1** When a player draws a card with Prophecy for the destruction of a rune, they may play it immediately for free. If they do not, the card normally stays in the hand.

> **Proven.** Recordings show the immediate play; a support article says that it costs nothing; the glossary shows an unplayed card in hand.　[E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [H58](TESL_Solo_2023.html) · [E472](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3316234163929076582) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.1a** The client has the prompt “REACTION” for the pending decision. The decision is limited in time. See 107.2.

> **Proven.** The prompt is in the client's text file and the timer in patch notes. The link of the prompt to Prophecy is read from the string's internal name.　[E33](TESL_client_strings.txt) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64)

**703.1b** A card drawn for a rune and played through Prophecy is taken to have been drawn. An ability that applies to a card when it is drawn is taken to apply to that card.

> **Inferred.** A generalisation from three official fixes of single cards; no source states the general rule.　[E51](https://en.uesp.net/wiki/Legends:Patch/2.3) · [H39](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40](https://en.uesp.net/wiki/Legends:Patch/2.11)

**703.1c** Since version 2.6.1, Seducer Darkfire also prevents a card of the chosen cost from being played through Prophecy.

> **Proven.** Stated in the official 2.6.1 patch note. There is no client recording.　[E52](https://en.uesp.net/wiki/Legends:Patch/2.6.1)

**703.2** The immediate play is also allowed on the opponent’s turn. The mandatory conditions for choosing a target and a slot still apply. A normal draw of a card with Prophecy does not give this permission.

> **Proven.** Recordings show a Prophecy played on the other player's turn. The parts about targets, slots and a normal draw are inferred.　[E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.3** When an enemy rune is destroyed, an applicable Beast Form changes the creature before the response through Prophecy. Companion Harbinger gives friendly Werewolves +1/+1 before that response.

> **Inferred.** The Beast Form order is inferred from its When wording and players' reports. The Companion Harbinger part is stated in the official 1.66.1 note.　[R01](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [E341](https://discord.com/channels/186207370303504384/186207370303504384/330024306329255936) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

**703.4** The additional damage of Relentless Raider and the healing of Dawnstar Healer for that rune are carried out after the opportunity to play the Prophecy has been given and the chosen response has been completed.

> **Proven.** Official notes moved both abilities to After for a Prophecy response; recordings show the chain waiting.　[R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E105](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s)

**703.4a** If during such a response the source is deprived of the relevant ability through Silence, the ability is not carried out for that rune.

> **Proven.** Stated in the official 2.10 patch note.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

> **Example.** A player responds to the destruction of a rune and applies Silence to Relentless Raider. The damage that has already destroyed the rune stands. There is no additional point of damage from Raider for it.

> **Note.** Rule 703.4a is established for Silence. The outcome when the source is destroyed, returned to hand or changes controller during a rune response is not fixed by a developer statement. See B-929.

### 704. Wounding, healing and restrictions

**704.1** A creature can become Wounded because of damage or a negative health modifier. Leaving play removes Wounded.

> **Proven.** The client glossary defines Wounded this way; an official note says that leaving play removes it.　[N20](TESL_client_strings.txt) · [E34](TESL_client_strings.txt) · [E473](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2462808914513937186) · [E474](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2480825216207337357) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

> **Note.** Since 2.7, later buffs do not remove the Wounded status caused by a health penalty (E474).

**704.2** Heal removes damage within the creature’s current maximum health. A stat penalty remains in place.

> **Proven.** The client glossary says that a healed creature is restored to full health. That a stat penalty stays rests on the reference wiki.　[N20](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal)

**704.3** Regenerate restores health at the start of the controller’s turn. An active penalty from a Curse remains in place.

> **Proven.** The client glossary says this. That a Curse stays rests on the reference wiki.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**704.4** A normal Shackle deprives the creature of its next opportunity to attack on its own turn. It ends at the end of a turn in which the creature missed an attack because of it. A permanent Shackle is not removed when the normal duration expires.

> **Proven.** The client glossary states the normal Shackle and its end. A lasting permanent Shackle is seen in a recording.　[N20](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle) · [E334](https://discord.com/channels/186207370303504384/186207370303504384/378935721030975489) · [E119](https://www.youtube.com/watch?v=mgCSbcc1UC8&t=115s) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes)

> **Note.** Dres Renegade removes the permanent Shackle of Vigilant Ancestor only while Dres Renegade is in play; it returns when Dres Renegade leaves (E518).

**704.5** Silence removes abilities, items, stat modifiers, Cover and Shackle. It does not heal damage; for a lost health bonus see 704.5c.

> **Proven.** The client glossary names items, stat mods, abilities, Keywords and Cover; the client code agrees. Shackle rests on the reference wiki; that damage stays, on the code (CC06). In the code, changes of cost, power and health stored as permanent stay; which cards make them is not known.　[N20](TESL_client_strings.txt) · [CC12](TESL_client_code.txt) · [CC06](TESL_client_code.txt) · [N06](https://web.archive.org/web/20200921180330id_/https://help.bethesda.net/app/answers/detail/a_id/35443/~/why-did-one-of-my-creatures-lose-both-its-abilities-and-keywords-when-it-was) · [U08](https://en.uesp.net/wiki/Legends:Silence) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [E380](https://discord.com/channels/186207370303504384/186207370303504384/214501310970593281)

> **Note.** Two official fixes show that a silenced creature can still receive later buffs and regain stolen Keywords (E477, E448).

**704.5a** When keywords are granted and Silence is applied at the same time, the keywords are granted first, then Silence is applied.

> **Proven.** Stated in the official 1.69 patch note.　[E452](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [T02](https://legends-decks.com/archives/30854)

**704.5b** While Umaril’s controller has a Keeper of Whispers in play that is not Silenced, Umaril the Unfeathered returns without Silence and can return again. If that Keeper of Whispers is Silenced, Umaril enters play and is then Silenced.

> **Proven.** A recording of the original client shows both cases. The register notes an opposite result in K04.　[V26](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K04](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/)

**704.5c** When a bonus to maximum health is lost, through Silence or in any other way, current health is lowered to the new maximum only if it is above it. Otherwise current health does not change.

> **Proven.** Client code of 2.5.2 and 2.17.0; players’ examples from 2017 to 2024 give the same results. There is no recording.　[CC06](TESL_client_code.txt) · [E64](https://discord.com/channels/186207370303504384/233312983734943744/584643112022835201) · [E170](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [E249](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E314](https://discord.com/channels/186207370303504384/186207370303504384/336844994818080768)

> **Example.** A 1/1 creature has been buffed to 3/3 and has taken 2 damage, so 1 health is left. After Silence it is a 1/1 at full health. Had it taken no damage, it would also be a 1/1.

### 705. Destruction, sacrifice and banish

**705.1** A destroyed creature normally goes to the discard pile. Last Gasp triggers when a creature with that ability is destroyed.

> **Proven.** The client glossary says that Last Gasp triggers when the card is destroyed; screenshots and official notes show dead cards in the discard pile.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E477](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2451574645855155847)

**705.2** With Sacrifice the player destroys their own card. If a creature with Last Gasp is destroyed in this way, 705.1 applies.

> **Proven.** The client glossary defines Sacrifice as destroying your own card, and Last Gasp as triggering on destruction. Recordings show sacrificing.　[N19](TESL_client_strings.txt) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [H64](TESL_Solo_2023.html) · [H63](TESL_Solo_2023.html)

**705.3** Banish removes a card from the game. Banish in itself does not satisfy a destruction condition.

> **Proven.** The client glossary says that a banished card is removed from the game. That this is not destruction is inferred.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E198](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [U18](https://en.uesp.net/wiki/Legends:Consume)

> **Note.** Banish still counts as leaving play: Umaril hit by Cast Into Time appears in the other lane with Silence. The frames do not show the text of the card (E125).

> **Note.** By players’ words and screenshots, Banish through Slay does not cancel Last Gasp: the creature dies, Last Gasp triggers, then the card leaves the discard pile (E414).

**705.4** With Consume the chosen card is removed from the player’s own discard pile. There is no second destruction.

> **Proven.** The client glossary says this. That there is no second destruction is inferred.　[N19](TESL_client_strings.txt) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [H63](TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

**705.4a** The choice of a card for Consume can be canceled. The creature whose Summon offered Consume stays in play, the magicka spent is not returned, and Consume is not carried out.

> **Proven.** Seen in recordings: the Consume window is closed with Cancel and nothing is consumed. The click itself is not visible.　[H63](TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s) · [E123](https://www.youtube.com/watch?v=AE6eFBwU1-E&t=149s)

### 706. Change, replacement and copying

**706.1** With Change, damage taken, items and modifiers are kept. Beast Form is a kind of Change.

> **Proven.** Patch 1.63 says that Change keeps damage, items and modifications; the client glossary says that Beast Form changes the creature.　[E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [N21](TESL_client_strings.txt) · [U11](https://en.uesp.net/wiki/Legends:Change) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

> **Note.** Whiterun Protector still gains Guard when its Beast Form triggers under Arrest (E166).

> **Note.** By one frame and players’ words, Underforge used on Aela the Huntress makes her a Werewolf but gives no Beast Form bonus (E429).

> **Note.** A card that changes form after becoming a werewolf keeps the Werewolf creature type (E512).

**706.2** A copy of a card has none of the stat changes or added Keywords of the original. Its other properties, and any exception, are determined by the copying effect. Summoning by name is governed by 200.2.

> **Proven.** The client glossary states the first sentence. The second is drawn from single cards.　[N19](TESL_client_strings.txt) · [Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [X06](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes)

> **Note.** Dark Rebirth does not permanently copy ongoing immunity, and copied custom Fabricants keep their text (E515).

**706.3** With Transform the former creature is replaced by a new one without the former items and modifiers. If the new creature has Summon, that ability is carried out.

> **Proven.** The client glossary and patch 1.63 describe Transform as replacement by a new creature that plays its Summon. Contradicted by a player's memory: E149.　[H58](TESL_Solo_2023.html) · [E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E149](https://discord.com/channels/186207370303504384/186207622909788161/814557671247708191)

> **Note.** A creature transformed into one with a static ability, such as Hist Speaker or Covenant Marauder, gets that ability (E514).

**706.3a** For Cover on Transform in the Shadow Lane see 402.4a.

> **Inferred.** A cross-reference to 402.4a; it states nothing of its own.

### 707. Searching for and creating cards

**707.1** A search of a deck can find only a card that is in the specified deck and meets the search conditions. Creating a card does not require it to be in the deck.

> **Inferred.** An editorial definition of searching and creating. The client text on Created cards fits the second sentence; no source states the whole rule.　[Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [E34](TESL_client_strings.txt)

**707.2** Being of the Atronach type is sufficient for the corresponding type check. The set of possible results of random generation is determined separately for the creating effect.

> **Inferred.** Drawn from a few cards and patch lines about the Atronach type. No source states what each random pool contains.　[Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y12](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11](https://tesl-decks.com/en/cards/alfiq-conjurer-vD) · [Y01](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

> **Example.** High Rock Summoner creates a card in hand. Conjuration Tutor checks a summon. Having the Atronach type does not guarantee that a card can be obtained through High Rock Summoner.

**707.3** If there is no suitable card, the result that the effect specifies for that case applies.

> **Inferred.** An editorial generalisation: each effect names its own result when nothing fits. No source states it as a rule.　[Y13](https://legends-decks.com/archives/30402)

**707.3a** When there is no suitable creature for Chanter of Akatosh, a special 0/1 Sweet Roll with cost 1 may appear. This does not establish the original cost of the action.

> **Inferred.** Rests on the reference wiki and players' reports. No official text or recording shows the fallback for Chanter of Akatosh.　[Y13](https://legends-decks.com/archives/30402) · [Y14](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y15](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y37](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**707.3b** When there is no suitable neutral creature, Cog Collector summons Ancient Giant, taking into account the number of Pilfer triggers. In the Madness lane a creature with cost 12 transforms after Pilfer into an Ancient Giant with cost 13.

> **Inferred.** The 2.14 patch note states that a 12-cost creature in the Madness lane becomes a 13-cost Ancient Giant. The Cog Collector fallback itself is not quoted.　[Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

## 8. Keywords and mechanics

### 800. Ward, Lethal and Breakthrough

**800.1** Ward prevents the first instance of damage that the creature would take, and disappears. Later instances of damage are checked separately.

> **Proven.** The client glossary defines Ward this way, and the client code agrees.　[H58](TESL_Solo_2023.html) · [CC09](TESL_client_code.txt)

> **Note.** A player can have Ward too, for example from Tel Vos Magister (E458).

**800.2** Lethal destroys a creature to which a source with Lethal has dealt damage. If all the damage is prevented, Lethal does not destroy the target.

> **Proven.** The client glossary defines Lethal. That fully prevented damage does not destroy follows from its wording about damaged creatures.　[H58](TESL_Solo_2023.html)

**800.2a** Lethal also applies to the damage that a creature deals with its own Summon.

> **Proven.** The client glossary says Lethal works through combat or other abilities. Summon damage is not named separately.　[H58](TESL_Solo_2023.html)

**800.3** When an attacking creature with Breakthrough deals damage to a creature, the excess over the target’s remaining health is dealt to its controller.

> **Proven.** The publisher's definition in patch 1.64, matched by the client code.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt)

**800.3a** The return blow of a defending creature does not carry over the excess. Lethal does not lower the threshold for calculating the excess. If Ward prevented the whole blow, there is no excess.

> **Proven.** Patch 1.64 says Breakthrough does not apply when defending; the code supports the Ward part. The part about Lethal rests on the reference wiki.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

> **Note.** A creature with Breakthrough made to Battle on its opponent’s turn dealt no excess damage to the opponent (E137).

**800.3b** For an action with Breakthrough the excess is calculated separately for each target that is damaged.

> **Inferred.** Only the client code shows that the excess is counted for each target and not only on an attack. A card that gives Breakthrough to actions fits this.　[CC09](TESL_client_code.txt) · [PC17](https://tesl-decks.com/en/cards/ancano-aA) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough) · [N21](TESL_client_strings.txt)

> **Example.** The attacker has 5 power, Lethal and Breakthrough. The target has 3 health. Without other effects the opponent will take 2 damage. If the target is protected by Ward, it will survive the blow and the opponent will take no damage.

### 801. Drain, Pilfer and Slay

**801.1** On the turn of the source’s controller, Drain restores health to that controller equal to the damage dealt by the source.

> **Proven.** The client glossary states it; the client code and two screenshots agree.　[H58](TESL_Solo_2023.html) · [CC09](TESL_client_code.txt) · [E413](https://discord.com/channels/915948762638221362/915948762638221366/1033345578958073898)

**801.2** Pilfer triggers when a creature with Pilfer deals damage to the opponent, including outside an attack or through Breakthrough. Damage to a creature alone is not enough.

> **Proven.** The client glossary speaks of any damage to your opponent; patch notes show Pilfer through Breakthrough.　[N21](TESL_client_strings.txt) · [B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [B10](https://legends-decks.com/archives/30437) · [E423](https://discord.com/channels/915948762638221362/918993525939523624/1005221502691594281) · [E342](https://discord.com/channels/186207370303504384/186207370303504384/388101363877281792)

**801.2a** The death of Pack Leader when Pilfer triggers through Breakthrough or Skooma Underboss does not prevent the summon of Young Wolf.

> **Proven.** Stated in the publisher's patch notes 2.13.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

**801.3** For Slay the creature must destroy another creature on its controller’s turn. That creature may be friendly or enemy. A kill outside combat also counts.

> **Proven.** The publisher's announcement and patch 1.63 state it; the client code agrees.　[E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E53](https://en.uesp.net/wiki/Legends:Patch/1.63) · [CC03](TESL_client_code.txt) · [E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903)

**801.3a** If two creatures have destroyed each other, the condition is checked separately for each, taking into account whose turn it is. The death of Night Talon Lord at the same time as its victim does not cancel its Slay.

> **Proven.** The note of patch 1.65 says that the Slay of Night Talon Lord triggers even if it dies at the same time; the client code agrees. Against it, for the old client: a clip with a granted Slay (E561) and players’ words (E359, E348).　[B10](https://legends-decks.com/archives/30437) · [CC03](TESL_client_code.txt) · [E358](https://discord.com/channels/186207370303504384/186207370303504384/227913404948545536) · [E561](https://www.twitch.tv/justalazygamer/clip/CrackySpikyDelicataOMGScoots) · [E359](https://discord.com/channels/186207370303504384/186207370303504384/285757132073205762) · [E348](https://discord.com/channels/186207370303504384/186207370303504384/336420879221260288)

**801.3b** Destroying itself, destroying a support and discarding a card do not satisfy the Slay condition.

> **Proven.** The publisher says Slay needs another creature. For supports and discards there is also a patch 2.2 line known only as quoted by a player.　[E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903) · [CC03](TESL_client_code.txt) · [E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E288](https://discord.com/channels/186207370303504384/186207370303504384/495091614700666880) · [E148](https://discord.com/channels/186207370303504384/186207622909788161/494739854668595202)

> **Example.** In puzzle N10 the wielder of Quicksilver Crossbow kills another friendly Morag Tong Aspirant. Slay is carried out for the wielder. If the wielder destroys itself, 801.3b applies.

> **Note.** Before patch 2.8 a creature that destroyed itself could trigger its own Slay (E500).

### 802. Rally and Veteran

**802.1** When a creature attacks, each Rally on it gives a random creature in the controller’s hand +1/+1. If there is only one creature in the hand, it receives all such buffs.

> **Proven.** The client glossary says this. Several Rally on one creature rest on the reference wiki.　[N21](TESL_client_strings.txt) · [U15](https://en.uesp.net/wiki/Legends:Rally) · [E300](https://discord.com/channels/186207370303504384/186207370303504384/517181198519500801)

**802.2** Veteran gives its bonus after the first attack if the creature survived it.

> **Proven.** The client glossary says this; a recording shows the marker after an attack.　[N21](TESL_client_strings.txt) · [U14](https://en.uesp.net/wiki/Legends:Veteran) · [E136](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

**802.3** Gaining a keyword it already has again does not give Manic Jack another +1/+1. Gaining a new keyword can also buff it while it is outside play.

> **Proven.** The publisher's patch notes 2.7 state both parts. Contradicted by a player's memory: E220.　[Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E220](https://discord.com/channels/186207370303504384/186207370303504384/1209136244618170368)

### 803. Betray and Plot

**803.1** After playing an action with Betray, the player may sacrifice a creature of their own to play that action again. Legal targets are chosen for the repeated play.

> **Proven.** The publisher's articles describe Betray. Choosing new targets for the repeat has no direct source here.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [E517](https://web.archive.org/web/20181125164328id_/https://legends.bethesda.net/en/article/8wRqlkUnCgSoUMqCykmqs/the-elder-scrolls-legends-2-4-patch-notes)

> **Note.** Betray is still offered when the action itself fills your lanes (E456, E475).

**803.1a** The repeat under Betray is available once. The repeated play also counts as playing an action for applicable abilities that are still in play.

> **Proven.** The publisher limits the repeat to once. The part about counting as playing an action rests on the wiki and players.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E11](https://en.uesp.net/wiki/Legends:Betray) · [E73](https://discord.com/channels/186207370303504384/620315959730765846/634413261168574484) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

**803.1b** No magicka is spent on the repeated play. A cost change that applied only to the first play does not pass to the repeat; cost changes in effect for all actions or all cards are counted.

> **Inferred.** Rests on the reference wiki alone; there is no recording.　[E11](https://en.uesp.net/wiki/Legends:Betray)

> **Note.** Barilzar’s Tinkering cannot Betray your last creature (E517); since 2.6 you may sacrifice the only one after transforming it if there is an enemy creature (Y37).

**803.2** Plot requires that this player has previously played another card on the same turn. The mere summon of another card by an effect does not satisfy this condition.

> **Proven.** The client glossary says this. That a mere summon does not count is drawn from patch 71 and a player.　[N21](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E324](https://discord.com/channels/186207370303504384/186207370303504384/432354625270841344)

> **Note.** Balmora Puppeteer gets +1/+1 even when the card that summons her is the one that would activate her Plot that turn (E518).

### 804. Exalt, Empower and Shout

**804.1** When playing a creature with Exalt, the player may pay the specified additional cost. If they do, the Exalt effect is applied and the creature gains the Exalted status.

> **Proven.** The client glossary says this.　[N21](TESL_client_strings.txt) · [U22](https://en.uesp.net/wiki/Legends:Exalt) · [X11](https://legends-decks.com/archives/29387) · [E154](https://discord.com/channels/186207370303504384/186207622909788161/1298299007814205452)

**804.1a** Temple Patriarch separately triggers the Exalt of friendly creatures without the normal additional payment. The condition of Vivec’s protection is checked under 104.4.

> **Inferred.** The card texts are known only from card catalogues. That no payment is needed follows from the wording.　[PC06](https://tesl-decks.com/en/cards/temple-patriarch-qi) · [X11](https://legends-decks.com/archives/29387)

**804.2** Each separate dealing of damage to the opponent increases an applicable Empower for this turn.

> **Proven.** The client glossary and patch 2.9 define Empower; a recording shows two separate hits giving two steps.　[H58](TESL_Solo_2023.html) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [H62](TESL_Solo_2023.html)

> **Example.** Two hits of 20 damage each from two copies of The Night Mother reduced the cost of Spoils of War in hand from 5 to 4 and to 3: the total is minus 2 for two dealings of damage, not for forty points of damage. Both reductions are shown after the start of the second trigger (00:36,3 and 00:37,5). The attribution of each step to its own hit is an inference.

**804.3** Playing a Shout raises the level of the other copies of that Shout. The maximum level is level three.

> **Proven.** The client glossary says this. The third level as the last one rests on the reference wiki.　[N21](TESL_client_strings.txt) · [U23](https://en.uesp.net/wiki/Legends:Shouts)

### 805. Wax, Wane and Mobilize

**805.1** In the normal cycle Wax is active on odd turns, Wane on even turns.

> **Proven.** Stated in the publisher's patch notes 2.11.　[E519](https://web.archive.org/web/20190630020505id_/https://legends.bethesda.net/en/article/c4KdbrBH2EINvGELZT0An/the-elder-scrolls-legends-2-11-patch-notes) · [U21](https://en.uesp.net/wiki/Legends:Wax_and_Wane)

**805.2** Mobilize allows an item to be played to an empty lane. A 1/1 Recruit is then summoned and is equipped with that item. The player plays the item and summons the Recruit.

> **Proven.** Patch 2.9 and a developer diary state it.　[E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E397](https://web.archive.org/web/20201107225742/https://legends.bethesda.net/en/article/5Tg22iag2BluIwDATa0QQB/alliance-war-developer-diary-making-mobilize)

> **Note.** The creature type of the Recruit depends on the Mobilize card that summons it (E397).

### 806. Treasure Hunt

**806.1** Treasure Hunt counts suitable draws on the turn of the creature’s controller. The list can be completed over several turns.

> **Proven.** The client glossary states it.　[H58](TESL_Solo_2023.html)

**806.2** The reward is given once. When the creature leaves play, the accumulated progress is reset.

> **Proven.** The client glossary says the reward comes once; patch 2.4 says leaving play resets the progress.　[H58](TESL_Solo_2023.html) · [Y36](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

**806.3** If the first card in a single draw of two cards completes the list, the reward is given after the second card is drawn.

> **Proven.** Stated in the patch notes of 1.69.0.　[T02](https://legends-decks.com/archives/30854)

### 807. Other terms of the client

**807.1** The rules of this section repeat the client’s own descriptions of terms that have no section of their own. They are client text, not observations of behavior.

> **Inferred.** An editorial statement about where the section's wordings come from.　[E34](TESL_client_strings.txt)

**807.2** Assemble. The player chooses a bonus. It is given to the creature with Assemble and to all Factotums in that player’s hand and deck.

> **Proven.** Client text. A recording shows a deviation with Bedeviling Scamp that reads as a client error: E90.　[E34](TESL_client_strings.txt) · [E90](https://www.youtube.com/watch?v=3Bb6UcboK8k&t=4s)

**807.3** Indestructible. A card with Indestructible cannot be destroyed or returned to the hand.

> **Proven.** Client text.　[E34](TESL_client_strings.txt)

**807.4** Plunder. To Plunder is to destroy a friendly rune.

> **Proven.** Client text.　[E34](TESL_client_strings.txt)

**807.5** Replace. A creature is removed from the game, and a new creature is summoned in its place. The new creature triggers its own Summon abilities, but other cards do not respond to its summon.

> **Proven.** The client glossary says this in full.　[N19](TESL_client_strings.txt) · [E34](TESL_client_strings.txt)

**807.6** Created. A created card is a card put into a player’s hand that does not come from that player’s deck. See 707.

> **Proven.** Client text.　[E34](TESL_client_strings.txt)

**807.7** Keywords. Where a text speaks of keywords in general, the client lists Breakthrough, Charge, Drain, Guard, Lethal, Rally, Regenerate and Ward. For items the list also has Mobilize.

> **Proven.** Client text.　[E34](TESL_client_strings.txt)

**807.8** Immortal. The client has a status with this name and the description “You can’t lose the game.” According to the reference wiki, Vivec’s ability gives the player this effect (H20). See 104.4.

> **Proven.** The status name and description are client text. That Vivec gives it rests on the reference wiki.　[E34](TESL_client_strings.txt) · [H20](https://en.uesp.net/wiki/Legends:Vivec)

**807.9** Invade. To Invade is to upgrade the player’s Oblivion Gate of the highest level. If the player has no Oblivion Gate, one is summoned in the right lane. For the levels of the gate see A-710.

> **Proven.** The client glossary says this; the developers’ article of 27.09.2019 describes the same.　[N23](TESL_client_strings.txt) · [E396](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [Y22](https://legends-decks.com/archives/29067)

> **Note.** A player says that with the right lane full the Oblivion Gate is summoned in the left lane (E209). It is a single remark with no test; no recording was found.

**807.9a** If several of the player’s Oblivion Gates have the same highest level, Invade upgrades the gate in the right-most lane; of several such gates in one lane, the left-most.

> **Proven.** The official post of 21.11.2019 says this; it was read in the embed of a Discord message. No recording of the choice was found.　[E56](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539)

**807.10** Inspire. The client file has a term Inspire with the same description as Rally (802.1). The client glossary recorded in 2023 does not list it.

> **Proven.** Client text and a recording of the glossary. Whether any card of the released game had Inspire is not established.　[N23](TESL_client_strings.txt) · [N24](TESL_Solo_2023.html)

**807.11** Frenzy. By the client file, a creature with Frenzy must attack during its turn, or it is destroyed at the end of that turn. The client glossary recorded in 2023 does not list Frenzy.

> **Proven.** Client text and a recording of the glossary. No card with Frenzy was found, and the behavior was not observed.　[N23](TESL_client_strings.txt) · [N24](TESL_Solo_2023.html)

## Index of terms

**Action** · 302　When an action is played, its instructions are carried out. The summon, dealing of damage, draw and other events stated in them are checked separately.

**Activate** · 304.2　Abilities with Activate are used at the player’s choice. A normal ability of this kind can be used once on each of the player’s own turns if the required charges are available.

**After** · 602.4　Indicates that the reaction resolves after the named event. The limits of the event are established for individual cards: for a rune response see 703.4, for the play of an action 602.4a.

**Arena** · 108.2　A mode in which the player drafts a deck of 30 cards and plays a run with it: Solo Arena against the computer, Versus Arena against other players. Known from the wiki.

**Assemble** · 807.2　The player chooses a bonus. It is given to the creature with Assemble and to all Factotums in that player’s hand and deck.

**Attack** · 503　A creature with positive power can normally attack once on each of its controller’s turns, starting with that controller’s first turn after the summon.

**Attributes** · 105　Strength, Intelligence, Willpower, Agility, Endurance.

**Banish** · 705.3　Removal of a card from the game. In itself it does not count as destruction.

**Battle** · 504.3　An exchange of combat damage prescribed by an effect, without using up the normal attack.

**Beast Form** · 703.3　A kind of Change. When an enemy rune is destroyed, an applicable Beast Form changes the creature before the response through Prophecy. See 706.1.

**Betray** · 803.1　After playing an action with Betray, the player may sacrifice a creature of their own to play that action again. Legal targets are chosen for the repeated play.

**Breakthrough** · 800.3　When an attacking creature with Breakthrough deals damage to a creature, the excess over the target’s remaining health is dealt to its controller.

**Change** · 706.1　With Change, damage taken, items and modifiers are kept. Beast Form is a kind of Change.

**Charge** · 503.1a　Charge lifts the restriction on attacking on the turn of the summon. The restrictions on the target and on the number of attacks remain.

**Concession** · 104.1a　If a player concedes, the game ends with the opponent’s victory regardless of the conceding player’s health and of Vivec’s protection.

**Consume** · 705.4　With Consume the chosen card is removed from the player’s own discard pile. There is no second destruction.

**Control** · 102　Which player’s side a card is on at a given moment.

**Copy** · 706.2　A copy of a card has none of the stat changes or added Keywords of the original. Its other properties, and any exception, are determined by the copying effect. Summoning by name is governed by 200.2.

**Cost** · 106.4　To pay for playing a card, the cost in effect is used, with changes taken into account. A free play is exempt from the normal cost; see 600.2.

**Cover** · 402.4　Protection from being chosen as the target of an attack.

**Creature** · 301　A card that, while in play, occupies one slot on its controller’s side in one lane. See 402.

**Curse** · 704.3　An active penalty from a Curse remains in place when Regenerate restores health. The rules have no separate section on Curse.

**Deck** · 201.1　A normal constructed deck has from 50 to 100 cards. For a draw from the deck see 700, for an empty deck 701.

**Defeat** · 104.3　Defeat occurs at health 0 or below. A draw from an empty deck with no intact runes reduces health to zero. For Vivec’s protection see 104.4.

**Discard pile** · 401.3　The discard pile contains cards put there by destruction, by discarding from the hand and by other specified moves. For Banish and Consume see 705.

**Double card** · 203.1　A double card is counted as one card in the deck. After a normal draw its halves become independent cards in hand.

**Drain** · 801.1　On the turn of the source’s controller, Drain restores health to that controller equal to the damage dealt by the source.

**Draw** · 700　In a normal draw the player takes the top card of their deck. If the deck is empty, 701 applies.

**Empower** · 804.2　Each separate dealing of damage to the opponent increases an applicable Empower for this turn.

**Equip** · 601.3　Equipping attaches an item to the wielder. A Play event for an item arises only when it is played.

**Exalt / Exalted** · 804.1　When playing a creature with Exalt, the player may pay the specified additional cost. If they do, the Exalt effect is applied and the creature gains the Exalted status.

**Expertise** · 502　At the end of the turn, Expertise checks whether the player played at least one card of type Action, Item or Support during that turn.

**Field Lane** · 402　The left lane in a normal game; the right lane is the Shadow Lane. Each player has their own side of each lane.

**Frenzy** · 807.11　By the client file, a creature with Frenzy must attack during its turn, or it is destroyed at the end of that turn.

**Gauntlet** · 108.5　A timed event with its own rules for decks or lanes. Known from the wiki and from the event announcements.

**Guard** · 503.4　Restricts the choice of an attack target in the attacker’s lane.

**Hand** · 700.2　The normal hand limit is ten cards. A player normally plays cards from the hand; see 401.2.

**Heal** · 704.2　Heal removes damage within the creature’s current maximum health. A stat penalty remains in place.

**Health** · 202　For a creature, how much more damage it can withstand; see 202.1. For a player, health determines defeat (104.3) and the rune thresholds (702).

**Indestructible** · 807.3　A card with Indestructible cannot be destroyed or returned to the hand.

**Inspire** · 807.10　A term of the client file with the same description as Rally (802.1).

**Invade** · 807.9　To Invade is to upgrade the player’s Oblivion Gate of the highest level. If the player has no Oblivion Gate, one is summoned in the right lane.

**Item** · 303　When an item is played normally, the player chooses an eligible creature and equips it with that item. The wielder gains the stated changes. For playing an item to an empty lane with Mobilize see 303.3.

**Lane and slot** · 402.2　A side of a lane holds four creatures. For a player a lane is full if all four slots on their side are occupied.

**Last Gasp** · 705.1　An ability that triggers when a creature with it is destroyed.

**Lethal** · 800.2　Lethal destroys a creature to which a source with Lethal has dealt damage. If all the damage is prevented, Lethal does not destroy the target.

**Magicka** · 106　Current magicka determines how much magicka the player can spend now. Max magicka determines the normal restoration of current magicka.

**Mobilize** · 805.2　Mobilize allows an item to be played to an empty lane. A 1/1 Recruit is then summoned and is equipped with that item. The player plays the item and summons the Recruit.

**Move** · 402.5　When a creature moves, it is taken from the lane it occupies and placed into the other lane.

**Out of Cards** · 701　If a player must draw a card from an empty deck and has an intact rune, one intact rune is destroyed.

**Pilfer** · 801.2　Pilfer triggers when a creature with Pilfer deals damage to the opponent, including outside an attack or through Breakthrough. Damage to a creature alone is not enough.

**Play** · 600　The playing of a card. For the difference from a summon see 601.

**Plot** · 803.2　Plot requires that this player has previously played another card on the same turn. The mere summon of another card by an effect does not satisfy this condition.

**Power** · 202.1　A creature’s power determines its normal combat damage. In the notation +X/+Y the first value refers to power; see 202.3.

**Prophecy** · 703　When a player draws a card with Prophecy for the destruction of a rune, they may play it immediately for free. If they do not, the card normally stays in the hand.

**Rally** · 802.1　When a creature attacks, each Rally on it gives a random creature in the controller’s hand +1/+1. If there is only one creature in the hand, it receives all such buffs.

**Regenerate** · 704.3　Regenerate restores health at the start of the controller’s turn. An active penalty from a Curse remains in place.

**Ring of Magicka** · 106.3　A player may, once on each of their own turns, spend one charge of Ring of Magicka to gain 1 additional magicka for that turn. The ring does not occupy a support slot.

**Runes** · 702　The starting rune thresholds are 25, 20, 15, 10 and 5 health. When health drops to a threshold or below it, the corresponding intact rune is destroyed.

**Sacrifice** · 705.2　With Sacrifice the player destroys their own card. If a creature with Last Gasp is destroyed in this way, 705.1 applies.

**Shackle** · 704.4　A normal Shackle deprives the creature of its next opportunity to attack on its own turn. It ends at the end of a turn in which the creature missed an attack because of it. A permanent Shackle is not removed when the normal duration expires.

**Shadow Lane** · 402.4　On entering the Shadow Lane a creature without Guard normally gains Cover until the start of its controller’s next turn. For choosing the target of an attack see 503.3.

**Shout** · 804.3　Playing a Shout raises the level of the other copies of that Shout. The maximum level is level three.

**Silence** · 704.5　Silence removes abilities, items, stat modifiers, Cover and Shackle. It does not heal damage; for a lost health bonus see 704.5c.

**Slay** · 801.3　For Slay the creature must destroy another creature on its controller’s turn. That creature may be friendly or enemy. A kill outside combat also counts.

**Source** · 603　The source of an ability is the card to which the ability belongs. The target is the object or player chosen for the effect. The card that caused the event and the source of the reacting ability may differ.

**Steal** · 404.1　When a creature in play is stolen, its controller changes. Stealing a card from the deck moves it to the stealer’s hand; see 404.2.

**Summon** · 601　The summoning of a creature, or the label of an ability that is carried out on summon.

**Support** · 304　A played support occupies one of its controller’s four support slots. It does not use a slot in either lane.

**Target** · 603.1　An object or player chosen for an effect to be applied to.

**Transform** · 706.3　With Transform the former creature is replaced by a new one without the former items and modifiers. If the new creature has Summon, that ability is carried out.

**Treasure Hunt** · 806　Treasure Hunt counts suitable draws on the turn of the creature’s controller. The list can be completed over several turns.

**Triggering and resolution** · 602.2　Triggering means that the condition of the reaction is met. Resolution means the application of its instructions.

**Turn timer** · 107　The time limit of a turn. For a disconnected player and the automatic concession see 107.4 and 104.1b.

**Unique** · 201.3　A limit of one copy of the card when building a deck.

**Unsummon** · 603.4a　The client’s word for returning a creature from play to hand: the prompt “Unsummon a creature.” For the Summon of a creature returned in this way see 603.4a.

**Veteran** · 802.2　Veteran gives its bonus after the first attack if the creature survived it.

**Victory** · 104.2　The game ends with the opponent’s defeat, the opponent’s concession or an effect that directly awards the win.

**Ward** · 800.1　Ward prevents the first instance of damage that the creature would take, and disappears. Later instances of damage are checked separately.

**Wax / Wane** · 805.1　In the normal cycle Wax is active on odd turns, Wane on even turns.

**When** · 602.3　When ties a reaction to the named event. This word does not set a single order for all cards. For a rune see 703.3, for an action 602.4b and 602.4c, for Ward 602.6.

**Wielder** · 303.2　The creature equipped with an item. The wielder gains the stated changes to characteristics, keywords and abilities.

**Wounded** · 704.1　A creature can become Wounded because of damage or a negative health modifier. Leaving play removes Wounded.

## Appendix A · Sources and analyses

Reference appendix. The numbers are kept for comparison with previous editions. Observations, explanations, calculations and proposals for verification are not rules in their own right.

### 101 · Normal deck

For a normal game with a ready-made deck, take from 50 to 100 cards. Normally up to two attributes and neutral cards are available. Up to three copies of one card are allowed, and one of a Unique card. The limit applies to the composition of the deck when the game starts.

**Rule**　[B02 · Official](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 102 · Three attributes

A card with three attributes unlocks that combination for the whole deck. The minimum size becomes 75, the maximum remains 100. This rule has applied since Houses of Morrowind. The introductory UESP article still describes the early two-color system.

**Rule**　[B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U01 · Patch](https://en.uesp.net/wiki/Legends:Patch) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 103 · Start and mulligan

Each player has 30 health and three starting cards. Any number of them can be replaced, including all three. Each player draws a card at the start of their first turn, including the player who goes first.

**Rule**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 104 · Magicka and the ring

Normal max magicka grows by one per turn up to 12, and current magicka is restored to the max. Cards can raise max magicka higher. Leftover magicka does not carry over. The second player has Ring of Magicka with three charges. One can be spent per turn for one additional magicka for that turn. The ring does not take up a support slot.

**Rule**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 105 · Victory condition

In a normal game the result is determined by 104. Reducing health is one path to victory. A 2020 discussion describes a win through Unite the Houses with Vivec present. In 2023 the author of the question removed Vivec before the play, and another commenter reported a check with Vivec. For Jarl Balgruuf there are the card text, reports of 2018 from a player who tested the pair and a player who lost a game to Jarl Balgruuf (H80, H81), and a direct statement of the UESP reference wiki of 18.08.2019, where Jarl Balgruuf, Unite the Houses and Time is Running Out! are named as wins that Vivec does not protect against. There is no recording of a Jarl Balgruuf win against Vivec, and the Unite episode is no substitute for it.

Cross-check · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [W03](https://www.reddit.com/r/elderscrollslegends/comments/cxybhy/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/)

**Rule**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H24 · Time is Running Out!](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!)

### 201 · Four card types

A Creature puts a creature into play. An Action carries out a one-time effect. An Item equips a creature. A Support stays in its support slot and acts according to its text. Each player has up to four supports. A normal Activate ability can be used once per turn, subject to the remaining charges.

**Rule**　[U03 · Card Types](https://en.uesp.net/wiki/Legends:Card_Types) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 202 · Lanes and free slots

The standard board consists of the Field Lane on the left and the Shadow Lane on the right. Each player has four slots in each lane. When manually playing a card into a full lane, you can sacrifice a creature of your own. An automatic summon by an effect is treated separately. See 605.4.

**Rule**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [A03 · 1.68.0](https://legends-decks.com/archives/31059)

### 203 · Cover and Guard

In the Shadow Lane a creature that has entered without Guard normally gains Cover for one turn. For Transform and change of control see A-307. A creature with Cover cannot be attacked, but it remains a target for actions and abilities if their text allows that target. Guard protects its lane. While an enemy Guard is available, an attacker in that lane must choose a suitable Guard. A Guard does not gain Cover.

**Rule**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [D06 · various](https://legends-decks.com/archives/29299)

### 204 · Steal and the discard pile

When Steal takes a creature, it normally moves to the stealer’s side in the same lane. If there is no slot, see A-208. A card stolen from another player’s deck is put into the stealer’s hand. A destroyed stolen card goes to the stealer’s discard pile. Unsummon instructs you to return the card to its owner’s hand. For the specific case of a steal followed by a return see B-904.

On 01.05.2023 players disputed how an Abomination made from two stolen creatures leaves play: one held that its parts go to the discard piles of their former owners, two others that it goes to the discard pile as one Abomination; a quick test by one of them showed one Abomination in her own discard pile, but she herself excepted thefts, so it does not settle the stolen case (E426). The screenshots show one Abomination card with both parts named in its tooltip and no separate second component in the visible part of the discard list. One of them said that Mecinar with no creatures in the decks gives a 1/1 Abomination with faulty figures (E427). In September 2023 a player saw orbs keep buffing a stolen Colossus, explained by their tie to the particular creature (E433).

**Rule**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [E426 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1102652166524637255) · [E427 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1173674851354026057) · [E433 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1156971629931397181)

### 205 · Destruction, sacrifice and removal

When a creature dies normally, it goes to the discard pile. Sacrifice destroys your own card. Last Gasp reacts to destruction. Banish removes a card from the game. Consume removes a chosen card from your discard pile. These events must not be substituted for one another when reading a condition.

**Rule**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U18 · Consume](https://en.uesp.net/wiki/Legends:Consume) · [D06 · various](https://legends-decks.com/archives/29299)

### 206 · Change of form and replacement

When a creature Changes, the damage taken, items and modifiers are kept. Beast Form is a special case of Change. When a creature Transforms, a new creature with its own Summon takes the place of the previous creature, without the items and modifiers of its predecessor. For copying, check the operation against the card text (A-211). Leaving, replacement and normal death may give different reactions (A-210).

**Rule**　[U11 · Change](https://en.uesp.net/wiki/Legends:Change) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form) · [D06 · various](https://legends-decks.com/archives/29299)

### 207 · Double cards

In the deck the pair counts as one card. After a normal draw is completed, there are two independent halves in hand. If the effect that obtained the card is still continuing, both halves may receive one modifier or go to the discard pile together. See A-212–A-213 and A-512.

In October 2024 a player reported that a double card with Prophecy refuses to enter play (E434). Her screenshot shows the card held, on her own turn, over her lane that already has four creatures; the full lane probably explains the refusal, and a fault is not shown.

**Rule**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [E434 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1291870157257441330)

### 208 · Steal when there are not enough slots

In 2.2.1 stealing from full lanes was fixed for Miraak, Arrest, Mecinar’s Will and Chodala’s Treachery. If your own side of the corresponding lane is full and the neighboring one is free, players report a move into it. For Apex Predator a trigger from the move is described. A different case is the Last Gasp of Euraxia Tharn. When the previous controller’s support slots are full, the author of an experiment reports that the support stayed with the stealer. Check the slots at the moment of the steal back.

For the old (pre-2.0, Dire Wolf) client two more accounts, without recordings: with a full lane of its own Mecinar’s Will moved the stolen creature to the other lane and it stayed there after returning (E326); Miraak could not steal into a full lane even with room in the other (E336).

Patch 2.15 has an official line for one case in 2.x: “When Euraxia Tharn steals a creature from the right lane, that creature is now properly put into the left lane if the enemy’s right lane is full.” (Y39). The line does not say whose side “enemy” means, nor whether this counts as a move.

Already in the beta of 2016 players of the old (Dire Wolf) client wrote that Miraak did not steal into a full lane and offered no sacrifice (E364). No recording.

**Observation**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [X13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gh1jvg/) · [X23 · Catalogue](https://tesl-decks.com/en/cards/apex-predator-wz) · [V20 · YouTube](https://www.youtube.com/watch?v=-sbWExmwa9Q&t=230s) · [X14 · Catalogue](https://legends-decks.com/archives/31033) · [V21 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=102s) · [E326 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/403341818491568128) · [E336 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/350698350946942977) · [E364 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

### 209 · What is kept after leaving

Since 2.2.1 the Wounded status is removed when a creature leaves play. Do not use the previous Wounded status for a new check after the return. The patch separately confirms that a creature that has just been sacrificed can be returned when Black Worm Necromancer, Odirniran Necromancer and Gearwork Spider are played into a full lane, if the conditions of the corresponding ability are met. With a single eligible card Odirniran Necromancer summoned it without a choice window in a recording of 2018 (E118).

For items there are only players’ answers of April 2018: Mentor’s Ring does not come back to hand when its wielder is returned by Close Call (E86). There is no recording.

Players of the old (pre-2.0, Dire Wolf) client also wrote in September 2017 that an unsummoned creature loses its item, which goes to the discard pile (E333). No recording.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E118 · YouTube](https://www.youtube.com/watch?v=dpj-nXXpp7k&t=771s) · [E333 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/361251543405821952)

### 210 · When a replacement does not count as leaving for an ability

In a discussion of 13 October 2019 players described an additional Umaril appearing on Transform. Patch 2.15 of 31 October explicitly excludes this result. According to 2.7, Haunted Manor does not count transformations when calculating its buff. In 2.11 a false mark of the death of the target of Bringer of Nightmares in the history was fixed. For A New Era, Unsummon and Transform, check the different cases.

**Patch**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH)

### 211 · Copy, summon by name and regaining items

For Doppelganger, players describe a base copy without the target’s items. In 2.12 five cards, including Golden Saint, received wording about summoning a card by name instead of creating a copy. For Master of Arms after Dark Rebirth, patch 2.7 separately ensures access to the previous items for re-equipping. If the items are visible again, this does not yet prove that the copy itself inherits items.

**Inference**　[Y23 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 212 · One draw effect, two halves

Participants in two discussions report that Covenant Oathman, when both conditions are met, buffs both halves of Cloak and Dagger. When Elytra Noble and Felldew are drawn through Thieves Guild Recruit, a player describes a check of the combined cost of 8 and a discount of 1 for each half. This is consistent with the pair being processed before it is split. From the final numbers, a transfer of the modifier to both halves at the split cannot be ruled out.

**Observation**　[Y24 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bn2kam/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 213 · Discarding a pair and revealing the remaining card

For the Pilfer of Discerning Thief a player reported that at the discard step the freshly drawn Manic Jack and Manic Mutation still made up one choice option. After the split, discarding one half is possible. In 2.14 the reveal of the other half when the first is played was corrected; in 2.15 the same was corrected for the case where the first is discarded through Cornerclub Gambler or Palace Conspirator. These two fixes concern the visibility of information to the opponent.

**Observation**　[Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 214 · Umaril after Close Call

Reports from 2019 and 2020 describe the return of Umaril itself from hand into play. The author of the second report specified that after Close Call the creature went from the hand into the other lane, Silenced. No copy remained in hand. This distinguishes a return from the creation of an additional copy. For Transform, A-210 applies. For A New Era, X05 is about another player’s creature and a different destination zone.

**Observation**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Z13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 215 · Return and copying of Umaril

Dark Rebirth explicitly creates a copy. Therefore, when Umaril is sacrificed, its own return and the creation of a copy are compatible. According to a report of 8 October 2019 the player got an additional Umaril. For Winterhold Illusionist the text promises the return of the creature that disappeared. In that same player’s report, Umaril appeared Silenced in the other lane, and at the end of the turn a second copy did not appear. In the TES MEISTERS episode of 1 March 2020 the host also reports the absence of a second copy (V36). The 2.15 fix concerns Transform. A frame check of that episode shows Umaril appearing at once in the other lane and no second one at the end of the turn; a second Illusionist on that Umaril brings nothing to the other lane, and Umaril returns to his own lane at the end of the turn (E128). A recording of 2019 with Cast Into Time shows the same move to the other lane (E125).

**Observation**　[K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [K15 · Catalogue](https://tesl-decks.com/en/cards/winterhold-illusionist-rT) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V36 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=165s) · [E128 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=193s) · [E125 · YouTube](https://www.youtube.com/watch?v=vWAb_HEfJqc&t=43s)

### 301 · Start of turn

The item buff from Master Swordsmith comes before the normal draw. The normal draw itself precedes start-of-turn effects that add cards to hand. For Regenerate the phase is known, but its position relative to Swordsmith is not set by these fixes.

**Patch**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [B11 · 2.2.1](https://legends-decks.com/archives/30659) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 302 · Play and result

Distinguish Play, Summon and Equip. A creature may appear from the ability of another card. It was summoned, but the player did not necessarily play that card. Likewise, equipping an item through an effect is not the same as playing an item. Do not count such events automatically toward Play conditions.

**Rule**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 303 · Attacks and actions

On your turn you can play cards with the available magicka and attack with ready creatures. The order of individual decisions matters. For example, for Beast Form to trigger when a rune is destroyed, first put a creature with this effect into play. Prophecy creates a separate opportunity to play a card during another player’s turn.

**Rule**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 304 · End of turn

Expertise checks whether the player played at least one Action, Item or Support on their turn. The bonus is applied at the end of the turn. Three suitable cards in a turn do not by themselves give three triggers of one Expertise ability. Equipping by an effect without playing an item does not meet the condition. A return at the end of the turn may come too late for another end-of-turn ability. In September 2018 a player explained that Tel Vos Magister, returned by Winterhold Illusionist, gives no Ward in that same end of turn, because it reappears only after it (E25). There is no recording.

**Rule**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [E25 · Steam](https://steamcommunity.com/app/364470/discussions/0/1734338354736797104/)

### 305 · Order within Expertise

Since patch 2.12 the ability of Guildsworn Honeytongue is processed before the abilities of Guildsworn Cavalier and Guildsworn Bloodluster. The relative order of the latter two is not stated in this entry.

**Patch**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 306 · Special lanes

At the start of their turn, the player who controls the creature with the highest power in Dementia deals 3 damage to the opponent. In Mania the highest health is checked, and the reward is a card. These conditions replace the normal property of the lane. For equal values there is no ruling here. For individual interactions of other lanes see A-308.

**Rule**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes)

### 307 · Cover on change of state and control

Since 2.3 Transform in the Shadow Lane does not by itself grant Cover again. In 2.11 the exchange of Guildsworn Honeytongue at the end of the turn is illustrative. On arriving in the Shadow Lane, Honeytongue gains Cover, then immediately loses it at the start of the new controller’s turn. The absence of the icon in the final position does not show that Cover was not granted.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 308 · Monastery and Madness

In Monastery a creature with Drain that dies from the return blow does not get the saving +1/+1 before death, according to the 2.7 fix. In Madness, since 2.14, the Pilfer of a creature with cost 12 leads to Ancient Giant with cost 13. A further increase in cost is possible. The Madness rule does not determine the behavior of the normal Shadow Lane.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 309 · Innkeeper Delphine and Dragons summoned by an effect

First determine what the player played. According to two discussions, the appearance of a Dragon through Reanimate or the effect of Alduin, and the appearance of Reflective Automaton through Old Salty’s Assault, did not transform Delphine. The play of Alduin itself as a Dragon would be a separate event. These cases test the Play condition. Patch 2.4 separately states the After timing for Delphine and Chanter. Testing that timing requires a play of a suitable card where the order changes the outcome.

**Observation**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [K01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/daryt4/) · [K02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e0vsgz/)

### 401 · Right to attack

A normal creature with positive power attacks once on each of its controller’s turns, starting with the turn after it appeared. Charge allows it to attack at once. Shackle makes it skip an attack. The target is the opponent or an available enemy creature in the same lane. See A-203.

**Rule**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle) · [D06 · various](https://legends-decks.com/archives/29299)

### 402 · Damage and Battle

When a creature is attacked, both participants deal damage to each other equal to their power. When a player is attacked, the player takes the damage. Battle also causes an exchange of damage. The mere presence of an exchange does not yet prove that the condition “attacks” is met. For Breakthrough during Battle there is a separate instruction. A recording of 2019 shows no excess to the player when a creature with Breakthrough is made to Battle on its opponent’s turn (E137).

**Rule**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [E137 · YouTube](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s)

### 403 · Ward and Lethal

Ward prevents the first damage and disappears. Lethal destroys a creature to which the source actually dealt damage. If all the damage is absorbed by Ward, this blow gives Lethal no grounds to destroy the protected creature.

**Inference**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 404 · Breakthrough

When attacking, the excess over the target’s remaining health is taken by the opponent. When defending, this transfer does not apply. Lethal does not lower the calculation threshold to one. Ward on the defending creature absorbs the blow entirely. The transferred damage can trigger Pilfer and destroy a rune.

**Rule**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 405 · Drain and Pilfer

Drain restores health to the player equal to the damage dealt by the source on that player’s turn. Pilfer can be triggered by any damage from this creature to the opponent, including Breakthrough and damage outside an attack (see A-810). Damage dealt only to a creature does not by itself satisfy Pilfer. Individual cards may explicitly trigger the ability in another way.

**Rule**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 406 · Rally, Slay and Veteran

Rally on attack gives a random creature in hand +1/+1 and can occur several times. Slay requires destroying another creature on your turn. Veteran requires surviving the first attack and gives the bonus after it. Death before the survival check rules out Veteran.

**Rule**　[U13 · Slay](https://en.uesp.net/wiki/Legends:Slay) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U15 · Rally](https://en.uesp.net/wiki/Legends:Rally)

### 407 · Death in the course of an effect

For Night Talon Lord, Slay still triggers if it dies simultaneously with its victim. For Pack Leader, when it dies during Pilfer through Breakthrough or Skooma Underboss, Young Wolf still appears. Both results are recorded for these cards. See also A-607.

A player wrote in November 2019 that when Cicero and the creature it destroys both die and both have Slay, both abilities trigger (E74). There is no recording.

**Patch**　[B10 · 1.65](https://legends-decks.com/archives/30437) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 408 · Wounding and healing

Damage taken and a negative health modifier can give the Wounded status. Heal removes the damage up to the current maximum. Regenerate does this at the start of the controller’s turn. Both leave the stat reduction from a Curse.

**Rule**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 409 · Silence

Silence removes abilities, items, stat modifiers, Cover and Shackle. By itself it does not heal normal damage. If a positive health buff is removed, see B-906. When keywords and Silence are given simultaneously, the keywords are granted first, then Silence is applied. This is a separate 1.69 fix.

**Rule**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 410 · Duration of Shackle

A normal Shackle deprives a creature of its next attack. When the duration matters, read the specific card: for example, Arrest applies a permanent Shackle.

**Rule**　[U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle)

### 411 · Pilfer and Veteran with one destroyed rune

According to players’ reports, Pilfer from damage to the opponent resolves before the rune response. For Veteran the opposite result is described. Forerunner of the Pact destroys a rune on its first attack and dies from Lightning Bolt out of Prophecy. According to a participant’s report, the player does not get the additional copy. To rule out other reasons for the absence of the draw, room in hand and one more copy in the deck are needed. A single order for all When and After abilities cannot be inferred from this report. A recording of April 2021 shows the Veteran marker staying while a Prophecy is pending (E136); it does not show whether a copy was left in the deck.

**Observation**　[T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ezme8m/) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [X20 · Catalogue](https://tesl-decks.com/en/cards/forerunner-of-the-pact-sX) · [E136 · YouTube](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

### 412 · Fatal damage and a subsequent buff

In 2.2.1 it is explicitly established for Undying Dragon that fatal combat damage is processed before the +5/+5 buff. If the original damage is fatal, this buff does not save the Dragon. The same patch excludes Slay triggers for destroying a support and for discarding cards. For Brotherhood Sanctuary and Blackwood Distiller a fix for the death of the killer is noted, but the exact outcome is not disclosed. In 2.12.1 a separate case was fixed: while a friendly Skooma Underboss is in play, the Pilfer of Blackwood Distiller triggers if it dies during Slay.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [U13 · UESP](https://en.uesp.net/wiki/Legends:Slay) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1)

### 413 · The player’s Ward and Thalmor Embassy

For Ice Storm with Ancano present, damage in excess of the health of several targets can affect the player. In an experiment with the player’s Ward the author reports that part of the damage went through. In a separate experiment with Thalmor Embassy the player took no damage. The support forbids damage from actions. Ward protects against one instance of damage. For the exact number of separate hits, the values at each step are needed.

**Observation**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [V22 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=220s) · [V24 · YouTube](https://www.youtube.com/watch?v=4suuDm8U6_k&t=106s) · [X22 · Catalogue](https://tesl-decks.com/en/cards/thalmor-embassy-ql)

### 414 · Self-destruction and Slay

Since 2.8 a creature destroying itself does not trigger its Slay. In a mutual death, check separately the killing of the other creature (A-407). For Quicksilver Crossbow and Sword of the Inferno the wielder itself is taken into account when the target is chosen. For example, an enemy Dragon with such an item does not get around the protection of Grandmaster Delphine. A recording of 2025 shows the gain of Dawnfang counted six times for creatures that died after its wielder had been sacrificed (E111).

**Patch**　[Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [B10 · Patch archive](https://legends-decks.com/archives/30437) · [E111 · YouTube](https://www.youtube.com/watch?v=QaTMhM5xX-s&t=8645s)

### 415 · Invulnerability and available targets

In 2.6 the selection of creatures and players with immunity to damage was fixed for attacks and effects that only deal damage. In 2.7 temporarily invulnerable cards were excluded from random damage targets. Since 2.11, when Mage Slayer is the only creature, it is forbidden to play Ice Storm, Fire Storm, Burn and Pillage, Flame Blast, Traitor’s Flames and The Red Year. Check the scope of the immunity and the presence of other targets separately.

In May 2023 players noted in passing that a storm action cannot be played on an empty board, although a lightning bolt can be aimed at oneself (E441). It is a conversation and not a test.

For one card this is in the patch notes: since 2.10 “Debilitate can no longer be played while the board is empty.” (E555).

**Patch**　[Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E441 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1108340870295605268)

### 416 · When its own Last Gasp kills a returned creature

An 8/8 Night Talon Lord attacks a 6/6 Indoril Archmage. After the exchange the Lord has 2 health left. According to the report, Slay returns the Archmage on the Lord’s side. Then the Last Gasp of the dead Archmage deals 6 damage to the Lord’s side, including the returned Archmage. Its second death deals 6 damage back to its former allies in the same lane. If the first wave had ended before the summon, it could not have killed the returned Archmage. The observation suggests that the first effect keeps the side it was aimed at when control of the creature changes.

**Observation**　[K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx) · [K12 · Catalogue](https://tesl-decks.com/en/cards/indoril-archmage-iR) · [B10 · Patch archive](https://legends-decks.com/archives/30437)

### 417 · Banish through Dawnbreaker

Since 27 June 2019 the wielder of Dawnbreaker banishes, through Slay, the Undead it has killed. According to a report of 7 November, Haunting Spirit gave +3/+3 although it was banished. When checking the result, distinguish death followed by banish from death replaced by banish. This case is compatible with two orders. The buff could have been applied before the banish or kept until a later execution. Compare with A-416, where the outcome distinguishes the order.

Before that date, on 04.06.2019, players answered that the wielder’s Slay does not trigger when Dawnbreaker destroys an Undead: the destruction is done by the item (E75). There is no recording.

On the order of destruction and banish there is a player’s statement of 04.04.2023: Dawnbreaker still triggers Last Gasp (E145). It speaks for death followed by banish. There is no recording.

Other players describe the same order in 2019, 2021 and 2022, one of them naming a video of 27 June 2019 that was not opened (E198). In December 2021 another player wrote that the banish replaces the destruction and Last Gasp does not trigger, and later the same day conceded that he was wrong, after the other player spoke of a video (E199). There is no recording that was checked.

In June and July 2019 one player linked a recording (not opened) and wrote that Dawnbreaker does not bypass Last Gasp, and another reported that the Last Gasp of his Skeletal Dragon triggered although Dawnbreaker banished it (E248). There is no recording that was checked.

**Observation**　[K09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dt0hkb/) · [K10 · 2.11 · effective date](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [E145 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/1092854227296079882) · [E198 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [E199 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/923932798132310058) · [E248 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/595816856686821386)

### 501 · Thresholds

The standard runes correspond to 25, 20, 15, 10 and 5 health. When health first falls to a threshold or below it, the corresponding intact rune is destroyed and normally gives a card (for the Out of Cards exception see A-507). Restoring health does not by itself bring a rune back.

**Rule**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [D05 · various](https://legends-decks.com/archives/29038)

### 502 · The choice on a draw

A card with Prophecy received for the destruction of a rune can be played for free at once or kept in hand. A normal draw of the same card does not give this option. In a recording of a game, the card back does not prove that the player received a Prophecy.

**Rule**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 503 · Before the opponent’s response

When an enemy rune is destroyed, your creatures with Beast Form change form. For Companion Harbinger the developers specifically established that +1/+1 is given to friendly Werewolves before any Prophecy is played. In 1.66 the glossary was clarified; in 1.66.1 the buff was fixed.

**Patch**　[R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 504 · After the opponent’s response

Relentless Raider and Dawnstar Healer, after the corresponding changes, allow a Prophecy to intervene before the additional damage or healing. Since 2.10, if the opponent has applied Silence through a Prophecy to the source of such an After, the ability is not carried out for that rune.

**Patch**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 505 · Who destroyed the rune

Since 2.12 the destruction of a rune by the damage of a special lane also triggers the applicable reactions. Check the full condition. The phrases “a rune is destroyed” and “a friendly creature destroyed a rune” require different proof. Lane damage does not by itself establish the identity of a creature.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [D05 · various](https://legends-decks.com/archives/29038)

### 506 · Several runes

A hit from 26 to 19 crosses the thresholds 25 and 20. If both runes are intact, there are normally two grounds for a draw. This is an arithmetical inference; for the exception with an empty deck see A-507. The order of two Prophecies, healing and repeated damage from Ring of Namira cannot be determined from the number of runes.

**Inference**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227)

### 507 · Empty deck

According to players’ reports, an attempt to draw a card from an empty deck destroys one remaining rune. If there are already no runes at the moment of the attempt, the player loses the game unless protected from defeat (A-511). The mere fact that the last card has been removed does not mean immediate defeat.

**Observation**　[F01 · Article](https://legends-decks.com/archives/1310) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/)

### 508 · Full hand

Normally ten cards is the reference point for drawing. Cases with eleven are described, when the tenth was a double card or the player kept a Prophecy. In frame P09 there are 100 cards in hand (see A-510). For Leafwater Blessing and Salvage an attempt to add beyond the normal limit has been forbidden since the May hotfix 2.9.1. See A-509. Do not extend a particular restriction to every effect.

**Observation**　[F01 · Article](https://legends-decks.com/archives/1310) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [F04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/kj8poh/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 509 · Full hand before the draw attempt

If the hand is full at the moment of healing, Leafwater Blessing stays in the discard pile and does not attempt to return. There is no new draw of this copy that could cause Ayrenn’s damage. Salvage draws only as many items as fit. The fix was reported on 3 May 2019; the archive dates it 4 May. The 2.10 publication of 28 May repeats the result. In the period 3–4 May the date of a video alone is not enough.

**Patch**　[L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04 · Patch archive](https://legends-decks.com/archives/31218) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 510 · One hundred cards in hand

The tooltip of Kisel999-OTK shows 182 cards in the deck and 100 in hand. So the original client could show a state with more than ten cards. To rule on a specific card, establish which operation adds to the hand. Separately, Solo_mag describes keeping the actions of Hannibal Traven and repeating Siege of Stros M’Kai through Therana. The date of his frame according to the caption is 6 December 2019; the publication is dated 24 April 2023. How the hundred was obtained is unknown. In another recording with the same opponent (A-817), Solo_mag has 79 cards in the deck and 10 in hand, and the chosen action is burned. These are different game states. The counter reading does not cancel the particular check from A-509.

In October 2021 a player in the Russian channel saw 16 cards in the opponent’s hand, and another answered that the cards from Hannibal Traven and the Siege can be put into the hand past ten. In November Solo_mag objected that the cards still start burning at about card number 29, or 32 by a later count (E70). This rough limit does not agree with the 100 cards above; the screenshots were not opened and there is no recording.

A player in another channel names the same ways past ten: an unplayed Prophecy, Siege of Stros M’Kai (June 2020) and Hannibal Traven (March 2022) (E171); in 2020 another participant called the way through Traven a glitch. There is no recording.

In September 2021 a player who tested with Hannibal Traven gave a different limit: “The true maximum is 37”, after which the added card vanishes (E195). This differs from the burning at about card number 29 or 32 named above (E70); neither value is confirmed by a recording.

**Observation**　[P09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17ui4ul/new_stupid_world_record_by_otk_clan/) · [P07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12xvnov/not_a_bug_but_a_feature/) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [E195 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/888872469115576350) · [E171 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/957366134187917363)

### 511 · Vivec and the empty deck

Vivec protects at non-positive health and on a draw with no cards and no runes. In a recording from June 2019 the player has 0 health, the deck is empty, the client shows “Your deck is empty” (on screen: «Ваша колода пуста»), health stays at 0, and the player continues to play cards. In a recording from July 2019 without Vivec, health with an empty deck goes 10 → 5 → 0, after which the player loses the game. Stampede Sentinel does not prevent this. The UESP reference wiki describes the same: without runes, health is reduced to 0. The discrepancy with the 2023 discussion may be explained by different starting health; this is not verified. Vivec does not prevent the opponent’s direct victory through Unite the Houses. See 104.3b, 104.4 and 701.

A player testing in April 2018 wrote that under Vivec at negative health his rune stayed intact while the deck was empty, and that it could be destroyed again once his health was positive, being only out of reach until 5 or more health (E274). Screenshots, not a recording, show one rune still lit at −209, and at −944 with Out of Cards; they do not show what broke it later.

Cross-check · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**Observation**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [X12 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/151e1g7/) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H23 · Runes](https://en.uesp.net/wiki/Legends:Runes) · [E274 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/440260550220447744)

### 512 · Eight cards and two draws

There are eight cards in hand. The first card drawn is a double card, the second a normal one. If the effect takes both cards before the split, the result is ten cards, then eleven. If the first one splits in time, the hand is already full before the second draw. Both outcomes are given in a player’s answer, but without the names of sources. For a specific card the order is open for now.

**Open**　[Y26 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dmdvkx/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y35 · Developer diary](https://bethesda.net/en-AU/news/dev-diary-double-cards-and-the-art-of-lane-conditions) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/)

### 513 · Where the buff goes on overflow

If, because of a full hand, a creature is destroyed that a second- or third-level Soul Tear tried to return, the buff does not pass to the rightmost creature in hand. This was fixed in 2.7. Compare with Leafwater Blessing (A-509), for which the capacity check is able to stop the return attempt itself.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/)

### 601 · What the text denotes

First read the condition in full. In the original client, the developers explicitly singled out the After timing for a number of cards. When does not by itself guarantee resolution before the main effect (A-602). Distinguish the timing of the event, the order of effects and the requirements on the source (A-609, B-610). A single word does not set a general order between any two cards. An event may have additional conditions, for example survival or the source of damage.

**Inference**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran)

### 602 · Text and behavior may diverge

In 1.63 the text of three reactions to actions was clarified without changing how they work. The early English wordings are reconstructed in A-620. In 2.4, on the contrary, for Chanter of Akatosh and Innkeeper Delphine the developers fixed the timing itself to match the text. For an old clip, check the date of both changes.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 603 · Who saw the play

If a player takes Artaeum Savant or Lillandril Hexmage with an action, the new friendly card does not react to the stealing action itself. A check of who the card belongs to at the moment the action ends is not by itself enough to predict this result.

**Patch**　[A05 · 2.7](https://legends-decks.com/archives/30865) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 604 · Which data is remembered

According to patch 2.10, Chanter of Akatosh records the cost of the action when it is played. For a dynamic discount there is a later disputed report (B-815). Compare with the disappearance of the surcharge in A-818. The space available for the summon takes the result of the action into account. If both lanes were full, and the action freed a slot and Chanter remained in play, the fact that the lanes were full at first does not prevent the summon.

**Patch**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 605 · Nested actions

Betray allows you to sacrifice a creature to play the action again. The Bethesda announcement permits one such repeat. It does not start an endless series of new Betray offers. For the calculation for Crafter see B-926. For abilities that watch for plays, each play counts separately. With a sacrifice, distinguish the reaction to the first play from the possibility of noticing the second (B-612). The exact order in which Hannibal remembers a nested Siege remains open.

**Rule**　[D06 · various](https://legends-decks.com/archives/29299) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/) · [BT01 · Official](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Official](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now)

### 606 · Priority within an event

The condition of an ability and the order in which it is carried out are different questions. In 2.4 the overstated priority of destruction for Alduin and Mantikora was fixed. In 2.12 the order of three Expertise abilities was explicitly changed. This is enough for comparisons of specific cards. A numerical scale of priorities is not published in these sources.

**Patch**　[B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 607 · Whether the ability persists

Do not cancel an effect automatically if the card has left play. Since 2.3 the developers have separately supported a targeted Summon when the source leaves before the ability resolves. Pack Leader has its own case of an effect surviving. For an After ability that reacts to a rune, after Silence the result is the opposite. These are different events and different ways of losing an ability.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 608 · How to make a ruling

Write down the version, the initial state, the action, who performed it and what changed. Separately name the data known when the card is played and the conditions that must be checked later. Order only those pairs of effects for which there is a basis. If two admissible orders give different outcomes, leave the question open.

**Inference**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 609 · How to tell timing from priority

In an analysis, ask whether the opponent received an opportunity to intervene. Then find out which of the effects can be carried out and in what order. Finally, check the conditions of the specific card when the source leaves. These are questions for the analysis, not a description of the code. In 2.4 the developers separately brought Chanter and Delphine into line with the After timing and lowered the overstated priority of destruction. Therefore the meaning of After cannot be limited to the two rune cards. In 2.10 Silence from a Prophecy is explicitly stated for runes. A universal rule of cancellation on death does not follow from this.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC02 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455594640244867215) · [DC03 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

### 613 · What remains of the original Shearpoint Dragon?

In 2.7 a situation was fixed in which the aura of the old Shearpoint Dragon, after Dark Rebirth, continued to affect the Summon of the new one. In the same patch the former items of Master of Arms are already available to its new Summon. It follows that different properties of one position are checked independently. For the Chanter case these are grounds to distinguish the original from the copy, but this patch does not settle whether an After that has already triggered persists.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 614 · Chosen link, progress and a pending Summon

In 2.12 stealing Zumog Phoom stopped breaking the link with the chosen creature. Since 2.4 the source leaving resets Treasure Hunt. For a targeted Summon, working after the source leaves has been separately provided for since 2.3. In 2.4 a case was fixed in which two copies of Bringer of Nightmares triggered at the same time: the second was transformed before its Summon was used, leaving a visual effect with no result. The patch does not contain the full sequence after the fix.

**Patch**　[Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y31 · Catalogue](https://tesl-decks.com/en/cards/bringer-of-nightmares-ct)

### 616 · Triggering a Summon without playing the card again

Ulfric’s Uprising triggers the Summon of each of your creatures. Patch 2.8 explicitly mentions the joint triggering of Thadon and Syl. For High King Emeric in 2.11 the number of Wards before the repeated activation affects the new damage. This is a different question from the preservation of data between the start and the completion of one Summon. In the recording analyzed in A-817, the author confirmed Uprising, and after the search for an action a Betray prompt for Uprising itself appears on screen. The start of the play remained out of frame.

**Inference**　[Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z16 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Z17 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP)

### 620 · Four identical conditions before 1.63

cards.json gives a data date of 28 February 2017. The publication of 24 March precedes 1.63. Crystal Tower Crafter, Artaeum Savant, Lillandril Hexmage and Auridon Paladin have When you play an action. In the change of 5 April the first three received After without a change of mechanics. In the later table Paladin keeps When. For Crafter the result with a fatal Ice Storm is known. For Savant and Hexmage the text change alone is too little to decide whether the external effect will happen on death. For the timestamps of the old recordings see B-921.

**Inference**　[J01 · Catalogue](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J02 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3AListe_aller_Karten_%28englisch%29) · [J03 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [A08 · Patch archive](https://legends-decks.com/archives/29695)

### 621 · What the two Market fixes rule out

In 1.62 a Swindler’s Market reduced to a cost of zero stopped triggering on its own play. Since 1.65.1 a free Leafwater Blessing does not return itself from the Market healing that this very card caused. Another copy in the discard pile can return. In a message of 23 August 2019 a player explains why the second card is needed. These facts limit the result. They do not make it possible to determine whether the first Leafwater had reached the discard pile by the moment of healing. Check separately whether the hand is full, under A-509.

**Patch**　[J04 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 701 · Own Summon and an external effect

For Fallen Dragon, the Ward from Lion Guard Strategist is applied first, then its Summon. For Stalwart Ally, the check of East Empire Crafter takes into account the health after the buff from Ally’s own Summon. The patch does not say whether the order in time changed in the process. The general rule “own effect is always first” is already refuted by the Fallen Dragon example. If the order for Stalwart Ally did change, the pair also refutes the opposite rule “external effect is always first”. See 605.2, 605.2b and B-937.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 702 · Other checks on summon

High Hrothgar is processed after the effects of Clockwork Dragon and Rift Thane. Shalk, Nix-Hound and Kagouti Fabricant take into account a neutral card created when they are summoned. This makes the interaction with Corsair Ship depend on the moment of the check.

**Patch**　[S05 · 2.7](https://legends-decks.com/archives/30865) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [S02 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 703 · Simultaneous summon

If several cards are summoned simultaneously, one of them counts as the last summoned for Flamespear Dragon. The patch does not say how to determine it from coordinates, time of placement or order in the deck. For the complete destruction of full lanes, the number of summons by Forward Camp was fixed separately.

**Patch**　[U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 704 · Treasure Hunt

The creature checks draws on your turn. The list can be completed over several turns. The reward is given once. If the first of two cards of one draw completed the list, the reward waits for the second card. The event of the condition being met precedes the reward itself. For the reset of progress when the source leaves, see A-614.

**Rule**　[D06 · various](https://legends-decks.com/archives/29299) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 705 · Shout, Empower and Exalt

A Shout is an action. Playing it raises the level of the other copies, up to the third. Each separate instance of damage to the opponent increases the corresponding Empower effect for this turn. Exalt gives the option to pay extra on playing for an additional effect.

**Rule**　[U23 · Shouts](https://en.uesp.net/wiki/Legends:Shouts) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U17 · Empower](https://en.uesp.net/wiki/Legends:Empower) · [U22 · Exalt](https://en.uesp.net/wiki/Legends:Exalt)

### 706 · Wax, Wane and Plot

In the normal cycle Wax is active on an odd turn, Wane on an even turn. For Plot, another card must have been played earlier on the same turn. The mere appearance of a creature from an effect does not prove that a new card was played.

**Rule**　[U21 · Wax and Wane](https://en.uesp.net/wiki/Legends:Wax_and_Wane) · [D06 · various](https://legends-decks.com/archives/29299) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 707 · Items and Mobilize

A played item gives the wielder the stats and keywords it provides. Mobilize allows you to play an item to an empty lane, summon a 1/1 Recruit and equip it. Here a card of type Item is played, unlike equipping by a support that is already in play.

**Rule**　[D06 · various](https://legends-decks.com/archives/29299) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 708 · Free slot for an automatic summon

For Conjuration Scholar, patch 2.2.1 directly allows Frost Atronach to appear in the adjacent lane if its own lane is full. For Hist Grove with two full lanes, the useless sacrifice at the start of the turn was fixed. Do not try to derive a universal way of choosing the lane from these two fixes.

For the old (Dire Wolf) client, in 2016 (beta) and 2017, players wrote that effects summoning in each lane lose the copy for a full lane instead of moving it (E365). No recording.

Two players’ statements touch this. On 30.09.2018, before the patch, one reported that Conjuration Scholar no longer summoned into the other lane. In May 2019 another wrote that every summoning effect uses the other lane when its own is full and summons nothing when both are (E71). There are no recordings.

Also from 2018: a patch line pasted by a player in May 2018 sends the creature of Genius Pathmage to the other lane when its own is full (E267), and at the launch of client 2.0 players wrote that actions such as Conscription sent creatures without room to the discard pile (E287), a bug that the 2.1 patch notes, pasted on 29.09.2018 (message 495585220398022668), say was fixed for Tullius’ Conscription. The first is about one card, the second about a launch bug.

Players’ accounts also name Adoring Fan: Solo_mag described an endless turn when the fans return together with other cards. His recording shows the turn not advancing from about 2:28, while creatures still vanish and reappear for several minutes; a second recording of his shows no fault, and the cause is not established (E419). In January 2025 he recalled that when 9 cards had to appear at once the game replayed the same turn (E420); this has no recording. In February 2024 he and another player noted that the return of a creature hidden by Alfiq Illusionist also needs a free slot and that the Illusionist cannot hide itself; a recording made then shows the prompt coming again for a returned or copied Illusionist and does not test these two points (E436).

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E267 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/441602234841694208) · [E287 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/495085796085334017) · [E365 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/312809538799665164) · [E419 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1025361059445489746) · [E420 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1334435162758578228) · [E436 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1211243700957483018)

### 709 · Manic Jack outside play

According to 2.7, gaining a keyword that Manic Jack already has does not give it another +1/+1. A new keyword can give the buff outside play. In 2.7 a known issue with Echo of Akatosh when drawing a double card is noted separately. In 2.8 the gaining of +1/+1 when a keyword is granted during a draw was fixed. For a video with this combination, the cut-off date of 21 March 2019 matters.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

### 710 · Invade after the autumn fixes

If there is no Oblivion Gate, a gate is summoned in the right lane. In the late description, Invade upgrades one gate of the highest level. Players discussed the fix to this behavior on 21 November 2019. Separately, on 31 October, the return to level 1 on leaving play and on copying is described. The normal cost of the gate became 3. October reports from before the fix record the level being kept in hand. For gates of the same level the official post of 21 November 2019 names the order: “If you have multiple Oblivion Gates at the same level, Invading will upgrade the gate in the right-most lane. If you have multiple gates in the same lane, Invading will upgrade the left-most gate.” No recording of this choice has been found.

A recording of August 2020 shows the text of a level 4 gate, “Immune to Silence. Permanently Shackled.”, and the hint about levels: +1/+1 for summoned Daedra and +0/+2 per level for the gate from level 2, the reduction of 1 from level 3, keywords from level 4 (E530). Players’ statements add the following; none has a recording of its own. A gate cannot be Silenced (October 2019, February 2020; E142). A gate taken through Arrest kept its high level for its new controller (October 2020; E143; the screenshot shows a damaged 0/13 gate on his side, not the capture). In October–November 2019 the levels were retold as follows: a 0/4 that gives friendly Daedra +0/+1; each upgrade adds 2 health; +1/+1 at level 2; also a cost reduction of 1 at level 3; random keywords from level 4; and the reductions of several gates add up (E144).

A Sparkypants developer, [participant 23], stated on 6 October 2019 that a copy of a gate keeps its current level, “Copying a lvl 2 0/6 with doppel makes a second lvl 2 0/6.” (the card is taken to be Doppelganger), and that a gate does not come from the random pool: “Can you pull a gate from the rng pool? If that's what you are asking, nope.” (E160). The statement is earlier than the description of 31 October given above, by which a gate returns to level 1 on copying; it is therefore no evidence of how copying works after that change. There is no recording.

Further players’ reports, none with a recording. Before the fix of 21 November 2019, one Invade upgraded every Oblivion Gate on the board (October and November 2019; recalled in 2021; E205). Unexpected Arrival gives a card by the Oblivion Gate level; one player saw that at level 20 the card did not go past cost 12, which he took to be Iron Atronach (October 2019; E206; his screenshot shows the 12-cost text, Iron Atronach and a 0/42 gate). A high-level Oblivion Gate stolen through Miraak kept giving keywords to the Atronach creatures summoned (December 2019; E207), in line with E143. An Oblivion Gate shuffled into a deck by A New Era has no level (November 2023; E208). With the right lane full the Oblivion Gate comes to the left one (October 2019; E209).

The developers’ article of 27 September 2019, before the release of Jaws of Oblivion, states: “When you Invade, if you don’t have an Oblivion Gate, you summon one in the right lane.” Each further Invade upgrades the gate by two health and an ability: level 1 gives a summoned Daedra +0/+1, level 2 +1/+1, level 3 also a cost 1 less, level 4 also a random keyword, level 5 two random keywords, and after level 5 the gate keeps gaining two health and one more keyword. A gate cannot attack (E396). This is the official source for the levels retold above; the changes of 31 October and 21 November 2019 are later than the article.

Players recalled in 2022 that before the fixes a gate kept its level when returned to hand, that gates stacked and cost 0 (E439). These are recollections years later, partly by hearsay; on the level they agree with E205.

**Observation**　[Y18 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/di5tti/) · [Y19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dpojow/) · [Y20 · Catalogue](https://legends-decks.com/archives/29281) · [Y21 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzlt7p/) · [Y22 · Catalogue](https://legends-decks.com/archives/29067) · [E56 · Discord](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539) · [E142 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/632101306848509973) · [E143 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/761692849242243142) · [E144 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/646641965479493643) · [E160 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/630210495604850698) · [E205 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631280347514011658) · [E206 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/634591697665261568) · [E207 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/657325313809842188) · [E208 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1178672390016880651) · [E209 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631183145168797716) · [E396 · 2019](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [E439 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1045996469867511848) · [E530 · Twitch](https://clips.twitch.tv/KathishBlazingChowderSoBayed)

### 801 · Why does Crafter not save itself?

You have a 3/3 Crystal Tower Crafter without Ward. You play Ice Storm. The 3 damage kills Crafter before it gains +1/+1. This outcome is given directly in the description of 1.63. The old When wording in the screenshot does not by itself change it.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443)

### 802 · Whom will Cavalier buff?

You have Guildsworn Honeytongue and Cavalier. The opponent has a normal 2/2 creature. The Expertise condition is met. You agree to the exchange. If nothing else intervenes, the creature received is already friendly by the time of the +1/+1 and becomes 3/3. The patch confirms the order, while 3/3 is an inference from the texts.

**Inference**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 803 · Why does Chanter look for a ten?

Siege of Stros M’Kai is played at a cost of 10 and brings in Seht’s Masterwork. The deck contains a suitable creature costing 10 and a slot is free. Chanter uses 10. The May report about Red Bramman costing 9 describes a bug before 2.10. It does not refute the later rule.

**Inference**　[A06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bl6pvg/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 804 · How much will pass through the defender?

The attacker’s power is 5, and it has Lethal and Breakthrough. The target has 3 health left. Without Ward the opponent will take 2, not 4. With Ward on the target the opponent will take 0. In the first case the attacker’s Pilfer may trigger. In the second there is no carried-over damage.

**Inference**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [D06 · various](https://legends-decks.com/archives/29299)

### 805 · How to tell Curse from damage?

The creature is 4/4. After a Curse of −1/−1 and one normal damage it is 3/2. Heal gives 3/3. If Silence is then applied, the Curse disappears and the stats become 4/4. Both numbers matter for the check.

**Inference**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal)

### 806 · What does a rune response cancel?

An attack that takes health from 26 to 25 destroys one rune. There is a Relentless Raider. With a successful Silence from a Prophecy and no other effects, the opponent will stay at 25. Without a response, Raider will deal one more damage, to 24. This is an inference from the fixes; there is no separate recording of this game.

**Inference**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 807 · What remains after mutual death?

Pack Leader deals excess damage through Breakthrough and dies from the damage dealt back. If Pilfer triggered and there is a slot, Young Wolf appears. In patch 2.13 this situation is named directly. For Veteran the result would be different, because there survival is part of the condition.

**Patch**　[B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 808 · Expertise from Corsair Ship?

The support has been in play since the previous turn. This turn the player played only a creature, which received an item from the support. This does not meet the Expertise condition. If instead the player plays an item with Mobilize themselves, the condition is met.

**Inference**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [D06 · various](https://legends-decks.com/archives/29299)

### 809 · Ayrenn and two copies of Leafwater Blessing

There are ten cards in hand, including Ayrenn, Dominion Queen. The only actions in your discard pile are two copies of Leafwater Blessing. You play Ayrenn, and there are nine cards in hand. Summon takes one copy, and the hand is full again. If nothing prevents it, Ayrenn deals 1 damage and heals through Drain. The second copy stays in the discard pile under A-509. The total without other reactions is one damage. For comparison, start with nine cards. After Summon there are nine in hand, the second copy fits and gives one more trigger. Two damage in total. This is a calculation from the rules, without the Blessings themselves being played. It is assumed that runes and other effects do not change the position.



Players in Discord described the loop on 26 April and 2 May 2019: it ignored the runes and went on after the turn timer had run out, though two held that an effect stops at that moment, one of them unsure, and another replied that it does not at present (E250). Whether the other player could concede is disputed there: one said no, others that leaving or surrender remains possible. In the same talk the loop was called unintended and about to be hotfixed, and a hotfix of Leafwater Blessing was announced on 03.05.2019; what it changed is not seen (E250). 104.1a is not changed. There is no recording.

**Inference**　[L10 · Catalogue](https://legends-decks.com/archives/29307) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [E250 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/571405038162018328)

### 810 · Pilfer without an attack

A creature with Pilfer itself deals 1 damage to the opponent with its own ability, outside an attack. According to the client tooltip in the second frame of P11, this is enough for the Pilfer condition. If the same damage was dealt by a separate action of the player, the creature has no damage event of its own. To tell these cases apart in a recording, check the source of the damage and the change from Pilfer. The frame contains the tooltip; it does not show the game itself.

**Inference**　[P11 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1idozo7/thats_it/)

### 812 · Can a Prophecy choose the attacker?

Fiery Imp destroys a rune with the additional damage from its attack. The opponent gets a targeted Prophecy. After the 2.4 fix, the current stage of the attack does not by itself prevent choosing Imp, if it is a legal target. Decide separately what happens to the main strike if the attacker has been removed. The patch answers only the question of whether the target is available.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [DC17 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467133569871773778)

### 813 · Flame Lash and Magister

Suppose Flame Lash deals 2 damage and heals for 2. The target has 5 health, there is no Ward, and Magister stays in play. After the first instance the target has 3 health. According to the player’s description, Magister deals 2 more, and the target is left with 1. The healing is 2, once. The example separates additional damage from a repeated play of the whole action. For the conditions for checking Magister leaving play in the original client, see B-910.

**Inference**　[DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [X21 · Catalogue](https://tesl-decks.com/en/cards/dragonfire-wizard-yR)

### 814 · Two items and one animation

One creature has two copies of Fork of Horripilation. It carries out Slay. With enough room in hand and six cards available, two abilities of three each give six cards. The host of the experiment reports exactly this result, although he noticed only one characteristic animation. It is more reliable to count triggers by the number of cards before and after.

**Observation**　[V23 · YouTube](https://www.youtube.com/watch?v=gFXVJt0QYTU&t=317s) · [X18 · Catalogue](https://legends-decks.com/archives/29095)

### 816 · Curse and the removal of a positive buff

After a Curse, a 3/3 is left as a 2/2 with a lowered maximum. According to a player’s report, Expunge can give a card, although the healing does not return the third point. Silence removes the Curse and returns 3/3. In another report, Young Mammoth after 2 damage, a +2/+2 buff and Silence ends at 4/4. For such a purely positive buff, a cap on current health at the base maximum is consistent with the observation. Do not extend this model to mixed effects.

**Observation**　[Y27 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d6j8gp/) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [Y28 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzpda7/) · [U09 · UESP](https://en.uesp.net/wiki/Legends:Heal)

### 817 · Sun-in-Shadow and Forsworn Guide

At the start of V25 Sun-in-Shadow is already in hand. At 00:10–00:16 the player explains that he returned it with the Reachman at a cost of two magicka. The pointer from the card in hand is aimed at a 5/5 Forsworn Guide. At 00:16–00:17 chains appear on Guide and a list of actions opens. At 00:35,7 the player chooses Sorcerer’s Negation. The card is burned with the hand full (00:38–00:39). Then the client offers to copy Ulfric’s Uprising through Betray. So, after the source has left, the player still makes a decision that affects the result. This is strong evidence that a targeted Summon continues, according to 2.3. The limits of the inference are in B-915.

**Observation**　[V25 · Video](TESL_Sun_in_Shadow.html) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP) · [Z02 · Catalogue](https://tesl-decks.com/en/cards/forsworn-guide-gF) · [Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 818 · Swims-at-Night and the disappearing surcharge

According to 2.9, Swims-at-Night does not get the buff when an originally free card that has become more expensive itself returns the source of the surcharge to hand. An example from the card texts, with no other modifiers, is Close Call, costing 0 + 2, played on your own Withered Hand Cultist. After the return the surcharge disappears, and no +1/+1 is due for this play. The names of the pair are reconstructed. Both a check of the condition on playing and a late check of the stored cost explain the result. The patch rules out a recalculation from the final board alone. Swims itself stays in play.

**Inference**　[Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [Z12 · Catalogue](https://tesl-decks.com/en/cards/withered-hand-cultist-rW) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1001 · Where the card comes from

For each effect, establish where it takes the card from. Chanter looks for a creature in the deck, High Rock Summoner creates a card in hand, and Conjuration Tutor reacts to a summon that has already happened. Alfiq Conjurer checks the type of the consumed card and chooses between two set results. To prove inclusion in a random pool, you need to see an output from exactly the effect under study.

**Inference**　[X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [Y12 · Catalogue](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1002 · Who is recognized as an Atronach

In June 2017 Bethesda described the doubling of Lava, of Storm from Dark Rift, and of Flesh with the help of Conjuration Tutor. In July 2024 Solo_mag wrote that the Orb of Vaermina takes cards from the original deck list and not from the remaining deck (E435). In 2.8 Fetcherfly Golem received the Atronach type, and Atronach cards began to show this type. A player later described the doubling of the Golem. In 2.14 the highlighting of all Atronachs for Alfiq Conjurer’s Consume was fixed. When it consumes an Atronach, Alfiq summons Storm instead of Flame. The highlighting shows what is suitable for the choice. It does not follow from it that the Golem can come up from High Rock Summoner.

**Rule**　[Y01 · Original](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cec9sa/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1004 · What Sweet Roll tells you

When Chanter does not find a suitable creature in the deck, a special Sweet Roll may appear. It has cost 1 and stats 0/1. The zero denotes power. The cost of the search cannot be reconstructed from this card (B-815). With Wabbajack the situation is different. In 2.6 the developers directly added Sweet Roll to the list of possible results of the transformation. In a recording, first establish exactly which effect triggered.

**Inference**　[Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1005 · When Ancient Giant appears

Patch 2.14 describes two cases. If there is no suitable neutral creature for Cog Collector, it summons Ancient Giant, taking into account the number of Pilfer triggers. In the Madness lane, a creature with cost 12 turns into an Ancient Giant with cost 13 after Pilfer. The cost can also grow further. These examples do not set a general cost limit for other effects.

**Patch**　[Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 622 · Three explanations of When and After

Three models are compared. The first is taken from Solo’s original document (the file When and After TESL.docx in the origin folder of package 0.16; it is not part of the source register): When resolves immediately after the event that caused it, After resolves after the event and all the When abilities it caused, including Prophecy, have finished, and only if the source is still in play. The second: the words carry no meaning, the order is set separately for each card. The third: the word reflects a timing flag that the developers put on the ability. The meaning of the flag is confirmed for individual families of events, and the text and the flag may differ.

The first model correctly predicts the rune family. According to the developers’ statement, Companion Harbinger resolves before Prophecy, Raider and Healer after it. This is carried over to Beast Form by inference. See 703.3. There is one direct counterexample to it: before 1.63 Crafter with a When condition already received its buff after the effect of the action, that is, When did not guarantee early resolution. Two more of its parts are not refuted, but not proved either. In 1.66 four cards with Ward changed After to When for the first time without an announced change of behavior, and the consequence of the model for them is not verified (B-928). The requirement on the source is confirmed only for Silence through Prophecy, that is, for loss of the ability, not for leaving play (B-929).

The second model does not explain why the developers changed the word for the sake of a stated result for Raider and Healer, or why in 2.4 they brought Chanter and Delphine to After timing “as dictated by the card text”. The latter record shows that After is a separate property of the ability. The developers considered a mismatch between this property and the text to be an error.

The third model is consistent with all the records listed. Its price is lower predictive power. For a card outside the confirmed families the word gives an expectation, not a rule. Therefore the rulebook sets the order only for the named cards (602.3–602.7, 703.3–703.4a).

**Inference**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 623 · Audit of chapter 6

Each rule of sections 600–605 and 703.3–703.4a is assigned to one of five levels. Since edition 0.19 three rules, since 0.22 four, since 0.23 five and since 0.25 six, rest on direct observation of a client recording. Developer statement: 600.4, 602.4a, 602.5, 602.6, 602.7, 603.3a, 603.4a, 603.4b, 603.4c, 603.5a, 603.6, 604.3, 604.4a, 604.4b, 605.1, 605.2, 605.2a, 605.3, 605.4a, 605.4b, 605.5, 605.6a, 703.3, 703.4, 703.4a. Card text and reference wiki: 600.1, 600.2, 601.2, 601.3, 603.2. Editorial generalisation: 600.3, 601.1, 601.2a, 602.1, 602.2, 602.3, 602.4, 602.4b, 603.1, 603.3, 603.4, 603.5, 604.1, 604.2, 604.4, 605.4. Written puzzle solution: 605.2b. Observation of a client recording: 602.4c, 603.5b, 604.1a, 604.1b, 605.6, 605.6b. Since edition 0.21 rule 605.2b is also seen in a recording of a playthrough (H69); its level is not changed, because the second creature was not identified in the frames. Since edition 0.24 rule 703.4 is also seen in recordings (E19, E20, E21, E22); its level stays, because the rule was taken from the developers’ statement. Since edition 0.25 the same holds for 602.4a: for Hexmage the order is seen in recordings (E27, E28).

The generalisations are kept as a frame for the specific rules. For each of them, except the terminological and cross-referencing rules 600.3, 602.1, 603.1 and 605.4, the matrix names a refuting observation. Rules 602.3 and 602.4 were rewritten in edition 0.17 so as not to promise an order for cards without a source of their own. Notes to the same effect were added to 603.4a and 703.4a. The first-level rules are worded within the limits of the cards named in the source. In 703.3 the direct statement concerns Companion Harbinger; for Beast Form the order is inferred from it. For each rule the competing explanation and the refuting observation are recorded in the file TESL_rule_matrix.csv.

Patch notes say what should happen after a fix. They do not show a game. The first-level rules remain statements; a recording that agrees with one, as with 703.4, does not by itself change its level. The six rules with an observation describe what is visible in the frames: 603.5b, 604.1a, 605.6 and 605.6b in one recording each, 604.1b in three, 602.4c in four. The build number is not visible in these recordings.

**Cross-check**　[H10 · 1.71.0](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H11 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H59 · Wispmother](TESL_Solo_2023.html) · [H60 · Fingers](TESL_Solo_2023.html) · [H62 · Night Mother](TESL_Solo_2023.html) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk)

### 624 · Ward: from After to When

Before patch 1.66 four cards with Ward read After. In the February 2017 data dump this is After … loses a Ward. Patch 1.63 replaced the wording with After … Ward is broken and tied the edit to “the proper timing of breaking a Ward”. With the same patch Ahnassi began to steal a Ward without breaking it. Patch 1.66, without explanation, gave these cards When for the first time. In the same patch the description of Beast Form received When, and a month later Companion Harbinger was set to resolve before Prophecy.

A limit of the method follows from this. The word on a card cannot be read without a version. Recordings before 1.66 show these cards with After, later recordings with When. The statement of the original document that these cards belong to When is true for the text from 1.66 on and false for earlier versions. No new changes to this text have been found in the patch notes after 1.66.

The reason for the change of word in 1.66 is unknown. The check of the behavior is described in B-928.

**Patch**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792)

### 625 · What was confirmed in the original document

Confirmed by developer statements: After for a rune on Raider and Healer resolves after the response through Prophecy. Companion Harbinger resolves before it; this is carried over to Beast Form by inference (703.3). After for playing an action on Crafter, Savant and Hexmage resolves after the effect of the action; Chanter and Delphine are flagged as After (602.4a). Silence through Prophecy cancels After for a rune. For cards with a printed When for a rune, such as Morthal Executioner, the order is not shown separately (B-919).

Not confirmed as a general rule: the requirement “the source of an After must remain in play”. There is a direct record only for Silence, that is, for loss of the ability, not for leaving play. The 1.65 record about Chanter destroyed by an action allows both readings. See B-929.

Refuted as a general rule: “When always before After”. Before 1.63 Crafter, with the text When, received its buff after the effect of the action. Auridon Paladin and Swindler’s Market keep When. For Paladin the order is not established separately. Market does resolve before the effect of the action and before Hexmage with After (602.4c); this is an observation of one card, not a return to the general rule.

Requires a caveat about the version: the lists of When and After cards. Raider and Healer read When until the middle of 2017, the cards with Ward read After until 1.66.

**Inference**　[R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J07 · Auridon Paladin](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J12 · Swindler’s Market](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 626 · Patch records about order outside the rules of chapter 6

The patch notes tree contains records about the order of events. Except for the records about Treasure Hunt (603.6) and High Hrothgar (605.2a), they were not included in the rules of chapter 6. Each speaks of a named card, a pair of cards or one mechanic and describes the behavior after the change. No general rule can be inferred from them.

A reaction waits for the end of the effect. Since 1.69.0 Treasure Hunt does not interrupt an effect that is being carried out.

The source or a participant died. A creature with Slay does not receive the buff from its own Slay if it is destroyed. Cog Collector, killed by a creature whose Slay draws a card, summons a creature of the correct cost. Lucien Lachance, having died from Alduin’s Summon together with the enemy creatures, still buffs Alduin. Blood Pact Messenger draws two cards if it died in an exchange of combat damage while Skooma Underboss is present. Daring Heist can be played if a creature with Breakthrough dealt damage to the opponent and died. Master of Incunabula does not use the Expertise of a Guildsworn Honeytongue destroyed by another Expertise ability. For Brutal Ashlander the dealing of damage after the destruction of possible targets was fixed; the record gives no details.

Order within one ability. If Earthbone Spinner’s Summon Silences a creature and kills it, Heirloom Greatsword does not return to its owner’s hand. Battlemage’s Onslaught draws cards in the order named in the card text. Mercenary Captain, when consuming Ill-Fated Scholar, first puts Insidious Spirit into play, and Insidious Spirit gets +1/+1.

Runes. A creature with Beast Form stolen by Night Talon Lord does not change from a rune that the same Night Talon Lord destroyed. A creature transformed through Wabbajack into a creature with Beast Form cannot attack on the same turn after Beast Form triggers. A card with Prophecy drawn for the destruction of a rune receives the buff from Gates of Madness. Spear of Embers and items with Mobilize and Prophecy, played from a rune, receive a keyword from Arcane Enchanter.

End of turn. Two-Moons Contemplation triggers after the damage of Blighted Werebat and Stormcloak Camp. Conjurer’s Spirit does not count the healing of the previous turn and counts the healing from Guildsworn Revitalizer at the end of the turn. Since 2.11 Disciple of Namira draws cards at the end of each turn for friendly creatures that died in its lane.

Other. The Ruby Throne does not give the crown to several Unique creatures summoned at the same time. Sentinel Battlemace and Covenant Masterpiece do not return a broken Ward on the recalculation from Skilled Blacksmith. Since 1.60.1 Hist Grove triggers at the start of the turn. Since 1.68.0 High Hrothgar counts a buff received by a creature on summon.

The full list of records with verbatim text is in the files patch_chronology.csv and patch_timing.csv, the chains by card are in TESL_patch_tree.html.

**Developer statements**　[H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H28 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H29 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H30 · 1.65.1](https://en.uesp.net/wiki/Legends:Patch/1.65.1) · [H31 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H32 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H33 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0) · [H34 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H35 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H36 · 2.4](https://en.uesp.net/wiki/Legends:Patch/2.4) · [H37 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [H38 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H39 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H41 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H42 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H43 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H44 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H45 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H46 · 2.11.1](https://en.uesp.net/wiki/Legends:Patch/2.11.1) · [H47 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H49 · 1.60.1](https://en.uesp.net/wiki/Legends:Patch/1.60.1) · [H50 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

### 627 · Puzzles against chapter 6

Six puzzles were checked against written solutions: C03, N10, D07, S10, D11 and D09. The inferences were obtained by calculation: without the named trigger the damage or the magicka does not add up. For D11 and S10 recordings of playthroughs were viewed in edition 0.21 (A-632); for the other four no playthrough was watched. Apart from these recordings, frames of the last client exist only for the starting positions. For those four the only frames of walkthroughs are individual illustrations from a 2018 article.

The calculation confirms 601.1, 601.2, 603.2 and 604.2. Creatures summoned through Slay are visible to abilities watching for a summon (N10). Summon resolves for creatures returned or copied by an effect (D07, D11), and again through Ulfric’s Uprising (D09). Damage through Archer’s Gambit and Quicksilver Crossbow is dealt by the moved or equipped creature, so its Lethal and Slay apply (C03, N10, D07).

No puzzle requires the general order “When before After”. East Empire Crafter in S10 acts before Trouble Seeker’s Summon, and with Stalwart Ally it counts health already increased by that creature’s own Summon. If the 2.14 fix changed the order in time, this pair stands in the way of a single scheme for When on summon. If it changed only the health that is counted, a contradiction is not proved. See B-937.

The D11 solution of 15.04.2018 already contains the behavior of 603.4a. For 13 damage in D11 the damage of both copies of Mudcrab Anklesnapper is also needed, one of which Forsworn Guide returns to hand in the same Ulfric’s Uprising. Either the Summon abilities of the Crabs resolve before Guide’s Summon, or a non-targeted Summon resolves even after its source has left. In two recordings of D11 from 2018 the damage of the Crabs comes after all the prompts, which speaks against the first. From the April recording it is inferred that the returned Crab deals its damage too. In a recording of client 2.0 from October 2018 the returned Crab deals no damage (E01), so there the solution is 1 short. Rule 603.4a is not extended to this case. See A-632 and B-936.

Starting magicka in the frames of 17.01.2025: C03 10, N10 12, D07 12, D09 40. For N10, D07 and D09 this is 1, 1 and 5 more than the values in the texts of the reference wikis written before the servers were shut down, and in the rows of the register. For C03 a 2018 frame, the early UESP text and the Legends Decks catalogue give 9, the German reference wiki gives 10. The difference offsets changes made to cards by patches: a cost increase and, in D09, a reduction of the magicka from Nix-Ox’s Summon. The date of the change is not established. In edition 0.19 the puzzle atlas is corrected according to these frames: the headings of N10, D07 and D09 show 12, 12 and 40. Recordings of December 2021 already show 12 maximum magicka in N10 (E97) and D07 (E96), so the change of these two is older than that.

**Calculation from written solutions**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H51 · C03](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52 · N10](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [H53 · D07](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [H56 · D09](https://en.uesp.net/wiki/Legends:Unite_the_Houses_%28puzzle%29) · [H57 · frames](https://www.elderscrollsportal.de/almanach/Datei:LG_R%C3%A4tsel_Hlaalu-Initiation.jpg) · [PQ02 · GameSkinny](https://www.gameskinny.com/tips/elder-scrolls-legends-houses-of-morrowind-puzzles-solutions-guide/) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [E97 · YouTube](https://www.youtube.com/watch?v=qoLjMioUtQQ&t=24s) · [E96 · YouTube](https://www.youtube.com/watch?v=N4zZX8y94o8&t=20s)

### 628 · What Solo_mag’s 2023 recordings showed for chapter 6

Ten clips and four short recordings from 2023 were rechecked frame by frame. This is the original client; the build number is not visible in any recording, and the date is taken from the file name. Below is what relates to the order of events. For each observation it is stated what is not in the frame.

Wispmother and Ancano. Ancano is played in the left lane. Two Wispmothers in turn create copies of it in the right lane; the second copy appears at 00:22,9. The target prompt “Deal 5 damage.” from the original appears at 00:23,0, when both copies are already in place. Then three Summons deal 5 each: the original, the first copy, the second copy. Not visible: why only two of the five Wispmothers triggered, and what would have happened if there had been free slots for the rest. See 605.6 and B-942.

Fingers of the Mountain. The three bolts go separately. The 1/1 creature that received the first is removed from play before the second, and the lane shifts. Not visible: the target selection windows (the card was played by the opponent) and triggers of other cards between the instances. See 603.5b. A recording of 2024 with three bolts shows the Last Gasp of a creature killed by the second bolt only after the third one (E112).

Two copies of The Night Mother. Both are played before the first death of enemy creatures and count the same deaths. After the third batch of eight Recruits, the left support, played first, carries out its whole effect: 20 damage, 20 healing, a draw of eight cards up to a full hand. Only then does the right one deal 20 and heal for 20; there is no draw: the hand is full. Not visible: on which death the counter reached 20. See 604.1a, 604.1b and B-940.

Battle of Chalman Keep. In two recordings the lanes are filled in the same order: the opponent’s left, the opponent’s right, the player’s own left, the player’s own right, then Guard. In the recording of 31.01.2023 the filling of one player’s left and right lanes overlaps by 0.1 s, and there is a pause between the players. In the short recording of 23.04.2023 (H62) there are pauses between all the stages. This is the order of the animation. In the frames of these recordings no card is visible whose outcome would depend on this order, so rule 604.3 was not changed.

Simultaneous death. In the recording of 31.01.2023, after the Summon of Wildfire Dragon (“Summon: Deal 1 damage to all other creatures.”; Lethal granted by an outside effect), eight creatures stand at 0 health for about 25 seconds. Then they and seven more creatures with nonzero health are destroyed in one frame. During this time two identical supports of the player flash 15 times each. The Dragon’s Slay gives its +1/+1 buffs one at a time. Not visible: the texts of the supports and the cause of death of the creatures that had health left after 1 damage. See 800.2a and B-939. In the same short recording of 23.04.2023 the eight Recruits from Reverberating Strike also die in one frame.

End of the game. The client shows the loser’s health as negative: “-25” after a hit for 51 at 26, “-4”, “-10”, “-2”. On such a hit no cards are drawn for the rune thresholds crossed; the game ends at once. Not visible: a case where such a hit is dealt to a player who would have drawn a card with Prophecy for a crossed rune.

**Frame-by-frame observation · limits stated**　[H59 · Wispmother](TESL_Solo_2023.html) · [H60 · Fingers](TESL_Solo_2023.html) · [H62 · Night Mother](TESL_Solo_2023.html) · [H61 · Chalman Keep](TESL_Solo_2023.html) · [H64 · end of the game 12.04.2023](TESL_Solo_2023.html) · [E112 · YouTube](https://www.youtube.com/watch?v=CPUfEdeTh0Q&t=1265s)

### 629 · The client glossary as of 23.04.2023

In the stream recording of 23.04.2023 the section Glossary → Game Terms is scrolled through. This is the text of the client itself, at the level “card and client text”. It does not show behavior and does not describe the order of events.

The wordings are consistent with rules 700.2, 704, 706.1, 706.3, 801.1, 801.3, 804.2 and 806.1. Three entries add clarifications. Hand Size names an exception to the hand limit: an unplayed card with Prophecy (700.3a). Lethal applies to damage “through combat or other abilities”, that is, not only in combat (800.2). Treasure Hunt checks cards drawn on your own turn, not necessarily in the same turn, and the effect happens once (806.1, 806.2).

The glossary adds nothing to the open questions. The Ward entry (“The first time a creature with a Ward takes damage, that damage is prevented and the Ward is destroyed.”) does not say when a reaction to the destruction of the Ward resolves (B-928). There are no entries about the requirement that the source of an After be in play (B-929). The text of Afflicted Alit in the collection on the same date is “Summon: Deal 2 damage to each player.”; it does not name a rule for simultaneous defeat (B-911, B-935).

Both 2023 streams contain no games. The recording of 13.03.2023 (69 minutes) does not relate to the game: it was reviewed on contact sheets at 10-second intervals, and it has no row in the register. The stream of 23.04.2023 (3.2 hours) is the menu, the collection and the glossary up to 60:42, then a black screen with overlays.

**Client text**　[H58 · Glossary](TESL_Solo_2023.html) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit)

### 630 · V25 after the recheck: what is actually in the clip

Clip V25 was reviewed again frame by frame. The inference for 603.4a stands: the Summon of Sun-in-Shadow chooses a target and carries out the search when the card itself is already in hand. The arrow and the chains come from the card in hand. The moment of the return is not in the frame; it is reconstructed from the log and from the two Reachman Guidance buffs on Forsworn Guide.

Clarifications to the earlier description. The log at 00:26 shows an earlier normal play of Sun-in-Shadow: that time it Shackled Therana and drew Ulfric’s Uprising. During the current chain the log does not change, and it is rewritten in full at 01:13,5. Inference: the chain is written to the log when it ends, so it does not conflict with the pair “Guide and Sorcerer’s Negation”.

Therana triggers twice. The first time, three copies of Ulfric’s Uprising (0) go into the deck at 00:39,2–00:40,3, after the effect of the original and before the Betray prompt. The second time is at 01:13,5–01:14,8, after the effect of the Betray copy and all of its Summons, including the canceled one. Between them: the sacrifice of Determined Supplier, its Last Gasp (max magicka 44, then 50), the effect of the copy. The size of the deck after the shuffles is not shown in the frame, so the measurement from B-927 has not been carried out.

In the Betray copy Sun-in-Shadow has no trigger: it is in hand. The 8/8 creature, in its own Summon, chooses it in hand and shows three copies (5, 7/9), which go into the deck. The prompt “Unsummon a creature.” from Forsworn Guide is canceled with the Cancel button. At 01:15–01:17 the Sun-in-Shadow card was dragged over the board and returned to hand; it was not played.

**Frame-by-frame observation**　[V25 · Video](TESL_Sun_in_Shadow.html)

### 631 · Hand, sacrifice, runes and the ring in the 2023 recordings

Hand limit. With ten cards in hand, a card that an effect draws from the deck is burned with the message “Your hand is full” (V25). A card drawn by the opponent at the start of the turn is burned with the message “Your opponent’s hand is full”; the size of the opponent’s hand at that moment is not shown. In the same recordings tooltips show a hand of up to 45 cards and an opponent’s hand of 100 cards. The hand grew after triggers of Mecinar, whose Summon puts the created card into hand; the deck did not change in the process. Inference: the limit applies to drawing a card from the deck, not to any arrival of a card in hand. In the 13.11.2023 recording four readings of the opponent’s hand, 84, 92, 97 and 100, match the number of the opponent’s cycles between them, one card per cycle (A-632). The glossary names only one exception — Prophecy.

Sacrifice with a full lane. The sacrifice window appears when a creature is played into a full lane. Before the choice it has only a Cancel button; the confirm button appears after the choice. Canceling returns the card to hand, and no magicka is spent. After the sacrifice the new creature stands in the last, fourth slot, and the others are shifted (recordings of 12.04.2023 and 07.11.2023). With two full lanes the sacrifice is chosen first, then the target of the Summon.

Fifth support. With four supports, playing a fifth opens the same sacrifice window. The new support took the slot of the sacrificed one.

Canceling Consume. The Summon of Dro-m’Athra Reaper opened a window for choosing from the discard pile. After canceling, the creature remained in play as a 3/2, the magicka was spent, and the player’s health did not change. A later check of another recording shows Cancel in the Consume window of a Veteran, where it appears to be used (E113).

Pilfer and another pile. A recording of July 2021 shows a card moved by Pilfer from the opponent’s discard pile losing its “+2/+2” (4/5 to 2/3), and Dro-m’Athra Reaper reacting to a creature that Mannimarco took out of a pile that is not the player’s own, although its text says “your discard pile” (E115).

Runes. The player’s health fell 20 → 14; the player drew a card, healed to 20 and again fell 20 → 14: the second time there is no card. This is consistent with 702.2. Ring of Namira, after healing for 42, deals damage in instances of 1 and stops when the opponent’s health reaches 0, on the 27th instance. The series of hits is not interrupted at the rune thresholds. In the frames reviewed no card with Prophecy is played from a rune, so the recordings add nothing to 703. See B-941. Recordings of 2019 and 2024 show the same series after Journey to Sovngarde: the healing as one number each time, then the damage in instances of 1 with no Prophecy (E103, E102).

Ring of Magicka. The second player has three charges. After a charge the client shows “5/4”: current magicka is above the max, and the max is unchanged. The activation itself is not in the frame.

Mulligan. The first player has three cards. A mark can be set and removed. All the marked cards are replaced in a single pass. One of the replacement cards had the same name as one set aside; whether it is the same copy is not visible.

**Frame-by-frame observation · limits stated**　[V25 · Video](TESL_Sun_in_Shadow.html) · [H65 · hand](TESL_Solo_2023.html) · [H64 · sacrifice and runes](TESL_Solo_2023.html) · [H63 · Consume and Ring of Namira](TESL_Solo_2023.html) · [H66 · ring and mulligan](TESL_Solo_2023.html) · [H58 · Glossary](TESL_Solo_2023.html) · [E115 · YouTube](https://www.youtube.com/watch?v=gWcpflipHCk&t=204s) · [E103 · YouTube](https://www.youtube.com/watch?v=lSZlt42qsnQ&t=215s) · [E102 · YouTube](https://www.youtube.com/watch?v=dSl1Ud-KD34&t=3790s) · [E113 · YouTube](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

### 632 · D11 and S10 in recordings, and the 2023 recordings viewed to the end

Two recordings of puzzle D11 and one of S10 were viewed frame by frame in a browser, without downloading. All three are the original client; the build number is not visible in any of them, and the date is the date of publication. The two 2023 recordings of Solo_mag that had been viewed only in part were viewed to the end.

D11, the returned Crab. In the recording published on 06.04.2018 Ulfric’s Uprising is played with two Mudcrab Anklesnappers in play. The first prompt of Forsworn Guide returns one Crab to hand, the second returns Sun-in-Shadow. Then come the prompts of the returned Sun-in-Shadow: the arrow comes from its card shown outside the lanes, and the searches of the deck follow. The opponent’s health stays 11 through all the prompts. After the last search there are two hits of 1: the first without a flash on any creature in play, the second after a flash on the remaining Crab. Magicka does not change between Uprising and the hits, so no card was played. Inference: the Summon of the Crab that had left play was carried out, and both Crabs dealt their damage after all the prompts, not before Guide’s Summon. This is the client before 2.0. In client 2.0 it is different. See B-936.

D11, the order. In the recording published on 05.06.2018 Guide’s prompts return both copies of Sun-in-Shadow, and both Crabs stay in play. The order is the same: Guide’s two prompts, the prompts and searches of the two returned Suns, and only then the two Crabs, each with a flash on the card and a hit of 1. The Crabs’ damage comes about 4 s after the last search, when the end-of-turn button is already lit and the player is aiming the next action. The order does not follow the position in the lane: the Sun in the left lane stood before the Guides, and the Crabs stood before the Sun in the right lane. What sets the order is not visible. In both recordings the opponent’s health is shown as 14 at the start and becomes 13 a few seconds later; in the June recording no card is played before that. The wiki gives 13.

S10. In the recording published on 15.04.2022 Trouble Seeker is played with a 2/4 creature in the other lane. The label “Guard” appears on Trouble Seeker at 00:34,0, and the prompt “Battle a creature.” at 00:36,0. In the Battle with Fortress Watchman 5/4 its power is shown as 4, it takes 5 damage and stands as a 4/1. The recording agrees with 605.2b, provided the 2/4 creature is East Empire Crafter. The text of the 2/4 creature was not read; that it is East Empire Crafter is taken from the puzzle description. Stalwart Ally is not in the video, so B-937 stays open.

A hand of 100 cards. In the 13.11.2023 recording the tooltip with the opponent’s hand was opened between the opponent’s cycles (a repeated effect of about 9 s with a purple portal at the opponent’s hand) and showed 84, 92, 97 and 100. Between the readings there are eight, five and three purple portals at the opponent’s hand. One portal adds one card. The counts at the edges of the intervals are accurate to within one. After 100 the cycles stop; whether 100 is a limit is not visible.

The 12.04.2023 recording. The tooltip at 10:03 belongs to the item “Treasure Map” (on screen: «Карта сокровищ») attached to a creature. Its text mentions Treasure Hunt, but no creature with Treasure Hunt is in play, and each of the two plays of the item draws one card. The recording says nothing about Treasure Hunt itself. The only Last Gasp found is on Varanis Courier (on screen: «Посланница Вараниса»): it dies three times in combat, and each time the card is drawn after the damage numbers and after the explosion has started, also when the opponent’s creature dies in the same explosion. No card with Slay is visible, so the order of Last Gasp and Slay cannot be taken from this recording.

**Frame-by-frame observation · limits stated**　[H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [H70 · hand](TESL_Solo_2023.html) · [H71 · 12.04.2023](TESL_Solo_2023.html)

## Appendix B · Open questions and hypothesis testing

Reference appendix. The numbers are kept for comparison with previous editions. Observations, explanations, calculations and proposals for verification are not rules in their own right.

### 610 · What the favorable order means

The developers named a guideline: magicka first, then new objects, moves, stat changes, and destruction and steal last. The client code has a ladder of the same kind (CC08): every triggered ability carries a place in it, though the code that uses the ladder is cut out. The place of a particular card is written in card data that has not been read, so the guideline does not predict every pair.

> Needed: Card data of the original client, or a recording of the pair in question.

**Observation**　[DC11 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1487821700182704288) · [DC12 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1483556755333185646) · [DC24 · Discord](https://discord.com/channels/186207370303504384/1432535406171390014/1515855149610963074) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [E94 · YouTube](https://www.youtube.com/watch?v=zSsh4EHUL44&t=365s) · [E93 · YouTube](https://www.youtube.com/watch?v=76NwYUl24ag&t=826s) · [CC08](TESL_client_code.txt)

### 611 · Chanter during shuffling and replacement

A New Era at cost 11 shuffles all creatures into the player’s deck. The host of TES MEISTERS reports that Chanter leaves before its effect and Ayleid Guardian does not appear. Separately, a Reddit post describes the absence of a three-cost creature after Dark Rebirth on Chanter itself. The copy appeared in the course of the action. The presence of a card with the same name at the end is not enough for a confident prediction. Neither report establishes the exact moment at which the reaction is registered. See B-912.

**Observation**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 612 · Betray and the availability of the action itself

According to a player’s report, if the action is taken from the discard pile between the first play and the repeat, the offer of a sacrifice may remain while the repeat does not take place. For Therana, check separately whether the copies from the first play were added and whether there was a second play. Without this, the absence of new copies after the sacrifice can be explained in several ways. X08 contains a full solution, but it is not established that V13 and X08 show one and the same turn. For the analysis of the steps and of the alternative branch see B-925–B-927.

**Open**　[X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 615 · When the source has left play

Patch 2.3 lets a targeted Summon resolve after its source has left. In the same patch Disciple of Namira stopped giving a draw when it dies together with other creatures. The absence of a draw does not prove that a ready effect was canceled. A player of 2016 says that she drew nothing in such a case already then (E405).

> Needed: Nothing for the late client: since 2.11 Disciple draws at the end of each turn. For old recordings check the text of the card.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z14 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z15 · 2.11 announcement](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E405 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/213381918882791425)

### 617 · What an animation from another zone proves

In 2.7, the chains of Icy Shambles coming from the player’s portrait after the death of the source were fixed. Before the 2.13 fix, the return of Ulfric’s Uprising from the discard pile through Ayrenn could look like a draw from the deck. So check the change in the state of the target and the new available choice. The starting point of an animation cannot be used to determine where and when the game registered the ability.

**Inference**　[Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Z08 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 618 · Two abilities claim the same creature

Three reports describe different pairs of abilities. For Umaril and Zumog Phoom, the expected 1/1 did not appear. When Umaril was killed by the Night Talon Lord, the creature returned Silenced to its previous side, in the other lane. When a marked Thorn Histmage was killed by the Lord, the author got a single 1/1. All three outcomes are compatible with the first successful return making the card unavailable to the second. They are not enough for a general priority scale. For Umaril the event is leaving, for Zumog it is death, for the Lord it is Slay.

**Inference**　[K05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/drzfys/) · [K06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K13 · Catalogue](https://tesl-decks.com/en/cards/zumog-phoom-vZ) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx)

### 619 · How to tell cancellation from the absence of a target

Record the source, the object affected and the result separately. For a repeated summon, check whether the card itself was still in the required zone. If another effect has already taken it, the absence of a second creature is compatible even with both abilities having started. In A-817, after the source left, an available target and the choice of an action remained. In A-416, the newly summoned creature was hit by mass damage. For Magister in the original, a frame is needed with a living target at the moment the source is removed (B-910).

**Inference**　[K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [V25 · Video](TESL_Sun_in_Shadow.html)

### 811 · What follows from Shadowmere’s 999/999?

Answered for the late client. The client code cuts power, maximum health and cost of a card to 999, and health of a creature or a player also cannot rise above 999; this is a limit of the stored value, not of the display (CC07, versions 2.5.2 and 2.17.0). A frame of Shadowmere with cost 999 and 999/999 (P05), a screenshot of 999/999 (E196) and the words of a long-time player (E88) agree. A player’s health has no lower limit in the code. In December 2018, before 2.5.2, a player reported a power above one billion (H88); there is no recording, so it is not known when the limit appeared.

> Needed: Nothing for the late client. For the client before 2.0: an article of Bethesda support says that numbers were not limited (N10), while a screenshot of April 2018 shows 999 (E139).

**Answered**　[P05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [P06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12vev9w/999999_shadowmere/) · [P01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12mb7hs/brand_new_otk_shadowmere/) · [V38 · YouTube](https://www.youtube.com/watch?v=PSe16z-5q74&t=30s) · [V39 · YouTube](https://www.youtube.com/watch?v=0TBHAIveT7U&t=148s) · [E196 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E139 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/431530740002586627) · [CC07](TESL_client_code.txt) · [N10](https://web.archive.org/web/20200921181720id_/https://help.bethesda.net/app/answers/detail/a_id/35442/~/why-do-i-have-an-issue-in-the-elder-scrolls%3A-legends-where-triple-digits-are)

### 815 · Defense of Bruma and the cost for Chanter

When a buff from the action itself changes its cost, it is not known whether Chanter of Akatosh looks for the cost before or after. One player with a two-cost creature in the deck got a Sweet Roll more than once; this disagrees with 603.3a for such an action. There is no screenshot.

> Needed: A recording with known creatures of cost 0 and 2 in the deck, a free slot and the cost visible at the moment of play.

**Open**　[A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y16 · Catalogue](https://tesl-decks.com/en/cards/defense-of-bruma-yj) · [Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [H90 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bdhfdf/)

### 901 · Housecarl and Prophecy

It is not known whether, in the old client, Ulfric’s Housecarl drew before the Prophecy response. A request of December 2017 suggests that this player saw the draw first (H91). This is indirect.

> Needed: A historical recording with the attacker’s hand, Housecarl, one destroyed rune and a real Prophecy response.

**Open**　[V10 · YouTube](https://www.youtube.com/watch?v=51P1XFwXCb8&t=1380s) · [D05 · various](https://legends-decks.com/archives/29038) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H91 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/7jdmgj/)

### 902 · Veteran and Prophecy

The reference wiki requires the creature to survive. Players describe Veteran being interrupted through Prophecy (X05, A-411). This shows that the creature must survive the response, not when the ability triggers.

> Needed: A frame in which the survival effect would change the outcome of the response, for example by raising health above the damage.

**Open**　[U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 903 · Old Actions

Before 2.11 Hexmage dealt 2 damage per action, afterwards 1. For dating, the visible stats, the text and the client number carry more weight. In V07 the source of the damage that destroyed the rune is not determined. In A09 the repeated Siege remains unclear.

**Open**　[A08 · 2.11](https://legends-decks.com/archives/29695) · [V07 · YouTube](https://www.youtube.com/watch?v=n0znEUAVKQI&t=263s) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 904 · Zones and limit states

Answered: a stolen creature that is returned to the hand goes to the hand of its current controller. The client code sends it there (CC10), an article of the beta says the same about the hand and the discard pile (N13), and players of 2017 and 2019 agree (E63). The client’s glossary says “its owner’s hand” (N19); in the code the owner is the current controller. This is now rule 404.1a. For an empty deck see A-507 and A-511, for fatal damage to both players B-911.

> Needed: Nothing for this question. The order of several responses to a single hit is part of B-941.

**Answered**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [CC10](TESL_client_code.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/)

### 905 · What would refute a specific ruling?

For A-806, a recording of the original version after 2.10 would be enough, in which a successful Silence for the same rune still leaves Raider’s own additional damage in place. For A-802, a frame before and after the exchange without other buffs is what matters. In both cases, save the link, the time, the signs of the version and the alternatives. The order of flashes without a change in the game state is weaker.

**Method note**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 906 · How to count lost health?

Answered for the late client. When a bonus to maximum health is lost, current health is only cut down to the new maximum; if it is already lower, it does not change. The client code does this for Silence and for every other loss of a bonus (CC06, versions 2.5.2 and 2.17.0). Players’ examples of 2017, 2019 and 2024 give the same results (E64, E170, E249). The rule is 704.5c. A Curse lowers the maximum, so the same limit applies.

> Needed: Nothing. A recording with every value before and after would still be welcome.

**Answered**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [F01 · Article](https://legends-decks.com/archives/1310) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [E249 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E170 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [CC06](TESL_client_code.txt)

### 907 · Which moment do we observe in the old loop?

In discussions of one clip on 2 May 2019, players described Leafwater being available again in the discard pile by the moment of the healing from Ayrenn. This is enough to explain the cycle. The internal moment at which When is registered and the possibility of playing a specific Prophecy cannot be established from these remarks. On 12 October 2026, Solo_mag published a video about the loop in Reborn and named Beta 1.2.1. In November he referred to this post and to the change in the original. The archive contains a link to YouTube, but the recording has not been verified. On 1 December the link appeared in Discord. On 6 December a change to drawing with a full hand was announced in Reborn (DC13, DC23). For video evidence, a visible hand, discard pile and an actual Prophecy on one stretch of footage are needed.

**Open**　[L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk1f2x/) · [L08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1x49ded/bug_otk_leafwater_blessing/) · [L09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1y69nlo/game_exploit_with_fix_suggestion_leafwater/) · [L05 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-1)

### 908 · What exactly is limited?

Answered for the late client. Power, health and cost of a card stop at 999 (see B-811). A player’s magicka has no upper limit in the code apart from the size of the number, a signed 32-bit integer (CC07); the frame with 10,199,292 magicka agrees (P02). The caption about 103 billion does not fit such a number and is not confirmed by the frame. Other values of a card, such as the Rally of Balmora Captain (P10), are not cut at 999.

> Needed: The charges of Yagrum’s Workshop (P08) were not looked up in the code. What happens when the number overflows was only described by a player in 2018 (H88).

**Answered**　[P02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12nm8zy/maximum_magika_maximum_power/) · [P08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17po5rh/workshops_cringe_but/) · [P10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1eb2fav/new_otk_clan_stupid_record/) · [H88 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/a5n6n9/) · [CC07](TESL_client_code.txt)

### 909 · Reborn · Solo_mag’s test with Magister and Cast Out

On 23 December 2026, Solo_mag confirmed that he recorded DC19 himself in Reborn. The episode is excluded from the evidence about the original. Lightning Bolt changes the target’s stats from 3/5 to 3/1. The opponent’s health drops from 26 to 22. Cast Out is played through Prophecy. At second 13 Magister is already in hand, the target is still in play. By second 15 the target has disappeared, and the opponent is at 18. Two times 4 is consistent with Trouble Seeker, which redirects the damage it takes to its controller. The result relates only to the Reborn build shown. Its number is unknown. It cannot be determined when the server calculated the second damage. Destruction through Javelin from DC07 remains a separate question.

**Reborn only**　[DC19 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455611165399846954) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC20 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1476310733179588679) · [DC21 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1487865895358566550)

### 910 · What material would settle the dispute about Magister?

Look for a dated recording of the original with Lightning Bolt on a 3/5 Trouble Seeker at 26 health with the rune at 25 intact and a living target after the first instance of damage. The variant with Cast Out tests return, Javelin tests death, Silence tests loss of text. With the target at 3/1 and its controller at 22, the second damage being kept means the death of Trouble Seeker and 18 health; cancellation leaves 3/1 and 22. Exclude Ward, prevention and other sources of damage. When both models allow the same outcome, the game does not establish how the queue is built.

**Open**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC22 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456345004229263552) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479)

### 911 · Both players take fatal damage

Both players at 0 or less from one effect. For client 2.10–2.11 two recorded tests settle it: the lower final health loses, and at equal health the player who caused it on their own turn won (104.6a). Players’ accounts since 2016 mostly agree (E376, E278, E188). Three points are open. First, equal health on the turn of the initiator’s opponent: one account says that the player whose turn it was won (E189). Second, the client before 2.0: accounts contradict each other (H84, E12, E13, E65, E372). Third, the draw: the client has a text for it (E33) and its code has an end of the game without a winner, but the part that would call it is not in the client (CC05). B-935 is merged into this entry.

> Needed: A recording of the late client where Afflicted Alit or Flame Cloak acts on the opponent’s turn at equal health; any recording before 2.0 where the initiator has less health; any recording of the “DRAW” screen.

**Open**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [X09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [X10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/qwuame/) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [H85 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/aev0tz/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E188 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/718511233501888632) · [E189 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1138445605656604753) · [E312 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/330598359012474884) · [E313 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/366232425489104896) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176) · [E411 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/210579091789840406) · [CC05](TESL_client_code.txt)

### 912 · What does an empty board after A New Era prove?

An empty board is compatible with no summon and with a summon before the shuffle. To tell them apart you need the summon history, an available slot, an actual cost of 11 and a confirmed target costing 11 in the deck before the action. If the only Ayleid Guardian is in play, an early search will not find it. Check also whether a Sweet Roll appears, even briefly (A-1004). For Umaril the condition is the leaving of play itself. Its Silenced return during the same action tests a different event. The action given by College of Winterhold on the 11th use is a separate selection from a different pool.

**Method note**　[V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/)

### 913 · What to check in a Haafingar Marauder recording?

In the discussion of a Justin Larson video, around 28:00, it is claimed that at 18 health an attack crossed the threshold of 15, the Dawnbreaker that was received destroyed Restless Templar, and healing returned the opponent to 18. Then another hit allegedly activated the same threshold again. What is needed: the number of runes, both draws, the lane icon and the source of each item. This is the old Chaos Arena, and the build is unknown. The link leads to a retelling.

**Open**　[Y33 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ohe705/) · [Y32 · Original](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-july-monthly-card)

### 914 · What result would tell a canceled effect from a broken chain?

At 26 health a hit for 1 leaves 25. If one of five copies of Raider was removed by a Prophecy, five additional points would bring health to 20, and four would leave 21. At 24 right after the hit, with the rune at 25 already destroyed, both outcomes destroy the next rune. To check from video, count health before the next response, and rule out healing, other damage and prevention. For a Silence from a rune after 2.10, A-504 applies. Javelin and Cast Out need observations of their own.

**Inference**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y34 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/k7b1cw/) · [V14 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=512s) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/)

### 915 · What survived the return of Sun-in-Shadow?

The hypothesis “only the animation remained” does not explain the free choice of an action and the burning of exactly the chosen card. However, both a retained separate Summon and a list of effects saved when Uprising was played give this result. The clip begins after the return. A remark during the game confirms the reconstruction but does not replace a frame of the Unsummon. The log at 00:26 shows Therana and Uprising, whereas the current target is Guide. The 0.19 recheck explains the discrepancy: the log shows the earlier normal play of Sun-in-Shadow. During the current chain it does not change, and it is rewritten in full at 01:13,5. That the chain is recorded only when it ends is an inference. See A-630. At 01:13 the Unsummon prompt is canceled. There is no repeated test here. To check the order, an earlier segment of this game is needed. For the When/After dispute a different episode is needed (B-910). A link to a specific Discord attachment has not been established.

**Open**　[V25 · Video](TESL_Sun_in_Shadow.html) · [Z04 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456316172764057771) · [Z05 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467122602660331574) · [Z06 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467131414138061044) · [Z18 · October 2020 reward](https://bethesda.net/en-US/news/the-elder-scrolls-legends-october-2020-monthly-reward-card) · [Z19 · OBS release date](https://obsproject.com/blog/obs-studio-27-released)

### 916 · Keeper of Whispers and a Silenced return

Settled for the late client by a recording (V26, published on 13.09.2022). Keeper of Whispers is in play, and its text “Other friendly creatures are immune to Silence” is readable. Umaril is destroyed in the right lane and returns in the left one with its full text, Guard and no mark of Silence. After a second destruction it returns in the right lane, again without Silence. Then Keeper itself is Silenced. The third time Umaril appears with Guard, and about 0.6 s later Silence is applied to it. So the protection extends to the returned Umaril, and Silence is a separate step after the entry. The rule is 704.5b.

Limits. On 10 October 2019 a player reported the opposite (K04), without a recording; the host of TES MEISTERS described protection on 1 December 2019 (V35). Whether the behavior changed between these dates or the report describes a different position is not known. Patch 2.15 fixes Transform and does not mention Keeper. A frame check of that episode shows a 6/3 returning to the other lane at least four times without Silence, and a Silence-like effect only after a neighbouring creature dies; the card names are given only by the caption (E133).

**Observation**　[K04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/) · [V26 · YouTube](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K14 · Catalogue](https://tesl-decks.com/en/cards/keeper-of-whispers-jl) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V35 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s) · [E133 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s)

### 917 · Will Paladin gain Drain before the Battle?

Gaining Drain after Silence is analyzed in B-922. To determine the moment of the healing in an archived game, look for the first Action of the turn with no preceding Drain. Squish the Wimpy sends a 4/4 Auridon Paladin against a 4/5 without Ward or other effects. The opponent will be left with a 4/1, and Paladin will die. With an early Drain and normal healing on their own turn, the player will gain 4 health. Zero healing is ambiguous without a comparison with a fight that Paladin survives and with a death when Drain was already present. Even +4 will prove that Drain was gained by the time of the hit, not that the ability was carried out after death. There is no such frame yet.

**Open**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/fyu3e7/) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action)

### 918 · How to check Hexmage’s damage when it dies

Does Lillandril Hexmage deal its damage when it dies from the same action? Reports contradict each other: yes for the client of March 2018 (H86); no when Dark Rebirth sacrifices it, both in the old client (E318) and in December 2018 (E17). All are words without a recording.

> Needed: A recording after 2.11: Squish the Wimpy with a single 5/4 Hexmage against a 4/6, no other effects, away from a rune. Hexmage dies; look whether the opponent loses 1 health.

**Open**　[J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E318 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/369625372787998722)

### 919 · One rune and two power thresholds

Swindler’s Market (When), Swims-at-Night (After) and Morthal Executioner (When a rune is destroyed) can react to one free card. The damage of Market comes before the effect of the action (602.4c), but the Prophecy for the rune was offered only after that effect (E29). The order of Swims and Executioner relative to the Prophecy is not established.

> Needed: A recording: a 2/2 Swims and a 2/4 Executioner under one player, a free Lesser Ward, the opponent at 26 with the rune at 25 intact, and Nix-Hound out of that rune. Which of the two it Shackles shows which buff was already there.

**Open**　[J10 · Catalogue](https://tesl-decks.com/en/cards/morthal-executioner-kQ) · [J11 · Catalogue](https://tesl-decks.com/en/cards/nix-hound-lA) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [J16 · Before 1.64](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-lane-effects-and-prophecies) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg)

### 920 · Magister and two reasons for missing damage

Why Renegade Magister sometimes does not repeat damage: the target may have died first, or Magister itself may have left. A bug report of 2019 says that it never repeats Fire Storm (H89), without saying who survived. See also B-910.

> Needed: A recording with one target such as Trouble Seeker (B-910), or mass damage where a target at 4–6 health is seen to have lost 3 before Magister left. Account for Silence and return separately.

**Open**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [J15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cq1miw/) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [H89 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ajfd2j/)

### 921 · How to read damage in old videos

The order of Market and Hexmage is established. Before 2.11 a single Hexmage dealt 2 per action and Market 1, so the two hits differ in size. In a recording published in April 2019 a free Curse is played with the opponent at 14 health: Market leaves 13, the creature then gets −1/−1, and Hexmage then leaves 11 (E27). In a recording published in May 2019 a free Debilitate is played with the opponent at 15: Market leaves 14, the creatures are weakened and two die, and Hexmage then leaves 12 (E28). The rule is 602.4c. In a recording published in September 2019, after 2.11, two Markets likewise hit before Debilitate; Hexmage is not in play there (E30).

The place of the rune remains open. In E27 the rune at 10 goes out right after Market’s hit, before the result of Curse is seen, and Hexmage hits later. In E29 two Markets lower the opponent’s health from 26 to 24 on a free Cruel Firebloom, the rune at 25 stays lit until the damage of the action lands, and only then is a Prophecy offered; the opponent plays Shrieking Harpy. Hexmage is not in play there. A recording is needed where Market breaks a rune with a Prophecy and Hexmage is in play.

The place of the rune can be read from health. The opponent has 26 health and an intact rune at 25, Market and Hexmage are in play, and one free action with no damage of its own is played. If health is 25 at the Prophecy window, the window opened before Hexmage’s hit; if it is 23, after it. After 2.11 Hexmage deals 1, and the second number is 24. In V29 the order in which Market and Hexmage are listed already changes in the introduction. In V27, V28 and V30 the words Ice Storm and Hexmage in one video do not by themselves establish joint presence at the required moment.

**Observation**　[V27 · YouTube](https://www.youtube.com/watch?v=R1f7U2MAruE&t=120s) · [V28 · YouTube](https://www.youtube.com/watch?v=9D2AdO0jBfY&t=948s) · [V29 · YouTube](https://www.youtube.com/watch?v=MW1IdvT0RS8&t=33s) · [V30 · YouTube](https://www.youtube.com/watch?v=8hlkEloguF8&t=215s) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [J14 · Catalogue](https://tesl-decks.com/en/cards/lightning-bolt-jH) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 922 · Auridon Paladin · what Silence distinguishes

According to Solo’s testimony, in TES MEISTERS Paladin gains Drain after Silence. The episode with this frame has not been identified yet. V31 and V32 contain advice on Silencing one’s own creatures; the subtitles contain no confirmation of this combination. If the first action of the turn itself applies Silence to Paladin and a new Drain is then visible with no other sources, the simple model “When gives the bonus before the action, once” predicts a wrong result. With the bonus given and Silence applied simultaneously, the order from A-409 would also leave the card without Drain. Early registration with late giving of the bonus, or a special order for this card, is possible. Check the presence of Drain before and after, the disappearance of the original text and the absence of a second action. The separate question about the moment of the Battle remains in B-917.

**Solo’s testimony · frame search**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [T02 · Patch archive](https://legends-decks.com/archives/30854) · [V31 · YouTube](https://www.youtube.com/watch?v=30TjfGUsYl4&t=22s) · [V32 · YouTube](https://www.youtube.com/watch?v=-z-8Ye7s8hI&t=85s)

### 923 · Bloody Hand Chef · double Silence

In TES MEISTERS No. 12 at 01:37 the host quotes TESLA175 from the comments on No. 11. First the Silence removes a buff from a creature, then it affects the Chef. According to the report, the Chef keeps the buff it gained. This is a single testimony. Mute fits by its text; it has to be identified in the frame. If the enemy creature loses a +3/+0 buff, then for an original 2/2 Chef with no other effects two totals can be told apart. With an immediate buff and its subsequent removal, 2/2 will remain. With the buff applied after the Silence, the result will be 5/2. The second outcome also allows joint processing of both targets with the buff given afterwards. The choice of targets does not by itself date the application of the effects. Unlike Paladin, the When condition here arises when stats change inside the action. The expiry of another card’s buff could also have produced the increase, so a frame before the end of the turn is needed. Frame checks of 2019–2021 recordings show a single −1/−1 effect giving the Chef both +1 power and +1 health (E108, E107). In the V11 video itself, at 02:04, a two-target action leaves an enemy 14/10 at 1/1 with Silence, and the player’s 2/2, named Chef by the caption, ends at 15/11 (E109): the gain is kept, although whether the Chef was Silenced is not readable.

**Speech and commentary · sample calculation**　[V33 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=97s) · [V34 · YouTube](https://www.youtube.com/watch?v=a9UGY1eV37s&t=0s) · [TM01 · Catalogue](https://tesl-decks.com/en/cards/bloody-hand-chef-yl) · [TM02 · Catalogue](https://tesl-decks.com/en/cards/mute-yq) · [TM03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [T04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dx25h6/) · [E108 · YouTube](https://www.youtube.com/watch?v=1ohO2h8sc_c&t=813s) · [E107 · YouTube](https://www.youtube.com/watch?v=tI9e5hpg2Uw&t=213s) · [E109 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=124s)

### 924 · Two copies of Umaril · when the sacrifice for Betray is available

In the episode of 13 October 2020 the host describes one Umaril on each side. After A New Era both end up with the player who played it. The host speaks of sacrificing one of them for a repeated action through Mushroom Tower. This is an earlier description than X05. If the Betray menu allows exactly the returned Umaril to be chosen, it is available already at the choice of the sacrifice, before the repeat is carried out. To check, look for empty slots in the lanes, both cards before the action, the highlighting of permitted sacrifices and the disappearance of the chosen card. The identity of the instances and the presence of copies in the deck cannot be established from speech. For Chanter the condition is tied to the play of an action, for Umaril to leaving play. A comparison of V11 and V37 does not set a general priority of When over After. A frame check of the episode shows that after A New Era two Umaril 6/3 with Silence appear in the right lane of the player who played it; the Betray prompt comes only after both have returned, a returned Umaril is eligible, and after the Betray copy neither returns (E92). Which of the two was the opponent’s cannot be told.

On the items of creatures taken by A New Era one player wrote in December 2024 that they go to the discard pile of the player who took them, not of the previous owner (E210). Its screenshot shows a discard pile with items in it, but not whose it is, not A New Era and not the theft, so the statement rests on his words alone.

**Frame-by-frame observation · limits stated**　[V37 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=60s) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [E92 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=84s) · [E210 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1323781456668917840)

### 925 · Betray and Therana · two After abilities on the first play

In the Bethesda announcement the Betray condition begins with After you play this action. Therana has After you play an action. For an action under Mushroom Tower both conditions refer to one play. If the player sacrifices Therana, the word After alone is not enough to predict whether three copies will go into the deck. Patch 2.6 gives a separate reference point. After the only friendly creature is transformed through Barilzar’s Tinkering, its result can be sacrificed to transform an enemy. So for this decision the position after the first effect is what matters. The patch does not define the order between two After abilities. In clip V25 Therana is not sacrificed, but the order is visible: three copies of Ulfric’s Uprising go into the deck after the effect of the action and before the Betray prompt, and after the effect of the Betray copy Therana triggers once more. See A-630. A recording of August 2024, the V13 video checked frame by frame, shows copies of a played action while a 5/10 creature, taken to be Therana, is in play, and none after that creature is sacrificed for Betray and the action is replayed (E106). The creature’s name and the deck counter are not visible, and the frames leave open whether a Betray replay counts as a play for it. A recording of December 2024 shows that Speaker Terenus, created by Barilzar’s Tinkering, gives no action for that play and one after the Betray replay (E91).

**Official rule and its limits**　[BT01 · Houses of Morrowind announcement](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Houses of Morrowind release](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [V25 · Video](TESL_Sun_in_Shadow.html) · [E106 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [E91 · YouTube](https://www.youtube.com/watch?v=PRsZX6i7Ytc&t=2306s)

### 926 · Mushroom Tower · a check by exact fatal damage

In the written solution X08 the opponent has 21 health. Therana attacks for 3 in step 12. Crafter starts with 1 power. It receives four direct buffs from Leafwater in steps 1, 6, 7 and 15. From the 16 steps we exclude the creature in step 3 and the two attacks in steps 12 and 16. That leaves 13 plays of actions. Eight plays without repeats give Crafter eight buffs. Five more fall on the repeats in steps 5, 7, 9, 11 and 14. We get 1 + 4 + 8 + 5 = 18 power. Together with Therana’s attack this comes to exactly 21. If the effects of the cards are repeated, keeping the four direct Leafwater buffs but removing Crafter’s reactions to the repeats, only 16 damage comes out. This is a calculation from the published route with normal stats and no other buffs. In a recording, 18 power before the hit and confirmation of the route are needed.

**Reconstruction from a solution**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [BT08 · Catalogue](https://legends-decks.com/archives/30286) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s)

### 927 · What to measure when Therana is sacrificed

In X08 Therana is sacrificed to Unrelenting Force. Before step 13 we expect 14 power on Crafter, after the repeated Unrelenting Force 16, after the last Leafwater 18. For Therana itself, compare the deck size immediately before step 13, in the sacrifice window, and after step 14 before Leafwater. If there are no other movements, an increase of 3 before the choice will prove that the copies are already in the deck. If the deck size is not visible between the plays, a final increase of 3 will not determine the moment of registration. A zero increase with two Shouts counted will rule out the absence of a repeat as the only cause. For the full turn, account separately for Mentor’s draw and for Leafwater’s returns from the discard pile. DC08 shows Therana buffed to 4/9 and a buff to another creature after it leaves. In the written line the sacrifice is accompanied by a Shout without such a buff. The evidence of these sources must not be spliced into one sequence. In V25 both of Therana’s shuffles are visible from the animation, but the deck size after 00:30 is not shown, so the increase has not been measured.

**Criteria for checking a recording**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT06 · Catalogue](https://tesl-decks.com/en/cards/greybeard-mentor-hC) · [BT07 · Catalogue](https://tesl-decks.com/en/cards/dragon-aspect-eJ) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s) · [V25 · Video](TESL_Sun_in_Shadow.html)

### 1003 · Which Atronachs came up at random

For High Rock Summoner (into hand) and Mages Guild Retreat (into play) players in 2019 listed Flame, Frost and Storm. For each effect this is a working list. A single confirmed case of Flesh, Lava or another Atronach being given would refute the completeness of the corresponding trio for that version. There is as yet no official exhaustive table and no data on whether the chances are equal.

**Observation**　[Y03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/c2jiej/) · [Y05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dep72w/) · [Y06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e3ok46/) · [Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y09 · Catalogue](https://tesl-decks.com/en/cards/mages-guild-retreat-kd) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types)

### 1006 · Checking the direction

A player reported that Call Dragon summoned Paarthurnax. The reverse question remains open. To confirm that Paarthurnax itself gives Call Dragon, the origin of the Shout has to be seen. Its not coming up in several games distinguishes poorly between a prohibition and a rare outcome. Likewise, the reports of Vision of the Tenth Eye instead of A New Era on the eleventh use of College of Winterhold concern College only. An early report of 18 July 2019 (V40) gives the baseline result before A New Era appeared. V12 and X07 agree with it. The observations do not allow a choice between an unchanged list and a restriction of the available cards.

**Observation**　[Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/f1rxo4/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/) · [V40 · YouTube](https://www.youtube.com/watch?v=4gkvrRWJM4o&t=69s)

### 928 · Ward: what distinguishes When and After

A recording is needed in which the reaction to the destruction of a Ward could change the outcome of the same event. Normal combat is not suitable for this: under 504.2 the participants deal damage simultaneously, and the doubling of Iliac Sorcerer’s power does not affect the outcome of the exchange. An effect of two consecutive instances of damage to Shornhelm Champion with Ward is suitable. The first instance removes Ward, the second is not less than its current health and is less than its health with the +3 buff. If Champion survived, the buff came between the instances. Check the client version and the card text in the frame. Recordings from before 1.66 and from after it are needed. The same outcome is compatible with an editorial change, but does not prove it. A different outcome would show that the word changed the behavior. In the viewed frames of the 2023 Solo_mag recordings no such episode was found. The Ward entry in the client glossary as of 23.04.2023 does not name the moment of the reaction.

Patch 1.63 explains the word After on these cards as a clarification: “to help clarify the proper timing of breaking a Ward”. The change of behavior in the same entry concerns only Ahnassi. Patch 1.66 returned When without an explanation. This speaks for an editorial change, but does not prove it.

A Steam report of 04.07.2017, when Breton Conjurer’s text had After, describes a related case: Conjurer attacks Brutal Ashlander, the Ward is broken, and Ashlander’s ability deals 3 damage and kills Conjurer before the Atronach is summoned (E18). If the report is accurate, under After the reaction to the Ward came later than the opposing ability; there is no recording. For the text with When, from 1.66 on, the same pair has not been found.

**Open**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [H58 · Glossary](TESL_Solo_2023.html) · [E18 · Steam](https://steamcommunity.com/app/364470/discussions/1/1368380934290860184/)

### 929 · Must the source of After remain in play?

Must the source of an After ability still be in play when the ability resolves? Evidence for yes: a developer wrote in October 2019 that Hannibal Traven has to survive the action to learn it (N08); reports on Hexmage (E17) and Chanter of Akatosh (E158, E302). Evidence for no: a report of March 2018 on Chanter and Speaker Terenus (H86), before Chanter was given After timing in 2.4. The developer speaks of one card, so no general rule is written. The client has a method by which every ability except Last Gasp would require presence in play, but nothing in the client calls it (CC03).

> Needed: The original client from 2.4 on: Chanter in a full lane, the other lane full, an action destroys Chanter, and a creature of the same cost is known to be in the deck. For the rune family: a Prophecy that destroys or returns Relentless Raider.

**Open**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [A03 · 1.68.0](https://legends-decks.com/archives/31059) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E158 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/579696991618203649) · [E302 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/510828243885228042) · [N08](https://web.archive.org/web/20191020225130/https://twitter.com/wrapter/status/1185967576712712192)

### 930 · Master of Thieves and Swift Strike in 1.64

The 1.64 entry can be taken for an argument about the fate of an effect after its source has left. It is about something else. Master of Thieves continuously allows creatures with Pilfer an additional attack. Swift Strike gives one creature an additional attack by means of an action. Before the fix, removing Master of Thieves through Prophecy also deprived the creature of the attack that Swift Strike had given. This is an interaction of two permissions to attack. The entry does not relate to the timing of When and After or to rule 603.4.

**Caveat**　[H14 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 931 · Concession under Vivec

Answered: a player under Vivec who concedes loses. In the client code a concession ends the game at once; no protection from losing is looked at (CC05, versions 2.5.2 and 2.17.0). A recording of 2019 fits this: a defeat under an Exalted Vivec with 39 health (E32). The cause is not shown there; by the author’s words and the patch note of 2.5 (E36) it was probably an automatic concession. The answer rests on the code.

> Needed: Nothing. A recording of a concession chosen from the menu under Vivec has not been found.

**Answered**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [E32 · YouTube](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E33 · Client text](TESL_client_strings.txt) · [CC05](TESL_client_code.txt)

### 932 · Vivec’s protection under simultaneous fatal damage

Rule 104.6 has not been observed for the case where both players have reached 0 or less and Vivec is in effect for one of them. A recording is needed: Afflicted Alit or Flame Cloak, both players within range of fatal damage, one of them has Vivec and a creature with the Exalted status.

**Open**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [PZD08 · D08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

### 933 · Jarl Balgruuf and the order of the start of turn

That Jarl Balgruuf wins against Vivec is said by players who tested it or lost so (H80, H81, E31) and by the reference wiki; there is no recording (104.4d). It is not known what comes first at the start of the turn: the check of Jarl Balgruuf, the draw from an empty deck or the damage of Blighted Alit. One report says that such effects go one by one and a win in the middle stops the rest (E12).

> Needed: A recording of the start of such a turn.

**Open**　[H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [W02 · Catalogue](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H80 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [H81 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E31 · Steam](https://steamcommunity.com/app/364470/discussions/0/1692669912387551036/)

### 934 · Draw without runes: a separate condition or health 0

Two of the three cases are answered by the client code (CC02); for the first of them there is also a source outside it. A draw from an empty deck without runes sets health to 0 even if the player had healed far above it (the description of a video of 2017 says the same, E44). Under Vivec positive health becomes 0 and negative health does not change. The third case is open: whether The Mechanical Heart saves the player from such a draw. By one player’s report it did trigger when The Ultimate Heist brought a player without runes to 0 (E14), but the instruction of the Heart itself is card data that has not been read.

> Needed: A recording of a draw from an empty deck without runes with The Mechanical Heart in play.

**Open**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H26 · 2.9](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H78 · YouTube](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [H79 · YouTube](https://www.youtube.com/watch?v=fBi3BqqJ3_4) · [H92 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9tbr8q/) · [E02 · YouTube](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [E14 · Steam](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E44 · YouTube](https://www.youtube.com/watch?v=RDUmDUo3Dig) · [E33 · Client text](TESL_client_strings.txt) · [E362 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/242747571326550017) · [CC02](TESL_client_code.txt)

### 935 · Did the rule of simultaneous defeat change between clients?

Merged into B-911: whether the rule changed between the client before 2.0 and the later one is the second open point there, and the draw is the third.

> Needed: See B-911.

**Merged into B-911**　[H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H58 · Glossary](TESL_Solo_2023.html) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E372 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/290572905836969985) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176)

### 936 · D11: the returned Mudcrab Anklesnapper in the client from 2.0 on

Settled for client 2.0, October 2018, by a recording (E01). In Ulfric’s Uprising on the board of this puzzle the Crab returned to hand deals no damage: only the remaining Crab hits, and the opponent’s health goes from 12 to 11. The returned Forsworn Guide does carry out its Summon: the selection arrow comes from the hand. The author writes that this differs from the old client.

Compared with earlier observations. The recordings of April and June 2018 are of the client before 2.0, where the Crabs deal their damage after all the prompts, and from the April one it is inferred that the returned Crab deals its damage too (A-632). The report of October 2018 that the solution was 1 short agrees with E01, although its author did not name the step that failed. The UESP note of 13.06.2022 says that a returned creature still activates its Summon from the hand, but its example is Forsworn Guide (H77), and with Guide the recording agrees.

Limits. The author calls the behavior a bug. Patch 2.3 of 01.11.2018 names only targeted Summon, and whether the Crab was fixed later is not known: no recording from 2019 or later was found. The solution of D11 gives 13 damage in the client before 2.0; for later versions this is not confirmed. What sets the order in which Uprising carries out the Summon abilities is not visible; it is not the position in the lane.

On the order itself there are players’ statements of 2018 and 2019: Ulfric’s Uprising follows a fixed order built into the creatures, while Conscription summons them one after another (E138). Nobody gave the order, and there is no recording.

Further statements of 2018, from the Dire Wolf client, name pairs of creatures (E270) and a priority of each card with Nix-Ox first, which one player applies to Conscription too (E271). They are memory, not a test.

**Observation**　[H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H77 · Ulfric’s Uprising](https://en.uesp.net/w/index.php?title=Legends:Ulfric%27s_Uprising&oldid=2642138) · [E01 · 20.10.2018](https://www.youtube.com/watch?v=vL63fiSBGEw) · [E270 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/446154361660375041) · [E271 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/481256781373505536) · [E138 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/467338099140067329)

### 937 · What distinguishes 605.2 and 605.2b

East Empire Crafter acts before the Summon of the summoned creature (605.2b) but takes into account the health that Stalwart Ally gets from its own Summon (605.2). Either such a Summon with a target comes later than a plain change of stats, or the fix of 2.14 only changed what Crafter’s check looks at. The patch text is closer to the second. Reports before 2.14 show that similar cards behaved differently (H87), which speaks for an order set card by card.

> Needed: A recording where the order of the creature’s own buff and Crafter’s buff is visible.

**Open**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [H59 · Wispmother](TESL_Solo_2023.html) · [H69 · S10, recording](https://www.youtube.com/watch?v=k8si48VnEbk) · [H87 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cx3p2b/) · [E162 · 1.60](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E319 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154) · [E403 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/212057308723675136)

### 938 · What is absent from the 2023 Solo_mag recordings

Ten clips, four short recordings and two streams were viewed. Not found in the viewed frames: Chanter of Akatosh, Vivec, Auridon Paladin, Renegade Magister, East Empire Crafter, Afflicted Alit in a game, Ward under two instances of damage, a card with Prophecy played from a rune, simultaneous defeat of both players, a draw from an empty deck, a creature with Treasure Hunt, a card with Slay. The tooltip at 10:03 of the 12.04.2023 recording, noted earlier as “Treasure Hunt”, belongs to the item “Treasure Map” (on screen: «Карта сокровищ»), whose text mentions Treasure Hunt (on screen: «Охота за сокровищами»); see A-632. These recordings do not close questions B-910, B-922, B-928, B-929, B-936 and B-937. The streams contain no games at all. See A-629.

Since edition 0.21 the 12.04.2023 and 13.11.2023 recordings have been viewed to the end. In the first, not every death was checked at 0.1-second steps: the sacrifices and part of the combats were checked on six frames each. A hand of more than 100 cards and an attempt to add a card to a hand of 100 are not in the recordings.

**Method note**　[H58 · Glossary](TESL_Solo_2023.html) · [H59 · 17.04.2023](TESL_Solo_2023.html) · [H61 · 31.01.2023](TESL_Solo_2023.html) · [H64 · 12.04.2023](TESL_Solo_2023.html) · [H65 · 07.11 and 13.11.2023](TESL_Solo_2023.html) · [H70 · 13.11.2023, hand](TESL_Solo_2023.html) · [H71 · 12.04.2023, whole](TESL_Solo_2023.html)

### 939 · Does Lethal apply to damage from Summon?

Yes. In a recording published on 26.11.2018 Wildfire Dragon with Lethal deals 1 damage with its Summon to seven enemy creatures. They are left with 2 or 8 health, and all seven are then destroyed with the green effect of Lethal (H73). Bethesda’s article about this clip attributes the result to Lethal (H72). The rule is 800.2a.

The recording was published in November 2018, and the build number is not visible. For the late client two things agree with it. The client glossary says that Lethal destroys a creature damaged “through combat or other abilities”. In the 31.01.2023 recording Wildfire Dragon with a granted Lethal deals 1 damage to fifteen creatures, and all fifteen die, including those that had health left; the cause of death is not named on screen there.

**Observation**　[H61 · Wildfire Dragon](TESL_Solo_2023.html) · [H58 · Glossary](TESL_Solo_2023.html) · [H72 · Bethesda](https://bethesda.net/en-US/news/top-highlights-of-the-month-november-2018) · [H73 · YouTube](https://www.youtube.com/watch?v=gU_7-ZQXaWM)

### 940 · When The Night Mother checks the counter

Settled for a single death. In a recording published on 06.01.2019 the author names the count aloud: 16. Two enemy creatures die, then one more, and the support does not trigger. Then a single creature dies, and The Night Mother flashes while the death animation is still running; damage, healing and the draw follow. By this count it is the twentieth death. The ability does not wait for the end of the turn. The rule is 604.1b.

Limits. The counter is not shown in the frame, and shortly before the last death the author names a number one less than the count of deaths. For simultaneous deaths two readings remain and look the same from outside: the condition is met on the twentieth death and the effect is shown after the batch, or the counter is checked after the whole batch. In both recordings with a batch (H62, H75) the effect comes after all creatures of the batch have died.

**Observation**　[H62 · Night Mother](TESL_Solo_2023.html) · [H74 · single death](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75 · Ice Storm](https://www.youtube.com/watch?v=XH-IGIcR1l8)

### 941 · Drawing for runes in a series of hits

A Prophecy does interrupt a chain built on After: recordings show Relentless Raider and Dawnstar Healer waiting for the opponent’s answer and then going on (E19, E22, also E20, E21, E105). The client code has a separate queue for such abilities (CC08); that it waits for a Prophecy is not seen there. Two things are open: what happens if the Prophecy removes Raider or Healer itself (on one recording Raider is gone after the Prophecy window and deals no point, E104), and whether a series of independent hits also waits.

> Needed: A recording where the Prophecy removes Raider or Healer and the removal is visible; a recording of several independent hits with a Prophecy from a rune in the middle.

**Open**　[H59 · Wispmother](TESL_Solo_2023.html) · [H63 · Ring of Namira](TESL_Solo_2023.html) · [H64 · 12.04.2023](TESL_Solo_2023.html) · [H93 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/6o1cse/) · [H94 · YouTube](https://www.youtube.com/watch?v=wx6vyaL4CNw) · [E03 · 08.05.2017](https://www.youtube.com/watch?v=A6n9WDyEwNw) · [E04 · 02.07.2017](https://www.youtube.com/watch?v=RC5la-HVKSE) · [E05 · 09.04.2018](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E06 · 01.10.2018](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [E07 · 22.08.2019](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [E19 · 16.03.2019](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E20 · 17.03.2018](https://www.youtube.com/watch?v=ppmfWCVc7m0) · [E21 · 09.10.2017](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E22 · 21.12.2018](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E23 · Steam](https://steamcommunity.com/app/364470/discussions/0/1470840994980124364/) · [E105 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s) · [E104 · YouTube](https://www.youtube.com/watch?v=nYHVG_v1tbo&t=776s) · [CC08](TESL_client_code.txt)

### 942 · Which Wispmothers create a copy

With five Wispmothers in play two copies appeared, and then the other lane was full (H59). Two Wispmothers give two copies (H82, E09). This agrees with one copy from each Wispmother while there is room (605.4), but a limit of two is not excluded.

> Needed: The late client: at least three Wispmothers and three free slots.

**Open**　[H59 · Wispmother](TESL_Solo_2023.html) · [H82 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4ymlx6/) · [H83 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4zijt8/) · [H76 · 1.59.2](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E09 · 21.08.2016](https://www.youtube.com/watch?v=hyHNQ2ePSmg) · [E110 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=173s) · [E116 · YouTube](https://www.youtube.com/watch?v=UUu093qxKOE&t=263s) · [E237 · Twitch](https://www.twitch.tv/eolis/clip/ExpensiveStupidHummingbirdSwiftRage)

The structure and numbering are prepared on the model of the Magic Comprehensive Rules of 06.11.2026. The game terms, win conditions and order of events belong to TESL. MTG rules are not applied to fill gaps. [Formatting model](https://magic.wizards.com/en/rules) · [Atlas](TESL_Puzzles.html) · [Sources](TESL_sources.html)

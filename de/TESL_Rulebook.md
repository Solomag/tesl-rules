# The Elder Scrolls: Legends · Spielregeln

Originalspiel · Ausgabe 1.1 · inoffizielle Rekonstruktion. Verweise der Form 104.4d führen zu Regeln. Die Bezeichnungen A-105 und B-911 führen zu einer Analyse und zu einer offenen Frage. Beispiele und Hinweise verdeutlichen die Grenzen der Regeln.

Über diese Ausgabe. Dies ist eine Übersetzung des englischen Haupttextes der Ausgabe 1.1; sie folgt dem englischen Text Zeile für Zeile. Regelnummern, die Nummern der Analysen und Fragen sowie die Quellenkennungen sind in allen Sprachen gleich. Die Namen von Karten, Schlüsselwörtern und Spielbegriffen sind die offiziellen Namen des Spiel-Clients in dieser Sprache und stammen aus seinen Lokalisierungsdateien; wo der Client in dieser Sprache keinen Namen hat, bleibt der englische Name erhalten. Die Wörter When und After, Zitate aus englischen Quellen und Linkbeschriftungen bleiben auf Englisch. Das Quellenregister und die Begleitseiten sind nur auf Englisch verfügbar. Das Begriffsverzeichnis ist alphabetisch sortiert, daher weicht seine Reihenfolge vom englischen Verzeichnis ab.

Nach jeder Regel gibt eine Zeile an, wie gut sie gestützt ist. Belegt: Der Herausgeber, ein Entwickler oder der eigene Text des Clients sagt es, oder es ist in einer Aufzeichnung des Original-Clients zu sehen, oder es ist im Client-Code gelesen und mindestens eine unabhängige Quelle stimmt damit überein. Abgeleitet: Es folgt aus indirekten Anhaltspunkten, allein aus dem Referenz-Wiki oder den Worten von Spielern, oder es ist eine redaktionelle Definition. Unbekannt: Niemand hat es festgestellt. Der Status betrifft die Hauptaussage; ein schwächerer Teil wird in der Zeile genannt. Die Kennungen verlinken auf die Quellen selbst; das Quellenregister beschreibt jede von ihnen.

Die Hinweise mit Zitaten und Zweifeln stehen in einem eigenen Dokument, [Evidence](../en/TESL_Evidence.html). Alles, was nicht geklärt ist, steht in einer einzigen Liste, [Open questions](../en/TESL_Open_questions.html).

## Inhalt

1. Grundbegriffe
2. Karten und Eigenschaften
3. Karten-Typen
4. Zonen und Reihen
5. Zug und Kampf
6. Ausspielen, Fähigkeiten und Effekte
7. Spielhandlungen und Zustände
8. Schlüsselwörter und Mechaniken

## 1. Grundbegriffe

### 100. Geltungsbereich

**100.1** Das Regelwerk beschreibt eine Partie zu zweit des ursprünglichen The Elder Scrolls: Legends in der späten Fassung der Regeln, einschließlich des Updates 2.16.

> **Abgeleitet.** Redaktionelle Aussage zum Geltungsbereich des Regelwerks. Keine Quelle sagt dies.

**100.2** Legt ein Modus besondere Reihen, Startwerte, eine besondere Deckzusammenstellung oder ein besonderes Spielziel fest, so gelten für diesen Modus die angegebenen Bedingungen.

> **Abgeleitet.** Redaktioneller allgemeiner Grundsatz zu Spielmodi. Keine Quelle sagt dies in dieser Form.

**100.2a** Die Rätselbedingung “in diesem Zug gewinnen” begrenzt die Zeit, in der der Sieg erreicht werden muss. Eine normale Partie kennt keine solche Grenze.

> **Belegt.** Ein offizieller Artikel sagt, dass ein Rätsel den Sieg innerhalb eines einzigen Zugs verlangen kann. Die Bemerkung zur normalen Partie ist redaktionell.　[E401](https://web.archive.org/web/20201109041235/https://legends.bethesda.net/en/article/5QNbW0yNPyy0ue0wyK4Oe8/introducing-puzzle-sets)

### 101. Anwendung der Regeln

**101.1** Ändert eine Anweisung einer Karte eine allgemeine Regel, so gilt die Änderung innerhalb der auf der Karte genannten Grenzen.

> **Abgeleitet.** Redaktioneller allgemeiner Grundsatz, dass Kartentext allgemeine Regeln ändert. Keine Quelle sagt dies.

**101.1a** Die Erlaubnis, eine Handlung außerhalb ihrer normalen Zeit auszuführen, ändert nur den Zeitpunkt ihrer Ausführung. Die übrigen Anforderungen bleiben bestehen, außer denjenigen, die der Effekt ebenfalls ändert.

> **Abgeleitet.** Redaktionelle Verallgemeinerung, veranschaulicht an Prophezeiung. Keine Quelle sagt dies als allgemeine Regel.

> **Beispiel.** Prophezeiung erlaubt es, die für eine Rune gezogene Karte sofort und kostenlos auszuspielen. Die Einschränkungen bei der Wahl eines Ziels bleiben bestehen. Siehe 703.2.

**101.2** Wird eine Fähigkeit geprüft, so werden alle Bedingungen ihres Textes berücksichtigt, einschließlich des Spielers, der Quelle des Ereignisses, der Zone und des genannten Zugs.

> **Abgeleitet.** Redaktioneller Grundsatz zum Lesen von Kartentext. Keine Quelle sagt dies als allgemeine Regel.

**101.2a** Gibt eine Fähigkeit eine bestimmte Art an, eine Handlung auszuführen, so erfüllt das Erreichen desselben Ergebnisses auf andere Weise die Bedingung für sich allein nicht.

> **Abgeleitet.** Aus wenigen Fällen verallgemeinert: das Referenz-Wiki zu Expertise und eine offizielle Unterscheidung zwischen Ausspielen und Beschwörung bei Quests.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Beispiel.** Ist das Ausspielen eines Gegenstands verlangt, so zählt das Ausrüsten durch die Fähigkeit einer Kreatur nicht. Siehe 601.3.

**101.3** Wirken mehrere Effekte auf ein Ereignis, so bestimmt das Spiel ihre Reihenfolge. Für bekannte Kombinationen gelten die Klarstellungen in 604 und 605.

> **Belegt.** Offizielle Patchnotizen sprechen von der Sortierreihenfolge und Priorität der Effekte, die das Spiel festlegt. Der Client-Code enthält einen Vergleich für diese Reihenfolge; seine Verwendung ist nicht zu sehen.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [CC08](TESL_client_code.txt)

### 102. Spieler und Kontrolle

**102.1** Jeder Spieler hat einen Gegner. Der Spieler, der am Zug ist, gilt als aktiver Spieler.

> **Abgeleitet.** Redaktionelle Definition von Gegner und aktivem Spieler. Keine Zeile des Quellenregisters sagt dies.

**102.2** Der kontrollierende Spieler einer Karte im Spiel ist der Spieler, auf dessen Seite sie sich befindet. Die Wörter “you” und “your” in einer Fähigkeit im Spiel beziehen sich auf ihren kontrollierenden Spieler.

> **Abgeleitet.** Redaktionelle Definition des kontrollierenden Spielers. Der Client-Code zeigt nur, dass die Rückkehr auf die Hand der aktuellen Kontrolle folgt.　[CC10](TESL_client_code.txt)

**102.2a** Verbündete Kreaturen stehen unter der Kontrolle des genannten Spielers. Gegnerische Kreaturen stehen unter der Kontrolle des Gegners dieses Spielers.

> **Abgeleitet.** Redaktionelle Definition verbündeter und gegnerischer Kreaturen. Keine Zeile des Quellenregisters sagt dies.

**102.2b** Wechselt die Kontrolle, so richten sich spätere Prüfungen, zu welcher Seite eine Karte gehört, nach der neuen Kontrolle. Siehe 404 und 502.3.

> **Abgeleitet.** Aus Einzelfällen verallgemeinert: In einer Aufzeichnung hört ein gestohlener Vivec auf, seine frühere Seite zu schützen, und der Code gibt eine Karte an ihren aktuellen kontrollierenden Spieler zurück.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [CC10](TESL_client_code.txt)

### 103. Spielvorbereitung

**103.1** In einer normalen Partie beginnt jeder Spieler mit 30 Gesundheit, fünf Runen und drei Karten auf der Hand.

> **Belegt.** Aufzeichnungen zeigen 30 Gesundheit und drei Startkarten. Der Teil über die fünf Runen beruht auf dem Referenz-Wiki.　[E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s) · [H66](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**103.1a** Der Client teilt jedem Spieler mit, wer beginnt: “YOU GO FIRST” oder “YOU GO SECOND”. In einer Aufzeichnung ist die Meldung auf dem Bildschirm, während die Starthand ersetzt wird (H66). Wie der Startspieler bestimmt wird, ist in den vorliegenden Zeilen des Quellenregisters nicht angegeben.

> **Belegt.** Beide Meldungen stehen im Client-Text, und Aufzeichnungen zeigen sie während der Ersetzung.　[H66](../en/TESL_Solo_2023.html) · [E33](TESL_client_strings.txt) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s)

**103.2** Vor dem ersten Zug darf jeder Spieler einmal eine beliebige Anzahl von Startkarten zum Ersetzen wählen. Es ist erlaubt, die ganze Hand zu behalten.

> **Belegt.** Aufzeichnungen und Client-Text zeigen die Ersetzung gewählter Karten und die Schaltfläche Hand behalten.　[H66](../en/TESL_Solo_2023.html) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s) · [E33](TESL_client_strings.txt)

**103.2a** Die Ersetzung der Starthand ist zeitlich begrenzt: Der Client zeigt “Time remaining” an. Seit Version 2.6 ist dieser Timer in Challenge Matches abgeschaltet. Siehe 107.2.

> **Belegt.** Der Timer-Text steht in der Client-Datei, und die Änderung in 2.6 ist eine Patchnotiz. Die Dauer der Timer ist nicht angegeben.　[E33](TESL_client_strings.txt) · [E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538)

**103.2b** Seit Version 2.2.1 kann eine bei der Ersetzung weggelegte Karte nicht in derselben Ersetzung wieder gezogen werden. Ein anderes Exemplar dieser Karte, das im Deck war, kann gezogen werden.

> **Belegt.** Von der Patchnotiz zu 2.2.1 angegeben. Dem widerspricht die Erinnerung eines Spielers: E239.　[E48](https://en.uesp.net/wiki/Legends:Patch/2.2.1) · [E350](https://discord.com/channels/186207370303504384/186207370303504384/226109422676475905) · [E239](https://discord.com/channels/186207370303504384/186207370303504384/525753460885553164) · [E72](https://discord.com/channels/186207370303504384/620315959730765846/632626131484278816)

**103.3** Der zweite Spieler erhält den Magicka-Ring mit drei Anwendungen. Siehe 106.3.

> **Belegt.** Ein offizieller Artikel gibt dem zweiten Spieler einen Ring mit drei Anwendungen, und Aufzeichnungen zeigen ihn.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [H66](../en/TESL_Solo_2023.html) · [E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s)

**103.4** Jeder Spieler führt auch in seinem ersten Zug das normale Ziehen aus. Siehe 500.

> **Belegt.** Die Entwickler geben an, dass jeder Spieler im ersten Zug eine Karte zieht.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

### 104. Ende der Partie

**104.1** In einer Partie zu zweit beendet der Sieg eines der Spieler die Partie. Grund für den Sieg kann die Niederlage des Gegners oder ein Effekt sein, der den Sieg unmittelbar zuspricht.

> **Belegt.** Aufzeichnungen zeigen, wie die Partie mit einem Sieg endet. Direkte Siege stammen aus Kartentexten, die das Referenz-Wiki zitiert.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.1a** Gibt ein Spieler auf, so endet die Partie mit dem Sieg des Gegners, unabhängig von der Gesundheit des aufgebenden Spielers und vom Schutz durch Vivec.

> **Belegt.** Der Client-Code beendet eine aufgegebene Partie sofort und prüft den Schutz vor der Niederlage nicht; der Client hat einen Text für eine aufgegebene Partie (E33). Der Teil über Vivec beruht auf dem Code; eine Aufzeichnung passt dazu, zeigt aber nicht die Ursache (E32).　[CC05](TESL_client_code.txt) · [E33](TESL_client_strings.txt) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5)

**104.1b** Wird die Verbindung eines Spielers getrennt und verbindet er sich nicht erneut, bevor drei seiner eigenen Züge vergehen, so gibt der Client die Partie für diesen Spieler auf, und der Gegner gewinnt. Die Entwickler geben dies seit Version 2.5 an. Nach einer Schlussfolgerung aus einer einzigen Aufzeichnung verhindert der Schutz durch Vivec dies nicht.

> **Belegt.** Eine Patchnotiz gibt das automatische Aufgeben nach drei Zügen an. Der Teil über Vivec ist gefolgert.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E402](TESL_sources.html#E402) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E294](https://discord.com/channels/186207370303504384/186207370303504384/507876571349254144)

> **Hinweis.** Der Client kann die Verbindung eines Spielers auch wegen Untätigkeit trennen (E41).

**104.2** Ein Spieler gewinnt die Partie aus einem der folgenden Gründe, abgesehen vom Aufgeben nach 104.1a und vom automatischen Aufgeben nach 104.1b.

> **Abgeleitet.** Redaktionelle Einleitung zur Liste der Siegesgründe.

**104.2a** Der Gegner verliert die Partie, und der Spieler verliert sie nicht gleichzeitig. Siehe 104.3. Ist die Niederlagebedingung für beide Spieler gleichzeitig erfüllt, so gilt 104.6.

> **Belegt.** Aufzeichnungen zeigen, dass ein Spieler gewinnt, wenn allein der Gegner verliert.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s)

**104.2b** Ein Effekt wird ausgeführt, der diesen Spieler anweist, die Partie zu gewinnen. Ein solcher Sieg setzt nicht voraus, dass zuvor die Niederlagebedingung des Gegners erfüllt ist.

> **Belegt.** Der Client-Code hat einen Effekt, der die Partie gewinnt; ein vom Referenz-Wiki zitierter Kartentext sagt “you win the game” (H24). Im Quellenregister gibt es keine Aufzeichnung eines solchen Sieges.　[CC05](TESL_client_code.txt) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H24](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/)

**104.3** Ein Spieler verliert die Partie in den folgenden Fällen, sofern das Ergebnis nicht verhindert wird.

> **Abgeleitet.** Redaktionelle Einleitung zur Liste der Niederlagefälle.

**104.3a** Die Gesundheit des Spielers ist null oder kleiner als null.

> **Belegt.** Aufzeichnungen zeigen, dass ein Spieler bei einer Gesundheit von null oder weniger verliert.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis)

**104.3b** Muss ein Spieler eine Karte aus einem leeren Deck ziehen und hat er im Moment dieses Versuchs keine intakten Runen, so wird seine Gesundheit auf null verringert, und 104.3a gilt. Ein leeres Deck führt für sich allein nicht zur Niederlage. Siehe 701.

> **Belegt.** Aufzeichnungen zeigen, dass die Gesundheit beim Ziehen aus einem leeren Deck ohne Runen auf 0 fällt. Client-Code und Referenz-Wiki stimmen damit überein.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis) · [CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**104.4** Der Effekt von Vivec schützt seinen kontrollierenden Spieler vor einer Niederlage nach 104.3, solange die Fähigkeit von Vivec wirkt und dieser Spieler mindestens eine Kreatur mit dem Status Verehrt kontrolliert. Der Kartentext ist weiter gefasst: “you can’t lose the game”. Die Grenzen des Schutzes gegenüber einem direkten Sieg des Gegners sind in 104.4d angegeben.

> **Belegt.** Der Kartentext gibt den Schutz mit einer Kreatur mit dem Status Verehrt, und Aufzeichnungen zeigen, dass unter ihm weitergespielt wird.　[X11](https://legends-decks.com/archives/29387) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**104.4a** Die Bedingung kann durch Vivec selbst oder durch eine andere Kreatur erfüllt werden. Das Vorhandensein der Fähigkeit Verehren auf einer Karte, ohne dass sie den Status Verehrt erhält, genügt nicht. Siehe 804.1.

> **Belegt.** Der Kartentext verlangt eine beliebige Kreatur mit dem Status Verehrt. Eine Patchnotiz erwähnt ebenfalls Vivec mit einer anderen Kreatur mit dem Status Verehrt.　[X11](https://legends-decks.com/archives/29387) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Beispiel.** In der Lösung des Rätsels D08 bezahlt ein Spieler mit 1 Gesundheit und Vivec im Spiel zuerst Verehren bei Enamors Hüter, spielt dann die Karte Befallener Alit aus und setzt die Partie fort.

**104.4b** Der Schutz erhält die Möglichkeit, die Partie mit nicht positiver Gesundheit fortzusetzen. Der Spieler erleidet weiterhin Schaden, und seine Gesundheit kann negativ sein.

> **Belegt.** Aufzeichnungen zeigen negative Gesundheit unter dem Schutz; Patchnotizen und ein Support-Artikel sagen dasselbe.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [N07](https://web.archive.org/web/20200921181740id_/https://help.bethesda.net/app/answers/detail/a_id/43060/~/why-did-i-lose-a-match-when-my-opponent-had-negative-health-in-the-elder) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s)

**104.4c** Ist der Schutz beendet und liegt die Gesundheit des Spielers noch immer nicht über null, so gilt 104.3a. Neuer Schaden ist dafür nicht erforderlich.

> **Belegt.** Eine Aufzeichnung zeigt die sofortige Niederlage, wenn die schützende Kreatur bei negativer Gesundheit gestohlen wird, ohne neuen Schaden.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E252](https://discord.com/channels/186207370303504384/186207370303504384/548040814551629824) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**104.4d** Der Schutz vor der Niederlage hindert den kontrollierenden Spieler von Vivec nicht daran, zu gewinnen. Er verhindert auch keinen direkten Sieg des Gegners nach 104.2b. Für Vereinige die Häuser berichten dies ein Spieler, der das Paar getestet hat, und einer, der auf diese Weise eine Partie verloren hat. Für Jarl Balgruuf gibt es ebenfalls einen, der es getestet hat, und einen, der verloren hat. Für Die Zeit läuft ab! gibt dies das Referenz-Wiki an. Aufzeichnungen gibt es nicht.

> **Abgeleitet.** Beruht auf Berichten von Spielern, dem Referenz-Wiki und einer schriftlichen Rätsellösung. Aufzeichnungen gibt es nicht.　[H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [H80](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [H20](https://en.uesp.net/wiki/Legends:Vivec) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Beispiel.** A hat −2 Gesundheit, Vivec wirkt. A kann mit einem normalen Angriff gewinnen, wenn B verliert. Erfüllt B die Bedingung der Karte Vereinige die Häuser, so gewinnt B. Entfernt B stattdessen mit Verstummen die Fähigkeit des einzigen Vivec, so verliert A nach 104.3a, sofern kein anderer Schutz besteht.

**104.4e** Seit Version 2.15 hebt der Auslöser der Karte Das mechanische Herz den Schutz durch Vivec nicht auf. Fällt die Gesundheit erneut auf null und sind die Bedingungen von 104.4 weiterhin erfüllt, so setzt der Spieler die Partie fort. Vor 2.15 konnte der Spieler in diesem Fall verlieren.

> **Belegt.** Die Patchnotiz zu 2.15 behebt die Niederlage bei wirkendem Vivec nach der Karte Das mechanische Herz. Eine Aufzeichnung gibt es nicht.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

**104.4f** Seit Version 2.9 wird die Karte Das mechanische Herz sofort ausgelöst, wenn sie beschworen wird, während die Gesundheit ihres kontrollierenden Spielers unter dem Schutz von Vivec 0 oder niedriger ist.

> **Belegt.** Die Patchnotiz zu 2.9 gibt das sofortige Auslösen an. Eine Aufzeichnung von 2.9 oder später gibt es nicht.　[H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [E309](https://discord.com/channels/186207370303504384/186207370303504384/429697537864368138)

**104.5** Die Bedingungen von Karten, die unmittelbar einen Sieg zusprechen, werden zu dem von ihnen angegebenen Zeitpunkt geprüft.

> **Abgeleitet.** Redaktionelle Verallgemeinerung aus den Siegkarten.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.5a** Vereinige die Häuser prüft beim Ausführen der Aktion, ob alle fünf Attribute unter den Karten im Spiel des Spielers vertreten sind, der sie ausgespielt hat. Ist das der Fall, so gewinnt dieser Spieler. Siehe 105 und 403.

> **Abgeleitet.** Der Kartentext ist nur aus einem Kartenkatalog bekannt; ein Spieler und eine schriftliche Rätsellösung stimmen damit überein. Eine Aufzeichnung gibt es nicht.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**104.5b** Jarl Balgruuf prüft zu Beginn des Zugs seines kontrollierenden Spielers, ob die Reihen dieses Spielers voll sind. Ist das der Fall, so gewinnt dieser Spieler. Das Füllen der Reihen während eines Zugs führt für sich allein nicht zum Sieg. Siehe 402.2.

> **Abgeleitet.** Der Kartentext ist nur aus einem Kartenkatalog bekannt; ein Spieler berichtet von einer solchen Niederlage. Eine Aufzeichnung gibt es nicht.　[W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/)

**104.6** Verringert ein Effekt gleichzeitig die Gesundheit beider Spieler auf null oder darunter, so wird der wirkende Schutz auf jeden Spieler einzeln angewendet. Fällt nur ein Spieler unter die Niederlagebedingung, so gilt 104.2a.

> **Abgeleitet.** Redaktionelle Verallgemeinerung. Die Anwendung des Schutzes auf jeden Spieler einzeln ist nicht direkt beobachtet worden.

**104.6a** Fallen beide Spieler unter die Niederlagebedingung, so verliert der Spieler, dessen Gesundheit nach dem Effekt niedriger ist. Bei gleicher Gesundheit gewinnt der Spieler, dessen Effekt dies verursacht hat, wenn dies in seinem eigenen Zug geschehen ist.

> **Belegt.** Aufzeichnungen zeigen sowohl den ungleichen als auch den gleichen Fall im Zug des handelnden Spielers. Dem widerspricht die Erinnerung eines Spielers: E13.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E122](https://www.youtube.com/watch?v=Ij8XlyH-DPs&t=159s) · [E121](https://www.youtube.com/watch?v=0TBHAIveT7U&t=234s) · [X09](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [E278](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E13](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/)

> **Beispiel.** Client 2.10–2.11, Zug von A. A mit 2 Gesundheit spielt die Karte Befallener Alit gegen B mit 2 Gesundheit aus. Beide haben 0, A gewinnt. Hätte A 1 Gesundheit, so hätte A nach der Karte Befallener Alit −1 gegen 0, und A verliert.

**104.7** Der Client hat Texte, die den Grund einer Niederlage nennen. Sie unterscheiden eine Niederlage durch den Gegner, durch ausgehende Karten, durch abgelaufene Zeit und durch Aufgeben.

> **Belegt.** Die Niederlagetexte stehen in der Lokalisierungsdatei des Clients. Wann welcher angezeigt wird, ist nicht beobachtet.　[E33](TESL_client_strings.txt)

**104.7a** Der Client hat auch einen Text für eine Partie, die unentschieden endet: “The game ended in a draw.” Keine Partie mit diesem Ergebnis ist beobachtet worden, und es ist nicht festgestellt, wann der Client diesen Text verwendet. Siehe 104.6 und B-935.

> **Belegt.** Der Text zum Unentschieden steht in der Lokalisierungsdatei des Clients. Keine Partie mit einem Bildschirm für ein Unentschieden ist beobachtet worden.　[E33](TESL_client_strings.txt)

### 105. Attribute

**105.1** Das Spiel hat fünf Attribute — Stärke, Intelligenz, Willenskraft, Geschicklichkeit und Ausdauer. Eine neutrale Karte fügt kein Attribut hinzu.

> **Belegt.** Das Glossar des Clients nennt die fünf Attribute. Dass eine neutrale Karte keines hinzufügt, folgt aus seinem Eintrag zu neutralen Karten.　[N22](TESL_client_strings.txt) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [W06](https://legends-decks.com/archives/29048) · [E428](https://discord.com/channels/915948762638221362/915948762638221366/1102729898285617202)

**105.2** Verlangt ein Effekt, dass jedes Attribut vorhanden ist, so wird die vereinigte Menge der Attribute der in Frage kommenden Karten bestimmt. Es genügt, jedes Attribut einmal zu vertreten.

> **Abgeleitet.** Aus Vereinige die Häuser verallgemeinert, deren Text mindestens eine Karte jedes Attributs verlangt.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**105.2a** Eine Karte mit mehreren Attributen vertritt jedes davon. Mehrere Karten eines Attributs ersetzen kein fehlendes Attribut.

> **Abgeleitet.** Beruht auf dem Referenz-Wiki, dem Bericht eines Spielers und einer schriftlichen Rätsellösung.　[W06](https://legends-decks.com/archives/29048) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**105.2b** Für Vereinige die Häuser werden die Kreaturen, ausgerüsteten Gegenstände und Unterstützungen des betreffenden Spielers gezählt. Karten auf der Hand, im Deck und im Ablagestapel werden nicht gezählt.

> **Abgeleitet.** Beruht auf dem Referenz-Wiki, dem Bericht eines Spielers und einer schriftlichen Rätsellösung. Eine Aufzeichnung gibt es nicht.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W09](https://tesl-decks.com/en/cards/heavy-battleaxe-hX)

> **Beispiel.** Im Rätsel D09 sind vier Attribute durch Kreaturen vertreten, und Stärke wird durch die Karte Schwere Streitaxt an der Karte Gedächtnisgeist bereitgestellt. Wird die einzige Quelle von Stärke entfernt, bevor die Aktion ausgeführt wird, so ist die Bedingung von 104.5a nicht erfüllt.

### 106. Magicka und Kosten

**106.1** Die aktuelle Magicka bestimmt, wie viel Magicka der Spieler jetzt ausgeben kann. Die maximale Magicka bestimmt die normale Wiederherstellung der aktuellen Magicka.

> **Abgeleitet.** Das Glossar des Clients sagt, dass Magicka für Kosten ausgegeben wird und dass die maximale Magicka in jedem Zug wächst. Der Rest ist eine redaktionelle Definition.　[N22](TESL_client_strings.txt) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A)

**106.2** Zu Beginn seines Zugs erhöht der Spieler die normale maximale Magicka um 1 bis höchstens 12 und stellt die aktuelle Magicka bis zum Maximum wieder her. Vom vorherigen Zug übrig gebliebene Magicka wird nicht zu diesem Wert addiert.

> **Belegt.** Eine Aufzeichnung zeigt das Wachstum um 1 und die Wiederherstellung; ein Support-Artikel bestätigt, dass das Wachstum nach dem zwölften Zug aufhört. Der Verlust der Reste ist gefolgert.　[H66](../en/TESL_Solo_2023.html) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**106.2a** Ein Karteneffekt kann die maximale Magicka über 12 erhöhen.

> **Belegt.** Ein Support-Artikel sagt, dass Karteneffekte die Zahl über das Maximum hinaus erhöhen können; Aufzeichnungen zeigen 13 bis 16.　[N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [E186](https://www.youtube.com/watch?v=GKZKrZBm92k&t=3471s) · [E197](https://discord.com/channels/186207370303504384/186207370303504384/809398874263257108)

**106.3** Ein Spieler darf in jedem seiner eigenen Züge einmal eine Anwendung des Magicka-Rings verbrauchen, um für diesen Zug 1 zusätzliche Magicka zu erhalten. Der Ring belegt keinen Unterstützungsplatz. Die normale maximale Magicka ändert sich dabei nicht: Die aktuelle Magicka kann am Ende über dem Maximum liegen.

> **Belegt.** Aufzeichnungen und offizielle Texte zeigen die Anwendungen, die zusätzliche Magicka und dass kein Unterstützungsplatz belegt wird. Die Begrenzung auf einmal pro Zug ist nicht direkt angegeben.　[H66](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [E460](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0)

> **Beispiel.** Im vierten Zug des zweiten Spielers zeigt der Client nach einer Anwendung des Rings die Magicka als “5/4” an. Der Moment der Aktivierung ist nicht im Bild; das Ergebnis ist sichtbar.

**106.4** Um das Ausspielen einer Karte zu bezahlen, werden die geltenden Kosten verwendet, wobei Änderungen berücksichtigt werden. Die zusätzliche Zahlung für Verehren wird durch Regel 804.1 geregelt.

> **Abgeleitet.** Aus einzelnen Karten und einer Reihe verallgemeinert, in denen geänderte Kosten verwendet werden. Keine Quelle gibt die allgemeine Regel an.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [E446](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E256](https://discord.com/channels/186207370303504384/186207370303504384/566944494398734356)

> **Hinweis.** Seit 2.14 addieren sich die Kostensenkungen aufeinanderfolgend ausgespielter Exemplare von Soulrest Marshal nicht mehr (E164).

> **Hinweis.** Der Magicka-Ring kann nicht durch Effekte vernichtet werden, die Unterstützungen beseitigen, und löst keine Karten aus, die sich auf Unterstützungen beziehen (E460).

### 107. Zugtimer und Verbindung

**107.1** In einer Partie gegen einen anderen Spieler ist ein Zug zeitlich begrenzt, außer im ersten Zug jedes Spielers (107.1a) und in einer Friend-Challenge-Partie ohne Timer (107.1b). Läuft die Zeit ab, so warnt der Client den Spieler und zeigt die verbleibenden Sekunden an. Ist sie abgelaufen, so endet der Zug.

> **Belegt.** Timer-Texte des Clients und Patchnotizen geben einen Zugtimer an. Dass der Zug beim Ablauf der Zeit von selbst endet, ist gefolgert; die Entwickler geben keine Dauer an.　[E33](TESL_client_strings.txt) · [E42](https://en.uesp.net/wiki/Legends:Patch/2.11) · [E449](https://web.archive.org/web/20191207080729id_/https://legends.bethesda.net/en/article/3ysg6x1KyQCIeKUe0cg0Gu/game-update-1-67-patch-notes) · [E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E183](https://www.youtube.com/watch?v=GKZKrZBm92k&t=7567s)

**107.1a** Der Zugtimer ist im ersten Zug keines der beiden Spieler aktiv.

> **Abgeleitet.** Die Entwickler sagen dies nur für Friend Challenge. Für andere Modi ist es eine Schlussfolgerung, und Aussagen von Spielern sprechen dagegen (E280, E79, E146).　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538) · [E79](https://discord.com/channels/186207370303504384/210450466914566144/447355661702135808) · [E146](https://discord.com/channels/186207370303504384/186207622909788161/479750199657627676)

**107.1b** In einer Friend-Challenge-Partie wird der Zugtimer nur verwendet, wenn er beim Erstellen der Partie eingeschaltet wurde. Die Option gibt es seit Version 1.72.0.

> **Belegt.** Patchnotizen der Entwickler und der Optionstext des Clients; ein Support-Artikel bestätigt, dass es vorher keinen Timer gab.　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [N14](https://web.archive.org/web/20200921181606id_/https://help.bethesda.net/app/answers/detail/a_id/35439/~/why-do-the-turn-timers-not-work-when-playing-a-friend-in-the-elder-scrolls%3A) · [E33](TESL_client_strings.txt) · [E412](https://discord.com/channels/186207370303504384/212992054526083072/1182402241341161482)

**107.1c** Seit Version 2.11 kehrt eine Karte, die aus der Hand ins Spiel geschickt wurde, aber beim Ablauf des Timers das Spielfeld noch nicht erreicht hat, auf die Hand zurück. Seit Version 2.1 verschwindet die Aufforderung, eine Kreatur als Opfer zu wählen, wenn vor Ablauf des Timers keine Kreatur gewählt wird.

> **Belegt.** Patchnotizen der Entwickler zu 2.11 und 2.1, von UESP wiedergegeben und in den Steam-Neuigkeiten gefunden. Keine Aufzeichnung.　[E42](https://en.uesp.net/wiki/Legends:Patch/2.11)

**107.2** Die Ersetzung der Starthand und die Entscheidung über eine für eine vernichtete Rune gezogene Karte mit Prophezeiung haben eigene Zeitgrenzen. Seit Version 2.6 ist der Timer der Ersetzung in Challenge Matches abgeschaltet (103.2a). Die Prophezeiung des Gegners verkürzt den Zugtimer des aktiven Spielers nicht.

> **Belegt.** Notizen der Entwickler und Client-Texte nennen diese Timer und Fehlerbehebungen; keine Dauern. Dem letzten Satz widersprechen Aussagen von Spielern: E193.　[E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [E33](TESL_client_strings.txt) · [E193](https://discord.com/channels/186207370303504384/186207370303504384/649303389917675562)

**107.3** Im Client vor 2.0 erhielt ein Spieler, der einen ganzen Zug ablaufen ließ, in seinen folgenden Zügen weniger Zeit. Dies beruht auf einer Patchnotiz und dem Bericht eines Spielers; für den späteren Client gibt es keine Quelle.

> **Abgeleitet.** Eine Patchnotiz erwähnt einen eigenen Timer für einen AFK-Spieler; dass er kürzer ist, stammt aus Aussagen von Spielern. Keine Aufzeichnung.　[E38](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E43](https://steamcommunity.com/app/364470/discussions/0/2425614539590860096/) · [E406](https://discord.com/channels/186207370303504384/186207370303504384/212675180193906688) · [E353](https://discord.com/channels/186207370303504384/186207370303504384/227163048882733088)

**107.4** Verliert ein Spieler die Verbindung, so läuft die Partie weiter, und der Gegner sieht “Waiting for opponent to reconnect...”. Ein Spieler, der zurückkehrt, setzt dieselbe Partie fort. Kehrt der Spieler nicht zurück, bevor drei seiner eigenen Züge vergehen, so gilt 104.1b.

> **Belegt.** Notiz der Entwickler zum automatischen Aufgeben, Client-Text und eine Aufzeichnung des Wartebildschirms. Die Rückkehr in dieselbe Partie beruht zum Teil auf der Schilderung eines Spielers.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E33](TESL_client_strings.txt) · [E227](https://discord.com/channels/186207370303504384/186207370303504384/631573534056906762)

**107.5** Seit Version 2.13 wird eine Karte auf der Hand des Gegners, die beide Spieler bereits kennen, offen angezeigt, solange sie auf dieser Hand bleibt.

> **Belegt.** Patchnotiz der Entwickler zu 2.13. Keine Aufzeichnung.　[E45](https://en.uesp.net/wiki/Legends:Patch/2.13) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

### 108. Arena und Gauntlet

**108.1** Arena und Gauntlet sind Modi nach 100.2. In ihnen spielt ein Spieler einen Durchlauf: mehrere Partien nacheinander mit einem Deck, das von Partie zu Partie erhalten bleibt. Innerhalb jeder Partie gelten diese Regeln, außer wo der Modus etwas anderes festlegt.

> **Belegt.** Offizielle Artikel beschreiben Durchläufe mit einem einzigen Deck. Dass diese Regeln innerhalb jeder Partie gelten, ist eine redaktionelle Aussage.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder)

**108.2** Ein Arena-Deck wird zu Beginn des Durchlaufs gebaut. Der Spieler wählt eine von drei angebotenen Klassen und dann immer wieder eine von drei angebotenen Karten, bis das Deck 30 Karten hat. In der Versus-Arena haben die drei Karten dieselbe Seltenheit. Das Deck wird bis zum Ende des Durchlaufs verwendet. Die Größengrenzen aus 201 gelten für es nicht.

> **Belegt.** Offizielle Artikel geben die Wahl der Klasse und die Wahl jeweils einer von drei Karten bis zu 30 Karten an. Die gleiche Seltenheit und die Verwendung während des ganzen Durchlaufs beruhen hauptsächlich auf dem Wiki.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E390](https://web.archive.org/web/20201109034713/https://legends.bethesda.net/en/article/67ZaA0Ht3G82CGOoMAcsEU/morrowind-comes-to-arena) · [E392](https://web.archive.org/web/20201108013532/https://legends.bethesda.net/en/article/3szThclff23G9s3HWPRXUf/the-alliance-war-comes-to-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena) · [E484](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682864512)

**108.3** In der Versus-Arena werden die Partien gegen andere Spieler gespielt. Der Durchlauf endet mit dem siebten Sieg oder der dritten Niederlage.

> **Belegt.** Offizielle Artikel nennen den Durchlauf bis 7 Siege und das Ende nach drei Niederlagen; das Wiki gibt dasselbe an. Keine Aufzeichnung.　[E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder) · [E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E463](https://web.archive.org/web/20261214224229id_/https://bethesda.net/en-EU/news/the-elder-scrolls-legends-enter-the-chaos-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena)

**108.4** In der Solo-Arena werden die Partien gegen vom Client gesteuerte Gegner gespielt: acht Gegner und ein Endboss. Der Durchlauf endet mit der dritten Niederlage oder mit einem Sieg über den Boss. Nach jedem Sieg fügt der Spieler dem Deck eine von drei angebotenen Karten hinzu.

> **Belegt.** Ein offizieller Artikel zur Beta gibt acht Gegner, einen Boss, drei Niederlagen und die hinzugefügte Karte an; das Wiki stimmt für die spätere Zeit damit überein.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E58](https://en.uesp.net/wiki/Legends:Solo_Arena)

**108.5** Ein Gauntlet ist ein Event, an dem ein Spieler mit einem Deck teilnimmt, das vorher gebaut und während des ganzen Events verwendet wird. Ein Event darf die Mindestgröße des Decks, die Zahl der Exemplare einer Karte, die Menge der erlaubten Karten, die Startwerte und die Reihen ändern.

> **Belegt.** Offizielle Ankündigungen von Events geben das eigene Deck und jede der aufgezählten Arten von Änderungen an.　[E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E388](https://web.archive.org/web/20200925015050/https://legends.bethesda.net/en/article/53av8yRncmXuhnlsJrLamP/the-micro-gauntlet-begins-november-29) · [E495](https://web.archive.org/web/20200311203145id_/https://legends.bethesda.net/en/article/1V2lvoCObkMhpGypPSp55u/skyrim-gauntlet) · [E488](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861319) · [E497](https://web.archive.org/web/20200921220055id_/https://legends.bethesda.net/en/article/7kdLK3M63nyXOuFglxDMXc/mage-tower-gauntlet) · [E59](https://en.uesp.net/wiki/Legends:Gauntlet)

> **Hinweis.** Die Länge eines Durchlaufs hängt vom Event ab: zum Beispiel 9 Siege oder 3 Niederlagen, 7 Siege oder 3 Niederlagen oder 12 Matches (E385, E386, E384).

## 2. Karten und Eigenschaften

### 200. Kartenname und Exemplar einer Karte

**200.1** Ein Name bezeichnet eine Karte, doch mehrere Karten mit demselben Namen können unterschiedliche Gegenstände, Modifikatoren und erlittenen Schaden haben.

> **Abgeleitet.** Eine redaktionelle Aussage; keine Quelle sagt dies in dieser Form. Die Beschreibung eines Exemplars ohne Gegenstände durch einen Spieler stimmt nur damit überein.　[Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/)

**200.2** Beschwört ein Effekt eine Kreatur anhand ihres Namens, so werden die Verstärkungen eines anderen Exemplars mit demselben Namen nicht auf die beschworene Karte übertragen. Zu einem Exemplar siehe 706.2.

> **Abgeleitet.** Eine redaktionelle Schlussfolgerung; keine der aufgeführten Quellen gibt an, dass eine Beschwörung anhand des Namens die Verstärkungen eines anderen Exemplars ignoriert.

### 201. Deckzusammenstellung

**201.1** Ein normales konstruiertes Deck hat 50 bis 100 Karten. Erlaubt sind neutrale Karten und Karten aus höchstens zwei Attributen, außer im Fall von 201.2.

> **Belegt.** Offizielle Artikel und Patchnotizen geben 50 bis 100 Karten und die Attributgrenze an.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&)

**201.2** Eine Karte mit drei Attributen erlaubt die Verwendung ihrer Kombination. Ein solches Deck hat 75 bis 100 Karten.

> **Belegt.** Offizielle Ankündigung zu Houses of Morrowind: Ein Deck mit drei Attributen braucht mindestens 75 Karten, das Maximum ist 100.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind)

**201.3** Ein Deck darf bis zu drei Exemplare einer Karte enthalten. Für eine Karte mit der Kennzeichnung Einzigartig liegt die Grenze bei einem.

> **Belegt.** Offizielle Artikel zum Deckbau geben drei Exemplare und eines für Einzigartig an.　[B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [E387](https://web.archive.org/web/20200921220057/https://legends.bethesda.net/en/article/3xZdI9tlPb2r09VZSK49tB/double-up-for-the-twin-gauntlet-november-8)

**201.3a** Die Prüfung nach 201.3 gilt für den Deckbau. Sie verbietet nicht, während einer Partie ein zusätzliches Exemplar zu erschaffen.

> **Abgeleitet.** Folgt aus Kartentexten, die Exemplare erschaffen, wie Therana; keine Quelle gibt die allgemeine Regel an.　[BT04](https://tesl-decks.com/en/cards/therana-qt) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building)

### 202. Macht und Gesundheit

**202.1** Die Macht einer Kreatur bestimmt ihren normalen Kampfschaden. Die Gesundheit einer Kreatur bestimmt, wie viel Schaden sie noch aushalten kann.

> **Belegt.** Das Glossar des Clients definiert Macht und Gesundheit auf diese Weise.　[N22](TESL_client_strings.txt) · [U04](https://en.uesp.net/wiki/Legends:Creatures) · [E34](TESL_client_strings.txt)

**202.1a** Im späten Client enden Macht, Gesundheit und Kosten einer Karte bei 999, und auch die Gesundheit eines Spielers endet bei 999.

> **Belegt.** Client-Code von 2.5.2 und 2.17.0; Bildschirmfotos zeigen eine Karte mit Kosten von 999 und Kreaturen mit 999/999. Die Grenze für die Gesundheit des Spielers beruht allein auf dem Code.　[CC07](TESL_client_code.txt) · [P05](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [E196](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E88](https://discord.com/channels/186207370303504384/395334200053465088/1555332339536756797)

**202.2** Schaden verringert die aktuelle Gesundheit. Eine Änderung der maximalen Gesundheit und das Zufügen von Schaden sind verschiedene Ereignisse. Siehe 704.1.

> **Belegt.** Der Client-Code hält Schaden und Änderungen der maximalen Gesundheit getrennt, und das Glossar des Clients und das Wiki stimmen damit überein.　[CC06](TESL_client_code.txt) · [E34](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**202.3** Die Schreibweise +X/+Y ändert die Macht um X und die Gesundheit um Y. Der erste Wert bezieht sich auf die Macht, der zweite auf die Gesundheit.

> **Abgeleitet.** Eine redaktionelle Erklärung der in Karten- und offiziellen Texten verwendeten Schreibweise; keine aufgeführte Quelle definiert die Reihenfolge.　[E464](https://web.archive.org/web/20161222102713id_/https://legends.bethesda.net/articles/exploring-the-chaos-arena?locale=en) · [BT09](https://tesl-decks.com/en/cards?role=draw.discard)

### 203. Doppelkarten

**203.1** Eine Doppelkarte zählt im Deck als eine Karte. Nach einem normalen Ziehen werden ihre Hälften zu eigenständigen Karten auf der Hand.

> **Belegt.** Eine Aufzeichnung zeigt, wie sich eine gezogene Doppelkarte in zwei Karten teilt. Dass sie im Deck als eine Karte zählt, ist gefolgert.　[E120](https://www.youtube.com/watch?v=WhqOlILrnzM&t=468s) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**203.1a** Eine Doppelkarte im Deck hat Kosten, die der Summe der Kosten ihrer beiden Hälften entsprechen.

> **Belegt.** Das Glossar des Clients sagt dies; ein Spieler sagte 2019 dasselbe.　[N23](TESL_client_strings.txt) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

**203.2** Ändert ein Effekt das Paar oder wirft er es ab, bevor es sich teilt, so kann das Ergebnis des Effekts für das ganze Paar gelten. Nach der Teilung wird mit der Wahl einer Hälfte nicht schon die andere gewählt.

> **Abgeleitet.** Folgt aus Aussagen von Spielern und einer offiziellen Fehlerbehebung zum Abwerfen einer Hälfte; keine Quelle gibt die allgemeine Regel an.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [E231](https://discord.com/channels/186207370303504384/186207370303504384/1049908145302032424) · [E246](https://discord.com/channels/186207370303504384/186207370303504384/602124428729516034) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

> **Beispiel.** Bei neun Karten auf der Hand kann das Ziehen einer Doppelkarte dazu führen, dass elf Karten auf der Hand sind. Siehe 700.3.

## 3. Karten-Typen

### 300. Allgemeine Bestimmungen

**300.1** Die wichtigsten Karten-Typen sind Kreatur, Aktion, Gegenstand und Unterstützung. Der Typ einer Karte bestimmt, wie sie normalerweise verwendet wird.

> **Belegt.** Das Glossar des Clients führt diese vier Typen auf.　[N22](TESL_client_strings.txt) · [U03](https://en.uesp.net/wiki/Legends:Card_Types) · [E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes)

**300.2** Der Typ einer Karte und ihre Attribute werden getrennt geprüft. Das Wort “card” umfasst alle in Frage kommenden Typen, sofern die Bedingung nicht eingeschränkt ist.

> **Abgeleitet.** Eine redaktionelle Lesekonvention; keine Quelle sagt dies.

### 301. Kreaturen · Kreatur

**301.1** Eine Kreatur im Spiel belegt einen Platz auf der Seite ihres kontrollierenden Spielers in einer Reihe. Siehe 402.

> **Belegt.** Offizielle Patchnotizen zu vollen Reihen und das Wiki zeigen, dass Kreaturen Plätze in Reihen belegen.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E60](https://en.uesp.net/wiki/Legends:Lanes) · [U05](https://en.uesp.net/wiki/Legends:Lanes)

**301.2** Wird eine Kreatur ausgespielt, so wird sie beschworen. Hat die Kreatur die Fähigkeit Beschwörung, so wird diese nach den Regeln 601 und 605 ausgeführt.

> **Belegt.** Offizielle Patchnotizen sprechen von Fähigkeiten mit Beschwörung und unterscheiden das Ausspielen vom Beschwören. Kein einzelner Text definiert es.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**301.3** Eine Kreatur darf nach Maßgabe von 503 angreifen. Sie kann nach 303 Träger eines Gegenstands werden.

> **Belegt.** Ablehnungstexte des Clients betreffen Angriffe von Kreaturen, und offizielle Notizen sprechen von Gegenständen an Kreaturen.　[E35](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**301.4** Einige Kartentexte nennen eine Gruppe von Kreatur-Typen. Tier umfasst Bestie, Fisch, Mammut, Schlammkrabbe, Netch, Reptil, Skeever, Spinne und Wolf. Untoter umfasst Mumie, Skelett, Gespenst und Vampir.

> **Belegt.** Das Glossar des Clients gibt beide Listen Wort für Wort; eine Patchnotiz stimmt für einen Teil von Tier damit überein.　[E34](TESL_client_strings.txt) · [E443](https://web.archive.org/web/20170709135510id_/https://legends.bethesda.net/articles/game-update-164-patch-notes?locale=en)

> **Hinweis.** Eine Kreatur kann mehr als einen Kreatur-Typ haben (E514).

### 302. Aktionen · Aktion

**302.1** Wird eine Aktion ausgespielt, so werden ihre Anweisungen ausgeführt. Die darin genannten Beschwörungen, das Zufügen von Schaden, das Ziehen und andere Ereignisse werden getrennt geprüft.

> **Belegt.** Aufzeichnungen zeigen, wie ausgespielte Aktionen ihre Anweisungen ausführen. Die getrennte Prüfung jedes Ereignisses ist gefolgert.　[H63](../en/TESL_Solo_2023.html) · [E08](https://www.youtube.com/watch?v=2SIWvQpLsJA)

**302.2** Das Ausspielen einer Aktion und das Ausführen ihres Effekts können verschiedene Fähigkeiten auslösen. Siehe 602–604.

> **Belegt.** Offizielle Notizen trennen das Ausspielen einer Karte von den Ereignissen, die ihr Effekt bewirkt, und geben ihnen verschiedene Auslöser.　[A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364)

### 303. Gegenstände · Gegenstand

**303.1** Wird ein Gegenstand normal ausgespielt, so wählt der Spieler eine geeignete Kreatur und rüstet sie mit diesem Gegenstand aus.

> **Belegt.** Das Glossar des Clients sagt, dass eine Kreatur mit einem Gegenstand ausgerüstet wird, wenn der Gegenstand ausgespielt wird. Dass der Spieler die Kreatur wählt, ist allen Quellen gemeinsam, wird dort aber nicht gesagt.　[N22](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [U16](https://en.uesp.net/wiki/Legends:Expertise) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**303.2** Der Träger erhält die genannten Änderungen der Eigenschaften, Schlüsselwörter und Fähigkeiten. Der Gegenstand belegt keinen eigenen Platz in der Reihe.

> **Belegt.** Das Glossar des Clients sagt, dass der Träger die Wertboni und Schlüsselwörter erhält. Dass er auch andere Fähigkeiten erhält und dass ein Gegenstand keinen Reihenplatz belegt, ist gefolgert.　[N22](TESL_client_strings.txt) · [E514](https://web.archive.org/web/20201109032933id_/https://bethesda.net/community/topic/137621/game-update-68-patch-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [CC12](TESL_client_code.txt)

**303.2a** Sagt der Text eines Gegenstands, dass der Träger den Schaden zufügt, so ist die Quelle dieses Schadens die Kreatur. Siehe 603.2.

> **Abgeleitet.** Offizielle Notizen zum Zustand des Trägers und eine Fehlerbehebung zum Schaden durch Gegenstände deuten in diese Richtung, geben die Regel aber nicht an.　[E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

**303.3** Zum Ausspielen eines Gegenstands in eine leere Reihe mit Mobilisieren siehe 805.2.

> **Abgeleitet.** Ein redaktioneller Querverweis; das Glossar des Clients nennt Mobilisieren nur unter den Schlüsselwörtern von Gegenständen.　[E34](TESL_client_strings.txt) · [PZS17](https://www.elderscrollsportal.de/almanach/Legends%3AMobilisieren_f%C3%BCr_den_Krieg)

### 304. Unterstützungen · Unterstützung

**304.1** Eine ausgespielte Unterstützung belegt einen der vier Unterstützungsplätze ihres kontrollierenden Spielers. Sie verwendet keinen Platz in einer der Reihen.

> **Belegt.** Die offizielle Patchnotiz zu Build 60 verringert die Unterstützungsplätze von sechs auf vier.　[E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**304.1a** Sind alle vier Unterstützungsplätze belegt und wird eine neue Unterstützung ausgespielt, so wählt der Spieler eine seiner eigenen Unterstützungen als Opfer. Die neue Unterstützung belegt den frei gewordenen Platz.

> **Belegt.** Eine Aufzeichnung des Original-Clients zeigt die Wahl einer Unterstützung als Opfer und wie die neue ihren Platz einnimmt.　[H63](../en/TESL_Solo_2023.html) · [E89](https://discord.com/channels/186207370303504384/542218194434129930/544044199016661012)

> **Hinweis.** Das Fenster zur Wahl der Unterstützung, die geopfert wird, hat eine Schaltfläche Abbrechen (H63).

**304.2** Fähigkeiten mit Aktivieren werden nach Wahl des Spielers verwendet. Eine normale Fähigkeit dieser Art kann in jedem eigenen Zug des Spielers einmal verwendet werden, wenn die erforderlichen Anwendungen verfügbar sind.

> **Belegt.** Client-Texte sagen, dass Aktivieren einmal pro Zug verwendet wird. Die Teile über eigene Züge und Anwendungen sind gefolgert.　[E34](TESL_client_strings.txt) · [E35](TESL_client_strings.txt)

**304.3** Die Fähigkeit einer Unterstützung mit einer Auslösebedingung wird angewendet, wenn diese Bedingung erfüllt ist, ohne dass Aktivieren gewählt wird.

> **Abgeleitet.** Aus einer einzigen Aufzeichnung verallgemeinert, in der Namiras Ring auf seine Bedingung hin ohne Aktivieren wirkt.　[H63](../en/TESL_Solo_2023.html)

## 4. Zonen und Reihen

### 400. Zonen

**400.1** Deck, Hand, Spielfeld und Ablagestapel sind verschieden. Die Position einer Karte bestimmt, welche Effekte sich auf sie beziehen können.

> **Abgeleitet.** Redaktionelle Definition der Zonen, nur durch das Referenz-Wiki gestützt. Keine Quelle gibt dies als Regel an.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U03](https://en.uesp.net/wiki/Legends:Card_Types)

**400.2** Nennt eine Fähigkeit ausdrücklich eine Zone, so erfüllt eine Karte in einer anderen Zone diese Angabe nicht.

> **Abgeleitet.** Redaktionelle Folgerung aus den Definitionen der Zonen. Keine Quelle sagt dies.

### 401. Deck, Hand und Ablagestapel

**401.1** Ein normales Ziehen bewegt die oberste Karte des Decks auf die Hand. Sonderfälle sind in 203, 700 und 701 angegeben.

> **Abgeleitet.** Das Ziehen ist in einer Aufzeichnung zu sehen und wird in offiziellen Texten genannt. Dass die gezogene Karte die oberste ist, gibt hier keine Quelle an.　[H65](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**401.2** Ein Spieler spielt Karten normalerweise aus der Hand aus. Bringt ein Effekt eine Karte auf andere Weise auf die Hand, so wird die Bedingung “draw a card” anhand des angegebenen Vorgangs geprüft.

> **Abgeleitet.** Das Ausspielen aus der Hand ist offiziell angegeben. Der Teil über die Prüfung von “draw a card” anhand des Vorgangs ist aus Kartentexten verallgemeinert.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E508](https://web.archive.org/web/20170204034628id_/https://bethesda.net/community/topic/22977/game-update-1-61-patch-notes) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

**401.3** Der Ablagestapel enthält Karten, die durch Vernichtung, durch Abwerfen aus der Hand und durch andere angegebene Bewegungen dorthin gelangt sind. Zu Verbannen und Verzehren siehe 705.

> **Abgeleitet.** Die Bewegungen durch Vernichtung und Abwerfen stützen sich auf das Referenz-Wiki. Nur der Fall der vollen Hand wird im Client-Code, zusammen mit einer Spielermeldung, abgelesen.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [CC11](TESL_client_code.txt) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

### 402. Das Spielfeld und die Reihen

**402.1** In einer normalen Partie ist die linke Reihe die Feld-Reihe und die rechte Reihe die Schatten-Reihe. Jeder Spieler hat in jeder Reihe seine eigene Seite.

> **Belegt.** Offizielle Texte und eine Aufzeichnung: Die Schatten-Reihe ist die rechte, die andere normale Reihe ist die Feld-Reihe.　[E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E35](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**402.1a** Die Feld-Reihe hat keine Sonderregeln. Besondere Reihen werden in den Modi aus 100.2 verwendet; der Client beschreibt jede von ihnen im Tooltip der Reihe.

> **Belegt.** Der Client-Text sagt, dass die Feld-Reihe keine Sonderregeln hat, und gibt die Texte der besonderen Reihen an.　[E35](TESL_client_strings.txt) · [E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle)

**402.2** Eine Seite einer Reihe fasst vier Kreaturen. Für einen Spieler ist eine Reihe voll, wenn alle vier Plätze auf seiner Seite belegt sind.

> **Belegt.** Offizieller Artikel: bis zu vier Kreaturen pro Reihe. Aufzeichnungen zeigen eine volle Reihe mit der neuen Kreatur auf dem vierten Platz.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.2a** Wird verlangt, dass beide normalen Reihen gefüllt sind, so werden in jeder die vier Plätze geprüft. Die Kreaturen des Gegners werden nicht gezählt.

> **Abgeleitet.** Folgt aus der Grenze von vier Plätzen. Der Fall beider Reihen ist nur durch das Referenz-Wiki gestützt.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**402.3** Spielt ein Spieler eine Kreatur in eine volle Reihe aus, so darf er eine seiner Kreaturen in dieser Reihe opfern, um einen Platz frei zu machen.

> **Belegt.** Aufzeichnungen des Original-Clients zeigen das Opferfenster, wenn eine Karte in eine volle Reihe ausgespielt wird.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.3a** Bei einer Beschwörung durch einen Effekt wird das Recht aus 402.3, eine Kreatur zu opfern, nicht automatisch gewährt. Siehe 605.4.

> **Abgeleitet.** Keine Quelle sagt dies für Beschwörungen durch Effekte im Allgemeinen. Es ist aus Korrekturen einzelner Karten gezogen.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

**402.3b** Die Wahl des Opfers nach 402.3 kann vor der Bestätigung abgebrochen werden: Die Karte kehrt auf die Hand zurück, und es wird keine Magicka ausgegeben. Nach dem Opfer belegt die neue Kreatur den letzten Platz in der Reihe, und die anderen rücken nach.

> **Belegt.** Aufzeichnungen zeigen, dass beim Abbrechen die Karte zurückkehrt, ohne dass Magicka ausgegeben wird, und dass die neue Kreatur auf dem letzten Platz steht.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.4** Beim Betreten der Schatten-Reihe erhält eine Kreatur ohne Wächter normalerweise Deckung bis zum Beginn des nächsten Zugs ihres kontrollierenden Spielers. Zur Wahl des Ziels eines Angriffs siehe 503.3.

> **Belegt.** Reihentext des Clients, offizielle Artikel, eine Aufzeichnung und Client-Code. Ein Beta-Artikel schließt auch Sturmangriff aus (E503).　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E503](https://web.archive.org/web/20160604174928id_/https://legends.bethesda.net/articles/duck-and-cover-lane-strategies?locale=en&)

> **Hinweis.** Eine Kreatur ohne Deckung, die aus der Schatten-Reihe gestohlen wird, erhält keine Deckung (E454).

**402.4a** Ein Verwandeln an Ort und Stelle zählt für den Erhalt von Deckung nicht als erneutes Betreten der Schatten-Reihe.

> **Belegt.** Die Entwickler erklären in Patch 2.3, dass Kreaturen, die in der Schatten-Reihe verwandelt werden, nicht mehr erneut Deckung erhalten.　[E470](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2407631646372555052) · [E127](https://www.youtube.com/watch?v=JmSmgePYhis&t=432s) · [E285](https://discord.com/channels/186207370303504384/186207370303504384/491780994521890816) · [E410](https://discord.com/channels/186207370303504384/186207370303504384/210470196048166912)

**402.4b** Bewegt sich die Karte Gildentreue Silberzunge am Ende des Zugs in die Schatten-Reihe, so wird die dabei erhaltene Deckung zu Beginn des Zugs des neuen kontrollierenden Spielers entfernt.

> **Abgeleitet.** Die Patchnotiz sagt nur, dass Gildentreue Silberzunge Deckung erhält. Wann sie endet, ist aus der allgemeinen Regel zur Deckung abgeleitet.　[Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**402.5** Bewegt sich eine Kreatur, so wird sie aus der Reihe genommen, in der sie steht, und in die andere Reihe gesetzt. Kann sie dort nicht platziert werden, weil diese Seite der Reihe voll ist, so bleibt sie, wo sie ist, und dies zählt nicht als Bewegen.

> **Belegt.** Das Client-Glossar gibt den ersten Satz an. Der zweite ist eine Verallgemeinerung der Notiz der Entwickler zu Patch 1.69 über eine Karte; ein Spieler sagt dasselbe über Apex-Jäger.　[N19](TESL_client_strings.txt) · [E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E223](https://discord.com/channels/186207370303504384/186207370303504384/1113366415441940541)

**402.5a** Eine Kreatur, die ein Stehlen nach 404.3 in die andere Reihe des stehlenden Spielers setzt, gilt als bewegt.

> **Belegt.** Die Notiz der Entwickler zu Patch 1.68 sagt dies. Eine spätere Zeile über Euraxia Tharn sagt nicht, ob ihr Stehlen als Bewegen zählt (A-208).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

### 403. Karten im Spiel

**403.1** Um die Karten eines Spielers im Spiel zu prüfen, werden seine Kreaturen im Spiel, die Gegenstände an ihnen und seine Unterstützungen gezählt, sofern der Effekt keine engere Menge verlangt.

> **Abgeleitet.** Verallgemeinert aus dem Referenz-Wiki und der Schilderung eines Spielers zu Vereinige die Häuser.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**403.2** Ein Gegenstand an einer Kreatur kann ein Attribut für 105.2b bereitstellen, obwohl er für 402.2 nicht als weitere Kreatur zählt.

> **Abgeleitet.** Stützt sich auf die Schilderung eines Spielers, dass ein ausgerüsteter Gegenstand das fünfte Attribut lieferte.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh)

### 404. Wechsel der Kontrolle und Stehlen

**404.1** Wird eine Kreatur im Spiel gestohlen, so wechselt ihr kontrollierender Spieler. Ist ein Platz frei, so bleibt sie in derselben Reihe.

> **Belegt.** Das Client-Glossar sagt, dass eine gestohlene Karte auf deine Seite derselben Reihe wechselt; ein Support-Artikel stimmt damit überein. Zu einer vollen Reihe siehe 404.3.　[N19](TESL_client_strings.txt) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [U19](https://en.uesp.net/wiki/Legends:Steal) · [E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

**404.1a** Eine gestohlene Kreatur, die auf die Hand zurückkehrt, gelangt auf die Hand des Spielers, der sie derzeit kontrolliert. Eine gestohlene Kreatur, die vernichtet wird, gelangt in den Ablagestapel dieses Spielers.

> **Belegt.** Der Client-Code gibt die Karte an den Spieler zurück, der sie derzeit kontrolliert; ein Artikel und Spieler sagen dasselbe. Das Client-Glossar sagt, dass eine gestohlene Karte in deinen Ablagestapel gelangt, wenn sie vernichtet wird.　[CC10](TESL_client_code.txt) · [N19](TESL_client_strings.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/) · [E63](https://discord.com/channels/186207370303504384/233312983734943744/571774004222885889) · [E559](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2415540140456756825)

**404.2** Wird eine Karte aus dem Deck gestohlen, so wird sie auf die Hand des stehlenden Spielers bewegt. Das Ausspielen einer solchen Karte ist ein eigenes Ereignis.

> **Belegt.** Das Client-Glossar sagt, dass eine aus dem Deck gestohlene Karte auf die Hand gelangt. Der zweite Satz ist redaktionell.　[N19](TESL_client_strings.txt) · [U19](https://en.uesp.net/wiki/Legends:Steal)

**404.3** Ist deine Seite dieser Reihe voll, so bewegt sich die gestohlene Kreatur in deine andere Reihe. Ist auch diese Reihe voll, so bewirkt das Stehlen nichts, und die Kreatur bleibt bei dem Spieler, der sie kontrolliert. Das Verfahren aus 402.3 für eine volle Reihe beim normalen Ausspielen gilt nicht für das Stehlen.

> **Belegt.** Die Notiz der Entwickler zu Patch 1.68 sagt dies für eine volle Reihe; der Fall, dass beide Reihen voll sind, stützt sich auf den Client-Code und Spieler (E523). Im Code wird die andere Reihe Karte für Karte festgelegt. Vor 1.68 blieb die Kreatur (N01, E364).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [CC01](TESL_client_code.txt) · [E523](https://discord.com/channels/186207370303504384/186207370303504384/655767166901026816) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

> **Hinweis.** Die Entwickler schreiben, dass seit Patch 1.68 eine Kreatur, die in eine volle Reihe gestohlen wird, in deine andere Reihe wechselt (E450); in 2.2.1 korrigierten sie das Stehlen aus vollen Reihen für Miraak, Dragonborn, Verhaftung, Mecinars Wille und Chodalas Verrat (X01).

## 5. Zug und Kampf

### 500. Beginn des Zugs

**500.1** Zu Beginn des Zugs werden die Wiederherstellung der Magicka nach 106.2, das normale Ziehen nach 401.1 und die zutreffenden Fähigkeiten zu Beginn des Zugs angewendet.

> **Belegt.** Offizielle Patchnotizen nennen das Ziehen im Zug und die Effekte zu Beginn des Zugs. Der Teil über die Wiederherstellung der Magicka ist hier abgeleitet.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [H65](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**500.2** Schwertschmiedemeister verstärkt einen Gegenstand vor dem normalen Ziehen. Das normale Ziehen geht den Fähigkeiten zu Beginn des Zugs voraus, die der Hand Karten hinzufügen.

> **Belegt.** Durch die Patchnotizen zu 2.7 und 2.2.1 angegeben. Für den Client 2.0 vor 2.2.1 widerspricht dem die Meldung eines Spielers: E26.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

**500.3** Regenerieren wirkt zu Beginn des Zugs des kontrollierenden Spielers der Kreatur. Siehe 704.3.

> **Belegt.** Das Client-Glossar sagt dies.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

> **Hinweis.** Die Liste in 500.1 legt nicht für alle Paare von Ereignissen eine vollständige Reihenfolge fest. So wird zum Beispiel die Reihenfolge von Regenerieren und Schwertschmiedemeister zueinander durch diese Regel nicht festgelegt.

### 501. Handlungen des aktiven Spielers

**501.1** In seinem Zug darf ein Spieler in selbst gewählter Reihenfolge Karten ausspielen, angreifen, verfügbare Fähigkeiten mit Aktivieren nutzen und den Magicka-Ring verwenden.

> **Abgeleitet.** Die freie Reihenfolge der Handlungen wird hier durch keinen offiziellen Text angegeben. Sie stützt sich auf das Referenz-Wiki und allgemeine Beobachtung.　[U02](https://en.uesp.net/wiki/Legends:Getting_Started) · [E35](TESL_client_strings.txt) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

**501.1a** Ein Spieler darf zwischen zwei Angriffen eine Karte ausspielen. Eine gesonderte Erklärung aller Angreifer ist nicht erforderlich.

> **Abgeleitet.** Keine Quelle hier gibt eine zwischen zwei Angriffen ausgespielte Karte als Regel an oder zeigt sie.　[U04](https://en.uesp.net/wiki/Legends:Creatures)

**501.2** Eine während des Zugs des Gegners gewährte Gelegenheit erstreckt sich nur auf die vorgesehene Handlung. Siehe 703.

> **Abgeleitet.** Redaktionelle Zusammenfassung der Gelegenheit durch Prophezeiung. Keine Quelle gibt die Grenze allgemein an.　[U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**501.3** Ein Spieler darf seinen Zug beenden, auch wenn ihm noch Angriffe, Karten oder Magicka zur Verfügung stehen.

> **Abgeleitet.** Keine Quelle hier sagt es direkt. Es ist eine redaktionelle Aussage über das gewöhnliche Spiel.

### 502. Ende des Zugs und Expertise

**502.1** Am Ende des Zugs prüft Expertise, ob der Spieler während dieses Zugs mindestens eine Karte vom Typ Aktion, Gegenstand oder Unterstützung ausgespielt hat.

> **Belegt.** Offizielles Entwicklertagebuch: Expertise wirkt am Ende deines Zugs, wenn du eine Aktion, einen Gegenstand oder eine Unterstützung ausgespielt hast.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2** Jede zutreffende Fähigkeit mit Expertise wird für dieses Ende des Zugs einmal abgehandelt, unabhängig davon, wie oft passend ausgespielt wurde.

> **Abgeleitet.** Der offizielle Wortlaut sagt nicht, wie oft. Die einmalige Abhandlung wird aus der Form der Bedingung abgelesen.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2a** Das Ausrüsten, ohne einen Gegenstand auszuspielen, erfüllt die Bedingung nicht. Bei Mobilisieren wird das Ausspielen des Gegenstands gezählt.

> **Abgeleitet.** Das Ausrüsten durch einen Effekt stützt sich auf das Referenz-Wiki. Der Teil über Mobilisieren hat keine direkte Quelle.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower)

**502.3** Sind die Expertise der Karte Gildentreue Silberzunge und die der Karte Gildentreue Kavallerie oder Gildentreue Blutgierige gleichzeitig anwendbar, so findet zuerst der Tausch durch die Karte Gildentreue Silberzunge statt. Danach wird die geänderte Kontrolle berücksichtigt.

> **Belegt.** Der offizielle Patch 2.12 setzt Gildentreue Silberzunge vor Gildentreue Kavallerie und Gildentreue Blutgierige.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 503. Angriff und Wahl des Ziels

**503.1** Eine Kreatur mit positiver Macht kann normalerweise in jedem Zug ihres kontrollierenden Spielers einmal angreifen, beginnend mit dessen erstem Zug nach der Beschwörung.

> **Belegt.** Die Ablehnungsmeldungen des Clients decken fehlende Macht, eine neu ausgespielte Kreatur und einen verbrauchten Angriff ab.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E516](https://web.archive.org/web/20181119032538id_/https://legends.bethesda.net/en/article/tk87e42hmScco4s0aEucw/the-elder-scrolls-legends-2-3-patch-notes)

**503.1a** Sturmangriff hebt die Einschränkung auf, im Zug der Beschwörung anzugreifen. Die Einschränkungen beim Ziel und bei der Anzahl der Angriffe bleiben bestehen.

> **Belegt.** Eine Aufzeichnung zeigt eine Kreatur mit Sturmangriff, die in dem Zug angreift, in dem sie ausgespielt wird. Der Teil über andere Grenzen ist abgeleitet.　[E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.1b** Fesseln verbietet das Angreifen für die Dauer der Fesselung. Siehe 704.4.

> **Belegt.** Client-Meldung: Gefesselte Kreaturen können nicht angreifen.　[E35](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle)

**503.2** Ein zulässiges Ziel eines normalen Angriffs ist der Gegner oder eine verfügbare gegnerische Kreatur in der Reihe des Angreifers.

> **Belegt.** Ablehnungsmeldungen des Clients und ein offizieller Artikel: keine Angriffe über die Reihenbarriere hinweg.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.3** Eine Kreatur mit Deckung kann nicht als Ziel eines Angriffs gewählt werden. Deckung schützt für sich allein nicht davor, von einer Aktion oder einer Fähigkeit gewählt zu werden.

> **Belegt.** Client-Meldung und offizielle Artikel: Deckung verhindert Angriffe, aber keine Zauber oder Fähigkeiten.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.3a** Eine Kreatur mit Wächter kann keine Deckung erhalten.

> **Belegt.** Das Client-Glossar sagt dies, und im Client-Code wird einer Kreatur mit Wächter keine Deckung hinzugefügt. Patch 1.70.1 korrigierte eine Karte, die einem Wächter Deckung gab.　[N23](TESL_client_strings.txt) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E373](https://discord.com/channels/186207370303504384/186207370303504384/321207316084948992)

> **Hinweis.** Ein Deck-Artikel auf der Website des Spiels und ein Spieler sagen, dass Wächter, der einer Kreatur mit Deckung gegeben wird, sie angreifbar macht (E465, E373). Eine Aufzeichnung davon wurde nicht gefunden.

**503.3b** Greift eine Kreatur mit Deckung an, so verliert sie die Deckung.

> **Belegt.** Das Client-Glossar sagt dies. In einer Aufzeichnung greift eine Kreatur mit einer Markierung an, die wie Deckung aussieht, und die Markierung ist nach dem Angriff verschwunden.　[N23](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**503.4** Befindet sich in der Reihe des Angreifers ein verfügbarer gegnerischer Wächter, so muss das Ziel des Angriffs einer dieser Wächter sein.

> **Belegt.** Client-Meldung “Guards must be attacked” und ein Beta-Leitfaden, der Wächter an die Reihe bindet.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E465](https://web.archive.org/web/20161213000319id_/https://legends.bethesda.net/articles/wisdom-of-ancients-halls-of-the-dwemer?locale=en) · [E95](https://www.youtube.com/watch?v=4Us9MLKkdxI&t=249s)

> **Beispiel.** Ein Wächter in der Feld-Reihe hindert eine Kreatur in der Schatten-Reihe nicht daran, den Gegner anzugreifen.

> **Hinweis.** Seit Patch 71 kann Serpentine Stalker Wächter nicht mehr umgehen, um in der anderen Reihe anzugreifen (E515).

**503.5** Der Client lehnt einen unzulässigen Angriff ab und nennt den Grund. Seine Meldungen decken 503.1–503.4 und die folgenden Fälle ab.

> **Belegt.** Die Ablehnungsmeldungen stehen in der Lokalisierungsdatei des Clients.　[E35](TESL_client_strings.txt)

**503.5a** Eine Kreatur kann eine gegnerische Kreatur in der anderen Reihe nicht angreifen: “You can’t attack across a lane barrier.” Siehe 503.2.

> **Belegt.** Client-Meldung wortwörtlich zitiert, durch einen offiziellen Artikel bestätigt.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.5b** Eine Kreatur, die ihren Angriff für den Zug verbraucht hat, kann nicht erneut angreifen: “This creature can’t attack again.” Siehe 503.1. Ein Effekt kann einen zusätzlichen Angriff gewähren.

> **Belegt.** Client-Meldung. Dass ein Effekt einen zusätzlichen Angriff gewähren kann, ist aus einem offiziellen Eintrag zu Meister der Diebe und Flinker Schlag abgeleitet.　[E35](TESL_client_strings.txt) · [H14](https://en.uesp.net/wiki/Legends:Patch/1.64)

**503.5c** Einige Kreaturen können den Gegner nicht angreifen, und einige können nicht angegriffen werden: “This creature can’t attack your opponent.”, “This creature can’t be attacked.”

> **Belegt.** Client-Meldungen geben beide Einschränkungen an. Welche Karten sie verursachen, ist nicht untersucht.　[E35](TESL_client_strings.txt)

**503.5d** Seit Version 2.6 kann eine Kreatur oder ein Spieler, der gegen Schaden immun ist, nicht angegriffen werden: “That is immune to damage.” Siehe A-415.

> **Belegt.** Patchnotiz zu 2.6 und die Client-Meldung.　[E55](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E35](TESL_client_strings.txt)

### 504. Kampfschaden und Kampf

**504.1** Wird ein Spieler angegriffen, so fügt die angreifende Kreatur diesem Spieler Schaden in Höhe ihrer Macht zu.

> **Belegt.** Das Client-Glossar definiert Macht als den im Kampf zugefügten Schaden; Aufzeichnungen zeigen, wie die Gesundheit des Spielers bei Angriffen sinkt.　[N22](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [U04](https://en.uesp.net/wiki/Legends:Creatures)

**504.2** Wird eine Kreatur angegriffen, so fügen die am Kampf Beteiligten einander gleichzeitig Schaden in Höhe ihrer Macht zu. Der Schaden jeder Quelle wird unter Berücksichtigung ihrer Fähigkeiten und des Schutzes des Empfängers verarbeitet.

> **Abgeleitet.** Der Gegenschaden stützt sich auf das Referenz-Wiki und die Schilderung eines Spielers. Die Gleichzeitigkeit wird von keiner Quelle angegeben.　[U04](https://en.uesp.net/wiki/Legends:Creatures) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E202](https://discord.com/channels/186207370303504384/186207370303504384/858874721898856469)

**504.3** Schreibt ein Effekt einen Kampf vor, so tauschen die angegebenen Kreaturen Kampfschaden aus. Ein solcher Kampf verbraucht für sich allein nicht den normalen Angriff und gewährt keinen zusätzlichen Angriff.

> **Belegt.** Eine Aufzeichnung zeigt einen Kampf, in dem beide Kreaturen Schaden zufügen. Der Teil darüber, dass der normale Angriff nicht verbraucht wird, ist abgeleitet.　[E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E425](https://discord.com/channels/915948762638221362/915948762638221366/1191381321260470354) · [J08](https://tesl-decks.com/en/cards/squish-the-wimpy-pe)

**504.3a** Eine Fähigkeit mit einer Angriffsbedingung setzt einen Angriff voraus. Bei einer Fähigkeit mit der Bedingung, Schaden zuzufügen, wird auch passender Schaden aus einem Kampf gezählt.

> **Abgeleitet.** Im Client-Code hängen Erschlagen und ähnliche Bedingungen vom Schaden ab und nicht von einem Angriff. Keine Quelle spricht direkt von Bedingungen eines Kampfs.　[CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

**504.4** Tödlicher Kampfschaden kann eine Kreatur vor der nächsten Verstärkung vernichten. Ob der Spieler Gesundheit erhält und ob die Kreatur überlebt, wird getrennt geprüft.

> **Belegt.** Patch 2.2.1: Unsterblicher Drache erleidet den tödlichen Kampfschaden vor der Verstärkung. Der Teil über getrennte Prüfungen ist redaktionell.　[B11](https://legends-decks.com/archives/30659) · [Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Beispiel.** Bei einem tödlichen Gegenschlag rettet das nachfolgende +5/+5 die Karte Unsterblicher Drache nicht. In der Reihe Kloster rettet das nachfolgende +1/+1 ebenso wenig eine Kreatur mit Entzug.

## 6. Ausspielen, Fähigkeiten und Effekte

### 600. Ausspielen · Play

**600.1** Ein Spieler, der eine Karte ausspielt, muss die Erlaubnis dazu haben, die erforderlichen zulässigen Entscheidungen treffen und die geltenden Kosten bezahlen, sofern das Ausspielen nicht kostenlos ist.

> **Abgeleitet.** Allgemeine Formulierung, gezogen aus einer offiziellen Kartennotiz und der Erinnerung von Spielern. Keine Quelle gibt die ganze Regel an.　[E520](https://web.archive.org/web/20190804205338id_/https://legends.bethesda.net/en/article/1wn8v5BiABbER7ObqOLy7v/the-elder-scrolls-legends-2-12-patch-notes) · [E297](https://discord.com/channels/186207370303504384/186207370303504384/505742493015605259)

> **Hinweis.** Seit 2.12 können Winter’s Grasp und Winter’s Touch nicht ausgespielt werden, wenn alle gegnerischen Kreaturen bereits gefesselt sind (E520).

**600.2** Die Erlaubnis, eine Karte kostenlos auszuspielen, befreit von den normalen Kosten. Das Ausspielen selbst ist dennoch ein Ereignis des Ausspielens.

> **Belegt.** Der Publisher zählt das Ausspielen aus der Prophezeiungszone als Ausspielen, und Patchnotizen behandeln ein Ausspielen mit Kosten 0 als Ausspielen. Die Befreiung von den Kosten ist die Bedeutung des kostenlosen Ausspielens.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**600.3** Das Ergebnis des Ausspielens wird durch den Karten-Typ nach 301–304 bestimmt. Zusätzliche Ereignisse, die durch die Karte verursacht werden, zählen getrennt.

> **Abgeleitet.** Redaktioneller Querverweis, der die Begriffe festlegt. Keine Quelle gibt ihn an.

**600.4** Eine Karte, die aus dem Deck, aus dem Ablagestapel oder von außerhalb des Spiels beschworen wird, gilt für Fähigkeiten, die sich auf das Ausspielen einer Karte beziehen, nicht als ausgespielt. Das Ausspielen aus der Hand und das sofortige Ausspielen einer nach 703.1 aus einer Rune gezogenen Karte zählen für solche Fähigkeiten. Siehe 601.1. Zum erneuten Ausspielen durch Verraten siehe 803.1a.

> **Belegt.** Die Notiz des Publishers zu Patch 71 sagt, dass nur Karten, die aus der Hand oder der Prophezeiungszone ausgespielt werden, als ausgespielt zählen.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

### 601. Beschwören und Ausrüsten

**601.1** Das Beschwören einer Kreatur bringt sie ins Spiel. Das normale Ausspielen einer Kreatur schließt eine Beschwörung ein. Eine Beschwörung durch einen Effekt, der kein Ausspielen der Karte angibt, erzeugt für diese Kreatur kein Ereignis des Ausspielens.

> **Belegt.** Der Publisher sagt, dass Kreaturen, die aus dem Deck, dem Ablagestapel oder von außerhalb des Spiels beschworen wurden, nicht ausgespielt wurden. Der Teil über eine Beschwörung aus der Hand durch einen Effekt ist abgeleitet.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**601.2** Eine Fähigkeit mit Beschwörung wird abgehandelt, wenn die Kreatur mit dieser Fähigkeit beschworen wird. Ein Effekt kann gesondert vorschreiben, dass die Beschwörung einer Kreatur, die sich bereits im Spiel befindet, ausgeführt wird.

> **Belegt.** Das Client-Glossar sagt, dass Beschwörung ausgelöst wird, wenn die Karte ausgespielt wird, und dass eine durch Ersetzen beschworene Kreatur sie ebenfalls auslöst. Ein Kartentext und eine offizielle Patchnotiz zeigen, dass die Beschwörung von Kreaturen, die bereits im Spiel sind, erneut ausgeführt wird.　[N21](TESL_client_strings.txt) · [N19](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Hinweis.** Thief of Dreams, gegen eine leere gegnerische Hand ausgespielt, kommt ins Spiel und seine Kosten werden bezahlt, aber seine Beschwörung bewirkt nichts (E236).

> **Hinweis.** Seit 1.62 kann die Wahl einer Beschwörung bei jeder Kreatur außer Ravenous Crocodile abgebrochen werden (E509).

**601.2a** Das erneute Ausführen einer Beschwörung bewirkt für sich allein weder ein neues Ins-Spiel-Kommen der Kreatur noch ein neues Ausspielen. Verwandelt die erneut ausgeführte Beschwörung die Kreatur, so gilt für die neue Kreatur 706.3.

> **Abgeleitet.** Aus dem Wortlaut von Ulfrics Aufstand abgelesen. Keine Quelle oder Beobachtung sagt, dass es kein neues Ins-Spiel-Kommen oder Ausspielen gibt.　[Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Hinweis.** Seit 2.10 kann Back-Alley Footpad keine Kreatur als Ziel wählen, die bereits Deckung hat (E163).

> **Beispiel.** Ulfrics Aufstand löst die Beschwörung verbündeter Kreaturen aus. Beschwört eine solche Beschwörung eine weitere Kreatur, so ist dies für Fähigkeiten, die darauf achten, eine eigene Beschwörung.

**601.3** Das Ausrüsten befestigt einen Gegenstand am Träger. Ein Ereignis des Ausspielens entsteht für einen Gegenstand nur, wenn er ausgespielt wird.

> **Abgeleitet.** Stützt sich hauptsächlich auf das Referenz-Wiki, das das Ausspielen eines Gegenstands vom Ausrüsten durch einen Effekt trennt.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Hinweis.** Telekinesis, das einen Gegenstand auf eine Kreatur bewegt, wiederholt nicht die Beschwörung eines Gegenstands, den sie bereits trägt (E132).

### 602. Bedingung und Abhandlung einer Fähigkeit

**602.1** Die Bedingung einer Fähigkeit bestimmt das Ereignis, auf das sie reagiert. Bei der Prüfung einer Bedingung sind das Ausspielen einer Karte, das Zufügen von Schaden, die Vernichtung und das Verlassen des Spiels verschiedene Ereignisse.

> **Abgeleitet.** Redaktionelle Begriffsbestimmung. Offizielle Korrekturen einzelner Karten veranschaulichen nur, dass sich die Ereignisse unterscheiden.　[E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E451](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

> **Hinweis.** Grappling Hook, auf eine Kreatur angewendet, die sich nicht bewegen kann, weil die Reihe voll ist, zählt nicht als Bewegen (E453). Durch Blackmail erhaltene Karten zählen als gezogen (E451).

**602.2** Das Auslösen bedeutet, dass die Bedingung der Reaktion erfüllt ist. Die Abhandlung bedeutet die Anwendung ihrer Anweisungen. Diese Begriffe beschreiben die Reihenfolge der Ergebnisse und setzen keine bestimmte Umsetzung einer Warteschlange voraus.

> **Abgeleitet.** Redaktionelle Definition. Die Patchnotiz zur Schatzsuche veranschaulicht nur, dass das Erfüllen einer Bedingung und die Abhandlung auseinanderfallen können.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**602.3** When bindet die Reaktion an das genannte Ereignis. Dieses Wort legt nicht eine einzige Reihenfolge für alle Karten fest. Für Bestiengestalt und Gefährten-Herold bei der Vernichtung einer Rune ist der Zeitpunkt in 703.3 festgelegt. Für das Ausspielen einer Aktion und die Vernichtung eines Schutzzaubers ist der Zeitpunkt, zu dem When abgehandelt wird, nicht durch eine allgemeine Regel festgelegt. Siehe 602.4b, 602.4c und 602.6.

> **Abgeleitet.** Redaktionelle Verallgemeinerung: Eine offizielle Notiz zeigt, dass eine When-Fähigkeit nach dem Effekt abgehandelt werden konnte. Die offenen Fälle sind als nicht festgestellt angegeben.　[A01](https://legends-decks.com/archives/30443) · [H02](https://en.uesp.net/wiki/Legends:Patch/1.66.0)

**602.4** After setzt die Abhandlung der Reaktion auf den Zeitpunkt nach dem genannten Ereignis. Die Grenzen des Ereignisses sind für einzelne Karten festgestellt. Für die Karte Gnadenlose Räuberin und für Dämmerstern-Heiler umfasst die Vernichtung einer Rune die durch Prophezeiung gewährte Reaktion. Siehe 703.4. Für Kristallturm-Handwerkerin, Artaeum-Gelehrter und Lillandril-Hexenmagierin umfasst das Ausspielen einer Aktion die Anwendung ihres Effekts. Siehe 602.4a. Für die übrigen Karten legt das Wort After allein weder eine Reihenfolge noch Anforderungen an die Quelle fest.

> **Belegt.** Offizielle Patchnotizen änderten das Wort in After oder bestätigten es, um den Zeitpunkt der Abhandlung festzulegen. Der Client-Code hat eine eigene Warteschlange für Fähigkeiten nach einer Rune. Die Grenze für andere Karten ist redaktionell.　[R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A01](https://legends-decks.com/archives/30443) · [CC08](TESL_client_code.txt)

**602.4a** Bei Kristallturm-Handwerkerin, Artaeum-Gelehrter und Lillandril-Hexenmagierin wird die Fähigkeit mit der Bedingung After you play an action abgehandelt, nachdem der Effekt der Aktion angewendet worden ist. Die Fähigkeiten der Karten Kantor von Akatosh und Gastwirtin Delphine sind als After gekennzeichnet. Die Karte Kantor von Akatosh berücksichtigt den Zustand des Spielfelds nach der Aktion. Siehe 603.3a. Die Reihenfolge für die Karte Gastwirtin Delphine beim Ausspielen eines Drachen ist nicht festgestellt.

> **Belegt.** Offizielle Notizen zu diesen Karten, und Aufzeichnungen zeigen, dass Lillandril-Hexenmagierin nach dem Effekt wirkt. Der offene Punkt zu Delphine ist als solcher angegeben.　[A01](https://legends-decks.com/archives/30443) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [A03](https://legends-decks.com/archives/31059)

> **Beispiel.** Vernichtet Eissturm eine Kristallturm-Handwerkerin mit 3 Gesundheit, so rettet die Verstärkung für die Aktion sie nicht.

**602.4b** Für eine Fähigkeit mit der Bedingung When you play ist die Reihenfolge ihres Ergebnisses und des Effekts der ausgespielten Karte nicht durch eine allgemeine Regel festgelegt.

> **Unbekannt.** Die Regel selbst sagt, dass keine allgemeine Reihenfolge festgestellt ist.　[A01](https://legends-decks.com/archives/30443) · [J07](https://tesl-decks.com/en/cards/auridon-paladin-bm)

> **Beispiel.** Vor dem Update 1.63 hatte Kristallturm-Handwerkerin die Bedingung When, und sie erhielt die Verstärkung erst nach dem Effekt der Aktion. Das Ersetzen des Wortes durch After änderte das Verhalten nicht.

**602.4c** Die Fähigkeit der Karte Markt der Schwindler wird abgehandelt, bevor der Effekt der kostenlosen Aktion angewendet wird, die sie ausgelöst hat. Hat derselbe Spieler auch Lillandril-Hexenmagierin im Spiel, so ist die Reihenfolge: Markt, der Effekt der Aktion, Hexenmagierin.

> **Belegt.** In mehreren Aufzeichnungen des Original-Clients zu sehen. Die Reihenfolge mit Lillandril-Hexenmagierin ist nur vor 2.11 zu sehen.　[E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E29](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30](https://www.youtube.com/watch?v=s57llLpZSGk) · [E126](https://www.youtube.com/watch?v=UBHUnesIGf4&t=1041s)

> **Beispiel.** Der Gegner hat 15 Gesundheit. Der Spieler spielt ein kostenloses Debilitate aus, mit Markt der Schwindler und Lillandril-Hexenmagierin im Spiel. Der Markt lässt den Gegner bei 14, dann schwächt Debilitate die Kreaturen und zwei von ihnen sterben, dann fügt die Hexenmagierin ihre 2 Schaden zu (E28).

**602.5** Ein Wechsel des kontrollierenden Spielers durch eine Aktion gibt dem neuen kontrollierenden Spieler nicht die Reaktion von Artaeum-Gelehrter oder Lillandril-Hexenmagierin auf das Ausspielen eben dieser stehlenden Aktion.

> **Belegt.** Die Patchnotizen des Publishers zu 2.7 geben diese Korrektur für beide Karten an.　[A05](https://legends-decks.com/archives/30865) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**602.6** Eine Reaktion auf die Vernichtung eines Schutzzaubers setzt voraus, dass der Schutzzauber vernichtet wird. Das Stehlen eines Schutzzaubers durch die Fähigkeit von Ahnassi vernichtet ihn nicht und bewirkt keine solche Reaktion.

> **Belegt.** Die Patchnotiz zu 1.63 sagt, dass Ahnassi einen Schutzzauber nimmt, ohne ihn zu vernichten. Ein Spieler berichtete für die Beta von 2016 das Gegenteil (E357).　[H01](https://en.uesp.net/wiki/Legends:Patch/1.63) · [E407](https://discord.com/channels/186207370303504384/186207370303504384/214098024488501248) · [E357](https://discord.com/channels/186207370303504384/186207370303504384/231071851382571008)

**602.7** Arkanaeum-Bibliothekar erhält die Verstärkung für eine gezogene Karte auch dann, wenn diese Karte anschließend abgeworfen wird.

> **Belegt.** Patchnotiz des Publishers zu 1.70.0 in der Wiedergabe durch UESP. Sie betrifft diese eine Karte.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

### 603. Quelle, Ziel und Höhe eines Effekts

**603.1** Die Quelle einer Fähigkeit ist die Karte, zu der die Fähigkeit gehört. Das Ziel ist das für den Effekt gewählte Objekt oder der für ihn gewählte Spieler. Die Karte, die das Ereignis verursacht hat, und die Quelle der reagierenden Fähigkeit können verschieden sein.

> **Abgeleitet.** Redaktionelle Definition von Quelle und Ziel. Keine Quelle gibt sie an.

**603.2** Schreibt eine Anweisung vor, dass eine Kreatur Schaden zufügt, so gilt die angegebene Kreatur als Quelle dieses Schadens.

> **Abgeleitet.** Folgt aus schriftlichen Rätsellösungen und einem Kartentext. Keine Aufzeichnung oder Entwickleraussage gibt die allgemeine Regel an.　[H51](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [RM02](https://tesl-decks.com/en/cards/renegade-magister-sn)

> **Beispiel.** In der Lösung des Rätsels C03 wird die Karte Zwillingsfackel-Konsul mit Tödlich durch Eröffnung der Bogenschützin bewegt und fügt der Karte Bergtyrann mit 6/6 1 Schaden zu. Der Bergtyrann wird vernichtet.

> **Beispiel.** Die Karte Abtrünniger Magister fügt nach dem Schaden der Aktion ihren eigenen zusätzlichen Schaden zu. Bei der Prüfung der Quelle werden diese beiden Schadensfälle unterschieden. Siehe B-920.

**603.3** Beziehen sich verschiedene Teile eines Effekts auf einen Wert und auf den Zustand des Spielfelds, so wird der Zeitpunkt, zu dem jede Bedingung geprüft wird, getrennt festgestellt.

> **Abgeleitet.** Redaktioneller Grundsatz, gezogen aus den zwei Korrekturen zu Kantor von Akatosh.　[A03](https://legends-decks.com/archives/31059) · [A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

**603.3a** Kantor von Akatosh berücksichtigt die Kosten der Aktion beim Ausspielen. Ob ein Platz frei ist, wird zum Zeitpunkt der Beschwörung geprüft.

> **Belegt.** Offizielle Patchnotizen: Die Kosten werden beim Ausspielen festgehalten, und ein von der Aktion frei gemachter Platz ermöglicht die Beschwörung.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A03](https://legends-decks.com/archives/31059)

> **Beispiel.** Waren beide Reihen voll, hat die Aktion aber einen Platz frei gemacht und ist die Karte Kantor von Akatosh im Spiel geblieben, so verhindert die Tatsache, dass die Reihen anfangs voll waren, die Beschwörung nicht.

**603.4** Das Verlassen des Spiels durch die Quelle, der Verlust ihrer Fähigkeit und das Verschwinden des Ziels sind verschiedene Veränderungen. Eine für eine davon festgestellte Folge erstreckt sich nicht automatisch auf die anderen.

> **Abgeleitet.** Redaktionelle Vorsicht, gezogen aus zwei verschiedenen offiziellen Korrekturen. Keine Quelle gibt sie allgemein an.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes)

> **Hinweis.** Seit Patch 70.1 wird die Verstärkung für Skelette durch Bone Colossus entfernt, wenn dieser das Spiel verlässt (E400).

**603.4a** Ist eine Beschwörung mit Zielwahl bereits ausgelöst worden, so hebt das Verlassen des Spiels durch die Quelle für sich allein die von dieser Beschwörung vorgesehene Wahl nicht auf, wenn diese Wahl noch ausgeführt werden kann. Zum erneuten Auslösen siehe 601.2.

> **Belegt.** Die Patchnotiz zu 2.3 gibt an, dass eine Beschwörung mit Zielwahl wirkt, nachdem die Kreatur das Spiel verlassen hat. Aufzeichnungen stimmen damit überein.　[S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [E01](https://www.youtube.com/watch?v=vL63fiSBGEw) · [H67](https://www.youtube.com/watch?v=otTRhd6c8WI) · [V25](../en/TESL_Sun_in_Shadow.html) · [H55](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29)

> **Beispiel.** Während Ulfrics Aufstand kann Sonne-im-Schatten auf die Hand zurückkehren, bevor die bereits begonnene Suche abgeschlossen ist. Das Ausspielen der zurückgekehrten Karte würde eine neue Beschwörung erzeugen.

**603.4b** Für den Verlust einer Fähigkeit durch die Quelle mittels Verstummen während einer Reaktion auf die Vernichtung einer Rune gilt 703.4a.

> **Abgeleitet.** Redaktioneller Querverweis auf 703.4a. Der zugrunde liegende Fall steht in den offiziellen Patchnotizen zu 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC03](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

**603.4c** Durch die Schatten schleichen bewegt am Ende des Zugs keine Kreatur, die bis zu diesem Zeitpunkt das Spiel verlassen hat.

> **Belegt.** Die Patchnotiz des Publishers zu 1.68.0 korrigiert genau dies für Durch die Schatten schleichen.　[H08](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**603.5** Eine Fähigkeit kann aus aufeinanderfolgenden Teilen bestehen. Ob die Folgen des vorhergehenden Teils zwischen den Teilen ausgeführt werden, wird für jede Karte getrennt festgestellt. Siehe 603.5a.

> **Abgeleitet.** Redaktionelle Verallgemeinerung aus einzelnen Karten. Keine Quelle gibt sie an.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**603.5a** Jägermeuchler führt zwei Kämpfe als zwei Teile aus. Wird die Karte nach dem ersten Kampf vernichtet, so wird der zweite Kampf nicht ausgeführt. Eine nach dem ersten Kampf beschworene Kreatur kann zum Ziel des zweiten Kampfs werden.

> **Belegt.** Patchnotizen des Publishers: zwei Teile, Tod durch Tödlich vor dem zweiten Kampf und eine spätere Kreatur als Ziel.　[H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H18](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

**603.5b** Finger des Bergs fügt nacheinander drei Schadensinstanzen zu. Eine durch die erste Instanz vernichtete Kreatur verlässt das Spiel vor der zweiten.

> **Belegt.** In einer Aufzeichnung zu sehen: Die erste Kreatur verlässt das Spiel vor dem zweiten Blitz. Die Reihenfolge der Animation wird als Reihenfolge der Abhandlung genommen.　[H60](../en/TESL_Solo_2023.html)

**603.6** Seit Version 1.69.0 unterbricht Schatzsuche keinen Effekt, der gerade ausgeführt wird. Wird die Karte, die die Schatzsuche abschließt, im Verlauf eines Effekts gezogen, so wird die Fähigkeit abgehandelt, nachdem dieser Effekt abgeschlossen ist.

> **Belegt.** Patchnotiz des Publishers zu 1.69.0 in der Wiedergabe durch UESP, mit demselben Beispiel mit zwei Karten.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

> **Beispiel.** Ein Effekt zieht zwei Karten, und die erste schließt die Schatzsuche ab. Die Fähigkeit Schatzsuche wird abgehandelt, nachdem die zweite Karte gezogen worden ist.

### 604. Mehrere zutreffende Effekte

**604.1** Beziehen sich mehrere Fähigkeiten auf ein Ereignis, so bestimmt das Spiel die Reihenfolge, in der sie abgehandelt werden. Ein Spieler trifft nur die Entscheidungen, die ihm gegeben werden.

> **Belegt.** Offizielle Patchnotizen legen Sortierreihenfolgen fest. Eine Aufzeichnung zeigt zwei Reaktionen nacheinander. Der Client-Code hat einen Vergleich für diese Reihenfolge; seine Verwendung ist nicht zu sehen.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E100](https://www.youtube.com/watch?v=Yc5Gm9VdmtA&t=139s) · [CC08](TESL_client_code.txt)

**604.1a** Wird die Bedingung zweier Exemplare der Karte Mutter der Nacht, die ein Spieler kontrolliert, durch ein Ereignis erfüllt, so werden sie nacheinander in der Reihenfolge abgehandelt, in der sie ausgespielt wurden. Das erste führt seinen ganzen Effekt aus, einschließlich des Ziehens, bevor das zweite beginnt.

> **Belegt.** In einer Aufzeichnung von zwei Exemplaren zu sehen. Der Vergleich im Client-Code ordnet gleiche Karten ebenfalls in der Reihenfolge des Ausspielens.　[H62](../en/TESL_Solo_2023.html) · [E431](https://discord.com/channels/915948762638221362/915948762638221366/1100516406648389693) · [CC08](TESL_client_code.txt)

**604.1b** Mutter der Nacht wird ausgelöst, sobald ihre Bedingung durch den Tod einer Kreatur erfüllt ist. Sie wartet nicht auf das Ende des Zugs. Sterben mehrere Kreaturen gleichzeitig, so folgt ihr Effekt auf deren Tod.

> **Belegt.** In Aufzeichnungen zu sehen: Die Unterstützung reagiert, während die Animation des Todes noch läuft, und nach mehreren Toden auf einmal.　[H74](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75](https://www.youtube.com/watch?v=XH-IGIcR1l8) · [H62](../en/TESL_Solo_2023.html)

**604.2** Die Abhandlung einer Fähigkeit kann den Zustand ändern, den eine andere prüft. Legt eine Sonderregel ihre Reihenfolge zueinander fest, so gilt sie für das angegebene Paar. Siehe 502.3 und 605.

> **Abgeleitet.** Redaktioneller Grundsatz, der auf andere Regeln verweist. Offizielle Korrekturen einzelner Paare veranschaulichen ihn nur.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

> **Hinweis.** Mit Altar of Despair kommt die neue Kreatur ins Spiel und führt ihre Beschwörung vor dem Letzten Atemzug der geopferten Kreatur aus, nach der Animation zu urteilen (E94, E93).

**604.3** Werden mehrere Kreaturen gleichzeitig beschworen, so gilt für die Fähigkeit der Karte Flammenspeerdrache eine davon als zuletzt beschworen. Die Position in der Reihe bestimmt diese Wahl für sich allein nicht.

> **Belegt.** Die offiziellen Patchnotizen zu 2.13 sagen, dass der Drache bei einer Gruppenbeschwörung eine letzte Kreatur auswählt. Der Teil über die Position in der Reihe ist abgeleitet.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

> **Hinweis.** Mit Raise Dead kommen beide Kreaturen ins Spiel, bevor die Beschwörung der ersten ausgeführt wird (E131).

**604.4** Für eine Fähigkeit, die auf ein Ereignis der eigenen Karte reagiert, gelten die Bedingungen dieser Fähigkeit.

> **Abgeleitet.** Redaktioneller Grundsatz. Offizielle Korrekturen und eine Rätsellösung zeigen, dass sich die Karten unterscheiden.　[J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H53](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29)

> **Beispiel.** Nach der Lösung des Rätsels D07 wird die Fähigkeit der Karte Oberste Atromantin, die auf die Beschwörung einer anderen Kreatur reagiert, auch für die Kreaturen namens Flammenatronach ausgelöst, die durch ihre eigene Beschwörung beschworen werden. Die Schlussfolgerung wurde durch Berechnung aus der schriftlichen Lösung gewonnen.

**604.4a** Markt der Schwindler reagiert nicht auf das eigene kostenlose Ausspielen.

> **Belegt.** Die offizielle Patchnotiz zu 1.62 gibt dies für auf 0 gesenkte Kosten an.　[E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**604.4b** Ein kostenlos ausgespielter Segen von Blattwasser holt sich als Reaktion auf die Heilung, die die Karte Markt der Schwindler für dieses Ausspielen gewährt, nicht selbst zurück. Ein anderes Exemplar im Ablagestapel kann zurückkehren.

> **Belegt.** Die Patchnotizen des Publishers zu 1.65.1 korrigieren das Zurückholen der eigenen Karte. Der Teil über ein anderes Exemplar ist abgeleitet.　[J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H05](https://en.uesp.net/wiki/Legends:Patch/1.65.1)

### 605. Reihenfolge bei einer Beschwörung

**605.1** Löwengarde-Stratege gewährt Schutzzauber, bevor die Beschwörung der Karte Gefallener Drache abgehandelt wird.

> **Belegt.** Die offizielle Patchnotiz zu 2.12 gibt diese Reihenfolge an.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**605.2** Ost-Kaiserliche Handwerkerin prüft die Gesundheit der Karte Tapferer Verbündeter unter Berücksichtigung der Verstärkung, die die Karte Tapferer Verbündeter durch die eigene Fähigkeit erhält.

> **Belegt.** Die offizielle Patchnotiz zu 2.14 gibt an, dass Tapferer Verbündeter die bedingte Verstärkung erhält.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

**605.2a** Hoch-Hrothgar wendet seinen Effekt nach den Fähigkeiten von Uhrwerkdrache und Thane von Rift an.

> **Belegt.** Die Patchnotiz zu 2.7 legt diese Reihenfolge für die zwei Kreaturen fest.　[S05](https://legends-decks.com/archives/30865) · [H50](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**605.2b** Ost-Kaiserliche Handwerkerin gibt der Karte Ärgersucher +1/+1 und Wächter vor dem Kampf, der durch die Beschwörung eben dieser Karte Ärgersucher geführt wird.

> **Belegt.** In einer Aufzeichnung zu sehen und von zwei schriftlichen Rätsellösungen verlangt. Die Vorhersage eines Spielers widerspricht (E319).　[H69](https://www.youtube.com/watch?v=k8si48VnEbk) · [H54](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [E319](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154)

> **Hinweis.** Andere Karten können vor der Beschwörung der ins Spiel kommenden Kreatur reagieren: Berserker of the Pale verstärkt Mulaamnir vor seinem Kampf (E98), Unterstützungen heilen vor Blackreach Rebuilder (E99).

**605.3** Diener-Mechanoide, Nixhund-Mechanoid und Kagouti-Mechanoid berücksichtigen eine bei ihrer Beschwörung erschaffene neutrale Karte.

> **Belegt.** Die offizielle Patchnotiz zu 2.15 legt dies für die drei Mechanoiden fest.　[S02](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [S01](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/)

> **Hinweis.** Seit 2.3 werden bei Effekten, die bei der Beschwörung Macht oder Gesundheit prüfen, zuerst andere Verstärkungen angewendet (E471).

**605.4** Ist nicht genug Platz vorhanden, so werden die Art der Beschwörung und die Einschränkungen des sie erzeugenden Effekts berücksichtigt.

> **Abgeleitet.** Redaktionelle Verallgemeinerung: Offizielle Korrekturen zeigen, dass sich verschiedene Karten bei vollen Reihen unterschiedlich verhalten.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E469](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3167611029753566696) · [E457](https://web.archive.org/web/20180621161705id_/https://legends.bethesda.net/en/article/2CqOPfim24IaU2QqCEaOkc/game-update-72-patch-notes-may-2-2018)

> **Hinweis.** Raise Dead setzt beide Kreaturen in die einzige Reihe mit Platz; Conscription wirft keine Karten mehr ab, die es nicht platzieren kann (E469). Genius Pathmage in einer vollen Reihe beschwört in die andere (E457).

**605.4a** Ist die Reihe der Karte Beschwörungs-Gelehrter voll, so kann ihr Frostatronach in der anderen Reihe erscheinen.

> **Belegt.** Die offizielle Patchnotiz zu 2.2.1 gibt dies für Beschwörungs-Gelehrter an.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**605.4b** Sind beide Reihen voll, so wird Hist-Hain zu Beginn des Zugs nicht für eine Beschwörung geopfert, die nicht stattfinden kann.

> **Belegt.** Offizielle Patchnotiz zu 2.2.1: Hist-Hain wird nicht wirkungslos geopfert, wenn beide Reihen voll sind.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E507](https://web.archive.org/web/20171228123236id_/https://legends.bethesda.net/articles/letter-from-the-devs-jan-2017)

**605.5** Die Beschwörung der Karte Pakt-Eidgebundener wird abgehandelt, nachdem die Karte vollständig ins Spiel gebracht worden ist.

> **Belegt.** Patchnotiz des Publishers zu 2.10 in der Wiedergabe durch UESP. Sie betrifft diese eine Karte.　[H11](https://en.uesp.net/wiki/Legends:Patch/2.10)

**605.6** Irrlichtmutter erschafft Exemplare der ausgespielten Kreatur, bevor die Beschwörung dieser Kreatur nach einem Ziel fragt. Danach werden die Beschwörungs-Fähigkeiten des Originals und der Exemplare in der Reihenfolge ihres Erscheinens abgehandelt.

> **Belegt.** In einer Aufzeichnung zu sehen: Die Exemplare erscheinen vor der Eingabeaufforderung zum Ziel. Die Reihenfolge der Beschwörungen danach ist abgeleitet.　[H59](../en/TESL_Solo_2023.html) · [E269](https://discord.com/channels/186207370303504384/186207370303504384/447912624341123085)

**605.6a** Seit Version 1.59.2 kopiert Irrlichtmutter sich selbst nicht, auch wenn ihre Kosten 2 betragen.

> **Belegt.** Patchnotiz des Publishers zu 1.59.2 in der Wiedergabe durch UESP. Sie spricht von der Karte selbst, nicht von einer anderen Irrlichtmutter.　[H76](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E378](https://discord.com/channels/186207370303504384/186207370303504384/214873850750566400)

**605.6b** Irrlichtmutter kopiert auch eine Kreatur, die im Zug des Gegners durch Prophezeiung ausgespielt wird.

> **Belegt.** In einer Aufzeichnung des Clients vor 2.0 zu sehen. Eine Aufzeichnung des letzten Clients wird nicht angeführt.　[E10](https://www.youtube.com/watch?v=K37fjiH11HE)

## 7. Spielhandlungen und Zustände

### 700. Ziehen und Handlimit

**700.1** Beim normalen Ziehen nimmt der Spieler die oberste Karte seines Decks. Ist das Deck leer, gilt 701.

> **Abgeleitet.** Redaktionelle Definition: Keine Quelle sagt, dass die oberste Karte genommen wird. Der Beleg zum leeren Deck stimmt mit dem Client-Code und einem Artikel mit Tipps überein.　[CC02](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2** Das normale Handlimit beträgt zehn Karten. Ist die Hand bereits voll, fügt ihr normales Ziehen keine weitere Karte hinzu.

> **Belegt.** Das Client-Glossar gibt das Limit von zehn Karten an; der Client-Code bestätigt, dass eine in eine volle Hand gezogene Karte nicht dort bleibt.　[H58](../en/TESL_Solo_2023.html) · [CC11](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2a** Eine Karte, die ein Effekt aus dem Deck zieht, während die Hand voll ist, gelangt nicht auf die Hand. Der Client zeigt “Deine Hand ist voll” an, und die Karte wird verbrannt.

> **Belegt.** Aufzeichnungen zeigen die Meldung und die verbrannte Karte; ein Support-Artikel und der Client-Code stimmen überein und nennen den Ablagestapel.　[CC11](TESL_client_code.txt) · [N04](https://web.archive.org/web/20200921181835id_/https://help.bethesda.net/app/answers/detail/a_id/38161/~/why-did-the-card-i-drew-disappear-and-not-go-into-my-hand-in-the-elder-scrolls%3A) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E07](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [H65](../en/TESL_Solo_2023.html) · [E238](https://discord.com/channels/186207370303504384/186207370303504384/529887476106657812)

> **Hinweis.** Eine bei voller Hand verbrannte Karte gelangt in den Ablagestapel (N04, CC11).

**700.3** Dieses Limit verlangt nicht, die Hand unmittelbar nach dem Teilen einer Doppelkarte auf zehn Karten zu verringern. Siehe 203.

> **Abgeleitet.** Stützt sich auf Meldungen von Spielern über Hände mit mehr als zehn Karten nach einem Teilen und auf einen vom Wiki wiedergegebenen Tipp des Clients. Keine Aufzeichnung zeigt ein Teilen.　[F03](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**700.3a** Laut dem Glossar des Clients kann eine nicht ausgespielte Karte mit Prophezeiung die Hand auf mehr als zehn vergrößern.

> **Belegt.** Das eigene Glossar des Clients und ein Support-Artikel sagen dies. Für die Beta widerspricht dem die Erinnerung eines Spielers: E356.　[H58](../en/TESL_Solo_2023.html) · [N03](https://web.archive.org/web/20200921180502id_/https://help.bethesda.net/app/answers/detail/a_id/35431/~/why-was-my-opponent-able-to-have-more-than-10-cards-in-their-hand-in-the-elder) · [E377](https://discord.com/channels/186207370303504384/186207370303504384/215536857679790080) · [E69](https://discord.com/channels/186207370303504384/233312983734943744/432841884269019139) · [E356](https://discord.com/channels/186207370303504384/186207370303504384/218459687580860416)

> **Hinweis.** Aufzeichnungen zeigen Hände weit über zehn; Karten, die Mecinar auf die Hand legt, scheinen, nach Schlussfolgerung, nicht an das Limit gebunden zu sein (H65).

**700.4** Ist die Hand voll, bleibt ein Segen von Blattwasser, der bei Heilung zurückkehren soll, im Ablagestapel. Die Karte Bergen bringt nicht mehr Exemplare zurück, als freie Plätze vorhanden sind.

> **Belegt.** Die offizielle Notiz zu 2.10 und eine Ankündigung eines Hotfixes sagen, dass diese zwei Effekte einer vollen Hand keine Karten hinzufügen.　[L06](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L03](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04](https://legends-decks.com/archives/31218)

### 701. Leeres Deck · Keine Karten mehr

**701.1** Muss ein Spieler eine Karte aus einem leeren Deck ziehen und hat er eine intakte Rune, wird eine intakte Rune vernichtet.

> **Belegt.** In Aufzeichnungen des Original-Clients zu sehen und in seinem Code gelesen; eine offizielle Notiz stimmt damit überein.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**701.1a** Für die Vernichtung einer Rune nach 701.1 wird nicht erneut gezogen. Die übrigen Runen werden durch denselben Versuch nicht automatisch vernichtet.

> **Belegt.** Die offizielle Notiz zu 2.6 gibt an, dass nicht erneut gezogen wird; der Client-Code und Aufzeichnungen stimmen überein, dass pro Versuch eine Rune vernichtet wird.　[CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe)

**701.1b** Eine volle Hand hebt 701.1 und 701.2 nicht auf.

> **Belegt.** Aufzeichnungen zeigen, dass Keine Karten mehr mit zehn Karten in der Hand abgehandelt wird.　[E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [E02](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [CC02](TESL_client_code.txt) · [E16](https://steamcommunity.com/app/364470/discussions/0/3109141414219557899/)

> **Hinweis.** Keine Karten mehr senkt außerdem die Gesundheit auf die Schwelle der vernichteten Rune (48 auf 20, wenn noch vier Runen vorhanden sind); ist keine Rune mehr vorhanden, sinkt die Gesundheit auf 0 (E528, CC02).

**701.1c** 701.1 und 701.2 gelten für jedes Ziehen, für das das Deck keine Karte hat, einmal für jedes solche Ziehen, gleich ob es das normale Ziehen oder der Effekt einer Karte ist. Für Lockpick ist das seit Version 1.66.0 so; für Diebesgilden-Rekrut, Fate Weaver und Nahkriin seit Version 1.69.0.

> **Belegt.** Der Client-Code wendet die Regel einmal für jedes fehlende Ziehen an, gleich wodurch es verursacht wurde; offizielle Patchnotizen reparieren einzelne Karten, die ziehen, in derselben Weise. Bei einer Ziehaktion kann die Regel abgeschaltet sein; ob irgendeine Karte das tut, ist nicht bekannt.　[CC02](TESL_client_code.txt) · [E50](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [E49](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [E455](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861751) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553)

**701.2** Gab es schon vor dem Ziehversuch keine intakten Runen, gilt 104.3b, vorbehaltlich 104.4.

> **Belegt.** Im Client-Code gelesen und in Aufzeichnungen gesehen, in denen die Gesundheit auf 0 sinkt, sobald keine Rune mehr vorhanden ist.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

> **Beispiel.** Ein Spieler hat eine Rune und keine Karten im Deck. Der erste Ziehversuch vernichtet die Rune. Erst der nächste Versuch, ohne Rune, erfüllt die Bedingung von 104.3b.

### 702. Runen

**702.1** Die anfänglichen Runenschwellen liegen bei 25, 20, 15, 10 und 5 Gesundheit. Sinkt die Gesundheit auf eine Schwelle oder darunter, wird die zugehörige intakte Rune vernichtet.

> **Belegt.** Aufzeichnungen zeigen, dass Runen bei diesen Schwellen vernichtet werden; ein Support-Artikel und das Wiki stimmen überein.　[H63](../en/TESL_Solo_2023.html) · [E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2** Jede intakte Rune, deren Schwelle überschritten wird, zählt einmal. Spätere Heilung stellt vernichtete Runen nicht wieder her.

> **Belegt.** Eine Aufzeichnung zeigt, dass nach einer Heilung das erneute Überschreiten derselben Schwelle keine Karte zieht.　[H64](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2a** Eine Rune, die wiederhergestellt wird, während die Gesundheit ihres Besitzers bereits unter der Schwelle dieser Rune liegt, bleibt intakt, bis dieser Spieler das nächste Mal Gesundheit verliert.

> **Belegt.** In einer Aufzeichnung gesehen: Eine bei negativer Gesundheit wiederhergestellte Rune bleibt bis zum nächsten Verlust von Gesundheit.　[H79](https://www.youtube.com/watch?v=fBi3BqqJ3_4)

**702.2b** Seit Version 2.10 gilt: Erleidet ein Spieler tödlichen Schaden und wird er durch Heilung davor gerettet, werden die durch diesen Schaden überschrittenen Runen vernichtet, und der Spieler zieht die Karten für sie.

> **Belegt.** In der offiziellen Patchnotiz 2.10 angegeben. Es gibt keine Aufzeichnung des Clients.　[H95](https://en.uesp.net/wiki/Legends:Patch/2.10)

> **Beispiel.** Ein Spieler hat 26 Gesundheit. Nach 7 Schaden bleiben 19. Sind beide Runen bei 25 und 20 intakt, werden beide vernichtet.

**702.3** Für jede vernichtete Rune zieht ihr Besitzer normalerweise eine Karte. Die Ausnahme für Keine Karten mehr steht in 701.1a.

> **Belegt.** Aufzeichnungen zeigen, dass für eine vernichtete Rune eine Karte gezogen wird; die Ausnahme für Keine Karten mehr steht im Client-Code und in einer offiziellen Patchnotiz.　[E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**702.4** Verlangt eine Fähigkeit nur, dass eine Rune vernichtet wird, zählt auch die Vernichtung durch Schaden aus einer besonderen Reihe. Ist eine verbündete Kreatur angegeben, muss diese Kreatur selbst die Rune vernichten.

> **Belegt.** Die offizielle Patchnotiz 2.12 gibt den Teil über besondere Reihen an. Der Teil über eine angegebene verbündete Kreatur ist gefolgert.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**702.5** Verlangt ein Effekt, dass eine Rune eines Spielers vernichtet wird, und hat dieser Spieler keine intakten Runen, wird die Gesundheit dieses Spielers auf null verringert, und es gilt 104.3a, vorbehaltlich 104.4 und der Karte Das mechanische Herz. Für das Ziehen aus einem leeren Deck gilt 701.2.

> **Abgeleitet.** Ein offizieller Beitrag zu Lyris Titanborn und die Antwort eines Entwicklers zu The Ultimate Heist sagen, dass ein solcher Spieler verliert. Dass die Gesundheit auf null verringert wird, und der Teil über die Karte Das mechanische Herz beruhen auf dem Referenz-Wiki und auf Spielern.　[E187](https://discord.com/channels/186207370303504384/186207370303504384/636242643348750366) · [E169](https://discord.com/channels/186207370303504384/360856235676925952/563462855685308489) · [H23](https://en.uesp.net/wiki/Legends:Runes) · [E14](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E15](https://en.uesp.net/wiki/Legends:The_Ultimate_Heist) · [E68](https://discord.com/channels/186207370303504384/233312983734943744/699606508043894885)

> **Beispiel.** Der Gegner hat 40 Gesundheit und keine intakten Runen. The Ultimate Heist verringert die Gesundheit des Gegners auf null und stiehlt trotzdem eine Karte.

### 703. Runenreaktion · Prophezeiung

**703.1** Zieht ein Spieler wegen der Vernichtung einer Rune eine Karte mit Prophezeiung, darf er sie sofort kostenlos ausspielen. Tut er das nicht, bleibt die Karte normalerweise auf der Hand.

> **Belegt.** Aufzeichnungen zeigen das sofortige Ausspielen; ein Support-Artikel sagt, dass es nichts kostet; das Glossar zeigt eine nicht ausgespielte Karte auf der Hand.　[E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [H58](../en/TESL_Solo_2023.html) · [E472](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3316234163929076582) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.1a** Der Client hat für die ausstehende Entscheidung die Eingabeaufforderung “REACTION”. Die Entscheidung ist zeitlich begrenzt. Siehe 107.2.

> **Belegt.** Die Eingabeaufforderung steht in der Textdatei des Clients und der Timer in Patchnotizen. Die Verbindung der Eingabeaufforderung mit Prophezeiung ist aus dem internen Namen der Zeichenkette abgelesen.　[E33](TESL_client_strings.txt) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64)

**703.1b** Eine Karte, die für eine Rune gezogen und über Prophezeiung ausgespielt wird, gilt als gezogen. Eine Fähigkeit, die auf eine Karte angewendet wird, wenn diese gezogen wird, gilt als auf diese Karte angewendet.

> **Abgeleitet.** Eine Verallgemeinerung aus drei offiziellen Korrekturen einzelner Karten; keine Quelle gibt die allgemeine Regel an.　[E51](https://en.uesp.net/wiki/Legends:Patch/2.3) · [H39](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40](https://en.uesp.net/wiki/Legends:Patch/2.11)

**703.1c** Seit Version 2.6.1 verhindert Seducer Darkfire auch, dass eine Karte mit den gewählten Kosten über Prophezeiung ausgespielt wird.

> **Belegt.** In der offiziellen Patchnotiz 2.6.1 angegeben. Es gibt keine Aufzeichnung des Clients.　[E52](https://en.uesp.net/wiki/Legends:Patch/2.6.1)

**703.2** Das sofortige Ausspielen ist auch im Zug des Gegners erlaubt. Die zwingenden Bedingungen für die Wahl eines Ziels und eines Platzes gelten weiterhin. Normales Ziehen einer Karte mit Prophezeiung gibt diese Erlaubnis nicht.

> **Belegt.** Aufzeichnungen zeigen eine Prophezeiung, die im Zug des anderen Spielers ausgespielt wird. Die Teile über Ziele, Plätze und das normale Ziehen sind gefolgert.　[E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.3** Wird eine gegnerische Rune vernichtet, verändert eine zutreffende Bestiengestalt die Kreatur vor der Reaktion über Prophezeiung. Die Karte Gefährten-Herold gibt verbündeten Werwölfen vor dieser Reaktion +1/+1.

> **Abgeleitet.** Die Reihenfolge bei Bestiengestalt ist aus ihrer Formulierung mit When und aus Berichten von Spielern gefolgert. Der Teil über die Karte Gefährten-Herold ist in der offiziellen Patchnotiz 1.66.1 angegeben.　[R01](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [E341](https://discord.com/channels/186207370303504384/186207370303504384/330024306329255936) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

**703.4** Der zusätzliche Schaden durch Gnadenlose Räuberin und die Heilung durch Dämmerstern-Heiler für diese Rune werden ausgeführt, nachdem Gelegenheit zum Ausspielen der Prophezeiung gegeben wurde und die gewählte Reaktion abgeschlossen ist.

> **Belegt.** Offizielle Patchnotizen stellten beide Fähigkeiten wegen einer Reaktion über Prophezeiung auf After um; Aufzeichnungen zeigen, dass die Kette wartet.　[R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E105](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s)

**703.4a** Wird der Quelle während einer solchen Reaktion durch Verstummen die betreffende Fähigkeit genommen, wird die Fähigkeit für diese Rune nicht ausgeführt.

> **Belegt.** In der offiziellen Patchnotiz 2.10 angegeben.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

> **Beispiel.** Ein Spieler reagiert auf die Vernichtung einer Rune und wendet Verstummen auf die Karte Gnadenlose Räuberin an. Der Schaden, der die Rune bereits vernichtet hat, bleibt bestehen. Dafür gibt es keinen zusätzlichen Schadenspunkt durch Gnadenlose Räuberin.

> **Hinweis.** Regel 703.4a ist für Verstummen festgestellt. Der Ausgang, wenn die Quelle während einer Runenreaktion vernichtet wird, auf die Hand zurückkehrt oder den kontrollierenden Spieler wechselt, ist nicht durch eine Entwickleraussage festgelegt. Siehe B-929.

### 704. Verwundung, Heilung und Einschränkungen

**704.1** Eine Kreatur kann durch Schaden oder einen negativen Gesundheitsmodifikator Verwundet werden. Verlässt sie das Spiel, wird Verwundet entfernt.

> **Belegt.** Das Glossar des Clients definiert Verwundet so; eine offizielle Patchnotiz sagt, dass das Verlassen des Spiels den Status entfernt.　[N20](TESL_client_strings.txt) · [E34](TESL_client_strings.txt) · [E473](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2462808914513937186) · [E474](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2480825216207337357) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

> **Hinweis.** Seit 2.7 entfernen spätere Verstärkungen den durch einen Gesundheitsabzug verursachten Status Verwundet nicht (E474).

**704.2** Heilen entfernt Schaden im Rahmen der aktuellen maximalen Gesundheit der Kreatur. Ein Abzug auf die Werte bleibt bestehen.

> **Belegt.** Das Glossar des Clients sagt, dass eine geheilte Kreatur ihre volle Gesundheit zurückerhält. Dass ein Abzug auf die Werte bleibt, beruht auf dem Referenz-Wiki.　[N20](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal)

**704.3** Regenerieren stellt die Gesundheit zu Beginn des Zugs des kontrollierenden Spielers wieder her. Ein aktiver Abzug durch einen Fluch bleibt bestehen.

> **Belegt.** Das Glossar des Clients sagt das. Dass ein Fluch bleibt, beruht auf dem Referenz-Wiki.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**704.4** Ein normales Fesseln nimmt der Kreatur ihre nächste Gelegenheit, in ihrem eigenen Zug anzugreifen. Es endet am Ende eines Zugs, in dem die Kreatur seinetwegen einen Angriff ausgelassen hat. Ein dauerhaftes Fesseln wird nicht entfernt, wenn die normale Dauer abläuft.

> **Belegt.** Das Glossar des Clients gibt das normale Fesseln und sein Ende an. Ein anhaltendes dauerhaftes Fesseln ist in einer Aufzeichnung zu sehen.　[N20](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle) · [E334](https://discord.com/channels/186207370303504384/186207370303504384/378935721030975489) · [E119](https://www.youtube.com/watch?v=mgCSbcc1UC8&t=115s) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes)

> **Hinweis.** Dres Renegade entfernt das dauerhafte Fesseln von Vigilant Ancestor nur, solange Dres Renegade im Spiel ist; es kehrt zurück, wenn Dres Renegade das Spiel verlässt (E518).

**704.5** Verstummen entfernt Fähigkeiten, Gegenstände, Wertemodifikatoren, Deckung und Fesseln. Schaden heilt es nicht; zu einem verlorenen Gesundheitsbonus siehe 704.5c.

> **Belegt.** Das Glossar des Clients nennt Gegenstände, Wertemodifikatoren, Fähigkeiten, Schlüsselwörter und Deckung; der Client-Code stimmt damit überein. Fesseln beruht auf dem Referenz-Wiki; dass der Schaden bleibt, auf dem Code (CC06). Im Code bleiben als dauerhaft gespeicherte Änderungen von Kosten, Macht und Gesundheit bestehen; welche Karten sie bewirken, ist nicht bekannt.　[N20](TESL_client_strings.txt) · [CC12](TESL_client_code.txt) · [CC06](TESL_client_code.txt) · [N06](https://web.archive.org/web/20200921180330id_/https://help.bethesda.net/app/answers/detail/a_id/35443/~/why-did-one-of-my-creatures-lose-both-its-abilities-and-keywords-when-it-was) · [U08](https://en.uesp.net/wiki/Legends:Silence) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [E380](https://discord.com/channels/186207370303504384/186207370303504384/214501310970593281)

> **Hinweis.** Zwei offizielle Korrekturen zeigen, dass eine verstummte Kreatur weiterhin spätere Verstärkungen erhalten und gestohlene Schlüsselwörter zurückerlangen kann (E477, E448).

**704.5a** Werden Schlüsselwörter verliehen und wird gleichzeitig Verstummen angewendet, werden zuerst die Schlüsselwörter verliehen, danach wird Verstummen angewendet.

> **Belegt.** In der offiziellen Patchnotiz 1.69 angegeben.　[E452](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [T02](https://legends-decks.com/archives/30854)

**704.5b** Solange der kontrollierende Spieler von Umaril eine nicht verstummte Hüterin des Flüsterns im Spiel hat, kehrt Umaril the Unfeathered ohne Verstummen zurück und kann erneut zurückkehren. Ist diese Hüterin des Flüsterns verstummt, kommt Umaril ins Spiel und wird dann verstummt.

> **Belegt.** Eine Aufzeichnung des Original-Clients zeigt beide Fälle. Das Quellenregister vermerkt in K04 ein gegenteiliges Ergebnis.　[V26](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K04](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/)

**704.5c** Geht ein Bonus auf die maximale Gesundheit verloren, durch Verstummen oder auf andere Weise, wird die aktuelle Gesundheit nur dann auf das neue Maximum verringert, wenn sie darüber liegt. Andernfalls ändert sich die aktuelle Gesundheit nicht.

> **Belegt.** Client-Code von 2.5.2 und 2.17.0; Beispiele von Spielern von 2017 bis 2024 ergeben dieselben Resultate. Es gibt keine Aufzeichnung.　[CC06](TESL_client_code.txt) · [E64](https://discord.com/channels/186207370303504384/233312983734943744/584643112022835201) · [E170](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [E249](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E314](https://discord.com/channels/186207370303504384/186207370303504384/336844994818080768)

> **Beispiel.** Eine 1/1 Kreatur wurde auf 3/3 verstärkt und hat 2 Schaden erlitten, sodass 1 Gesundheit übrig ist. Nach Verstummen ist sie eine 1/1 Kreatur bei voller Gesundheit. Hätte sie keinen Schaden erlitten, wäre sie ebenfalls eine 1/1 Kreatur.

### 705. Vernichtung, Opfer und Verbannen

**705.1** Eine vernichtete Kreatur kommt normalerweise auf den Ablagestapel. Letzter Atemzug wird ausgelöst, wenn eine Kreatur mit dieser Fähigkeit vernichtet wird.

> **Belegt.** Das Glossar des Clients sagt, dass Letzter Atemzug ausgelöst wird, wenn die Karte vernichtet wird; Screenshots und offizielle Patchnotizen zeigen gestorbene Karten im Ablagestapel.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E477](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2451574645855155847)

**705.2** Bei Opfer vernichtet der Spieler seine eigene Karte. Wird eine Kreatur mit Letzter Atemzug auf diese Weise vernichtet, gilt 705.1.

> **Belegt.** Das Glossar des Clients definiert Opfer als das Vernichten der eigenen Karte und Letzter Atemzug als bei Vernichtung ausgelöst. Aufzeichnungen zeigen das Opfern.　[N19](TESL_client_strings.txt) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [H64](../en/TESL_Solo_2023.html) · [H63](../en/TESL_Solo_2023.html)

**705.3** Verbannen entfernt eine Karte aus dem Spiel. Verbannen allein erfüllt keine Bedingung, die eine Vernichtung verlangt.

> **Belegt.** Das Glossar des Clients sagt, dass eine verbannte Karte aus dem Spiel entfernt wird. Dass dies keine Vernichtung ist, ist gefolgert.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E198](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [U18](https://en.uesp.net/wiki/Legends:Consume)

> **Hinweis.** Verbannen zählt trotzdem als Verlassen des Spiels: Umaril erscheint, von Cast Into Time getroffen, mit Verstummen in der anderen Reihe. Die Einzelbilder zeigen den Text der Karte nicht (E125).

> **Hinweis.** Nach Angaben von Spielern und nach Screenshots hebt Verbannen durch Erschlagen den Letzten Atemzug nicht auf: Die Kreatur stirbt, Letzter Atemzug wird ausgelöst, danach verlässt die Karte den Ablagestapel (E414).

**705.4** Bei Verzehren wird die gewählte Karte aus dem eigenen Ablagestapel des Spielers entfernt. Es gibt keine zweite Vernichtung.

> **Belegt.** Das Glossar des Clients sagt das. Dass es keine zweite Vernichtung gibt, ist gefolgert.　[N19](TESL_client_strings.txt) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

**705.4a** Die Wahl einer Karte für Verzehren kann abgebrochen werden. Die Kreatur, deren Beschwörung Verzehren angeboten hat, bleibt im Spiel, die ausgegebene Magicka wird nicht erstattet, und Verzehren wird nicht ausgeführt.

> **Belegt.** In Aufzeichnungen gesehen: Das Fenster für Verzehren wird mit Abbrechen geschlossen, und nichts wird verzehrt. Der Klick selbst ist nicht zu sehen.　[H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s) · [E123](https://www.youtube.com/watch?v=AE6eFBwU1-E&t=149s)

### 706. Verändern, Ersetzung und Kopieren

**706.1** Bei Verändern bleiben erlittener Schaden, Gegenstände und Modifikatoren erhalten. Bestiengestalt ist eine Art von Verändern.

> **Belegt.** Patch 1.63 sagt, dass Verändern Schaden, Gegenstände und Modifikationen erhält; das Glossar des Clients sagt, dass Bestiengestalt die Kreatur verändert.　[E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [N21](TESL_client_strings.txt) · [U11](https://en.uesp.net/wiki/Legends:Change) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

> **Hinweis.** Whiterun Protector erhält weiterhin Wächter, wenn seine Bestiengestalt unter Verhaftung ausgelöst wird (E166).

> **Hinweis.** Nach einem Einzelbild und Angaben von Spielern macht Underforge, auf Aela the Huntress angewendet, sie zum Werwolf, gibt aber keinen Bonus der Bestiengestalt (E429).

> **Hinweis.** Eine Karte, die ihre Gestalt wechselt, nachdem sie ein Werwolf geworden ist, behält den Kreatur-Typ Werwolf (E512).

**706.2** Ein Exemplar einer Karte hat keine der Werteänderungen oder hinzugefügten Schlüsselwörter des Originals. Seine übrigen Eigenschaften und etwaige Ausnahmen bestimmt der kopierende Effekt. Für das Beschwören nach Namen gilt 200.2.

> **Belegt.** Das Glossar des Clients gibt den ersten Satz an. Der zweite ist aus einzelnen Karten abgeleitet.　[N19](TESL_client_strings.txt) · [Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [X06](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes)

> **Hinweis.** Dunkle Wiedergeburt kopiert keine anhaltende Immunität dauerhaft, und kopierte individuelle Mechanoiden behalten ihren Text (E515).

**706.3** Bei Verwandeln wird die frühere Kreatur durch eine neue ohne die früheren Gegenstände und Modifikatoren ersetzt. Hat die neue Kreatur Beschwörung, wird diese Fähigkeit ausgeführt.

> **Belegt.** Das Glossar des Clients und Patch 1.63 beschreiben Verwandeln als Ersetzung durch eine neue Kreatur, die ihre Beschwörung ausführt. Dem widerspricht die Erinnerung eines Spielers: E149.　[H58](../en/TESL_Solo_2023.html) · [E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E149](https://discord.com/channels/186207370303504384/186207622909788161/814557671247708191)

> **Hinweis.** Eine Kreatur, die in eine Kreatur mit einer statischen Fähigkeit verwandelt wird, etwa Hist Speaker oder Covenant Marauder, erhält diese Fähigkeit (E514).

**706.3a** Zu Deckung bei Verwandeln in der Schatten-Reihe siehe 402.4a.

> **Abgeleitet.** Ein Querverweis auf 402.4a; er besagt nichts Eigenes.

### 707. Karten suchen und erschaffen

**707.1** Bei der Suche in einem Deck kann nur eine Karte gefunden werden, die sich im angegebenen Deck befindet und die Suchbedingungen erfüllt. Beim Erschaffen einer Karte muss diese nicht im Deck sein.

> **Abgeleitet.** Eine redaktionelle Definition von Suchen und Erschaffen. Der Client-Text zu erschaffenen Karten passt zum zweiten Satz; keine Quelle gibt die ganze Regel an.　[Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [E34](TESL_client_strings.txt)

**707.2** Für die entsprechende Typprüfung genügt es, vom Typ Atronach zu sein. Die Menge der möglichen Ergebnisse der Zufallserzeugung wird für den erschaffenden Effekt gesondert bestimmt.

> **Abgeleitet.** Aus einigen Karten und Patchzeilen über den Typ Atronach abgeleitet. Keine Quelle gibt an, was die einzelnen Zufallsmengen enthalten.　[Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y12](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11](https://tesl-decks.com/en/cards/alfiq-conjurer-vD) · [Y01](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

> **Beispiel.** Die Karte Hochfels-Beschwörerin erschafft eine Karte auf der Hand. Die Karte Beschwörungslehrer prüft eine Beschwörung. Der Typ Atronach garantiert nicht, dass eine Karte über Hochfels-Beschwörerin erhalten werden kann.

**707.3** Gibt es keine passende Karte, gilt das Ergebnis, das der Effekt für diesen Fall angibt.

> **Abgeleitet.** Eine redaktionelle Verallgemeinerung: Jeder Effekt nennt sein eigenes Ergebnis, wenn nichts passt. Keine Quelle gibt dies als Regel an.　[Y13](https://legends-decks.com/archives/30402)

**707.3a** Gibt es für die Karte Kantor von Akatosh keine passende Kreatur, kann ein besonderer 0/1 Süßkringel mit Kosten 1 erscheinen. Damit sind die ursprünglichen Kosten der Aktion nicht festgestellt.

> **Abgeleitet.** Beruht auf dem Referenz-Wiki und auf Berichten von Spielern. Kein offizieller Text und keine Aufzeichnung zeigt den Ersatzfall für die Karte Kantor von Akatosh.　[Y13](https://legends-decks.com/archives/30402) · [Y14](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y15](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y37](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**707.3b** Gibt es keine passende neutrale Kreatur, beschwört die Karte Teilesammler die Karte Uralter Riese, wobei die Anzahl der Auslösungen von Dieb berücksichtigt wird. In der Reihe Wahnsinn verwandelt sich eine Kreatur mit Kosten 12 nach Dieb in die Karte Uralter Riese mit Kosten 13.

> **Abgeleitet.** Die Patchnotiz 2.14 gibt an, dass eine Kreatur mit Kosten 12 in der Reihe Wahnsinn zu einem Exemplar der Karte Uralter Riese mit Kosten 13 wird. Der Ersatzfall der Karte Teilesammler selbst ist nicht zitiert.　[Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

## 8. Schlüsselwörter und Mechaniken

### 800. Schutzzauber, Tödlich und Durchbrechen

**800.1** Schutzzauber verhindert die erste Schadensinstanz, die die Kreatur erleiden würde, und verschwindet. Spätere Schadensinstanzen werden gesondert geprüft.

> **Belegt.** Das Glossar des Clients definiert Schutzzauber so, und der Client-Code stimmt damit überein.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt)

> **Hinweis.** Auch ein Spieler kann Schutzzauber haben, zum Beispiel durch Tel Vos Magister (E458).

**800.2** Tödlich vernichtet eine Kreatur, der eine Quelle mit Tödlich Schaden zugefügt hat. Wird der gesamte Schaden verhindert, vernichtet Tödlich das Ziel nicht.

> **Belegt.** Das Glossar des Clients definiert Tödlich. Dass vollständig verhinderter Schaden nicht vernichtet, folgt aus seiner Formulierung über Kreaturen, denen Schaden zugefügt wurde.　[H58](../en/TESL_Solo_2023.html)

**800.2a** Tödlich gilt auch für den Schaden, den eine Kreatur durch ihre eigene Beschwörung zufügt.

> **Belegt.** Das Glossar des Clients sagt, dass Tödlich durch Kampf oder andere Fähigkeiten wirkt. Schaden durch Beschwörung wird nicht gesondert genannt.　[H58](../en/TESL_Solo_2023.html)

**800.3** Fügt eine angreifende Kreatur mit Durchbrechen einer Kreatur Schaden zu, wird der Überschuss über die verbleibende Gesundheit des Ziels dem Spieler zugefügt, der das Ziel kontrolliert.

> **Belegt.** Die Definition des Publishers in Patch 1.64, mit der der Client-Code übereinstimmt.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt)

**800.3a** Der Gegenschlag einer verteidigenden Kreatur überträgt keinen Überschuss. Tödlich senkt die Schwelle für die Berechnung des Überschusses nicht. Hat Schutzzauber den ganzen Schlag verhindert, gibt es keinen Überschuss.

> **Belegt.** Patch 1.64 sagt, dass Durchbrechen beim Verteidigen nicht gilt; der Code stützt den Teil über Schutzzauber. Der Teil über Tödlich beruht auf dem Referenz-Wiki.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

> **Hinweis.** Eine Kreatur mit Durchbrechen, die im Zug ihres Gegners zu einem Kampf veranlasst wurde, fügte dem Gegner keinen überschüssigen Schaden zu (E137).

**800.3b** Bei einer Aktion mit Durchbrechen wird der Überschuss für jedes Ziel, das Schaden erleidet, gesondert berechnet.

> **Abgeleitet.** Nur der Client-Code zeigt, dass der Überschuss für jedes Ziel berechnet wird und nicht nur bei einem Angriff. Eine Karte, die Aktionen Durchbrechen gibt, passt dazu.　[CC09](TESL_client_code.txt) · [PC17](https://tesl-decks.com/en/cards/ancano-aA) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough) · [N21](TESL_client_strings.txt)

> **Beispiel.** Der Angreifer hat 5 Macht, Tödlich und Durchbrechen. Das Ziel hat 3 Gesundheit. Ohne andere Effekte erleidet der Gegner 2 Schaden. Ist das Ziel durch Schutzzauber geschützt, überlebt es den Schlag, und der Gegner erleidet keinen Schaden.

### 801. Entzug, Dieb und Erschlagen

**801.1** Im Zug des Spielers, der die Quelle kontrolliert, stellt Entzug diesem Spieler Gesundheit in Höhe des von der Quelle zugefügten Schadens wieder her.

> **Belegt.** Das Glossar des Clients gibt dies an; der Client-Code und zwei Screenshots stimmen damit überein.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt) · [E413](https://discord.com/channels/915948762638221362/915948762638221366/1033345578958073898)

**801.2** Dieb wird ausgelöst, wenn eine Kreatur mit Dieb dem Gegner Schaden zufügt, auch außerhalb eines Angriffs oder durch Durchbrechen. Schaden allein an einer Kreatur genügt nicht.

> **Belegt.** Das Glossar des Clients spricht von jeglichem Schaden an deinem Gegner; Patchnotizen zeigen Dieb durch Durchbrechen.　[N21](TESL_client_strings.txt) · [B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [B10](https://legends-decks.com/archives/30437) · [E423](https://discord.com/channels/915948762638221362/918993525939523624/1005221502691594281) · [E342](https://discord.com/channels/186207370303504384/186207370303504384/388101363877281792)

**801.2a** Stirbt die Karte Rudelführer, wenn Dieb durch Durchbrechen oder die Karte Skooma-Unterboss ausgelöst wird, verhindert das nicht die Beschwörung der Karte Junger Wolf.

> **Belegt.** In den Patchnotizen 2.13 des Publishers angegeben.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

**801.3** Für Erschlagen muss die Kreatur im Zug des Spielers, der sie kontrolliert, eine andere Kreatur vernichten. Diese Kreatur kann verbündet oder gegnerisch sein. Eine Vernichtung außerhalb des Kampfes zählt ebenfalls.

> **Belegt.** Die Ankündigung des Publishers und Patch 1.63 geben dies an; der Client-Code stimmt damit überein.　[E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E53](https://en.uesp.net/wiki/Legends:Patch/1.63) · [CC03](TESL_client_code.txt) · [E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903)

**801.3a** Haben zwei Kreaturen einander vernichtet, wird die Bedingung für jede gesondert geprüft, unter Berücksichtigung dessen, wessen Zug es ist. Dass die Karte Fürst der dunklen Krallen gleichzeitig mit ihrem Opfer stirbt, hebt ihr Erschlagen nicht auf.

> **Belegt.** Die Notiz zu Patch 1.65 sagt, dass das Erschlagen der Karte Fürst der dunklen Krallen ausgelöst wird, auch wenn sie gleichzeitig stirbt; der Client-Code stimmt damit überein. Dagegen sprechen für den alten Client: ein Clip mit einem verliehenen Erschlagen (E561) und Aussagen von Spielern (E359, E348).　[B10](https://legends-decks.com/archives/30437) · [CC03](TESL_client_code.txt) · [E358](https://discord.com/channels/186207370303504384/186207370303504384/227913404948545536) · [E561](https://www.twitch.tv/justalazygamer/clip/CrackySpikyDelicataOMGScoots) · [E359](https://discord.com/channels/186207370303504384/186207370303504384/285757132073205762) · [E348](https://discord.com/channels/186207370303504384/186207370303504384/336420879221260288)

**801.3b** Sich selbst zu vernichten, eine Unterstützung zu vernichten und eine Karte abzuwerfen erfüllt die Bedingung von Erschlagen nicht.

> **Belegt.** Der Publisher sagt, dass Erschlagen eine andere Kreatur verlangt. Für Unterstützungen und Abwerfen gibt es außerdem eine Zeile aus Patch 2.2, die nur als Zitat eines Spielers bekannt ist.　[E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903) · [CC03](TESL_client_code.txt) · [E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E288](https://discord.com/channels/186207370303504384/186207370303504384/495091614700666880) · [E148](https://discord.com/channels/186207370303504384/186207622909788161/494739854668595202)

> **Beispiel.** Im Rätsel N10 tötet der Träger der Karte Quecksilber-Armbrust eine andere verbündete Morag-Tong-Anwärterin. Erschlagen wird für den Träger ausgeführt. Vernichtet sich der Träger selbst, gilt 801.3b.

> **Hinweis.** Vor Patch 2.8 konnte eine Kreatur, die sich selbst vernichtete, ihr eigenes Erschlagen auslösen (E500).

### 802. Versammeln und Veteran

**802.1** Greift eine Kreatur an, gibt jedes Versammeln auf ihr einer zufälligen Kreatur auf der Hand des kontrollierenden Spielers +1/+1. Ist nur eine Kreatur auf der Hand, erhält sie alle diese Verstärkungen.

> **Belegt.** Das Glossar des Clients sagt das. Mehrere Versammeln auf einer Kreatur beruhen auf dem Referenz-Wiki.　[N21](TESL_client_strings.txt) · [U15](https://en.uesp.net/wiki/Legends:Rally) · [E300](https://discord.com/channels/186207370303504384/186207370303504384/517181198519500801)

**802.2** Veteran gibt seinen Bonus nach dem ersten Angriff, wenn die Kreatur ihn überlebt hat.

> **Belegt.** Das Glossar des Clients sagt das; eine Aufzeichnung zeigt die Markierung nach einem Angriff.　[N21](TESL_client_strings.txt) · [U14](https://en.uesp.net/wiki/Legends:Veteran) · [E136](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

**802.3** Erhält die Karte Wahnsinniger Bube ein Schlüsselwort, das sie bereits hat, erneut, bekommt sie kein weiteres +1/+1. Der Erhalt eines neuen Schlüsselworts kann sie auch außerhalb des Spiels verstärken.

> **Belegt.** Die Patchnotizen 2.7 des Publishers geben beide Teile an. Dem widerspricht die Erinnerung eines Spielers: E220.　[Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E220](https://discord.com/channels/186207370303504384/186207370303504384/1209136244618170368)

### 803. Verraten und Ränke

**803.1** Nach dem Ausspielen einer Aktion mit Verraten darf der Spieler eine eigene Kreatur opfern, um diese Aktion erneut auszuspielen. Für das wiederholte Ausspielen werden zulässige Ziele gewählt.

> **Belegt.** Die Artikel des Publishers beschreiben Verraten. Für die Wahl neuer Ziele bei der Wiederholung gibt es hier keine direkte Quelle.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [E517](https://web.archive.org/web/20181125164328id_/https://legends.bethesda.net/en/article/8wRqlkUnCgSoUMqCykmqs/the-elder-scrolls-legends-2-4-patch-notes)

> **Hinweis.** Verraten wird auch dann angeboten, wenn die Aktion selbst deine Reihen füllt (E456, E475).

**803.1a** Die Wiederholung durch Verraten ist einmal verfügbar. Das wiederholte Ausspielen zählt auch als Ausspielen einer Aktion für zutreffende Fähigkeiten, die noch im Spiel sind.

> **Belegt.** Der Publisher beschränkt die Wiederholung auf einmal. Der Teil, dass dies als Ausspielen einer Aktion zählt, beruht auf dem Wiki und auf Spielern.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E11](https://en.uesp.net/wiki/Legends:Betray) · [E73](https://discord.com/channels/186207370303504384/620315959730765846/634413261168574484) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

**803.1b** Für das wiederholte Ausspielen wird keine Magicka ausgegeben. Eine Kostenänderung, die nur für das erste Ausspielen galt, geht nicht auf die Wiederholung über; Kostenänderungen, die für alle Aktionen oder alle Karten wirken, werden berücksichtigt.

> **Abgeleitet.** Beruht allein auf dem Referenz-Wiki; es gibt keine Aufzeichnung.　[E11](https://en.uesp.net/wiki/Legends:Betray)

> **Hinweis.** Die Karte Barilzars Tüfteleien kann nicht deine letzte Kreatur verraten (E517); seit 2.6 darfst du die einzige opfern, nachdem du sie verwandelt hast, falls es eine gegnerische Kreatur gibt (Y37).

**803.2** Ränke verlangt, dass dieser Spieler im selben Zug zuvor eine andere Karte ausgespielt hat. Die bloße Beschwörung einer anderen Karte durch einen Effekt erfüllt diese Bedingung nicht.

> **Belegt.** Das Glossar des Clients sagt das. Dass eine bloße Beschwörung nicht zählt, ist aus Patch 71 und den Angaben eines Spielers abgeleitet.　[N21](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E324](https://discord.com/channels/186207370303504384/186207370303504384/432354625270841344)

> **Hinweis.** Balmora Puppeteer erhält +1/+1, auch wenn die Karte, die sie beschwört, diejenige ist, die ihre Ränke in diesem Zug aktivieren würde (E518).

### 804. Verehren, Verstärken und Schrei

**804.1** Beim Ausspielen einer Kreatur mit Verehren darf der Spieler die angegebenen zusätzlichen Kosten bezahlen. Tut er das, wird der Effekt von Verehren angewendet, und die Kreatur erhält den Status Verehrt.

> **Belegt.** Das Glossar des Clients sagt das.　[N21](TESL_client_strings.txt) · [U22](https://en.uesp.net/wiki/Legends:Exalt) · [X11](https://legends-decks.com/archives/29387) · [E154](https://discord.com/channels/186207370303504384/186207622909788161/1298299007814205452)

**804.1a** Die Karte Tempel-Patriarch löst das Verehren verbündeter Kreaturen gesondert und ohne die normale zusätzliche Bezahlung aus. Die Bedingung des Schutzes durch Vivec wird nach 104.4 geprüft.

> **Abgeleitet.** Die Kartentexte sind nur aus Kartenkatalogen bekannt. Dass keine Bezahlung nötig ist, folgt aus der Formulierung.　[PC06](https://tesl-decks.com/en/cards/temple-patriarch-qi) · [X11](https://legends-decks.com/archives/29387)

**804.2** Jedes einzelne Zufügen von Schaden beim Gegner erhöht ein zutreffendes Verstärken für diesen Zug.

> **Belegt.** Das Glossar des Clients und Patch 2.9 definieren Verstärken; eine Aufzeichnung zeigt, dass zwei getrennte Treffer zwei Stufen ergeben.　[H58](../en/TESL_Solo_2023.html) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [H62](../en/TESL_Solo_2023.html)

> **Beispiel.** Zwei Treffer mit je 20 Schaden von zwei Exemplaren der Karte Mutter der Nacht senkten die Kosten der Karte Kriegsbeute auf der Hand von 5 auf 4 und auf 3: Insgesamt sind es minus 2 für zweimaliges Zufügen von Schaden, nicht für vierzig Schadenspunkte. Beide Senkungen werden nach Beginn der zweiten Auslösung angezeigt (00:36,3 und 00:37,5). Die Zuordnung jedes Schritts zu seinem eigenen Treffer ist eine Schlussfolgerung.

**804.3** Das Ausspielen eines Schreis erhöht die Stufe der anderen Exemplare dieses Schreis. Die höchste Stufe ist Stufe drei.

> **Belegt.** Das Glossar des Clients sagt das. Dass die dritte Stufe die letzte ist, beruht auf dem Referenz-Wiki.　[N21](TESL_client_strings.txt) · [U23](https://en.uesp.net/wiki/Legends:Shouts)

### 805. Zunehmend, Abnehmend und Mobilisieren

**805.1** Im normalen Zyklus ist Zunehmend in ungeraden Zügen aktiv, Abnehmend in geraden Zügen.

> **Belegt.** In den Patchnotizen 2.11 des Publishers angegeben.　[E519](https://web.archive.org/web/20190630020505id_/https://legends.bethesda.net/en/article/c4KdbrBH2EINvGELZT0An/the-elder-scrolls-legends-2-11-patch-notes) · [U21](https://en.uesp.net/wiki/Legends:Wax_and_Wane)

**805.2** Mobilisieren erlaubt, einen Gegenstand in eine leere Reihe auszuspielen. Dann wird ein 1/1 Rekrut beschworen und mit diesem Gegenstand ausgerüstet. Der Spieler spielt den Gegenstand aus und beschwört den Rekruten.

> **Belegt.** Patch 2.9 und ein Entwicklertagebuch geben dies an.　[E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E397](https://web.archive.org/web/20201107225742/https://legends.bethesda.net/en/article/5Tg22iag2BluIwDATa0QQB/alliance-war-developer-diary-making-mobilize)

> **Hinweis.** Der Kreatur-Typ des Rekruten hängt von der Karte mit Mobilisieren ab, die ihn beschwört (E397).

### 806. Schatzsuche

**806.1** Schatzsuche zählt passende Ziehvorgänge im Zug des Spielers, der die Kreatur kontrolliert. Die Liste kann über mehrere Züge hinweg vervollständigt werden.

> **Belegt.** Das Glossar des Clients gibt dies an.　[H58](../en/TESL_Solo_2023.html)

**806.2** Die Belohnung wird einmal vergeben. Verlässt die Kreatur das Spiel, wird der gesammelte Fortschritt zurückgesetzt.

> **Belegt.** Das Glossar des Clients sagt, dass die Belohnung einmal vergeben wird; Patch 2.4 sagt, dass das Verlassen des Spiels den Fortschritt zurücksetzt.　[H58](../en/TESL_Solo_2023.html) · [Y36](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

**806.3** Vervollständigt beim Ziehen von zwei Karten in einem Vorgang bereits die erste Karte die Liste, wird die Belohnung nach dem Ziehen der zweiten Karte vergeben.

> **Belegt.** In den Patchnotizen von 1.69.0 angegeben.　[T02](https://legends-decks.com/archives/30854)

### 807. Weitere Begriffe des Clients

**807.1** Die Regeln dieses Abschnitts wiederholen die eigenen Beschreibungen des Clients für Begriffe, die keinen eigenen Abschnitt haben. Sie sind Client-Text, keine Beobachtungen des Verhaltens.

> **Abgeleitet.** Eine redaktionelle Aussage darüber, woher die Formulierungen des Abschnitts stammen.　[E34](TESL_client_strings.txt)

**807.2** Montieren. Der Spieler wählt einen Bonus. Er wird der Kreatur mit Montieren und allen Faktoten auf der Hand und im Deck dieses Spielers gegeben.

> **Belegt.** Client-Text. Eine Aufzeichnung zeigt bei Bedeviling Scamp eine Abweichung, die wie ein Client-Fehler wirkt: E90.　[E34](TESL_client_strings.txt) · [E90](https://www.youtube.com/watch?v=3Bb6UcboK8k&t=4s)

**807.3** Unzerstörbar. Eine Karte mit Unzerstörbar kann weder vernichtet noch auf die Hand zurückgebracht werden.

> **Belegt.** Client-Text.　[E34](TESL_client_strings.txt)

**807.4** Beute. Beute bedeutet, eine verbündete Rune zu vernichten.

> **Belegt.** Client-Text.　[E34](TESL_client_strings.txt)

**807.5** Ersetzen. Eine Kreatur wird aus dem Spiel entfernt, und an ihrer Stelle wird eine neue Kreatur beschworen. Die neue Kreatur löst ihre eigenen Fähigkeiten der Beschwörung aus, andere Karten reagieren aber nicht auf ihre Beschwörung.

> **Belegt.** Das Glossar des Clients sagt das vollständig.　[N19](TESL_client_strings.txt) · [E34](TESL_client_strings.txt)

**807.6** Erschaffen. Eine erschaffene Karte ist eine Karte, die auf die Hand eines Spielers gelegt wird und nicht aus dem Deck dieses Spielers stammt. Siehe 707.

> **Belegt.** Client-Text.　[E34](TESL_client_strings.txt)

**807.7** Schlüsselwörter. Wo ein Text allgemein von Schlüsselwörtern spricht, führt der Client Durchbrechen, Sturmangriff, Entzug, Wächter, Tödlich, Versammeln, Regenerieren und Schutzzauber auf. Für Gegenstände enthält die Liste außerdem Mobilisieren.

> **Belegt.** Client-Text.　[E34](TESL_client_strings.txt)

**807.8** Unsterblich. Der Client hat einen Status mit diesem Namen und der Beschreibung “You can’t lose the game.” Nach dem Referenz-Wiki gibt die Fähigkeit von Vivec dem Spieler diesen Effekt (H20). Siehe 104.4.

> **Belegt.** Name und Beschreibung des Status sind Client-Text. Dass Vivec ihn gibt, beruht auf dem Referenz-Wiki.　[E34](TESL_client_strings.txt) · [H20](https://en.uesp.net/wiki/Legends:Vivec)

**807.9** Einmarschieren. Einmarschieren bedeutet, von den Toren ins Reich des Vergessens des Spielers dasjenige mit der höchsten Stufe aufzuwerten. Hat der Spieler kein Tor ins Reich des Vergessens, wird eines in der rechten Reihe beschworen. Zu den Stufen des Tors siehe A-710.

> **Belegt.** Das Glossar des Clients sagt das; der Artikel der Entwickler vom 27.09.2019 beschreibt dasselbe.　[N23](TESL_client_strings.txt) · [E396](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [Y22](https://legends-decks.com/archives/29067)

> **Hinweis.** Ein Spieler sagt, dass bei voller rechter Reihe das Tor ins Reich des Vergessens in der linken Reihe beschworen wird (E209). Es ist eine einzelne Bemerkung ohne Test; es wurde keine Aufzeichnung gefunden.

**807.9a** Haben mehrere der Tore ins Reich des Vergessens des Spielers dieselbe höchste Stufe, wertet Einmarschieren das Tor in der am weitesten rechts liegenden Reihe auf; von mehreren solchen Toren in einer Reihe das am weitesten links liegende.

> **Belegt.** Der offizielle Beitrag vom 21.11.2019 sagt das; er wurde in der Einbettung einer Discord-Nachricht gelesen. Es wurde keine Aufzeichnung der Wahl gefunden.　[E56](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539)

**807.10** Inspire. Die Client-Datei hat einen Begriff Inspire mit derselben Beschreibung wie Versammeln (802.1). Das 2023 aufgezeichnete Glossar des Clients führt ihn nicht auf.

> **Belegt.** Client-Text und eine Aufzeichnung des Glossars. Ob irgendeine Karte des veröffentlichten Spiels Inspire hatte, ist nicht festgestellt.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

**807.11** Erzürnen. Nach der Client-Datei muss eine Kreatur mit Erzürnen während ihres Zugs angreifen, sonst wird sie am Ende dieses Zugs vernichtet. Das 2023 aufgezeichnete Glossar des Clients führt Erzürnen nicht auf.

> **Belegt.** Client-Text und eine Aufzeichnung des Glossars. Es wurde keine Karte mit Erzürnen gefunden, und das Verhalten wurde nicht beobachtet.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

## Begriffsverzeichnis

**Ablagestapel** · 401.3　Der Ablagestapel enthält Karten, die durch Vernichtung, durch Abwerfen aus der Hand und durch andere angegebene Bewegungen dorthin gelangt sind. Zu Verbannen und Verzehren siehe 705.

**After** · 602.4　Zeigt an, dass die Reaktion nach dem genannten Ereignis abgehandelt wird. Die Grenzen des Ereignisses sind für einzelne Karten festgelegt: Zur Runenreaktion siehe 703.4, zum Ausspielen einer Aktion 602.4a.

**Aktion** · 302　Wird eine Aktion ausgespielt, werden ihre Anweisungen ausgeführt. Die darin genannte Beschwörung, das Zufügen von Schaden, das Ziehen und andere Ereignisse werden gesondert geprüft.

**Aktivieren** · 304.2　Fähigkeiten mit Aktivieren werden nach Wahl des Spielers genutzt. Eine normale Fähigkeit dieser Art kann in jedem eigenen Zug des Spielers einmal genutzt werden, wenn die nötigen Anwendungen verfügbar sind.

**Angriff** · 503　Eine Kreatur mit positiver Macht kann normalerweise in jedem Zug ihres kontrollierenden Spielers einmal angreifen, beginnend mit dessen erstem Zug nach der Beschwörung.

**Arena** · 108.2　Ein Modus, in dem der Spieler ein Deck aus 30 Karten zusammenstellt und damit einen Durchlauf spielt: Solo-Arena gegen den Computer, Versus-Arena gegen andere Spieler. Aus dem Wiki bekannt.

**Attribute** · 105　Stärke, Intelligenz, Willenskraft, Geschicklichkeit, Ausdauer.

**Aufgabe** · 104.1a　Gibt ein Spieler auf, endet die Partie mit dem Sieg des Gegners, unabhängig von der Gesundheit des aufgebenden Spielers und vom Schutz durch Vivec.

**Auslösen und Abhandlung** · 602.2　Auslösen bedeutet, dass die Bedingung der Reaktion erfüllt ist. Abhandlung bedeutet die Anwendung ihrer Anweisungen.

**Ausrüsten** · 601.3　Ausrüsten befestigt einen Gegenstand am Träger. Ein Ereignis des Ausspielens entsteht für einen Gegenstand nur, wenn er ausgespielt wird.

**Ausspielen** · 600　Das Ausspielen einer Karte. Zum Unterschied zur Beschwörung siehe 601.

**Beschwörung** · 601　Das Beschwören einer Kreatur oder die Bezeichnung einer Fähigkeit, die bei der Beschwörung ausgeführt wird.

**Bestiengestalt** · 703.3　Eine Art von Verändern. Wird eine gegnerische Rune vernichtet, verändert eine zutreffende Bestiengestalt die Kreatur vor der Reaktion über Prophezeiung. Siehe 706.1.

**Bewegen** · 402.5　Wenn eine Kreatur sich bewegt, wird sie aus der Reihe genommen, die sie belegt, und in die andere Reihe gesetzt.

**Deck** · 201.1　Ein normales konstruiertes Deck hat 50 bis 100 Karten. Zum Ziehen aus dem Deck siehe 700, zum leeren Deck 701.

**Deckung** · 402.4　Schutz davor, als Ziel eines Angriffs gewählt zu werden.

**Dieb** · 801.2　Dieb wird ausgelöst, wenn eine Kreatur mit Dieb dem Gegner Schaden zufügt, auch außerhalb eines Angriffs oder durch Durchbrechen. Schaden allein an einer Kreatur genügt nicht.

**Doppelkarte** · 203.1　Eine Doppelkarte zählt im Deck als eine Karte. Nach dem normalen Ziehen werden ihre Hälften zu eigenständigen Karten auf der Hand.

**Durchbrechen** · 800.3　Fügt eine angreifende Kreatur mit Durchbrechen einer Kreatur Schaden zu, wird der Überschuss über die verbleibende Gesundheit des Ziels dem Spieler zugefügt, der das Ziel kontrolliert.

**Einmarschieren** · 807.9　Einmarschieren bedeutet, von den Toren ins Reich des Vergessens des Spielers dasjenige mit der höchsten Stufe aufzuwerten. Hat der Spieler kein Tor ins Reich des Vergessens, wird eines in der rechten Reihe beschworen.

**Einzigartig** · 201.3　Eine Begrenzung auf ein Exemplar der Karte beim Deckbau.

**Entfernen** · 603.4a　Das Wort des Clients für das Zurückbringen einer Kreatur aus dem Spiel auf die Hand: die Eingabeaufforderung “Entferne eine Kreatur.” Zur Beschwörung einer auf diese Weise zurückgebrachten Kreatur siehe 603.4a.

**Entzug** · 801.1　Im Zug des Spielers, der die Quelle kontrolliert, stellt Entzug diesem Spieler Gesundheit in Höhe des von der Quelle zugefügten Schadens wieder her.

**Erschlagen** · 801.3　Für Erschlagen muss die Kreatur im Zug des Spielers, der sie kontrolliert, eine andere Kreatur vernichten. Diese Kreatur kann verbündet oder gegnerisch sein. Eine Vernichtung außerhalb des Kampfes zählt ebenfalls.

**Erzürnen** · 807.11　Nach der Client-Datei muss eine Kreatur mit Erzürnen während ihres Zugs angreifen, sonst wird sie am Ende dieses Zugs vernichtet.

**Exemplar** · 706.2　Ein Exemplar einer Karte hat keine der Werteänderungen oder hinzugefügten Schlüsselwörter des Originals. Seine übrigen Eigenschaften und etwaige Ausnahmen bestimmt der kopierende Effekt. Für das Beschwören nach Namen gilt 200.2.

**Expertise** · 502　Am Ende des Zugs prüft Expertise, ob der Spieler in diesem Zug mindestens eine Karte vom Typ Aktion, Gegenstand oder Unterstützung ausgespielt hat.

**Feld-Reihe** · 402　Die linke Reihe in einer normalen Partie; die rechte Reihe ist die Schatten-Reihe. Jeder Spieler hat in jeder Reihe seine eigene Seite.

**Fesseln** · 704.4　Ein normales Fesseln nimmt der Kreatur ihre nächste Gelegenheit, in ihrem eigenen Zug anzugreifen. Es endet am Ende eines Zugs, in dem die Kreatur seinetwegen einen Angriff ausgelassen hat. Ein dauerhaftes Fesseln wird nicht entfernt, wenn die normale Dauer abläuft.

**Fluch** · 704.3　Ein aktiver Abzug durch einen Fluch bleibt bestehen, wenn Regenerieren die Gesundheit wiederherstellt. Das Regelwerk hat keinen eigenen Abschnitt zum Fluch.

**Gauntlet** · 108.5　Ein zeitlich begrenztes Event mit eigenen Regeln für Decks oder Reihen. Aus dem Wiki und aus den Ankündigungen der Events bekannt.

**Gegenstand** · 303　Wird ein Gegenstand normal ausgespielt, wählt der Spieler eine zulässige Kreatur und rüstet sie mit diesem Gegenstand aus. Der Träger erhält die angegebenen Änderungen. Zum Ausspielen eines Gegenstands in eine leere Reihe mit Mobilisieren siehe 303.3.

**Gesundheit** · 202　Bei einer Kreatur: wie viel weiteren Schaden sie aushalten kann; siehe 202.1. Bei einem Spieler bestimmt die Gesundheit die Niederlage (104.3) und die Runenschwellen (702).

**Hand** · 700.2　Das normale Handlimit beträgt zehn Karten. Ein Spieler spielt Karten normalerweise aus der Hand aus; siehe 401.2.

**Heilen** · 704.2　Heilen entfernt Schaden im Rahmen der aktuellen maximalen Gesundheit der Kreatur. Ein Abzug auf die Werte bleibt bestehen.

**Inspire** · 807.10　Ein Begriff der Client-Datei mit derselben Beschreibung wie Versammeln (802.1).

**Kampf** · 504.3　Ein von einem Effekt vorgeschriebener Austausch von Kampfschaden, ohne den normalen Angriff zu verbrauchen.

**Keine Karten mehr** · 701　Muss ein Spieler eine Karte aus einem leeren Deck ziehen und hat er eine intakte Rune, wird eine intakte Rune vernichtet.

**Kontrolle** · 102　Auf wessen Spielerseite sich eine Karte zu einem gegebenen Zeitpunkt befindet.

**Kosten** · 106.4　Zum Bezahlen des Ausspielens einer Karte werden die geltenden Kosten verwendet, unter Berücksichtigung von Änderungen. Kostenloses Ausspielen ist von den normalen Kosten befreit; siehe 600.2.

**Kreatur** · 301　Eine Karte, die im Spiel einen Platz auf der Seite ihres kontrollierenden Spielers in einer Reihe belegt. Siehe 402.

**Letzter Atemzug** · 705.1　Eine Fähigkeit, die ausgelöst wird, wenn eine Kreatur mit ihr vernichtet wird.

**Macht** · 202.1　Die Macht einer Kreatur bestimmt ihren normalen Kampfschaden. In der Schreibweise +X/+Y bezieht sich der erste Wert auf die Macht; siehe 202.3.

**Magicka** · 106　Die aktuelle Magicka bestimmt, wie viel Magicka der Spieler jetzt ausgeben kann. Die maximale Magicka bestimmt die normale Wiederherstellung der aktuellen Magicka.

**Magicka-Ring** · 106.3　Ein Spieler darf in jedem seiner eigenen Züge einmal eine Anwendung des Magicka-Rings verbrauchen, um 1 zusätzliche Magicka für diesen Zug zu erhalten. Der Ring belegt keinen Unterstützungsplatz.

**Mobilisieren** · 805.2　Mobilisieren erlaubt, einen Gegenstand in eine leere Reihe auszuspielen. Dann wird ein 1/1 Rekrut beschworen und mit diesem Gegenstand ausgerüstet. Der Spieler spielt den Gegenstand aus und beschwört den Rekruten.

**Montieren** · 807.2　Der Spieler wählt einen Bonus. Er wird der Kreatur mit Montieren und allen Faktoten auf der Hand und im Deck dieses Spielers gegeben.

**Niederlage** · 104.3　Eine Niederlage tritt bei Gesundheit 0 oder darunter ein. Ziehen aus einem leeren Deck ohne intakte Runen senkt die Gesundheit auf null. Zum Schutz durch Vivec siehe 104.4.

**Opfer** · 705.2　Bei Opfer vernichtet der Spieler seine eigene Karte. Wird eine Kreatur mit Letzter Atemzug auf diese Weise vernichtet, gilt 705.1.

**Prophezeiung** · 703　Zieht ein Spieler wegen der Vernichtung einer Rune eine Karte mit Prophezeiung, darf er sie sofort kostenlos ausspielen. Tut er das nicht, bleibt die Karte normalerweise auf der Hand.

**Quelle** · 603　Die Quelle einer Fähigkeit ist die Karte, zu der die Fähigkeit gehört. Das Ziel ist das Objekt oder der Spieler, der für den Effekt gewählt wird. Die Karte, die das Ereignis verursacht hat, und die Quelle der reagierenden Fähigkeit können verschieden sein.

**Ränke** · 803.2　Ränke verlangt, dass dieser Spieler im selben Zug zuvor eine andere Karte ausgespielt hat. Die bloße Beschwörung einer anderen Karte durch einen Effekt erfüllt diese Bedingung nicht.

**Regenerieren** · 704.3　Regenerieren stellt die Gesundheit zu Beginn des Zugs des kontrollierenden Spielers wieder her. Ein aktiver Abzug durch einen Fluch bleibt bestehen.

**Reihe und Platz** · 402.2　Eine Seite einer Reihe fasst vier Kreaturen. Für einen Spieler ist eine Reihe voll, wenn alle vier Plätze auf seiner Seite belegt sind.

**Runen** · 702　Die anfänglichen Runenschwellen liegen bei 25, 20, 15, 10 und 5 Gesundheit. Sinkt die Gesundheit auf eine Schwelle oder darunter, wird die zugehörige intakte Rune vernichtet.

**Schatten-Reihe** · 402.4　Beim Betreten der Schatten-Reihe erhält eine Kreatur ohne Wächter normalerweise Deckung bis zum Beginn des nächsten Zugs ihres kontrollierenden Spielers. Zur Wahl des Ziels eines Angriffs siehe 503.3.

**Schatzsuche** · 806　Schatzsuche zählt passende Ziehvorgänge im Zug des Spielers, der die Kreatur kontrolliert. Die Liste kann über mehrere Züge hinweg vervollständigt werden.

**Schrei** · 804.3　Das Ausspielen eines Schreis erhöht die Stufe der anderen Exemplare dieses Schreis. Die höchste Stufe ist Stufe drei.

**Schutzzauber** · 800.1　Schutzzauber verhindert die erste Schadensinstanz, die die Kreatur erleiden würde, und verschwindet. Spätere Schadensinstanzen werden gesondert geprüft.

**Sieg** · 104.2　Die Partie endet mit der Niederlage des Gegners, der Aufgabe des Gegners oder einem Effekt, der den Sieg unmittelbar verleiht.

**Stehlen** · 404.1　Wird eine Kreatur im Spiel gestohlen, wechselt ihr kontrollierender Spieler. Stehlen einer Karte aus dem Deck bewegt sie auf die Hand des stehlenden Spielers; siehe 404.2.

**Sturmangriff** · 503.1a　Sturmangriff hebt die Einschränkung auf, im Zug der Beschwörung nicht angreifen zu können. Die Einschränkungen für das Ziel und für die Anzahl der Angriffe bleiben bestehen.

**Tödlich** · 800.2　Tödlich vernichtet eine Kreatur, der eine Quelle mit Tödlich Schaden zugefügt hat. Wird der gesamte Schaden verhindert, vernichtet Tödlich das Ziel nicht.

**Träger** · 303.2　Die mit einem Gegenstand ausgerüstete Kreatur. Der Träger erhält die angegebenen Änderungen an Eigenschaften, Schlüsselwörtern und Fähigkeiten.

**Unterstützung** · 304　Eine ausgespielte Unterstützung belegt einen der vier Unterstützungsplätze ihres kontrollierenden Spielers. Sie belegt keinen Platz in einer der beiden Reihen.

**Unzerstörbar** · 807.3　Eine Karte mit Unzerstörbar kann weder vernichtet noch auf die Hand zurückgebracht werden.

**Verändern** · 706.1　Bei Verändern bleiben erlittener Schaden, Gegenstände und Modifikatoren erhalten. Bestiengestalt ist eine Art von Verändern.

**Verbannen** · 705.3　Entfernen einer Karte aus dem Spiel. Für sich genommen zählt es nicht als Vernichtung.

**Verehren / Verehrt** · 804.1　Beim Ausspielen einer Kreatur mit Verehren darf der Spieler die angegebenen zusätzlichen Kosten bezahlen. Tut er das, wird der Effekt von Verehren angewendet, und die Kreatur erhält den Status Verehrt.

**Verraten** · 803.1　Nach dem Ausspielen einer Aktion mit Verraten darf der Spieler eine eigene Kreatur opfern, um diese Aktion erneut auszuspielen. Für das wiederholte Ausspielen werden zulässige Ziele gewählt.

**Versammeln** · 802.1　Greift eine Kreatur an, gibt jedes Versammeln auf ihr einer zufälligen Kreatur auf der Hand des kontrollierenden Spielers +1/+1. Ist nur eine Kreatur auf der Hand, erhält sie alle diese Verstärkungen.

**Verstärken** · 804.2　Jedes einzelne Zufügen von Schaden beim Gegner erhöht ein zutreffendes Verstärken für diesen Zug.

**Verstummen** · 704.5　Verstummen entfernt Fähigkeiten, Gegenstände, Wertemodifikatoren, Deckung und Fesseln. Schaden heilt es nicht; zu einem verlorenen Gesundheitsbonus siehe 704.5c.

**Verwandeln** · 706.3　Bei Verwandeln wird die frühere Kreatur durch eine neue ohne die früheren Gegenstände und Modifikatoren ersetzt. Hat die neue Kreatur Beschwörung, wird diese Fähigkeit ausgeführt.

**Verwundet** · 704.1　Eine Kreatur kann durch Schaden oder einen negativen Gesundheitsmodifikator Verwundet werden. Verlässt sie das Spiel, wird Verwundet entfernt.

**Verzehren** · 705.4　Bei Verzehren wird die gewählte Karte aus dem eigenen Ablagestapel des Spielers entfernt. Es gibt keine zweite Vernichtung.

**Veteran** · 802.2　Veteran gibt seinen Bonus nach dem ersten Angriff, wenn die Kreatur ihn überlebt hat.

**Wächter** · 503.4　Schränkt die Wahl eines Angriffsziels in der Reihe des Angreifers ein.

**When** · 602.3　When bindet eine Reaktion an das genannte Ereignis. Dieses Wort legt keine einheitliche Reihenfolge für alle Karten fest. Zur Rune siehe 703.3, zur Aktion 602.4b und 602.4c, zum Schutzzauber 602.6.

**Ziehen** · 700　Beim normalen Ziehen nimmt der Spieler die oberste Karte seines Decks. Ist das Deck leer, gilt 701.

**Ziel** · 603.1　Ein Objekt oder Spieler, der gewählt wird, damit ein Effekt darauf angewendet wird.

**Zugtimer** · 107　Die Zeitbegrenzung eines Zugs. Zu einem Spieler ohne Verbindung und zur automatischen Aufgabe siehe 107.4 und 104.1b.

**Zunehmend / Abnehmend** · 805.1　Im normalen Zyklus ist Zunehmend in ungeraden Zügen aktiv, Abnehmend in geraden Zügen.

## Anhang A · Quellen und Analysen

Nachschlageanhang. Die Nummern bleiben zum Vergleich mit früheren Ausgaben erhalten. Beobachtungen, Erklärungen, Berechnungen und Vorschläge zur Überprüfung sind für sich genommen keine Regeln.

### 101 · Normales Deck

Nimm für eine normale Partie mit einem fertigen Deck 50 bis 100 Karten. Normalerweise stehen bis zu zwei Attribute und neutrale Karten zur Verfügung. Erlaubt sind bis zu drei Exemplare einer Karte und eines bei einer Karte mit Einzigartig. Die Begrenzung gilt für die Zusammensetzung des Decks beim Start der Partie.

**Regel**　[B02 · Official](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 102 · Drei Attribute

Eine Karte mit drei Attributen schaltet diese Kombination für das ganze Deck frei. Die Mindestgröße wird 75, das Maximum bleibt 100. Diese Regel gilt seit Houses of Morrowind. Der einführende UESP-Artikel beschreibt noch das frühe System mit zwei Farben.

**Regel**　[B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U01 · Patch](https://en.uesp.net/wiki/Legends:Patch) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 103 · Start und Mulligan

Jeder Spieler hat 30 Gesundheit und drei Startkarten. Beliebig viele davon können ersetzt werden, auch alle drei. Jeder Spieler zieht zu Beginn seines ersten Zugs eine Karte, auch der beginnende Spieler.

**Regel**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 104 · Magicka und der Ring

Die normale maximale Magicka wächst pro Zug um eins bis auf 12, und die aktuelle Magicka wird auf das Maximum aufgefüllt. Karten können die maximale Magicka weiter erhöhen. Übrige Magicka wird nicht übertragen. Der zweite Spieler hat den Magicka-Ring mit drei Anwendungen. Pro Zug kann eine davon für eine zusätzliche Magicka in diesem Zug verbraucht werden. Der Ring belegt keinen Unterstützungsplatz.

**Regel**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 105 · Siegbedingung

In einer normalen Partie bestimmt 104 das Ergebnis. Die Gesundheit zu verringern ist ein Weg zum Sieg. Eine Diskussion von 2020 beschreibt einen Sieg durch die Karte Vereinige die Häuser, während Vivec im Spiel ist. 2023 entfernte der Autor der Frage Vivec vor dem Ausspielen, und ein anderer Kommentator berichtete von einer Prüfung mit Vivec. Für die Karte Jarl Balgruuf gibt es den Kartentext, Berichte von 2018 von einem Spieler, der das Paar getestet hat, und von einem Spieler, der eine Partie gegen Jarl Balgruuf verloren hat (H80, H81), und eine direkte Aussage des Referenz-Wikis UESP vom 18.08.2019, in der Jarl Balgruuf, Vereinige die Häuser und Die Zeit läuft ab! als Siege genannt werden, vor denen Vivec nicht schützt. Es gibt keine Aufzeichnung eines Sieges mit Jarl Balgruuf gegen Vivec, und die Episode mit Vereinige die Häuser ist kein Ersatz dafür.

Gegenprobe · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [W03](https://www.reddit.com/r/elderscrollslegends/comments/cxybhy/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/)

**Regel**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H24 · Time is Running Out!](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!)

### 201 · Vier Karten-Typen

Eine Kreatur bringt eine Kreatur ins Spiel. Eine Aktion führt einen einmaligen Effekt aus. Ein Gegenstand rüstet eine Kreatur aus. Eine Unterstützung bleibt auf ihrem Unterstützungsplatz und wirkt gemäß ihrem Text. Jeder Spieler hat bis zu vier Karten vom Typ Unterstützung. Eine normale Fähigkeit mit Aktivieren kann einmal pro Zug genutzt werden, abhängig von den verbleibenden Anwendungen.

**Regel**　[U03 · Card Types](https://en.uesp.net/wiki/Legends:Card_Types) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 202 · Reihen und freie Plätze

Das Standardspielfeld besteht aus der Feld-Reihe links und der Schatten-Reihe rechts. Jeder Spieler hat in jeder Reihe vier Plätze. Wenn du eine Karte von Hand in eine volle Reihe ausspielst, kannst du eine eigene Kreatur opfern. Eine automatische Beschwörung durch einen Effekt wird gesondert behandelt. Siehe 605.4.

**Regel**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [A03 · 1.68.0](https://legends-decks.com/archives/31059)

### 203 · Deckung und Wächter

In der Schatten-Reihe erhält eine Kreatur, die ohne Wächter hineingekommen ist, normalerweise für einen Zug Deckung. Zu Verwandeln und Wechsel der Kontrolle siehe A-307. Eine Kreatur mit Deckung kann nicht angegriffen werden, bleibt aber ein Ziel für Aktionen und Fähigkeiten, wenn deren Text dieses Ziel zulässt. Wächter schützt seine Reihe. Solange ein gegnerischer Wächter verfügbar ist, muss ein Angreifer in dieser Reihe einen passenden Wächter wählen. Eine Kreatur mit Wächter erhält keine Deckung.

**Regel**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [D06 · various](https://legends-decks.com/archives/29299)

### 204 · Stehlen und der Ablagestapel

Nimmt Stehlen eine Kreatur, wechselt sie normalerweise auf die Seite des stehlenden Spielers in derselben Reihe. Gibt es keinen Platz, siehe A-208. Eine aus dem Deck eines anderen Spielers gestohlene Karte kommt auf die Hand des stehlenden Spielers. Eine vernichtete gestohlene Karte kommt auf den Ablagestapel des stehlenden Spielers. Entfernen weist an, die Karte auf die Hand ihres Besitzers zurückzubringen. Zum besonderen Fall eines Stehlens mit anschließendem Zurückbringen siehe B-904.

Am 01.05.2023 stritten Spieler darüber, wie eine aus zwei gestohlenen Kreaturen erschaffene Abscheulichkeit das Spiel verlässt: Einer meinte, ihre Teile kämen auf die Ablagestapel ihrer früheren Besitzer, zwei andere, sie komme als eine Abscheulichkeit auf den Ablagestapel; ein kurzer Test einer Person aus dieser Gruppe zeigte eine Abscheulichkeit in ihrem eigenen Ablagestapel, doch sie selbst nahm Diebstähle aus, sodass er den Fall gestohlener Kreaturen nicht klärt (E426). Die Screenshots zeigen eine Karte Abscheulichkeit mit beiden Teilen in ihrem Tooltip und keine gesonderte zweite Komponente im sichtbaren Teil der Liste des Ablagestapels. Eine der Personen sagte, dass Mecinar ohne Kreaturen in den Decks eine 1/1 Abscheulichkeit mit fehlerhaften Zahlen ergibt (E427). Im September 2023 sah ein Spieler, dass Kugeln einen gestohlenen Colossus weiter verstärkten, was mit ihrer Bindung an die bestimmte Kreatur erklärt wurde (E433).

**Regel**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [E426 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1102652166524637255) · [E427 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1173674851354026057) · [E433 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1156971629931397181)

### 205 · Vernichtung, Opfer und Entfernen aus dem Spiel

Stirbt eine Kreatur normal, kommt sie auf den Ablagestapel. Opfer vernichtet deine eigene Karte. Letzter Atemzug reagiert auf Vernichtung. Verbannen entfernt eine Karte aus dem Spiel. Verzehren entfernt eine gewählte Karte aus deinem Ablagestapel. Diese Ereignisse dürfen beim Lesen einer Bedingung nicht füreinander eingesetzt werden.

**Regel**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U18 · Consume](https://en.uesp.net/wiki/Legends:Consume) · [D06 · various](https://legends-decks.com/archives/29299)

### 206 · Gestaltwechsel und Ersetzung

Wenn eine Kreatur sich durch Verändern wandelt, bleiben erlittener Schaden, Gegenstände und Modifikatoren erhalten. Bestiengestalt ist ein Sonderfall von Verändern. Wenn eine Kreatur durch Verwandeln ersetzt wird, tritt eine neue Kreatur mit eigener Beschwörung an die Stelle der früheren, ohne die Gegenstände und Modifikatoren ihrer Vorgängerin. Prüfe beim Kopieren den Vorgang anhand des Kartentexts (A-211). Verlassen, Ersetzung und normaler Tod können unterschiedliche Reaktionen ergeben (A-210).

**Regel**　[U11 · Change](https://en.uesp.net/wiki/Legends:Change) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form) · [D06 · various](https://legends-decks.com/archives/29299)

### 207 · Doppelkarten

Im Deck zählt das Paar als eine Karte. Nach Abschluss eines normalen Ziehens befinden sich zwei eigenständige Hälften auf der Hand. Läuft der Effekt, der die Karte beschafft hat, noch weiter, können beide Hälften einen gemeinsamen Modifikator erhalten oder zusammen auf den Ablagestapel kommen. Siehe A-212–A-213 und A-512.

Im Oktober 2024 berichtete eine Spielerin, dass eine Doppelkarte mit Prophezeiung sich nicht ins Spiel bringen lasse (E434). Ihr Screenshot zeigt die Karte, im eigenen Zug der Spielerin, über ihrer Reihe gehalten, in der bereits vier Kreaturen stehen; die volle Reihe erklärt die Verweigerung wahrscheinlich, und ein Fehler ist nicht belegt.

**Regel**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [E434 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1291870157257441330)

### 208 · Stehlen bei zu wenigen Plätzen

In 2.2.1 wurde das Stehlen aus vollen Reihen für Miraak, Verhaftung, Mecinars Wille und Chodalas Verrat korrigiert. Ist die eigene Seite der entsprechenden Reihe voll und die benachbarte frei, berichten Spieler von einem Wechsel dorthin. Für die Karte Apex-Jäger ist eine Auslösung durch das Bewegen beschrieben. Ein anderer Fall ist der Letzte Atemzug von Euraxia Tharn. Sind die Unterstützungsplätze des früheren kontrollierenden Spielers voll, berichtet der Autor eines Experiments, dass die Unterstützung beim stehlenden Spieler blieb. Prüfe die Plätze im Moment des Zurückstehlens.

Für den alten Client (vor 2.0, Dire Wolf) gibt es zwei weitere Schilderungen ohne Aufzeichnungen: Bei voller eigener Reihe bewegte Mecinars Wille die gestohlene Kreatur in die andere Reihe, und sie blieb nach der Rückkehr dort (E326); Miraak konnte nicht in eine volle Reihe stehlen, selbst wenn in der anderen Platz war (E336).

Patch 2.15 hat für einen Fall in 2.x eine offizielle Zeile: “When Euraxia Tharn steals a creature from the right lane, that creature is now properly put into the left lane if the enemy’s right lane is full.” (Y39). Die Zeile sagt weder, wessen Seite mit “enemy” gemeint ist, noch ob dies als Bewegen zählt.

Schon in der Beta von 2016 schrieben Spieler des alten Clients (Dire Wolf), dass Miraak nicht in eine volle Reihe stahl und kein Opfer anbot (E364). Keine Aufzeichnung.

**Beobachtung**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [X13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gh1jvg/) · [X23 · Catalogue](https://tesl-decks.com/en/cards/apex-predator-wz) · [V20 · YouTube](https://www.youtube.com/watch?v=-sbWExmwa9Q&t=230s) · [X14 · Catalogue](https://legends-decks.com/archives/31033) · [V21 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=102s) · [E326 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/403341818491568128) · [E336 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/350698350946942977) · [E364 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

### 209 · Was nach dem Verlassen erhalten bleibt

Seit 2.2.1 wird der Status Verwundet entfernt, wenn eine Kreatur das Spiel verlässt. Verwende den früheren Status Verwundet nach der Rückkehr nicht für eine neue Prüfung. Der Patch bestätigt gesondert, dass eine gerade geopferte Kreatur zurückgebracht werden kann, wenn Schwarzwurm-Nekromant, Odirniranischer Nekromant und Zahnradspinne in eine volle Reihe ausgespielt werden, sofern die Bedingungen der jeweiligen Fähigkeit erfüllt sind. In einer Aufzeichnung von 2018 beschwor die Karte Odirniranischer Nekromant die einzige in Frage kommende Karte ohne Auswahlfenster (E118).

Für Gegenstände gibt es nur Antworten von Spielern vom April 2018: Mentor’s Ring kommt nicht auf die Hand zurück, wenn sein Träger durch die Karte Verdammt knapp zurückgebracht wird (E86). Es gibt keine Aufzeichnung.

Spieler des alten Clients (vor 2.0, Dire Wolf) schrieben im September 2017 außerdem, dass eine durch Entfernen zurückgeschickte Kreatur ihren Gegenstand verliert, der in den Ablagestapel kommt (E333). Keine Aufzeichnung.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E118 · YouTube](https://www.youtube.com/watch?v=dpj-nXXpp7k&t=771s) · [E333 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/361251543405821952)

### 210 · Wann eine Ersetzung für eine Fähigkeit nicht als Verlassen zählt

In einer Diskussion vom 13. Oktober 2019 beschrieben Spieler, dass bei Verwandeln ein zusätzlicher Umaril erschien. Patch 2.15 vom 31. Oktober schließt dieses Ergebnis ausdrücklich aus. Laut 2.7 zählt die Karte Spukhaus Verwandlungen bei der Berechnung ihrer Verstärkung nicht mit. In 2.11 wurde eine falsche Markierung im Verlauf korrigiert, die den Tod des Ziels der Karte Albtraumbringer anzeigte. Prüfe für Eine neue Ära, Entfernen und Verwandeln die verschiedenen Fälle.

**Patch**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH)

### 211 · Exemplar, Beschwörung nach Namen und Wiedererlangen von Gegenständen

Für die Karte Doppelgänger beschreiben Spieler ein Basisexemplar ohne die Gegenstände des Ziels. In 2.12 erhielten fünf Karten, darunter Goldene Heilige, eine Formulierung über das Beschwören einer Karte nach Namen anstelle des Erschaffens eines Exemplars. Für die Karte Waffenmeister nach Dunkle Wiedergeburt sichert Patch 2.7 gesondert den Zugriff auf die früheren Gegenstände zum erneuten Ausrüsten. Sind die Gegenstände wieder sichtbar, beweist das noch nicht, dass das Exemplar selbst Gegenstände erbt.

**Schlussfolgerung**　[Y23 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 212 · Ein Zieheffekt, zwei Hälften

Teilnehmer zweier Diskussionen berichten, dass die Karte Bündnis-Eidgebundener, wenn beide Bedingungen erfüllt sind, beide Hälften von Umhang und Dolch verstärkt. Werden Elytra-Adliger und Taumeltau durch Diebesgilden-Rekrut gezogen, beschreibt ein Spieler eine Prüfung der gemeinsamen Kosten von 8 und eines Rabatts von 1 für jede Hälfte. Das stimmt damit überein, dass das Paar verarbeitet wird, bevor es geteilt wird. Aus den Endzahlen lässt sich nicht ausschließen, dass der Modifikator beim Teilen auf beide Hälften übertragen wird.

**Beobachtung**　[Y24 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bn2kam/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 213 · Ein Paar abwerfen und die verbleibende Karte aufdecken

Zur Dieb-Fähigkeit von Anspruchsvolle Diebin berichtete ein Spieler, dass beim Schritt des Abwerfens die frisch gezogenen Karten Wahnsinniger Bube und Wahnsinnige Mutation noch eine einzige Wahlmöglichkeit bildeten. Nach dem Teilen ist das Abwerfen einer Hälfte möglich. In 2.14 wurde das Aufdecken der anderen Hälfte beim Ausspielen der ersten korrigiert; in 2.15 wurde dasselbe für den Fall korrigiert, dass die erste durch Clubspielerin oder Palast-Verschwörer abgeworfen wird. Diese beiden Korrekturen betreffen die Sichtbarkeit von Informationen für den Gegner.

**Beobachtung**　[Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 214 · Umaril nach Verdammt knapp

Berichte von 2019 und 2020 beschreiben, dass Umaril selbst von der Hand ins Spiel zurückkehrte. Der Autor des zweiten Berichts gab an, dass die Kreatur nach Verdammt knapp von der Hand in die andere Reihe kam, Verstummt. Auf der Hand blieb kein Exemplar. Das unterscheidet eine Rückkehr vom Erschaffen eines zusätzlichen Exemplars. Für Verwandeln gilt A-210. Bei Eine neue Ära betrifft X05 die Kreatur eines anderen Spielers und eine andere Zielzone.

**Beobachtung**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Z13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 215 · Rückkehr und Kopieren von Umaril

Die Karte Dunkle Wiedergeburt erschafft ausdrücklich ein Exemplar. Wird Umaril geopfert, sind daher seine eigene Rückkehr und das Erschaffen eines Exemplars miteinander vereinbar. Laut einem Bericht vom 8. Oktober 2019 erhielt der Spieler einen zusätzlichen Umaril. Bei der Karte Winterfeste-Illusionist verspricht der Text die Rückkehr der verschwundenen Kreatur. Im Bericht desselben Spielers erschien Umaril Verstummt in der anderen Reihe, und am Ende des Zugs erschien kein zweites Exemplar. In der Episode von TES MEISTERS vom 1. März 2020 berichtet der Moderator ebenfalls vom Ausbleiben eines zweiten Exemplars (V36). Die Korrektur in 2.15 betrifft Verwandeln. Eine Einzelbildprüfung dieser Episode zeigt, dass Umaril sofort in der anderen Reihe erscheint und am Ende des Zugs kein zweiter; ein zweiter Illusionist auf diesen Umaril bringt nichts in die andere Reihe, und Umaril kehrt am Ende des Zugs in seine eigene Reihe zurück (E128). Eine Aufzeichnung von 2019 mit Cast Into Time zeigt denselben Wechsel in die andere Reihe (E125).

**Beobachtung**　[K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [K15 · Catalogue](https://tesl-decks.com/en/cards/winterhold-illusionist-rT) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V36 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=165s) · [E128 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=193s) · [E125 · YouTube](https://www.youtube.com/watch?v=vWAb_HEfJqc&t=43s)

### 301 · Beginn des Zugs

Die Verstärkung des Gegenstands durch Schwertschmiedemeister erfolgt vor dem normalen Ziehen. Das normale Ziehen selbst geht Effekten zu Beginn des Zugs voraus, die Karten auf die Hand bringen. Für Regenerieren ist die Phase bekannt, seine Stellung relativ zu Schwertschmiedemeister legen diese Korrekturen jedoch nicht fest.

**Patch**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [B11 · 2.2.1](https://legends-decks.com/archives/30659) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 302 · Ausspielen und Ergebnis

Unterscheide Ausspielen, Beschwörung und Ausrüsten. Eine Kreatur kann durch die Fähigkeit einer anderen Karte erscheinen. Sie wurde beschworen, aber der Spieler hat diese Karte nicht unbedingt ausgespielt. Ebenso ist das Ausrüsten mit einem Gegenstand durch einen Effekt nicht dasselbe wie das Ausspielen eines Gegenstands. Rechne solche Ereignisse nicht automatisch für Bedingungen an, die ein Ausspielen verlangen.

**Regel**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 303 · Angriffe und Aktionen

In deinem Zug kannst du Karten mit der verfügbaren Magicka ausspielen und mit bereiten Kreaturen angreifen. Die Reihenfolge der einzelnen Entscheidungen ist wichtig. Damit zum Beispiel Bestiengestalt bei der Vernichtung einer Rune ausgelöst wird, bringe zuerst eine Kreatur mit diesem Effekt ins Spiel. Prophezeiung schafft eine gesonderte Gelegenheit, eine Karte im Zug eines anderen Spielers auszuspielen.

**Regel**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 304 · Ende des Zugs

Expertise prüft, ob der Spieler in seinem Zug mindestens eine Aktion, einen Gegenstand oder eine Unterstützung ausgespielt hat. Der Bonus wird am Ende des Zugs angewendet. Drei passende Karten in einem Zug ergeben für sich noch keine drei Auslösungen einer einzelnen Fähigkeit mit Expertise. Ausrüsten durch einen Effekt, ohne einen Gegenstand auszuspielen, erfüllt die Bedingung nicht. Eine Rückkehr am Ende des Zugs kann für eine andere Fähigkeit am Ende des Zugs zu spät kommen. Im September 2018 erklärte ein Spieler, dass Tel Vos Magister, von der Karte Winterfeste-Illusionist zurückgebracht, in demselben Ende des Zugs keinen Schutzzauber gibt, weil er erst danach wieder erscheint (E25). Es gibt keine Aufzeichnung.

**Regel**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [E25 · Steam](https://steamcommunity.com/app/364470/discussions/0/1734338354736797104/)

### 305 · Reihenfolge innerhalb von Expertise

Seit Patch 2.12 wird die Fähigkeit der Karte Gildentreue Silberzunge vor den Fähigkeiten der Karten Gildentreue Kavallerie und Gildentreue Blutgierige verarbeitet. Die Reihenfolge der beiden letzteren untereinander ist in diesem Eintrag nicht angegeben.

**Patch**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 306 · Besondere Reihen

Zu Beginn seines Zugs fügt der Spieler, der die Kreatur mit der höchsten Macht in Schwermut kontrolliert, dem Gegner 3 Schaden zu. In Wahn wird die höchste Gesundheit geprüft, und die Belohnung ist eine Karte. Diese Bedingungen ersetzen die normale Eigenschaft der Reihe. Für gleiche Werte gibt es hier keine Entscheidung. Zu einzelnen Wechselwirkungen anderer Reihen siehe A-308.

**Regel**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes)

### 307 · Deckung beim Wechsel von Zustand und Kontrolle

Seit 2.3 verleiht Verwandeln in der Schatten-Reihe für sich genommen nicht erneut Deckung. In 2.11 ist der Tausch der Karte Gildentreue Silberzunge am Ende des Zugs anschaulich. Bei der Ankunft in der Schatten-Reihe erhält Silberzunge Deckung und verliert sie dann sofort zu Beginn des Zugs des neuen kontrollierenden Spielers. Dass das Symbol in der Endstellung fehlt, zeigt nicht, dass Deckung nicht verliehen wurde.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 308 · Kloster und Wahnsinn

Im Kloster erhält eine Kreatur mit Entzug, die durch den Gegenschlag stirbt, laut der Korrektur in 2.7 vor dem Tod nicht mehr das rettende +1/+1. In Wahnsinn führt seit 2.14 die Fähigkeit Dieb einer Kreatur mit Kosten 12 zur Karte Uralter Riese mit Kosten 13. Eine weitere Erhöhung der Kosten ist möglich. Die Regel von Wahnsinn bestimmt nicht das Verhalten der normalen Schatten-Reihe.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 309 · Gastwirtin Delphine und durch einen Effekt beschworene Drachen

Stelle zuerst fest, was der Spieler ausgespielt hat. Laut zwei Diskussionen verwandelten das Erscheinen eines Drachen durch Wiederbeleben oder durch den Effekt der Karte Alduin und das Erscheinen der Karte Spiegelnder Automat durch Angriff des Alter Beißers die Karte Delphine nicht. Das Ausspielen der Karte Alduin selbst als Drache wäre ein gesondertes Ereignis. Diese Fälle prüfen die Bedingung des Ausspielens. Patch 2.4 nennt für Delphine und Kantor gesondert den Zeitpunkt After. Um diesen Zeitpunkt zu prüfen, braucht es das Ausspielen einer passenden Karte, bei dem die Reihenfolge den Ausgang ändert.

**Beobachtung**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [K01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/daryt4/) · [K02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e0vsgz/)

### 401 · Recht zum Angriff

Eine normale Kreatur mit positiver Macht greift in jedem Zug ihres kontrollierenden Spielers einmal an, beginnend mit dem Zug nach ihrem Erscheinen. Sturmangriff erlaubt ihr, sofort anzugreifen. Fesseln lässt sie einen Angriff auslassen. Ziel ist der Gegner oder eine verfügbare gegnerische Kreatur in derselben Reihe. Siehe A-203.

**Regel**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle) · [D06 · various](https://legends-decks.com/archives/29299)

### 402 · Schaden und Kampf

Wird eine Kreatur angegriffen, fügen beide Beteiligten einander Schaden in Höhe ihrer Macht zu. Wird ein Spieler angegriffen, erleidet der Spieler den Schaden. Kampf verursacht ebenfalls einen Austausch von Schaden. Das bloße Vorliegen eines Austauschs beweist noch nicht, dass die Bedingung “attacks” erfüllt ist. Für Durchbrechen während eines Kampfes gibt es eine gesonderte Anweisung. Eine Aufzeichnung von 2019 zeigt keinen überschüssigen Schaden am Spieler, wenn eine Kreatur mit Durchbrechen im Zug ihres Gegners zum Kampf gebracht wird (E137).

**Regel**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [E137 · YouTube](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s)

### 403 · Schutzzauber und Tödlich

Schutzzauber verhindert den ersten Schaden und verschwindet. Tödlich vernichtet eine Kreatur, der die Quelle tatsächlich Schaden zugefügt hat. Wird der gesamte Schaden von Schutzzauber aufgefangen, gibt dieser Schlag Tödlich keine Grundlage, die geschützte Kreatur zu vernichten.

**Schlussfolgerung**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 404 · Durchbrechen

Beim Angriff erleidet der Gegner den Überschuss über die verbleibende Gesundheit des Ziels. Bei der Verteidigung findet diese Übertragung nicht statt. Tödlich senkt die Berechnungsschwelle nicht auf eins. Schutzzauber auf der verteidigenden Kreatur fängt den Schlag vollständig ab. Der übertragene Schaden kann Dieb auslösen und eine Rune vernichten.

**Regel**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 405 · Entzug und Dieb

Entzug stellt dem Spieler in seinem Zug Gesundheit in Höhe des von der Quelle zugefügten Schadens wieder her. Dieb kann durch jeden Schaden dieser Kreatur am Gegner ausgelöst werden, einschließlich Durchbrechen und Schaden außerhalb eines Angriffs (siehe A-810). Schaden, der nur einer Kreatur zugefügt wird, erfüllt Dieb für sich genommen nicht. Einzelne Karten können die Fähigkeit ausdrücklich auf andere Weise auslösen.

**Regel**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 406 · Versammeln, Erschlagen und Veteran

Versammeln gibt beim Angriff einer zufälligen Kreatur auf der Hand +1/+1 und kann mehrmals eintreten. Erschlagen verlangt, in deinem Zug eine andere Kreatur zu vernichten. Veteran verlangt, den ersten Angriff zu überleben, und gibt den Bonus danach. Der Tod vor der Überlebensprüfung schließt Veteran aus.

**Regel**　[U13 · Slay](https://en.uesp.net/wiki/Legends:Slay) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U15 · Rally](https://en.uesp.net/wiki/Legends:Rally)

### 407 · Tod im Verlauf eines Effekts

Bei der Karte Fürst der dunklen Krallen wird Erschlagen auch dann ausgelöst, wenn er gleichzeitig mit seinem Opfer stirbt. Bei der Karte Rudelführer erscheint Junger Wolf auch dann, wenn er während Dieb durch Durchbrechen oder Skooma-Unterboss stirbt. Beide Ergebnisse sind für diese Karten festgehalten. Siehe auch A-607.

Ein Spieler schrieb im November 2019, dass, wenn Cicero und die von ihm vernichtete Kreatur beide sterben und beide Erschlagen haben, beide Fähigkeiten ausgelöst werden (E74). Es gibt keine Aufzeichnung.

**Patch**　[B10 · 1.65](https://legends-decks.com/archives/30437) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 408 · Verwundung und Heilung

Erlittener Schaden und ein negativer Gesundheitsmodifikator können den Status Verwundet geben. Heilen entfernt den Schaden bis zum aktuellen Maximum. Regenerieren tut dies zu Beginn des Zugs des kontrollierenden Spielers. Beide belassen die Verringerung der Werte durch einen Fluch.

**Regel**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 409 · Verstummen

Verstummen entfernt Fähigkeiten, Gegenstände, Wertemodifikatoren, Deckung und Fesseln. Für sich genommen heilt es keinen normalen Schaden. Wird eine positive Gesundheitsverstärkung entfernt, siehe B-906. Werden Schlüsselwörter und Verstummen gleichzeitig gegeben, werden zuerst die Schlüsselwörter verliehen, danach wird Verstummen angewendet. Dies ist eine gesonderte Korrektur in 1.69.

**Regel**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 410 · Dauer von Fesseln

Ein normales Fesseln nimmt einer Kreatur ihren nächsten Angriff. Wenn es auf die Dauer ankommt, lies die betreffende Karte: So wendet zum Beispiel die Karte Verhaftung ein dauerhaftes Fesseln an.

**Regel**　[U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle)

### 411 · Dieb und Veteran bei einer vernichteten Rune

Laut Spielerberichten wird Dieb durch Schaden am Gegner vor der Runenreaktion abgehandelt. Für Veteran ist das umgekehrte Ergebnis beschrieben. Die Karte Pakt-Vorbote vernichtet bei ihrem ersten Angriff eine Rune und stirbt durch die Karte Blitz aus einer Prophezeiung. Laut dem Bericht eines Teilnehmers erhält der Spieler das zusätzliche Exemplar nicht. Um andere Gründe für das Ausbleiben des Ziehens auszuschließen, braucht es Platz auf der Hand und ein weiteres Exemplar im Deck. Eine einheitliche Reihenfolge für alle Fähigkeiten mit When und After lässt sich aus diesem Bericht nicht ableiten. Eine Aufzeichnung vom April 2021 zeigt, dass die Veteran-Markierung bestehen bleibt, während eine Prophezeiung aussteht (E136); sie zeigt nicht, ob ein Exemplar im Deck verblieben ist.

**Beobachtung**　[T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ezme8m/) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [X20 · Catalogue](https://tesl-decks.com/en/cards/forerunner-of-the-pact-sX) · [E136 · YouTube](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

### 412 · Tödlicher Schaden und eine nachfolgende Verstärkung

In 2.2.1 ist für die Karte Unsterblicher Drache ausdrücklich festgelegt, dass tödlicher Kampfschaden vor der Verstärkung +5/+5 verarbeitet wird. Ist der ursprüngliche Schaden tödlich, rettet diese Verstärkung den Drachen nicht. Derselbe Patch schließt Auslösungen von Erschlagen für das Vernichten einer Unterstützung und für das Abwerfen von Karten aus. Für Freistatt der Bruderschaft und Dunkelforst-Brennerin ist eine Korrektur zum Tod des Vernichtenden vermerkt, der genaue Ausgang wird aber nicht offengelegt. In 2.12.1 wurde ein gesonderter Fall korrigiert: Solange ein verbündeter Skooma-Unterboss im Spiel ist, wird der Dieb der Karte Dunkelforst-Brennerin ausgelöst, wenn sie während Erschlagen stirbt.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [U13 · UESP](https://en.uesp.net/wiki/Legends:Slay) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1)

### 413 · Schutzzauber des Spielers und Thalmor-Botschaft

Bei der Karte Eissturm kann, wenn Ancano im Spiel ist, der Schaden, der die Gesundheit mehrerer Ziele übersteigt, den Spieler treffen. In einem Experiment mit Schutzzauber auf dem Spieler berichtet der Autor, dass ein Teil des Schadens durchkam. In einem gesonderten Experiment mit Thalmor-Botschaft erlitt der Spieler keinen Schaden. Die Unterstützung verbietet Schaden durch Aktionen. Schutzzauber schützt vor einer Schadensinstanz. Für die genaue Anzahl der einzelnen Treffer braucht es die Werte bei jedem Schritt.

**Beobachtung**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [V22 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=220s) · [V24 · YouTube](https://www.youtube.com/watch?v=4suuDm8U6_k&t=106s) · [X22 · Catalogue](https://tesl-decks.com/en/cards/thalmor-embassy-ql)

### 414 · Selbstvernichtung und Erschlagen

Seit 2.8 löst eine Kreatur, die sich selbst vernichtet, ihr Erschlagen nicht aus. Prüfe bei einem gegenseitigen Tod die Vernichtung der anderen Kreatur gesondert (A-407). Bei Quecksilber-Armbrust und Schwert des Infernos wird bei der Wahl des Ziels der Träger selbst berücksichtigt. So umgeht zum Beispiel ein gegnerischer Drache mit einem solchen Gegenstand nicht den Schutz durch Großmeisterin Delphine. Eine Aufzeichnung von 2025 zeigt, dass der Zuwachs von Dawnfang sechsmal für Kreaturen gezählt wird, die starben, nachdem sein Träger geopfert worden war (E111).

**Patch**　[Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [B10 · Patch archive](https://legends-decks.com/archives/30437) · [E111 · YouTube](https://www.youtube.com/watch?v=QaTMhM5xX-s&t=8645s)

### 415 · Unverwundbarkeit und verfügbare Ziele

In 2.6 wurde die Auswahl von Kreaturen und Spielern mit Immunität gegen Schaden für Angriffe und Effekte, die nur Schaden zufügen, korrigiert. In 2.7 wurden vorübergehend unverwundbare Karten von den zufälligen Schadenszielen ausgeschlossen. Seit 2.11 ist es, wenn Magierschlächter die einzige Kreatur ist, verboten, die Karten Eissturm, Feuersturm, Plündern und Brandschatzen, Flammenstoß, Flammen des Verräters und Das rote Jahr auszuspielen. Prüfe den Umfang der Immunität und das Vorhandensein anderer Ziele gesondert.

Im Mai 2023 merkten Spieler beiläufig an, dass eine Sturm-Aktion nicht auf einem leeren Spielfeld ausgespielt werden kann, obwohl man mit einem Blitz auf sich selbst zielen kann (E441). Es ist ein Gespräch und kein Test.

Für eine Karte steht dies in den Patchnotizen: Seit 2.10 “Debilitate can no longer be played while the board is empty.” (E555).

**Patch**　[Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E441 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1108340870295605268)

### 416 · Wenn der eigene Letzte Atemzug eine zurückgekehrte Kreatur tötet

Die Karte Fürst der dunklen Krallen mit 8/8 greift die Karte Indoril-Erzmagier mit 6/6 an. Nach dem Schlagabtausch hat der Fürst noch 2 Gesundheit. Laut dem Bericht bringt Erschlagen den Erzmagier auf der Seite des Fürsten zurück. Dann fügt der Letzte Atemzug des gestorbenen Erzmagiers der Seite des Fürsten 6 Schaden zu, einschließlich des zurückgekehrten Erzmagiers. Dessen zweiter Tod fügt seinen früheren Verbündeten in derselben Reihe wiederum 6 Schaden zu. Wäre die erste Welle vor der Beschwörung beendet gewesen, hätte sie den zurückgekehrten Erzmagier nicht töten können. Die Beobachtung legt nahe, dass der erste Effekt die Seite, auf die er gerichtet war, beibehält, wenn die Kontrolle über die Kreatur wechselt.

**Beobachtung**　[K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx) · [K12 · Catalogue](https://tesl-decks.com/en/cards/indoril-archmage-iR) · [B10 · Patch archive](https://legends-decks.com/archives/30437)

### 417 · Verbannen durch Dämmerbrecher

Seit dem 27. Juni 2019 verbannt der Träger der Karte Dämmerbrecher durch Erschlagen den von ihm vernichteten Untoten. Laut einem Bericht vom 7. November gab die Karte Spukender Geist +3/+3, obwohl sie verbannt wurde. Unterscheide bei der Prüfung des Ergebnisses einen Tod mit anschließendem Verbannen von einem durch Verbannen ersetzten Tod. Dieser Fall ist mit zwei Reihenfolgen vereinbar. Die Verstärkung könnte vor dem Verbannen angewendet oder bis zu einer späteren Ausführung zurückgehalten worden sein. Vergleiche mit A-416, wo der Ausgang die Reihenfolge unterscheidet.

Vor diesem Datum, am 04.06.2019, antworteten Spieler, dass das Erschlagen des Trägers nicht ausgelöst wird, wenn Dämmerbrecher einen Untoter vernichtet: Die Vernichtung geschieht durch den Gegenstand (E75). Es gibt keine Aufzeichnung.

Zur Reihenfolge von Vernichtung und Verbannen gibt es die Aussage eines Spielers vom 04.04.2023: Dämmerbrecher löst dennoch Letzter Atemzug aus (E145). Sie spricht für Tod, gefolgt von Verbannen. Es gibt keine Aufzeichnung.

Andere Spieler beschreiben dieselbe Reihenfolge 2019, 2021 und 2022; einer von ihnen nennt ein Video vom 27. Juni 2019, das nicht geöffnet wurde (E198). Im Dezember 2021 schrieb ein weiterer Spieler, das Verbannen ersetze die Vernichtung und Letzter Atemzug werde nicht ausgelöst, und räumte später am selben Tag ein, dass er sich geirrt habe, nachdem der andere Spieler von einem Video gesprochen hatte (E199). Es gibt keine Aufzeichnung, die geprüft wurde.

Im Juni und Juli 2019 verlinkte ein Spieler eine Aufzeichnung (nicht geöffnet) und schrieb, dass Dämmerbrecher Letzter Atemzug nicht umgeht, und ein anderer berichtete, dass Letzter Atemzug seines Skeletal Dragon ausgelöst wurde, obwohl Dämmerbrecher ihn verbannt hatte (E248). Es gibt keine Aufzeichnung, die geprüft wurde.

**Beobachtung**　[K09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dt0hkb/) · [K10 · 2.11 · effective date](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [E145 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/1092854227296079882) · [E198 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [E199 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/923932798132310058) · [E248 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/595816856686821386)

### 501 · Schwellen

Die Standard-Runen entsprechen 25, 20, 15, 10 und 5 Gesundheit. Wenn die Gesundheit erstmals auf eine Schwelle oder darunter fällt, wird die entsprechende intakte Rune vernichtet und gibt normalerweise eine Karte (zur Ausnahme Keine Karten mehr siehe A-507). Das Wiederherstellen von Gesundheit bringt eine Rune nicht von selbst zurück.

**Regel**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [D05 · various](https://legends-decks.com/archives/29038)

### 502 · Die Wahl beim Ziehen

Eine Karte mit Prophezeiung, die man für die Vernichtung einer Rune erhalten hat, kann sofort kostenlos ausgespielt oder in der Hand behalten werden. Ein normales Ziehen derselben Karte gibt diese Möglichkeit nicht. In der Aufzeichnung einer Partie beweist die Kartenrückseite nicht, dass der Spieler eine Prophezeiung erhalten hat.

**Regel**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 503 · Vor der Reaktion des Gegners

Wenn eine gegnerische Rune vernichtet wird, wechseln deine Kreaturen mit Bestiengestalt die Gestalt. Für Gefährten-Herold haben die Entwickler ausdrücklich festgelegt, dass verbündete Werwölfe +1/+1 erhalten, bevor eine Prophezeiung ausgespielt wird. In 1.66 wurde das Glossar präzisiert; in 1.66.1 wurde die Verstärkung korrigiert.

**Patch**　[R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 504 · Nach der Reaktion des Gegners

Gnadenlose Räuberin und Dämmerstern-Heiler erlauben nach den entsprechenden Änderungen, dass eine Prophezeiung vor dem zusätzlichen Schaden beziehungsweise der zusätzlichen Heilung eingreift. Seit 2.10 gilt: Hat der Gegner durch eine Prophezeiung Verstummen auf die Quelle eines solchen After angewendet, wird die Fähigkeit für diese Rune nicht ausgeführt.

**Patch**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 505 · Wer die Rune vernichtet hat

Seit 2.12 löst die Vernichtung einer Rune durch den Schaden einer besonderen Reihe ebenfalls die zutreffenden Reaktionen aus. Prüfe die vollständige Bedingung. Die Formulierungen “a rune is destroyed” und “a friendly creature destroyed a rune” verlangen unterschiedliche Nachweise. Reihenschaden stellt von sich aus nicht die Identität einer Kreatur fest.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [D05 · various](https://legends-decks.com/archives/29038)

### 506 · Mehrere Runen

Ein Treffer von 26 auf 19 überschreitet die Schwellen 25 und 20. Sind beide Runen intakt, gibt es normalerweise zwei Anlässe, eine Karte zu ziehen. Dies ist eine arithmetische Schlussfolgerung; zur Ausnahme bei leerem Deck siehe A-507. Die Reihenfolge zweier Prophezeiungen, Heilung und wiederholter Schaden durch Namiras Ring lassen sich nicht aus der Anzahl der Runen bestimmen.

**Schlussfolgerung**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227)

### 507 · Leeres Deck

Nach Berichten von Spielern vernichtet der Versuch, eine Karte aus einem leeren Deck zu ziehen, eine verbliebene Rune. Gibt es im Moment des Versuchs bereits keine Runen mehr, verliert der Spieler die Partie, sofern er nicht vor der Niederlage geschützt ist (A-511). Allein die Tatsache, dass die letzte Karte entfernt wurde, bedeutet noch keine sofortige Niederlage.

**Beobachtung**　[F01 · Article](https://legends-decks.com/archives/1310) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/)

### 508 · Volle Hand

Normalerweise sind zehn Karten der Bezugswert beim Ziehen. Es sind Fälle mit elf beschrieben, wenn die zehnte eine Doppelkarte war oder der Spieler eine Prophezeiung behalten hat. In Einzelbild P09 sind 100 Karten auf der Hand (siehe A-510). Für Segen von Blattwasser und Bergen ist der Versuch, über das normale Limit hinaus hinzuzufügen, seit dem Mai-Hotfix 2.9.1 unterbunden. Siehe A-509. Übertrage eine bestimmte Beschränkung nicht auf jeden Effekt.

**Beobachtung**　[F01 · Article](https://legends-decks.com/archives/1310) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [F04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/kj8poh/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 509 · Volle Hand vor dem Ziehversuch

Ist die Hand im Moment der Heilung voll, bleibt Segen von Blattwasser im Ablagestapel und versucht nicht zurückzukehren. Es gibt kein neues Ziehen dieses Exemplars, das den Schaden von Ayrenn verursachen könnte. Bergen zieht nur so viele Gegenstände, wie Platz finden. Die Korrektur wurde am 3. Mai 2019 gemeldet; das Archiv datiert sie auf den 4. Mai. Die Veröffentlichung 2.10 vom 28. Mai wiederholt das Ergebnis. Im Zeitraum 3.–4. Mai reicht das Datum eines Videos allein nicht aus.

**Patch**　[L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04 · Patch archive](https://legends-decks.com/archives/31218) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 510 · Hundert Karten auf der Hand

Der Tooltip von Kisel999-OTK zeigt 182 Karten im Deck und 100 auf der Hand. Der Original-Client konnte also einen Zustand mit mehr als zehn Karten anzeigen. Um über eine bestimmte Karte zu entscheiden, stelle fest, welcher Vorgang der Hand etwas hinzufügt. Unabhängig davon beschreibt Solo_mag, wie man die Aktionen von Hannibal Traven behält und Belagerung auf Stros M'Kai durch Therana wiederholt. Das Datum seines Einzelbilds ist laut Bildunterschrift der 6. Dezember 2019; die Veröffentlichung ist auf den 24. April 2023 datiert. Wie die Hundert zustande kamen, ist unbekannt. In einer anderen Aufzeichnung mit demselben Gegner (A-817) hat Solo_mag 79 Karten im Deck und 10 auf der Hand, und die gewählte Aktion wird verbrannt. Das sind verschiedene Spielzustände. Die Zähleranzeige hebt die besondere Prüfung aus A-509 nicht auf.

Im Oktober 2021 sah ein Spieler im russischen Kanal 16 Karten auf der Hand des Gegners, und ein anderer antwortete, dass die Karten von Hannibal Traven und Belagerung über zehn hinaus auf die Hand gelegt werden können. Im November wandte Solo_mag ein, dass die Karten dennoch etwa ab Kartennummer 29, nach einer späteren Zählung ab 32, zu verbrennen beginnen (E70). Diese grobe Grenze stimmt nicht mit den oben genannten 100 Karten überein; die Screenshots wurden nicht geöffnet, und es gibt keine Aufzeichnung.

Ein Spieler in einem anderen Kanal nennt dieselben Wege über zehn hinaus: eine nicht ausgespielte Prophezeiung, Belagerung auf Stros M'Kai (Juni 2020) und Hannibal Traven (März 2022) (E171); 2020 nannte ein anderer Teilnehmer den Weg über Traven einen Glitch. Es gibt keine Aufzeichnung.

Im September 2021 nannte ein Spieler, der mit Hannibal Traven getestet hatte, eine andere Grenze: “The true maximum is 37”, danach verschwindet die hinzugefügte Karte (E195). Das weicht von dem oben genannten Verbrennen etwa ab Kartennummer 29 oder 32 ab (E70); keiner der beiden Werte ist durch eine Aufzeichnung bestätigt.

**Beobachtung**　[P09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17ui4ul/new_stupid_world_record_by_otk_clan/) · [P07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12xvnov/not_a_bug_but_a_feature/) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [E195 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/888872469115576350) · [E171 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/957366134187917363)

### 511 · Vivec und das leere Deck

Vivec schützt bei nicht positiver Gesundheit und beim Ziehen ohne Karten und ohne Runen. In einer Aufzeichnung vom Juni 2019 hat der Spieler 0 Gesundheit, das Deck ist leer, der Client zeigt “Dein Deck ist leer” (auf dem Bildschirm: «Ваша колода пуста»), die Gesundheit bleibt bei 0, und der Spieler spielt weiter Karten aus. In einer Aufzeichnung vom Juli 2019 ohne Vivec geht die Gesundheit bei leerem Deck 10 → 5 → 0, danach verliert der Spieler die Partie. Ansturm-Wachtposten verhindert das nicht. Das Referenz-Wiki UESP beschreibt dasselbe: Ohne Runen wird die Gesundheit auf 0 verringert. Die Abweichung von der Diskussion aus dem Jahr 2023 lässt sich möglicherweise durch eine andere Anfangsgesundheit erklären; das ist nicht überprüft. Vivec verhindert nicht den direkten Sieg des Gegners durch Vereinige die Häuser. Siehe 104.3b, 104.4 und 701.

Ein Spieler, der im April 2018 testete, schrieb, dass unter Vivec bei negativer Gesundheit seine Rune intakt blieb, während das Deck leer war, und dass sie wieder vernichtet werden konnte, sobald seine Gesundheit positiv war, da sie nur so lange außer Reichweite sei, bis die Gesundheit 5 oder mehr erreiche (E274). Screenshots, keine Aufzeichnung, zeigen eine noch leuchtende Rune bei −209 sowie bei −944 mit Keine Karten mehr; sie zeigen nicht, was sie später zerbrach.

Gegenprobe · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**Beobachtung**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [X12 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/151e1g7/) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H23 · Runes](https://en.uesp.net/wiki/Legends:Runes) · [E274 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/440260550220447744)

### 512 · Acht Karten und zweimal Ziehen

Auf der Hand sind acht Karten. Die erste gezogene Karte ist eine Doppelkarte, die zweite eine normale. Nimmt der Effekt beide Karten vor der Aufteilung, ergeben sich zehn Karten, dann elf. Teilt sich die erste rechtzeitig, ist die Hand schon vor dem zweiten Ziehen voll. Beide Ergebnisse werden in der Antwort eines Spielers genannt, allerdings ohne die Namen der Quellen. Für eine bestimmte Karte ist die Reihenfolge vorerst offen.

**Offen**　[Y26 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dmdvkx/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y35 · Developer diary](https://bethesda.net/en-AU/news/dev-diary-double-cards-and-the-art-of-lane-conditions) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/)

### 513 · Wohin die Verstärkung beim Überlauf geht

Wird wegen voller Hand eine Kreatur vernichtet, die ein Seelenriss der zweiten oder dritten Stufe zurückzuholen versucht hat, geht die Verstärkung nicht auf die Kreatur ganz rechts auf der Hand über. Das wurde in 2.7 korrigiert. Vergleiche mit Segen von Blattwasser (A-509), bei dem die Platzprüfung bereits den Rückkehrversuch selbst stoppen kann.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/)

### 601 · Was der Text bezeichnet

Lies zuerst die Bedingung vollständig. Im Original-Client haben die Entwickler den Zeitpunkt After für eine Reihe von Karten ausdrücklich hervorgehoben. When garantiert von sich aus keine Abhandlung vor dem Haupteffekt (A-602). Unterscheide den Zeitpunkt des Ereignisses, die Reihenfolge der Effekte und die Anforderungen an die Quelle (A-609, B-610). Ein einzelnes Wort legt keine allgemeine Reihenfolge zwischen zwei beliebigen Karten fest. Ein Ereignis kann zusätzliche Bedingungen haben, zum Beispiel das Überleben oder die Quelle des Schadens.

**Schlussfolgerung**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran)

### 602 · Text und Verhalten können abweichen

In 1.63 wurde der Text von drei Reaktionen auf Aktionen präzisiert, ohne ihre Funktionsweise zu ändern. Die frühen englischen Formulierungen sind in A-620 rekonstruiert. In 2.4 haben die Entwickler dagegen bei Kantor von Akatosh und Gastwirtin Delphine den Zeitpunkt selbst korrigiert, damit er zum Text passt. Prüfe bei einem alten Clip das Datum beider Änderungen.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 603 · Wer das Ausspielen gesehen hat

Wenn ein Spieler mit einer Aktion Artaeum-Gelehrter oder Lillandril-Hexenmagierin übernimmt, reagiert die neue verbündete Karte nicht auf die stehlende Aktion selbst. Eine Prüfung, wem die Karte in dem Moment gehört, in dem die Aktion endet, reicht allein nicht aus, um dieses Ergebnis vorherzusagen.

**Patch**　[A05 · 2.7](https://legends-decks.com/archives/30865) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 604 · Welche Daten gespeichert werden

Laut Patch 2.10 hält Kantor von Akatosh die Kosten der Aktion fest, wenn sie ausgespielt wird. Zu einer dynamischen Vergünstigung gibt es eine spätere, umstrittene Meldung (B-815). Vergleiche mit dem Verschwinden des Aufschlags in A-818. Der für die Beschwörung verfügbare Platz berücksichtigt das Ergebnis der Aktion. Wenn beide Reihen voll waren, die Aktion einen Platz frei gemacht hat und Kantor von Akatosh im Spiel geblieben ist, verhindert die Tatsache, dass die Reihen anfangs voll waren, die Beschwörung nicht.

**Patch**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 605 · Verschachtelte Aktionen

Verraten erlaubt dir, eine Kreatur zu opfern, um die Aktion erneut auszuspielen. Die Ankündigung von Bethesda erlaubt eine solche Wiederholung. Sie startet keine endlose Folge neuer Angebote von Verraten. Zur Berechnung für die Handwerkerin siehe B-926. Für Fähigkeiten, die auf das Ausspielen achten, zählt jedes Ausspielen einzeln. Unterscheide bei einem Opfer die Reaktion auf das erste Ausspielen von der Möglichkeit, das zweite zu bemerken (B-612). Die genaue Reihenfolge, in der Hannibal Traven eine verschachtelte Belagerung speichert, bleibt offen.

**Regel**　[D06 · various](https://legends-decks.com/archives/29299) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/) · [BT01 · Official](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Official](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now)

### 606 · Priorität innerhalb eines Ereignisses

Die Bedingung einer Fähigkeit und die Reihenfolge, in der sie ausgeführt wird, sind verschiedene Fragen. In 2.4 wurde die überhöhte Priorität der Vernichtung bei Alduin und Mantikor korrigiert. In 2.12 wurde die Reihenfolge von drei Fähigkeiten mit Expertise ausdrücklich geändert. Das genügt für Vergleiche bestimmter Karten. Eine numerische Prioritätsskala ist in diesen Quellen nicht veröffentlicht.

**Patch**　[B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 607 · Ob die Fähigkeit bestehen bleibt

Hebe einen Effekt nicht automatisch auf, wenn die Karte das Spiel verlassen hat. Seit 2.3 unterstützen die Entwickler gesondert eine gezielte Beschwörung, wenn die Quelle das Spiel verlässt, bevor die Fähigkeit abgehandelt wird. Rudelführer hat einen eigenen Fall eines fortbestehenden Effekts. Bei einer After-Fähigkeit, die auf eine Rune reagiert, ist das Ergebnis nach Verstummen das Gegenteil. Das sind verschiedene Ereignisse und verschiedene Arten, eine Fähigkeit zu verlieren.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 608 · Wie man eine Entscheidung trifft

Notiere die Version, den Ausgangszustand, die Aktion, wer sie ausgeführt hat und was sich geändert hat. Benenne gesondert die Daten, die beim Ausspielen der Karte bekannt sind, und die Bedingungen, die später geprüft werden müssen. Ordne nur diejenigen Effektpaare, für die es eine Grundlage gibt. Führen zwei zulässige Reihenfolgen zu verschiedenen Ergebnissen, lass die Frage offen.

**Schlussfolgerung**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 609 · Wie man Zeitpunkt und Priorität unterscheidet

Frage in einer Analyse, ob der Gegner eine Gelegenheit zum Eingreifen erhalten hat. Finde dann heraus, welche der Effekte ausgeführt werden können und in welcher Reihenfolge. Prüfe schließlich die Bedingungen der bestimmten Karte, wenn die Quelle das Spiel verlässt. Dies sind Fragen für die Analyse, keine Beschreibung des Codes. In 2.4 haben die Entwickler gesondert Kantor von Akatosh und Gastwirtin Delphine an den Zeitpunkt After angeglichen und die überhöhte Priorität der Vernichtung gesenkt. Daher darf die Bedeutung von After nicht auf die zwei Runenkarten beschränkt werden. In 2.10 ist Verstummen durch eine Prophezeiung ausdrücklich für Runen genannt. Eine allgemeine Regel der Aufhebung beim Tod folgt daraus nicht.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC02 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455594640244867215) · [DC03 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

### 613 · Was bleibt vom ursprünglichen Schurspitzen-Drache?

In 2.7 wurde eine Situation korrigiert, in der die Aura der alten Karte Schurspitzen-Drache nach Dunkle Wiedergeburt weiterhin die Beschwörung der neuen Karte beeinflusste. Im selben Patch stehen die früheren Gegenstände von Waffenmeister bereits seiner neuen Beschwörung zur Verfügung. Daraus folgt, dass verschiedene Eigenschaften einer Spielsituation unabhängig voneinander geprüft werden. Für den Fall Kantor von Akatosh sind das Gründe, das Original vom Exemplar zu unterscheiden, doch dieser Patch klärt nicht, ob ein bereits ausgelöstes After bestehen bleibt.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 614 · Gewählte Verknüpfung, Fortschritt und ausstehende Beschwörung

In 2.12 hörte das Stehlen von Zumog Phoom auf, die Verknüpfung mit der gewählten Kreatur zu lösen. Seit 2.4 setzt das Verlassen des Spiels durch die Quelle die Schatzsuche zurück. Für eine gezielte Beschwörung ist seit 2.3 gesondert vorgesehen, dass sie auch wirkt, nachdem die Quelle das Spiel verlassen hat. In 2.4 wurde ein Fall korrigiert, in dem zwei Exemplare von Albtraumbringer gleichzeitig ausgelöst wurden: Das zweite wurde verwandelt, bevor seine Beschwörung genutzt wurde, und hinterließ einen visuellen Effekt ohne Ergebnis. Der Patch enthält nicht den vollständigen Ablauf nach der Korrektur.

**Patch**　[Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y31 · Catalogue](https://tesl-decks.com/en/cards/bringer-of-nightmares-ct)

### 616 · Eine Beschwörung auslösen, ohne die Karte erneut auszuspielen

Ulfrics Aufstand löst die Beschwörung jeder deiner Kreaturen aus. Patch 2.8 erwähnt ausdrücklich das gemeinsame Auslösen von Thadon und Syl. Bei Großkönig Emeric beeinflusst in 2.11 die Anzahl der Schutzzauber vor der erneuten Aktivierung den neuen Schaden. Das ist eine andere Frage als die nach dem Erhalt von Daten zwischen Beginn und Abschluss einer einzelnen Beschwörung. In der in A-817 analysierten Aufzeichnung hat der Autor Ulfrics Aufstand bestätigt, und nach der Suche nach einer Aktion erscheint auf dem Bildschirm eine Eingabeaufforderung zu Verraten für Ulfrics Aufstand selbst. Der Beginn des Ausspielens blieb außerhalb des Bildes.

**Schlussfolgerung**　[Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z16 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Z17 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP)

### 620 · Vier identische Bedingungen vor 1.63

cards.json nennt als Datenstand den 28. Februar 2017. Die Veröffentlichung vom 24. März liegt vor 1.63. Kristallturm-Handwerkerin, Artaeum-Gelehrter, Lillandril-Hexenmagierin und Auridon-Paladin haben When you play an action. In der Änderung vom 5. April erhielten die ersten drei After ohne Änderung der Mechanik. In der späteren Tabelle behält Auridon-Paladin When. Für die Handwerkerin ist das Ergebnis bei einem tödlichen Eissturm bekannt. Für Artaeum-Gelehrter und Lillandril-Hexenmagierin genügt die Textänderung allein nicht, um zu entscheiden, ob der äußere Effekt beim Tod eintritt. Zu den Zeitmarken der alten Aufzeichnungen siehe B-921.

**Schlussfolgerung**　[J01 · Catalogue](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J02 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3AListe_aller_Karten_%28englisch%29) · [J03 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [A08 · Patch archive](https://legends-decks.com/archives/29695)

### 621 · Was die beiden Korrekturen am Markt ausschließen

In 1.62 hörte ein auf Kosten von null vergünstigter Markt der Schwindler auf, durch sein eigenes Ausspielen ausgelöst zu werden. Seit 1.65.1 holt sich ein kostenloser Segen von Blattwasser nicht selbst durch die Heilung vom Markt der Schwindler zurück, die genau diese Karte verursacht hat. Ein anderes Exemplar im Ablagestapel kann zurückkehren. In einer Nachricht vom 23. August 2019 erklärt ein Spieler, warum die zweite Karte nötig ist. Diese Fakten begrenzen das Ergebnis. Sie erlauben nicht zu bestimmen, ob der erste Segen von Blattwasser im Moment der Heilung den Ablagestapel bereits erreicht hatte. Prüfe nach A-509 gesondert, ob die Hand voll ist.

**Patch**　[J04 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 701 · Eigene Beschwörung und ein äußerer Effekt

Bei Gefallener Drache wird zuerst der Schutzzauber von Löwengarde-Stratege angewendet, dann seine Beschwörung. Bei Tapferer Verbündeter berücksichtigt die Prüfung von Ost-Kaiserliche Handwerkerin die Gesundheit nach der Verstärkung durch die eigene Beschwörung von Tapferer Verbündeter. Der Patch sagt nicht, ob sich dabei die zeitliche Reihenfolge geändert hat. Die allgemeine Regel “der eigene Effekt kommt immer zuerst” ist bereits durch das Beispiel Gefallener Drache widerlegt. Falls sich die Reihenfolge bei Tapferer Verbündeter geändert hat, widerlegt das Paar auch die umgekehrte Regel “der externe Effekt kommt immer zuerst”. Siehe 605.2, 605.2b und B-937.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 702 · Weitere Prüfungen beim Beschwören

Hoch-Hrothgar wird nach den Effekten von Uhrwerkdrache und Thane von Rift verarbeitet. Diener-Mechanoide, Nixhund-Mechanoid und Kagouti-Mechanoid berücksichtigen eine neutrale Karte, die erschaffen wird, wenn sie beschworen werden. Dadurch hängt das Zusammenspiel mit Korsarenschiff vom Zeitpunkt der Prüfung ab.

**Patch**　[S05 · 2.7](https://legends-decks.com/archives/30865) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [S02 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 703 · Gleichzeitiges Beschwören

Werden mehrere Karten gleichzeitig beschworen, gilt für Flammenspeerdrache eine von ihnen als die zuletzt beschworene. Der Patch sagt nicht, wie sie sich aus Koordinaten, Zeitpunkt des Ablegens oder Reihenfolge im Deck bestimmen lässt. Für die vollständige Vernichtung voller Reihen wurde die Anzahl der Beschwörungen durch Feldlager gesondert korrigiert.

**Patch**　[U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 704 · Schatzsuche

Die Kreatur prüft das Ziehen in deinem Zug. Die Liste kann über mehrere Züge hinweg erfüllt werden. Die Belohnung wird einmal gegeben. Hat die erste von zwei Karten eines Ziehens die Liste erfüllt, wartet die Belohnung auf die zweite Karte. Das Ereignis, dass die Bedingung erfüllt ist, geht der Belohnung selbst voraus. Zum Zurücksetzen des Fortschritts, wenn die Quelle das Spiel verlässt, siehe A-614.

**Regel**　[D06 · various](https://legends-decks.com/archives/29299) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 705 · Schrei, Verstärken und Verehren

Ein Schrei ist eine Aktion. Wird er ausgespielt, erhöht sich die Stufe der anderen Exemplare, bis zur dritten. Jede einzelne Schadensinstanz am Gegner erhöht den entsprechenden Effekt von Verstärken für diesen Zug. Verehren gibt die Möglichkeit, beim Ausspielen für einen zusätzlichen Effekt extra zu bezahlen.

**Regel**　[U23 · Shouts](https://en.uesp.net/wiki/Legends:Shouts) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U17 · Empower](https://en.uesp.net/wiki/Legends:Empower) · [U22 · Exalt](https://en.uesp.net/wiki/Legends:Exalt)

### 706 · Zunehmend, Abnehmend und Ränke

Im normalen Zyklus ist Zunehmend in einem ungeraden Zug aktiv, Abnehmend in einem geraden Zug. Für Ränke muss früher im selben Zug eine andere Karte ausgespielt worden sein. Das bloße Erscheinen einer Kreatur durch einen Effekt beweist nicht, dass eine neue Karte ausgespielt wurde.

**Regel**　[U21 · Wax and Wane](https://en.uesp.net/wiki/Legends:Wax_and_Wane) · [D06 · various](https://legends-decks.com/archives/29299) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 707 · Gegenstände und Mobilisieren

Ein ausgespielter Gegenstand gibt dem Träger die Werte und Schlüsselwörter, die er verleiht. Mobilisieren erlaubt dir, einen Gegenstand in eine leere Reihe auszuspielen, einen 1/1 Rekruten zu beschwören und ihn damit auszurüsten. Hier wird eine Karte vom Typ Gegenstand ausgespielt, anders als beim Ausrüsten durch eine Unterstützung, die bereits im Spiel ist.

**Regel**　[D06 · various](https://legends-decks.com/archives/29299) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 708 · Freier Platz für eine automatische Beschwörung

Bei Beschwörungs-Gelehrter erlaubt Patch 2.2.1 ausdrücklich, dass Frostatronach in der benachbarten Reihe erscheint, wenn die eigene Reihe voll ist. Bei Hist-Hain mit zwei vollen Reihen wurde das nutzlose Opfer zu Beginn des Zugs korrigiert. Versuche nicht, aus diesen beiden Korrekturen ein allgemeines Verfahren zur Wahl der Reihe abzuleiten.

Für den alten Client (Dire Wolf) schrieben Spieler 2016 (Beta) und 2017, dass Effekte, die in jede Reihe beschwören, das Exemplar für eine volle Reihe verlieren, statt es zu verschieben (E365). Keine Aufzeichnung.

Zwei Aussagen von Spielern berühren dies. Am 30.09.2018, vor dem Patch, berichtete einer, dass Beschwörungs-Gelehrter nicht mehr in die andere Reihe beschwor. Im Mai 2019 schrieb ein anderer, dass jeder Beschwörungseffekt die andere Reihe nutzt, wenn die eigene voll ist, und nichts beschwört, wenn beide voll sind (E71). Es gibt keine Aufzeichnungen.

Ebenfalls von 2018: Eine Zeile aus Patchnotizen, die ein Spieler im Mai 2018 einfügte, schickt die Kreatur von Genius Pathmage in die andere Reihe, wenn die eigene voll ist (E267), und beim Start von Client 2.0 schrieben Spieler, dass Aktionen wie Conscription Kreaturen ohne Platz in den Ablagestapel schickten (E287), ein Fehler, der laut den am 29.09.2018 eingefügten Patchnotizen zu 2.1 (Nachricht 495585220398022668) für Tullius’ Conscription behoben wurde. Das erste betrifft eine Karte, das zweite einen Fehler beim Start.

Berichte von Spielern nennen auch Adoring Fan: Solo_mag beschrieb einen endlosen Zug, wenn die Fans zusammen mit anderen Karten zurückkehren. Seine Aufzeichnung zeigt, dass der Zug etwa ab 2:28 nicht voranschreitet, während noch mehrere Minuten lang Kreaturen verschwinden und wieder erscheinen; eine zweite Aufzeichnung von ihm zeigt keinen Fehler, und die Ursache ist nicht festgestellt (E419). Im Januar 2025 erinnerte er sich, dass das Spiel denselben Zug wiederholte, wenn 9 Karten auf einmal erscheinen mussten (E420); dafür gibt es keine Aufzeichnung. Im Februar 2024 merkten er und ein anderer Spieler an, dass die Rückkehr einer von Alfiq Illusionist versteckten Kreatur ebenfalls einen freien Platz braucht und dass sich der Illusionist nicht selbst verstecken kann; eine damals gemachte Aufzeichnung zeigt, dass die Eingabeaufforderung bei einem zurückgebrachten oder kopierten Illusionisten erneut kommt, und prüft diese beiden Punkte nicht (E436).

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E267 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/441602234841694208) · [E287 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/495085796085334017) · [E365 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/312809538799665164) · [E419 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1025361059445489746) · [E420 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1334435162758578228) · [E436 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1211243700957483018)

### 709 · Wahnsinniger Bube außerhalb des Spiels

Laut 2.7 gibt der Erhalt eines Schlüsselworts, das Wahnsinniger Bube bereits hat, ihm kein weiteres +1/+1. Ein neues Schlüsselwort kann die Verstärkung außerhalb des Spiels geben. In 2.7 wird ein bekanntes Problem mit Echo von Akatosh beim Ziehen einer Doppelkarte gesondert vermerkt. In 2.8 wurde der Erhalt von +1/+1 korrigiert, wenn während des Ziehens ein Schlüsselwort verliehen wird. Für ein Video mit dieser Kombination ist der Stichtag 21. März 2019 von Bedeutung.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

### 710 · Einmarschieren nach den Herbstkorrekturen

Gibt es kein Tor ins Reich des Vergessens, wird ein Tor in der rechten Reihe beschworen. In der späten Beschreibung wertet Einmarschieren ein Tor der höchsten Stufe auf. Spieler diskutierten die Korrektur dieses Verhaltens am 21. November 2019. Gesondert wird am 31. Oktober die Rückkehr auf Stufe 1 beim Verlassen des Spiels und beim Kopieren beschrieben. Die normalen Kosten des Tors wurden zu 3. Meldungen vom Oktober aus der Zeit vor der Korrektur halten fest, dass die Stufe auf der Hand erhalten blieb. Für Tore derselben Stufe nennt der offizielle Beitrag vom 21. November 2019 die Reihenfolge: “If you have multiple Oblivion Gates at the same level, Invading will upgrade the gate in the right-most lane. If you have multiple gates in the same lane, Invading will upgrade the left-most gate.” Eine Aufzeichnung dieser Wahl wurde nicht gefunden.

Eine Aufzeichnung vom August 2020 zeigt den Text eines Tors der Stufe 4, “Immune to Silence. Permanently Shackled.”, und den Hinweis zu den Stufen: +1/+1 für beschworene Daedra und +0/+2 je Stufe für das Tor ab Stufe 2, die Verringerung um 1 ab Stufe 3, Schlüsselwörter ab Stufe 4 (E530). Aussagen von Spielern ergänzen Folgendes; keine hat eine eigene Aufzeichnung. Ein Tor kann nicht Verstummt werden (Oktober 2019, Februar 2020; E142). Ein durch die Karte Verhaftung genommenes Tor behielt seine hohe Stufe für seinen neuen kontrollierenden Spieler (Oktober 2020; E143; der Screenshot zeigt ein beschädigtes 0/13-Tor auf seiner Seite, nicht die Übernahme). Im Oktober–November 2019 wurden die Stufen wie folgt nacherzählt: ein 0/4, das verbündeten Daedra +0/+1 gibt; jede Aufwertung gibt 2 Gesundheit hinzu; +1/+1 auf Stufe 2; außerdem eine Kostenverringerung um 1 auf Stufe 3; zufällige Schlüsselwörter ab Stufe 4; und die Verringerungen mehrerer Tore addieren sich (E144).

Ein Entwickler von Sparkypants, [participant 23], erklärte am 6. Oktober 2019, dass ein Exemplar eines Tors dessen aktuelle Stufe behält, “Copying a lvl 2 0/6 with doppel makes a second lvl 2 0/6.” (als Karte wird Doppelgänger angenommen), und dass ein Tor nicht aus dem Zufallspool kommt: “Can you pull a gate from the rng pool? If that's what you are asking, nope.” (E160). Die Aussage ist älter als die oben angeführte Beschreibung vom 31. Oktober, nach der ein Tor beim Kopieren auf Stufe 1 zurückkehrt; sie ist daher kein Beleg dafür, wie das Kopieren nach dieser Änderung funktioniert. Es gibt keine Aufzeichnung.

Weitere Berichte von Spielern, keiner mit Aufzeichnung. Vor der Korrektur vom 21. November 2019 wertete ein Einmarschieren jedes Tor ins Reich des Vergessens auf dem Spielfeld auf (Oktober und November 2019; 2021 aus der Erinnerung berichtet; E205). Unexpected Arrival gibt eine Karte nach der Stufe des Tors ins Reich des Vergessens; ein Spieler sah, dass die Karte auf Stufe 20 nicht über Kosten 12 hinausging, was er für Iron Atronach hielt (Oktober 2019; E206; sein Screenshot zeigt den Text mit Kosten 12, Iron Atronach und ein 0/42-Tor). Ein durch Miraak gestohlenes Tor ins Reich des Vergessens hoher Stufe gab den beschworenen Atronach-Kreaturen weiterhin Schlüsselwörter (Dezember 2019; E207), im Einklang mit E143. Ein durch die Karte Eine neue Ära in ein Deck gemischtes Tor ins Reich des Vergessens hat keine Stufe (November 2023; E208). Ist die rechte Reihe voll, kommt das Tor ins Reich des Vergessens in die linke (Oktober 2019; E209).

Der Artikel der Entwickler vom 27. September 2019, vor der Veröffentlichung von Jaws of Oblivion, erklärt: “When you Invade, if you don’t have an Oblivion Gate, you summon one in the right lane.” Jedes weitere Einmarschieren wertet das Tor um zwei Gesundheit und eine Fähigkeit auf: Stufe 1 gibt einem beschworenen Daedra +0/+1, Stufe 2 +1/+1, Stufe 3 außerdem um 1 geringere Kosten, Stufe 4 außerdem ein zufälliges Schlüsselwort, Stufe 5 zwei zufällige Schlüsselwörter, und nach Stufe 5 erhält das Tor weiterhin zwei Gesundheit und ein weiteres Schlüsselwort. Ein Tor kann nicht angreifen (E396). Dies ist die offizielle Quelle für die oben nacherzählten Stufen; die Änderungen vom 31. Oktober und 21. November 2019 sind jünger als der Artikel.

Spieler erinnerten sich 2022, dass vor den Korrekturen ein Tor seine Stufe behielt, wenn es auf die Hand zurückkehrte, dass sich Tore stapelten und 0 kosteten (E439). Dies sind Erinnerungen Jahre später, teils vom Hörensagen; bei der Stufe stimmen sie mit E205 überein.

**Beobachtung**　[Y18 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/di5tti/) · [Y19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dpojow/) · [Y20 · Catalogue](https://legends-decks.com/archives/29281) · [Y21 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzlt7p/) · [Y22 · Catalogue](https://legends-decks.com/archives/29067) · [E56 · Discord](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539) · [E142 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/632101306848509973) · [E143 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/761692849242243142) · [E144 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/646641965479493643) · [E160 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/630210495604850698) · [E205 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631280347514011658) · [E206 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/634591697665261568) · [E207 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/657325313809842188) · [E208 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1178672390016880651) · [E209 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631183145168797716) · [E396 · 2019](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [E439 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1045996469867511848) · [E530 · Twitch](https://clips.twitch.tv/KathishBlazingChowderSoBayed)

### 801 · Warum rettet sich die Handwerkerin nicht selbst?

Du hast eine 3/3 Kristallturm-Handwerkerin ohne Schutzzauber. Du spielst Eissturm aus. Die 3 Schaden töten die Handwerkerin, bevor sie +1/+1 erhält. Dieses Ergebnis ist direkt in der Beschreibung von 1.63 angegeben. Die alte Formulierung mit When im Screenshot ändert es von sich aus nicht.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443)

### 802 · Wen verstärkt die Kavallerie?

Du hast Gildentreue Silberzunge und Gildentreue Kavallerie. Der Gegner hat eine normale 2/2 Kreatur. Die Bedingung von Expertise ist erfüllt. Du stimmst dem Tausch zu. Greift nichts anderes ein, ist die erhaltene Kreatur zum Zeitpunkt des +1/+1 bereits verbündet und wird zu 3/3. Der Patch bestätigt die Reihenfolge, während 3/3 eine Schlussfolgerung aus den Texten ist.

**Schlussfolgerung**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 803 · Warum sucht Kantor von Akatosh nach einer Zehn?

Belagerung auf Stros M'Kai wird zu Kosten von 10 ausgespielt und bringt Sehts Meisterwerk ins Spiel. Das Deck enthält eine passende Kreatur mit Kosten 10, und ein Platz ist frei. Kantor von Akatosh verwendet 10. Die Meldung vom Mai über Roter Bramman mit Kosten 9 beschreibt einen Fehler vor 2.10. Sie widerlegt die spätere Regel nicht.

**Schlussfolgerung**　[A06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bl6pvg/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 804 · Wie viel geht durch den Verteidiger hindurch?

Die Macht des Angreifers ist 5, und er hat Tödlich und Durchbrechen. Das Ziel hat noch 3 Gesundheit. Ohne Schutzzauber erleidet der Gegner 2, nicht 4. Mit Schutzzauber auf dem Ziel erleidet der Gegner 0. Im ersten Fall kann Dieb des Angreifers ausgelöst werden. Im zweiten gibt es keinen übertragenen Schaden.

**Schlussfolgerung**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [D06 · various](https://legends-decks.com/archives/29299)

### 805 · Wie unterscheidet man Fluch von Schaden?

Die Kreatur ist 4/4. Nach einem Fluch mit −1/−1 und einmal normalem Schaden ist sie 3/2. Heilen ergibt 3/3. Wird dann Verstummen angewendet, verschwindet der Fluch, und die Werte werden zu 4/4. Beide Zahlen sind für die Prüfung von Bedeutung.

**Schlussfolgerung**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal)

### 806 · Was hebt eine Runenreaktion auf?

Ein Angriff, der die Gesundheit von 26 auf 25 bringt, vernichtet eine Rune. Es gibt eine Gnadenlose Räuberin. Bei erfolgreichem Verstummen durch eine Prophezeiung und ohne weitere Effekte bleibt der Gegner bei 25. Ohne Reaktion fügt die Gnadenlose Räuberin einen weiteren Schaden zu, auf 24. Dies ist eine Schlussfolgerung aus den Korrekturen; eine gesonderte Aufzeichnung dieser Partie gibt es nicht.

**Schlussfolgerung**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 807 · Was bleibt nach gegenseitigem Tod?

Rudelführer fügt durch Durchbrechen überschüssigen Schaden zu und stirbt durch den zurückgeschlagenen Schaden. Wurde Dieb ausgelöst und gibt es einen Platz, erscheint Junger Wolf. In Patch 2.13 wird diese Situation direkt genannt. Bei Veteran wäre das Ergebnis anders, weil dort das Überleben Teil der Bedingung ist.

**Patch**　[B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 808 · Expertise durch Korsarenschiff?

Die Unterstützung ist seit dem vorherigen Zug im Spiel. In diesem Zug hat der Spieler nur eine Kreatur ausgespielt, die von der Unterstützung einen Gegenstand erhalten hat. Das erfüllt die Bedingung von Expertise nicht. Spielt der Spieler stattdessen selbst einen Gegenstand mit Mobilisieren aus, ist die Bedingung erfüllt.

**Schlussfolgerung**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [D06 · various](https://legends-decks.com/archives/29299)

### 809 · Ayrenn und zwei Exemplare von Segen von Blattwasser

Auf der Hand sind zehn Karten, darunter Ayrenn, Dominion-Königin. Die einzigen Aktionen in deinem Ablagestapel sind zwei Exemplare von Segen von Blattwasser. Du spielst Ayrenn aus, und auf der Hand sind neun Karten. Die Beschwörung nimmt ein Exemplar, und die Hand ist wieder voll. Wenn nichts es verhindert, fügt Ayrenn 1 Schaden zu und heilt durch Entzug. Das zweite Exemplar bleibt gemäß A-509 im Ablagestapel. Insgesamt ist es ohne weitere Reaktionen ein Schaden. Beginne zum Vergleich mit neun Karten. Nach der Beschwörung sind neun auf der Hand, das zweite Exemplar findet Platz und gibt eine weitere Auslösung. Insgesamt zwei Schaden. Dies ist eine Berechnung aus den Regeln, ohne dass die Exemplare von Segen von Blattwasser selbst ausgespielt werden. Es wird angenommen, dass Runen und andere Effekte die Spielsituation nicht ändern.



Spieler in Discord beschrieben die Schleife am 26. April und 2. Mai 2019: Sie ignorierte die Runen und lief weiter, nachdem der Zugtimer abgelaufen war, wobei zwei meinten, ein Effekt stoppe in diesem Moment, einer davon unsicher, und ein anderer antwortete, dass er das derzeit nicht tue (E250). Ob der andere Spieler aufgeben konnte, ist dort umstritten: einer sagte nein, andere, dass Verlassen oder Kapitulieren möglich bleibe. Im selben Gespräch wurde die Schleife als unbeabsichtigt und kurz vor einem Hotfix bezeichnet, und am 03.05.2019 wurde ein Hotfix für Segen von Blattwasser angekündigt; was er änderte, ist nicht gesehen worden (E250). 104.1a wird nicht geändert. Es gibt keine Aufzeichnung.

**Schlussfolgerung**　[L10 · Catalogue](https://legends-decks.com/archives/29307) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [E250 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/571405038162018328)

### 810 · Dieb ohne Angriff

Eine Kreatur mit Dieb fügt dem Gegner selbst mit ihrer eigenen Fähigkeit 1 Schaden zu, außerhalb eines Angriffs. Laut dem Client-Tooltip im zweiten Einzelbild von P11 genügt das für die Bedingung von Dieb. Wurde derselbe Schaden durch eine gesonderte Aktion des Spielers zugefügt, hat die Kreatur kein eigenes Schadensereignis. Um diese Fälle in einer Aufzeichnung zu unterscheiden, prüfe die Quelle des Schadens und die Veränderung durch Dieb. Das Einzelbild enthält den Tooltip; die Partie selbst zeigt es nicht.

**Schlussfolgerung**　[P11 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1idozo7/thats_it/)

### 812 · Kann eine Prophezeiung den Angreifer wählen?

Feuerkobold vernichtet mit dem zusätzlichen Schaden aus seinem Angriff eine Rune. Der Gegner erhält eine gezielte Prophezeiung. Nach der Korrektur in 2.4 verhindert die laufende Phase des Angriffs von sich aus nicht, Feuerkobold zu wählen, wenn er ein zulässiges Ziel ist. Entscheide gesondert, was mit dem Hauptschlag geschieht, wenn der Angreifer entfernt wurde. Der Patch beantwortet nur die Frage, ob das Ziel verfügbar ist.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [DC17 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467133569871773778)

### 813 · Flammenpeitsche und Magister

Angenommen, Flammenpeitsche fügt 2 Schaden zu und heilt um 2. Das Ziel hat 5 Gesundheit, es gibt keinen Schutzzauber, und Abtrünniger Magister bleibt im Spiel. Nach der ersten Instanz hat das Ziel 3 Gesundheit. Laut der Beschreibung des Spielers fügt Abtrünniger Magister 2 weitere zu, und dem Ziel bleibt 1. Die Heilung beträgt 2, einmal. Das Beispiel trennt zusätzlichen Schaden von einem wiederholten Ausspielen der gesamten Aktion. Zu den Bedingungen, unter denen im Original-Client das Verlassen des Spiels durch Abtrünniger Magister zu prüfen ist, siehe B-910.

**Schlussfolgerung**　[DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [X21 · Catalogue](https://tesl-decks.com/en/cards/dragonfire-wizard-yR)

### 814 · Zwei Gegenstände und eine Animation

Eine Kreatur hat zwei Exemplare von Gabel der Gänsehaut. Sie führt Erschlagen aus. Bei genügend Platz auf der Hand und sechs verfügbaren Karten ergeben zwei Fähigkeiten zu je drei Karten sechs Karten. Der Leiter des Experiments berichtet genau dieses Ergebnis, obwohl er nur eine charakteristische Animation bemerkte. Zuverlässiger ist es, die Auslösungen anhand der Anzahl der Karten davor und danach zu zählen.

**Beobachtung**　[V23 · YouTube](https://www.youtube.com/watch?v=gFXVJt0QYTU&t=317s) · [X18 · Catalogue](https://legends-decks.com/archives/29095)

### 816 · Fluch und das Entfernen einer positiven Verstärkung

Nach einem Fluch bleibt von einer 3/3 eine 2/2 mit verringertem Maximum. Laut dem Bericht eines Spielers kann Widerrufen eine Karte geben, obwohl die Heilung den dritten Punkt nicht zurückbringt. Verstummen entfernt den Fluch und stellt 3/3 wieder her. In einem anderen Bericht endet Junges Mammut nach 2 Schaden, einer Verstärkung von +2/+2 und Verstummen bei 4/4. Für eine solche rein positive Verstärkung ist eine Begrenzung der aktuellen Gesundheit auf das Basismaximum mit der Beobachtung vereinbar. Übertrage dieses Modell nicht auf gemischte Effekte.

**Beobachtung**　[Y27 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d6j8gp/) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [Y28 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzpda7/) · [U09 · UESP](https://en.uesp.net/wiki/Legends:Heal)

### 817 · Sonne-im-Schatten und Abgeschworener Führer

Zu Beginn von V25 ist Sonne-im-Schatten bereits auf der Hand. Bei 00:10–00:16 erklärt der Spieler, dass er die Karte mit dem Reikmann zu Kosten von zwei Magicka zurückgeholt hat. Der Zeiger von der Karte auf der Hand ist auf einen 5/5 Abgeschworener Führer gerichtet. Bei 00:16–00:17 erscheinen Ketten auf Abgeschworener Führer, und eine Liste von Aktionen öffnet sich. Bei 00:35,7 wählt der Spieler Hexer-Negierung. Die Karte wird bei voller Hand verbrannt (00:38–00:39). Dann bietet der Client an, Ulfrics Aufstand durch Verraten zu kopieren. Der Spieler trifft also, nachdem die Quelle das Spiel verlassen hat, noch eine Entscheidung, die das Ergebnis beeinflusst. Das ist ein starkes Indiz dafür, dass eine gezielte Beschwörung gemäß 2.3 weiterläuft. Die Grenzen der Schlussfolgerung stehen in B-915.

**Beobachtung**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP) · [Z02 · Catalogue](https://tesl-decks.com/en/cards/forsworn-guide-gF) · [Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 818 · Schwimmt-in-der-Nacht und der verschwindende Aufschlag

Laut 2.9 erhält Schwimmt-in-der-Nacht die Verstärkung nicht, wenn eine ursprünglich kostenlose Karte, die teurer geworden ist, selbst die Quelle des Aufschlags auf die Hand zurückbringt. Ein Beispiel aus den Kartentexten, ohne weitere Modifikatoren, ist Verdammt knapp mit Kosten 0 + 2, ausgespielt auf deinen eigenen Kultist der Verdorrten Hand. Nach der Rückkehr verschwindet der Aufschlag, und für dieses Ausspielen ist kein +1/+1 fällig. Die Namen des Paares sind rekonstruiert. Sowohl eine Prüfung der Bedingung beim Ausspielen als auch eine späte Prüfung der gespeicherten Kosten erklären das Ergebnis. Der Patch schließt eine Neuberechnung allein aus dem endgültigen Spielfeld aus. Schwimmt-in-der-Nacht selbst bleibt im Spiel.

**Schlussfolgerung**　[Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [Z12 · Catalogue](https://tesl-decks.com/en/cards/withered-hand-cultist-rW) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1001 · Woher die Karte kommt

Stelle für jeden Effekt fest, woher er die Karte nimmt. Kantor von Akatosh sucht eine Kreatur im Deck, Hochfels-Beschwörerin erschafft eine Karte auf der Hand, und Beschwörungslehrer reagiert auf eine Beschwörung, die bereits stattgefunden hat. Alfiq-Beschwörerin prüft den Typ der verzehrten Karte und wählt zwischen zwei festgelegten Ergebnissen. Um die Zugehörigkeit zu einem Zufallspool zu beweisen, muss man eine Ausgabe von genau dem untersuchten Effekt sehen.

**Schlussfolgerung**　[X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [Y12 · Catalogue](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1002 · Wer als Atronach gilt

Im Juni 2017 beschrieb Bethesda die Verdopplung von Lava-Atronach, von Sturmatronach aus Dunkle Spalte und von Fleischatronach mithilfe von Beschwörungslehrer. Im Juli 2024 schrieb Solo_mag, dass der Orb of Vaermina Karten aus der ursprünglichen Deckliste nimmt und nicht aus dem verbliebenen Deck (E435). In 2.8 erhielt Zunderfliegen-Golem den Typ Atronach, und Atronach-Karten begannen, diesen Typ anzuzeigen. Später beschrieb ein Spieler die Verdopplung von Zunderfliegen-Golem. In 2.14 wurde die Hervorhebung aller Atronachen beim Verzehren durch Alfiq-Beschwörerin korrigiert. Verzehrt Alfiq-Beschwörerin einen Atronach, beschwört sie Sturmatronach statt der Karte Flammenatronach. Die Hervorhebung zeigt, was für die Wahl geeignet ist. Daraus folgt nicht, dass Zunderfliegen-Golem durch Hochfels-Beschwörerin erscheinen kann.

**Regel**　[Y01 · Original](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cec9sa/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1004 · Was der Süßkringel verrät

Findet Kantor von Akatosh keine passende Kreatur im Deck, kann ein besonderer Süßkringel erscheinen. Er hat Kosten 1 und die Werte 0/1. Die Null bezeichnet die Macht. Die Kosten der Suche lassen sich aus dieser Karte nicht rekonstruieren (B-815). Bei Wabbajack ist die Lage anders. In 2.6 haben die Entwickler Süßkringel direkt in die Liste der möglichen Ergebnisse der Verwandlung aufgenommen. Stelle in einer Aufzeichnung zuerst fest, welcher Effekt genau ausgelöst wurde.

**Schlussfolgerung**　[Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1005 · Wann Uralter Riese erscheint

Patch 2.14 beschreibt zwei Fälle. Gibt es für Teilesammler keine passende neutrale Kreatur, beschwört er Uralter Riese und berücksichtigt dabei die Anzahl der Auslösungen von Dieb. In der Reihe Wahnsinn verwandelt sich eine Kreatur mit Kosten 12 nach Dieb in Uralter Riese mit Kosten 13. Die Kosten können auch weiter steigen. Diese Beispiele legen keine allgemeine Kostenobergrenze für andere Effekte fest.

**Patch**　[Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 622 · Drei Erklärungen für When und After

Verglichen werden drei Modelle. Das erste stammt aus Solos ursprünglichem Dokument (die Datei When and After TESL.docx im Ordner origin des Pakets 0.16; sie gehört nicht zum Quellenregister): When wird unmittelbar nach dem Ereignis abgehandelt, das es ausgelöst hat, After wird abgehandelt, nachdem das Ereignis und alle von ihm ausgelösten When-Fähigkeiten, einschließlich Prophezeiung, abgeschlossen sind, und nur, wenn die Quelle noch im Spiel ist. Das zweite: Die Wörter haben keine Bedeutung, die Reihenfolge wird für jede Karte gesondert festgelegt. Das dritte: Das Wort gibt eine Zeitpunkt-Markierung wieder, die die Entwickler an der Fähigkeit angebracht haben. Die Bedeutung der Markierung ist für einzelne Familien von Ereignissen bestätigt, und Text und Markierung können abweichen.

Das erste Modell sagt die Runen-Familie richtig voraus. Laut der Aussage der Entwickler wird Gefährten-Herold vor der Prophezeiung abgehandelt, Gnadenlose Räuberin und Dämmerstern-Heiler danach. Das wird durch Schlussfolgerung auf Bestiengestalt übertragen. Siehe 703.3. Es gibt ein direktes Gegenbeispiel dagegen: Vor 1.63 erhielt die Handwerkerin mit einer When-Bedingung ihre Verstärkung bereits nach dem Effekt der Aktion, das heißt, When garantierte keine frühe Abhandlung. Zwei weitere Teile des Modells sind nicht widerlegt, aber auch nicht bewiesen. In 1.66 änderten vier Karten mit Schutzzauber erstmals After in When ohne angekündigte Verhaltensänderung, und die Folge des Modells für sie ist nicht überprüft (B-928). Die Anforderung an die Quelle ist nur für Verstummen durch Prophezeiung bestätigt, das heißt für den Verlust der Fähigkeit, nicht für das Verlassen des Spiels (B-929).

Das zweite Modell erklärt weder, warum die Entwickler das Wort um eines angegebenen Ergebnisses willen bei Gnadenlose Räuberin und Dämmerstern-Heiler geändert haben, noch warum sie in 2.4 Kantor von Akatosh und Gastwirtin Delphine auf den Zeitpunkt After gebracht haben “as dictated by the card text”. Der letztere Eintrag zeigt, dass After eine eigene Eigenschaft der Fähigkeit ist. Die Entwickler betrachteten eine Abweichung zwischen dieser Eigenschaft und dem Text als Fehler.

Das dritte Modell ist mit allen aufgeführten Einträgen vereinbar. Sein Preis ist eine geringere Vorhersagekraft. Für eine Karte außerhalb der bestätigten Familien gibt das Wort eine Erwartung, keine Regel. Deshalb legt das Regelwerk die Reihenfolge nur für die genannten Karten fest (602.3–602.7, 703.3–703.4a).

**Schlussfolgerung**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 623 · Prüfung von Kapitel 6

Jede Regel der Abschnitte 600–605 und 703.3–703.4a ist einer von fünf Stufen zugeordnet. Seit Ausgabe 0.19 stützen sich drei Regeln, seit 0.22 vier, seit 0.23 fünf und seit 0.25 sechs auf die direkte Beobachtung einer Aufzeichnung aus dem Client. Entwickleraussage: 600.4, 602.4a, 602.5, 602.6, 602.7, 603.3a, 603.4a, 603.4b, 603.4c, 603.5a, 603.6, 604.3, 604.4a, 604.4b, 605.1, 605.2, 605.2a, 605.3, 605.4a, 605.4b, 605.5, 605.6a, 703.3, 703.4, 703.4a. Kartentext und Referenz-Wiki: 600.1, 600.2, 601.2, 601.3, 603.2. Redaktionelle Verallgemeinerung: 600.3, 601.1, 601.2a, 602.1, 602.2, 602.3, 602.4, 602.4b, 603.1, 603.3, 603.4, 603.5, 604.1, 604.2, 604.4, 605.4. Schriftliche Rätsellösung: 605.2b. Beobachtung einer Aufzeichnung aus dem Client: 602.4c, 603.5b, 604.1a, 604.1b, 605.6, 605.6b. Seit Ausgabe 0.21 ist Regel 605.2b auch in der Aufzeichnung eines Durchspielens zu sehen (H69); ihre Stufe wird nicht geändert, weil die zweite Kreatur in den Einzelbildern nicht identifiziert wurde. Seit Ausgabe 0.24 ist Regel 703.4 auch in Aufzeichnungen zu sehen (E19, E20, E21, E22); ihre Stufe bleibt, weil die Regel aus der Aussage der Entwickler übernommen wurde. Seit Ausgabe 0.25 gilt dasselbe für 602.4a: Für die Karte Lillandril-Hexenmagierin ist die Reihenfolge in Aufzeichnungen zu sehen (E27, E28).

Die Verallgemeinerungen werden als Rahmen für die bestimmten Regeln beibehalten. Für jede von ihnen, außer den begrifflichen und querverweisenden Regeln 600.3, 602.1, 603.1 und 605.4, nennt die Matrix eine widerlegende Beobachtung. Die Regeln 602.3 und 602.4 wurden in Ausgabe 0.17 umgeschrieben, um für Karten ohne eigene Quelle keine Reihenfolge zu versprechen. Hinweise mit demselben Inhalt wurden zu 603.4a und 703.4a hinzugefügt. Die Regeln der ersten Stufe sind innerhalb der Grenzen der in der Quelle genannten Karten formuliert. In 703.3 betrifft die direkte Aussage Gefährten-Herold; für Bestiengestalt wird die Reihenfolge daraus gefolgert. Für jede Regel sind die konkurrierende Erklärung und die widerlegende Beobachtung in der Datei TESL_rule_matrix.csv festgehalten.

Patchnotizen sagen, was nach einer Korrektur geschehen soll. Sie zeigen keine Partie. Die Regeln der ersten Stufe bleiben Aussagen; eine Aufzeichnung, die mit einer übereinstimmt, wie bei 703.4, ändert für sich ihre Stufe nicht. Die sechs Regeln mit Beobachtung beschreiben, was in den Einzelbildern sichtbar ist: 603.5b, 604.1a, 605.6 und 605.6b in je einer Aufzeichnung, 604.1b in drei, 602.4c in vier. Die Build-Nummer ist in diesen Aufzeichnungen nicht sichtbar.

**Gegenprobe**　[H10 · 1.71.0](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H11 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk)

### 624 · Schutzzauber: von After zu When

Vor Patch 1.66 lauteten vier Karten mit Schutzzauber After. Im Datenauszug vom Februar 2017 ist das After … loses a Ward. Patch 1.63 ersetzte die Formulierung durch After … Ward is broken und verband die Änderung mit “the proper timing of breaking a Ward”. Mit demselben Patch begann Ahnassi, einen Schutzzauber zu stehlen, ohne ihn zu brechen. Patch 1.66 gab diesen Karten ohne Erklärung erstmals When. Im selben Patch erhielt die Beschreibung von Bestiengestalt When, und einen Monat später wurde festgelegt, dass Gefährten-Herold vor der Prophezeiung abgehandelt wird.

Daraus folgt eine Grenze der Methode. Das Wort auf einer Karte lässt sich nicht ohne Version lesen. Aufzeichnungen vor 1.66 zeigen diese Karten mit After, spätere Aufzeichnungen mit When. Die Aussage des ursprünglichen Dokuments, dass diese Karten zu When gehören, trifft für den Text ab 1.66 zu und ist für frühere Versionen falsch. In den Patchnotizen nach 1.66 wurden keine neuen Änderungen an diesem Text gefunden.

Der Grund für den Wechsel des Wortes in 1.66 ist unbekannt. Die Prüfung des Verhaltens ist in B-928 beschrieben.

**Patch**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792)

### 625 · Was aus dem ursprünglichen Dokument bestätigt wurde

Durch Entwickleraussagen bestätigt: After für eine Rune bei Gnadenlose Räuberin und Dämmerstern-Heiler wird nach der Reaktion durch Prophezeiung abgehandelt. Gefährten-Herold wird davor abgehandelt; das wird durch Schlussfolgerung auf Bestiengestalt übertragen (703.3). After für das Ausspielen einer Aktion bei Kristallturm-Handwerkerin, Artaeum-Gelehrter und Lillandril-Hexenmagierin wird nach dem Effekt der Aktion abgehandelt; Kantor von Akatosh und Gastwirtin Delphine sind als After markiert (602.4a). Verstummen durch Prophezeiung hebt After für eine Rune auf. Für Karten mit aufgedrucktem When für eine Rune, etwa Morthal-Henker, ist die Reihenfolge nicht gesondert belegt (B-919).

Nicht als allgemeine Regel bestätigt: die Anforderung “die Quelle eines After muss im Spiel bleiben”. Einen direkten Eintrag gibt es nur für Verstummen, das heißt für den Verlust der Fähigkeit, nicht für das Verlassen des Spiels. Der Eintrag zu 1.65 über die durch eine Aktion vernichtete Karte Kantor von Akatosh lässt beide Lesarten zu. Siehe B-929.

Als allgemeine Regel widerlegt: “When immer vor After”. Vor 1.63 erhielt die Handwerkerin mit dem Text When ihre Verstärkung nach dem Effekt der Aktion. Auridon-Paladin und Markt der Schwindler behalten When. Für den Paladin ist die Reihenfolge nicht gesondert festgestellt. Der Markt wird dagegen vor dem Effekt der Aktion und vor der Hexenmagierin mit After abgehandelt (602.4c); dies ist die Beobachtung an einer Karte, keine Rückkehr zur allgemeinen Regel.

Erfordert einen Vorbehalt zur Version: die Listen der When- und After-Karten. Gnadenlose Räuberin und Dämmerstern-Heiler lauteten bis Mitte 2017 When, die Karten mit Schutzzauber lauteten bis 1.66 After.

**Schlussfolgerung**　[R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J07 · Auridon Paladin](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J12 · Swindler’s Market](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 626 · Patch-Einträge zur Reihenfolge außerhalb der Regeln von Kapitel 6

Der Baum der Patchnotizen enthält Einträge zur Reihenfolge von Ereignissen. Außer den Einträgen zur Schatzsuche (603.6) und zu Hoch-Hrothgar (605.2a) wurden sie nicht in die Regeln von Kapitel 6 aufgenommen. Jeder spricht von einer genannten Karte, einem Kartenpaar oder einer Mechanik und beschreibt das Verhalten nach der Änderung. Eine allgemeine Regel lässt sich aus ihnen nicht folgern.

Eine Reaktion wartet auf das Ende des Effekts. Seit 1.69.0 unterbricht Schatzsuche keinen Effekt, der gerade ausgeführt wird.

Die Quelle oder ein Beteiligter ist gestorben. Eine Kreatur mit Erschlagen erhält die Verstärkung durch ihr eigenes Erschlagen nicht, wenn sie vernichtet wird. Teilesammler, getötet von einer Kreatur, deren Erschlagen eine Karte zieht, beschwört eine Kreatur mit den richtigen Kosten. Lucien Lachance verstärkt, obwohl er durch die Beschwörung von Alduin zusammen mit den gegnerischen Kreaturen gestorben ist, dennoch Alduin. Blutpakt-Bote zieht zwei Karten, wenn er bei anwesendem Skooma-Unterboss in einem Austausch von Kampfschaden gestorben ist. Gewagter Raub kann ausgespielt werden, wenn eine Kreatur mit Durchbrechen dem Gegner Schaden zugefügt hat und gestorben ist. Meisterin der Inkunabeln nutzt nicht die Expertise einer Gildentreue Silberzunge, die durch eine andere Fähigkeit mit Expertise vernichtet wurde. Bei Wilder Aschländer wurde das Zufügen von Schaden nach der Vernichtung möglicher Ziele korrigiert; der Eintrag nennt keine Einzelheiten.

Reihenfolge innerhalb einer Fähigkeit. Wendet die Beschwörung von Erdknochenweberin Verstummen auf eine Kreatur an und tötet sie, kehrt Vererbter Zweihänder nicht auf die Hand seines Besitzers zurück. Kampfmagier-Ansturm zieht Karten in der im Kartentext genannten Reihenfolge. Hauptmann der Söldner bringt beim Verzehren von Unglückselige Gelehrte zuerst Heimtückisches Gespenst ins Spiel, und Heimtückisches Gespenst erhält +1/+1.

Runen. Eine von Fürst der dunklen Krallen gestohlene Kreatur mit Bestiengestalt verwandelt sich nicht durch eine Rune, die derselbe Fürst der dunklen Krallen vernichtet hat. Eine durch Wabbajack in eine Kreatur mit Bestiengestalt verwandelte Kreatur kann nicht mehr im selben Zug angreifen, nachdem Bestiengestalt ausgelöst wurde. Eine Karte mit Prophezeiung, die für die Vernichtung einer Rune gezogen wurde, erhält die Verstärkung von Tore des Wahnsinns. Glutspeer und Gegenstände mit Mobilisieren und Prophezeiung, die aus einer Rune ausgespielt werden, erhalten ein Schlüsselwort von Arkaner Verzauberer.

Ende des Zugs. Zwillingsmond-Meditation wird nach dem Schaden von Befallene Werfledermaus und Sturmmantel-Lager ausgelöst. Beschwörergeist zählt die Heilung des vorherigen Zugs nicht mit und zählt die Heilung durch Gildentreue Revitalisiererin am Ende des Zugs mit. Seit 2.11 zieht Schülerin von Namira am Ende jedes Zugs Karten für verbündete Kreaturen, die in ihrer Reihe gestorben sind.

Sonstiges. Der Rubinthron gibt die Krone nicht an mehrere gleichzeitig beschworene Kreaturen mit Einzigartig. Kampfstreitkolben des Wächters und Bündnis-Meisterwerk stellen einen gebrochenen Schutzzauber bei der Neuberechnung durch Erfahrener Schmied nicht wieder her. Seit 1.60.1 wird Hist-Hain zu Beginn des Zugs ausgelöst. Seit 1.68.0 zählt Hoch-Hrothgar eine Verstärkung mit, die eine Kreatur beim Beschwören erhalten hat.

Die vollständige Liste der Einträge mit wörtlichem Text steht in den Dateien patch_chronology.csv und patch_timing.csv, die Ketten nach Karten in TESL_patch_tree.html.

**Entwickleraussagen**　[H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H28 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H29 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H30 · 1.65.1](https://en.uesp.net/wiki/Legends:Patch/1.65.1) · [H31 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H32 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H33 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0) · [H34 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H35 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H36 · 2.4](https://en.uesp.net/wiki/Legends:Patch/2.4) · [H37 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [H38 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H39 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H41 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H42 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H43 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H44 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H45 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H46 · 2.11.1](https://en.uesp.net/wiki/Legends:Patch/2.11.1) · [H47 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H49 · 1.60.1](https://en.uesp.net/wiki/Legends:Patch/1.60.1) · [H50 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

### 627 · Rätsel im Vergleich mit Kapitel 6

Sechs Rätsel wurden anhand schriftlicher Lösungen geprüft: C03, N10, D07, S10, D11 und D09. Die Schlussfolgerungen wurden durch Berechnung gewonnen: Ohne den genannten Auslöser geht der Schaden oder die Magicka nicht auf. Für D11 und S10 wurden in Ausgabe 0.21 Aufzeichnungen von Durchspielen angesehen (A-632); für die anderen vier wurde kein Durchspielen angesehen. Abgesehen von diesen Aufzeichnungen existieren Einzelbilder des letzten Clients nur für die Ausgangsstellungen. Für diese vier sind die einzigen Einzelbilder von Lösungswegen einzelne Abbildungen aus einem Artikel von 2018.

Die Berechnung bestätigt 601.1, 601.2, 603.2 und 604.2. Durch Erschlagen beschworene Kreaturen sind für Fähigkeiten sichtbar, die auf eine Beschwörung achten (N10). Die Beschwörung wird bei Kreaturen abgehandelt, die durch einen Effekt zurückgebracht oder kopiert werden (D07, D11), und erneut durch Ulfrics Aufstand (D09). Schaden durch Eröffnung der Bogenschützin und Quecksilber-Armbrust wird von der bewegten oder ausgerüsteten Kreatur zugefügt, daher gelten ihr Tödlich und ihr Erschlagen (C03, N10, D07).

Kein Rätsel erfordert die allgemeine Reihenfolge “When vor After”. Ost-Kaiserliche Handwerkerin in S10 wirkt vor der Beschwörung von Ärgersucher, und bei Tapferer Verbündeter zählt sie die Gesundheit, die durch die eigene Beschwörung dieser Kreatur bereits erhöht ist. Falls die Korrektur in 2.14 die zeitliche Reihenfolge geändert hat, steht dieses Paar einem einheitlichen Schema für When beim Beschwören im Weg. Falls sie nur die mitgezählte Gesundheit geändert hat, ist kein Widerspruch bewiesen. Siehe B-937.

Die D11-Lösung vom 15.04.2018 enthält bereits das Verhalten von 603.4a. Für 13 Schaden in D11 wird auch der Schaden beider Exemplare von Schlammkrabben-Knöchelkneifer benötigt, von denen Abgeschworener Führer eines im selben Ulfrics Aufstand auf die Hand zurückbringt. Entweder werden die Fähigkeiten mit Beschwörung der Krabben vor der Beschwörung von Abgeschworener Führer abgehandelt, oder eine nicht gezielte Beschwörung wird auch dann abgehandelt, wenn ihre Quelle das Spiel verlassen hat. In zwei Aufzeichnungen von D11 aus dem Jahr 2018 kommt der Schaden der Krabben nach allen Eingabeaufforderungen, was gegen die erste Möglichkeit spricht. Aus der April-Aufzeichnung wird gefolgert, dass auch die zurückgebrachte Krabbe ihren Schaden zufügt. In einer Aufzeichnung von Client 2.0 vom Oktober 2018 fügt die zurückgebrachte Krabbe keinen Schaden zu (E01), sodass der Lösung dort 1 fehlt. Regel 603.4a wird nicht auf diesen Fall ausgedehnt. Siehe A-632 und B-936.

Anfangs-Magicka in den Einzelbildern vom 17.01.2025: C03 10, N10 12, D07 12, D09 40. Bei N10, D07 und D09 ist das 1, 1 und 5 mehr als die Werte in den vor der Abschaltung der Server geschriebenen Texten der Referenz-Wikis und in den Zeilen des Registers. Für C03 geben ein Einzelbild von 2018, der frühe UESP-Text und der Katalog von Legends Decks 9 an, das deutsche Referenz-Wiki gibt 10 an. Die Differenz gleicht Änderungen aus, die durch Patches an Karten vorgenommen wurden: eine Kostenerhöhung und, in D09, eine Verringerung der Magicka aus der Beschwörung von Nixochse. Das Datum der Änderung ist nicht festgestellt. In Ausgabe 0.19 ist der Rätselatlas nach diesen Einzelbildern korrigiert: Die Überschriften von N10, D07 und D09 zeigen 12, 12 und 40. Aufzeichnungen vom Dezember 2021 zeigen bereits 12 maximale Magicka in N10 (E97) und D07 (E96), die Änderung bei diesen beiden ist also älter.

**Berechnung aus schriftlichen Lösungen**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H51 · C03](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52 · N10](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [H53 · D07](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [H56 · D09](https://en.uesp.net/wiki/Legends:Unite_the_Houses_%28puzzle%29) · [H57 · frames](https://www.elderscrollsportal.de/almanach/Datei:LG_R%C3%A4tsel_Hlaalu-Initiation.jpg) · [PQ02 · GameSkinny](https://www.gameskinny.com/tips/elder-scrolls-legends-houses-of-morrowind-puzzles-solutions-guide/) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [E97 · YouTube](https://www.youtube.com/watch?v=qoLjMioUtQQ&t=24s) · [E96 · YouTube](https://www.youtube.com/watch?v=N4zZX8y94o8&t=20s)

### 628 · Was die Aufzeichnungen von Solo_mag aus 2023 für Kapitel 6 gezeigt haben

Zehn Clips und vier kurze Aufzeichnungen aus 2023 wurden erneut Bild für Bild geprüft. Es handelt sich um den Original-Client; die Build-Nummer ist in keiner Aufzeichnung sichtbar, und das Datum ist dem Dateinamen entnommen. Nachfolgend steht, was die Reihenfolge der Ereignisse betrifft. Bei jeder Beobachtung ist angegeben, was nicht im Einzelbild ist.

Irrlichtmutter und Ancano. Ancano wird in der linken Reihe ausgespielt. Zwei Exemplare von Irrlichtmutter erschaffen nacheinander Exemplare von ihm in der rechten Reihe; das zweite Exemplar erscheint bei 00:22,9. Die Zielaufforderung “Verursache 5 Schaden.” des Originals erscheint bei 00:23,0, als beide Exemplare bereits liegen. Dann fügen drei Beschwörungen je 5 Schaden zu: die des Originals, des ersten Exemplars, des zweiten Exemplars. Nicht sichtbar: warum nur zwei der fünf Exemplare von Irrlichtmutter ausgelöst haben und was geschehen wäre, wenn es für die übrigen freie Plätze gegeben hätte. Siehe 605.6 und B-942.

Finger des Bergs. Die drei Blitze gehen getrennt. Die 1/1-Kreatur, die den ersten erhalten hat, wird vor dem zweiten aus dem Spiel entfernt, und die Reihe rückt nach. Nicht sichtbar: die Fenster zur Zielauswahl (die Karte wurde vom Gegner ausgespielt) und Auslösungen anderer Karten zwischen den Instanzen. Siehe 603.5b. Eine Aufzeichnung von 2024 mit drei Blitzen zeigt Letzter Atemzug bei einer durch den zweiten Blitz getöteten Kreatur erst nach dem dritten (E112).

Zwei Exemplare von Mutter der Nacht. Beide werden vor dem ersten Tod gegnerischer Kreaturen ausgespielt und zählen dieselben Tode. Nach dem dritten Schub von acht Rekruten führt die linke Unterstützung, die zuerst ausgespielt wurde, ihren gesamten Effekt aus: 20 Schaden, 20 Heilung, Ziehen von acht Karten bis zur vollen Hand. Erst dann fügt die rechte 20 Schaden zu und heilt um 20; gezogen wird nicht: die Hand ist voll. Nicht sichtbar: bei welchem Tod der Zähler 20 erreichte. Siehe 604.1a, 604.1b und B-940.

Schlacht von Burg Chalman. In zwei Aufzeichnungen werden die Reihen in derselben Reihenfolge gefüllt: die linke des Gegners, die rechte des Gegners, die eigene linke des Spielers, die eigene rechte des Spielers, dann Wächter. In der Aufzeichnung vom 31.01.2023 überschneidet sich das Füllen der linken und rechten Reihe eines Spielers um 0,1 s, und zwischen den Spielern gibt es eine Pause. In der kurzen Aufzeichnung vom 23.04.2023 (H62) gibt es Pausen zwischen allen Schritten. Dies ist die Reihenfolge der Animation. In den Einzelbildern dieser Aufzeichnungen ist keine Karte sichtbar, deren Ergebnis von dieser Reihenfolge abhinge, daher wurde Regel 604.3 nicht geändert.

Gleichzeitiger Tod. In der Aufzeichnung vom 31.01.2023 stehen nach der Beschwörung von Wildfeuer-Drache (“Summon: Deal 1 damage to all other creatures.”; Tödlich durch einen äußeren Effekt verliehen) acht Kreaturen etwa 25 Sekunden lang bei 0 Gesundheit. Dann werden sie und sieben weitere Kreaturen mit Gesundheit ungleich null in einem Einzelbild vernichtet. In dieser Zeit blinken zwei identische Unterstützungen des Spielers je 15 Mal. Das Erschlagen des Drachen gibt seine +1/+1-Verstärkungen einzeln nacheinander. Nicht sichtbar: die Texte der Unterstützungen und die Todesursache der Kreaturen, die nach 1 Schaden noch Gesundheit übrig hatten. Siehe 800.2a und B-939. In derselben kurzen Aufzeichnung vom 23.04.2023 sterben auch die acht Rekruten aus Widerhallender Schlag in einem Einzelbild.

Ende der Partie. Der Client zeigt die Gesundheit des Verlierers als negativ: “-25” nach einem Treffer für 51 bei 26, “-4”, “-10”, “-2”. Bei einem solchen Treffer werden für die überschrittenen Runenschwellen keine Karten gezogen; die Partie endet sofort. Nicht sichtbar: ein Fall, in dem ein solcher Treffer einem Spieler zugefügt wird, der für eine überschrittene Rune eine Karte mit Prophezeiung gezogen hätte.

**Einzelbild-Beobachtung · Grenzen angegeben**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H61 · Chalman Keep](../en/TESL_Solo_2023.html) · [H64 · end of the game 12.04.2023](../en/TESL_Solo_2023.html) · [E112 · YouTube](https://www.youtube.com/watch?v=CPUfEdeTh0Q&t=1265s)

### 629 · Das Client-Glossar mit Stand 23.04.2023

In der Stream-Aufzeichnung vom 23.04.2023 wird der Abschnitt Glossar → Spielbegriffe durchgescrollt. Dies ist der Text des Clients selbst, auf der Stufe “Karten- und Client-Text”. Er zeigt kein Verhalten und beschreibt nicht die Reihenfolge der Ereignisse.

Die Formulierungen stimmen mit den Regeln 700.2, 704, 706.1, 706.3, 801.1, 801.3, 804.2 und 806.1 überein. Drei Einträge fügen Präzisierungen hinzu. Handgröße nennt eine Ausnahme von der Handbegrenzung: eine nicht ausgespielte Karte mit Prophezeiung (700.3a). Tödlich gilt für Schaden “through combat or other abilities”, also nicht nur im Kampf (800.2). Schatzsuche prüft Karten, die im eigenen Zug gezogen werden, nicht notwendigerweise im selben Zug, und der Effekt tritt einmal ein (806.1, 806.2).

Das Glossar trägt zu den offenen Fragen nichts bei. Der Eintrag Schutzzauber (“The first time a creature with a Ward takes damage, that damage is prevented and the Ward is destroyed.”) sagt nicht, wann eine Reaktion auf die Vernichtung des Schutzzaubers abgehandelt wird (B-928). Es gibt keine Einträge zu der Anforderung, dass die Quelle eines After im Spiel sein muss (B-929). Der Text von Befallener Alit in der Sammlung am selben Datum ist “Summon: Deal 2 damage to each player.”; er nennt keine Regel für gleichzeitige Niederlage (B-911, B-935).

Beide Streams von 2023 enthalten keine Partien. Die Aufzeichnung vom 13.03.2023 (69 Minuten) bezieht sich nicht auf das Spiel: sie wurde anhand von Kontaktabzügen in Abständen von 10 Sekunden gesichtet und hat keine Zeile im Register. Der Stream vom 23.04.2023 (3,2 Stunden) besteht bis 60:42 aus Menü, Sammlung und Glossar, danach aus einem schwarzen Bildschirm mit Overlays.

**Client-Text**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit)

### 630 · V25 nach der erneuten Prüfung: was tatsächlich im Clip ist

Clip V25 wurde erneut Bild für Bild geprüft. Die Schlussfolgerung für 603.4a bleibt bestehen: die Beschwörung von Sonne-im-Schatten wählt ein Ziel und führt die Suche aus, wenn die Karte selbst bereits in der Hand ist. Der Pfeil und die Ketten gehen von der Karte in der Hand aus. Der Moment der Rückkehr ist nicht im Einzelbild; er ist anhand des Protokolls und der zwei Verstärkungen durch Führung der Reikmannen auf Abgeschworener Führer rekonstruiert.

Präzisierungen zur früheren Beschreibung. Das Protokoll bei 00:26 zeigt ein früheres normales Ausspielen von Sonne-im-Schatten: damals belegte sie Therana mit Fesseln und zog Ulfrics Aufstand. Während der aktuellen Kette ändert sich das Protokoll nicht, und es wird bei 01:13,5 vollständig neu geschrieben. Schlussfolgerung: die Kette wird in das Protokoll geschrieben, wenn sie endet, daher widerspricht sie nicht dem Paar “Abgeschworener Führer und Hexer-Negierung”.

Therana wird zweimal ausgelöst. Beim ersten Mal gehen drei Exemplare von Ulfrics Aufstand (0) bei 00:39,2–00:40,3 ins Deck, nach dem Effekt des Originals und vor der Eingabeaufforderung für Verraten. Das zweite Mal ist bei 01:13,5–01:14,8, nach dem Effekt des Verraten-Exemplars und allen seinen Beschwörungen, einschließlich der abgebrochenen. Dazwischen: das Opfer von Entschlossener Lieferant, dessen Letzter Atemzug (maximale Magicka 44, dann 50), der Effekt des Exemplars. Die Größe des Decks nach den Mischvorgängen wird nicht im Einzelbild gezeigt, daher wurde die Messung aus B-927 nicht durchgeführt.

Im Verraten-Exemplar hat Sonne-im-Schatten keine Auslösung: sie ist in der Hand. Die 8/8-Kreatur wählt sie in ihrer eigenen Beschwörung in der Hand und zeigt drei Exemplare (5, 7/9), die ins Deck gehen. Die Eingabeaufforderung “Entferne eine Kreatur.” von Abgeschworener Führer wird mit der Schaltfläche Abbrechen abgebrochen. Bei 01:15–01:17 wurde die Karte Sonne-im-Schatten über das Spielfeld gezogen und in die Hand zurückgelegt; sie wurde nicht ausgespielt.

**Einzelbild-Beobachtung**　[V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 631 · Hand, Opfer, Runen und der Ring in den Aufzeichnungen von 2023

Handbegrenzung. Bei zehn Karten in der Hand wird eine Karte, die ein Effekt aus dem Deck zieht, mit der Meldung “Deine Hand ist voll” verbrannt (V25). Eine Karte, die der Gegner zu Beginn des Zugs zieht, wird mit der Meldung “Die Hand deines Gegners ist voll.” verbrannt; die Größe der Hand des Gegners in diesem Moment wird nicht gezeigt. In denselben Aufzeichnungen zeigen Tooltips eine Hand von bis zu 45 Karten und eine Hand des Gegners von 100 Karten. Die Hand wuchs nach Auslösungen von Mecinar, dessen Beschwörung die erschaffene Karte in die Hand legt; das Deck änderte sich dabei nicht. Schlussfolgerung: die Begrenzung gilt für das Ziehen einer Karte aus dem Deck, nicht für jedes Eintreffen einer Karte in der Hand. In der Aufzeichnung vom 13.11.2023 stimmen vier Ablesungen der Hand des Gegners, 84, 92, 97 und 100, mit der Anzahl der Zyklen des Gegners dazwischen überein, eine Karte je Zyklus (A-632). Das Glossar nennt nur eine Ausnahme — Prophezeiung.

Opfer bei voller Reihe. Das Opferfenster erscheint, wenn eine Kreatur in eine volle Reihe ausgespielt wird. Vor der Wahl hat es nur eine Schaltfläche Abbrechen; die Bestätigungsschaltfläche erscheint nach der Wahl. Abbrechen legt die Karte zurück in die Hand, und es wird keine Magicka ausgegeben. Nach dem Opfer steht die neue Kreatur auf dem letzten, vierten Platz, und die anderen sind verschoben (Aufzeichnungen vom 12.04.2023 und 07.11.2023). Bei zwei vollen Reihen wird zuerst das Opfer gewählt, dann das Ziel der Beschwörung.

Fünfte Unterstützung. Bei vier Unterstützungen öffnet das Ausspielen einer fünften dasselbe Opferfenster. Die neue Unterstützung nahm den Platz der geopferten ein.

Abbrechen von Verzehren. Die Beschwörung von Dro-m'Athra-Schnitterin öffnete ein Fenster zur Auswahl aus dem Ablagestapel. Nach dem Abbrechen blieb die Kreatur als 3/2 im Spiel, die Magicka war ausgegeben, und die Gesundheit des Spielers änderte sich nicht. Eine spätere Prüfung einer anderen Aufzeichnung zeigt die Schaltfläche Abbrechen im Verzehren-Fenster eines Veteran, wo sie offenbar benutzt wird (E113).

Dieb und ein anderer Stapel. Eine Aufzeichnung vom Juli 2021 zeigt, dass eine durch Dieb aus dem Ablagestapel des Gegners verschobene Karte ihr “+2/+2” verliert (4/5 zu 2/3) und dass Dro-m'Athra-Schnitterin auf eine Kreatur reagiert, die Mannimarco aus einem Stapel genommen hat, der nicht der eigene des Spielers ist, obwohl ihr Text “your discard pile” lautet (E115).

Runen. Die Gesundheit des Spielers fiel 20 → 14; der Spieler zog eine Karte, heilte auf 20 und fiel erneut 20 → 14: beim zweiten Mal gibt es keine Karte. Das stimmt mit 702.2 überein. Namiras Ring fügt nach einer Heilung um 42 Schaden in Instanzen von 1 zu und stoppt, wenn die Gesundheit des Gegners 0 erreicht, bei der 27. Instanz. Die Trefferserie wird an den Runenschwellen nicht unterbrochen. In den gesichteten Einzelbildern wird keine Karte mit Prophezeiung aus einer Rune ausgespielt, daher tragen die Aufzeichnungen zu 703 nichts bei. Siehe B-941. Aufzeichnungen von 2019 und 2024 zeigen dieselbe Serie nach Journey to Sovngarde: die Heilung jedes Mal als eine Zahl, dann den Schaden in Instanzen von 1 ohne Prophezeiung (E103, E102).

Magicka-Ring. Der zweite Spieler hat drei Anwendungen. Nach einer Anwendung zeigt der Client “5/4”: die aktuelle Magicka liegt über der maximalen, und die maximale ist unverändert. Die Aktivierung selbst ist nicht im Einzelbild.

Mulligan. Der erste Spieler hat drei Karten. Eine Markierung kann gesetzt und entfernt werden. Alle markierten Karten werden in einem einzigen Durchgang ersetzt. Eine der Ersatzkarten hatte denselben Namen wie eine zurückgelegte; ob es dasselbe Exemplar ist, ist nicht sichtbar.

**Einzelbild-Beobachtung · Grenzen angegeben**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [H65 · hand](../en/TESL_Solo_2023.html) · [H64 · sacrifice and runes](../en/TESL_Solo_2023.html) · [H63 · Consume and Ring of Namira](../en/TESL_Solo_2023.html) · [H66 · ring and mulligan](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E115 · YouTube](https://www.youtube.com/watch?v=gWcpflipHCk&t=204s) · [E103 · YouTube](https://www.youtube.com/watch?v=lSZlt42qsnQ&t=215s) · [E102 · YouTube](https://www.youtube.com/watch?v=dSl1Ud-KD34&t=3790s) · [E113 · YouTube](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

### 632 · D11 und S10 in Aufzeichnungen, und die zu Ende gesichteten Aufzeichnungen von 2023

Zwei Aufzeichnungen des Rätsels D11 und eine von S10 wurden Bild für Bild in einem Browser gesichtet, ohne Herunterladen. Alle drei zeigen den Original-Client; die Build-Nummer ist in keiner sichtbar, und das Datum ist das Veröffentlichungsdatum. Die zwei Aufzeichnungen von Solo_mag aus 2023, die nur teilweise gesichtet worden waren, wurden zu Ende gesichtet.

D11, die zurückgekehrte Krabbe. In der am 06.04.2018 veröffentlichten Aufzeichnung wird Ulfrics Aufstand mit zwei Exemplaren von Schlammkrabben-Knöchelkneifer im Spiel ausgespielt. Die erste Eingabeaufforderung von Abgeschworener Führer legt eine Krabbe zurück in die Hand, die zweite Sonne-im-Schatten. Dann folgen die Eingabeaufforderungen der zurückgekehrten Sonne-im-Schatten: der Pfeil geht von ihrer außerhalb der Reihen gezeigten Karte aus, und die Suchen im Deck folgen. Die Gesundheit des Gegners bleibt durch alle Eingabeaufforderungen hindurch 11. Nach der letzten Suche gibt es zwei Treffer von 1: der erste ohne Aufblitzen auf einer Kreatur im Spiel, der zweite nach einem Aufblitzen auf der verbliebenen Krabbe. Die Magicka ändert sich zwischen Ulfrics Aufstand und den Treffern nicht, also wurde keine Karte ausgespielt. Schlussfolgerung: die Beschwörung der Krabbe, die das Spiel verlassen hatte, wurde ausgeführt, und beide Krabben fügten ihren Schaden nach allen Eingabeaufforderungen zu, nicht vor der Beschwörung von Abgeschworener Führer. Dies ist der Client vor 2.0. In Client 2.0 ist es anders. Siehe B-936.

D11, die Reihenfolge. In der am 05.06.2018 veröffentlichten Aufzeichnung legen die Eingabeaufforderungen von Abgeschworener Führer beide Exemplare von Sonne-im-Schatten zurück, und beide Krabben bleiben im Spiel. Die Reihenfolge ist dieselbe: die zwei Eingabeaufforderungen von Abgeschworener Führer, die Eingabeaufforderungen und Suchen der zwei zurückgekehrten Exemplare von Sonne-im-Schatten und erst dann die zwei Krabben, jede mit einem Aufblitzen auf der Karte und einem Treffer von 1. Der Schaden der Krabben kommt etwa 4 s nach der letzten Suche, wenn die Schaltfläche zum Beenden des Zugs bereits leuchtet und der Spieler die nächste Handlung anvisiert. Die Reihenfolge folgt nicht der Position in der Reihe: die Sonne-im-Schatten in der linken Reihe stand vor den Exemplaren von Abgeschworener Führer, und die Krabben standen vor der Sonne-im-Schatten in der rechten Reihe. Was die Reihenfolge bestimmt, ist nicht sichtbar. In beiden Aufzeichnungen wird die Gesundheit des Gegners zu Beginn als 14 angezeigt und wird wenige Sekunden später 13; in der Aufzeichnung vom Juni wird davor keine Karte ausgespielt. Das Wiki gibt 13 an.

S10. In der am 15.04.2022 veröffentlichten Aufzeichnung wird Ärgersucher mit einer 2/4-Kreatur in der anderen Reihe ausgespielt. Die Beschriftung “Wächter” erscheint auf Ärgersucher bei 00:34,0 und die Eingabeaufforderung “Kämpfe gegen eine Kreatur.” bei 00:36,0. Im Kampf mit Festungswächter 5/4 wird seine Macht als 4 angezeigt, er nimmt 5 Schaden und steht als 4/1 da. Die Aufzeichnung stimmt mit 605.2b überein, sofern die 2/4-Kreatur Ost-Kaiserliche Handwerkerin ist. Der Text der 2/4-Kreatur wurde nicht gelesen; dass es Ost-Kaiserliche Handwerkerin ist, ist der Rätselbeschreibung entnommen. Tapferer Verbündeter ist nicht im Video, daher bleibt B-937 offen.

Eine Hand von 100 Karten. In der Aufzeichnung vom 13.11.2023 wurde der Tooltip mit der Hand des Gegners zwischen den Zyklen des Gegners geöffnet (ein wiederholter Effekt von etwa 9 s mit einem violetten Portal an der Hand des Gegners) und zeigte 84, 92, 97 und 100. Zwischen den Ablesungen gibt es acht, fünf und drei violette Portale an der Hand des Gegners. Ein Portal fügt eine Karte hinzu. Die Zählungen an den Rändern der Intervalle sind auf eins genau. Nach 100 hören die Zyklen auf; ob 100 eine Grenze ist, ist nicht sichtbar.

Die Aufzeichnung vom 12.04.2023. Der Tooltip bei 10:03 gehört zum Gegenstand “Schatzkarte” (auf dem Bildschirm: «Карта сокровищ»), der an einer Kreatur angebracht ist. Sein Text erwähnt Schatzsuche, aber keine Kreatur mit Schatzsuche ist im Spiel, und bei jedem der zwei Male, die der Gegenstand ausgespielt wird, wird eine Karte gezogen. Die Aufzeichnung sagt nichts über die Schatzsuche selbst. Der einzige gefundene Letzte Atemzug ist auf Varanis-Botin (auf dem Bildschirm: «Посланница Вараниса»): sie stirbt dreimal im Kampf, und jedes Mal wird die Karte nach den Schadenszahlen und nach Beginn der Explosion gezogen, auch wenn die Kreatur des Gegners in derselben Explosion stirbt. Keine Karte mit Erschlagen ist sichtbar, daher kann die Reihenfolge von Letzter Atemzug und Erschlagen dieser Aufzeichnung nicht entnommen werden.

**Einzelbild-Beobachtung · Grenzen angegeben**　[H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [H70 · hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023](../en/TESL_Solo_2023.html)

## Anhang B · Offene Fragen und Prüfung von Hypothesen

Referenzanhang. Die Nummern bleiben zum Vergleich mit früheren Ausgaben erhalten. Beobachtungen, Erklärungen, Berechnungen und Vorschläge zur Überprüfung sind für sich keine Regeln.

### 610 · Was die günstige Reihenfolge bedeutet

Die Entwickler nannten eine Richtlinie: zuerst Magicka, dann neue Objekte, Bewegungen, Werteänderungen und zuletzt Vernichtung und Stehlen. Der Code des Clients enthält eine Rangleiter derselben Art (CC08): Jede ausgelöste Fähigkeit hat darin einen Platz, obwohl der Code, der die Leiter verwendet, herausgeschnitten ist. Der Platz einer bestimmten Karte steht in Kartendaten, die nicht gelesen wurden, daher sagt die Richtlinie nicht jedes Paar voraus.

> Benötigt: Kartendaten des Original-Clients oder eine Aufzeichnung des betreffenden Paars.

**Beobachtung**　[DC11 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1487821700182704288) · [DC12 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1483556755333185646) · [DC24 · Discord](https://discord.com/channels/186207370303504384/1432535406171390014/1515855149610963074) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [E94 · YouTube](https://www.youtube.com/watch?v=zSsh4EHUL44&t=365s) · [E93 · YouTube](https://www.youtube.com/watch?v=76NwYUl24ag&t=826s) · [CC08](TESL_client_code.txt)

### 611 · Kantor von Akatosh beim Mischen und Ersetzen

Eine neue Ära mit Kosten 11 mischt alle Kreaturen in das Deck des Spielers. Der Moderator von TES MEISTERS berichtet, dass Kantor von Akatosh vor seinem Effekt das Spiel verlässt und Ayleïdenwächterin nicht erscheint. Getrennt davon beschreibt ein Beitrag auf Reddit das Ausbleiben einer Kreatur mit Kosten drei nach Dunkle Wiedergeburt auf Kantor von Akatosh selbst. Das Exemplar erschien im Verlauf der Aktion. Das Vorhandensein einer Karte mit demselben Namen am Ende reicht für eine sichere Vorhersage nicht aus. Keiner der Berichte belegt den genauen Moment, in dem die Reaktion registriert wird. Siehe B-912.

**Beobachtung**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 612 · Verraten und die Verfügbarkeit der Aktion selbst

Laut dem Bericht eines Spielers kann, wenn die Aktion zwischen dem ersten Ausspielen und der Wiederholung aus dem Ablagestapel genommen wird, das Angebot eines Opfers bestehen bleiben, während die Wiederholung nicht stattfindet. Prüfe bei Therana separat, ob die Exemplare aus dem ersten Ausspielen hinzugefügt wurden und ob es ein zweites Ausspielen gab. Ohne dies lässt sich das Fehlen neuer Exemplare nach dem Opfer auf mehrere Arten erklären. X08 enthält eine vollständige Lösung, aber es ist nicht belegt, dass V13 und X08 ein und denselben Zug zeigen. Zur Analyse der Schritte und des alternativen Zweigs siehe B-925–B-927.

**Offen**　[X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 615 · Wenn die Quelle das Spiel verlassen hat

Patch 2.3 lässt eine gezielte Beschwörung auch dann abhandeln, wenn ihre Quelle das Spiel verlassen hat. Im selben Patch hörte Schülerin von Namira auf, eine Karte ziehen zu lassen, wenn sie zusammen mit anderen Kreaturen stirbt. Das Ausbleiben des Ziehens beweist nicht, dass ein bereiter Effekt abgebrochen wurde. Eine Spielerin von 2016 sagt, dass sie in einem solchen Fall schon damals nichts zog (E405).

> Benötigt: Für den späten Client nichts: Seit 2.11 zieht die Karte Schülerin von Namira am Ende jedes Zugs. Bei alten Aufzeichnungen prüfe den Kartentext.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z14 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z15 · 2.11 announcement](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E405 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/213381918882791425)

### 617 · Was eine Animation aus einer anderen Zone beweist

In 2.7 wurden die Ketten von Eisiges Durcheinander behoben, die nach dem Tod der Quelle vom Porträt des Spielers ausgingen. Vor der Korrektur in 2.13 konnte die Rückkehr von Ulfrics Aufstand aus dem Ablagestapel durch Ayrenn wie ein Ziehen aus dem Deck aussehen. Prüfe also die Änderung des Zustands des Ziels und die neue verfügbare Wahl. Aus dem Ausgangspunkt einer Animation lässt sich nicht bestimmen, wo und wann das Spiel die Fähigkeit registriert hat.

**Schlussfolgerung**　[Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Z08 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 618 · Zwei Fähigkeiten beanspruchen dieselbe Kreatur

Drei Berichte beschreiben verschiedene Paare von Fähigkeiten. Bei Umaril und Zumog Phoom erschien die erwartete 1/1 nicht. Als Umaril durch die Karte Fürst der dunklen Krallen getötet wurde, kehrte die Kreatur Verstummt auf ihre frühere Seite zurück, in die andere Reihe. Als ein markierter Dorn-Histmagier durch Fürst der dunklen Krallen getötet wurde, erhielt der Autor eine einzige 1/1. Alle drei Ergebnisse sind damit vereinbar, dass die erste erfolgreiche Rückkehr die Karte für die zweite nicht verfügbar macht. Für eine allgemeine Prioritätsskala reichen sie nicht aus. Für Umaril ist das Ereignis das Verlassen, für Zumog Phoom der Tod, für Fürst der dunklen Krallen Erschlagen.

**Schlussfolgerung**　[K05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/drzfys/) · [K06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K13 · Catalogue](https://tesl-decks.com/en/cards/zumog-phoom-vZ) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx)

### 619 · Wie man eine Aufhebung vom Fehlen eines Ziels unterscheidet

Halte die Quelle, das betroffene Objekt und das Ergebnis getrennt fest. Prüfe bei einer wiederholten Beschwörung, ob die Karte selbst noch in der erforderlichen Zone war. Wenn ein anderer Effekt sie bereits genommen hat, ist das Fehlen einer zweiten Kreatur selbst dann vereinbar, wenn beide Fähigkeiten begonnen haben. In A-817 blieben, nachdem die Quelle gegangen war, ein verfügbares Ziel und die Wahl einer Aktion bestehen. In A-416 wurde die neu beschworene Kreatur von Massenschaden getroffen. Für Abtrünniger Magister im Original wird ein Einzelbild mit einem lebenden Ziel in dem Moment benötigt, in dem die Quelle entfernt wird (B-910).

**Schlussfolgerung**　[K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 811 · Was folgt aus den 999/999 von Schattenmähne?

Beantwortet für den späten Client. Der Code des Clients begrenzt Macht, maximale Gesundheit und Kosten einer Karte auf 999, und auch die Gesundheit einer Kreatur oder eines Spielers kann nicht über 999 steigen; dies ist eine Grenze des gespeicherten Werts, nicht der Anzeige (CC07, Versionen 2.5.2 und 2.17.0). Ein Einzelbild von Schattenmähne mit Kosten 999 und 999/999 (P05), ein Screenshot von 999/999 (E196) und die Worte eines langjährigen Spielers (E88) stimmen überein. Die Gesundheit eines Spielers hat im Code keine Untergrenze. Im Dezember 2018, vor 2.5.2, berichtete ein Spieler von einer Macht über einer Milliarde (H88); es gibt keine Aufzeichnung, daher ist nicht bekannt, wann die Grenze eingeführt wurde.

> Benötigt: Für den späten Client nichts. Für den Client vor 2.0: Ein Artikel des Bethesda-Supports sagt, dass Zahlen nicht begrenzt waren (N10), während ein Screenshot vom April 2018 999 zeigt (E139).

**Beantwortet**　[P05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [P06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12vev9w/999999_shadowmere/) · [P01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12mb7hs/brand_new_otk_shadowmere/) · [V38 · YouTube](https://www.youtube.com/watch?v=PSe16z-5q74&t=30s) · [V39 · YouTube](https://www.youtube.com/watch?v=0TBHAIveT7U&t=148s) · [E196 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E139 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/431530740002586627) · [CC07](TESL_client_code.txt) · [N10](https://web.archive.org/web/20200921181720id_/https://help.bethesda.net/app/answers/detail/a_id/35442/~/why-do-i-have-an-issue-in-the-elder-scrolls%3A-legends-where-triple-digits-are)

### 815 · Verteidigung von Bruma und die Kosten für Kantor von Akatosh

Ändert eine Verstärkung durch die Aktion selbst deren Kosten, ist nicht bekannt, ob Kantor von Akatosh nach den Kosten davor oder danach sucht. Ein Spieler mit einer Kreatur mit Kosten von zwei im Deck erhielt mehr als einmal Süßkringel; das widerspricht 603.3a für eine solche Aktion. Es gibt keinen Screenshot.

> Benötigt: Eine Aufzeichnung mit bekannten Kreaturen mit Kosten 0 und 2 im Deck, einem freien Platz und den im Moment des Ausspielens sichtbaren Kosten.

**Offen**　[A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y16 · Catalogue](https://tesl-decks.com/en/cards/defense-of-bruma-yj) · [Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [H90 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bdhfdf/)

### 901 · Ulfrics Huscarl und Prophezeiung

Es ist nicht bekannt, ob im alten Client Ulfrics Huscarl vor der Reaktion durch Prophezeiung zog. Eine Anfrage vom Dezember 2017 legt nahe, dass dieser Spieler zuerst das Ziehen sah (H91). Das ist indirekt.

> Benötigt: Eine historische Aufzeichnung mit der Hand des Angreifers, Ulfrics Huscarl, einer vernichteten Rune und einer echten Reaktion durch Prophezeiung.

**Offen**　[V10 · YouTube](https://www.youtube.com/watch?v=51P1XFwXCb8&t=1380s) · [D05 · various](https://legends-decks.com/archives/29038) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H91 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/7jdmgj/)

### 902 · Veteran und Prophezeiung

Das Referenz-Wiki verlangt, dass die Kreatur überlebt. Spieler beschreiben, dass Veteran durch Prophezeiung unterbrochen wird (X05, A-411). Das zeigt, dass die Kreatur die Reaktion überleben muss, nicht wann die Fähigkeit ausgelöst wird.

> Benötigt: Ein Einzelbild, in dem der Überlebenseffekt das Ergebnis der Reaktion ändern würde, zum Beispiel indem er die Gesundheit über den Schaden hinaus erhöht.

**Offen**　[U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 903 · Alte Aktionen

Vor 2.11 fügte Lillandril-Hexenmagierin 2 Schaden je Aktion zu, danach 1. Für die Datierung haben die sichtbaren Werte, der Text und die Client-Nummer mehr Gewicht. In V07 ist die Quelle des Schadens, der die Rune vernichtet hat, nicht bestimmt. In A09 bleibt die wiederholte Belagerung unklar.

**Offen**　[A08 · 2.11](https://legends-decks.com/archives/29695) · [V07 · YouTube](https://www.youtube.com/watch?v=n0znEUAVKQI&t=263s) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 904 · Zonen und Grenzzustände

Beantwortet: eine gestohlene Kreatur, die in die Hand zurückgelegt wird, geht in die Hand ihres aktuellen kontrollierenden Spielers. Der Client-Code schickt sie dorthin (CC10), ein Artikel aus der Beta sagt dasselbe über die Hand und den Ablagestapel (N13), und Spieler von 2017 und 2019 stimmen überein (E63). Das Glossar des Clients sagt “its owner’s hand” (N19); im Code ist der Besitzer der aktuelle kontrollierende Spieler. Dies ist nun Regel 404.1a. Zu einem leeren Deck siehe A-507 und A-511, zu tödlichem Schaden bei beiden Spielern B-911.

> Benötigt: für diese Frage nichts. Die Reihenfolge mehrerer Reaktionen auf einen einzelnen Treffer ist Teil von B-941.

**Beantwortet**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [CC10](TESL_client_code.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/)

### 905 · Was würde eine bestimmte Entscheidung widerlegen?

Für A-806 würde eine Aufzeichnung der Originalversion nach 2.10 genügen, in der ein erfolgreiches Verstummen für dieselbe Rune dennoch den eigenen zusätzlichen Schaden von Gnadenlose Räuberin bestehen lässt. Für A-802 kommt es auf ein Einzelbild vor und nach dem Austausch ohne andere Verstärkungen an. Speichere in beiden Fällen den Link, den Zeitpunkt, die Merkmale der Version und die Alternativen. Die Reihenfolge des Aufblitzens ohne Änderung des Spielzustands ist schwächer.

**Hinweis zur Methode**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 906 · Wie zählt man verlorene Gesundheit?

Für den späten Client beantwortet. Geht eine Verstärkung der maximalen Gesundheit verloren, wird die aktuelle Gesundheit nur auf das neue Maximum gekürzt; ist sie bereits niedriger, ändert sie sich nicht. Der Client-Code macht dies bei Verstummen und bei jedem anderen Verlust einer Verstärkung so (CC06, Versionen 2.5.2 und 2.17.0). Beispiele von Spielern aus 2017, 2019 und 2024 liefern dieselben Ergebnisse (E64, E170, E249). Die Regel ist 704.5c. Ein Fluch senkt das Maximum, daher gilt dieselbe Begrenzung.

> Benötigt: nichts. Eine Aufzeichnung mit jedem Wert davor und danach wäre dennoch willkommen.

**Beantwortet**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [F01 · Article](https://legends-decks.com/archives/1310) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [E249 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E170 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [CC06](TESL_client_code.txt)

### 907 · Welchen Moment beobachten wir in der alten Schleife?

In Diskussionen über einen Clip am 2. Mai 2019 beschrieben Spieler, dass Segen von Blattwasser bis zum Moment der Heilung durch Ayrenn wieder im Ablagestapel verfügbar war. Das genügt, um den Zyklus zu erklären. Der interne Moment, in dem When registriert wird, und die Möglichkeit, eine bestimmte Prophezeiung auszuspielen, lassen sich aus diesen Äußerungen nicht belegen. Am 12. Oktober 2026 veröffentlichte Solo_mag ein Video über die Schleife in Reborn und nannte Beta 1.2.1. Im November verwies er auf diesen Beitrag und auf die Änderung im Original. Das Archiv enthält einen Link zu YouTube, aber die Aufzeichnung wurde nicht überprüft. Am 1. Dezember erschien der Link auf Discord. Am 6. Dezember wurde in Reborn eine Änderung des Ziehens bei voller Hand angekündigt (DC13, DC23). Für Videobelege werden eine sichtbare Hand, ein Ablagestapel und eine echte Prophezeiung in einem zusammenhängenden Abschnitt benötigt.

**Offen**　[L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk1f2x/) · [L08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1x49ded/bug_otk_leafwater_blessing/) · [L09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1y69nlo/game_exploit_with_fix_suggestion_leafwater/) · [L05 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-1)

### 908 · Was genau ist begrenzt?

Für den späten Client beantwortet. Macht, Gesundheit und Kosten einer Karte enden bei 999 (siehe B-811). Die Magicka eines Spielers hat im Code keine Obergrenze außer der Größe der Zahl, einer vorzeichenbehafteten 32-Bit-Ganzzahl (CC07); das Einzelbild mit 10,199,292 Magicka stimmt damit überein (P02). Die Beschriftung über 103 Milliarden passt nicht in eine solche Zahl und wird durch das Einzelbild nicht bestätigt. Andere Werte einer Karte, etwa das Versammeln von Balmora-Hauptmann (P10), werden nicht bei 999 gekürzt.

> Benötigt: Die Anwendungen von Yagrums Werkstatt (P08) wurden im Code nicht nachgeschlagen. Was geschieht, wenn die Zahl überläuft, wurde nur von einem Spieler im Jahr 2018 beschrieben (H88).

**Beantwortet**　[P02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12nm8zy/maximum_magika_maximum_power/) · [P08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17po5rh/workshops_cringe_but/) · [P10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1eb2fav/new_otk_clan_stupid_record/) · [H88 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/a5n6n9/) · [CC07](TESL_client_code.txt)

### 909 · Reborn · Der Test von Solo_mag mit Abtrünniger Magister und Vertreiben

Am 23. Dezember 2026 bestätigte Solo_mag, dass er DC19 selbst in Reborn aufgezeichnet hat. Die Episode ist von den Belegen zum Original ausgeschlossen. Blitz ändert die Werte des Ziels von 3/5 auf 3/1. Die Gesundheit des Gegners sinkt von 26 auf 22. Vertreiben wird durch Prophezeiung ausgespielt. Bei Sekunde 13 ist Abtrünniger Magister bereits in der Hand, das Ziel ist noch im Spiel. Bis Sekunde 15 ist das Ziel verschwunden, und der Gegner steht bei 18. Zweimal 4 ist mit Ärgersucher vereinbar, der den Schaden, den er nimmt, an seinen kontrollierenden Spieler weiterleitet. Das Ergebnis bezieht sich nur auf den gezeigten Build von Reborn. Seine Nummer ist unbekannt. Wann der Server den zweiten Schaden berechnet hat, lässt sich nicht bestimmen. Die Vernichtung durch Durchdringender Speer aus DC07 bleibt eine separate Frage.

**Nur Reborn**　[DC19 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455611165399846954) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC20 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1476310733179588679) · [DC21 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1487865895358566550)

### 910 · Welches Material würde den Streit um Abtrünniger Magister entscheiden?

Suche nach einer datierten Aufzeichnung des Originals mit Blitz auf einen 3/5-Ärgersucher bei 26 Gesundheit, mit intakter Rune bei 25 und einem lebenden Ziel nach der ersten Schadensinstanz. Die Variante mit Vertreiben prüft die Rückkehr, Durchdringender Speer prüft den Tod, Verstummen prüft den Verlust des Textes. Wenn das Ziel bei 3/1 ist und sein kontrollierender Spieler bei 22, bedeutet das Erhaltenbleiben des zweiten Schadens den Tod von Ärgersucher und 18 Gesundheit; die Aufhebung lässt 3/1 und 22. Schließe Schutzzauber, Verhinderung und andere Schadensquellen aus. Wenn beide Modelle dasselbe Ergebnis zulassen, belegt die Partie nicht, wie die Warteschlange aufgebaut ist.

**Offen**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC22 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456345004229263552) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479)

### 911 · Beide Spieler nehmen tödlichen Schaden

Beide Spieler durch einen Effekt bei 0 oder weniger. Für den Client 2.10–2.11 entscheiden dies zwei aufgezeichnete Tests: die niedrigere endgültige Gesundheit verliert, und bei gleicher Gesundheit hat der Spieler gewonnen, der den Effekt im eigenen Zug verursacht hat (104.6a). Berichte von Spielern seit 2016 stimmen überwiegend überein (E376, E278, E188). Drei Punkte sind offen. Erstens, gleiche Gesundheit im Zug des Gegners des Initiators: ein Bericht sagt, dass der Spieler gewann, dessen Zug es war (E189). Zweitens, der Client vor 2.0: die Berichte widersprechen einander (H84, E12, E13, E65, E372). Drittens, das Unentschieden: der Client hat dafür einen Text (E33), und sein Code hat ein Ende der Partie ohne Sieger, aber der Teil, der es aufrufen würde, ist nicht im Client (CC05). B-935 ist in diesem Eintrag aufgegangen.

> Benötigt: eine Aufzeichnung des späten Clients, in der Befallener Alit oder Flammenmantel im Zug des Gegners bei gleicher Gesundheit wirkt; eine beliebige Aufzeichnung vor 2.0, in der der Initiator weniger Gesundheit hat; eine beliebige Aufzeichnung des Bildschirms “UNENTSCHIEDEN”.

**Offen**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [X09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [X10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/qwuame/) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [H85 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/aev0tz/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E188 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/718511233501888632) · [E189 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1138445605656604753) · [E312 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/330598359012474884) · [E313 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/366232425489104896) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176) · [E411 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/210579091789840406) · [CC05](TESL_client_code.txt)

### 912 · Was beweist ein leeres Spielfeld nach Eine neue Ära?

Ein leeres Spielfeld ist damit vereinbar, dass nichts beschworen wurde, und auch mit einer Beschwörung vor dem Mischen. Um beides zu unterscheiden, braucht man den Beschwörungsverlauf, einen verfügbaren Platz, tatsächliche Kosten von 11 und ein bestätigtes Ziel mit Kosten 11 im Deck vor der Aktion. Wenn die einzige Ayleïdenwächterin im Spiel ist, findet eine frühe Suche sie nicht. Prüfe außerdem, ob ein Süßkringel erscheint, auch nur kurz (A-1004). Bei Umaril ist die Bedingung das Verlassen des Spiels selbst. Seine Verstummte Rückkehr während derselben Aktion prüft ein anderes Ereignis. Die Aktion, die Akademie von Winterfeste beim 11. Gebrauch gibt, ist eine separate Auswahl aus einem anderen Vorrat.

**Hinweis zur Methode**　[V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/)

### 913 · Was ist in einer Aufzeichnung zu Haafingar-Marodeur zu prüfen?

In der Diskussion zu einem Video von Justin Larson, um 28:00, wird behauptet, dass bei 18 Gesundheit ein Angriff die Schwelle von 15 überschritt, der erhaltene Dämmerbrecher Ruheloser Templer vernichtete und die Heilung den Gegner auf 18 zurückbrachte. Dann soll ein weiterer Treffer angeblich dieselbe Schwelle erneut aktiviert haben. Benötigt werden: die Anzahl der Runen, beide Ziehvorgänge, das Reihensymbol und die Quelle jedes Gegenstands. Dies ist die alte Chaos-Arena, und der Build ist unbekannt. Der Link führt zu einer Nacherzählung.

**Offen**　[Y33 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ohe705/) · [Y32 · Original](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-july-monthly-card)

### 914 · Welches Ergebnis würde einen abgebrochenen Effekt von einer unterbrochenen Kette unterscheiden?

Bei 26 Gesundheit lässt ein Treffer für 1 25 übrig. Wenn eines von fünf Exemplaren von Gnadenlose Räuberin durch eine Prophezeiung entfernt wurde, würden fünf zusätzliche Punkte die Gesundheit auf 20 bringen, und vier ließen 21 übrig. Bei 24 unmittelbar nach dem Treffer, wenn die Rune bei 25 bereits vernichtet ist, vernichten beide Ergebnisse die nächste Rune. Um dies im Video zu prüfen, zähle die Gesundheit vor der nächsten Reaktion und schließe Heilung, anderen Schaden und Verhinderung aus. Für ein Verstummen aus einer Rune nach 2.10 gilt A-504. Durchdringender Speer und Vertreiben brauchen eigene Beobachtungen.

**Schlussfolgerung**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y34 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/k7b1cw/) · [V14 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=512s) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/)

### 915 · Was hat die Rückkehr von Sonne-im-Schatten überstanden?

Die Hypothese “nur die Animation blieb übrig” erklärt weder die freie Wahl einer Aktion noch das Verbrennen genau der gewählten Karte. Allerdings liefern sowohl eine erhalten gebliebene separate Beschwörung als auch eine beim Ausspielen von Ulfrics Aufstand gespeicherte Liste von Effekten dieses Ergebnis. Der Clip beginnt nach der Rückkehr. Eine Bemerkung während der Partie bestätigt die Rekonstruktion, ersetzt aber kein Einzelbild des Entfernens. Das Protokoll bei 00:26 zeigt Therana und Ulfrics Aufstand, während das aktuelle Ziel Abgeschworener Führer ist. Die erneute Prüfung in 0.19 erklärt die Abweichung: das Protokoll zeigt das frühere normale Ausspielen von Sonne-im-Schatten. Während der aktuellen Kette ändert es sich nicht, und es wird bei 01:13,5 vollständig neu geschrieben. Dass die Kette erst aufgezeichnet wird, wenn sie endet, ist eine Schlussfolgerung. Siehe A-630. Bei 01:13 wird die Eingabeaufforderung für Entfernen abgebrochen. Es gibt hier keinen wiederholten Test. Um die Reihenfolge zu prüfen, wird ein früherer Abschnitt dieser Partie benötigt. Für den Streit um When/After wird eine andere Episode benötigt (B-910). Ein Link zu einem bestimmten Discord-Anhang wurde nicht belegt.

**Offen**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [Z04 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456316172764057771) · [Z05 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467122602660331574) · [Z06 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467131414138061044) · [Z18 · October 2020 reward](https://bethesda.net/en-US/news/the-elder-scrolls-legends-october-2020-monthly-reward-card) · [Z19 · OBS release date](https://obsproject.com/blog/obs-studio-27-released)

### 916 · Hüterin des Flüsterns und eine Verstummte Rückkehr

Für den späten Client durch eine Aufzeichnung geklärt (V26, veröffentlicht am 13.09.2022). Hüterin des Flüsterns ist im Spiel, und ihr Text “Other friendly creatures are immune to Silence” ist lesbar. Umaril wird in der rechten Reihe vernichtet und kehrt in der linken mit seinem vollen Text, Wächter und ohne Zeichen von Verstummen zurück. Nach einer zweiten Vernichtung kehrt er in der rechten Reihe zurück, wieder ohne Verstummen. Dann wird Hüterin des Flüsterns selbst Verstummt. Beim dritten Mal erscheint Umaril mit Wächter, und etwa 0,6 s später wird Verstummen auf ihn angewendet. Der Schutz erstreckt sich also auf den zurückgekehrten Umaril, und Verstummen ist ein separater Schritt nach dem Eintritt. Die Regel ist 704.5b.

Grenzen. Am 10. Oktober 2019 berichtete ein Spieler das Gegenteil (K04), ohne Aufzeichnung; der Moderator von TES MEISTERS beschrieb den Schutz am 1. Dezember 2019 (V35). Ob sich das Verhalten zwischen diesen Daten geändert hat oder ob der Bericht eine andere Stellung beschreibt, ist nicht bekannt. Patch 2.15 korrigiert Verwandeln und erwähnt Hüterin des Flüsterns nicht. Eine Einzelbildprüfung dieser Episode zeigt eine 6/3, die mindestens viermal ohne Verstummen in die andere Reihe zurückkehrt, und einen Verstummen ähnlichen Effekt erst, nachdem eine benachbarte Kreatur stirbt; die Kartennamen nennt nur die Beschriftung (E133).

**Beobachtung**　[K04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/) · [V26 · YouTube](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K14 · Catalogue](https://tesl-decks.com/en/cards/keeper-of-whispers-jl) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V35 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s) · [E133 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s)

### 917 · Erhält Auridon-Paladin Entzug vor dem Kampf?

Das Erhalten von Entzug nach Verstummen wird in B-922 analysiert. Um den Moment der Heilung in einer archivierten Partie zu bestimmen, suche nach der ersten Aktion des Zugs ohne vorherigen Entzug. Zerquetsche den Schwächling schickt einen 4/4-Auridon-Paladin gegen eine 4/5 ohne Schutzzauber oder andere Effekte. Dem Gegner bleibt eine 4/1, und Auridon-Paladin stirbt. Mit frühem Entzug und normaler Heilung im eigenen Zug erhält der Spieler 4 Gesundheit. Null Heilung ist ohne Vergleich mit einem Kampf, den Auridon-Paladin überlebt, und mit einem Tod, bei dem Entzug bereits vorhanden war, nicht eindeutig. Selbst +4 beweist nur, dass Entzug zum Zeitpunkt des Treffers erhalten war, nicht, dass die Fähigkeit nach dem Tod ausgeführt wurde. Ein solches Einzelbild gibt es noch nicht.

**Offen**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/fyu3e7/) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action)

### 918 · Wie man den Schaden von Lillandril-Hexenmagierin bei ihrem Tod prüft

Fügt Lillandril-Hexenmagierin ihren Schaden zu, wenn sie durch dieselbe Aktion stirbt? Die Berichte widersprechen einander: ja für den Client vom März 2018 (H86); nein, wenn Dunkle Wiedergeburt sie opfert, sowohl im alten Client (E318) als auch im Dezember 2018 (E17). Alles sind Aussagen ohne Aufzeichnung.

> Benötigt: eine Aufzeichnung nach 2.11: Zerquetsche den Schwächling mit einer einzigen 5/4-Lillandril-Hexenmagierin gegen eine 4/6, ohne andere Effekte, abseits einer Rune. Lillandril-Hexenmagierin stirbt; achte darauf, ob der Gegner 1 Gesundheit verliert.

**Offen**　[J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E318 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/369625372787998722)

### 919 · Eine Rune und zwei Machtschwellen

Markt der Schwindler (When), Schwimmt-in-der-Nacht (After) und Morthal-Henker (When, bei der Vernichtung einer Rune) können auf eine kostenlose Karte reagieren. Der Schaden von Markt der Schwindler kommt vor dem Effekt der Aktion (602.4c), die Prophezeiung für die Rune wurde aber erst nach diesem Effekt angeboten (E29). Die Reihenfolge von Schwimmt-in-der-Nacht und Morthal-Henker relativ zur Prophezeiung ist nicht belegt.

> Benötigt: eine Aufzeichnung: ein 2/2-Schwimmt-in-der-Nacht und ein 2/4-Morthal-Henker bei einem Spieler, ein kostenloser Leichter Schutz, der Gegner bei 26 mit intakter Rune bei 25, und Nixhund aus dieser Rune. Welche der zwei Kreaturen er mit Fesseln belegt, zeigt, welche Verstärkung bereits vorhanden war.

**Offen**　[J10 · Catalogue](https://tesl-decks.com/en/cards/morthal-executioner-kQ) · [J11 · Catalogue](https://tesl-decks.com/en/cards/nix-hound-lA) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [J16 · Before 1.64](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-lane-effects-and-prophecies) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg)

### 920 · Abtrünniger Magister und zwei Gründe für fehlenden Schaden

Warum Abtrünniger Magister den Schaden manchmal nicht wiederholt: das Ziel könnte zuerst gestorben sein, oder Abtrünniger Magister selbst könnte das Spiel verlassen haben. Ein Fehlerbericht von 2019 sagt, dass er Feuersturm nie wiederholt (H89), ohne zu sagen, wer überlebt hat. Siehe auch B-910.

> Benötigt: eine Aufzeichnung mit einem einzigen Ziel wie Ärgersucher (B-910), oder Massenschaden, bei dem zu sehen ist, dass ein Ziel mit 4–6 Gesundheit 3 verloren hat, bevor die Karte Abtrünniger Magister das Spiel verließ. Berücksichtige Verstummen und Rückkehr separat.

**Offen**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [J15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cq1miw/) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [H89 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ajfd2j/)

### 921 · Wie man den Schaden in alten Videos liest

Die Reihenfolge von Markt der Schwindler und Lillandril-Hexenmagierin ist belegt. Vor 2.11 fügte eine einzelne Lillandril-Hexenmagierin 2 je Aktion zu und Markt der Schwindler 1, sodass sich die zwei Treffer in der Größe unterscheiden. In einer im April 2019 veröffentlichten Aufzeichnung wird ein kostenloser Fluch gespielt, während der Gegner bei 14 Gesundheit ist: Markt der Schwindler lässt 13 übrig, die Kreatur erhält dann −1/−1, und Lillandril-Hexenmagierin lässt dann 11 übrig (E27). In einer im Mai 2019 veröffentlichten Aufzeichnung wird ein kostenloses Debilitate gespielt, während der Gegner bei 15 ist: Markt der Schwindler lässt 14 übrig, die Kreaturen werden geschwächt und zwei sterben, und Lillandril-Hexenmagierin lässt dann 12 übrig (E28). Die Regel ist 602.4c. In einer im September 2019 nach 2.11 veröffentlichten Aufzeichnung treffen ebenso zwei Exemplare von Markt der Schwindler vor Debilitate; Lillandril-Hexenmagierin ist dort nicht im Spiel (E30).

Die Stelle der Rune bleibt offen. In E27 erlischt die Rune bei 10 direkt nach dem Treffer von Markt der Schwindler, bevor das Ergebnis des Fluchs zu sehen ist, und Lillandril-Hexenmagierin trifft später. In E29 senken zwei Exemplare von Markt der Schwindler die Gesundheit des Gegners bei einem kostenlosen Cruel Firebloom von 26 auf 24, die Rune bei 25 bleibt erleuchtet, bis der Schaden der Aktion ankommt, und erst dann wird eine Prophezeiung angeboten; der Gegner spielt Shrieking Harpy aus. Lillandril-Hexenmagierin ist dort nicht im Spiel. Benötigt wird eine Aufzeichnung, in der Markt der Schwindler eine Rune mit einer Prophezeiung vernichtet und Lillandril-Hexenmagierin im Spiel ist.

Die Stelle der Rune lässt sich an der Gesundheit ablesen. Der Gegner hat 26 Gesundheit und eine intakte Rune bei 25, Markt der Schwindler und Lillandril-Hexenmagierin sind im Spiel, und es wird eine kostenlose Aktion ohne eigenen Schaden gespielt. Ist die Gesundheit beim Prophezeiungsfenster 25, öffnete sich das Fenster vor dem Treffer von Lillandril-Hexenmagierin; ist sie 23, danach. Nach 2.11 fügt Lillandril-Hexenmagierin 1 zu, und die zweite Zahl ist 24. In V29 ändert sich die Reihenfolge, in der Markt der Schwindler und Lillandril-Hexenmagierin aufgezählt werden, bereits in der Einleitung. In V27, V28 und V30 belegen die Wörter Eissturm und Lillandril-Hexenmagierin in einem Video für sich nicht das gemeinsame Vorhandensein im erforderlichen Moment.

**Beobachtung**　[V27 · YouTube](https://www.youtube.com/watch?v=R1f7U2MAruE&t=120s) · [V28 · YouTube](https://www.youtube.com/watch?v=9D2AdO0jBfY&t=948s) · [V29 · YouTube](https://www.youtube.com/watch?v=MW1IdvT0RS8&t=33s) · [V30 · YouTube](https://www.youtube.com/watch?v=8hlkEloguF8&t=215s) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [J14 · Catalogue](https://tesl-decks.com/en/cards/lightning-bolt-jH) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 922 · Auridon-Paladin · was Verstummen unterscheidet

Nach Solos Aussage erhält Auridon-Paladin bei TES MEISTERS nach Verstummen Entzug. Die Episode mit diesem Einzelbild wurde noch nicht identifiziert. V31 und V32 enthalten Ratschläge zum Anwenden von Verstummen auf eigene Kreaturen; die Untertitel enthalten keine Bestätigung dieser Kombination. Wenn die erste Aktion des Zugs selbst Verstummen auf Auridon-Paladin anwendet und dann ein neuer Entzug ohne andere Quellen sichtbar ist, sagt das einfache Modell “When gibt den Bonus vor der Aktion, einmal” ein falsches Ergebnis voraus. Würden der Bonus und Verstummen gleichzeitig angewendet, ließe auch die Reihenfolge aus A-409 die Karte ohne Entzug. Möglich ist eine frühe Registrierung mit später Vergabe des Bonus oder eine besondere Reihenfolge für diese Karte. Prüfe das Vorhandensein von Entzug davor und danach, das Verschwinden des ursprünglichen Textes und das Fehlen einer zweiten Aktion. Die separate Frage nach dem Moment des Kampfs bleibt in B-917.

**Solos Aussage · Einzelbildsuche**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [T02 · Patch archive](https://legends-decks.com/archives/30854) · [V31 · YouTube](https://www.youtube.com/watch?v=30TjfGUsYl4&t=22s) · [V32 · YouTube](https://www.youtube.com/watch?v=-z-8Ye7s8hI&t=85s)

### 923 · Koch der Bluthand · doppeltes Verstummen

In TES MEISTERS Nr. 12 zitiert der Moderator bei 01:37 TESLA175 aus den Kommentaren zu Nr. 11. Zuerst entfernt das Verstummen eine Verstärkung von einer Kreatur, dann wirkt es auf Koch der Bluthand. Laut dem Bericht behält Koch der Bluthand die erhaltene Verstärkung. Dies ist eine einzelne Aussage. Die Karte Verstummen passt nach ihrem Text; sie muss im Einzelbild identifiziert werden. Wenn die gegnerische Kreatur eine +3/+0-Verstärkung verliert, lassen sich bei einem ursprünglichen 2/2-Koch der Bluthand ohne andere Effekte zwei Endstände unterscheiden. Bei sofortiger Verstärkung und deren anschließender Entfernung bleibt 2/2. Wird die Verstärkung nach dem Verstummen angewendet, ist das Ergebnis 5/2. Das zweite Ergebnis lässt auch die gemeinsame Verarbeitung beider Ziele mit anschließend vergebener Verstärkung zu. Die Wahl der Ziele datiert für sich nicht die Anwendung der Effekte. Anders als bei Auridon-Paladin entsteht die When-Bedingung hier, wenn sich die Werte innerhalb der Aktion ändern. Auch das Auslaufen der Verstärkung einer anderen Karte hätte den Anstieg bewirken können, daher wird ein Einzelbild vor dem Ende des Zugs benötigt. Einzelbildprüfungen von Aufzeichnungen aus 2019–2021 zeigen, dass ein einzelner −1/−1-Effekt Koch der Bluthand sowohl +1 Macht als auch +1 Gesundheit gibt (E108, E107). Im Video V11 selbst lässt bei 02:04 eine Aktion mit zwei Zielen eine gegnerische 14/10 mit Verstummen bei 1/1 zurück, und die 2/2 des Spielers, von der Beschriftung Koch der Bluthand genannt, endet bei 15/11 (E109): der Zuwachs bleibt erhalten, allerdings ist nicht lesbar, ob Koch der Bluthand Verstummt wurde.

**Ton und Kommentar · Beispielrechnung**　[V33 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=97s) · [V34 · YouTube](https://www.youtube.com/watch?v=a9UGY1eV37s&t=0s) · [TM01 · Catalogue](https://tesl-decks.com/en/cards/bloody-hand-chef-yl) · [TM02 · Catalogue](https://tesl-decks.com/en/cards/mute-yq) · [TM03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [T04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dx25h6/) · [E108 · YouTube](https://www.youtube.com/watch?v=1ohO2h8sc_c&t=813s) · [E107 · YouTube](https://www.youtube.com/watch?v=tI9e5hpg2Uw&t=213s) · [E109 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=124s)

### 924 · Zwei Exemplare von Umaril · wann das Opfer für Verraten verfügbar ist

In der Episode vom 13. Oktober 2020 beschreibt der Moderator je einen Umaril auf jeder Seite. Nach Eine neue Ära landen beide bei dem Spieler, der sie ausgespielt hat. Der Moderator spricht davon, einen von ihnen für eine wiederholte Aktion durch Pilzturm zu opfern. Dies ist eine frühere Beschreibung als X05. Wenn das Menü für Verraten erlaubt, genau den zurückgekehrten Umaril zu wählen, ist er bereits bei der Wahl des Opfers verfügbar, bevor die Wiederholung ausgeführt wird. Zur Prüfung suche nach leeren Plätzen in den Reihen, beiden Karten vor der Aktion, der Hervorhebung zulässiger Opfer und dem Verschwinden der gewählten Karte. Die Identität der Instanzen und das Vorhandensein von Exemplaren im Deck lassen sich aus der Rede nicht belegen. Für Kantor von Akatosh ist die Bedingung an das Ausspielen einer Aktion gebunden, für Umaril an das Verlassen des Spiels. Ein Vergleich von V11 und V37 begründet keine allgemeine Priorität von When gegenüber After. Eine Einzelbildprüfung der Episode zeigt, dass nach Eine neue Ära zwei 6/3-Umaril mit Verstummen in der rechten Reihe des Spielers erscheinen, der sie ausgespielt hat; die Eingabeaufforderung für Verraten kommt erst, nachdem beide zurückgekehrt sind, ein zurückgekehrter Umaril ist wählbar, und nach dem Verraten-Exemplar kehrt keiner von beiden zurück (E92). Welcher der beiden dem Gegner gehörte, lässt sich nicht sagen.

Über die Gegenstände von Kreaturen, die durch Eine neue Ära genommen wurden, schrieb ein Spieler im Dezember 2024, dass sie auf den Ablagestapel des Spielers gehen, der sie genommen hat, nicht auf den des früheren Besitzers (E210). Sein Screenshot zeigt einen Ablagestapel mit Gegenständen darin, aber nicht, wessen Ablagestapel es ist, weder Eine neue Ära noch den Diebstahl, sodass die Aussage allein auf seinen Worten beruht.

**Einzelbild-Beobachtung · Grenzen angegeben**　[V37 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=60s) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [E92 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=84s) · [E210 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1323781456668917840)

### 925 · Verraten und Therana · zwei After-Fähigkeiten beim ersten Ausspielen

In der Ankündigung von Bethesda beginnt die Bedingung für Verraten mit After you play this action. Therana hat After you play an action. Bei einer Aktion unter Pilzturm beziehen sich beide Bedingungen auf ein Ausspielen. Wenn der Spieler Therana opfert, reicht das Wort After allein nicht aus, um vorherzusagen, ob drei Exemplare ins Deck gehen. Patch 2.6 liefert einen separaten Bezugspunkt. Nachdem die einzige verbündete Kreatur durch Barilzars Tüfteleien verwandelt wurde, kann ihr Ergebnis geopfert werden, um eine gegnerische Kreatur zu verwandeln. Für diese Entscheidung zählt also die Stellung nach dem ersten Effekt. Der Patch legt die Reihenfolge zwischen zwei After-Fähigkeiten nicht fest. Im Clip V25 wird Therana nicht geopfert, aber die Reihenfolge ist sichtbar: drei Exemplare von Ulfrics Aufstand gehen nach dem Effekt der Aktion und vor der Eingabeaufforderung für Verraten ins Deck, und nach dem Effekt des Verraten-Exemplars wird Therana noch einmal ausgelöst. Siehe A-630. Eine Aufzeichnung vom August 2024, das Bild für Bild geprüfte Video V13, zeigt Exemplare einer ausgespielten Aktion, während eine für Therana gehaltene 5/10-Kreatur im Spiel ist, und keine, nachdem diese Kreatur für Verraten geopfert und die Aktion erneut ausgespielt wird (E106). Der Name der Kreatur und der Deckzähler sind nicht sichtbar, und die Einzelbilder schließen nicht aus, dass eine Wiederholung durch Verraten für sie kein Ausspielen ist. Eine Aufzeichnung vom Dezember 2024 zeigt, dass der durch Barilzars Tüfteleien erschaffene Speaker Terenus für dieses Ausspielen keine Aktion gibt und eine nach der Wiederholung durch Verraten (E91).

**Offizielle Regel und ihre Grenzen**　[BT01 · Houses of Morrowind announcement](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Houses of Morrowind release](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [V25 · Video](../en/TESL_Sun_in_Shadow.html) · [E106 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [E91 · YouTube](https://www.youtube.com/watch?v=PRsZX6i7Ytc&t=2306s)

### 926 · Pilzturm · eine Prüfung durch exakt tödlichen Schaden

In der schriftlichen Lösung X08 hat der Gegner 21 Gesundheit. Therana greift in Schritt 12 für 3 an. Die Handwerkerin beginnt mit 1 Macht. Sie erhält in den Schritten 1, 6, 7 und 15 vier direkte Verstärkungen durch Segen von Blattwasser. Von den 16 Schritten schließen wir die Kreatur in Schritt 3 und die zwei Angriffe in den Schritten 12 und 16 aus. Es bleiben 13 ausgespielte Aktionen. Acht ausgespielte Aktionen ohne Wiederholung geben der Handwerkerin acht Verstärkungen. Fünf weitere entfallen auf die Wiederholungen in den Schritten 5, 7, 9, 11 und 14. Wir erhalten 1 + 4 + 8 + 5 = 18 Macht. Zusammen mit dem Angriff von Therana ergibt das genau 21. Wenn die Effekte der Karten wiederholt werden, wobei die vier direkten Verstärkungen durch Segen von Blattwasser bleiben, aber die Reaktionen der Handwerkerin auf die Wiederholungen entfallen, ergeben sich nur 16 Schaden. Dies ist eine Berechnung aus dem veröffentlichten Lösungsweg mit normalen Werten und ohne andere Verstärkungen. In einer Aufzeichnung werden 18 Macht vor dem Treffer und eine Bestätigung des Lösungswegs benötigt.

**Rekonstruktion aus einer Lösung**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [BT08 · Catalogue](https://legends-decks.com/archives/30286) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s)

### 927 · Was zu messen ist, wenn Therana geopfert wird

In X08 wird Therana für Unerbittliche Macht geopfert. Vor Schritt 13 erwarten wir 14 Macht auf der Handwerkerin, nach der Wiederholung von Unerbittliche Macht 16, nach dem letzten Segen von Blattwasser 18. Vergleiche für Therana selbst die Deckgröße unmittelbar vor Schritt 13, im Opferfenster und nach Schritt 14 vor Segen von Blattwasser. Wenn es keine anderen Bewegungen gibt, beweist eine Zunahme um 3 vor der Wahl, dass die Exemplare bereits im Deck sind. Wenn die Deckgröße zwischen den ausgespielten Karten nicht sichtbar ist, bestimmt eine abschließende Zunahme um 3 nicht den Moment der Registrierung. Eine Zunahme von null bei zwei gezählten Schreien schließt das Fehlen einer Wiederholung als einzige Ursache aus. Berücksichtige für den ganzen Zug separat das Ziehen durch Graubart-Mentor und die Rückkehr von Segen von Blattwasser aus dem Ablagestapel. DC08 zeigt eine auf 4/9 verstärkte Therana und eine Verstärkung auf einer anderen Kreatur, nachdem sie das Spiel verlassen hat. In der schriftlichen Zugfolge wird das Opfer von einem Schrei ohne eine solche Verstärkung begleitet. Die Belege dieser Quellen dürfen nicht zu einer Abfolge zusammengesetzt werden. In V25 sind beide Mischvorgänge von Therana an der Animation sichtbar, aber die Deckgröße nach 00:30 wird nicht gezeigt, daher wurde die Zunahme nicht gemessen.

**Kriterien zur Prüfung einer Aufzeichnung**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT06 · Catalogue](https://tesl-decks.com/en/cards/greybeard-mentor-hC) · [BT07 · Catalogue](https://tesl-decks.com/en/cards/dragon-aspect-eJ) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 1003 · Welche Atronachen zufällig kamen

Für Hochfels-Beschwörerin (in die Hand) und Zuflucht der Magiergilde (ins Spiel) nannten Spieler 2019 den Flammenatronach, den Frostatronach und den Sturmatronach. Für jeden Effekt ist dies eine Arbeitsliste. Ein einziger bestätigter Fall, dass ein Fleischatronach, ein Lava-Atronach oder ein anderer Atronach vergeben wurde, würde die Vollständigkeit des entsprechenden Trios für diese Version widerlegen. Es gibt bisher keine offizielle erschöpfende Tabelle und keine Daten darüber, ob die Chancen gleich sind.

**Beobachtung**　[Y03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/c2jiej/) · [Y05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dep72w/) · [Y06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e3ok46/) · [Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y09 · Catalogue](https://tesl-decks.com/en/cards/mages-guild-retreat-kd) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types)

### 1006 · Prüfung der Richtung

Ein Spieler berichtete, dass Drachenruf Paarthurnax beschworen habe. Die umgekehrte Frage bleibt offen. Um zu bestätigen, dass Paarthurnax selbst Drachenruf gibt, muss die Herkunft des Schreis zu sehen sein. Dass er in mehreren Partien nicht kommt, unterscheidet schlecht zwischen einem Verbot und einem seltenen Ergebnis. Ebenso betreffen die Berichte über Sicht des zehnten Auges anstelle von Eine neue Ära beim elften Gebrauch von Akademie von Winterfeste nur die Akademie. Ein früher Bericht vom 18. Juli 2019 (V40) gibt das Ausgangsergebnis, bevor Eine neue Ära erschien. V12 und X07 stimmen damit überein. Die Beobachtungen erlauben keine Entscheidung zwischen einer unveränderten Liste und einer Einschränkung der verfügbaren Karten.

**Beobachtung**　[Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/f1rxo4/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/) · [V40 · YouTube](https://www.youtube.com/watch?v=4gkvrRWJM4o&t=69s)

### 928 · Schutzzauber: was When und After unterscheidet

Benötigt wird eine Aufzeichnung, in der die Reaktion auf die Vernichtung eines Schutzzaubers das Ergebnis desselben Ereignisses ändern könnte. Ein normaler Kampf ist dafür nicht geeignet: nach 504.2 fügen die Beteiligten gleichzeitig Schaden zu, und die Verdopplung der Macht von Iliac-Hexer beeinflusst das Ergebnis des Austauschs nicht. Geeignet ist ein Effekt mit zwei aufeinanderfolgenden Schadensinstanzen an Schornhelm-Champion mit Schutzzauber. Die erste Instanz entfernt den Schutzzauber, die zweite ist nicht kleiner als seine aktuelle Gesundheit und kleiner als seine Gesundheit mit der Verstärkung +3. Wenn Schornhelm-Champion überlebt, kam die Verstärkung zwischen den Instanzen. Prüfe die Client-Version und den Kartentext im Einzelbild. Benötigt werden Aufzeichnungen aus der Zeit vor 1.66 und danach. Dasselbe Ergebnis ist mit einer redaktionellen Änderung vereinbar, beweist sie aber nicht. Ein anderes Ergebnis würde zeigen, dass das Wort das Verhalten geändert hat. In den gesichteten Einzelbildern der Aufzeichnungen von Solo_mag aus 2023 wurde keine solche Episode gefunden. Der Eintrag Schutzzauber im Client-Glossar mit Stand 23.04.2023 nennt den Moment der Reaktion nicht.

Patch 1.63 erklärt das Wort After auf diesen Karten als Klarstellung: “to help clarify the proper timing of breaking a Ward”. Die Änderung des Verhaltens im selben Eintrag betrifft nur Ahnassi. Patch 1.66 brachte When ohne Erklärung zurück. Dies spricht für eine redaktionelle Änderung, beweist sie aber nicht.

Ein Steam-Bericht vom 04.07.2017, als der Text von Bretonen-Beschwörer After hatte, beschreibt einen verwandten Fall: Bretonen-Beschwörer greift Wilder Aschländer an, der Schutzzauber wird vernichtet, und die Fähigkeit von Wilder Aschländer fügt 3 Schaden zu und tötet Bretonen-Beschwörer, bevor der Atronach beschworen wird (E18). Wenn der Bericht zutrifft, kam unter After die Reaktion auf den Schutzzauber später als die gegnerische Fähigkeit; es gibt keine Aufzeichnung. Für den Text mit When, ab 1.66, wurde dasselbe Paar nicht gefunden.

**Offen**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E18 · Steam](https://steamcommunity.com/app/364470/discussions/1/1368380934290860184/)

### 929 · Muss die Quelle von After im Spiel bleiben?

Muss die Quelle einer After-Fähigkeit noch im Spiel sein, wenn die Fähigkeit abgehandelt wird? Belege für ja: ein Entwickler schrieb im Oktober 2019, dass Hannibal Traven die Aktion überleben muss, um sie zu lernen (N08); Berichte über Lillandril-Hexenmagierin (E17) und Kantor von Akatosh (E158, E302). Belege für nein: ein Bericht vom März 2018 über Kantor von Akatosh und Speaker Terenus (H86), bevor Kantor von Akatosh in 2.4 das After-Timing erhielt. Der Entwickler spricht von einer Karte, daher wird keine allgemeine Regel geschrieben. Der Client hat eine Methode, nach der jede Fähigkeit außer Letzter Atemzug die Anwesenheit im Spiel verlangen würde, aber nichts im Client ruft sie auf (CC03).

> Benötigt: der Original-Client ab 2.4: Kantor von Akatosh in einer vollen Reihe, die andere Reihe voll, eine Aktion vernichtet Kantor von Akatosh, und bekanntermaßen ist eine Kreatur mit denselben Kosten im Deck. Für die Runen-Familie: eine Prophezeiung, die Gnadenlose Räuberin vernichtet oder in die Hand zurücklegt.

**Offen**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [A03 · 1.68.0](https://legends-decks.com/archives/31059) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E158 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/579696991618203649) · [E302 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/510828243885228042) · [N08](https://web.archive.org/web/20191020225130/https://twitter.com/wrapter/status/1185967576712712192)

### 930 · Meister der Diebe und Flinker Schlag in 1.64

Der Eintrag in 1.64 kann für ein Argument über das Schicksal eines Effekts nach dem Verlassen seiner Quelle gehalten werden. Es geht um etwas anderes. Meister der Diebe erlaubt Kreaturen mit Dieb dauerhaft einen zusätzlichen Angriff. Flinker Schlag gibt einer Kreatur mittels einer Aktion einen zusätzlichen Angriff. Vor der Korrektur nahm das Entfernen von Meister der Diebe durch Prophezeiung der Kreatur auch den Angriff, den Flinker Schlag gegeben hatte. Dies ist eine Wechselwirkung zweier Erlaubnisse zum Angreifen. Der Eintrag betrifft weder das Timing von When und After noch Regel 603.4.

**Vorbehalt**　[H14 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 931 · Aufgabe unter Vivec

Beantwortet: ein Spieler unter Vivec, der aufgibt, verliert. Im Client-Code beendet eine Aufgabe die Partie sofort; ein Schutz vor dem Verlieren wird nicht berücksichtigt (CC05, Versionen 2.5.2 und 2.17.0). Eine Aufzeichnung von 2019 passt dazu: eine Niederlage unter einem Verehrten Vivec mit 39 Gesundheit (E32). Die Ursache wird dort nicht gezeigt; nach den Worten des Autors und der Patchnotiz von 2.5 (E36) war es wahrscheinlich eine automatische Aufgabe. Die Antwort beruht auf dem Code.

> Benötigt: nichts. Eine Aufzeichnung einer Aufgabe, die unter Vivec aus dem Menü gewählt wurde, wurde nicht gefunden.

**Beantwortet**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [E32 · YouTube](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E33 · Client text](TESL_client_strings.txt) · [CC05](TESL_client_code.txt)

### 932 · Der Schutz durch Vivec bei gleichzeitigem tödlichem Schaden

Regel 104.6 wurde für den Fall nicht beobachtet, dass beide Spieler 0 oder weniger erreicht haben und Vivec für einen von ihnen wirksam ist. Benötigt wird eine Aufzeichnung: Befallener Alit oder Flammenmantel, beide Spieler in Reichweite tödlichen Schadens, einer von ihnen hat Vivec und eine Kreatur mit dem Status Verehrt.

**Offen**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [PZD08 · D08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

### 933 · Jarl Balgruuf und die Reihenfolge zu Beginn des Zugs

Dass Jarl Balgruuf gegen Vivec gewinnt, sagen Spieler, die es getestet oder so verloren haben (H80, H81, E31), und das Referenz-Wiki; es gibt keine Aufzeichnung (104.4d). Es ist nicht bekannt, was zu Beginn des Zugs zuerst kommt: die Prüfung von Jarl Balgruuf, das Ziehen aus einem leeren Deck oder der Schaden von Pestkranker Alit. Ein Bericht sagt, dass solche Effekte nacheinander ablaufen und ein Sieg in der Mitte die übrigen abbricht (E12).

> Benötigt: eine Aufzeichnung des Beginns eines solchen Zugs.

**Offen**　[H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [W02 · Catalogue](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H80 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [H81 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E31 · Steam](https://steamcommunity.com/app/364470/discussions/0/1692669912387551036/)

### 934 · Ziehen ohne Runen: eine separate Bedingung oder Gesundheit 0

Zwei der drei Fälle beantwortet der Client-Code (CC02); für den ersten davon gibt es auch eine Quelle außerhalb des Codes. Ein Ziehen aus einem leeren Deck ohne Runen setzt die Gesundheit auf 0, selbst wenn der Spieler sich weit darüber geheilt hatte (die Beschreibung eines Videos von 2017 sagt dasselbe, E44). Unter Vivec wird positive Gesundheit zu 0, und negative Gesundheit ändert sich nicht. Der dritte Fall ist offen: ob Das mechanische Herz den Spieler vor einem solchen Ziehen rettet. Nach dem Bericht eines Spielers wurde es ausgelöst, als The Ultimate Heist einen Spieler ohne Runen auf 0 brachte (E14), aber die Anweisung von Das mechanische Herz selbst ist in Kartendaten, die nicht gelesen wurden.

> Benötigt: eine Aufzeichnung eines Ziehens aus einem leeren Deck ohne Runen, während Das mechanische Herz im Spiel ist.

**Offen**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H26 · 2.9](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H78 · YouTube](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [H79 · YouTube](https://www.youtube.com/watch?v=fBi3BqqJ3_4) · [H92 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9tbr8q/) · [E02 · YouTube](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [E14 · Steam](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E44 · YouTube](https://www.youtube.com/watch?v=RDUmDUo3Dig) · [E33 · Client text](TESL_client_strings.txt) · [E362 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/242747571326550017) · [CC02](TESL_client_code.txt)

### 935 · Hat sich die Regel der gleichzeitigen Niederlage zwischen den Clients geändert?

Zusammengeführt mit B-911: ob sich die Regel zwischen dem Client vor 2.0 und dem späteren geändert hat, ist dort der zweite offene Punkt, und das Unentschieden ist der dritte.

> Benötigt: Siehe B-911.

**Zusammengeführt mit B-911**　[H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E372 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/290572905836969985) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176)

### 936 · D11: der zurückgekehrte Schlammkrabben-Knöchelkneifer im Client ab 2.0

Für den Client 2.0, Oktober 2018, durch eine Aufzeichnung geklärt (E01). In Ulfrics Aufstand auf dem Spielfeld dieses Rätsels fügt die in die Hand zurückgelegte Krabbe keinen Schaden zu: nur die verbliebene Krabbe trifft, und die Gesundheit des Gegners sinkt von 12 auf 11. Der zurückgelegte Abgeschworener Führer führt seine Beschwörung dagegen aus: der Auswahlpfeil kommt aus der Hand. Der Autor schreibt, dass sich dies vom alten Client unterscheidet.

Im Vergleich mit früheren Beobachtungen. Die Aufzeichnungen vom April und Juni 2018 stammen vom Client vor 2.0, wo die Krabben ihren Schaden nach allen Eingabeaufforderungen zufügen, und aus der April-Aufzeichnung wird gefolgert, dass die zurückgelegte Krabbe ihren Schaden ebenfalls zufügt (A-632). Der Bericht vom Oktober 2018, dass der Lösung 1 fehlte, stimmt mit E01 überein, obwohl sein Autor den fehlgeschlagenen Schritt nicht nannte. Die UESP-Anmerkung vom 13.06.2022 sagt, dass eine zurückgelegte Kreatur ihre Beschwörung aus der Hand weiterhin aktiviert, aber ihr Beispiel ist Abgeschworener Führer (H77), und bei Abgeschworener Führer stimmt die Aufzeichnung damit überein.

Grenzen. Der Autor nennt das Verhalten einen Fehler. Patch 2.3 vom 01.11.2018 nennt nur die gezielte Beschwörung, und ob die Krabbe später korrigiert wurde, ist nicht bekannt: es wurde keine Aufzeichnung aus 2019 oder später gefunden. Die Lösung von D11 ergibt 13 Schaden im Client vor 2.0; für spätere Versionen ist dies nicht bestätigt. Was die Reihenfolge festlegt, in der Ulfrics Aufstand die Beschwörungs-Fähigkeiten ausführt, ist nicht sichtbar; die Position in der Reihe ist es nicht.

Zur Reihenfolge selbst gibt es Aussagen von Spielern aus 2018 und 2019: Ulfrics Aufstand folgt einer festen, in die Kreaturen eingebauten Reihenfolge, während Conscription sie nacheinander beschwört (E138). Niemand hat die Reihenfolge angegeben, und es gibt keine Aufzeichnung.

Weitere Aussagen von 2018, aus dem Client von Dire Wolf, nennen Paare von Kreaturen (E270) und eine Priorität jeder Karte mit Nixochse an erster Stelle, die ein Spieler auch auf Conscription anwendet (E271). Sie sind Erinnerungen, kein Test.

**Beobachtung**　[H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H77 · Ulfric’s Uprising](https://en.uesp.net/w/index.php?title=Legends:Ulfric%27s_Uprising&oldid=2642138) · [E01 · 20.10.2018](https://www.youtube.com/watch?v=vL63fiSBGEw) · [E270 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/446154361660375041) · [E271 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/481256781373505536) · [E138 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/467338099140067329)

### 937 · Was 605.2 und 605.2b unterscheidet

Ost-Kaiserliche Handwerkerin handelt vor der Beschwörung der beschworenen Kreatur (605.2b), berücksichtigt aber die Gesundheit, die Tapferer Verbündeter durch seine eigene Beschwörung erhält (605.2). Entweder kommt eine solche Beschwörung mit Ziel später als eine bloße Änderung der Werte, oder die Korrektur in 2.14 hat nur geändert, was die Prüfung von Ost-Kaiserliche Handwerkerin betrachtet. Der Patch-Text ist näher an der zweiten Erklärung. Berichte vor 2.14 zeigen, dass sich ähnliche Karten unterschiedlich verhielten (H87), was für eine Reihenfolge spricht, die Karte für Karte festgelegt ist.

> Benötigt: eine Aufzeichnung, in der die Reihenfolge der eigenen Verstärkung der Kreatur und der Verstärkung durch Ost-Kaiserliche Handwerkerin sichtbar ist.

**Offen**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H69 · S10, recording](https://www.youtube.com/watch?v=k8si48VnEbk) · [H87 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cx3p2b/) · [E162 · 1.60](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E319 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154) · [E403 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/212057308723675136)

### 938 · Was in den Aufzeichnungen von Solo_mag aus 2023 fehlt

Gesichtet wurden zehn Clips, vier kurze Aufzeichnungen und zwei Streams. In den gesichteten Einzelbildern nicht gefunden: Kantor von Akatosh, Vivec, Auridon-Paladin, Abtrünniger Magister, Ost-Kaiserliche Handwerkerin, Befallener Alit in einer Partie, Schutzzauber bei zwei Schadensinstanzen, eine aus einer Rune ausgespielte Karte mit Prophezeiung, gleichzeitige Niederlage beider Spieler, ein Ziehen aus einem leeren Deck, eine Kreatur mit Schatzsuche, eine Karte mit Erschlagen. Der Tooltip bei 10:03 der Aufzeichnung vom 12.04.2023, der früher als “Schatzsuche” vermerkt wurde, gehört zum Gegenstand “Schatzkarte” (auf dem Bildschirm: «Карта сокровищ»), dessen Text Schatzsuche (auf dem Bildschirm: «Охота за сокровищами») erwähnt; siehe A-632. Diese Aufzeichnungen schließen die Fragen B-910, B-922, B-928, B-929, B-936 und B-937 nicht ab. Die Streams enthalten überhaupt keine Partien. Siehe A-629.

Seit Ausgabe 0.21 wurden die Aufzeichnungen vom 12.04.2023 und 13.11.2023 zu Ende gesichtet. In der ersten wurde nicht jeder Tod in Schritten von 0,1 Sekunden geprüft: die Opfer und ein Teil der Kämpfe wurden an je sechs Einzelbildern geprüft. Eine Hand von mehr als 100 Karten und ein Versuch, einer Hand von 100 eine Karte hinzuzufügen, sind nicht in den Aufzeichnungen.

**Hinweis zur Methode**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H59 · 17.04.2023](../en/TESL_Solo_2023.html) · [H61 · 31.01.2023](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H65 · 07.11 and 13.11.2023](../en/TESL_Solo_2023.html) · [H70 · 13.11.2023, hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023, whole](../en/TESL_Solo_2023.html)

### 939 · Gilt Tödlich für Schaden aus einer Beschwörung?

Ja. In einer am 26.11.2018 veröffentlichten Aufzeichnung fügt Wildfeuer-Drache mit Tödlich durch seine Beschwörung sieben gegnerischen Kreaturen 1 Schaden zu. Ihnen bleiben 2 oder 8 Gesundheit, und alle sieben werden dann mit dem grünen Effekt von Tödlich vernichtet (H73). Der Artikel von Bethesda über diesen Clip führt das Ergebnis auf Tödlich zurück (H72). Die Regel ist 800.2a.

Die Aufzeichnung wurde im November 2018 veröffentlicht, und die Build-Nummer ist nicht sichtbar. Für den späten Client stimmen zwei Dinge mit ihr überein. Das Client-Glossar sagt, dass Tödlich eine Kreatur vernichtet, die “through combat or other abilities” Schaden genommen hat. In der Aufzeichnung vom 31.01.2023 fügt Wildfeuer-Drache mit verliehenem Tödlich fünfzehn Kreaturen 1 Schaden zu, und alle fünfzehn sterben, einschließlich derer, die noch Gesundheit übrig hatten; die Todesursache wird dort auf dem Bildschirm nicht genannt.

**Beobachtung**　[H61 · Wildfire Dragon](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H72 · Bethesda](https://bethesda.net/en-US/news/top-highlights-of-the-month-november-2018) · [H73 · YouTube](https://www.youtube.com/watch?v=gU_7-ZQXaWM)

### 940 · Wann Mutter der Nacht den Zähler prüft

Für einen einzelnen Tod geklärt. In einer am 06.01.2019 veröffentlichten Aufzeichnung nennt der Autor den Zählerstand laut: 16. Zwei gegnerische Kreaturen sterben, dann noch eine, und die Unterstützung wird nicht ausgelöst. Dann stirbt eine einzelne Kreatur, und Mutter der Nacht leuchtet auf, während die Todesanimation noch läuft; Schaden, Heilung und Ziehen folgen. Nach dieser Zählung ist es der zwanzigste Tod. Die Fähigkeit wartet nicht auf das Ende des Zugs. Die Regel ist 604.1b.

Grenzen. Der Zähler wird im Einzelbild nicht gezeigt, und kurz vor dem letzten Tod nennt der Autor eine Zahl, die um eins kleiner ist als die Anzahl der Tode. Für gleichzeitige Tode bleiben zwei Lesarten, die von außen gleich aussehen: die Bedingung ist beim zwanzigsten Tod erfüllt und der Effekt wird nach dem Schub angezeigt, oder der Zähler wird nach dem ganzen Schub geprüft. In beiden Aufzeichnungen mit einem Schub (H62, H75) kommt der Effekt, nachdem alle Kreaturen des Schubs gestorben sind.

**Beobachtung**　[H62 · Night Mother](../en/TESL_Solo_2023.html) · [H74 · single death](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75 · Ice Storm](https://www.youtube.com/watch?v=XH-IGIcR1l8)

### 941 · Ziehen für Runen in einer Trefferserie

Eine Prophezeiung unterbricht tatsächlich eine auf After aufgebaute Kette: Aufzeichnungen zeigen, dass Gnadenlose Räuberin und Dämmerstern-Heiler auf die Antwort des Gegners warten und dann weitermachen (E19, E22, auch E20, E21, E105). Der Client-Code hat eine separate Warteschlange für solche Fähigkeiten (CC08); dass sie auf eine Prophezeiung wartet, ist dort nicht zu sehen. Zwei Dinge sind offen: was geschieht, wenn die Prophezeiung Gnadenlose Räuberin oder Dämmerstern-Heiler selbst entfernt (in einer Aufzeichnung ist Gnadenlose Räuberin nach dem Prophezeiungsfenster weg und fügt keinen Punkt zu, E104), und ob auch eine Serie unabhängiger Treffer wartet.

> Benötigt: eine Aufzeichnung, in der die Prophezeiung Gnadenlose Räuberin oder Dämmerstern-Heiler entfernt und das Entfernen sichtbar ist; eine Aufzeichnung mehrerer unabhängiger Treffer mit einer Prophezeiung aus einer Rune in der Mitte.

**Offen**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H63 · Ring of Namira](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H93 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/6o1cse/) · [H94 · YouTube](https://www.youtube.com/watch?v=wx6vyaL4CNw) · [E03 · 08.05.2017](https://www.youtube.com/watch?v=A6n9WDyEwNw) · [E04 · 02.07.2017](https://www.youtube.com/watch?v=RC5la-HVKSE) · [E05 · 09.04.2018](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E06 · 01.10.2018](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [E07 · 22.08.2019](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [E19 · 16.03.2019](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E20 · 17.03.2018](https://www.youtube.com/watch?v=ppmfWCVc7m0) · [E21 · 09.10.2017](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E22 · 21.12.2018](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E23 · Steam](https://steamcommunity.com/app/364470/discussions/0/1470840994980124364/) · [E105 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s) · [E104 · YouTube](https://www.youtube.com/watch?v=nYHVG_v1tbo&t=776s) · [CC08](TESL_client_code.txt)

### 942 · Welche Exemplare von Irrlichtmutter ein Exemplar erschaffen

Mit fünf Exemplaren von Irrlichtmutter im Spiel erschienen zwei Exemplare, und dann war die andere Reihe voll (H59). Zwei Exemplare von Irrlichtmutter geben zwei Exemplare (H82, E09). Dies stimmt mit einem Exemplar von jeder Irrlichtmutter überein, solange Platz ist (605.4), aber eine Grenze von zwei ist nicht ausgeschlossen.

> Benötigt: der späte Client: mindestens drei Exemplare von Irrlichtmutter und drei freie Plätze.

**Offen**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H82 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4ymlx6/) · [H83 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4zijt8/) · [H76 · 1.59.2](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E09 · 21.08.2016](https://www.youtube.com/watch?v=hyHNQ2ePSmg) · [E110 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=173s) · [E116 · YouTube](https://www.youtube.com/watch?v=UUu093qxKOE&t=263s) · [E237 · Twitch](https://www.twitch.tv/eolis/clip/ExpensiveStupidHummingbirdSwiftRage)

Aufbau und Nummerierung sind nach dem Vorbild der Magic Comprehensive Rules vom 06.11.2026 gestaltet. Die Spielbegriffe, Siegbedingungen und die Reihenfolge der Ereignisse gehören zu TESL. MTG-Regeln werden nicht angewendet, um Lücken zu füllen. [Formatting model](https://magic.wizards.com/en/rules) · [Atlas](../en/TESL_Puzzles.html) · [Sources](../en/TESL_sources.html)

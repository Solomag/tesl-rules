# The Elder Scrolls: Legends · Regole del gioco

Gioco originale · edizione 1.0 · ricostruzione non ufficiale. I riferimenti nella forma 104.4d rimandano alle regole. Le sigle A-105 e B-911 rimandano a un’analisi e a una questione aperta. Gli esempi e le note chiariscono i limiti delle regole.

Informazioni su questa edizione. Questa è una traduzione del testo originale inglese dell’edizione 1.0; segue il testo inglese riga per riga. I numeri delle regole, i numeri delle analisi e delle questioni e gli identificativi delle fonti sono gli stessi in tutte le lingue. I nomi delle carte, delle abilità e dei termini di gioco sono i nomi ufficiali del client di gioco in questa lingua, ricavati dai suoi file di localizzazione; dove il client non ha un nome in questa lingua, è mantenuto il nome inglese. Le parole When e After, le citazioni da fonti inglesi e le etichette dei link sono lasciate in inglese. Il registro delle fonti e le pagine complementari sono disponibili soltanto in inglese. L’indice dei termini è in ordine alfabetico, quindi il suo ordine è diverso da quello dell’indice inglese.

Dopo ogni regola una riga indica quanto è fondata. Provato: lo affermano l’editore, uno sviluppatore o il testo del client stesso, oppure lo si vede in una registrazione del client originale, oppure lo si legge nel codice del client e concorda almeno una fonte indipendente. Dedotto: discende da indizi indiretti, soltanto dal wiki di riferimento o dalle parole dei giocatori, oppure è una definizione redazionale. Sconosciuto: nessuno lo ha stabilito. Lo stato riguarda l’affermazione principale; una parte più debole è indicata nella riga. Gli identificativi rimandano alle fonti stesse; il registro descrive ciascuna di esse.

Le note con citazioni e dubbi sono in un documento separato, [Evidence](../en/TESL_Evidence.html). Tutto ciò che non è risolto è in un unico elenco, [Open questions](../en/TESL_Open_questions.html).

## Sommario

1. Concetti di base
2. Carte e caratteristiche
3. Tipi di carta
4. Aree di gioco e zone
5. Turno e combattimento
6. Giocare, abilità ed effetti
7. Azioni di gioco e stati
8. Abilità e meccaniche

## 1. Concetti di base

### 100. Ambito di applicazione

**100.1** Il regolamento descrive una partita per due giocatori dell’originale The Elder Scrolls: Legends nell’edizione tarda delle regole, incluso l’aggiornamento 2.16.

> **Dedotto.** Enunciazione redazionale dell’ambito del regolamento. Nessuna fonte lo afferma.

**100.2** Se una modalità stabilisce zone speciali, valori iniziali, composizione del mazzo o l’obiettivo della partita, per quella modalità si applicano le condizioni indicate.

> **Dedotto.** Principio generale redazionale sulle modalità di gioco. Nessuna fonte lo afferma in questa forma.

**100.2a** La condizione di enigma “vinci in questo turno” limita il tempo per ottenere la vittoria. Una partita normale non ha questo limite.

> **Provato.** Un articolo ufficiale dice che un enigma può richiedere di vincere entro un solo turno. L’osservazione sulla partita normale è redazionale.　[E401](https://web.archive.org/web/20201109041235/https://legends.bethesda.net/en/article/5QNbW0yNPyy0ue0wyK4Oe8/introducing-puzzle-sets)

### 101. Applicazione delle regole

**101.1** Se un’istruzione di una carta modifica una regola generale, la modifica vale entro i limiti indicati sulla carta.

> **Dedotto.** Principio generale redazionale secondo cui il testo delle carte modifica le regole generali. Nessuna fonte lo afferma.

**101.1a** Il permesso di eseguire un’azione fuori dal suo momento normale cambia soltanto il momento della sua esecuzione. Restano gli altri requisiti, tranne quelli che anche l’effetto modifica.

> **Dedotto.** Generalizzazione redazionale, illustrata dalla Profezia. Nessuna fonte la afferma come regola generale.

> **Esempio.** Profezia permette di giocare subito e gratuitamente la carta pescata per una runa. Restano le restrizioni sulla scelta del bersaglio. Vedi 703.2.

**101.2** Quando si verifica un’abilità, si tiene conto di tutte le condizioni del suo testo, compresi il giocatore, la fonte dell’evento, l’area di gioco e il turno indicato.

> **Dedotto.** Principio redazionale di lettura del testo delle carte. Nessuna fonte lo afferma come regola generale.

**101.2a** Se un’abilità specifica un modo particolare di eseguire un’azione, ottenere lo stesso risultato in un altro modo non soddisfa di per sé la condizione.

> **Dedotto.** Generalizzato da pochi casi: il wiki di riferimento sulla Specialità e una distinzione ufficiale tra giocata ed Evocazione per le missioni.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Esempio.** Se è richiesto di giocare un oggetto, l’equipaggiamento tramite l’abilità di una creatura non conta. Vedi 601.3.

**101.3** Se più effetti si applicano a un solo evento, il gioco ne determina l’ordine. Per le combinazioni note valgono i chiarimenti in 604 e 605.

> **Provato.** Le note ufficiali delle patch parlano dell’ordine di disposizione e della priorità degli effetti stabiliti dal gioco. Il codice del client contiene un confronto per quest’ordine; il suo uso non si vede.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [CC08](TESL_client_code.txt)

### 102. Giocatori e controllo

**102.1** Ogni giocatore ha un avversario. Il giocatore di cui è il turno è considerato il giocatore attivo.

> **Dedotto.** Definizione redazionale di avversario e giocatore attivo. Nessuna riga del registro la afferma.

**102.2** Il controllore di una carta in gioco è il giocatore dalla cui parte essa si trova. Le parole “you” e “your” in un’abilità in gioco si riferiscono al suo controllore.

> **Dedotto.** Definizione redazionale di controllore. Il codice del client mostra soltanto che il ritorno in mano segue il controllore attuale.　[CC10](TESL_client_code.txt)

**102.2a** Le creature del giocatore indicato sono sotto il suo controllo. Le creature nemiche sono sotto il controllo del suo avversario.

> **Dedotto.** Definizione redazionale di creature tue e creature nemiche. Nessuna riga del registro la afferma.

**102.2b** Quando il controllo cambia, le verifiche successive sulla parte a cui appartiene una carta si effettuano in base al nuovo controllo. Vedi 404 e 502.3.

> **Dedotto.** Generalizzato da casi singoli: in una registrazione un Vivec rubato smette di proteggere la parte di prima, e il codice restituisce una carta al suo controllore attuale.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [CC10](TESL_client_code.txt)

### 103. Preparazione della partita

**103.1** In una partita normale ogni giocatore inizia con 30 di Salute, cinque rune e tre carte in mano.

> **Provato.** Le registrazioni mostrano 30 di Salute e tre carte iniziali. La parte sulle cinque rune si basa sul wiki di riferimento.　[E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s) · [H66](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**103.1a** Il client dice a ciascun giocatore chi inizia: “YOU GO FIRST” o “YOU GO SECOND”. In una registrazione il messaggio è sullo schermo mentre si sostituisce la mano iniziale (H66). Le righe del registro disponibili non dicono come viene scelto il primo giocatore.

> **Provato.** Entrambi i messaggi sono nel testo del client, e le registrazioni li mostrano durante la sostituzione.　[H66](../en/TESL_Solo_2023.html) · [E33](TESL_client_strings.txt) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s)

**103.2** Prima del primo turno ogni giocatore può scegliere una sola volta un numero qualsiasi di carte iniziali da sostituire. È consentito tenere l’intera mano.

> **Provato.** Le registrazioni e il testo del client mostrano la sostituzione delle carte scelte e il pulsante Tieni la tua mano.　[H66](../en/TESL_Solo_2023.html) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s) · [E33](TESL_client_strings.txt)

**103.2a** La sostituzione della mano iniziale è limitata nel tempo: il client mostra “Time remaining”. Dalla versione 2.6 questo timer è disattivato nei Challenge Matches. Vedi 107.2.

> **Provato.** Il testo del timer è nel file del client, e la modifica della 2.6 è in una nota della patch. Le durate dei timer non sono indicate.　[E33](TESL_client_strings.txt) · [E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538)

**103.2b** Dalla versione 2.2.1, una carta messa da parte nella sostituzione non può essere ripescata nella stessa sostituzione. Un’altra copia di quella carta che era nel mazzo può essere pescata.

> **Provato.** Lo afferma la nota della patch 2.2.1. Il ricordo di un giocatore lo contraddice: E239.　[E48](https://en.uesp.net/wiki/Legends:Patch/2.2.1) · [E350](https://discord.com/channels/186207370303504384/186207370303504384/226109422676475905) · [E239](https://discord.com/channels/186207370303504384/186207370303504384/525753460885553164) · [E72](https://discord.com/channels/186207370303504384/620315959730765846/632626131484278816)

**103.3** Il secondo giocatore riceve l’Anello della Magicka con tre usi. Vedi 106.3.

> **Provato.** Un articolo ufficiale assegna al secondo giocatore un anello con tre usi, e le registrazioni lo mostrano.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [H66](../en/TESL_Solo_2023.html) · [E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s)

**103.4** Ogni giocatore esegue la pescata normale anche nel suo primo turno. Vedi 500.

> **Provato.** Gli sviluppatori affermano che ciascun giocatore pesca una carta al turno uno.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

### 104. Fine della partita

**104.1** In una partita per due giocatori, la vittoria di uno dei giocatori termina la partita. La vittoria può derivare dalla sconfitta dell’avversario o da un effetto che assegna direttamente la vittoria.

> **Provato.** Le registrazioni mostrano la partita che termina con una vittoria. Le vittorie dirette derivano da testi delle carte citati dal wiki di riferimento.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.1a** Se un giocatore abbandona, la partita termina con la vittoria dell’avversario, indipendentemente dalla Salute di chi abbandona e dalla protezione di Vivec.

> **Provato.** Il codice del client termina subito una partita abbandonata e non controlla la protezione dalla sconfitta; il client ha un testo per la partita abbandonata (E33). La parte su Vivec si basa sul codice; una registrazione è compatibile ma non mostra la causa (E32).　[CC05](TESL_client_code.txt) · [E33](TESL_client_strings.txt) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5)

**104.1b** Se un giocatore si disconnette e non si riconnette prima che passino tre dei suoi turni, il client abbandona la partita per quel giocatore e l’avversario vince. Gli sviluppatori lo dichiarano dalla versione 2.5. Per deduzione da una sola registrazione, la protezione di Vivec non lo impedisce.

> **Provato.** Una nota della patch dichiara l’abbandono automatico dopo tre turni. La parte su Vivec è dedotta.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E402](TESL_sources.html#E402) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E294](https://discord.com/channels/186207370303504384/186207370303504384/507876571349254144)

> **Nota.** Il client può anche disconnettere un giocatore per inattività (E41).

**104.2** Un giocatore vince la partita per uno dei seguenti motivi, oltre all’abbandono di cui a 104.1a e all’abbandono automatico di cui a 104.1b.

> **Dedotto.** Introduzione redazionale all’elenco dei motivi di vittoria.

**104.2a** L’avversario perde la partita e il giocatore non la perde nello stesso momento. Vedi 104.3. Se la condizione di sconfitta è soddisfatta per entrambi i giocatori nello stesso momento, si applica 104.6.

> **Provato.** Le registrazioni mostrano un giocatore che vince quando perde soltanto l’avversario.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s)

**104.2b** Viene eseguito un effetto che ordina a questo giocatore di vincere la partita. Tale vittoria non richiede che prima sia soddisfatta la condizione di sconfitta dell’avversario.

> **Provato.** Il codice del client contiene un effetto che fa vincere la partita; un testo di carta citato dal wiki di riferimento dice “you win the game” (H24). Nel registro non c’è alcuna registrazione di una vittoria di questo tipo.　[CC05](TESL_client_code.txt) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H24](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/)

**104.3** Un giocatore perde la partita nei casi seguenti, a meno che il risultato non sia impedito.

> **Dedotto.** Introduzione redazionale all’elenco dei casi di sconfitta.

**104.3a** La Salute del giocatore è zero o inferiore a zero.

> **Provato.** Le registrazioni mostrano un giocatore che perde con Salute pari o inferiore a zero.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis)

**104.3b** Se un giocatore deve pescare una carta da un mazzo vuoto e al momento del tentativo non ha rune intatte, la sua Salute viene ridotta a zero e si applica 104.3a. Un mazzo vuoto non causa di per sé la sconfitta. Vedi 701.

> **Provato.** Le registrazioni mostrano la Salute che scende a 0 con una pescata da un mazzo vuoto senza rune. Il codice del client e il wiki di riferimento concordano.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis) · [CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**104.4** L’effetto di Vivec protegge il suo controllore dalla sconfitta di cui a 104.3 mentre l’abilità di Vivec è in vigore e quel giocatore controlla almeno una creatura con lo status Esaltata. Il testo della carta è più ampio: “you can’t lose the game”. I limiti della protezione rispetto a una vittoria diretta dell’avversario sono indicati in 104.4d.

> **Provato.** Il testo della carta dà la protezione con una creatura Esaltata, e le registrazioni mostrano la partita che continua sotto di essa.　[X11](https://legends-decks.com/archives/29387) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**104.4a** La condizione può essere soddisfatta da Vivec stesso o da un’altra creatura. La presenza di un’abilità Esaltazione su una carta senza l’acquisizione dello status Esaltata non è sufficiente. Vedi 804.1.

> **Provato.** Il testo della carta richiede una qualsiasi creatura Esaltata. Anche una nota della patch menziona Vivec con un’altra creatura esaltata.　[X11](https://legends-decks.com/archives/29387) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Esempio.** Nella soluzione dell’enigma D08, un giocatore con 1 di Salute e Vivec in gioco prima paga Esaltazione su Custode di Enamor, poi gioca Alit Afflitto e continua la partita.

**104.4b** La protezione conserva la possibilità di continuare la partita con Salute non positiva. Il giocatore subisce ancora danni e la sua Salute può essere negativa.

> **Provato.** Le registrazioni mostrano una Salute negativa sotto la protezione; le note delle patch e un articolo di assistenza dicono lo stesso.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [N07](https://web.archive.org/web/20200921181740id_/https://help.bethesda.net/app/answers/detail/a_id/43060/~/why-did-i-lose-a-match-when-my-opponent-had-negative-health-in-the-elder) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s)

**104.4c** Se la protezione è terminata e la Salute del giocatore continua a non superare zero, si applica 104.3a. Non occorre un nuovo danno.

> **Provato.** Una registrazione mostra la sconfitta immediata quando la creatura che protegge viene rubata con Salute negativa, senza nuovi danni.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E252](https://discord.com/channels/186207370303504384/186207370303504384/548040814551629824) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**104.4d** La protezione dalla sconfitta non impedisce al controllore di Vivec di vincere. Non impedisce nemmeno una vittoria diretta dell’avversario secondo 104.2b. Per Unisci le Casate lo riferiscono un giocatore che ha provato la coppia e uno che ha perso una partita in questo modo. Anche per Jarl Balgruuf ce n’è uno che l’ha provato e uno che ha perso. Per Il Tempo Sta Scadendo! lo afferma il wiki di riferimento. Non ci sono registrazioni.

> **Dedotto.** Si basa sui resoconti dei giocatori, sul wiki di riferimento e su una soluzione scritta di un enigma. Non ci sono registrazioni.　[H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [H80](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [H20](https://en.uesp.net/wiki/Legends:Vivec) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Esempio.** A ha −2 di Salute, Vivec è in vigore. A può vincere con un normale attacco se B perde. Se B soddisfa la condizione di Unisci le Casate, vince B. Se invece B rimuove con Silenziamento l’abilità dell’unico Vivec, A perde secondo 104.3a in assenza di altre protezioni.

**104.4e** Dalla versione 2.15, l’attivazione della carta Il Cuore Meccanico non annulla la protezione di Vivec. Se la Salute scende di nuovo a zero e le condizioni di 104.4 sono ancora soddisfatte, il giocatore continua la partita. Prima della 2.15 il giocatore poteva perdere in questo caso.

> **Provato.** La nota della patch 2.15 corregge la sconfitta con un Vivec attivo dopo Il Cuore Meccanico. Non c’è alcuna registrazione.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

**104.4f** Dalla versione 2.9, Il Cuore Meccanico evocato mentre la Salute del suo controllore è 0 o inferiore sotto la protezione di Vivec si attiva immediatamente.

> **Provato.** La nota della patch 2.9 dichiara l’attivazione immediata. Non c’è alcuna registrazione della 2.9 o di versioni successive.　[H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [E309](https://discord.com/channels/186207370303504384/186207370303504384/429697537864368138)

**104.5** Le condizioni delle carte che assegnano direttamente la vittoria vengono verificate nel momento che esse specificano.

> **Dedotto.** Generalizzazione redazionale dalle carte che fanno vincere.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.5a** Unisci le Casate verifica, quando l’azione viene eseguita, se tutti e cinque gli attributi sono rappresentati tra le carte in gioco del giocatore che l’ha giocata. In tal caso, quel giocatore vince. Vedi 105 e 403.

> **Dedotto.** Il testo della carta è noto soltanto da un catalogo di carte; un giocatore e una soluzione scritta di un enigma concordano. Non c’è alcuna registrazione.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**104.5b** Jarl Balgruuf verifica all’inizio del turno del suo controllore se le zone di quel giocatore sono piene. In tal caso, quel giocatore vince. Riempire le zone durante un turno non dà di per sé la vittoria. Vedi 402.2.

> **Dedotto.** Il testo della carta è noto soltanto da un catalogo di carte; un giocatore riferisce una sconfitta di questo tipo. Non c’è alcuna registrazione.　[W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/)

**104.6** Se un effetto riduce contemporaneamente la Salute di entrambi i giocatori a zero o meno, la protezione in vigore si applica a ciascun giocatore separatamente. Se un solo giocatore ricade nella condizione di sconfitta, si applica 104.2a.

> **Dedotto.** Generalizzazione redazionale. L’applicazione della protezione a ciascun giocatore separatamente non è stata osservata direttamente.

**104.6a** Se entrambi i giocatori ricadono nella condizione di sconfitta, perde il giocatore la cui Salute dopo l’effetto è più bassa. A parità di Salute, vince il giocatore il cui effetto ha causato la situazione, se ciò è avvenuto nel suo turno.

> **Provato.** Le registrazioni mostrano sia il caso di disparità sia quello di parità nel turno del giocatore che agisce. Il ricordo di un giocatore lo contraddice: E13.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E122](https://www.youtube.com/watch?v=Ij8XlyH-DPs&t=159s) · [E121](https://www.youtube.com/watch?v=0TBHAIveT7U&t=234s) · [X09](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [E278](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E13](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/)

> **Esempio.** Client 2.10–2.11, turno di A. A, con 2 di Salute, gioca Alit Afflitto contro B con 2 di Salute. Entrambi hanno 0, vince A. Se A avesse 1 di Salute, dopo l’Alit A avrebbe −1 contro 0, e A perderebbe.

**104.7** Il client ha testi che indicano il motivo di una sconfitta. Distinguono la sconfitta per mano dell’avversario, l’esaurimento delle carte, l’esaurimento del tempo e l’abbandono.

> **Provato.** I testi di sconfitta sono nel file di localizzazione del client. Quando ciascuno viene mostrato non è stato osservato.　[E33](TESL_client_strings.txt)

**104.7a** Il client ha anche un testo per una partita che finisce in pareggio: “The game ended in a draw.” Non è stata osservata alcuna partita con questo risultato, e non è stabilito quando il client usi il testo. Vedi 104.6 e B-935.

> **Provato.** Il testo del pareggio è nel file di localizzazione del client. Non è stata osservata alcuna partita con una schermata di pareggio.　[E33](TESL_client_strings.txt)

### 105. Attributi

**105.1** Il gioco ha cinque attributi: Forza, Intelligenza, Volontà, Agilità e Resistenza. Una carta neutrale non aggiunge un attributo.

> **Provato.** Il glossario del client nomina i cinque attributi. Che una carta neutrale non ne aggiunga alcuno discende dalla sua voce sulle carte Neutrale.　[N22](TESL_client_strings.txt) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [W06](https://legends-decks.com/archives/29048) · [E428](https://discord.com/channels/915948762638221362/915948762638221366/1102729898285617202)

**105.2** Se un effetto richiede la presenza di ogni attributo, si determina l’insieme complessivo degli attributi delle carte idonee. È sufficiente rappresentare ogni attributo una volta.

> **Dedotto.** Generalizzato da Unisci le Casate, il cui testo richiede almeno una carta di ciascun attributo.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**105.2a** Una carta con più attributi rappresenta ciascuno di essi. Più carte di un solo attributo non sostituiscono un attributo mancante.

> **Dedotto.** Si basa sul wiki di riferimento, sul resoconto di un giocatore e su una soluzione scritta di un enigma.　[W06](https://legends-decks.com/archives/29048) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**105.2b** Per Unisci le Casate si contano le creature, gli oggetti equipaggiati e i supporti del giocatore in questione. Le carte nella mano, nel mazzo e nel cimitero non si contano.

> **Dedotto.** Si basa sul wiki di riferimento, sul resoconto di un giocatore e su una soluzione scritta di un enigma. Non c’è alcuna registrazione.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W09](https://tesl-decks.com/en/cards/heavy-battleaxe-hX)

> **Esempio.** Nell’enigma D09 quattro attributi sono rappresentati da creature e la Forza è fornita da Ascia da Battaglia Pesante su Spettro dei Ricordi. Se l’unica fonte di Forza viene rimossa prima che l’azione sia eseguita, la condizione di 104.5a non sarà soddisfatta.

### 106. Magicka e costo

**106.1** La magicka attuale determina quanta magicka il giocatore può spendere in quel momento. La magicka massima determina il normale ripristino della magicka attuale.

> **Dedotto.** Il glossario del client dice che la magicka si spende per i costi e che la magicka massima cresce a ogni turno. Il resto è una definizione redazionale.　[N22](TESL_client_strings.txt) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A)

**106.2** All’inizio del suo turno, il giocatore aumenta di 1 la normale magicka massima fino a un massimo di 12 e ripristina la magicka attuale fino al massimo. La magicka avanzata dal turno precedente non si aggiunge a questo valore.

> **Provato.** Una registrazione mostra la crescita di 1 e il ripristino; un articolo di assistenza conferma che la crescita si ferma dopo il dodicesimo turno. La perdita della magicka avanzata è dedotta.　[H66](../en/TESL_Solo_2023.html) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**106.2a** L’effetto di una carta può portare la magicka massima oltre 12.

> **Provato.** Un articolo di assistenza dice che gli effetti delle carte possono spingere il numero oltre il massimo; le registrazioni mostrano da 13 a 16.　[N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [E186](https://www.youtube.com/watch?v=GKZKrZBm92k&t=3471s) · [E197](https://discord.com/channels/186207370303504384/186207370303504384/809398874263257108)

**106.3** Un giocatore può, una volta in ciascuno dei suoi turni, spendere un uso dell’Anello della Magicka per ottenere 1 magicka aggiuntiva per quel turno. L’anello non occupa un posto per carta supporto. In questo caso la normale magicka massima non cambia: la magicka attuale può risultare superiore al massimo.

> **Provato.** Le registrazioni e i testi ufficiali mostrano gli usi, la magicka aggiuntiva e l’assenza di un posto per carta supporto. Il limite di una volta per turno non è dichiarato direttamente.　[H66](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [E460](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0)

> **Esempio.** Nel quarto turno del secondo giocatore, dopo un uso dell’anello, il client mostra la magicka come “5/4”. Il momento dell’attivazione non è inquadrato; il risultato è visibile.

**106.4** Per pagare la giocata di una carta si usa il costo in vigore, tenendo conto delle modifiche. Il pagamento aggiuntivo per Esaltazione è disciplinato dalla regola 804.1.

> **Dedotto.** Generalizzato da singole carte e da una zona in cui si usa un costo modificato. Nessuna fonte dichiara la regola generale.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [E446](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E256](https://discord.com/channels/186207370303504384/186207370303504384/566944494398734356)

> **Nota.** Dalla 2.14, le giocate consecutive di Soulrest Marshal non cumulano più le loro riduzioni di costo (E164).

> **Nota.** L’Anello della Magicka non può essere distrutto dalla rimozione dei supporti e non attiva le carte che tengono conto dei supporti (E460).

### 107. Timer del turno e connessione

**107.1** In una partita contro un altro giocatore il turno è limitato nel tempo, tranne che nel primo turno di ciascun giocatore (107.1a) e in una partita Friend Challenge senza timer (107.1b). Quando il tempo sta per scadere, il client avvisa il giocatore e mostra i secondi rimasti. Quando è scaduto, il turno termina.

> **Provato.** I testi del client sul timer e le note delle patch attestano un timer del turno. Che il turno termini da solo allo scadere del tempo è dedotto; gli sviluppatori non indicano la durata.　[E33](TESL_client_strings.txt) · [E42](https://en.uesp.net/wiki/Legends:Patch/2.11) · [E449](https://web.archive.org/web/20191207080729id_/https://legends.bethesda.net/en/article/3ysg6x1KyQCIeKUe0cg0Gu/game-update-1-67-patch-notes) · [E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E183](https://www.youtube.com/watch?v=GKZKrZBm92k&t=7567s)

**107.1a** Il timer del turno non è mai attivo nel primo turno di nessuno dei due giocatori.

> **Dedotto.** Gli sviluppatori lo dicono soltanto per Friend Challenge. Per le altre modalità è una conclusione, e le parole dei giocatori vanno in senso contrario (E280, E79, E146).　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538) · [E79](https://discord.com/channels/186207370303504384/210450466914566144/447355661702135808) · [E146](https://discord.com/channels/186207370303504384/186207622909788161/479750199657627676)

**107.1b** In una partita Friend Challenge il timer del turno si usa soltanto se è stato attivato al momento della creazione della partita. L’opzione esiste dalla versione 1.72.0.

> **Provato.** Note delle patch degli sviluppatori e testo dell’opzione nel client; un articolo di assistenza conferma che prima il timer non c’era.　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [N14](https://web.archive.org/web/20200921181606id_/https://help.bethesda.net/app/answers/detail/a_id/35439/~/why-do-the-turn-timers-not-work-when-playing-a-friend-in-the-elder-scrolls%3A) · [E33](TESL_client_strings.txt) · [E412](https://discord.com/channels/186207370303504384/212992054526083072/1182402241341161482)

**107.1c** Dalla versione 2.11, una carta mandata in gioco dalla mano che non ha raggiunto il tavolo quando il timer finisce torna in mano. Dalla versione 2.1, la richiesta di scegliere una creatura da sacrificare scompare se non viene scelta alcuna creatura prima che il timer finisca.

> **Provato.** Note delle patch 2.11 e 2.1 degli sviluppatori, riportate da UESP e reperite nelle notizie di Steam. Nessuna registrazione.　[E42](https://en.uesp.net/wiki/Legends:Patch/2.11)

**107.2** La sostituzione della mano iniziale e la decisione su una carta con Profezia pescata per una runa distrutta hanno limiti di tempo propri. Dalla versione 2.6 il timer della sostituzione è disattivato nei Challenge Matches (103.2a). La Profezia dell’avversario non accorcia il timer del turno del giocatore attivo.

> **Provato.** Le note degli sviluppatori e i testi del client nominano questi timer e le correzioni; nessuna durata. Le parole dei giocatori contraddicono l’ultima frase: E193.　[E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [E33](TESL_client_strings.txt) · [E193](https://discord.com/channels/186207370303504384/186207370303504384/649303389917675562)

**107.3** Nel client precedente alla 2.0, un giocatore che lasciava scadere un intero turno aveva meno tempo nei turni successivi. Ciò si basa su una nota della patch e sul resoconto di un giocatore; per il client successivo non ci sono fonti.

> **Dedotto.** Una nota della patch menziona un timer separato per un giocatore AFK; che sia più breve risulta dalle parole dei giocatori. Nessuna registrazione.　[E38](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E43](https://steamcommunity.com/app/364470/discussions/0/2425614539590860096/) · [E406](https://discord.com/channels/186207370303504384/186207370303504384/212675180193906688) · [E353](https://discord.com/channels/186207370303504384/186207370303504384/227163048882733088)

**107.4** Se un giocatore perde la connessione, la partita prosegue e l’avversario vede “Waiting for opponent to reconnect...”. Un giocatore che rientra continua la stessa partita. Se il giocatore non rientra prima che passino tre dei suoi turni, si applica 104.1b.

> **Provato.** Nota degli sviluppatori sull’abbandono automatico, testo del client e una registrazione della schermata di attesa. Il rientro nella stessa partita si basa in parte sul resoconto di un giocatore.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E33](TESL_client_strings.txt) · [E227](https://discord.com/channels/186207370303504384/186207370303504384/631573534056906762)

**107.5** Dalla versione 2.13, una carta nella mano dell’avversario che entrambi i giocatori conoscono già viene mostrata a faccia in su finché resta in quella mano.

> **Provato.** Nota della patch 2.13 degli sviluppatori. Nessuna registrazione.　[E45](https://en.uesp.net/wiki/Legends:Patch/2.13) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

### 108. Arena e Gauntlet

**108.1** Arena e Gauntlet sono modalità di 100.2. In esse un giocatore gioca una serie: più partite di seguito con un mazzo che si conserva da una partita all’altra. All’interno di ogni partita si applicano queste regole, salvo dove la modalità stabilisce diversamente.

> **Provato.** Articoli ufficiali descrivono serie con un solo mazzo. Che queste regole si applichino all’interno di ogni partita è un’affermazione redazionale.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder)

**108.2** Il mazzo di Arena si costruisce all’inizio della serie. Il giocatore sceglie una di tre classi proposte e poi, di volta in volta, una di tre carte proposte, finché il mazzo ha 30 carte. In Versus Arena le tre carte sono della stessa rarità. Il mazzo si usa fino alla fine della serie. I limiti di dimensione di 201 non si applicano a esso.

> **Provato.** Articoli ufficiali indicano la scelta della classe e le scelte di una carta su tre fino a 30 carte. La stessa rarità e l’uso per l’intera serie si basano principalmente sul wiki.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E390](https://web.archive.org/web/20201109034713/https://legends.bethesda.net/en/article/67ZaA0Ht3G82CGOoMAcsEU/morrowind-comes-to-arena) · [E392](https://web.archive.org/web/20201108013532/https://legends.bethesda.net/en/article/3szThclff23G9s3HWPRXUf/the-alliance-war-comes-to-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena) · [E484](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682864512)

**108.3** In Versus Arena le partite si giocano contro altri giocatori. La serie termina con la settima vittoria o la terza sconfitta.

> **Provato.** Articoli ufficiali nominano la serie di 7 vittorie e la fine dopo tre sconfitte; il wiki afferma lo stesso. Nessuna registrazione.　[E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder) · [E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E463](https://web.archive.org/web/20261214224229id_/https://bethesda.net/en-EU/news/the-elder-scrolls-legends-enter-the-chaos-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena)

**108.4** In Solo Arena le partite si giocano contro avversari controllati dal client: otto avversari e un boss finale. La serie termina con la terza sconfitta o con una vittoria sul boss. Dopo ogni vittoria il giocatore aggiunge al mazzo una di tre carte proposte.

> **Provato.** Un articolo ufficiale sulla beta indica otto avversari, un boss, tre sconfitte e la carta aggiunta; il wiki concorda per il periodo successivo.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E58](https://en.uesp.net/wiki/Legends:Solo_Arena)

**108.5** Un Gauntlet è un evento a cui un giocatore partecipa con un mazzo costruito in precedenza e usato per tutto l’evento. Un evento può modificare la dimensione minima del mazzo, il numero di copie di una carta, l’insieme delle carte consentite, i valori iniziali e le zone.

> **Provato.** Gli annunci ufficiali degli eventi indicano il mazzo proprio e ciascuno dei tipi di modifiche elencati.　[E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E388](https://web.archive.org/web/20200925015050/https://legends.bethesda.net/en/article/53av8yRncmXuhnlsJrLamP/the-micro-gauntlet-begins-november-29) · [E495](https://web.archive.org/web/20200311203145id_/https://legends.bethesda.net/en/article/1V2lvoCObkMhpGypPSp55u/skyrim-gauntlet) · [E488](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861319) · [E497](https://web.archive.org/web/20200921220055id_/https://legends.bethesda.net/en/article/7kdLK3M63nyXOuFglxDMXc/mage-tower-gauntlet) · [E59](https://en.uesp.net/wiki/Legends:Gauntlet)

> **Nota.** La lunghezza di una serie dipende dall’evento: per esempio, 9 vittorie o 3 sconfitte, 7 vittorie o 3 sconfitte, oppure 12 partite (E385, E386, E384).

## 2. Carte e caratteristiche

### 200. Nome e istanza della carta

**200.1** Un nome designa una carta, ma più carte con lo stesso nome possono avere oggetti, modifiche e danni subiti diversi.

> **Dedotto.** Un’affermazione redazionale; nessuna fonte lo afferma in questa forma. La descrizione di un giocatore di una copia senza oggetti è soltanto compatibile con essa.　[Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/)

**200.2** Se un effetto evoca una creatura per nome, i potenziamenti di un’altra istanza con lo stesso nome non si trasferiscono alla carta evocata. Per una copia vedi 706.2.

> **Dedotto.** Una conclusione redazionale; nessuna delle fonti elencate afferma che un’evocazione per nome ignori i bonus di un’altra istanza.

### 201. Composizione del mazzo

**201.1** Un normale mazzo costruito ha da 50 a 100 carte. Sono consentite le carte neutrali e le carte di non più di due attributi, tranne nel caso di 201.2.

> **Provato.** Articoli ufficiali e note delle patch indicano da 50 a 100 carte e il limite degli attributi.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&)

**201.2** Una carta con tre attributi permette di usare la loro combinazione. Un mazzo di questo tipo ha da 75 a 100 carte.

> **Provato.** Annuncio ufficiale di Casate di Morrowind: un mazzo a tre attributi richiede almeno 75 carte, il massimo è 100.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind)

**201.3** Un mazzo può contenere fino a tre copie di una carta. Per una carta contrassegnata come Unica il limite è una.

> **Provato.** Articoli ufficiali sulla costruzione del mazzo indicano tre copie, e una per le carte Unica.　[B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [E387](https://web.archive.org/web/20200921220057/https://legends.bethesda.net/en/article/3xZdI9tlPb2r09VZSK49tB/double-up-for-the-twin-gauntlet-november-8)

**201.3a** La verifica di 201.3 si applica alla costruzione del mazzo. Non vieta di creare una copia aggiuntiva durante una partita.

> **Dedotto.** Discende da testi delle carte che creano copie, come Therana; nessuna fonte dichiara la regola generale.　[BT04](https://tesl-decks.com/en/cards/therana-qt) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building)

### 202. Attacco e Salute

**202.1** L’Attacco di una creatura determina i suoi normali danni da combattimento. La Salute di una creatura determina quanti danni essa può ancora sopportare.

> **Provato.** Il glossario del client definisce così Attacco e Salute.　[N22](TESL_client_strings.txt) · [U04](https://en.uesp.net/wiki/Legends:Creatures) · [E34](TESL_client_strings.txt)

**202.1a** Nel client tardo l’Attacco, la Salute e il costo di una carta si fermano a 999, e anche la Salute di un giocatore si ferma a 999.

> **Provato.** Codice del client 2.5.2 e 2.17.0; le schermate mostrano una carta con costo 999 e creature a 999/999. Il limite per la Salute del giocatore si basa soltanto sul codice.　[CC07](TESL_client_code.txt) · [P05](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [E196](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E88](https://discord.com/channels/186207370303504384/395334200053465088/1555332339536756797)

**202.2** Il danno riduce la Salute attuale. Una modifica della Salute massima e l’inflizione di danni sono eventi diversi. Vedi 704.1.

> **Provato.** Il codice del client tiene i danni separati dalle modifiche della Salute massima, e il glossario del client e il wiki concordano.　[CC06](TESL_client_code.txt) · [E34](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**202.3** La notazione +X/+Y modifica l’Attacco di X e la Salute di Y. Il primo valore si riferisce all’Attacco, il secondo alla Salute.

> **Dedotto.** Una spiegazione redazionale della notazione usata nei testi delle carte e nei testi ufficiali; nessuna fonte elencata definisce l’ordine.　[E464](https://web.archive.org/web/20161222102713id_/https://legends.bethesda.net/articles/exploring-the-chaos-arena?locale=en) · [BT09](https://tesl-decks.com/en/cards?role=draw.discard)

### 203. Carte doppie

**203.1** Una carta doppia conta come una sola carta nel mazzo. Dopo una pescata normale le sue metà diventano carte indipendenti in mano.

> **Provato.** Una registrazione mostra una carta doppia pescata che si divide in due carte. Che conti come una sola carta nel mazzo è dedotto.　[E120](https://www.youtube.com/watch?v=WhqOlILrnzM&t=468s) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**203.1a** Una carta doppia nel mazzo ha un costo pari alla somma dei costi di entrambe le sue metà.

> **Provato.** Lo dice il glossario del client; un giocatore ha detto lo stesso nel 2019.　[N23](TESL_client_strings.txt) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

**203.2** Se un effetto modifica o fa scartare la coppia prima che si divida, il risultato dell’effetto può applicarsi all’intera coppia. Dopo la divisione, la scelta di una metà non comporta di per sé la scelta dell’altra.

> **Dedotto.** Discende dalle parole dei giocatori e da una correzione ufficiale relativa allo scartare una metà; nessuna fonte dichiara la regola generale.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [E231](https://discord.com/channels/186207370303504384/186207370303504384/1049908145302032424) · [E246](https://discord.com/channels/186207370303504384/186207370303504384/602124428729516034) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

> **Esempio.** Con nove carte in mano, pescare una carta doppia può lasciare undici carte in mano. Vedi 700.3.

## 3. Tipi di carta

### 300. Disposizioni generali

**300.1** I tipi principali di carta sono Creatura, Azione, Oggetto e Supporto. Il tipo di una carta determina il modo in cui viene normalmente usata.

> **Provato.** Il glossario del client elenca questi quattro tipi.　[N22](TESL_client_strings.txt) · [U03](https://en.uesp.net/wiki/Legends:Card_Types) · [E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes)

**300.2** Il tipo di una carta e i suoi attributi vengono verificati separatamente. La parola “card” comprende tutti i tipi applicabili, a meno che la condizione non sia ristretta.

> **Dedotto.** Una convenzione redazionale di lettura; nessuna fonte la afferma.

### 301. Creature · Creatura

**301.1** Una creatura in gioco occupa un posto dalla parte del suo controllore in una zona. Vedi 402.

> **Provato.** Le note ufficiali delle patch sulle zone piene e il wiki mostrano che le creature occupano posti nelle zone.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E60](https://en.uesp.net/wiki/Legends:Lanes) · [U05](https://en.uesp.net/wiki/Legends:Lanes)

**301.2** Quando una creatura viene giocata, viene evocata. Se la creatura ha un’abilità Evocazione, questa viene eseguita secondo le regole 601 e 605.

> **Provato.** Le note ufficiali delle patch parlano di abilità di Evocazione e distinguono la giocata dall’evocazione. Nessun testo singolo la definisce.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**301.3** Una creatura può attaccare nel rispetto di 503. Può diventare la creatura equipaggiata con un oggetto secondo 303.

> **Provato.** I testi di rifiuto del client riguardano gli attacchi delle creature, e le note ufficiali parlano di oggetti sulle creature.　[E35](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**301.4** Alcuni testi delle carte nominano un gruppo di tipi di creatura. Animale comprende Beast, Fish, Mammoth, Mudcrab, Netch, Reptile, Skeever, Spider e Wolf. Non-morto comprende Mummy, Skeleton, Spirit e Vampire.

> **Provato.** Il glossario del client riporta entrambi gli elenchi parola per parola; una nota della patch concorda su parte di Animale.　[E34](TESL_client_strings.txt) · [E443](https://web.archive.org/web/20170709135510id_/https://legends.bethesda.net/articles/game-update-164-patch-notes?locale=en)

> **Nota.** Una creatura può avere più di un tipo di creatura (E514).

### 302. Azioni · Azione

**302.1** Quando un’azione viene giocata, le sue istruzioni vengono eseguite. L’evocazione, l’inflizione di danni, la pescata e gli altri eventi in esse indicati vengono verificati separatamente.

> **Provato.** Le registrazioni mostrano azioni giocate che eseguono le proprie istruzioni. Il controllo separato di ciascun evento è dedotto.　[H63](../en/TESL_Solo_2023.html) · [E08](https://www.youtube.com/watch?v=2SIWvQpLsJA)

**302.2** Giocare un’azione ed eseguirne l’effetto possono attivare abilità diverse. Vedi 602–604.

> **Provato.** Le note ufficiali separano la giocata di una carta dagli eventi prodotti dal suo effetto e attribuiscono loro attivazioni diverse.　[A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364)

### 303. Oggetti · Oggetto

**303.1** Quando un oggetto viene giocato normalmente, il giocatore sceglie una creatura idonea e la equipaggia con quell’oggetto.

> **Provato.** Il glossario del client dice che una creatura si equipaggia con un oggetto quando l’oggetto viene giocato. Che sia il giocatore a scegliere la creatura è comune a tutte le fonti, ma lì non è dichiarato.　[N22](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [U16](https://en.uesp.net/wiki/Legends:Expertise) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**303.2** La creatura equipaggiata riceve le modifiche alle caratteristiche, le abilità con nome proprio e le altre abilità indicate. L’oggetto non occupa un posto separato nella zona.

> **Provato.** Il glossario del client dice che la creatura equipaggiata ottiene i bonus alle statistiche e le Abilità. Che ottenga anche altre abilità, e che un oggetto non occupi un posto nella zona, è dedotto.　[N22](TESL_client_strings.txt) · [E514](https://web.archive.org/web/20201109032933id_/https://bethesda.net/community/topic/137621/game-update-68-patch-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [CC12](TESL_client_code.txt)

**303.2a** Se il testo di un oggetto dice che la creatura equipaggiata infligge il danno, la fonte di quel danno è la creatura. Vedi 603.2.

> **Dedotto.** Note ufficiali sullo stato della creatura equipaggiata e una correzione sui danni di un oggetto vanno in questa direzione, ma non dichiarano la regola.　[E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

**303.3** Per giocare un oggetto in una zona vuota con Mobilita vedi 805.2.

> **Dedotto.** Un rimando redazionale; il glossario del client si limita a nominare Mobilita tra le abilità degli oggetti.　[E34](TESL_client_strings.txt) · [PZS17](https://www.elderscrollsportal.de/almanach/Legends%3AMobilisieren_f%C3%BCr_den_Krieg)

### 304. Supporti · Supporto

**304.1** Un supporto giocato occupa uno dei quattro posti per carta supporto del suo controllore. Non usa un posto in nessuna delle due zone.

> **Provato.** La nota ufficiale della patch della build 60 riduce i posti per carta supporto da sei a quattro.　[E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**304.1a** Se tutti e quattro i posti per carta supporto sono occupati, quando viene giocato un nuovo supporto il giocatore sceglie uno dei propri supporti da sacrificare. Il nuovo supporto occupa il posto liberato.

> **Provato.** Una registrazione del client originale mostra la scelta di un supporto da sacrificare e quello nuovo che ne prende il posto.　[H63](../en/TESL_Solo_2023.html) · [E89](https://discord.com/channels/186207370303504384/542218194434129930/544044199016661012)

> **Nota.** La finestra per scegliere il supporto da sacrificare ha un pulsante Annulla (H63).

**304.2** Le abilità con Attivazione vengono usate a scelta del giocatore. Una normale abilità di questo genere può essere usata una volta in ciascuno dei turni del giocatore, se sono disponibili gli usi richiesti.

> **Provato.** I testi del client dicono che l’Attivazione si usa una volta per turno. Le parti sui propri turni e sugli usi sono dedotte.　[E34](TESL_client_strings.txt) · [E35](TESL_client_strings.txt)

**304.3** L’abilità di un supporto con una condizione di attivazione si applica quando quella condizione è soddisfatta, senza scegliere Attivazione.

> **Dedotto.** Generalizzato da una sola registrazione, in cui l’Anello di Namira agisce alla propria condizione senza Attivazione.　[H63](../en/TESL_Solo_2023.html)

## 4. Aree di gioco e zone

### 400. Aree di gioco

**400.1** Il mazzo, la mano, il campo di gioco e il cimitero sono distinti. La posizione di una carta determina quali effetti possono riferirsi a essa.

> **Dedotto.** Definizione redazionale delle aree di gioco, sostenuta soltanto dal wiki di riferimento. Nessuna fonte la afferma come regola.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U03](https://en.uesp.net/wiki/Legends:Card_Types)

**400.2** Se un’abilità nomina esplicitamente un’area di gioco, una carta in un’altra area non soddisfa quella specifica.

> **Dedotto.** Conseguenza redazionale delle definizioni delle aree di gioco. Nessuna fonte la afferma.

### 401. Mazzo, mano e cimitero

**401.1** Una pescata normale sposta nella mano la carta in cima al mazzo. I casi speciali sono indicati in 203, 700 e 701.

> **Dedotto.** Le pescate si vedono in una registrazione e sono nominate in testi ufficiali. Che la carta pescata sia quella in cima non è affermato da nessuna delle fonti qui citate.　[H65](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**401.2** Normalmente un giocatore gioca le carte dalla mano. Se un effetto mette una carta nella mano in un altro modo, la condizione “draw a card” viene verificata rispetto all’operazione specificata.

> **Dedotto.** La giocata dalla mano è dichiarata ufficialmente. La parte sul confronto di “draw a card” con l’operazione è generalizzata dai testi delle carte.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E508](https://web.archive.org/web/20170204034628id_/https://bethesda.net/community/topic/22977/game-update-1-61-patch-notes) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

**401.3** Il cimitero contiene le carte messe lì da una distruzione, dallo scartare dalla mano e da altri spostamenti specificati. Per Esilio e Consuma vedi 705.

> **Dedotto.** Gli spostamenti per distruzione e per lo scartare si basano sul wiki di riferimento. Solo il caso della mano piena è letto nel codice del client, con la segnalazione di un giocatore.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [CC11](TESL_client_code.txt) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

### 402. Il campo di gioco e le zone

**402.1** In una partita normale la zona sinistra è la Zona Aperta e la zona destra è la Zona Oscura. Ogni giocatore ha la propria parte di ciascuna zona.

> **Provato.** Testi ufficiali e una registrazione: la Zona Oscura è quella destra, l’altra zona normale è la Zona Aperta.　[E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E35](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**402.1a** La Zona Aperta non ha regole speciali. Le zone speciali sono usate nelle modalità di 100.2; il client descrive ciascuna di esse nella descrizione a comparsa della zona.

> **Provato.** Il testo del client dice che la Zona Aperta non ha regole speciali e riporta i testi delle zone speciali.　[E35](TESL_client_strings.txt) · [E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle)

**402.2** Una parte di una zona può contenere quattro creature. Per un giocatore una zona è piena se tutti e quattro i posti della sua parte sono occupati.

> **Provato.** Articolo ufficiale: fino a quattro creature per zona. Le registrazioni mostrano una zona piena con la nuova creatura nel quarto posto.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.2a** Quando è richiesto che entrambe le zone normali siano riempite, si verificano i quattro posti in ciascuna. Le creature dell’avversario non si contano.

> **Dedotto.** Segue dal limite di quattro posti. Il caso di entrambe le zone è sostenuto soltanto dal wiki di riferimento.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**402.3** Quando gioca una creatura in una zona piena, il giocatore può sacrificare una delle proprie creature in quella zona per liberare un posto.

> **Provato.** Le registrazioni del client originale mostrano la finestra del sacrificio quando una carta viene giocata in una zona piena.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.3a** Per un’evocazione tramite un effetto, il diritto di sacrificare una creatura di cui a 402.3 non è concesso automaticamente. Vedi 605.4.

> **Dedotto.** Nessuna fonte lo afferma per le evocazioni tramite effetti in generale. È ricavato da correzioni di singole carte.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

**402.3b** La scelta del sacrificio secondo 402.3 può essere annullata prima della conferma: la carta torna in mano e non viene spesa magicka. Dopo il sacrificio la nuova creatura prende l’ultimo posto nella zona e le altre scorrono.

> **Provato.** Le registrazioni mostrano che il pulsante Annulla restituisce la carta senza magicka spesa, e la nuova creatura nell’ultimo posto.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.4** Entrando nella Zona Oscura, una creatura senza Guardia ottiene normalmente Copertura fino all’inizio del turno successivo del suo controllore. Per la scelta del bersaglio di un attacco vedi 503.3.

> **Provato.** Testo di zona del client, articoli ufficiali, una registrazione e codice del client. Anche un articolo della beta esclude Carica (E503).　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E503](https://web.archive.org/web/20160604174928id_/https://legends.bethesda.net/articles/duck-and-cover-lane-strategies?locale=en&)

> **Nota.** Una creatura senza Copertura rubata dalla Zona Oscura non ottiene Copertura (E454).

**402.4a** Un effetto Trasforma sul posto non conta come un nuovo ingresso nella Zona Oscura ai fini dell’ottenimento di Copertura.

> **Provato.** Gli sviluppatori dichiarano nella patch 2.3 che le creature trasformate nella Zona Oscura non ottengono più di nuovo Copertura.　[E470](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2407631646372555052) · [E127](https://www.youtube.com/watch?v=JmSmgePYhis&t=432s) · [E285](https://discord.com/channels/186207370303504384/186207370303504384/491780994521890816) · [E410](https://discord.com/channels/186207370303504384/186207370303504384/210470196048166912)

**402.4b** Quando Ruffiana delle Gilde Unite si sposta nella Zona Oscura alla fine del turno, la Copertura che ottiene viene rimossa all’inizio del turno del nuovo controllore.

> **Dedotto.** La nota della patch dice soltanto che Ruffiana delle Gilde Unite ottiene Copertura. Il momento in cui termina è ricavato dalla regola generale su Copertura.　[Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**402.5** Quando una creatura si sposta, viene tolta dalla zona che occupa e messa nell’altra zona. Se non può esservi messa perché quella parte della zona è piena, resta dov’è, e questo non conta come spostamento.

> **Provato.** Il glossario del client afferma la prima frase. La seconda è una generalizzazione della nota degli sviluppatori della patch 1.69 su una sola carta; un giocatore dice lo stesso di Predatore Dominante.　[N19](TESL_client_strings.txt) · [E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E223](https://discord.com/channels/186207370303504384/186207370303504384/1113366415441940541)

**402.5a** Una creatura che un furto mette nell’altra zona di chi la ruba secondo 404.3 conta come spostata.

> **Provato.** Lo dice la nota degli sviluppatori della patch 1.68. Una riga successiva su Euraxia Tharn non dice se il suo furto conti come spostamento (A-208).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

### 403. Carte in gioco

**403.1** Per verificare le carte in gioco di un giocatore si contano le sue creature in gioco, gli oggetti su di esse e i suoi supporti, a meno che l’effetto non richieda un insieme più ristretto.

> **Dedotto.** Generalizzato dal wiki di riferimento e dal racconto di un giocatore su Unisci le Casate.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**403.2** Un oggetto su una creatura può fornire un attributo per 105.2b, anche se non conta come una creatura in più per 402.2.

> **Dedotto.** Si basa sul racconto di un giocatore secondo cui un oggetto equipaggiato ha fornito il quinto attributo.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh)

### 404. Cambio di controllo e carte rubate

**404.1** Quando una creatura in gioco viene rubata, il suo controllore cambia. Se c’è un posto libero, essa resta nella stessa zona.

> **Provato.** Il glossario del client dice che una carta rubata passa dalla tua parte della stessa zona; un articolo di supporto concorda. Per una zona piena vedi 404.3.　[N19](TESL_client_strings.txt) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [U19](https://en.uesp.net/wiki/Legends:Steal) · [E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

**404.1a** Una creatura rubata che viene fatta tornare in mano va nella mano del suo controllore attuale. Una creatura rubata che viene distrutta va nel cimitero di quel giocatore.

> **Provato.** Il codice del client restituisce la carta al suo proprietario attuale; un articolo e alcuni giocatori dicono lo stesso. Il glossario del client dice che una carta rubata va nel tuo cimitero quando viene distrutta.　[CC10](TESL_client_code.txt) · [N19](TESL_client_strings.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/) · [E63](https://discord.com/channels/186207370303504384/233312983734943744/571774004222885889) · [E559](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2415540140456756825)

**404.2** Rubare una carta dal mazzo la sposta nella mano di chi la ruba. Giocare tale carta è un evento separato.

> **Provato.** Il glossario del client dice che una carta rubata dal mazzo va nella mano. La seconda frase è redazionale.　[N19](TESL_client_strings.txt) · [U19](https://en.uesp.net/wiki/Legends:Steal)

**404.3** Se la tua parte di quella zona è piena, la creatura rubata passa nella tua altra zona. Se anche quella zona è piena, il furto non fa nulla e la creatura resta al suo controllore. La procedura di 402.3 per una zona piena in una giocata normale non si applica al furto.

> **Provato.** La nota degli sviluppatori della patch 1.68 lo dice per una sola zona piena; il caso di entrambe le zone piene si basa sul codice del client e su alcuni giocatori (E523). Nel codice l’altra zona è impostata carta per carta. Prima della 1.68 la creatura restava dov’era (N01, E364).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [CC01](TESL_client_code.txt) · [E523](https://discord.com/channels/186207370303504384/186207370303504384/655767166901026816) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

> **Nota.** Gli sviluppatori scrivono che dalla patch 1.68 una creatura rubata in una zona piena passa nella tua altra zona (E450); nella 2.2.1 hanno corretto il furto da zone piene per Miraak, Dragonborn, Arresto, Volontà di Mecinar e Tradimento di Chodala (X01).

## 5. Turno e combattimento

### 500. Inizio del turno

**500.1** All’inizio del turno si applicano il ripristino della magicka secondo 106.2, la pescata normale secondo 401.1 e le abilità di inizio turno applicabili.

> **Provato.** Le note ufficiali delle patch nominano la pescata del turno e gli effetti di inizio turno. La parte sul ripristino della magicka è qui dedotta.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [H65](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**500.2** Mastro Fabbro di Spade potenzia un oggetto prima della pescata normale. La pescata normale precede le abilità di inizio turno che aggiungono carte alla mano.

> **Provato.** Dichiarato dalle note delle patch 2.7 e 2.2.1. Contraddetto per il client 2.0 precedente alla 2.2.1 dalla segnalazione di un giocatore: E26.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

**500.3** Rigenerazione ha effetto all’inizio del turno del controllore della creatura. Vedi 704.3.

> **Provato.** Lo dice il glossario del client.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

> **Nota.** L’elenco in 500.1 non stabilisce un ordine completo per tutte le coppie di eventi. Per esempio, l’ordine reciproco di Rigenerazione e Mastro Fabbro di Spade non è stabilito da questa regola.

### 501. Azioni del giocatore attivo

**501.1** Nel suo turno un giocatore può, nella sequenza che sceglie, giocare carte, attaccare, usare le abilità con Attivazione disponibili e usare l’Anello della Magicka.

> **Dedotto.** L’ordine libero delle azioni non è enunciato qui da alcun testo ufficiale. Si basa sul wiki di riferimento e sull’osservazione generale.　[U02](https://en.uesp.net/wiki/Legends:Getting_Started) · [E35](TESL_client_strings.txt) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

**501.1a** Un giocatore può giocare una carta tra due attacchi. Non è richiesta una dichiarazione separata di tutti gli attaccanti.

> **Dedotto.** Nessuna fonte qui citata afferma o mostra come regola che una carta sia giocata tra due attacchi.　[U04](https://en.uesp.net/wiki/Legends:Creatures)

**501.2** Un’opportunità concessa durante il turno dell’avversario si estende solo all’azione prevista. Vedi 703.

> **Dedotto.** Riassunto redazionale dell’opportunità concessa da Profezia. Nessuna fonte enuncia il limite in generale.　[U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**501.3** Un giocatore può terminare il suo turno anche se ha ancora attacchi, carte o magicka disponibili.

> **Dedotto.** Nessuna fonte qui citata lo afferma direttamente. È un’enunciazione redazionale del gioco ordinario.

### 502. Fine del turno e Specialità

**502.1** Alla fine del turno, Specialità verifica se il giocatore ha giocato almeno una carta di tipo Azione, Oggetto o Supporto durante quel turno.

> **Provato.** Diario ufficiale degli sviluppatori: Specialità ha effetto alla fine del tuo turno se hai giocato un’azione, un oggetto o un supporto.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2** Ogni abilità Specialità applicabile si risolve una volta per quella fine del turno, indipendentemente dal numero di giocate che soddisfano la condizione.

> **Dedotto.** La formulazione ufficiale non dice quante volte. La risoluzione una sola volta è ricavata dalla forma della condizione.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2a** Equipaggiare senza giocare un oggetto non soddisfa la condizione. Con Mobilita si conta la giocata dell’oggetto.

> **Dedotto.** L’equipaggiamento tramite un effetto si basa sul wiki di riferimento. La parte su Mobilita non ha una fonte diretta.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower)

**502.3** Se la Specialità di Ruffiana delle Gilde Unite e quella di Cavaliere delle Gilde Unite o di Sanguinaria delle Gilde Unite sono applicabili nello stesso momento, avviene prima lo scambio della Ruffiana. Poi si tiene conto del controllo modificato.

> **Provato.** La patch ufficiale 2.12 mette Ruffiana delle Gilde Unite prima di Cavaliere delle Gilde Unite e Sanguinaria delle Gilde Unite.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 503. Attacco e scelta del bersaglio

**503.1** Una creatura con Attacco positivo può normalmente attaccare una volta in ciascuno dei turni del suo controllore, a partire dal primo turno di quel controllore dopo l’evocazione.

> **Provato.** I messaggi di rifiuto del client riguardano l’assenza di Attacco, una creatura appena giocata e un attacco già usato.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E516](https://web.archive.org/web/20181119032538id_/https://legends.bethesda.net/en/article/tk87e42hmScco4s0aEucw/the-elder-scrolls-legends-2-3-patch-notes)

**503.1a** Carica rimuove la restrizione sull’attacco nel turno dell’evocazione. Restano le restrizioni sul bersaglio e sul numero di attacchi.

> **Provato.** Una registrazione mostra una creatura con Carica che attacca nel turno in cui viene giocata. La parte sugli altri limiti è dedotta.　[E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.1b** Imprigiona vieta di attaccare per tutta la durata dell’effetto Imprigiona. Vedi 704.4.

> **Provato.** Messaggio del client: le creature imprigionate non possono attaccare.　[E35](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle)

**503.2** Un bersaglio valido di un attacco normale è l’avversario o una creatura nemica disponibile nella zona dell’attaccante.

> **Provato.** Messaggi di rifiuto del client e un articolo ufficiale: nessun attacco attraverso la barriera tra le zone.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.3** Una creatura con Copertura non può essere scelta come bersaglio di un attacco. Copertura di per sé non protegge dall’essere scelta da un’azione o da un’abilità.

> **Provato.** Messaggio del client e articoli ufficiali: Copertura ferma gli attacchi ma non le magie né le abilità.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.3a** Una creatura con Guardia non può ottenere Copertura.

> **Provato.** Lo dice il glossario del client, e nel codice del client Copertura non viene aggiunta a una creatura con Guardia. La patch 1.70.1 ha corretto una carta che dava Copertura a una Guardia.　[N23](TESL_client_strings.txt) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E373](https://discord.com/channels/186207370303504384/186207370303504384/321207316084948992)

> **Nota.** Un articolo sui mazzi nel sito del gioco e un giocatore dicono che Guardia data a una creatura con Copertura la rende attaccabile (E465, E373). Non è stata trovata alcuna registrazione di questo.

**503.3b** Quando una creatura con Copertura attacca, perde Copertura.

> **Provato.** Lo dice il glossario del client. In una registrazione una creatura con un segno che sembra Copertura attacca, e il segno scompare dopo l’attacco.　[N23](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**503.4** Se nella zona dell’attaccante c’è una Guardia nemica disponibile, il bersaglio dell’attacco deve essere una di quelle Guardie.

> **Provato.** Il messaggio del client “Guards must be attacked” e una guida della beta che lega Guardia alla zona.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E465](https://web.archive.org/web/20161213000319id_/https://legends.bethesda.net/articles/wisdom-of-ancients-halls-of-the-dwemer?locale=en) · [E95](https://www.youtube.com/watch?v=4Us9MLKkdxI&t=249s)

> **Esempio.** Una Guardia nella Zona Aperta non impedisce a una creatura nella Zona Oscura di attaccare l’avversario.

> **Nota.** Dalla patch 71 Serpentine Stalker non può aggirare le Guardie per attaccare nell’altra zona (E515).

**503.5** Il client rifiuta un attacco non consentito e ne indica il motivo. I suoi messaggi coprono 503.1–503.4 e i casi seguenti.

> **Provato.** I messaggi di rifiuto si trovano nel file di localizzazione del client.　[E35](TESL_client_strings.txt)

**503.5a** Una creatura non può attaccare una creatura nemica nell’altra zona: “You can’t attack across a lane barrier.” Vedi 503.2.

> **Provato.** Messaggio del client citato parola per parola, confermato da un articolo ufficiale.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.5b** Una creatura che ha usato il suo attacco per il turno non può attaccare di nuovo: “This creature can’t attack again.” Vedi 503.1. Un effetto può concedere un attacco aggiuntivo.

> **Provato.** Messaggio del client. Che un effetto possa concedere un attacco aggiuntivo è dedotto da una voce ufficiale su Maestro dei Ladri e Colpo Rapido.　[E35](TESL_client_strings.txt) · [H14](https://en.uesp.net/wiki/Legends:Patch/1.64)

**503.5c** Alcune creature non possono attaccare l’avversario, e alcune non possono essere attaccate: “This creature can’t attack your opponent.”, “This creature can’t be attacked.”

> **Provato.** I messaggi del client indicano entrambe le restrizioni. Quali carte le causino non è stato esaminato.　[E35](TESL_client_strings.txt)

**503.5d** Dalla versione 2.6, una creatura o un giocatore immune ai danni non può essere attaccato: “That is immune to damage.” Vedi A-415.

> **Provato.** Nota della patch 2.6 e messaggio del client.　[E55](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E35](TESL_client_strings.txt)

### 504. Danni da combattimento e Duello

**504.1** Quando un giocatore viene attaccato, la creatura attaccante gli infligge danni pari al proprio Attacco.

> **Provato.** Il glossario del client definisce l’Attacco come il danno inflitto in combattimento; le registrazioni mostrano la Salute del giocatore che scende per gli attacchi.　[N22](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [U04](https://en.uesp.net/wiki/Legends:Creatures)

**504.2** Quando una creatura viene attaccata, i partecipanti al combattimento si infliggono contemporaneamente danni pari al proprio Attacco. Il danno di ciascuna fonte viene elaborato tenendo conto delle sue abilità e della protezione di chi lo riceve.

> **Dedotto.** Il danno di ritorno si basa sul wiki di riferimento e sul racconto di un giocatore. La simultaneità non è enunciata da alcuna fonte.　[U04](https://en.uesp.net/wiki/Legends:Creatures) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E202](https://discord.com/channels/186207370303504384/186207370303504384/858874721898856469)

**504.3** Se un effetto prescrive un Duello, le creature specificate si scambiano danni da combattimento. Tale combattimento di per sé non consuma l’attacco normale e non concede un attacco aggiuntivo.

> **Provato.** Una registrazione mostra un Duello in cui entrambe le creature infliggono danni. La parte sul non consumare l’attacco normale è dedotta.　[E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E425](https://discord.com/channels/915948762638221362/915948762638221366/1191381321260470354) · [J08](https://tesl-decks.com/en/cards/squish-the-wimpy-pe)

**504.3a** Un’abilità con una condizione di attacco richiede un attacco. Per un’abilità con la condizione di infliggere danni si contano anche i danni idonei di un Duello.

> **Dedotto.** Nel codice del client Uccisione e condizioni simili dipendono dal danno e non da un attacco. Nessuna fonte parla direttamente delle condizioni di Duello.　[CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

**504.4** I danni da combattimento letali possono distruggere una creatura prima del potenziamento successivo. Il recupero di Salute del giocatore e la sopravvivenza della creatura si verificano separatamente.

> **Provato.** Patch 2.2.1: Drago Eterno subisce i danni da combattimento letali prima del potenziamento. La parte sulle verifiche separate è redazionale.　[B11](https://legends-decks.com/archives/30659) · [Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Esempio.** Con un contrattacco letale, il successivo +5/+5 non salva Drago Eterno. Nella zona Monastero, il successivo +1/+1 allo stesso modo non salva una creatura con Prosciugamento.

## 6. Giocare, abilità ed effetti

### 600. Giocare · Giocata

**600.1** Un giocatore che gioca una carta deve avere il permesso di giocarla, compiere le scelte valide richieste e pagare il costo in vigore, a meno che la giocata non sia gratuita.

> **Dedotto.** Formulazione generale ricavata da una nota ufficiale su una carta e dal ricordo di alcuni giocatori. Nessuna fonte enuncia l’intera regola.　[E520](https://web.archive.org/web/20190804205338id_/https://legends.bethesda.net/en/article/1wn8v5BiABbER7ObqOLy7v/the-elder-scrolls-legends-2-12-patch-notes) · [E297](https://discord.com/channels/186207370303504384/186207370303504384/505742493015605259)

> **Nota.** Dalla 2.12 Winter’s Grasp e Winter’s Touch non possono essere giocate se tutte le creature nemiche sono già imprigionate (E520).

**600.2** Il permesso di giocare una carta gratuitamente la esenta dal costo normale. La giocata stessa resta un evento di Giocata.

> **Provato.** L’editore conta le giocate dalla zona di Profezia come giocate, e le note delle patch trattano una giocata a costo 0 come una giocata. L’esenzione dal costo è il significato di giocata gratuita.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**600.3** Il risultato della giocata è determinato dal tipo di carta secondo 301–304. Gli eventi aggiuntivi causati dalla carta si contano separatamente.

> **Dedotto.** Rimando redazionale che fissa i termini. Nessuna fonte lo afferma.

**600.4** Una carta evocata dal mazzo, dal cimitero o da fuori della partita non conta come giocata per le abilità che si riferiscono alla giocata di una carta. La giocata dalla mano e la giocata immediata di una carta pescata da una runa secondo 703.1 sono contate da tali abilità. Vedi 601.1. Per giocare di nuovo tramite Tradimento vedi 803.1a.

> **Provato.** La nota dell’editore per la patch 71 dice che solo le carte giocate dalla mano o dalla zona di Profezia contano come giocate.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

### 601. Evocazione ed equipaggiamento

**601.1** L’evocazione di una creatura la mette in gioco. La normale giocata di una creatura include un’evocazione. Un’evocazione tramite un effetto che non specifica di giocare la carta non crea un evento di Giocata per quella creatura.

> **Provato.** L’editore dice che le creature evocate dal mazzo, dal cimitero o da fuori della partita non sono state giocate. La parte su un’evocazione dalla mano tramite un effetto è dedotta.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**601.2** Un’abilità Evocazione si risolve quando la creatura con quell’abilità viene evocata. Un effetto può prescrivere separatamente che venga eseguita l’Evocazione di una creatura già in gioco.

> **Provato.** Il glossario del client dice che Evocazione si attiva quando la carta viene giocata, e che la attiva anche una creatura evocata tramite Scambio. Il testo di una carta e una nota ufficiale di patch mostrano l’Evocazione di creature già in gioco eseguita di nuovo.　[N21](TESL_client_strings.txt) · [N19](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Nota.** Thief of Dreams, giocata contro una mano avversaria vuota, entra in gioco e il suo costo viene pagato, ma la sua Evocazione non fa nulla (E236).

> **Nota.** Dalla 1.62 la scelta di un’Evocazione può essere annullata per ogni creatura tranne Ravenous Crocodile (E509).

**601.2a** Eseguire di nuovo un’Evocazione non crea di per sé un nuovo ingresso in gioco della creatura né una nuova giocata. Se l’Evocazione eseguita di nuovo trasforma la creatura, alla nuova creatura si applica 706.3.

> **Dedotto.** Ricavato dalla formulazione di Rivolta di Ulfric. Nessuna fonte o osservazione afferma che non vi sia un nuovo ingresso o una nuova giocata.　[Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Nota.** Dalla 2.10 Back-Alley Footpad non può bersagliare una creatura che ha già Copertura (E163).

> **Esempio.** Rivolta di Ulfric attiva l’Evocazione delle creature del giocatore. Se una di queste Evocazioni evoca un’altra creatura, si tratta di un’evocazione separata per le abilità che la attendono.

**601.3** L’equipaggiamento assegna un oggetto alla creatura che lo riceve. Un evento di Giocata per un oggetto si ha solo quando esso viene giocato.

> **Dedotto.** Si basa principalmente sul wiki di riferimento, che distingue il giocare un oggetto dall’equipaggiare tramite un effetto.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Nota.** Telekinesis che sposta un oggetto su una creatura non ripete l’Evocazione di un oggetto che essa porta già (E132).

### 602. Condizione e risoluzione di un’abilità

**602.1** La condizione di un’abilità definisce l’evento a cui essa reagisce. Quando si verifica una condizione, giocare una carta, infliggere danni, la distruzione e l’uscita dal gioco sono eventi distinti.

> **Dedotto.** Definizione redazionale dei termini. Le correzioni ufficiali di singole carte illustrano soltanto che gli eventi sono diversi.　[E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E451](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

> **Nota.** Grappling Hook usato su una creatura che non può spostarsi perché la zona è piena non conta come spostamento (E453). Le carte ricevute da Blackmail contano come pescate (E451).

**602.2** L’attivazione significa che la condizione della reazione è soddisfatta. La risoluzione significa l’applicazione delle sue istruzioni. Questi concetti descrivono l’ordine dei risultati e non presuppongono una particolare implementazione di una coda.

> **Dedotto.** Definizione redazionale. La nota della patch su Caccia al Tesoro illustra soltanto che il soddisfacimento di una condizione e la risoluzione possono essere separati.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**602.3** When lega la reazione all’evento nominato. Questa parola non stabilisce un ordine unico per tutte le carte. Per Forma Ferina e Messaggero di Supporto alla distruzione di una runa, il momento è stabilito in 703.3. Per la giocata di un’azione e la distruzione di una Protezione, il momento in cui When si risolve non è stabilito da una regola generale. Vedi 602.4b, 602.4c e 602.6.

> **Dedotto.** Generalizzazione redazionale: una nota ufficiale mostra che un’abilità When poteva risolversi dopo l’effetto. I casi aperti sono indicati come non stabiliti.　[A01](https://legends-decks.com/archives/30443) · [H02](https://en.uesp.net/wiki/Legends:Patch/1.66.0)

**602.4** After colloca la risoluzione della reazione nel momento successivo all’evento nominato. I confini dell’evento sono stabiliti per singole carte. Per Razziatrice Implacabile e Guaritore di Dawnstar la distruzione di una runa include la reazione concessa tramite Profezia. Vedi 703.4. Per Artigiana della Torre di Cristallo, Saggio di Artaeum e Fattucchiera di Lillandril la giocata di un’azione include l’applicazione del suo effetto. Vedi 602.4a. Per le altre carte la sola parola After non stabilisce né un ordine né requisiti per la fonte.

> **Provato.** Le note ufficiali delle patch hanno modificato o confermato After per fissare il momento della risoluzione. Il codice del client ha una coda separata per le abilità dopo una runa. Il limite per le altre carte è redazionale.　[R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A01](https://legends-decks.com/archives/30443) · [CC08](TESL_client_code.txt)

**602.4a** Per Artigiana della Torre di Cristallo, Saggio di Artaeum e Fattucchiera di Lillandril, l’abilità con la condizione After you play an action si risolve dopo che l’effetto dell’azione è stato applicato. Le abilità di Cantore di Akatosh e Locandiera Delphine sono contrassegnate come After. Il Cantore tiene conto dello stato del campo di gioco dopo l’azione. Vedi 603.3a. L’ordine per Delphine quando viene giocato un Drago non è stabilito.

> **Provato.** Note ufficiali per queste carte, e le registrazioni mostrano Fattucchiera di Lillandril agire dopo l’effetto. Il punto aperto su Delphine è indicato come tale.　[A01](https://legends-decks.com/archives/30443) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [A03](https://legends-decks.com/archives/31059)

> **Esempio.** Se Bufera distrugge un’Artigiana della Torre di Cristallo con 3 di Salute, il potenziamento per l’azione non la salva.

**602.4b** Per un’abilità con la condizione When you play, l’ordine tra il suo risultato e l’effetto della carta giocata non è stabilito da una regola generale.

> **Sconosciuto.** La regola stessa dice che non è stabilito alcun ordine generale.　[A01](https://legends-decks.com/archives/30443) · [J07](https://tesl-decks.com/en/cards/auridon-paladin-bm)

> **Esempio.** Prima dell’aggiornamento 1.63 Artigiana della Torre di Cristallo aveva la condizione When e riceveva il potenziamento solo dopo l’effetto dell’azione. La sostituzione della parola con After non ha cambiato il comportamento.

**602.4c** L’abilità di Negozio del Lestofante si risolve prima che venga applicato l’effetto dell’azione gratuita che l’ha attivata. Se lo stesso giocatore ha in gioco anche Fattucchiera di Lillandril, l’ordine è: Negozio, l’effetto dell’azione, Fattucchiera.

> **Provato.** Visto in diverse registrazioni del client originale. L’ordine con Fattucchiera di Lillandril è visto solo prima della 2.11.　[E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E29](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30](https://www.youtube.com/watch?v=s57llLpZSGk) · [E126](https://www.youtube.com/watch?v=UBHUnesIGf4&t=1041s)

> **Esempio.** L’avversario ha 15 di Salute. Il giocatore gioca una Debilitate gratuita con il Negozio e la Fattucchiera in gioco. Il Negozio lascia l’avversario a 14, poi Debilitate indebolisce le creature e due di esse muoiono, poi la Fattucchiera infligge i suoi 2 danni (E28).

**602.5** Un cambio di controllore dovuto a un’azione non dà al nuovo controllore la reazione di Saggio di Artaeum o di Fattucchiera di Lillandril alla giocata dell’azione stessa che ruba.

> **Provato.** Le note dell’editore per la patch 2.7 enunciano questa correzione per entrambe le carte.　[A05](https://legends-decks.com/archives/30865) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**602.6** Una reazione alla distruzione di una Protezione richiede che la Protezione venga distrutta. Rubare una Protezione con l’abilità di Ahnassi non la distrugge e non causa tale reazione.

> **Provato.** La nota della patch 1.63 dice che Ahnassi prende una Protezione senza distruggerla. Un giocatore ha riferito il contrario per la beta del 2016 (E357).　[H01](https://en.uesp.net/wiki/Legends:Patch/1.63) · [E407](https://discord.com/channels/186207370303504384/186207370303504384/214098024488501248) · [E357](https://discord.com/channels/186207370303504384/186207370303504384/231071851382571008)

**602.7** Bibliotecario dell'Arcanaeum riceve il potenziamento per una carta pescata anche se quella carta viene poi scartata.

> **Provato.** Nota dell’editore per la patch 1.70.0 come riportata da UESP. Riguarda questa sola carta.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

### 603. Fonte, bersaglio e grandezza di un effetto

**603.1** La fonte di un’abilità è la carta a cui l’abilità appartiene. Il bersaglio è l’oggetto di gioco o il giocatore scelto per l’effetto. La carta che ha causato l’evento e la fonte dell’abilità che reagisce possono essere diverse.

> **Dedotto.** Definizione redazionale di fonte e bersaglio. Nessuna fonte la enuncia.

**603.2** Se un’istruzione prescrive che una creatura infligga danni, la creatura specificata è considerata la fonte di quei danni.

> **Dedotto.** Segue da soluzioni scritte di enigmi e dal testo di una carta. Nessuna registrazione o dichiarazione degli sviluppatori dà la regola generale.　[H51](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [RM02](https://tesl-decks.com/en/cards/renegade-magister-sn)

> **Esempio.** Nella soluzione dell’enigma C03, Console delle Lampade Gemelle con Tocco Letale viene spostato tramite Stratagemma dell'Arciere e infligge 1 danno a un 6/6 Despota della Montagna. Il Despota viene distrutto.

> **Esempio.** Maestro Rinnegato infligge i propri danni aggiuntivi dopo i danni dell’azione. Quando si verifica la fonte, questi due casi di danno vengono distinti. Vedi B-920.

**603.3** Se parti diverse di un effetto si riferiscono a un valore e allo stato del campo di gioco, il momento in cui ciascuna condizione viene verificata si stabilisce separatamente.

> **Dedotto.** Principio redazionale ricavato dalle due correzioni di Cantore di Akatosh.　[A03](https://legends-decks.com/archives/31059) · [A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

**603.3a** Cantore di Akatosh tiene conto del costo dell’azione nel momento in cui viene giocata. La disponibilità di un posto libero viene verificata al momento dell’evocazione.

> **Provato.** Note ufficiali delle patch: il costo è fissato al momento del lancio, e un posto liberato dall’azione consente l’evocazione.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A03](https://legends-decks.com/archives/31059)

> **Esempio.** Se entrambe le zone erano piene, ma l’azione ha liberato un posto e il Cantore è rimasto in gioco, il fatto che all’inizio le zone fossero piene non impedisce l’evocazione.

**603.4** L’uscita dal gioco della fonte, la perdita della sua abilità e la scomparsa del bersaglio sono cambiamenti diversi. Una conseguenza stabilita per uno di essi non si estende automaticamente agli altri.

> **Dedotto.** Cautela redazionale ricavata da due diverse correzioni ufficiali. Nessuna fonte la enuncia in generale.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes)

> **Nota.** Dalla patch 70.1 il potenziamento Skeleton di Bone Colossus viene rimosso quando esso lascia il gioco (E400).

**603.4a** Se un’Evocazione con bersaglio è già stata attivata, l’uscita dal gioco della fonte non annulla di per sé la scelta prevista da quell’Evocazione, quando la scelta può ancora essere effettuata. Per attivarla di nuovo vedi 601.2.

> **Provato.** La nota della patch 2.3 dichiara che un’Evocazione con bersaglio ha effetto dopo che la creatura ha lasciato il gioco. Le registrazioni concordano.　[S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [E01](https://www.youtube.com/watch?v=vL63fiSBGEw) · [H67](https://www.youtube.com/watch?v=otTRhd6c8WI) · [V25](../en/TESL_Sun_in_Shadow.html) · [H55](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29)

> **Esempio.** Durante Rivolta di Ulfric, Sole-di-Ombra può tornare in mano prima che la ricerca già avviata sia completata. Giocare la carta tornata in mano creerebbe una nuova Evocazione.

**603.4b** Per la perdita di un’abilità da parte della fonte a causa di Silenziamento durante una reazione alla distruzione di una runa, si applica 703.4a.

> **Dedotto.** Rimando redazionale a 703.4a. Il caso sottostante è enunciato nelle note ufficiali della patch 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC03](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

**603.4c** Muoversi nell'Ombra alla fine del turno non sposta una creatura che a quel momento ha lasciato il gioco.

> **Provato.** La nota dell’editore per la patch 1.68.0 corregge esattamente questo per Muoversi nell'Ombra.　[H08](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**603.5** Un’abilità può essere composta da parti successive. Se le conseguenze della parte precedente vengano eseguite tra una parte e l’altra si stabilisce per ogni carta separatamente. Vedi 603.5a.

> **Dedotto.** Generalizzazione redazionale da singole carte. Nessuna fonte la enuncia.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**603.5a** Cacciatore di Assassini esegue due Duelli come due parti. Se viene distrutto dopo il primo Duello, il secondo Duello non viene eseguito. Una creatura evocata dopo il primo può diventare il bersaglio del secondo Duello.

> **Provato.** Note dell’editore delle patch: due parti, morte per Tocco Letale prima del secondo Duello, e una creatura successiva come bersaglio.　[H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H18](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

**603.5b** Dita della Montagna infligge tre istanze di danno una dopo l’altra. Una creatura distrutta dalla prima istanza lascia il gioco prima della seconda.

> **Provato.** Visto in una registrazione: la prima creatura lascia il gioco prima del secondo dardo. L’ordine delle animazioni è assunto come ordine di risoluzione.　[H60](../en/TESL_Solo_2023.html)

**603.6** Dalla versione 1.69.0 Caccia al Tesoro non interrompe un effetto in corso di esecuzione. Se la carta che completa la Caccia al Tesoro viene pescata nel corso di un effetto, l’abilità si risolve dopo che quell’effetto è stato completato.

> **Provato.** Nota dell’editore per la patch 1.69.0 come riportata da UESP, con lo stesso esempio di due carte.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

> **Esempio.** Un effetto fa pescare due carte e la prima completa la Caccia al Tesoro. L’abilità Caccia al Tesoro si risolve dopo che è stata pescata la seconda carta.

### 604. Più effetti applicabili

**604.1** Se più abilità si riferiscono a un solo evento, il gioco determina l’ordine in cui si risolvono. Un giocatore compie solo le scelte che gli vengono date.

> **Provato.** Le note ufficiali delle patch fissano gli ordinamenti. Una registrazione mostra due risposte in successione. Il codice del client ha un confronto per questo ordine; il suo uso non è osservato.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E100](https://www.youtube.com/watch?v=Yc5Gm9VdmtA&t=139s) · [CC08](TESL_client_code.txt)

**604.1a** Se la condizione di due copie di Madre Notte controllate da un giocatore è soddisfatta da un solo evento, si risolvono una dopo l’altra nell’ordine in cui sono state giocate. La prima esegue tutto il suo effetto, compresa la pescata, prima che inizi la seconda.

> **Provato.** Visto in una registrazione di due copie. Anche il confronto nel codice del client mette le carte uguali nell’ordine di giocata.　[H62](../en/TESL_Solo_2023.html) · [E431](https://discord.com/channels/915948762638221362/915948762638221366/1100516406648389693) · [CC08](TESL_client_code.txt)

**604.1b** Madre Notte si attiva non appena la sua condizione è soddisfatta dalla morte di una creatura. Non aspetta la fine del turno. Se più creature muoiono nello stesso momento, il suo effetto segue la loro morte.

> **Provato.** Visto in registrazioni: il supporto reagisce mentre l’animazione della morte è ancora in corso, e dopo più morti contemporanee.　[H74](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75](https://www.youtube.com/watch?v=XH-IGIcR1l8) · [H62](../en/TESL_Solo_2023.html)

**604.2** La risoluzione di un’abilità può cambiare lo stato verificato da un’altra. Se una regola speciale stabilisce il loro ordine reciproco, essa si applica alla coppia specificata. Vedi 502.3 e 605.

> **Dedotto.** Principio redazionale che rimanda ad altre regole. Singole correzioni ufficiali per coppie di carte lo illustrano soltanto.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

> **Nota.** Con Altar of Despair la nuova creatura entra ed esegue la sua Evocazione prima dell’Ultimo Respiro della creatura sacrificata, a giudicare dall’animazione (E94, E93).

**604.3** Quando più creature vengono evocate contemporaneamente, per l’abilità di Drago Fiammalancia una è considerata l’ultima evocata. La posizione nella zona non determina di per sé questa scelta.

> **Provato.** Le note ufficiali della patch 2.13 dicono che il Drago sceglie un’ultima creatura in un’evocazione di gruppo. La parte sulla posizione nella zona è dedotta.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

> **Nota.** Con Raise Dead entrambe le creature entrano in gioco prima che venga eseguita l’Evocazione della prima (E131).

**604.4** Per un’abilità che reagisce a un evento della propria carta, si applicano le condizioni di quell’abilità.

> **Dedotto.** Principio redazionale. Correzioni ufficiali e una soluzione di enigma mostrano che le carte sono diverse.　[J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H53](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29)

> **Esempio.** Secondo la soluzione dell’enigma D07, l’abilità di Atromante Suprema che reagisce all’evocazione di un’altra creatura si attiva anche per le creature Atronach della Fiamma evocate dalla sua stessa Evocazione. La deduzione è stata ottenuta per calcolo dalla soluzione scritta.

**604.4a** Negozio del Lestofante non reagisce alla propria giocata gratuita.

> **Provato.** La nota ufficiale della patch 1.62 lo dichiara per un costo ridotto a 0.　[E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**604.4b** Una Benedizione di Leafwater giocata gratuitamente non fa tornare sé stessa in risposta alla cura che il Negozio fornisce per quella giocata. Un’altra copia nel cimitero può tornare.

> **Provato.** Le note dell’editore per la patch 1.65.1 correggono il ritorno di sé stessa. La parte su un’altra copia è dedotta.　[J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H05](https://en.uesp.net/wiki/Legends:Patch/1.65.1)

### 605. Ordine in un’evocazione

**605.1** Stratega della Guardia del Leone concede Protezione prima che si risolva l’Evocazione di Drago Caduto.

> **Provato.** La nota ufficiale della patch 2.12 enuncia questo ordine.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**605.2** Artigiana dell'Impero Orientale verifica la Salute di Alleato Stoico tenendo conto del potenziamento che Alleato Stoico riceve dalla propria abilità.

> **Provato.** La nota ufficiale della patch 2.14 dichiara che Alleato Stoico riceve il potenziamento condizionale.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

**605.2a** Hrothgar Alto applica il suo effetto dopo le abilità di Drago Meccanico e Thane della Spaccatura.

> **Provato.** La nota della patch 2.7 fissa questo ordine per le due creature.　[S05](https://legends-decks.com/archives/30865) · [H50](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**605.2b** Artigiana dell'Impero Orientale dà a Cercatore di Guai +1/+1 e Guardia prima del Duello condotto dall’Evocazione di quel Cercatore di Guai.

> **Provato.** Visto in una registrazione e richiesto da due soluzioni scritte di enigmi. La previsione di un giocatore è in disaccordo (E319).　[H69](https://www.youtube.com/watch?v=k8si48VnEbk) · [H54](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [E319](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154)

> **Nota.** Altre carte possono reagire prima dell’Evocazione della creatura che entra: Berserker of the Pale potenzia Mulaamnir prima del suo Duello (E98), i supporti curano prima di Blackreach Rebuilder (E99).

**605.3** Fabbricante Shalk, Fabbricante Nix-Hound e Fabbricante Kagouti tengono conto di una carta neutrale creata al momento della loro evocazione.

> **Provato.** La nota ufficiale della patch 2.15 corregge questo per i tre Fabbricanti.　[S02](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [S01](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/)

> **Nota.** Dalla 2.3 gli effetti che verificano Attacco o Salute all’evocazione hanno gli altri potenziamenti applicati prima (E471).

**605.4** Quando non c’è abbastanza spazio, si tiene conto del tipo di evocazione e delle restrizioni dell’effetto che la crea.

> **Dedotto.** Generalizzazione redazionale: le correzioni ufficiali mostrano che carte diverse si comportano in modo diverso quando le zone sono piene.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E469](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3167611029753566696) · [E457](https://web.archive.org/web/20180621161705id_/https://legends.bethesda.net/en/article/2CqOPfim24IaU2QqCEaOkc/game-update-72-patch-notes-may-2-2018)

> **Nota.** Raise Dead mette entrambe le creature nell’unica zona con spazio; Conscription non scarta più le carte che non può collocare (E469). Genius Pathmage in una zona piena evoca nell’altra (E457).

**605.4a** Se la zona di Studioso dell'Evocazione è piena, il suo Atronach del Gelo può comparire nell’altra zona.

> **Provato.** La nota ufficiale della patch 2.2.1 lo dichiara per Studioso dell'Evocazione.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**605.4b** Se entrambe le zone sono piene, Boschetto degli Hist non viene sacrificato all’inizio del turno per un’evocazione che non può avvenire.

> **Provato.** Nota ufficiale della patch 2.2.1: Boschetto degli Hist non viene sacrificato senza effetto quando entrambe le zone sono piene.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E507](https://web.archive.org/web/20171228123236id_/https://legends.bethesda.net/articles/letter-from-the-devs-jan-2017)

**605.5** L’Evocazione di Giurante del Patto si risolve dopo che la creatura è stata messa completamente in gioco.

> **Provato.** Nota dell’editore per la patch 2.10 come riportata da UESP. Riguarda questa sola carta.　[H11](https://en.uesp.net/wiki/Legends:Patch/2.10)

**605.6** Madre Fatua crea copie della creatura giocata prima che l’Evocazione di quella creatura chieda un bersaglio. Poi le abilità Evocazione dell’originale e delle copie si risolvono nell’ordine della loro comparsa.

> **Provato.** Visto in una registrazione: le copie compaiono prima della richiesta del bersaglio. L’ordine delle Evocazioni successive è dedotto.　[H59](../en/TESL_Solo_2023.html) · [E269](https://discord.com/channels/186207370303504384/186207370303504384/447912624341123085)

**605.6a** Dalla versione 1.59.2 Madre Fatua non copia sé stessa, anche se il suo costo è 2.

> **Provato.** Nota dell’editore per la patch 1.59.2 come riportata da UESP. Parla di sé stessa, non di un’altra Madre Fatua.　[H76](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E378](https://discord.com/channels/186207370303504384/186207370303504384/214873850750566400)

**605.6b** Madre Fatua copia anche una creatura giocata tramite Profezia nel turno dell’avversario.

> **Provato.** Visto in una registrazione del client precedente alla 2.0. Non è citata alcuna registrazione del client finale.　[E10](https://www.youtube.com/watch?v=K37fjiH11HE)

## 7. Azioni di gioco e stati

### 700. Pescata e limite della mano

**700.1** In una pescata normale il giocatore prende la carta in cima al proprio mazzo. Se il mazzo è vuoto, si applica 701.

> **Dedotto.** Definizione redazionale: nessuna fonte afferma che si prenda la carta in cima. Il riferimento sul mazzo vuoto concorda con il codice del client e con un articolo di consigli.　[CC02](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2** Il limite normale della mano è di dieci carte. Se la mano è già piena, una pescata normale non vi aggiunge un’altra carta.

> **Provato.** Il glossario del client enuncia il limite di dieci carte; il codice del client concorda che una carta pescata con la mano piena non vi resta.　[H58](../en/TESL_Solo_2023.html) · [CC11](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2a** Una carta che un effetto pesca dal mazzo mentre la mano è piena non va in mano. Il client mostra “La tua mano è piena” e la carta viene bruciata.

> **Provato.** Le registrazioni mostrano il messaggio e la carta bruciata; un articolo di supporto e il codice del client concordano e nominano il cimitero.　[CC11](TESL_client_code.txt) · [N04](https://web.archive.org/web/20200921181835id_/https://help.bethesda.net/app/answers/detail/a_id/38161/~/why-did-the-card-i-drew-disappear-and-not-go-into-my-hand-in-the-elder-scrolls%3A) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E07](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [H65](../en/TESL_Solo_2023.html) · [E238](https://discord.com/channels/186207370303504384/186207370303504384/529887476106657812)

> **Nota.** Una carta bruciata con la mano piena va nel cimitero (N04, CC11).

**700.3** Questo limite non richiede che la mano sia ridotta a dieci subito dopo la divisione di una carta doppia. Vedi 203.

> **Dedotto.** Si basa su segnalazioni di giocatori di mani oltre dieci dopo una divisione e su un consiglio del client riportato dal wiki. Nessuna registrazione mostra una divisione.　[F03](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**700.3a** Secondo il glossario del client, una carta con Profezia non giocata può far salire la mano oltre dieci.

> **Provato.** Lo dicono il glossario del client stesso e un articolo di supporto. Contraddetto per la beta dal ricordo di un giocatore: E356.　[H58](../en/TESL_Solo_2023.html) · [N03](https://web.archive.org/web/20200921180502id_/https://help.bethesda.net/app/answers/detail/a_id/35431/~/why-was-my-opponent-able-to-have-more-than-10-cards-in-their-hand-in-the-elder) · [E377](https://discord.com/channels/186207370303504384/186207370303504384/215536857679790080) · [E69](https://discord.com/channels/186207370303504384/233312983734943744/432841884269019139) · [E356](https://discord.com/channels/186207370303504384/186207370303504384/218459687580860416)

> **Nota.** Le registrazioni mostrano mani molto oltre dieci; le carte che Mecinar mette in mano sembrano, per deduzione, non essere soggette al limite (H65).

**700.4** Quando la mano è piena, una Benedizione di Leafwater che dovrebbe tornare in seguito a una cura resta nel cimitero. Recupero non restituisce più copie di quanti siano i posti liberi.

> **Provato.** La nota ufficiale della 2.10 e un annuncio di hotfix dicono che questi due effetti non aggiungono carte a una mano piena.　[L06](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L03](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04](https://legends-decks.com/archives/31218)

### 701. Mazzo vuoto · Fine delle Carte

**701.1** Se un giocatore deve pescare una carta da un mazzo vuoto e ha una runa intatta, una runa intatta viene distrutta.

> **Provato.** Visto in registrazioni del client originale e letto nel suo codice; una nota ufficiale concorda.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**701.1a** Per la distruzione di una runa secondo 701.1 non si effettua una nuova pescata. Le rune rimanenti non vengono distrutte automaticamente dallo stesso tentativo.

> **Provato.** La nota ufficiale della 2.6 dichiara che non c’è una pescata ripetuta; il codice del client e le registrazioni concordano che a ogni tentativo se ne va una runa.　[CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe)

**701.1b** Una mano piena non annulla 701.1 e 701.2.

> **Provato.** Le registrazioni mostrano Fine delle Carte risolversi con dieci carte in mano.　[E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [E02](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [CC02](TESL_client_code.txt) · [E16](https://steamcommunity.com/app/364470/discussions/0/3109141414219557899/)

> **Nota.** Anche Fine delle Carte abbassa la Salute alla soglia della runa distrutta (da 48 a 20 quando rimangono quattro rune); se non rimane alcuna runa, la Salute scende a 0 (E528, CC02).

**701.1c** 701.1 e 701.2 si applicano a ogni pescata per la quale il mazzo non ha una carta, una volta per ciascuna di tali pescate, che si tratti della pescata normale o dell’effetto di una carta. Per Lockpick è così dalla versione 1.66.0; per Recluta della Gilda dei Ladri, Fate Weaver e Nahkriin, dalla versione 1.69.0.

> **Provato.** Il codice del client applica la regola una volta per ogni pescata mancante, qualunque ne sia la causa; le note ufficiali correggono allo stesso modo singole carte che fanno pescare. Per un’azione di pescata la regola può essere disattivata; non è noto se qualche carta lo faccia.　[CC02](TESL_client_code.txt) · [E50](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [E49](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [E455](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861751) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553)

**701.2** Se non c’erano già rune intatte prima del tentativo di pescata, si applica 104.3b, fatto salvo 104.4.

> **Provato.** Letto nel codice del client e visto in registrazioni in cui la Salute scende a 0 quando non rimane alcuna runa.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

> **Esempio.** Un giocatore ha una runa e nessuna carta nel mazzo. Il primo tentativo di pescata distrugge la runa. Soltanto il tentativo successivo, senza runa, soddisfa la condizione di 104.3b.

### 702. Rune

**702.1** Le soglie iniziali delle rune sono a 25, 20, 15, 10 e 5 di Salute. Quando la Salute scende a una soglia o al di sotto, la runa intatta corrispondente viene distrutta.

> **Provato.** Le registrazioni mostrano rune distrutte a queste soglie; un articolo di assistenza e il wiki concordano.　[H63](../en/TESL_Solo_2023.html) · [E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2** Ogni runa intatta superata viene contata una volta. Una cura successiva non ripristina le rune distrutte.

> **Provato.** Una registrazione mostra che, dopo una cura, superare di nuovo la stessa soglia non fa pescare alcuna carta.　[H64](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2a** Una runa ripristinata quando la Salute del suo proprietario è già sotto la soglia di quella runa rimane intatta finché quel giocatore non perde di nuovo Salute.

> **Provato.** Visto in una registrazione: una runa ripristinata con Salute negativa rimane fino alla successiva perdita di Salute.　[H79](https://www.youtube.com/watch?v=fBi3BqqJ3_4)

**702.2b** Dalla versione 2.10, se un giocatore subisce danni letali e ne viene salvato da una cura, le rune superate da quei danni vengono distrutte e il giocatore pesca le carte corrispondenti.

> **Provato.** Dichiarato nella nota ufficiale della patch 2.10. Non esiste una registrazione del client.　[H95](https://en.uesp.net/wiki/Legends:Patch/2.10)

> **Esempio.** Un giocatore ha 26 di Salute. Dopo 7 danni ne restano 19. Se entrambe le rune a 25 e a 20 sono intatte, vengono distrutte entrambe.

**702.3** Per ogni runa distrutta il suo proprietario normalmente pesca una carta. L’eccezione per Fine delle Carte è data in 701.1a.

> **Provato.** Le registrazioni mostrano una carta pescata per una runa distrutta; l’eccezione per Fine delle Carte è nel codice del client e in una nota ufficiale.　[E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**702.4** Se un’abilità richiede soltanto che una runa sia distrutta, vale anche la distruzione dovuta ai danni di una zona speciale. Se è specificata una creatura del giocatore, deve essere quella stessa creatura a distruggere la runa.

> **Provato.** La nota ufficiale della 2.12 dichiara la parte relativa alle zone speciali. La parte relativa a una propria creatura specificata è dedotta.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**702.5** Se un effetto richiede che una runa di un giocatore sia distrutta e quel giocatore non ha rune intatte, la Salute di quel giocatore viene ridotta a zero e si applica 104.3a, fatti salvi 104.4 e Il Cuore Meccanico. Per una pescata da un mazzo vuoto si applica 701.2.

> **Dedotto.** Un post ufficiale su Lyris Titanborn e la risposta di uno sviluppatore su The Ultimate Heist dicono che un tale giocatore perde. Che la Salute venga ridotta a zero, e la parte relativa a Il Cuore Meccanico, si basano sul wiki di riferimento e sui giocatori.　[E187](https://discord.com/channels/186207370303504384/186207370303504384/636242643348750366) · [E169](https://discord.com/channels/186207370303504384/360856235676925952/563462855685308489) · [H23](https://en.uesp.net/wiki/Legends:Runes) · [E14](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E15](https://en.uesp.net/wiki/Legends:The_Ultimate_Heist) · [E68](https://discord.com/channels/186207370303504384/233312983734943744/699606508043894885)

> **Esempio.** L’avversario ha 40 di Salute e nessuna runa intatta. The Ultimate Heist riduce a zero la Salute dell’avversario e ruba comunque una carta.

### 703. Reazione della runa · Profezia

**703.1** Quando un giocatore pesca una carta con Profezia per la distruzione di una runa, può giocarla immediatamente gratis. Se non lo fa, la carta normalmente resta in mano.

> **Provato.** Le registrazioni mostrano la giocata immediata; un articolo di assistenza dice che non costa nulla; il glossario mostra una carta non giocata in mano.　[E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [H58](../en/TESL_Solo_2023.html) · [E472](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3316234163929076582) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.1a** Il client ha l’avviso “REACTION” per la decisione in sospeso. La decisione è limitata nel tempo. Vedi 107.2.

> **Provato.** L’avviso è nel file di testo del client e il timer nelle note della patch. Il legame dell’avviso con Profezia è ricavato dal nome interno della stringa.　[E33](TESL_client_strings.txt) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64)

**703.1b** Una carta pescata per una runa e giocata tramite Profezia è considerata pescata. Un’abilità che si applica a una carta quando viene pescata è considerata applicata a quella carta.

> **Dedotto.** Una generalizzazione da tre correzioni ufficiali di singole carte; nessuna fonte dichiara la regola generale.　[E51](https://en.uesp.net/wiki/Legends:Patch/2.3) · [H39](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40](https://en.uesp.net/wiki/Legends:Patch/2.11)

**703.1c** Dalla versione 2.6.1, Seducer Darkfire impedisce anche di giocare tramite Profezia una carta del costo scelto.

> **Provato.** Dichiarato nella nota ufficiale della patch 2.6.1. Non esiste una registrazione del client.　[E52](https://en.uesp.net/wiki/Legends:Patch/2.6.1)

**703.2** La giocata immediata è consentita anche durante il turno dell’avversario. Le condizioni obbligatorie per la scelta di un bersaglio e di un posto continuano ad applicarsi. Una pescata normale di una carta con Profezia non dà questo permesso.

> **Provato.** Le registrazioni mostrano una Profezia giocata nel turno dell’altro giocatore. Le parti relative a bersagli, posti e pescata normale sono dedotte.　[E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.3** Quando una runa nemica viene distrutta, una Forma Ferina applicabile tramuta la creatura prima della reazione tramite Profezia. Messaggero di Supporto dà +1/+1 ai Lupi Mannari dello stesso giocatore prima di quella reazione.

> **Dedotto.** L’ordine di Forma Ferina è dedotto dalla sua formulazione con When e dai resoconti dei giocatori. La parte relativa a Messaggero di Supporto è dichiarata nella nota ufficiale della 1.66.1.　[R01](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [E341](https://discord.com/channels/186207370303504384/186207370303504384/330024306329255936) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

**703.4** I danni aggiuntivi di Razziatrice Implacabile e la cura di Guaritore di Dawnstar per quella runa vengono eseguiti dopo che è stata data l’opportunità di giocare la Profezia e la reazione scelta è stata completata.

> **Provato.** Le note ufficiali hanno spostato entrambe le abilità su After per una risposta tramite Profezia; le registrazioni mostrano la catena in attesa.　[R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E105](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s)

**703.4a** Se durante una tale reazione la fonte viene privata dell’abilità pertinente tramite Silenziamento, l’abilità non viene eseguita per quella runa.

> **Provato.** Dichiarato nella nota ufficiale della patch 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

> **Esempio.** Un giocatore reagisce alla distruzione di una runa e applica Silenziamento a Razziatrice Implacabile. I danni che hanno già distrutto la runa restano. Per quella runa non c’è il punto di danno aggiuntivo della Razziatrice.

> **Nota.** La regola 703.4a è accertata per il Silenziamento. L’esito quando la fonte viene distrutta, torna in mano o cambia controllore durante una reazione della runa non è fissato da una dichiarazione degli sviluppatori. Vedi B-929.

### 704. Ferite, cura e restrizioni

**704.1** Una creatura può diventare Danneggiata a causa di danni o di una modifica negativa alla Salute. Uscire dal gioco rimuove lo stato Danneggiata.

> **Provato.** Il glossario del client definisce così Danneggiata; una nota ufficiale dice che uscire dal gioco la rimuove.　[N20](TESL_client_strings.txt) · [E34](TESL_client_strings.txt) · [E473](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2462808914513937186) · [E474](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2480825216207337357) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

> **Nota.** Dalla 2.7, i potenziamenti successivi non rimuovono lo stato Danneggiata causato da una penalità alla Salute (E474).

**704.2** Cura rimuove i danni entro la Salute massima attuale della creatura. Una penalità alle statistiche rimane.

> **Provato.** Il glossario del client dice che una creatura curata viene riportata alla Salute piena. Che una penalità alle statistiche rimanga si basa sul wiki di riferimento.　[N20](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal)

**704.3** Rigenerazione ripristina la Salute all’inizio del turno del controllore. Una penalità attiva di una Maledizione rimane.

> **Provato.** Il glossario del client lo dice. Che una Maledizione rimanga si basa sul wiki di riferimento.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**704.4** Un normale effetto Imprigiona priva la creatura della sua prossima opportunità di attaccare nel proprio turno. Termina alla fine di un turno in cui la creatura ha perso un attacco a causa sua. Un effetto Imprigiona permanente non viene rimosso allo scadere della durata normale.

> **Provato.** Il glossario del client dichiara l’effetto Imprigiona normale e la sua fine. Un effetto Imprigiona permanente che dura è visto in una registrazione.　[N20](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle) · [E334](https://discord.com/channels/186207370303504384/186207370303504384/378935721030975489) · [E119](https://www.youtube.com/watch?v=mgCSbcc1UC8&t=115s) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes)

> **Nota.** Dres Renegade rimuove l’effetto Imprigiona permanente di Vigilant Ancestor solo finché Dres Renegade è in gioco; l’effetto ritorna quando Dres Renegade esce dal gioco (E518).

**704.5** Silenziamento rimuove abilità, oggetti, modifiche alle statistiche, Copertura e Imprigiona. Non cura i danni; per un bonus di Salute perso vedi 704.5c.

> **Provato.** Il glossario del client nomina oggetti, modifiche alle statistiche, abilità, Abilità e Copertura; il codice del client concorda. Imprigiona si basa sul wiki di riferimento; che i danni rimangano, sul codice (CC06). Nel codice, le modifiche di costo, Attacco e Salute memorizzate come permanenti rimangono; non è noto quali carte le producano.　[N20](TESL_client_strings.txt) · [CC12](TESL_client_code.txt) · [CC06](TESL_client_code.txt) · [N06](https://web.archive.org/web/20200921180330id_/https://help.bethesda.net/app/answers/detail/a_id/35443/~/why-did-one-of-my-creatures-lose-both-its-abilities-and-keywords-when-it-was) · [U08](https://en.uesp.net/wiki/Legends:Silence) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [E380](https://discord.com/channels/186207370303504384/186207370303504384/214501310970593281)

> **Nota.** Due correzioni ufficiali mostrano che una creatura Silenziata può ancora ricevere potenziamenti successivi e riottenere Abilità rubate (E477, E448).

**704.5a** Quando delle abilità vengono conferite e Silenziamento viene applicato nello stesso momento, prima vengono conferite le abilità, poi viene applicato Silenziamento.

> **Provato.** Dichiarato nella nota ufficiale della patch 1.69.　[E452](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [T02](https://legends-decks.com/archives/30854)

**704.5b** Finché il controllore di Umaril ha in gioco una Guardiana dei Sussurri non Silenziata, Umaril the Unfeathered ritorna senza Silenziamento e può ritornare di nuovo. Se quella Guardiana dei Sussurri è Silenziata, Umaril entra in gioco e poi viene Silenziato.

> **Provato.** Una registrazione del client originale mostra entrambi i casi. Il registro segnala un risultato opposto in K04.　[V26](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K04](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/)

**704.5c** Quando un bonus alla Salute massima viene perso, tramite Silenziamento o in qualsiasi altro modo, la Salute attuale viene abbassata al nuovo massimo solo se è superiore a esso. Altrimenti la Salute attuale non cambia.

> **Provato.** Codice del client 2.5.2 e 2.17.0; gli esempi dei giocatori dal 2017 al 2024 danno gli stessi risultati. Non esiste una registrazione.　[CC06](TESL_client_code.txt) · [E64](https://discord.com/channels/186207370303504384/233312983734943744/584643112022835201) · [E170](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [E249](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E314](https://discord.com/channels/186207370303504384/186207370303504384/336844994818080768)

> **Esempio.** Una creatura 1/1 è stata potenziata a 3/3 e ha subito 2 danni, quindi le resta 1 di Salute. Dopo Silenziamento è una 1/1 con Salute piena. Se non avesse subito danni, sarebbe comunque una 1/1.

### 705. Distruzione, sacrificio ed esilio

**705.1** Una creatura distrutta va normalmente nel cimitero. Ultimo Respiro si attiva quando una creatura con quell’abilità viene distrutta.

> **Provato.** Il glossario del client dice che Ultimo Respiro si attiva quando la carta viene distrutta; schermate e note ufficiali mostrano carte morte nel cimitero.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E477](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2451574645855155847)

**705.2** Con Sacrificio il giocatore distrugge una propria carta. Se una creatura con Ultimo Respiro viene distrutta in questo modo, si applica 705.1.

> **Provato.** Il glossario del client definisce Sacrificio come la distruzione di una propria carta, e Ultimo Respiro come un’abilità che si attiva alla distruzione. Le registrazioni mostrano dei sacrifici.　[N19](TESL_client_strings.txt) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [H64](../en/TESL_Solo_2023.html) · [H63](../en/TESL_Solo_2023.html)

**705.3** Esilio rimuove una carta dal gioco. Di per sé Esilio non soddisfa una condizione di distruzione.

> **Provato.** Il glossario del client dice che una carta colpita da Esilio viene rimossa dal gioco. Che questa non sia una distruzione è dedotto.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E198](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [U18](https://en.uesp.net/wiki/Legends:Consume)

> **Nota.** Esilio conta comunque come uscita dal gioco: Umaril colpito da Cast Into Time compare nell’altra zona con Silenziamento. I fotogrammi non mostrano il testo della carta (E125).

> **Nota.** Secondo le parole dei giocatori e le schermate, Esilio tramite Uccisione non annulla Ultimo Respiro: la creatura muore, Ultimo Respiro si attiva, poi la carta lascia il cimitero (E414).

**705.4** Con Consuma la carta scelta viene rimossa dal cimitero del giocatore stesso. Non c’è una seconda distruzione.

> **Provato.** Il glossario del client lo dice. Che non ci sia una seconda distruzione è dedotto.　[N19](TESL_client_strings.txt) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

**705.4a** La scelta di una carta per Consuma può essere annullata. La creatura la cui Evocazione offriva Consuma resta in gioco, la magicka spesa non viene restituita e Consuma non viene eseguito.

> **Provato.** Visto in registrazioni: la finestra di Consuma viene chiusa con il pulsante Annulla e nulla viene consumato. Il clic stesso non è visibile.　[H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s) · [E123](https://www.youtube.com/watch?v=AE6eFBwU1-E&t=149s)

### 706. Tramutazione, sostituzione e copia

**706.1** Con Tramutazione i danni subiti, gli oggetti e le modifiche vengono mantenuti. Forma Ferina è un tipo di Tramutazione.

> **Provato.** La patch 1.63 dice che Tramutazione mantiene i danni, gli oggetti e le modifiche; il glossario del client dice che Forma Ferina tramuta la creatura.　[E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [N21](TESL_client_strings.txt) · [U11](https://en.uesp.net/wiki/Legends:Change) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

> **Nota.** Whiterun Protector ottiene comunque Guardia quando la sua Forma Ferina si attiva sotto Arresto (E166).

> **Nota.** Secondo un fotogramma e le parole dei giocatori, Underforge usata su Aela the Huntress la rende un Lupo Mannaro ma non dà il bonus di Forma Ferina (E429).

> **Nota.** Una carta che cambia forma dopo essere diventata un Lupo Mannaro mantiene il tipo di creatura Lupo Mannaro (E512).

**706.2** La copia di una carta non ha nessuna delle modifiche alle statistiche né delle Abilità aggiunte dell’originale. Le altre sue proprietà, ed eventuali eccezioni, sono determinate dall’effetto che copia. L’evocazione per nome è regolata da 200.2.

> **Provato.** Il glossario del client dichiara la prima frase. La seconda è ricavata da singole carte.　[N19](TESL_client_strings.txt) · [Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [X06](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes)

> **Nota.** Rinascita Oscura non copia in modo permanente l’immunità continua, e i Fabricant personalizzati copiati mantengono il loro testo (E515).

**706.3** Con Trasforma la creatura precedente è sostituita da una nuova senza gli oggetti e le modifiche precedenti. Se la nuova creatura ha Evocazione, quell’abilità viene eseguita.

> **Provato.** Il glossario del client e la patch 1.63 descrivono Trasforma come la sostituzione con una nuova creatura che usa la sua Evocazione. Contraddetto dal ricordo di un giocatore: E149.　[H58](../en/TESL_Solo_2023.html) · [E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E149](https://discord.com/channels/186207370303504384/186207622909788161/814557671247708191)

> **Nota.** Una creatura trasformata in una con un’abilità statica, come Hist Speaker o Covenant Marauder, ottiene quell’abilità (E514).

**706.3a** Per la Copertura in caso di Trasforma nella Zona Oscura vedi 402.4a.

> **Dedotto.** Un rimando a 402.4a; non dichiara nulla di proprio.

### 707. Ricerca e creazione di carte

**707.1** Una ricerca in un mazzo può trovare soltanto una carta che si trova nel mazzo specificato e soddisfa le condizioni di ricerca. La creazione di una carta non richiede che essa sia nel mazzo.

> **Dedotto.** Una definizione redazionale di ricerca e creazione. Il testo del client sulle carte Creata si accorda con la seconda frase; nessuna fonte dichiara l’intera regola.　[Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [E34](TESL_client_strings.txt)

**707.2** Essere di tipo Atronach è sufficiente per il corrispondente controllo del tipo. L’insieme dei possibili risultati di una generazione casuale è determinato separatamente per l’effetto che crea.

> **Dedotto.** Ricavato da alcune carte e righe di patch sul tipo Atronach. Nessuna fonte dichiara che cosa contenga ciascun insieme casuale.　[Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y12](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11](https://tesl-decks.com/en/cards/alfiq-conjurer-vD) · [Y01](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

> **Esempio.** Evocatrice di High Rock crea una carta in mano. Insegnante dell'Evocazione controlla un’evocazione. Avere il tipo Atronach non garantisce che una carta si possa ottenere tramite Evocatrice di High Rock.

**707.3** Se non c’è una carta adatta, si applica il risultato che l’effetto specifica per quel caso.

> **Dedotto.** Una generalizzazione redazionale: ogni effetto indica il proprio risultato quando nulla è adatto. Nessuna fonte lo dichiara come regola.　[Y13](https://legends-decks.com/archives/30402)

**707.3a** Quando non c’è una creatura adatta per Cantore di Akatosh, può comparire un Involtino Dolce speciale 0/1 con costo 1. Ciò non stabilisce il costo originale dell’azione.

> **Dedotto.** Si basa sul wiki di riferimento e sui resoconti dei giocatori. Nessun testo ufficiale né registrazione mostra il risultato di ripiego per Cantore di Akatosh.　[Y13](https://legends-decks.com/archives/30402) · [Y14](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y15](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y37](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**707.3b** Quando non c’è una creatura neutrale adatta, Collezionista di Ingranaggi evoca Gigante Antico, tenendo conto del numero di attivazioni di Furto. Nella zona Follia una creatura con costo 12 si trasforma dopo il Furto in un Gigante Antico con costo 13.

> **Dedotto.** La nota della patch 2.14 dichiara che una creatura di costo 12 nella zona Follia diventa un Gigante Antico di costo 13. Il risultato di ripiego di Collezionista di Ingranaggi in sé non è citato.　[Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

## 8. Abilità e meccaniche

### 800. Protezione, Tocco Letale e Sfondamento

**800.1** Protezione previene la prima istanza di danno che la creatura subirebbe, e scompare. Le istanze di danno successive vengono controllate separatamente.

> **Provato.** Il glossario del client definisce così Protezione, e il codice del client concorda.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt)

> **Nota.** Anche un giocatore può avere Protezione, per esempio da Tel Vos Magister (E458).

**800.2** Tocco Letale distrugge una creatura alla quale una fonte con Tocco Letale ha inflitto danni. Se tutti i danni sono prevenuti, Tocco Letale non distrugge il bersaglio.

> **Provato.** Il glossario del client definisce Tocco Letale. Che danni interamente prevenuti non distruggano segue dalla sua formulazione sulle creature danneggiate.　[H58](../en/TESL_Solo_2023.html)

**800.2a** Tocco Letale si applica anche ai danni che una creatura infligge con la propria Evocazione.

> **Provato.** Il glossario del client dice che Tocco Letale agisce tramite il combattimento o altre abilità. I danni di Evocazione non sono nominati separatamente.　[H58](../en/TESL_Solo_2023.html)

**800.3** Quando una creatura attaccante con Sfondamento infligge danni a una creatura, l’eccedenza rispetto alla Salute rimanente del bersaglio viene inflitta al suo controllore.

> **Provato.** La definizione dell’editore nella patch 1.64, confermata dal codice del client.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt)

**800.3a** Il contraccolpo di una creatura che si difende non trasferisce l’eccedenza. Tocco Letale non abbassa la soglia per il calcolo dell’eccedenza. Se Protezione ha prevenuto l’intero colpo, non c’è eccedenza.

> **Provato.** La patch 1.64 dice che Sfondamento non si applica in difesa; il codice conferma la parte su Protezione. La parte su Tocco Letale si basa sul wiki di riferimento.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

> **Nota.** Una creatura con Sfondamento fatta combattere con Duello nel turno dell’avversario non ha inflitto danni in eccesso all’avversario (E137).

**800.3b** Per un’azione con Sfondamento l’eccedenza è calcolata separatamente per ogni bersaglio che subisce danni.

> **Dedotto.** Soltanto il codice del client mostra che l’eccedenza è calcolata per ogni bersaglio e non solo in un attacco. Una carta che conferisce Sfondamento alle azioni è coerente con questo.　[CC09](TESL_client_code.txt) · [PC17](https://tesl-decks.com/en/cards/ancano-aA) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough) · [N21](TESL_client_strings.txt)

> **Esempio.** L’attaccante ha 5 di Attacco, Tocco Letale e Sfondamento. Il bersaglio ha 3 di Salute. Senza altri effetti l’avversario subirà 2 danni. Se il bersaglio ha Protezione, sopravvivrà al colpo e l’avversario non subirà danni.

### 801. Prosciugamento, Furto e Uccisione

**801.1** Nel turno del controllore della fonte, Prosciugamento ripristina a quel controllore Salute pari ai danni inflitti dalla fonte.

> **Provato.** Il glossario del client lo dichiara; il codice del client e due schermate concordano.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt) · [E413](https://discord.com/channels/915948762638221362/915948762638221366/1033345578958073898)

**801.2** Furto si attiva quando una creatura con Furto infligge danni all’avversario, anche al di fuori di un attacco o tramite Sfondamento. I danni alla sola creatura non bastano.

> **Provato.** Il glossario del client parla di qualsiasi danno al tuo avversario; le note delle patch mostrano Furto tramite Sfondamento.　[N21](TESL_client_strings.txt) · [B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [B10](https://legends-decks.com/archives/30437) · [E423](https://discord.com/channels/915948762638221362/918993525939523624/1005221502691594281) · [E342](https://discord.com/channels/186207370303504384/186207370303504384/388101363877281792)

**801.2a** La morte di Capobranco quando Furto si attiva tramite Sfondamento o Signore della Skooma non impedisce l’evocazione di Cucciolo di Lupo.

> **Provato.** Dichiarato nelle note della patch 2.13 dell’editore.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

**801.3** Per Uccisione la creatura deve distruggere un’altra creatura nel turno del proprio controllore. Quella creatura può essere dello stesso giocatore o nemica. Conta anche un’uccisione fuori dal combattimento.

> **Provato.** L’annuncio dell’editore e la patch 1.63 lo dichiarano; il codice del client concorda.　[E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E53](https://en.uesp.net/wiki/Legends:Patch/1.63) · [CC03](TESL_client_code.txt) · [E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903)

**801.3a** Se due creature si sono distrutte a vicenda, la condizione è controllata separatamente per ciascuna, tenendo conto di chi è il turno. La morte di Sire Artiglio Notturno nello stesso momento della sua vittima non annulla la sua Uccisione.

> **Provato.** La nota della patch 1.65 dice che l’Uccisione di Sire Artiglio Notturno si attiva anche se esso muore nello stesso momento; il codice del client concorda. Contro, per il vecchio client: un filmato con un’Uccisione conferita (E561) e le parole dei giocatori (E359, E348).　[B10](https://legends-decks.com/archives/30437) · [CC03](TESL_client_code.txt) · [E358](https://discord.com/channels/186207370303504384/186207370303504384/227913404948545536) · [E561](https://www.twitch.tv/justalazygamer/clip/CrackySpikyDelicataOMGScoots) · [E359](https://discord.com/channels/186207370303504384/186207370303504384/285757132073205762) · [E348](https://discord.com/channels/186207370303504384/186207370303504384/336420879221260288)

**801.3b** Distruggere se stessa, distruggere una carta supporto e scartare una carta non soddisfano la condizione di Uccisione.

> **Provato.** L’editore dice che Uccisione richiede un’altra creatura. Per le carte supporto e gli scarti c’è anche una riga della patch 2.2 nota solo come citata da un giocatore.　[E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903) · [CC03](TESL_client_code.txt) · [E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E288](https://discord.com/channels/186207370303504384/186207370303504384/495091614700666880) · [E148](https://discord.com/channels/186207370303504384/186207622909788161/494739854668595202)

> **Esempio.** Nell’enigma N10 la creatura equipaggiata con Balestra di Mercurio uccide un altro Aspirante dei Morag Tong dello stesso giocatore. Uccisione viene eseguita per la creatura equipaggiata. Se la creatura equipaggiata distrugge se stessa, si applica 801.3b.

> **Nota.** Prima della patch 2.8 una creatura che distruggeva se stessa poteva attivare la propria Uccisione (E500).

### 802. Adunata e Veterano

**802.1** Quando una creatura attacca, ogni Adunata su di essa dà +1/+1 a una creatura casuale nella mano del controllore. Se in mano c’è una sola creatura, essa riceve tutti questi bonus.

> **Provato.** Il glossario del client lo dice. Il caso di più Adunata su una sola creatura si basa sul wiki di riferimento.　[N21](TESL_client_strings.txt) · [U15](https://en.uesp.net/wiki/Legends:Rally) · [E300](https://discord.com/channels/186207370303504384/186207370303504384/517181198519500801)

**802.2** Veterano dà il suo bonus dopo il primo attacco se la creatura vi è sopravvissuta.

> **Provato.** Il glossario del client lo dice; una registrazione mostra l’indicatore dopo un attacco.　[N21](TESL_client_strings.txt) · [U14](https://en.uesp.net/wiki/Legends:Veteran) · [E136](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

**802.3** Ottenere di nuovo un’abilità che ha già non dà a Fante Maniaco un altro +1/+1. Ottenere una nuova abilità può potenziarlo anche mentre è fuori dal gioco.

> **Provato.** Le note della patch 2.7 dell’editore dichiarano entrambe le parti. Contraddetto dal ricordo di un giocatore: E220.　[Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E220](https://discord.com/channels/186207370303504384/186207370303504384/1209136244618170368)

### 803. Tradimento e Complotto

**803.1** Dopo aver giocato un’azione con Tradimento, il giocatore può sacrificare una propria creatura per giocare di nuovo quell’azione. Per la giocata ripetuta si scelgono bersagli legali.

> **Provato.** Gli articoli dell’editore descrivono Tradimento. La scelta di nuovi bersagli per la ripetizione non ha qui una fonte diretta.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [E517](https://web.archive.org/web/20181125164328id_/https://legends.bethesda.net/en/article/8wRqlkUnCgSoUMqCykmqs/the-elder-scrolls-legends-2-4-patch-notes)

> **Nota.** Tradimento viene comunque offerto quando l’azione stessa riempie le tue zone (E456, E475).

**803.1a** La ripetizione tramite Tradimento è disponibile una sola volta. La giocata ripetuta conta anche come giocata di un’azione per le abilità applicabili ancora in gioco.

> **Provato.** L’editore limita la ripetizione a una sola volta. La parte relativa al fatto che conta come giocata di un’azione si basa sul wiki e sui giocatori.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E11](https://en.uesp.net/wiki/Legends:Betray) · [E73](https://discord.com/channels/186207370303504384/620315959730765846/634413261168574484) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

**803.1b** Per la giocata ripetuta non si spende magicka. Una modifica del costo che si applicava soltanto alla prima giocata non passa alla ripetizione; le modifiche del costo in vigore per tutte le azioni o tutte le carte vengono conteggiate.

> **Dedotto.** Si basa soltanto sul wiki di riferimento; non esiste una registrazione.　[E11](https://en.uesp.net/wiki/Legends:Betray)

> **Nota.** Traffici di Barilzar non può usare Tradimento sulla tua ultima creatura (E517); dalla 2.6 puoi sacrificare l’unica dopo averla trasformata se c’è una creatura nemica (Y37).

**803.2** Complotto richiede che questo giocatore abbia già giocato un’altra carta nello stesso turno. La semplice evocazione di un’altra carta da parte di un effetto non soddisfa questa condizione.

> **Provato.** Il glossario del client lo dice. Che una semplice evocazione non conti è ricavato dalla patch 71 e da un giocatore.　[N21](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E324](https://discord.com/channels/186207370303504384/186207370303504384/432354625270841344)

> **Nota.** Balmora Puppeteer ottiene +1/+1 anche quando la carta che la evoca è quella che attiverebbe il suo Complotto in quel turno (E518).

### 804. Esaltazione, Potenziamento e Urlo

**804.1** Quando gioca una creatura con Esaltazione, il giocatore può pagare il costo aggiuntivo specificato. Se lo fa, l’effetto di Esaltazione viene applicato e la creatura ottiene lo stato Esaltata.

> **Provato.** Il glossario del client lo dice.　[N21](TESL_client_strings.txt) · [U22](https://en.uesp.net/wiki/Legends:Exalt) · [X11](https://legends-decks.com/archives/29387) · [E154](https://discord.com/channels/186207370303504384/186207622909788161/1298299007814205452)

**804.1a** Patriarca del Tempio attiva separatamente l’Esaltazione delle creature del suo controllore senza il normale pagamento aggiuntivo. La condizione della protezione di Vivec è controllata secondo 104.4.

> **Dedotto.** I testi delle carte sono noti soltanto dai cataloghi di carte. Che non sia necessario alcun pagamento segue dalla formulazione.　[PC06](https://tesl-decks.com/en/cards/temple-patriarch-qi) · [X11](https://legends-decks.com/archives/29387)

**804.2** Ogni singola inflizione di danni all’avversario aumenta un Potenziamento applicabile per questo turno.

> **Provato.** Il glossario del client e la patch 2.9 definiscono Potenziamento; una registrazione mostra due colpi separati che danno due livelli.　[H58](../en/TESL_Solo_2023.html) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [H62](../en/TESL_Solo_2023.html)

> **Esempio.** Due colpi da 20 danni ciascuno di due copie di Madre Notte hanno ridotto il costo di Bottino di Guerra in mano da 5 a 4 e a 3: il totale è meno 2 per due inflizioni di danni, non per quaranta punti di danno. Entrambe le riduzioni sono mostrate dopo l’inizio della seconda attivazione (00:36,3 e 00:37,5). L’attribuzione di ciascun passo al proprio colpo è una deduzione.

**804.3** Giocare un Urlo aumenta il livello delle altre copie di quell’Urlo. Il livello massimo è il livello tre.

> **Provato.** Il glossario del client lo dice. Il terzo livello come ultimo si basa sul wiki di riferimento.　[N21](TESL_client_strings.txt) · [U23](https://en.uesp.net/wiki/Legends:Shouts)

### 805. Crescita, Calo e Mobilita

**805.1** Nel ciclo normale Crescita è attiva nei turni dispari, Calo nei turni pari.

> **Provato.** Dichiarato nelle note della patch 2.11 dell’editore.　[E519](https://web.archive.org/web/20190630020505id_/https://legends.bethesda.net/en/article/c4KdbrBH2EINvGELZT0An/the-elder-scrolls-legends-2-11-patch-notes) · [U21](https://en.uesp.net/wiki/Legends:Wax_and_Wane)

**805.2** Mobilita consente di giocare un oggetto in una zona vuota. Viene quindi evocata una Recluta 1/1, che viene equipaggiata con quell’oggetto. Il giocatore gioca l’oggetto ed evoca la Recluta.

> **Provato.** La patch 2.9 e un diario degli sviluppatori lo dichiarano.　[E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E397](https://web.archive.org/web/20201107225742/https://legends.bethesda.net/en/article/5Tg22iag2BluIwDATa0QQB/alliance-war-developer-diary-making-mobilize)

> **Nota.** Il tipo di creatura della Recluta dipende dalla carta con Mobilita che la evoca (E397).

### 806. Caccia al Tesoro

**806.1** Caccia al Tesoro conta le pescate adatte nel turno del controllore della creatura. L’elenco può essere completato nel corso di più turni.

> **Provato.** Il glossario del client lo dichiara.　[H58](../en/TESL_Solo_2023.html)

**806.2** La ricompensa viene data una sola volta. Quando la creatura esce dal gioco, i progressi accumulati vengono azzerati.

> **Provato.** Il glossario del client dice che la ricompensa viene data una sola volta; la patch 2.4 dice che uscire dal gioco azzera i progressi.　[H58](../en/TESL_Solo_2023.html) · [Y36](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

**806.3** Se la prima carta di una singola pescata di due carte completa l’elenco, la ricompensa viene data dopo che è stata pescata la seconda carta.

> **Provato.** Dichiarato nelle note della patch 1.69.0.　[T02](https://legends-decks.com/archives/30854)

### 807. Altri termini del client

**807.1** Le regole di questa sezione ripetono le descrizioni che il client stesso dà di termini privi di una sezione propria. Sono testo del client, non osservazioni del comportamento.

> **Dedotto.** Una dichiarazione redazionale sulla provenienza delle formulazioni della sezione.　[E34](TESL_client_strings.txt)

**807.2** Assemblaggio. Il giocatore sceglie un bonus. Esso viene dato alla creatura con Assemblaggio e a tutti i Factotum nella mano e nel mazzo di quel giocatore.

> **Provato.** Testo del client. Una registrazione mostra con Bedeviling Scamp una deviazione che si presenta come un errore del client: E90.　[E34](TESL_client_strings.txt) · [E90](https://www.youtube.com/watch?v=3Bb6UcboK8k&t=4s)

**807.3** Indistruttibile. Una carta con Indistruttibile non può essere distrutta né tornare in mano.

> **Provato.** Testo del client.　[E34](TESL_client_strings.txt)

**807.4** Saccheggio. Usare Saccheggio significa distruggere una propria runa.

> **Provato.** Testo del client.　[E34](TESL_client_strings.txt)

**807.5** Scambio. Una creatura viene rimossa dal gioco e al suo posto viene evocata una nuova creatura. La nuova creatura attiva le proprie abilità di Evocazione, ma le altre carte non reagiscono alla sua evocazione.

> **Provato.** Il glossario del client lo dice per intero.　[N19](TESL_client_strings.txt) · [E34](TESL_client_strings.txt)

**807.6** Creata. Una carta creata è una carta messa nella mano di un giocatore che non proviene dal mazzo di quel giocatore. Vedi 707.

> **Provato.** Testo del client.　[E34](TESL_client_strings.txt)

**807.7** Abilità. Dove un testo parla di Abilità in generale, il client elenca Sfondamento, Carica, Prosciugamento, Guardia, Tocco Letale, Adunata, Rigenerazione e Protezione. Per gli oggetti l’elenco comprende anche Mobilita.

> **Provato.** Testo del client.　[E34](TESL_client_strings.txt)

**807.8** Immortale. Il client ha uno stato con questo nome e la descrizione “You can’t lose the game.” Secondo il wiki di riferimento, l’abilità di Vivec dà al giocatore questo effetto (H20). Vedi 104.4.

> **Provato.** Il nome e la descrizione dello stato sono testo del client. Che sia Vivec a darlo si basa sul wiki di riferimento.　[E34](TESL_client_strings.txt) · [H20](https://en.uesp.net/wiki/Legends:Vivec)

**807.9** Invasione. Usare Invasione significa potenziare il Cancello dell'Oblivion di livello più alto del giocatore. Se il giocatore non ha un Cancello dell'Oblivion, ne viene evocato uno nella zona destra. Per i livelli del cancello vedi A-710.

> **Provato.** Il glossario del client lo dice; l’articolo degli sviluppatori del 27.09.2019 descrive lo stesso.　[N23](TESL_client_strings.txt) · [E396](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [Y22](https://legends-decks.com/archives/29067)

> **Nota.** Un giocatore dice che, con la zona destra piena, il Cancello dell'Oblivion viene evocato nella zona sinistra (E209). È una singola osservazione occasionale senza alcuna prova; non è stata trovata alcuna registrazione.

**807.9a** Se più Cancelli dell'Oblivion del giocatore hanno lo stesso livello più alto, Invasione potenzia il cancello nella zona più a destra; tra più cancelli di questo tipo in una stessa zona, quello più a sinistra.

> **Provato.** Il post ufficiale del 21.11.2019 lo dice; è stato letto nell’anteprima incorporata di un messaggio Discord. Non è stata trovata alcuna registrazione della scelta.　[E56](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539)

**807.10** Inspire. Il file del client ha un termine Inspire con la stessa descrizione di Adunata (802.1). Il glossario del client registrato nel 2023 non lo elenca.

> **Provato.** Testo del client e una registrazione del glossario. Non è accertato se qualche carta del gioco pubblicato avesse Inspire.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

**807.11** Frenesia. Secondo il file del client, una creatura con Frenesia deve attaccare durante il proprio turno, oppure viene distrutta alla fine di quel turno. Il glossario del client registrato nel 2023 non elenca Frenesia.

> **Provato.** Testo del client e una registrazione del glossario. Non è stata trovata alcuna carta con Frenesia e il comportamento non è stato osservato.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

## Indice dei termini

**Abbandono** · 104.1a　Se un giocatore abbandona, la partita termina con la vittoria dell’avversario, indipendentemente dalla Salute del giocatore che abbandona e dalla protezione di Vivec.

**Adunata** · 802.1　Quando una creatura attacca, ogni Adunata su di essa dà +1/+1 a una creatura casuale nella mano del controllore. Se in mano c’è una sola creatura, essa riceve tutti questi bonus.

**After** · 602.4　Indica che la reazione si risolve dopo l’evento nominato. I limiti dell’evento sono stabiliti per le singole carte: per una reazione della runa vedi 703.4, per la giocata di un’azione 602.4a.

**Anello della Magicka** · 106.3　Un giocatore può, una volta in ciascuno dei propri turni, spendere un uso dell’Anello della Magicka per ottenere 1 magicka aggiuntiva per quel turno. L’anello non occupa un posto per carta supporto.

**Arena** · 108.2　Una modalità in cui il giocatore compone un mazzo di 30 carte scegliendole in successione e con esso gioca una serie di partite: Solo Arena contro il computer, Versus Arena contro altri giocatori. Noto dal wiki.

**Assemblaggio** · 807.2　Il giocatore sceglie un bonus. Esso viene dato alla creatura con Assemblaggio e a tutti i Factotum nella mano e nel mazzo di quel giocatore.

**Attaccare** · 503　Una creatura con Attacco positivo può normalmente attaccare una volta in ciascuno dei turni del proprio controllore, a partire dal primo turno di quel controllore dopo l’evocazione.

**Attacco** · 202.1　L’Attacco di una creatura determina i suoi normali danni da combattimento. Nella notazione +X/+Y il primo valore si riferisce all’Attacco; vedi 202.3.

**Attivarsi e risolversi** · 602.2　Attivarsi significa che la condizione della reazione è soddisfatta. Risolversi significa che le sue istruzioni vengono applicate.

**Attivazione** · 304.2　Le abilità con Attivazione si usano a scelta del giocatore. Una normale abilità di questo tipo può essere usata una volta in ciascuno dei turni del giocatore, se sono disponibili gli usi richiesti.

**Attributi** · 105　Forza, Intelligenza, Volontà, Agilità, Resistenza.

**Azione** · 302　Quando un’azione viene giocata, le sue istruzioni vengono eseguite. L’evocazione, l’inflizione di danni, la pescata e gli altri eventi in esse indicati sono controllati separatamente.

**Bersaglio** · 603.1　Un oggetto o un giocatore scelto perché vi sia applicato un effetto.

**Caccia al Tesoro** · 806　Caccia al Tesoro conta le pescate adatte nel turno del controllore della creatura. L’elenco può essere completato nel corso di più turni.

**Carica** · 503.1a　Carica elimina la restrizione sull’attacco nel turno dell’evocazione. Restano le restrizioni sul bersaglio e sul numero di attacchi.

**Carta doppia** · 203.1　Una carta doppia conta come una sola carta nel mazzo. Dopo una pescata normale le sue metà diventano carte indipendenti in mano.

**Cimitero** · 401.3　Il cimitero contiene le carte messe lì dalla distruzione, dallo scartare dalla mano e da altri spostamenti specificati. Per Esilio e Consuma vedi 705.

**Complotto** · 803.2　Complotto richiede che questo giocatore abbia già giocato un’altra carta nello stesso turno. La semplice evocazione di un’altra carta da parte di un effetto non soddisfa questa condizione.

**Consuma** · 705.4　Con Consuma la carta scelta viene rimossa dal cimitero del giocatore stesso. Non c’è una seconda distruzione.

**Controevocazione** · 603.4a　La parola del client per il ritorno di una creatura dal gioco in mano: la richiesta “Controevoca una creatura.” Per l’Evocazione di una creatura tornata in questo modo vedi 603.4a.

**Controllo** · 102　Dalla parte di quale giocatore si trova una carta in un dato momento.

**Copertura** · 402.4　Riparo dall’essere scelta come bersaglio di un attacco.

**Copia** · 706.2　La copia di una carta non ha nessuna delle modifiche alle statistiche né delle Abilità aggiunte dell’originale. Le altre sue proprietà, ed eventuali eccezioni, sono determinate dall’effetto che copia. L’evocazione per nome è regolata da 200.2.

**Costo** · 106.4　Per pagare la giocata di una carta si usa il costo in vigore, tenendo conto delle modifiche. Una giocata gratis è esente dal costo normale; vedi 600.2.

**Creatura** · 301　Una carta che, mentre è in gioco, occupa un posto dalla parte del proprio controllore in una zona. Vedi 402.

**Creatura equipaggiata** · 303.2　La creatura equipaggiata con un oggetto. La creatura equipaggiata ottiene le modifiche indicate a caratteristiche, abilità con nome proprio e altre abilità.

**Crescita / Calo** · 805.1　Nel ciclo normale Crescita è attiva nei turni dispari, Calo nei turni pari.

**Cura** · 704.2　Cura rimuove i danni entro la Salute massima attuale della creatura. Una penalità alle statistiche rimane.

**Danneggiata** · 704.1　Una creatura può diventare Danneggiata a causa di danni o di una modifica negativa alla Salute. Uscire dal gioco rimuove lo stato Danneggiata.

**Duello** · 504.3　Uno scambio di danni da combattimento prescritto da un effetto, senza consumare l’attacco normale.

**Equipaggia** · 601.3　Equipaggiare collega un oggetto alla creatura equipaggiata. Un evento di Giocata per un oggetto si verifica soltanto quando esso viene giocato.

**Esaltazione / Esaltata** · 804.1　Quando gioca una creatura con Esaltazione, il giocatore può pagare il costo aggiuntivo specificato. Se lo fa, l’effetto di Esaltazione viene applicato e la creatura ottiene lo stato Esaltata.

**Esilio** · 705.3　Rimozione di una carta dal gioco. Di per sé non conta come distruzione.

**Evocazione** · 601　L’evocazione di una creatura, o l’etichetta di un’abilità che viene eseguita all’evocazione.

**Fine delle Carte** · 701　Se un giocatore deve pescare una carta da un mazzo vuoto e ha una runa intatta, una runa intatta viene distrutta.

**Fonte** · 603　La fonte di un’abilità è la carta alla quale l’abilità appartiene. Il bersaglio è l’oggetto o il giocatore scelto per l’effetto. La carta che ha causato l’evento e la fonte dell’abilità che reagisce possono essere diverse.

**Forma Ferina** · 703.3　Un tipo di Tramutazione. Quando una runa nemica viene distrutta, una Forma Ferina applicabile tramuta la creatura prima della reazione tramite Profezia. Vedi 706.1.

**Frenesia** · 807.11　Secondo il file del client, una creatura con Frenesia deve attaccare durante il proprio turno, oppure viene distrutta alla fine di quel turno.

**Furto** · 801.2　Furto si attiva quando una creatura con Furto infligge danni all’avversario, anche al di fuori di un attacco o tramite Sfondamento. I danni alla sola creatura non bastano.

**Gauntlet** · 108.5　Un evento a tempo con regole proprie per i mazzi o le zone. Noto dal wiki e dagli annunci degli eventi.

**Giocata** · 600　La giocata di una carta. Per la differenza rispetto a un’evocazione vedi 601.

**Guardia** · 503.4　Limita la scelta del bersaglio di un attacco nella zona dell’attaccante.

**Imprigiona** · 704.4　Un normale effetto Imprigiona priva la creatura della sua prossima opportunità di attaccare nel proprio turno. Termina alla fine di un turno in cui la creatura ha perso un attacco a causa sua. Un effetto Imprigiona permanente non viene rimosso allo scadere della durata normale.

**Indistruttibile** · 807.3　Una carta con Indistruttibile non può essere distrutta né tornare in mano.

**Inspire** · 807.10　Un termine del file del client con la stessa descrizione di Adunata (802.1).

**Invasione** · 807.9　Usare Invasione significa potenziare il Cancello dell'Oblivion di livello più alto del giocatore. Se il giocatore non ha un Cancello dell'Oblivion, ne viene evocato uno nella zona destra.

**Magicka** · 106　La magicka attuale determina quanta magicka il giocatore può spendere ora. La magicka massima determina il normale ripristino della magicka attuale.

**Maledizione** · 704.3　Una penalità attiva di una Maledizione rimane quando Rigenerazione ripristina la Salute. Le regole non hanno una sezione separata sulla Maledizione.

**Mano** · 700.2　Il limite normale della mano è di dieci carte. Un giocatore gioca normalmente le carte dalla mano; vedi 401.2.

**Mazzo** · 201.1　Un normale mazzo costruito ha da 50 a 100 carte. Per la pescata dal mazzo vedi 700, per un mazzo vuoto 701.

**Mobilita** · 805.2　Mobilita consente di giocare un oggetto in una zona vuota. Viene quindi evocata una Recluta 1/1, che viene equipaggiata con quell’oggetto. Il giocatore gioca l’oggetto ed evoca la Recluta.

**Oggetto** · 303　Quando un oggetto viene giocato normalmente, il giocatore sceglie una creatura idonea e la equipaggia con quell’oggetto. La creatura equipaggiata ottiene le modifiche indicate. Per giocare un oggetto in una zona vuota con Mobilita vedi 303.3.

**Pescata** · 700　In una pescata normale il giocatore prende la carta in cima al proprio mazzo. Se il mazzo è vuoto, si applica 701.

**Potenziamento** · 804.2　Ogni singola inflizione di danni all’avversario aumenta un Potenziamento applicabile per questo turno.

**Profezia** · 703　Quando un giocatore pesca una carta con Profezia per la distruzione di una runa, può giocarla immediatamente gratis. Se non lo fa, la carta normalmente resta in mano.

**Prosciugamento** · 801.1　Nel turno del controllore della fonte, Prosciugamento ripristina a quel controllore Salute pari ai danni inflitti dalla fonte.

**Protezione** · 800.1　Protezione previene la prima istanza di danno che la creatura subirebbe, e scompare. Le istanze di danno successive vengono controllate separatamente.

**Rigenerazione** · 704.3　Rigenerazione ripristina la Salute all’inizio del turno del controllore. Una penalità attiva di una Maledizione rimane.

**Ruba** · 404.1　Quando una creatura in gioco viene rubata, il suo controllore cambia. Rubare una carta dal mazzo la sposta nella mano di chi la ruba; vedi 404.2.

**Rune** · 702　Le soglie iniziali delle rune sono a 25, 20, 15, 10 e 5 di Salute. Quando la Salute scende a una soglia o al di sotto, la runa intatta corrispondente viene distrutta.

**Sacrificio** · 705.2　Con Sacrificio il giocatore distrugge una propria carta. Se una creatura con Ultimo Respiro viene distrutta in questo modo, si applica 705.1.

**Salute** · 202　Per una creatura, quanti danni può ancora sopportare; vedi 202.1. Per un giocatore, la Salute determina la sconfitta (104.3) e le soglie delle rune (702).

**Sconfitta** · 104.3　La sconfitta avviene con Salute a 0 o inferiore. Una pescata da un mazzo vuoto senza rune intatte riduce la Salute a zero. Per la protezione di Vivec vedi 104.4.

**Sfondamento** · 800.3　Quando una creatura attaccante con Sfondamento infligge danni a una creatura, l’eccedenza rispetto alla Salute rimanente del bersaglio viene inflitta al suo controllore.

**Silenziamento** · 704.5　Silenziamento rimuove abilità, oggetti, modifiche alle statistiche, Copertura e Imprigiona. Non cura i danni; per un bonus di Salute perso vedi 704.5c.

**Specialità** · 502　Alla fine del turno, Specialità controlla se il giocatore ha giocato almeno una carta di tipo Azione, Oggetto o Supporto durante quel turno.

**Spostamento** · 402.5　Quando una creatura si sposta, viene tolta dalla zona che occupa e messa nell’altra zona.

**Supporto** · 304　Una carta supporto giocata occupa uno dei quattro posti per carta supporto del proprio controllore. Non usa un posto in nessuna delle due zone.

**Timer del turno** · 107　Il limite di tempo di un turno. Per un giocatore disconnesso e l’abbandono automatico vedi 107.4 e 104.1b.

**Tocco Letale** · 800.2　Tocco Letale distrugge una creatura alla quale una fonte con Tocco Letale ha inflitto danni. Se tutti i danni sono prevenuti, Tocco Letale non distrugge il bersaglio.

**Tradimento** · 803.1　Dopo aver giocato un’azione con Tradimento, il giocatore può sacrificare una propria creatura per giocare di nuovo quell’azione. Per la giocata ripetuta si scelgono bersagli legali.

**Tramutazione** · 706.1　Con Tramutazione i danni subiti, gli oggetti e le modifiche vengono mantenuti. Forma Ferina è un tipo di Tramutazione.

**Trasforma** · 706.3　Con Trasforma la creatura precedente è sostituita da una nuova senza gli oggetti e le modifiche precedenti. Se la nuova creatura ha Evocazione, quell’abilità viene eseguita.

**Uccisione** · 801.3　Per Uccisione la creatura deve distruggere un’altra creatura nel turno del proprio controllore. Quella creatura può essere dello stesso giocatore o nemica. Conta anche un’uccisione fuori dal combattimento.

**Ultimo Respiro** · 705.1　Un’abilità che si attiva quando una creatura che la possiede viene distrutta.

**Unica** · 201.3　Limite di una sola copia della carta nella costruzione di un mazzo.

**Urlo** · 804.3　Giocare un Urlo aumenta il livello delle altre copie di quell’Urlo. Il livello massimo è il livello tre.

**Veterano** · 802.2　Veterano dà il suo bonus dopo il primo attacco se la creatura vi è sopravvissuta.

**Vittoria** · 104.2　La partita termina con la sconfitta dell’avversario, l’abbandono dell’avversario o un effetto che assegna direttamente la vittoria.

**When** · 602.3　When lega una reazione all’evento nominato. Questa parola non stabilisce un ordine unico per tutte le carte. Per una runa vedi 703.3, per un’azione 602.4b e 602.4c, per Protezione 602.6.

**Zona Aperta** · 402　La zona di sinistra in una partita normale; quella di destra è la Zona Oscura. Ogni giocatore ha la propria parte di ciascuna zona.

**Zona e posto** · 402.2　Una parte di una zona contiene quattro creature. Per un giocatore una zona è piena se tutti e quattro i posti della sua parte sono occupati.

**Zona Oscura** · 402.4　Entrando nella Zona Oscura una creatura senza Guardia ottiene normalmente Copertura fino all’inizio del prossimo turno del proprio controllore. Per la scelta del bersaglio di un attacco vedi 503.3.

## Appendice A · Fonti e analisi

Appendice di riferimento. I numeri sono mantenuti per il confronto con le edizioni precedenti. Osservazioni, spiegazioni, calcoli e proposte di verifica non sono di per sé regole.

### 101 · Mazzo normale

Per una partita normale con un mazzo pronto, prendi da 50 a 100 carte. Normalmente sono disponibili fino a due attributi e le carte neutrali. Sono consentite fino a tre copie di una stessa carta, e una di una carta Unica. Il limite si applica alla composizione del mazzo all’inizio della partita.

**Regola**　[B02 · Official](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 102 · Tre attributi

Una carta con tre attributi sblocca quella combinazione per l’intero mazzo. La dimensione minima diventa 75, la massima resta 100. Questa regola si applica da Casate di Morrowind. L’articolo introduttivo di UESP descrive ancora il primo sistema a due colori.

**Regola**　[B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U01 · Patch](https://en.uesp.net/wiki/Legends:Patch) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 103 · Inizio e mulligan

Ogni giocatore ha 30 di Salute e tre carte iniziali. È possibile sostituirne un numero qualsiasi, anche tutte e tre. Ogni giocatore pesca una carta all’inizio del suo primo turno, compreso il giocatore che inizia.

**Regola**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 104 · La magicka e l’anello

La magicka massima normale aumenta di uno per turno fino a 12, e la magicka attuale viene ripristinata al massimo. Le carte possono portare la magicka massima più in alto. La magicka avanzata non si conserva. Il secondo giocatore ha l’Anello della Magicka con tre usi. Se ne può spendere uno per turno per una magicka aggiuntiva per quel turno. L’anello non occupa un posto per carta supporto.

**Regola**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 105 · Condizione di vittoria

In una partita normale il risultato è determinato da 104. Ridurre la Salute è una delle vie per la vittoria. Una discussione del 2020 descrive una vittoria tramite Unisci le Casate con Vivec presente. Nel 2023 l’autore della domanda rimosse Vivec prima della giocata, e un altro commentatore riferì di una verifica con Vivec. Per Jarl Balgruuf ci sono il testo della carta, resoconti del 2018 di un giocatore che ha provato la coppia e di un giocatore che ha perso una partita contro Jarl Balgruuf (H80, H81), e un’affermazione diretta del wiki di riferimento UESP del 18.08.2019, dove Jarl Balgruuf, Unisci le Casate e Il Tempo Sta Scadendo! sono indicate come vittorie da cui Vivec non protegge. Non esiste una registrazione di una vittoria di Jarl Balgruuf contro Vivec, e l’episodio di Unisci le Casate non la sostituisce.

Controllo incrociato · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [W03](https://www.reddit.com/r/elderscrollslegends/comments/cxybhy/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/)

**Regola**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H24 · Time is Running Out!](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!)

### 201 · Quattro tipi di carta

Una Creatura mette in gioco una creatura. Un’Azione esegue un effetto una sola volta. Un Oggetto equipaggia una creatura. Un Supporto resta nel proprio posto per carta supporto e agisce secondo il suo testo. Ogni giocatore ha fino a quattro carte supporto. Una normale abilità con Attivazione può essere usata una volta per turno, nei limiti degli usi rimanenti.

**Regola**　[U03 · Card Types](https://en.uesp.net/wiki/Legends:Card_Types) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 202 · Zone e posti liberi

Il tabellone standard è composto dalla Zona Aperta a sinistra e dalla Zona Oscura a destra. Ogni giocatore ha quattro posti in ciascuna zona. Quando giochi manualmente una carta in una zona piena, puoi sacrificare una tua creatura. Un’evocazione automatica da parte di un effetto è trattata separatamente. Vedi 605.4.

**Regola**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [A03 · 1.68.0](https://legends-decks.com/archives/31059)

### 203 · Copertura e Guardia

Nella Zona Oscura una creatura entrata senza Guardia ottiene normalmente Copertura per un turno. Per Trasforma e il cambio di controllo vedi A-307. Una creatura con Copertura non può essere attaccata, ma resta un bersaglio per azioni e abilità se il loro testo consente quel bersaglio. Guardia protegge la sua zona. Finché è disponibile una Guardia nemica, un attaccante in quella zona deve scegliere una Guardia adatta. Una Guardia non ottiene Copertura.

**Regola**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [D06 · various](https://legends-decks.com/archives/29299)

### 204 · Ruba e il cimitero

Quando l’effetto Ruba prende una creatura, essa passa normalmente dalla parte di chi la ruba nella stessa zona. Se non c’è un posto, vedi A-208. Una carta rubata dal mazzo di un altro giocatore viene messa nella mano di chi la ruba. Una creatura rubata che viene distrutta va nel cimitero di chi l’ha rubata. Controevocazione indica di riportare la carta nella mano del suo proprietario. Per il caso specifico di un furto seguito da un ritorno vedi B-904.

Il 01.05.2023 alcuni giocatori discussero di come esca dal gioco un Abomination formato da due creature rubate: uno sosteneva che le sue parti vadano nei cimiteri dei precedenti proprietari, altri due che vada nel cimitero come un unico Abomination; una rapida prova di una di loro mostrò un unico Abomination nel suo cimitero, ma lei stessa escluse i furti, quindi la prova non risolve il caso delle creature rubate (E426). Le schermate mostrano una sola carta Abomination con entrambe le parti nominate nella sua descrizione a comparsa e nessun secondo componente separato nella parte visibile dell’elenco del cimitero. Uno di loro disse che Mecinar senza creature nei mazzi dà un Abomination 1/1 con dati difettosi (E427). Nel settembre 2023 un giocatore vide le sfere continuare a potenziare un Colossus rubato, cosa spiegata con il loro legame con quella specifica creatura (E433).

**Regola**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [E426 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1102652166524637255) · [E427 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1173674851354026057) · [E433 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1156971629931397181)

### 205 · Distruzione, sacrificio e rimozione

Quando una creatura muore normalmente, va nel cimitero. Sacrificio distrugge una tua carta. Ultimo Respiro reagisce alla distruzione. Esilio rimuove una carta dal gioco. Consuma rimuove una carta scelta dal tuo cimitero. Quando si legge una condizione, questi eventi non devono essere sostituiti l’uno con l’altro.

**Regola**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U18 · Consume](https://en.uesp.net/wiki/Legends:Consume) · [D06 · various](https://legends-decks.com/archives/29299)

### 206 · Cambio di forma e sostituzione

Quando una creatura subisce una Tramutazione, i danni subiti, gli oggetti e le modifiche vengono mantenuti. Forma Ferina è un caso particolare di Tramutazione. Quando una creatura si Trasforma, una nuova creatura con la propria Evocazione prende il posto della creatura precedente, senza gli oggetti e le modifiche di quella che l’ha preceduta. Per la copia, verifica l’operazione rispetto al testo della carta (A-211). Uscita, sostituzione e morte normale possono dare reazioni diverse (A-210).

**Regola**　[U11 · Change](https://en.uesp.net/wiki/Legends:Change) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form) · [D06 · various](https://legends-decks.com/archives/29299)

### 207 · Carte doppie

Nel mazzo la coppia conta come una sola carta. Una volta completata una pescata normale, in mano ci sono due metà indipendenti. Se l’effetto che ha ottenuto la carta è ancora in corso, entrambe le metà possono ricevere una modifica o andare insieme nel cimitero. Vedi A-212–A-213 e A-512.

Nell’ottobre 2024 una giocatrice riferì che una carta doppia con Profezia rifiutava di entrare in gioco (E434). La sua schermata mostra la carta tenuta, nel proprio turno, sopra la sua zona che ha già quattro creature; la zona piena spiega probabilmente il rifiuto, e un difetto non è dimostrato.

**Regola**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [E434 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1291870157257441330)

### 208 · Ruba quando non ci sono abbastanza posti

Nella 2.2.1 è stato corretto il furto da zone piene per Miraak, Arresto, Volontà di Mecinar e Tradimento di Chodala. Se la tua parte della zona corrispondente è piena e quella vicina è libera, i giocatori riferiscono di uno spostamento in quest’ultima. Per Predatore Dominante è descritta un’attivazione dovuta allo spostamento. Un caso diverso è l’Ultimo Respiro di Euraxia Tharn. Quando i posti per carta supporto del controllore precedente sono pieni, l’autore di un esperimento riferisce che la carta supporto è rimasta a chi l’aveva rubata. Controlla i posti al momento del furto di ritorno.

Per il vecchio client (precedente alla 2.0, di Dire Wolf) ci sono altri due resoconti, senza registrazioni: con una propria zona piena, Volontà di Mecinar spostò la creatura rubata nell’altra zona, e lì rimase dopo il ritorno (E326); Miraak non poté rubare in una zona piena anche con spazio nell’altra (E336).

La patch 2.15 ha una riga ufficiale per un caso nella 2.x: “When Euraxia Tharn steals a creature from the right lane, that creature is now properly put into the left lane if the enemy’s right lane is full.” (Y39). La riga non dice a quale parte si riferisca “enemy”, né se ciò conti come uno spostamento.

Già nella beta del 2016 i giocatori del vecchio client (di Dire Wolf) scrivevano che Miraak non rubava in una zona piena e non offriva alcun sacrificio (E364). Nessuna registrazione.

**Osservazione**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [X13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gh1jvg/) · [X23 · Catalogue](https://tesl-decks.com/en/cards/apex-predator-wz) · [V20 · YouTube](https://www.youtube.com/watch?v=-sbWExmwa9Q&t=230s) · [X14 · Catalogue](https://legends-decks.com/archives/31033) · [V21 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=102s) · [E326 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/403341818491568128) · [E336 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/350698350946942977) · [E364 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

### 209 · Cosa si mantiene dopo l’uscita

Dalla 2.2.1 lo stato Danneggiata viene rimosso quando una creatura esce dal gioco. Non usare il precedente stato Danneggiata per una nuova verifica dopo il ritorno. La patch conferma separatamente che una creatura appena sacrificata può essere riportata quando Necromante del Verme Nero, Negromante di Odirniran e Ragno a Ingranaggi vengono giocati in una zona piena, se sono soddisfatte le condizioni della relativa abilità. Con una sola carta idonea, in una registrazione del 2018 Negromante di Odirniran l’ha evocata senza finestra di scelta (E118).

Per gli oggetti ci sono soltanto risposte di giocatori dell’aprile 2018: Mentor’s Ring non torna in mano quando la creatura equipaggiata viene fatta tornare da Testa a Testa (E86). Non c’è nessuna registrazione.

Anche giocatori del vecchio client (precedente alla 2.0, di Dire Wolf) scrissero nel settembre 2017 che una creatura sottoposta a Controevocazione perde il suo oggetto, che va nel cimitero (E333). Nessuna registrazione.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E118 · YouTube](https://www.youtube.com/watch?v=dpj-nXXpp7k&t=771s) · [E333 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/361251543405821952)

### 210 · Quando una sostituzione non conta come uscita per un’abilità

In una discussione del 13 ottobre 2019 i giocatori hanno descritto un Umaril aggiuntivo comparso in seguito a Trasforma. La patch 2.15 del 31 ottobre esclude esplicitamente questo risultato. Secondo la 2.7, Tenuta Infestata non conta le trasformazioni nel calcolare il suo bonus. Nella 2.11 è stato corretto un falso contrassegno di morte del bersaglio di Portatore di Incubi nella cronologia. Per Una Nuova Era, Controevocazione e Trasforma, verifica i diversi casi.

**Patch**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH)

### 211 · Copia, evocazione per nome e recupero degli oggetti

Per Sosia Malvagio, i giocatori descrivono una copia base senza gli oggetti del bersaglio. Nella 2.12 cinque carte, tra cui Santa Dorata, hanno ricevuto un testo che parla di evocare una carta per nome invece di crearne una copia. Per Maestro delle Armi dopo Rinascita Oscura, la patch 2.7 assicura separatamente l’accesso agli oggetti precedenti per poterlo equipaggiare di nuovo. Se gli oggetti sono di nuovo visibili, ciò non prova ancora che la copia stessa erediti gli oggetti.

**Deduzione**　[Y23 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 212 · Un solo effetto di pescata, due metà

I partecipanti a due discussioni riferiscono che Giurante dell'Alleanza, quando entrambe le condizioni sono soddisfatte, potenzia entrambe le metà di Mantello/Pugnale. Quando Elytra Nobile e Malalinfa vengono pescate tramite Recluta della Gilda dei Ladri, un giocatore descrive una verifica del costo complessivo di 8 e di una riduzione di 1 per ciascuna metà. Ciò è coerente con il fatto che la coppia sia elaborata prima di essere divisa. Dai numeri finali non si può escludere un trasferimento della modifica a entrambe le metà al momento della divisione.

**Osservazione**　[Y24 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bn2kam/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 213 · Scartare una coppia e rivelare la carta rimanente

Per il Furto di Ladra Attenta un giocatore ha riferito che al momento di scartare Fante Maniaco e Mutazione Maniaca appena pescati costituivano ancora un’unica opzione di scelta. Dopo la divisione è possibile scartare una sola metà. Nella 2.14 è stata corretta la rivelazione dell’altra metà quando si gioca la prima; nella 2.15 lo stesso è stato corretto per il caso in cui la prima viene scartata tramite Scommettitrice della Locanda o Cospiratore del Palazzo. Queste due correzioni riguardano la visibilità delle informazioni per l’avversario.

**Osservazione**　[Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 214 · Umaril dopo Testa a Testa

Resoconti del 2019 e del 2020 descrivono il ritorno di Umaril stesso dalla mano in gioco. L’autore del secondo resoconto ha precisato che dopo Testa a Testa la creatura è passata dalla mano nell’altra zona, Silenziata. In mano non è rimasta alcuna copia. Ciò distingue un ritorno dalla creazione di una copia aggiuntiva. Per Trasforma si applica A-210. Per Una Nuova Era, X05 riguarda la creatura di un altro giocatore e una diversa area di destinazione.

**Osservazione**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Z13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 215 · Ritorno e copia di Umaril

Rinascita Oscura crea esplicitamente una copia. Perciò, quando Umaril viene sacrificato, il suo stesso ritorno e la creazione di una copia sono compatibili. Secondo un resoconto dell’8 ottobre 2019 il giocatore ha ottenuto un Umaril aggiuntivo. Per Illusionista di Winterhold il testo promette il ritorno della creatura scomparsa. Nel resoconto di quello stesso giocatore, Umaril è comparso nell’altra zona come creatura Silenziata, e alla fine del turno non è comparsa una seconda copia. Nell’episodio di TES MEISTERS del 1º marzo 2020 anche il conduttore riferisce l’assenza di una seconda copia (V36). La correzione della 2.15 riguarda Trasforma. Una verifica sui fotogrammi di quell’episodio mostra che Umaril compare subito nell’altra zona e che alla fine del turno non ne compare un secondo; un secondo Illusionista su quell’Umaril non porta nulla nell’altra zona, e Umaril torna nella propria zona alla fine del turno (E128). Una registrazione del 2019 con Cast Into Time mostra lo stesso spostamento nell’altra zona (E125).

**Osservazione**　[K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [K15 · Catalogue](https://tesl-decks.com/en/cards/winterhold-illusionist-rT) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V36 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=165s) · [E128 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=193s) · [E125 · YouTube](https://www.youtube.com/watch?v=vWAb_HEfJqc&t=43s)

### 301 · Inizio del turno

Il bonus agli oggetti dato da Mastro Fabbro di Spade precede la pescata normale. La pescata normale stessa precede gli effetti di inizio turno che aggiungono carte in mano. Per Rigenerazione la fase è nota, ma la sua posizione rispetto al Mastro Fabbro di Spade non è stabilita da queste correzioni.

**Patch**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [B11 · 2.2.1](https://legends-decks.com/archives/30659) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 302 · Giocata e risultato

Distingui Giocata, Evocazione ed Equipaggia. Una creatura può comparire per l’abilità di un’altra carta. È stata evocata, ma il giocatore non ha necessariamente giocato quella carta. Allo stesso modo, equipaggiare un oggetto tramite un effetto non è la stessa cosa che giocare un oggetto. Non contare automaticamente tali eventi per le condizioni di Giocata.

**Regola**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 303 · Attacchi e azioni

Nel tuo turno puoi giocare carte con la magicka disponibile e attaccare con le creature pronte. L’ordine delle singole decisioni conta. Per esempio, affinché Forma Ferina si attivi quando viene distrutta una runa, metti prima in gioco una creatura con questo effetto. Profezia crea un’opportunità separata di giocare una carta durante il turno di un altro giocatore.

**Regola**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 304 · Fine del turno

Specialità controlla se il giocatore ha giocato almeno un’Azione, un Oggetto o un Supporto nel proprio turno. Il bonus viene applicato alla fine del turno. Tre carte adatte in un turno non danno di per sé tre attivazioni di una stessa abilità Specialità. Equipaggiare tramite un effetto senza giocare un oggetto non soddisfa la condizione. Un ritorno alla fine del turno può arrivare troppo tardi per un’altra abilità di fine turno. Nel settembre 2018 un giocatore ha spiegato che Tel Vos Magister, fatto tornare da Illusionista di Winterhold, non dà Protezione in quella stessa fine del turno, perché ricompare soltanto dopo di essa (E25). Non c’è nessuna registrazione.

**Regola**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [E25 · Steam](https://steamcommunity.com/app/364470/discussions/0/1734338354736797104/)

### 305 · Ordine all’interno di Specialità

Dalla patch 2.12 l’abilità di Ruffiana delle Gilde Unite viene elaborata prima delle abilità di Cavaliere delle Gilde Unite e Sanguinaria delle Gilde Unite. L’ordine reciproco di queste ultime due non è indicato in questa voce.

**Patch**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 306 · Zone speciali

All’inizio del suo turno, il giocatore che controlla la creatura con l’Attacco più alto in Dementia infligge 3 danni all’avversario. In Mania si controlla la Salute più alta, e la ricompensa è una carta. Queste condizioni sostituiscono la proprietà normale della zona. Per valori uguali qui non c’è una decisione. Per singole interazioni di altre zone vedi A-308.

**Regola**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes)

### 307 · Copertura al cambio di stato e di controllo

Dalla 2.3 Trasforma nella Zona Oscura non conferisce di per sé di nuovo Copertura. Nella 2.11 lo scambio di Ruffiana delle Gilde Unite alla fine del turno è illustrativo. Arrivando nella Zona Oscura, la Ruffiana ottiene Copertura, poi la perde subito all’inizio del turno del nuovo controllore. L’assenza dell’icona nella posizione finale non dimostra che Copertura non sia stata conferita.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 308 · Monastero e Follia

Nella zona Monastero una creatura con Prosciugamento che muore per il contraccolpo non ottiene il +1/+1 salvifico prima di morire, secondo la correzione della 2.7. Nella zona Follia, dalla 2.14, il Furto di una creatura con costo 12 porta a Gigante Antico con costo 13. È possibile un ulteriore aumento del costo. La regola di Follia non determina il comportamento della normale Zona Oscura.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 309 · Locandiera Delphine e i Draghi evocati da un effetto

Stabilisci prima che cosa ha giocato il giocatore. Secondo due discussioni, la comparsa di un Drago tramite Rianima o per l’effetto di Alduin, e la comparsa di Automa Riflettente tramite Assalto di Old Salty, non hanno trasformato Delphine. La giocata di Alduin stesso come Drago sarebbe un evento separato. Questi casi verificano la condizione di Giocata. La patch 2.4 indica separatamente la tempistica After per Delphine e il Cantore. Verificare tale tempistica richiede la giocata di una carta adatta in cui l’ordine cambi l’esito.

**Osservazione**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [K01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/daryt4/) · [K02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e0vsgz/)

### 401 · Diritto di attaccare

Una creatura normale con Attacco positivo attacca una volta in ciascuno dei turni del proprio controllore, a partire dal turno successivo a quello in cui è comparsa. Carica le permette di attaccare subito. Imprigiona le fa saltare un attacco. Il bersaglio è l’avversario o una creatura nemica disponibile nella stessa zona. Vedi A-203.

**Regola**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle) · [D06 · various](https://legends-decks.com/archives/29299)

### 402 · Danni e Duello

Quando una creatura viene attaccata, entrambi i partecipanti si infliggono a vicenda danni pari al proprio Attacco. Quando viene attaccato un giocatore, il giocatore subisce i danni. Anche Duello causa uno scambio di danni. La sola presenza di uno scambio non dimostra ancora che la condizione “attacks” sia soddisfatta. Per Sfondamento durante un Duello c’è un’istruzione separata. Una registrazione del 2019 mostra che non arriva alcun danno in eccesso al giocatore quando una creatura con Sfondamento è costretta a un Duello nel turno del suo avversario (E137).

**Regola**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [E137 · YouTube](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s)

### 403 · Protezione e Tocco Letale

Protezione previene il primo danno e scompare. Tocco Letale distrugge una creatura alla quale la fonte ha effettivamente inflitto danni. Se tutti i danni sono assorbiti da Protezione, questo colpo non dà a Tocco Letale motivo di distruggere la creatura protetta.

**Deduzione**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 404 · Sfondamento

Quando attacca, l’eccedenza rispetto alla Salute rimanente del bersaglio viene subita dall’avversario. Quando si difende, questo trasferimento non si applica. Tocco Letale non abbassa a uno la soglia di calcolo. La Protezione sulla creatura che si difende assorbe interamente il colpo. I danni trasferiti possono attivare Furto e distruggere una runa.

**Regola**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 405 · Prosciugamento e Furto

Prosciugamento ripristina al giocatore Salute pari ai danni inflitti dalla fonte nel turno di quel giocatore. Furto può essere attivato da qualsiasi danno di questa creatura all’avversario, compresi Sfondamento e i danni al di fuori di un attacco (vedi A-810). I danni inflitti soltanto a una creatura non soddisfano di per sé Furto. Singole carte possono attivare esplicitamente l’abilità in un altro modo.

**Regola**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 406 · Adunata, Uccisione e Veterano

Adunata in attacco dà +1/+1 a una creatura casuale in mano e può verificarsi più volte. Uccisione richiede di distruggere un’altra creatura nel tuo turno. Veterano richiede di sopravvivere al primo attacco e dà il bonus dopo di esso. La morte prima della verifica di sopravvivenza esclude Veterano.

**Regola**　[U13 · Slay](https://en.uesp.net/wiki/Legends:Slay) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U15 · Rally](https://en.uesp.net/wiki/Legends:Rally)

### 407 · Morte nel corso di un effetto

Per Sire Artiglio Notturno, Uccisione si attiva comunque se muore contemporaneamente alla sua vittima. Per Capobranco, quando muore durante il Furto tramite Sfondamento o Signore della Skooma, Cucciolo di Lupo compare comunque. Entrambi i risultati sono registrati per queste carte. Vedi anche A-607.

Un giocatore scrisse nel novembre 2019 che, quando Cicero e la creatura che distrugge muoiono entrambi ed entrambi hanno Uccisione, si attivano entrambe le abilità (E74). Non c’è nessuna registrazione.

**Patch**　[B10 · 1.65](https://legends-decks.com/archives/30437) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 408 · Ferite e cura

I danni subiti e una modifica negativa alla Salute possono dare lo stato Danneggiata. Cura rimuove i danni fino al massimo attuale. Rigenerazione lo fa all’inizio del turno del controllore. Entrambe lasciano la riduzione alle statistiche di una Maledizione.

**Regola**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 409 · Silenziamento

Silenziamento rimuove abilità, oggetti, modifiche alle statistiche, Copertura e Imprigiona. Di per sé non cura i danni normali. Se viene rimosso un bonus positivo alla Salute, vedi B-906. Quando abilità e Silenziamento vengono dati contemporaneamente, prima vengono conferite le abilità, poi viene applicato Silenziamento. Si tratta di una correzione separata della 1.69.

**Regola**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 410 · Durata di Imprigiona

Un normale effetto Imprigiona priva una creatura del suo prossimo attacco. Quando la durata conta, leggi la carta specifica: per esempio, Arresto applica un effetto Imprigiona permanente.

**Regola**　[U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle)

### 411 · Furto e Veterano con una runa distrutta

Secondo i resoconti dei giocatori, il Furto derivante da danni all’avversario si risolve prima della reazione della runa. Per Veterano è descritto il risultato opposto. Precursore del Patto distrugge una runa al suo primo attacco e muore per un Fulmine giocato tramite Profezia. Secondo il resoconto di un partecipante, il giocatore non ottiene la copia aggiuntiva. Per escludere altre ragioni dell’assenza della pescata, servono spazio in mano e un’altra copia nel mazzo. Da questo resoconto non si può dedurre un ordine unico per tutte le abilità When e After. Una registrazione dell’aprile 2021 mostra che l’indicatore di Veterano rimane mentre una Profezia è in sospeso (E136); non mostra se nel mazzo fosse rimasta una copia.

**Osservazione**　[T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ezme8m/) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [X20 · Catalogue](https://tesl-decks.com/en/cards/forerunner-of-the-pact-sX) · [E136 · YouTube](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

### 412 · Danni fatali e un bonus successivo

Nella 2.2.1 è stabilito esplicitamente per Drago Eterno che i danni da combattimento fatali vengono elaborati prima del bonus +5/+5. Se i danni originali sono fatali, questo bonus non salva il Drago. La stessa patch esclude le attivazioni di Uccisione per la distruzione di una carta supporto e per lo scartare carte. Per Santuario della Confraternita e Distillatrice di Blackwood è segnalata una correzione relativa alla morte dell’uccisore, ma l’esito esatto non è reso noto. Nella 2.12.1 è stato corretto un caso distinto: mentre Signore della Skooma del giocatore è in gioco, il Furto di Distillatrice di Blackwood si attiva se muore durante Uccisione.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [U13 · UESP](https://en.uesp.net/wiki/Legends:Slay) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1)

### 413 · La Protezione del giocatore e Ambasciata Thalmor

Per Bufera con Ancano presente, i danni in eccesso rispetto alla Salute di più bersagli possono colpire il giocatore. In un esperimento con la Protezione del giocatore l’autore riferisce che parte dei danni è passata. In un esperimento separato con Ambasciata Thalmor il giocatore non ha subito danni. La carta supporto vieta i danni dalle azioni. Protezione protegge da una sola istanza di danno. Per il numero esatto dei colpi separati servono i valori a ogni passo.

**Osservazione**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [V22 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=220s) · [V24 · YouTube](https://www.youtube.com/watch?v=4suuDm8U6_k&t=106s) · [X22 · Catalogue](https://tesl-decks.com/en/cards/thalmor-embassy-ql)

### 414 · Autodistruzione e Uccisione

Dalla 2.8 una creatura che distrugge se stessa non attiva la propria Uccisione. In una morte reciproca, verifica separatamente l’uccisione dell’altra creatura (A-407). Per Balestra di Mercurio e Spada dell'Inferno la creatura equipaggiata stessa viene presa in considerazione quando si sceglie il bersaglio. Per esempio, un Drago nemico con un tale oggetto non aggira la protezione di Gran Maestra Delphine. Una registrazione del 2025 mostra il guadagno di Dawnfang conteggiato sei volte per creature morte dopo che la creatura equipaggiata era stata sacrificata (E111).

**Patch**　[Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [B10 · Patch archive](https://legends-decks.com/archives/30437) · [E111 · YouTube](https://www.youtube.com/watch?v=QaTMhM5xX-s&t=8645s)

### 415 · Invulnerabilità e bersagli disponibili

Nella 2.6 è stata corretta la selezione di creature e giocatori con immunità ai danni per attacchi ed effetti che infliggono soltanto danni. Nella 2.7 le carte temporaneamente invulnerabili sono state escluse dai bersagli di danni casuali. Dalla 2.11, quando Uccisore di Maghi è l’unica creatura, è vietato giocare Bufera, Tempesta di Fuoco, Brucia e Saccheggia, Esplosione Incendiaria, Fiamme del Traditore e L'Anno Rosso. Verifica separatamente la portata dell’immunità e la presenza di altri bersagli.

Nel maggio 2023 alcuni giocatori notarono di passaggio che un’azione di tempesta non può essere giocata con il tabellone vuoto, mentre un fulmine può essere puntato su se stessi (E441). È una conversazione e non una prova.

Per una carta questo è nelle note della patch: dalla 2.10 “Debilitate can no longer be played while the board is empty.” (E555).

**Patch**　[Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E441 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1108340870295605268)

### 416 · Quando il proprio Ultimo Respiro uccide una creatura tornata

Un Sire Artiglio Notturno 8/8 attacca un Arcimago degli Indoril 6/6. Dopo lo scambio al Sire restano 2 di Salute. Secondo il resoconto, Uccisione fa tornare l’Arcimago dalla parte del Sire. Poi l’Ultimo Respiro dell’Arcimago morto infligge 6 danni alla parte del Sire, compreso l’Arcimago tornato. La sua seconda morte infligge a sua volta 6 danni ai suoi ex alleati nella stessa zona. Se la prima ondata fosse terminata prima dell’evocazione, non avrebbe potuto uccidere l’Arcimago tornato. L’osservazione suggerisce che il primo effetto mantenga la parte a cui era diretto quando il controllo della creatura cambia.

**Osservazione**　[K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx) · [K12 · Catalogue](https://tesl-decks.com/en/cards/indoril-archmage-iR) · [B10 · Patch archive](https://legends-decks.com/archives/30437)

### 417 · Esilio tramite Frangialba

Dal 27 giugno 2019 la creatura equipaggiata con Frangialba esilia, tramite Uccisione, i Non-morti che ha ucciso. Secondo un resoconto del 7 novembre, Spirito Inquietante ha dato +3/+3 anche se è stato esiliato. Quando si controlla il risultato, distingui la morte seguita da esilio dalla morte sostituita da esilio. Questo caso è compatibile con due ordini. Il bonus potrebbe essere stato applicato prima dell’esilio oppure conservato fino a un’esecuzione successiva. Confronta con A-416, dove l’esito distingue l’ordine.

Prima di quella data, il 04.06.2019, alcuni giocatori risposero che l’Uccisione della creatura equipaggiata non si attiva quando Frangialba distrugge un Non-morto: la distruzione è compiuta dall’oggetto (E75). Non c’è nessuna registrazione.

Sull’ordine tra distruzione ed esilio c’è la dichiarazione di un giocatore del 04.04.2023: Frangialba attiva comunque Ultimo Respiro (E145). Essa sostiene la morte seguita dall’esilio. Non c’è nessuna registrazione.

Altri giocatori descrivono lo stesso ordine nel 2019, nel 2021 e nel 2022, e uno di loro nomina un video del 27 giugno 2019 che non è stato aperto (E198). Nel dicembre 2021 un altro giocatore scrisse che l’esilio sostituisce la distruzione e che Ultimo Respiro non si attiva, e più tardi nello stesso giorno ammise di aver torto, dopo che l’altro giocatore aveva parlato di un video (E199). Non c’è nessuna registrazione che sia stata verificata.

Nel giugno e nel luglio 2019 un giocatore mise il link a una registrazione (non aperta) e scrisse che Frangialba non aggira Ultimo Respiro, e un altro riferì che l’Ultimo Respiro del suo Skeletal Dragon si era attivato benché Frangialba lo avesse esiliato (E248). Non c’è nessuna registrazione che sia stata verificata.

**Osservazione**　[K09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dt0hkb/) · [K10 · 2.11 · effective date](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [E145 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/1092854227296079882) · [E198 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [E199 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/923932798132310058) · [E248 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/595816856686821386)

### 501 · Soglie

Le rune standard corrispondono a 25, 20, 15, 10 e 5 di Salute. Quando la Salute scende per la prima volta a una soglia o al di sotto, la runa intatta corrispondente viene distrutta e di norma dà una carta (per l’eccezione Fine delle Carte vedi A-507). Il ripristino della Salute non riporta di per sé una runa.

**Regola**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [D05 · various](https://legends-decks.com/archives/29038)

### 502 · La scelta durante una pescata

Una carta con Profezia ricevuta per la distruzione di una runa può essere giocata subito gratuitamente o tenuta in mano. Una pescata normale della stessa carta non offre questa possibilità. Nella registrazione di una partita, il dorso della carta non dimostra che il giocatore abbia ricevuto una Profezia.

**Regola**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 503 · Prima della risposta dell’avversario

Quando viene distrutta una runa nemica, le tue creature con Forma Ferina cambiano forma. Per Messaggero di Supporto gli sviluppatori hanno stabilito specificamente che +1/+1 viene dato ai Lupi Mannari del giocatore prima che venga giocata qualsiasi Profezia. Nella 1.66 il glossario è stato chiarito; nella 1.66.1 il potenziamento è stato corretto.

**Patch**　[R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 504 · Dopo la risposta dell’avversario

Razziatrice Implacabile e Guaritore di Dawnstar, dopo le modifiche corrispondenti, consentono a una Profezia di intervenire prima del danno o della cura aggiuntivi. Dalla 2.10, se l’avversario ha applicato il Silenziamento tramite una Profezia alla fonte di un tale After, l’abilità non viene eseguita per quella runa.

**Patch**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 505 · Chi ha distrutto la runa

Dalla 2.12 anche la distruzione di una runa a causa del danno di una zona speciale attiva le reazioni applicabili. Verifica la condizione completa. Le frasi “a rune is destroyed” e “a friendly creature destroyed a rune” richiedono prove diverse. Il danno della zona non stabilisce di per sé l’identità di una creatura.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [D05 · various](https://legends-decks.com/archives/29038)

### 506 · Più rune

Un colpo da 26 a 19 supera le soglie 25 e 20. Se entrambe le rune sono intatte, di norma ci sono due motivi per una pescata. Questa è una deduzione aritmetica; per l’eccezione con il mazzo vuoto vedi A-507. L’ordine di due Profezie, di una cura e del danno ripetuto di Anello di Namira non può essere determinato dal numero di rune.

**Deduzione**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227)

### 507 · Mazzo vuoto

Secondo le segnalazioni dei giocatori, un tentativo di pescare una carta da un mazzo vuoto distrugge una runa rimasta. Se al momento del tentativo non ci sono già più rune, il giocatore perde la partita, a meno che non sia protetto dalla sconfitta (A-511). Il solo fatto che l’ultima carta sia stata tolta dal mazzo non significa sconfitta immediata.

**Osservazione**　[F01 · Article](https://legends-decks.com/archives/1310) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/)

### 508 · Mano piena

Di norma dieci carte sono il punto di riferimento per la pescata. Sono descritti casi con undici, quando la decima era una carta doppia o il giocatore ha tenuto una Profezia. Nel fotogramma P09 ci sono 100 carte in mano (vedi A-510). Per Benedizione di Leafwater e Recupero un tentativo di aggiungere carte oltre il limite normale è vietato dall’hotfix di maggio 2.9.1. Vedi A-509. Non estendere una restrizione particolare a ogni effetto.

**Osservazione**　[F01 · Article](https://legends-decks.com/archives/1310) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [F04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/kj8poh/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 509 · Mano piena prima del tentativo di pescata

Se la mano è piena al momento della cura, Benedizione di Leafwater resta nel cimitero e non tenta di tornare. Non c’è una nuova pescata di questa copia che possa causare il danno di Ayrenn. Recupero pesca soltanto tanti oggetti quanti ne possono entrare. La correzione è stata segnalata il 3 maggio 2019; l’archivio la data al 4 maggio. La pubblicazione della 2.10 del 28 maggio ripete il risultato. Nel periodo 3–4 maggio la sola data di un video non basta.

**Patch**　[L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04 · Patch archive](https://legends-decks.com/archives/31218) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 510 · Cento carte in mano

La descrizione a comparsa di Kisel999-OTK mostra 182 carte nel mazzo e 100 in mano. Quindi il client originale poteva mostrare uno stato con più di dieci carte. Per decidere su una carta specifica, stabilisci quale operazione aggiunge carte alla mano. Separatamente, Solo_mag descrive come ha conservato le azioni di Hannibal Traven e ripetuto Assedio di Stros M'Kai tramite Therana. La data del suo fotogramma secondo la didascalia è il 6 dicembre 2019; la pubblicazione è datata 24 aprile 2023. Non si sa come sia stato ottenuto il centinaio. In un’altra registrazione con lo stesso avversario (A-817), Solo_mag ha 79 carte nel mazzo e 10 in mano, e l’azione scelta viene bruciata. Si tratta di stati di gioco diversi. La lettura del contatore non annulla la verifica particolare di A-509.

Nell’ottobre 2021 un giocatore del canale russo vide 16 carte nella mano dell’avversario, e un altro rispose che le carte di Hannibal Traven e dell’Assedio possono essere messe in mano oltre le dieci. A novembre Solo_mag obiettò che le carte cominciano comunque a bruciare intorno alla carta numero 29, o 32 secondo un conteggio successivo (E70). Questo limite approssimativo non è in accordo con le 100 carte indicate sopra; gli screenshot non sono stati aperti e non c’è nessuna registrazione.

Un giocatore di un altro canale nomina gli stessi modi di superare le dieci: una Profezia non giocata, Assedio di Stros M'Kai (giugno 2020) e Hannibal Traven (marzo 2022) (E171); nel 2020 un altro partecipante definì un glitch il modo che passa per Traven. Non c’è nessuna registrazione.

Nel settembre 2021 un giocatore che aveva fatto prove con Hannibal Traven diede un limite diverso: “The true maximum is 37”, dopodiché la carta aggiunta svanisce (E195). Ciò differisce dalle bruciature intorno alla carta numero 29 o 32 citate sopra (E70); nessuno dei due valori è confermato da una registrazione.

**Osservazione**　[P09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17ui4ul/new_stupid_world_record_by_otk_clan/) · [P07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12xvnov/not_a_bug_but_a_feature/) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [E195 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/888872469115576350) · [E171 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/957366134187917363)

### 511 · Vivec e il mazzo vuoto

Vivec protegge con Salute non positiva e durante una pescata senza carte e senza rune. In una registrazione di giugno 2019 il giocatore ha 0 di Salute, il mazzo è vuoto, il client mostra “Hai finito le carte del tuo mazzo” (sullo schermo: «Ваша колода пуста»), la Salute resta a 0 e il giocatore continua a giocare carte. In una registrazione di luglio 2019 senza Vivec, la Salute con un mazzo vuoto va 10 → 5 → 0, dopodiché il giocatore perde la partita. Sentinella dell'Impeto non lo impedisce. Il wiki di riferimento UESP descrive lo stesso: senza rune, la Salute viene ridotta a 0. La discrepanza con la discussione del 2023 può essere spiegata da una Salute iniziale diversa; questo non è verificato. Vivec non impedisce la vittoria diretta dell’avversario tramite Unisci le Casate. Vedi 104.3b, 104.4 e 701.

Un giocatore che faceva prove nell’aprile 2018 scrisse che sotto Vivec con Salute negativa la sua runa restava intatta mentre il mazzo era vuoto, e che poteva essere distrutta di nuovo una volta tornata positiva la sua Salute, essendo soltanto fuori portata fino a 5 o più di Salute (E274). Alcuni screenshot, non una registrazione, mostrano una runa ancora accesa a −209, e a −944 con Fine delle Carte; non mostrano che cosa l’abbia spezzata in seguito.

Controllo incrociato · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**Osservazione**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [X12 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/151e1g7/) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H23 · Runes](https://en.uesp.net/wiki/Legends:Runes) · [E274 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/440260550220447744)

### 512 · Otto carte e due pescate

Ci sono otto carte in mano. La prima carta pescata è una carta doppia, la seconda una normale. Se l’effetto prende entrambe le carte prima della divisione, il risultato è dieci carte, poi undici. Se la prima si divide in tempo, la mano è già piena prima della seconda pescata. Entrambi gli esiti sono indicati nella risposta di un giocatore, ma senza i nomi delle fonti. Per una carta specifica l’ordine per ora è aperto.

**Aperto**　[Y26 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dmdvkx/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y35 · Developer diary](https://bethesda.net/en-AU/news/dev-diary-double-cards-and-the-art-of-lane-conditions) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/)

### 513 · Dove va il potenziamento in caso di eccesso

Se, a causa della mano piena, viene distrutta una creatura che un’Anima Lacerata di secondo o terzo livello ha tentato di far tornare, il potenziamento non passa alla creatura più a destra in mano. Questo è stato corretto nella 2.7. Confronta con Benedizione di Leafwater (A-509), per la quale il controllo della capienza può fermare il tentativo di ritorno stesso.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/)

### 601 · Che cosa indica il testo

Leggi prima la condizione per intero. Nel client originale, gli sviluppatori hanno indicato esplicitamente il momento After per diverse carte. When di per sé non garantisce la risoluzione prima dell’effetto principale (A-602). Distingui il momento dell’evento, l’ordine degli effetti e i requisiti sulla fonte (A-609, B-610). Una sola parola non stabilisce un ordine generale tra due carte qualsiasi. Un evento può avere condizioni aggiuntive, per esempio la sopravvivenza o la fonte del danno.

**Deduzione**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran)

### 602 · Testo e comportamento possono divergere

Nella 1.63 il testo di tre reazioni alle azioni è stato chiarito senza cambiarne il funzionamento. Le prime formulazioni inglesi sono ricostruite in A-620. Nella 2.4, al contrario, per Cantore di Akatosh e Locandiera Delphine gli sviluppatori hanno corretto il momento stesso perché corrispondesse al testo. Per un video vecchio, verifica la data di entrambe le modifiche.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 603 · Chi ha visto la giocata

Se un giocatore prende Saggio di Artaeum o Fattucchiera di Lillandril con un’azione, la nuova carta del giocatore non reagisce all’azione stessa che la ruba. Il solo controllo di a chi appartiene la carta nel momento in cui l’azione termina non basta a prevedere questo risultato.

**Patch**　[A05 · 2.7](https://legends-decks.com/archives/30865) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 604 · Quali dati vengono ricordati

Secondo la patch 2.10, Cantore di Akatosh registra il costo dell’azione quando viene giocata. Per uno sconto dinamico esiste una segnalazione successiva contestata (B-815). Confronta con la scomparsa del sovrapprezzo in A-818. Lo spazio disponibile per l’evocazione tiene conto del risultato dell’azione. Se entrambe le zone erano piene, l’azione ha liberato un posto e il Cantore è rimasto in gioco, il fatto che all’inizio le zone fossero piene non impedisce l’evocazione.

**Patch**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 605 · Azioni annidate

Tradimento ti consente di sacrificare una creatura per giocare di nuovo l’azione. L’annuncio di Bethesda consente una sola ripetizione di questo tipo. Non avvia una serie infinita di nuove offerte di Tradimento. Per il calcolo relativo all’Artigiana vedi B-926. Per le abilità che osservano le giocate, ogni giocata conta separatamente. Con un sacrificio, distingui la reazione alla prima giocata dalla possibilità di notare la seconda (B-612). L’ordine esatto in cui Hannibal ricorda un Assedio annidato resta aperto.

**Regola**　[D06 · various](https://legends-decks.com/archives/29299) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/) · [BT01 · Official](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Official](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now)

### 606 · Priorità all’interno di un evento

La condizione di un’abilità e l’ordine in cui viene eseguita sono questioni diverse. Nella 2.4 è stata corretta la priorità di distruzione sovrastimata per Alduin e Mantikora. Nella 2.12 l’ordine di tre abilità di Specialità è stato modificato esplicitamente. Questo basta per confronti tra carte specifiche. In queste fonti non è pubblicata una scala numerica delle priorità.

**Patch**　[B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 607 · Se l’abilità persiste

Non annullare automaticamente un effetto se la carta ha lasciato il gioco. Dalla 2.3 gli sviluppatori supportano separatamente un’Evocazione con bersaglio quando la fonte lascia il gioco prima che l’abilità si risolva. Capobranco ha un proprio caso di effetto che sopravvive. Per un’abilità After che reagisce a una runa, dopo il Silenziamento il risultato è opposto. Sono eventi diversi e modi diversi di perdere un’abilità.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 608 · Come prendere una decisione

Annota la versione, lo stato iniziale, l’azione, chi l’ha eseguita e che cosa è cambiato. Indica separatamente i dati noti quando la carta viene giocata e le condizioni che devono essere verificate più tardi. Ordina soltanto le coppie di effetti per le quali esiste una base. Se due ordini ammissibili danno esiti diversi, lascia aperta la questione.

**Deduzione**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 609 · Come distinguere il momento dalla priorità

In un’analisi, chiediti se l’avversario ha avuto l’opportunità di intervenire. Poi scopri quali effetti possono essere eseguiti e in quale ordine. Infine, verifica le condizioni della carta specifica quando la fonte lascia il gioco. Sono domande per l’analisi, non una descrizione del codice. Nella 2.4 gli sviluppatori hanno allineato separatamente il Cantore e Delphine al momento After e hanno abbassato la priorità di distruzione sovrastimata. Pertanto il significato di After non può essere limitato alle due carte legate alle rune. Nella 2.10 il Silenziamento da una Profezia è indicato esplicitamente per le rune. Da ciò non segue una regola universale di annullamento in caso di morte.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC02 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455594640244867215) · [DC03 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

### 613 · Che cosa resta del Drago Puntaguzza originale?

Nella 2.7 è stata corretta una situazione in cui l’aura del vecchio Drago Puntaguzza, dopo Rinascita Oscura, continuava a influire sull’Evocazione di quello nuovo. Nella stessa patch i precedenti oggetti di Maestro delle Armi sono già disponibili per la sua nuova Evocazione. Ne segue che proprietà diverse di una stessa posizione vengono controllate in modo indipendente. Per il caso del Cantore questo dà motivo di distinguere l’originale dalla copia, ma questa patch non stabilisce se un After già attivato persista.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 614 · Legame scelto, progresso e un’Evocazione in sospeso

Nella 2.12 il furto di Zumog Phoom ha smesso di spezzare il legame con la creatura scelta. Dalla 2.4 l’uscita della fonte azzera Caccia al Tesoro. Per un’Evocazione con bersaglio, il funzionamento dopo l’uscita della fonte è previsto separatamente dalla 2.3. Nella 2.4 è stato corretto un caso in cui due copie di Portatore di Incubi si attivavano nello stesso momento: la seconda veniva trasformata prima che la sua Evocazione fosse usata, lasciando un effetto visivo senza risultato. La patch non contiene la sequenza completa dopo la correzione.

**Patch**　[Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y31 · Catalogue](https://tesl-decks.com/en/cards/bringer-of-nightmares-ct)

### 616 · Attivare un’Evocazione senza giocare di nuovo la carta

Rivolta di Ulfric attiva l’Evocazione di ciascuna delle tue creature. La patch 2.8 menziona esplicitamente l’attivazione congiunta di Thadon e Syl. Per Re dei Re Emeric nella 2.11 il numero di Protezioni prima dell’attivazione ripetuta influisce sul nuovo danno. Questa è una questione diversa dalla conservazione dei dati tra l’inizio e il completamento di una singola Evocazione. Nella registrazione analizzata in A-817, l’autore ha confermato Rivolta, e dopo la ricerca di un’azione compare sullo schermo una richiesta di Tradimento per Rivolta stessa. L’inizio della giocata è rimasto fuori dall’inquadratura.

**Deduzione**　[Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z16 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Z17 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP)

### 620 · Quattro condizioni identiche prima della 1.63

cards.json riporta una data dei dati del 28 febbraio 2017. La pubblicazione del 24 marzo precede la 1.63. Artigiana della Torre di Cristallo, Saggio di Artaeum, Fattucchiera di Lillandril e Paladino di Auridon hanno When you play an action. Nella modifica del 5 aprile le prime tre carte hanno ricevuto After senza un cambiamento delle meccaniche. Nella tabella successiva Paladino mantiene When. Per l’Artigiana è noto il risultato con una Bufera letale. Per il Saggio e la Fattucchiera il solo cambiamento del testo non basta a decidere se l’effetto esterno avverrà in caso di morte. Per le marche temporali delle vecchie registrazioni vedi B-921.

**Deduzione**　[J01 · Catalogue](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J02 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3AListe_aller_Karten_%28englisch%29) · [J03 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [A08 · Patch archive](https://legends-decks.com/archives/29695)

### 621 · Che cosa escludono le due correzioni del Negozio

Nella 1.62 un Negozio del Lestofante ridotto a un costo di zero ha smesso di attivarsi per la propria giocata. Dalla 1.65.1 una Benedizione di Leafwater gratuita non fa tornare sé stessa per la cura del Negozio che proprio questa carta ha causato. Un’altra copia nel cimitero può tornare. In un messaggio del 23 agosto 2019 un giocatore spiega perché è necessaria la seconda carta. Questi fatti limitano il risultato. Non permettono di determinare se la prima Benedizione fosse arrivata nel cimitero al momento della cura. Verifica separatamente se la mano è piena, secondo A-509.

**Patch**　[J04 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 701 · La propria Evocazione e un effetto esterno

Per Drago Caduto si applica prima la Protezione di Stratega della Guardia del Leone, poi la sua Evocazione. Per Alleato Stoico, la verifica di Artigiana dell'Impero Orientale tiene conto della Salute dopo il potenziamento dell’Evocazione propria di Alleato Stoico. La patch non dice se in questo modo sia cambiato l’ordine nel tempo. La regola generale “il proprio effetto viene sempre per primo” è già confutata dall’esempio di Drago Caduto. Se l’ordine per Alleato Stoico è effettivamente cambiato, la coppia confuta anche la regola opposta “l’effetto esterno viene sempre per primo”. Vedi 605.2, 605.2b e B-937.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 702 · Altre verifiche all’evocazione

Hrothgar Alto viene elaborato dopo gli effetti di Drago Meccanico e Thane della Spaccatura. Fabbricante Shalk, Fabbricante Nix-Hound e Fabbricante Kagouti tengono conto di una carta neutrale creata quando vengono evocati. Questo fa sì che l’interazione con Nave Corsara dipenda dal momento della verifica.

**Patch**　[S05 · 2.7](https://legends-decks.com/archives/30865) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [S02 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 703 · Evocazione simultanea

Se più carte vengono evocate simultaneamente, una di esse conta come l’ultima evocata per Drago Fiammalancia. La patch non dice come determinarla in base alle coordinate, al momento del posizionamento o all’ordine nel mazzo. Per la distruzione completa di zone piene, il numero di evocazioni di Accampamento d'Attacco è stato corretto separatamente.

**Patch**　[U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 704 · Caccia al Tesoro

La creatura controlla le pescate nel tuo turno. La lista può essere completata nell’arco di più turni. La ricompensa viene data una sola volta. Se la prima di due carte di una stessa pescata ha completato la lista, la ricompensa attende la seconda carta. L’evento del soddisfacimento della condizione precede la ricompensa stessa. Per l’azzeramento del progresso quando la fonte lascia il gioco, vedi A-614.

**Regola**　[D06 · various](https://legends-decks.com/archives/29299) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 705 · Urlo, Potenziamento ed Esaltazione

Un Urlo è un’azione. Giocarlo aumenta il livello delle altre copie, fino al terzo. Ogni singola istanza di danno all’avversario aumenta l’effetto di Potenziamento corrispondente per questo turno. Esaltazione offre la possibilità di pagare un extra al momento della giocata per ottenere un effetto aggiuntivo.

**Regola**　[U23 · Shouts](https://en.uesp.net/wiki/Legends:Shouts) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U17 · Empower](https://en.uesp.net/wiki/Legends:Empower) · [U22 · Exalt](https://en.uesp.net/wiki/Legends:Exalt)

### 706 · Crescita, Calo e Complotto

Nel ciclo normale Crescita è attiva in un turno dispari, Calo in un turno pari. Per Complotto, un’altra carta deve essere stata giocata in precedenza nello stesso turno. La sola comparsa di una creatura per un effetto non dimostra che sia stata giocata una nuova carta.

**Regola**　[U21 · Wax and Wane](https://en.uesp.net/wiki/Legends:Wax_and_Wane) · [D06 · various](https://legends-decks.com/archives/29299) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 707 · Oggetti e Mobilita

Un oggetto giocato dà alla creatura equipaggiata le statistiche e le abilità che fornisce. Mobilita ti consente di giocare un oggetto in una zona vuota, evocare una Recluta 1/1 ed equipaggiarla. In questo caso viene giocata una carta di tipo Oggetto, a differenza dell’equipaggiamento da parte di un supporto già in gioco.

**Regola**　[D06 · various](https://legends-decks.com/archives/29299) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 708 · Posto libero per un’evocazione automatica

Per Studioso dell'Evocazione, la patch 2.2.1 consente direttamente ad Atronach del Gelo di comparire nella zona adiacente se la propria zona è piena. Per Boschetto degli Hist con due zone piene, è stato corretto il sacrificio inutile all’inizio del turno. Non cercare di ricavare da queste due correzioni un modo universale di scegliere la zona.

Per il vecchio client (di Dire Wolf), nel 2016 (beta) e nel 2017, alcuni giocatori scrissero che gli effetti che evocano in ogni zona perdono la copia destinata a una zona piena invece di spostarla (E365). Nessuna registrazione.

Le dichiarazioni di due giocatori toccano questo punto. Il 30.09.2018, prima della patch, uno riferì che Studioso dell'Evocazione non evocava più nell’altra zona. Nel maggio 2019 un altro scrisse che ogni effetto di evocazione usa l’altra zona quando la propria è piena e non evoca nulla quando lo sono entrambe (E71). Non ci sono registrazioni.

Sempre del 2018: una riga di patch incollata da un giocatore nel maggio 2018 manda la creatura di Genius Pathmage nell’altra zona quando la propria è piena (E267), e al lancio del client 2.0 alcuni giocatori scrissero che azioni come Conscription mandavano nel cimitero le creature senza posto (E287), un bug che le note della patch 2.1, incollate il 29.09.2018 (messaggio 495585220398022668), dicono corretto per la Conscription di Tullius. La prima riguarda una sola carta, la seconda un bug del lancio.

I racconti dei giocatori nominano anche Adoring Fan: Solo_mag descrisse un turno senza fine quando i fan tornano insieme ad altre carte. La sua registrazione mostra che il turno non avanza da circa 2:28, mentre le creature continuano a svanire e ricomparire per diversi minuti; una sua seconda registrazione non mostra alcun difetto, e la causa non è stabilita (E419). Nel gennaio 2025 ricordò che, quando dovevano comparire 9 carte insieme, il gioco ripeteva lo stesso turno (E420); di questo non c’è registrazione. Nel febbraio 2024 lui e un altro giocatore notarono che anche il ritorno di una creatura nascosta da Alfiq Illusionist richiede un posto libero e che l’Illusionist non può nascondere se stesso; una registrazione fatta allora mostra la richiesta che ricompare per un Illusionist fatto tornare o copiato e non verifica questi due punti (E436).

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E267 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/441602234841694208) · [E287 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/495085796085334017) · [E365 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/312809538799665164) · [E419 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1025361059445489746) · [E420 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1334435162758578228) · [E436 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1211243700957483018)

### 709 · Fante Maniaco fuori dal gioco

Secondo la 2.7, ottenere un’abilità che Fante Maniaco ha già non gli dà un altro +1/+1. Una nuova abilità può dare il potenziamento fuori dal gioco. Nella 2.7 è segnalato separatamente un problema noto con Eco di Akatosh quando si pesca una carta doppia. Nella 2.8 è stata corretta l’assegnazione di +1/+1 quando un’abilità viene conferita durante una pescata. Per un video con questa combinazione, è rilevante la data limite del 21 marzo 2019.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

### 710 · Invasione dopo le correzioni dell’autunno

Se non c’è un Cancello dell'Oblivion, viene evocato un cancello nella zona destra. Nella descrizione tarda, Invasione migliora un solo cancello del livello più alto. I giocatori hanno discusso la correzione di questo comportamento il 21 novembre 2019. Separatamente, il 31 ottobre, è descritto il ritorno al livello 1 quando lascia il gioco e quando viene copiato. Il costo normale del cancello è diventato 3. Le segnalazioni di ottobre precedenti la correzione registrano il mantenimento del livello in mano. Per cancelli dello stesso livello il post ufficiale del 21 novembre 2019 indica l’ordine: “If you have multiple Oblivion Gates at the same level, Invading will upgrade the gate in the right-most lane. If you have multiple gates in the same lane, Invading will upgrade the left-most gate.” Non è stata trovata alcuna registrazione di questa scelta.

Una registrazione dell’agosto 2020 mostra il testo di un cancello di livello 4, “Immune to Silence. Permanently Shackled.”, e il suggerimento sui livelli: +1/+1 per i Daedra evocati e +0/+2 per livello al cancello dal livello 2, la riduzione di 1 dal livello 3, abilità dal livello 4 (E530). Le dichiarazioni dei giocatori aggiungono quanto segue; nessuna ha una registrazione propria. Un cancello non può essere Silenziato (ottobre 2019, febbraio 2020; E142). Un cancello preso tramite Arresto mantenne il suo livello alto per il nuovo controllore (ottobre 2020; E143; lo screenshot mostra un cancello 0/13 danneggiato dalla sua parte, non la cattura). Nell’ottobre–novembre 2019 i livelli furono riferiti così: uno 0/4 che dà ai Daedra tuoi +0/+1; ogni miglioramento aggiunge 2 di Salute; +1/+1 al livello 2; anche una riduzione di costo di 1 al livello 3; abilità casuali dal livello 4; e le riduzioni di più cancelli si sommano (E144).

Uno sviluppatore di Sparkypants, [participant 23], dichiarò il 6 ottobre 2019 che una copia di un cancello mantiene il livello attuale, “Copying a lvl 2 0/6 with doppel makes a second lvl 2 0/6.” (si ritiene che la carta sia Sosia Malvagio), e che un cancello non viene dal gruppo casuale: “Can you pull a gate from the rng pool? If that's what you are asking, nope.” (E160). La dichiarazione è precedente alla descrizione del 31 ottobre riportata sopra, secondo la quale un cancello torna al livello 1 quando viene copiato; non è quindi una prova di come funziona la copia dopo quel cambiamento. Non c’è nessuna registrazione.

Ulteriori resoconti di giocatori, nessuno con registrazione. Prima della correzione del 21 novembre 2019, una sola Invasione migliorava tutti i Cancelli dell'Oblivion sul tabellone (ottobre e novembre 2019; ricordato nel 2021; E205). Unexpected Arrival dà una carta in base al livello del Cancello dell'Oblivion; un giocatore vide che al livello 20 la carta non andava oltre il costo 12, che egli ritenne fosse Iron Atronach (ottobre 2019; E206; il suo screenshot mostra il testo di costo 12, Iron Atronach e un cancello 0/42). Un Cancello dell'Oblivion di alto livello rubato tramite Miraak continuava a dare abilità alle creature Atronach evocate (dicembre 2019; E207), in linea con E143. Un Cancello dell'Oblivion rimescolato in un mazzo da Una Nuova Era non ha livello (novembre 2023; E208). Con la zona destra piena il Cancello dell'Oblivion arriva in quella sinistra (ottobre 2019; E209).

L’articolo degli sviluppatori del 27 settembre 2019, prima dell’uscita di Jaws of Oblivion, afferma: “When you Invade, if you don’t have an Oblivion Gate, you summon one in the right lane.” Ogni ulteriore Invasione migliora il cancello di due di Salute e di un’abilità: il livello 1 dà a un Daedra evocato +0/+1, il livello 2 +1/+1, il livello 3 anche un costo inferiore di 1, il livello 4 anche un’abilità casuale, il livello 5 due abilità casuali, e dopo il livello 5 il cancello continua a ricevere due di Salute e un’altra abilità. Un cancello non può attaccare (E396). Questa è la fonte ufficiale per i livelli riferiti sopra; i cambiamenti del 31 ottobre e del 21 novembre 2019 sono successivi all’articolo.

Nel 2022 alcuni giocatori ricordarono che prima delle correzioni un cancello manteneva il suo livello quando tornava in mano, che i cancelli si sommavano e costavano 0 (E439). Sono ricordi di anni dopo, in parte per sentito dire; sul livello concordano con E205.

**Osservazione**　[Y18 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/di5tti/) · [Y19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dpojow/) · [Y20 · Catalogue](https://legends-decks.com/archives/29281) · [Y21 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzlt7p/) · [Y22 · Catalogue](https://legends-decks.com/archives/29067) · [E56 · Discord](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539) · [E142 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/632101306848509973) · [E143 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/761692849242243142) · [E144 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/646641965479493643) · [E160 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/630210495604850698) · [E205 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631280347514011658) · [E206 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/634591697665261568) · [E207 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/657325313809842188) · [E208 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1178672390016880651) · [E209 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631183145168797716) · [E396 · 2019](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [E439 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1045996469867511848) · [E530 · Discord](https://clips.twitch.tv/KathishBlazingChowderSoBayed)

### 801 · Perché l’Artigiana non si salva?

Hai un’Artigiana della Torre di Cristallo 3/3 senza Protezione. Giochi Bufera. I 3 danni uccidono l’Artigiana prima che ottenga +1/+1. Questo esito è indicato direttamente nella descrizione della 1.63. La vecchia formulazione con When nella schermata di per sé non lo cambia.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443)

### 802 · Chi potenzierà il Cavaliere?

Hai Ruffiana delle Gilde Unite e Cavaliere delle Gilde Unite. L’avversario ha una normale creatura 2/2. La condizione di Specialità è soddisfatta. Accetti lo scambio. Se nient’altro interviene, la creatura ricevuta è già tua al momento del +1/+1 e diventa 3/3. La patch conferma l’ordine, mentre il 3/3 è una deduzione dai testi.

**Deduzione**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 803 · Perché il Cantore cerca un dieci?

Assedio di Stros M'Kai viene giocato a un costo di 10 e porta Capolavoro di Seth. Il mazzo contiene una creatura adatta con costo 10 e un posto è libero. Il Cantore usa 10. La segnalazione di maggio riguardo a Bramman il Rosso con costo 9 descrive un bug precedente alla 2.10. Non confuta la regola successiva.

**Deduzione**　[A06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bl6pvg/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 804 · Quanto passerà attraverso il difensore?

L’Attacco dell’attaccante è 5, e ha Tocco Letale e Sfondamento. Al bersaglio restano 3 di Salute. Senza Protezione l’avversario subirà 2, non 4. Con la Protezione sul bersaglio l’avversario subirà 0. Nel primo caso il Furto dell’attaccante può attivarsi. Nel secondo non c’è danno in eccesso trasferito.

**Deduzione**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [D06 · various](https://legends-decks.com/archives/29299)

### 805 · Come distinguere una Maledizione dal danno?

La creatura è 4/4. Dopo una Maledizione di −1/−1 e un normale danno è 3/2. La Cura dà 3/3. Se poi viene applicato il Silenziamento, la Maledizione scompare e le statistiche diventano 4/4. Entrambi i numeri sono rilevanti per la verifica.

**Deduzione**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal)

### 806 · Che cosa annulla la reazione della runa?

Un attacco che porta la Salute da 26 a 25 distrugge una runa. C’è Razziatrice Implacabile. Con un Silenziamento riuscito da una Profezia e nessun altro effetto, l’avversario resterà a 25. Senza risposta, la Razziatrice infliggerà un altro danno, fino a 24. Questa è una deduzione dalle correzioni; non esiste una registrazione separata di questa partita.

**Deduzione**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 807 · Che cosa resta dopo una morte reciproca?

Capobranco infligge danno in eccesso tramite Sfondamento e muore per il danno inflitto in risposta. Se Furto si è attivato e c’è un posto, compare Cucciolo di Lupo. Nella patch 2.13 questa situazione è nominata direttamente. Per Veterano il risultato sarebbe diverso, perché lì la sopravvivenza fa parte della condizione.

**Patch**　[B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 808 · Specialità da Nave Corsara?

Il supporto è in gioco dal turno precedente. In questo turno il giocatore ha giocato soltanto una creatura, che ha ricevuto un oggetto dal supporto. Questo non soddisfa la condizione di Specialità. Se invece il giocatore gioca personalmente un oggetto con Mobilita, la condizione è soddisfatta.

**Deduzione**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [D06 · various](https://legends-decks.com/archives/29299)

### 809 · Ayrenn e due copie di Benedizione di Leafwater

Ci sono dieci carte in mano, compresa Ayrenn, Regina del Regno. Le uniche azioni nel tuo cimitero sono due copie di Benedizione di Leafwater. Giochi Ayrenn, e in mano ci sono nove carte. L’Evocazione prende una copia, e la mano è di nuovo piena. Se nulla lo impedisce, Ayrenn infligge 1 danno e cura tramite Prosciugamento. La seconda copia resta nel cimitero secondo A-509. Il totale senza altre reazioni è di un solo danno. Per confronto, parti da nove carte. Dopo l’Evocazione ce ne sono nove in mano, la seconda copia ci sta e dà un’altra attivazione. Due danni in totale. Questo è un calcolo dalle regole, senza che le Benedizioni stesse vengano giocate. Si assume che le rune e altri effetti non cambino la posizione.



Alcuni giocatori su Discord descrissero il ciclo il 26 aprile e il 2 maggio 2019: ignorava le rune e continuava dopo lo scadere del timer del turno, anche se due sostenevano che in quel momento un effetto si ferma, uno dei quali senza esserne sicuro, e un altro rispose che al momento non succede (E250). Lì è controverso se l’altro giocatore potesse concedere: uno disse di no, altri che abbandonare o arrendersi resta possibile. Nella stessa conversazione il ciclo fu definito non voluto e sul punto di ricevere un hotfix, e un hotfix di Benedizione di Leafwater fu annunciato il 03.05.2019; che cosa abbia cambiato non si vede (E250). La regola 104.1a non è modificata. Non c’è nessuna registrazione.

**Deduzione**　[L10 · Catalogue](https://legends-decks.com/archives/29307) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [E250 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/571405038162018328)

### 810 · Furto senza un attacco

Una creatura con Furto infligge essa stessa 1 danno all’avversario con una propria abilità, al di fuori di un attacco. Secondo la descrizione a comparsa del client nel secondo fotogramma di P11, questo basta per la condizione di Furto. Se lo stesso danno fosse inflitto da un’azione separata del giocatore, la creatura non avrebbe un proprio evento di danno. Per distinguere questi casi in una registrazione, verifica la fonte del danno e il cambiamento dovuto a Furto. Il fotogramma contiene la descrizione a comparsa; non mostra la partita stessa.

**Deduzione**　[P11 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1idozo7/thats_it/)

### 812 · Una Profezia può scegliere l’attaccante?

Folletto Ardente distrugge una runa con il danno aggiuntivo del suo attacco. L’avversario riceve una Profezia con bersaglio. Dopo la correzione della 2.4, la fase attuale dell’attacco di per sé non impedisce di scegliere Folletto Ardente, se è un bersaglio legale. Decidi separatamente che cosa accade al colpo principale se l’attaccante è stato rimosso. La patch risponde soltanto alla domanda se il bersaglio sia disponibile.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [DC17 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467133569871773778)

### 813 · Frusta Infuocata e Maestro Rinnegato

Supponi che Frusta Infuocata infligga 2 danni e curi 2. Il bersaglio ha 5 di Salute, non c’è Protezione, e Maestro Rinnegato resta in gioco. Dopo la prima istanza il bersaglio ha 3 di Salute. Secondo la descrizione del giocatore, Maestro Rinnegato ne infligge altri 2, e al bersaglio resta 1. La cura è di 2, una sola volta. L’esempio separa il danno aggiuntivo da una giocata ripetuta dell’intera azione. Per le condizioni per verificare l’uscita di Maestro Rinnegato dal gioco nel client originale, vedi B-910.

**Deduzione**　[DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [X21 · Catalogue](https://tesl-decks.com/en/cards/dragonfire-wizard-yR)

### 814 · Due oggetti e una sola animazione

Una creatura ha due copie di Forchetta dell'Orripilazione. Esegue Uccisione. Con abbastanza spazio in mano e sei carte disponibili, due abilità da tre ciascuna danno sei carte. Il conduttore dell’esperimento riporta esattamente questo risultato, anche se ha notato soltanto un’animazione caratteristica. È più affidabile contare le attivazioni in base al numero di carte prima e dopo.

**Osservazione**　[V23 · YouTube](https://www.youtube.com/watch?v=gFXVJt0QYTU&t=317s) · [X18 · Catalogue](https://legends-decks.com/archives/29095)

### 816 · Maledizione e rimozione di un potenziamento positivo

Dopo una Maledizione, un 3/3 resta un 2/2 con il massimo abbassato. Secondo la segnalazione di un giocatore, Espugna può dare una carta, anche se la cura non restituisce il terzo punto. Il Silenziamento rimuove la Maledizione e restituisce 3/3. In un’altra segnalazione, Mammut Giovane dopo 2 danni, un potenziamento +2/+2 e Silenziamento finisce a 4/4. Per un potenziamento puramente positivo come questo, un limite della Salute attuale al massimo di base è coerente con l’osservazione. Non estendere questo modello agli effetti misti.

**Osservazione**　[Y27 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d6j8gp/) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [Y28 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzpda7/) · [U09 · UESP](https://en.uesp.net/wiki/Legends:Heal)

### 817 · Sole-di-Ombra e Guida dei Rinnegati

All’inizio di V25 Sole-di-Ombra è già in mano. A 00:10–00:16 il giocatore spiega di averlo riportato in mano con l’Uomo del Reach a un costo di due magicka. Il puntatore dalla carta in mano è diretto verso una Guida dei Rinnegati 5/5. A 00:16–00:17 compaiono delle catene su Guida dei Rinnegati e si apre una lista di azioni. A 00:35,7 il giocatore sceglie Diniego dello Stregone. La carta viene bruciata con la mano piena (00:38–00:39). Poi il client offre di copiare Rivolta di Ulfric tramite Tradimento. Quindi, dopo che la fonte ha lasciato il gioco, il giocatore prende ancora una decisione che influisce sul risultato. Questa è una prova forte che un’Evocazione con bersaglio continua, secondo la 2.3. I limiti della deduzione sono in B-915.

**Osservazione**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP) · [Z02 · Catalogue](https://tesl-decks.com/en/cards/forsworn-guide-gF) · [Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 818 · Nuota-di-Notte e il sovrapprezzo che scompare

Secondo la 2.9, Nuota-di-Notte non ottiene il potenziamento quando una carta originariamente gratuita e diventata più costosa fa essa stessa tornare in mano la fonte del sovrapprezzo. Un esempio dai testi delle carte, senza altri modificatori, è Testa a Testa, con costo 0 + 2, giocata sul tuo Cultista della Mano Avvizzita. Dopo il ritorno il sovrapprezzo scompare, e per questa giocata non spetta alcun +1/+1. I nomi della coppia sono ricostruiti. Sia una verifica della condizione al momento della giocata sia una verifica tardiva del costo memorizzato spiegano il risultato. La patch esclude un ricalcolo basato soltanto sul tavolo finale. Nuota-di-Notte resta in gioco.

**Deduzione**　[Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [Z12 · Catalogue](https://tesl-decks.com/en/cards/withered-hand-cultist-rW) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1001 · Da dove proviene la carta

Per ogni effetto, stabilisci da dove prende la carta. Il Cantore cerca una creatura nel mazzo, Evocatrice di High Rock crea una carta in mano, e Insegnante dell'Evocazione reagisce a un’evocazione già avvenuta. Evocatrice Alfiq controlla il tipo della carta consumata e sceglie tra due risultati prestabiliti. Per dimostrare l’inclusione in un insieme casuale, occorre vedere un risultato prodotto esattamente dall’effetto in esame.

**Deduzione**　[X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [Y12 · Catalogue](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1002 · Chi è riconosciuto come un Atronach

A giugno 2017 Bethesda ha descritto il raddoppio dell’Atronach della Lava, dell’Atronach della Tempesta da Spaccatura Oscura e dell’Atronach della Carne con l’aiuto di Insegnante dell'Evocazione. Nel luglio 2024 Solo_mag ha scritto che Orb of Vaermina prende le carte dalla lista originale del mazzo e non dal mazzo rimanente (E435). Nella 2.8 Golem delle Mosche Spazzine ha ricevuto il tipo Atronach, e le carte Atronach hanno cominciato a mostrare questo tipo. Un giocatore ha poi descritto il raddoppio del Golem. Nella 2.14 è stata corretta l’evidenziazione di tutti gli Atronach per Consuma di Evocatrice Alfiq. Quando consuma un Atronach, Evocatrice Alfiq evoca l’Atronach della Tempesta invece dell’Atronach della Fiamma. L’evidenziazione mostra ciò che è adatto alla scelta. Da essa non segue che il Golem possa uscire da Evocatrice di High Rock.

**Regola**　[Y01 · Original](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cec9sa/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1004 · Che cosa ti dice un Involtino Dolce

Quando il Cantore non trova una creatura adatta nel mazzo, può comparire un Involtino Dolce speciale. Ha costo 1 e statistiche 0/1. Lo zero indica l’Attacco. Il costo della ricerca non può essere ricostruito da questa carta (B-815). Con Wabbajack la situazione è diversa. Nella 2.6 gli sviluppatori hanno aggiunto direttamente Involtino Dolce alla lista dei possibili risultati della trasformazione. In una registrazione, stabilisci prima quale effetto esattamente si è attivato.

**Deduzione**　[Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1005 · Quando compare Gigante Antico

La patch 2.14 descrive due casi. Se non c’è una creatura neutrale adatta per Collezionista di Ingranaggi, questa carta evoca Gigante Antico, tenendo conto del numero di attivazioni di Furto. Nella zona Follia, una creatura con costo 12 si trasforma in un Gigante Antico con costo 13 dopo Furto. Il costo può anche crescere ancora. Questi esempi non stabiliscono un limite generale di costo per altri effetti.

**Patch**　[Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 622 · Tre spiegazioni di When e After

Si confrontano tre modelli. Il primo è tratto dal documento originale di Solo (il file When and After TESL.docx nella cartella di origine del pacchetto 0.16; non fa parte del registro delle fonti): When si risolve immediatamente dopo l’evento che l’ha causato, After si risolve dopo che l’evento e tutte le abilità When da esso causate, compresa Profezia, si sono concluse, e solo se la fonte è ancora in gioco. Il secondo: le parole non hanno alcun significato, l’ordine è stabilito separatamente per ogni carta. Il terzo: la parola riflette un indicatore di tempistica che gli sviluppatori hanno assegnato all’abilità. Il significato dell’indicatore è confermato per singole famiglie di eventi, e il testo e l’indicatore possono differire.

Il primo modello predice correttamente la famiglia delle rune. Secondo la dichiarazione degli sviluppatori, Messaggero di Supporto si risolve prima della Profezia, la Razziatrice e il Guaritore dopo. Questo viene esteso a Forma Ferina per deduzione. Vedi 703.3. Esiste un controesempio diretto: prima della 1.63 l’Artigiana con una condizione When riceveva già il suo potenziamento dopo l’effetto dell’azione, cioè When non garantiva una risoluzione anticipata. Altre due sue parti non sono confutate, ma nemmeno dimostrate. Nella 1.66 quattro carte con Protezione hanno cambiato per la prima volta After in When senza un annunciato cambiamento di comportamento, e la conseguenza del modello per esse non è verificata (B-928). Il requisito sulla fonte è confermato soltanto per il Silenziamento tramite Profezia, cioè per la perdita dell’abilità, non per l’uscita dal gioco (B-929).

Il secondo modello non spiega perché gli sviluppatori abbiano cambiato la parola in funzione di un risultato dichiarato per la Razziatrice e il Guaritore, né perché nella 2.4 abbiano portato il Cantore e Delphine al momento After “as dictated by the card text”. Quest’ultima annotazione mostra che After è una proprietà separata dell’abilità. Gli sviluppatori consideravano un errore la mancata corrispondenza tra questa proprietà e il testo.

Il terzo modello è coerente con tutte le annotazioni elencate. Il suo prezzo è un potere predittivo minore. Per una carta al di fuori delle famiglie confermate la parola offre un’aspettativa, non una regola. Pertanto il regolamento stabilisce l’ordine soltanto per le carte nominate (602.3–602.7, 703.3–703.4a).

**Deduzione**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 623 · Revisione del capitolo 6

Ogni regola delle sezioni 600–605 e 703.3–703.4a è assegnata a uno di cinque livelli. Dall’edizione 0.19 tre regole, dalla 0.22 quattro, dalla 0.23 cinque e dalla 0.25 sei si basano sull’osservazione diretta di una registrazione del client. Dichiarazione degli sviluppatori: 600.4, 602.4a, 602.5, 602.6, 602.7, 603.3a, 603.4a, 603.4b, 603.4c, 603.5a, 603.6, 604.3, 604.4a, 604.4b, 605.1, 605.2, 605.2a, 605.3, 605.4a, 605.4b, 605.5, 605.6a, 703.3, 703.4, 703.4a. Testo delle carte e wiki di riferimento: 600.1, 600.2, 601.2, 601.3, 603.2. Generalizzazione redazionale: 600.3, 601.1, 601.2a, 602.1, 602.2, 602.3, 602.4, 602.4b, 603.1, 603.3, 603.4, 603.5, 604.1, 604.2, 604.4, 605.4. Soluzione scritta di un enigma: 605.2b. Osservazione di una registrazione del client: 602.4c, 603.5b, 604.1a, 604.1b, 605.6, 605.6b. Dall’edizione 0.21 la regola 605.2b si vede anche nella registrazione di una partita completa (H69); il suo livello non è cambiato, perché la seconda creatura non è stata identificata nei fotogrammi. Dall’edizione 0.24 anche la regola 703.4 si vede in registrazioni (E19, E20, E21, E22); il suo livello resta, perché la regola è stata presa dalla dichiarazione degli sviluppatori. Dall’edizione 0.25 lo stesso vale per 602.4a: per Fattucchiera l’ordine si vede in registrazioni (E27, E28).

Le generalizzazioni sono mantenute come cornice per le regole specifiche. Per ciascuna di esse, eccetto le regole terminologiche e di rimando 600.3, 602.1, 603.1 e 605.4, la matrice indica un’osservazione che la confuterebbe. Le regole 602.3 e 602.4 sono state riscritte nell’edizione 0.17 in modo da non promettere un ordine per carte senza una fonte propria. Note nello stesso senso sono state aggiunte a 603.4a e 703.4a. Le regole di primo livello sono formulate entro i limiti delle carte nominate nella fonte. In 703.3 la dichiarazione diretta riguarda Messaggero di Supporto; per Forma Ferina l’ordine ne è dedotto. Per ogni regola la spiegazione concorrente e l’osservazione che la confuterebbe sono registrate nel file TESL_rule_matrix.csv.

Le note della patch dicono che cosa dovrebbe accadere dopo una correzione. Non mostrano una partita. Le regole del primo livello restano dichiarazioni; una registrazione che concorda con una di esse, come nel caso di 703.4, non ne cambia di per sé il livello. Le sei regole con un’osservazione descrivono ciò che è visibile nei fotogrammi: 603.5b, 604.1a, 605.6 e 605.6b in una registrazione ciascuna, 604.1b in tre, 602.4c in quattro. Il numero di build non è visibile in queste registrazioni.

**Controllo incrociato**　[H10 · 1.71.0](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H11 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk)

### 624 · Protezione: da After a When

Prima della patch 1.66 quattro carte con Protezione riportavano After. Nel dump dei dati di febbraio 2017 è After … loses a Ward. La patch 1.63 ha sostituito la formulazione con After … Ward is broken e ha collegato la modifica a “the proper timing of breaking a Ward”. Con la stessa patch Ahnassi ha cominciato a rubare una Protezione senza spezzarla. La patch 1.66, senza spiegazioni, ha dato per la prima volta a queste carte When. Nella stessa patch la descrizione di Forma Ferina ha ricevuto When, e un mese dopo Messaggero di Supporto è stato impostato per risolversi prima della Profezia.

Ne segue un limite del metodo. La parola su una carta non può essere letta senza una versione. Le registrazioni precedenti alla 1.66 mostrano queste carte con After, le registrazioni successive con When. L’affermazione del documento originale che queste carte appartengono a When è vera per il testo dalla 1.66 in poi e falsa per le versioni precedenti. Nelle note delle patch successive alla 1.66 non sono state trovate nuove modifiche a questo testo.

Il motivo del cambio di parola nella 1.66 è sconosciuto. La verifica del comportamento è descritta in B-928.

**Patch**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792)

### 625 · Che cosa è stato confermato nel documento originale

Confermato da dichiarazioni degli sviluppatori: After legato a una runa, sulla Razziatrice e sul Guaritore, si risolve dopo la risposta tramite Profezia. Messaggero di Supporto si risolve prima di essa; questo viene esteso a Forma Ferina per deduzione (703.3). After legato alla giocata di un’azione, sull’Artigiana, sul Saggio e sulla Fattucchiera, si risolve dopo l’effetto dell’azione; il Cantore e Delphine sono contrassegnati come After (602.4a). Il Silenziamento tramite Profezia annulla l’After legato a una runa. Per le carte con un When stampato legato a una runa, come Carnefice di Morthal, l’ordine non è mostrato separatamente (B-919).

Non confermato come regola generale: il requisito “la fonte di un After deve restare in gioco”. C’è un riscontro diretto soltanto per il Silenziamento, cioè per la perdita dell’abilità, non per l’uscita dal gioco. L’annotazione della 1.65 sul Cantore distrutto da un’azione consente entrambe le letture. Vedi B-929.

Confutato come regola generale: “When sempre prima di After”. Prima della 1.63 l’Artigiana, con il testo When, riceveva il suo potenziamento dopo l’effetto dell’azione. Paladino di Auridon e Negozio del Lestofante mantengono When. Per Paladino di Auridon l’ordine non è stabilito separatamente. Negozio del Lestofante si risolve invece prima dell’effetto dell’azione e prima di Fattucchiera con After (602.4c); questa è un’osservazione su una sola carta, non un ritorno alla regola generale.

Richiede un’avvertenza sulla versione: gli elenchi delle carte When e After. la Razziatrice e il Guaritore riportavano When fino a metà 2017, le carte con Protezione riportavano After fino alla 1.66.

**Deduzione**　[R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J07 · Auridon Paladin](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J12 · Swindler’s Market](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 626 · Note delle patch sull’ordine al di fuori delle regole del capitolo 6

L’albero delle note delle patch contiene annotazioni sull’ordine degli eventi. A eccezione di quelle su Caccia al Tesoro (603.6) e Hrothgar Alto (605.2a), non sono state incluse nelle regole del capitolo 6. Ciascuna parla di una carta nominata, di una coppia di carte o di una sola meccanica e descrive il comportamento dopo la modifica. Da esse non si può dedurre alcuna regola generale.

Una reazione attende la fine dell’effetto. Dalla 1.69.0 Caccia al Tesoro non interrompe un effetto in esecuzione.

La fonte o un partecipante è morto. Una creatura con Uccisione non riceve il potenziamento dalla propria Uccisione se viene distrutta. Collezionista di Ingranaggi, ucciso da una creatura la cui Uccisione fa pescare una carta, evoca una creatura del costo corretto. Lucien Lachance, morto per l’Evocazione di Alduin insieme alle creature nemiche, potenzia comunque Alduin. Messaggero del Patto di Sangue pesca due carte se è morto in uno scambio di danni da combattimento mentre Signore della Skooma è presente. Colpo del Secolo può essere giocato se una creatura con Sfondamento ha inflitto danno all’avversario ed è morta. Maestra degli Incunaboli non usa la Specialità di una Ruffiana delle Gilde Unite distrutta da un’altra abilità di Specialità. Per Bruto delle Terre di Cenere è stato corretto l’inflizione di danni dopo la distruzione di possibili bersagli; l’annotazione non fornisce dettagli.

Ordine all’interno di una stessa abilità. Se l’Evocazione di Tessitrice delle Ossa della Terra silenzia una creatura e la uccide, Spadone dell'Eredità non torna nella mano del suo proprietario. Assalto del Mago Guerriero pesca le carte nell’ordine indicato nel testo della carta. Capitano Mercenario, quando consuma Studiosa Sfortunata, mette prima in gioco Spirito Ingannevole, e Spirito Ingannevole ottiene +1/+1.

Rune. Una creatura con Forma Ferina rubata da Sire Artiglio Notturno non cambia forma per una runa che lo stesso Sire Artiglio Notturno ha distrutto. Una creatura trasformata tramite Wabbajack in una creatura con Forma Ferina non può attaccare nello stesso turno dopo che Forma Ferina si attiva. Una carta con Profezia pescata per la distruzione di una runa riceve il potenziamento di I Cancelli della Follia. Lancia delle Braci e gli oggetti con Mobilita e Profezia, giocati da una runa, ricevono un’abilità da Incantatore Arcano.

Fine del turno. Contemplazione delle Due Lune si attiva dopo il danno di Pipistrello Mannaro Infetto e Campo Manto della Tempesta. Spirito dell'Evocatore non conta la cura del turno precedente e conta la cura di Rigeneratrice delle Gilde Unite alla fine del turno. Dalla 2.11 Discepola di Namira pesca carte alla fine di ogni turno per le tue creature morte nella sua zona.

Altro. Il Trono Rubino non dà la corona a più creature Uniche evocate nello stesso momento. Mazza della Sentinella e Capolavoro dell'Alleanza non restituiscono una Protezione spezzata con il ricalcolo di Fabbro Esperto. Dalla 1.60.1 Boschetto degli Hist si attiva all’inizio del turno. Dalla 1.68.0 Hrothgar Alto conta un potenziamento ricevuto da una creatura all’evocazione.

L’elenco completo delle annotazioni con il testo letterale si trova nei file patch_chronology.csv e patch_timing.csv, le catene per carta sono in TESL_patch_tree.html.

**Dichiarazioni degli sviluppatori**　[H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H28 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H29 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H30 · 1.65.1](https://en.uesp.net/wiki/Legends:Patch/1.65.1) · [H31 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H32 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H33 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0) · [H34 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H35 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H36 · 2.4](https://en.uesp.net/wiki/Legends:Patch/2.4) · [H37 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [H38 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H39 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H41 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H42 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H43 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H44 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H45 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H46 · 2.11.1](https://en.uesp.net/wiki/Legends:Patch/2.11.1) · [H47 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H49 · 1.60.1](https://en.uesp.net/wiki/Legends:Patch/1.60.1) · [H50 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

### 627 · Gli enigmi alla prova del capitolo 6

Sei enigmi sono stati verificati rispetto a soluzioni scritte: C03, N10, D07, S10, D11 e D09. Le deduzioni sono state ottenute con un calcolo: senza l’attivazione indicata il danno o la magicka non tornano. Per D11 e S10 nell’edizione 0.21 sono state visionate registrazioni di partite complete (A-632); per gli altri quattro non è stata guardata alcuna partita completa. A parte queste registrazioni, i fotogrammi dell’ultimo client esistono soltanto per le posizioni iniziali. Per quei quattro gli unici fotogrammi delle soluzioni passo per passo sono singole illustrazioni di un articolo del 2018.

Il calcolo conferma 601.1, 601.2, 603.2 e 604.2. Le creature evocate tramite Uccisione sono visibili alle abilità che osservano un’evocazione (N10). L’Evocazione si risolve per le creature fatte tornare o copiate da un effetto (D07, D11), e di nuovo tramite Rivolta di Ulfric (D09). Il danno tramite Stratagemma dell'Arciere e Balestra di Mercurio è inflitto dalla creatura spostata o equipaggiata, quindi si applicano il suo Tocco Letale e la sua Uccisione (C03, N10, D07).

Nessun enigma richiede l’ordine generale “When prima di After”. Artigiana dell'Impero Orientale in S10 agisce prima dell’Evocazione di Cercatore di Guai, e con Alleato Stoico conta la Salute già aumentata dall’Evocazione propria di quella creatura. Se la correzione della 2.14 ha cambiato l’ordine nel tempo, questa coppia è di ostacolo a un unico schema per When all’evocazione. Se ha cambiato soltanto la Salute che viene contata, una contraddizione non è dimostrata. Vedi B-937.

La soluzione di D11 del 15.04.2018 contiene già il comportamento di 603.4a. Per i 13 danni in D11 serve anche il danno di entrambe le copie di Granchio del Fango Mordicaviglie, una delle quali Guida dei Rinnegati fa tornare in mano nella stessa Rivolta di Ulfric. O le abilità di Evocazione dei Granchi si risolvono prima dell’Evocazione di Guida dei Rinnegati, oppure un’Evocazione senza bersaglio si risolve anche dopo che la sua fonte ha lasciato il gioco. In due registrazioni di D11 del 2018 il danno dei Granchi arriva dopo tutte le richieste, il che depone contro la prima ipotesi. Dalla registrazione di aprile si deduce che anche il Granchio tornato infligge il suo danno. In una registrazione del client 2.0 dell’ottobre 2018 il Granchio tornato non infligge alcun danno (E01), quindi lì la soluzione resta corta di 1. La regola 603.4a non viene estesa a questo caso. Vedi A-632 e B-936.

Magicka iniziale nei fotogrammi del 17.01.2025: C03 10, N10 12, D07 12, D09 40. Per N10, D07 e D09 sono 1, 1 e 5 in più rispetto ai valori nei testi dei wiki di riferimento scritti prima dello spegnimento dei server, e nelle righe del registro. Per C03 un fotogramma del 2018, il primo testo UESP e il catalogo Legends Decks danno 9, il wiki di riferimento tedesco dà 10. La differenza compensa le modifiche apportate alle carte dalle patch: un aumento di costo e, in D09, una riduzione della magicka dall’Evocazione di Nix-Ox. La data della modifica non è stabilita. Nell’edizione 0.19 l’atlante degli enigmi è corretto secondo questi fotogrammi: le intestazioni di N10, D07 e D09 mostrano 12, 12 e 40. Registrazioni del dicembre 2021 mostrano già 12 di magicka massima in N10 (E97) e D07 (E96), quindi la modifica di questi due è più vecchia di così.

**Calcolo da soluzioni scritte**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H51 · C03](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52 · N10](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [H53 · D07](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [H56 · D09](https://en.uesp.net/wiki/Legends:Unite_the_Houses_%28puzzle%29) · [H57 · frames](https://www.elderscrollsportal.de/almanach/Datei:LG_R%C3%A4tsel_Hlaalu-Initiation.jpg) · [PQ02 · GameSkinny](https://www.gameskinny.com/tips/elder-scrolls-legends-houses-of-morrowind-puzzles-solutions-guide/) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [E97 · YouTube](https://www.youtube.com/watch?v=qoLjMioUtQQ&t=24s) · [E96 · YouTube](https://www.youtube.com/watch?v=N4zZX8y94o8&t=20s)

### 628 · Che cosa hanno mostrato le registrazioni del 2023 di Solo_mag per il capitolo 6

Dieci spezzoni e quattro registrazioni brevi del 2023 sono stati ricontrollati fotogramma per fotogramma. Si tratta del client originale; il numero di build non è visibile in nessuna registrazione, e la data è presa dal nome del file. Di seguito è riportato ciò che riguarda l’ordine degli eventi. Per ogni osservazione è indicato che cosa non è presente nel fotogramma.

Madre Fatua e Ancano. Ancano viene giocato nella zona sinistra. Due carte Madre Fatua ne creano a turno copie nella zona destra; la seconda copia appare a 00:22,9. La richiesta di bersaglio “Infligge 5 danni.” dell’originale appare a 00:23,0, quando entrambe le copie sono già al loro posto. Poi tre abilità di Evocazione infliggono 5 ciascuna: l’originale, la prima copia, la seconda copia. Non visibile: perché si siano attivate soltanto due delle cinque carte Madre Fatua, e che cosa sarebbe successo se ci fossero stati posti liberi per le altre. Vedi 605.6 e B-942.

Dita della Montagna. I tre fulmini partono separatamente. La creatura 1/1 che ha ricevuto il primo viene rimossa dal gioco prima del secondo, e la zona si riassesta. Non visibile: le finestre di selezione del bersaglio (la carta è stata giocata dall’avversario) e le attivazioni di altre carte tra le istanze. Vedi 603.5b. Una registrazione del 2024 con tre fulmini mostra l’Ultimo Respiro di una creatura uccisa dal secondo fulmine soltanto dopo il terzo (E112).

Due copie di Madre Notte. Entrambe sono giocate prima della prima morte di creature nemiche e contano le stesse morti. Dopo il terzo gruppo di otto carte Recluta, il supporto di sinistra, giocato per primo, esegue tutto il suo effetto: 20 danni, 20 di cura, la pescata di otto carte fino a riempire la mano. Solo allora quello di destra infligge 20 danni e cura di 20; non c’è pescata: la mano è piena. Non visibile: con quale morte il contatore abbia raggiunto 20. Vedi 604.1a, 604.1b e B-940.

Battaglia di Chalman Keep. In due registrazioni le zone si riempiono nello stesso ordine: la sinistra dell’avversario, la destra dell’avversario, la sinistra del giocatore stesso, la destra del giocatore stesso, poi Guardia. Nella registrazione del 31.01.2023 il riempimento della zona sinistra e di quella destra di uno stesso giocatore si sovrappone di 0,1 s, e c’è una pausa tra i giocatori. Nella registrazione breve del 23.04.2023 (H62) ci sono pause tra tutte le fasi. Questo è l’ordine dell’animazione. Nei fotogrammi di queste registrazioni non si vede nessuna carta il cui esito dipenderebbe da tale ordine, quindi la regola 604.3 non è stata modificata.

Morte simultanea. Nella registrazione del 31.01.2023, dopo l’Evocazione di Drago Incendiario (“Summon: Deal 1 damage to all other creatures.”; Tocco Letale conferito da un effetto esterno), otto creature restano a 0 di Salute per circa 25 secondi. Poi queste e altre sette creature con Salute diversa da zero vengono distrutte in un solo fotogramma. Durante questo intervallo due supporti identici del giocatore lampeggiano 15 volte ciascuno. L’Uccisione del Drago assegna i suoi bonus +1/+1 uno alla volta. Non visibile: i testi dei supporti e la causa della morte delle creature a cui restava Salute dopo 1 danno. Vedi 800.2a e B-939. Nella stessa registrazione breve del 23.04.2023 anche le otto carte Recluta di Colpo Tonante muoiono in un solo fotogramma.

Fine della partita. Il client mostra la Salute dello sconfitto come negativa: “-25” dopo un colpo da 51 a 26, “-4”, “-10”, “-2”. Con un colpo simile non si pesca nessuna carta per le soglie della runa superate; la partita termina subito. Non visibile: un caso in cui un colpo simile sia inflitto a un giocatore che per una runa superata avrebbe pescato una carta con Profezia.

**Osservazione fotogramma per fotogramma · limiti indicati**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H61 · Chalman Keep](../en/TESL_Solo_2023.html) · [H64 · end of the game 12.04.2023](../en/TESL_Solo_2023.html) · [E112 · YouTube](https://www.youtube.com/watch?v=CPUfEdeTh0Q&t=1265s)

### 629 · Il glossario del client al 23.04.2023

Nella registrazione dello stream del 23.04.2023 viene fatta scorrere la sezione Glossario → Termini di gioco. Questo è il testo del client stesso, al livello “testo della carta e del client”. Non mostra il comportamento e non descrive l’ordine degli eventi.

Le formulazioni sono coerenti con le regole 700.2, 704, 706.1, 706.3, 801.1, 801.3, 804.2 e 806.1. Tre voci aggiungono precisazioni. Carte della mano indica un’eccezione al limite della mano: una carta con Profezia non giocata (700.3a). Tocco Letale si applica ai danni “through combat or other abilities”, cioè non solo in combattimento (800.2). Caccia al Tesoro controlla le carte pescate durante il proprio turno, non necessariamente nello stesso turno, e l’effetto avviene una volta sola (806.1, 806.2).

Il glossario non aggiunge nulla alle questioni aperte. La voce Protezione (“The first time a creature with a Ward takes damage, that damage is prevented and the Ward is destroyed.”) non dice quando si risolve una reazione alla distruzione della Protezione (B-928). Non ci sono voci sul requisito che la fonte di un After sia in gioco (B-929). Il testo di Alit Afflitto nella collezione alla stessa data è “Summon: Deal 2 damage to each player.”; non indica una regola per la sconfitta simultanea (B-911, B-935).

Entrambi gli stream del 2023 non contengono partite. La registrazione del 13.03.2023 (69 minuti) non riguarda il gioco: è stata esaminata su provini a contatto a intervalli di 10 secondi, e non ha una riga nel registro. Lo stream del 23.04.2023 (3,2 ore) consiste nel menu, nella collezione e nel glossario fino a 60:42, poi in uno schermo nero con sovrimpressioni.

**Testo del client**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit)

### 630 · V25 dopo il riesame: che cosa c’è davvero nello spezzone

Lo spezzone V25 è stato riesaminato fotogramma per fotogramma. La deduzione per 603.4a resta valida: l’Evocazione di Sole-di-Ombra sceglie un bersaglio ed esegue la ricerca quando la carta stessa è già in mano. La freccia e le catene partono dalla carta in mano. Il momento del ritorno non è nel fotogramma; è ricostruito dal registro della partita e dai due bonus Guida dell'uomo del Reach su Guida dei Rinnegati.

Precisazioni rispetto alla descrizione precedente. Il registro a 00:26 mostra una precedente giocata normale di Sole-di-Ombra: quella volta ha Imprigionato Therana e pescato Rivolta di Ulfric. Durante la catena attuale il registro non cambia, ed è riscritto per intero a 01:13,5. Deduzione: la catena viene scritta nel registro quando termina, quindi non è in contrasto con la coppia “Guida dei Rinnegati e Diniego dello Stregone”.

Therana si attiva due volte. La prima volta, tre copie di Rivolta di Ulfric (0) vanno nel mazzo a 00:39,2–00:40,3, dopo l’effetto dell’originale e prima della richiesta di Tradimento. La seconda volta è a 01:13,5–01:14,8, dopo l’effetto della copia di Tradimento e di tutte le sue abilità di Evocazione, compresa quella annullata. Tra le due: il sacrificio di Fornitore Determinato, il suo Ultimo Respiro (magicka massima 44, poi 50), l’effetto della copia. La dimensione del mazzo dopo i rimescolamenti non è mostrata nel fotogramma, quindi la misurazione di B-927 non è stata eseguita.

Nella copia di Tradimento Sole-di-Ombra non ha attivazione: è in mano. La creatura 8/8, nella propria Evocazione, lo sceglie in mano e mostra tre copie (5, 7/9), che vanno nel mazzo. La richiesta “Controevoca una creatura.” di Guida dei Rinnegati è annullata con il pulsante Annulla. A 01:15–01:17 la carta Sole-di-Ombra è stata trascinata sul tabellone ed è tornata in mano; non è stata giocata.

**Osservazione fotogramma per fotogramma**　[V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 631 · Mano, sacrificio, rune e anello nelle registrazioni del 2023

Limite della mano. Con dieci carte in mano, una carta che un effetto pesca dal mazzo viene bruciata con il messaggio “La tua mano è piena” (V25). Una carta pescata dall’avversario all’inizio del turno viene bruciata con il messaggio “La mano del tuo avversario è piena”; la dimensione della mano dell’avversario in quel momento non è mostrata. Nelle stesse registrazioni le descrizioni a comparsa mostrano una mano di fino a 45 carte e una mano dell’avversario di 100 carte. La mano è cresciuta dopo le attivazioni di Mecinar, la cui Evocazione mette in mano la carta creata; il mazzo nel frattempo non è cambiato. Deduzione: il limite si applica al pescare una carta dal mazzo, non a qualsiasi arrivo di una carta in mano. Nella registrazione del 13.11.2023 quattro letture della mano dell’avversario, 84, 92, 97 e 100, corrispondono al numero dei cicli dell’avversario tra di esse, una carta per ciclo (A-632). Il glossario nomina una sola eccezione — Profezia.

Sacrificio con una zona piena. La finestra del sacrificio appare quando una creatura viene giocata in una zona piena. Prima della scelta ha soltanto un pulsante Annulla; il pulsante di conferma appare dopo la scelta. L’annullamento riporta la carta in mano, e non viene spesa magicka. Dopo il sacrificio la nuova creatura sta nell’ultimo posto, il quarto, e le altre sono spostate (registrazioni del 12.04.2023 e del 07.11.2023). Con due zone piene si sceglie prima il sacrificio, poi il bersaglio dell’Evocazione.

Quinto supporto. Con quattro supporti, giocarne un quinto apre la stessa finestra del sacrificio. Il nuovo supporto ha preso il posto di quello sacrificato.

Annullamento di Consuma. L’Evocazione di Mietitrice Dro-m'Athra ha aperto una finestra per scegliere dal cimitero. Dopo l’annullamento, la creatura è rimasta in gioco come 3/2, la magicka è stata spesa e la Salute del giocatore non è cambiata. Una verifica successiva di un’altra registrazione mostra il pulsante Annulla nella finestra di Consuma di un Veterano, dove sembra che venga usato (E113).

Furto e un altro cimitero. Una registrazione del luglio 2021 mostra che una carta spostata con Furto dal cimitero dell’avversario perde il suo “+2/+2” (da 4/5 a 2/3), e che Mietitrice Dro-m'Athra reagisce a una creatura che Mannimarco ha tirato fuori da un cimitero che non è quello del giocatore, benché il suo testo dica “your discard pile” (E115).

Rune. La Salute del giocatore è scesa 20 → 14; il giocatore ha pescato una carta, si è curato fino a 20 ed è di nuovo sceso 20 → 14: la seconda volta non c’è nessuna carta. Questo è coerente con 702.2. Anello di Namira, dopo una cura di 42, infligge danni in istanze di 1 e si ferma quando la Salute dell’avversario raggiunge 0, alla 27ª istanza. La serie di colpi non si interrompe alle soglie della runa. Nei fotogrammi esaminati nessuna carta con Profezia viene giocata da una runa, quindi le registrazioni non aggiungono nulla a 703. Vedi B-941. Registrazioni del 2019 e del 2024 mostrano la stessa serie dopo Journey to Sovngarde: ogni volta la cura come un unico numero, poi i danni in istanze di 1 senza alcuna Profezia (E103, E102).

Anello della Magicka. Il secondo giocatore ha tre usi. Dopo un uso il client mostra “5/4”: la magicka attuale è superiore alla massima, e la massima è invariata. L’attivazione stessa non è nel fotogramma.

Mulligan. Il primo giocatore ha tre carte. Un segno può essere messo e tolto. Tutte le carte segnate sono sostituite in un unico passaggio. Una delle carte di sostituzione aveva lo stesso nome di una di quelle messe da parte; se sia la stessa copia non è visibile.

**Osservazione fotogramma per fotogramma · limiti indicati**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [H65 · hand](../en/TESL_Solo_2023.html) · [H64 · sacrifice and runes](../en/TESL_Solo_2023.html) · [H63 · Consume and Ring of Namira](../en/TESL_Solo_2023.html) · [H66 · ring and mulligan](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E115 · YouTube](https://www.youtube.com/watch?v=gWcpflipHCk&t=204s) · [E103 · YouTube](https://www.youtube.com/watch?v=lSZlt42qsnQ&t=215s) · [E102 · YouTube](https://www.youtube.com/watch?v=dSl1Ud-KD34&t=3790s) · [E113 · YouTube](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

### 632 · D11 e S10 nelle registrazioni, e le registrazioni del 2023 viste fino alla fine

Due registrazioni dell’enigma D11 e una di S10 sono state viste fotogramma per fotogramma in un browser, senza scaricarle. Tutte e tre sono del client originale; il numero di build non è visibile in nessuna di esse, e la data è la data di pubblicazione. Le due registrazioni del 2023 di Solo_mag che erano state viste solo in parte sono state viste fino alla fine.

D11, il Granchio tornato. Nella registrazione pubblicata il 06.04.2018 Rivolta di Ulfric viene giocata con due carte Granchio del Fango Mordicaviglie in gioco. La prima richiesta di Guida dei Rinnegati riporta un Granchio in mano, la seconda riporta Sole-di-Ombra. Poi arrivano le richieste del Sole-di-Ombra tornato: la freccia parte dalla sua carta mostrata fuori dalle zone, e seguono le ricerche nel mazzo. La Salute dell’avversario resta 11 per tutte le richieste. Dopo l’ultima ricerca ci sono due colpi da 1: il primo senza lampeggio su alcuna creatura in gioco, il secondo dopo un lampeggio sul Granchio rimasto. La magicka non cambia tra Rivolta di Ulfric e i colpi, quindi nessuna carta è stata giocata. Deduzione: l’Evocazione del Granchio che aveva lasciato il gioco è stata eseguita, ed entrambi i Granchi hanno inflitto i loro danni dopo tutte le richieste, non prima dell’Evocazione di Guida dei Rinnegati. Questo è il client precedente alla 2.0. Nel client 2.0 è diverso. Vedi B-936.

D11, l’ordine. Nella registrazione pubblicata il 05.06.2018 le richieste di Guida dei Rinnegati riportano entrambe le copie di Sole-di-Ombra, ed entrambi i Granchi restano in gioco. L’ordine è lo stesso: le due richieste delle Guide, le richieste e le ricerche dei due Sole-di-Ombra tornati, e solo dopo i due Granchi, ciascuno con un lampeggio sulla carta e un colpo da 1. I danni dei Granchi arrivano circa 4 s dopo l’ultima ricerca, quando il pulsante di fine turno è già acceso e il giocatore sta mirando l’azione successiva. L’ordine non segue la posizione nella zona: il Sole-di-Ombra nella zona sinistra stava prima delle Guide, e i Granchi stavano prima del Sole-di-Ombra nella zona destra. Che cosa stabilisca l’ordine non è visibile. In entrambe le registrazioni la Salute dell’avversario è indicata come 14 all’inizio e diventa 13 alcuni secondi dopo; nella registrazione di giugno nessuna carta viene giocata prima di allora. La wiki riporta 13.

S10. Nella registrazione pubblicata il 15.04.2022 Cercatore di Guai viene giocato con una creatura 2/4 nell’altra zona. L’etichetta “Guardia” appare su Cercatore di Guai a 00:34,0, e la richiesta “Duella con una creatura.” a 00:36,0. Nel Duello con Guardiano della Fortezza 5/4 il suo Attacco è indicato come 4, subisce 5 danni e resta come 4/1. La registrazione concorda con 605.2b, a condizione che la creatura 2/4 sia Artigiana dell'Impero Orientale. Il testo della creatura 2/4 non è stato letto; che si tratti di Artigiana dell'Impero Orientale è preso dalla descrizione dell’enigma. Alleato Stoico non è nel video, quindi B-937 resta aperta.

Una mano di 100 carte. Nella registrazione del 13.11.2023 la descrizione a comparsa con la mano dell’avversario è stata aperta tra i cicli dell’avversario (un effetto ripetuto di circa 9 s con un portale viola presso la mano dell’avversario) e ha mostrato 84, 92, 97 e 100. Tra le letture ci sono otto, cinque e tre portali viola presso la mano dell’avversario. Un portale aggiunge una carta. I conteggi ai bordi degli intervalli sono precisi a meno di uno. Dopo 100 i cicli si fermano; se 100 sia un limite non è visibile.

La registrazione del 12.04.2023. La descrizione a comparsa a 10:03 appartiene all’oggetto “Mappa del Tesoro” (sullo schermo: «Карта сокровищ») assegnato a una creatura. Il suo testo menziona Caccia al Tesoro, ma non c’è in gioco nessuna creatura con Caccia al Tesoro, e ciascuna delle due giocate dell’oggetto fa pescare una carta. La registrazione non dice nulla su Caccia al Tesoro in sé. L’unico Ultimo Respiro trovato è su Messaggera di Varanis (sullo schermo: «Посланница Вараниса»): muore tre volte in combattimento, e ogni volta la carta viene pescata dopo i numeri dei danni e dopo l’inizio dell’esplosione, anche quando la creatura dell’avversario muore nella stessa esplosione. Non si vede nessuna carta con Uccisione, quindi da questa registrazione non si può ricavare l’ordine di Ultimo Respiro e Uccisione.

**Osservazione fotogramma per fotogramma · limiti indicati**　[H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [H70 · hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023](../en/TESL_Solo_2023.html)

## Appendice B · Questioni aperte e verifica delle ipotesi

Appendice di consultazione. I numeri sono mantenuti per il confronto con le edizioni precedenti. Osservazioni, spiegazioni, calcoli e proposte di verifica non sono di per sé regole.

### 610 · Che cosa significa l’ordine favorevole

Gli sviluppatori hanno indicato una linea guida: prima la magicka, poi i nuovi oggetti, gli spostamenti, le modifiche alle statistiche, e per ultime la distruzione e Ruba. Il codice del client ha una scala dello stesso tipo (CC08): ogni abilità attivata vi ha un posto, benché il codice che usa la scala sia stato tagliato. Il posto di una carta specifica è scritto nei dati della carta, che non sono stati letti, quindi la linea guida non predice ogni coppia.

> Serve: i dati delle carte del client originale, o una registrazione della coppia in questione.

**Osservazione**　[DC11 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1487821700182704288) · [DC12 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1483556755333185646) · [DC24 · Discord](https://discord.com/channels/186207370303504384/1432535406171390014/1515855149610963074) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [E94 · YouTube](https://www.youtube.com/watch?v=zSsh4EHUL44&t=365s) · [E93 · YouTube](https://www.youtube.com/watch?v=76NwYUl24ag&t=826s) · [CC08](TESL_client_code.txt)

### 611 · Cantore di Akatosh durante il rimescolamento e la sostituzione

Una Nuova Era a costo 11 rimescola tutte le creature nel mazzo del giocatore. Il conduttore di TES MEISTERS riferisce che Cantore di Akatosh lascia il gioco prima del suo effetto e Guardiano Ayleid non appare. Separatamente, un post su Reddit descrive l’assenza di una creatura a costo tre dopo Rinascita Oscura sullo stesso Cantore di Akatosh. La copia è apparsa nel corso dell’azione. La presenza finale di una carta con lo stesso nome non basta per una previsione sicura. Nessuna delle due segnalazioni stabilisce il momento esatto in cui viene registrata la reazione. Vedi B-912.

**Osservazione**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 612 · Tradimento e la disponibilità dell’azione stessa

Secondo la segnalazione di un giocatore, se l’azione viene tolta dal cimitero tra la prima giocata e la ripetizione, l’offerta di un sacrificio può restare mentre la ripetizione non avviene. Per Therana, controllare separatamente se le copie della prima giocata sono state aggiunte e se c’è stata una seconda giocata. Senza questo, l’assenza di nuove copie dopo il sacrificio può essere spiegata in diversi modi. X08 contiene una soluzione completa, ma non è stabilito che V13 e X08 mostrino uno stesso turno. Per l’analisi dei passaggi e del ramo alternativo vedi B-925–B-927.

**Aperto**　[X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 615 · Quando la fonte ha lasciato il gioco

La patch 2.3 consente a un’Evocazione con bersaglio di risolversi dopo che la sua fonte ha lasciato il gioco. Nella stessa patch Discepola di Namira ha smesso di far pescare quando muore insieme ad altre creature. L’assenza di una pescata non dimostra che un effetto già pronto sia stato annullato. Una giocatrice del 2016 dice che già allora, in un caso simile, non aveva pescato nulla (E405).

> Serve: nulla per il client finale: dalla 2.11 Discepola pesca alla fine di ogni turno. Per le vecchie registrazioni controlla il testo della carta.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z14 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z15 · 2.11 announcement](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E405 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/213381918882791425)

### 617 · Che cosa dimostra un’animazione da un’altra area di gioco

Nella 2.7 sono state corrette le catene di Tremore Gelido che partivano dal ritratto del giocatore dopo la morte della fonte. Prima della correzione della 2.13, il ritorno di Rivolta di Ulfric dal cimitero tramite Ayrenn poteva sembrare una pescata dal mazzo. Controllare quindi il cambiamento nello stato del bersaglio e la nuova scelta disponibile. Il punto di partenza di un’animazione non può essere usato per stabilire dove e quando il gioco abbia registrato l’abilità.

**Deduzione**　[Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Z08 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 618 · Due abilità reclamano la stessa creatura

Tre segnalazioni descrivono coppie di abilità diverse. Per Umaril e Zumog Phoom, la 1/1 attesa non è apparsa. Quando Umaril è stato ucciso da Sire Artiglio Notturno, la creatura è tornata Silenziata dalla sua parte precedente, nell’altra zona. Quando un Mago Hist di Thorn marcato è stato ucciso da Sire Artiglio Notturno, l’autore ha ottenuto una sola 1/1. Tutti e tre gli esiti sono compatibili con l’ipotesi che il primo ritorno riuscito renda la carta non disponibile per il secondo. Non bastano per una scala di priorità generale. Per Umaril l’evento è l’uscita dal gioco, per Zumog Phoom è la morte, per Sire Artiglio Notturno è l’Uccisione.

**Deduzione**　[K05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/drzfys/) · [K06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K13 · Catalogue](https://tesl-decks.com/en/cards/zumog-phoom-vZ) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx)

### 619 · Come distinguere un annullamento dall’assenza di un bersaglio

Annotare separatamente la fonte, l’oggetto interessato e il risultato. Per un’evocazione ripetuta, controllare se la carta stessa fosse ancora nell’area di gioco richiesta. Se un altro effetto l’ha già presa, l’assenza di una seconda creatura è compatibile anche con il fatto che entrambe le abilità siano iniziate. In A-817, dopo l’uscita della fonte, restavano un bersaglio disponibile e la scelta di un’azione. In A-416, la creatura appena evocata è stata colpita da danni di massa. Per Maestro Rinnegato nell’originale, serve un fotogramma con un bersaglio vivo nel momento in cui la fonte viene rimossa (B-910).

**Deduzione**　[K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 811 · Che cosa consegue dal 999/999 di Shadowmere?

Risolta per il client finale. Il codice del client limita a 999 Attacco, Salute massima e costo di una carta, e anche la Salute di una creatura o di un giocatore non può salire oltre 999; è un limite del valore memorizzato, non della visualizzazione (CC07, versioni 2.5.2 e 2.17.0). Un fotogramma di Shadowmere con costo 999 e 999/999 (P05), uno screenshot di 999/999 (E196) e le parole di un giocatore di lunga data (E88) concordano. Nel codice la Salute di un giocatore non ha un limite inferiore. Nel dicembre 2018, prima della 2.5.2, un giocatore riferì un Attacco superiore a un miliardo (H88); non c’è registrazione, quindi non si sa quando sia comparso il limite.

> Serve: nulla per il client finale. Per il client precedente alla 2.0: un articolo dell’assistenza Bethesda dice che i numeri non erano limitati (N10), mentre uno screenshot dell’aprile 2018 mostra 999 (E139).

**Risolta**　[P05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [P06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12vev9w/999999_shadowmere/) · [P01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12mb7hs/brand_new_otk_shadowmere/) · [V38 · YouTube](https://www.youtube.com/watch?v=PSe16z-5q74&t=30s) · [V39 · YouTube](https://www.youtube.com/watch?v=0TBHAIveT7U&t=148s) · [E196 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E139 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/431530740002586627) · [CC07](TESL_client_code.txt) · [N10](https://web.archive.org/web/20200921181720id_/https://help.bethesda.net/app/answers/detail/a_id/35442/~/why-do-i-have-an-issue-in-the-elder-scrolls%3A-legends-where-triple-digits-are)

### 815 · Difesa di Bruma e il costo per Cantore di Akatosh

Quando un potenziamento dell’azione stessa ne cambia il costo, non si sa se Cantore di Akatosh cerchi il costo di prima o di dopo. Un giocatore con una creatura di costo due nel mazzo ha ottenuto Involtino Dolce più di una volta; questo non concorda con 603.3a per un’azione del genere. Non c’è nessuno screenshot.

> Serve: una registrazione con creature note di costo 0 e 2 nel mazzo, un posto libero e il costo visibile al momento della giocata.

**Aperto**　[A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y16 · Catalogue](https://tesl-decks.com/en/cards/defense-of-bruma-yj) · [Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [H90 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bdhfdf/)

### 901 · Huscarlo di Ulfric e Profezia

Non si sa se, nel vecchio client, Huscarlo di Ulfric pescasse prima della risposta con Profezia. Una richiesta del dicembre 2017 fa pensare che quel giocatore abbia visto prima la pescata (H91). È un indizio indiretto.

> Serve: una registrazione storica con la mano dell’attaccante, Huscarlo di Ulfric, una runa distrutta e una vera risposta con Profezia.

**Aperto**　[V10 · YouTube](https://www.youtube.com/watch?v=51P1XFwXCb8&t=1380s) · [D05 · various](https://legends-decks.com/archives/29038) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H91 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/7jdmgj/)

### 902 · Veterano e Profezia

Il wiki di riferimento richiede che la creatura sopravviva. I giocatori descrivono Veterano interrotto tramite Profezia (X05, A-411). Questo mostra che la creatura deve sopravvivere alla risposta, non quando si attiva l’abilità.

> Serve: un fotogramma in cui l’effetto di sopravvivenza cambierebbe l’esito della risposta, per esempio portando la Salute al di sopra dei danni.

**Aperto**　[U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 903 · Vecchie Azioni

Prima della 2.11 Fattucchiera di Lillandril infliggeva 2 danni per azione, dopo 1. Per la datazione, le statistiche visibili, il testo e il numero del client hanno più peso. In V07 la fonte del danno che ha distrutto la runa non è determinata. In A09 l’Assedio ripetuto resta poco chiaro.

**Aperto**　[A08 · 2.11](https://legends-decks.com/archives/29695) · [V07 · YouTube](https://www.youtube.com/watch?v=n0znEUAVKQI&t=263s) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 904 · Aree di gioco e stati limite

Risolta: una creatura rubata che viene riportata in mano va nella mano del suo controllore attuale. Il codice del client la manda lì (CC10), un articolo della beta dice lo stesso della mano e del cimitero (N13), e giocatori del 2017 e del 2019 concordano (E63). Il glossario del client dice “its owner’s hand” (N19); nel codice il proprietario è il controllore attuale. Questa è ora la regola 404.1a. Per un mazzo vuoto vedi A-507 e A-511, per danni mortali a entrambi i giocatori B-911.

> Serve: nulla per questa questione. L’ordine di più reazioni a un singolo colpo fa parte di B-941.

**Risolta**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [CC10](TESL_client_code.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/)

### 905 · Che cosa confuterebbe una decisione specifica?

Per A-806, basterebbe una registrazione della versione originale successiva alla 2.10, in cui un Silenziamento riuscito per la stessa runa lasci comunque in essere il danno aggiuntivo proprio di Razziatrice Implacabile. Per A-802, ciò che conta è un fotogramma prima e dopo lo scambio senza altri bonus. In entrambi i casi, salvare il link, il momento, i segni della versione e le alternative. L’ordine dei lampeggi senza un cambiamento nello stato della partita ha meno valore.

**Nota di metodo**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 906 · Come contare la Salute persa?

Risolta per il client tardo. Quando si perde un bonus alla Salute massima, la Salute attuale viene soltanto ridotta al nuovo massimo; se è già più bassa, non cambia. Il codice del client fa così per il Silenziamento e per ogni altra perdita di un bonus (CC06, versioni 2.5.2 e 2.17.0). Gli esempi di giocatori del 2017, 2019 e 2024 danno gli stessi risultati (E64, E170, E249). La regola è 704.5c. Una Maledizione abbassa il massimo, quindi si applica lo stesso limite.

> Serve: nulla. Sarebbe comunque gradita una registrazione con tutti i valori prima e dopo.

**Risolta**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [F01 · Article](https://legends-decks.com/archives/1310) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [E249 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E170 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [CC06](TESL_client_code.txt)

### 907 · Quale momento osserviamo nel vecchio ciclo?

Nelle discussioni di uno spezzone il 2 maggio 2019, dei giocatori hanno descritto Benedizione di Leafwater di nuovo disponibile nel cimitero entro il momento della cura da Ayrenn. Questo basta per spiegare il ciclo. Il momento interno in cui viene registrato When e la possibilità di giocare una specifica carta con Profezia non possono essere stabiliti da queste osservazioni. Il 12 ottobre 2026 Solo_mag ha pubblicato un video sul ciclo in Reborn e ha indicato la Beta 1.2.1. A novembre ha fatto riferimento a questo post e al cambiamento nell’originale. L’archivio contiene un link a YouTube, ma la registrazione non è stata verificata. Il 1 dicembre il link è apparso su Discord. Il 6 dicembre è stata annunciata in Reborn una modifica alla pescata con la mano piena (DC13, DC23). Come prova video servono una mano visibile, il cimitero e una Profezia effettiva nello stesso tratto di filmato.

**Aperto**　[L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk1f2x/) · [L08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1x49ded/bug_otk_leafwater_blessing/) · [L09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1y69nlo/game_exploit_with_fix_suggestion_leafwater/) · [L05 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-1)

### 908 · Che cosa è limitato esattamente?

Risolta per il client tardo. Attacco, Salute e costo di una carta si fermano a 999 (vedi B-811). La magicka di un giocatore nel codice non ha un limite superiore oltre alla grandezza del numero, un intero con segno a 32 bit (CC07); il fotogramma con 10,199,292 di magicka concorda (P02). La didascalia su 103 miliardi non rientra in un numero di questo tipo e non è confermata dal fotogramma. Altri valori di una carta, come l’Adunata di Capitano di Balmora (P10), non vengono tagliati a 999.

> Serve: gli usi di Bottega di Yagrum (P08) non sono stati cercati nel codice. Che cosa accada quando il numero va in overflow è stato descritto soltanto da un giocatore nel 2018 (H88).

**Risolta**　[P02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12nm8zy/maximum_magika_maximum_power/) · [P08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17po5rh/workshops_cringe_but/) · [P10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1eb2fav/new_otk_clan_stupid_record/) · [H88 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/a5n6n9/) · [CC07](TESL_client_code.txt)

### 909 · Reborn · La prova di Solo_mag con Maestro Rinnegato ed Esilio

Il 23 dicembre 2026 Solo_mag ha confermato di aver registrato personalmente DC19 in Reborn. L’episodio è escluso dalle prove sull’originale. Fulmine cambia le statistiche del bersaglio da 3/5 a 3/1. La Salute dell’avversario scende da 26 a 22. La carta Esilio viene giocata tramite Profezia. Al secondo 13 Maestro Rinnegato è già in mano, il bersaglio è ancora in gioco. Entro il secondo 15 il bersaglio è scomparso, e l’avversario è a 18. Due volte 4 è coerente con Cercatore di Guai, che reindirizza al proprio controllore i danni che subisce. Il risultato riguarda soltanto la build di Reborn mostrata. Il suo numero è sconosciuto. Non si può determinare quando il server abbia calcolato il secondo danno. La distruzione tramite Giavellotto Perforante di DC07 resta una questione separata.

**Soltanto in Reborn**　[DC19 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455611165399846954) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC20 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1476310733179588679) · [DC21 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1487865895358566550)

### 910 · Quale materiale risolverebbe la disputa su Maestro Rinnegato?

Cercare una registrazione datata dell’originale con Fulmine su un Cercatore di Guai 3/5 a 26 di Salute, con la runa a 25 intatta e un bersaglio vivo dopo la prima istanza di danno. La variante con Esilio verifica il ritorno, Giavellotto Perforante verifica la morte, il Silenziamento verifica la perdita del testo. Con il bersaglio a 3/1 e il suo controllore a 22, il mantenimento del secondo danno significa la morte di Cercatore di Guai e 18 di Salute; l’annullamento lascia 3/1 e 22. Escludere Protezione, prevenzione e altre fonti di danno. Quando entrambi i modelli consentono lo stesso esito, la partita non stabilisce come venga costruita la coda.

**Aperto**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC22 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456345004229263552) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479)

### 911 · Entrambi i giocatori subiscono danni mortali

Entrambi i giocatori a 0 o meno per un solo effetto. Per il client 2.10–2.11 lo stabiliscono due test registrati: perde chi ha la Salute finale più bassa, e a parità di Salute ha vinto il giocatore che ha causato l’effetto nel proprio turno (104.6a). I racconti dei giocatori dal 2016 concordano per lo più (E376, E278, E188). Tre punti sono aperti. Primo, la parità di Salute nel turno dell’avversario di chi ha dato inizio: un racconto dice che ha vinto il giocatore di cui era il turno (E189). Secondo, il client prima della 2.0: i racconti si contraddicono tra loro (H84, E12, E13, E65, E372). Terzo, il pareggio: il client ha un testo per esso (E33) e il suo codice ha una fine della partita senza vincitore, ma la parte che la richiamerebbe non è nel client (CC05). B-935 è unita a questa voce.

> Serve: una registrazione del client tardo in cui Alit Afflitto o Manto Infuocato agisce nel turno dell’avversario a parità di Salute; una qualsiasi registrazione prima della 2.0 in cui chi ha dato inizio ha meno Salute; una qualsiasi registrazione della schermata “PAREGGIO”.

**Aperto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [X09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [X10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/qwuame/) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [H85 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/aev0tz/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E188 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/718511233501888632) · [E189 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1138445605656604753) · [E312 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/330598359012474884) · [E313 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/366232425489104896) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176) · [E411 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/210579091789840406) · [CC05](TESL_client_code.txt)

### 912 · Che cosa dimostra un tabellone vuoto dopo Una Nuova Era?

Un tabellone vuoto è compatibile con l’assenza di evocazione e con un’evocazione avvenuta prima del rimescolamento. Per distinguerle servono la cronologia delle evocazioni, un posto disponibile, un costo effettivo di 11 e un bersaglio a costo 11 confermato nel mazzo prima dell’azione. Se l’unico Guardiano Ayleid è in gioco, una ricerca anticipata non lo troverà. Controllare anche se appare un Involtino Dolce, anche per poco (A-1004). Per Umaril la condizione è l’uscita dal gioco in sé. Il suo ritorno come creatura Silenziata durante la stessa azione verifica un evento diverso. L’azione data da Accademia di Winterhold all’11º utilizzo è una selezione separata da un gruppo di carte diverso.

**Nota di metodo**　[V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/)

### 913 · Che cosa controllare in una registrazione di Predone di Haafingar?

Nella discussione di un video di Justin Larson, intorno a 28:00, si sostiene che a 18 di Salute un attacco abbia superato la soglia di 15, che il Frangialba ricevuto abbia distrutto Templare Irrequieto e che la cura abbia riportato l’avversario a 18. Poi un altro colpo avrebbe attivato di nuovo la stessa soglia. Che cosa serve: il numero di rune, entrambe le pescate, l’icona della zona e la fonte di ciascun oggetto. Si tratta della vecchia Arena del Caos, e la build è sconosciuta. Il link porta a un resoconto.

**Aperto**　[Y33 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ohe705/) · [Y32 · Original](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-july-monthly-card)

### 914 · Quale risultato distinguerebbe un effetto annullato da una catena interrotta?

A 26 di Salute un colpo da 1 lascia 25. Se una delle cinque copie di Razziatrice Implacabile è stata rimossa da una carta con Profezia, cinque punti aggiuntivi porterebbero la Salute a 20, e quattro lascerebbero 21. A 24 subito dopo il colpo, con la runa a 25 già distrutta, entrambi gli esiti distruggono la runa successiva. Per verificarlo da un video, contare la Salute prima della risposta successiva, ed escludere cure, altri danni e prevenzione. Per un Silenziamento da una runa dopo la 2.10 vale A-504. Giavellotto Perforante ed Esilio richiedono osservazioni proprie.

**Deduzione**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y34 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/k7b1cw/) · [V14 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=512s) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/)

### 915 · Che cosa è sopravvissuto al ritorno di Sole-di-Ombra?

L’ipotesi “è rimasta solo l’animazione” non spiega la libera scelta di un’azione e la bruciatura proprio della carta scelta. Tuttavia, sia un’Evocazione separata conservata sia un elenco di effetti salvato quando è stata giocata Rivolta di Ulfric danno questo risultato. Lo spezzone inizia dopo il ritorno. Un’osservazione fatta durante la partita conferma la ricostruzione ma non sostituisce un fotogramma della Controevocazione. Il registro a 00:26 mostra Therana e Rivolta di Ulfric, mentre il bersaglio attuale è Guida dei Rinnegati. Il riesame della 0.19 spiega la discrepanza: il registro mostra la precedente giocata normale di Sole-di-Ombra. Durante la catena attuale non cambia, ed è riscritto per intero a 01:13,5. Che la catena venga registrata solo quando termina è una deduzione. Vedi A-630. A 01:13 la richiesta di Controevocazione viene annullata. Qui non c’è una prova ripetuta. Per controllare l’ordine, serve un segmento precedente di questa partita. Per la disputa When/After serve un episodio diverso (B-910). Un link a uno specifico allegato di Discord non è stato stabilito.

**Aperto**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [Z04 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456316172764057771) · [Z05 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467122602660331574) · [Z06 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467131414138061044) · [Z18 · October 2020 reward](https://bethesda.net/en-US/news/the-elder-scrolls-legends-october-2020-monthly-reward-card) · [Z19 · OBS release date](https://obsproject.com/blog/obs-studio-27-released)

### 916 · Guardiana dei Sussurri e il ritorno di una creatura Silenziata

Stabilito per il client tardo da una registrazione (V26, pubblicata il 13.09.2022). Guardiana dei Sussurri è in gioco, e il suo testo “Other friendly creatures are immune to Silence” è leggibile. Umaril viene distrutto nella zona destra e torna in quella sinistra con il suo testo completo, Guardia e nessun segno di Silenziamento. Dopo una seconda distruzione torna nella zona destra, di nuovo senza Silenziamento. Poi la stessa Guardiana riceve il Silenziamento. La terza volta Umaril compare con Guardia, e circa 0,6 s dopo gli viene applicato il Silenziamento. Quindi la protezione si estende all’Umaril tornato, e il Silenziamento è un passo separato dopo l’ingresso. La regola è 704.5b.

Limiti. Il 10 ottobre 2019 un giocatore ha segnalato il contrario (K04), senza una registrazione; il conduttore di TES MEISTERS ha descritto la protezione il 1 dicembre 2019 (V35). Non è noto se il comportamento sia cambiato tra queste date o se la segnalazione descriva una posizione diversa. La patch 2.15 corregge Trasforma e non menziona Guardiana dei Sussurri. Un controllo sui fotogrammi di quell’episodio mostra un 6/3 che torna nell’altra zona almeno quattro volte senza Silenziamento, e un effetto simile al Silenziamento soltanto dopo che muore una creatura adiacente; i nomi delle carte sono dati soltanto dalla didascalia (E133).

**Osservazione**　[K04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/) · [V26 · YouTube](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K14 · Catalogue](https://tesl-decks.com/en/cards/keeper-of-whispers-jl) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V35 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s) · [E133 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s)

### 917 · Paladino di Auridon otterrà Prosciugamento prima del Duello?

L’ottenimento di Prosciugamento dopo il Silenziamento è analizzato in B-922. Per determinare il momento della cura in una partita d’archivio, cercare la prima Azione del turno senza un Prosciugamento precedente. Schiaccia il Rammollito manda un Paladino di Auridon 4/4 contro una 4/5 senza Protezione né altri effetti. All’avversario resterà una 4/1, e Paladino di Auridon morirà. Con un Prosciugamento anticipato e una cura normale durante il proprio turno, il giocatore guadagnerà 4 di Salute. Una cura pari a zero è ambigua senza un confronto con un combattimento a cui Paladino di Auridon sopravvive e con una morte in cui Prosciugamento era già presente. Anche un +4 dimostrerà che Prosciugamento era stato ottenuto al momento del colpo, non che l’abilità sia stata eseguita dopo la morte. Un fotogramma simile non c’è ancora.

**Aperto**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/fyu3e7/) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action)

### 918 · Come controllare il danno di Fattucchiera di Lillandril quando muore

Fattucchiera di Lillandril infligge il suo danno quando muore per la stessa azione? Le segnalazioni si contraddicono: sì per il client di marzo 2018 (H86); no quando è Rinascita Oscura a sacrificarla, sia nel vecchio client (E318) sia a dicembre 2018 (E17). Sono tutte parole senza una registrazione.

> Serve: una registrazione successiva alla 2.11: Schiaccia il Rammollito con una sola Fattucchiera di Lillandril 5/4 contro un 4/6, senza altri effetti, lontano da una runa. La Fattucchiera muore; guardare se l’avversario perde 1 di Salute.

**Aperto**　[J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E318 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/369625372787998722)

### 919 · Una runa e due soglie di Attacco

Negozio del Lestofante (When), Nuota-di-Notte (After) e Carnefice di Morthal (When una runa viene distrutta) possono reagire a una sola carta gratuita. Il danno di Negozio arriva prima dell’effetto dell’azione (602.4c), ma la Profezia per la runa è stata offerta soltanto dopo quell’effetto (E29). L’ordine di Nuota e Carnefice rispetto alla Profezia non è stabilito.

> Serve: una registrazione: un Nuota-di-Notte 2/2 e un Carnefice di Morthal 2/4 sotto uno stesso giocatore, una Protezione Minore gratuita, l’avversario a 26 con la runa a 25 intatta, e un Nix-Hound che esce da quella runa. Quale dei due esso Imprigiona mostra quale bonus c’era già.

**Aperto**　[J10 · Catalogue](https://tesl-decks.com/en/cards/morthal-executioner-kQ) · [J11 · Catalogue](https://tesl-decks.com/en/cards/nix-hound-lA) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [J16 · Before 1.64](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-lane-effects-and-prophecies) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg)

### 920 · Maestro Rinnegato e due ragioni di un danno mancante

Perché a volte Maestro Rinnegato non ripete il danno: il bersaglio può essere morto prima, oppure lo stesso Maestro può essere uscito dal gioco. Una segnalazione di bug del 2019 dice che non ripete mai Tempesta di Fuoco (H89), senza dire chi sia sopravvissuto. Vedi anche B-910.

> Serve: una registrazione con un solo bersaglio come Cercatore di Guai (B-910), oppure un danno di massa in cui si veda che un bersaglio con 4–6 di Salute ne ha persi 3 prima che Maestro Rinnegato uscisse. Considerare separatamente il Silenziamento e il ritorno.

**Aperto**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [J15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cq1miw/) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [H89 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ajfd2j/)

### 921 · Come leggere i danni nei vecchi video

L’ordine di Negozio del Lestofante e Fattucchiera di Lillandril è stabilito. Prima della 2.11 una singola Fattucchiera infliggeva 2 per azione e Negozio 1, quindi i due colpi sono di grandezza diversa. In una registrazione pubblicata ad aprile 2019 viene giocata una Maledizione gratuita con l’avversario a 14 di Salute: Negozio lascia 13, la creatura riceve poi −1/−1, e Fattucchiera lascia poi 11 (E27). In una registrazione pubblicata a maggio 2019 viene giocata una Debilitate gratuita con l’avversario a 15: Negozio lascia 14, le creature vengono indebolite e due muoiono, e Fattucchiera lascia poi 12 (E28). La regola è 602.4c. In una registrazione pubblicata a settembre 2019, dopo la 2.11, due Negozio del Lestofante colpiscono allo stesso modo prima di Debilitate; lì Fattucchiera non è in gioco (E30).

Il posto della runa resta aperto. In E27 la runa a 10 si spegne subito dopo il colpo di Negozio, prima che si veda il risultato di Maledizione, e Fattucchiera colpisce più tardi. In E29 due Negozio del Lestofante abbassano la Salute dell’avversario da 26 a 24 con una Cruel Firebloom gratuita, la runa a 25 resta accesa finché non arriva il danno dell’azione, e soltanto allora viene offerta una Profezia; l’avversario gioca Shrieking Harpy. Lì Fattucchiera non è in gioco. Serve una registrazione in cui Negozio rompe una runa con una Profezia e Fattucchiera è in gioco.

Il posto della runa si può leggere dalla Salute. L’avversario ha 26 di Salute e una runa intatta a 25, Negozio del Lestofante e Fattucchiera di Lillandril sono in gioco, e viene giocata una sola azione gratuita senza danno proprio. Se la Salute è 25 alla finestra della Profezia, la finestra si è aperta prima del colpo di Fattucchiera; se è 23, dopo. Dopo la 2.11 Fattucchiera infligge 1, e il secondo numero è 24. In V29 l’ordine in cui sono elencati Negozio e Fattucchiera cambia già nell’introduzione. In V27, V28 e V30 le parole Bufera e Fattucchiera in uno stesso video non stabiliscono di per sé la presenza congiunta nel momento richiesto.

**Osservazione**　[V27 · YouTube](https://www.youtube.com/watch?v=R1f7U2MAruE&t=120s) · [V28 · YouTube](https://www.youtube.com/watch?v=9D2AdO0jBfY&t=948s) · [V29 · YouTube](https://www.youtube.com/watch?v=MW1IdvT0RS8&t=33s) · [V30 · YouTube](https://www.youtube.com/watch?v=8hlkEloguF8&t=215s) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [J14 · Catalogue](https://tesl-decks.com/en/cards/lightning-bolt-jH) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 922 · Paladino di Auridon · che cosa distingue il Silenziamento

Secondo la testimonianza di Solo, in TES MEISTERS Paladino di Auridon ottiene Prosciugamento dopo il Silenziamento. L’episodio con questo fotogramma non è ancora stato identificato. V31 e V32 contengono consigli sul Silenziamento delle proprie creature; i sottotitoli non contengono conferme di questa combinazione. Se la prima azione del turno applica essa stessa il Silenziamento a Paladino di Auridon e poi è visibile un nuovo Prosciugamento senza altre fonti, il semplice modello “When dà il bonus prima dell’azione, una volta” predice un risultato errato. Con il bonus dato e il Silenziamento applicato contemporaneamente, anche l’ordine di A-409 lascerebbe la carta senza Prosciugamento. Sono possibili una registrazione anticipata con assegnazione tardiva del bonus, o un ordine speciale per questa carta. Controllare la presenza di Prosciugamento prima e dopo, la scomparsa del testo originale e l’assenza di una seconda azione. La questione separata sul momento del Duello resta in B-917.

**Testimonianza di Solo · ricerca nei fotogrammi**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [T02 · Patch archive](https://legends-decks.com/archives/30854) · [V31 · YouTube](https://www.youtube.com/watch?v=30TjfGUsYl4&t=22s) · [V32 · YouTube](https://www.youtube.com/watch?v=-z-8Ye7s8hI&t=85s)

### 923 · Cuoco Sanguinario · doppio Silenziamento

In TES MEISTERS n. 12 a 01:37 il conduttore cita TESLA175 dai commenti al n. 11. Prima il Silenziamento rimuove un bonus da una creatura, poi colpisce Cuoco Sanguinario. Secondo la segnalazione, Cuoco Sanguinario mantiene il bonus che ha ottenuto. Questa è una testimonianza singola. Silenzia è adatta in base al suo testo; va identificata nel fotogramma. Se la creatura nemica perde un bonus +3/+0, allora per un Cuoco Sanguinario originariamente 2/2 senza altri effetti si possono distinguere due totali. Con un bonus immediato e la sua successiva rimozione, resterà 2/2. Con il bonus applicato dopo il Silenziamento, il risultato sarà 5/2. Il secondo esito consente anche un’elaborazione congiunta di entrambi i bersagli con il bonus dato in seguito. La scelta dei bersagli non data di per sé l’applicazione degli effetti. A differenza di Paladino di Auridon, qui la condizione When sorge quando le statistiche cambiano all’interno dell’azione. Anche la scadenza del bonus di un’altra carta potrebbe aver prodotto l’aumento, quindi serve un fotogramma prima della fine del turno. I controlli sui fotogrammi di registrazioni del 2019–2021 mostrano un singolo effetto −1/−1 che dà a Cuoco sia +1 di Attacco sia +1 di Salute (E108, E107). Nel video V11 stesso, a 02:04, un’azione con due bersagli lascia un 14/10 nemico a 1/1 con Silenziamento, e il 2/2 del giocatore, chiamato Cuoco dalla didascalia, finisce a 15/11 (E109): l’aumento è mantenuto, anche se non si legge se Cuoco abbia ricevuto il Silenziamento.

**Parlato e commento · calcolo di esempio**　[V33 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=97s) · [V34 · YouTube](https://www.youtube.com/watch?v=a9UGY1eV37s&t=0s) · [TM01 · Catalogue](https://tesl-decks.com/en/cards/bloody-hand-chef-yl) · [TM02 · Catalogue](https://tesl-decks.com/en/cards/mute-yq) · [TM03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [T04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dx25h6/) · [E108 · YouTube](https://www.youtube.com/watch?v=1ohO2h8sc_c&t=813s) · [E107 · YouTube](https://www.youtube.com/watch?v=tI9e5hpg2Uw&t=213s) · [E109 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=124s)

### 924 · Due copie di Umaril · quando è disponibile il sacrificio per Tradimento

Nell’episodio del 13 ottobre 2020 il conduttore descrive un Umaril per parte. Dopo Una Nuova Era entrambi finiscono presso il giocatore che l’ha giocata. Il conduttore parla di sacrificarne uno per un’azione ripetuta tramite Torre Fungina. Questa è una descrizione anteriore a X05. Se il menu di Tradimento consente di scegliere proprio l’Umaril tornato, esso è disponibile già alla scelta del sacrificio, prima che la ripetizione sia eseguita. Per verificarlo, cercare posti vuoti nelle zone, entrambe le carte prima dell’azione, l’evidenziazione dei sacrifici consentiti e la scomparsa della carta scelta. L’identità delle istanze e la presenza di copie nel mazzo non possono essere stabilite dal parlato. Per Cantore di Akatosh la condizione è legata alla giocata di un’azione, per Umaril all’uscita dal gioco. Un confronto tra V11 e V37 non stabilisce una priorità generale di When su After. Un controllo sui fotogrammi dell’episodio mostra che dopo Una Nuova Era due Umaril 6/3 con Silenziamento compaiono nella zona destra del giocatore che l’ha giocata; la richiesta di Tradimento arriva soltanto dopo che entrambi sono tornati, un Umaril tornato è idoneo, e dopo la copia di Tradimento nessuno dei due torna (E92). Non si può dire quale dei due fosse quello dell’avversario.

Sugli oggetti delle creature prese da Una Nuova Era un giocatore ha scritto a dicembre 2024 che vanno nel cimitero del giocatore che le ha prese, non del proprietario precedente (E210). La sua schermata mostra un cimitero che contiene oggetti, ma non di chi sia, non Una Nuova Era e non il furto, quindi l’affermazione poggia soltanto sulle sue parole.

**Osservazione fotogramma per fotogramma · limiti indicati**　[V37 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=60s) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [E92 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=84s) · [E210 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1323781456668917840)

### 925 · Tradimento e Therana · due abilità After alla prima giocata

Nell’annuncio di Bethesda la condizione di Tradimento inizia con After you play this action. Therana ha After you play an action. Per un’azione con Torre Fungina entrambe le condizioni si riferiscono a una sola giocata. Se il giocatore sacrifica Therana, la sola parola After non basta per predire se tre copie andranno nel mazzo. La patch 2.6 offre un punto di riferimento separato. Dopo che l’unica creatura alleata è trasformata tramite Traffici di Barilzar, il suo risultato può essere sacrificato per trasformare un nemico. Quindi per questa decisione conta la posizione dopo il primo effetto. La patch non definisce l’ordine tra due abilità After. Nello spezzone V25 Therana non viene sacrificata, ma l’ordine è visibile: tre copie di Rivolta di Ulfric vanno nel mazzo dopo l’effetto dell’azione e prima della richiesta di Tradimento, e dopo l’effetto della copia di Tradimento Therana si attiva ancora una volta. Vedi A-630. Una registrazione di agosto 2024, il video V13 controllato fotogramma per fotogramma, mostra copie di un’azione giocata mentre è in gioco una creatura 5/10, ritenuta Therana, e nessuna dopo che quella creatura è sacrificata per Tradimento e l’azione viene ripetuta (E106). Il nome della creatura e il contatore del mazzo non sono visibili, e i fotogrammi non escludono che una ripetizione di Tradimento non sia una giocata per essa. Una registrazione di dicembre 2024 mostra che Speaker Terenus, creato da Traffici di Barilzar, non dà un’azione per quella giocata e ne dà una dopo la ripetizione di Tradimento (E91).

**Regola ufficiale e suoi limiti**　[BT01 · Houses of Morrowind announcement](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Houses of Morrowind release](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [V25 · Video](../en/TESL_Sun_in_Shadow.html) · [E106 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [E91 · YouTube](https://www.youtube.com/watch?v=PRsZX6i7Ytc&t=2306s)

### 926 · Torre Fungina · una verifica tramite il danno mortale esatto

Nella soluzione scritta X08 l’avversario ha 21 di Salute. Therana attacca per 3 nel passo 12. Artigiana dell'Impero Orientale parte con 1 di Attacco. Riceve quattro bonus diretti da Benedizione di Leafwater nei passi 1, 6, 7 e 15. Dai 16 passi escludiamo la creatura nel passo 3 e i due attacchi nei passi 12 e 16. Restano 13 giocate di azioni. Otto giocate senza ripetizioni danno ad Artigiana dell'Impero Orientale otto bonus. Altri cinque spettano alle ripetizioni nei passi 5, 7, 9, 11 e 14. Otteniamo 1 + 4 + 8 + 5 = 18 di Attacco. Insieme all’attacco di Therana questo arriva esattamente a 21. Se gli effetti delle carte sono ripetuti, mantenendo i quattro bonus diretti di Benedizione di Leafwater ma togliendo le reazioni di Artigiana dell'Impero Orientale alle ripetizioni, ne escono solo 16 danni. Questo è un calcolo dal percorso pubblicato con statistiche normali e nessun altro bonus. In una registrazione servono 18 di Attacco prima del colpo e la conferma del percorso.

**Ricostruzione da una soluzione**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [BT08 · Catalogue](https://legends-decks.com/archives/30286) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s)

### 927 · Che cosa misurare quando Therana è sacrificata

In X08 Therana è sacrificata a Forza Inesorabile. Prima del passo 13 ci aspettiamo 14 di Attacco su Artigiana dell'Impero Orientale, dopo la Forza Inesorabile ripetuta 16, dopo l’ultima Benedizione di Leafwater 18. Per Therana stessa, confrontare la dimensione del mazzo immediatamente prima del passo 13, nella finestra del sacrificio e dopo il passo 14 prima di Benedizione di Leafwater. Se non ci sono altri spostamenti, un aumento di 3 prima della scelta dimostrerà che le copie sono già nel mazzo. Se la dimensione del mazzo non è visibile tra le giocate, un aumento finale di 3 non determinerà il momento della registrazione. Un aumento pari a zero con due abilità Urlo contate escluderà l’assenza di una ripetizione come unica causa. Per il turno completo, considerare separatamente la pescata di Mentore Barbagrigia e i ritorni di Benedizione di Leafwater dal cimitero. DC08 mostra Therana potenziata fino a 4/9 e un bonus a un’altra creatura dopo che lei lascia il gioco. Nella linea scritta il sacrificio è accompagnato da un Urlo senza un tale bonus. Le prove di queste fonti non devono essere cucite in un’unica sequenza. In V25 entrambi i rimescolamenti di Therana sono visibili dall’animazione, ma la dimensione del mazzo dopo 00:30 non è mostrata, quindi l’aumento non è stato misurato.

**Criteri per la verifica di una registrazione**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT06 · Catalogue](https://tesl-decks.com/en/cards/greybeard-mentor-hC) · [BT07 · Catalogue](https://tesl-decks.com/en/cards/dragon-aspect-eJ) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 1003 · Quali Atronach sono usciti a caso

Per Evocatrice di High Rock (in mano) e Rifugio della Gilda dei Maghi (in gioco) i giocatori nel 2019 hanno elencato Atronach della Fiamma, Atronach del Gelo e Atronach della Tempesta. Per ciascun effetto questo è un elenco di lavoro. Un solo caso confermato in cui venga dato un Atronach della Carne, un Atronach della Lava o un altro Atronach confuterebbe la completezza del terzetto corrispondente per quella versione. Finora non esiste una tabella ufficiale esaustiva né dati sul fatto che le probabilità siano uguali.

**Osservazione**　[Y03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/c2jiej/) · [Y05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dep72w/) · [Y06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e3ok46/) · [Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y09 · Catalogue](https://tesl-decks.com/en/cards/mages-guild-retreat-kd) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types)

### 1006 · Verificare la direzione

Un giocatore ha segnalato che Richiama Drago ha evocato Paarthurnax. La domanda inversa resta aperta. Per confermare che Paarthurnax stesso dia Richiama Drago, bisogna vedere l’origine dell’Urlo. Il suo mancato arrivo in diverse partite distingue male tra un divieto e un esito raro. Allo stesso modo, le segnalazioni di Visione del Decimo Occhio al posto di Una Nuova Era all’undicesimo utilizzo di Accademia di Winterhold riguardano solo Accademia di Winterhold. Una segnalazione precoce del 18 luglio 2019 (V40) fornisce il risultato di base precedente alla comparsa di Una Nuova Era. V12 e X07 concordano con essa. Le osservazioni non consentono di scegliere tra un elenco invariato e una restrizione delle carte disponibili.

**Osservazione**　[Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/f1rxo4/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/) · [V40 · YouTube](https://www.youtube.com/watch?v=4gkvrRWJM4o&t=69s)

### 928 · Protezione: che cosa distingue When e After

Serve una registrazione in cui la reazione alla distruzione di una Protezione possa cambiare l’esito dello stesso evento. Un combattimento normale non è adatto: secondo 504.2 i partecipanti infliggono danni contemporaneamente, e il raddoppio dell’Attacco di Stregone di Iliac non incide sull’esito dello scambio. È adatto un effetto di due istanze di danno consecutive su Campione di Shornhelm con Protezione. La prima istanza rimuove la Protezione, la seconda non è inferiore alla sua Salute attuale ed è inferiore alla sua Salute con il bonus +3. Se Campione di Shornhelm è sopravvissuto, il bonus è arrivato tra le istanze. Controllare la versione del client e il testo della carta nel fotogramma. Servono registrazioni precedenti alla 1.66 e successive. Lo stesso esito è compatibile con una modifica redazionale, ma non la dimostra. Un esito diverso mostrerebbe che la parola ha cambiato il comportamento. Nei fotogrammi esaminati delle registrazioni del 2023 di Solo_mag non è stato trovato un episodio simile. La voce Protezione del glossario del client al 23.04.2023 non indica il momento della reazione.

La patch 1.63 spiega la parola After su queste carte come un chiarimento: “to help clarify the proper timing of breaking a Ward”. Il cambiamento di comportamento nella stessa voce riguarda soltanto Ahnassi. La patch 1.66 ha rimesso When senza una spiegazione. Questo parla a favore di un cambiamento redazionale, ma non lo dimostra.

Una segnalazione su Steam del 04.07.2017, quando il testo di Evocatore Bretone aveva After, descrive un caso affine: Evocatore attacca Bruto delle Terre di Cenere, la Protezione viene rotta, e l’abilità di Bruto infligge 3 danni e uccide Evocatore prima che l’Atronach sia evocato (E18). Se la segnalazione è accurata, sotto After la reazione alla Protezione veniva dopo l’abilità avversaria; non c’è una registrazione. Per il testo con When, dalla 1.66 in poi, la stessa coppia non è stata trovata.

**Aperto**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E18 · Steam](https://steamcommunity.com/app/364470/discussions/1/1368380934290860184/)

### 929 · La fonte di After deve restare in gioco?

La fonte di un’abilità After deve essere ancora in gioco quando l’abilità si risolve? Prove per il sì: uno sviluppatore ha scritto a ottobre 2019 che Hannibal Traven deve sopravvivere all’azione per impararla (N08); segnalazioni su Fattucchiera di Lillandril (E17) e Cantore di Akatosh (E158, E302). Prove per il no: una segnalazione di marzo 2018 su Cantore e Speaker Terenus (H86), prima che a Cantore fosse dato il tempismo After nella 2.4. Lo sviluppatore parla di una sola carta, quindi non viene scritta una regola generale. Il client ha un metodo per cui ogni abilità tranne Ultimo Respiro richiederebbe la presenza in gioco, ma nulla nel client lo richiama (CC03).

> Serve: il client originale dalla 2.4 in poi: Cantore di Akatosh in una zona piena, l’altra zona piena, un’azione distrugge Cantore, e si sa che nel mazzo c’è una creatura dello stesso costo. Per la famiglia delle rune: una Profezia che distrugge o riporta in mano Razziatrice Implacabile.

**Aperto**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [A03 · 1.68.0](https://legends-decks.com/archives/31059) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E158 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/579696991618203649) · [E302 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/510828243885228042) · [N08](https://web.archive.org/web/20191020225130/https://twitter.com/wrapter/status/1185967576712712192)

### 930 · Maestro dei Ladri e Colpo Rapido nella 1.64

La voce della 1.64 può essere presa per un argomento sul destino di un effetto dopo che la sua fonte ha lasciato il gioco. Riguarda un’altra cosa. Maestro dei Ladri consente in modo continuo alle creature con Furto un attacco aggiuntivo. Colpo Rapido dà a una creatura un attacco aggiuntivo per mezzo di un’azione. Prima della correzione, la rimozione di Maestro dei Ladri tramite Profezia privava la creatura anche dell’attacco che Colpo Rapido aveva dato. Si tratta di un’interazione tra due permessi di attaccare. La voce non riguarda i tempi di When e After né la regola 603.4.

**Avvertenza**　[H14 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 931 · Abbandono sotto Vivec

Risolta: un giocatore sotto Vivec che abbandona perde. Nel codice del client l’abbandono termina subito la partita; non viene cercata alcuna protezione dalla sconfitta (CC05, versioni 2.5.2 e 2.17.0). Una registrazione del 2019 è coerente con questo: una sconfitta sotto un Vivec con lo stato Esaltata e 39 di Salute (E32). La causa non vi è mostrata; in base alle parole dell’autore e alla nota della patch 2.5 (E36) si è trattato probabilmente di un abbandono automatico. La risposta poggia sul codice.

> Serve: nulla. Non è stata trovata una registrazione di un abbandono scelto dal menu sotto Vivec.

**Risolta**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [E32 · YouTube](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E33 · Client text](TESL_client_strings.txt) · [CC05](TESL_client_code.txt)

### 932 · La protezione di Vivec sotto danni mortali simultanei

La regola 104.6 non è stata osservata per il caso in cui entrambi i giocatori abbiano raggiunto 0 o meno e Vivec sia in effetto per uno di loro. Serve una registrazione: Alit Afflitto o Manto Infuocato, entrambi i giocatori a portata di danni mortali, uno di loro ha Vivec e una creatura con lo stato Esaltata.

**Aperto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [PZD08 · D08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

### 933 · Jarl Balgruuf e l’ordine dell’inizio del turno

Che Jarl Balgruuf vinca contro Vivec lo dicono giocatori che l’hanno provato o hanno perso così (H80, H81, E31) e la wiki di riferimento; non c’è una registrazione (104.4d). Non si sa che cosa venga per primo all’inizio del turno: il controllo di Jarl Balgruuf, la pescata da un mazzo vuoto o il danno di Alit Infetto. Una segnalazione dice che tali effetti procedono uno per uno e che una vittoria nel mezzo ferma il resto (E12).

> Serve: una registrazione dell’inizio di un turno di questo tipo.

**Aperto**　[H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [W02 · Catalogue](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H80 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [H81 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E31 · Steam](https://steamcommunity.com/app/364470/discussions/0/1692669912387551036/)

### 934 · Pescata senza rune: una condizione separata o Salute 0

Due dei tre casi trovano risposta nel codice del client (CC02); per il primo c’è anche una fonte esterna a esso. Una pescata da un mazzo vuoto senza rune porta la Salute a 0 anche se il giocatore si era curato molto al di sopra (la descrizione di un video del 2017 dice lo stesso, E44). Sotto Vivec la Salute positiva diventa 0 e la Salute negativa non cambia. Il terzo caso è aperto: se Il Cuore Meccanico salvi il giocatore da una tale pescata. Secondo la segnalazione di un giocatore si è attivato quando The Ultimate Heist ha portato a 0 un giocatore senza rune (E14), ma l’istruzione del Cuore stesso è un dato della carta che non è stato letto.

> Serve: una registrazione di una pescata da un mazzo vuoto senza rune con Il Cuore Meccanico in gioco.

**Aperto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H26 · 2.9](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H78 · YouTube](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [H79 · YouTube](https://www.youtube.com/watch?v=fBi3BqqJ3_4) · [H92 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9tbr8q/) · [E02 · YouTube](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [E14 · Steam](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E44 · YouTube](https://www.youtube.com/watch?v=RDUmDUo3Dig) · [E33 · Client text](TESL_client_strings.txt) · [E362 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/242747571326550017) · [CC02](TESL_client_code.txt)

### 935 · La regola della sconfitta simultanea è cambiata tra un client e l’altro?

Unita a B-911: se la regola sia cambiata tra il client precedente alla 2.0 e quello successivo è il secondo punto aperto di quella voce, e il pareggio è il terzo.

> Serve: vedi B-911.

**Unita a B-911**　[H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E372 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/290572905836969985) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176)

### 936 · D11: il Granchio del Fango Mordicaviglie tornato nel client dalla 2.0 in poi

Stabilito per il client 2.0, ottobre 2018, da una registrazione (E01). In Rivolta di Ulfric sul tavolo di questo enigma il Granchio riportato in mano non infligge danni: colpisce soltanto il Granchio rimasto, e la Salute dell’avversario passa da 12 a 11. La Guida dei Rinnegati riportata in mano esegue invece la sua Evocazione: la freccia di selezione parte dalla mano. L’autore scrive che questo è diverso dal vecchio client.

Confronto con le osservazioni precedenti. Le registrazioni di aprile e giugno 2018 sono del client precedente alla 2.0, dove i Granchi infliggono il loro danno dopo tutte le richieste, e da quella di aprile si deduce che anche il Granchio riportato in mano infligge il suo danno (A-632). La segnalazione di ottobre 2018 secondo cui alla soluzione mancava 1 concorda con E01, anche se il suo autore non ha indicato il passo fallito. La nota di UESP del 13.06.2022 dice che una creatura riportata in mano attiva ancora la sua Evocazione dalla mano, ma il suo esempio è Guida dei Rinnegati (H77), e per Guida la registrazione concorda.

Limiti. L’autore definisce il comportamento un bug. La patch 2.3 del 01.11.2018 nomina soltanto l’Evocazione con bersaglio, e non si sa se Granchio sia stato corretto in seguito: non è stata trovata alcuna registrazione del 2019 o successiva. La soluzione di D11 dà 13 danni nel client precedente alla 2.0; per le versioni successive questo non è confermato. Che cosa stabilisca l’ordine in cui Rivolta di Ulfric esegue le abilità di Evocazione non è visibile; non è la posizione nella zona.

Sull’ordine stesso ci sono affermazioni di giocatori del 2018 e del 2019: Rivolta di Ulfric segue un ordine fisso incorporato nelle creature, mentre Conscription le evoca una dopo l’altra (E138). Nessuno ha indicato l’ordine, e non c’è una registrazione.

Ulteriori affermazioni del 2018, dal client di Dire Wolf, nominano coppie di creature (E270) e una priorità di ogni carta con Nix-Ox per prima, che un giocatore applica anche a Conscription (E271). Sono ricordi, non un test.

**Osservazione**　[H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H77 · Ulfric’s Uprising](https://en.uesp.net/w/index.php?title=Legends:Ulfric%27s_Uprising&oldid=2642138) · [E01 · 20.10.2018](https://www.youtube.com/watch?v=vL63fiSBGEw) · [E270 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/446154361660375041) · [E271 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/481256781373505536) · [E138 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/467338099140067329)

### 937 · Che cosa distingue 605.2 e 605.2b

Artigiana dell'Impero Orientale agisce prima dell’Evocazione della creatura evocata (605.2b) ma tiene conto della Salute che Alleato Stoico ottiene dalla propria Evocazione (605.2). O una tale Evocazione con bersaglio viene dopo un semplice cambiamento delle statistiche, oppure la correzione della 2.14 ha cambiato soltanto ciò che il controllo di Artigiana guarda. Il testo della patch è più vicino alla seconda ipotesi. Segnalazioni precedenti alla 2.14 mostrano che carte simili si comportavano in modo diverso (H87), il che parla a favore di un ordine impostato carta per carta.

> Serve: una registrazione in cui sia visibile l’ordine tra il bonus proprio della creatura e il bonus di Artigiana dell'Impero Orientale.

**Aperto**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H69 · S10, recording](https://www.youtube.com/watch?v=k8si48VnEbk) · [H87 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cx3p2b/) · [E162 · 1.60](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E319 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154) · [E403 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/212057308723675136)

### 938 · Che cosa manca nelle registrazioni del 2023 di Solo_mag

Sono stati visionati dieci spezzoni, quattro registrazioni brevi e due stream. Non trovati nei fotogrammi esaminati: Cantore di Akatosh, Vivec, Paladino di Auridon, Maestro Rinnegato, Artigiana dell'Impero Orientale, Alit Afflitto in una partita, Protezione sotto due istanze di danno, una carta con Profezia giocata da una runa, la sconfitta simultanea di entrambi i giocatori, una pescata da un mazzo vuoto, una creatura con Caccia al Tesoro, una carta con Uccisione. La descrizione a comparsa a 10:03 della registrazione del 12.04.2023, annotata in precedenza come “Caccia al Tesoro”, appartiene all’oggetto “Mappa del Tesoro” (sullo schermo: «Карта сокровищ»), il cui testo menziona Caccia al Tesoro (sullo schermo: «Охота за сокровищами»); vedi A-632. Queste registrazioni non chiudono le questioni B-910, B-922, B-928, B-929, B-936 e B-937. Gli stream non contengono alcuna partita. Vedi A-629.

Dall’edizione 0.21 le registrazioni del 12.04.2023 e del 13.11.2023 sono state viste fino alla fine. Nella prima, non ogni morte è stata controllata a passi di 0,1 secondi: i sacrifici e parte dei combattimenti sono stati controllati su sei fotogrammi ciascuno. Una mano di più di 100 carte e un tentativo di aggiungere una carta a una mano di 100 non sono presenti nelle registrazioni.

**Nota di metodo**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H59 · 17.04.2023](../en/TESL_Solo_2023.html) · [H61 · 31.01.2023](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H65 · 07.11 and 13.11.2023](../en/TESL_Solo_2023.html) · [H70 · 13.11.2023, hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023, whole](../en/TESL_Solo_2023.html)

### 939 · Tocco Letale si applica ai danni di Evocazione?

Sì. In una registrazione pubblicata il 26.11.2018 Drago Incendiario con Tocco Letale infligge 1 danno con la sua Evocazione a sette creature nemiche. Restano con 2 o 8 di Salute, e tutte e sette vengono poi distrutte con l’effetto verde di Tocco Letale (H73). L’articolo di Bethesda su questo filmato attribuisce il risultato a Tocco Letale (H72). La regola è 800.2a.

La registrazione è stata pubblicata a novembre 2018, e il numero di build non è visibile. Per il client tardo due cose concordano con essa. Il glossario del client dice che Tocco Letale distrugge una creatura danneggiata “through combat or other abilities”. Nella registrazione del 31.01.2023 Drago Incendiario con un Tocco Letale conferito infligge 1 danno a quindici creature, e tutte e quindici muoiono, comprese quelle a cui restava Salute; lì la causa della morte non è nominata sullo schermo.

**Osservazione**　[H61 · Wildfire Dragon](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H72 · Bethesda](https://bethesda.net/en-US/news/top-highlights-of-the-month-november-2018) · [H73 · YouTube](https://www.youtube.com/watch?v=gU_7-ZQXaWM)

### 940 · Quando Madre Notte controlla il contatore

Stabilito per una morte singola. In una registrazione pubblicata il 06.01.2019 l’autore nomina il conteggio ad alta voce: 16. Muoiono due creature nemiche, poi un’altra, e la carta supporto non si attiva. Poi muore una singola creatura, e Madre Notte lampeggia mentre l’animazione della morte è ancora in corso; seguono il danno, la cura e la pescata. Secondo questo conteggio è la ventesima morte. L’abilità non aspetta la fine del turno. La regola è 604.1b.

Limiti. Il contatore non è mostrato nel fotogramma, e poco prima dell’ultima morte l’autore nomina un numero inferiore di uno al conteggio delle morti. Per le morti simultanee restano due letture che dall’esterno appaiono uguali: la condizione è soddisfatta alla ventesima morte e l’effetto viene mostrato dopo il gruppo, oppure il contatore viene controllato dopo l’intero gruppo. In entrambe le registrazioni con un gruppo (H62, H75) l’effetto arriva dopo che tutte le creature del gruppo sono morte.

**Osservazione**　[H62 · Night Mother](../en/TESL_Solo_2023.html) · [H74 · single death](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75 · Ice Storm](https://www.youtube.com/watch?v=XH-IGIcR1l8)

### 941 · Pescate per le rune in una serie di colpi

Una Profezia interrompe effettivamente una catena costruita su After: le registrazioni mostrano Razziatrice Implacabile e Guaritore di Dawnstar che aspettano la risposta dell’avversario e poi proseguono (E19, E22, anche E20, E21, E105). Il codice del client ha una coda separata per tali abilità (CC08); che essa aspetti una Profezia non vi si vede. Due cose sono aperte: che cosa accada se la Profezia rimuove Razziatrice o Guaritore stesso (in una registrazione Razziatrice è scomparsa dopo la finestra della Profezia e non infligge alcun punto, E104), e se aspetti anche una serie di colpi indipendenti.

> Serve: una registrazione in cui la Profezia rimuove Razziatrice Implacabile o Guaritore di Dawnstar e la rimozione sia visibile; una registrazione di diversi colpi indipendenti con una Profezia da una runa nel mezzo.

**Aperto**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H63 · Ring of Namira](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H93 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/6o1cse/) · [H94 · YouTube](https://www.youtube.com/watch?v=wx6vyaL4CNw) · [E03 · 08.05.2017](https://www.youtube.com/watch?v=A6n9WDyEwNw) · [E04 · 02.07.2017](https://www.youtube.com/watch?v=RC5la-HVKSE) · [E05 · 09.04.2018](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E06 · 01.10.2018](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [E07 · 22.08.2019](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [E19 · 16.03.2019](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E20 · 17.03.2018](https://www.youtube.com/watch?v=ppmfWCVc7m0) · [E21 · 09.10.2017](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E22 · 21.12.2018](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E23 · Steam](https://steamcommunity.com/app/364470/discussions/0/1470840994980124364/) · [E105 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s) · [E104 · YouTube](https://www.youtube.com/watch?v=nYHVG_v1tbo&t=776s) · [CC08](TESL_client_code.txt)

### 942 · Quali carte Madre Fatua creano una copia

Con cinque Madre Fatua in gioco sono comparse due copie, e poi l’altra zona era piena (H59). Due Madre Fatua danno due copie (H82, E09). Questo concorda con una copia da ciascuna Madre Fatua finché c’è posto (605.4), ma un limite di due non è escluso.

> Serve: il client tardo: almeno tre Madre Fatua e tre posti liberi.

**Aperto**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H82 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4ymlx6/) · [H83 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4zijt8/) · [H76 · 1.59.2](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E09 · 21.08.2016](https://www.youtube.com/watch?v=hyHNQ2ePSmg) · [E110 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=173s) · [E116 · YouTube](https://www.youtube.com/watch?v=UUu093qxKOE&t=263s) · [E237 · Twitch](https://www.twitch.tv/eolis/clip/ExpensiveStupidHummingbirdSwiftRage)

La struttura e la numerazione sono preparate sul modello delle Magic Comprehensive Rules del 06.11.2026. I termini di gioco, le condizioni di vittoria e l’ordine degli eventi appartengono a TESL. Le regole di MTG non sono applicate per colmare le lacune. [Formatting model](https://magic.wizards.com/en/rules) · [Atlas](../en/TESL_Puzzles.html) · [Sources](../en/TESL_sources.html)

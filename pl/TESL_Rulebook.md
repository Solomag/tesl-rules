# The Elder Scrolls: Legends · Zasady gry

Oryginalna gra · wydanie 1.0 · nieoficjalna rekonstrukcja. Odsyłacze w postaci 104.4d prowadzą do reguł. Oznaczenia A-105 i B-911 prowadzą do analizy i pytania otwartego. Przykłady i uwagi wyjaśniają granice reguł.

O tym wydaniu. Jest to tłumaczenie angielskiego tekstu podstawowego wydania 1.0; odpowiada ono tekstowi angielskiemu wiersz po wierszu. Numery reguł, numery analiz i pytań oraz identyfikatory źródeł są takie same we wszystkich językach. Nazwy kart, słów kluczowych i pojęć gry to oficjalne nazwy z klienta gry w tym języku, wzięte z jego plików lokalizacyjnych; tam, gdzie klient nie ma nazwy w tym języku, zachowano nazwę angielską. Słowa When i After, cytaty z angielskich źródeł i etykiety odnośników pozostawiono po angielsku. Rejestr źródeł i strony towarzyszące są dostępne tylko po angielsku. Indeks pojęć jest posortowany alfabetycznie, dlatego jego kolejność różni się od kolejności w indeksie angielskim.

Po każdej regule jeden wiersz mówi, jak dobrze jest ona poparta. Udowodnione: stwierdza to wydawca, twórca albo tekst samego klienta, albo widać to na nagraniu oryginalnego klienta, albo odczytano to z kodu klienta i zgadza się z tym co najmniej jedno niezależne źródło. Wywnioskowane: wynika z pośrednich poszlak, z samej tylko referencyjnej wiki lub słów graczy albo jest definicją redakcyjną. Nieznane: nikt tego nie ustalił. Status dotyczy głównego stwierdzenia; słabsza część jest wskazana w tym wierszu. Identyfikatory prowadzą do samych źródeł; rejestr opisuje każde z nich.

Uwagi z cytatami i wątpliwościami znajdują się w osobnym dokumencie, [Evidence](../en/TESL_Evidence.html). Wszystko, co nie jest rozstrzygnięte, zebrano na jednej liście, [Open questions](../en/TESL_Open_questions.html).

## Spis treści

1. Podstawowe pojęcia
2. Karty i ich cechy
3. Rodzaje kart
4. Strefy i szeregi
5. Tura i walka
6. Zagrywanie, zdolności i efekty
7. Działania w grze i stany
8. Słowa kluczowe i mechaniki

## 1. Podstawowe pojęcia

### 100. Zakres

**100.1** Zbiór zasad opisuje partię dwóch graczy w oryginalnej grze The Elder Scrolls: Legends w późnym wydaniu zasad, z uwzględnieniem aktualizacji 2.16.

> **Wywnioskowane.** Redakcyjne określenie zakresu zbioru zasad. Żadne źródło tego nie stwierdza.

**100.2** Jeśli tryb ustanawia specjalne szeregi, wartości początkowe, skład talii lub cel gry, dla tego trybu obowiązują podane warunki.

> **Wywnioskowane.** Redakcyjna ogólna zasada dotycząca trybów gry. Żadne źródło nie stwierdza jej w tej postaci.

**100.2a** Warunek łamigłówki “wygraj w tej turze” ogranicza czas na osiągnięcie zwycięstwa. Zwykła partia nie ma takiego ograniczenia.

> **Udowodnione.** Oficjalny artykuł mówi, że łamigłówka może wymagać zwycięstwa w ciągu jednej tury. Uwaga o zwykłej partii jest redakcyjna.　[E401](https://web.archive.org/web/20201109041235/https://legends.bethesda.net/en/article/5QNbW0yNPyy0ue0wyK4Oe8/introducing-puzzle-sets)

### 101. Stosowanie reguł

**101.1** Jeśli polecenie karty zmienia ogólną regułę, zmiana obowiązuje w granicach podanych na karcie.

> **Wywnioskowane.** Redakcyjna ogólna zasada, że tekst karty zmienia ogólne reguły. Żadne źródło tego nie stwierdza.

**101.1a** Pozwolenie na wykonanie działania poza zwykłym czasem zmienia jedynie czas jego wykonania. Pozostałe wymagania obowiązują nadal, z wyjątkiem tych, które efekt również zmienia.

> **Wywnioskowane.** Uogólnienie redakcyjne, zilustrowane Proroctwem. Żadne źródło nie stwierdza tego jako ogólnej reguły.

> **Przykład.** Proroctwo pozwala natychmiast i za darmo zagrać kartę dobraną za runę. Ograniczenia wyboru celu pozostają. Zob. 703.2.

**101.2** Przy sprawdzaniu zdolności uwzględnia się wszystkie warunki jej tekstu, w tym gracza, źródło zdarzenia, strefę i wskazaną turę.

> **Wywnioskowane.** Redakcyjna zasada czytania tekstu kart. Żadne źródło nie stwierdza jej jako ogólnej reguły.

**101.2a** Jeśli zdolność wskazuje określony sposób wykonania działania, osiągnięcie tego samego wyniku w inny sposób samo przez się nie spełnia warunku.

> **Wywnioskowane.** Uogólnione z kilku przypadków: referencyjna wiki o zdolności Wprawa i oficjalne rozróżnienie między zagraniem a Przywołaniem w zadaniach.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Przykład.** Jeśli wymagane jest zagranie przedmiotu, wyposażenie dzięki zdolności stworzenia się nie liczy. Zob. 601.3.

**101.3** Jeśli do jednego zdarzenia stosuje się kilka efektów, gra ustala ich kolejność. Dla znanych kombinacji obowiązują wyjaśnienia z 604 i 605.

> **Udowodnione.** Oficjalne opisy aktualizacji mówią o porządku sortowania i priorytecie efektów, które ustala gra. W kodzie klienta jest porównanie służące temu porządkowi; jego użycia nie widać.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [CC08](TESL_client_code.txt)

### 102. Gracze i kontrola

**102.1** Każdy gracz ma jednego przeciwnika. Gracz, którego tura trwa, jest uznawany za aktywnego gracza.

> **Wywnioskowane.** Redakcyjna definicja przeciwnika i aktywnego gracza. Żaden wiersz rejestru tego nie stwierdza.

**102.2** Kontrolerem karty w grze jest gracz, po którego stronie się ona znajduje. Słowa “you” i “your” w zdolności będącej w grze odnoszą się do jej kontrolera.

> **Wywnioskowane.** Redakcyjna definicja kontrolera. Kod klienta pokazuje jedynie, że powrót na rękę zależy od aktualnego kontrolera.　[CC10](TESL_client_code.txt)

**102.2a** Przyjazne stworzenia znajdują się pod kontrolą wskazanego gracza. Wrogie stworzenia znajdują się pod kontrolą przeciwnika tego gracza.

> **Wywnioskowane.** Redakcyjna definicja przyjaznych i wrogich stworzeń. Żaden wiersz rejestru tego nie stwierdza.

**102.2b** Gdy kontrola się zmienia, późniejsze sprawdzenia, do której strony należy karta, odbywają się zgodnie z nową kontrolą. Zob. 404 i 502.3.

> **Wywnioskowane.** Uogólnione z pojedynczych przypadków: na nagraniu zrabowana karta Vivek przestaje chronić swoją dawną stronę, a kod zwraca kartę jej aktualnemu kontrolerowi.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [CC10](TESL_client_code.txt)

### 103. Przygotowanie partii

**103.1** W zwykłej partii każdy gracz zaczyna z 30 pkt zdrowia, pięcioma runami i trzema kartami w ręce.

> **Udowodnione.** Nagrania pokazują 30 pkt zdrowia i trzy karty początkowe. Część o pięciu runach opiera się na referencyjnej wiki.　[E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s) · [H66](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**103.1a** Klient informuje każdego gracza, kto zaczyna: “YOU GO FIRST” albo “YOU GO SECOND”. Na nagraniu komunikat jest na ekranie w czasie, gdy wymieniana jest ręka początkowa (H66). Dostępne wiersze rejestru nie mówią, jak wybierany jest pierwszy gracz.

> **Udowodnione.** Oba komunikaty są w tekście klienta, a nagrania pokazują je w trakcie wymiany.　[H66](../en/TESL_Solo_2023.html) · [E33](TESL_client_strings.txt) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s)

**103.2** Przed pierwszą turą każdy gracz może jeden raz wybrać dowolną liczbę kart początkowych do wymiany. Wolno zachować całą rękę.

> **Udowodnione.** Nagrania i tekst klienta pokazują wymianę wybranych kart i przycisk Zatrzymaj rękę.　[H66](../en/TESL_Solo_2023.html) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s) · [E33](TESL_client_strings.txt)

**103.2a** Wymiana ręki początkowej jest ograniczona czasowo: klient pokazuje “Time remaining”. Od wersji 2.6 ten zegar jest wyłączony w partiach w trybie Challenge. Zob. 107.2.

> **Udowodnione.** Tekst zegara znajduje się w pliku klienta, a zmiana w 2.6 pochodzi z opisu aktualizacji. Długości zegarów nie podano.　[E33](TESL_client_strings.txt) · [E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538)

**103.2b** Od wersji 2.2.1 karty odłożonej przy wymianie nie można dobrać z powrotem w tej samej wymianie. Można dobrać inną kopię tej karty, która była w talii.

> **Udowodnione.** Stwierdza to opis aktualizacji 2.2.1. Przeczy temu wspomnienie jednego z graczy: E239.　[E48](https://en.uesp.net/wiki/Legends:Patch/2.2.1) · [E350](https://discord.com/channels/186207370303504384/186207370303504384/226109422676475905) · [E239](https://discord.com/channels/186207370303504384/186207370303504384/525753460885553164) · [E72](https://discord.com/channels/186207370303504384/620315959730765846/632626131484278816)

**103.3** Drugi gracz otrzymuje Pierścień magii z trzema użyciami. Zob. 106.3.

> **Udowodnione.** Oficjalny artykuł daje drugiemu graczowi pierścień z trzema użyciami, a nagrania go pokazują.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [H66](../en/TESL_Solo_2023.html) · [E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s)

**103.4** Każdy gracz wykonuje zwykłe dobranie także w swojej pierwszej turze. Zob. 500.

> **Udowodnione.** Twórcy stwierdzają, że każdy gracz dobiera kartę w pierwszej turze.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

### 104. Koniec gry

**104.1** W partii dwóch graczy zwycięstwo jednego z nich kończy grę. Podstawą zwycięstwa może być przegrana przeciwnika albo efekt bezpośrednio przyznający wygraną.

> **Udowodnione.** Nagrania pokazują partię kończącą się zwycięstwem. Bezpośrednie wygrane pochodzą z tekstów kart cytowanych przez referencyjną wiki.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.1a** Jeśli gracz się poddaje, gra kończy się zwycięstwem przeciwnika niezależnie od zdrowia poddającego się gracza i od ochrony karty Vivek.

> **Udowodnione.** Kod klienta natychmiast kończy partię, w której gracz się poddał, i nie sprawdza ochrony przed przegraną; klient ma tekst dla partii zakończonej poddaniem (E33). Część o karcie Vivek opiera się na kodzie; jedno nagranie jest z nią zgodne, ale nie pokazuje przyczyny (E32).　[CC05](TESL_client_code.txt) · [E33](TESL_client_strings.txt) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5)

**104.1b** Jeśli gracz zostaje rozłączony i nie połączy się ponownie, zanim miną trzy jego własne tury, klient poddaje partię za tego gracza, a przeciwnik wygrywa. Twórcy stwierdzają to od wersji 2.5. Z wniosku z jednego nagrania wynika, że ochrona karty Vivek temu nie zapobiega.

> **Udowodnione.** Opis aktualizacji stwierdza automatyczne poddanie po trzech turach. Część o karcie Vivek jest wywnioskowana.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E402](TESL_sources.html#E402) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E294](https://discord.com/channels/186207370303504384/186207370303504384/507876571349254144)

> **Uwaga.** Klient może też rozłączyć gracza za bezczynność (E41).

**104.2** Gracz wygrywa partię na jednej z następujących podstaw, pomijając poddanie się z 104.1a i automatyczne poddanie z 104.1b.

> **Wywnioskowane.** Redakcyjne wprowadzenie do listy podstaw zwycięstwa.

**104.2a** Przeciwnik przegrywa partię, a gracz nie przegrywa jej w tym samym czasie. Zob. 104.3. Jeśli warunek przegranej jest spełniony jednocześnie dla obu graczy, stosuje się 104.6.

> **Udowodnione.** Nagrania pokazują, że gracz wygrywa, gdy przegrywa tylko przeciwnik.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s)

**104.2b** Wykonywany jest efekt nakazujący temu graczowi wygrać partię. Takie zwycięstwo nie wymaga, by wcześniej spełnił się warunek przegranej przeciwnika.

> **Udowodnione.** W kodzie klienta jest efekt wygrywający partię; tekst karty cytowany przez referencyjną wiki mówi “you win the game” (H24). W rejestrze nie ma nagrania takiej wygranej.　[CC05](TESL_client_code.txt) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H24](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/)

**104.3** Gracz przegrywa partię w następujących przypadkach, chyba że wynikowi się zapobiegnie.

> **Wywnioskowane.** Redakcyjne wprowadzenie do listy przypadków przegranej.

**104.3a** Zdrowie gracza wynosi zero lub mniej niż zero.

> **Udowodnione.** Nagrania pokazują, że gracz przegrywa przy zdrowiu równym zero lub mniejszym.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis)

**104.3b** Jeśli gracz musi dobrać kartę z pustej talii i w chwili tej próby nie ma nienaruszonych run, jego zdrowie zostaje zmniejszone do zera i stosuje się 104.3a. Pusta talia sama przez się nie powoduje przegranej. Zob. 701.

> **Udowodnione.** Nagrania pokazują spadek zdrowia do 0 przy dobieraniu z pustej talii bez run. Kod klienta i referencyjna wiki są z tym zgodne.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis) · [CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**104.4** Efekt karty Vivek chroni jej kontrolera przed przegraną z 104.3, dopóki działa zdolność karty Vivek i ten gracz kontroluje co najmniej jedno stworzenie ze statusem Wysławiona. Tekst karty jest szerszy: “you can’t lose the game”. Granice ochrony w odniesieniu do bezpośredniej wygranej przeciwnika podano w 104.4d.

> **Udowodnione.** Tekst karty daje ochronę przy stworzeniu ze statusem Wysławiona, a nagrania pokazują dalszą grę pod tą ochroną.　[X11](https://legends-decks.com/archives/29387) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**104.4a** Warunek może spełnić sama karta Vivek lub inne stworzenie. Obecność zdolności Wysławienie na karcie bez uzyskania statusu Wysławiona nie wystarcza. Zob. 804.1.

> **Udowodnione.** Tekst karty wymaga dowolnego stworzenia ze statusem Wysławiona. Opis aktualizacji wspomina też kartę Vivek z innym stworzeniem ze statusem Wysławiona.　[X11](https://legends-decks.com/archives/29387) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Przykład.** W rozwiązaniu łamigłówki D08 gracz z 1 pkt zdrowia i kartą Vivek w grze najpierw opłaca Wysławienie na karcie Strażnik Enamora, następnie zagrywa kartę Udręczony alit i kontynuuje partię.

**104.4b** Ochrona zachowuje możliwość kontynuowania partii przy zdrowiu niedodatnim. Gracz nadal otrzymuje obrażenia, a zdrowie gracza może być ujemne.

> **Udowodnione.** Nagrania pokazują ujemne zdrowie pod ochroną; opisy aktualizacji i artykuł pomocy technicznej mówią to samo.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [N07](https://web.archive.org/web/20200921181740id_/https://help.bethesda.net/app/answers/detail/a_id/43060/~/why-did-i-lose-a-match-when-my-opponent-had-negative-health-in-the-elder) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s)

**104.4c** Jeśli ochrona się skończyła, a zdrowie gracza nadal nie przekracza zera, stosuje się 104.3a. Nowe obrażenia nie są do tego wymagane.

> **Udowodnione.** Nagranie pokazuje natychmiastową przegraną, gdy chroniące stworzenie zostaje zrabowane przy ujemnym zdrowiu, bez nowych obrażeń.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E252](https://discord.com/channels/186207370303504384/186207370303504384/548040814551629824) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**104.4d** Ochrona przed przegraną nie uniemożliwia wygranej kontrolerowi karty Vivek. Nie zapobiega też bezpośredniej wygranej przeciwnika na mocy 104.2b. W przypadku karty Zjednoczenie rodów informują o tym jeden gracz, który przetestował tę parę, i jeden, który w ten sposób przegrał partię. W przypadku karty Jarl Balgruuf także jest jeden gracz, który to przetestował, i jeden, który przegrał. W przypadku karty Czas ucieka! stwierdza to referencyjna wiki. Nagrań brak.

> **Wywnioskowane.** Opiera się na relacjach graczy, referencyjnej wiki i spisanym rozwiązaniu łamigłówki. Nagrań brak.　[H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [H80](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [H20](https://en.uesp.net/wiki/Legends:Vivec) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Przykład.** A ma −2 pkt zdrowia, działa karta Vivek. A może wygrać zwykłym atakiem, jeśli B przegra. Jeśli B spełni warunek karty Zjednoczenie rodów, wygrywa B. Jeśli B zamiast tego usunie zdolność jedynej karty Vivek za pomocą Uciszenia, A przegrywa na mocy 104.3a przy braku innej ochrony.

**104.4e** Od wersji 2.15 wyzwolenie karty Mechaniczne Serce nie anuluje ochrony karty Vivek. Jeśli zdrowie ponownie spadnie do zera, a warunki z 104.4 nadal są spełnione, gracz kontynuuje partię. Przed wersją 2.15 gracz mógł w tym przypadku przegrać.

> **Udowodnione.** Opis aktualizacji 2.15 naprawia przegraną przy działającej karcie Vivek po karcie Mechaniczne Serce. Nagrania nie ma.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

**104.4f** Od wersji 2.9 karta Mechaniczne Serce przywołana, gdy zdrowie jej kontrolera wynosi 0 lub mniej pod ochroną karty Vivek, wyzwala się natychmiast.

> **Udowodnione.** Opis aktualizacji 2.9 stwierdza natychmiastowe wyzwolenie. Nie ma nagrania z wersji 2.9 ani późniejszej.　[H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [E309](https://discord.com/channels/186207370303504384/186207370303504384/429697537864368138)

**104.5** Warunki kart bezpośrednio przyznających wygraną sprawdza się w chwili, którą wskazują.

> **Wywnioskowane.** Uogólnienie redakcyjne z kart wygrywających.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.5a** Karta Zjednoczenie rodów sprawdza przy wykonywaniu akcji, czy wszystkie pięć atrybutów jest reprezentowanych wśród kart w grze należących do gracza, który ją zagrał. Jeśli tak, ten gracz wygrywa. Zob. 105 i 403.

> **Wywnioskowane.** Tekst karty jest znany tylko z katalogu kart; zgadzają się z nim jeden gracz i spisane rozwiązanie łamigłówki. Nagrania nie ma.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**104.5b** Karta Jarl Balgruuf sprawdza na początku tury swojego kontrolera, czy szeregi tego gracza są pełne. Jeśli tak, ten gracz wygrywa. Zapełnienie szeregów w trakcie tury samo przez się nie daje wygranej. Zob. 402.2.

> **Wywnioskowane.** Tekst karty jest znany tylko z katalogu kart; jeden gracz informuje o takiej przegranej. Nagrania nie ma.　[W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/)

**104.6** Jeśli jeden efekt jednocześnie zmniejsza zdrowie obu graczy do zera lub poniżej, działającą ochronę stosuje się do każdego gracza osobno. Jeśli tylko jeden gracz podlega warunkowi przegranej, stosuje się 104.2a.

> **Wywnioskowane.** Uogólnienie redakcyjne. Stosowania ochrony do każdego gracza osobno nie zaobserwowano bezpośrednio.

**104.6a** Jeśli obaj gracze podlegają warunkowi przegranej, przegrywa ten, którego zdrowie po efekcie jest niższe. Przy równym zdrowiu wygrywa gracz, którego efekt to spowodował, jeśli nastąpiło to w jego własnej turze.

> **Udowodnione.** Nagrania pokazują zarówno przypadek nierównego, jak i równego zdrowia w turze gracza, który działa. Przeczy temu wspomnienie jednego z graczy: E13.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E122](https://www.youtube.com/watch?v=Ij8XlyH-DPs&t=159s) · [E121](https://www.youtube.com/watch?v=0TBHAIveT7U&t=234s) · [X09](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [E278](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E13](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/)

> **Przykład.** Klient 2.10–2.11, tura A. A mający 2 pkt zdrowia zagrywa kartę Udręczony alit przeciwko B mającemu 2 pkt zdrowia. Obaj mają 0, wygrywa A. Gdyby A miał 1 pkt zdrowia, po karcie Udręczony alit A ma −1 przeciwko 0 i A przegrywa.

**104.7** Klient ma teksty nazywające przyczynę porażki. Rozróżniają one porażkę zadaną przez przeciwnika, brak kart, upływ czasu i poddanie się.

> **Udowodnione.** Teksty porażki znajdują się w pliku lokalizacyjnym klienta. Nie zaobserwowano, kiedy każdy z nich jest wyświetlany.　[E33](TESL_client_strings.txt)

**104.7a** Klient ma też tekst dla partii, która kończy się remisem: “The game ended in a draw.” Nie zaobserwowano żadnej partii z takim wynikiem i nie ustalono, kiedy klient używa tego tekstu. Zob. 104.6 i B-935.

> **Udowodnione.** Tekst o remisie znajduje się w pliku lokalizacyjnym klienta. Nie zaobserwowano żadnej partii z ekranem remisu.　[E33](TESL_client_strings.txt)

### 105. Atrybuty

**105.1** W grze jest pięć atrybutów — Siła, Inteligencja, Siła woli, Zwinność i Wytrzymałość. Neutralna karta nie dodaje atrybutu.

> **Udowodnione.** Słownik klienta wymienia pięć atrybutów. To, że karta neutralna nie dodaje żadnego, wynika z jego hasła o kartach neutralnych.　[N22](TESL_client_strings.txt) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [W06](https://legends-decks.com/archives/29048) · [E428](https://discord.com/channels/915948762638221362/915948762638221366/1102729898285617202)

**105.2** Jeśli efekt wymaga obecności każdego atrybutu, ustala się łączny zbiór atrybutów uprawnionych kart. Wystarczy, by każdy atrybut był reprezentowany raz.

> **Wywnioskowane.** Uogólnione z karty Zjednoczenie rodów, której tekst wymaga co najmniej jednej karty każdego atrybutu.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**105.2a** Karta z kilkoma atrybutami reprezentuje każdy z nich. Kilka kart jednego atrybutu nie zastępuje brakującego atrybutu.

> **Wywnioskowane.** Opiera się na referencyjnej wiki, relacji gracza i spisanym rozwiązaniu łamigłówki.　[W06](https://legends-decks.com/archives/29048) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**105.2b** W przypadku karty Zjednoczenie rodów liczą się stworzenia, wyposażone przedmioty i karty wsparcia odpowiedniego gracza. Karty w ręce, talii i stosie kart odrzuconych się nie liczą.

> **Wywnioskowane.** Opiera się na referencyjnej wiki, relacji gracza i spisanym rozwiązaniu łamigłówki. Nagrania nie ma.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W09](https://tesl-decks.com/en/cards/heavy-battleaxe-hX)

> **Przykład.** W łamigłówce D09 cztery atrybuty są reprezentowane przez stworzenia, a atrybut Siła zapewnia karta Ciężki topór bojowy na karcie Upiór pamięci. Jeśli jedyne źródło Siły zostanie usunięte przed wykonaniem akcji, warunek z 104.5a nie będzie spełniony.

### 106. Magia i koszt

**106.1** Aktualny zasób magii określa, ile magii gracz może teraz wydać. Maksymalny poziom magii określa zwykłe odnawianie aktualnego zasobu magii.

> **Wywnioskowane.** Słownik klienta mówi, że magię wydaje się na koszty i że maksymalny poziom magii rośnie co turę. Reszta to definicja redakcyjna.　[N22](TESL_client_strings.txt) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A)

**106.2** Na początku swojej tury gracz zwiększa zwykły maksymalny poziom magii o 1, maksymalnie do 12, i odnawia aktualny zasób magii do maksimum. Magia niewykorzystana w poprzedniej turze nie jest dodawana do tej wartości.

> **Udowodnione.** Nagranie pokazuje wzrost o 1 i odnowienie; artykuł pomocy technicznej potwierdza, że wzrost ustaje po dwunastej turze. Utrata niewykorzystanej reszty jest wywnioskowana.　[H66](../en/TESL_Solo_2023.html) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**106.2a** Efekt karty może podnieść maksymalny poziom magii powyżej 12.

> **Udowodnione.** Artykuł pomocy technicznej mówi, że efekty kart mogą podnieść tę liczbę ponad maksimum; nagrania pokazują od 13 do 16.　[N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [E186](https://www.youtube.com/watch?v=GKZKrZBm92k&t=3471s) · [E197](https://discord.com/channels/186207370303504384/186207370303504384/809398874263257108)

**106.3** Gracz może raz w każdej swojej turze wykorzystać jedno użycie Pierścienia magii, aby uzyskać 1 dodatkowy punkt magii na tę turę. Pierścień nie zajmuje miejsca na wsparcie. Zwykły maksymalny poziom magii się przy tym nie zmienia: aktualny zasób magii może przekroczyć maksimum.

> **Udowodnione.** Nagrania i oficjalne teksty pokazują użycia, dodatkową magię i brak zajmowania miejsca na wsparcie. Limit raz na turę nie jest wprost stwierdzony.　[H66](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [E460](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0)

> **Przykład.** W czwartej turze drugiego gracza, po użyciu pierścienia, klient pokazuje magię jako “5/4”. Chwili aktywacji nie ma w kadrze; wynik jest widoczny.

**106.4** Aby zapłacić za zagranie karty, stosuje się aktualny koszt z uwzględnieniem zmian. Dodatkową opłatę za Wysławienie reguluje reguła 804.1.

> **Wywnioskowane.** Uogólnione z pojedynczych kart i szeregu, w którym używany jest zmieniony koszt. Żadne źródło nie stwierdza ogólnej reguły.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [E446](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E256](https://discord.com/channels/186207370303504384/186207370303504384/566944494398734356)

> **Uwaga.** Od 2.14 kolejne zagrania karty Soulrest Marshal nie kumulują już swoich obniżek kosztu (E164).

> **Uwaga.** Pierścienia magii nie można zniszczyć efektami usuwającymi wsparcie i nie wyzwala on kart, które reagują na karty wsparcia (E460).

### 107. Zegar tury i połączenie

**107.1** W partii przeciwko innemu graczowi tura jest ograniczona czasowo, z wyjątkiem pierwszej tury każdego gracza (107.1a) i partii przyjacielskiego wyzwania bez zegara (107.1b). Gdy czas się kończy, klient ostrzega gracza i pokazuje pozostałe sekundy. Gdy czas upłynie, tura się kończy.

> **Udowodnione.** Teksty zegara w kliencie i opisy aktualizacji potwierdzają istnienie zegara tury. To, że tura sama się kończy po upływie czasu, jest wywnioskowane; twórcy nie podają długości.　[E33](TESL_client_strings.txt) · [E42](https://en.uesp.net/wiki/Legends:Patch/2.11) · [E449](https://web.archive.org/web/20191207080729id_/https://legends.bethesda.net/en/article/3ysg6x1KyQCIeKUe0cg0Gu/game-update-1-67-patch-notes) · [E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E183](https://www.youtube.com/watch?v=GKZKrZBm92k&t=7567s)

**107.1a** Zegar tury nigdy nie działa w pierwszej turze żadnego z graczy.

> **Wywnioskowane.** Twórcy mówią to tylko o przyjacielskim wyzwaniu. Dla innych trybów jest to wniosek, a słowa graczy świadczą przeciw niemu (E280, E79, E146).　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538) · [E79](https://discord.com/channels/186207370303504384/210450466914566144/447355661702135808) · [E146](https://discord.com/channels/186207370303504384/186207622909788161/479750199657627676)

**107.1b** W partii przyjacielskiego wyzwania zegar tury działa tylko wtedy, gdy włączono go przy tworzeniu partii. Opcja ta istnieje od wersji 1.72.0.

> **Udowodnione.** Opisy aktualizacji od twórców i tekst opcji w kliencie; artykuł pomocy technicznej potwierdza, że wcześniej zegara nie było.　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [N14](https://web.archive.org/web/20200921181606id_/https://help.bethesda.net/app/answers/detail/a_id/35439/~/why-do-the-turn-timers-not-work-when-playing-a-friend-in-the-elder-scrolls%3A) · [E33](TESL_client_strings.txt) · [E412](https://discord.com/channels/186207370303504384/212992054526083072/1182402241341161482)

**107.1c** Od wersji 2.11 karta, która została posłana z ręki do gry, ale nie dotarła na planszę, gdy zegar się skończył, wraca na rękę. Od wersji 2.1 monit o wybranie stworzenia do poświęcenia znika, jeśli przed końcem czasu nie wybrano żadnego stworzenia.

> **Udowodnione.** Opisy aktualizacji 2.11 i 2.1 od twórców, przytoczone przez UESP i znalezione w aktualnościach Steam. Nagrania brak.　[E42](https://en.uesp.net/wiki/Legends:Patch/2.11)

**107.2** Wymiana ręki początkowej i decyzja o karcie z Proroctwem dobranej za zniszczoną runę mają własne limity czasu. Od wersji 2.6 zegar wymiany jest wyłączony w partiach w trybie Challenge (103.2a). Proroctwo przeciwnika nie skraca zegara tury aktywnego gracza.

> **Udowodnione.** Notatki twórców i teksty klienta wymieniają te zegary i poprawki; długości nie podano. Ostatniemu zdaniu przeczą słowa graczy: E193.　[E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [E33](TESL_client_strings.txt) · [E193](https://discord.com/channels/186207370303504384/186207370303504384/649303389917675562)

**107.3** W kliencie sprzed 2.0 gracz, który pozwolił upłynąć całej turze, miał mniej czasu w kolejnych swoich turach. Opiera się to na opisie aktualizacji i relacji gracza; dla późniejszego klienta nie ma źródła.

> **Wywnioskowane.** Opis aktualizacji wspomina o osobnym zegarze dla gracza nieobecnego (AFK); to, że jest on krótszy, pochodzi ze słów graczy. Nagrania brak.　[E38](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E43](https://steamcommunity.com/app/364470/discussions/0/2425614539590860096/) · [E406](https://discord.com/channels/186207370303504384/186207370303504384/212675180193906688) · [E353](https://discord.com/channels/186207370303504384/186207370303504384/227163048882733088)

**107.4** Jeśli gracz traci połączenie, partia trwa dalej, a przeciwnik widzi “Waiting for opponent to reconnect...”. Gracz, który wróci, kontynuuje tę samą partię. Jeśli gracz nie wróci, zanim miną trzy jego własne tury, stosuje się 104.1b.

> **Udowodnione.** Notatka twórców o automatycznym poddaniu, tekst klienta i nagranie ekranu oczekiwania. Powrót do tej samej partii opiera się częściowo na relacji gracza.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E33](TESL_client_strings.txt) · [E227](https://discord.com/channels/186207370303504384/186207370303504384/631573534056906762)

**107.5** Od wersji 2.13 karta w ręce przeciwnika, którą obaj gracze już znają, jest pokazywana odkryta przez cały czas, gdy pozostaje w tej ręce.

> **Udowodnione.** Opis aktualizacji 2.13 od twórców. Nagrania brak.　[E45](https://en.uesp.net/wiki/Legends:Patch/2.13) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

### 108. Arena i Wyzwanie

**108.1** Arena i Wyzwanie to tryby z 100.2. Gracz rozgrywa w nich serię: kilka partii z rzędu talią zachowywaną z partii na partię. W obrębie każdej partii obowiązują niniejsze zasady, z wyjątkiem przypadków, w których tryb stanowi inaczej.

> **Udowodnione.** Oficjalne artykuły opisują serie z jedną talią. To, że niniejsze zasady obowiązują wewnątrz każdej partii, jest stwierdzeniem redakcyjnym.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder)

**108.2** Talię do Areny buduje się na początku serii. Gracz wybiera jedną z trzech zaproponowanych klas, a następnie raz za razem jedną z trzech zaproponowanych kart, aż talia będzie liczyć 30 kart. W trybie Arena PvP te trzy karty mają tę samą rzadkość. Talia jest używana do końca serii. Limity liczebności z 201 jej nie dotyczą.

> **Udowodnione.** Oficjalne artykuły podają wybór klasy i wybieranie jednej z trzech kart, aż do 30 kart. Ta sama rzadkość i używanie talii przez całą serię opierają się głównie na wiki.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E390](https://web.archive.org/web/20201109034713/https://legends.bethesda.net/en/article/67ZaA0Ht3G82CGOoMAcsEU/morrowind-comes-to-arena) · [E392](https://web.archive.org/web/20201108013532/https://legends.bethesda.net/en/article/3szThclff23G9s3HWPRXUf/the-alliance-war-comes-to-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena) · [E484](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682864512)

**108.3** W trybie Arena PvP partie rozgrywa się przeciwko innym graczom. Seria kończy się siódmą wygraną albo trzecią przegraną.

> **Udowodnione.** Oficjalne artykuły wymieniają serię do 7 wygranych i koniec po trzech przegranych; wiki stwierdza to samo. Nagrania brak.　[E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder) · [E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E463](https://web.archive.org/web/20261214224229id_/https://bethesda.net/en-EU/news/the-elder-scrolls-legends-enter-the-chaos-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena)

**108.4** W trybie Arena solo partie rozgrywa się przeciwko przeciwnikom sterowanym przez klienta: ośmiu przeciwnikom i końcowemu bossowi. Seria kończy się trzecią przegraną albo wygraną z bossem. Po każdej wygranej gracz dodaje do talii jedną z trzech zaproponowanych kart.

> **Udowodnione.** Oficjalny artykuł z okresu bety podaje ośmiu przeciwników, bossa, trzy przegrane i dodawaną kartę; dla późniejszego okresu wiki się z tym zgadza.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E58](https://en.uesp.net/wiki/Legends:Solo_Arena)

**108.5** Wyzwanie to wydarzenie, do którego gracz przystępuje z talią zbudowaną wcześniej i używaną przez całe wydarzenie. Wydarzenie może zmieniać minimalną liczebność talii, liczbę kopii karty, zbiór dozwolonych kart, wartości początkowe i szeregi.

> **Udowodnione.** Oficjalne zapowiedzi wydarzeń podają własną talię i każdy z wymienionych rodzajów zmian.　[E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E388](https://web.archive.org/web/20200925015050/https://legends.bethesda.net/en/article/53av8yRncmXuhnlsJrLamP/the-micro-gauntlet-begins-november-29) · [E495](https://web.archive.org/web/20200311203145id_/https://legends.bethesda.net/en/article/1V2lvoCObkMhpGypPSp55u/skyrim-gauntlet) · [E488](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861319) · [E497](https://web.archive.org/web/20200921220055id_/https://legends.bethesda.net/en/article/7kdLK3M63nyXOuFglxDMXc/mage-tower-gauntlet) · [E59](https://en.uesp.net/wiki/Legends:Gauntlet)

> **Uwaga.** Długość serii zależy od wydarzenia: na przykład 9 wygranych lub 3 przegrane, 7 wygranych lub 3 przegrane albo 12 partii (E385, E386, E384).

## 2. Karty i ich cechy

### 200. Nazwa karty i egzemplarz karty

**200.1** Nazwa oznacza kartę, ale kilka kart o jednej nazwie może mieć różne przedmioty, modyfikatory i otrzymane obrażenia.

> **Wywnioskowane.** Stwierdzenie redakcyjne; żadne źródło nie podaje go w tej postaci. Opis kopii bez przedmiotów podany przez gracza jedynie się z nim zgadza.　[Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/)

**200.2** Jeśli efekt przywołuje stworzenie według nazwy, wzmocnienia innego egzemplarza o tej samej nazwie nie przechodzą na przywołaną kartę. O kopii zob. 706.2.

> **Wywnioskowane.** Wniosek redakcyjny; żadne z wymienionych źródeł nie stwierdza, że przywołanie według nazwy pomija wzmocnienia innego egzemplarza.

### 201. Skład talii

**201.1** Zwykła talia do gry konstruowanej liczy od 50 do 100 kart. Dozwolone są karty neutralne i karty najwyżej dwóch atrybutów, z wyjątkiem przypadku z 201.2.

> **Udowodnione.** Oficjalne artykuły i opisy aktualizacji podają od 50 do 100 kart oraz limit atrybutów.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&)

**201.2** Karta z trzema atrybutami pozwala użyć ich kombinacji. Taka talia liczy od 75 do 100 kart.

> **Udowodnione.** Oficjalna zapowiedź Houses of Morrowind: talia z trzema atrybutami wymaga co najmniej 75 kart, maksimum to 100.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind)

**201.3** Talia może zawierać do trzech kopii jednej karty. Dla karty oznaczonej jako Unikat limit wynosi jeden.

> **Udowodnione.** Oficjalne artykuły o budowaniu talii podają trzy kopie, a dla karty Unikat jedną.　[B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [E387](https://web.archive.org/web/20200921220057/https://legends.bethesda.net/en/article/3xZdI9tlPb2r09VZSK49tB/double-up-for-the-twin-gauntlet-november-8)

**201.3a** Sprawdzenie z 201.3 dotyczy budowy talii. Nie zabrania tworzenia dodatkowej kopii w trakcie partii.

> **Wywnioskowane.** Wynika z tekstów kart tworzących kopie, takich jak Therana; żadne źródło nie stwierdza ogólnej reguły.　[BT04](https://tesl-decks.com/en/cards/therana-qt) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building)

### 202. Moc i zdrowie

**202.1** Moc stworzenia określa jego zwykłe obrażenia w walce. Zdrowie stworzenia określa, ile jeszcze obrażeń może ono wytrzymać.

> **Udowodnione.** Słownik klienta tak właśnie definiuje moc i zdrowie.　[N22](TESL_client_strings.txt) · [U04](https://en.uesp.net/wiki/Legends:Creatures) · [E34](TESL_client_strings.txt)

**202.1a** W późnym kliencie moc, zdrowie i koszt karty zatrzymują się na 999, a zdrowie gracza także zatrzymuje się na 999.

> **Udowodnione.** Kod klienta 2.5.2 i 2.17.0; zrzuty ekranu pokazują kartę o koszcie 999 i stworzenia o statystykach 999/999. Limit zdrowia gracza opiera się wyłącznie na kodzie.　[CC07](TESL_client_code.txt) · [P05](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [E196](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E88](https://discord.com/channels/186207370303504384/395334200053465088/1555332339536756797)

**202.2** Obrażenia zmniejszają aktualne zdrowie. Zmiana maksymalnego zdrowia i zadanie obrażeń to różne zdarzenia. Zob. 704.1.

> **Udowodnione.** Kod klienta rozdziela obrażenia od zmian maksymalnego zdrowia, a słownik klienta i wiki są z tym zgodne.　[CC06](TESL_client_code.txt) · [E34](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**202.3** Zapis +X/+Y zmienia moc o X, a zdrowie o Y. Pierwsza wartość odnosi się do mocy, druga do zdrowia.

> **Wywnioskowane.** Redakcyjne objaśnienie zapisu używanego w tekstach kart i tekstach oficjalnych; żadne z wymienionych źródeł nie definiuje kolejności.　[E464](https://web.archive.org/web/20161222102713id_/https://legends.bethesda.net/articles/exploring-the-chaos-arena?locale=en) · [BT09](https://tesl-decks.com/en/cards?role=draw.discard)

### 203. Podwójne karty

**203.1** Podwójna karta liczy się w talii jako jedna karta. Po zwykłym dobraniu jej połówki stają się w ręce niezależnymi kartami.

> **Udowodnione.** Nagranie pokazuje, że dobrana karta podwójna rozdziela się na dwie karty. To, że w talii liczy się jako jedna karta, jest wywnioskowane.　[E120](https://www.youtube.com/watch?v=WhqOlILrnzM&t=468s) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**203.1a** Karta podwójna w talii ma koszt równy sumie kosztów obu swoich połówek.

> **Udowodnione.** Mówi to słownik klienta; jeden z graczy powiedział to samo w 2019 roku.　[N23](TESL_client_strings.txt) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

**203.2** Jeśli efekt zmienia lub odrzuca parę, zanim się rozdzieli, wynik efektu może dotyczyć całej pary. Po rozdzieleniu wybranie jednej połówki samo przez się nie wybiera drugiej.

> **Wywnioskowane.** Wynika ze słów graczy i oficjalnej poprawki dotyczącej odrzucania jednej połówki; żadne źródło nie stwierdza ogólnej reguły.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [E231](https://discord.com/channels/186207370303504384/186207370303504384/1049908145302032424) · [E246](https://discord.com/channels/186207370303504384/186207370303504384/602124428729516034) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

> **Przykład.** Mając w ręce dziewięć kart, po dobraniu jednej podwójnej karty można mieć w ręce jedenaście kart. Zob. 700.3.

## 3. Rodzaje kart

### 300. Postanowienia ogólne

**300.1** Główne rodzaje kart to Stworzenie, Akcja, Przedmiot i Wsparcie. Rodzaj karty określa zwykły sposób jej użycia.

> **Udowodnione.** Słownik klienta wymienia te cztery rodzaje.　[N22](TESL_client_strings.txt) · [U03](https://en.uesp.net/wiki/Legends:Card_Types) · [E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes)

**300.2** Rodzaj karty i jej atrybuty sprawdza się osobno. Słowo “card” obejmuje wszystkie właściwe rodzaje, o ile warunek nie jest zawężony.

> **Wywnioskowane.** Redakcyjna konwencja czytania; żadne źródło jej nie stwierdza.

### 301. Stworzenia · Stworzenie

**301.1** Stworzenie w grze zajmuje jedno miejsce po stronie swojego kontrolera w jednym szeregu. Zob. 402.

> **Udowodnione.** Oficjalne opisy aktualizacji o pełnych szeregach i wiki pokazują, że stworzenia zajmują miejsca w szeregach.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E60](https://en.uesp.net/wiki/Legends:Lanes) · [U05](https://en.uesp.net/wiki/Legends:Lanes)

**301.2** Kiedy stworzenie zostaje zagrane, zostaje przywołane. Jeśli stworzenie ma zdolność Przywołanie, wykonuje się ją zgodnie z regułami 601 i 605.

> **Udowodnione.** Oficjalne opisy aktualizacji mówią o zdolnościach Przywołanie i odróżniają zagrywanie od przywoływania. Żaden pojedynczy tekst go nie definiuje.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**301.3** Stworzenie może atakować z zastrzeżeniem 503. Może zostać posiadaczem przedmiotu zgodnie z 303.

> **Udowodnione.** Teksty odmowy w kliencie dotyczą ataków stworzeń, a oficjalne notatki mówią o przedmiotach na stworzeniach.　[E35](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**301.4** Niektóre teksty kart nazywają grupę rodzajów stworzeń. Zwierzę obejmuje rodzaje: bestia, ryba, mamut, krab błotny, parzydłak, gad, ślizgacz, pająk i wilk. Nieumarły obejmuje rodzaje: mumia, szkielet, duch i wampir.

> **Udowodnione.** Słownik klienta podaje obie listy słowo w słowo; opis aktualizacji zgadza się z częścią listy Zwierzę.　[E34](TESL_client_strings.txt) · [E443](https://web.archive.org/web/20170709135510id_/https://legends.bethesda.net/articles/game-update-164-patch-notes?locale=en)

> **Uwaga.** Stworzenie może mieć więcej niż jeden rodzaj stworzenia (E514).

### 302. Akcje · Akcja

**302.1** Gdy zagrywana jest akcja, wykonuje się jej polecenia. Przywołanie, zadawanie obrażeń, dobranie i inne wskazane w nich zdarzenia sprawdza się osobno.

> **Udowodnione.** Nagrania pokazują, jak zagrane akcje wykonują swoje polecenia. Osobne sprawdzanie każdego zdarzenia jest wywnioskowane.　[H63](../en/TESL_Solo_2023.html) · [E08](https://www.youtube.com/watch?v=2SIWvQpLsJA)

**302.2** Zagranie akcji i wykonanie jej efektu mogą wyzwolić różne zdolności. Zob. 602–604.

> **Udowodnione.** Oficjalne notatki rozdzielają zagranie karty od zdarzeń, które wywołuje jej efekt, i przypisują im różne wyzwalacze.　[A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364)

### 303. Przedmioty · Przedmiot

**303.1** Gdy przedmiot jest zagrywany w zwykły sposób, gracz wybiera uprawnione stworzenie i wyposaża je w ten przedmiot.

> **Udowodnione.** Słownik klienta mówi, że stworzenie zostaje wyposażone w przedmiot, gdy przedmiot jest zagrywany. To, że stworzenie wybiera gracz, jest wspólne dla wszystkich źródeł, ale tam niestwierdzone.　[N22](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [U16](https://en.uesp.net/wiki/Legends:Expertise) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**303.2** Posiadacz zyskuje podane zmiany cech, słowa kluczowe i zdolności. Przedmiot nie zajmuje osobnego miejsca w szeregu.

> **Udowodnione.** Słownik klienta mówi, że posiadacz zyskuje premie do statystyk i Słowa kluczowe. To, że zyskuje też inne zdolności i że przedmiot nie zajmuje miejsca w szeregu, jest wywnioskowane.　[N22](TESL_client_strings.txt) · [E514](https://web.archive.org/web/20201109032933id_/https://bethesda.net/community/topic/137621/game-update-68-patch-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [CC12](TESL_client_code.txt)

**303.2a** Jeśli tekst przedmiotu mówi, że posiadacz zadaje obrażenia, źródłem tych obrażeń jest stworzenie. Zob. 603.2.

> **Wywnioskowane.** Wskazują na to oficjalne notatki o stanie posiadacza i poprawka obrażeń od przedmiotu, ale nie stwierdzają one tej reguły.　[E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

**303.3** O zagrywaniu przedmiotu do pustego szeregu dzięki zdolności Werbunek zob. 805.2.

> **Wywnioskowane.** Redakcyjne odwołanie; słownik klienta jedynie wymienia Werbunek wśród słów kluczowych przedmiotów.　[E34](TESL_client_strings.txt) · [PZS17](https://www.elderscrollsportal.de/almanach/Legends%3AMobilisieren_f%C3%BCr_den_Krieg)

### 304. Karty wsparcia · Wsparcie

**304.1** Zagrane wsparcie zajmuje jedno z czterech miejsc na wsparcie swojego kontrolera. Nie zajmuje miejsca w żadnym szeregu.

> **Udowodnione.** Oficjalny opis aktualizacji kompilacji 60 zmniejsza liczbę miejsc na wsparcie z sześciu do czterech.　[E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**304.1a** Jeśli wszystkie cztery miejsca na wsparcie są zajęte, przy zagrywaniu nowego wsparcia gracz wybiera jedną ze swoich kart wsparcia do poświęcenia. Nowe wsparcie zajmuje zwolnione miejsce.

> **Udowodnione.** Nagranie oryginalnego klienta pokazuje wybór karty wsparcia do poświęcenia i nową zajmującą jej miejsce.　[H63](../en/TESL_Solo_2023.html) · [E89](https://discord.com/channels/186207370303504384/542218194434129930/544044199016661012)

> **Uwaga.** Okno wyboru karty wsparcia do poświęcenia ma przycisk Anuluj (H63).

**304.2** Zdolności ze słowem kluczowym Aktywacja są używane według uznania gracza. Zwykłej zdolności tego rodzaju można użyć raz w każdej własnej turze gracza, jeśli dostępne są wymagane użycia.

> **Udowodnione.** Teksty klienta mówią, że Aktywacja jest używana raz na turę. Części o własnych turach i użyciach są wywnioskowane.　[E34](TESL_client_strings.txt) · [E35](TESL_client_strings.txt)

**304.3** Zdolność wsparcia z warunkiem wyzwolenia zostaje zastosowana po spełnieniu tego warunku, bez wybierania Aktywacji.

> **Wywnioskowane.** Uogólnione z jednego nagrania, na którym Pierścień Namiry działa pod swoim warunkiem bez Aktywacji.　[H63](../en/TESL_Solo_2023.html)

## 4. Strefy i szeregi

### 400. Strefy

**400.1** Talia, ręka, plansza i stos kart odrzuconych to odrębne strefy. Położenie karty określa, które efekty mogą się do niej odnosić.

> **Wywnioskowane.** Redakcyjna definicja stref, poparta tylko referencyjną wiki. Żadne źródło nie stwierdza jej jako reguły.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U03](https://en.uesp.net/wiki/Legends:Card_Types)

**400.2** Jeśli zdolność wprost wskazuje strefę, karta w innej strefie nie spełnia tego wskazania.

> **Wywnioskowane.** Redakcyjna konsekwencja definicji stref. Żadne źródło tego nie stwierdza.

### 401. Talia, ręka i stos kart odrzuconych

**401.1** Zwykłe dobranie przenosi wierzchnią kartę talii do ręki. Przypadki szczególne opisano w 203, 700 i 701.

> **Wywnioskowane.** Dobieranie widać na nagraniu i wymieniają je teksty oficjalne. Tego, że dobierana karta to karta z wierzchu, nie stwierdza tu żadne źródło.　[H65](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**401.2** Gracz zwykle zagrywa karty z ręki. Jeśli efekt umieszcza kartę w ręce w inny sposób, warunek “draw a card” sprawdza się względem wskazanej operacji.

> **Wywnioskowane.** Zagrywanie z ręki jest oficjalnie stwierdzone. Część o sprawdzaniu warunku “draw a card” względem tej operacji jest uogólniona z tekstów kart.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E508](https://web.archive.org/web/20170204034628id_/https://bethesda.net/community/topic/22977/game-update-1-61-patch-notes) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

**401.3** Stos kart odrzuconych zawiera karty trafiające tam wskutek zniszczenia, odrzucenia z ręki i innych wskazanych przemieszczeń. O Przepędź i Pochłoń zob. 705.

> **Wywnioskowane.** Przenoszenie kart przy zniszczeniu i odrzuceniu opiera się na referencyjnej wiki. Tylko przypadek pełnej ręki odczytano z kodu klienta i zgłoszenia gracza.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [CC11](TESL_client_code.txt) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

### 402. Plansza i szeregi

**402.1** W zwykłej partii lewy szereg to Szereg frontowy, a prawy to Szereg taktyczny. Każdy gracz ma własną stronę każdego szeregu.

> **Udowodnione.** Oficjalne teksty i nagranie: Szereg taktyczny to prawy szereg, a drugim zwykłym szeregiem jest Szereg frontowy.　[E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E35](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**402.1a** Szereg frontowy nie ma specjalnych reguł. Specjalne szeregi są używane w trybach z 100.2; klient opisuje każdy z nich w dymku podpowiedzi szeregu.

> **Udowodnione.** Tekst klienta mówi, że Szereg frontowy nie ma specjalnych reguł, i podaje teksty specjalnych szeregów.　[E35](TESL_client_strings.txt) · [E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle)

**402.2** Strona szeregu mieści cztery stworzenia. Dla gracza szereg jest pełny, jeśli wszystkie cztery miejsca po jego stronie są zajęte.

> **Udowodnione.** Oficjalny artykuł: do czterech stworzeń w szeregu. Nagrania pokazują pełny szereg z nowym stworzeniem na czwartym miejscu.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.2a** Gdy wymagane jest zapełnienie obu zwykłych szeregów, sprawdza się po cztery miejsca w każdym z nich. Stworzenia przeciwnika się nie liczą.

> **Wywnioskowane.** Wynika z limitu czterech miejsc. Przypadek obu szeregów potwierdza tylko referencyjna wiki.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**402.3** Zagrywając stworzenie do pełnego szeregu, gracz może poświęcić jedno ze swoich stworzeń w tym szeregu, aby zwolnić miejsce.

> **Udowodnione.** Nagrania z oryginalnego klienta pokazują okno poświęcenia, gdy karta zostaje zagrana do pełnego szeregu.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.3a** Przy przywołaniu przez efekt prawo do poświęcenia stworzenia z 402.3 nie jest przyznawane automatycznie. Zob. 605.4.

> **Wywnioskowane.** Żadne źródło nie stwierdza tego ogólnie o przywołaniach przez efekt. Wyprowadzono to z poprawek pojedynczych kart.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

**402.3b** Wybór poświęcenia z 402.3 można anulować przed potwierdzeniem: karta wraca do ręki i nie wydaje się magii. Po poświęceniu nowe stworzenie zajmuje ostatnie miejsce w szeregu, a pozostałe się przesuwają.

> **Udowodnione.** Nagrania pokazują, że po anulowaniu karta wraca bez wydania magii, a nowe stworzenie trafia na ostatnie miejsce.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.4** Po wejściu do Szeregu taktycznego stworzenie bez słowa kluczowego Ochrona zwykle zyskuje Osłonę do początku następnej tury swojego kontrolera. O wyborze celu ataku zob. 503.3.

> **Udowodnione.** Tekst szeregu w kliencie, oficjalne artykuły, nagranie i kod klienta. Artykuł z bety wyklucza też słowo kluczowe Szarża (E503).　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E503](https://web.archive.org/web/20160604174928id_/https://legends.bethesda.net/articles/duck-and-cover-lane-strategies?locale=en&)

> **Uwaga.** Stworzenie bez Osłony, które zostaje zrabowane z Szeregu taktycznego, nie zyskuje Osłony (E454).

**402.4a** Przemienienie w miejscu nie liczy się jako ponowne wejście do Szeregu taktycznego na potrzeby uzyskania Osłony.

> **Udowodnione.** Twórcy stwierdzają w aktualizacji 2.3, że stworzenia przemienione w Szeregu taktycznym nie zyskują już ponownie Osłony.　[E470](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2407631646372555052) · [E127](https://www.youtube.com/watch?v=JmSmgePYhis&t=432s) · [E285](https://discord.com/channels/186207370303504384/186207370303504384/491780994521890816) · [E410](https://discord.com/channels/186207370303504384/186207370303504384/210470196048166912)

**402.4b** Gdy karta Złotousta Konfederacji Gildii na końcu tury przechodzi do Szeregu taktycznego, uzyskana przez nią Osłona znika na początku tury nowego kontrolera.

> **Wywnioskowane.** Opis aktualizacji mówi tylko, że karta Złotousta Konfederacji Gildii zyskuje Osłonę. To, kiedy Osłona się kończy, wyprowadzono z ogólnej reguły Osłony.　[Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**402.5** Gdy stworzenie się przemieszcza, zostaje zabrane z zajmowanego szeregu i umieszczone w drugim szeregu. Jeśli nie można go tam umieścić, ponieważ ta strona szeregu jest pełna, zostaje tam, gdzie jest, i nie liczy się to jako przemieszczenie.

> **Udowodnione.** Słownik klienta stwierdza pierwsze zdanie. Drugie jest uogólnieniem uwagi twórców z aktualizacji 1.69 dotyczącej jednej karty; pewien gracz mówi to samo o karcie Drapieżnik-przewodnik.　[N19](TESL_client_strings.txt) · [E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E223](https://discord.com/channels/186207370303504384/186207370303504384/1113366415441940541)

**402.5a** Stworzenie, które rabunek umieszcza w drugim szeregu rabującego na mocy 404.3, liczy się jako to, które się przemieściło.

> **Udowodnione.** Mówi o tym uwaga twórców z aktualizacji 1.68. Późniejszy wiersz o Euraxia Tharn nie mówi, czy jej rabunek liczy się jako przemieszczenie (A-208).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

### 403. Karty w grze

**403.1** Aby sprawdzić karty gracza w grze, liczy się jego stworzenia w grze, przedmioty na nich i jego karty wsparcia, o ile efekt nie wymaga węższego zbioru.

> **Wywnioskowane.** Uogólnienie na podstawie referencyjnej wiki i relacji gracza o karcie Zjednoczenie rodów.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**403.2** Przedmiot na stworzeniu może zapewniać atrybut na potrzeby 105.2b, choć nie liczy się jako kolejne stworzenie na potrzeby 402.2.

> **Wywnioskowane.** Opiera się na relacji gracza, że wyposażony przedmiot dał piąty atrybut.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh)

### 404. Zmiana kontroli i rabunek

**404.1** Gdy stworzenie w grze zostaje zrabowane, zmienia się jego kontroler. Jeśli jest wolne miejsce, pozostaje w tym samym szeregu.

> **Udowodnione.** Słownik klienta mówi, że zrabowana karta przechodzi na twoją stronę tego samego szeregu; artykuł pomocy technicznej to potwierdza. O pełnym szeregu zob. 404.3.　[N19](TESL_client_strings.txt) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [U19](https://en.uesp.net/wiki/Legends:Steal) · [E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

**404.1a** Zrabowane stworzenie, które wraca do ręki, trafia do ręki swojego aktualnego kontrolera. Zrabowane stworzenie, które zostaje zniszczone, trafia na stos kart odrzuconych tego gracza.

> **Udowodnione.** Kod klienta zwraca kartę jej aktualnemu właścicielowi; artykuł i gracze mówią to samo. Słownik klienta mówi, że zrabowana karta trafia na twój stos kart odrzuconych, gdy zostaje zniszczona.　[CC10](TESL_client_code.txt) · [N19](TESL_client_strings.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/) · [E63](https://discord.com/channels/186207370303504384/233312983734943744/571774004222885889) · [E559](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2415540140456756825)

**404.2** Zrabowanie karty z talii przenosi ją do ręki rabującego. Zagranie takiej karty to osobne zdarzenie.

> **Udowodnione.** Słownik klienta mówi, że karta zrabowana z talii trafia do ręki. Drugie zdanie ma charakter redakcyjny.　[N19](TESL_client_strings.txt) · [U19](https://en.uesp.net/wiki/Legends:Steal)

**404.3** Jeśli twoja strona tego szeregu jest pełna, zrabowane stworzenie przemieszcza się do twojego drugiego szeregu. Jeśli ten szereg też jest pełny, rabunek nic nie robi, a stworzenie zostaje u swojego kontrolera. Procedura dla pełnego szeregu przy zwykłym zagraniu z 402.3 nie ma zastosowania do rabunku.

> **Udowodnione.** Uwaga twórców z aktualizacji 1.68 mówi to o jednym pełnym szeregu; przypadek obu pełnych szeregów opiera się na kodzie klienta i graczach (E523). W kodzie drugi szereg jest ustawiany osobno dla każdej karty. Przed 1.68 stworzenie zostawało (N01, E364).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [CC01](TESL_client_code.txt) · [E523](https://discord.com/channels/186207370303504384/186207370303504384/655767166901026816) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

> **Uwaga.** Twórcy piszą, że od aktualizacji 1.68 stworzenie zrabowane do pełnego szeregu przemieszcza się do twojego drugiego szeregu (E450); w 2.2.1 naprawili rabunek z pełnych szeregów dla kart Miraak, Dragonborn, Aresztowanie, Wola Mecinara i Zdrada Chodali (X01).

## 5. Tura i walka

### 500. Początek tury

**500.1** Na początku tury stosuje się odnawianie magii z 106.2, zwykłe dobranie z 401.1 i właściwe zdolności początku tury.

> **Udowodnione.** Oficjalne opisy aktualizacji wymieniają dobranie w turze i efekty z początku tury. Część o przywracaniu magii wywnioskowano tutaj.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [H65](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**500.2** Karta Mistrz płatnerski wzmacnia przedmiot przed zwykłym dobraniem. Zwykłe dobranie poprzedza zdolności początku tury, które dodają karty do ręki.

> **Udowodnione.** Stwierdzone w opisach aktualizacji 2.7 i 2.2.1. Dla klienta 2.0 sprzed 2.2.1 przeczy temu zgłoszenie gracza: E26.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

**500.3** Regeneracja działa na początku tury kontrolera stworzenia. Zob. 704.3.

> **Udowodnione.** Mówi o tym słownik klienta.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

> **Uwaga.** Lista w 500.1 nie ustala pełnej kolejności dla wszystkich par zdarzeń. Na przykład ta reguła nie ustala wzajemnej kolejności Regeneracji i karty Mistrz płatnerski.

### 501. Działania aktywnego gracza

**501.1** W swojej turze gracz może w wybranej przez siebie kolejności zagrywać karty, atakować, korzystać z dostępnych zdolności Aktywacja i używać Pierścienia magii.

> **Wywnioskowane.** Żaden oficjalny tekst nie stwierdza tu dowolnej kolejności działań. Opiera się ona na referencyjnej wiki i ogólnej obserwacji.　[U02](https://en.uesp.net/wiki/Legends:Getting_Started) · [E35](TESL_client_strings.txt) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

**501.1a** Gracz może zagrać kartę między dwoma atakami. Osobne zadeklarowanie wszystkich atakujących nie jest wymagane.

> **Wywnioskowane.** Żadne tutejsze źródło nie stwierdza ani nie pokazuje jako reguły karty zagranej między dwoma atakami.　[U04](https://en.uesp.net/wiki/Legends:Creatures)

**501.2** Możliwość przyznana w turze przeciwnika obejmuje tylko przewidziane działanie. Zob. 703.

> **Wywnioskowane.** Redakcyjne streszczenie możliwości, jaką daje Proroctwo. Żadne źródło nie stwierdza tego limitu ogólnie.　[U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**501.3** Gracz może zakończyć swoją turę, nawet jeśli ma jeszcze dostępne ataki, karty lub magię.

> **Wywnioskowane.** Żadne tutejsze źródło nie stwierdza tego wprost. To redakcyjne sformułowanie zwykłej gry.

### 502. Koniec tury i Wprawa

**502.1** Na końcu tury Wprawa sprawdza, czy gracz zagrał w tej turze co najmniej jedną kartę rodzaju Akcja, Przedmiot lub Wsparcie.

> **Udowodnione.** Oficjalny dziennik twórców: Wprawa działa na końcu twojej tury, jeśli zagrałeś akcję, przedmiot lub wsparcie.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2** Każda właściwa zdolność Wprawa rozstrzyga się raz na ten koniec tury, niezależnie od liczby spełniających warunek zagrań.

> **Wywnioskowane.** Oficjalne sformułowanie nie mówi, ile razy. Jednokrotne rozstrzygnięcie odczytano z postaci warunku.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2a** Wyposażenie bez zagrania przedmiotu nie spełnia warunku. Przy słowie kluczowym Werbunek zagranie przedmiotu się liczy.

> **Wywnioskowane.** Wyposażanie przez efekt opiera się na referencyjnej wiki. Część o słowie kluczowym Werbunek nie ma bezpośredniego źródła.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower)

**502.3** Jeśli jednocześnie mają zastosowanie Wprawa karty Złotousta Konfederacji Gildii i Wprawa karty Kawalerzystka Konfederacji Gildii lub Zabijaka Konfederacji Gildii, najpierw następuje zamiana dokonywana przez kartę Złotousta Konfederacji Gildii. Następnie uwzględnia się zmienioną kontrolę.

> **Udowodnione.** Oficjalna aktualizacja 2.12 ustawia kartę Złotousta Konfederacji Gildii przed kartami Kawalerzystka Konfederacji Gildii i Zabijaka Konfederacji Gildii.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 503. Atak i wybór celu

**503.1** Stworzenie z dodatnią mocą może zwykle zaatakować raz w każdej turze swojego kontrolera, począwszy od jego pierwszej tury po przywołaniu.

> **Udowodnione.** Komunikaty odmowy w kliencie obejmują brak mocy, świeżo zagrane stworzenie i wykorzystany atak.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E516](https://web.archive.org/web/20181119032538id_/https://legends.bethesda.net/en/article/tk87e42hmScco4s0aEucw/the-elder-scrolls-legends-2-3-patch-notes)

**503.1a** Szarża znosi ograniczenie ataku w turze przywołania. Ograniczenia dotyczące celu i liczby ataków pozostają.

> **Udowodnione.** Nagranie pokazuje stworzenie z Szarżą atakujące w turze, w której zostało zagrane. Część o innych ograniczeniach wywnioskowano.　[E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.1b** Spętanie zabrania atakować przez czas trwania Spętania. Zob. 704.4.

> **Udowodnione.** Komunikat klienta: stworzenia objęte Spętaniem nie mogą atakować.　[E35](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle)

**503.2** Dozwolonym celem zwykłego ataku jest przeciwnik lub dostępne wrogie stworzenie w szeregu atakującego.

> **Udowodnione.** Komunikaty odmowy w kliencie i oficjalny artykuł: nie ma ataków przez barierę między szeregami.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.3** Stworzenie z Osłoną nie może zostać wybrane na cel ataku. Osłona sama przez się nie chroni przed wybraniem przez akcję lub zdolność.

> **Udowodnione.** Komunikat klienta i oficjalne artykuły: Osłona powstrzymuje ataki, ale nie zaklęcia ani zdolności.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.3a** Stworzenie z Ochroną nie może zyskać Osłony.

> **Udowodnione.** Mówi o tym słownik klienta, a w kodzie klienta Osłona nie jest dodawana stworzeniu z Ochroną. Aktualizacja 1.70.1 naprawiła jedną kartę, która dawała Osłonę stworzeniu z Ochroną.　[N23](TESL_client_strings.txt) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E373](https://discord.com/channels/186207370303504384/186207370303504384/321207316084948992)

> **Uwaga.** Artykuł o taliach na stronie gry i pewien gracz mówią, że Ochrona dana stworzeniu z Osłoną sprawia, że można je zaatakować (E465, E373). Nie znaleziono nagrania, które by to pokazywało.

**503.3b** Gdy stworzenie z Osłoną atakuje, traci Osłonę.

> **Udowodnione.** Mówi o tym słownik klienta. Na nagraniu atakuje stworzenie ze znacznikiem, który wygląda jak Osłona, a po ataku znacznik znika.　[N23](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**503.4** Jeśli w szeregu atakującego znajduje się dostępne wrogie stworzenie z Ochroną, celem ataku musi być jedno z takich stworzeń.

> **Udowodnione.** Komunikat klienta “Guards must be attacked” i poradnik z bety wiążący Ochronę z szeregiem.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E465](https://web.archive.org/web/20161213000319id_/https://legends.bethesda.net/articles/wisdom-of-ancients-halls-of-the-dwemer?locale=en) · [E95](https://www.youtube.com/watch?v=4Us9MLKkdxI&t=249s)

> **Przykład.** Stworzenie z Ochroną w Szeregu frontowym nie przeszkadza stworzeniu w Szeregu taktycznym zaatakować przeciwnika.

> **Uwaga.** Od aktualizacji 71 karta Serpentine Stalker nie może omijać stworzeń z Ochroną, aby atakować w drugim szeregu (E515).

**503.5** Klient odrzuca niedozwolony atak i podaje powód. Jego komunikaty obejmują 503.1–503.4 oraz następujące przypadki.

> **Udowodnione.** Komunikaty odmowy są w pliku lokalizacyjnym klienta.　[E35](TESL_client_strings.txt)

**503.5a** Stworzenie nie może zaatakować wrogiego stworzenia w drugim szeregu: “You can’t attack across a lane barrier.” Zob. 503.2.

> **Udowodnione.** Komunikat klienta przytoczony słowo w słowo, zgodny z oficjalnym artykułem.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.5b** Stworzenie, które wykorzystało swój atak w tej turze, nie może zaatakować ponownie: “This creature can’t attack again.” Zob. 503.1. Efekt może przyznać dodatkowy atak.

> **Udowodnione.** Komunikat klienta. To, że efekt może przyznać dodatkowy atak, wywnioskowano z oficjalnego wpisu o kartach Mistrz złodziei i Szybki cios.　[E35](TESL_client_strings.txt) · [H14](https://en.uesp.net/wiki/Legends:Patch/1.64)

**503.5c** Niektóre stworzenia nie mogą atakować przeciwnika, a niektórych nie można zaatakować: “This creature can’t attack your opponent.”, “This creature can’t be attacked.”

> **Udowodnione.** Komunikaty klienta podają oba ograniczenia. Nie zbadano, które karty je powodują.　[E35](TESL_client_strings.txt)

**503.5d** Od wersji 2.6 nie można zaatakować stworzenia ani gracza, który jest odporny na obrażenia: “That is immune to damage.” Zob. A-415.

> **Udowodnione.** Opis aktualizacji 2.6 i komunikat klienta.　[E55](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E35](TESL_client_strings.txt)

### 504. Obrażenia w walce i Bitwa

**504.1** Gdy atakowany jest gracz, atakujące stworzenie zadaje temu graczowi obrażenia równe swojej mocy.

> **Udowodnione.** Słownik klienta określa moc jako obrażenia zadawane w walce; nagrania pokazują spadek zdrowia gracza przy atakach.　[N22](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [U04](https://en.uesp.net/wiki/Legends:Creatures)

**504.2** Gdy atakowane jest stworzenie, uczestnicy walki jednocześnie zadają sobie nawzajem obrażenia równe swojej mocy. Obrażenia każdego źródła są przetwarzane z uwzględnieniem jego zdolności i ochrony odbiorcy.

> **Wywnioskowane.** Obrażenia zwrotne opierają się na referencyjnej wiki i relacji gracza. Żadne źródło nie stwierdza jednoczesności.　[U04](https://en.uesp.net/wiki/Legends:Creatures) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E202](https://discord.com/channels/186207370303504384/186207370303504384/858874721898856469)

**504.3** Jeśli efekt nakazuje Bitwę, wskazane stworzenia wymieniają obrażenia w walce. Taka walka sama przez się nie zużywa zwykłego ataku i nie przyznaje dodatkowego ataku.

> **Udowodnione.** Nagranie pokazuje Bitwę, w której oba stworzenia zadają obrażenia. Część o niewykorzystaniu zwykłego ataku wywnioskowano.　[E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E425](https://discord.com/channels/915948762638221362/915948762638221366/1191381321260470354) · [J08](https://tesl-decks.com/en/cards/squish-the-wimpy-pe)

**504.3a** Zdolność z warunkiem ataku wymaga ataku. Dla zdolności z warunkiem zadania obrażeń liczą się także spełniające warunek obrażenia z Bitwy.

> **Wywnioskowane.** W kodzie klienta Zgładzenie i podobne warunki zależą od obrażeń, a nie od ataku. Żadne źródło nie mówi wprost o warunkach dotyczących Bitwy.　[CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

**504.4** Śmiertelne obrażenia w walce mogą zniszczyć stworzenie przed następnym wzmocnieniem. Uzyskanie zdrowia przez gracza i przetrwanie stworzenia sprawdza się osobno.

> **Udowodnione.** Aktualizacja 2.2.1: karta Wieczny smok otrzymuje śmiertelne obrażenia w walce przed wzmocnieniem. Część o osobnych sprawdzeniach ma charakter redakcyjny.　[B11](https://legends-decks.com/archives/30659) · [Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Przykład.** Przy śmiertelnym uderzeniu zwrotnym następujące po nim +5/+5 nie ratuje karty Wieczny smok. W szeregu Monastyr następujące później +1/+1 tak samo nie ratuje stworzenia z Wyssaniem.

## 6. Zagrywanie, zdolności i efekty

### 600. Zagrywanie · Zagranie

**600.1** Gracz zagrywający kartę musi mieć pozwolenie na jej zagranie, dokonać wymaganych dozwolonych wyborów i zapłacić aktualny koszt, chyba że zagranie jest darmowe.

> **Wywnioskowane.** Ogólne sformułowanie wyprowadzone z jednej oficjalnej uwagi o karcie i wspomnień graczy. Żadne źródło nie podaje całej reguły.　[E520](https://web.archive.org/web/20190804205338id_/https://legends.bethesda.net/en/article/1wn8v5BiABbER7ObqOLy7v/the-elder-scrolls-legends-2-12-patch-notes) · [E297](https://discord.com/channels/186207370303504384/186207370303504384/505742493015605259)

> **Uwaga.** Od 2.12 kart Winter’s Grasp i Winter’s Touch nie można zagrać, jeśli wszystkie wrogie stworzenia są już objęte Spętaniem (E520).

**600.2** Pozwolenie na zagranie karty za darmo zwalnia ze zwykłego kosztu. Samo zagranie jest nadal zdarzeniem Zagranie.

> **Udowodnione.** Wydawca liczy zagrania ze strefy Proroctwa jako zagrania, a opisy aktualizacji traktują zagranie za koszt 0 jako zagranie. Zwolnienie z kosztu to znaczenie darmowego zagrania.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**600.3** Wynik zagrania określa rodzaj karty zgodnie z 301–304. Dodatkowe zdarzenia wywołane przez kartę liczy się osobno.

> **Wywnioskowane.** Redakcyjne odesłanie, które ustala pojęcia. Żadne źródło tego nie stwierdza.

**600.4** Karta przywołana z talii, ze stosu kart odrzuconych lub spoza gry nie liczy się jako zagrana dla zdolności odnoszących się do zagrania karty. Zagranie z ręki i natychmiastowe zagranie karty dobranej za runę zgodnie z 703.1 są przez takie zdolności liczone. Zob. 601.1. O ponownym zagraniu dzięki Zdradzie zob. 803.1a.

> **Udowodnione.** Opis aktualizacji 71 od wydawcy mówi, że za zagrane liczą się tylko karty zagrane z ręki lub ze strefy Proroctwa.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

### 601. Przywołanie i wyposażenie

**601.1** Przywołanie stworzenia wprowadza je do gry. Zwykłe zagranie stworzenia obejmuje przywołanie. Przywołanie przez efekt, który nie przewiduje zagrania karty, nie tworzy zdarzenia Zagranie dla tego stworzenia.

> **Udowodnione.** Wydawca mówi, że stworzenia przywołane z talii, ze stosu kart odrzuconych lub spoza gry nie zostały zagrane. Część o przywołaniu z ręki przez efekt wywnioskowano.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**601.2** Zdolność Przywołanie rozstrzyga się, gdy stworzenie z tą zdolnością zostaje przywołane. Efekt może osobno nakazać wykonanie Przywołania stworzenia już będącego w grze.

> **Udowodnione.** Słownik klienta mówi, że Przywołanie wyzwala się, gdy karta zostaje zagrana, oraz że wyzwala je także stworzenie przywołane przez Zastąp. Tekst karty i oficjalny opis aktualizacji pokazują ponowne wykonanie Przywołania stworzeń już będących w grze.　[N21](TESL_client_strings.txt) · [N19](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Uwaga.** Karta Thief of Dreams zagrana przy pustej ręce przeciwnika wchodzi do gry, a jej koszt zostaje opłacony, lecz jej Przywołanie nic nie robi (E236).

> **Uwaga.** Od 1.62 wybór Przywołania można anulować dla każdego stworzenia z wyjątkiem karty Ravenous Crocodile (E509).

**601.2a** Ponowne wykonanie Przywołania samo przez się nie powoduje nowego wejścia stworzenia do gry ani nowego zagrania. Jeśli ponownie wykonane Przywołanie przemienia stworzenie, do nowego stworzenia stosuje się 706.3.

> **Wywnioskowane.** Odczytano ze sformułowania karty Powstanie Ulfrika. Żadne źródło ani obserwacja nie stwierdza, że nie ma nowego wejścia ani zagrania.　[Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Uwaga.** Od 2.10 karta Back-Alley Footpad nie może obrać za cel stworzenia, które ma już Osłonę (E163).

> **Przykład.** Karta Powstanie Ulfrika wyzwala Przywołanie przyjaznych stworzeń. Jeśli jedno takie Przywołanie przywołuje inne stworzenie, jest to osobne przywołanie dla zdolności, które na nie czekają.

**601.3** Wyposażenie dołącza przedmiot do posiadacza. Zdarzenie Zagranie dla przedmiotu powstaje tylko wtedy, gdy zostaje on zagrany.

> **Wywnioskowane.** Opiera się głównie na referencyjnej wiki, która oddziela zagranie przedmiotu od wyposażania przez efekt.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Uwaga.** Karta Telekinesis, która przenosi przedmiot na stworzenie, nie powtarza Przywołania przedmiotu, który to stworzenie już nosi (E132).

### 602. Warunek i rozstrzyganie zdolności

**602.1** Warunek zdolności określa zdarzenie, na które ona reaguje. Przy sprawdzaniu warunku zagranie karty, zadanie obrażeń, zniszczenie i opuszczenie gry to odrębne zdarzenia.

> **Wywnioskowane.** Redakcyjna definicja pojęć. Oficjalne poprawki pojedynczych kart jedynie pokazują, że zdarzenia się różnią.　[E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E451](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

> **Uwaga.** Użycie karty Grappling Hook na stworzeniu, które nie może się przemieścić, ponieważ szereg jest pełny, nie liczy się jako przemieszczenie (E453). Karty otrzymane dzięki karcie Blackmail liczą się jako dobrane (E451).

**602.2** Wyzwolenie oznacza, że warunek reakcji został spełniony. Rozstrzygnięcie oznacza zastosowanie jej poleceń. Pojęcia te opisują kolejność wyników i nie zakładają określonej implementacji kolejki.

> **Wywnioskowane.** Redakcyjna definicja. Opis aktualizacji dotyczący słowa kluczowego Poszukiwanie skarbów jedynie pokazuje, że spełnienie warunku i rozstrzygnięcie mogą być rozdzielone.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**602.3** When wiąże reakcję ze wskazanym zdarzeniem. To słowo nie ustanawia jednej kolejności dla wszystkich kart. Dla słowa kluczowego Postać bestii i karty Herold Towarzyszy przy zniszczeniu runy moment ustalono w 703.3. Przy zagraniu akcji i zniszczeniu Znaku moment, w którym rozstrzyga się When, nie jest ustalony ogólną regułą. Zob. 602.4b, 602.4c i 602.6.

> **Wywnioskowane.** Redakcyjne uogólnienie: oficjalna uwaga pokazuje, że zdolność When mogła rozstrzygać się po efekcie. Otwarte przypadki podano jako nieustalone.　[A01](https://legends-decks.com/archives/30443) · [H02](https://en.uesp.net/wiki/Legends:Patch/1.66.0)

**602.4** After umieszcza rozstrzygnięcie reakcji w chwili po wskazanym zdarzeniu. Granice zdarzenia ustala się dla poszczególnych kart. Dla kart Nieustępliwa zbójczyni i Medyk z Gwiazdy Zarannej zniszczenie runy obejmuje reakcję przyznaną przez Proroctwo. Zob. 703.4. Dla kart Mistrzyni Kryszt. Wieży, Erudyta z Artaeum i Lillandryjska wiedźma zagranie akcji obejmuje zastosowanie jej efektu. Zob. 602.4a. Dla pozostałych kart samo słowo After nie ustanawia ani kolejności, ani wymagań wobec źródła.

> **Udowodnione.** Oficjalne opisy aktualizacji zmieniły lub potwierdziły After, aby ustalić moment rozstrzygnięcia. Kod klienta ma osobną kolejkę dla zdolności po runie. Ograniczenie dotyczące innych kart ma charakter redakcyjny.　[R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A01](https://legends-decks.com/archives/30443) · [CC08](TESL_client_code.txt)

**602.4a** Dla kart Mistrzyni Kryszt. Wieży, Erudyta z Artaeum i Lillandryjska wiedźma zdolność z warunkiem After you play an action rozstrzyga się po zastosowaniu efektu akcji. Zdolności kart Kantor Akatosha i Karczmarka Delphine są oznaczone jako After. Karta Kantor Akatosha uwzględnia stan planszy po akcji. Zob. 603.3a. Kolejność dla karty Karczmarka Delphine, gdy zagrywany jest Smok, nie jest ustalona.

> **Udowodnione.** Oficjalne uwagi dotyczące tych kart, a nagrania pokazują, że Lillandryjska wiedźma działa po efekcie. Otwarty punkt dotyczący karty Delphine podano jako otwarty.　[A01](https://legends-decks.com/archives/30443) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [A03](https://legends-decks.com/archives/31059)

> **Przykład.** Jeśli karta Lodowa burza zniszczy kartę Mistrzyni Kryszt. Wieży mającą 3 pkt zdrowia, wzmocnienie za akcję jej nie ratuje.

**602.4b** Dla zdolności z warunkiem When you play kolejność jej wyniku i efektu zagranej karty nie jest ustalona ogólną regułą.

> **Nieznane.** Sama reguła mówi, że nie ustalono ogólnej kolejności.　[A01](https://legends-decks.com/archives/30443) · [J07](https://tesl-decks.com/en/cards/auridon-paladin-bm)

> **Przykład.** Przed aktualizacją 1.63 karta Mistrzyni Kryszt. Wieży miała warunek When, a wzmocnienie otrzymywała dopiero po efekcie akcji. Zastąpienie tego słowa słowem After nie zmieniło zachowania.

**602.4c** Zdolność karty Rynek oszustów rozstrzyga się przed zastosowaniem efektu darmowej akcji, która ją wyzwoliła. Jeśli ten sam gracz ma też w grze kartę Lillandryjska wiedźma, kolejność jest następująca: Rynek oszustów, efekt akcji, Lillandryjska wiedźma.

> **Udowodnione.** Widoczne na kilku nagraniach z oryginalnego klienta. Kolejność z kartą Lillandryjska wiedźma widać tylko przed 2.11.　[E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E29](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30](https://www.youtube.com/watch?v=s57llLpZSGk) · [E126](https://www.youtube.com/watch?v=UBHUnesIGf4&t=1041s)

> **Przykład.** Przeciwnik ma 15 zdrowia. Gracz zagrywa darmową kartę Debilitate, mając w grze karty Rynek oszustów i Lillandryjska wiedźma. Rynek oszustów zostawia przeciwnika z 14, następnie Debilitate osłabia stworzenia i dwa z nich giną, następnie Lillandryjska wiedźma zadaje swoje 2 obrażenia (E28).

**602.5** Zmiana kontrolera przez akcję nie daje nowemu kontrolerowi reakcji karty Erudyta z Artaeum ani karty Lillandryjska wiedźma na zagranie samej rabującej akcji.

> **Udowodnione.** Opis aktualizacji 2.7 od wydawcy podaje tę poprawkę dla obu kart.　[A05](https://legends-decks.com/archives/30865) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**602.6** Reakcja na zniszczenie Znaku wymaga, by Znak został zniszczony. Zrabowanie Znaku zdolnością karty Ahnassi nie niszczy go i nie wywołuje takiej reakcji.

> **Udowodnione.** Opis aktualizacji 1.63 mówi, że Ahnassi zabiera Znak bez niszczenia go. Pewien gracz zgłaszał coś przeciwnego dla bety z 2016 roku (E357).　[H01](https://en.uesp.net/wiki/Legends:Patch/1.63) · [E407](https://discord.com/channels/186207370303504384/186207370303504384/214098024488501248) · [E357](https://discord.com/channels/186207370303504384/186207370303504384/231071851382571008)

**602.7** Karta Bibliotekarz z Arcanaeum otrzymuje wzmocnienie za dobraną kartę, nawet jeśli ta karta zostaje następnie odrzucona.

> **Udowodnione.** Uwaga z aktualizacji 1.70.0 od wydawcy w relacji UESP. Dotyczy tej jednej karty.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

### 603. Źródło, cel i wielkość efektu

**603.1** Źródłem zdolności jest karta, do której zdolność należy. Celem jest obiekt lub gracz wybrany dla efektu. Karta, która wywołała zdarzenie, i źródło reagującej zdolności mogą być różne.

> **Wywnioskowane.** Redakcyjna definicja źródła i celu. Żadne źródło jej nie stwierdza.

**603.2** Jeśli polecenie nakazuje, by stworzenie zadało obrażenia, za źródło tych obrażeń uznaje się wskazane stworzenie.

> **Wywnioskowane.** Wynika ze spisanych rozwiązań łamigłówek i tekstu jednej karty. Żadne nagranie ani wypowiedź twórców nie podaje ogólnej reguły.　[H51](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [RM02](https://tesl-decks.com/en/cards/renegade-magister-sn)

> **Przykład.** W rozwiązaniu łamigłówki C03 karta Konsul Dwóch Lamp z Likwidacją zostaje przeniesiona za pomocą karty Gambit łuczniczki i zadaje 1 pkt obrażeń karcie Górski tyran 6/6. Karta Górski tyran zostaje zniszczona.

> **Przykład.** Karta Odstępczy uczony mag zadaje własne dodatkowe obrażenia po obrażeniach z akcji. Przy sprawdzaniu źródła te dwa przypadki obrażeń się rozróżnia. Zob. B-920.

**603.3** Jeśli różne części efektu odnoszą się do wartości i do stanu planszy, moment sprawdzenia każdego warunku ustala się osobno.

> **Wywnioskowane.** Redakcyjna zasada wyprowadzona z dwóch poprawek karty Kantor Akatosha.　[A03](https://legends-decks.com/archives/31059) · [A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

**603.3a** Karta Kantor Akatosha uwzględnia koszt akcji w chwili jej zagrania. To, czy jest wolne miejsce, sprawdza się w chwili przywołania.

> **Udowodnione.** Oficjalne opisy aktualizacji: koszt zostaje ustalony w chwili zagrania, a miejsce zwolnione przez akcję pozwala na przywołanie.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A03](https://legends-decks.com/archives/31059)

> **Przykład.** Jeśli oba szeregi były pełne, ale akcja zwolniła miejsce, a karta Kantor Akatosha pozostała w grze, to, że na początku szeregi były pełne, nie zapobiega przywołaniu.

**603.4** Opuszczenie gry przez źródło, utrata jego zdolności i zniknięcie celu to różne zmiany. Skutek ustalony dla jednej z nich nie rozciąga się automatycznie na pozostałe.

> **Wywnioskowane.** Redakcyjna przestroga wyprowadzona z dwóch różnych oficjalnych poprawek. Żadne źródło nie stwierdza tego ogólnie.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes)

> **Uwaga.** Od aktualizacji 70.1 wzmocnienie Szkieletów od karty Bone Colossus znika, gdy ta karta opuszcza grę (E400).

**603.4a** Jeśli Przywołanie z celem zostało już wyzwolone, opuszczenie gry przez źródło samo przez się nie anuluje wyboru przewidzianego przez to Przywołanie, gdy wyboru nadal można dokonać. O jego ponownym wyzwoleniu zob. 601.2.

> **Udowodnione.** Opis aktualizacji 2.3 stwierdza, że Przywołanie z celem działa po opuszczeniu gry przez stworzenie. Nagrania to potwierdzają.　[S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [E01](https://www.youtube.com/watch?v=vL63fiSBGEw) · [H67](https://www.youtube.com/watch?v=otTRhd6c8WI) · [V25](../en/TESL_Sun_in_Shadow.html) · [H55](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29)

> **Przykład.** Podczas działania karty Powstanie Ulfrika karta Słońce w Cieniu może wrócić do ręki, zanim rozpoczęte już przeszukiwanie zostanie ukończone. Zagranie zwróconej karty stworzyłoby nowe Przywołanie.

**603.4b** W przypadku utraty zdolności przez źródło wskutek Uciszenia w czasie reakcji na zniszczenie runy stosuje się 703.4a.

> **Wywnioskowane.** Redakcyjne odesłanie do 703.4a. Przypadek, który leży u podstaw, podano w oficjalnym opisie aktualizacji 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC03](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

**603.4c** Karta Ruch w cieniu na końcu tury nie przenosi stworzenia, które do tej chwili opuściło grę.

> **Udowodnione.** Uwaga z aktualizacji 1.68.0 od wydawcy naprawia dokładnie to dla karty Ruch w cieniu.　[H08](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**603.5** Zdolność może składać się z kolejnych części. To, czy skutki poprzedniej części są wykonywane między częściami, ustala się dla każdej karty osobno. Zob. 603.5a.

> **Wywnioskowane.** Redakcyjne uogólnienie na podstawie pojedynczych kart. Żadne źródło tego nie stwierdza.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**603.5a** Karta Łowcy-zabójcy przeprowadza dwie Bitwy jako dwie części. Jeśli zostanie zniszczona po pierwszej Bitwie, druga Bitwa nie jest przeprowadzana. Stworzenie przywołane po pierwszej może stać się celem drugiej Bitwy.

> **Udowodnione.** Opisy aktualizacji od wydawcy: dwie części, śmierć od Likwidacji przed drugą Bitwą i późniejsze stworzenie jako cel.　[H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H18](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

**603.5b** Karta Palce góry zadaje kolejno trzy porcje obrażeń. Stworzenie zniszczone przez pierwszą porcję opuszcza grę przed drugą.

> **Udowodnione.** Widoczne na jednym nagraniu: pierwsze stworzenie odchodzi przed drugim pociskiem. Kolejność animacji przyjęto za kolejność rozstrzygania.　[H60](../en/TESL_Solo_2023.html)

**603.6** Od wersji 1.69.0 Poszukiwanie skarbów nie przerywa wykonywanego efektu. Jeśli karta kończąca Poszukiwanie skarbów zostaje dobrana w trakcie efektu, zdolność rozstrzyga się po zakończeniu tego efektu.

> **Udowodnione.** Uwaga z aktualizacji 1.69.0 od wydawcy w relacji UESP, z tym samym przykładem dwóch kart.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

> **Przykład.** Efekt dobiera dwie karty i pierwsza kończy Poszukiwanie skarbów. Zdolność Poszukiwanie skarbów rozstrzyga się po dobraniu drugiej karty.

### 604. Kilka mających zastosowanie efektów

**604.1** Jeśli kilka zdolności odnosi się do jednego zdarzenia, gra ustala kolejność ich rozstrzygania. Gracz dokonuje tylko tych wyborów, które są mu dane.

> **Udowodnione.** Oficjalne opisy aktualizacji ustalają porządek sortowania. Nagranie pokazuje dwie odpowiedzi po kolei. Kod klienta ma porównanie dla tego porządku; jego użycia nie widać.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E100](https://www.youtube.com/watch?v=Yc5Gm9VdmtA&t=139s) · [CC08](TESL_client_code.txt)

**604.1a** Jeśli jedno zdarzenie spełnia warunek dwóch kopii karty Nocna Matka kontrolowanych przez jednego gracza, rozstrzygają się one po kolei, w kolejności, w jakiej zostały zagrane. Pierwsza wykonuje cały swój efekt, łącznie z dobraniem, zanim zacznie druga.

> **Udowodnione.** Widoczne na jednym nagraniu z dwiema kopiami. Porównanie w kodzie klienta również ustawia równe karty w kolejności zagrania.　[H62](../en/TESL_Solo_2023.html) · [E431](https://discord.com/channels/915948762638221362/915948762638221366/1100516406648389693) · [CC08](TESL_client_code.txt)

**604.1b** Karta Nocna Matka wyzwala się, gdy tylko jej warunek zostanie spełniony przez śmierć stworzenia. Nie czeka na koniec tury. Jeśli kilka stworzeń ginie jednocześnie, jej efekt następuje po ich śmierci.

> **Udowodnione.** Widoczne na nagraniach: wsparcie reaguje, gdy animacja śmierci jeszcze trwa, oraz po kilku śmierciach naraz.　[H74](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75](https://www.youtube.com/watch?v=XH-IGIcR1l8) · [H62](../en/TESL_Solo_2023.html)

**604.2** Rozstrzygnięcie jednej zdolności może zmienić stan sprawdzany przez inną. Jeśli specjalna reguła ustala ich wzajemną kolejność, stosuje się ona do wskazanej pary. Zob. 502.3 i 605.

> **Wywnioskowane.** Redakcyjna zasada, która odsyła do innych reguł. Pojedyncze oficjalne poprawki dla par kart jedynie ją ilustrują.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

> **Uwaga.** Przy karcie Altar of Despair nowe stworzenie wchodzi do gry i wykonuje swoje Przywołanie przed Ostatnim tchnieniem poświęconego stworzenia, sądząc po animacji (E94, E93).

**604.3** Gdy kilka stworzeń jest przywoływanych jednocześnie, na potrzeby zdolności karty Smok ognistej włóczni jedno uznaje się za przywołane jako ostatnie. Pozycja w szeregu sama przez się nie determinuje tego wyboru.

> **Udowodnione.** Oficjalny opis aktualizacji 2.13 mówi, że przy grupowym przywołaniu Smok wybiera jedno ostatnie stworzenie. Część o pozycji w szeregu wywnioskowano.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

> **Uwaga.** Przy karcie Raise Dead oba stworzenia wchodzą do gry przed wykonaniem Przywołania pierwszego z nich (E131).

**604.4** Dla zdolności reagującej na zdarzenie własnej karty obowiązują warunki tej zdolności.

> **Wywnioskowane.** Redakcyjna zasada. Oficjalne poprawki i rozwiązanie łamigłówki pokazują, że karty się różnią.　[J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H53](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29)

> **Przykład.** Zgodnie z rozwiązaniem łamigłówki D07 zdolność karty Najwyższa atromantka reagująca na przywołanie innego stworzenia wyzwala się także dla stworzeń Atronach ognia przywołanych przez jej własne Przywołanie. Wniosek uzyskano przez obliczenie na podstawie spisanego rozwiązania.

**604.4a** Karta Rynek oszustów nie reaguje na własne darmowe zagranie.

> **Udowodnione.** Oficjalny opis aktualizacji 1.62 stwierdza to dla kosztu obniżonego do 0.　[E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**604.4b** Karta Łaska Liściozdroju zagrana za darmo nie zwraca samej siebie w odpowiedzi na leczenie, które karta Rynek oszustów daje za to zagranie. Inna kopia w stosie kart odrzuconych może wrócić.

> **Udowodnione.** Opis aktualizacji 1.65.1 od wydawcy naprawia powrót karty samej siebie. Część o innej kopii wywnioskowano.　[J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H05](https://en.uesp.net/wiki/Legends:Patch/1.65.1)

### 605. Kolejność przy przywołaniu

**605.1** Karta Strateg Lwiej Straży przyznaje Znak przed rozstrzygnięciem Przywołania karty Upadły smok.

> **Udowodnione.** Oficjalny opis aktualizacji 2.12 podaje tę kolejność.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**605.2** Karta Cesarska rzemieślniczka sprawdza zdrowie karty Oddany sojusznik z uwzględnieniem wzmocnienia, które karta Oddany sojusznik otrzymuje z własnej zdolności.

> **Udowodnione.** Oficjalny opis aktualizacji 2.14 stwierdza, że karta Oddany sojusznik otrzymuje warunkowe wzmocnienie.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

**605.2a** Karta Wysoki Hrothgar stosuje swój efekt po zdolnościach kart Mechaniczny smok i Tan Pękniny.

> **Udowodnione.** Opis aktualizacji 2.7 ustala tę kolejność dla obu stworzeń.　[S05](https://legends-decks.com/archives/30865) · [H50](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**605.2b** Karta Cesarska rzemieślniczka daje karcie Szukający guza +1/+1 i Ochronę przed Bitwą przeprowadzaną przez Przywołanie tej karty Szukający guza.

> **Udowodnione.** Widoczne na jednym nagraniu i wymagane przez dwa spisane rozwiązania łamigłówek. Przewidywanie pewnego gracza jest z tym niezgodne (E319).　[H69](https://www.youtube.com/watch?v=k8si48VnEbk) · [H54](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [E319](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154)

> **Uwaga.** Inne karty mogą zareagować przed Przywołaniem wchodzącego stworzenia: Berserker of the Pale wzmacnia kartę Mulaamnir przed jej Bitwą (E98), karty wsparcia leczą przed kartą Blackreach Rebuilder (E99).

**605.3** Karty Fabrykant skarabeusz, Ogar fabrykant i Fabrykant kagouti uwzględniają neutralną kartę utworzoną przy ich przywołaniu.

> **Udowodnione.** Oficjalny opis aktualizacji 2.15 naprawia to dla trzech Fabrykantów.　[S02](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [S01](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/)

> **Uwaga.** Od 2.3 w przypadku efektów, które sprawdzają moc lub zdrowie przy przywołaniu, najpierw stosowane są inne wzmocnienia (E471).

**605.4** Gdy brakuje miejsca, uwzględnia się rodzaj przywołania i ograniczenia efektu, który je tworzy.

> **Wywnioskowane.** Redakcyjne uogólnienie: oficjalne poprawki pokazują, że przy pełnych szeregach różne karty zachowują się różnie.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E469](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3167611029753566696) · [E457](https://web.archive.org/web/20180621161705id_/https://legends.bethesda.net/en/article/2CqOPfim24IaU2QqCEaOkc/game-update-72-patch-notes-may-2-2018)

> **Uwaga.** Karta Raise Dead umieszcza oba stworzenia w jedynym szeregu, w którym jest miejsce; karta Conscription nie odrzuca już kart, których nie może umieścić (E469). Karta Genius Pathmage w pełnym szeregu przywołuje do drugiego (E457).

**605.4a** Jeśli szereg karty Uczona przywołania jest pełny, jej Atronach mrozu może pojawić się w drugim szeregu.

> **Udowodnione.** Oficjalny opis aktualizacji 2.2.1 stwierdza to dla karty Uczona przywołania.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**605.4b** Jeśli oba szeregi są pełne, karta Gaj Histów nie jest poświęcana na początku tury dla przywołania, które nie może nastąpić.

> **Udowodnione.** Oficjalny opis aktualizacji 2.2.1: karta Gaj Histów nie jest poświęcana bez efektu, gdy oba szeregi są pełne.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E507](https://web.archive.org/web/20171228123236id_/https://legends.bethesda.net/articles/letter-from-the-devs-jan-2017)

**605.5** Przywołanie karty Zaprzysiężony Paktu rozstrzyga się po tym, jak zostanie ona w pełni wprowadzona do gry.

> **Udowodnione.** Uwaga z aktualizacji 2.10 od wydawcy w relacji UESP. Dotyczy tej jednej karty.　[H11](https://en.uesp.net/wiki/Legends:Patch/2.10)

**605.6** Karta Matka ogników tworzy kopie zagranego stworzenia, zanim Przywołanie tego stworzenia poprosi o cel. Następnie zdolności Przywołanie oryginału i kopii rozstrzygają się w kolejności ich pojawienia się.

> **Udowodnione.** Widoczne na jednym nagraniu: kopie pojawiają się przed prośbą o cel. Kolejność Przywołań po tym wywnioskowano.　[H59](../en/TESL_Solo_2023.html) · [E269](https://discord.com/channels/186207370303504384/186207370303504384/447912624341123085)

**605.6a** Od wersji 1.59.2 karta Matka ogników nie kopiuje samej siebie, nawet jeśli jej koszt wynosi 2.

> **Udowodnione.** Uwaga z aktualizacji 1.59.2 od wydawcy w relacji UESP. Mówi o kopiowaniu samej siebie, a nie innej karty Matka ogników.　[H76](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E378](https://discord.com/channels/186207370303504384/186207370303504384/214873850750566400)

**605.6b** Karta Matka ogników kopiuje także stworzenie zagrane dzięki Proroctwu w turze przeciwnika.

> **Udowodnione.** Widoczne na jednym nagraniu z klienta sprzed 2.0. Nie przytoczono żadnego nagrania z ostatecznego klienta.　[E10](https://www.youtube.com/watch?v=K37fjiH11HE)

## 7. Działania w grze i stany

### 700. Dobranie i limit kart w ręce

**700.1** Przy zwykłym dobraniu gracz bierze wierzchnią kartę swojej talii. Jeśli talia jest pusta, stosuje się 701.

> **Wywnioskowane.** Redakcyjna definicja: żadne źródło nie stwierdza, że brana jest wierzchnia karta. Odniesienie do pustej talii zgadza się z kodem klienta i artykułem z poradami.　[CC02](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2** Zwykły Limit kart w ręce wynosi dziesięć kart. Jeśli ręka jest już pełna, zwykłe dobranie nie dodaje do niej kolejnej karty.

> **Udowodnione.** Słownik klienta podaje limit dziesięciu kart; kod klienta potwierdza, że karta dobrana do pełnej ręki w niej nie zostaje.　[H58](../en/TESL_Solo_2023.html) · [CC11](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2a** Karta, którą efekt dobiera z talii, gdy ręka jest pełna, nie trafia na rękę. Klient pokazuje komunikat “Masz za dużo kart w ręku”, a karta zostaje spalona.

> **Udowodnione.** Nagrania pokazują komunikat i spaloną kartę; artykuł pomocy technicznej i kod klienta to potwierdzają i wymieniają stos kart odrzuconych.　[CC11](TESL_client_code.txt) · [N04](https://web.archive.org/web/20200921181835id_/https://help.bethesda.net/app/answers/detail/a_id/38161/~/why-did-the-card-i-drew-disappear-and-not-go-into-my-hand-in-the-elder-scrolls%3A) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E07](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [H65](../en/TESL_Solo_2023.html) · [E238](https://discord.com/channels/186207370303504384/186207370303504384/529887476106657812)

> **Uwaga.** Karta spalona przy pełnej ręce trafia na stos kart odrzuconych (N04, CC11).

**700.3** Ten limit nie wymaga natychmiastowego zmniejszenia ręki do dziesięciu kart po rozdzieleniu karty podwójnej. Zob. 203.

> **Wywnioskowane.** Opiera się na zgłoszeniach graczy o rękach liczących ponad dziesięć kart po rozdzieleniu i na poradzie klienta przytoczonej przez wiki. Żadne nagranie nie pokazuje rozdzielenia.　[F03](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**700.3a** Według słownika pojęć w kliencie niezagrana karta z Proroctwem może zwiększyć liczbę kart w ręce powyżej dziesięciu.

> **Udowodnione.** Mówią o tym własny słownik klienta i artykuł pomocy technicznej. Dla bety przeczy temu wspomnienie gracza: E356.　[H58](../en/TESL_Solo_2023.html) · [N03](https://web.archive.org/web/20200921180502id_/https://help.bethesda.net/app/answers/detail/a_id/35431/~/why-was-my-opponent-able-to-have-more-than-10-cards-in-their-hand-in-the-elder) · [E377](https://discord.com/channels/186207370303504384/186207370303504384/215536857679790080) · [E69](https://discord.com/channels/186207370303504384/233312983734943744/432841884269019139) · [E356](https://discord.com/channels/186207370303504384/186207370303504384/218459687580860416)

> **Uwaga.** Nagrania pokazują ręce znacznie przekraczające dziesięć kart; jak można wywnioskować, karty, które Mecinar umieszcza w ręce, najwyraźniej nie podlegają temu limitowi (H65).

**700.4** Gdy ręka jest pełna, karta Łaska Liściozdroju, która powinna wrócić przy leczeniu, pozostaje na stosie kart odrzuconych. Karta Odzysk zwraca nie więcej kopii, niż jest wolnych miejsc.

> **Udowodnione.** Oficjalny opis 2.10 i ogłoszenie o poprawce mówią, że te dwa efekty nie dodają kart do pełnej ręki.　[L06](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L03](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04](https://legends-decks.com/archives/31218)

### 701. Pusta talia · Brak kart

**701.1** Jeśli gracz musi dobrać kartę z pustej talii i ma nienaruszoną runę, jedna nienaruszona runa zostaje zniszczona.

> **Udowodnione.** Widoczne na nagraniach z oryginalnego klienta i odczytane z jego kodu; oficjalna uwaga to potwierdza.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**701.1a** Za zniszczenie runy na mocy 701.1 nie wykonuje się nowego dobrania. Pozostałe runy nie są automatycznie niszczone w ramach tej samej próby.

> **Udowodnione.** Oficjalny opis 2.6 stwierdza, że nie ma powtórnego dobrania; kod klienta i nagrania potwierdzają, że na każdą próbę przepada jedna runa.　[CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe)

**701.1b** Pełna ręka nie znosi 701.1 ani 701.2.

> **Udowodnione.** Nagrania pokazują, że karta Brak kart rozstrzyga się przy dziesięciu kartach w ręce.　[E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [E02](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [CC02](TESL_client_code.txt) · [E16](https://steamcommunity.com/app/364470/discussions/0/3109141414219557899/)

> **Uwaga.** Brak kart obniża też zdrowie do progu zniszczonej runy (z 48 do 20, gdy zostały cztery runy); gdy nie ma już żadnej runy, zdrowie spada do 0 (E528, CC02).

**701.1c** 701.1 i 701.2 stosują się do każdego dobrania, na które w talii nie ma karty, raz za każde takie dobranie, niezależnie od tego, czy jest to zwykłe dobranie, czy efekt karty. Dla Lockpick obowiązuje to od wersji 1.66.0; dla kart Rekrut Gildii Złodziei, Fate Weaver i Nahkriin od wersji 1.69.0.

> **Udowodnione.** Kod klienta stosuje regułę raz dla każdego brakującego dobrania, bez względu na jego przyczynę; oficjalne opisy aktualizacji w ten sam sposób poprawiają pojedyncze karty dobierające. Dla czynności dobrania regułę można wyłączyć; nie wiadomo, czy robi to którakolwiek karta.　[CC02](TESL_client_code.txt) · [E50](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [E49](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [E455](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861751) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553)

**701.2** Jeśli przed próbą dobrania nie było już nienaruszonych run, stosuje się 104.3b, z zastrzeżeniem 104.4.

> **Udowodnione.** Odczytane z kodu klienta i widoczne na nagraniach, na których zdrowie spada do 0, gdy nie ma już żadnej runy.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

> **Przykład.** Gracz ma jedną runę i żadnej karty w talii. Pierwsza próba dobrania niszczy runę. Dopiero następna próba, już bez runy, spełnia warunek 104.3b.

### 702. Runy

**702.1** Początkowe progi run to 25, 20, 15, 10 i 5 punktów zdrowia. Gdy zdrowie spada do progu lub poniżej niego, odpowiadająca mu nienaruszona runa zostaje zniszczona.

> **Udowodnione.** Nagrania pokazują runy zniszczone przy tych progach; zgadzają się z tym artykuł pomocy technicznej i wiki.　[H63](../en/TESL_Solo_2023.html) · [E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2** Każda przekroczona nienaruszona runa jest liczona raz. Późniejsze leczenie nie przywraca zniszczonych run.

> **Udowodnione.** Nagranie pokazuje, że po leczeniu ponowne przekroczenie tego samego progu nie powoduje dobrania karty.　[H64](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2a** Runa przywrócona, gdy zdrowie jej właściciela jest już poniżej progu tej runy, pozostaje nienaruszona do czasu, aż ten gracz następnym razem straci zdrowie.

> **Udowodnione.** Widoczne na jednym nagraniu: runa przywrócona przy ujemnym zdrowiu pozostaje do następnej utraty zdrowia.　[H79](https://www.youtube.com/watch?v=fBi3BqqJ3_4)

**702.2b** Od wersji 2.10, jeśli gracz otrzymuje śmiertelne obrażenia i zostaje z tego stanu wyleczony, runy przekroczone przez te obrażenia zostają zniszczone, a gracz dobiera za nie karty.

> **Udowodnione.** Stwierdzone w oficjalnym opisie aktualizacji 2.10. Nie ma nagrania z klienta.　[H95](https://en.uesp.net/wiki/Legends:Patch/2.10)

> **Przykład.** Gracz ma 26 punktów zdrowia. Po 7 punktach obrażeń zostaje mu 19. Jeśli obie runy, na 25 i 20, są nienaruszone, obie zostają zniszczone.

**702.3** Za każdą zniszczoną runę jej właściciel zwykle dobiera kartę. Wyjątek dla mechaniki Brak kart podano w 701.1a.

> **Udowodnione.** Nagrania pokazują kartę dobraną za zniszczoną runę; wyjątek dla mechaniki Brak kart znajduje się w kodzie klienta i w oficjalnym opisie aktualizacji.　[E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**702.4** Jeśli zdolność wymaga jedynie zniszczenia runy, kwalifikuje się także zniszczenie przez obrażenia ze specjalnego szeregu. Jeśli wskazane jest przyjazne stworzenie, to właśnie to stworzenie musi zniszczyć runę.

> **Udowodnione.** Oficjalny opis 2.12 stwierdza część o specjalnych szeregach. Część o wskazanym przyjaznym stworzeniu jest wywnioskowana.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**702.5** Jeśli efekt wymaga zniszczenia runy gracza, a ten gracz nie ma nienaruszonych run, zdrowie tego gracza zostaje zmniejszone do zera i stosuje się 104.3a, z zastrzeżeniem 104.4 i karty Mechaniczne Serce. Dla dobrania z pustej talii stosuje się 701.2.

> **Wywnioskowane.** Oficjalny wpis o karcie Lyris Titanborn i odpowiedź twórcy o karcie The Ultimate Heist mówią, że taki gracz przegrywa. To, że zdrowie zostaje zmniejszone do zera, oraz część o karcie Mechaniczne Serce opierają się na referencyjnej wiki i graczach.　[E187](https://discord.com/channels/186207370303504384/186207370303504384/636242643348750366) · [E169](https://discord.com/channels/186207370303504384/360856235676925952/563462855685308489) · [H23](https://en.uesp.net/wiki/Legends:Runes) · [E14](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E15](https://en.uesp.net/wiki/Legends:The_Ultimate_Heist) · [E68](https://discord.com/channels/186207370303504384/233312983734943744/699606508043894885)

> **Przykład.** Przeciwnik ma 40 punktów zdrowia i żadnej nienaruszonej runy. Karta The Ultimate Heist zmniejsza zdrowie przeciwnika do zera i mimo to rabuje kartę.

### 703. Reakcja runy · Proroctwo

**703.1** Gdy gracz dobiera kartę z Proroctwem za zniszczenie runy, może ją natychmiast zagrać za darmo. Jeśli tego nie zrobi, karta zwykle zostaje na ręce.

> **Udowodnione.** Nagrania pokazują natychmiastowe zagranie; artykuł pomocy technicznej stwierdza, że nic ono nie kosztuje; słownik klienta pokazuje niezagraną kartę na ręce.　[E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [H58](../en/TESL_Solo_2023.html) · [E472](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3316234163929076582) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.1a** Dla oczekującej decyzji klient ma komunikat “REACTION”. Czas na decyzję jest ograniczony. Zob. 107.2.

> **Udowodnione.** Komunikat znajduje się w pliku tekstowym klienta, a limit czasu w opisach aktualizacji. Związek komunikatu z mechaniką Proroctwo odczytano z wewnętrznej nazwy ciągu znaków.　[E33](TESL_client_strings.txt) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64)

**703.1b** Kartę dobraną za runę i zagraną poprzez Proroctwo uznaje się za dobraną. Zdolność, która stosuje się do karty w chwili jej dobrania, uznaje się za mającą zastosowanie do tej karty.

> **Wywnioskowane.** Uogólnienie z trzech oficjalnych poprawek pojedynczych kart; żadne źródło nie podaje ogólnej reguły.　[E51](https://en.uesp.net/wiki/Legends:Patch/2.3) · [H39](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40](https://en.uesp.net/wiki/Legends:Patch/2.11)

**703.1c** Od wersji 2.6.1 karta Seducer Darkfire zapobiega także zagraniu karty o wybranym koszcie poprzez Proroctwo.

> **Udowodnione.** Stwierdzone w oficjalnym opisie aktualizacji 2.6.1. Nie ma nagrania z klienta.　[E52](https://en.uesp.net/wiki/Legends:Patch/2.6.1)

**703.2** Natychmiastowe zagranie jest dozwolone także w turze przeciwnika. Obowiązkowe warunki wyboru celu i miejsca nadal obowiązują. Zwykłe dobranie karty z Proroctwem nie daje tego pozwolenia.

> **Udowodnione.** Nagrania pokazują Proroctwo zagrane w turze drugiego gracza. Części o celach, miejscach i zwykłym dobraniu są wywnioskowane.　[E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.3** Gdy wroga runa zostaje zniszczona, odpowiednia zdolność Postać bestii zmienia stworzenie przed reakcją poprzez Proroctwo. Karta Herold Towarzyszy daje przyjaznym wilkołakom +1/+1 przed tą reakcją.

> **Wywnioskowane.** Kolejność dla mechaniki Postać bestii wywnioskowano z jej sformułowania When i relacji graczy. Część o karcie Herold Towarzyszy stwierdzono w oficjalnym opisie aktualizacji 1.66.1.　[R01](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [E341](https://discord.com/channels/186207370303504384/186207370303504384/330024306329255936) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

**703.4** Dodatkowe obrażenia karty Nieustępliwa zbójczyni i leczenie karty Medyk z Gwiazdy Zarannej za tę runę są wykonywane po tym, jak dano możliwość zagrania Proroctwa i zakończono wybraną reakcję.

> **Udowodnione.** Oficjalne opisy aktualizacji przeniosły obie zdolności na After ze względu na reakcję Proroctwa; nagrania pokazują, że łańcuch czeka.　[R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E105](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s)

**703.4a** Jeśli w trakcie takiej reakcji źródło zostanie pozbawione odpowiedniej zdolności przez Uciszenie, zdolność nie jest wykonywana dla tej runy.

> **Udowodnione.** Stwierdzone w oficjalnym opisie aktualizacji 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

> **Przykład.** Gracz reaguje na zniszczenie runy i nakłada Uciszenie na kartę Nieustępliwa zbójczyni. Obrażenia, które już zniszczyły runę, pozostają w mocy. Za tę runę karta Nieustępliwa zbójczyni nie zadaje dodatkowego punktu obrażeń.

> **Uwaga.** Reguła 703.4a jest ustalona dla Uciszenia. Wynik w sytuacji, gdy podczas reakcji runy źródło zostaje zniszczone, wraca na rękę lub zmienia kontrolera, nie jest określony żadną wypowiedzią twórców. Zob. B-929.

### 704. Zranienie, leczenie i ograniczenia

**704.1** Stworzenie może otrzymać status Zranienie z powodu obrażeń lub ujemnego modyfikatora zdrowia. Opuszczenie gry usuwa Zranienie.

> **Udowodnione.** Słownik klienta tak definiuje Zranienie; oficjalny opis aktualizacji stwierdza, że opuszczenie gry je usuwa.　[N20](TESL_client_strings.txt) · [E34](TESL_client_strings.txt) · [E473](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2462808914513937186) · [E474](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2480825216207337357) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

> **Uwaga.** Od 2.7 późniejsze wzmocnienia nie usuwają statusu Zranienie wywołanego karą do zdrowia (E474).

**704.2** Leczenie usuwa obrażenia w granicach obecnego maksymalnego zdrowia stworzenia. Kara do statystyk pozostaje w mocy.

> **Udowodnione.** Słownik klienta mówi, że wyleczone stworzenie odzyskuje pełne zdrowie. To, że kara do statystyk pozostaje, opiera się na referencyjnej wiki.　[N20](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal)

**704.3** Regeneracja przywraca zdrowie na początku tury kontrolera. Aktywna kara od karty Klątwa pozostaje w mocy.

> **Udowodnione.** Tak mówi słownik klienta. To, że Klątwa pozostaje, opiera się na referencyjnej wiki.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**704.4** Zwykłe Spętanie pozbawia stworzenie najbliższej okazji do ataku w jego własnej turze. Kończy się na koniec tury, w której stworzenie nie zaatakowało z jego powodu. Trwałe Spętanie nie jest usuwane po upływie zwykłego czasu trwania.

> **Udowodnione.** Słownik klienta opisuje zwykłe Spętanie i jego koniec. Utrzymujące się trwałe Spętanie widać na nagraniu.　[N20](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle) · [E334](https://discord.com/channels/186207370303504384/186207370303504384/378935721030975489) · [E119](https://www.youtube.com/watch?v=mgCSbcc1UC8&t=115s) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes)

> **Uwaga.** Karta Dres Renegade usuwa trwałe Spętanie karty Vigilant Ancestor tylko wtedy, gdy Dres Renegade jest w grze; Spętanie wraca, gdy Dres Renegade odchodzi (E518).

**704.5** Uciszenie usuwa zdolności, przedmioty, modyfikatory statystyk, Osłonę i Spętanie. Nie leczy obrażeń; o utraconej premii do zdrowia zob. 704.5c.

> **Udowodnione.** Słownik klienta wymienia przedmioty, modyfikatory statystyk, zdolności, Słowa kluczowe i Osłonę; kod klienta się z tym zgadza. Spętanie opiera się na referencyjnej wiki; to, że obrażenia pozostają, na kodzie (CC06). W kodzie zmiany kosztu, mocy i zdrowia zapisane jako trwałe pozostają; nie wiadomo, które karty je tworzą.　[N20](TESL_client_strings.txt) · [CC12](TESL_client_code.txt) · [CC06](TESL_client_code.txt) · [N06](https://web.archive.org/web/20200921180330id_/https://help.bethesda.net/app/answers/detail/a_id/35443/~/why-did-one-of-my-creatures-lose-both-its-abilities-and-keywords-when-it-was) · [U08](https://en.uesp.net/wiki/Legends:Silence) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [E380](https://discord.com/channels/186207370303504384/186207370303504384/214501310970593281)

> **Uwaga.** Dwie oficjalne poprawki pokazują, że uciszone stworzenie może nadal otrzymywać późniejsze wzmocnienia i odzyskać zrabowane Słowa kluczowe (E477, E448).

**704.5a** Gdy słowa kluczowe są przyznawane i jednocześnie nakładane jest Uciszenie, najpierw przyznawane są słowa kluczowe, a potem nakładane jest Uciszenie.

> **Udowodnione.** Stwierdzone w oficjalnym opisie aktualizacji 1.69.　[E452](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [T02](https://legends-decks.com/archives/30854)

**704.5b** Dopóki kontroler karty Umaril ma w grze kartę Strażniczka szeptów, która nie jest objęta Uciszeniem, Umaril the Unfeathered wraca bez Uciszenia i może wrócić ponownie. Jeśli ta Strażniczka szeptów jest objęta Uciszeniem, Umaril wchodzi do gry, a potem zostaje nałożone na niego Uciszenie.

> **Udowodnione.** Nagranie z oryginalnego klienta pokazuje oba przypadki. Rejestr źródeł odnotowuje przeciwny wynik w K04.　[V26](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K04](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/)

**704.5c** Gdy premia do maksymalnego zdrowia zostaje utracona, przez Uciszenie lub w inny sposób, obecne zdrowie zostaje obniżone do nowego maksimum tylko wtedy, gdy jest od niego wyższe. W przeciwnym razie obecne zdrowie się nie zmienia.

> **Udowodnione.** Kod klienta 2.5.2 i 2.17.0; przykłady graczy z lat od 2017 do 2024 dają te same wyniki. Nie ma nagrania.　[CC06](TESL_client_code.txt) · [E64](https://discord.com/channels/186207370303504384/233312983734943744/584643112022835201) · [E170](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [E249](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E314](https://discord.com/channels/186207370303504384/186207370303504384/336844994818080768)

> **Przykład.** Stworzenie 1/1 zostało wzmocnione do 3/3 i otrzymało 2 punkty obrażeń, więc zostaje mu 1 punkt zdrowia. Po nałożeniu mechaniki Uciszenie jest to stworzenie 1/1 z pełnym zdrowiem. Gdyby nie otrzymało obrażeń, także byłoby to 1/1.

### 705. Zniszczenie, poświęcenie i przepędzenie

**705.1** Zniszczone stworzenie zwykle trafia na stos kart odrzuconych. Ostatnie tchnienie wyzwala się, gdy stworzenie z tą zdolnością zostaje zniszczone.

> **Udowodnione.** Słownik klienta mówi, że Ostatnie tchnienie wyzwala się, gdy karta zostaje zniszczona; zrzuty ekranu i oficjalne opisy aktualizacji pokazują martwe karty na stosie kart odrzuconych.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E477](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2451574645855155847)

**705.2** Przy mechanice Poświęcenie gracz niszczy własną kartę. Jeśli w ten sposób zostaje zniszczone stworzenie ze zdolnością Ostatnie tchnienie, stosuje się 705.1.

> **Udowodnione.** Słownik klienta definiuje Poświęcenie jako zniszczenie własnej karty, a Ostatnie tchnienie jako zdolność wyzwalaną przy zniszczeniu. Nagrania pokazują poświęcanie.　[N19](TESL_client_strings.txt) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [H64](../en/TESL_Solo_2023.html) · [H63](../en/TESL_Solo_2023.html)

**705.3** Przepędź usuwa kartę z gry. Samo Przepędź nie spełnia warunku zniszczenia.

> **Udowodnione.** Słownik klienta mówi, że przepędzona karta zostaje usunięta z gry. To, że nie jest to zniszczenie, jest wywnioskowane.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E198](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [U18](https://en.uesp.net/wiki/Legends:Consume)

> **Uwaga.** Przepędź nadal liczy się jako opuszczenie gry: Umaril trafiony kartą Cast Into Time pojawia się w drugim szeregu ze statusem Uciszenie. Klatki nie pokazują tekstu karty (E125).

> **Uwaga.** Według słów graczy i zrzutów ekranu Przepędź poprzez Zgładzenie nie anuluje mechaniki Ostatnie tchnienie: stworzenie ginie, wyzwala się Ostatnie tchnienie, a potem karta opuszcza stos kart odrzuconych (E414).

**705.4** Przy mechanice Pochłoń wybrana karta jest usuwana z własnego stosu kart odrzuconych gracza. Nie dochodzi do drugiego zniszczenia.

> **Udowodnione.** Tak mówi słownik klienta. To, że nie dochodzi do drugiego zniszczenia, jest wywnioskowane.　[N19](TESL_client_strings.txt) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

**705.4a** Wybór karty dla mechaniki Pochłoń można anulować. Stworzenie, którego Przywołanie zaoferowało Pochłoń, zostaje w grze, wydana magia nie jest zwracana, a Pochłoń nie jest wykonywane.

> **Udowodnione.** Widoczne na nagraniach: okno mechaniki Pochłoń zostaje zamknięte przyciskiem Anuluj i nic nie zostaje pochłonięte. Samego kliknięcia nie widać.　[H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s) · [E123](https://www.youtube.com/watch?v=AE6eFBwU1-E&t=149s)

### 706. Zmiana, zastąpienie i kopiowanie

**706.1** Przy mechanice Zmiana zachowywane są otrzymane obrażenia, przedmioty i modyfikatory. Postać bestii jest rodzajem mechaniki Zmiana.

> **Udowodnione.** Aktualizacja 1.63 mówi, że Zmiana zachowuje obrażenia, przedmioty i modyfikacje; słownik klienta mówi, że Postać bestii zmienia stworzenie.　[E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [N21](TESL_client_strings.txt) · [U11](https://en.uesp.net/wiki/Legends:Change) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

> **Uwaga.** Karta Whiterun Protector nadal zyskuje Ochronę, gdy jej Postać bestii wyzwala się pod działaniem karty Aresztowanie (E166).

> **Uwaga.** Według jednej klatki i słów graczy Underforge użyte na karcie Aela the Huntress czyni z niej stworzenie rodzaju Wilkołak, ale nie daje premii z mechaniki Postać bestii (E429).

> **Uwaga.** Karta, która zmienia formę po staniu się wilkołakiem, zachowuje rodzaj stworzenia Wilkołak (E512).

**706.2** Kopia karty nie ma żadnych zmian statystyk ani dodanych Słów kluczowych oryginału. Jej pozostałe właściwości oraz wszelkie wyjątki określa efekt kopiujący. Przywołanie według nazwy regulują postanowienia 200.2.

> **Udowodnione.** Słownik klienta stwierdza pierwsze zdanie. Drugie wynika z pojedynczych kart.　[N19](TESL_client_strings.txt) · [Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [X06](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes)

> **Uwaga.** Mroczne odrodzenie nie kopiuje trwale ciągłej odporności, a skopiowani niestandardowi fabrykanci zachowują swój tekst (E515).

**706.3** Przy mechanice Przemienienie dotychczasowe stworzenie zostaje zastąpione nowym, bez dawnych przedmiotów i modyfikatorów. Jeśli nowe stworzenie ma Przywołanie, ta zdolność jest wykonywana.

> **Udowodnione.** Słownik klienta i aktualizacja 1.63 opisują Przemienienie jako zastąpienie nowym stworzeniem, które wykonuje swoje Przywołanie. Przeczy temu wspomnienie jednego gracza: E149.　[H58](../en/TESL_Solo_2023.html) · [E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E149](https://discord.com/channels/186207370303504384/186207622909788161/814557671247708191)

> **Uwaga.** Stworzenie przemienione w stworzenie ze zdolnością statyczną, takie jak Hist Speaker lub Covenant Marauder, otrzymuje tę zdolność (E514).

**706.3a** O Osłonie przy mechanice Przemienienie w szeregu taktycznym zob. 402.4a.

> **Wywnioskowane.** Odesłanie do 402.4a; samo niczego nie stwierdza.

### 707. Wyszukiwanie i tworzenie kart

**707.1** Przeszukanie talii może znaleźć tylko kartę, która znajduje się we wskazanej talii i spełnia warunki wyszukiwania. Utworzenie karty nie wymaga, aby znajdowała się ona w talii.

> **Wywnioskowane.** Redakcyjna definicja wyszukiwania i tworzenia. Tekst klienta o kartach utworzonych pasuje do drugiego zdania; żadne źródło nie podaje całej reguły.　[Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [E34](TESL_client_strings.txt)

**707.2** Przynależność do typu Atronach wystarcza przy odpowiednim sprawdzeniu typu. Zbiór możliwych wyników losowego generowania określa się osobno dla efektu tworzącego.

> **Wywnioskowane.** Wynika z kilku kart i wierszy opisów aktualizacji dotyczących typu Atronach. Żadne źródło nie podaje zawartości każdej puli losowej.　[Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y12](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11](https://tesl-decks.com/en/cards/alfiq-conjurer-vD) · [Y01](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

> **Przykład.** Karta Mag z Wysokiej Skały tworzy kartę na ręce. Karta Nauczyciel przywołania sprawdza przywołanie. Posiadanie typu Atronach nie gwarantuje, że kartę da się uzyskać przez kartę Mag z Wysokiej Skały.

**707.3** Jeśli nie ma odpowiedniej karty, stosuje się wynik, który efekt przewiduje na taki przypadek.

> **Wywnioskowane.** Redakcyjne uogólnienie: każdy efekt sam wskazuje swój wynik, gdy nic nie pasuje. Żadne źródło nie podaje tego jako reguły.　[Y13](https://legends-decks.com/archives/30402)

**707.3a** Gdy dla karty Kantor Akatosha nie ma odpowiedniego stworzenia, może pojawić się specjalna karta Słodka bułka 0/1 o koszcie 1. Nie ustala to pierwotnego kosztu akcji.

> **Wywnioskowane.** Opiera się na referencyjnej wiki i relacjach graczy. Żaden oficjalny tekst ani nagranie nie pokazuje wyniku zastępczego dla karty Kantor Akatosha.　[Y13](https://legends-decks.com/archives/30402) · [Y14](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y15](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y37](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**707.3b** Gdy nie ma odpowiedniego neutralnego stworzenia, karta Zbieracz części przywołuje kartę Starożytny gigant, z uwzględnieniem liczby wyzwoleń zdolności Kradzież. W szeregu Szaleństwo stworzenie o koszcie 12 po Kradzieży przemienia się w kartę Starożytny gigant o koszcie 13.

> **Wywnioskowane.** Opis aktualizacji 2.14 stwierdza, że stworzenie o koszcie 12 w szeregu Szaleństwo staje się kartą Starożytny gigant o koszcie 13. Sam wynik zastępczy karty Zbieracz części nie jest cytowany.　[Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

## 8. Słowa kluczowe i mechaniki

### 800. Znak, Likwidacja i Przełamanie

**800.1** Znak zapobiega pierwszej porcji obrażeń, które otrzymałoby stworzenie, i znika. Późniejsze porcje obrażeń są sprawdzane osobno.

> **Udowodnione.** Słownik klienta tak definiuje Znak, a kod klienta się z tym zgadza.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt)

> **Uwaga.** Gracz także może mieć Znak, na przykład od karty Tel Vos Magister (E458).

**800.2** Likwidacja niszczy stworzenie, któremu źródło ze słowem kluczowym Likwidacja zadało obrażenia. Jeśli wszystkim obrażeniom zapobiegnięto, Likwidacja nie niszczy celu.

> **Udowodnione.** Słownik klienta definiuje mechanikę Likwidacja. To, że obrażenia, którym w całości zapobiegnięto, nie niszczą, wynika z jego sformułowania o stworzeniach, które otrzymały obrażenia.　[H58](../en/TESL_Solo_2023.html)

**800.2a** Likwidacja stosuje się także do obrażeń, które stworzenie zadaje własnym Przywołaniem.

> **Udowodnione.** Słownik klienta mówi, że Likwidacja działa poprzez walkę lub inne zdolności. Obrażenia od Przywołania nie są wymienione osobno.　[H58](../en/TESL_Solo_2023.html)

**800.3** Gdy atakujące stworzenie ze słowem kluczowym Przełamanie zadaje obrażenia stworzeniu, nadwyżka ponad pozostałe zdrowie celu jest zadawana kontrolerowi celu.

> **Udowodnione.** Definicja wydawcy w aktualizacji 1.64, zgodna z kodem klienta.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt)

**800.3a** Uderzenie zwrotne broniącego się stworzenia nie przenosi nadwyżki. Likwidacja nie obniża progu przy obliczaniu nadwyżki. Jeśli Znak zapobiegł całemu uderzeniu, nadwyżki nie ma.

> **Udowodnione.** Aktualizacja 1.64 mówi, że Przełamanie nie działa podczas obrony; kod potwierdza część o mechanice Znak. Część o mechanice Likwidacja opiera się na referencyjnej wiki.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

> **Uwaga.** Stworzenie ze słowem kluczowym Przełamanie zmuszone do mechaniki Bitwa w turze przeciwnika nie zadało przeciwnikowi nadmiarowych obrażeń (E137).

**800.3b** W przypadku akcji ze słowem kluczowym Przełamanie nadwyżkę oblicza się osobno dla każdego celu, który otrzymuje obrażenia.

> **Wywnioskowane.** Tylko kod klienta pokazuje, że nadwyżkę liczy się dla każdego celu, a nie tylko przy ataku. Karta, która daje akcjom Przełamanie, pasuje do tego.　[CC09](TESL_client_code.txt) · [PC17](https://tesl-decks.com/en/cards/ancano-aA) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough) · [N21](TESL_client_strings.txt)

> **Przykład.** Atakujący ma 5 mocy, Likwidację i Przełamanie. Cel ma 3 punkty zdrowia. Bez innych efektów przeciwnik otrzyma 2 punkty obrażeń. Jeśli cel chroni Znak, przetrwa uderzenie, a przeciwnik nie otrzyma obrażeń.

### 801. Wyssanie, Kradzież i Zgładzenie

**801.1** W turze kontrolera źródła Wyssanie przywraca temu kontrolerowi zdrowie równe obrażeniom zadanym przez źródło.

> **Udowodnione.** Stwierdza to słownik klienta; kod klienta i dwa zrzuty ekranu się zgadzają.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt) · [E413](https://discord.com/channels/915948762638221362/915948762638221366/1033345578958073898)

**801.2** Kradzież wyzwala się, gdy stworzenie ze słowem kluczowym Kradzież zadaje obrażenia przeciwnikowi, również poza atakiem lub poprzez Przełamanie. Same obrażenia zadane stworzeniu nie wystarczą.

> **Udowodnione.** Słownik klienta mówi o wszelkich obrażeniach zadanych przeciwnikowi; opisy aktualizacji pokazują mechanikę Kradzież poprzez Przełamanie.　[N21](TESL_client_strings.txt) · [B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [B10](https://legends-decks.com/archives/30437) · [E423](https://discord.com/channels/915948762638221362/918993525939523624/1005221502691594281) · [E342](https://discord.com/channels/186207370303504384/186207370303504384/388101363877281792)

**801.2a** Śmierć karty Przywódca stada, gdy Kradzież wyzwala się poprzez Przełamanie lub kartę Adiutant skoomy, nie zapobiega przywołaniu karty Młody wilk.

> **Udowodnione.** Stwierdzone w opisie aktualizacji 2.13 od wydawcy.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

**801.3** Dla mechaniki Zgładzenie stworzenie musi zniszczyć inne stworzenie w turze swojego kontrolera. Stworzenie to może być przyjazne lub wrogie. Liczy się także zabicie poza walką.

> **Udowodnione.** Stwierdzają to ogłoszenie wydawcy i aktualizacja 1.63; kod klienta się z tym zgadza.　[E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E53](https://en.uesp.net/wiki/Legends:Patch/1.63) · [CC03](TESL_client_code.txt) · [E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903)

**801.3a** Jeśli dwa stworzenia zniszczyły się nawzajem, warunek sprawdza się osobno dla każdego, z uwzględnieniem tego, czyja jest tura. Śmierć karty Władca szponów nocy w tym samym momencie co śmierć jego ofiary nie anuluje jego mechaniki Zgładzenie.

> **Udowodnione.** Opis aktualizacji 1.65 mówi, że Zgładzenie karty Władca szponów nocy wyzwala się nawet wtedy, gdy ginie ona w tym samym momencie; kod klienta się z tym zgadza. Przeciw temu, dla starego klienta: klip z przyznanym Zgładzeniem (E561) i słowa graczy (E359, E348).　[B10](https://legends-decks.com/archives/30437) · [CC03](TESL_client_code.txt) · [E358](https://discord.com/channels/186207370303504384/186207370303504384/227913404948545536) · [E561](https://www.twitch.tv/justalazygamer/clip/CrackySpikyDelicataOMGScoots) · [E359](https://discord.com/channels/186207370303504384/186207370303504384/285757132073205762) · [E348](https://discord.com/channels/186207370303504384/186207370303504384/336420879221260288)

**801.3b** Zniszczenie samego siebie, zniszczenie wsparcia i odrzucenie karty nie spełniają warunku mechaniki Zgładzenie.

> **Udowodnione.** Wydawca mówi, że Zgładzenie wymaga innego stworzenia. Dla wsparć i odrzuceń istnieje też wiersz z aktualizacji 2.2 znany tylko z cytatu jednego gracza.　[E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903) · [CC03](TESL_client_code.txt) · [E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E288](https://discord.com/channels/186207370303504384/186207370303504384/495091614700666880) · [E148](https://discord.com/channels/186207370303504384/186207622909788161/494739854668595202)

> **Przykład.** W łamigłówce N10 posiadacz karty Kusza żywego srebra zabija inną przyjazną kartę Kandydatka Morag Tong. Zgładzenie jest wykonywane dla posiadacza. Jeśli posiadacz niszczy sam siebie, stosuje się 801.3b.

> **Uwaga.** Przed aktualizacją 2.8 stworzenie, które zniszczyło samo siebie, mogło wyzwolić własne Zgładzenie (E500).

### 802. Mobilizacja i Weteran

**802.1** Gdy stworzenie atakuje, każda znajdująca się na nim Mobilizacja daje losowemu stworzeniu w ręce kontrolera +1/+1. Jeśli w ręce jest tylko jedno stworzenie, otrzymuje ono wszystkie takie wzmocnienia.

> **Udowodnione.** Tak mówi słownik klienta. Kilka Mobilizacji na jednym stworzeniu opiera się na referencyjnej wiki.　[N21](TESL_client_strings.txt) · [U15](https://en.uesp.net/wiki/Legends:Rally) · [E300](https://discord.com/channels/186207370303504384/186207370303504384/517181198519500801)

**802.2** Weteran daje swoją premię po pierwszym ataku, jeśli stworzenie go przeżyło.

> **Udowodnione.** Tak mówi słownik klienta; nagranie pokazuje znacznik po ataku.　[N21](TESL_client_strings.txt) · [U14](https://en.uesp.net/wiki/Legends:Veteran) · [E136](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

**802.3** Ponowne uzyskanie słowa kluczowego, które karta Rozgorączkowany Jack już ma, nie daje jej kolejnego +1/+1. Uzyskanie nowego słowa kluczowego może ją wzmocnić także wtedy, gdy znajduje się poza grą.

> **Udowodnione.** Opis aktualizacji 2.7 od wydawcy stwierdza obie części. Przeczy temu wspomnienie jednego gracza: E220.　[Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E220](https://discord.com/channels/186207370303504384/186207370303504384/1209136244618170368)

### 803. Zdrada i Spisek

**803.1** Po zagraniu akcji ze słowem kluczowym Zdrada gracz może poświęcić własne stworzenie, aby zagrać tę akcję ponownie. Dla powtórnego zagrania wybiera się dozwolone cele.

> **Udowodnione.** Artykuły wydawcy opisują mechanikę Zdrada. Wybieranie nowych celów dla powtórzenia nie ma tu bezpośredniego źródła.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [E517](https://web.archive.org/web/20181125164328id_/https://legends.bethesda.net/en/article/8wRqlkUnCgSoUMqCykmqs/the-elder-scrolls-legends-2-4-patch-notes)

> **Uwaga.** Zdrada jest nadal oferowana, gdy sama akcja zapełnia twoje szeregi (E456, E475).

**803.1a** Powtórzenie w ramach mechaniki Zdrada jest dostępne raz. Powtórne zagranie również liczy się jako zagranie akcji dla odpowiednich zdolności, które nadal są w grze.

> **Udowodnione.** Wydawca ogranicza powtórzenie do jednego razu. Część o liczeniu się jako zagranie akcji opiera się na wiki i graczach.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E11](https://en.uesp.net/wiki/Legends:Betray) · [E73](https://discord.com/channels/186207370303504384/620315959730765846/634413261168574484) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

**803.1b** Na powtórne zagranie nie wydaje się magii. Zmiana kosztu, która dotyczyła tylko pierwszego zagrania, nie przechodzi na powtórzenie; zmiany kosztu obowiązujące dla wszystkich akcji lub wszystkich kart są uwzględniane.

> **Wywnioskowane.** Opiera się wyłącznie na referencyjnej wiki; nie ma nagrania.　[E11](https://en.uesp.net/wiki/Legends:Betray)

> **Uwaga.** Manipulacje Barilzara nie mogą użyć mechaniki Zdrada na twoim ostatnim stworzeniu (E517); od 2.6 możesz poświęcić jedyne stworzenie po jego przemienieniu, jeśli jest wrogie stworzenie (Y37).

**803.2** Spisek wymaga, aby ten gracz wcześniej w tej samej turze zagrał inną kartę. Samo przywołanie innej karty przez efekt nie spełnia tego warunku.

> **Udowodnione.** Tak mówi słownik klienta. To, że samo przywołanie się nie liczy, wynika z aktualizacji 71 i od gracza.　[N21](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E324](https://discord.com/channels/186207370303504384/186207370303504384/432354625270841344)

> **Uwaga.** Karta Balmora Puppeteer otrzymuje +1/+1 nawet wtedy, gdy karta, która ją przywołuje, jest tą, która aktywowałaby jej Spisek w tej turze (E518).

### 804. Wysławienie, Wzmocnienie i Krzyk

**804.1** Zagrywając stworzenie ze słowem kluczowym Wysławienie, gracz może zapłacić wskazany dodatkowy koszt. Jeśli to zrobi, efekt mechaniki Wysławienie zostaje zastosowany, a stworzenie otrzymuje status Wysławiona.

> **Udowodnione.** Tak mówi słownik klienta.　[N21](TESL_client_strings.txt) · [U22](https://en.uesp.net/wiki/Legends:Exalt) · [X11](https://legends-decks.com/archives/29387) · [E154](https://discord.com/channels/186207370303504384/186207622909788161/1298299007814205452)

**804.1a** Karta Patriarcha świątynny osobno wyzwala Wysławienie przyjaznych stworzeń bez zwykłej dodatkowej opłaty. Warunek ochrony karty Vivek sprawdza się według 104.4.

> **Wywnioskowane.** Teksty kart są znane tylko z katalogów kart. To, że żadna opłata nie jest potrzebna, wynika ze sformułowania.　[PC06](https://tesl-decks.com/en/cards/temple-patriarch-qi) · [X11](https://legends-decks.com/archives/29387)

**804.2** Każde osobne zadanie obrażeń przeciwnikowi zwiększa w tej turze odpowiednie Wzmocnienie.

> **Udowodnione.** Słownik klienta i aktualizacja 2.9 definiują Wzmocnienie; nagranie pokazuje dwa osobne trafienia dające dwa kroki.　[H58](../en/TESL_Solo_2023.html) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [H62](../en/TESL_Solo_2023.html)

> **Przykład.** Dwa trafienia po 20 punktów obrażeń od dwóch kopii karty Nocna Matka obniżyły koszt karty Łupy wojenne na ręce z 5 do 4 i do 3: łącznie jest to minus 2 za dwa zadania obrażeń, a nie za czterdzieści punktów obrażeń. Obie obniżki są widoczne po rozpoczęciu drugiego wyzwolenia (00:36,3 i 00:37,5). Przypisanie każdego kroku do jego własnego trafienia jest wnioskiem.

**804.3** Zagranie karty ze słowem kluczowym Krzyk podnosi poziom pozostałych kopii tego Krzyku. Maksymalnym poziomem jest poziom trzeci.

> **Udowodnione.** Tak mówi słownik klienta. Trzeci poziom jako ostatni opiera się na referencyjnej wiki.　[N21](TESL_client_strings.txt) · [U23](https://en.uesp.net/wiki/Legends:Shouts)

### 805. Wzmożenie, Słabnięcie i Werbunek

**805.1** W zwykłym cyklu Wzmożenie jest aktywne w turach nieparzystych, a Słabnięcie w parzystych.

> **Udowodnione.** Stwierdzone w opisie aktualizacji 2.11 od wydawcy.　[E519](https://web.archive.org/web/20190630020505id_/https://legends.bethesda.net/en/article/c4KdbrBH2EINvGELZT0An/the-elder-scrolls-legends-2-11-patch-notes) · [U21](https://en.uesp.net/wiki/Legends:Wax_and_Wane)

**805.2** Werbunek pozwala zagrać przedmiot do pustego szeregu. Następnie przywoływany jest Rekrut 1/1 i zostaje wyposażony w ten przedmiot. Gracz zagrywa przedmiot i przywołuje kartę Rekrut.

> **Udowodnione.** Stwierdzają to aktualizacja 2.9 i dziennik twórców.　[E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E397](https://web.archive.org/web/20201107225742/https://legends.bethesda.net/en/article/5Tg22iag2BluIwDATa0QQB/alliance-war-developer-diary-making-mobilize)

> **Uwaga.** Rodzaj stworzenia karty Rekrut zależy od karty z mechaniką Werbunek, która ją przywołuje (E397).

### 806. Poszukiwanie skarbów

**806.1** Poszukiwanie skarbów liczy odpowiednie dobrania w turze kontrolera stworzenia. Listę można skompletować w ciągu kilku tur.

> **Udowodnione.** Stwierdza to słownik klienta.　[H58](../en/TESL_Solo_2023.html)

**806.2** Nagroda jest przyznawana raz. Gdy stworzenie opuszcza grę, zgromadzony postęp zostaje wyzerowany.

> **Udowodnione.** Słownik klienta mówi, że nagroda jest przyznawana raz; aktualizacja 2.4 mówi, że opuszczenie gry zeruje postęp.　[H58](../en/TESL_Solo_2023.html) · [Y36](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

**806.3** Jeśli pierwsza karta z jednego dobrania dwóch kart kompletuje listę, nagroda jest przyznawana po dobraniu drugiej karty.

> **Udowodnione.** Stwierdzone w opisie aktualizacji 1.69.0.　[T02](https://legends-decks.com/archives/30854)

### 807. Inne pojęcia klienta

**807.1** Reguły tej sekcji powtarzają własne opisy klienta dla pojęć, które nie mają osobnej sekcji. Są to teksty klienta, a nie obserwacje zachowania.

> **Wywnioskowane.** Redakcyjne stwierdzenie o tym, skąd pochodzą sformułowania tej sekcji.　[E34](TESL_client_strings.txt)

**807.2** Montaż. Gracz wybiera premię. Otrzymują ją stworzenie ze słowem kluczowym Montaż oraz wszyscy pomocnicy w ręce i talii tego gracza.

> **Udowodnione.** Tekst klienta. Nagranie pokazuje odstępstwo z kartą Bedeviling Scamp, które wygląda na błąd klienta: E90.　[E34](TESL_client_strings.txt) · [E90](https://www.youtube.com/watch?v=3Bb6UcboK8k&t=4s)

**807.3** Niezniszczalne. Karty ze słowem kluczowym Niezniszczalne nie można zniszczyć ani cofnąć na rękę.

> **Udowodnione.** Tekst klienta.　[E34](TESL_client_strings.txt)

**807.4** Grabież. Grabież to zniszczenie przyjaznej runy.

> **Udowodnione.** Tekst klienta.　[E34](TESL_client_strings.txt)

**807.5** Zastąp. Stworzenie zostaje usunięte z gry, a na jego miejsce zostaje przywołane nowe stworzenie. Nowe stworzenie wyzwala własne zdolności Przywołanie, ale inne karty nie reagują na jego przywołanie.

> **Udowodnione.** Tak w całości mówi słownik klienta.　[N19](TESL_client_strings.txt) · [E34](TESL_client_strings.txt)

**807.6** Utworzono. Utworzona karta to karta umieszczona na ręce gracza, która nie pochodzi z talii tego gracza. Zob. 707.

> **Udowodnione.** Tekst klienta.　[E34](TESL_client_strings.txt)

**807.7** Słowa kluczowe. Tam, gdzie tekst mówi ogólnie o słowach kluczowych, klient wymienia Przełamanie, Szarżę, Wyssanie, Ochronę, Likwidację, Mobilizację, Regenerację i Znak. Dla przedmiotów lista obejmuje także Werbunek.

> **Udowodnione.** Tekst klienta.　[E34](TESL_client_strings.txt)

**807.8** Nieśmiertelność. Klient ma status o tej nazwie i opisie “You can’t lose the game.” Według referencyjnej wiki zdolność karty Vivek daje graczowi ten efekt (H20). Zob. 104.4.

> **Udowodnione.** Nazwa i opis statusu to tekst klienta. To, że daje go Vivek, opiera się na referencyjnej wiki.　[E34](TESL_client_strings.txt) · [H20](https://en.uesp.net/wiki/Legends:Vivec)

**807.9** Najazd. Najazd to ulepszenie tych Wrót Otchłani gracza, które mają najwyższy poziom. Jeśli gracz nie ma Wrót Otchłani, zostają one przywołane w prawym szeregu. O poziomach wrót zob. A-710.

> **Udowodnione.** Tak mówi słownik klienta; artykuł twórców z 27.09.2019 opisuje to samo.　[N23](TESL_client_strings.txt) · [E396](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [Y22](https://legends-decks.com/archives/29067)

> **Uwaga.** Gracz mówi, że przy pełnym prawym szeregu Wrota Otchłani zostają przywołane w lewym szeregu (E209). To pojedyncza uwaga bez testu; nie znaleziono nagrania.

**807.9a** Jeśli kilka Wrót Otchłani gracza ma ten sam najwyższy poziom, Najazd ulepsza wrota w szeregu położonym najbardziej na prawo; spośród kilku takich wrót w jednym szeregu te położone najbardziej na lewo.

> **Udowodnione.** Tak mówi oficjalny wpis z 21.11.2019; odczytano go z osadzonego podglądu w wiadomości na Discord. Nie znaleziono nagrania tego wyboru.　[E56](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539)

**807.10** Inspire. Plik klienta zawiera pojęcie Inspire o takim samym opisie jak Mobilizacja (802.1). Słownik klienta nagrany w 2023 roku go nie wymienia.

> **Udowodnione.** Tekst klienta i nagranie słownika klienta. Nie ustalono, czy jakakolwiek karta wydanej gry miała Inspire.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

**807.11** Szał. Według pliku klienta stworzenie ze słowem kluczowym Szał musi zaatakować w swojej turze, inaczej zostaje zniszczone na koniec tej tury. Słownik klienta nagrany w 2023 roku nie wymienia mechaniki Szał.

> **Udowodnione.** Tekst klienta i nagranie słownika klienta. Nie znaleziono żadnej karty ze słowem kluczowym Szał, a tego zachowania nie zaobserwowano.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

## Indeks pojęć

**After** · 602.4　Oznacza, że reakcja rozstrzyga się po wskazanym zdarzeniu. Granice zdarzenia ustalono dla poszczególnych kart: dla reakcji runy zob. 703.4, dla zagrania akcji 602.4a.

**Akcja** · 302　Gdy zagrywana jest akcja, wykonywane są jej instrukcje. Przywołanie, zadanie obrażeń, dobranie i inne wymienione w nich zdarzenia są sprawdzane osobno.

**Aktywacja** · 304.2　Zdolności ze słowem kluczowym Aktywacja są używane według wyboru gracza. Zwykłej zdolności tego rodzaju można użyć raz w każdej własnej turze gracza, jeśli dostępne są wymagane użycia.

**Arena** · 108.2　Tryb, w którym gracz układa w drafcie talię 30 kart i rozgrywa nią serię: Arena solo przeciwko komputerowi, Arena PvP przeciwko innym graczom. Znane z wiki.

**Atak** · 503　Stworzenie o dodatniej mocy może zwykle atakować raz w każdej turze swojego kontrolera, począwszy od jego pierwszej tury po przywołaniu.

**Atrybuty** · 105　Siła, Inteligencja, Siła woli, Zwinność, Wytrzymałość.

**Bitwa** · 504.3　Wymiana obrażeń w walce nakazana przez efekt, bez wykorzystania zwykłego ataku.

**Brak kart** · 701　Jeśli gracz musi dobrać kartę z pustej talii i ma nienaruszoną runę, jedna nienaruszona runa zostaje zniszczona.

**Cel** · 603.1　Obiekt lub gracz wybrany po to, aby zastosować do niego efekt.

**Cofnij przywołanie** · 603.4a　Określenie używane przez klienta na powrót stworzenia z gry na rękę: komunikat “Cofnij przywołanie stworzenia.” O Przywołaniu stworzenia, które wróciło w ten sposób, zob. 603.4a.

**Dobranie** · 700　Przy zwykłym dobraniu gracz bierze wierzchnią kartę swojej talii. Jeśli talia jest pusta, stosuje się 701.

**Inspire** · 807.10　Pojęcie z pliku klienta o takim samym opisie jak Mobilizacja (802.1).

**Karta podwójna** · 203.1　Karta podwójna liczy się w talii jako jedna karta. Po zwykłym dobraniu jej połówki stają się niezależnymi kartami na ręce.

**Klątwa** · 704.3　Aktywna kara od karty Klątwa pozostaje w mocy, gdy Regeneracja przywraca zdrowie. Zasady nie mają osobnej sekcji o karcie Klątwa.

**Kontrola** · 102　To, po czyjej stronie znajduje się karta w danym momencie.

**Kopia** · 706.2　Kopia karty nie ma żadnych zmian statystyk ani dodanych Słów kluczowych oryginału. Jej pozostałe właściwości oraz wszelkie wyjątki określa efekt kopiujący. Przywołanie według nazwy regulują postanowienia 200.2.

**Koszt** · 106.4　Aby opłacić zagranie karty, stosuje się obowiązujący koszt, z uwzględnieniem zmian. Darmowe zagranie jest zwolnione ze zwykłego kosztu; zob. 600.2.

**Kradzież** · 801.2　Kradzież wyzwala się, gdy stworzenie ze słowem kluczowym Kradzież zadaje obrażenia przeciwnikowi, również poza atakiem lub poprzez Przełamanie. Same obrażenia zadane stworzeniu nie wystarczą.

**Krzyk** · 804.3　Zagranie karty ze słowem kluczowym Krzyk podnosi poziom pozostałych kopii tego Krzyku. Maksymalnym poziomem jest poziom trzeci.

**Leczenie** · 704.2　Leczenie usuwa obrażenia w granicach obecnego maksymalnego zdrowia stworzenia. Kara do statystyk pozostaje w mocy.

**Likwidacja** · 800.2　Likwidacja niszczy stworzenie, któremu źródło ze słowem kluczowym Likwidacja zadało obrażenia. Jeśli wszystkim obrażeniom zapobiegnięto, Likwidacja nie niszczy celu.

**Magia** · 106　Aktualny zasób magii określa, ile magii gracz może teraz wydać. Maksymalny poziom magii określa zwykłe odnawianie aktualnego zasobu magii.

**Mobilizacja** · 802.1　Gdy stworzenie atakuje, każda znajdująca się na nim Mobilizacja daje losowemu stworzeniu w ręce kontrolera +1/+1. Jeśli w ręce jest tylko jedno stworzenie, otrzymuje ono wszystkie takie wzmocnienia.

**Moc** · 202.1　Moc stworzenia określa jego zwykłe obrażenia w walce. W zapisie +X/+Y pierwsza wartość odnosi się do mocy; zob. 202.3.

**Montaż** · 807.2　Gracz wybiera premię. Otrzymują ją stworzenie ze słowem kluczowym Montaż oraz wszyscy pomocnicy w ręce i talii tego gracza.

**Najazd** · 807.9　Najazd to ulepszenie tych Wrót Otchłani gracza, które mają najwyższy poziom. Jeśli gracz nie ma Wrót Otchłani, zostają one przywołane w prawym szeregu.

**Niezniszczalne** · 807.3　Karty ze słowem kluczowym Niezniszczalne nie można zniszczyć ani cofnąć na rękę.

**Ochrona** · 503.4　Ogranicza wybór celu ataku w szeregu atakującego.

**Osłona** · 402.4　Ochrona przed wybraniem na cel ataku.

**Ostatnie tchnienie** · 705.1　Zdolność, która wyzwala się, gdy stworzenie ją mające zostaje zniszczone.

**Pierścień magii** · 106.3　Gracz może raz w każdej własnej turze wydać jedno użycie karty Pierścień magii, aby zyskać na tę turę 1 dodatkowy punkt magii. Pierścień nie zajmuje miejsca na wsparcie.

**Pochłoń** · 705.4　Przy mechanice Pochłoń wybrana karta jest usuwana z własnego stosu kart odrzuconych gracza. Nie dochodzi do drugiego zniszczenia.

**Poddanie się** · 104.1a　Jeśli gracz się poddaje, partia kończy się wygraną przeciwnika niezależnie od zdrowia poddającego się gracza i od ochrony karty Vivek.

**Porażka** · 104.3　Porażka następuje przy zdrowiu równym 0 lub mniejszym. Dobranie z pustej talii bez nienaruszonych run zmniejsza zdrowie do zera. O ochronie karty Vivek zob. 104.4.

**Posiadacz** · 303.2　Stworzenie wyposażone w przedmiot. Posiadacz otrzymuje podane zmiany cech, słów kluczowych i zdolności.

**Postać bestii** · 703.3　Rodzaj mechaniki Zmiana. Gdy wroga runa zostaje zniszczona, odpowiednia zdolność Postać bestii zmienia stworzenie przed reakcją poprzez Proroctwo. Zob. 706.1.

**Poświęcenie** · 705.2　Przy mechanice Poświęcenie gracz niszczy własną kartę. Jeśli w ten sposób zostaje zniszczone stworzenie ze zdolnością Ostatnie tchnienie, stosuje się 705.1.

**Poszukiwanie skarbów** · 806　Poszukiwanie skarbów liczy odpowiednie dobrania w turze kontrolera stworzenia. Listę można skompletować w ciągu kilku tur.

**Proroctwo** · 703　Gdy gracz dobiera kartę z Proroctwem za zniszczenie runy, może ją natychmiast zagrać za darmo. Jeśli tego nie zrobi, karta zwykle zostaje na ręce.

**Przedmiot** · 303　Gdy przedmiot jest zagrywany w zwykły sposób, gracz wybiera odpowiednie stworzenie i wyposaża je w ten przedmiot. Posiadacz otrzymuje podane zmiany. O zagraniu przedmiotu do pustego szeregu dzięki mechanice Werbunek zob. 303.3.

**Przełamanie** · 800.3　Gdy atakujące stworzenie ze słowem kluczowym Przełamanie zadaje obrażenia stworzeniu, nadwyżka ponad pozostałe zdrowie celu jest zadawana kontrolerowi celu.

**Przemienienie** · 706.3　Przy mechanice Przemienienie dotychczasowe stworzenie zostaje zastąpione nowym, bez dawnych przedmiotów i modyfikatorów. Jeśli nowe stworzenie ma Przywołanie, ta zdolność jest wykonywana.

**Przepędź** · 705.3　Usunięcie karty z gry. Samo w sobie nie liczy się jako zniszczenie.

**Przywołanie** · 601　Przywołanie stworzenia albo nazwa zdolności wykonywanej przy przywołaniu.

**Rabunek** · 404.1　Gdy stworzenie w grze zostaje zrabowane, zmienia się jego kontroler. Rabunek karty z talii przenosi ją na rękę rabującego; zob. 404.2.

**Regeneracja** · 704.3　Regeneracja przywraca zdrowie na początku tury kontrolera. Aktywna kara od karty Klątwa pozostaje w mocy.

**Ręka** · 700.2　Zwykły Limit kart w ręce wynosi dziesięć kart. Gracz zwykle zagrywa karty z ręki; zob. 401.2.

**Ruch** · 402.5　Gdy stworzenie się przemieszcza, zostaje zabrane z zajmowanego szeregu i umieszczone w drugim szeregu.

**Runy** · 702　Początkowe progi run to 25, 20, 15, 10 i 5 punktów zdrowia. Gdy zdrowie spada do progu lub poniżej niego, odpowiadająca mu nienaruszona runa zostaje zniszczona.

**Spętanie** · 704.4　Zwykłe Spętanie pozbawia stworzenie najbliższej okazji do ataku w jego własnej turze. Kończy się na koniec tury, w której stworzenie nie zaatakowało z jego powodu. Trwałe Spętanie nie jest usuwane po upływie zwykłego czasu trwania.

**Spisek** · 803.2　Spisek wymaga, aby ten gracz wcześniej w tej samej turze zagrał inną kartę. Samo przywołanie innej karty przez efekt nie spełnia tego warunku.

**Stos kart odrzuconych** · 401.3　Stos kart odrzuconych zawiera karty, które trafiły tam przez zniszczenie, przez odrzucenie z ręki i przez inne wskazane przemieszczenia. O mechanikach Przepędź i Pochłoń zob. 705.

**Stworzenie** · 301　Karta, która w grze zajmuje jedno miejsce po stronie swojego kontrolera w jednym szeregu. Zob. 402.

**Szał** · 807.11　Według pliku klienta stworzenie ze słowem kluczowym Szał musi zaatakować w swojej turze, inaczej zostaje zniszczone na koniec tej tury.

**Szarża** · 503.1a　Szarża znosi ograniczenie ataku w turze przywołania. Ograniczenia dotyczące celu i liczby ataków pozostają.

**Szereg frontowy** · 402　W zwykłej partii lewy szereg; prawy to Szereg taktyczny. Każdy gracz ma własną stronę każdego szeregu.

**Szereg i miejsce** · 402.2　Strona szeregu mieści cztery stworzenia. Dla gracza szereg jest pełny, jeśli wszystkie cztery miejsca po jego stronie są zajęte.

**Szereg taktyczny** · 402.4　Wchodząc do szeregu taktycznego, stworzenie bez słowa kluczowego Ochrona zwykle zyskuje Osłonę do początku następnej tury swojego kontrolera. O wyborze celu ataku zob. 503.3.

**Talia** · 201.1　Zwykła talia konstruowana liczy od 50 do 100 kart. O dobieraniu z talii zob. 700, o pustej talii 701.

**Uciszenie** · 704.5　Uciszenie usuwa zdolności, przedmioty, modyfikatory statystyk, Osłonę i Spętanie. Nie leczy obrażeń; o utraconej premii do zdrowia zob. 704.5c.

**Unikat** · 201.3　Ograniczenie do jednej kopii karty przy budowaniu talii.

**Werbunek** · 805.2　Werbunek pozwala zagrać przedmiot do pustego szeregu. Następnie przywoływany jest Rekrut 1/1 i zostaje wyposażony w ten przedmiot. Gracz zagrywa przedmiot i przywołuje kartę Rekrut.

**Weteran** · 802.2　Weteran daje swoją premię po pierwszym ataku, jeśli stworzenie go przeżyło.

**When** · 602.3　When wiąże reakcję ze wskazanym zdarzeniem. To słowo nie wyznacza jednej kolejności dla wszystkich kart. Dla runy zob. 703.3, dla akcji 602.4b i 602.4c, dla słowa kluczowego Znak 602.6.

**Wprawa** · 502　Na koniec tury Wprawa sprawdza, czy gracz zagrał w tej turze co najmniej jedną kartę rodzaju Akcja, Przedmiot lub Wsparcie.

**Wsparcie** · 304　Zagrane wsparcie zajmuje jedno z czterech miejsc na wsparcie swojego kontrolera. Nie wykorzystuje miejsca w żadnym z szeregów.

**Wygrana** · 104.2　Partia kończy się porażką przeciwnika, poddaniem się przeciwnika albo efektem, który bezpośrednio przyznaje wygraną.

**Wyposażanie** · 601.3　Wyposażanie przyłącza przedmiot do posiadacza. Zdarzenie zagrania dla przedmiotu powstaje tylko wtedy, gdy zostaje on zagrany.

**Wysławienie / Wysławiona** · 804.1　Zagrywając stworzenie ze słowem kluczowym Wysławienie, gracz może zapłacić wskazany dodatkowy koszt. Jeśli to zrobi, efekt mechaniki Wysławienie zostaje zastosowany, a stworzenie otrzymuje status Wysławiona.

**Wyssanie** · 801.1　W turze kontrolera źródła Wyssanie przywraca temu kontrolerowi zdrowie równe obrażeniom zadanym przez źródło.

**Wyzwanie** · 108.5　Wydarzenie ograniczone czasowo, z własnymi regułami dotyczącymi talii lub szeregów. Znane z wiki i z ogłoszeń o wydarzeniach.

**Wyzwolenie i rozstrzygnięcie** · 602.2　Wyzwolenie oznacza, że warunek reakcji został spełniony. Rozstrzygnięcie oznacza zastosowanie jej instrukcji.

**Wzmocnienie** · 804.2　Każde osobne zadanie obrażeń przeciwnikowi zwiększa w tej turze odpowiednie Wzmocnienie.

**Wzmożenie / Słabnięcie** · 805.1　W zwykłym cyklu Wzmożenie jest aktywne w turach nieparzystych, a Słabnięcie w parzystych.

**Zagranie** · 600　Zagranie karty. O różnicy względem przywołania zob. 601.

**Zdrada** · 803.1　Po zagraniu akcji ze słowem kluczowym Zdrada gracz może poświęcić własne stworzenie, aby zagrać tę akcję ponownie. Dla powtórnego zagrania wybiera się dozwolone cele.

**Zdrowie** · 202　W przypadku stworzenia to, ile jeszcze obrażeń może wytrzymać; zob. 202.1. W przypadku gracza zdrowie decyduje o porażce (104.3) i o progach run (702).

**Zegar tury** · 107　Limit czasu tury. O rozłączonym graczu i automatycznym poddaniu się zob. 107.4 i 104.1b.

**Zgładzenie** · 801.3　Dla mechaniki Zgładzenie stworzenie musi zniszczyć inne stworzenie w turze swojego kontrolera. Stworzenie to może być przyjazne lub wrogie. Liczy się także zabicie poza walką.

**Zmiana** · 706.1　Przy mechanice Zmiana zachowywane są otrzymane obrażenia, przedmioty i modyfikatory. Postać bestii jest rodzajem mechaniki Zmiana.

**Znak** · 800.1　Znak zapobiega pierwszej porcji obrażeń, które otrzymałoby stworzenie, i znika. Późniejsze porcje obrażeń są sprawdzane osobno.

**Zranienie** · 704.1　Stworzenie może otrzymać status Zranienie z powodu obrażeń lub ujemnego modyfikatora zdrowia. Opuszczenie gry usuwa Zranienie.

**Źródło** · 603　Źródłem zdolności jest karta, do której zdolność należy. Celem jest obiekt lub gracz wybrany dla efektu. Karta, która spowodowała zdarzenie, i źródło reagującej zdolności mogą się różnić.

## Dodatek A · Źródła i analizy

Dodatek informacyjny. Numery zachowano w celu porównania z poprzednimi wydaniami. Obserwacje, wyjaśnienia, obliczenia i propozycje weryfikacji same w sobie nie są regułami.

### 101 · Zwykła talia

Do zwykłej partii z gotową talią weź od 50 do 100 kart. Zwykle dostępne są maksymalnie dwa atrybuty oraz karty neutralne. Dozwolone są maksymalnie trzy kopie jednej karty, a w przypadku karty Unikat jedna. Limit dotyczy składu talii w chwili rozpoczęcia partii.

**Reguła**　[B02 · Official](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 102 · Trzy atrybuty

Karta z trzema atrybutami odblokowuje to połączenie dla całej talii. Minimalny rozmiar wynosi wtedy 75, maksymalny pozostaje 100. Ta reguła obowiązuje od dodatku Rody Morrowind. Wprowadzający artykuł UESP nadal opisuje wczesny system dwukolorowy.

**Reguła**　[B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U01 · Patch](https://en.uesp.net/wiki/Legends:Patch) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 103 · Początek partii i ponowne dobieranie kart

Każdy gracz ma 30 punktów zdrowia i trzy karty startowe. Można wymienić dowolną ich liczbę, także wszystkie trzy. Każdy gracz dobiera kartę na początku swojej pierwszej tury, również gracz rozpoczynający.

**Reguła**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 104 · Magia i pierścień

Zwykły maksymalny poziom magii rośnie o jeden na turę aż do 12, a aktualny zasób magii jest odnawiany do maksimum. Karty mogą podnieść maksymalny poziom magii wyżej. Niewykorzystana magia nie przechodzi dalej. Drugi gracz ma Pierścień magii z trzema użyciami. W jednej turze można wydać jedno, aby zyskać na tę turę jeden dodatkowy punkt magii. Pierścień nie zajmuje miejsca na wsparcie.

**Reguła**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 105 · Warunek zwycięstwa

W zwykłej partii o wyniku decyduje 104. Zmniejszanie zdrowia to jedna z dróg do zwycięstwa. W dyskusji z 2020 roku opisano wygraną za pomocą karty Zjednoczenie rodów przy karcie Vivek w grze. W 2023 roku autor pytania usunął kartę Vivek przed tym zagraniem, a inny komentujący zgłosił sprawdzenie z kartą Vivek. Dla karty Jarl Balgruuf są tekst karty, relacje z 2018 roku od gracza, który przetestował tę parę, i od gracza, który przegrał partię przez kartę Jarl Balgruuf (H80, H81), oraz bezpośrednie stwierdzenie referencyjnej wiki UESP z 18.08.2019, w którym karty Jarl Balgruuf, Zjednoczenie rodów i Czas ucieka! wymieniono jako wygrane, przed którymi Vivek nie chroni. Nie ma nagrania wygranej kartą Jarl Balgruuf przeciwko karcie Vivek, a epizod z kartą Zjednoczenie rodów nie może go zastąpić.

Kontrola krzyżowa · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [W03](https://www.reddit.com/r/elderscrollslegends/comments/cxybhy/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/)

**Reguła**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H24 · Time is Running Out!](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!)

### 201 · Cztery rodzaje kart

Karta rodzaju Stworzenie wprowadza do gry stworzenie. Akcja wykonuje jednorazowy efekt. Przedmiot wyposaża stworzenie. Wsparcie pozostaje na swoim miejscu na wsparcie i działa zgodnie ze swoim tekstem. Każdy gracz ma maksymalnie cztery wsparcia. Zwykłej zdolności ze słowem kluczowym Aktywacja można użyć raz na turę, z uwzględnieniem pozostałych użyć.

**Reguła**　[U03 · Card Types](https://en.uesp.net/wiki/Legends:Card_Types) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 202 · Szeregi i wolne miejsca

Standardowa plansza składa się z szeregu frontowego po lewej i szeregu taktycznego po prawej. Każdy gracz ma w każdym szeregu cztery miejsca. Ręcznie zagrywając kartę do pełnego szeregu, możesz poświęcić własne stworzenie. Automatyczne przywołanie przez efekt traktowane jest osobno. Zob. 605.4.

**Reguła**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [A03 · 1.68.0](https://legends-decks.com/archives/31059)

### 203 · Osłona i Ochrona

W szeregu taktycznym stworzenie, które weszło bez słowa kluczowego Ochrona, zwykle zyskuje Osłonę na jedną turę. O mechanice Przemienienie i zmianie kontroli zob. A-307. Stworzenia z Osłoną nie można atakować, ale pozostaje ono celem akcji i zdolności, jeśli ich tekst dopuszcza taki cel. Ochrona chroni swój szereg. Dopóki dostępne jest wrogie stworzenie z Ochroną, atakujący w tym szeregu musi wybrać odpowiednie stworzenie z Ochroną. Stworzenie z Ochroną nie zyskuje Osłony.

**Reguła**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [D06 · various](https://legends-decks.com/archives/29299)

### 204 · Rabunek i stos kart odrzuconych

Gdy Rabunek zabiera stworzenie, przechodzi ono zwykle na stronę rabującego w tym samym szeregu. Jeśli nie ma miejsca, zob. A-208. Karta zrabowana z talii innego gracza trafia na rękę rabującego. Zniszczona zrabowana karta trafia na stos kart odrzuconych rabującego. Cofnij przywołanie nakazuje zwrócić kartę na rękę jej właściciela. O szczególnym przypadku rabunku, po którym następuje powrót, zob. B-904.

01.05.2023 gracze spierali się o to, jak opuszcza grę Wynaturzenie utworzone z dwóch zrabowanych stworzeń: jeden uważał, że jego części trafiają na stosy kart odrzuconych poprzednich właścicieli, dwoje innych, że trafia na stos kart odrzuconych jako jedno Wynaturzenie; szybki test jednej z tych osób pokazał jedno Wynaturzenie na jej własnym stosie kart odrzuconych, ale ona sama wyłączyła z tego przypadki rabunku, więc nie rozstrzyga to przypadku zrabowanych stworzeń (E426). Zrzuty ekranu pokazują jedną kartę Wynaturzenie z obiema częściami wymienionymi w jej dymku podpowiedzi i brak osobnego drugiego składnika w widocznej części listy stosu kart odrzuconych. Jedna z tych osób powiedziała, że Mecinar przy braku stworzeń w taliach daje Wynaturzenie 1/1 z błędnymi wartościami (E427). We wrześniu 2023 roku gracz widział, że kule nadal wzmacniają zrabowaną kartę Colossus, co wyjaśniono ich powiązaniem z konkretnym stworzeniem (E433).

**Reguła**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [E426 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1102652166524637255) · [E427 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1173674851354026057) · [E433 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1156971629931397181)

### 205 · Zniszczenie, poświęcenie i usunięcie

Gdy stworzenie ginie w zwykły sposób, trafia na stos kart odrzuconych. Poświęcenie niszczy twoją własną kartę. Ostatnie tchnienie reaguje na zniszczenie. Przepędź usuwa kartę z gry. Pochłoń usuwa wybraną kartę z twojego stosu kart odrzuconych. Czytając warunek, nie wolno zastępować jednego z tych zdarzeń innym.

**Reguła**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U18 · Consume](https://en.uesp.net/wiki/Legends:Consume) · [D06 · various](https://legends-decks.com/archives/29299)

### 206 · Zmiana formy i zastąpienie

Gdy stworzenie przechodzi Zmianę, otrzymane obrażenia, przedmioty i modyfikatory są zachowywane. Postać bestii to szczególny przypadek mechaniki Zmiana. Gdy stworzenie przechodzi Przemienienie, miejsce poprzedniego stworzenia zajmuje nowe, z własnym Przywołaniem, bez przedmiotów i modyfikatorów poprzednika. W przypadku kopiowania sprawdź operację z tekstem karty (A-211). Opuszczenie gry, zastąpienie i zwykła śmierć mogą dawać różne reakcje (A-210).

**Reguła**　[U11 · Change](https://en.uesp.net/wiki/Legends:Change) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form) · [D06 · various](https://legends-decks.com/archives/29299)

### 207 · Karty podwójne

W talii para liczy się jako jedna karta. Po zakończeniu zwykłego dobrania na ręce są dwie niezależne połówki. Jeśli efekt, który pozyskał kartę, wciąż trwa, obie połówki mogą otrzymać jeden modyfikator albo razem trafić na stos kart odrzuconych. Zob. A-212–A-213 i A-512.

W październiku 2024 roku graczka zgłosiła, że karta podwójna z Proroctwem odmawia wejścia do gry (E434). Jej zrzut ekranu pokazuje kartę trzymaną w jej własnej turze nad jej szeregiem, w którym są już cztery stworzenia; pełny szereg prawdopodobnie wyjaśnia odmowę, a błędu nie wykazano.

**Reguła**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [E434 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1291870157257441330)

### 208 · Rabunek, gdy brakuje miejsc

W 2.2.1 naprawiono rabunek z pełnych szeregów dla kart Miraak, Aresztowanie, Wola Mecinara i Zdrada Chodali. Jeśli twoja strona odpowiedniego szeregu jest pełna, a sąsiedniego wolna, gracze zgłaszają przemieszczenie do niego. Dla karty Drapieżnik-przewodnik opisano wyzwolenie wskutek przemieszczenia. Innym przypadkiem jest Ostatnie tchnienie karty Euraxia Tharn. Gdy miejsca na wsparcie poprzedniego kontrolera są pełne, autor eksperymentu donosi, że wsparcie pozostało u rabującego. Sprawdź miejsca w chwili rabunku zwrotnego.

Dla starego klienta (sprzed wersji 2.0, Dire Wolf) są jeszcze dwie relacje, bez nagrań: przy pełnym własnym szeregu Wola Mecinara przeniosła zrabowane stworzenie do drugiego szeregu i pozostało ono tam po powrocie (E326); karta Miraak nie mogła rabować do pełnego szeregu nawet wtedy, gdy w drugim było miejsce (E336).

Aktualizacja 2.15 zawiera oficjalny wiersz dotyczący jednego przypadku w wersjach 2.x: “When Euraxia Tharn steals a creature from the right lane, that creature is now properly put into the left lane if the enemy’s right lane is full.” (Y39). Wiersz nie mówi, czyją stronę oznacza “enemy”, ani czy liczy się to jako przemieszczenie.

Już w becie z 2016 roku gracze starego klienta (Dire Wolf) pisali, że karta Miraak nie rabowała do pełnego szeregu i nie oferowała poświęcenia (E364). Nie ma nagrania.

**Obserwacja**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [X13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gh1jvg/) · [X23 · Catalogue](https://tesl-decks.com/en/cards/apex-predator-wz) · [V20 · YouTube](https://www.youtube.com/watch?v=-sbWExmwa9Q&t=230s) · [X14 · Catalogue](https://legends-decks.com/archives/31033) · [V21 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=102s) · [E326 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/403341818491568128) · [E336 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/350698350946942977) · [E364 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

### 209 · Co zostaje zachowane po opuszczeniu gry

Od wersji 2.2.1 status Zranienie jest usuwany, gdy stworzenie opuszcza grę. Nie używaj poprzedniego statusu Zranienie przy nowym sprawdzeniu po powrocie. Aktualizacja osobno potwierdza, że właśnie poświęcone stworzenie może zostać przywrócone, gdy karty Nekromanta Czerwia, Nekromanta z Odirniranu i Mechaniczny pająk są zagrywane do pełnego szeregu, jeśli warunki odpowiedniej zdolności są spełnione. Przy jednej pasującej karcie Nekromanta z Odirniranu przywołał ją bez okna wyboru w nagraniu z 2018 (E118).

W sprawie przedmiotów są tylko odpowiedzi graczy z kwietnia 2018: Mentor’s Ring nie wraca do ręki, gdy jego posiadacz zostaje zawrócony przez kartę Mało brakowało (E86). Nagrania nie ma.

Gracze starego klienta (sprzed 2.0, Dire Wolf) również pisali we wrześniu 2017, że stworzenie cofnięte z gry traci swój przedmiot, który trafia na stos kart odrzuconych (E333). Brak nagrania.

**Aktualizacja**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E118 · YouTube](https://www.youtube.com/watch?v=dpj-nXXpp7k&t=771s) · [E333 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/361251543405821952)

### 210 · Kiedy zastąpienie nie liczy się jako opuszczenie gry dla zdolności

W dyskusji z 13 października 2019 roku gracze opisali dodatkową kartę Umaril pojawiającą się przy mechanice Przemienienie. Aktualizacja 2.15 z 31 października wprost wyklucza taki wynik. Według 2.7 karta Nawiedzona posiadłość nie liczy przemian przy obliczaniu swojego wzmocnienia. W 2.11 naprawiono błędne oznaczenie w historii śmierci celu karty Zwiastun koszmarów. W przypadku kart i mechanik Nowa epoka, Cofnij przywołanie i Przemienienie sprawdzaj różne przypadki.

**Aktualizacja**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH)

### 211 · Kopia, przywołanie według nazwy i odzyskiwanie przedmiotów

W przypadku karty Sobowtór gracze opisują podstawową kopię bez przedmiotów celu. W 2.12 pięć kart, w tym Złote bóstwo, otrzymało sformułowanie o przywołaniu karty według nazwy zamiast tworzenia kopii. W przypadku karty Mistrz broni po karcie Mroczne odrodzenie aktualizacja 2.7 osobno zapewnia dostęp do poprzednich przedmiotów w celu ponownego wyposażenia. Jeśli przedmioty znów są widoczne, nie dowodzi to jeszcze, że sama kopia dziedziczy przedmioty.

**Wniosek**　[Y23 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 212 · Jeden efekt dobrania, dwie połówki

Uczestnicy dwóch dyskusji donoszą, że karta Zaprzysiężony Przymierza, gdy spełnione są oba warunki, wzmacnia obie połówki karty Opończa i Sztylet. Gdy karty Szlachetna elytra i Czarcia rosa są dobierane za pośrednictwem karty Rekrut Gildii Złodziei, gracz opisuje sprawdzenie łącznego kosztu 8 i obniżkę o 1 dla każdej połówki. Jest to zgodne z przetwarzaniem pary przed jej rozdzieleniem. Na podstawie końcowych liczb nie można wykluczyć przeniesienia modyfikatora na obie połówki przy rozdzieleniu.

**Obserwacja**　[Y24 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bn2kam/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 213 · Odrzucanie pary i ujawnienie pozostałej karty

W przypadku zdolności Kradzież karty Wytrawna złodziejka gracz zgłosił, że na etapie odrzucania świeżo dobrane karty Rozgorączkowany Jack i Rozgorączkowana mutacja nadal stanowiły jedną opcję wyboru. Po rozdzieleniu można odrzucić jedną połówkę. W 2.14 poprawiono ujawnianie drugiej połówki, gdy zagrywana jest pierwsza; w 2.15 to samo poprawiono dla przypadku, gdy pierwsza jest odrzucana przez kartę Hazardzistka z oberży lub Pałacowy spiskowiec. Te dwie poprawki dotyczą widoczności informacji dla przeciwnika.

**Obserwacja**　[Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 214 · Umaril po karcie Mało brakowało

Relacje z lat 2019 i 2020 opisują powrót samej karty Umaril z ręki do gry. Autor drugiej relacji doprecyzował, że po karcie Mało brakowało stworzenie przeszło z ręki do drugiego szeregu, ze statusem Uciszenie. Na ręce nie została żadna kopia. Odróżnia to powrót od utworzenia dodatkowej kopii. Dla mechaniki Przemienienie stosuje się A-210. W przypadku karty Nowa epoka X05 dotyczy stworzenia innego gracza i innej strefy docelowej.

**Obserwacja**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Z13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 215 · Powrót i kopiowanie Umaril

Karta Mroczne odrodzenie wprost tworzy kopię. Dlatego gdy Umaril zostaje poświęcony, jego własny powrót i utworzenie kopii się nie wykluczają. Według relacji z 8 października 2019 roku gracz otrzymał dodatkową kartę Umaril. W przypadku karty Mag z Zimowej Twierdzy tekst obiecuje powrót stworzenia, które zniknęło. W relacji tego samego gracza Umaril pojawił się ze statusem Uciszenie w drugim szeregu, a na koniec tury druga kopia się nie pojawiła. W odcinku TES MEISTERS z 1 marca 2020 roku prowadzący również donosi o braku drugiej kopii (V36). Poprawka 2.15 dotyczy mechaniki Przemienienie. Kontrola klatek tego odcinka pokazuje, że Umaril pojawia się od razu w drugim szeregu, a na koniec tury nie pojawia się drugi; druga karta Mag z Zimowej Twierdzy zagrana na tę kartę Umaril nie przynosi nic do drugiego szeregu, a Umaril wraca na koniec tury do własnego szeregu (E128). Nagranie z 2019 z kartą Cast Into Time pokazuje takie samo przejście do drugiego szeregu (E125).

**Obserwacja**　[K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [K15 · Catalogue](https://tesl-decks.com/en/cards/winterhold-illusionist-rT) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V36 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=165s) · [E128 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=193s) · [E125 · YouTube](https://www.youtube.com/watch?v=vWAb_HEfJqc&t=43s)

### 301 · Początek tury

Wzmocnienie przedmiotu od karty Mistrz płatnerski następuje przed zwykłym dobraniem. Samo zwykłe dobranie poprzedza efekty początku tury, które dodają karty na rękę. W przypadku mechaniki Regeneracja faza jest znana, ale jej położenie względem karty Mistrz płatnerski nie jest ustalone przez te poprawki.

**Aktualizacja**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [B11 · 2.2.1](https://legends-decks.com/archives/30659) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 302 · Zagranie i wynik

Rozróżniaj zagranie, Przywołanie i Wyposażanie. Stworzenie może pojawić się dzięki zdolności innej karty. Zostało przywołane, ale gracz niekoniecznie zagrał tę kartę. Podobnie wyposażenie w przedmiot przez efekt nie jest tym samym co zagranie przedmiotu. Nie zaliczaj takich zdarzeń automatycznie do warunków zagrania.

**Reguła**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 303 · Ataki i akcje

W swojej turze możesz zagrywać karty za dostępną magię i atakować gotowymi stworzeniami. Kolejność poszczególnych decyzji ma znaczenie. Na przykład, aby Postać bestii wyzwoliła się przy zniszczeniu runy, najpierw wprowadź do gry stworzenie z tym efektem. Proroctwo tworzy osobną możliwość zagrania karty w turze innego gracza.

**Reguła**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 304 · Koniec tury

Wprawa sprawdza, czy gracz zagrał w swojej turze co najmniej jedną kartę rodzaju Akcja, Przedmiot lub Wsparcie. Premia jest przyznawana na koniec tury. Trzy odpowiednie karty w turze same w sobie nie dają trzech wyzwoleń jednej zdolności Wprawa. Wyposażenie przez efekt bez zagrania przedmiotu nie spełnia warunku. Powrót na koniec tury może nastąpić zbyt późno dla innej zdolności działającej na koniec tury. We wrześniu 2018 gracz wyjaśnił, że Tel Vos Magister, zwrócony przez kartę Mag z Zimowej Twierdzy, nie daje w tym samym końcu tury mechaniki Znak, ponieważ pojawia się ponownie dopiero po nim (E25). Nagrania nie ma.

**Reguła**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [E25 · Steam](https://steamcommunity.com/app/364470/discussions/0/1734338354736797104/)

### 305 · Kolejność w ramach mechaniki Wprawa

Od aktualizacji 2.12 zdolność karty Złotousta Konfederacji Gildii jest przetwarzana przed zdolnościami kart Kawalerzystka Konfederacji Gildii i Zabijaka Konfederacji Gildii. Wzajemna kolejność tych dwóch ostatnich nie jest w tym wpisie podana.

**Aktualizacja**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 306 · Specjalne szeregi

Na początku swojej tury gracz kontrolujący stworzenie o najwyższej mocy w szeregu Demencja zadaje przeciwnikowi 3 punkty obrażeń. W szeregu Mania sprawdzane jest najwyższe zdrowie, a nagrodą jest karta. Te warunki zastępują zwykłą właściwość szeregu. Dla równych wartości nie ma tu rozstrzygnięcia. O poszczególnych interakcjach innych szeregów zob. A-308.

**Reguła**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes)

### 307 · Osłona przy zmianie stanu i kontroli

Od wersji 2.3 Przemienienie w szeregu taktycznym samo w sobie nie daje ponownie Osłony. W 2.11 pouczająca jest wymiana karty Złotousta Konfederacji Gildii na koniec tury. Po przybyciu do szeregu taktycznego karta Złotousta Konfederacji Gildii zyskuje Osłonę, po czym natychmiast traci ją na początku tury nowego kontrolera. Brak ikony w końcowym położeniu nie świadczy o tym, że Osłona nie została przyznana.

**Aktualizacja**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 308 · Monastyr i Szaleństwo

W szeregu Monastyr stworzenie z Wyssaniem, które ginie od uderzenia zwrotnego, nie otrzymuje przed śmiercią ratującego +1/+1, zgodnie z poprawką 2.7. W szeregu Szaleństwo od wersji 2.14 Kradzież stworzenia o koszcie 12 prowadzi do karty Starożytny gigant o koszcie 13. Możliwy jest dalszy wzrost kosztu. Reguła szeregu Szaleństwo nie określa zachowania zwykłego szeregu taktycznego.

**Aktualizacja**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 309 · Karczmarka Delphine i smoki przywołane przez efekt

Najpierw ustal, co zagrał gracz. Według dwóch dyskusji pojawienie się Smoka za sprawą karty Ożywienie lub efektu karty Alduin oraz pojawienie się karty Lustrzany automaton za sprawą karty Natarcie wilka morskiego nie przemieniło karty Karczmarka Delphine. Zagranie samej karty Alduin jako Smoka byłoby osobnym zdarzeniem. Te przypadki sprawdzają warunek zagrania. Aktualizacja 2.4 osobno podaje moment After dla kart Karczmarka Delphine i Kantor Akatosha. Sprawdzenie tego momentu wymaga zagrania odpowiedniej karty w sytuacji, w której kolejność zmienia wynik.

**Obserwacja**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [K01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/daryt4/) · [K02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e0vsgz/)

### 401 · Prawo do ataku

Zwykłe stworzenie o dodatniej mocy atakuje raz w każdej turze swojego kontrolera, począwszy od tury po swoim pojawieniu się. Szarża pozwala mu zaatakować od razu. Spętanie sprawia, że opuszcza atak. Celem jest przeciwnik lub dostępne wrogie stworzenie w tym samym szeregu. Zob. A-203.

**Reguła**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle) · [D06 · various](https://legends-decks.com/archives/29299)

### 402 · Obrażenia i Bitwa

Gdy atakowane jest stworzenie, obaj uczestnicy zadają sobie nawzajem obrażenia równe swojej mocy. Gdy atakowany jest gracz, to gracz otrzymuje obrażenia. Bitwa również powoduje wymianę obrażeń. Sama obecność wymiany nie dowodzi jeszcze, że warunek “attacks” jest spełniony. Dla mechaniki Przełamanie podczas mechaniki Bitwa istnieje osobna instrukcja. Nagranie z 2019 nie pokazuje żadnej nadwyżki zadanej graczowi, gdy stworzenie z mechaniką Przełamanie zostaje zmuszone do mechaniki Bitwa w turze przeciwnika jego kontrolera (E137).

**Reguła**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [E137 · YouTube](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s)

### 403 · Znak i Likwidacja

Znak zapobiega pierwszym obrażeniom i znika. Likwidacja niszczy stworzenie, któremu źródło faktycznie zadało obrażenia. Jeśli Znak pochłania wszystkie obrażenia, to uderzenie nie daje mechanice Likwidacja podstawy do zniszczenia chronionego stworzenia.

**Wniosek**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 404 · Przełamanie

Przy ataku nadwyżkę ponad pozostałe zdrowie celu otrzymuje przeciwnik. Przy obronie to przeniesienie nie działa. Likwidacja nie obniża progu obliczeń do jedynki. Znak na broniącym się stworzeniu pochłania uderzenie w całości. Przeniesione obrażenia mogą wyzwolić Kradzież i zniszczyć runę.

**Reguła**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 405 · Wyssanie i Kradzież

Wyssanie przywraca graczowi zdrowie równe obrażeniom zadanym przez źródło w turze tego gracza. Kradzież mogą wyzwolić dowolne obrażenia zadane przeciwnikowi przez to stworzenie, w tym z Przełamania i obrażenia poza atakiem (zob. A-810). Obrażenia zadane wyłącznie stworzeniu same w sobie nie spełniają warunku mechaniki Kradzież. Poszczególne karty mogą wprost wyzwalać tę zdolność w inny sposób.

**Reguła**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 406 · Mobilizacja, Zgładzenie i Weteran

Mobilizacja przy ataku daje losowemu stworzeniu w ręce +1/+1 i może zadziałać kilka razy. Zgładzenie wymaga zniszczenia innego stworzenia w twojej turze. Weteran wymaga przeżycia pierwszego ataku i daje premię po nim. Śmierć przed sprawdzeniem przeżycia wyklucza mechanikę Weteran.

**Reguła**　[U13 · Slay](https://en.uesp.net/wiki/Legends:Slay) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U15 · Rally](https://en.uesp.net/wiki/Legends:Rally)

### 407 · Śmierć w trakcie działania efektu

W przypadku karty Władca szponów nocy Zgładzenie wyzwala się nadal, jeśli ginie on jednocześnie ze swoją ofiarą. W przypadku karty Przywódca stada, gdy ginie ona podczas mechaniki Kradzież poprzez Przełamanie lub kartę Adiutant skoomy, karta Młody wilk i tak się pojawia. Oba wyniki zapisano dla tych kart. Zob. też A-607.

Gracz napisał w listopadzie 2019, że gdy Cicero i stworzenie, które niszczy, oba giną i oba mają mechanikę Zgładzenie, wyzwalają się obie zdolności (E74). Nagrania nie ma.

**Aktualizacja**　[B10 · 1.65](https://legends-decks.com/archives/30437) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 408 · Zranienie i leczenie

Otrzymane obrażenia i ujemny modyfikator zdrowia mogą dać status Zranienie. Leczenie usuwa obrażenia do obecnego maksimum. Regeneracja robi to na początku tury kontrolera. Obie mechaniki pozostawiają obniżenie statystyk od karty Klątwa.

**Reguła**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 409 · Uciszenie

Uciszenie usuwa zdolności, przedmioty, modyfikatory statystyk, Osłonę i Spętanie. Samo w sobie nie leczy zwykłych obrażeń. Jeśli usuwane jest dodatnie wzmocnienie zdrowia, zob. B-906. Gdy słowa kluczowe i Uciszenie są nadawane jednocześnie, najpierw przyznawane są słowa kluczowe, a potem nakładane jest Uciszenie. Jest to osobna poprawka 1.69.

**Reguła**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 410 · Czas trwania mechaniki Spętanie

Zwykłe Spętanie pozbawia stworzenie następnego ataku. Gdy czas trwania ma znaczenie, przeczytaj konkretną kartę: na przykład karta Aresztowanie nakłada trwałe Spętanie.

**Reguła**　[U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle)

### 411 · Kradzież i Weteran przy jednej zniszczonej runie

Według relacji graczy Kradzież od obrażeń zadanych przeciwnikowi rozstrzyga się przed reakcją runy. Dla mechaniki Weteran opisano wynik przeciwny. Karta Prekursor Paktu niszczy runę przy swoim pierwszym ataku i ginie od karty Błyskawica zagranej z Proroctwa. Według relacji uczestnika gracz nie otrzymuje dodatkowej kopii. Aby wykluczyć inne przyczyny braku dobrania, potrzeba miejsca na ręce i jeszcze jednej kopii w talii. Z tej relacji nie można wywnioskować jednej kolejności dla wszystkich zdolności When i After. Nagranie z kwietnia 2021 pokazuje, że znacznik mechaniki Weteran pozostaje, gdy oczekuje Proroctwo (E136); nie pokazuje, czy w talii została kopia.

**Obserwacja**　[T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ezme8m/) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [X20 · Catalogue](https://tesl-decks.com/en/cards/forerunner-of-the-pact-sX) · [E136 · YouTube](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

### 412 · Śmiertelne obrażenia i późniejsze wzmocnienie

W 2.2.1 wprost ustalono dla karty Wieczny smok, że śmiertelne obrażenia w walce są przetwarzane przed wzmocnieniem +5/+5. Jeśli pierwotne obrażenia są śmiertelne, to wzmocnienie nie ratuje Smoka. Ta sama aktualizacja wyklucza wyzwalanie mechaniki Zgładzenie za zniszczenie wsparcia i za odrzucenie kart. Dla kart Sanktuarium Bractwa i Bimbrowniczka z Czarnego Lasu odnotowano poprawkę dotyczącą śmierci zabójcy, ale dokładnego wyniku nie ujawniono. W 2.12.1 naprawiono osobny przypadek: gdy przyjazna karta Adiutant skoomy jest w grze, Kradzież karty Bimbrowniczka z Czarnego Lasu wyzwala się, jeśli ginie ona podczas mechaniki Zgładzenie.

**Aktualizacja**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [U13 · UESP](https://en.uesp.net/wiki/Legends:Slay) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1)

### 413 · Znak gracza i karta Thalmorska ambasada

W przypadku karty Lodowa burza przy karcie Ancano w grze obrażenia przekraczające zdrowie kilku celów mogą dotknąć gracza. W eksperymencie ze Znakiem na graczu autor donosi, że część obrażeń przeszła. W osobnym eksperymencie z kartą Thalmorska ambasada gracz nie otrzymał obrażeń. To wsparcie zabrania obrażeń od akcji. Znak chroni przed jedną porcją obrażeń. Aby ustalić dokładną liczbę osobnych trafień, potrzebne są wartości na każdym etapie.

**Obserwacja**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [V22 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=220s) · [V24 · YouTube](https://www.youtube.com/watch?v=4suuDm8U6_k&t=106s) · [X22 · Catalogue](https://tesl-decks.com/en/cards/thalmor-embassy-ql)

### 414 · Samozniszczenie i Zgładzenie

Od wersji 2.8 stworzenie niszczące samo siebie nie wyzwala swojej mechaniki Zgładzenie. Przy wzajemnej śmierci sprawdź osobno zabicie drugiego stworzenia (A-407). W przypadku kart Kusza żywego srebra i Piekielny miecz przy wyborze celu brany jest pod uwagę sam posiadacz. Na przykład wrogi Smok z takim przedmiotem nie omija ochrony karty Arcymistrzyni Delphine. Nagranie z 2025 pokazuje przyrost karty Dawnfang naliczony sześć razy za stworzenia, które zginęły po poświęceniu jej posiadacza (E111).

**Aktualizacja**　[Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [B10 · Patch archive](https://legends-decks.com/archives/30437) · [E111 · YouTube](https://www.youtube.com/watch?v=QaTMhM5xX-s&t=8645s)

### 415 · Niewrażliwość i dostępne cele

W 2.6 naprawiono wybór stworzeń i graczy niewrażliwych na obrażenia dla ataków i efektów, które tylko zadają obrażenia. W 2.7 tymczasowo niewrażliwe karty wykluczono z celów losowych obrażeń. Od wersji 2.11, gdy karta Magobójca jest jedynym stworzeniem, nie wolno zagrywać kart Lodowa burza, Ognista burza, Spal i splądruj, Płomienisty wybuch, Płomienie zdrajcy i Czerwony Rok. Sprawdź osobno zakres niewrażliwości i obecność innych celów.

W maju 2023 gracze mimochodem zauważyli, że akcji z burzą nie można zagrać na pustą planszę, choć błyskawicę można wycelować w siebie (E441). To rozmowa, a nie test.

Dla jednej karty jest to w opisie aktualizacji: od 2.10 “Debilitate can no longer be played while the board is empty.” (E555).

**Aktualizacja**　[Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E441 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1108340870295605268)

### 416 · Gdy własne Ostatnie tchnienie zabija przywrócone stworzenie

Karta Władca szponów nocy 8/8 atakuje kartę Indorilski arcymag 6/6. Po wymianie karcie Władca szponów nocy zostają 2 punkty zdrowia. Według relacji Zgładzenie przywraca kartę Indorilski arcymag po stronie karty Władca szponów nocy. Następnie Ostatnie tchnienie martwej karty Indorilski arcymag zadaje 6 punktów obrażeń stronie karty Władca szponów nocy, w tym przywróconej karcie Indorilski arcymag. Jej druga śmierć zadaje 6 punktów obrażeń z powrotem jej dawnym sojusznikom w tym samym szeregu. Gdyby pierwsza fala skończyła się przed przywołaniem, nie mogłaby zabić przywróconej karty Indorilski arcymag. Obserwacja sugeruje, że pierwszy efekt zachowuje stronę, w którą był wymierzony, gdy zmienia się kontrola nad stworzeniem.

**Obserwacja**　[K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx) · [K12 · Catalogue](https://tesl-decks.com/en/cards/indoril-archmage-iR) · [B10 · Patch archive](https://legends-decks.com/archives/30437)

### 417 · Przepędzenie przez kartę Przedświt

Od 27 czerwca 2019 roku posiadacz karty Przedświt przepędza, poprzez Zgładzenie, zabitych przez siebie Nieumarłych. Według relacji z 7 listopada karta Powracający duch dała +3/+3, choć została przepędzona. Sprawdzając wynik, odróżniaj śmierć, po której następuje przepędzenie, od śmierci zastąpionej przepędzeniem. Ten przypadek jest zgodny z dwiema kolejnościami. Wzmocnienie mogło zostać przyznane przed przepędzeniem albo zachowane do późniejszego wykonania. Porównaj z A-416, gdzie wynik rozróżnia kolejność.

Przed tą datą, 04.06.2019, gracze odpowiadali, że Zgładzenie posiadacza nie wyzwala się, gdy karta Przedświt niszczy stworzenie typu Nieumarły: zniszczenia dokonuje przedmiot (E75). Nagrania nie ma.

W sprawie kolejności zniszczenia i przepędzenia istnieje wypowiedź gracza z 04.04.2023: karta Przedświt nadal pozwala wyzwolić się mechanice Ostatnie tchnienie (E145). Przemawia to za śmiercią, po której następuje przepędzenie. Nagrania nie ma.

Inni gracze opisują tę samą kolejność w 2019, 2021 i 2022, a jeden z nich wskazuje film z 27 czerwca 2019, którego nie otwarto (E198). W grudniu 2021 inny gracz napisał, że przepędzenie zastępuje zniszczenie i Ostatnie tchnienie się nie wyzwala, a później tego samego dnia przyznał, że się mylił, gdy drugi gracz wspomniał o filmie (E199). Nie ma sprawdzonego nagrania.

W czerwcu i lipcu 2019 jeden gracz podał link do nagrania (nieotwartego) i napisał, że karta Przedświt nie omija mechaniki Ostatnie tchnienie, a inny zgłosił, że Ostatnie tchnienie jego karty Skeletal Dragon wyzwoliło się, choć karta Przedświt ją przepędziła (E248). Nie ma sprawdzonego nagrania.

**Obserwacja**　[K09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dt0hkb/) · [K10 · 2.11 · effective date](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [E145 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/1092854227296079882) · [E198 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [E199 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/923932798132310058) · [E248 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/595816856686821386)

### 501 · Progi

Standardowe runy odpowiadają 25, 20, 15, 10 i 5 punktom zdrowia. Gdy zdrowie po raz pierwszy spadnie do progu lub poniżej niego, odpowiadająca mu nienaruszona runa zostaje zniszczona i zwykle daje kartę (wyjątek związany z kartą Brak kart opisuje A-507). Samo przywrócenie zdrowia nie przywraca runy.

**Reguła**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [D05 · various](https://legends-decks.com/archives/29038)

### 502 · Wybór przy dobraniu

Kartę z Proroctwem otrzymaną za zniszczenie runy można od razu zagrać za darmo albo zatrzymać w ręce. Zwykłe dobranie tej samej karty nie daje takiej możliwości. W nagraniu partii rewers karty nie dowodzi, że gracz otrzymał Proroctwo.

**Reguła**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 503 · Przed odpowiedzią przeciwnika

Gdy wroga runa zostaje zniszczona, twoje stworzenia z Postacią bestii zmieniają postać. W przypadku karty Herold Towarzyszy twórcy wyraźnie ustalili, że +1/+1 otrzymują przyjazne wilkołaki, zanim zostanie zagrane jakiekolwiek Proroctwo. W 1.66 doprecyzowano słowniczek; w 1.66.1 naprawiono to wzmocnienie statystyk.

**Aktualizacja**　[R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 504 · Po odpowiedzi przeciwnika

Karty Nieustępliwa zbójczyni i Medyk z Gwiazdy Zarannej po odpowiednich zmianach pozwalają, by Proroctwo zadziałało przed dodatkowymi obrażeniami lub leczeniem. Od 2.10, jeśli przeciwnik za pomocą Proroctwa nałożył Uciszenie na źródło takiej zdolności After, dla tej runy zdolność nie jest wykonywana.

**Aktualizacja**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 505 · Kto zniszczył runę

Od 2.12 zniszczenie runy przez obrażenia od specjalnego szeregu również wyzwala odpowiednie reakcje. Sprawdź pełny warunek. Sformułowania “a rune is destroyed” i “a friendly creature destroyed a rune” wymagają różnych dowodów. Same obrażenia od szeregu nie ustalają tożsamości stworzenia.

**Aktualizacja**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [D05 · various](https://legends-decks.com/archives/29038)

### 506 · Kilka run

Cios z 26 na 19 przekracza progi 25 i 20. Jeśli obie runy są nienaruszone, zwykle są dwie podstawy do dobrania. Jest to wniosek arytmetyczny; wyjątek przy pustej talii opisuje A-507. Kolejności dwóch Proroctw, leczenia i powtarzanych obrażeń od karty Pierścień Namiry nie da się ustalić na podstawie liczby run.

**Wniosek**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227)

### 507 · Pusta talia

Według relacji graczy próba dobrania karty z pustej talii niszczy jedną pozostałą runę. Jeśli w chwili próby nie ma już żadnych run, gracz przegrywa partię, o ile nie jest chroniony przed porażką (A-511). Sam fakt, że zabrano ostatnią kartę, nie oznacza natychmiastowej porażki.

**Obserwacja**　[F01 · Article](https://legends-decks.com/archives/1310) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/)

### 508 · Pełna ręka

Zwykle punktem odniesienia przy dobieraniu jest dziesięć kart. Opisano przypadki z jedenastoma, gdy dziesiąta była kartą podwójną albo gracz zatrzymał Proroctwo. W klatce P09 w ręce jest 100 kart (zob. A-510). W przypadku kart Łaska Liściozdroju i Odzysk próba dodania kart ponad zwykły limit jest zabroniona od majowej poprawki 2.9.1. Zob. A-509. Nie rozszerzaj konkretnego ograniczenia na każdy efekt.

**Obserwacja**　[F01 · Article](https://legends-decks.com/archives/1310) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [F04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/kj8poh/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 509 · Pełna ręka przed próbą dobrania

Jeśli w chwili leczenia ręka jest pełna, karta Łaska Liściozdroju pozostaje w stosie kart odrzuconych i nie próbuje wrócić. Nie dochodzi do nowego dobrania tej kopii, które mogłoby spowodować obrażenia od karty Ayrenn. Karta Odzysk dobiera tylko tyle przedmiotów, ile się zmieści. O poprawce poinformowano 3 maja 2019; archiwum datuje ją na 4 maja. Publikacja 2.10 z 28 maja powtarza tę informację. W okresie 3–4 maja sama data filmu nie wystarcza.

**Aktualizacja**　[L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04 · Patch archive](https://legends-decks.com/archives/31218) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 510 · Sto kart w ręce

Dymek podpowiedzi Kisel999-OTK pokazuje 182 karty w talii i 100 w ręce. Oznacza to, że oryginalny klient mógł pokazać stan z więcej niż dziesięcioma kartami. Aby rozstrzygnąć o konkretnej karcie, ustal, która operacja dodaje karty do ręki. Niezależnie od tego Solo_mag opisuje zatrzymywanie akcji karty Hannibal Traven i powtarzanie karty Oblężenie Stros M'Kai za pomocą karty Therana. Według podpisu jego klatka pochodzi z 6 grudnia 2019; publikacja nosi datę 24 kwietnia 2023. Nie wiadomo, w jaki sposób uzyskano tę setkę. W innym nagraniu z tym samym przeciwnikiem (A-817) Solo_mag ma 79 kart w talii i 10 w ręce, a wybrana akcja zostaje spalona. Są to różne stany gry. Odczyt licznika nie unieważnia konkretnego sprawdzenia z A-509.

W październiku 2021 gracz na rosyjskim kanale widział 16 kart na ręce przeciwnika, a inny odpowiedział, że karty od kart Hannibal Traven i Oblężenie można umieścić na ręce ponad dziesięć. W listopadzie Solo_mag sprzeciwił się, że karty i tak zaczynają się palić mniej więcej przy 29. karcie, albo przy 32. według późniejszego liczenia (E70). Ta przybliżona granica nie zgadza się z podanymi wyżej 100 kartami; zrzutów ekranu nie otwarto, a nagrania nie ma.

Gracz na innym kanale wymienia te same sposoby przekroczenia dziesięciu: niezagrane Proroctwo, kartę Oblężenie Stros M'Kai (czerwiec 2020) i kartę Hannibal Traven (marzec 2022) (E171); w 2020 inny uczestnik nazwał sposób przez kartę Traven błędem gry. Nagrania nie ma.

We wrześniu 2021 gracz, który testował z kartą Hannibal Traven, podał inną granicę: “The true maximum is 37”, po czym dodawana karta znika (E195). Różni się to od palenia przy mniej więcej 29. lub 32. karcie podanego wyżej (E70); żadna z tych wartości nie jest potwierdzona nagraniem.

**Obserwacja**　[P09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17ui4ul/new_stupid_world_record_by_otk_clan/) · [P07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12xvnov/not_a_bug_but_a_feature/) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [E195 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/888872469115576350) · [E171 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/957366134187917363)

### 511 · Vivek i pusta talia

Karta Vivek chroni przy niedodatnim zdrowiu oraz przy dobieraniu, gdy nie ma ani kart, ani run. W nagraniu z czerwca 2019 gracz ma 0 zdrowia, talia jest pusta, klient pokazuje “Twoja talia jest pusta.” (na ekranie: «Ваша колода пуста»), zdrowie pozostaje na 0, a gracz nadal zagrywa karty. W nagraniu z lipca 2019 bez karty Vivek zdrowie przy pustej talii spada 10 → 5 → 0, po czym gracz przegrywa partię. Karta Wartownik pędu temu nie zapobiega. Referencyjna wiki UESP opisuje to samo: bez run zdrowie zostaje zmniejszone do 0. Rozbieżność z dyskusją z 2023 można wyjaśnić innym początkowym zdrowiem; nie zostało to zweryfikowane. Karta Vivek nie zapobiega bezpośredniej wygranej przeciwnika dzięki karcie Zjednoczenie rodów. Zob. 104.3b, 104.4 i 701.

Gracz testujący w kwietniu 2018 napisał, że pod działaniem karty Vivek przy ujemnym zdrowiu jego runa pozostawała nienaruszona, gdy talia była pusta, i że można ją było znów zniszczyć, gdy jego zdrowie stało się dodatnie, a była tylko poza zasięgiem, dopóki nie miał 5 lub więcej zdrowia (E274). Zrzuty ekranu, a nie nagranie, pokazują jedną runę wciąż zapaloną przy −209 oraz przy −944 przy karcie Brak kart; nie pokazują, co ją później zniszczyło.

Kontrola krzyżowa · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**Obserwacja**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [X12 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/151e1g7/) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H23 · Runes](https://en.uesp.net/wiki/Legends:Runes) · [E274 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/440260550220447744)

### 512 · Osiem kart i dwa dobrania

W ręce jest osiem kart. Pierwsza dobrana karta jest podwójna, druga zwykła. Jeśli efekt zabiera obie karty przed rozdzieleniem, w wyniku jest dziesięć kart, a potem jedenaście. Jeśli pierwsza rozdzieli się na czas, ręka jest już pełna przed drugim dobraniem. Oba wyniki podano w odpowiedzi jednego z graczy, ale bez nazw źródeł. Dla konkretnej karty kolejność pozostaje na razie otwarta.

**Otwarte**　[Y26 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dmdvkx/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y35 · Developer diary](https://bethesda.net/en-AU/news/dev-diary-double-cards-and-the-art-of-lane-conditions) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/)

### 513 · Dokąd trafia wzmocnienie przy przepełnieniu

Jeśli z powodu pełnej ręki zostanie zniszczone stworzenie, które próbowała zawrócić karta Wydarcie duszy drugiego lub trzeciego poziomu, wzmocnienie statystyk nie przechodzi na skrajne prawe stworzenie w ręce. Naprawiono to w 2.7. Porównaj z kartą Łaska Liściozdroju (A-509), w której przypadku sprawdzenie pojemności może zatrzymać samą próbę powrotu.

**Aktualizacja**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/)

### 601 · Co oznacza tekst

Najpierw przeczytaj warunek w całości. W oryginalnym kliencie twórcy wyraźnie wyróżnili moment After dla wielu kart. When samo z siebie nie gwarantuje rozstrzygnięcia przed efektem głównym (A-602). Odróżniaj moment zdarzenia, kolejność efektów i wymagania wobec źródła (A-609, B-610). Jedno słowo nie ustala ogólnej kolejności między dowolnymi dwiema kartami. Zdarzenie może mieć dodatkowe warunki, na przykład przetrwanie lub źródło obrażeń.

**Wniosek**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran)

### 602 · Tekst i działanie mogą się różnić

W 1.63 doprecyzowano tekst trzech reakcji na akcje, nie zmieniając ich działania. Wczesne angielskie sformułowania zrekonstruowano w A-620. W 2.4 przeciwnie: dla kart Kantor Akatosha i Karczmarka Delphine twórcy poprawili sam moment działania, tak aby zgadzał się z tekstem. Przy starym klipie sprawdź datę obu zmian.

**Aktualizacja**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 603 · Kto widział zagranie

Jeśli gracz przejmuje akcją kartę Erudyta z Artaeum lub Lillandryjska wiedźma, nowa przyjazna karta nie reaguje na samą akcję, która ją ukradła. Samo sprawdzenie, do kogo należy karta w chwili zakończenia akcji, nie wystarcza, by przewidzieć ten wynik.

**Aktualizacja**　[A05 · 2.7](https://legends-decks.com/archives/30865) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 604 · Które dane są zapamiętywane

Zgodnie z aktualizacją 2.10 karta Kantor Akatosha zapisuje koszt akcji w chwili jej zagrania. Dla dynamicznej zniżki istnieje późniejsze sporne doniesienie (B-815). Porównaj ze zniknięciem dopłaty w A-818. Miejsce dostępne dla przywołania uwzględnia wynik akcji. Jeśli oba szeregi były pełne, a akcja zwolniła miejsce i Kantor Akatosha pozostał w grze, to, że szeregi były początkowo pełne, nie uniemożliwia przywołania.

**Aktualizacja**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 605 · Zagnieżdżone akcje

Zdrada pozwala poświęcić stworzenie, aby zagrać akcję ponownie. Zapowiedź firmy Bethesda dopuszcza jedno takie powtórzenie. Nie rozpoczyna ono nieskończonej serii nowych propozycji Zdrady. Obliczenie dla karty Cesarska rzemieślniczka przedstawia B-926. Dla zdolności obserwujących zagrania każde zagranie liczy się osobno. Przy poświęceniu odróżnij reakcję na pierwsze zagranie od możliwości zauważenia drugiego (B-612). Dokładna kolejność, w jakiej karta Hannibal Traven zapamiętuje zagnieżdżone Oblężenie Stros M'Kai, pozostaje otwarta.

**Reguła**　[D06 · various](https://legends-decks.com/archives/29299) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/) · [BT01 · Official](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Official](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now)

### 606 · Priorytet w obrębie zdarzenia

Warunek zdolności i kolejność jej wykonania to różne kwestie. W 2.4 naprawiono zawyżony priorytet niszczenia w przypadku kart Alduin i Mantykora. W 2.12 wyraźnie zmieniono kolejność trzech zdolności Wprawa. To wystarcza do porównań konkretnych kart. Liczbowej skali priorytetów w tych źródłach nie opublikowano.

**Aktualizacja**　[B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 607 · Czy zdolność się utrzymuje

Nie anuluj efektu automatycznie, jeśli karta opuściła grę. Od 2.3 twórcy osobno obsługują Przywołanie z wyborem celu, gdy źródło odchodzi, zanim zdolność się rozstrzygnie. Karta Przywódca stada ma własny przypadek przetrwania efektu. Dla zdolności After reagującej na runę po Uciszeniu wynik jest przeciwny. To różne zdarzenia i różne sposoby utraty zdolności.

**Aktualizacja**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 608 · Jak wydać rozstrzygnięcie

Zapisz wersję, stan początkowy, działanie, kto je wykonał i co się zmieniło. Osobno wymień dane znane w chwili zagrania karty oraz warunki, które trzeba sprawdzić później. Ustalaj kolejność tylko tych par efektów, dla których jest podstawa. Jeśli dwie dopuszczalne kolejności dają różne wyniki, pozostaw kwestię otwartą.

**Wniosek**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 609 · Jak odróżnić moment od priorytetu

W analizie zapytaj, czy przeciwnik otrzymał możliwość wtrącenia się. Następnie ustal, które z efektów można wykonać i w jakiej kolejności. Na koniec sprawdź warunki konkretnej karty, gdy źródło odchodzi. Są to pytania na potrzeby analizy, a nie opis kodu. W 2.4 twórcy osobno dostosowali karty Kantor Akatosha i Karczmarka Delphine do momentu After oraz obniżyli zawyżony priorytet niszczenia. Dlatego znaczenia After nie można ograniczać do dwóch kart związanych z runami. W 2.10 Uciszenie z Proroctwa jest wyraźnie wskazane dla run. Nie wynika z tego ogólna reguła anulowania przy śmierci.

**Aktualizacja**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC02 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455594640244867215) · [DC03 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

### 613 · Co pozostaje z pierwotnej karty Smok z Grotu?

W 2.7 naprawiono sytuację, w której aura starej karty Smok z Grotu po karcie Mroczne odrodzenie nadal wpływała na Przywołanie nowej. W tej samej aktualizacji dawne przedmioty karty Mistrz broni są już dostępne dla jej nowego Przywołania. Wynika z tego, że różne właściwości jednego miejsca sprawdza się niezależnie. W przypadku karty Kantor Akatosha daje to podstawy, by odróżniać oryginał od kopii, ale ta aktualizacja nie rozstrzyga, czy zdolność After, która już się wyzwoliła, utrzymuje się.

**Aktualizacja**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 614 · Wybrane powiązanie, postęp i oczekujące Przywołanie

W 2.12 kradzież karty Zumog Phoom przestała zrywać powiązanie z wybranym stworzeniem. Od 2.4 odejście źródła resetuje Poszukiwanie skarbów. Dla Przywołania z wyborem celu działanie po odejściu źródła jest osobno przewidziane od 2.3. W 2.4 naprawiono przypadek, w którym dwie kopie karty Zwiastun koszmarów wyzwalały się jednocześnie: druga zostawała przemieniona, zanim użyto jej Przywołania, i pozostawał efekt wizualny bez rezultatu. Aktualizacja nie zawiera pełnej sekwencji po poprawce.

**Aktualizacja**　[Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y31 · Catalogue](https://tesl-decks.com/en/cards/bringer-of-nightmares-ct)

### 616 · Wyzwalanie Przywołania bez ponownego zagrywania karty

Karta Powstanie Ulfrika wyzwala Przywołanie każdego z twoich stworzeń. Aktualizacja 2.8 wyraźnie wspomina o wspólnym wyzwalaniu się kart Thadon i Syl. W przypadku karty Najwyższy Król Emeric w 2.11 liczba Znaków przed ponowną aktywacją wpływa na nowe obrażenia. To inna kwestia niż zachowanie danych między rozpoczęciem a ukończeniem jednego Przywołania. W nagraniu analizowanym w A-817 autor potwierdził kartę Powstanie Ulfrika, a po wyszukaniu akcji na ekranie pojawia się propozycja Zdrady dla samej karty Powstanie Ulfrika. Początek zagrania pozostał poza kadrem.

**Wniosek**　[Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z16 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Z17 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP)

### 620 · Cztery identyczne warunki przed 1.63

cards.json podaje datę danych 28 lutego 2017. Publikacja z 24 marca poprzedza 1.63. Karty Mistrzyni Kryszt. Wieży, Erudyta z Artaeum, Lillandryjska wiedźma i Auridoński paladyn mają When you play an action. W zmianie z 5 kwietnia pierwsze trzy otrzymały After bez zmiany mechaniki. W późniejszej tabeli Auridoński paladyn zachowuje When. Dla karty Mistrzyni Kryszt. Wieży wynik ze śmiertelną kartą Lodowa burza jest znany. Dla kart Erudyta z Artaeum i Lillandryjska wiedźma sama zmiana tekstu to za mało, by rozstrzygnąć, czy efekt zewnętrzny nastąpi po śmierci. Znaczniki czasu w starych nagraniach omawia B-921.

**Wniosek**　[J01 · Catalogue](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J02 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3AListe_aller_Karten_%28englisch%29) · [J03 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [A08 · Patch archive](https://legends-decks.com/archives/29695)

### 621 · Co wykluczają dwie poprawki dotyczące karty Rynek oszustów

W 1.62 karta Rynek oszustów o koszcie zredukowanym do zera przestała wyzwalać się od własnego zagrania. Od 1.65.1 darmowa karta Łaska Liściozdroju nie wraca do ręki za sprawą leczenia od karty Rynek oszustów, które sama spowodowała. Inna kopia w stosie kart odrzuconych może wrócić. W wiadomości z 23 sierpnia 2019 jeden z graczy wyjaśnia, po co potrzebna jest druga karta. Fakty te ograniczają wynik. Nie pozwalają ustalić, czy pierwsza karta Łaska Liściozdroju trafiła do stosu kart odrzuconych przed chwilą leczenia. Osobno sprawdź, czy ręka jest pełna, zgodnie z A-509.

**Aktualizacja**　[J04 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 701 · Własne Przywołanie i efekt zewnętrzny

W przypadku karty Upadły smok najpierw stosowany jest Znak od karty Strateg Lwiej Straży, a potem jego Przywołanie. W przypadku karty Oddany sojusznik sprawdzenie karty Cesarska rzemieślniczka uwzględnia zdrowie po wzmocnieniu z własnego Przywołania karty Oddany sojusznik. Aktualizacja nie mówi, czy przy tym zmieniła się kolejność w czasie. Ogólną regułę “własny efekt zawsze jest pierwszy” obala już przykład z kartą Upadły smok. Jeśli kolejność dla karty Oddany sojusznik się zmieniła, para ta obala także regułę przeciwną “efekt zewnętrzny zawsze jest pierwszy”. Zob. 605.2, 605.2b i B-937.

**Aktualizacja**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 702 · Inne sprawdzenia przy przywołaniu

Karta Wysoki Hrothgar jest przetwarzana po efektach kart Mechaniczny smok i Tan Pękniny. Karty Fabrykant skarabeusz, Ogar fabrykant i Fabrykant kagouti uwzględniają neutralną kartę utworzoną przy ich przywołaniu. Sprawia to, że interakcja z kartą Statek korsarzy zależy od momentu sprawdzenia.

**Aktualizacja**　[S05 · 2.7](https://legends-decks.com/archives/30865) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [S02 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 703 · Jednoczesne przywołanie

Jeśli kilka kart zostaje przywołanych jednocześnie, dla karty Smok ognistej włóczni jedna z nich liczy się jako ostatnio przywołana. Aktualizacja nie mówi, jak ją wyznaczyć na podstawie współrzędnych, czasu umieszczenia czy kolejności w talii. Dla całkowitego zniszczenia pełnych szeregów osobno naprawiono liczbę przywołań przez kartę Obóz wypadowy.

**Aktualizacja**　[U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 704 · Poszukiwanie skarbów

Stworzenie sprawdza dobrania w twojej turze. Listę można uzupełniać przez kilka tur. Nagroda jest przyznawana raz. Jeśli pierwsza z dwóch kart jednego dobrania uzupełniła listę, nagroda czeka na drugą kartę. Zdarzenie spełnienia warunku poprzedza samą nagrodę. O resetowaniu postępu, gdy źródło odchodzi, zob. A-614.

**Reguła**　[D06 · various](https://legends-decks.com/archives/29299) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 705 · Krzyk, Wzmocnienie i Wysławienie

Krzyk jest akcją. Zagranie go podnosi poziom pozostałych kopii, aż do trzeciego. Każda osobna porcja obrażeń zadanych przeciwnikowi zwiększa odpowiadający jej efekt Wzmocnienie w tej turze. Wysławienie daje możliwość dopłacenia przy zagrywaniu za dodatkowy efekt.

**Reguła**　[U23 · Shouts](https://en.uesp.net/wiki/Legends:Shouts) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U17 · Empower](https://en.uesp.net/wiki/Legends:Empower) · [U22 · Exalt](https://en.uesp.net/wiki/Legends:Exalt)

### 706 · Wzmożenie, Słabnięcie i Spisek

W zwykłym cyklu Wzmożenie działa w turze nieparzystej, Słabnięcie w turze parzystej. Dla Spisku wcześniej w tej samej turze musi zostać zagrana inna karta. Samo pojawienie się stworzenia za sprawą efektu nie dowodzi, że zagrano nową kartę.

**Reguła**　[U21 · Wax and Wane](https://en.uesp.net/wiki/Legends:Wax_and_Wane) · [D06 · various](https://legends-decks.com/archives/29299) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 707 · Przedmioty i Werbunek

Zagrany przedmiot daje posiadaczowi statystyki i słowa kluczowe, które zapewnia. Werbunek pozwala zagrać przedmiot w pusty szereg, przywołać stworzenie Rekrut 1/1 i wyposażyć je w ten przedmiot. Zagrywana jest tu karta rodzaju Przedmiot, inaczej niż przy wyposażaniu przez wsparcie, które już jest w grze.

**Reguła**　[D06 · various](https://legends-decks.com/archives/29299) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 708 · Wolne miejsce dla automatycznego przywołania

W przypadku karty Uczona przywołania aktualizacja 2.2.1 wprost pozwala, by Atronach mrozu pojawił się w sąsiednim szeregu, jeśli jej własny szereg jest pełny. W przypadku karty Gaj Histów przy dwóch pełnych szeregach naprawiono bezużyteczne poświęcenie na początku tury. Nie próbuj wyprowadzać z tych dwóch poprawek uniwersalnego sposobu wyboru szeregu.

O starym kliencie (Dire Wolf) gracze w 2016 (beta) i 2017 pisali, że efekty przywołujące w każdym szeregu tracą kopię przeznaczoną dla pełnego szeregu, zamiast ją przenosić (E365). Brak nagrania.

Dotyczą tego wypowiedzi dwóch graczy. 30.09.2018, przed aktualizacją, jeden zgłosił, że karta Uczona przywołania nie przywoływała już do drugiego szeregu. W maju 2019 inny napisał, że każdy efekt przywołujący korzysta z drugiego szeregu, gdy własny jest pełny, i nic nie przywołuje, gdy pełne są oba (E71). Nagrań nie ma.

Również z 2018: linijka opisu aktualizacji wklejona przez gracza w maju 2018 wysyła stworzenie karty Genius Pathmage do drugiego szeregu, gdy jej własny jest pełny (E267), a przy premierze klienta 2.0 gracze pisali, że akcje takie jak Conscription wysyłały stworzenia bez miejsca na stos kart odrzuconych (E287) – to błąd, który według opisu aktualizacji 2.1, wklejonego 29.09.2018 (wiadomość 495585220398022668), naprawiono dla karty Tullius’ Conscription. Pierwsze dotyczy jednej karty, drugie błędu z premiery.

Relacje graczy wymieniają też kartę Adoring Fan: Solo_mag opisał niekończącą się turę, gdy fani wracają razem z innymi kartami. Jego nagranie pokazuje, że tura nie posuwa się naprzód od około 2:28, podczas gdy stworzenia przez kilka minut wciąż znikają i pojawiają się ponownie; drugie jego nagranie nie pokazuje żadnego błędu, a przyczyny nie ustalono (E419). W styczniu 2025 przypomniał, że gdy miało się pojawić 9 kart naraz, gra powtarzała tę samą turę (E420); nie ma na to nagrania. W lutym 2024 on i inny gracz zauważyli, że powrót stworzenia ukrytego przez kartę Alfiq Illusionist również wymaga wolnego miejsca i że Illusionist nie może ukryć samej siebie; nagranie zrobione wtedy pokazuje, że prośba pojawia się znów dla zwróconej lub skopiowanej karty Illusionist, i nie sprawdza tych dwóch punktów (E436).

**Aktualizacja**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E267 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/441602234841694208) · [E287 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/495085796085334017) · [E365 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/312809538799665164) · [E419 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1025361059445489746) · [E420 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1334435162758578228) · [E436 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1211243700957483018)

### 709 · Rozgorączkowany Jack poza grą

Zgodnie z 2.7 uzyskanie słowa kluczowego, które karta Rozgorączkowany Jack już ma, nie daje jej kolejnego +1/+1. Nowe słowo kluczowe może dać wzmocnienie statystyk poza grą. W 2.7 osobno odnotowano znany problem z kartą Echo Akatosha przy dobieraniu karty podwójnej. W 2.8 naprawiono otrzymywanie +1/+1, gdy słowo kluczowe zostaje nadane podczas dobierania. W przypadku filmu z tym połączeniem istotna jest data graniczna 21 marca 2019.

**Aktualizacja**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

### 710 · Najazd po jesiennych poprawkach

Jeśli nie ma Wrót Otchłani, wrota zostają przywołane w prawym szeregu. W późnym opisie Najazd ulepsza jedne wrota o najwyższym poziomie. Gracze omawiali poprawkę tego działania 21 listopada 2019. Osobno, 31 października, opisano powrót do poziomu 1 po opuszczeniu gry i przy kopiowaniu. Normalny koszt wrót wynosił odtąd 3. Październikowe relacje sprzed poprawki odnotowują, że poziom zostawał zachowany w ręce. Dla wrót o tym samym poziomie oficjalny wpis z 21 listopada 2019 podaje kolejność: “If you have multiple Oblivion Gates at the same level, Invading will upgrade the gate in the right-most lane. If you have multiple gates in the same lane, Invading will upgrade the left-most gate.” Nie znaleziono nagrania tego wyboru.

Nagranie z sierpnia 2020 pokazuje tekst wrót poziomu 4, “Immune to Silence. Permanently Shackled.”, oraz podpowiedź o poziomach: +1/+1 dla przywoływanych stworzeń typu Daedra i +0/+2 za poziom dla wrót od poziomu 2, obniżka o 1 od poziomu 3, słowa kluczowe od poziomu 4 (E530). Wypowiedzi graczy dodają, co następuje; żadna nie ma własnego nagrania. Wrót nie można objąć Uciszeniem (październik 2019, luty 2020; E142). Wrota przejęte przez kartę Aresztowanie zachowały wysoki poziom u nowego kontrolera (październik 2020; E143; zrzut ekranu pokazuje uszkodzone wrota 0/13 po jego stronie, a nie samo przejęcie). W październiku i listopadzie 2019 poziomy opisywano tak: 0/4, które daje przyjaznym stworzeniom typu Daedra +0/+1; każde ulepszenie dodaje 2 zdrowia; +1/+1 na poziomie 2; dodatkowo obniżka kosztu o 1 na poziomie 3; losowe słowa kluczowe od poziomu 4; a obniżki od kilku wrót sumują się (E144).

Twórca ze Sparkypants, [participant 23], stwierdził 6 października 2019, że kopia wrót zachowuje ich aktualny poziom, “Copying a lvl 2 0/6 with doppel makes a second lvl 2 0/6.” (przyjmuje się, że chodzi o kartę Sobowtór), oraz że wrota nie pochodzą z losowej puli: “Can you pull a gate from the rng pool? If that's what you are asking, nope.” (E160). Wypowiedź jest wcześniejsza niż podany wyżej opis z 31 października, według którego wrota przy kopiowaniu wracają do poziomu 1; nie jest więc dowodem na to, jak działa kopiowanie po tej zmianie. Nagrania nie ma.

Dalsze doniesienia graczy, żadne bez nagrania. Przed poprawką z 21 listopada 2019 jeden Najazd ulepszał wszystkie Wrota Otchłani na planszy (październik i listopad 2019; wspominane w 2021; E205). Karta Unexpected Arrival daje kartę według poziomu karty Wrota Otchłani; jeden gracz widział, że na poziomie 20 karta nie przekroczyła kosztu 12, który uznał za kartę Iron Atronach (październik 2019; E206; jego zrzut ekranu pokazuje tekst z kosztem 12, kartę Iron Atronach i wrota 0/42). Wrota Otchłani wysokiego poziomu zrabowane przez kartę Miraak nadal dawały słowa kluczowe przywoływanym atronachom (grudzień 2019; E207), zgodnie z E143. Wrota Otchłani wtasowane do talii przez kartę Nowa epoka nie mają poziomu (listopad 2023; E208). Przy pełnym prawym szeregu Wrota Otchłani trafiają do lewego (październik 2019; E209).

Artykuł twórców z 27 września 2019, przed premierą dodatku Paszcza Otchłani, stwierdza: “When you Invade, if you don’t have an Oblivion Gate, you summon one in the right lane.” Każdy kolejny Najazd ulepsza wrota o dwa punkty zdrowia i zdolność: poziom 1 daje przywołanym stworzeniom typu Daedra +0/+1, poziom 2 daje +1/+1, poziom 3 dodatkowo koszt mniejszy o 1, poziom 4 dodatkowo losowe słowo kluczowe, poziom 5 dwa losowe słowa kluczowe, a po poziomie 5 wrota nadal zyskują dwa punkty zdrowia i jeszcze jedno słowo kluczowe. Wrota nie mogą atakować (E396). To oficjalne źródło dla przytoczonych wyżej opisów poziomów; zmiany z 31 października i 21 listopada 2019 są późniejsze niż artykuł.

Gracze wspominali w 2022, że przed poprawkami wrota zachowywały poziom po powrocie na rękę, że wrota się kumulowały i kosztowały 0 (E439). Są to wspomnienia po latach, częściowo z drugiej ręki; co do poziomu są zgodne z E205.

**Obserwacja**　[Y18 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/di5tti/) · [Y19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dpojow/) · [Y20 · Catalogue](https://legends-decks.com/archives/29281) · [Y21 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzlt7p/) · [Y22 · Catalogue](https://legends-decks.com/archives/29067) · [E56 · Discord](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539) · [E142 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/632101306848509973) · [E143 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/761692849242243142) · [E144 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/646641965479493643) · [E160 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/630210495604850698) · [E205 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631280347514011658) · [E206 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/634591697665261568) · [E207 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/657325313809842188) · [E208 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1178672390016880651) · [E209 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631183145168797716) · [E396 · 2019](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [E439 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1045996469867511848) · [E530 · Discord](https://clips.twitch.tv/KathishBlazingChowderSoBayed)

### 801 · Dlaczego Mistrzyni Kryszt. Wieży nie ratuje samej siebie?

Masz stworzenie Mistrzyni Kryszt. Wieży 3/3 bez Znaku. Zagrywasz kartę Lodowa burza. 3 obrażenia zabijają kartę Mistrzyni Kryszt. Wieży, zanim otrzyma ona +1/+1. Ten wynik podano bezpośrednio w opisie 1.63. Stare sformułowanie z When na zrzucie ekranu samo go nie zmienia.

**Aktualizacja**　[A01 · 1.63](https://legends-decks.com/archives/30443)

### 802 · Kogo wzmocni Kawalerzystka Konfederacji Gildii?

Masz karty Złotousta Konfederacji Gildii i Kawalerzystka Konfederacji Gildii. Przeciwnik ma zwykłe stworzenie 2/2. Warunek zdolności Wprawa jest spełniony. Zgadzasz się na wymianę. Jeśli nic innego się nie wtrąci, otrzymane stworzenie w chwili przyznawania +1/+1 jest już przyjazne i staje się 3/3. Aktualizacja potwierdza kolejność, natomiast 3/3 to wniosek z tekstów kart.

**Wniosek**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 803 · Dlaczego Kantor Akatosha szuka dziesiątki?

Karta Oblężenie Stros M'Kai zostaje zagrana za koszt 10 i sprowadza kartę Mistrzowskie dzieło Sehta. W talii jest odpowiednie stworzenie o koszcie 10 i jest wolne miejsce. Kantor Akatosha używa wartości 10. Majowe doniesienie o karcie Czerwony Bramman o koszcie 9 opisuje błąd sprzed 2.10. Nie obala ono późniejszej reguły.

**Wniosek**　[A06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bl6pvg/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 804 · Ile przejdzie przez obrońcę?

Atakujący ma moc 5 oraz Likwidację i Przełamanie. Celowi pozostały 3 punkty zdrowia. Bez Znaku przeciwnik otrzyma 2, a nie 4. Ze Znakiem na celu przeciwnik otrzyma 0. W pierwszym przypadku może się wyzwolić Kradzież atakującego. W drugim nie ma przeniesionych obrażeń.

**Wniosek**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [D06 · various](https://legends-decks.com/archives/29299)

### 805 · Jak odróżnić kartę Klątwa od obrażeń?

Stworzenie ma 4/4. Po karcie Klątwa −1/−1 i jednym zwykłym obrażeniu ma 3/2. Leczenie daje 3/3. Jeśli następnie nałożone zostanie Uciszenie, karta Klątwa znika, a statystyki wynoszą 4/4. Dla sprawdzenia ważne są obie liczby.

**Wniosek**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal)

### 806 · Co anuluje reakcja runy?

Atak, który zmniejsza zdrowie z 26 do 25, niszczy jedną runę. W grze jest karta Nieustępliwa zbójczyni. Przy udanym Uciszeniu z Proroctwa i braku innych efektów przeciwnik pozostanie przy 25. Bez odpowiedzi Nieustępliwa zbójczyni zada jeszcze jedno obrażenie i zdrowie spadnie do 24. Jest to wniosek z poprawek; nie ma osobnego nagrania tej partii.

**Wniosek**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 807 · Co pozostaje po obopólnej śmierci?

Karta Przywódca stada zadaje nadmiarowe obrażenia dzięki Przełamaniu i ginie od obrażeń zadanych w odpowiedzi. Jeśli wyzwoliła się Kradzież i jest miejsce, pojawia się karta Młody wilk. W aktualizacji 2.13 sytuacja ta jest wymieniona wprost. W przypadku zdolności Weteran wynik byłby inny, ponieważ tam przetrwanie jest częścią warunku.

**Aktualizacja**　[B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 808 · Wprawa dzięki karcie Statek korsarzy?

Wsparcie jest w grze od poprzedniej tury. W tej turze gracz zagrał tylko stworzenie, które otrzymało przedmiot od tego wsparcia. Nie spełnia to warunku zdolności Wprawa. Jeśli natomiast gracz sam zagra przedmiot z Werbunkiem, warunek jest spełniony.

**Wniosek**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [D06 · various](https://legends-decks.com/archives/29299)

### 809 · Ayrenn i dwie kopie karty Łaska Liściozdroju

W ręce jest dziesięć kart, w tym karta Ayrenn, królowa Dominium. Jedyne akcje w twoim stosie kart odrzuconych to dwie kopie karty Łaska Liściozdroju. Zagrywasz kartę Ayrenn i w ręce jest dziewięć kart. Przywołanie zabiera jedną kopię i ręka jest znów pełna. Jeśli nic temu nie zapobiegnie, karta Ayrenn zadaje 1 obrażenie i leczy przez Wyssanie. Druga kopia zostaje w stosie kart odrzuconych zgodnie z A-509. Łącznie, bez innych reakcji, jest to jedno obrażenie. Dla porównania zacznij od dziewięciu kart. Po Przywołaniu w ręce jest ich dziewięć, druga kopia się mieści i daje jeszcze jedno wyzwolenie. Łącznie dwa obrażenia. Jest to obliczenie na podstawie reguł, bez zagrania samych kart Łaska Liściozdroju. Zakłada się, że runy i inne efekty nie zmieniają pozycji.



Gracze na Discord opisali tę pętlę 26 kwietnia i 2 maja 2019: ignorowała ona runy i trwała po wyczerpaniu licznika czasu tury, choć dwaj twierdzili, że efekt zatrzymuje się w tym momencie, przy czym jeden z nich nie był pewien, a inny odpowiedział, że obecnie tak się nie dzieje (E250). Czy drugi gracz mógł się poddać, jest tam sporne: jeden powiedział, że nie, inni, że wyjście z gry lub poddanie się pozostaje możliwe. W tej samej rozmowie pętlę nazwano niezamierzoną i mającą wkrótce otrzymać szybką poprawkę, a szybką poprawkę karty Łaska Liściozdroju ogłoszono 03.05.2019; co ona zmieniła, nie widać (E250). 104.1a pozostaje bez zmian. Nagrania nie ma.

**Wniosek**　[L10 · Catalogue](https://legends-decks.com/archives/29307) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [E250 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/571405038162018328)

### 810 · Kradzież bez ataku

Stworzenie ze zdolnością Kradzież samo zadaje przeciwnikowi 1 obrażenie swoją zdolnością, poza atakiem. Według dymku podpowiedzi klienta w drugiej klatce P11 to wystarcza, by spełnić warunek zdolności Kradzież. Jeśli te same obrażenia zadała osobna akcja gracza, stworzenie nie ma własnego zdarzenia zadania obrażeń. Aby odróżnić te przypadki w nagraniu, sprawdź źródło obrażeń i zmianę wynikającą ze zdolności Kradzież. Klatka zawiera dymek podpowiedzi; samej partii nie pokazuje.

**Wniosek**　[P11 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1idozo7/thats_it/)

### 812 · Czy Proroctwo może wybrać atakującego?

Karta Ognisty chochlik niszczy runę dodatkowymi obrażeniami od swojego ataku. Przeciwnik otrzymuje Proroctwo z wyborem celu. Po poprawce 2.4 bieżący etap ataku sam w sobie nie przeszkadza w wybraniu karty Ognisty chochlik, jeśli jest ona dozwolonym celem. Osobno rozstrzygnij, co dzieje się z głównym uderzeniem, jeśli atakujący został usunięty. Aktualizacja odpowiada tylko na pytanie, czy cel jest dostępny.

**Aktualizacja**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [DC17 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467133569871773778)

### 813 · Ognisty bicz i Odstępczy uczony mag

Załóżmy, że karta Ognisty bicz zadaje 2 obrażenia i leczy o 2. Cel ma 5 zdrowia, nie ma Znaku, a karta Odstępczy uczony mag pozostaje w grze. Po pierwszej porcji cel ma 3 zdrowia. Według opisu gracza karta Odstępczy uczony mag zadaje jeszcze 2 i celowi zostaje 1. Leczenie wynosi 2, raz. Przykład ten oddziela dodatkowe obrażenia od powtórnego zagrania całej akcji. Warunki sprawdzania, jak karta Odstępczy uczony mag opuszcza grę w oryginalnym kliencie, omawia B-910.

**Wniosek**　[DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [X21 · Catalogue](https://tesl-decks.com/en/cards/dragonfire-wizard-yR)

### 814 · Dwa przedmioty i jedna animacja

Jedno stworzenie ma dwie kopie karty Widelec Przerażenia. Wykonuje Zgładzenie. Przy wystarczającym miejscu w ręce i sześciu dostępnych kartach dwie zdolności po trzy karty dają sześć kart. Prowadzący eksperyment podaje dokładnie ten wynik, choć zauważył tylko jedną charakterystyczną animację. Pewniej jest liczyć wyzwolenia na podstawie liczby kart przed i po.

**Obserwacja**　[V23 · YouTube](https://www.youtube.com/watch?v=gFXVJt0QYTU&t=317s) · [X18 · Catalogue](https://legends-decks.com/archives/29095)

### 816 · Klątwa i zdjęcie pozytywnego wzmocnienia

Po karcie Klątwa stworzenie 3/3 pozostaje jako 2/2 z obniżonym maksimum. Według relacji gracza karta Wymazanie może dać kartę, choć leczenie nie przywraca trzeciego punktu. Uciszenie usuwa kartę Klątwa i przywraca 3/3. W innej relacji karta Młody mamut po 2 obrażeniach, wzmocnieniu +2/+2 i Uciszeniu kończy jako 4/4. Dla takiego czysto pozytywnego wzmocnienia ograniczenie bieżącego zdrowia do bazowego maksimum jest zgodne z obserwacją. Nie rozszerzaj tego modelu na efekty mieszane.

**Obserwacja**　[Y27 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d6j8gp/) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [Y28 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzpda7/) · [U09 · UESP](https://en.uesp.net/wiki/Legends:Heal)

### 817 · Słońce w Cieniu i Przewodnik Renegatów

Na początku V25 karta Słońce w Cieniu jest już w ręce. W 00:10–00:16 gracz wyjaśnia, że zawrócił ją za pomocą Pogranicznika za koszt dwóch punktów magii. Wskaźnik od karty w ręce jest wycelowany w stworzenie Przewodnik Renegatów 5/5. W 00:16–00:17 na karcie Przewodnik Renegatów pojawiają się łańcuchy i otwiera się lista akcji. W 00:35,7 gracz wybiera kartę Czarnoksięska negacja. Karta zostaje spalona przy pełnej ręce (00:38–00:39). Następnie klient proponuje skopiowanie karty Powstanie Ulfrika dzięki Zdradzie. Zatem po odejściu źródła gracz nadal podejmuje decyzję, która wpływa na wynik. Jest to mocny dowód, że Przywołanie z wyborem celu trwa dalej, zgodnie z 2.3. Granice tego wniosku opisuje B-915.

**Obserwacja**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP) · [Z02 · Catalogue](https://tesl-decks.com/en/cards/forsworn-guide-gF) · [Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 818 · Pływający Nocą i znikająca dopłata

Zgodnie z 2.9 karta Pływający Nocą nie otrzymuje wzmocnienia statystyk, gdy pierwotnie darmowa karta, która podrożała, sama zawraca do ręki źródło dopłaty. Przykładem na podstawie tekstów kart, bez innych modyfikatorów, jest karta Mało brakowało o koszcie 0 + 2, zagrana na własne stworzenie Kultysta Uschniętej Dłoni. Po powrocie dopłata znika i za to zagranie nie należy się +1/+1. Nazwy kart tej pary zrekonstruowano. Wynik wyjaśnia zarówno sprawdzenie warunku przy zagraniu, jak i późne sprawdzenie zapisanego kosztu. Aktualizacja wyklucza przeliczenie wyłącznie na podstawie końcowej planszy. Sama karta Pływający Nocą pozostaje w grze.

**Wniosek**　[Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [Z12 · Catalogue](https://tesl-decks.com/en/cards/withered-hand-cultist-rW) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1001 · Skąd pochodzi karta

Dla każdego efektu ustal, skąd bierze kartę. Kantor Akatosha szuka stworzenia w talii, Mag z Wysokiej Skały tworzy kartę w ręce, a Nauczyciel przywołania reaguje na przywołanie, które już nastąpiło. Alfiq-przywoływaczka sprawdza rodzaj pochłoniętej karty i wybiera między dwoma ustalonymi wynikami. Aby udowodnić przynależność do losowej puli, trzeba zobaczyć wynik dokładnie tego efektu, który jest badany.

**Wniosek**　[X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [Y12 · Catalogue](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1002 · Kto jest uznawany za Atronacha

W czerwcu 2017 firma Bethesda opisała podwajanie karty Atronach lawy, karty Atronach burzy z karty Mroczna rozpadlina oraz karty Atronach ciała za pomocą karty Nauczyciel przywołania. W lipcu 2024 Solo_mag napisał, że karta Orb of Vaermina bierze karty z pierwotnej listy talii, a nie z pozostałej talii (E435). W 2.8 karta Muchawkowy golem otrzymała rodzaj Atronach, a karty atronachów zaczęły pokazywać ten rodzaj. Później jeden z graczy opisał podwojenie karty Muchawkowy golem. W 2.14 naprawiono podświetlanie wszystkich atronachów przy zdolności Pochłoń karty Alfiq-przywoływaczka. Gdy pochłania ona atronacha, przywołuje kartę Atronach burzy zamiast karty Atronach ognia. Podświetlenie pokazuje, co nadaje się do wyboru. Nie wynika z niego, że karta Muchawkowy golem może wypaść z karty Mag z Wysokiej Skały.

**Reguła**　[Y01 · Original](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cec9sa/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1004 · Co mówi karta Słodka bułka

Gdy Kantor Akatosha nie znajdzie w talii odpowiedniego stworzenia, może pojawić się specjalna karta Słodka bułka. Ma koszt 1 i statystyki 0/1. Zero oznacza moc. Na podstawie tej karty nie da się zrekonstruować kosztu poszukiwania (B-815). W przypadku karty Łabadżak sytuacja jest inna. W 2.6 twórcy wprost dodali kartę Słodka bułka do listy możliwych wyników przemienienia. W nagraniu najpierw ustal, który dokładnie efekt się wyzwolił.

**Wniosek**　[Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1005 · Kiedy pojawia się Starożytny gigant

Aktualizacja 2.14 opisuje dwa przypadki. Jeśli dla karty Zbieracz części nie ma odpowiedniego neutralnego stworzenia, przywołuje ona kartę Starożytny gigant, uwzględniając liczbę wyzwoleń zdolności Kradzież. W szeregu Szaleństwo stworzenie o koszcie 12 po zdolności Kradzież przemienia się w kartę Starożytny gigant o koszcie 13. Koszt może też rosnąć dalej. Przykłady te nie ustalają ogólnego limitu kosztu dla innych efektów.

**Aktualizacja**　[Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 622 · Trzy wyjaśnienia When i After

Porównywane są trzy modele. Pierwszy pochodzi z oryginalnego dokumentu Solo (plik When and After TESL.docx w folderze origin pakietu 0.16; nie należy on do rejestru źródeł): When rozstrzyga się natychmiast po zdarzeniu, które je wywołało, a After rozstrzyga się po tym, jak zakończyły się zdarzenie i wszystkie wywołane przez nie zdolności When, łącznie z Proroctwem, i tylko wtedy, gdy źródło nadal jest w grze. Drugi: te słowa nie mają znaczenia, kolejność ustalana jest osobno dla każdej karty. Trzeci: słowo odzwierciedla flagę momentu działania, którą twórcy nadali zdolności. Znaczenie flagi potwierdzono dla poszczególnych rodzin zdarzeń, a tekst i flaga mogą się różnić.

Pierwszy model poprawnie przewiduje rodzinę zdarzeń z runami. Według wypowiedzi twórców karta Herold Towarzyszy rozstrzyga się przed Proroctwem, a karty Nieustępliwa zbójczyni i Medyk z Gwiazdy Zarannej po nim. Na Postać bestii przenosi się to przez wnioskowanie. Zob. 703.3. Istnieje jeden bezpośredni kontrprzykład: przed 1.63 karta Mistrzyni Kryszt. Wieży z warunkiem When otrzymywała już swoje wzmocnienie po efekcie akcji, czyli When nie gwarantowało wczesnego rozstrzygnięcia. Dwie kolejne części modelu nie zostały obalone, ale też nie udowodnione. W 1.66 cztery karty związane ze Znakiem po raz pierwszy zmieniły After na When bez zapowiedzianej zmiany działania, a wynikającej z modelu konsekwencji dla nich nie zweryfikowano (B-928). Wymaganie wobec źródła potwierdzono tylko dla Uciszenia przez Proroctwo, czyli dla utraty zdolności, a nie dla opuszczenia gry (B-929).

Drugi model nie wyjaśnia, dlaczego twórcy zmienili słowo ze względu na zapowiedziany wynik dla kart Nieustępliwa zbójczyni i Medyk z Gwiazdy Zarannej ani dlaczego w 2.4 przenieśli karty Kantor Akatosha i Karczmarka Delphine na moment After “as dictated by the card text”. Ten drugi zapis pokazuje, że After jest osobną właściwością zdolności. Niezgodność między tą właściwością a tekstem twórcy uznawali za błąd.

Trzeci model jest zgodny ze wszystkimi wymienionymi zapisami. Jego ceną jest mniejsza moc przewidywania. Dla karty spoza potwierdzonych rodzin słowo daje oczekiwanie, a nie regułę. Dlatego zbiór zasad ustala kolejność tylko dla wymienionych z nazwy kart (602.3–602.7, 703.3–703.4a).

**Wniosek**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 623 · Audyt rozdziału 6

Każdą regułę sekcji 600–605 oraz 703.3–703.4a przypisano do jednego z pięciu poziomów. Od wydania 0.19 trzy reguły, od 0.22 cztery, od 0.23 pięć, a od 0.25 sześć opiera się na bezpośredniej obserwacji nagrania klienta. Wypowiedź twórców: 600.4, 602.4a, 602.5, 602.6, 602.7, 603.3a, 603.4a, 603.4b, 603.4c, 603.5a, 603.6, 604.3, 604.4a, 604.4b, 605.1, 605.2, 605.2a, 605.3, 605.4a, 605.4b, 605.5, 605.6a, 703.3, 703.4, 703.4a. Tekst karty i referencyjna wiki: 600.1, 600.2, 601.2, 601.3, 603.2. Uogólnienie redakcyjne: 600.3, 601.1, 601.2a, 602.1, 602.2, 602.3, 602.4, 602.4b, 603.1, 603.3, 603.4, 603.5, 604.1, 604.2, 604.4, 605.4. Spisane rozwiązanie łamigłówki: 605.2b. Obserwacja nagrania klienta: 602.4c, 603.5b, 604.1a, 604.1b, 605.6, 605.6b. Od wydania 0.21 regułę 605.2b widać także w nagraniu przejścia łamigłówki (H69); jej poziomu nie zmieniono, ponieważ drugiego stworzenia nie zidentyfikowano w klatkach. Od wydania 0.24 regułę 703.4 widać także w nagraniach (E19, E20, E21, E22); jej poziom pozostaje, ponieważ reguła została wzięta z wypowiedzi twórców. Od wydania 0.25 to samo dotyczy 602.4a: dla karty Hexmage kolejność widać w nagraniach (E27, E28).

Uogólnienia zachowano jako ramę dla reguł szczegółowych. Dla każdego z nich, z wyjątkiem reguł terminologicznych i odsyłających 600.3, 602.1, 603.1 i 605.4, macierz wskazuje obserwację, która by je obaliła. Reguły 602.3 i 602.4 przepisano w wydaniu 0.17 tak, aby nie obiecywały kolejności dla kart bez własnego źródła. Uwagi w tym samym duchu dodano do 603.4a i 703.4a. Reguły pierwszego poziomu sformułowano w granicach kart wymienionych w źródle. W 703.3 bezpośrednia wypowiedź dotyczy karty Herold Towarzyszy; kolejność dla Postaci bestii jest z niej wywnioskowana. Dla każdej reguły konkurencyjne wyjaśnienie i obalającą obserwację zapisano w pliku TESL_rule_matrix.csv.

Opisy aktualizacji mówią, co powinno się dziać po poprawce. Nie pokazują partii. Reguły pierwszego poziomu pozostają wypowiedziami; nagranie zgodne z którąś z nich, jak w przypadku 703.4, samo w sobie nie zmienia jej poziomu. Sześć reguł z obserwacją opisuje to, co widać w klatkach: 603.5b, 604.1a, 605.6 i 605.6b po jednym nagraniu, 604.1b w trzech, 602.4c w czterech. Numeru kompilacji w tych nagraniach nie widać.

**Kontrola krzyżowa**　[H10 · 1.71.0](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H11 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk)

### 624 · Znak: od After do When

Przed aktualizacją 1.66 cztery karty związane ze Znakiem miały After. W zrzucie danych z lutego 2017 jest to After … loses a Ward. Aktualizacja 1.63 zastąpiła to sformułowanie przez After … Ward is broken i powiązała zmianę z “the proper timing of breaking a Ward”. Wraz z tą samą aktualizacją karta Ahnassi zaczęła kraść Znak bez łamania go. Aktualizacja 1.66, bez wyjaśnienia, po raz pierwszy dała tym kartom When. W tej samej aktualizacji opis Postaci bestii otrzymał When, a miesiąc później ustalono, że karta Herold Towarzyszy rozstrzyga się przed Proroctwem.

Wynika stąd ograniczenie tej metody. Słowa na karcie nie można odczytywać bez wersji. Nagrania sprzed 1.66 pokazują te karty z After, późniejsze z When. Stwierdzenie oryginalnego dokumentu, że karty te należą do When, jest prawdziwe dla tekstu od 1.66, a fałszywe dla wcześniejszych wersji. W opisach aktualizacji po 1.66 nie znaleziono nowych zmian tego tekstu.

Powód zmiany słowa w 1.66 jest nieznany. Sprawdzenie działania opisuje B-928.

**Aktualizacja**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792)

### 625 · Co potwierdzono z oryginalnego dokumentu

Potwierdzone wypowiedziami twórców: After dla runy w przypadku kart Nieustępliwa zbójczyni i Medyk z Gwiazdy Zarannej rozstrzyga się po odpowiedzi Proroctwem. Karta Herold Towarzyszy rozstrzyga się przed nią; na Postać bestii przenosi się to przez wnioskowanie (703.3). After dla zagrania akcji w przypadku kart Mistrzyni Kryszt. Wieży, Erudyta z Artaeum i Lillandryjska wiedźma rozstrzyga się po efekcie akcji; karty Kantor Akatosha i Karczmarka Delphine mają flagę After (602.4a). Uciszenie przez Proroctwo anuluje After dla runy. Dla kart z nadrukowanym When dla runy, takich jak Kat z Morthal, kolejności nie pokazano osobno (B-919).

Niepotwierdzone jako reguła ogólna: wymaganie “źródło zdolności After musi pozostać w grze”. Bezpośredni zapis istnieje tylko dla Uciszenia, czyli dla utraty zdolności, a nie dla opuszczenia gry. Zapis z 1.65 o karcie Kantor Akatosha zniszczonej przez akcję dopuszcza oba odczytania. Zob. B-929.

Obalone jako ogólna reguła: “When zawsze przed After”. Przed 1.63 Crafter, z tekstem When, otrzymywał swoje wzmocnienie po efekcie akcji. Karty Auridoński paladyn i Rynek oszustów zachowują When. Dla karty Auridoński paladyn kolejność nie jest ustalona osobno. Rynek oszustów rozstrzyga się natomiast przed efektem akcji i przed kartą Hexmage z After (602.4c); jest to obserwacja jednej karty, a nie powrót do ogólnej reguły.

Wymaga zastrzeżenia co do wersji: listy kart When i After. Karty Nieustępliwa zbójczyni i Medyk z Gwiazdy Zarannej miały When do połowy 2017, karty związane ze Znakiem miały After do 1.66.

**Wniosek**　[R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J07 · Auridon Paladin](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J12 · Swindler’s Market](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 626 · Zapisy aktualizacji o kolejności poza regułami rozdziału 6

Drzewo opisów aktualizacji zawiera zapisy o kolejności zdarzeń. Z wyjątkiem zapisów o Poszukiwaniu skarbów (603.6) i karcie Wysoki Hrothgar (605.2a) nie włączono ich do reguł rozdziału 6. Każdy mówi o wymienionej z nazwy karcie, parze kart lub jednej mechanice i opisuje działanie po zmianie. Nie da się z nich wyprowadzić żadnej reguły ogólnej.

Reakcja czeka na koniec efektu. Od 1.69.0 Poszukiwanie skarbów nie przerywa efektu, który jest właśnie wykonywany.

Źródło lub uczestnik zginął. Stworzenie ze Zgładzeniem nie otrzymuje wzmocnienia od własnego Zgładzenia, jeśli zostanie zniszczone. Karta Zbieracz części, zabita przez stworzenie, którego Zgładzenie dobiera kartę, przywołuje stworzenie o właściwym koszcie. Karta Lucien Lachance, która zginęła od Przywołania karty Alduin razem z wrogimi stworzeniami, mimo to wzmacnia kartę Alduin. Karta Posłaniec Krwawego Paktu dobiera dwie karty, jeśli zginęła w wymianie obrażeń w walce, gdy obecna jest karta Adiutant skoomy. Kartę Śmiały skok można zagrać, jeśli stworzenie z Przełamaniem zadało obrażenia przeciwnikowi i zginęło. Karta Mistrzyni inkunabułów nie korzysta ze zdolności Wprawa karty Złotousta Konfederacji Gildii zniszczonej przez inną zdolność Wprawa. W przypadku karty Brutalny Popielny naprawiono zadawanie obrażeń po zniszczeniu możliwych celów; zapis nie podaje szczegółów.

Kolejność w obrębie jednej zdolności. Jeśli Przywołanie karty Prządka Kości Ziemi nakłada Uciszenie na stworzenie i je zabija, karta Pamiątkowy miecz nie wraca do ręki właściciela. Karta Szturm magów bitewnych dobiera karty w kolejności podanej w tekście karty. Karta Kapitan najemników, pochłaniając kartę Pechowa badaczka, najpierw wprowadza do gry kartę Podstępny duch, a karta Podstępny duch otrzymuje +1/+1.

Runy. Stworzenie z Postacią bestii ukradzione przez kartę Władca szponów nocy nie zmienia się od runy, którą zniszczyła ta sama karta Władca szponów nocy. Stworzenie przemienione dzięki karcie Łabadżak w stworzenie z Postacią bestii nie może atakować w tej samej turze po wyzwoleniu się Postaci bestii. Karta z Proroctwem dobrana za zniszczenie runy otrzymuje wzmocnienie od karty Wrota Szaleństwa. Karta Rozżarzona włócznia oraz przedmioty z Werbunkiem i Proroctwem, zagrane z runy, otrzymują słowo kluczowe od karty Magiczny katalizator.

Koniec tury. Karta Zaduma Dwóch Księżyców wyzwala się po obrażeniach od kart Zarażony nietoperzołak i Obóz Gromowładnych. Karta Duch przywoływacza nie liczy leczenia z poprzedniej tury, a liczy leczenie od karty Ożywiaczka Konfederacji Gildii na końcu tury. Od 2.11 karta Uczennica Namiry na końcu każdej tury dobiera karty za przyjazne stworzenia, które zginęły w jej szeregu.

Inne. Karta Rubinowy tron nie daje korony kilku przywołanym jednocześnie stworzeniom Unikat. Karty Buława wartownika i Majstersztyk Przymierza nie przywracają złamanego Znaku przy ponownym przeliczeniu od karty Zdolny kowal. Od 1.60.1 karta Gaj Histów wyzwala się na początku tury. Od 1.68.0 karta Wysoki Hrothgar liczy wzmocnienie otrzymane przez stworzenie przy przywołaniu.

Pełna lista zapisów z dosłownym tekstem znajduje się w plikach patch_chronology.csv i patch_timing.csv, a łańcuchy według kart w TESL_patch_tree.html.

**Wypowiedzi twórców**　[H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H28 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H29 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H30 · 1.65.1](https://en.uesp.net/wiki/Legends:Patch/1.65.1) · [H31 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H32 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H33 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0) · [H34 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H35 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H36 · 2.4](https://en.uesp.net/wiki/Legends:Patch/2.4) · [H37 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [H38 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H39 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H41 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H42 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H43 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H44 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H45 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H46 · 2.11.1](https://en.uesp.net/wiki/Legends:Patch/2.11.1) · [H47 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H49 · 1.60.1](https://en.uesp.net/wiki/Legends:Patch/1.60.1) · [H50 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

### 627 · Łamigłówki a rozdział 6

Sześć łamigłówek sprawdzono ze spisanymi rozwiązaniami: C03, N10, D07, S10, D11 i D09. Wnioski uzyskano przez obliczenie: bez wskazanego wyzwalacza obrażenia lub magia się nie zgadzają. Dla D11 i S10 w wydaniu 0.21 obejrzano nagrania przejść (A-632); dla pozostałych czterech nie oglądano żadnego przejścia. Poza tymi nagraniami klatki z ostatniego klienta istnieją tylko dla pozycji początkowych. Dla tych czterech jedynymi klatkami z opisów przejść są pojedyncze ilustracje z artykułu z 2018.

Obliczenie potwierdza 601.1, 601.2, 603.2 i 604.2. Stworzenia przywołane dzięki Zgładzeniu są widoczne dla zdolności obserwujących przywołanie (N10). Przywołanie rozstrzyga się dla stworzeń zwróconych lub skopiowanych przez efekt (D07, D11) i ponownie dzięki karcie Powstanie Ulfrika (D09). Obrażenia dzięki kartom Gambit łuczniczki i Kusza żywego srebra zadaje przesunięte lub wyposażone stworzenie, więc działają jego Likwidacja i Zgładzenie (C03, N10, D07).

Żadna łamigłówka nie wymaga ogólnej kolejności “When przed After”. Karta Cesarska rzemieślniczka w S10 działa przed Przywołaniem karty Szukający guza, a w przypadku karty Oddany sojusznik liczy zdrowie zwiększone już przez własne Przywołanie tego stworzenia. Jeśli poprawka 2.14 zmieniła kolejność w czasie, ta para stoi na przeszkodzie jednolitemu schematowi dla When przy przywołaniu. Jeśli zmieniła tylko liczone zdrowie, sprzeczność nie została dowiedziona. Zob. B-937.

Rozwiązanie D11 z 15.04.2018 zawiera już działanie opisane w 603.4a. Do 13 obrażeń w D11 potrzebne są także obrażenia obu kopii karty Kostkoprzecinacz, z których jedną karta Przewodnik Renegatów zawraca do ręki za sprawą tej samej karty Powstanie Ulfrika. Albo zdolności Przywołanie kart Kostkoprzecinacz rozstrzygają się przed Przywołaniem karty Przewodnik Renegatów, albo Przywołanie bez wyboru celu rozstrzyga się nawet po odejściu swojego źródła. W dwóch nagraniach D11 z 2018 obrażenia od kart Kostkoprzecinacz następują po wszystkich prośbach, co przemawia przeciw pierwszej możliwości. Z kwietniowego nagrania wywnioskowano, że zawrócona karta Kostkoprzecinacz również zadaje swoje obrażenia. W nagraniu klienta 2.0 z października 2018 zawrócona karta Kostkoprzecinacz nie zadaje obrażeń (E01), więc tam rozwiązaniu brakuje 1. Reguły 603.4a nie rozszerza się na ten przypadek. Zob. A-632 i B-936.

Początkowa magia w klatkach z 17.01.2025: C03 10, N10 12, D07 12, D09 40. Dla N10, D07 i D09 jest to o 1, 1 i 5 więcej niż wartości w tekstach referencyjnych wiki, napisanych przed wyłączeniem serwerów, i w wierszach rejestru. Dla C03 klatka z 2018, wczesny tekst UESP i katalog Legends Decks podają 9, niemiecka referencyjna wiki podaje 10. Różnica równoważy zmiany kart wprowadzone aktualizacjami: podwyższenie kosztu oraz, w D09, zmniejszenie magii z Przywołania karty Niksowół. Daty tej zmiany nie ustalono. W wydaniu 0.19 atlas łamigłówek poprawiono zgodnie z tymi klatkami: nagłówki N10, D07 i D09 pokazują 12, 12 i 40. Nagrania z grudnia 2021 pokazują już 12 maksymalnej magii w N10 (E97) i D07 (E96), więc zmiana tych dwóch jest starsza.

**Obliczenie na podstawie spisanych rozwiązań**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H51 · C03](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52 · N10](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [H53 · D07](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [H56 · D09](https://en.uesp.net/wiki/Legends:Unite_the_Houses_%28puzzle%29) · [H57 · frames](https://www.elderscrollsportal.de/almanach/Datei:LG_R%C3%A4tsel_Hlaalu-Initiation.jpg) · [PQ02 · GameSkinny](https://www.gameskinny.com/tips/elder-scrolls-legends-houses-of-morrowind-puzzles-solutions-guide/) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [E97 · YouTube](https://www.youtube.com/watch?v=qoLjMioUtQQ&t=24s) · [E96 · YouTube](https://www.youtube.com/watch?v=N4zZX8y94o8&t=20s)

### 628 · Co nagrania Solo_mag z 2023 roku pokazały w sprawie rozdziału 6

Dziesięć klipów i cztery krótkie nagrania z 2023 roku sprawdzono ponownie klatka po klatce. To oryginalny klient; numeru kompilacji nie widać w żadnym nagraniu, a datę wzięto z nazwy pliku. Poniżej to, co dotyczy kolejności zdarzeń. Przy każdej obserwacji podano, czego nie ma w kadrze.

Karty Matka ogników i Ancano. Ancano zostaje zagrany w lewym szeregu. Dwie karty Matka ogników kolejno tworzą jego kopie w prawym szeregu; druga kopia pojawia się w 00:22,9. Prośba o wskazanie celu “Zadaj 5 pkt obrażeń.” od oryginału pojawia się w 00:23,0, gdy obie kopie są już na miejscu. Następnie trzy zdolności Przywołanie zadają po 5: oryginał, pierwsza kopia, druga kopia. Nie widać: dlaczego wyzwoliły się tylko dwie z pięciu kart Matka ogników i co by się stało, gdyby dla pozostałych były wolne miejsca. Zob. 605.6 i B-942.

Karta Palce góry. Trzy błyskawice lecą osobno. Stworzenie 1/1, które otrzymało pierwszą, zostaje usunięte z gry przed drugą, a szereg się przesuwa. Nie widać: okien wyboru celu (kartę zagrał przeciwnik) ani wyzwoleń innych kart między porcjami obrażeń. Zob. 603.5b. Nagranie z 2024 z trzema błyskawicami pokazuje Ostatnie tchnienie stworzenia zabitego przez drugą błyskawicę dopiero po trzeciej (E112).

Dwie kopie karty Nocna Matka. Obie zagrano przed pierwszą śmiercią wrogich stworzeń i liczą te same śmierci. Po trzeciej grupie ośmiu Rekrutów lewe wsparcie, zagrane jako pierwsze, wykonuje cały swój efekt: 20 obrażeń, 20 leczenia, dobranie ośmiu kart do pełnej ręki. Dopiero potem prawe zadaje 20 i leczy 20; dobrania nie ma: ręka jest pełna. Nie widać: przy której śmierci licznik osiągnął 20. Zob. 604.1a, 604.1b i B-940.

Karta Bitwa o Chalman. W dwóch nagraniach szeregi wypełniają się w tej samej kolejności: lewy przeciwnika, prawy przeciwnika, własny lewy gracza, własny prawy gracza, potem Ochrona. W nagraniu z 31.01.2023 wypełnianie lewego i prawego szeregu jednego gracza nakłada się o 0,1 s, a między graczami jest pauza. W krótkim nagraniu z 23.04.2023 (H62) pauzy występują między wszystkimi etapami. To kolejność animacji. W klatkach tych nagrań nie widać żadnej karty, której wynik zależałby od tej kolejności, więc reguły 604.3 nie zmieniono.

Jednoczesna śmierć. W nagraniu z 31.01.2023, po zdolności Przywołanie karty Smok ognia (“Summon: Deal 1 damage to all other creatures.”; Likwidacja przyznana przez zewnętrzny efekt), osiem stworzeń stoi ze zdrowiem 0 przez około 25 sekund. Potem one i siedem kolejnych stworzeń z niezerowym zdrowiem zostają zniszczone w jednej klatce. W tym czasie dwa identyczne wsparcia gracza błyskają po 15 razy. Zgładzenie karty Smok ognia daje swoje premie +1/+1 po jednej. Nie widać: tekstów wsparć ani przyczyny śmierci stworzeń, którym po 1 obrażeniu zostało zdrowie. Zob. 800.2a i B-939. W tym samym krótkim nagraniu z 23.04.2023 osiem Rekrutów z karty Pobrzmiewające uderzenie również ginie w jednej klatce.

Koniec gry. Klient pokazuje zdrowie przegranego jako ujemne: “-25” po trafieniu za 51 przy 26, “-4”, “-10”, “-2”. Przy takim trafieniu nie dobiera się kart za przekroczone progi run; gra kończy się od razu. Nie widać: przypadku, w którym takie trafienie dostaje gracz, który dobrałby kartę z Proroctwem za przekroczoną runę.

**Obserwacja klatka po klatce · z podanymi ograniczeniami**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H61 · Chalman Keep](../en/TESL_Solo_2023.html) · [H64 · end of the game 12.04.2023](../en/TESL_Solo_2023.html) · [E112 · YouTube](https://www.youtube.com/watch?v=CPUfEdeTh0Q&t=1265s)

### 629 · Słownik klienta według stanu z 23.04.2023

W nagraniu transmisji z 23.04.2023 przewijana jest sekcja Glosariusz → Warunki gry. To tekst samego klienta, na poziomie “tekst karty i klienta”. Nie pokazuje działania i nie opisuje kolejności zdarzeń.

Sformułowania są zgodne z regułami 700.2, 704, 706.1, 706.3, 801.1, 801.3, 804.2 i 806.1. Trzy hasła dodają doprecyzowania. Limit kart w ręce wymienia wyjątek od limitu: niezagraną kartę z Proroctwem (700.3a). Likwidacja dotyczy obrażeń “through combat or other abilities”, czyli nie tylko w walce (800.2). Poszukiwanie skarbów sprawdza karty dobrane w twojej własnej turze, niekoniecznie w tej samej turze, a efekt następuje raz (806.1, 806.2).

Słownik nie wnosi nic do pytań otwartych. Hasło Znak (“The first time a creature with a Ward takes damage, that damage is prevented and the Ward is destroyed.”) nie mówi, kiedy rozstrzyga się reakcja na zniszczenie Znaku (B-928). Nie ma haseł o wymogu, by źródło zdolności After było w grze (B-929). Tekst karty Udręczony alit w kolekcji tego samego dnia brzmi “Summon: Deal 2 damage to each player.”; nie wskazuje reguły dla jednoczesnej porażki (B-911, B-935).

Obie transmisje z 2023 roku nie zawierają partii. Nagranie z 13.03.2023 (69 minut) nie dotyczy gry: przejrzano je na arkuszach miniatur w odstępach co 10 sekund i nie ma dla niego wiersza w rejestrze. Transmisja z 23.04.2023 (3,2 godziny) to menu, kolekcja i słownik do 60:42, a potem czarny ekran z nakładkami.

**Tekst klienta**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit)

### 630 · V25 po ponownym sprawdzeniu: co rzeczywiście jest w klipie

Klip V25 przejrzano ponownie klatka po klatce. Wniosek dla 603.4a pozostaje w mocy: Przywołanie karty Słońce w Cieniu wybiera cel i wykonuje przeszukanie, gdy sama karta jest już w ręce. Strzałka i łańcuchy wychodzą z karty w ręce. Chwili powrotu nie ma w kadrze; odtworzono ją z dziennika i z dwóch premii Wskazówki Pogranicznika na karcie Przewodnik Renegatów.

Doprecyzowania wcześniejszego opisu. Dziennik w 00:26 pokazuje wcześniejsze zwykłe zagranie karty Słońce w Cieniu: wtedy nałożyła Spętanie na kartę Therana i dobrała kartę Powstanie Ulfrika. Podczas bieżącego łańcucha dziennik się nie zmienia, a w 01:13,5 zostaje w całości przepisany. Wniosek: łańcuch zapisuje się w dzienniku, gdy się kończy, więc nie jest sprzeczny z parą “Przewodnik Renegatów i Czarnoksięska negacja”.

Therana wyzwala się dwukrotnie. Za pierwszym razem trzy kopie karty Powstanie Ulfrika (0) trafiają do talii w 00:39,2–00:40,3, po efekcie oryginału i przed prośbą o Zdradę. Za drugim razem jest to 01:13,5–01:14,8, po efekcie kopii ze Zdrady i wszystkich jej Przywołaniach, łącznie z anulowanym. Pomiędzy nimi: poświęcenie karty Zdeterminowany dostawca, jego Ostatnie tchnienie (maksymalny poziom magii 44, potem 50), efekt kopii. Rozmiaru talii po przetasowaniach nie widać w kadrze, więc pomiaru z B-927 nie wykonano.

W kopii ze Zdrady karta Słońce w Cieniu nie ma wyzwolenia: jest w ręce. Stworzenie 8/8 we własnym Przywołaniu wybiera ją w ręce i pokazuje trzy kopie (5, 7/9), które trafiają do talii. Prośbę “Cofnij przywołanie stworzenia.” od karty Przewodnik Renegatów anulowano przyciskiem Anuluj. W 01:15–01:17 kartę Słońce w Cieniu przeciągnięto nad planszą i zwrócono do ręki; nie została zagrana.

**Obserwacja klatka po klatce**　[V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 631 · Ręka, poświęcenie, runy i pierścień w nagraniach z 2023 roku

Limit kart w ręce. Przy dziesięciu kartach w ręce karta, którą efekt dobiera z talii, zostaje spalona z komunikatem “Masz za dużo kart w ręku” (V25). Karta dobrana przez przeciwnika na początku tury zostaje spalona z komunikatem “Przeciwnik ma komplet kart w ręku.”; rozmiaru ręki przeciwnika w tej chwili nie widać. W tych samych nagraniach dymki podpowiedzi pokazują rękę liczącą do 45 kart i rękę przeciwnika liczącą 100 kart. Ręka rosła po wyzwoleniach karty Mecinar, której Przywołanie wkłada utworzoną kartę do ręki; talia się przy tym nie zmieniała. Wniosek: limit dotyczy dobierania karty z talii, a nie każdego pojawienia się karty w ręce. W nagraniu z 13.11.2023 cztery odczyty ręki przeciwnika, 84, 92, 97 i 100, zgadzają się z liczbą cykli przeciwnika między nimi, po jednej karcie na cykl (A-632). Słownik wymienia tylko jeden wyjątek — Proroctwo.

Poświęcenie przy pełnym szeregu. Okno poświęcenia pojawia się, gdy stworzenie zagrywane jest do pełnego szeregu. Przed wyborem ma tylko przycisk Anuluj; przycisk potwierdzenia pojawia się po wyborze. Anulowanie zwraca kartę do ręki i nie wydaje się magii. Po poświęceniu nowe stworzenie stoi na ostatnim, czwartym miejscu, a pozostałe są przesunięte (nagrania z 12.04.2023 i 07.11.2023). Przy dwóch pełnych szeregach najpierw wybiera się poświęcenie, potem cel Przywołania.

Piąte wsparcie. Przy czterech wsparciach zagranie piątego otwiera to samo okno poświęcenia. Nowe wsparcie zajęło miejsce poświęconego.

Anulowanie Pochłonięcia. Przywołanie karty Pani Śmierci Dro-m'Athra otworzyło okno wyboru ze stosu kart odrzuconych. Po anulowaniu stworzenie pozostało w grze jako 3/2, magia została wydana, a zdrowie gracza się nie zmieniło. Późniejsza kontrola innego nagrania pokazuje Cancel w oknie Pochłonięcia stworzenia z mechaniką Weteran, gdzie wygląda na to, że zostaje użyte (E113).

Kradzież i cudzy stos. Nagranie z lipca 2021 pokazuje, że karta przeniesiona przez mechanikę Kradzież ze stosu kart odrzuconych przeciwnika traci swoje “+2/+2” (4/5 do 2/3), oraz że karta Pani Śmierci Dro-m'Athra reaguje na stworzenie, które Mannimarco wyjął ze stosu nienależącego do gracza, choć jej tekst mówi “your discard pile” (E115).

Runy. Zdrowie gracza spadło 20 → 14; gracz dobrał kartę, uleczył się do 20 i znów spadł 20 → 14: za drugim razem nie ma karty. Jest to zgodne z 702.2. Pierścień Namiry po uleczeniu o 42 zadaje obrażenia porcjami po 1 i zatrzymuje się, gdy zdrowie przeciwnika osiąga 0, na 27. porcji. Seria trafień nie przerywa się na progach run. W przejrzanych klatkach nie zagrano z runy żadnej karty z Proroctwem, więc nagrania nie dodają nic do 703. Zob. B-941. Nagrania z 2019 i 2024 pokazują taką samą serię po karcie Journey to Sovngarde: leczenie za każdym razem jako jedna liczba, potem obrażenia porcjami po 1 bez Proroctwa (E103, E102).

Pierścień magii. Drugi gracz ma trzy użycia. Po użyciu klient pokazuje “5/4”: aktualny zasób magii przekracza maksymalny poziom, a ten się nie zmienia. Samej aktywacji nie ma w kadrze.

Ponowne dobieranie kart. Pierwszy gracz ma trzy karty. Znacznik można postawić i zdjąć. Wszystkie oznaczone karty zostają zastąpione w jednym przebiegu. Jedna z kart zastępczych miała tę samą nazwę co odłożona; czy to ta sama kopia, nie widać.

**Obserwacja klatka po klatce · z podanymi ograniczeniami**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [H65 · hand](../en/TESL_Solo_2023.html) · [H64 · sacrifice and runes](../en/TESL_Solo_2023.html) · [H63 · Consume and Ring of Namira](../en/TESL_Solo_2023.html) · [H66 · ring and mulligan](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E115 · YouTube](https://www.youtube.com/watch?v=gWcpflipHCk&t=204s) · [E103 · YouTube](https://www.youtube.com/watch?v=lSZlt42qsnQ&t=215s) · [E102 · YouTube](https://www.youtube.com/watch?v=dSl1Ud-KD34&t=3790s) · [E113 · YouTube](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

### 632 · D11 i S10 w nagraniach oraz nagrania z 2023 roku obejrzane do końca

Dwa nagrania łamigłówki D11 i jedno S10 przejrzano klatka po klatce w przeglądarce, bez pobierania. Wszystkie trzy to oryginalny klient; numeru kompilacji nie widać w żadnym z nich, a datą jest data publikacji. Dwa nagrania Solo_mag z 2023 roku, które wcześniej obejrzano tylko częściowo, obejrzano do końca.

D11, zwrócona karta Kostkoprzecinacz. W nagraniu opublikowanym 06.04.2018 kartę Powstanie Ulfrika zagrano, gdy w grze były dwie karty Kostkoprzecinacz. Pierwsza prośba karty Przewodnik Renegatów zwraca do ręki jedną kartę Kostkoprzecinacz, druga zwraca kartę Słońce w Cieniu. Następnie przychodzą prośby zwróconej karty Słońce w Cieniu: strzałka wychodzi z jej karty pokazanej poza szeregami, po czym następują przeszukania talii. Zdrowie przeciwnika przez wszystkie prośby pozostaje 11. Po ostatnim przeszukaniu są dwa trafienia za 1: pierwsze bez błysku na żadnym stworzeniu w grze, drugie po błysku na pozostałej karcie Kostkoprzecinacz. Magia nie zmienia się między kartą Powstanie Ulfrika a trafieniami, więc nie zagrano żadnej karty. Wniosek: Przywołanie karty Kostkoprzecinacz, która opuściła grę, zostało wykonane, a obie karty Kostkoprzecinacz zadały obrażenia po wszystkich prośbach, nie przed Przywołaniem karty Przewodnik Renegatów. To klient sprzed 2.0. W kliencie 2.0 jest inaczej. Zob. B-936.

D11, kolejność. W nagraniu opublikowanym 05.06.2018 prośby karty Przewodnik Renegatów zwracają obie kopie karty Słońce w Cieniu, a obie karty Kostkoprzecinacz pozostają w grze. Kolejność jest ta sama: dwie prośby karty Przewodnik Renegatów, prośby i przeszukania dwóch zwróconych kart Słońce w Cieniu, a dopiero potem dwie karty Kostkoprzecinacz, każda z błyskiem na karcie i trafieniem za 1. Obrażenia od kart Kostkoprzecinacz przychodzą około 4 s po ostatnim przeszukaniu, gdy przycisk końca tury już świeci, a gracz celuje następnym działaniem. Kolejność nie wynika z pozycji w szeregu: karta Słońce w Cieniu w lewym szeregu stała przed kartami Przewodnik Renegatów, a karty Kostkoprzecinacz stały przed kartą Słońce w Cieniu w prawym szeregu. Co ustala kolejność, nie widać. W obu nagraniach zdrowie przeciwnika na początku wynosi 14, a kilka sekund później 13; w czerwcowym nagraniu przed tym nie zagrano żadnej karty. Wiki podaje 13.

S10. W nagraniu opublikowanym 15.04.2022 kartę Szukający guza zagrano, gdy w drugim szeregu stoi stworzenie 2/4. Etykieta “Ochrona” pojawia się na karcie Szukający guza w 00:34,0, a prośba “Stocz bitwę ze stworzeniem.” w 00:36,0. W Bitwie z kartą Wartownik z fortecy 5/4 jej moc pokazana jest jako 4, otrzymuje ona 5 obrażeń i stoi jako 4/1. Nagranie zgadza się z 605.2b, o ile stworzenie 2/4 to Cesarska rzemieślniczka. Tekstu stworzenia 2/4 nie odczytano; to, że jest to Cesarska rzemieślniczka, wzięto z opisu łamigłówki. Karty Oddany sojusznik w filmie nie ma, więc B-937 pozostaje otwarte.

Ręka licząca 100 kart. W nagraniu z 13.11.2023 dymek z ręką przeciwnika otwierano między cyklami przeciwnika (powtarzający się efekt trwający około 9 s z fioletowym portalem przy ręce przeciwnika) i pokazywał on 84, 92, 97 i 100. Między odczytami przy ręce przeciwnika jest osiem, pięć i trzy fioletowe portale. Jeden portal dodaje jedną kartę. Liczby na krańcach przedziałów są dokładne z tolerancją jednego. Po 100 cykle ustają; czy 100 to limit, nie widać.

Nagranie z 12.04.2023. Dymek podpowiedzi w 10:03 należy do przedmiotu “Mapa skarbu” (na ekranie: «Карта сокровищ») przyczepionego do stworzenia. Jego tekst wspomina Poszukiwanie skarbów, ale w grze nie ma żadnego stworzenia z Poszukiwaniem skarbów, a każde z dwóch zagrań przedmiotu dobiera jedną kartę. Nagranie nie mówi nic o samym Poszukiwaniu skarbów. Jedyne znalezione Ostatnie tchnienie jest na karcie Kurierka z Varanis (na ekranie: «Посланница Вараниса»): ginie ona trzy razy w walce i za każdym razem karta zostaje dobrana po liczbach obrażeń i po rozpoczęciu wybuchu, także wtedy, gdy w tym samym wybuchu ginie stworzenie przeciwnika. Nie widać żadnej karty ze Zgładzeniem, więc z tego nagrania nie można ustalić kolejności Ostatniego tchnienia i Zgładzenia.

**Obserwacja klatka po klatce · z podanymi ograniczeniami**　[H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [H70 · hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023](../en/TESL_Solo_2023.html)

## Dodatek B · Pytania otwarte i weryfikacja hipotez

Dodatek informacyjny. Numery zachowano dla porównania z poprzednimi wydaniami. Obserwacje, wyjaśnienia, obliczenia i propozycje weryfikacji same w sobie nie są regułami.

### 610 · Co oznacza korzystna kolejność

Twórcy podali wytyczną: najpierw magia, potem nowe obiekty, przemieszczenia, zmiany statystyk, a zniszczenie i rabunek na końcu. W kodzie klienta jest drabina tego samego rodzaju (CC08): każda wyzwalana zdolność ma w niej swoje miejsce, choć kod korzystający z drabiny został wycięty. Miejsce konkretnej karty jest zapisane w danych kart, których nie odczytano, więc wytyczna nie przewiduje każdej pary.

> Potrzebne: Dane kart oryginalnego klienta albo nagranie danej pary.

**Obserwacja**　[DC11 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1487821700182704288) · [DC12 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1483556755333185646) · [DC24 · Discord](https://discord.com/channels/186207370303504384/1432535406171390014/1515855149610963074) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [E94 · YouTube](https://www.youtube.com/watch?v=zSsh4EHUL44&t=365s) · [E93 · YouTube](https://www.youtube.com/watch?v=76NwYUl24ag&t=826s) · [CC08](TESL_client_code.txt)

### 611 · Kantor Akatosha przy tasowaniu i zastąpieniu

Karta Nowa epoka o koszcie 11 wtasowuje wszystkie stworzenia do talii gracza. Prowadzący TES MEISTERS relacjonuje, że Kantor Akatosha odchodzi przed swoim efektem i karta Strażniczkę Ayleid się nie pojawia. Niezależnie od tego wpis na Reddit opisuje brak stworzenia o koszcie trzy po karcie Mroczne odrodzenie użytej na samej karcie Kantor Akatosha. Kopia pojawiła się w trakcie akcji. Obecność karty o tej samej nazwie na końcu nie wystarcza do pewnej prognozy. Żadne z tych doniesień nie ustala dokładnej chwili, w której rejestrowana jest reakcja. Zob. B-912.

**Obserwacja**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 612 · Zdrada i dostępność samej akcji

Według relacji gracza, jeśli między pierwszym zagraniem a powtórzeniem akcja zostanie zabrana ze stosu kart odrzuconych, propozycja poświęcenia może pozostać, choć powtórzenie nie nastąpi. W przypadku karty Therana trzeba osobno sprawdzić, czy kopie z pierwszego zagrania zostały dodane i czy doszło do drugiego zagrania. Bez tego brak nowych kopii po poświęceniu można wyjaśnić na kilka sposobów. X08 zawiera pełne rozwiązanie, ale nie ustalono, że V13 i X08 pokazują jedną i tę samą turę. Analizę kroków i alternatywnej gałęzi zawierają B-925–B-927.

**Otwarte**　[X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 615 · Gdy źródło opuściło grę

Aktualizacja 2.3 pozwala, by Przywołanie z wyborem celu rozstrzygnęło się po odejściu swojego źródła. W tej samej aktualizacji karta Uczennica Namiry przestała dawać dobranie, gdy ginie razem z innymi stworzeniami. Brak dobrania nie dowodzi, że gotowy efekt został anulowany. Gracz z 2016 mówi, że już wtedy w takim przypadku niczego nie dobrał (E405).

> Potrzebne: Nic dla późnego klienta: od 2.11 karta Uczennica Namiry pozwala dobrać na koniec każdej tury. Dla starych nagrań sprawdź tekst karty.

**Aktualizacja**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z14 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z15 · 2.11 announcement](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E405 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/213381918882791425)

### 617 · Czego dowodzi animacja z innej strefy

W 2.7 naprawiono łańcuchy karty Lodowa jatka wychodzące z portretu gracza po śmierci źródła. Przed poprawką w 2.13 powrót karty Powstanie Ulfrika ze stosu kart odrzuconych za sprawą karty Ayrenn mógł wyglądać jak dobranie z talii. Sprawdzaj więc zmianę stanu celu i nowy dostępny wybór. Na podstawie punktu początkowego animacji nie można ustalić, gdzie i kiedy gra zarejestrowała zdolność.

**Wniosek**　[Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Z08 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 618 · Dwie zdolności roszczą sobie prawo do tego samego stworzenia

Trzy doniesienia opisują różne pary zdolności. W przypadku kart Umaril i Zumog Phoom oczekiwane 1/1 się nie pojawiło. Gdy Umaril zginął od karty Władca szponów nocy, stworzenie wróciło ze statusem Uciszenie na poprzednią stronę, w drugim szeregu. Gdy oznaczony Mag Histów z Ciernia zginął od karty Władca szponów nocy, autor otrzymał pojedyncze 1/1. Wszystkie trzy wyniki są zgodne z tym, że pierwszy udany powrót czyni kartę niedostępną dla drugiego. Nie wystarczają do ogólnej skali priorytetów. Dla karty Umaril zdarzeniem jest opuszczenie gry, dla karty Zumog Phoom — śmierć, dla karty Władca szponów nocy — Zgładzenie.

**Wniosek**　[K05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/drzfys/) · [K06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K13 · Catalogue](https://tesl-decks.com/en/cards/zumog-phoom-vZ) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx)

### 619 · Jak odróżnić anulowanie od braku celu

Zapisz osobno źródło, obiekt objęty efektem i wynik. Przy powtórnym przywołaniu sprawdź, czy sama karta nadal była w wymaganej strefie. Jeśli zabrał ją już inny efekt, brak drugiego stworzenia jest zgodny nawet z tym, że rozpoczęły się obie zdolności. W A-817 po odejściu źródła pozostały dostępny cel i wybór akcji. W A-416 nowo przywołane stworzenie trafiły obrażenia masowe. W przypadku karty Odstępczy uczony mag w oryginale potrzebna jest klatka z żywym celem w chwili usunięcia źródła (B-910).

**Wniosek**　[K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 811 · Co wynika z 999/999 na karcie Cienisty?

Rozstrzygnięte dla późnego klienta. Kod klienta przycina moc, maksymalne zdrowie i koszt karty do 999, a zdrowie stworzenia lub gracza również nie może przekroczyć 999; jest to granica przechowywanej wartości, nie wyświetlania (CC07, wersje 2.5.2 i 2.17.0). Klatka z kartą Cienisty o koszcie 999 i 999/999 (P05), zrzut ekranu z 999/999 (E196) oraz słowa wieloletniego gracza (E88) są ze sobą zgodne. Zdrowie gracza nie ma w kodzie dolnej granicy. W grudniu 2018, przed 2.5.2, gracz zgłosił moc powyżej miliarda (H88); nagrania nie ma, więc nie wiadomo, kiedy pojawiła się ta granica.

> Potrzebne: Nic dla późnego klienta. Dla klienta sprzed 2.0: artykuł wsparcia technicznego firmy Bethesda mówi, że liczby nie były ograniczone (N10), a zrzut ekranu z kwietnia 2018 pokazuje 999 (E139).

**Rozstrzygnięte**　[P05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [P06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12vev9w/999999_shadowmere/) · [P01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12mb7hs/brand_new_otk_shadowmere/) · [V38 · YouTube](https://www.youtube.com/watch?v=PSe16z-5q74&t=30s) · [V39 · YouTube](https://www.youtube.com/watch?v=0TBHAIveT7U&t=148s) · [E196 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E139 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/431530740002586627) · [CC07](TESL_client_code.txt) · [N10](https://web.archive.org/web/20200921181720id_/https://help.bethesda.net/app/answers/detail/a_id/35442/~/why-do-i-have-an-issue-in-the-elder-scrolls%3A-legends-where-triple-digits-are)

### 815 · Obrona Brumy i koszt dla karty Kantor Akatosha

Gdy wzmocnienie z samej akcji zmienia jej koszt, nie wiadomo, czy karta Kantor Akatosha szuka według kosztu sprzed zmiany, czy po niej. Jeden gracz, mający w talii stworzenie o koszcie dwa, dostał kartę Słodka bułka więcej niż raz; nie zgadza się to z 603.3a dla takiej akcji. Zrzutu ekranu nie ma.

> Potrzebne: Nagranie ze znanymi stworzeniami o koszcie 0 i 2 w talii, wolnym miejscem i kosztem widocznym w chwili zagrania.

**Otwarte**　[A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y16 · Catalogue](https://tesl-decks.com/en/cards/defense-of-bruma-yj) · [Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [H90 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bdhfdf/)

### 901 · Huskarl Ulfrika i Proroctwo

Nie wiadomo, czy w starym kliencie karta Huskarl Ulfrika dobierała przed odpowiedzią przez Proroctwo. Prośba z grudnia 2017 sugeruje, że ten gracz widział najpierw dobranie (H91). Jest to poszlaka pośrednia.

> Potrzebne: Archiwalne nagranie, na którym widać rękę atakującego, kartę Huskarl Ulfrika, jedną zniszczoną runę i prawdziwą odpowiedź przez Proroctwo.

**Otwarte**　[V10 · YouTube](https://www.youtube.com/watch?v=51P1XFwXCb8&t=1380s) · [D05 · various](https://legends-decks.com/archives/29038) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H91 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/7jdmgj/)

### 902 · Weteran i Proroctwo

Referencyjna wiki wymaga, by stworzenie przetrwało. Gracze opisują przerwanie mechaniki Weteran przez Proroctwo (X05, A-411). Pokazuje to, że stworzenie musi przetrwać reakcję, ale nie to, kiedy wyzwala się zdolność.

> Potrzebne: Klatka, w której efekt przetrwania zmieniłby wynik reakcji, na przykład przez podniesienie zdrowia powyżej obrażeń.

**Otwarte**　[U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 903 · Stare akcje

Przed 2.11 karta Lillandryjska wiedźma zadawała 2 obrażenia za akcję, później 1. Przy datowaniu większą wagę mają widoczne statystyki, tekst i numer klienta. W V07 nie ustalono źródła obrażeń, które zniszczyły runę. W A09 powtórzone Oblężenie pozostaje niejasne.

**Otwarte**　[A08 · 2.11](https://legends-decks.com/archives/29695) · [V07 · YouTube](https://www.youtube.com/watch?v=n0znEUAVKQI&t=263s) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 904 · Strefy i stany graniczne

Rozstrzygnięte: zrabowane stworzenie zwracane do ręki trafia do ręki swojego aktualnego kontrolera. Kod klienta wysyła je tam (CC10), artykuł z bety mówi to samo o ręce i stosie kart odrzuconych (N13), a gracze z 2017 i 2019 roku się z tym zgadzają (E63). Słownik klienta mówi “its owner’s hand” (N19); w kodzie właścicielem jest aktualny kontroler. To teraz reguła 404.1a. O pustej talii zob. A-507 i A-511, o śmiertelnych obrażeniach obu graczy zob. B-911.

> Potrzebne: w tej sprawie nic. Kolejność kilku reakcji na jedno trafienie należy do B-941.

**Rozstrzygnięte**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [CC10](TESL_client_code.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/)

### 905 · Co obaliłoby konkretne rozstrzygnięcie?

Dla A-806 wystarczyłoby nagranie oryginalnej wersji po 2.10, na którym udane Uciszenie za tę samą runę nadal pozostawia własne dodatkowe obrażenia karty Nieustępliwa zbójczyni. Dla A-802 liczy się klatka przed wymianą i po niej, bez innych premii. W obu przypadkach zachowaj link, czas, oznaki wersji i alternatywy. Kolejność błysków bez zmiany stanu gry to słabszy dowód.

**Uwaga o metodzie**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 906 · Jak liczyć utracone zdrowie?

Rozstrzygnięte dla późnego klienta. Gdy premia do maksymalnego zdrowia przepada, aktualne zdrowie jest tylko obcinane do nowego maksimum; jeśli już jest niższe, nie zmienia się. Kod klienta robi tak przy Uciszeniu i przy każdej innej utracie premii (CC06, wersje 2.5.2 i 2.17.0). Przykłady graczy z 2017, 2019 i 2024 roku dają te same wyniki (E64, E170, E249). Jest to reguła 704.5c. Klątwa obniża maksimum, więc obowiązuje to samo ograniczenie.

> Potrzebne: nic. Nagranie z wszystkimi wartościami przed i po nadal byłoby jednak mile widziane.

**Rozstrzygnięte**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [F01 · Article](https://legends-decks.com/archives/1310) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [E249 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E170 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [CC06](TESL_client_code.txt)

### 907 · Który moment obserwujemy w starej pętli?

W dyskusjach o jednym klipie z 2 maja 2019 roku gracze opisywali, że Łaska Liściozdroju jest znów dostępna na stosie kart odrzuconych już w chwili leczenia od karty Ayrenn. To wystarcza do wyjaśnienia cyklu. Na podstawie tych uwag nie można ustalić wewnętrznej chwili, w której rejestrowane jest When, ani możliwości zagrania konkretnego Proroctwa. 12 października 2026 roku Solo_mag opublikował film o pętli w Reborn i wskazał Beta 1.2.1. W listopadzie odniósł się do tego wpisu i do zmiany w oryginale. Archiwum zawiera link do YouTube, ale nagrania nie zweryfikowano. 1 grudnia link pojawił się na Discord. 6 grudnia w Reborn ogłoszono zmianę dobierania przy pełnej ręce (DC13, DC23). Dla dowodu wideo potrzebne są widoczna ręka, stos kart odrzuconych i faktyczne Proroctwo na jednym odcinku nagrania.

**Otwarte**　[L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk1f2x/) · [L08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1x49ded/bug_otk_leafwater_blessing/) · [L09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1y69nlo/game_exploit_with_fix_suggestion_leafwater/) · [L05 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-1)

### 908 · Co dokładnie jest ograniczone?

Rozstrzygnięte dla późnego klienta. Moc, zdrowie i koszt karty zatrzymują się na 999 (zob. B-811). Magia gracza nie ma w kodzie górnej granicy poza rozmiarem liczby, 32-bitowej liczby całkowitej ze znakiem (CC07); klatka z 10,199,292 magii jest z tym zgodna (P02). Podpis o 103 miliardach nie mieści się w takiej liczbie i klatka go nie potwierdza. Inne wartości karty, takie jak Mobilizacja karty Kapitan z Balmory (P10), nie są obcinane na 999.

> Potrzebne: Użycia karty Warsztat Yagruma (P08) nie zostały sprawdzone w kodzie. To, co dzieje się przy przepełnieniu liczby, opisał tylko gracz w 2018 roku (H88).

**Rozstrzygnięte**　[P02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12nm8zy/maximum_magika_maximum_power/) · [P08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17po5rh/workshops_cringe_but/) · [P10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1eb2fav/new_otk_clan_stupid_record/) · [H88 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/a5n6n9/) · [CC07](TESL_client_code.txt)

### 909 · Reborn · test Solo_mag z kartami Odstępczy uczony mag i Wygnanie

23 grudnia 2026 roku Solo_mag potwierdził, że sam nagrał DC19 w Reborn. Ten epizod jest wyłączony z dowodów dotyczących oryginału. Błyskawica zmienia statystyki celu z 3/5 na 3/1. Zdrowie przeciwnika spada z 26 do 22. Wygnanie zostaje zagrane przez Proroctwo. W 13. sekundzie Odstępczy uczony mag jest już w ręce, a cel nadal w grze. Do 15. sekundy cel zniknął, a przeciwnik ma 18. Dwa razy po 4 jest zgodne z kartą Szukający guza, która przekierowuje otrzymywane obrażenia na swojego kontrolera. Wynik dotyczy tylko pokazanej kompilacji Reborn. Jej numer jest nieznany. Nie da się ustalić, kiedy serwer obliczył drugie obrażenia. Zniszczenie za pomocą karty Javelin z DC07 pozostaje osobnym pytaniem.

**Tylko Reborn**　[DC19 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455611165399846954) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC20 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1476310733179588679) · [DC21 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1487865895358566550)

### 910 · Jaki materiał rozstrzygnąłby spór o kartę Odstępczy uczony mag?

Szukaj datowanego nagrania oryginału, na którym Błyskawica trafia w kartę Szukający guza 3/5 przy 26 zdrowia, z nienaruszoną runą na 25 i żywym celem po pierwszej porcji obrażeń. Wariant z kartą Wygnanie sprawdza powrót, z kartą Javelin — śmierć, z Uciszeniem — utratę tekstu. Przy celu 3/1 i jego kontrolerze na 22 zachowanie drugich obrażeń oznacza śmierć karty Szukający guza i 18 zdrowia; anulowanie pozostawia 3/1 i 22. Wyklucz Znak, zapobieganie i inne źródła obrażeń. Gdy oba modele dopuszczają ten sam wynik, partia nie ustala, jak zbudowana jest kolejka.

**Otwarte**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC22 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456345004229263552) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479)

### 911 · Obaj gracze otrzymują śmiertelne obrażenia

Obaj gracze mają 0 lub mniej od jednego efektu. Dla klienta 2.10–2.11 rozstrzygają to dwa nagrane testy: przegrywa niższe końcowe zdrowie, a przy równym zdrowiu wygrał ten, kto wywołał to w swojej turze (104.6a). Relacje graczy od 2016 roku w większości są z tym zgodne (E376, E278, E188). Otwarte są trzy kwestie. Po pierwsze, równe zdrowie w turze przeciwnika gracza inicjującego: według jednej relacji wygrał gracz, którego była tura (E189). Po drugie, klient sprzed 2.0: relacje są ze sobą sprzeczne (H84, E12, E13, E65, E372). Po trzecie, remis: klient ma na niego tekst (E33), a jego kod ma zakończenie gry bez zwycięzcy, lecz części, która by je wywoływała, w kliencie nie ma (CC05). B-935 połączono z tym wpisem.

> Potrzebne: nagranie późnego klienta, na którym Udręczony alit lub Płaszcz płomieni działa w turze przeciwnika przy równym zdrowiu; dowolne nagranie sprzed 2.0, w którym inicjujący ma mniej zdrowia; dowolne nagranie ekranu “REMIS”.

**Otwarte**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [X09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [X10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/qwuame/) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [H85 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/aev0tz/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E188 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/718511233501888632) · [E189 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1138445605656604753) · [E312 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/330598359012474884) · [E313 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/366232425489104896) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176) · [E411 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/210579091789840406) · [CC05](TESL_client_code.txt)

### 912 · Czego dowodzi pusta plansza po karcie Nowa epoka?

Pusta plansza jest zgodna z brakiem przywołania i z przywołaniem przed tasowaniem. Aby je rozróżnić, potrzebne są historia przywołań, dostępne miejsce, faktyczny koszt 11 i potwierdzony cel o koszcie 11 w talii przed akcją. Jeśli jedyna karta Strażniczkę Ayleid jest w grze, wczesne przeszukanie jej nie znajdzie. Sprawdź też, czy pojawia się, choćby na chwilę, Słodka bułka (A-1004). Dla karty Umaril warunkiem jest samo opuszczenie gry. Jej powrót ze statusem Uciszenie podczas tej samej akcji sprawdza inne zdarzenie. Akcja dawana przez kartę Akademia w Zimowej Twierdzy przy 11. użyciu to osobne losowanie z innej puli.

**Uwaga o metodzie**　[V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/)

### 913 · Co sprawdzić w nagraniu z kartą Rabuś z Haafingar?

W dyskusji o filmie Justin Larson, około 28:00, twierdzi się, że przy 18 zdrowia atak przekroczył próg 15, otrzymany Przedświt zniszczył kartę Ożywiony templariusz, a leczenie przywróciło przeciwnikowi 18. Potem kolejne trafienie rzekomo ponownie aktywowało ten sam próg. Potrzebne są: liczba run, oba dobrania, ikona szeregu i źródło każdego przedmiotu. To stara Arena chaosu, a kompilacja jest nieznana. Link prowadzi do streszczenia.

**Otwarte**　[Y33 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ohe705/) · [Y32 · Original](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-july-monthly-card)

### 914 · Jaki wynik odróżniłby anulowany efekt od przerwanego łańcucha?

Przy 26 zdrowia trafienie za 1 pozostawia 25. Jeśli jedną z pięciu kopii karty Nieustępliwa zbójczyni usunęło Proroctwo, pięć dodatkowych punktów sprowadziłoby zdrowie do 20, a cztery pozostawiłyby 21. Przy 24 tuż po trafieniu, z runą na 25 już zniszczoną, oba wyniki niszczą następną runę. Aby sprawdzić to z nagrania, policz zdrowie przed następną odpowiedzią oraz wyklucz leczenie, inne obrażenia i zapobieganie. Do Uciszenia z runy po 2.10 stosuje się A-504. Javelin i Wygnanie wymagają własnych obserwacji.

**Wniosek**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y34 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/k7b1cw/) · [V14 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=512s) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/)

### 915 · Co przetrwało powrót karty Słońce w Cieniu?

Hipoteza “pozostała tylko animacja” nie wyjaśnia swobodnego wyboru akcji ani spalenia dokładnie wybranej karty. Ten wynik dają jednak zarówno zachowane osobne Przywołanie, jak i lista efektów zapisana w chwili zagrania karty Powstanie Ulfrika. Klip zaczyna się po powrocie. Uwaga wypowiedziana podczas partii potwierdza rekonstrukcję, ale nie zastępuje klatki z poleceniem Cofnij przywołanie. Dziennik w 00:26 pokazuje karty Therana i Powstanie Ulfrika, natomiast bieżącym celem jest Przewodnik Renegatów. Ponowne sprawdzenie w 0.19 wyjaśnia rozbieżność: dziennik pokazuje wcześniejsze zwykłe zagranie karty Słońce w Cieniu. Podczas bieżącego łańcucha się nie zmienia, a w 01:13,5 zostaje w całości przepisany. To, że łańcuch zapisywany jest dopiero po zakończeniu, to wniosek. Zob. A-630. W 01:13 prośbę Cofnij przywołanie anulowano. Nie ma tu powtórnego testu. Aby sprawdzić kolejność, potrzebny jest wcześniejszy fragment tej partii. Dla sporu o When/After potrzebny jest inny epizod (B-910). Nie ustalono linku do konkretnego załącznika na Discord.

**Otwarte**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [Z04 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456316172764057771) · [Z05 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467122602660331574) · [Z06 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467131414138061044) · [Z18 · October 2020 reward](https://bethesda.net/en-US/news/the-elder-scrolls-legends-october-2020-monthly-reward-card) · [Z19 · OBS release date](https://obsproject.com/blog/obs-studio-27-released)

### 916 · Strażniczka szeptów i powrót ze statusem Uciszenie

Ustalone dla późnego klienta na podstawie nagrania (V26, opublikowanego 13.09.2022). Strażniczka szeptów jest w grze, a jej tekst “Other friendly creatures are immune to Silence” jest czytelny. Umaril zostaje zniszczony w prawym szeregu i wraca w lewym z pełnym tekstem, Ochroną i bez znaku Uciszenia. Po drugim zniszczeniu wraca w prawym szeregu, znów bez Uciszenia. Następnie sama Strażniczka zostaje uciszona. Za trzecim razem Umaril pojawia się z Ochroną, a po około 0,6 s zostaje na niego nałożone Uciszenie. Ochrona rozciąga się więc na powracającą kartę Umaril, a Uciszenie jest osobnym krokiem po wejściu do gry. Jest to reguła 704.5b.

Ograniczenia. 10 października 2019 roku gracz zgłosił coś przeciwnego (K04), bez nagrania; prowadzący TES MEISTERS opisał ochronę 1 grudnia 2019 roku (V35). Nie wiadomo, czy zachowanie zmieniło się między tymi datami, czy zgłoszenie opisuje inną pozycję. Aktualizacja 2.15 naprawia Przemienienie i nie wspomina o karcie Strażniczka szeptów. Sprawdzenie klatek tego epizodu pokazuje stworzenie 6/3 powracające do drugiego szeregu co najmniej cztery razy bez Uciszenia, a efekt przypominający Uciszenie dopiero po śmierci sąsiedniego stworzenia; nazwy kart podaje tylko podpis (E133).

**Obserwacja**　[K04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/) · [V26 · YouTube](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K14 · Catalogue](https://tesl-decks.com/en/cards/keeper-of-whispers-jl) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V35 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s) · [E133 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s)

### 917 · Czy Auridoński paladyn zyska Wyssanie przed Bitwą?

Uzyskanie Wyssania po Uciszeniu przeanalizowano w B-922. Aby ustalić chwilę leczenia w partii archiwalnej, szukaj pierwszej akcji tury bez wcześniejszego Wyssania. Zgniecenie słabeusza posyła kartę Auridoński paladyn 4/4 przeciwko stworzeniu 4/5 bez Znaku i innych efektów. Przeciwnikowi zostanie 4/1, a Auridoński paladyn zginie. Przy wczesnym Wyssaniu i normalnym leczeniu we własnej turze gracz zyska 4 zdrowia. Zerowe leczenie jest niejednoznaczne bez porównania z walką, którą Auridoński paladyn przeżywa, oraz ze śmiercią, gdy Wyssanie już było. Nawet +4 dowiedzie, że Wyssanie zyskano do chwili trafienia, a nie że zdolność wykonano po śmierci. Takiej klatki jeszcze nie ma.

**Otwarte**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/fyu3e7/) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action)

### 918 · Jak sprawdzić obrażenia karty Lillandryjska wiedźma, gdy ginie

Czy Lillandryjska wiedźma zadaje swoje obrażenia, gdy ginie od tej samej akcji? Relacje są sprzeczne: tak dla klienta z marca 2018 roku (H86); nie, gdy poświęca ją Mroczne odrodzenie, zarówno w starym kliencie (E318), jak i w grudniu 2018 roku (E17). Wszystko to słowa bez nagrania.

> Potrzebne: nagranie po 2.11: Zgniecenie słabeusza z pojedynczą kartą Lillandryjska wiedźma 5/4 przeciwko 4/6, bez innych efektów, z dala od runy. Lillandryjska wiedźma ginie; należy sprawdzić, czy przeciwnik traci 1 zdrowia.

**Otwarte**　[J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E318 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/369625372787998722)

### 919 · Jedna runa i dwa progi mocy

Rynek oszustów (When), Pływający Nocą (After) i Kat z Morthal (When a rune is destroyed) mogą zareagować na jedną darmową kartę. Obrażenia od karty Rynek oszustów następują przed efektem akcji (602.4c), ale Proroctwo za runę zaoferowano dopiero po tym efekcie (E29). Kolejność kart Pływający Nocą i Kat z Morthal względem Proroctwa nie jest ustalona.

> Potrzebne: nagranie: Pływający Nocą 2/2 i Kat z Morthal 2/4 u jednego gracza, darmowy Pomniejszy znak, przeciwnik na 26 z nienaruszoną runą na 25 i Ogar wychodzący z tej runy. To, na które z tych dwóch stworzeń nałoży on Spętanie, pokaże, która premia już tam była.

**Otwarte**　[J10 · Catalogue](https://tesl-decks.com/en/cards/morthal-executioner-kQ) · [J11 · Catalogue](https://tesl-decks.com/en/cards/nix-hound-lA) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [J16 · Before 1.64](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-lane-effects-and-prophecies) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg)

### 920 · Odstępczy uczony mag i dwie przyczyny brakujących obrażeń

Dlaczego Odstępczy uczony mag czasem nie powtarza obrażeń: cel mógł zginąć pierwszy albo sam Odstępczy uczony mag mógł opuścić grę. Zgłoszenie błędu z 2019 roku mówi, że nigdy nie powtarza on karty Ognista burza (H89), nie podając, kto przeżył. Zob. także B-910.

> Potrzebne: nagranie z jednym celem, takim jak Szukający guza (B-910), albo obrażenia masowe, przy których widać, że cel ze zdrowiem 4–6 stracił 3, zanim Odstępczy uczony mag odszedł. Uciszenie i powrót uwzględnij osobno.

**Otwarte**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [J15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cq1miw/) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [H89 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ajfd2j/)

### 921 · Jak czytać obrażenia w starych filmach

Kolejność kart Rynek oszustów i Lillandryjska wiedźma jest ustalona. Przed 2.11 pojedyncza Lillandryjska wiedźma zadawała 2 za akcję, a Rynek oszustów 1, więc oba trafienia różnią się wielkością. W nagraniu opublikowanym w kwietniu 2019 roku darmową kartę Klątwa zagrano, gdy przeciwnik miał 14 zdrowia: Rynek oszustów zostawia 13, potem stworzenie dostaje −1/−1, a następnie Lillandryjska wiedźma zostawia 11 (E27). W nagraniu opublikowanym w maju 2019 roku darmową kartę Debilitate zagrano, gdy przeciwnik miał 15: Rynek oszustów zostawia 14, stworzenia zostają osłabione i dwa giną, a następnie Lillandryjska wiedźma zostawia 12 (E28). Jest to reguła 602.4c. W nagraniu opublikowanym we wrześniu 2019 roku, po 2.11, dwie kopie karty Rynek oszustów podobnie trafiają przed kartą Debilitate; Lillandryjskiej wiedźmy tam w grze nie ma (E30).

Miejsce runy pozostaje otwarte. W E27 runa na 10 gaśnie zaraz po trafieniu od karty Rynek oszustów, zanim widać wynik karty Klątwa, a Lillandryjska wiedźma trafia później. W E29 dwie kopie karty Rynek oszustów obniżają zdrowie przeciwnika z 26 do 24 przy darmowej karcie Cruel Firebloom, runa na 25 świeci się, dopóki nie spadną obrażenia z akcji, i dopiero wtedy zaoferowano Proroctwo; przeciwnik zagrywa kartę Shrieking Harpy. Lillandryjskiej wiedźmy tam w grze nie ma. Potrzebne jest nagranie, na którym Rynek oszustów niszczy runę z Proroctwem, a Lillandryjska wiedźma jest w grze.

Miejsce runy można odczytać ze zdrowia. Przeciwnik ma 26 zdrowia i nienaruszoną runę na 25, Rynek oszustów i Lillandryjska wiedźma są w grze, zagrywana jest jedna darmowa akcja bez własnych obrażeń. Jeśli w oknie Proroctwa zdrowie wynosi 25, okno otworzyło się przed trafieniem od karty Lillandryjska wiedźma; jeśli 23, po nim. Po 2.11 Lillandryjska wiedźma zadaje 1, a druga liczba to 24. W V29 kolejność, w jakiej karty Rynek oszustów i Lillandryjska wiedźma są wymienione, zmienia się już we wstępie. W V27, V28 i V30 same słowa Ice Storm i Hexmage w jednym filmie nie dowodzą, że obie karty były razem w wymaganej chwili.

**Obserwacja**　[V27 · YouTube](https://www.youtube.com/watch?v=R1f7U2MAruE&t=120s) · [V28 · YouTube](https://www.youtube.com/watch?v=9D2AdO0jBfY&t=948s) · [V29 · YouTube](https://www.youtube.com/watch?v=MW1IdvT0RS8&t=33s) · [V30 · YouTube](https://www.youtube.com/watch?v=8hlkEloguF8&t=215s) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [J14 · Catalogue](https://tesl-decks.com/en/cards/lightning-bolt-jH) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 922 · Auridoński paladyn · co rozróżnia Uciszenie

Według świadectwa Solo w TES MEISTERS Auridoński paladyn zyskuje Wyssanie po Uciszeniu. Epizodu z tą klatką jeszcze nie zidentyfikowano. V31 i V32 zawierają porady dotyczące uciszania własnych stworzeń; napisy nie zawierają potwierdzenia tej kombinacji. Jeśli sama pierwsza akcja tury nakłada Uciszenie na kartę Auridoński paladyn, a potem widać nowe Wyssanie bez innych źródeł, prosty model “When daje premię przed akcją, raz” przewiduje błędny wynik. Przy jednoczesnym przyznaniu premii i nałożeniu Uciszenia kolejność z A-409 również pozostawiłaby kartę bez Wyssania. Możliwe są wczesna rejestracja z późnym przyznaniem premii albo specjalna kolejność dla tej karty. Sprawdź obecność Wyssania przed i po, zniknięcie pierwotnego tekstu i brak drugiej akcji. Osobne pytanie o chwilę Bitwy pozostaje w B-917.

**Świadectwo Solo · przeszukanie klatek**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [T02 · Patch archive](https://legends-decks.com/archives/30854) · [V31 · YouTube](https://www.youtube.com/watch?v=30TjfGUsYl4&t=22s) · [V32 · YouTube](https://www.youtube.com/watch?v=-z-8Ye7s8hI&t=85s)

### 923 · Kucharz z „Zakrwawionej dłoni” · podwójne Uciszenie

W TES MEISTERS No. 12 w 01:37 prowadzący cytuje TESLA175 z komentarzy do No. 11. Najpierw Uciszenie usuwa premię ze stworzenia, potem działa na kartę Kucharz. Według tej relacji Kucharz zachowuje zyskaną premię. To pojedyncze świadectwo. Niemowa pasuje swoim tekstem; trzeba ją zidentyfikować w kadrze. Jeśli wrogie stworzenie traci premię +3/+0, to dla pierwotnej karty Kucharz 2/2 bez innych efektów można rozróżnić dwa wyniki. Przy natychmiastowej premii i jej późniejszym usunięciu pozostanie 2/2. Przy premii nałożonej po Uciszeniu wynikiem będzie 5/2. Drugi wynik dopuszcza też wspólne przetworzenie obu celów z premią przyznaną później. Sam wybór celów nie datuje zastosowania efektów. Inaczej niż w przypadku karty Auridoński paladyn warunek When powstaje tu, gdy statystyki zmieniają się wewnątrz akcji. Wygaśnięcie premii innej karty też mogło spowodować wzrost, więc potrzebna jest klatka sprzed końca tury. Sprawdzenie klatek nagrań z lat 2019–2021 pokazuje, że pojedynczy efekt −1/−1 daje karcie Kucharz zarówno +1 do mocy, jak i +1 do zdrowia (E108, E107). W samym filmie V11, w 02:04, akcja z dwoma celami zostawia wrogie stworzenie 14/10 na 1/1 z Uciszeniem, a stworzenie gracza 2/2, nazwane w podpisie Chef, kończy na 15/11 (E109): zysk zostaje zachowany, choć nie da się odczytać, czy Kucharz został uciszony.

**Mowa i komentarz · przykładowe obliczenie**　[V33 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=97s) · [V34 · YouTube](https://www.youtube.com/watch?v=a9UGY1eV37s&t=0s) · [TM01 · Catalogue](https://tesl-decks.com/en/cards/bloody-hand-chef-yl) · [TM02 · Catalogue](https://tesl-decks.com/en/cards/mute-yq) · [TM03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [T04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dx25h6/) · [E108 · YouTube](https://www.youtube.com/watch?v=1ohO2h8sc_c&t=813s) · [E107 · YouTube](https://www.youtube.com/watch?v=tI9e5hpg2Uw&t=213s) · [E109 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=124s)

### 924 · Dwie kopie karty Umaril · kiedy dostępne jest poświęcenie dla Zdrady

W epizodzie z 13 października 2020 roku prowadzący opisuje po jednej karcie Umaril po każdej stronie. Po karcie Nowa epoka obie trafiają do gracza, który ją zagrał. Prowadzący mówi o poświęceniu jednej z nich dla powtórzonej akcji dzięki karcie Grzybowa wieża. To opis wcześniejszy niż X05. Jeśli menu Zdrady pozwala wybrać właśnie zwróconą kartę Umaril, jest ona dostępna już przy wyborze poświęcenia, przed wykonaniem powtórzenia. Aby to sprawdzić, szukaj pustych miejsc w szeregach, obu kart przed akcją, podświetlenia dozwolonych poświęceń i zniknięcia wybranej karty. Na podstawie mowy nie można ustalić tożsamości egzemplarzy ani obecności kopii w talii. Dla karty Kantor Akatosha warunek wiąże się z zagraniem akcji, dla karty Umaril z opuszczeniem gry. Porównanie V11 i V37 nie ustanawia ogólnego priorytetu When przed After. Sprawdzenie klatek tego epizodu pokazuje, że po karcie Nowa epoka w prawym szeregu gracza, który ją zagrał, pojawiają się dwie karty Umaril 6/3 z Uciszeniem; prośba o Zdradę przychodzi dopiero po powrocie obu, powracająca karta Umaril może zostać wybrana, a po kopii ze Zdrady żadna nie wraca (E92). Nie da się stwierdzić, która z nich należała do przeciwnika.

O przedmiotach stworzeń zabranych przez kartę Nowa epoka jeden z graczy napisał w grudniu 2024 roku, że trafiają na stos kart odrzuconych gracza, który je zabrał, a nie poprzedniego właściciela (E210). Jego zrzut ekranu pokazuje stos kart odrzuconych z przedmiotami, ale nie to, czyj jest, nie kartę Nowa epoka i nie rabunek, więc twierdzenie opiera się wyłącznie na jego słowach.

**Obserwacja klatka po klatce · z podanymi ograniczeniami**　[V37 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=60s) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [E92 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=84s) · [E210 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1323781456668917840)

### 925 · Zdrada i Therana · dwie zdolności After przy pierwszym zagraniu

W ogłoszeniu Bethesda warunek Zdrady zaczyna się od After you play this action. Therana ma After you play an action. Dla akcji przy karcie Grzybowa wieża oba warunki odnoszą się do jednego zagrania. Jeśli gracz poświęca kartę Therana, samo słowo After nie wystarcza, by przewidzieć, czy trzy kopie trafią do talii. Aktualizacja 2.6 daje osobny punkt odniesienia. Po przemienieniu jedynego przyjaznego stworzenia kartą Manipulacje Barilzara powstałe w ten sposób stworzenie można poświęcić, aby przemienić wroga. Dla tej decyzji liczy się więc pozycja po pierwszym efekcie. Aktualizacja nie określa kolejności między dwiema zdolnościami After. W klipie V25 Therana nie zostaje poświęcona, ale kolejność widać: trzy kopie karty Powstanie Ulfrika trafiają do talii po efekcie akcji i przed prośbą o Zdradę, a po efekcie kopii ze Zdrady Therana wyzwala się jeszcze raz. Zob. A-630. Nagranie z sierpnia 2024 roku, film V13 sprawdzony klatka po klatce, pokazuje kopie zagranej akcji, gdy w grze jest stworzenie 5/10, uznane za kartę Therana, i żadnych po tym, jak to stworzenie poświęcono dla Zdrady i akcję powtórzono (E106). Nazwa stworzenia i licznik talii nie są widoczne, a klatki nie wykluczają, że powtórzenie ze Zdrady nie jest dla niego zagraniem. Nagranie z grudnia 2024 roku pokazuje, że Speaker Terenus, utworzony przez kartę Manipulacje Barilzara, nie daje akcji za to zagranie, a daje jedną po powtórzeniu ze Zdrady (E91).

**Oficjalna reguła i jej granice**　[BT01 · Houses of Morrowind announcement](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Houses of Morrowind release](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [V25 · Video](../en/TESL_Sun_in_Shadow.html) · [E106 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [E91 · YouTube](https://www.youtube.com/watch?v=PRsZX6i7Ytc&t=2306s)

### 926 · Grzybowa wieża · sprawdzenie przez dokładne śmiertelne obrażenia

W spisanym rozwiązaniu X08 przeciwnik ma 21 zdrowia. Therana atakuje za 3 w kroku 12. Cesarska rzemieślniczka zaczyna z mocą 1. Otrzymuje cztery bezpośrednie premie od karty Łaska Liściozdroju w krokach 1, 6, 7 i 15. Z 16 kroków wyłączamy stworzenie w kroku 3 i dwa ataki w krokach 12 i 16. Zostaje 13 zagrań akcji. Osiem zagrań bez powtórzeń daje karcie Cesarska rzemieślniczka osiem premii. Pięć kolejnych przypada na powtórzenia w krokach 5, 7, 9, 11 i 14. Otrzymujemy 1 + 4 + 8 + 5 = 18 mocy. Razem z atakiem karty Therana daje to dokładnie 21. Jeśli efekty kart są powtarzane, z zachowaniem czterech bezpośrednich premii od karty Łaska Liściozdroju, ale z usunięciem reakcji karty Cesarska rzemieślniczka na powtórzenia, wychodzi tylko 16 obrażeń. To obliczenie na podstawie opublikowanej ścieżki przy normalnych statystykach i bez innych premii. W nagraniu potrzebne są moc 18 przed trafieniem i potwierdzenie ścieżki.

**Rekonstrukcja na podstawie rozwiązania**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [BT08 · Catalogue](https://legends-decks.com/archives/30286) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s)

### 927 · Co mierzyć, gdy Therana zostaje poświęcona

W X08 Therana zostaje poświęcona dla karty Nieugięta Siła. Przed krokiem 13 oczekujemy mocy 14 na karcie Cesarska rzemieślniczka, po powtórzonej karcie Nieugięta Siła 16, po ostatniej karcie Łaska Liściozdroju 18. Dla samej karty Therana porównaj rozmiar talii tuż przed krokiem 13, w oknie poświęcenia oraz po kroku 14 przed kartą Łaska Liściozdroju. Jeśli nie ma innych przemieszczeń, wzrost o 3 przed wyborem dowiedzie, że kopie są już w talii. Jeśli rozmiaru talii nie widać między zagraniami, końcowy wzrost o 3 nie określi chwili rejestracji. Zerowy wzrost przy zaliczonych dwóch Krzykach wykluczy brak powtórzenia jako jedyną przyczynę. Dla całej tury uwzględnij osobno dobranie od karty Mentor Siwobrodych i powroty karty Łaska Liściozdroju ze stosu kart odrzuconych. DC08 pokazuje kartę Therana wzmocnioną premią do 4/9 oraz premię na innym stworzeniu po jej odejściu. W spisanej linii poświęceniu towarzyszy Krzyk bez takiej premii. Dowodów z tych źródeł nie wolno łączyć w jedną sekwencję. W V25 oba tasowania karty Therana widać po animacji, ale rozmiaru talii po 00:30 nie pokazano, więc wzrostu nie zmierzono.

**Kryteria sprawdzania nagrania**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT06 · Catalogue](https://tesl-decks.com/en/cards/greybeard-mentor-hC) · [BT07 · Catalogue](https://tesl-decks.com/en/cards/dragon-aspect-eJ) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 1003 · Które atronachy wypadały losowo

Dla kart Mag z Wysokiej Skały (do ręki) i Ostoja Gildii Magów (do gry) gracze w 2019 roku wymieniali warianty Atronach ognia, Atronach mrozu i Atronach burzy. Dla każdego efektu jest to lista robocza. Jeden potwierdzony przypadek otrzymania karty Atronach ciała, Atronach lawy lub innego atronacha obaliłby kompletność odpowiedniej trójki dla tej wersji. Nie ma jeszcze oficjalnej wyczerpującej tabeli ani danych o tym, czy szanse są równe.

**Obserwacja**　[Y03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/c2jiej/) · [Y05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dep72w/) · [Y06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e3ok46/) · [Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y09 · Catalogue](https://tesl-decks.com/en/cards/mages-guild-retreat-kd) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types)

### 1006 · Sprawdzenie kierunku

Gracz zgłosił, że Przyzwanie smoka przywołało kartę Paarthurnax. Pytanie odwrotne pozostaje otwarte. Aby potwierdzić, że sam Paarthurnax daje kartę Przyzwanie smoka, trzeba zobaczyć pochodzenie Krzyku. To, że nie wypada w kilku partiach, słabo odróżnia zakaz od rzadkiego wyniku. Podobnie doniesienia o karcie Wizja dziesiątego oka zamiast karty Nowa epoka przy jedenastym użyciu karty Akademia w Zimowej Twierdzy dotyczą tylko karty Akademia w Zimowej Twierdzy. Wczesne doniesienie z 18 lipca 2019 roku (V40) podaje wynik bazowy sprzed pojawienia się karty Nowa epoka. V12 i X07 są z nim zgodne. Obserwacje nie pozwalają wybrać między niezmienioną listą a ograniczeniem dostępnych kart.

**Obserwacja**　[Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/f1rxo4/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/) · [V40 · YouTube](https://www.youtube.com/watch?v=4gkvrRWJM4o&t=69s)

### 928 · Znak: co odróżnia When od After

Potrzebne jest nagranie, na którym reakcja na zniszczenie Znaku mogłaby zmienić wynik tego samego zdarzenia. Zwykła walka się do tego nie nadaje: zgodnie z 504.2 uczestnicy zadają obrażenia jednocześnie, a podwojenie mocy karty Iliacki czarnoksiężnik nie wpływa na wynik wymiany. Nadaje się efekt dwóch kolejnych porcji obrażeń zadawanych karcie Bohater Shornhelm ze Znakiem. Pierwsza porcja usuwa Znak, druga jest nie mniejsza niż jego bieżące zdrowie i mniejsza niż jego zdrowie z premią +3. Jeśli Bohater Shornhelm przeżył, premia przyszła między porcjami. Sprawdź w kadrze wersję klienta i tekst karty. Potrzebne są nagrania sprzed 1.66 i po niej. Ten sam wynik jest zgodny ze zmianą redakcyjną, ale jej nie dowodzi. Inny wynik pokazałby, że słowo zmieniło działanie. W przejrzanych klatkach nagrań Solo_mag z 2023 roku takiego epizodu nie znaleziono. Hasło Znak w słowniku klienta według stanu z 23.04.2023 nie wskazuje chwili reakcji.

Aktualizacja 1.63 wyjaśnia słowo After na tych kartach jako doprecyzowanie: “to help clarify the proper timing of breaking a Ward”. Zmiana zachowania w tym samym wpisie dotyczy tylko karty Ahnassi. Aktualizacja 1.66 przywróciła When bez wyjaśnienia. Przemawia to za zmianą redakcyjną, ale jej nie dowodzi.

Zgłoszenie na Steam z 04.07.2017, gdy tekst karty Bretoński przywoływacz miał After, opisuje pokrewny przypadek: Bretoński przywoływacz atakuje kartę Brutalny Popielny, Znak zostaje zniszczony, a zdolność karty Brutalny Popielny zadaje 3 obrażenia i zabija kartę Bretoński przywoływacz, zanim zostanie przywołany Atronach (E18). Jeśli zgłoszenie jest dokładne, to przy After reakcja na Znak nastąpiła później niż przeciwna zdolność; nagrania nie ma. Dla tekstu z When, od 1.66, tej samej pary nie znaleziono.

**Otwarte**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E18 · Steam](https://steamcommunity.com/app/364470/discussions/1/1368380934290860184/)

### 929 · Czy źródło zdolności After musi pozostawać w grze?

Czy źródło zdolności After musi nadal być w grze, gdy zdolność się rozstrzyga? Przemawia za tym: twórca napisał w październiku 2019 roku, że Hannibal Traven musi przeżyć akcję, aby się jej nauczyć (N08); zgłoszenia o kartach Lillandryjska wiedźma (E17) i Kantor Akatosha (E158, E302). Przemawia przeciw: zgłoszenie z marca 2018 roku o kartach Kantor Akatosha i Speaker Terenus (H86), zanim Kantor Akatosha otrzymał w 2.4 moment After. Twórca mówi o jednej karcie, więc nie zapisano ogólnej reguły. Klient ma metodę, według której każda zdolność oprócz Ostatniego tchnienia wymagałaby obecności w grze, ale nic w kliencie jej nie wywołuje (CC03).

> Potrzebne: oryginalny klient od 2.4: Kantor Akatosha w pełnym szeregu, drugi szereg pełny, akcja niszczy kartę Kantor Akatosha, a wiadomo, że w talii jest stworzenie o tym samym koszcie. Dla rodziny runowej: Proroctwo, które niszczy kartę Nieustępliwa zbójczyni lub zwraca ją do ręki.

**Otwarte**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [A03 · 1.68.0](https://legends-decks.com/archives/31059) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E158 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/579696991618203649) · [E302 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/510828243885228042) · [N08](https://web.archive.org/web/20191020225130/https://twitter.com/wrapter/status/1185967576712712192)

### 930 · Mistrz złodziei i Szybki cios w 1.64

Wpis z 1.64 można wziąć za argument dotyczący losu efektu po odejściu źródła. Dotyczy on czegoś innego. Mistrz złodziei w sposób ciągły pozwala stworzeniom z Kradzieżą na dodatkowy atak. Szybki cios daje jednemu stworzeniu dodatkowy atak za pomocą akcji. Przed poprawką usunięcie karty Mistrz złodziei przez Proroctwo pozbawiało stworzenie również ataku, który dał Szybki cios. To interakcja dwóch pozwoleń na atak. Wpis nie dotyczy momentu When i After ani reguły 603.4.

**Zastrzeżenie**　[H14 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 931 · Poddanie się przy karcie Vivek

Rozstrzygnięte: gracz z kartą Vivek, który się poddaje, przegrywa. W kodzie klienta poddanie się natychmiast kończy grę; żadnej ochrony przed przegraną się nie sprawdza (CC05, wersje 2.5.2 i 2.17.0). Nagranie z 2019 roku jest z tym zgodne: porażka pod kartą Vivek ze statusem Wysławiona przy 39 zdrowia (E32). Przyczyny tam nie pokazano; według słów autora i opisu aktualizacji 2.5 (E36) było to prawdopodobnie automatyczne poddanie. Odpowiedź opiera się na kodzie.

> Potrzebne: nic. Nie znaleziono nagrania poddania się wybranego z menu pod kartą Vivek.

**Rozstrzygnięte**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [E32 · YouTube](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E33 · Client text](TESL_client_strings.txt) · [CC05](TESL_client_code.txt)

### 932 · Ochrona karty Vivek przy jednoczesnych śmiertelnych obrażeniach

Reguły 104.6 nie zaobserwowano dla przypadku, w którym obaj gracze osiągnęli 0 lub mniej, a Vivek działa u jednego z nich. Potrzebne jest nagranie: Udręczony alit lub Płaszcz płomieni, obaj gracze w zasięgu śmiertelnych obrażeń, jeden z nich ma kartę Vivek i stworzenie ze statusem Wysławiona.

**Otwarte**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [PZD08 · D08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

### 933 · Jarl Balgruuf i kolejność początku tury

O tym, że Jarl Balgruuf wygrywa z kartą Vivek, mówią gracze, którzy to przetestowali albo tak przegrali (H80, H81, E31), oraz referencyjna wiki; nagrania nie ma (104.4d). Nie wiadomo, co następuje najpierw na początku tury: sprawdzenie karty Jarl Balgruuf, dobranie z pustej talii czy obrażenia od karty Zarażony alit. Według jednej relacji takie efekty idą jeden po drugim, a wygrana w trakcie zatrzymuje resztę (E12).

> Potrzebne: nagranie początku takiej tury.

**Otwarte**　[H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [W02 · Catalogue](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H80 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [H81 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E31 · Steam](https://steamcommunity.com/app/364470/discussions/0/1692669912387551036/)

### 934 · Dobranie bez run: osobny warunek czy zdrowie 0

Na dwa z trzech przypadków odpowiada kod klienta (CC02); dla pierwszego z nich jest też źródło spoza niego. Dobranie z pustej talii bez run ustawia zdrowie na 0, nawet jeśli gracz uleczył się daleko ponad tę wartość (opis filmu z 2017 roku mówi to samo, E44). Pod kartą Vivek dodatnie zdrowie staje się 0, a ujemne się nie zmienia. Trzeci przypadek jest otwarty: czy Mechaniczne Serce ratuje gracza przed takim dobraniem. Według zgłoszenia jednego gracza wyzwoliło się, gdy The Ultimate Heist sprowadził gracza bez run do 0 (E14), ale instrukcja samej karty Mechaniczne Serce to dane karty, których nie przeczytano.

> Potrzebne: nagranie dobrania z pustej talii bez run przy karcie Mechaniczne Serce w grze.

**Otwarte**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H26 · 2.9](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H78 · YouTube](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [H79 · YouTube](https://www.youtube.com/watch?v=fBi3BqqJ3_4) · [H92 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9tbr8q/) · [E02 · YouTube](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [E14 · Steam](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E44 · YouTube](https://www.youtube.com/watch?v=RDUmDUo3Dig) · [E33 · Client text](TESL_client_strings.txt) · [E362 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/242747571326550017) · [CC02](TESL_client_code.txt)

### 935 · Czy reguła jednoczesnej porażki zmieniła się między klientami?

Połączone z B-911: to, czy reguła zmieniła się między klientem sprzed 2.0 a późniejszym, jest tam drugą otwartą kwestią, a remis trzecią.

> Potrzebne: zob. B-911.

**Połączone z B-911**　[H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E372 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/290572905836969985) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176)

### 936 · D11: zwrócona karta Kostkoprzecinacz w kliencie od 2.0

Ustalone dla klienta 2.0, październik 2018 roku, na podstawie nagrania (E01). Przy karcie Powstanie Ulfrika na planszy tej łamigłówki karta Kostkoprzecinacz zwrócona do ręki nie zadaje obrażeń: trafia tylko pozostała karta Kostkoprzecinacz, a zdrowie przeciwnika spada z 12 do 11. Zwrócona karta Przewodnik Renegatów wykonuje swoje Przywołanie: strzałka wyboru wychodzi z ręki. Autor pisze, że różni się to od starego klienta.

W porównaniu z wcześniejszymi obserwacjami. Nagrania z kwietnia i czerwca 2018 roku pochodzą z klienta sprzed 2.0, gdzie karty Kostkoprzecinacz zadają obrażenia po wszystkich prośbach, a z kwietniowego wywnioskowano, że karta Kostkoprzecinacz zwrócona do ręki również zadaje obrażenia (A-632). Zgłoszenie z października 2018 roku, że w rozwiązaniu brakowało 1, jest zgodne z E01, choć jego autor nie nazwał kroku, który zawiódł. Uwaga UESP z 13.06.2022 mówi, że powracające stworzenie nadal aktywuje swoje Przywołanie z ręki, ale jej przykładem jest Przewodnik Renegatów (H77), a w przypadku tej karty nagranie się z nią zgadza.

Ograniczenia. Autor nazywa to zachowanie błędem. Aktualizacja 2.3 z 01.11.2018 wymienia tylko Przywołanie z wyborem celu i nie wiadomo, czy kartę Kostkoprzecinacz naprawiono później: nie znaleziono nagrania z 2019 roku ani późniejszego. Rozwiązanie D11 daje 13 obrażeń w kliencie sprzed 2.0; dla późniejszych wersji nie jest to potwierdzone. Nie widać, co ustala kolejność, w jakiej karta Powstanie Ulfrika wykonuje zdolności Przywołanie; nie jest to pozycja w szeregu.

O samej kolejności są wypowiedzi graczy z 2018 i 2019 roku: Powstanie Ulfrika trzyma się stałej kolejności wbudowanej w stworzenia, natomiast Conscription przywołuje je jedno po drugim (E138). Nikt nie podał tej kolejności i nie ma nagrania.

Dalsze wypowiedzi z 2018 roku, z klienta Dire Wolf, wymieniają pary stworzeń (E270) oraz priorytet każdej karty z kartą Niksowół na początku, który jeden z graczy odnosi także do Conscription (E271). To pamięć, nie test.

**Obserwacja**　[H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H77 · Ulfric’s Uprising](https://en.uesp.net/w/index.php?title=Legends:Ulfric%27s_Uprising&oldid=2642138) · [E01 · 20.10.2018](https://www.youtube.com/watch?v=vL63fiSBGEw) · [E270 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/446154361660375041) · [E271 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/481256781373505536) · [E138 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/467338099140067329)

### 937 · Co odróżnia 605.2 od 605.2b

Cesarska rzemieślniczka działa przed Przywołaniem przywołanego stworzenia (605.2b), ale uwzględnia zdrowie, które Oddany sojusznik zyskuje z własnego Przywołania (605.2). Albo takie Przywołanie z celem następuje później niż zwykła zmiana statystyk, albo poprawka z 2.14 zmieniła tylko to, na co patrzy sprawdzenie karty Cesarska rzemieślniczka. Tekst aktualizacji jest bliższy drugiemu. Zgłoszenia sprzed 2.14 pokazują, że podobne karty zachowywały się różnie (H87), co przemawia za kolejnością ustalaną karta po karcie.

> Potrzebne: nagranie, na którym widać kolejność własnej premii stworzenia i premii od karty Cesarska rzemieślniczka.

**Otwarte**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H69 · S10, recording](https://www.youtube.com/watch?v=k8si48VnEbk) · [H87 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cx3p2b/) · [E162 · 1.60](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E319 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154) · [E403 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/212057308723675136)

### 938 · Czego brakuje w nagraniach Solo_mag z 2023 roku

Obejrzano dziesięć klipów, cztery krótkie nagrania i dwie transmisje. W przejrzanych klatkach nie znaleziono: karty Kantor Akatosha, karty Vivek, karty Auridoński paladyn, karty Odstępczy uczony mag, karty Cesarska rzemieślniczka, karty Udręczony alit w partii, Znaku przy dwóch porcjach obrażeń, karty z Proroctwem zagranej z runy, jednoczesnej porażki obu graczy, dobrania z pustej talii, stworzenia z Poszukiwaniem skarbów, karty ze Zgładzeniem. Dymek podpowiedzi w 10:03 nagrania z 12.04.2023, wcześniej odnotowany jako “Poszukiwanie skarbów”, należy do przedmiotu “Mapa skarbu” (na ekranie: «Карта сокровищ»), którego tekst wspomina Poszukiwanie skarbów (na ekranie: «Охота за сокровищами»); zob. A-632. Te nagrania nie zamykają pytań B-910, B-922, B-928, B-929, B-936 i B-937. Transmisje w ogóle nie zawierają partii. Zob. A-629.

Od wydania 0.21 nagrania z 12.04.2023 i 13.11.2023 obejrzano do końca. W pierwszym nie każdą śmierć sprawdzono co 0,1 sekundy: poświęcenia i część walk sprawdzono każde na sześciu klatkach. Ręki liczącej więcej niż 100 kart ani próby dodania karty do ręki liczącej 100 w nagraniach nie ma.

**Uwaga o metodzie**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H59 · 17.04.2023](../en/TESL_Solo_2023.html) · [H61 · 31.01.2023](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H65 · 07.11 and 13.11.2023](../en/TESL_Solo_2023.html) · [H70 · 13.11.2023, hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023, whole](../en/TESL_Solo_2023.html)

### 939 · Czy Likwidacja dotyczy obrażeń z Przywołania?

Tak. W nagraniu opublikowanym 26.11.2018 Smok ognia z Likwidacją zadaje swoim Przywołaniem 1 obrażenie siedmiu wrogim stworzeniom. Zostaje im po 2 lub 8 zdrowia, a potem wszystkie siedem zostaje zniszczonych z zielonym efektem Likwidacji (H73). Artykuł Bethesda o tym klipie przypisuje ten wynik Likwidacji (H72). Jest to reguła 800.2a.

Nagranie opublikowano w listopadzie 2018 roku, a numer kompilacji nie jest widoczny. Dla późnego klienta zgadzają się z nim dwie rzeczy. Słownik klienta mówi, że Likwidacja niszczy stworzenie zranione “through combat or other abilities”. W nagraniu z 31.01.2023 Smok ognia z przyznaną Likwidacją zadaje 1 obrażenie piętnastu stworzeniom i ginie wszystkich piętnaście, łącznie z tymi, którym zostało zdrowie; przyczyny śmierci ekran tam nie podaje.

**Obserwacja**　[H61 · Wildfire Dragon](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H72 · Bethesda](https://bethesda.net/en-US/news/top-highlights-of-the-month-november-2018) · [H73 · YouTube](https://www.youtube.com/watch?v=gU_7-ZQXaWM)

### 940 · Kiedy Nocna Matka sprawdza licznik

Ustalone dla pojedynczej śmierci. W nagraniu opublikowanym 06.01.2019 autor głośno podaje liczbę: 16. Giną dwa wrogie stworzenia, potem jeszcze jedno, a wsparcie się nie wyzwala. Potem ginie jedno stworzenie i Nocna Matka rozbłyskuje, gdy animacja śmierci jeszcze trwa; następują obrażenia, leczenie i dobranie. Według tego liczenia to dwudziesta śmierć. Zdolność nie czeka na koniec tury. Jest to reguła 604.1b.

Ograniczenia. Licznika nie widać w kadrze, a krótko przed ostatnią śmiercią autor podaje liczbę o jeden mniejszą niż liczba śmierci. Dla śmierci jednoczesnych pozostają dwa odczytania i z zewnątrz wyglądają tak samo: warunek zostaje spełniony przy dwudziestej śmierci, a efekt pokazywany jest po grupie, albo licznik sprawdza się po całej grupie. W obu nagraniach z grupą (H62, H75) efekt następuje po śmierci wszystkich stworzeń z grupy.

**Obserwacja**　[H62 · Night Mother](../en/TESL_Solo_2023.html) · [H74 · single death](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75 · Ice Storm](https://www.youtube.com/watch?v=XH-IGIcR1l8)

### 941 · Dobieranie za runy w serii trafień

Proroctwo przerywa łańcuch oparty na After: nagrania pokazują, jak Nieustępliwa zbójczyni i Medyk z Gwiazdy Zarannej czekają na odpowiedź przeciwnika, a potem działają dalej (E19, E22, także E20, E21, E105). Kod klienta ma osobną kolejkę dla takich zdolności (CC08); tego, że czeka ona na Proroctwo, w nim nie widać. Otwarte są dwie rzeczy: co się dzieje, gdy Proroctwo usunie samą kartę Nieustępliwa zbójczyni lub Medyk z Gwiazdy Zarannej (na jednym nagraniu Nieustępliwa zbójczyni znika po oknie Proroctwa i nie zadaje punktu obrażeń, E104), i czy seria niezależnych trafień też czeka.

> Potrzebne: nagranie, na którym Proroctwo usuwa kartę Nieustępliwa zbójczyni lub Medyk z Gwiazdy Zarannej i usunięcie jest widoczne; nagranie kilku niezależnych trafień z Proroctwem z runy w środku serii.

**Otwarte**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H63 · Ring of Namira](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H93 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/6o1cse/) · [H94 · YouTube](https://www.youtube.com/watch?v=wx6vyaL4CNw) · [E03 · 08.05.2017](https://www.youtube.com/watch?v=A6n9WDyEwNw) · [E04 · 02.07.2017](https://www.youtube.com/watch?v=RC5la-HVKSE) · [E05 · 09.04.2018](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E06 · 01.10.2018](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [E07 · 22.08.2019](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [E19 · 16.03.2019](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E20 · 17.03.2018](https://www.youtube.com/watch?v=ppmfWCVc7m0) · [E21 · 09.10.2017](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E22 · 21.12.2018](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E23 · Steam](https://steamcommunity.com/app/364470/discussions/0/1470840994980124364/) · [E105 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s) · [E104 · YouTube](https://www.youtube.com/watch?v=nYHVG_v1tbo&t=776s) · [CC08](TESL_client_code.txt)

### 942 · Które karty Matka ogników tworzą kopię

Przy pięciu kartach Matka ogników w grze pojawiły się dwie kopie, a potem drugi szereg był pełny (H59). Dwie karty Matka ogników dają dwie kopie (H82, E09). Jest to zgodne z jedną kopią od każdej karty Matka ogników, dopóki jest miejsce (605.4), ale limit dwóch nie jest wykluczony.

> Potrzebne: późny klient: co najmniej trzy karty Matka ogników i trzy wolne miejsca.

**Otwarte**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H82 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4ymlx6/) · [H83 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4zijt8/) · [H76 · 1.59.2](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E09 · 21.08.2016](https://www.youtube.com/watch?v=hyHNQ2ePSmg) · [E110 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=173s) · [E116 · YouTube](https://www.youtube.com/watch?v=UUu093qxKOE&t=263s) · [E237 · Twitch](https://www.twitch.tv/eolis/clip/ExpensiveStupidHummingbirdSwiftRage)

Strukturę i numerację przygotowano na wzór Magic Comprehensive Rules z 06.11.2026. Pojęcia gry, warunki wygranej i kolejność zdarzeń należą do TESL. Zasad MTG nie stosuje się do wypełniania luk. [Formatting model](https://magic.wizards.com/en/rules) · [Atlas](../en/TESL_Puzzles.html) · [Sources](../en/TESL_sources.html)

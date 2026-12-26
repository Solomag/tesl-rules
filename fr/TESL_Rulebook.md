# The Elder Scrolls: Legends · Règles du jeu

Jeu d’origine · édition 1.0 · reconstitution non officielle. Les renvois de la forme 104.4d mènent aux règles. Les désignations A-105 et B-911 mènent à une analyse et à une question ouverte. Les exemples et les remarques précisent les limites des règles.

À propos de cette édition. Ceci est une traduction du texte maître anglais de l’édition 1.0 ; elle suit le texte anglais ligne par ligne. Les numéros de règles, les numéros d’analyses et de questions et les identifiants de sources sont les mêmes dans toutes les langues. Les noms de cartes, les traits et les termes de jeu sont les noms officiels du client du jeu dans cette langue, tirés de ses fichiers de localisation ; lorsque le client n’a pas de nom dans cette langue, le nom anglais est conservé. Les mots When et After, les citations de sources anglaises et les libellés des liens sont laissés en anglais. Le registre des sources et les pages complémentaires ne sont disponibles qu’en anglais. L’index des termes est trié par ordre alphabétique ; son ordre diffère donc de celui de l’index anglais.

Après chaque règle, une ligne indique à quel point elle est étayée. Prouvé : l’éditeur, un développeur ou le texte du client lui-même l’affirme, ou elle se voit dans un enregistrement du client d’origine, ou elle est lue dans le code du client et au moins une source indépendante concorde. Déduit : elle découle d’indices indirects, du seul wiki de référence ou des seules paroles de joueurs, ou c’est une définition éditoriale. Inconnu : personne ne l’a établie. Le statut concerne l’affirmation principale ; une partie plus faible est nommée dans la ligne. Les identifiants sont des liens vers les sources elles-mêmes ; le registre décrit chacune d’elles.

Les notes avec les citations et les doutes se trouvent dans un document séparé, [Evidence](../en/TESL_Evidence.html). Tout ce qui n’est pas tranché figure dans une seule liste, [Open questions](../en/TESL_Open_questions.html).

## Sommaire

1. Notions de base
2. Cartes et caractéristiques
3. Types de cartes
4. Zones et rangées
5. Tour et combat
6. Cartes jouées, compétences et effets
7. Actions de jeu et états
8. Traits et mécaniques

## 1. Notions de base

### 100. Champ d’application

**100.1** Le livret de règles décrit une partie à deux joueurs du jeu d’origine The Elder Scrolls: Legends dans l’édition tardive des règles, mise à jour 2.16 comprise.

> **Déduit.** Énoncé éditorial du champ d’application du livret de règles. Aucune source ne l’affirme.

**100.2** Si un mode fixe des rangées spéciales, des valeurs de départ, une composition de deck ou un but de partie, les conditions indiquées s’appliquent à ce mode.

> **Déduit.** Principe général éditorial sur les modes de jeu. Aucune source ne l’énonce sous cette forme.

**100.2a** La condition de casse-tête “gagner ce tour” limite le temps dont on dispose pour obtenir la victoire. Une partie normale n’a pas cette limite.

> **Prouvé.** Un article officiel dit qu’un casse-tête peut exiger de gagner en un seul tour. La remarque sur une partie normale est éditoriale.　[E401](https://web.archive.org/web/20201109041235/https://legends.bethesda.net/en/article/5QNbW0yNPyy0ue0wyK4Oe8/introducing-puzzle-sets)

### 101. Application des règles

**101.1** Si une instruction d’une carte modifie une règle générale, la modification s’applique dans les limites indiquées sur la carte.

> **Déduit.** Principe général éditorial selon lequel le texte des cartes modifie les règles générales. Aucune source ne l’affirme.

**101.1a** La permission d’effectuer une action en dehors de son moment normal ne change que le moment où elle est effectuée. Les autres exigences demeurent, sauf celles que l’effet modifie également.

> **Déduit.** Généralisation éditoriale, illustrée par la Prophétie. Aucune source ne l’énonce comme règle générale.

> **Exemple.** La Prophétie permet de jouer immédiatement et gratuitement la carte piochée grâce à une rune. Les restrictions sur le choix d’une cible demeurent. Voir 703.2.

**101.2** Lorsqu’une compétence est vérifiée, toutes les conditions de son texte sont prises en compte, y compris le joueur, la source de l’événement, la zone et le tour indiqué.

> **Déduit.** Principe éditorial de lecture du texte des cartes. Aucune source ne l’énonce comme règle générale.

**101.2a** Si une compétence précise une manière particulière d’effectuer une action, obtenir le même résultat d’une autre manière ne remplit pas à lui seul la condition.

> **Déduit.** Généralisé à partir de quelques cas : le wiki de référence sur l’Expertise et une distinction officielle entre Jouer et Invoquer pour les quêtes.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Exemple.** S’il est exigé de jouer un objet, un équipement effectué par la compétence d’une créature ne compte pas. Voir 601.3.

**101.3** Si plusieurs effets s’appliquent à un même événement, le jeu détermine leur ordre. Pour les combinaisons connues, les précisions de 604 et 605 s’appliquent.

> **Prouvé.** Des notes de patch officielles parlent de l’ordre de tri et de la priorité des effets que fixe le jeu. Le code du client comporte une comparaison pour cet ordre ; son utilisation n’est pas observée.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [CC08](TESL_client_code.txt)

### 102. Joueurs et contrôle

**102.1** Chaque joueur a un adversaire. Le joueur dont c’est le tour est considéré comme le joueur actif.

> **Déduit.** Définition éditoriale de l’adversaire et du joueur actif. Aucune ligne du registre ne l’affirme.

**102.2** Le contrôleur d’une carte en jeu est le joueur du côté duquel elle se trouve. Les mots “you” et “your” dans une compétence en jeu désignent son contrôleur.

> **Déduit.** Définition éditoriale du contrôleur. Le code du client montre seulement que le retour en main suit le contrôleur actuel.　[CC10](TESL_client_code.txt)

**102.2a** Les créatures alliées sont sous le contrôle du joueur indiqué. Les créatures ennemies sont sous le contrôle de l’adversaire de ce joueur.

> **Déduit.** Définition éditoriale des créatures alliées et ennemies. Aucune ligne du registre ne l’affirme.

**102.2b** Quand le contrôle change, les vérifications ultérieures du côté auquel appartient une carte se font selon le nouveau contrôle. Voir 404 et 502.3.

> **Déduit.** Généralisé à partir de cas isolés : dans un enregistrement, un Vivec volé cesse de protéger son ancien camp, et le code renvoie une carte à son contrôleur actuel.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [CC10](TESL_client_code.txt)

### 103. Mise en place de la partie

**103.1** Dans une partie normale, chaque joueur commence avec 30 points de santé, cinq runes et trois cartes en main.

> **Prouvé.** Des enregistrements montrent 30 points de santé et trois cartes de départ. La partie sur les cinq runes repose sur le wiki de référence.　[E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s) · [H66](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**103.1a** Le client indique à chaque joueur qui commence : “YOU GO FIRST” ou “YOU GO SECOND”. Dans un enregistrement, le message est à l’écran pendant le remplacement de la main de départ (H66). La manière dont le premier joueur est choisi n’est pas indiquée dans les lignes du registre disponibles.

> **Prouvé.** Les deux messages figurent dans le texte du client, et des enregistrements les montrent pendant le remplacement.　[H66](../en/TESL_Solo_2023.html) · [E33](TESL_client_strings.txt) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s)

**103.2** Avant le premier tour, chaque joueur peut choisir une fois un nombre quelconque de cartes de départ à remplacer. Il est permis de garder toute la main.

> **Prouvé.** Des enregistrements et le texte du client montrent le remplacement des cartes choisies et le bouton Garder la main.　[H66](../en/TESL_Solo_2023.html) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s) · [E33](TESL_client_strings.txt)

**103.2a** Le remplacement de la main de départ est limité dans le temps : le client affiche “Time remaining”. Depuis la version 2.6, ce minuteur est désactivé dans les Challenge Matches. Voir 107.2.

> **Prouvé.** Le texte du minuteur est dans le fichier du client, et le changement de la version 2.6 est une note de patch. Les durées des minuteurs ne sont pas données.　[E33](TESL_client_strings.txt) · [E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538)

**103.2b** Depuis la version 2.2.1, une carte écartée lors du remplacement ne peut pas être repiochée au cours du même remplacement. Une autre copie de cette carte qui se trouvait dans le deck peut être piochée.

> **Prouvé.** Affirmé par la note de patch 2.2.1. Contredit par le souvenir d’un joueur : E239.　[E48](https://en.uesp.net/wiki/Legends:Patch/2.2.1) · [E350](https://discord.com/channels/186207370303504384/186207370303504384/226109422676475905) · [E239](https://discord.com/channels/186207370303504384/186207370303504384/525753460885553164) · [E72](https://discord.com/channels/186207370303504384/620315959730765846/632626131484278816)

**103.3** Le second joueur reçoit l’Anneau de magie avec trois utilisations. Voir 106.3.

> **Prouvé.** Un article officiel donne au second joueur un anneau avec trois utilisations, et des enregistrements le montrent.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [H66](../en/TESL_Solo_2023.html) · [E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s)

**103.4** Chaque joueur effectue aussi la pioche normale à son premier tour. Voir 500.

> **Prouvé.** Les développeurs affirment que chaque joueur pioche une carte au premier tour.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

### 104. Fin de la partie

**104.1** Dans une partie à deux joueurs, la victoire de l’un des joueurs met fin à la partie. La victoire peut être due à la défaite de l’adversaire ou à un effet qui accorde directement la victoire.

> **Prouvé.** Des enregistrements montrent la partie se terminant par une victoire. Les victoires directes proviennent de textes de cartes cités par le wiki de référence.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.1a** Si un joueur capitule, la partie se termine par la victoire de l’adversaire, quelles que soient la santé du joueur qui capitule et la protection de Vivec.

> **Prouvé.** Le code du client met fin immédiatement à une partie capitulée et ne vérifie pas la protection contre la défaite ; le client a un texte pour une partie capitulée (E33). La partie sur Vivec repose sur le code ; un enregistrement concorde avec elle mais ne montre pas la cause (E32).　[CC05](TESL_client_code.txt) · [E33](TESL_client_strings.txt) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5)

**104.1b** Si un joueur est déconnecté et ne se reconnecte pas avant que trois de ses propres tours soient passés, le client capitule la partie à la place de ce joueur, et l’adversaire gagne. Les développeurs l’affirment depuis la version 2.5. Par déduction à partir d’un seul enregistrement, la protection de Vivec ne l’empêche pas.

> **Prouvé.** Une note de patch affirme la capitulation automatique après trois tours. La partie sur Vivec est déduite.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E402](TESL_sources.html#E402) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E294](https://discord.com/channels/186207370303504384/186207370303504384/507876571349254144)

> **Remarque.** Le client peut aussi déconnecter un joueur pour inactivité (E41).

**104.2** Un joueur gagne la partie pour l’un des motifs suivants, en dehors de la capitulation prévue en 104.1a et de la capitulation automatique prévue en 104.1b.

> **Déduit.** Introduction éditoriale à la liste des motifs de victoire.

**104.2a** L’adversaire perd la partie, et le joueur ne la perd pas en même temps. Voir 104.3. Si la condition de défaite est remplie pour les deux joueurs en même temps, 104.6 s’applique.

> **Prouvé.** Des enregistrements montrent un joueur qui gagne quand l’adversaire seul perd.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s)

**104.2b** Un effet est exécuté qui ordonne à ce joueur de gagner la partie. Une telle victoire n’exige pas que la condition de défaite de l’adversaire soit d’abord remplie.

> **Prouvé.** Le code du client a un effet qui fait gagner la partie ; un texte de carte cité par le wiki de référence dit “you win the game” (H24). Aucun enregistrement d’une telle victoire ne figure au registre.　[CC05](TESL_client_code.txt) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H24](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/)

**104.3** Un joueur perd la partie dans les cas suivants, à moins que ce résultat ne soit empêché.

> **Déduit.** Introduction éditoriale à la liste des cas de défaite.

**104.3a** La santé du joueur est égale ou inférieure à zéro.

> **Prouvé.** Des enregistrements montrent un joueur qui perd avec une santé égale ou inférieure à zéro.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis)

**104.3b** Si un joueur doit piocher une carte dans un deck vide et qu’au moment de cette tentative il n’a aucune rune intacte, sa santé est réduite à zéro et 104.3a s’applique. Un deck vide ne cause pas à lui seul une défaite. Voir 701.

> **Prouvé.** Des enregistrements montrent la santé qui tombe à 0 lors d’une pioche dans un deck vide sans runes. Le code du client et le wiki de référence concordent.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis) · [CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**104.4** L’effet de Vivec protège son contrôleur contre la défaite selon 104.3 tant que la compétence de Vivec est en vigueur et que ce joueur contrôle au moins une créature ayant l’état Exalté. Le texte de la carte est plus large : “you can’t lose the game”. Les limites de la protection face à une victoire directe de l’adversaire sont données en 104.4d.

> **Prouvé.** Le texte de la carte accorde la protection avec une créature Exaltée, et des enregistrements montrent la partie qui continue sous cette protection.　[X11](https://legends-decks.com/archives/29387) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**104.4a** La condition peut être remplie par Vivec lui-même ou par une autre créature. La présence d’une compétence d’Exaltation sur une carte sans l’obtention de l’état Exalté ne suffit pas. Voir 804.1.

> **Prouvé.** Le texte de la carte exige n’importe quelle créature Exaltée. Une note de patch mentionne aussi Vivec avec une autre créature Exaltée.　[X11](https://legends-decks.com/archives/29387) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Exemple.** Dans la solution du casse-tête D08, un joueur ayant 1 point de santé et Vivec en jeu paie d’abord l’Exaltation de Gardien d'Enamor, puis joue Alit affligé et continue la partie.

**104.4b** La protection préserve la possibilité de continuer la partie avec une santé non positive. Le joueur subit toujours les dégâts, et sa santé peut être négative.

> **Prouvé.** Des enregistrements montrent une santé négative sous la protection ; des notes de patch et un article d’assistance disent de même.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [N07](https://web.archive.org/web/20200921181740id_/https://help.bethesda.net/app/answers/detail/a_id/43060/~/why-did-i-lose-a-match-when-my-opponent-had-negative-health-in-the-elder) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s)

**104.4c** Si la protection a pris fin et que la santé du joueur ne dépasse toujours pas zéro, 104.3a s’applique. De nouveaux dégâts ne sont pas nécessaires pour cela.

> **Prouvé.** Un enregistrement montre la défaite immédiate quand la créature protectrice est volée alors que la santé est négative, sans nouveaux dégâts.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E252](https://discord.com/channels/186207370303504384/186207370303504384/548040814551629824) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**104.4d** La protection contre la défaite n’empêche pas le contrôleur de Vivec de gagner. Elle n’empêche pas non plus une victoire directe de l’adversaire selon 104.2b. Pour Unifiez les Maisons, un joueur qui a testé la paire et un joueur qui a perdu une partie de cette façon le rapportent. Pour Jarl Balgruuf, il y a aussi un joueur qui l’a testé et un joueur qui a perdu. Pour Le temps manque !, le wiki de référence l’affirme. Il n’existe pas d’enregistrements.

> **Déduit.** Repose sur des témoignages de joueurs, le wiki de référence et une solution de casse-tête écrite. Il n’existe pas d’enregistrements.　[H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [H80](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [H20](https://en.uesp.net/wiki/Legends:Vivec) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Exemple.** A a −2 points de santé, Vivec est en vigueur. A peut gagner par une attaque normale si B perd. Si B remplit la condition de la carte Unifiez les Maisons, B gagne. Si B retire au contraire la compétence du seul Vivec par un Silence, A perd selon 104.3a en l’absence d’une autre protection.

**104.4e** Depuis la version 2.15, le déclenchement de la carte Le cœur mécanique n’annule pas la protection de Vivec. Si la santé retombe à zéro et que les conditions de 104.4 sont toujours remplies, le joueur continue la partie. Avant 2.15, le joueur pouvait perdre dans ce cas.

> **Prouvé.** La note de patch 2.15 corrige la défaite avec un Vivec actif après Le cœur mécanique. Il n’existe pas d’enregistrement.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

**104.4f** Depuis la version 2.9, Le cœur mécanique invoqué alors que la santé de son contrôleur est égale ou inférieure à 0 sous la protection de Vivec se déclenche immédiatement.

> **Prouvé.** La note de patch 2.9 affirme le déclenchement immédiat. Il n’existe pas d’enregistrement de la version 2.9 ou d’une version ultérieure.　[H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [E309](https://discord.com/channels/186207370303504384/186207370303504384/429697537864368138)

**104.5** Les conditions des cartes qui accordent directement une victoire sont vérifiées au moment qu’elles précisent.

> **Déduit.** Généralisation éditoriale à partir des cartes qui font gagner.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.5a** Unifiez les Maisons vérifie, au moment où l’action est exécutée, si les cinq attributs sont tous représentés parmi les cartes en jeu du joueur qui l’a jouée. Si c’est le cas, ce joueur gagne. Voir 105 et 403.

> **Déduit.** Le texte de la carte n’est connu que par un catalogue de cartes ; un joueur et une solution de casse-tête écrite concordent. Il n’existe pas d’enregistrement.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**104.5b** Jarl Balgruuf vérifie au début du tour de son contrôleur si les rangées de ce joueur sont pleines. Si c’est le cas, ce joueur gagne. Remplir les rangées pendant un tour ne donne pas à lui seul la victoire. Voir 402.2.

> **Déduit.** Le texte de la carte n’est connu que par un catalogue de cartes ; un joueur rapporte une telle défaite. Il n’existe pas d’enregistrement.　[W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/)

**104.6** Si un même effet réduit simultanément la santé des deux joueurs à zéro ou moins, la protection en vigueur est appliquée à chaque joueur séparément. Si un seul joueur tombe sous la condition de défaite, 104.2a s’applique.

> **Déduit.** Généralisation éditoriale. L’application de la protection à chaque joueur séparément n’a pas été observée directement.

**104.6a** Si les deux joueurs tombent sous la condition de défaite, le joueur dont la santé après l’effet est la plus basse perd. À santé égale, le joueur dont l’effet a provoqué cela gagne, si cela s’est produit pendant le tour de ce joueur.

> **Prouvé.** Des enregistrements montrent à la fois le cas inégal et le cas d’égalité pendant le tour du joueur qui agit. Contredit par le souvenir d’un joueur : E13.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E122](https://www.youtube.com/watch?v=Ij8XlyH-DPs&t=159s) · [E121](https://www.youtube.com/watch?v=0TBHAIveT7U&t=234s) · [X09](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [E278](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E13](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/)

> **Exemple.** Client 2.10–2.11, tour de A. A, avec 2 points de santé, joue Alit affligé contre B, qui a 2 points de santé. Les deux ont 0, A gagne. Si A avait 1 point de santé, après Alit affligé, A a −1 contre 0, et A perd.

**104.7** Le client a des textes qui nomment la raison d’une défaite. Ils distinguent la défaite causée par l’adversaire, la pénurie de cartes, le manque de temps et la capitulation.

> **Prouvé.** Les textes de défaite sont dans le fichier de localisation du client. On n’a pas observé quand chacun est affiché.　[E33](TESL_client_strings.txt)

**104.7a** Le client a aussi un texte pour une partie qui se termine par un match nul : “The game ended in a draw.” Aucune partie avec ce résultat n’a été observée, et il n’est pas établi quand le client utilise ce texte. Voir 104.6 et B-935.

> **Prouvé.** Le texte du match nul est dans le fichier de localisation du client. Aucune partie avec un écran de match nul n’a été observée.　[E33](TESL_client_strings.txt)

### 105. Attributs

**105.1** Le jeu compte cinq attributs — Force, Intelligence, Volonté, Agilité et Endurance. Une carte neutre n’ajoute aucun attribut.

> **Prouvé.** Le glossaire du client nomme les cinq attributs. Qu’une carte neutre n’en ajoute aucun découle de son entrée sur les cartes Neutres.　[N22](TESL_client_strings.txt) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [W06](https://legends-decks.com/archives/29048) · [E428](https://discord.com/channels/915948762638221362/915948762638221366/1102729898285617202)

**105.2** Si un effet exige la présence de chaque attribut, on détermine l’ensemble réuni des attributs des cartes admissibles. Il suffit que chaque attribut soit représenté une fois.

> **Déduit.** Généralisé à partir de la carte Unifiez les Maisons, dont le texte demande au moins une carte de chaque attribut.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**105.2a** Une carte à plusieurs attributs représente chacun d’eux. Plusieurs cartes d’un même attribut ne remplacent pas un attribut manquant.

> **Déduit.** Repose sur le wiki de référence, le témoignage d’un joueur et une solution de casse-tête écrite.　[W06](https://legends-decks.com/archives/29048) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**105.2b** Pour Unifiez les Maisons, on compte les créatures, les objets équipés et les supports du joueur concerné. Les cartes de la main, du deck et de la défausse ne comptent pas.

> **Déduit.** Repose sur le wiki de référence, le témoignage d’un joueur et une solution de casse-tête écrite. Il n’existe pas d’enregistrement.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W09](https://tesl-decks.com/en/cards/heavy-battleaxe-hX)

> **Exemple.** Dans le casse-tête D09, quatre attributs sont représentés par des créatures, et la Force est apportée par Hache d'armes lourde sur Spectre de réminiscence. Si l’unique source de Force est retirée avant que l’action soit exécutée, la condition de 104.5a ne sera pas remplie.

### 106. Magie et coût

**106.1** La magie actuelle détermine la quantité de magie que le joueur peut dépenser à présent. La magie maximum détermine le rétablissement normal de la magie actuelle.

> **Déduit.** Le glossaire du client dit que la magie est dépensée pour payer les coûts et que la magie maximum augmente à chaque tour. Le reste est une définition éditoriale.　[N22](TESL_client_strings.txt) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A)

**106.2** Au début de son tour, le joueur augmente sa magie maximum normale de 1 jusqu’à 12 et rétablit sa magie actuelle au maximum. La magie restante du tour précédent ne s’ajoute pas à cette valeur.

> **Prouvé.** Un enregistrement montre l’augmentation de 1 et le rétablissement ; un article d’assistance confirme que l’augmentation s’arrête après le douzième tour. La perte du reliquat est déduite.　[H66](../en/TESL_Solo_2023.html) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**106.2a** L’effet d’une carte peut porter la magie maximum au-delà de 12.

> **Prouvé.** Un article d’assistance dit que les effets de cartes peuvent porter ce nombre au-delà du maximum ; des enregistrements montrent 13 à 16.　[N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [E186](https://www.youtube.com/watch?v=GKZKrZBm92k&t=3471s) · [E197](https://discord.com/channels/186207370303504384/186207370303504384/809398874263257108)

**106.3** Un joueur peut, une fois à chacun de ses propres tours, dépenser une utilisation de l’Anneau de magie pour gagner 1 point de magie supplémentaire pour ce tour. L’anneau n’occupe pas d’emplacement de support. La magie maximum normale ne change pas dans ce cas : la magie actuelle peut se retrouver au-dessus du maximum.

> **Prouvé.** Des enregistrements et des textes officiels montrent les utilisations, la magie supplémentaire et l’absence d’emplacement de support. La limite d’une fois par tour n’est pas affirmée directement.　[H66](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [E460](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0)

> **Exemple.** Au quatrième tour du second joueur, après une utilisation de l’anneau, le client affiche la magie sous la forme “5/4”. Le moment de l’activation n’est pas à l’image ; le résultat est visible.

**106.4** Pour payer le fait de jouer une carte, on utilise le coût en vigueur, modifications comprises. Le paiement supplémentaire de l’Exaltation est régi par la règle 804.1.

> **Déduit.** Généralisé à partir de cartes isolées et d’une rangée où un coût modifié est utilisé. Aucune source n’énonce la règle générale.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [E446](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E256](https://discord.com/channels/186207370303504384/186207370303504384/566944494398734356)

> **Remarque.** Depuis la version 2.14, jouer Soulrest Marshal plusieurs fois de suite ne cumule plus ses réductions de coût (E164).

> **Remarque.** L’Anneau de magie ne peut pas être détruit par les effets qui retirent des supports et ne déclenche pas les cartes qui tiennent compte des supports (E460).

### 107. Minuteur de tour et connexion

**107.1** Dans une partie contre un autre joueur, un tour est limité dans le temps, sauf au premier tour de chaque joueur (107.1a) et dans une partie Friend Challenge sans minuteur (107.1b). Quand le temps s’épuise, le client avertit le joueur et affiche les secondes restantes. Quand il est écoulé, le tour se termine.

> **Prouvé.** Des textes de minuteur du client et des notes de patch affirment l’existence d’un minuteur de tour. Que le tour se termine de lui-même à l’expiration du temps est déduit ; les développeurs ne donnent aucune durée.　[E33](TESL_client_strings.txt) · [E42](https://en.uesp.net/wiki/Legends:Patch/2.11) · [E449](https://web.archive.org/web/20191207080729id_/https://legends.bethesda.net/en/article/3ysg6x1KyQCIeKUe0cg0Gu/game-update-1-67-patch-notes) · [E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E183](https://www.youtube.com/watch?v=GKZKrZBm92k&t=7567s)

**107.1a** Le minuteur de tour n’est jamais actif au premier tour de l’un ou l’autre joueur.

> **Déduit.** Les développeurs ne le disent que pour Friend Challenge. Pour les autres modes, c’est une conclusion, et les paroles de joueurs vont à son encontre (E280, E79, E146).　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538) · [E79](https://discord.com/channels/186207370303504384/210450466914566144/447355661702135808) · [E146](https://discord.com/channels/186207370303504384/186207622909788161/479750199657627676)

**107.1b** Dans une partie Friend Challenge, le minuteur de tour n’est utilisé que s’il a été activé à la création de la partie. L’option existe depuis la version 1.72.0.

> **Prouvé.** Des notes de patch des développeurs et le texte de l’option dans le client ; un article d’assistance confirme qu’il n’y avait pas de minuteur auparavant.　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [N14](https://web.archive.org/web/20200921181606id_/https://help.bethesda.net/app/answers/detail/a_id/35439/~/why-do-the-turn-timers-not-work-when-playing-a-friend-in-the-elder-scrolls%3A) · [E33](TESL_client_strings.txt) · [E412](https://discord.com/channels/186207370303504384/212992054526083072/1182402241341161482)

**107.1c** Depuis la version 2.11, une carte envoyée en jeu depuis la main mais qui n’a pas atteint le plateau quand le minuteur expire retourne dans la main. Depuis la version 2.1, l’invite à choisir une créature à sacrifier disparaît si aucune créature n’est choisie avant l’expiration du minuteur.

> **Prouvé.** Notes de patch des développeurs des versions 2.11 et 2.1, rapportées par UESP et retrouvées dans les actualités Steam. Pas d’enregistrement.　[E42](https://en.uesp.net/wiki/Legends:Patch/2.11)

**107.2** Le remplacement de la main de départ et la décision sur une carte avec Prophétie piochée pour une rune détruite ont leurs propres limites de temps. Depuis la version 2.6, le minuteur du remplacement est désactivé dans les Challenge Matches (103.2a). La Prophétie de l’adversaire ne raccourcit pas le minuteur de tour du joueur actif.

> **Prouvé.** Des notes des développeurs et des textes du client nomment ces minuteurs et ces correctifs ; pas de durées. La dernière phrase est contredite par les paroles de joueurs : E193.　[E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [E33](TESL_client_strings.txt) · [E193](https://discord.com/channels/186207370303504384/186207370303504384/649303389917675562)

**107.3** Dans le client antérieur à 2.0, un joueur qui laissait s’écouler un tour entier disposait de moins de temps à ses tours suivants. Cela repose sur une note de patch et le témoignage d’un joueur ; il n’existe pas de source pour le client ultérieur.

> **Déduit.** Une note de patch mentionne un minuteur distinct pour un joueur AFK ; qu’il soit plus court vient des paroles de joueurs. Pas d’enregistrement.　[E38](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E43](https://steamcommunity.com/app/364470/discussions/0/2425614539590860096/) · [E406](https://discord.com/channels/186207370303504384/186207370303504384/212675180193906688) · [E353](https://discord.com/channels/186207370303504384/186207370303504384/227163048882733088)

**107.4** Si un joueur perd la connexion, la partie continue, et l’adversaire voit “Waiting for opponent to reconnect...”. Un joueur qui revient poursuit la même partie. Si le joueur ne revient pas avant que trois de ses propres tours soient passés, 104.1b s’applique.

> **Prouvé.** Note des développeurs sur la capitulation automatique, texte du client et un enregistrement de l’écran d’attente. Le retour dans la même partie repose en partie sur le récit d’un joueur.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E33](TESL_client_strings.txt) · [E227](https://discord.com/channels/186207370303504384/186207370303504384/631573534056906762)

**107.5** Depuis la version 2.13, une carte dans la main de l’adversaire que les deux joueurs connaissent déjà est montrée face visible aussi longtemps qu’elle reste dans cette main.

> **Prouvé.** Note de patch des développeurs de la version 2.13. Pas d’enregistrement.　[E45](https://en.uesp.net/wiki/Legends:Patch/2.13) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

### 108. Arena et Gauntlet

**108.1** Arena et Gauntlet sont des modes au sens de 100.2. Un joueur y joue un parcours : plusieurs parties à la suite avec un deck conservé d’une partie à l’autre. Dans chaque partie, les présentes règles s’appliquent, sauf là où le mode en dispose autrement.

> **Prouvé.** Des articles officiels décrivent des parcours avec un seul deck. Que les présentes règles s’appliquent à l’intérieur de chaque partie est un énoncé éditorial.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder)

**108.2** Un deck d’Arena est construit au début du parcours. Le joueur choisit l’une des trois classes proposées puis, encore et encore, l’une des trois cartes proposées, jusqu’à ce que le deck compte 30 cartes. En Versus Arena, les trois cartes sont de même rareté. Le deck est utilisé jusqu’à la fin du parcours. Les limites de taille de 201 ne s’y appliquent pas.

> **Prouvé.** Des articles officiels donnent le choix de la classe et les choix d’une carte sur trois jusqu’à 30 cartes. La même rareté et l’usage pendant tout le parcours reposent principalement sur le wiki.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E390](https://web.archive.org/web/20201109034713/https://legends.bethesda.net/en/article/67ZaA0Ht3G82CGOoMAcsEU/morrowind-comes-to-arena) · [E392](https://web.archive.org/web/20201108013532/https://legends.bethesda.net/en/article/3szThclff23G9s3HWPRXUf/the-alliance-war-comes-to-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena) · [E484](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682864512)

**108.3** En Versus Arena, les parties sont jouées contre d’autres joueurs. Le parcours se termine à la septième victoire ou à la troisième défaite.

> **Prouvé.** Des articles officiels nomment le parcours à 7 victoires et la fin après trois défaites ; le wiki affirme la même chose. Pas d’enregistrement.　[E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder) · [E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E463](https://web.archive.org/web/20261214224229id_/https://bethesda.net/en-EU/news/the-elder-scrolls-legends-enter-the-chaos-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena)

**108.4** En Solo Arena, les parties sont jouées contre des adversaires contrôlés par le client : huit adversaires et un boss final. Le parcours se termine à la troisième défaite ou par une victoire contre le boss. Après chaque victoire, le joueur ajoute au deck l’une des trois cartes proposées.

> **Prouvé.** Un article officiel sur la bêta donne huit adversaires, un boss, trois défaites et la carte ajoutée ; le wiki concorde pour la suite.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E58](https://en.uesp.net/wiki/Legends:Solo_Arena)

**108.5** Un Gauntlet est un événement auquel un joueur participe avec un deck construit à l’avance et utilisé pendant tout l’événement. Un événement peut modifier la taille minimum du deck, le nombre de copies d’une carte, l’ensemble des cartes autorisées, les valeurs de départ et les rangées.

> **Prouvé.** Des annonces officielles d’événements donnent le deck personnel et chacun des types de changements énumérés.　[E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E388](https://web.archive.org/web/20200925015050/https://legends.bethesda.net/en/article/53av8yRncmXuhnlsJrLamP/the-micro-gauntlet-begins-november-29) · [E495](https://web.archive.org/web/20200311203145id_/https://legends.bethesda.net/en/article/1V2lvoCObkMhpGypPSp55u/skyrim-gauntlet) · [E488](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861319) · [E497](https://web.archive.org/web/20200921220055id_/https://legends.bethesda.net/en/article/7kdLK3M63nyXOuFglxDMXc/mage-tower-gauntlet) · [E59](https://en.uesp.net/wiki/Legends:Gauntlet)

> **Remarque.** La durée d’un parcours dépend de l’événement : par exemple, 9 victoires ou 3 défaites, 7 victoires ou 3 défaites, ou 12 matchs (E385, E386, E384).

## 2. Cartes et caractéristiques

### 200. Nom de carte et exemplaire de carte

**200.1** Un nom désigne une carte, mais plusieurs cartes portant le même nom peuvent avoir des objets, des modificateurs et des dégâts subis différents.

> **Déduit.** Énoncé éditorial ; aucune source ne le formule ainsi. La description par un joueur d’une copie sans objets ne fait que concorder avec lui.　[Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/)

**200.2** Si un effet invoque une créature par son nom, les bonus d’un autre exemplaire du même nom ne sont pas reportés sur la carte invoquée. Pour une copie, voir 706.2.

> **Déduit.** Conclusion éditoriale ; aucune des sources citées n’affirme qu’une invocation par le nom ignore les bonus d’un autre exemplaire.

### 201. Composition du deck

**201.1** Un deck construit normal compte de 50 à 100 cartes. Les cartes neutres et les cartes de deux attributs au plus sont autorisées, sauf dans le cas de 201.2.

> **Prouvé.** Des articles officiels et des notes de patch donnent de 50 à 100 cartes et la limite d’attributs.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&)

**201.2** Une carte à trois attributs permet d’utiliser leur combinaison. Un tel deck compte de 75 à 100 cartes.

> **Prouvé.** Annonce officielle de Houses of Morrowind : un deck à trois attributs exige au moins 75 cartes, le maximum est de 100.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind)

**201.3** Un deck peut contenir jusqu’à trois copies d’une même carte. Pour une carte marquée Unique, la limite est d’une.

> **Prouvé.** Des articles officiels sur la construction de deck donnent trois copies, et une pour Unique.　[B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [E387](https://web.archive.org/web/20200921220057/https://legends.bethesda.net/en/article/3xZdI9tlPb2r09VZSK49tB/double-up-for-the-twin-gauntlet-november-8)

**201.3a** La vérification de 201.3 s’applique à la construction du deck. Elle n’interdit pas de créer une copie supplémentaire pendant une partie.

> **Déduit.** Découle de textes de cartes qui créent des copies, comme Therana ; aucune source n’énonce la règle générale.　[BT04](https://tesl-decks.com/en/cards/therana-qt) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building)

### 202. Puissance et santé

**202.1** La puissance d’une créature détermine ses dégâts de combat normaux. La santé d’une créature détermine la quantité de dégâts qu’elle peut encore supporter.

> **Prouvé.** Le glossaire du client définit ainsi la puissance et la santé.　[N22](TESL_client_strings.txt) · [U04](https://en.uesp.net/wiki/Legends:Creatures) · [E34](TESL_client_strings.txt)

**202.1a** Dans le client tardif, la puissance, la santé et le coût d’une carte s’arrêtent à 999, et la santé d’un joueur s’arrête aussi à 999.

> **Prouvé.** Code du client des versions 2.5.2 et 2.17.0 ; des captures d’écran montrent une carte au coût de 999 et des créatures à 999/999. La limite de la santé du joueur repose sur le seul code.　[CC07](TESL_client_code.txt) · [P05](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [E196](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E88](https://discord.com/channels/186207370303504384/395334200053465088/1555332339536756797)

**202.2** Les dégâts réduisent la santé actuelle. Une modification de la santé maximum et le fait d’infliger des dégâts sont des événements différents. Voir 704.1.

> **Prouvé.** Le code du client sépare les dégâts des modifications de la santé maximum, et le glossaire du client et le wiki concordent.　[CC06](TESL_client_code.txt) · [E34](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**202.3** La notation +X/+Y modifie la puissance de X et la santé de Y. La première valeur concerne la puissance, la seconde la santé.

> **Déduit.** Explication éditoriale de la notation utilisée dans les textes des cartes et les textes officiels ; aucune source citée ne définit l’ordre.　[E464](https://web.archive.org/web/20161222102713id_/https://legends.bethesda.net/articles/exploring-the-chaos-arena?locale=en) · [BT09](https://tesl-decks.com/en/cards?role=draw.discard)

### 203. Cartes doubles

**203.1** Une carte double compte pour une seule carte dans le deck. Après une pioche normale, ses moitiés deviennent des cartes indépendantes en main.

> **Prouvé.** Un enregistrement montre une carte double piochée qui se sépare en deux cartes. Qu’elle compte pour une seule carte dans le deck est déduit.　[E120](https://www.youtube.com/watch?v=WhqOlILrnzM&t=468s) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**203.1a** Dans le deck, le coût d’une carte double est égal à la somme des coûts de ses deux moitiés.

> **Prouvé.** Le glossaire du client le dit ; un joueur a dit la même chose en 2019.　[N23](TESL_client_strings.txt) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

**203.2** Si un effet modifie ou défausse la paire avant qu’elle ne se sépare, le résultat de l’effet peut s’appliquer à la paire entière. Après la séparation, choisir une moitié ne choisit pas à lui seul l’autre.

> **Déduit.** Découle de paroles de joueurs et d’un correctif officiel pour la défausse d’une moitié ; aucune source n’énonce la règle générale.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [E231](https://discord.com/channels/186207370303504384/186207370303504384/1049908145302032424) · [E246](https://discord.com/channels/186207370303504384/186207370303504384/602124428729516034) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

> **Exemple.** Avec neuf cartes en main, piocher une carte double peut laisser onze cartes en main. Voir 700.3.

## 3. Types de cartes

### 300. Dispositions générales

**300.1** Les principaux types de cartes sont Créature, Action, Objet et Support. Le type d’une carte détermine la manière dont elle est normalement utilisée.

> **Prouvé.** Le glossaire du client énumère ces quatre types.　[N22](TESL_client_strings.txt) · [U03](https://en.uesp.net/wiki/Legends:Card_Types) · [E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes)

**300.2** Le type d’une carte et ses attributs sont vérifiés séparément. Le mot “card” couvre tous les types applicables, sauf si la condition est restreinte.

> **Déduit.** Convention éditoriale de lecture ; aucune source ne l’affirme.

### 301. Créatures · Créature

**301.1** Une créature en jeu occupe un emplacement du côté de son contrôleur dans une rangée. Voir 402.

> **Prouvé.** Des notes de patch officielles sur les rangées pleines et le wiki montrent que les créatures occupent des emplacements dans les rangées.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E60](https://en.uesp.net/wiki/Legends:Lanes) · [U05](https://en.uesp.net/wiki/Legends:Lanes)

**301.2** Quand une créature est jouée, elle est invoquée. Si la créature a une compétence Invoquer, celle-ci est exécutée selon les règles 601 et 605.

> **Prouvé.** Des notes de patch officielles parlent de compétences Invoquer et distinguent le fait de jouer de l’invocation. Aucun texte unique ne le définit.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**301.3** Une créature peut attaquer sous réserve de 503. Elle peut devenir le porteur d’un objet selon 303.

> **Prouvé.** Les textes de refus du client concernent les attaques de créatures, et des notes officielles parlent d’objets sur des créatures.　[E35](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**301.4** Certains textes de cartes nomment un groupe de types de créatures. Animal couvre Bête, Poisson, Mammouth, Vasard, Netch, Reptile, Ragnard, Araignée et Loup. Mort-vivant couvre Momie, Squelette, Esprit et Vampire.

> **Prouvé.** Le glossaire du client donne les deux listes mot pour mot ; une note de patch concorde sur une partie d’Animal.　[E34](TESL_client_strings.txt) · [E443](https://web.archive.org/web/20170709135510id_/https://legends.bethesda.net/articles/game-update-164-patch-notes?locale=en)

> **Remarque.** Une créature peut avoir plus d’un type de créature (E514).

### 302. Actions · Action

**302.1** Quand une action est jouée, ses instructions sont exécutées. L’invocation, les dégâts infligés, la pioche et les autres événements qu’elles mentionnent sont vérifiés séparément.

> **Prouvé.** Des enregistrements montrent des actions jouées qui exécutent leurs instructions. La vérification séparée de chaque événement est déduite.　[H63](../en/TESL_Solo_2023.html) · [E08](https://www.youtube.com/watch?v=2SIWvQpLsJA)

**302.2** Le fait de jouer une action et l’exécution de son effet peuvent déclencher des compétences différentes. Voir 602–604.

> **Prouvé.** Des notes officielles séparent le fait de jouer une carte des événements que produit son effet et leur donnent des déclencheurs différents.　[A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364)

### 303. Objets · Objet

**303.1** Quand un objet est joué normalement, le joueur choisit une créature admissible et l’équipe de cet objet.

> **Prouvé.** Le glossaire du client dit qu’une créature s’équipe d’un objet quand l’objet est joué. Que le joueur choisisse la créature est commun à toutes les sources mais n’y est pas affirmé.　[N22](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [U16](https://en.uesp.net/wiki/Legends:Expertise) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**303.2** Le porteur reçoit les modifications de caractéristiques, les traits et les compétences indiqués. L’objet n’occupe pas d’emplacement séparé dans la rangée.

> **Prouvé.** Le glossaire du client dit que le porteur reçoit les bonus de caractéristiques et les Traits. Qu’il reçoive aussi d’autres compétences, et qu’un objet n’occupe aucun emplacement de rangée, est déduit.　[N22](TESL_client_strings.txt) · [E514](https://web.archive.org/web/20201109032933id_/https://bethesda.net/community/topic/137621/game-update-68-patch-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [CC12](TESL_client_code.txt)

**303.2a** Si le texte d’un objet dit que c’est le porteur qui inflige les dégâts, la source de ces dégâts est la créature. Voir 603.2.

> **Déduit.** Des notes officielles sur l’état du porteur et un correctif des dégâts d’un objet vont dans ce sens mais n’énoncent pas la règle.　[E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

**303.3** Pour le fait de jouer un objet sur une rangée vide avec Mobiliser, voir 805.2.

> **Déduit.** Renvoi éditorial ; le glossaire du client ne fait que nommer Mobiliser parmi les traits des objets.　[E34](TESL_client_strings.txt) · [PZS17](https://www.elderscrollsportal.de/almanach/Legends%3AMobilisieren_f%C3%BCr_den_Krieg)

### 304. Supports · Support

**304.1** Un support joué occupe l’un des quatre emplacements de support de son contrôleur. Il n’utilise aucun emplacement dans l’une ou l’autre des rangées.

> **Prouvé.** La note de patch officielle de la version 60 réduit les emplacements de support de six à quatre.　[E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**304.1a** Si les quatre emplacements de support sont occupés, quand un nouveau support est joué, le joueur choisit l’un de ses propres supports à sacrifier. Le nouveau support occupe l’emplacement libéré.

> **Prouvé.** Un enregistrement du client d’origine montre le choix d’un support à sacrifier et le nouveau qui prend son emplacement.　[H63](../en/TESL_Solo_2023.html) · [E89](https://discord.com/channels/186207370303504384/542218194434129930/544044199016661012)

> **Remarque.** La fenêtre de choix du support à sacrifier a un bouton Cancel (H63).

**304.2** Les compétences avec Activer sont utilisées au choix du joueur. Une compétence normale de ce genre peut être utilisée une fois à chacun des propres tours du joueur si les utilisations requises sont disponibles.

> **Prouvé.** Les textes du client disent qu’Activer s’utilise une fois par tour. Les parties sur les propres tours et les utilisations sont déduites.　[E34](TESL_client_strings.txt) · [E35](TESL_client_strings.txt)

**304.3** Une compétence de support avec une condition de déclenchement s’applique quand cette condition est remplie, sans choisir Activer.

> **Déduit.** Généralisé à partir d’un seul enregistrement, où l’Anneau de Namira agit sur sa condition sans Activer.　[H63](../en/TESL_Solo_2023.html)

## 4. Zones et rangées

### 400. Zones

**400.1** Le deck, la main, le plateau et la défausse sont distincts. La position d’une carte détermine quels effets peuvent la désigner.

> **Déduit.** Définition éditoriale des zones, appuyée uniquement par le wiki de référence. Aucune source ne l’énonce comme règle.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U03](https://en.uesp.net/wiki/Legends:Card_Types)

**400.2** Si une compétence nomme explicitement une zone, une carte située dans une autre zone ne répond pas à cette précision.

> **Déduit.** Conséquence éditoriale des définitions des zones. Aucune source ne l’affirme.

### 401. Deck, main et défausse

**401.1** Une pioche normale déplace la carte du dessus du deck vers la main. Les cas particuliers sont donnés en 203, 700 et 701.

> **Déduit.** Les pioches sont vues dans un enregistrement et nommées dans des textes officiels. Aucune source citée ici n’affirme que la carte piochée est celle du dessus.　[H65](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**401.2** Un joueur joue normalement des cartes depuis la main. Si un effet met une carte dans la main d’une autre manière, la condition “draw a card” est vérifiée d’après l’opération indiquée.

> **Déduit.** Le fait de jouer depuis la main est affirmé officiellement. La partie sur la vérification de “draw a card” d’après l’opération est généralisée à partir de textes de cartes.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E508](https://web.archive.org/web/20170204034628id_/https://bethesda.net/community/topic/22977/game-update-1-61-patch-notes) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

**401.3** La défausse contient les cartes qui y ont été mises par destruction, par défausse depuis la main et par d’autres déplacements indiqués. Pour l’Exil et la Consumation, voir 705.

> **Déduit.** Les déplacements par destruction et par défausse reposent sur le wiki de référence. Seul le cas de la main pleine est lu dans le code du client, avec le témoignage d’un joueur.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [CC11](TESL_client_code.txt) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

### 402. Le plateau et les rangées

**402.1** Dans une partie normale, la rangée de gauche est la Rangée de Champ et la rangée de droite la Rangée Ombre. Chaque joueur a son propre côté de chaque rangée.

> **Prouvé.** Textes officiels et un enregistrement : la Rangée Ombre est celle de droite, l’autre rangée normale est la Rangée de Champ.　[E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E35](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**402.1a** La Rangée de Champ n’a aucune règle spéciale. Les rangées spéciales sont utilisées dans les modes de 100.2 ; le client décrit chacune d’elles dans l’infobulle de la rangée.

> **Prouvé.** Le texte du client dit que la Rangée de Champ n’a aucune règle spéciale et donne les textes des rangées spéciales.　[E35](TESL_client_strings.txt) · [E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle)

**402.2** Un côté de rangée accueille quatre créatures. Pour un joueur, une rangée est pleine si les quatre emplacements de son côté sont occupés.

> **Prouvé.** Article officiel : jusqu’à quatre créatures par rangée. Des enregistrements montrent une rangée pleine avec la nouvelle créature dans le quatrième emplacement.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.2a** Quand il est exigé que les deux rangées normales soient remplies, on vérifie les quatre emplacements de chacune. Les créatures de l’adversaire ne sont pas comptées.

> **Déduit.** Découle de la limite de quatre emplacements. Le cas des deux rangées n’est étayé que par le wiki de référence.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**402.3** En jouant une créature dans une rangée pleine, le joueur peut sacrifier l’une de ses créatures de cette rangée pour libérer un emplacement.

> **Prouvé.** Des enregistrements du client d’origine montrent la fenêtre de sacrifice quand une carte est jouée dans une rangée pleine.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.3a** Pour une invocation par un effet, le droit de sacrifier une créature prévu en 402.3 n’est pas accordé automatiquement. Voir 605.4.

> **Déduit.** Aucune source ne l’énonce pour les invocations par un effet en général. Cela est tiré de correctifs de cartes isolées.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

**402.3b** Le choix du sacrifice selon 402.3 peut être annulé avant confirmation : la carte retourne dans la main et aucune magie n’est dépensée. Après le sacrifice, la nouvelle créature prend le dernier emplacement de la rangée et les autres se décalent.

> **Prouvé.** Des enregistrements montrent que l’annulation renvoie la carte sans dépense de magie, et que la nouvelle créature est dans le dernier emplacement.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.4** En entrant dans la Rangée Ombre, une créature sans Garde reçoit normalement la Couverture jusqu’au début du prochain tour de son contrôleur. Pour le choix de la cible d’une attaque, voir 503.3.

> **Prouvé.** Texte de rangée du client, articles officiels, un enregistrement et code du client. Un article de la bêta exclut aussi la Charge (E503).　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E503](https://web.archive.org/web/20160604174928id_/https://legends.bethesda.net/articles/duck-and-cover-lane-strategies?locale=en&)

> **Remarque.** Une créature sans Couverture qui est volée dans la Rangée Ombre n’obtient pas la Couverture (E454).

**402.4a** Une action Transformer sur place ne compte pas comme une nouvelle entrée dans la Rangée Ombre pour l’obtention de la Couverture.

> **Prouvé.** Les développeurs déclarent dans le patch 2.3 que les créatures transformées dans la Rangée Ombre n’obtiennent plus de nouveau la Couverture.　[E470](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2407631646372555052) · [E127](https://www.youtube.com/watch?v=JmSmgePYhis&t=432s) · [E285](https://discord.com/channels/186207370303504384/186207370303504384/491780994521890816) · [E410](https://discord.com/channels/186207370303504384/186207370303504384/210470196048166912)

**402.4b** Quand Langue de miel de la Guilde passe dans la Rangée Ombre à la fin du tour, la Couverture qu’elle reçoit est retirée au début du tour du nouveau contrôleur.

> **Déduit.** La note de patch dit seulement que Langue de miel de la Guilde obtient la Couverture. Le moment où elle prend fin est déduit de la règle générale de la Couverture.　[Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**402.5** Quand une créature se déplace, elle est retirée de la rangée qu’elle occupe et placée dans l’autre rangée. Si elle ne peut pas y être placée parce que ce côté de la rangée est plein, elle reste où elle est, et cela ne compte pas comme un déplacement.

> **Prouvé.** Le glossaire du client énonce la première phrase. La seconde est une généralisation de la note des développeurs du patch 1.69 au sujet d’une seule carte ; un joueur dit la même chose de Prédateur souverain.　[N19](TESL_client_strings.txt) · [E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E223](https://discord.com/channels/186207370303504384/186207370303504384/1113366415441940541)

**402.5a** Une créature qu’un vol place dans l’autre rangée du voleur selon 404.3 compte comme s’étant déplacée.

> **Prouvé.** La note des développeurs du patch 1.68 le dit. Une ligne ultérieure au sujet d’Euraxia Tharn ne dit pas si son vol compte comme un déplacement (A-208).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

### 403. Cartes en jeu

**403.1** Pour vérifier les cartes en jeu d’un joueur, on compte ses créatures en jeu, les objets qu’elles portent et ses supports, à moins que l’effet n’exige un ensemble plus restreint.

> **Déduit.** Généralisé à partir du wiki de référence et du récit d’un joueur au sujet de Unifiez les Maisons.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**403.2** Un objet sur une créature peut fournir un attribut pour 105.2b, bien qu’il ne compte pas comme une créature de plus pour 402.2.

> **Déduit.** Repose sur le récit d’un joueur selon lequel un objet équipé a fourni le cinquième attribut.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh)

### 404. Changement de contrôle et vol

**404.1** Quand une créature en jeu est volée, son contrôleur change. S’il y a un emplacement libre, elle reste dans la même rangée.

> **Prouvé.** Le glossaire du client dit qu’une carte volée passe de votre côté de la même rangée ; un article d’assistance concorde. Pour une rangée pleine, voir 404.3.　[N19](TESL_client_strings.txt) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [U19](https://en.uesp.net/wiki/Legends:Steal) · [E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

**404.1a** Une créature volée qui est renvoyée en main va dans la main de son contrôleur actuel. Une créature volée qui est détruite va dans la défausse de ce joueur.

> **Prouvé.** Le code du client renvoie la carte à son propriétaire actuel ; un article et des joueurs disent la même chose. Le glossaire du client dit qu’une carte volée va dans votre défausse quand elle est détruite.　[CC10](TESL_client_code.txt) · [N19](TESL_client_strings.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/) · [E63](https://discord.com/channels/186207370303504384/233312983734943744/571774004222885889) · [E559](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2415540140456756825)

**404.2** Voler une carte du deck la déplace dans la main du voleur. Jouer une telle carte est un événement distinct.

> **Prouvé.** Le glossaire du client dit qu’une carte volée dans le deck va dans la main. La seconde phrase est éditoriale.　[N19](TESL_client_strings.txt) · [U19](https://en.uesp.net/wiki/Legends:Steal)

**404.3** Si votre côté de cette rangée est plein, la créature volée passe dans votre autre rangée. Si cette rangée est pleine elle aussi, le vol ne fait rien et la créature reste chez son contrôleur. La procédure d’occupation d’une rangée pleine lors d’un jeu normal, prévue en 402.3, ne s’applique pas au vol.

> **Prouvé.** La note des développeurs du patch 1.68 le dit pour une seule rangée pleine ; le cas des deux rangées pleines repose sur le code du client et sur des joueurs (E523). Dans le code, l’autre rangée est définie carte par carte. Avant 1.68, la créature restait (N01, E364).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [CC01](TESL_client_code.txt) · [E523](https://discord.com/channels/186207370303504384/186207370303504384/655767166901026816) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

> **Remarque.** Les développeurs écrivent que, depuis le patch 1.68, une créature volée dans une rangée pleine passe dans votre autre rangée (E450) ; en 2.2.1, ils ont corrigé le vol depuis des rangées pleines pour Miraak, Dragonborn, Arrestation, Volonté de Mecinar et Trahison de Chodala (X01).

## 5. Tour et combat

### 500. Début du tour

**500.1** Au début du tour, on applique le rétablissement de la magie selon 106.2, la pioche normale selon 401.1 et les compétences de début de tour applicables.

> **Prouvé.** Les notes de patch officielles nomment la pioche du tour et les effets de début de tour. La partie sur le rétablissement de la magie est ici déduite.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [H65](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**500.2** Maître fabricant d'épées renforce un objet avant la pioche normale. La pioche normale précède les compétences de début de tour qui ajoutent des cartes à la main.

> **Prouvé.** Énoncé par les notes de patch 2.7 et 2.2.1. Contredit pour le client 2.0 avant 2.2.1 par le témoignage d’un joueur : E26.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

**500.3** La Régénération prend effet au début du tour du contrôleur de la créature. Voir 704.3.

> **Prouvé.** Le glossaire du client le dit.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

> **Remarque.** La liste de 500.1 ne fixe pas un ordre complet pour toutes les paires d’événements. Par exemple, l’ordre relatif de la Régénération et de Maître fabricant d'épées n’est pas établi par cette règle.

### 501. Actions du joueur actif

**501.1** Pendant son tour, un joueur peut, dans l’ordre qu’il choisit, jouer des cartes, attaquer, utiliser les compétences Activer disponibles et utiliser l’Anneau de magie.

> **Déduit.** L’ordre libre des actions n’est énoncé ici par aucun texte officiel. Il repose sur le wiki de référence et sur l’observation générale.　[U02](https://en.uesp.net/wiki/Legends:Getting_Started) · [E35](TESL_client_strings.txt) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

**501.1a** Un joueur peut jouer une carte entre deux attaques. Aucune déclaration séparée de tous les attaquants n’est exigée.

> **Déduit.** Aucune source citée ici n’énonce ni ne montre comme règle le fait de jouer une carte entre deux attaques.　[U04](https://en.uesp.net/wiki/Legends:Creatures)

**501.2** Une possibilité accordée pendant le tour de l’adversaire ne s’étend qu’à l’action prévue. Voir 703.

> **Déduit.** Résumé éditorial de la possibilité offerte par la Prophétie. Aucune source n’énonce la limite en général.　[U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**501.3** Un joueur peut terminer son tour même s’il dispose encore d’attaques, de cartes ou de magie.

> **Déduit.** Aucune source citée ici ne l’énonce directement. C’est un énoncé éditorial du jeu ordinaire.

### 502. Fin du tour et Expertise

**502.1** À la fin du tour, l’Expertise vérifie si le joueur a joué au moins une carte de type Action, Objet ou Support pendant ce tour.

> **Prouvé.** Journal des développeurs officiel : l’Expertise agit à la fin de votre tour si vous avez joué une action, un objet ou un support.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2** Chaque compétence d’Expertise applicable se résout une fois pour cette fin de tour, quel que soit le nombre de cartes jouées qui remplissent la condition.

> **Déduit.** La formulation officielle ne dit pas combien de fois. La résolution unique est lue dans la forme de la condition.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2a** Équiper sans jouer un objet ne remplit pas la condition. Avec Mobiliser, le fait de jouer l’objet compte.

> **Déduit.** L’équipement par un effet repose sur le wiki de référence. La partie sur Mobiliser n’a pas de source directe.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower)

**502.3** Si l’Expertise de Langue de miel de la Guilde et celle de Cavalier de la Guilde ou d’Assoiffé de sang de la Guilde sont applicables en même temps, l’échange de Langue de miel de la Guilde a lieu en premier. Ensuite, le changement de contrôle est pris en compte.

> **Prouvé.** Le patch officiel 2.12 place Langue de miel de la Guilde avant Cavalier de la Guilde et Assoiffé de sang de la Guilde.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 503. Attaque et choix de la cible

**503.1** Une créature de puissance positive peut normalement attaquer une fois à chacun des tours de son contrôleur, à partir du premier tour de ce contrôleur après l’invocation.

> **Prouvé.** Les messages de refus du client couvrent l’absence de puissance, une créature tout juste jouée et une attaque déjà utilisée.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E516](https://web.archive.org/web/20181119032538id_/https://legends.bethesda.net/en/article/tk87e42hmScco4s0aEucw/the-elder-scrolls-legends-2-3-patch-notes)

**503.1a** La Charge lève la restriction d’attaque au tour de l’invocation. Les restrictions sur la cible et sur le nombre d’attaques demeurent.

> **Prouvé.** Un enregistrement montre une créature avec Charge qui attaque au tour où elle est jouée. La partie sur les autres limites est déduite.　[E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.1b** L’Entrave interdit d’attaquer pendant toute la durée de l’Entrave. Voir 704.4.

> **Prouvé.** Message du client : les créatures sous Entrave ne peuvent pas attaquer.　[E35](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle)

**503.2** Une cible légale d’une attaque normale est l’adversaire ou une créature ennemie disponible dans la rangée de l’attaquant.

> **Prouvé.** Les messages de refus du client et un article officiel : aucune attaque à travers la barrière de rangée.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.3** Une créature sous Couverture ne peut pas être choisie comme cible d’une attaque. La Couverture ne protège pas à elle seule contre le fait d’être choisie par une action ou une compétence.

> **Prouvé.** Message du client et articles officiels : la Couverture arrête les attaques, mais pas les sorts ni les compétences.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.3a** Une créature avec Garde ne peut pas obtenir la Couverture.

> **Prouvé.** Le glossaire du client le dit, et dans le code du client la Couverture n’est pas ajoutée à une créature avec Garde. Le patch 1.70.1 a corrigé une carte qui donnait la Couverture à une Garde.　[N23](TESL_client_strings.txt) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E373](https://discord.com/channels/186207370303504384/186207370303504384/321207316084948992)

> **Remarque.** Un article sur les decks publié sur le site du jeu et un joueur disent que la Garde donnée à une créature sous Couverture permet de l’attaquer (E465, E373). Aucun enregistrement n’en a été trouvé.

**503.3b** Quand une créature sous Couverture attaque, elle perd la Couverture.

> **Prouvé.** Le glossaire du client le dit. Dans un enregistrement, une créature portant une marque qui ressemble à la Couverture attaque, et la marque a disparu après l’attaque.　[N23](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**503.4** S’il y a une Garde ennemie disponible dans la rangée de l’attaquant, la cible de l’attaque doit être l’une de ces créatures avec Garde.

> **Prouvé.** Message du client “Guards must be attacked” et un guide de la bêta liant la Garde à la rangée.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E465](https://web.archive.org/web/20161213000319id_/https://legends.bethesda.net/articles/wisdom-of-ancients-halls-of-the-dwemer?locale=en) · [E95](https://www.youtube.com/watch?v=4Us9MLKkdxI&t=249s)

> **Exemple.** Une Garde dans la Rangée de Champ n’empêche pas une créature de la Rangée Ombre d’attaquer l’adversaire.

> **Remarque.** Depuis le patch 71, Serpentine Stalker ne peut plus contourner les Gardes pour attaquer dans l’autre rangée (E515).

**503.5** Le client refuse une attaque qui n’est pas permise et en indique la raison. Ses messages couvrent 503.1–503.4 et les cas suivants.

> **Prouvé.** Les messages de refus se trouvent dans le fichier de localisation du client.　[E35](TESL_client_strings.txt)

**503.5a** Une créature ne peut pas attaquer une créature ennemie dans l’autre rangée : “You can’t attack across a lane barrier.” Voir 503.2.

> **Prouvé.** Message du client cité mot pour mot, concordant avec un article officiel.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.5b** Une créature qui a utilisé son attaque pour le tour ne peut pas attaquer de nouveau : “This creature can’t attack again.” Voir 503.1. Un effet peut accorder une attaque supplémentaire.

> **Prouvé.** Message du client. Qu’un effet puisse accorder une attaque supplémentaire est déduit d’une entrée officielle au sujet de Maître des voleurs et de Double frappe.　[E35](TESL_client_strings.txt) · [H14](https://en.uesp.net/wiki/Legends:Patch/1.64)

**503.5c** Certaines créatures ne peuvent pas attaquer l’adversaire, et certaines ne peuvent pas être attaquées : “This creature can’t attack your opponent.”, “This creature can’t be attacked.”

> **Prouvé.** Les messages du client donnent les deux restrictions. Les cartes qui les causent ne sont pas examinées.　[E35](TESL_client_strings.txt)

**503.5d** Depuis la version 2.6, une créature ou un joueur immunisé contre les dégâts ne peut pas être attaqué : “That is immune to damage.” Voir A-415.

> **Prouvé.** Note du patch 2.6 et message du client.　[E55](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E35](TESL_client_strings.txt)

### 504. Dégâts de combat et Affrontement

**504.1** Quand un joueur est attaqué, la créature attaquante lui inflige des dégâts égaux à sa puissance.

> **Prouvé.** Le glossaire du client définit la puissance comme les dégâts infligés au combat ; des enregistrements montrent la santé des joueurs baisser lors des attaques.　[N22](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [U04](https://en.uesp.net/wiki/Legends:Creatures)

**504.2** Quand une créature est attaquée, les participants au combat s’infligent simultanément des dégâts égaux à leur puissance. Les dégâts de chaque source sont traités en tenant compte de ses compétences et de la protection du destinataire.

> **Déduit.** La riposte repose sur le wiki de référence et sur le récit d’un joueur. La simultanéité n’est énoncée par aucune source.　[U04](https://en.uesp.net/wiki/Legends:Creatures) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E202](https://discord.com/channels/186207370303504384/186207370303504384/858874721898856469)

**504.3** Si un effet prescrit un Affrontement, les créatures indiquées échangent des dégâts de combat. Un tel combat n’utilise pas à lui seul l’attaque normale et n’accorde pas d’attaque supplémentaire.

> **Prouvé.** Un enregistrement montre un Affrontement dans lequel les deux créatures infligent des dégâts. La partie selon laquelle l’attaque normale n’est pas utilisée est déduite.　[E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E425](https://discord.com/channels/915948762638221362/915948762638221366/1191381321260470354) · [J08](https://tesl-decks.com/en/cards/squish-the-wimpy-pe)

**504.3a** Une compétence avec une condition d’attaque exige une attaque. Pour une compétence dont la condition est d’infliger des dégâts, les dégâts admissibles d’un Affrontement comptent aussi.

> **Déduit.** Dans le code du client, Pourfendre et les conditions semblables dépendent des dégâts et non d’une attaque. Aucune source ne parle directement des conditions d’Affrontement.　[CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

**504.4** Des dégâts de combat mortels peuvent détruire une créature avant le bonus suivant. Le gain de santé par le joueur et la survie de la créature sont vérifiés séparément.

> **Prouvé.** Patch 2.2.1 : Dragon éternel subit les dégâts de combat mortels avant le bonus. La partie sur les vérifications séparées est éditoriale.　[B11](https://legends-decks.com/archives/30659) · [Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Exemple.** En cas de riposte mortelle, le +5/+5 qui suit ne sauve pas Dragon éternel. Dans la rangée Monastère, le +1/+1 qui suit ne sauve pas davantage une créature avec Ponction.

## 6. Cartes jouées, compétences et effets

### 600. Fait de jouer · Jouer

**600.1** Un joueur qui joue une carte doit avoir la permission de la jouer, faire les choix légaux requis et payer le coût en vigueur, à moins que la carte ne soit jouée gratuitement.

> **Déduit.** Formulation générale tirée d’une note officielle sur une carte et des souvenirs de joueurs. Aucune source n’énonce la règle entière.　[E520](https://web.archive.org/web/20190804205338id_/https://legends.bethesda.net/en/article/1wn8v5BiABbER7ObqOLy7v/the-elder-scrolls-legends-2-12-patch-notes) · [E297](https://discord.com/channels/186207370303504384/186207370303504384/505742493015605259)

> **Remarque.** Depuis 2.12, Winter’s Grasp et Winter’s Touch ne peuvent pas être jouées si toutes les créatures ennemies sont déjà sous Entrave (E520).

**600.2** La permission de jouer une carte gratuitement la dispense du coût normal. Le fait de la jouer reste un événement de carte jouée.

> **Prouvé.** L’éditeur compte les cartes jouées depuis la zone de Prophétie comme jouées, et les notes de patch traitent le fait de jouer au coût 0 comme un fait de jouer. La dispense du coût est le sens d’un fait de jouer gratuitement.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**600.3** Le résultat du fait de jouer la carte est déterminé par le type de la carte selon 301–304. Les événements supplémentaires causés par la carte sont comptés séparément.

> **Déduit.** Renvoi éditorial qui fixe les termes. Aucune source ne l’énonce.

**600.4** Une carte invoquée depuis le deck, depuis la défausse ou depuis l’extérieur de la partie ne compte pas comme jouée pour les compétences qui se réfèrent au fait de jouer une carte. Ces compétences comptent le fait de jouer depuis la main et le fait de jouer immédiatement une carte piochée grâce à une rune selon 703.1. Voir 601.1. Pour le fait de rejouer par la Trahison, voir 803.1a.

> **Prouvé.** La note du patch 71 de l’éditeur dit que seules les cartes jouées depuis la main ou la zone de Prophétie comptent comme jouées.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

### 601. Invocation et équipement

**601.1** Invoquer une créature la met en jeu. Le fait de jouer normalement une créature comprend une invocation. Une invocation par un effet qui ne précise pas que la carte est jouée ne crée pas d’événement de carte jouée pour cette créature.

> **Prouvé.** L’éditeur dit que les créatures invoquées depuis le deck, la défausse ou l’extérieur de la partie n’ont pas été jouées. La partie sur une invocation depuis la main par un effet est déduite.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**601.2** Une compétence Invoquer se résout quand la créature qui la possède est invoquée. Un effet peut prescrire séparément que la compétence Invoquer d’une créature déjà en jeu soit exécutée.

> **Prouvé.** Le glossaire du client dit qu’Invoquer se déclenche quand la carte est jouée, et qu’une créature invoquée par Remplacer la déclenche aussi. Un texte de carte et une note de patch officielle montrent que la compétence Invoquer de créatures déjà en jeu est exécutée de nouveau.　[N21](TESL_client_strings.txt) · [N19](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Remarque.** La carte Thief of Dreams, jouée contre une main adverse vide, entre en jeu et son coût est payé, mais sa compétence Invoquer ne fait rien (E236).

> **Remarque.** Depuis 1.62, le choix d’une compétence Invoquer peut être annulé pour toutes les créatures sauf Ravenous Crocodile (E509).

**601.2a** Exécuter de nouveau une compétence Invoquer ne crée pas à lui seul une nouvelle entrée de la créature en jeu ni un nouveau fait de la jouer. Si la compétence Invoquer exécutée de nouveau transforme la créature, 706.3 s’applique à la nouvelle créature.

> **Déduit.** Lu dans la formulation de la carte Insurrection d'Ulfric. Aucune source ni observation n’énonce qu’il n’y a ni nouvelle entrée ni nouveau fait de jouer.　[Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Remarque.** Depuis 2.10, Back-Alley Footpad ne peut pas cibler une créature qui a déjà la Couverture (E163).

> **Exemple.** Insurrection d'Ulfric déclenche la compétence Invoquer des créatures alliées. Si l’une de ces compétences Invoquer invoque une autre créature, il s’agit d’une invocation distincte pour les compétences qui la guettent.

**601.3** Équiper attache un objet au porteur. Un événement de carte jouée ne se produit pour un objet que lorsqu’il est joué.

> **Déduit.** Repose principalement sur le wiki de référence, qui distingue le fait de jouer un objet de l’équipement par un effet.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Remarque.** Telekinesis qui déplace un objet sur une créature ne répète pas la compétence Invoquer d’un objet qu’elle porte déjà (E132).

### 602. Condition et résolution d’une compétence

**602.1** La condition d’une compétence définit l’événement auquel elle réagit. Lors de la vérification d’une condition, le fait de jouer une carte, les dégâts infligés, la destruction et la sortie du jeu sont des événements distincts.

> **Déduit.** Définition éditoriale des termes. Des correctifs officiels pour des cartes isolées illustrent seulement que les événements diffèrent.　[E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E451](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

> **Remarque.** Grappling Hook utilisé sur une créature qui ne peut pas se déplacer parce que la rangée est pleine ne compte pas comme un déplacement (E453). Les cartes reçues grâce à Blackmail comptent comme piochées (E451).

**602.2** Le déclenchement signifie que la condition de la réaction est remplie. La résolution signifie l’application de ses instructions. Ces notions décrivent l’ordre des résultats et ne présupposent pas une mise en œuvre particulière d’une file d’attente.

> **Déduit.** Définition éditoriale. La note de patch sur la Chasse aux trésors illustre seulement que le fait de remplir une condition et la résolution peuvent être séparés.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**602.3** When lie la réaction à l’événement nommé. Ce mot ne fixe pas un ordre unique pour toutes les cartes. Pour Forme de bête et Héraut des Compagnons lors de la destruction d’une rune, le moment est établi en 703.3. Pour le fait de jouer une action et la destruction d’une Protection, le moment où When se résout n’est pas établi par une règle générale. Voir 602.4b, 602.4c et 602.6.

> **Déduit.** Généralisation éditoriale : une note officielle montre qu’une compétence When pouvait se résoudre après l’effet. Les cas ouverts sont donnés comme non établis.　[A01](https://legends-decks.com/archives/30443) · [H02](https://en.uesp.net/wiki/Legends:Patch/1.66.0)

**602.4** After place la résolution de la réaction au moment qui suit l’événement nommé. Les limites de l’événement sont établies pour des cartes particulières. Pour Pilleuse implacable et Guérisseur d'Aubétoile, la destruction d’une rune comprend la réponse accordée par la Prophétie. Voir 703.4. Pour Artisane de la Tour de Cristal, Savant d'Artaeum et Ensorcemage de Lillandril, le fait de jouer une action comprend l’application de son effet. Voir 602.4a. Pour les autres cartes, le mot After n’établit à lui seul ni un ordre ni des exigences envers la source.

> **Prouvé.** Des notes de patch officielles ont changé ou confirmé After pour fixer le moment de la résolution. Le code du client a une file distincte pour les compétences après une rune. La limite pour les autres cartes est éditoriale.　[R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A01](https://legends-decks.com/archives/30443) · [CC08](TESL_client_code.txt)

**602.4a** Pour Artisane de la Tour de Cristal, Savant d'Artaeum et Ensorcemage de Lillandril, la compétence avec la condition After you play an action se résout après l’application de l’effet de l’action. Les compétences de Chantre d'Akatosh et de Delphine l'aubergiste sont marquées After. Chantre d'Akatosh prend en compte l’état du plateau après l’action. Voir 603.3a. L’ordre pour Delphine l'aubergiste quand un Dragon est joué n’est pas établi.

> **Prouvé.** Notes officielles pour ces cartes, et des enregistrements montrent Ensorcemage de Lillandril agissant après l’effet. Le point ouvert au sujet de Delphine est signalé comme tel.　[A01](https://legends-decks.com/archives/30443) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [A03](https://legends-decks.com/archives/31059)

> **Exemple.** Si Tempête de glace détruit une Artisane de la Tour de Cristal ayant 3 points de santé, le bonus dû à l’action ne la sauve pas.

**602.4b** Pour une compétence avec la condition When you play, l’ordre entre son résultat et l’effet de la carte jouée n’est pas établi par une règle générale.

> **Inconnu.** La règle elle-même dit qu’aucun ordre général n’est établi.　[A01](https://legends-decks.com/archives/30443) · [J07](https://tesl-decks.com/en/cards/auridon-paladin-bm)

> **Exemple.** Avant la mise à jour 1.63, Artisane de la Tour de Cristal avait la condition When, et elle ne recevait le bonus qu’après l’effet de l’action. Le remplacement du mot par After n’a pas changé le comportement.

**602.4c** La compétence de Marché de l'escroc se résout avant que l’effet de l’action gratuite qui l’a déclenchée soit appliqué. Si le même joueur a aussi Ensorcemage de Lillandril en jeu, l’ordre est : Marché de l'escroc, l’effet de l’action, Ensorcemage de Lillandril.

> **Prouvé.** Vu dans plusieurs enregistrements du client d’origine. L’ordre avec Ensorcemage de Lillandril n’est vu qu’avant 2.11.　[E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E29](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30](https://www.youtube.com/watch?v=s57llLpZSGk) · [E126](https://www.youtube.com/watch?v=UBHUnesIGf4&t=1041s)

> **Exemple.** L’adversaire a 15 points de santé. Le joueur joue un Debilitate gratuit avec Marché de l'escroc et Ensorcemage de Lillandril en jeu. Marché de l'escroc laisse l’adversaire à 14, puis Debilitate affaiblit les créatures et deux d’entre elles meurent, puis Ensorcemage de Lillandril inflige ses 2 points de dégâts (E28).

**602.5** Un changement de contrôleur par une action ne donne pas au nouveau contrôleur la réaction de Savant d'Artaeum ou d’Ensorcemage de Lillandril au fait de jouer l’action de vol elle-même.

> **Prouvé.** Les notes du patch 2.7 de l’éditeur énoncent ce correctif pour les deux cartes.　[A05](https://legends-decks.com/archives/30865) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**602.6** Une réaction à la destruction d’une Protection exige que la Protection soit détruite. Voler une Protection avec la compétence d’Ahnassi ne la détruit pas et ne provoque pas une telle réaction.

> **Prouvé.** La note du patch 1.63 dit qu’Ahnassi prend une Protection sans la détruire. Un joueur a signalé le contraire pour la bêta de 2016 (E357).　[H01](https://en.uesp.net/wiki/Legends:Patch/1.63) · [E407](https://discord.com/channels/186207370303504384/186207370303504384/214098024488501248) · [E357](https://discord.com/channels/186207370303504384/186207370303504384/231071851382571008)

**602.7** Bibliothécaire de l'Arcanaeum reçoit le bonus pour une carte piochée même si cette carte est ensuite défaussée.

> **Prouvé.** Note du patch 1.70.0 de l’éditeur, rapportée par UESP. Elle concerne cette seule carte.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

### 603. Source, cible et ampleur d’un effet

**603.1** La source d’une compétence est la carte à laquelle la compétence appartient. La cible est l’objet ou le joueur choisi pour l’effet. La carte qui a causé l’événement et la source de la compétence qui réagit peuvent être différentes.

> **Déduit.** Définition éditoriale de la source et de la cible. Aucune source ne l’énonce.

**603.2** Si une instruction prescrit qu’une créature inflige des dégâts, la créature indiquée est considérée comme la source de ces dégâts.

> **Déduit.** Découle de solutions écrites de casse-têtes et d’un texte de carte. Aucun enregistrement ni aucune déclaration des développeurs ne donne la règle générale.　[H51](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [RM02](https://tesl-decks.com/en/cards/renegade-magister-sn)

> **Exemple.** Dans la solution du casse-tête C03, Consul de Lampes jumelles avec Coup fatal est déplacé par Subterfuge de l'archère et inflige 1 point de dégâts à un Tyran de la montagne 6/6. Tyran de la montagne est détruit.

> **Exemple.** Magistère renégat inflige ses propres dégâts supplémentaires après les dégâts de l’action. Lors de la vérification de la source, on distingue ces deux cas de dégâts. Voir B-920.

**603.3** Si différentes parties d’un effet se réfèrent à une valeur et à l’état du plateau, le moment où chaque condition est vérifiée est établi séparément.

> **Déduit.** Principe éditorial tiré des deux correctifs de Chantre d'Akatosh.　[A03](https://legends-decks.com/archives/31059) · [A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

**603.3a** Chantre d'Akatosh prend en compte le coût de l’action au moment où elle est jouée. La présence d’un emplacement libre est vérifiée au moment de l’invocation.

> **Prouvé.** Notes de patch officielles : le coût est fixé au moment où la carte est jouée, et un emplacement libéré par l’action permet l’invocation.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A03](https://legends-decks.com/archives/31059)

> **Exemple.** Si les deux rangées étaient pleines, mais que l’action a libéré un emplacement et que Chantre d'Akatosh est resté en jeu, le fait que les rangées étaient pleines au départ n’empêche pas l’invocation.

**603.4** La sortie du jeu de la source, la perte de sa compétence et la disparition de la cible sont des changements différents. Une conséquence établie pour l’un d’eux ne s’étend pas automatiquement aux autres.

> **Déduit.** Prudence éditoriale tirée de deux correctifs officiels différents. Aucune source ne l’énonce en général.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes)

> **Remarque.** Depuis le patch 70.1, le bonus que Bone Colossus donne aux squelettes est retiré quand il quitte le jeu (E400).

**603.4a** Si une compétence Invoquer ciblée a déjà été déclenchée, la sortie du jeu de la source n’annule pas à elle seule le choix prévu par cette compétence Invoquer, quand ce choix peut encore être effectué. Pour un nouveau déclenchement, voir 601.2.

> **Prouvé.** La note du patch 2.3 énonce qu’une compétence Invoquer ciblée agit après que la créature a quitté le jeu. Les enregistrements concordent.　[S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [E01](https://www.youtube.com/watch?v=vL63fiSBGEw) · [H67](https://www.youtube.com/watch?v=otTRhd6c8WI) · [V25](../en/TESL_Sun_in_Shadow.html) · [H55](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29)

> **Exemple.** Pendant Insurrection d'Ulfric, Soleil-dans-l’Ombre peut retourner dans la main avant que la recherche déjà commencée soit terminée. Jouer la carte retournée créerait une nouvelle compétence Invoquer.

**603.4b** Pour la perte d’une compétence par la source à cause d’un Silence pendant une réponse à la destruction d’une rune, 703.4a s’applique.

> **Déduit.** Renvoi éditorial à 703.4a. Le cas sous-jacent est énoncé dans les notes du patch officiel 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC03](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

**603.4c** Mouvement dans les ombres ne déplace pas, à la fin du tour, une créature qui a quitté le jeu à ce moment-là.

> **Prouvé.** La note du patch 1.68.0 de l’éditeur corrige exactement cela pour Mouvement dans les ombres.　[H08](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**603.5** Une compétence peut se composer de parties successives. On établit séparément pour chaque carte si les conséquences de la partie précédente sont exécutées entre les parties. Voir 603.5a.

> **Déduit.** Généralisation éditoriale à partir de cartes isolées. Aucune source ne l’énonce.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**603.5a** Chasseurs-tueurs exécute deux Affrontements en deux parties. S’il est détruit après le premier Affrontement, le second Affrontement n’est pas exécuté. Une créature invoquée après le premier peut devenir la cible du second Affrontement.

> **Prouvé.** Notes de patch de l’éditeur : deux parties, la mort par Coup fatal avant le second Affrontement, et une créature arrivée plus tard comme cible.　[H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H18](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

**603.5b** Doigts de la Montagne inflige trois instances de dégâts tour à tour. Une créature détruite par la première instance quitte le jeu avant la deuxième.

> **Prouvé.** Vu dans un enregistrement : la première créature quitte le jeu avant le deuxième éclair. L’ordre des animations est pris pour l’ordre de résolution.　[H60](../en/TESL_Solo_2023.html)

**603.6** Depuis la version 1.69.0, la Chasse aux trésors n’interrompt pas un effet en cours d’exécution. Si la carte qui complète la Chasse aux trésors est piochée au cours d’un effet, la compétence se résout après la fin de cet effet.

> **Prouvé.** Note du patch 1.69.0 de l’éditeur, rapportée par UESP, avec le même exemple à deux cartes.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

> **Exemple.** Un effet fait piocher deux cartes, et la première complète la Chasse aux trésors. La compétence de Chasse aux trésors se résout après la pioche de la deuxième carte.

### 604. Plusieurs effets applicables

**604.1** Si plusieurs compétences se rapportent à un même événement, le jeu détermine l’ordre dans lequel elles se résolvent. Un joueur ne fait que les choix qui lui sont donnés.

> **Prouvé.** Des notes de patch officielles fixent des ordres de tri. Un enregistrement montre deux réponses tour à tour. Le code du client a une comparaison pour cet ordre ; son utilisation n’est pas vue.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E100](https://www.youtube.com/watch?v=Yc5Gm9VdmtA&t=139s) · [CC08](TESL_client_code.txt)

**604.1a** Si la condition de deux copies de Mère de la nuit contrôlées par un même joueur est remplie par un même événement, elles se résolvent tour à tour dans l’ordre où elles ont été jouées. La première exécute tout son effet, pioche comprise, avant que la seconde ne commence.

> **Prouvé.** Vu dans un enregistrement de deux copies. La comparaison dans le code du client place aussi les cartes égales dans l’ordre où elles ont été jouées.　[H62](../en/TESL_Solo_2023.html) · [E431](https://discord.com/channels/915948762638221362/915948762638221366/1100516406648389693) · [CC08](TESL_client_code.txt)

**604.1b** Mère de la nuit se déclenche dès que sa condition est remplie par la mort d’une créature. Elle n’attend pas la fin du tour. Si plusieurs créatures meurent en même temps, son effet suit leur mort.

> **Prouvé.** Vu dans des enregistrements : le support réagit alors que la mort est encore en cours d’animation, et après plusieurs morts simultanées.　[H74](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75](https://www.youtube.com/watch?v=XH-IGIcR1l8) · [H62](../en/TESL_Solo_2023.html)

**604.2** La résolution d’une compétence peut modifier l’état vérifié par une autre. Si une règle spéciale fixe leur ordre relatif, elle s’applique à la paire indiquée. Voir 502.3 et 605.

> **Déduit.** Principe éditorial qui renvoie à d’autres règles. Des correctifs officiels portant sur une seule paire de cartes l’illustrent seulement.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

> **Remarque.** Avec Altar of Despair, la nouvelle créature entre et exécute sa compétence Invoquer avant le Dernier souffle de la créature sacrifiée, à en juger par l’animation (E94, E93).

**604.3** Quand plusieurs créatures sont invoquées simultanément, pour la compétence de Dragon Lanceflammes, l’une d’elles est considérée comme la dernière invoquée. La position dans la rangée ne détermine pas à elle seule ce choix.

> **Prouvé.** Les notes du patch officiel 2.13 disent que le Dragon désigne une seule dernière créature dans une invocation de groupe. La partie sur la position dans la rangée est déduite.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

> **Remarque.** Avec Raise Dead, les deux créatures entrent en jeu avant que la compétence Invoquer de la première soit exécutée (E131).

**604.4** Pour une compétence qui réagit à un événement de sa propre carte, les conditions de cette compétence s’appliquent.

> **Déduit.** Principe éditorial. Des correctifs officiels et une solution de casse-tête montrent que les cartes diffèrent.　[J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H53](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29)

> **Exemple.** D’après la solution du casse-tête D07, la compétence d’Atromancienne suprême qui réagit à l’invocation d’une autre créature se déclenche aussi pour les créatures Atronach de feu invoquées par sa propre compétence Invoquer. La déduction a été obtenue par calcul à partir de la solution écrite.

**604.4a** Marché de l'escroc ne réagit pas au fait d’être lui-même joué gratuitement.

> **Prouvé.** La note du patch officiel 1.62 l’énonce pour un coût réduit à 0.　[E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**604.4b** Une Grâce de la Feuille détrempée jouée gratuitement ne se renvoie pas elle-même en réponse aux soins que Marché de l'escroc accorde pour ce fait de jouer. Une autre copie dans la défausse peut revenir.

> **Prouvé.** Les notes du patch 1.65.1 de l’éditeur corrigent le retour de la carte par elle-même. La partie sur une autre copie est déduite.　[J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H05](https://en.uesp.net/wiki/Legends:Patch/1.65.1)

### 605. Ordre lors d’une invocation

**605.1** Stratège de la Garde du lion accorde la Protection avant que la compétence Invoquer de Dragon déchu se résolve.

> **Prouvé.** La note du patch officiel 2.12 énonce cet ordre.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**605.2** Artisane de l'empire Oriental vérifie la santé d’Allié robuste en tenant compte du bonus qu’Allié robuste reçoit de sa propre compétence.

> **Prouvé.** La note du patch officiel 2.14 énonce qu’Allié robuste reçoit le bonus conditionnel.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

**605.2a** Haut-Hrothgar applique son effet après les compétences de Dragon mécanique et de Thane de la Brèche.

> **Prouvé.** La note du patch 2.7 fixe cet ordre pour les deux créatures.　[S05](https://legends-decks.com/archives/30865) · [H50](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**605.2b** Artisane de l'empire Oriental donne à Chercheur de noise +1/+1 et Garde avant l’Affrontement mené par la compétence Invoquer de ce Chercheur de noise.

> **Prouvé.** Vu dans un enregistrement et exigé par deux solutions écrites de casse-têtes. La prévision d’un joueur diverge (E319).　[H69](https://www.youtube.com/watch?v=k8si48VnEbk) · [H54](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [E319](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154)

> **Remarque.** D’autres cartes peuvent réagir avant la compétence Invoquer de la créature qui entre : Berserker of the Pale donne un bonus à Mulaamnir avant son Affrontement (E98), des supports soignent avant Blackreach Rebuilder (E99).

**605.3** Shalk sauroïde, Chien de Nix sauroïde et Kagouti sauroïde prennent en compte une carte neutre créée lors de leur invocation.

> **Prouvé.** La note du patch officiel 2.15 corrige cela pour les trois sauroïdes.　[S02](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [S01](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/)

> **Remarque.** Depuis 2.3, les effets qui vérifient la puissance ou la santé à l’invocation voient d’abord les autres bonus appliqués (E471).

**605.4** Quand la place manque, on tient compte du genre d’invocation et des restrictions de l’effet qui la crée.

> **Déduit.** Généralisation éditoriale : des correctifs officiels montrent que des cartes différentes se comportent différemment quand les rangées sont pleines.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E469](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3167611029753566696) · [E457](https://web.archive.org/web/20180621161705id_/https://legends.bethesda.net/en/article/2CqOPfim24IaU2QqCEaOkc/game-update-72-patch-notes-may-2-2018)

> **Remarque.** Raise Dead place les deux créatures dans la seule rangée qui a de la place ; Conscription ne défausse plus les cartes qu’elle ne peut pas placer (E469). Genius Pathmage dans une rangée pleine invoque dans l’autre (E457).

**605.4a** Si la rangée d’Érudite en invocation est pleine, son Atronach de glace peut apparaître dans l’autre rangée.

> **Prouvé.** La note du patch officiel 2.2.1 l’énonce pour Érudite en invocation.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**605.4b** Si les deux rangées sont pleines, Bosquet d'Hist n’est pas sacrifié au début du tour pour une invocation qui ne peut pas avoir lieu.

> **Prouvé.** Note du patch officiel 2.2.1 : Bosquet d'Hist n’est pas sacrifié sans effet quand les deux rangées sont pleines.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E507](https://web.archive.org/web/20171228123236id_/https://legends.bethesda.net/articles/letter-from-the-devs-jan-2017)

**605.5** La compétence Invoquer de Vassal du Pacte se résout après que la créature a été entièrement mise en jeu.

> **Prouvé.** Note du patch 2.10 de l’éditeur, rapportée par UESP. Elle concerne cette seule carte.　[H11](https://en.uesp.net/wiki/Legends:Patch/2.10)

**605.6** Lucereine crée des copies de la créature jouée avant que la compétence Invoquer de cette créature ne demande une cible. Ensuite, les compétences Invoquer de l’original et des copies se résolvent dans l’ordre de leur apparition.

> **Prouvé.** Vu dans un enregistrement : les copies apparaissent avant l’invite de choix de la cible. L’ordre des compétences Invoquer après cela est déduit.　[H59](../en/TESL_Solo_2023.html) · [E269](https://discord.com/channels/186207370303504384/186207370303504384/447912624341123085)

**605.6a** Depuis la version 1.59.2, Lucereine ne se copie pas elle-même, même si son coût est de 2.

> **Prouvé.** Note du patch 1.59.2 de l’éditeur, rapportée par UESP. Elle parle d’elle-même, pas d’une autre Lucereine.　[H76](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E378](https://discord.com/channels/186207370303504384/186207370303504384/214873850750566400)

**605.6b** Lucereine copie aussi une créature jouée grâce à la Prophétie pendant le tour de l’adversaire.

> **Prouvé.** Vu dans un enregistrement du client antérieur à 2.0. Aucun enregistrement du client final n’est cité.　[E10](https://www.youtube.com/watch?v=K37fjiH11HE)

## 7. Actions de jeu et états

### 700. Pioche et limite de la main

**700.1** Lors d’une pioche normale, le joueur prend la carte du dessus de son deck. Si le deck est vide, 701 s’applique.

> **Déduit.** Définition éditoriale : aucune source n’énonce que la carte du dessus est prise. La référence sur le deck vide concorde avec le code du client et avec un article de conseils.　[CC02](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2** La limite normale de la main est de dix cartes. Si la main est déjà pleine, une pioche normale n’y ajoute pas d’autre carte.

> **Prouvé.** Le glossaire du client énonce la limite de dix cartes ; le code du client concorde : une carte piochée alors que la main est pleine n’y reste pas.　[H58](../en/TESL_Solo_2023.html) · [CC11](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2a** Une carte qu’un effet fait piocher dans le deck alors que la main est pleine ne va pas dans la main. Le client affiche “Votre main est pleine”, et la carte est brûlée.

> **Prouvé.** Des enregistrements montrent le message et la carte brûlée ; un article d’assistance et le code du client concordent et nomment la défausse.　[CC11](TESL_client_code.txt) · [N04](https://web.archive.org/web/20200921181835id_/https://help.bethesda.net/app/answers/detail/a_id/38161/~/why-did-the-card-i-drew-disappear-and-not-go-into-my-hand-in-the-elder-scrolls%3A) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E07](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [H65](../en/TESL_Solo_2023.html) · [E238](https://discord.com/channels/186207370303504384/186207370303504384/529887476106657812)

> **Remarque.** Une carte brûlée alors que la main est pleine va dans la défausse (N04, CC11).

**700.3** Cette limite n’oblige pas à ramener la main à dix immédiatement après la séparation d’une carte double. Voir 203.

> **Déduit.** Repose sur des témoignages de joueurs au sujet de mains de plus de dix cartes après une séparation et sur un conseil du client rapporté par le wiki. Aucun enregistrement ne montre de séparation.　[F03](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**700.3a** Selon le glossaire du client, une carte avec Prophétie non jouée peut porter la main au-delà de dix.

> **Prouvé.** Le glossaire du client lui-même et un article d’assistance le disent. Contredit pour la bêta par le souvenir d’un joueur : E356.　[H58](../en/TESL_Solo_2023.html) · [N03](https://web.archive.org/web/20200921180502id_/https://help.bethesda.net/app/answers/detail/a_id/35431/~/why-was-my-opponent-able-to-have-more-than-10-cards-in-their-hand-in-the-elder) · [E377](https://discord.com/channels/186207370303504384/186207370303504384/215536857679790080) · [E69](https://discord.com/channels/186207370303504384/233312983734943744/432841884269019139) · [E356](https://discord.com/channels/186207370303504384/186207370303504384/218459687580860416)

> **Remarque.** Des enregistrements montrent des mains bien au-delà de dix ; par déduction, les cartes que Mecinar met dans la main ne semblent pas soumises à la limite (H65).

**700.4** Lorsque la main est pleine, une Grâce de la Feuille détrempée qui devrait revenir lors d’un soin reste dans la défausse. Récupération ne fait pas revenir plus de copies qu’il n’y a d’emplacements libres.

> **Prouvé.** La note officielle 2.10 et une annonce de correctif urgent disent que ces deux effets n’ajoutent pas de cartes à une main pleine.　[L06](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L03](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04](https://legends-decks.com/archives/31218)

### 701. Deck vide · Pénurie de cartes

**701.1** Si un joueur doit piocher une carte dans un deck vide et possède une rune intacte, une rune intacte est détruite.

> **Prouvé.** Vu dans des enregistrements du client d’origine et lu dans son code ; une note officielle concorde.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**701.1a** Aucune nouvelle pioche n’est effectuée pour la destruction d’une rune selon 701.1. Les runes restantes ne sont pas détruites automatiquement par la même tentative.

> **Prouvé.** La note officielle 2.6 énonce qu’il n’y a pas de nouvelle pioche ; le code du client et des enregistrements concordent : une seule rune part par tentative.　[CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe)

**701.1b** Une main pleine n’annule pas 701.1 et 701.2.

> **Prouvé.** Des enregistrements montrent Pénurie de cartes se résoudre avec dix cartes en main.　[E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [E02](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [CC02](TESL_client_code.txt) · [E16](https://steamcommunity.com/app/364470/discussions/0/3109141414219557899/)

> **Remarque.** Pénurie de cartes abaisse aussi la santé jusqu’au seuil de la rune détruite (de 48 à 20 s’il reste quatre runes) ; s’il ne reste aucune rune, la santé tombe à 0 (E528, CC02).

**701.1c** 701.1 et 701.2 s’appliquent à chaque pioche pour laquelle le deck n’a pas de carte, une fois pour chacune de ces pioches, qu’il s’agisse de la pioche normale ou de l’effet d’une carte. Pour Lockpick, il en est ainsi depuis la version 1.66.0 ; pour Recrue de la guilde des voleurs, Fate Weaver et Nahkriin, depuis la version 1.69.0.

> **Prouvé.** Le code du client applique la règle une fois pour chaque pioche manquante, quelle qu’en soit la cause ; les notes officielles corrigent de la même manière des cartes de pioche individuelles. La règle peut être désactivée pour une action de pioche ; on ne sait pas si une carte le fait.　[CC02](TESL_client_code.txt) · [E50](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [E49](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [E455](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861751) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553)

**701.2** S’il n’y avait déjà plus de rune intacte avant la tentative de pioche, 104.3b s’applique, sous réserve de 104.4.

> **Prouvé.** Lu dans le code du client et vu dans des enregistrements où la santé tombe à 0 dès qu’il ne reste aucune rune.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

> **Exemple.** Un joueur a une rune et aucune carte dans le deck. La première tentative de pioche détruit la rune. Seule la tentative suivante, sans rune, remplit la condition de 104.3b.

### 702. Runes

**702.1** Les seuils de rune de départ sont de 25, 20, 15, 10 et 5 points de santé. Lorsque la santé descend à un seuil ou en dessous, la rune intacte correspondante est détruite.

> **Prouvé.** Des enregistrements montrent des runes détruites à ces seuils ; un article d’assistance et le wiki concordent.　[H63](../en/TESL_Solo_2023.html) · [E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2** Chaque rune intacte franchie est comptée une fois. Un soin ultérieur ne restaure pas les runes détruites.

> **Prouvé.** Un enregistrement montre qu’après un soin, franchir à nouveau le même seuil ne fait piocher aucune carte.　[H64](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2a** Une rune restaurée alors que la santé de son propriétaire est déjà sous le seuil de cette rune reste intacte jusqu’à ce que ce joueur perde de la santé la fois suivante.

> **Prouvé.** Vu dans un enregistrement : une rune restaurée avec une santé négative reste jusqu’à la perte de santé suivante.　[H79](https://www.youtube.com/watch?v=fBi3BqqJ3_4)

**702.2b** Depuis la version 2.10, si un joueur subit des dégâts mortels et en est sauvé par un soin, les runes franchies par ces dégâts sont détruites et le joueur pioche les cartes correspondantes.

> **Prouvé.** Indiqué dans la note de patch officielle 2.10. Il n’existe aucun enregistrement du client.　[H95](https://en.uesp.net/wiki/Legends:Patch/2.10)

> **Exemple.** Un joueur a 26 points de santé. Après 7 dégâts, il en reste 19. Si les deux runes à 25 et 20 sont intactes, les deux sont détruites.

**702.3** Pour chaque rune détruite, son propriétaire pioche normalement une carte. L’exception pour Pénurie de cartes est donnée en 701.1a.

> **Prouvé.** Des enregistrements montrent une carte piochée pour une rune détruite ; l’exception de Pénurie de cartes figure dans le code du client et dans une note officielle.　[E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**702.4** Si une compétence exige seulement qu’une rune soit détruite, une destruction par les dégâts d’une rangée spéciale convient également. Si une créature alliée est spécifiée, cette créature elle-même doit détruire la rune.

> **Prouvé.** La note officielle 2.12 énonce la partie sur les rangées spéciales. La partie sur une créature alliée désignée est déduite.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**702.5** Si un effet exige la destruction d’une rune d’un joueur et que ce joueur n’a aucune rune intacte, la santé de ce joueur est réduite à zéro, et 104.3a s’applique, sous réserve de 104.4 et de Le cœur mécanique. Pour une pioche dans un deck vide, 701.2 s’applique.

> **Déduit.** Une publication officielle sur Lyris Titanborn et la réponse d’un développeur sur The Ultimate Heist disent qu’un tel joueur perd. La réduction de la santé à zéro, et la partie sur Le cœur mécanique, reposent sur le wiki de référence et sur des joueurs.　[E187](https://discord.com/channels/186207370303504384/186207370303504384/636242643348750366) · [E169](https://discord.com/channels/186207370303504384/360856235676925952/563462855685308489) · [H23](https://en.uesp.net/wiki/Legends:Runes) · [E14](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E15](https://en.uesp.net/wiki/Legends:The_Ultimate_Heist) · [E68](https://discord.com/channels/186207370303504384/233312983734943744/699606508043894885)

> **Exemple.** L’adversaire a 40 de santé et aucune rune intacte. The Ultimate Heist réduit la santé de l’adversaire à zéro et vole tout de même une carte.

### 703. Réaction de rune · Prophétie

**703.1** Lorsqu’un joueur pioche une carte avec Prophétie pour la destruction d’une rune, il peut la jouer immédiatement et gratuitement. S’il ne le fait pas, la carte reste normalement dans la main.

> **Prouvé.** Des enregistrements montrent le jeu immédiat ; un article d’assistance dit que cela ne coûte rien ; le glossaire montre une carte non jouée dans la main.　[E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [H58](../en/TESL_Solo_2023.html) · [E472](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3316234163929076582) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.1a** Le client affiche l’invite “REACTION” pour la décision en attente. La décision est limitée dans le temps. Voir 107.2.

> **Prouvé.** L’invite figure dans le fichier de texte du client et le minuteur dans les notes de patch. Le lien de l’invite avec Prophétie est lu dans le nom interne de la chaîne.　[E33](TESL_client_strings.txt) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64)

**703.1b** Une carte piochée pour une rune et jouée grâce à Prophétie est considérée comme ayant été piochée. Une compétence qui s’applique à une carte lorsqu’elle est piochée est considérée comme s’appliquant à cette carte.

> **Déduit.** Une généralisation à partir de trois corrections officielles de cartes individuelles ; aucune source n’énonce la règle générale.　[E51](https://en.uesp.net/wiki/Legends:Patch/2.3) · [H39](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40](https://en.uesp.net/wiki/Legends:Patch/2.11)

**703.1c** Depuis la version 2.6.1, Seducer Darkfire empêche aussi de jouer grâce à Prophétie une carte du coût choisi.

> **Prouvé.** Indiqué dans la note de patch officielle 2.6.1. Il n’existe aucun enregistrement du client.　[E52](https://en.uesp.net/wiki/Legends:Patch/2.6.1)

**703.2** Le jeu immédiat est aussi permis pendant le tour de l’adversaire. Les conditions obligatoires pour le choix d’une cible et d’un emplacement continuent de s’appliquer. La pioche normale d’une carte avec Prophétie ne donne pas cette permission.

> **Prouvé.** Des enregistrements montrent une Prophétie jouée pendant le tour de l’autre joueur. Les parties sur les cibles, les emplacements et une pioche normale sont déduites.　[E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.3** Lorsqu’une rune ennemie est détruite, une Forme de bête applicable change la créature avant la réaction par Prophétie. Héraut des Compagnons donne +1/+1 aux Loups-garous alliés avant cette réaction.

> **Déduit.** L’ordre de Forme de bête est déduit de sa formulation en When et de rapports de joueurs. La partie sur Héraut des Compagnons est indiquée dans la note officielle 1.66.1.　[R01](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [E341](https://discord.com/channels/186207370303504384/186207370303504384/330024306329255936) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

**703.4** Les dégâts supplémentaires de Pilleuse implacable et le soin de Guérisseur d'Aubétoile pour cette rune sont effectués après que la possibilité de jouer la Prophétie a été offerte et que la réaction choisie a été achevée.

> **Prouvé.** Les notes officielles ont fait passer les deux compétences en After pour une réaction par Prophétie ; des enregistrements montrent la chaîne en attente.　[R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E105](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s)

**703.4a** Si, pendant une telle réaction, la source est privée de la compétence concernée par Silence, la compétence n’est pas effectuée pour cette rune.

> **Prouvé.** Indiqué dans la note de patch officielle 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

> **Exemple.** Un joueur réagit à la destruction d’une rune et applique Silence à Pilleuse implacable. Les dégâts qui ont déjà détruit la rune restent acquis. Il n’y a pas de point de dégâts supplémentaire de Pilleuse implacable pour elle.

> **Remarque.** La règle 703.4a est établie pour Silence. L’issue lorsque la source est détruite, renvoyée dans la main ou change de contrôleur pendant une réaction de rune n’est pas fixée par une déclaration des développeurs. Voir B-929.

### 704. Blessure, soin et restrictions

**704.1** Une créature peut devenir Blessée à cause de dégâts ou d’un modificateur de santé négatif. Quitter le jeu retire l’état Blessée.

> **Prouvé.** Le glossaire du client définit Blessée de cette manière ; une note officielle dit que la sortie du jeu retire cet état.　[N20](TESL_client_strings.txt) · [E34](TESL_client_strings.txt) · [E473](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2462808914513937186) · [E474](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2480825216207337357) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

> **Remarque.** Depuis 2.7, des bonus ultérieurs ne retirent pas le statut Blessée causé par un malus de santé (E474).

**704.2** Soin retire les dégâts dans la limite de la santé maximale actuelle de la créature. Un malus de caractéristiques reste en place.

> **Prouvé.** Le glossaire du client dit qu’une créature soignée retrouve toute sa santé. Le maintien d’un malus de caractéristiques repose sur le wiki de référence.　[N20](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal)

**704.3** Régénération restaure la santé au début du tour du contrôleur. Un malus actif dû à une Malédiction reste en place.

> **Prouvé.** Le glossaire du client le dit. Le maintien d’une Malédiction repose sur le wiki de référence.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**704.4** Une Entrave normale prive la créature de sa prochaine possibilité d’attaquer pendant son propre tour. Elle prend fin à la fin d’un tour pendant lequel la créature a manqué une attaque à cause d’elle. Une Entrave permanente n’est pas retirée à l’expiration de la durée normale.

> **Prouvé.** Le glossaire du client énonce l’Entrave normale et sa fin. Une Entrave permanente qui dure est vue dans un enregistrement.　[N20](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle) · [E334](https://discord.com/channels/186207370303504384/186207370303504384/378935721030975489) · [E119](https://www.youtube.com/watch?v=mgCSbcc1UC8&t=115s) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes)

> **Remarque.** Dres Renegade ne retire l’Entrave permanente de Vigilant Ancestor que tant que Dres Renegade est en jeu ; elle revient lorsque Dres Renegade le quitte (E518).

**704.5** Silence retire les compétences, les objets, les modificateurs de caractéristiques, Couverture et Entrave. Il ne soigne pas les dégâts ; pour un bonus de santé perdu, voir 704.5c.

> **Prouvé.** Le glossaire du client nomme les objets, les modificateurs de caractéristiques, les compétences, les Traits et Couverture ; le code du client concorde. Entrave repose sur le wiki de référence ; le maintien des dégâts, sur le code (CC06). Dans le code, les changements de coût, de puissance et de santé enregistrés comme permanents restent ; on ne sait pas quelles cartes les produisent.　[N20](TESL_client_strings.txt) · [CC12](TESL_client_code.txt) · [CC06](TESL_client_code.txt) · [N06](https://web.archive.org/web/20200921180330id_/https://help.bethesda.net/app/answers/detail/a_id/35443/~/why-did-one-of-my-creatures-lose-both-its-abilities-and-keywords-when-it-was) · [U08](https://en.uesp.net/wiki/Legends:Silence) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [E380](https://discord.com/channels/186207370303504384/186207370303504384/214501310970593281)

> **Remarque.** Deux corrections officielles montrent qu’une créature réduite au silence peut encore recevoir des bonus ultérieurs et récupérer des Traits volés (E477, E448).

**704.5a** Lorsque des traits sont accordés et que Silence est appliqué au même moment, les traits sont accordés d’abord, puis Silence est appliqué.

> **Prouvé.** Indiqué dans la note de patch officielle 1.69.　[E452](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [T02](https://legends-decks.com/archives/30854)

**704.5b** Tant que le contrôleur d’Umaril a en jeu une Gardienne des murmures qui n’a pas Silence, Umaril the Unfeathered revient sans Silence et peut revenir à nouveau. Si cette Gardienne des murmures a Silence, Umaril entre en jeu puis reçoit Silence.

> **Prouvé.** Un enregistrement du client d’origine montre les deux cas. Le registre note un résultat opposé dans K04.　[V26](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K04](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/)

**704.5c** Lorsqu’un bonus à la santé maximum est perdu, par Silence ou de toute autre manière, la santé actuelle n’est abaissée au nouveau maximum que si elle le dépasse. Sinon, la santé actuelle ne change pas.

> **Prouvé.** Code du client des versions 2.5.2 et 2.17.0 ; les exemples de joueurs de 2017 à 2024 donnent les mêmes résultats. Il n’existe aucun enregistrement.　[CC06](TESL_client_code.txt) · [E64](https://discord.com/channels/186207370303504384/233312983734943744/584643112022835201) · [E170](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [E249](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E314](https://discord.com/channels/186207370303504384/186207370303504384/336844994818080768)

> **Exemple.** Une créature 1/1 a été renforcée jusqu’à 3/3 et a subi 2 dégâts, il lui reste donc 1 de santé. Après Silence, c’est une 1/1 avec toute sa santé. Si elle n’avait subi aucun dégât, elle serait aussi une 1/1.

### 705. Destruction, sacrifice et exil

**705.1** Une créature détruite va normalement dans la défausse. Dernier souffle se déclenche lorsqu’une créature possédant cette compétence est détruite.

> **Prouvé.** Le glossaire du client dit que Dernier souffle se déclenche lorsque la carte est détruite ; des captures d’écran et des notes officielles montrent des cartes mortes dans la défausse.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E477](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2451574645855155847)

**705.2** Avec Sacrifier, le joueur détruit sa propre carte. Si une créature avec Dernier souffle est détruite de cette manière, 705.1 s’applique.

> **Prouvé.** Le glossaire du client définit Sacrifier comme la destruction de sa propre carte, et Dernier souffle comme se déclenchant à la destruction. Des enregistrements montrent le sacrifice.　[N19](TESL_client_strings.txt) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [H64](../en/TESL_Solo_2023.html) · [H63](../en/TESL_Solo_2023.html)

**705.3** Exil retire une carte de la partie. Exil ne remplit pas en lui-même une condition de destruction.

> **Prouvé.** Le glossaire du client dit qu’une carte exilée est retirée de la partie. Que ce ne soit pas une destruction est déduit.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E198](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [U18](https://en.uesp.net/wiki/Legends:Consume)

> **Remarque.** Exil compte tout de même comme une sortie du jeu : Umaril touché par Cast Into Time apparaît dans l’autre rangée avec Silence. Les images ne montrent pas le texte de la carte (E125).

> **Remarque.** D’après les propos de joueurs et des captures d’écran, Exil au moyen de Pourfendre n’annule pas Dernier souffle : la créature meurt, Dernier souffle se déclenche, puis la carte quitte la défausse (E414).

**705.4** Avec Consumation, la carte choisie est retirée de la propre défausse du joueur. Il n’y a pas de seconde destruction.

> **Prouvé.** Le glossaire du client le dit. Qu’il n’y ait pas de seconde destruction est déduit.　[N19](TESL_client_strings.txt) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

**705.4a** Le choix d’une carte pour Consumation peut être annulé. La créature dont Invoquer a proposé Consumation reste en jeu, la magie dépensée n’est pas rendue, et Consumation n’est pas effectuée.

> **Prouvé.** Vu dans des enregistrements : la fenêtre de Consumation est fermée avec Cancel et rien n’est consumé. Le clic lui-même n’est pas visible.　[H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s) · [E123](https://www.youtube.com/watch?v=AE6eFBwU1-E&t=149s)

### 706. Changement, remplacement et copie

**706.1** Avec Changer, les dégâts subis, les objets et les modificateurs sont conservés. Forme de bête est une sorte de Changer.

> **Prouvé.** Le patch 1.63 dit que Changer conserve les dégâts, les objets et les modifications ; le glossaire du client dit que Forme de bête change la créature.　[E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [N21](TESL_client_strings.txt) · [U11](https://en.uesp.net/wiki/Legends:Change) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

> **Remarque.** Whiterun Protector gagne tout de même Garde lorsque sa Forme de bête se déclenche sous Arrestation (E166).

> **Remarque.** D’après une image et les propos de joueurs, Underforge utilisé sur Aela the Huntress fait d’elle un Loup-garou mais ne donne aucun bonus de Forme de bête (E429).

> **Remarque.** Une carte qui change de forme après être devenue un loup-garou conserve le type de créature Loup-garou (E512).

**706.2** Une copie d’une carte n’a aucun des changements de caractéristiques ni des Traits ajoutés de l’original. Ses autres propriétés, et toute exception, sont déterminées par l’effet qui copie. L’invocation par le nom est régie par 200.2.

> **Prouvé.** Le glossaire du client énonce la première phrase. La seconde est tirée de cartes individuelles.　[N19](TESL_client_strings.txt) · [Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [X06](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes)

> **Remarque.** Sombre renaissance ne copie pas de façon permanente une immunité continue, et les Sauroïdes personnalisés copiés conservent leur texte (E515).

**706.3** Avec Transformer, l’ancienne créature est remplacée par une nouvelle sans les anciens objets ni modificateurs. Si la nouvelle créature a Invoquer, cette compétence est effectuée.

> **Prouvé.** Le glossaire du client et le patch 1.63 décrivent Transformer comme un remplacement par une nouvelle créature qui exécute son Invoquer. Contredit par le souvenir d’un joueur : E149.　[H58](../en/TESL_Solo_2023.html) · [E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E149](https://discord.com/channels/186207370303504384/186207622909788161/814557671247708191)

> **Remarque.** Une créature transformée en une créature avec une compétence statique, comme Hist Speaker ou Covenant Marauder, obtient cette compétence (E514).

**706.3a** Pour Couverture lors de Transformer dans la Rangée Ombre, voir 402.4a.

> **Déduit.** Un renvoi à 402.4a ; il n’énonce rien par lui-même.

### 707. Recherche et création de cartes

**707.1** Une recherche dans un deck ne peut trouver qu’une carte qui se trouve dans le deck indiqué et remplit les conditions de recherche. La création d’une carte n’exige pas qu’elle soit dans le deck.

> **Déduit.** Une définition éditoriale de la recherche et de la création. Le texte du client sur les cartes Créées s’accorde avec la seconde phrase ; aucune source n’énonce la règle entière.　[Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [E34](TESL_client_strings.txt)

**707.2** Être de type Atronach suffit pour la vérification de type correspondante. L’ensemble des résultats possibles d’une génération aléatoire est déterminé séparément pour l’effet qui crée.

> **Déduit.** Tiré de quelques cartes et lignes de patch sur le type Atronach. Aucune source n’indique ce que contient chaque ensemble aléatoire.　[Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y12](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11](https://tesl-decks.com/en/cards/alfiq-conjurer-vD) · [Y01](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

> **Exemple.** Invocatrice de Hauteroche crée une carte en main. Tuteur d'invocation vérifie une invocation. Avoir le type Atronach ne garantit pas qu’une carte puisse être obtenue par Invocatrice de Hauteroche.

**707.3** S’il n’y a pas de carte qui convienne, le résultat que l’effet prévoit pour ce cas s’applique.

> **Déduit.** Une généralisation éditoriale : chaque effet désigne son propre résultat lorsque rien ne convient. Aucune source ne l’énonce comme une règle.　[Y13](https://legends-decks.com/archives/30402)

**707.3a** Lorsqu’il n’y a pas de créature qui convienne pour Chantre d'Akatosh, un Petit pain spécial 0/1 de coût 1 peut apparaître. Cela n’établit pas le coût d’origine de l’action.

> **Déduit.** Repose sur le wiki de référence et sur des rapports de joueurs. Aucun texte officiel ni enregistrement ne montre le résultat de remplacement pour Chantre d'Akatosh.　[Y13](https://legends-decks.com/archives/30402) · [Y14](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y15](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y37](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**707.3b** Lorsqu’il n’y a pas de créature neutre qui convienne, Collectionneur de rouages invoque Ancien géant, en tenant compte du nombre de déclenchements de Chapardage. Dans la rangée Folie, une créature de coût 12 se transforme après Chapardage en un Ancien géant de coût 13.

> **Déduit.** La note de patch 2.14 indique qu’une créature de coût 12 dans la rangée Folie devient un Ancien géant de coût 13. Le résultat de remplacement de Collectionneur de rouages lui-même n’est pas cité.　[Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

## 8. Traits et mécaniques

### 800. Protection, Coup fatal et Percée

**800.1** Protection empêche la première instance de dégâts que la créature subirait, puis disparaît. Les instances de dégâts suivantes sont vérifiées séparément.

> **Prouvé.** Le glossaire du client définit Protection de cette manière, et le code du client concorde.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt)

> **Remarque.** Un joueur peut aussi avoir Protection, par exemple grâce à Tel Vos Magister (E458).

**800.2** Coup fatal détruit une créature à laquelle une source avec Coup fatal a infligé des dégâts. Si tous les dégâts sont empêchés, Coup fatal ne détruit pas la cible.

> **Prouvé.** Le glossaire du client définit Coup fatal. Que des dégâts entièrement empêchés ne détruisent pas découle de sa formulation sur les créatures ayant subi des dégâts.　[H58](../en/TESL_Solo_2023.html)

**800.2a** Coup fatal s’applique aussi aux dégâts qu’une créature inflige avec sa propre compétence Invoquer.

> **Prouvé.** Le glossaire du client dit que Coup fatal agit par le combat ou par d’autres compétences. Les dégâts d’une compétence Invoquer ne sont pas nommés séparément.　[H58](../en/TESL_Solo_2023.html)

**800.3** Lorsqu’une créature attaquante avec Percée inflige des dégâts à une créature, l’excédent au-delà de la santé restante de la cible est infligé à son contrôleur.

> **Prouvé.** La définition de l’éditeur dans le patch 1.64, confirmée par le code du client.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt)

**800.3a** La riposte d’une créature qui se défend ne reporte pas l’excédent. Coup fatal n’abaisse pas le seuil de calcul de l’excédent. Si Protection a empêché tout le coup, il n’y a pas d’excédent.

> **Prouvé.** Le patch 1.64 dit que Percée ne s’applique pas en défense ; le code confirme la partie sur Protection. La partie sur Coup fatal repose sur le wiki de référence.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

> **Remarque.** Une créature avec Percée amenée à mener un Affrontement pendant le tour de son adversaire n’a infligé aucun dégât excédentaire à l’adversaire (E137).

**800.3b** Pour une action avec Percée, l’excédent est calculé séparément pour chaque cible qui subit des dégâts.

> **Déduit.** Seul le code du client montre que l’excédent est compté pour chaque cible et pas seulement lors d’une attaque. Une carte qui donne Percée aux actions concorde avec cela.　[CC09](TESL_client_code.txt) · [PC17](https://tesl-decks.com/en/cards/ancano-aA) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough) · [N21](TESL_client_strings.txt)

> **Exemple.** L’attaquant a 5 de puissance, Coup fatal et Percée. La cible a 3 points de santé. Sans autres effets, l’adversaire subira 2 dégâts. Si la cible est protégée par Protection, elle survivra au coup et l’adversaire ne subira aucun dégât.

### 801. Ponction, Chapardage et Pourfendre

**801.1** Pendant le tour du contrôleur de la source, Ponction restaure à ce contrôleur une santé égale aux dégâts infligés par la source.

> **Prouvé.** Le glossaire du client l’énonce ; le code du client et deux captures d’écran concordent.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt) · [E413](https://discord.com/channels/915948762638221362/915948762638221366/1033345578958073898)

**801.2** Chapardage se déclenche lorsqu’une créature avec Chapardage inflige des dégâts à l’adversaire, y compris en dehors d’une attaque ou par Percée. Des dégâts infligés à une créature seule ne suffisent pas.

> **Prouvé.** Le glossaire du client parle de tout dégât infligé à votre adversaire ; les notes de patch montrent Chapardage par Percée.　[N21](TESL_client_strings.txt) · [B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [B10](https://legends-decks.com/archives/30437) · [E423](https://discord.com/channels/915948762638221362/918993525939523624/1005221502691594281) · [E342](https://discord.com/channels/186207370303504384/186207370303504384/388101363877281792)

**801.2a** La mort d’Alpha lorsque Chapardage se déclenche par Percée ou par Sous-boss de skouma n’empêche pas l’invocation de Jeune loup.

> **Prouvé.** Indiqué dans les notes de patch 2.13 de l’éditeur.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

**801.3** Pour Pourfendre, la créature doit détruire une autre créature pendant le tour de son contrôleur. Cette créature peut être alliée ou ennemie. Une mise à mort en dehors d’un combat compte aussi.

> **Prouvé.** L’annonce de l’éditeur et le patch 1.63 l’indiquent ; le code du client concorde.　[E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E53](https://en.uesp.net/wiki/Legends:Patch/1.63) · [CC03](TESL_client_code.txt) · [E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903)

**801.3a** Si deux créatures se sont détruites l’une l’autre, la condition est vérifiée séparément pour chacune, en tenant compte du joueur dont c’est le tour. La mort de Seigneur de la serre nocturne en même temps que sa victime n’annule pas son Pourfendre.

> **Prouvé.** La note du patch 1.65 dit que le Pourfendre de Seigneur de la serre nocturne se déclenche même s’il meurt au même moment ; le code du client concorde. En sens contraire, pour l’ancien client : un clip avec un Pourfendre accordé (E561) et les propos de joueurs (E359, E348).　[B10](https://legends-decks.com/archives/30437) · [CC03](TESL_client_code.txt) · [E358](https://discord.com/channels/186207370303504384/186207370303504384/227913404948545536) · [E561](https://www.twitch.tv/justalazygamer/clip/CrackySpikyDelicataOMGScoots) · [E359](https://discord.com/channels/186207370303504384/186207370303504384/285757132073205762) · [E348](https://discord.com/channels/186207370303504384/186207370303504384/336420879221260288)

**801.3b** Se détruire soi-même, détruire un support et défausser une carte ne remplissent pas la condition de Pourfendre.

> **Prouvé.** L’éditeur dit que Pourfendre exige une autre créature. Pour les supports et les défausses, il y a aussi une ligne du patch 2.2 connue seulement par la citation d’un joueur.　[E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903) · [CC03](TESL_client_code.txt) · [E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E288](https://discord.com/channels/186207370303504384/186207370303504384/495091614700666880) · [E148](https://discord.com/channels/186207370303504384/186207622909788161/494739854668595202)

> **Exemple.** Dans le casse-tête N10, le porteur d’Arbalète Vif-argent tue une autre Aspirante de la Morag Tong alliée. Pourfendre est effectué pour le porteur. Si le porteur se détruit lui-même, 801.3b s’applique.

> **Remarque.** Avant le patch 2.8, une créature qui se détruisait elle-même pouvait déclencher son propre Pourfendre (E500).

### 802. Ralliement et Vétéran

**802.1** Lorsqu’une créature attaque, chaque Ralliement qu’elle porte donne +1/+1 à une créature aléatoire dans la main du contrôleur. S’il n’y a qu’une créature dans la main, elle reçoit tous ces bonus.

> **Prouvé.** Le glossaire du client le dit. Plusieurs Ralliement sur une même créature reposent sur le wiki de référence.　[N21](TESL_client_strings.txt) · [U15](https://en.uesp.net/wiki/Legends:Rally) · [E300](https://discord.com/channels/186207370303504384/186207370303504384/517181198519500801)

**802.2** Vétéran donne son bonus après la première attaque si la créature y a survécu.

> **Prouvé.** Le glossaire du client le dit ; un enregistrement montre le marqueur après une attaque.　[N21](TESL_client_strings.txt) · [U14](https://en.uesp.net/wiki/Legends:Veteran) · [E136](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

**802.3** Obtenir à nouveau un trait qu’il possède déjà ne donne pas un autre +1/+1 à Valet maniaque. L’obtention d’un nouveau trait peut aussi le renforcer alors qu’il est hors jeu.

> **Prouvé.** Les notes de patch 2.7 de l’éditeur énoncent les deux parties. Contredit par le souvenir d’un joueur : E220.　[Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E220](https://discord.com/channels/186207370303504384/186207370303504384/1209136244618170368)

### 803. Trahison et Complot

**803.1** Après avoir joué une action avec Trahison, le joueur peut sacrifier une de ses créatures pour rejouer cette action. Des cibles légales sont choisies pour ce nouveau jeu.

> **Prouvé.** Les articles de l’éditeur décrivent Trahison. Le choix de nouvelles cibles pour la répétition n’a pas ici de source directe.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [E517](https://web.archive.org/web/20181125164328id_/https://legends.bethesda.net/en/article/8wRqlkUnCgSoUMqCykmqs/the-elder-scrolls-legends-2-4-patch-notes)

> **Remarque.** Trahison est encore proposée lorsque l’action elle-même remplit vos rangées (E456, E475).

**803.1a** La répétition par Trahison n’est disponible qu’une fois. Ce nouveau jeu compte aussi comme le fait de jouer une action pour les compétences applicables encore en jeu.

> **Prouvé.** L’éditeur limite la répétition à une fois. La partie sur le fait que cela compte comme jouer une action repose sur le wiki et sur des joueurs.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E11](https://en.uesp.net/wiki/Legends:Betray) · [E73](https://discord.com/channels/186207370303504384/620315959730765846/634413261168574484) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

**803.1b** Aucune magie n’est dépensée pour la carte rejouée. Un changement de coût qui ne s’appliquait qu’à la première fois ne passe pas à la répétition ; les changements de coût en vigueur pour toutes les actions ou toutes les cartes sont pris en compte.

> **Déduit.** Repose sur le seul wiki de référence ; il n’existe aucun enregistrement.　[E11](https://en.uesp.net/wiki/Legends:Betray)

> **Remarque.** Bricolage de Barilzar ne permet pas la Trahison avec votre dernière créature (E517) ; depuis 2.6, vous pouvez sacrifier la seule après l’avoir transformée s’il y a une créature ennemie (Y37).

**803.2** Complot exige que ce joueur ait auparavant joué une autre carte pendant le même tour. La simple invocation d’une autre carte par un effet ne remplit pas cette condition.

> **Prouvé.** Le glossaire du client le dit. Qu’une simple invocation ne compte pas est tiré du patch 71 et d’un joueur.　[N21](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E324](https://discord.com/channels/186207370303504384/186207370303504384/432354625270841344)

> **Remarque.** Balmora Puppeteer gagne +1/+1 même lorsque la carte qui l’invoque est celle qui activerait son Complot ce tour-là (E518).

### 804. Exaltation, Dynamiser et Cri

**804.1** Lorsqu’il joue une créature avec Exaltation, le joueur peut payer le coût supplémentaire indiqué. S’il le fait, l’effet d’Exaltation est appliqué et la créature obtient l’état Exalté.

> **Prouvé.** Le glossaire du client le dit.　[N21](TESL_client_strings.txt) · [U22](https://en.uesp.net/wiki/Legends:Exalt) · [X11](https://legends-decks.com/archives/29387) · [E154](https://discord.com/channels/186207370303504384/186207622909788161/1298299007814205452)

**804.1a** Patriarche du temple déclenche séparément l’Exaltation des créatures alliées sans le paiement supplémentaire normal. La condition de la protection de Vivec est vérifiée selon 104.4.

> **Déduit.** Les textes des cartes ne sont connus que par des catalogues de cartes. Qu’aucun paiement ne soit nécessaire découle de la formulation.　[PC06](https://tesl-decks.com/en/cards/temple-patriarch-qi) · [X11](https://legends-decks.com/archives/29387)

**804.2** Chaque infliction distincte de dégâts à l’adversaire augmente un effet Dynamiser applicable pour ce tour.

> **Prouvé.** Le glossaire du client et le patch 2.9 définissent Dynamiser ; un enregistrement montre deux coups distincts donnant deux paliers.　[H58](../en/TESL_Solo_2023.html) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [H62](../en/TESL_Solo_2023.html)

> **Exemple.** Deux coups de 20 dégâts chacun provenant de deux copies de Mère de la nuit ont réduit le coût de Butin de guerre en main de 5 à 4 puis à 3 : le total est de moins 2 pour deux inflictions de dégâts, et non pour quarante points de dégâts. Les deux réductions sont affichées après le début du second déclenchement (00:36,3 et 00:37,5). L’attribution de chaque étape à son propre coup est une déduction.

**804.3** Jouer un Cri augmente le niveau des autres copies de ce Cri. Le niveau maximum est le niveau trois.

> **Prouvé.** Le glossaire du client le dit. Le troisième niveau comme dernier niveau repose sur le wiki de référence.　[N21](TESL_client_strings.txt) · [U23](https://en.uesp.net/wiki/Legends:Shouts)

### 805. Hauts, Bas et Mobiliser

**805.1** Dans le cycle normal, Hauts est actif pendant les tours impairs, Bas pendant les tours pairs.

> **Prouvé.** Indiqué dans les notes de patch 2.11 de l’éditeur.　[E519](https://web.archive.org/web/20190630020505id_/https://legends.bethesda.net/en/article/c4KdbrBH2EINvGELZT0An/the-elder-scrolls-legends-2-11-patch-notes) · [U21](https://en.uesp.net/wiki/Legends:Wax_and_Wane)

**805.2** Mobiliser permet de jouer un objet dans une rangée vide. Une Recrue 1/1 est alors invoquée et équipée de cet objet. Le joueur joue l’objet et invoque la Recrue.

> **Prouvé.** Le patch 2.9 et un journal de développeurs l’indiquent.　[E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E397](https://web.archive.org/web/20201107225742/https://legends.bethesda.net/en/article/5Tg22iag2BluIwDATa0QQB/alliance-war-developer-diary-making-mobilize)

> **Remarque.** Le type de créature de la Recrue dépend de la carte avec Mobiliser qui l’invoque (E397).

### 806. Chasse aux trésors

**806.1** Chasse aux trésors compte les pioches qui conviennent pendant le tour du contrôleur de la créature. La liste peut être complétée sur plusieurs tours.

> **Prouvé.** Le glossaire du client l’énonce.　[H58](../en/TESL_Solo_2023.html)

**806.2** La récompense n’est donnée qu’une fois. Lorsque la créature quitte le jeu, la progression accumulée est remise à zéro.

> **Prouvé.** Le glossaire du client dit que la récompense n’est obtenue qu’une fois ; le patch 2.4 dit que la sortie du jeu remet la progression à zéro.　[H58](../en/TESL_Solo_2023.html) · [Y36](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

**806.3** Si la première carte d’une même pioche de deux cartes complète la liste, la récompense est donnée après que la seconde carte a été piochée.

> **Prouvé.** Indiqué dans les notes de patch de la version 1.69.0.　[T02](https://legends-decks.com/archives/30854)

### 807. Autres termes du client

**807.1** Les règles de cette section répètent les descriptions que le client donne lui-même des termes qui n’ont pas de section propre. Ce sont des textes du client, et non des observations de comportement.

> **Déduit.** Une affirmation éditoriale sur l’origine des formulations de la section.　[E34](TESL_client_strings.txt)

**807.2** Assemblage. Le joueur choisit un bonus. Il est donné à la créature avec Assemblage et à tous les Factotums dans la main et le deck de ce joueur.

> **Prouvé.** Texte du client. Un enregistrement montre un écart avec Bedeviling Scamp qui se lit comme une erreur du client : E90.　[E34](TESL_client_strings.txt) · [E90](https://www.youtube.com/watch?v=3Bb6UcboK8k&t=4s)

**807.3** Indestructible. Une carte avec Indestructible ne peut pas être détruite ni renvoyée dans la main.

> **Prouvé.** Texte du client.　[E34](TESL_client_strings.txt)

**807.4** Pillage. Le Pillage consiste à détruire une rune alliée.

> **Prouvé.** Texte du client.　[E34](TESL_client_strings.txt)

**807.5** Remplacer. Une créature est retirée de la partie, et une nouvelle créature est invoquée à sa place. La nouvelle créature déclenche ses propres compétences Invoquer, mais les autres cartes ne réagissent pas à son invocation.

> **Prouvé.** Le glossaire du client le dit en entier.　[N19](TESL_client_strings.txt) · [E34](TESL_client_strings.txt)

**807.6** Créée. Une carte créée est une carte mise dans la main d’un joueur sans provenir du deck de ce joueur. Voir 707.

> **Prouvé.** Texte du client.　[E34](TESL_client_strings.txt)

**807.7** Traits. Lorsqu’un texte parle des Traits en général, le client énumère Percée, Charge, Ponction, Garde, Coup fatal, Ralliement, Régénération et Protection. Pour les objets, la liste comprend aussi Mobiliser.

> **Prouvé.** Texte du client.　[E34](TESL_client_strings.txt)

**807.8** Immortel. Le client a un statut portant ce nom et la description “You can’t lose the game.” D’après le wiki de référence, la compétence de Vivec donne cet effet au joueur (H20). Voir 104.4.

> **Prouvé.** Le nom et la description du statut sont des textes du client. Que Vivec le donne repose sur le wiki de référence.　[E34](TESL_client_strings.txt) · [H20](https://en.uesp.net/wiki/Legends:Vivec)

**807.9** Envahir. Envahir consiste à améliorer, parmi les Portes d'Oblivion du joueur, celle dont le niveau est le plus élevé. Si le joueur n’a pas de Porte d'Oblivion, une porte est invoquée dans la rangée de droite. Pour les niveaux de la porte, voir A-710.

> **Prouvé.** Le glossaire du client le dit ; l’article des développeurs du 27.09.2019 décrit la même chose.　[N23](TESL_client_strings.txt) · [E396](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [Y22](https://legends-decks.com/archives/29067)

> **Remarque.** Un joueur dit que, lorsque la rangée de droite est pleine, la Porte d'Oblivion est invoquée dans la rangée de gauche (E209). C’est une seule remarque sans test ; aucun enregistrement n’a été trouvé.

**807.9a** Si plusieurs Portes d'Oblivion du joueur ont le même niveau le plus élevé, Envahir améliore la porte de la rangée la plus à droite ; parmi plusieurs portes de ce genre dans une même rangée, la plus à gauche.

> **Prouvé.** La publication officielle du 21.11.2019 le dit ; elle a été lue dans l’aperçu intégré d’un message Discord. Aucun enregistrement du choix n’a été trouvé.　[E56](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539)

**807.10** Inspire. Le fichier du client a un terme Inspire avec la même description que Ralliement (802.1). Le glossaire du client enregistré en 2023 ne le mentionne pas.

> **Prouvé.** Texte du client et un enregistrement du glossaire. Il n’est pas établi qu’une carte du jeu publié ait eu Inspire.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

**807.11** Frénésie. D’après le fichier du client, une créature avec Frénésie doit attaquer pendant son tour, sinon elle est détruite à la fin de ce tour. Le glossaire du client enregistré en 2023 ne mentionne pas Frénésie.

> **Prouvé.** Texte du client et un enregistrement du glossaire. Aucune carte avec Frénésie n’a été trouvée, et le comportement n’a pas été observé.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

## Index des termes

**Action** · 302　Lorsqu’une action est jouée, ses instructions sont effectuées. L’invocation, l’infliction de dégâts, la pioche et les autres événements qu’elles énoncent sont vérifiés séparément.

**Activer** · 304.2　Les compétences avec Activer sont utilisées au choix du joueur. Une compétence normale de ce type peut être utilisée une fois pendant chacun des propres tours du joueur si les utilisations requises sont disponibles.

**Affrontement** · 504.3　Un échange de dégâts de combat prescrit par un effet, sans consommer l’attaque normale.

**After** · 602.4　Indique que la réaction se résout après l’événement nommé. Les limites de l’événement sont établies pour chaque carte : pour une réaction de rune voir 703.4, pour le fait de jouer une action 602.4a.

**Anneau de magie** · 106.3　Un joueur peut, une fois pendant chacun de ses tours, dépenser une utilisation de l’Anneau de magie pour obtenir 1 point de magie supplémentaire pour ce tour. L’anneau n’occupe pas d’emplacement de support.

**Arena** · 108.2　Un mode dans lequel le joueur compose par draft un deck de 30 cartes et dispute avec lui une série de parties : Solo Arena contre l’ordinateur, Versus Arena contre d’autres joueurs. Connu par le wiki.

**Assemblage** · 807.2　Le joueur choisit un bonus. Il est donné à la créature avec Assemblage et à tous les Factotums dans la main et le deck de ce joueur.

**Attaque** · 503　Une créature avec une puissance positive peut normalement attaquer une fois pendant chacun des tours de son contrôleur, à partir du premier tour de ce contrôleur après l’invocation.

**Attributs** · 105　Force, Intelligence, Volonté, Agilité, Endurance.

**Blessée** · 704.1　Une créature peut devenir Blessée à cause de dégâts ou d’un modificateur de santé négatif. Quitter le jeu retire l’état Blessée.

**Capitulation** · 104.1a　Si un joueur capitule, la partie se termine par la victoire de l’adversaire, quelles que soient la santé du joueur qui capitule et la protection de Vivec.

**Carte double** · 203.1　Une carte double compte pour une seule carte dans le deck. Après une pioche normale, ses moitiés deviennent des cartes indépendantes en main.

**Changer** · 706.1　Avec Changer, les dégâts subis, les objets et les modificateurs sont conservés. Forme de bête est une sorte de Changer.

**Chapardage** · 801.2　Chapardage se déclenche lorsqu’une créature avec Chapardage inflige des dégâts à l’adversaire, y compris en dehors d’une attaque ou par Percée. Des dégâts infligés à une créature seule ne suffisent pas.

**Charge** · 503.1a　Charge lève la restriction d’attaque pendant le tour de l’invocation. Les restrictions sur la cible et sur le nombre d’attaques demeurent.

**Chasse aux trésors** · 806　Chasse aux trésors compte les pioches qui conviennent pendant le tour du contrôleur de la créature. La liste peut être complétée sur plusieurs tours.

**Cible** · 603.1　Un objet ou un joueur choisi pour qu’un effet lui soit appliqué.

**Complot** · 803.2　Complot exige que ce joueur ait auparavant joué une autre carte pendant le même tour. La simple invocation d’une autre carte par un effet ne remplit pas cette condition.

**Consumation** · 705.4　Avec Consumation, la carte choisie est retirée de la propre défausse du joueur. Il n’y a pas de seconde destruction.

**Contrôle** · 102　Le côté du joueur sur lequel se trouve une carte à un moment donné.

**Copie** · 706.2　Une copie d’une carte n’a aucun des changements de caractéristiques ni des Traits ajoutés de l’original. Ses autres propriétés, et toute exception, sont déterminées par l’effet qui copie. L’invocation par le nom est régie par 200.2.

**Coup fatal** · 800.2　Coup fatal détruit une créature à laquelle une source avec Coup fatal a infligé des dégâts. Si tous les dégâts sont empêchés, Coup fatal ne détruit pas la cible.

**Coût** · 106.4　Pour payer le fait de jouer une carte, on utilise le coût en vigueur, changements compris. Un jeu gratuit est exempté du coût normal ; voir 600.2.

**Couverture** · 402.4　Protection contre le fait d’être choisi comme cible d’une attaque.

**Créature** · 301　Une carte qui, tant qu’elle est en jeu, occupe un emplacement du côté de son contrôleur dans une rangée. Voir 402.

**Cri** · 804.3　Jouer un Cri augmente le niveau des autres copies de ce Cri. Le niveau maximum est le niveau trois.

**Deck** · 201.1　Un deck construit normal compte de 50 à 100 cartes. Pour une pioche dans le deck voir 700, pour un deck vide 701.

**Déclenchement et résolution** · 602.2　Le déclenchement signifie que la condition de la réaction est remplie. La résolution signifie l’application de ses instructions.

**Défaite** · 104.3　La défaite survient à 0 point de santé ou moins. Une pioche dans un deck vide sans rune intacte réduit la santé à zéro. Pour la protection de Vivec voir 104.4.

**Défausse** · 401.3　La défausse contient les cartes qui y sont mises par destruction, par défausse depuis la main et par d’autres déplacements spécifiés. Pour Exil et Consumation voir 705.

**Déplacer** · 402.5　Lorsqu’une créature se déplace, elle est retirée de la rangée qu’elle occupe et placée dans l’autre rangée.

**Dernier souffle** · 705.1　Une compétence qui se déclenche lorsqu’une créature qui la possède est détruite.

**Désinvoquer** · 603.4a　Le mot du client pour le renvoi d’une créature du jeu dans la main : l’invite “Désinvoquez une créature.” Pour Invoquer d’une créature renvoyée de cette manière, voir 603.4a.

**Dynamiser** · 804.2　Chaque infliction distincte de dégâts à l’adversaire augmente un effet Dynamiser applicable pour ce tour.

**Entrave** · 704.4　Une Entrave normale prive la créature de sa prochaine possibilité d’attaquer pendant son propre tour. Elle prend fin à la fin d’un tour pendant lequel la créature a manqué une attaque à cause d’elle. Une Entrave permanente n’est pas retirée à l’expiration de la durée normale.

**Envahir** · 807.9　Envahir consiste à améliorer, parmi les Portes d'Oblivion du joueur, celle dont le niveau est le plus élevé. Si le joueur n’a pas de Porte d'Oblivion, une porte est invoquée dans la rangée de droite.

**Équiper** · 601.3　Équiper attache un objet au porteur. Un événement Jouer pour un objet ne se produit que lorsqu’il est joué.

**Exaltation / Exalté** · 804.1　Lorsqu’il joue une créature avec Exaltation, le joueur peut payer le coût supplémentaire indiqué. S’il le fait, l’effet d’Exaltation est appliqué et la créature obtient l’état Exalté.

**Exil** · 705.3　Retrait d’une carte de la partie. En lui-même, il ne compte pas comme une destruction.

**Expertise** · 502　À la fin du tour, Expertise vérifie si le joueur a joué au moins une carte de type Action, Objet ou Support pendant ce tour.

**Forme de bête** · 703.3　Une sorte de Changer. Lorsqu’une rune ennemie est détruite, une Forme de bête applicable change la créature avant la réaction par Prophétie. Voir 706.1.

**Frénésie** · 807.11　D’après le fichier du client, une créature avec Frénésie doit attaquer pendant son tour, sinon elle est détruite à la fin de ce tour.

**Garde** · 503.4　Restreint le choix d’une cible d’attaque dans la rangée de l’attaquant.

**Gauntlet** · 108.5　Un événement limité dans le temps avec ses propres règles pour les decks ou les rangées. Connu par le wiki et par les annonces d’événements.

**Hauts / Bas** · 805.1　Dans le cycle normal, Hauts est actif pendant les tours impairs, Bas pendant les tours pairs.

**Indestructible** · 807.3　Une carte avec Indestructible ne peut pas être détruite ni renvoyée dans la main.

**Inspire** · 807.10　Un terme du fichier du client avec la même description que Ralliement (802.1).

**Invoquer** · 601　L’invocation d’une créature, ou le libellé d’une compétence effectuée à l’invocation.

**Jouer** · 600　Le fait de jouer une carte. Pour la différence avec une invocation, voir 601.

**Magie** · 106　La magie actuelle détermine la quantité de magie que le joueur peut dépenser maintenant. La magie maximum détermine la restauration normale de la magie actuelle.

**Main** · 700.2　La limite normale de la main est de dix cartes. Un joueur joue normalement les cartes depuis la main ; voir 401.2.

**Malédiction** · 704.3　Un malus actif dû à une Malédiction reste en place lorsque Régénération restaure la santé. Les règles n’ont pas de section distincte sur Malédiction.

**Minuteur de tour** · 107　La limite de temps d’un tour. Pour un joueur déconnecté et la capitulation automatique, voir 107.4 et 104.1b.

**Mobiliser** · 805.2　Mobiliser permet de jouer un objet dans une rangée vide. Une Recrue 1/1 est alors invoquée et équipée de cet objet. Le joueur joue l’objet et invoque la Recrue.

**Objet** · 303　Lorsqu’un objet est joué normalement, le joueur choisit une créature admissible et l’équipe de cet objet. Le porteur reçoit les changements indiqués. Pour jouer un objet dans une rangée vide avec Mobiliser, voir 303.3.

**Pénurie de cartes** · 701　Si un joueur doit piocher une carte dans un deck vide et possède une rune intacte, une rune intacte est détruite.

**Percée** · 800.3　Lorsqu’une créature attaquante avec Percée inflige des dégâts à une créature, l’excédent au-delà de la santé restante de la cible est infligé à son contrôleur.

**Pioche** · 700　Lors d’une pioche normale, le joueur prend la carte du dessus de son deck. Si le deck est vide, 701 s’applique.

**Ponction** · 801.1　Pendant le tour du contrôleur de la source, Ponction restaure à ce contrôleur une santé égale aux dégâts infligés par la source.

**Porteur** · 303.2　La créature équipée d’un objet. Le porteur reçoit les changements de caractéristiques, de traits et de compétences indiqués.

**Pourfendre** · 801.3　Pour Pourfendre, la créature doit détruire une autre créature pendant le tour de son contrôleur. Cette créature peut être alliée ou ennemie. Une mise à mort en dehors d’un combat compte aussi.

**Prophétie** · 703　Lorsqu’un joueur pioche une carte avec Prophétie pour la destruction d’une rune, il peut la jouer immédiatement et gratuitement. S’il ne le fait pas, la carte reste normalement dans la main.

**Protection** · 800.1　Protection empêche la première instance de dégâts que la créature subirait, puis disparaît. Les instances de dégâts suivantes sont vérifiées séparément.

**Puissance** · 202.1　La puissance d’une créature détermine ses dégâts de combat normaux. Dans la notation +X/+Y, la première valeur se rapporte à la puissance ; voir 202.3.

**Ralliement** · 802.1　Lorsqu’une créature attaque, chaque Ralliement qu’elle porte donne +1/+1 à une créature aléatoire dans la main du contrôleur. S’il n’y a qu’une créature dans la main, elle reçoit tous ces bonus.

**Rangée de Champ** · 402　La rangée de gauche dans une partie normale ; la rangée de droite est la Rangée Ombre. Chaque joueur a son propre côté de chaque rangée.

**Rangée et emplacement** · 402.2　Un côté d’une rangée contient quatre créatures. Pour un joueur, une rangée est pleine si les quatre emplacements de son côté sont occupés.

**Rangée Ombre** · 402.4　En entrant dans la Rangée Ombre, une créature sans Garde obtient normalement Couverture jusqu’au début du prochain tour de son contrôleur. Pour le choix de la cible d’une attaque, voir 503.3.

**Régénération** · 704.3　Régénération restaure la santé au début du tour du contrôleur. Un malus actif dû à une Malédiction reste en place.

**Runes** · 702　Les seuils de rune de départ sont de 25, 20, 15, 10 et 5 points de santé. Lorsque la santé descend à un seuil ou en dessous, la rune intacte correspondante est détruite.

**Sacrifier** · 705.2　Avec Sacrifier, le joueur détruit sa propre carte. Si une créature avec Dernier souffle est détruite de cette manière, 705.1 s’applique.

**Santé** · 202　Pour une créature, la quantité de dégâts qu’elle peut encore supporter ; voir 202.1. Pour un joueur, la santé détermine la défaite (104.3) et les seuils de rune (702).

**Silence** · 704.5　Silence retire les compétences, les objets, les modificateurs de caractéristiques, Couverture et Entrave. Il ne soigne pas les dégâts ; pour un bonus de santé perdu, voir 704.5c.

**Soin** · 704.2　Soin retire les dégâts dans la limite de la santé maximale actuelle de la créature. Un malus de caractéristiques reste en place.

**Source** · 603　La source d’une compétence est la carte à laquelle la compétence appartient. La cible est l’objet ou le joueur choisi pour l’effet. La carte qui a causé l’événement et la source de la compétence qui réagit peuvent différer.

**Support** · 304　Un support joué occupe l’un des quatre emplacements de support de son contrôleur. Il n’utilise d’emplacement dans aucune des rangées.

**Trahison** · 803.1　Après avoir joué une action avec Trahison, le joueur peut sacrifier une de ses créatures pour rejouer cette action. Des cibles légales sont choisies pour ce nouveau jeu.

**Transformer** · 706.3　Avec Transformer, l’ancienne créature est remplacée par une nouvelle sans les anciens objets ni modificateurs. Si la nouvelle créature a Invoquer, cette compétence est effectuée.

**Unique** · 201.3　Une limite d’une copie de la carte lors de la construction d’un deck.

**Vétéran** · 802.2　Vétéran donne son bonus après la première attaque si la créature y a survécu.

**Victoire** · 104.2　La partie se termine par la défaite de l’adversaire, sa capitulation ou un effet qui accorde directement la victoire.

**Voler** · 404.1　Lorsqu’une créature en jeu est volée, son contrôleur change. Voler une carte du deck la déplace dans la main de celui qui vole ; voir 404.2.

**When** · 602.3　When lie une réaction à l’événement nommé. Ce mot ne fixe pas un ordre unique pour toutes les cartes. Pour une rune voir 703.3, pour une action 602.4b et 602.4c, pour Protection 602.6.

## Annexe A · Sources et analyses

Annexe de référence. Les numéros sont conservés pour la comparaison avec les éditions précédentes. Les observations, explications, calculs et propositions de vérification ne sont pas des règles par eux-mêmes.

### 101 · Deck normal

Pour une partie normale avec un deck prêt à l’emploi, prenez de 50 à 100 cartes. Normalement, jusqu’à deux attributs et des cartes neutres sont disponibles. Jusqu’à trois copies d’une même carte sont permises, et une seule d’une carte Unique. La limite s’applique à la composition du deck au début de la partie.

**Règle**　[B02 · Official](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 102 · Trois attributs

Une carte à trois attributs débloque cette combinaison pour le deck entier. La taille minimale devient 75, la taille maximale reste 100. Cette règle s’applique depuis Houses of Morrowind. L’article d’introduction d’UESP décrit encore l’ancien système bicolore.

**Règle**　[B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U01 · Patch](https://en.uesp.net/wiki/Legends:Patch) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 103 · Début et mulligan

Chaque joueur a 30 points de santé et trois cartes de départ. N’importe quel nombre d’entre elles peut être remplacé, y compris les trois. Chaque joueur pioche une carte au début de son premier tour, y compris le joueur qui commence.

**Règle**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 104 · Magie et anneau

La magie maximum normale augmente d’un point par tour jusqu’à 12, et la magie actuelle est restaurée au maximum. Des cartes peuvent porter la magie maximum plus haut. La magie restante n’est pas reportée. Le second joueur possède l’Anneau de magie avec trois utilisations. Une seule peut être dépensée par tour pour un point de magie supplémentaire pour ce tour. L’anneau n’occupe pas d’emplacement de support.

**Règle**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 105 · Condition de victoire

Dans une partie normale, le résultat est déterminé par 104. Réduire la santé est l’une des voies vers la victoire. Une discussion de 2020 décrit une victoire par Unifiez les Maisons en présence de Vivec. En 2023, l’auteur de la question a retiré Vivec avant le coup, et un autre commentateur a rapporté une vérification avec Vivec. Pour Jarl Balgruuf, il y a le texte de la carte, des rapports de 2018 d’un joueur qui a testé la paire et d’un joueur qui a perdu une partie contre Jarl Balgruuf (H80, H81), et une affirmation directe du wiki de référence UESP du 18.08.2019, où Jarl Balgruuf, Unifiez les Maisons et Le temps manque ! sont cités comme des victoires contre lesquelles Vivec ne protège pas. Il n’existe aucun enregistrement d’une victoire par Jarl Balgruuf contre Vivec, et l’épisode Unite ne saurait en tenir lieu.

Recoupement · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [W03](https://www.reddit.com/r/elderscrollslegends/comments/cxybhy/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/)

**Règle**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H24 · Time is Running Out!](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!)

### 201 · Quatre types de cartes

Une Créature met une créature en jeu. Une Action effectue un effet unique. Un Objet équipe une créature. Un Support reste dans son emplacement de support et agit selon son texte. Chaque joueur dispose d’un maximum de quatre supports. Une compétence Activer normale peut être utilisée une fois par tour, sous réserve des utilisations restantes.

**Règle**　[U03 · Card Types](https://en.uesp.net/wiki/Legends:Card_Types) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 202 · Rangées et emplacements libres

Le plateau standard se compose de la Rangée de Champ à gauche et de la Rangée Ombre à droite. Chaque joueur a quatre emplacements dans chaque rangée. Lorsque vous jouez manuellement une carte dans une rangée pleine, vous pouvez sacrifier une de vos créatures. Une invocation automatique par un effet est traitée séparément. Voir 605.4.

**Règle**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [A03 · 1.68.0](https://legends-decks.com/archives/31059)

### 203 · Couverture et Garde

Dans la Rangée Ombre, une créature entrée sans Garde obtient normalement Couverture pendant un tour. Pour Transformer et le changement de contrôle, voir A-307. Une créature avec Couverture ne peut pas être attaquée, mais elle reste une cible pour les actions et les compétences si leur texte permet cette cible. Garde protège sa rangée. Tant qu’une Garde ennemie est disponible, un attaquant dans cette rangée doit choisir une Garde qui convient. Une Garde n’obtient pas Couverture.

**Règle**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [D06 · various](https://legends-decks.com/archives/29299)

### 204 · Vol et défausse

Lorsque Voler prend une créature, celle-ci passe normalement du côté de celui qui vole, dans la même rangée. S’il n’y a pas d’emplacement, voir A-208. Une carte volée dans le deck d’un autre joueur est mise dans la main de celui qui vole. Une carte volée détruite va dans la défausse de celui qui vole. Désinvoquer ordonne de renvoyer la carte dans la main de son propriétaire. Pour le cas précis d’un vol suivi d’un renvoi, voir B-904.

Le 01.05.2023, des joueurs ont débattu de la façon dont une Abomination faite de deux créatures volées quitte le jeu : l’une soutenait que ses parties vont dans les défausses de leurs anciens propriétaires, deux autres qu’elle va dans la défausse comme une seule Abomination ; un test rapide de l’une d’elles a montré une seule Abomination dans sa propre défausse, mais elle a elle-même exclu les vols, il ne tranche donc pas le cas volé (E426). Les captures d’écran montrent une seule carte Abomination avec les deux parties nommées dans son infobulle et aucun second composant séparé dans la partie visible de la liste de la défausse. L’une d’elles a dit que Mecinar sans créatures dans les decks donne une Abomination 1/1 avec des chiffres erronés (E427). En septembre 2023, un joueur a vu des orbes continuer à renforcer un Colossus volé, ce qui s’explique par leur lien avec la créature en particulier (E433).

**Règle**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [E426 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1102652166524637255) · [E427 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1173674851354026057) · [E433 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1156971629931397181)

### 205 · Destruction, sacrifice et retrait

Lorsqu’une créature meurt normalement, elle va dans la défausse. Sacrifier détruit votre propre carte. Dernier souffle réagit à la destruction. Exil retire une carte de la partie. Consumation retire une carte choisie de votre défausse. Ces événements ne doivent pas être substitués les uns aux autres à la lecture d’une condition.

**Règle**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U18 · Consume](https://en.uesp.net/wiki/Legends:Consume) · [D06 · various](https://legends-decks.com/archives/29299)

### 206 · Changement de forme et remplacement

Lorsqu’une créature subit Changer, les dégâts subis, les objets et les modificateurs sont conservés. Forme de bête est un cas particulier de Changer. Lorsqu’une créature subit Transformer, une nouvelle créature avec son propre Invoquer prend la place de la précédente, sans les objets ni les modificateurs de celle-ci. Pour la copie, vérifiez l’opération par rapport au texte de la carte (A-211). Le départ, le remplacement et la mort normale peuvent donner des réactions différentes (A-210).

**Règle**　[U11 · Change](https://en.uesp.net/wiki/Legends:Change) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form) · [D06 · various](https://legends-decks.com/archives/29299)

### 207 · Cartes doubles

Dans le deck, la paire compte pour une seule carte. Une fois une pioche normale achevée, il y a deux moitiés indépendantes en main. Si l’effet qui a fait obtenir la carte est encore en cours, les deux moitiés peuvent recevoir un même modificateur ou aller ensemble dans la défausse. Voir A-212–A-213 et A-512.

En octobre 2024, une joueuse a signalé qu’une carte double avec Prophétie refuse d’entrer en jeu (E434). Sa capture d’écran montre la carte tenue, pendant son propre tour, au-dessus de sa rangée qui a déjà quatre créatures ; la rangée pleine explique probablement le refus, et un défaut n’est pas démontré.

**Règle**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [E434 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1291870157257441330)

### 208 · Vol quand les emplacements manquent

En 2.2.1, le vol depuis des rangées pleines a été corrigé pour Miraak, Arrestation, Volonté de Mecinar et Trahison de Chodala. Si votre côté de la rangée correspondante est plein et que la rangée voisine a de la place, des joueurs signalent un déplacement dans celle-ci. Pour Prédateur souverain, un déclenchement dû au déplacement est décrit. Le Dernier souffle d’Euraxia Tharn est un cas différent. Lorsque les emplacements de support de l’ancien contrôleur sont pleins, l’auteur d’une expérience rapporte que le support est resté chez celui qui l’avait volé. Vérifiez les emplacements au moment du vol en retour.

Pour l’ancien client (avant 2.0, Dire Wolf), deux autres récits, sans enregistrements : avec sa propre rangée pleine, Volonté de Mecinar a déplacé la créature volée dans l’autre rangée et elle y est restée après être revenue (E326) ; Miraak ne pouvait pas voler vers une rangée pleine même s’il y avait de la place dans l’autre (E336).

Le patch 2.15 a une ligne officielle pour un cas en 2.x : “When Euraxia Tharn steals a creature from the right lane, that creature is now properly put into the left lane if the enemy’s right lane is full.” (Y39). La ligne ne dit pas de quel côté il s’agit avec “enemy”, ni si cela compte comme un déplacement.

Déjà pendant la bêta de 2016, des joueurs de l’ancien client (Dire Wolf) écrivaient que Miraak ne volait pas vers une rangée pleine et ne proposait aucun sacrifice (E364). Aucun enregistrement.

**Observation**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [X13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gh1jvg/) · [X23 · Catalogue](https://tesl-decks.com/en/cards/apex-predator-wz) · [V20 · YouTube](https://www.youtube.com/watch?v=-sbWExmwa9Q&t=230s) · [X14 · Catalogue](https://legends-decks.com/archives/31033) · [V21 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=102s) · [E326 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/403341818491568128) · [E336 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/350698350946942977) · [E364 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

### 209 · Ce qui est conservé après le départ

Depuis 2.2.1, l’état Blessée est retiré lorsqu’une créature quitte le jeu. N’utilisez pas l’ancien état Blessée pour une nouvelle vérification après le retour. Le patch confirme séparément qu’une créature qui vient d’être sacrifiée peut être renvoyée lorsque Nécromancien du Ver noir, Nécromancien d'Ordiniran et Araignée de rouage sont joués dans une rangée pleine, si les conditions de la compétence correspondante sont remplies. Avec une seule carte éligible, Nécromancien d'Ordiniran l’a invoquée sans fenêtre de choix dans un enregistrement de 2018 (E118).

Pour les objets, il n’y a que des réponses de joueurs d’avril 2018 : Mentor’s Ring ne revient pas en main quand son porteur est renvoyé par De justesse (E86). Il n’y a pas d’enregistrement.

Des joueurs de l’ancien client (avant 2.0, Dire Wolf) ont aussi écrit en septembre 2017 qu’une créature désinvoquée perd son objet, qui va dans la défausse (E333). Pas d’enregistrement.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E118 · YouTube](https://www.youtube.com/watch?v=dpj-nXXpp7k&t=771s) · [E333 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/361251543405821952)

### 210 · Quand un remplacement ne compte pas comme un départ pour une compétence

Dans une discussion du 13 octobre 2019, des joueurs ont décrit l’apparition d’un Umaril supplémentaire lors de Transformer. Le patch 2.15 du 31 octobre exclut explicitement ce résultat. Selon 2.7, Manoir hanté ne compte pas les transformations dans le calcul de son bonus. En 2.11, une fausse marque de mort de la cible de Porteur de cauchemars dans l’historique a été corrigée. Pour Une nouvelle ère, Désinvoquer et Transformer, vérifiez les différents cas.

**Patch**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH)

### 211 · Copie, invocation par le nom et récupération des objets

Pour Doppleganger, des joueurs décrivent une copie de base sans les objets de la cible. En 2.12, cinq cartes, dont Sainte dorée, ont reçu une formulation qui parle d’invoquer une carte par son nom au lieu de créer une copie. Pour Maître d'armes après Sombre renaissance, le patch 2.7 garantit séparément l’accès aux anciens objets pour les rééquiper. Si les objets sont de nouveau visibles, cela ne prouve pas encore que la copie elle-même hérite des objets.

**Déduction**　[Y23 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 212 · Un seul effet de pioche, deux moitiés

Des participants à deux discussions rapportent que Vassal de l'Alliance, lorsque les deux conditions sont remplies, renforce les deux moitiés de Cape et Dague. Lorsqu’Élytra noble et Malrosée sont piochées par Recrue de la guilde des voleurs, un joueur décrit une vérification du coût combiné de 8 et une réduction de 1 pour chaque moitié. Cela concorde avec un traitement de la paire avant sa séparation. D’après les nombres finaux, on ne peut pas exclure un transfert du modificateur aux deux moitiés lors de la séparation.

**Observation**　[Y24 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bn2kam/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 213 · Défausse d’une paire et révélation de la carte restante

Pour le Chapardage de Voleuse perspicace, un joueur a rapporté qu’à l’étape de la défausse, Valet maniaque et Mutation maniaque fraîchement piochés formaient encore une seule option de choix. Après la séparation, il est possible de défausser une moitié. En 2.14, la révélation de l’autre moitié lorsque la première est jouée a été corrigée ; en 2.15, la même chose a été corrigée pour le cas où la première est défaussée par Flambeuse de la taverne ou Conspirateur du palais. Ces deux corrections concernent la visibilité des informations pour l’adversaire.

**Observation**　[Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 214 · Umaril après De justesse

Des rapports de 2019 et 2020 décrivent le retour d’Umaril lui-même de la main au jeu. L’auteur du second rapport a précisé qu’après De justesse, la créature était allée de la main dans l’autre rangée, sous Silence. Aucune copie n’est restée en main. Cela distingue un retour de la création d’une copie supplémentaire. Pour Transformer, A-210 s’applique. Pour Une nouvelle ère, X05 porte sur la créature d’un autre joueur et sur une zone de destination différente.

**Observation**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Z13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 215 · Retour et copie d’Umaril

Sombre renaissance crée explicitement une copie. Par conséquent, lorsqu’Umaril est sacrifié, son propre retour et la création d’une copie sont compatibles. Selon un rapport du 8 octobre 2019, le joueur a obtenu un Umaril supplémentaire. Pour Illusionniste de Fortdhiver, le texte promet le retour de la créature qui a disparu. Dans le rapport de ce même joueur, Umaril est apparu sous Silence dans l’autre rangée, et à la fin du tour une seconde copie n’est pas apparue. Dans l’épisode de TES MEISTERS du 1 mars 2020, l’hôte rapporte aussi l’absence d’une seconde copie (V36). La correction de 2.15 concerne Transformer. Une vérification image par image de cet épisode montre Umaril apparaissant aussitôt dans l’autre rangée et aucun second à la fin du tour ; un second Illusionniste sur cet Umaril n’apporte rien dans l’autre rangée, et Umaril revient dans sa propre rangée à la fin du tour (E128). Un enregistrement de 2019 avec Cast Into Time montre le même passage dans l’autre rangée (E125).

**Observation**　[K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [K15 · Catalogue](https://tesl-decks.com/en/cards/winterhold-illusionist-rT) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V36 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=165s) · [E128 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=193s) · [E125 · YouTube](https://www.youtube.com/watch?v=vWAb_HEfJqc&t=43s)

### 301 · Début du tour

Le bonus d’objet de Maître fabricant d'épées intervient avant la pioche normale. La pioche normale précède elle-même les effets de début de tour qui ajoutent des cartes à la main. Pour Régénération, la phase est connue, mais sa position par rapport à Maître fabricant d'épées n’est pas fixée par ces corrections.

**Patch**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [B11 · 2.2.1](https://legends-decks.com/archives/30659) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 302 · Jeu et résultat

Distinguez Jouer, Invoquer et Équiper. Une créature peut apparaître par la compétence d’une autre carte. Elle a été invoquée, mais le joueur n’a pas forcément joué cette carte. De même, équiper un objet par un effet n’est pas la même chose que jouer un objet. Ne comptez pas automatiquement de tels événements pour les conditions Jouer.

**Règle**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 303 · Attaques et actions

Pendant votre tour, vous pouvez jouer des cartes avec la magie disponible et attaquer avec des créatures prêtes. L’ordre des décisions individuelles compte. Par exemple, pour que Forme de bête se déclenche à la destruction d’une rune, mettez d’abord en jeu une créature possédant cet effet. Prophétie crée une possibilité distincte de jouer une carte pendant le tour d’un autre joueur.

**Règle**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 304 · Fin du tour

Expertise vérifie si le joueur a joué au moins une Action, un Objet ou un Support pendant son tour. Le bonus est appliqué à la fin du tour. Trois cartes qui conviennent dans un tour ne donnent pas à elles seules trois déclenchements d’une même compétence Expertise. Équiper par un effet sans jouer un objet ne remplit pas la condition. Un retour à la fin du tour peut arriver trop tard pour une autre compétence de fin du tour. En septembre 2018, un joueur a expliqué que Tel Vos Magister, renvoyé par Illusionniste de Fortdhiver, ne donne pas de Protection dans cette même fin du tour, parce qu’il ne réapparaît qu’après elle (E25). Il n’y a pas d’enregistrement.

**Règle**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [E25 · Steam](https://steamcommunity.com/app/364470/discussions/0/1734338354736797104/)

### 305 · Ordre au sein d’Expertise

Depuis le patch 2.12, la compétence de Langue de miel de la Guilde est traitée avant les compétences de Cavalier de la Guilde et d’Assoiffé de sang de la Guilde. L’ordre relatif des deux dernières n’est pas indiqué dans cette entrée.

**Patch**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 306 · Rangées spéciales

Au début de son tour, le joueur qui contrôle la créature ayant la puissance la plus élevée dans Démentia inflige 3 dégâts à l’adversaire. Dans Mania, c’est la santé la plus élevée qui est vérifiée, et la récompense est une carte. Ces conditions remplacent la propriété normale de la rangée. Pour des valeurs égales, il n’y a pas de décision ici. Pour les interactions particulières d’autres rangées, voir A-308.

**Règle**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes)

### 307 · Couverture lors d’un changement d’état et de contrôle

Depuis 2.3, Transformer dans la Rangée Ombre n’accorde pas à lui seul Couverture de nouveau. En 2.11, l’échange de Langue de miel de la Guilde à la fin du tour est illustratif. En arrivant dans la Rangée Ombre, Langue de miel de la Guilde obtient Couverture, puis la perd aussitôt au début du tour du nouveau contrôleur. L’absence de l’icône dans la position finale ne montre pas que Couverture n’a pas été accordée.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 308 · Monastère et Folie

Dans Monastère, une créature avec Ponction qui meurt de la riposte ne reçoit pas le +1/+1 salvateur avant de mourir, selon la correction de 2.7. Dans Folie, depuis 2.14, le Chapardage d’une créature de coût 12 donne un Ancien géant de coût 13. Une nouvelle augmentation du coût est possible. La règle de Folie ne détermine pas le comportement de la Rangée Ombre normale.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 309 · Delphine l'aubergiste et les Dragons invoqués par un effet

Déterminez d’abord ce que le joueur a joué. Selon deux discussions, l’apparition d’un Dragon par Réanimation ou par l’effet d’Alduin, et l’apparition d’Automate songeur par Assaut du Vieux pinceur, n’ont pas transformé Delphine. Le fait de jouer Alduin lui-même en tant que Dragon serait un événement distinct. Ces cas testent la condition Jouer. Le patch 2.4 indique séparément le moment After pour Delphine et Chantre d'Akatosh. Tester ce moment exige de jouer une carte qui convient dans un cas où l’ordre change le résultat.

**Observation**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [K01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/daryt4/) · [K02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e0vsgz/)

### 401 · Droit d’attaquer

Une créature normale avec une puissance positive attaque une fois pendant chacun des tours de son contrôleur, à partir du tour qui suit son apparition. Charge lui permet d’attaquer aussitôt. Entrave lui fait sauter une attaque. La cible est l’adversaire ou une créature ennemie disponible dans la même rangée. Voir A-203.

**Règle**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle) · [D06 · various](https://legends-decks.com/archives/29299)

### 402 · Dégâts et Affrontement

Lorsqu’une créature est attaquée, les deux participants s’infligent mutuellement des dégâts égaux à leur puissance. Lorsqu’un joueur est attaqué, le joueur subit les dégâts. Affrontement provoque aussi un échange de dégâts. La seule présence d’un échange ne prouve pas encore que la condition “attacks” est remplie. Pour Percée pendant Affrontement, il existe une instruction distincte. Un enregistrement de 2019 ne montre aucun excédent au joueur quand une créature avec Percée est amenée à un Affrontement pendant le tour de son adversaire (E137).

**Règle**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [E137 · YouTube](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s)

### 403 · Protection et Coup fatal

Protection empêche les premiers dégâts puis disparaît. Coup fatal détruit une créature à laquelle la source a réellement infligé des dégâts. Si tous les dégâts sont absorbés par Protection, ce coup ne donne à Coup fatal aucun motif de détruire la créature protégée.

**Déduction**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 404 · Percée

Lors d’une attaque, l’excédent au-delà de la santé restante de la cible est subi par l’adversaire. En défense, ce report ne s’applique pas. Coup fatal n’abaisse pas le seuil de calcul à un. Protection sur la créature qui se défend absorbe entièrement le coup. Les dégâts reportés peuvent déclencher Chapardage et détruire une rune.

**Règle**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 405 · Ponction et Chapardage

Ponction restaure au joueur une santé égale aux dégâts infligés par la source pendant le tour de ce joueur. Chapardage peut être déclenché par n’importe quels dégâts de cette créature à l’adversaire, y compris par Percée et par des dégâts en dehors d’une attaque (voir A-810). Des dégâts infligés seulement à une créature ne satisfont pas à eux seuls Chapardage. Certaines cartes peuvent déclencher explicitement la compétence d’une autre manière.

**Règle**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 406 · Ralliement, Pourfendre et Vétéran

Ralliement, à l’attaque, donne +1/+1 à une créature aléatoire en main et peut se produire plusieurs fois. Pourfendre exige de détruire une autre créature pendant votre tour. Vétéran exige de survivre à la première attaque et donne le bonus après celle-ci. Une mort avant la vérification de survie exclut Vétéran.

**Règle**　[U13 · Slay](https://en.uesp.net/wiki/Legends:Slay) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U15 · Rally](https://en.uesp.net/wiki/Legends:Rally)

### 407 · Mort au cours d’un effet

Pour Seigneur de la serre nocturne, Pourfendre se déclenche quand même s’il meurt en même temps que sa victime. Pour Alpha, lorsqu’il meurt pendant Chapardage par Percée ou par Sous-boss de skouma, Jeune loup apparaît quand même. Les deux résultats sont consignés pour ces cartes. Voir aussi A-607.

Un joueur a écrit en novembre 2019 que lorsque Cicero et la créature qu’il détruit meurent tous les deux et ont tous les deux Pourfendre, les deux compétences se déclenchent (E74). Il n’y a pas d’enregistrement.

**Patch**　[B10 · 1.65](https://legends-decks.com/archives/30437) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 408 · Blessure et soin

Les dégâts subis et un modificateur de santé négatif peuvent donner l’état Blessée. Soin retire les dégâts jusqu’au maximum actuel. Régénération le fait au début du tour du contrôleur. Les deux laissent la réduction de caractéristiques due à une Malédiction.

**Règle**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 409 · Silence

Silence retire les compétences, les objets, les modificateurs de caractéristiques, Couverture et Entrave. À lui seul, il ne soigne pas les dégâts normaux. Si un bonus de santé positif est retiré, voir B-906. Lorsque des traits et Silence sont donnés simultanément, les traits sont accordés d’abord, puis Silence est appliqué. Il s’agit d’une correction distincte de 1.69.

**Règle**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 410 · Durée d’Entrave

Une Entrave normale prive une créature de sa prochaine attaque. Lorsque la durée importe, lisez la carte en question : par exemple, Arrestation applique une Entrave permanente.

**Règle**　[U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle)

### 411 · Chapardage et Vétéran avec une rune détruite

Selon des rapports de joueurs, Chapardage dû à des dégâts à l’adversaire se résout avant la réaction de rune. Pour Vétéran, le résultat inverse est décrit. Précurseur du Pacte détruit une rune lors de sa première attaque et meurt d’Éclair foudroyant issu de Prophétie. Selon le rapport d’un participant, le joueur ne reçoit pas la copie supplémentaire. Pour exclure d’autres raisons à l’absence de la pioche, il faut de la place en main et une copie de plus dans le deck. Un ordre unique pour toutes les compétences When et After ne peut pas être déduit de ce rapport. Un enregistrement d’avril 2021 montre que le marqueur de Vétéran reste tant qu’une Prophétie est en attente (E136) ; il ne montre pas si une copie restait dans le deck.

**Observation**　[T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ezme8m/) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [X20 · Catalogue](https://tesl-decks.com/en/cards/forerunner-of-the-pact-sX) · [E136 · YouTube](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

### 412 · Dégâts mortels et bonus ultérieur

En 2.2.1, il est explicitement établi pour Dragon éternel que les dégâts de combat mortels sont traités avant le bonus +5/+5. Si les dégâts initiaux sont mortels, ce bonus ne sauve pas le Dragon. Le même patch exclut les déclenchements de Pourfendre pour la destruction d’un support et pour la défausse de cartes. Pour Sanctuaire de la Confrérie et Distilleuse du Bois noir, une correction concernant la mort du tueur est signalée, mais le résultat exact n’est pas précisé. En 2.12.1, un cas distinct a été corrigé : tant qu’un Sous-boss de skouma allié est en jeu, le Chapardage de Distilleuse du Bois noir se déclenche si elle meurt pendant Pourfendre.

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [U13 · UESP](https://en.uesp.net/wiki/Legends:Slay) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1)

### 413 · La Protection du joueur et Ambassade du Thalmor

Pour Tempête de glace en présence d’Ancano, les dégâts excédant la santé de plusieurs cibles peuvent affecter le joueur. Dans une expérience avec la Protection du joueur, l’auteur rapporte qu’une partie des dégâts est passée. Dans une expérience distincte avec Ambassade du Thalmor, le joueur n’a subi aucun dégât. Le support interdit les dégâts provenant d’actions. Protection protège contre une instance de dégâts. Pour connaître le nombre exact de coups distincts, les valeurs à chaque étape sont nécessaires.

**Observation**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [V22 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=220s) · [V24 · YouTube](https://www.youtube.com/watch?v=4suuDm8U6_k&t=106s) · [X22 · Catalogue](https://tesl-decks.com/en/cards/thalmor-embassy-ql)

### 414 · Autodestruction et Pourfendre

Depuis 2.8, une créature qui se détruit elle-même ne déclenche pas son Pourfendre. En cas de mort mutuelle, vérifiez séparément la mise à mort de l’autre créature (A-407). Pour Arbalète Vif-argent et Épée de l'Enfer, le porteur lui-même est pris en compte lors du choix de la cible. Par exemple, un Dragon ennemi avec un tel objet ne contourne pas la protection de Grande-maîtresse Delphine. Un enregistrement de 2025 montre que le gain de Dawnfang est compté six fois pour des créatures mortes après que son porteur a été sacrifié (E111).

**Patch**　[Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [B10 · Patch archive](https://legends-decks.com/archives/30437) · [E111 · YouTube](https://www.youtube.com/watch?v=QaTMhM5xX-s&t=8645s)

### 415 · Invulnérabilité et cibles disponibles

En 2.6, la sélection de créatures et de joueurs immunisés contre les dégâts a été corrigée pour les attaques et les effets qui ne font qu’infliger des dégâts. En 2.7, les cartes temporairement invulnérables ont été exclues des cibles de dégâts aléatoires. Depuis 2.11, lorsque Pourfendeur de mages est la seule créature, il est interdit de jouer Tempête de glace, Orage de feu, Brûler et piller, Explosion de flammes, Flammes de la trahison et L'Année écarlate. Vérifiez séparément l’étendue de l’immunité et la présence d’autres cibles.

En mai 2023, des joueurs ont noté en passant qu’une action de tempête ne peut pas être jouée sur un plateau vide, alors qu’un éclair peut être dirigé contre soi-même (E441). C’est une conversation et non un test.

Pour une carte, cela figure dans les notes de patch : depuis 2.10, “Debilitate can no longer be played while the board is empty.” (E555).

**Patch**　[Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E441 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1108340870295605268)

### 416 · Quand son propre Dernier souffle tue une créature revenue

Un Seigneur de la serre nocturne 8/8 attaque un Archimage Indoril 6/6. Après l’échange, il reste 2 points de santé au Seigneur de la serre nocturne. Selon le rapport, Pourfendre fait revenir l’Archimage Indoril du côté du Seigneur de la serre nocturne. Puis le Dernier souffle de l’Archimage Indoril mort inflige 6 dégâts au côté du Seigneur de la serre nocturne, y compris à l’Archimage Indoril revenu. Sa seconde mort inflige 6 dégâts en retour à ses anciens alliés dans la même rangée. Si la première vague s’était terminée avant l’invocation, elle n’aurait pas pu tuer l’Archimage Indoril revenu. L’observation suggère que le premier effet conserve le côté qu’il visait lorsque le contrôle de la créature change.

**Observation**　[K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx) · [K12 · Catalogue](https://tesl-decks.com/en/cards/indoril-archmage-iR) · [B10 · Patch archive](https://legends-decks.com/archives/30437)

### 417 · Exil par Aubéclat

Depuis le 27 juin 2019, le porteur d’Aubéclat exile, par Pourfendre, les Morts-vivants qu’il a tués. Selon un rapport du 7 novembre, Esprit fantomatique a donné +3/+3 bien qu’il ait été exilé. En vérifiant le résultat, distinguez une mort suivie d’un exil d’une mort remplacée par un exil. Ce cas est compatible avec deux ordres. Le bonus a pu être appliqué avant l’exil ou conservé jusqu’à une exécution ultérieure. Comparez avec A-416, où le résultat distingue l’ordre.

Avant cette date, le 04.06.2019, des joueurs ont répondu que le Pourfendre du porteur ne se déclenche pas quand Aubéclat détruit un Mort-vivant : la destruction est faite par l’objet (E75). Il n’y a pas d’enregistrement.

Sur l’ordre de la destruction et de l’Exil, il existe une déclaration d’un joueur du 04.04.2023 : Aubéclat déclenche quand même Dernier souffle (E145). Elle plaide pour la mort suivie de l’Exil. Il n’y a pas d’enregistrement.

D’autres joueurs décrivent le même ordre en 2019, 2021 et 2022, l’un d’eux citant une vidéo du 27 juin 2019 qui n’a pas été ouverte (E198). En décembre 2021, un autre joueur a écrit que l’Exil remplace la destruction et que Dernier souffle ne se déclenche pas, puis, plus tard le même jour, a reconnu qu’il avait tort, après que l’autre joueur a parlé d’une vidéo (E199). Il n’y a aucun enregistrement qui ait été vérifié.

En juin et juillet 2019, un joueur a mis un lien vers un enregistrement (non ouvert) et a écrit qu’Aubéclat ne contourne pas Dernier souffle, et un autre a rapporté que le Dernier souffle de son Skeletal Dragon s’était déclenché bien qu’Aubéclat l’ait frappé d’Exil (E248). Il n’y a aucun enregistrement qui ait été vérifié.

**Observation**　[K09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dt0hkb/) · [K10 · 2.11 · effective date](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [E145 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/1092854227296079882) · [E198 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [E199 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/923932798132310058) · [E248 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/595816856686821386)

### 501 · Seuils

Les runes standard correspondent à 25, 20, 15, 10 et 5 points de santé. Lorsque la santé atteint pour la première fois un seuil ou descend en dessous, la rune intacte correspondante est détruite et donne normalement une carte (pour l’exception de Pénurie de cartes, voir A-507). Restaurer de la santé ne fait pas à lui seul revenir une rune.

**Règle**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [D05 · various](https://legends-decks.com/archives/29038)

### 502 · Le choix lors d’une pioche

Une carte avec Prophétie reçue pour la destruction d’une rune peut être jouée gratuitement tout de suite ou gardée en main. Une pioche normale de la même carte ne donne pas cette option. Dans l’enregistrement d’une partie, le dos de la carte ne prouve pas que le joueur a reçu une Prophétie.

**Règle**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 503 · Avant la réponse de l’adversaire

Lorsqu’une rune ennemie est détruite, vos créatures avec Forme de bête changent de forme. Pour Héraut des Compagnons, les développeurs ont précisément établi que +1/+1 est donné aux loups-garous alliés avant qu’une Prophétie soit jouée. En 1.66, le glossaire a été précisé ; en 1.66.1, le bonus a été corrigé.

**Patch**　[R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 504 · Après la réponse de l’adversaire

Pilleuse implacable et Guérisseur d'Aubétoile, après les changements correspondants, permettent à une Prophétie d’intervenir avant les dégâts ou le soin supplémentaires. Depuis la 2.10, si l’adversaire a appliqué Silence au moyen d’une Prophétie à la source d’un tel After, la compétence n’est pas exécutée pour cette rune.

**Patch**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 505 · Qui a détruit la rune

Depuis la 2.12, la destruction d’une rune par les dégâts d’une rangée spéciale déclenche aussi les réactions applicables. Vérifiez la condition complète. Les formules “a rune is destroyed” et “a friendly creature destroyed a rune” demandent des preuves différentes. Les dégâts de rangée n’établissent pas à eux seuls l’identité d’une créature.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [D05 · various](https://legends-decks.com/archives/29038)

### 506 · Plusieurs runes

Un coup qui fait passer de 26 à 19 franchit les seuils 25 et 20. Si les deux runes sont intactes, il y a normalement deux raisons de piocher. C’est une déduction arithmétique ; pour l’exception avec un deck vide, voir A-507. L’ordre de deux Prophéties, le soin et les dégâts répétés d’Anneau de Namira ne peuvent pas être déterminés à partir du nombre de runes.

**Déduction**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227)

### 507 · Deck vide

D’après des témoignages de joueurs, une tentative de piocher une carte dans un deck vide détruit une rune restante. S’il n’y a déjà plus de runes au moment de la tentative, le joueur perd la partie, à moins d’être protégé contre la défaite (A-511). Le seul fait que la dernière carte ait été retirée ne signifie pas une défaite immédiate.

**Observation**　[F01 · Article](https://legends-decks.com/archives/1310) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/)

### 508 · Main pleine

Normalement, dix cartes constituent le repère pour la pioche. Des cas avec onze sont décrits, lorsque la dixième était une carte double ou que le joueur gardait une Prophétie. Sur l’image P09, il y a 100 cartes en main (voir A-510). Pour Grâce de la Feuille détrempée et Récupération, toute tentative d’ajout au-delà de la limite normale est interdite depuis le correctif 2.9.1 de mai. Voir A-509. N’étendez pas une restriction particulière à tous les effets.

**Observation**　[F01 · Article](https://legends-decks.com/archives/1310) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [F04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/kj8poh/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 509 · Main pleine avant la tentative de pioche

Si la main est pleine au moment du soin, Grâce de la Feuille détrempée reste dans la défausse et ne tente pas de revenir. Il n’y a pas de nouvelle pioche de cette copie qui pourrait provoquer les dégâts d’Ayrenn. Récupération ne pioche que le nombre d’objets qui tiennent en main. La correction a été signalée le 3 mai 2019 ; l’archive la date du 4 mai. La publication 2.10 du 28 mai répète le résultat. Pour la période du 3–4 mai, la date d’une vidéo seule ne suffit pas.

**Patch**　[L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04 · Patch archive](https://legends-decks.com/archives/31218) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 510 · Cent cartes en main

L’infobulle de Kisel999-OTK affiche 182 cartes dans le deck et 100 en main. Le client d’origine pouvait donc afficher un état avec plus de dix cartes. Pour statuer sur une carte précise, établissez quelle opération ajoute à la main. Par ailleurs, Solo_mag décrit la conservation des actions d’Hannibal Traven et la répétition de Siège de Stros M'Kai au moyen de Therana. La date de son image d’après la légende est le 6 décembre 2019 ; la publication est datée du 24 avril 2023. La manière dont les cent cartes ont été obtenues est inconnue. Dans un autre enregistrement avec le même adversaire (A-817), Solo_mag a 79 cartes dans le deck et 10 en main, et l’action choisie est brûlée. Ce sont des états de jeu différents. La lecture du compteur n’annule pas la vérification particulière de A-509.

En octobre 2021, un joueur du canal russe a vu 16 cartes dans la main de l’adversaire, et un autre a répondu que les cartes de Hannibal Traven et du Siège peuvent être mises en main au-delà de dix. En novembre, Solo_mag a objecté que les cartes commencent quand même à brûler vers la carte n° 29 environ, ou 32 selon un comptage ultérieur (E70). Cette limite approximative ne s’accorde pas avec les 100 cartes ci-dessus ; les captures d’écran n’ont pas été ouvertes et il n’y a pas d’enregistrement.

Un joueur d’un autre canal cite les mêmes moyens de dépasser dix : une Prophétie non jouée, Siège de Stros M'Kai (juin 2020) et Hannibal Traven (mars 2022) (E171) ; en 2020, un autre participant a qualifié de bug le passage par Traven. Il n’y a pas d’enregistrement.

En septembre 2021, un joueur qui a fait un test avec Hannibal Traven a donné une limite différente : “The true maximum is 37”, après quoi la carte ajoutée disparaît (E195). Cela diffère du fait que les cartes brûlent vers la carte n° 29 ou 32 environ, indiqué plus haut (E70) ; aucune des deux valeurs n’est confirmée par un enregistrement.

**Observation**　[P09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17ui4ul/new_stupid_world_record_by_otk_clan/) · [P07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12xvnov/not_a_bug_but_a_feature/) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [E195 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/888872469115576350) · [E171 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/957366134187917363)

### 511 · Vivec et le deck vide

Vivec protège avec une santé non positive et lors d’une pioche sans cartes ni runes. Dans un enregistrement de juin 2019, le joueur a 0 point de santé, le deck est vide, le client affiche “Votre deck est vide” (à l’écran : «Ваша колода пуста»), la santé reste à 0 et le joueur continue de jouer des cartes. Dans un enregistrement de juillet 2019 sans Vivec, la santé avec un deck vide passe de 10 → 5 → 0, après quoi le joueur perd la partie. Sentinelle en furie n’empêche pas cela. Le wiki de référence UESP décrit la même chose : sans runes, la santé est réduite à 0. L’écart avec la discussion de 2023 peut s’expliquer par une santé de départ différente ; cela n’est pas vérifié. Vivec n’empêche pas la victoire directe de l’adversaire au moyen d’Unifiez les Maisons. Voir 104.3b, 104.4 et 701.

Un joueur qui faisait un test en avril 2018 a écrit que sous Vivec, à santé négative, sa rune restait intacte alors que le deck était vide, et qu’elle pouvait de nouveau être détruite une fois sa santé positive, étant seulement hors d’atteinte jusqu’à 5 de santé ou plus (E274). Des captures d’écran, et non un enregistrement, montrent une rune encore allumée à −209, et à −944 avec Pénurie de cartes ; elles ne montrent pas ce qui l’a brisée ensuite.

Recoupement · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**Observation**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [X12 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/151e1g7/) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H23 · Runes](https://en.uesp.net/wiki/Legends:Runes) · [E274 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/440260550220447744)

### 512 · Huit cartes et deux pioches

Il y a huit cartes en main. La première carte piochée est une carte double, la deuxième une carte normale. Si l’effet prend les deux cartes avant la division, le résultat est de dix cartes, puis de onze. Si la première se divise à temps, la main est déjà pleine avant la deuxième pioche. Les deux résultats sont donnés dans la réponse d’un joueur, mais sans les noms des sources. Pour une carte précise, l’ordre reste ouvert pour l’instant.

**Point ouvert**　[Y26 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dmdvkx/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y35 · Developer diary](https://bethesda.net/en-AU/news/dev-diary-double-cards-and-the-art-of-lane-conditions) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/)

### 513 · Où va le bonus en cas de débordement

Si, à cause d’une main pleine, une créature qu’une Lacération d'âme de deuxième ou troisième niveau a tenté de rendre est détruite, le bonus ne passe pas à la créature la plus à droite dans la main. Cela a été corrigé en 2.7. Comparez avec Grâce de la Feuille détrempée (A-509), pour laquelle la vérification de la capacité peut arrêter la tentative de retour elle-même.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/)

### 601 · Ce que désigne le texte

Lisez d’abord la condition en entier. Dans le client d’origine, les développeurs ont explicitement distingué le moment After pour un certain nombre de cartes. When ne garantit pas à lui seul la résolution avant l’effet principal (A-602). Distinguez le moment de l’événement, l’ordre des effets et les exigences portant sur la source (A-609, B-610). Un seul mot ne fixe pas un ordre général entre deux cartes quelconques. Un événement peut avoir des conditions supplémentaires, par exemple la survie ou la source des dégâts.

**Déduction**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran)

### 602 · Le texte et le comportement peuvent diverger

En 1.63, le texte de trois réactions aux actions a été précisé sans changer leur fonctionnement. Les anciennes formulations anglaises sont reconstituées en A-620. En 2.4, au contraire, pour Chantre d'Akatosh et Delphine l'aubergiste, les développeurs ont corrigé le moment lui-même pour qu’il corresponde au texte. Pour une ancienne séquence, vérifiez la date des deux changements.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 603 · Qui a vu la carte jouée

Si un joueur prend Savant d'Artaeum ou Ensorcemage de Lillandril avec une action, la nouvelle carte alliée ne réagit pas à l’action de vol elle-même. Une vérification du joueur auquel appartient la carte au moment où l’action se termine ne suffit pas à elle seule pour prévoir ce résultat.

**Patch**　[A05 · 2.7](https://legends-decks.com/archives/30865) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 604 · Quelles données sont mémorisées

Selon le patch 2.10, Chantre d'Akatosh enregistre le coût de l’action au moment où elle est jouée. Pour une réduction dynamique, il existe un témoignage contesté plus tardif (B-815). Comparez avec la disparition du supplément en A-818. La place disponible pour l’invocation tient compte du résultat de l’action. Si les deux rangées étaient pleines, que l’action a libéré un emplacement et que Chantre est resté en jeu, le fait que les rangées étaient pleines au début n’empêche pas l’invocation.

**Patch**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 605 · Actions imbriquées

Trahison vous permet de sacrifier une créature pour jouer de nouveau l’action. L’annonce de Bethesda autorise une seule répétition de ce type. Elle ne lance pas une série sans fin de nouvelles propositions de Trahison. Pour le calcul concernant Artisane, voir B-926. Pour les compétences qui surveillent les cartes jouées, chaque fois qu’une carte est jouée compte séparément. Avec un sacrifice, distinguez la réaction au premier fait de jouer de la possibilité de remarquer le deuxième (B-612). L’ordre exact dans lequel Hannibal mémorise un Siège imbriqué reste ouvert.

**Règle**　[D06 · various](https://legends-decks.com/archives/29299) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/) · [BT01 · Official](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Official](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now)

### 606 · Priorité au sein d’un événement

La condition d’une compétence et l’ordre dans lequel elle est exécutée sont des questions différentes. En 2.4, la priorité de destruction surévaluée d’Alduin et de Mantikora a été corrigée. En 2.12, l’ordre de trois compétences Expertise a été explicitement modifié. Cela suffit pour des comparaisons entre cartes précises. Une échelle numérique des priorités n’est pas publiée dans ces sources.

**Patch**　[B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 607 · La compétence persiste-t-elle

N’annulez pas automatiquement un effet si la carte a quitté le jeu. Depuis la 2.3, les développeurs prennent séparément en charge un Invoquer ciblé lorsque la source part avant que la compétence se résolve. Alpha a son propre cas d’effet qui subsiste. Pour une compétence After qui réagit à une rune, après Silence, le résultat est inverse. Ce sont des événements différents et des manières différentes de perdre une compétence.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 608 · Comment rendre une décision

Notez la version, l’état initial, l’action, qui l’a effectuée et ce qui a changé. Nommez séparément les données connues au moment où la carte est jouée et les conditions qui doivent être vérifiées plus tard. N’ordonnez que les paires d’effets pour lesquelles il existe un fondement. Si deux ordres admissibles donnent des résultats différents, laissez la question ouverte.

**Déduction**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 609 · Comment distinguer le moment de la priorité

Dans une analyse, demandez-vous si l’adversaire a eu la possibilité d’intervenir. Puis déterminez lesquels des effets peuvent être exécutés et dans quel ordre. Enfin, vérifiez les conditions de la carte précise lorsque la source part. Ce sont des questions pour l’analyse, et non une description du code. En 2.4, les développeurs ont séparément aligné Chantre et Delphine sur le moment After et abaissé la priorité de destruction surévaluée. Le sens d’After ne peut donc pas se limiter aux deux cartes à rune. En 2.10, le Silence venant d’une Prophétie est explicitement énoncé pour les runes. Une règle universelle d’annulation à la mort n’en découle pas.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC02 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455594640244867215) · [DC03 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

### 613 · Que reste-t-il du Dragon de Cisaille d’origine ?

En 2.7, une situation a été corrigée dans laquelle l’aura de l’ancien Dragon de Cisaille, après Sombre renaissance, continuait d’affecter l’Invoquer du nouveau. Dans le même patch, les anciens objets de Maître d'armes sont déjà disponibles pour son nouvel Invoquer. Il en résulte que différentes propriétés d’une même position sont vérifiées indépendamment. Pour le cas de Chantre, ce sont des raisons de distinguer l’original de la copie, mais ce patch ne tranche pas la question de savoir si un After déjà déclenché persiste.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 614 · Lien choisi, progression et Invoquer en attente

En 2.12, le fait de voler Zumog Phoom a cessé de rompre le lien avec la créature choisie. Depuis la 2.4, le départ de la source réinitialise Chasse aux trésors. Pour un Invoquer ciblé, le fonctionnement après le départ de la source est prévu séparément depuis la 2.3. En 2.4, un cas a été corrigé dans lequel deux copies de Porteur de cauchemars se déclenchaient en même temps : la seconde était transformée avant que son Invoquer soit utilisé, ce qui laissait un effet visuel sans résultat. Le patch ne contient pas la séquence complète après la correction.

**Patch**　[Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y31 · Catalogue](https://tesl-decks.com/en/cards/bringer-of-nightmares-ct)

### 616 · Déclencher un Invoquer sans rejouer la carte

Insurrection d'Ulfric déclenche l’Invoquer de chacune de vos créatures. Le patch 2.8 mentionne explicitement le déclenchement conjoint de Thadon et Syl. Pour Haut-roi Émeric en 2.11, le nombre de Protections avant l’activation répétée influe sur les nouveaux dégâts. C’est une question différente de la conservation des données entre le début et l’achèvement d’un même Invoquer. Dans l’enregistrement analysé en A-817, l’auteur a confirmé l’Insurrection, et après la recherche d’une action, une invite de Trahison pour l’Insurrection elle-même apparaît à l’écran. Le début du fait de jouer la carte est resté hors champ.

**Déduction**　[Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z16 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Z17 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP)

### 620 · Quatre conditions identiques avant la 1.63

cards.json indique une date des données du 28 février 2017. La publication du 24 mars précède la 1.63. Artisane de la Tour de Cristal, Savant d'Artaeum, Ensorcemage de Lillandril et Paladin d'Auridia ont une compétence When : quand vous jouez une action. Lors du changement du 5 avril, les trois premiers ont reçu After sans changement de mécanique. Dans le tableau plus récent, Paladin conserve When. Pour Artisane, le résultat avec une Tempête de glace mortelle est connu. Pour Savant et Ensorcemage, le seul changement de texte ne suffit pas pour décider si l’effet externe se produira à la mort. Pour les dates des anciens enregistrements, voir B-921.

**Déduction**　[J01 · Catalogue](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J02 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3AListe_aller_Karten_%28englisch%29) · [J03 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [A08 · Patch archive](https://legends-decks.com/archives/29695)

### 621 · Ce qu’excluent les deux correctifs du Marché

En 1.62, un Marché de l'escroc dont le coût était réduit à zéro a cessé de se déclencher sur le fait d’être joué lui-même. Depuis la 1.65.1, une Grâce de la Feuille détrempée gratuite ne se fait pas revenir elle-même grâce au soin du Marché que cette carte même a provoqué. Une autre copie dans la défausse peut revenir. Dans un message du 23 août 2019, un joueur explique pourquoi la deuxième carte est nécessaire. Ces faits limitent le résultat. Ils ne permettent pas de déterminer si la première Grâce avait atteint la défausse au moment du soin. Vérifiez séparément si la main est pleine, selon A-509.

**Patch**　[J04 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 701 · Son propre Invoquer et un effet externe

Pour Dragon déchu, la Protection de Stratège de la Garde du lion est appliquée d’abord, puis son Invoquer. Pour Allié robuste, la vérification d’Artisane de l'empire Oriental tient compte de la santé après le bonus du propre Invoquer d’Allié. Le patch ne dit pas si l’ordre dans le temps a changé à cette occasion. La règle générale “le propre effet est toujours le premier” est déjà réfutée par l’exemple de Dragon déchu. Si l’ordre pour Allié robuste a réellement changé, la paire réfute aussi la règle inverse “l’effet externe est toujours le premier”. Voir 605.2, 605.2b et B-937.

**Patch**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 702 · Autres vérifications à l’invocation

Haut-Hrothgar est traité après les effets de Dragon mécanique et de Thane de la Brèche. Shalk sauroïde, Chien de Nix sauroïde et Kagouti sauroïde tiennent compte d’une carte neutre créée au moment où ils sont invoqués. L’interaction avec Navire de corsaire dépend donc du moment de la vérification.

**Patch**　[S05 · 2.7](https://legends-decks.com/archives/30865) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [S02 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 703 · Invocation simultanée

Si plusieurs cartes sont invoquées simultanément, l’une d’elles compte comme la dernière invoquée pour Dragon Lanceflammes. Le patch ne dit pas comment la déterminer à partir des coordonnées, du moment du placement ou de l’ordre dans le deck. Pour la destruction complète de rangées pleines, le nombre d’invocations par Avant-poste a été corrigé séparément.

**Patch**　[U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 704 · Chasse aux trésors

La créature vérifie les pioches à votre tour. La liste peut être complétée sur plusieurs tours. La récompense est donnée une fois. Si la première des deux cartes d’une même pioche a complété la liste, la récompense attend la deuxième carte. L’événement de la condition remplie précède la récompense elle-même. Pour la réinitialisation de la progression lorsque la source part, voir A-614.

**Règle**　[D06 · various](https://legends-decks.com/archives/29299) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 705 · Cri, Dynamiser et Exaltation

Un Cri est une action. Le jouer élève le niveau des autres copies, jusqu’au troisième. Chaque instance distincte de dégâts infligés à l’adversaire augmente l’effet Dynamiser correspondant pour ce tour. Exaltation donne la possibilité de payer un supplément en jouant la carte pour obtenir un effet additionnel.

**Règle**　[U23 · Shouts](https://en.uesp.net/wiki/Legends:Shouts) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U17 · Empower](https://en.uesp.net/wiki/Legends:Empower) · [U22 · Exalt](https://en.uesp.net/wiki/Legends:Exalt)

### 706 · Hauts, Bas et Complot

Dans le cycle normal, Hauts est actif à un tour impair, Bas à un tour pair. Pour Complot, une autre carte doit avoir été jouée plus tôt au même tour. La simple apparition d’une créature due à un effet ne prouve pas qu’une nouvelle carte a été jouée.

**Règle**　[U21 · Wax and Wane](https://en.uesp.net/wiki/Legends:Wax_and_Wane) · [D06 · various](https://legends-decks.com/archives/29299) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 707 · Objets et Mobiliser

Un objet joué donne au porteur les caractéristiques et les traits qu’il fournit. Mobiliser vous permet de jouer un objet sur une rangée vide, d’invoquer une Recrue 1/1 et de l’équiper. Ici, une carte de type Objet est jouée, à la différence d’un équipement par un support déjà en jeu.

**Règle**　[D06 · various](https://legends-decks.com/archives/29299) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 708 · Emplacement libre pour une invocation automatique

Pour Érudite en invocation, le patch 2.2.1 permet directement à Atronach de glace d’apparaître dans la rangée adjacente si sa propre rangée est pleine. Pour Bosquet d'Hist avec deux rangées pleines, le sacrifice inutile au début du tour a été corrigé. N’essayez pas de tirer de ces deux corrections une manière universelle de choisir la rangée.

Pour l’ancien client (Dire Wolf), en 2016 (bêta) et 2017, des joueurs ont écrit que les effets qui invoquent dans chaque rangée perdent la copie destinée à une rangée pleine au lieu de la déplacer (E365). Pas d’enregistrement.

Les déclarations de deux joueurs touchent à ce point. Le 30.09.2018, avant le patch, l’un a rapporté que Érudite en invocation n’invoquait plus dans l’autre rangée. En mai 2019, un autre a écrit que tout effet d’invocation utilise l’autre rangée quand la sienne est pleine et n’invoque rien quand les deux le sont (E71). Il n’y a pas d’enregistrements.

Également de 2018 : une ligne de patch collée par un joueur en mai 2018 envoie la créature de Genius Pathmage dans l’autre rangée quand la sienne est pleine (E267), et au lancement du client 2.0 des joueurs ont écrit que des actions telles que Conscription envoyaient les créatures sans place dans la défausse (E287), un bug que les notes de patch de 2.1, collées le 29.09.2018 (message 495585220398022668), disent corrigé pour Tullius’ Conscription. Le premier élément porte sur une seule carte, le second sur un bug de lancement.

Les récits de joueurs citent aussi Adoring Fan : Solo_mag a décrit un tour sans fin quand les fans reviennent en même temps que d’autres cartes. Son enregistrement montre que le tour n’avance pas à partir de 2:28 environ, tandis que des créatures continuent de disparaître et de réapparaître pendant plusieurs minutes ; un second enregistrement de sa part ne montre aucun défaut, et la cause n’est pas établie (E419). En janvier 2025, il a rappelé que lorsque 9 cartes devaient apparaître en même temps, le jeu rejouait le même tour (E420) ; il n’y a pas d’enregistrement de cela. En février 2024, lui et un autre joueur ont noté que le retour d’une créature cachée par Alfiq Illusionist a aussi besoin d’un emplacement libre et que l’Illusionist ne peut pas se cacher lui-même ; un enregistrement fait alors montre l’invite qui revient pour un Illusionist renvoyé ou copié et ne teste pas ces deux points (E436).

**Patch**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E267 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/441602234841694208) · [E287 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/495085796085334017) · [E365 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/312809538799665164) · [E419 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1025361059445489746) · [E420 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1334435162758578228) · [E436 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1211243700957483018)

### 709 · Valet maniaque hors du jeu

Selon la 2.7, obtenir un trait que Valet maniaque possède déjà ne lui donne pas un nouveau +1/+1. Un nouveau trait peut donner le bonus hors du jeu. En 2.7, un problème connu avec Écho d'Akatosh lors de la pioche d’une carte double est signalé séparément. En 2.8, l’obtention de +1/+1 lorsqu’un trait est accordé pendant une pioche a été corrigée. Pour une vidéo avec cette combinaison, la date limite du 21 mars 2019 compte.

**Patch**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

### 710 · Envahir après les corrections de l’automne

S’il n’y a pas de Porte d'Oblivion, une porte est invoquée dans la rangée de droite. Dans la description tardive, Envahir améliore une porte du niveau le plus élevé. Des joueurs ont discuté de la correction de ce comportement le 21 novembre 2019. Par ailleurs, le 31 octobre, le retour au niveau 1 en quittant le jeu et lors d’une copie est décrit. Le coût normal de la porte est devenu 3. Des témoignages d’octobre, antérieurs à la correction, constatent que le niveau est conservé en main. Pour des portes de même niveau, le message officiel du 21 novembre 2019 indique l’ordre : “If you have multiple Oblivion Gates at the same level, Invading will upgrade the gate in the right-most lane. If you have multiple gates in the same lane, Invading will upgrade the left-most gate.” Aucun enregistrement de ce choix n’a été trouvé.

Un enregistrement d’août 2020 montre le texte d’une porte de niveau 4, “Immune to Silence. Permanently Shackled.”, et l’aide sur les niveaux : +1/+1 pour les Daedra invoqués et +0/+2 par niveau pour la porte à partir du niveau 2, la réduction de 1 à partir du niveau 3, des traits à partir du niveau 4 (E530). Les déclarations de joueurs ajoutent ce qui suit ; aucune n’a son propre enregistrement. Une porte ne peut pas être réduite au Silence (octobre 2019, février 2020 ; E142). Une porte prise au moyen d’Arrestation a gardé son niveau élevé pour son nouveau contrôleur (octobre 2020 ; E143 ; la capture d’écran montre une porte 0/13 endommagée de son côté, et non la prise). En octobre–novembre 2019, les niveaux ont été relatés ainsi : une 0/4 qui donne aux Daedra alliés +0/+1 ; chaque amélioration ajoute 2 de santé ; +1/+1 au niveau 2 ; aussi une réduction de coût de 1 au niveau 3 ; des traits aléatoires à partir du niveau 4 ; et les réductions de plusieurs portes s’additionnent (E144).

Un développeur de Sparkypants, [participant 23], a déclaré le 6 octobre 2019 qu’une copie d’une porte garde son niveau actuel, “Copying a lvl 2 0/6 with doppel makes a second lvl 2 0/6.” (on considère que la carte est Doppleganger), et qu’une porte ne vient pas de la réserve aléatoire : “Can you pull a gate from the rng pool? If that's what you are asking, nope.” (E160). Cette déclaration est antérieure à la description du 31 octobre donnée plus haut, selon laquelle une porte revient au niveau 1 lors d’une copie ; elle ne prouve donc rien sur le fonctionnement de la copie après ce changement. Il n’y a pas d’enregistrement.

Autres rapports de joueurs, aucun avec un enregistrement. Avant la correction du 21 novembre 2019, un seul Envahir améliorait chaque Porte d'Oblivion sur le plateau (octobre et novembre 2019 ; rappelé en 2021 ; E205). Unexpected Arrival donne une carte selon le niveau de la Porte d'Oblivion ; un joueur a vu qu’au niveau 20 la carte ne dépassait pas le coût 12, ce qu’il a pris pour Iron Atronach (octobre 2019 ; E206 ; sa capture d’écran montre le texte au coût de 12, Iron Atronach et une porte 0/42). Une Porte d'Oblivion de haut niveau volée au moyen de Miraak continuait de donner des traits aux créatures Atronach invoquées (décembre 2019 ; E207), en accord avec E143. Une Porte d'Oblivion mélangée dans un deck par Une nouvelle ère n’a pas de niveau (novembre 2023 ; E208). Avec la rangée de droite pleine, la Porte d'Oblivion vient dans celle de gauche (octobre 2019 ; E209).

L’article des développeurs du 27 septembre 2019, avant la sortie de Jaws of Oblivion, déclare : “When you Invade, if you don’t have an Oblivion Gate, you summon one in the right lane.” Chaque Envahir suivant améliore la porte de deux de santé et d’une compétence : le niveau 1 donne à un Daedra invoqué +0/+1, le niveau 2 +1/+1, le niveau 3 aussi un coût inférieur de 1, le niveau 4 aussi un trait aléatoire, le niveau 5 deux traits aléatoires, et après le niveau 5 la porte continue de gagner deux de santé et un trait de plus. Une porte ne peut pas attaquer (E396). C’est la source officielle des niveaux relatés plus haut ; les changements du 31 octobre et du 21 novembre 2019 sont postérieurs à l’article.

Des joueurs ont rappelé en 2022 qu’avant les corrections une porte gardait son niveau lorsqu’elle était renvoyée en main, que les portes se cumulaient et coûtaient 0 (E439). Ce sont des souvenirs des années plus tard, en partie par ouï-dire ; sur le niveau, ils concordent avec E205.

**Observation**　[Y18 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/di5tti/) · [Y19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dpojow/) · [Y20 · Catalogue](https://legends-decks.com/archives/29281) · [Y21 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzlt7p/) · [Y22 · Catalogue](https://legends-decks.com/archives/29067) · [E56 · Discord](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539) · [E142 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/632101306848509973) · [E143 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/761692849242243142) · [E144 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/646641965479493643) · [E160 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/630210495604850698) · [E205 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631280347514011658) · [E206 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/634591697665261568) · [E207 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/657325313809842188) · [E208 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1178672390016880651) · [E209 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631183145168797716) · [E396 · 2019](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [E439 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1045996469867511848) · [E530 · Discord](https://clips.twitch.tv/KathishBlazingChowderSoBayed)

### 801 · Pourquoi Artisane ne se sauve-t-elle pas elle-même ?

Vous avez une Artisane de la Tour de Cristal 3/3 sans Protection. Vous jouez Tempête de glace. Les 3 dégâts tuent Artisane avant qu’elle obtienne +1/+1. Cette issue est donnée directement dans la description de la 1.63. L’ancienne formulation When sur la capture d’écran ne la change pas à elle seule.

**Patch**　[A01 · 1.63](https://legends-decks.com/archives/30443)

### 802 · Qui Cavalier va-t-il renforcer ?

Vous avez Langue de miel de la Guilde et Cavalier. L’adversaire a une créature normale 2/2. La condition d’Expertise est remplie. Vous acceptez l’échange. Si rien d’autre n’intervient, la créature reçue est déjà alliée au moment du +1/+1 et devient 3/3. Le patch confirme l’ordre, tandis que 3/3 est une déduction tirée des textes.

**Déduction**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 803 · Pourquoi Chantre cherche-t-il un dix ?

Siège de Stros M'Kai est joué avec un coût de 10 et fait entrer Chef d'œuvre de Seht. Le deck contient une créature adaptée qui coûte 10 et un emplacement est libre. Chantre utilise 10. Le témoignage de mai sur Bramman le Rouge coûtant 9 décrit un bug antérieur à la 2.10. Il ne réfute pas la règle ultérieure.

**Déduction**　[A06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bl6pvg/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 804 · Combien passera à travers le défenseur ?

La puissance de l’attaquant est 5, et il a Coup fatal et Percée. Il reste 3 points de santé à la cible. Sans Protection, l’adversaire subira 2, et non 4. Avec Protection sur la cible, l’adversaire subira 0. Dans le premier cas, le Chapardage de l’attaquant peut se déclencher. Dans le second, il n’y a pas de dégâts reportés.

**Déduction**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [D06 · various](https://legends-decks.com/archives/29299)

### 805 · Comment distinguer Malédiction des dégâts ?

La créature est 4/4. Après une Malédiction de −1/−1 et un dégât normal, elle est 3/2. Soin donne 3/3. Si Silence est ensuite appliqué, la Malédiction disparaît et les caractéristiques deviennent 4/4. Les deux nombres comptent pour la vérification.

**Déduction**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal)

### 806 · Qu’annule une réaction de rune ?

Une attaque qui fait passer la santé de 26 à 25 détruit une rune. Il y a une Pilleuse implacable. Avec un Silence réussi venant d’une Prophétie et aucun autre effet, l’adversaire restera à 25. Sans réaction, Pilleuse infligera un dégât de plus, jusqu’à 24. C’est une déduction tirée des corrections ; il n’existe pas d’enregistrement distinct de cette partie.

**Déduction**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 807 · Que reste-t-il après une mort mutuelle ?

Alpha inflige des dégâts excédentaires grâce à Percée et meurt des dégâts infligés en retour. Si Chapardage s’est déclenché et qu’il y a un emplacement, Jeune loup apparaît. Dans le patch 2.13, cette situation est nommée directement. Pour Vétéran, le résultat serait différent, parce que la survie y fait partie de la condition.

**Patch**　[B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 808 · Expertise à partir de Navire de corsaire ?

Le support est en jeu depuis le tour précédent. À ce tour, le joueur n’a joué qu’une créature, qui a reçu un objet du support. Cela ne remplit pas la condition d’Expertise. Si, au contraire, le joueur joue lui-même un objet avec Mobiliser, la condition est remplie.

**Déduction**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [D06 · various](https://legends-decks.com/archives/29299)

### 809 · Ayrenn et deux copies de Grâce de la Feuille détrempée

Il y a dix cartes en main, dont Ayrenn, reine du Domaine. Les seules actions dans votre défausse sont deux copies de Grâce de la Feuille détrempée. Vous jouez Ayrenn, et il y a neuf cartes en main. Invoquer prend une copie, et la main est de nouveau pleine. Si rien ne l’empêche, Ayrenn inflige 1 dégât et soigne grâce à Ponction. La deuxième copie reste dans la défausse selon A-509. Le total, sans autres réactions, est d’un dégât. À titre de comparaison, commencez avec neuf cartes. Après Invoquer, il y en a neuf en main, la deuxième copie rentre dans la main et donne un déclenchement de plus. Deux dégâts au total. C’est un calcul d’après les règles, sans que les Grâces elles-mêmes soient jouées. On suppose que les runes et les autres effets ne changent pas la position.



Des joueurs sur Discord ont décrit la boucle le 26 avril et le 2 mai 2019 : elle ignorait les runes et continuait après que le minuteur du tour était écoulé, bien que deux aient soutenu qu’un effet s’arrête à ce moment-là, l’un d’eux sans en être sûr, et qu’un autre ait répondu que ce n’est pas le cas à présent (E250). La question de savoir si l’autre joueur pouvait capituler y est disputée : l’un a dit non, d’autres que partir ou se rendre reste possible. Dans la même discussion, la boucle a été qualifiée d’involontaire et sur le point de recevoir un correctif, et un correctif de Grâce de la Feuille détrempée a été annoncé le 03.05.2019 ; ce qu’il a changé n’est pas visible (E250). 104.1a n’est pas modifiée. Il n’y a pas d’enregistrement.

**Déduction**　[L10 · Catalogue](https://legends-decks.com/archives/29307) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [E250 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/571405038162018328)

### 810 · Chapardage sans attaque

Une créature avec Chapardage inflige elle-même 1 dégât à l’adversaire avec sa propre compétence, hors d’une attaque. D’après l’infobulle du client dans la deuxième image de P11, cela suffit pour la condition de Chapardage. Si le même dégât était infligé par une action distincte du joueur, la créature n’aurait aucun événement de dégâts propre. Pour distinguer ces cas dans un enregistrement, vérifiez la source des dégâts et le changement dû à Chapardage. L’image contient l’infobulle ; elle ne montre pas la partie elle-même.

**Déduction**　[P11 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1idozo7/thats_it/)

### 812 · Une Prophétie peut-elle choisir l’attaquant ?

Diablotin fougueux détruit une rune avec les dégâts supplémentaires de son attaque. L’adversaire obtient une Prophétie ciblée. Après la correction de la 2.4, l’étape en cours de l’attaque n’empêche pas à elle seule de choisir Diablotin, s’il est une cible légale. Décidez séparément ce qui arrive au coup principal si l’attaquant a été retiré. Le patch répond uniquement à la question de savoir si la cible est disponible.

**Patch**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [DC17 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467133569871773778)

### 813 · Langue de feu et Magistère

Supposons que Langue de feu inflige 2 dégâts et soigne de 2. La cible a 5 points de santé, il n’y a pas de Protection et Magistère reste en jeu. Après la première instance, la cible a 3 points de santé. D’après la description du joueur, Magistère inflige 2 de plus, et il reste 1 à la cible. Le soin est de 2, une seule fois. L’exemple distingue des dégâts supplémentaires d’une nouvelle exécution de l’action entière. Pour les conditions de vérification du départ de Magistère hors du jeu dans le client d’origine, voir B-910.

**Déduction**　[DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [X21 · Catalogue](https://tesl-decks.com/en/cards/dragonfire-wizard-yR)

### 814 · Deux objets et une seule animation

Une créature a deux copies de Fourchette d'Horripilation. Elle exécute Pourfendre. Avec assez de place en main et six cartes disponibles, deux compétences de trois chacune donnent six cartes. L’auteur de l’expérience rapporte exactement ce résultat, bien qu’il n’ait remarqué qu’une seule animation caractéristique. Il est plus fiable de compter les déclenchements d’après le nombre de cartes avant et après.

**Observation**　[V23 · YouTube](https://www.youtube.com/watch?v=gFXVJt0QYTU&t=317s) · [X18 · Catalogue](https://legends-decks.com/archives/29095)

### 816 · Malédiction et retrait d’un bonus positif

Après une Malédiction, une 3/3 reste une 2/2 avec un maximum abaissé. D’après le témoignage d’un joueur, Expurger peut donner une carte, bien que le soin ne rende pas le troisième point. Silence retire la Malédiction et rend 3/3. Dans un autre témoignage, Jeune mammouth, après 2 dégâts, un bonus de +2/+2 et Silence, finit à 4/4. Pour un tel bonus purement positif, un plafonnement de la santé actuelle au maximum de base est cohérent avec l’observation. N’étendez pas ce modèle aux effets mixtes.

**Observation**　[Y27 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d6j8gp/) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [Y28 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzpda7/) · [U09 · UESP](https://en.uesp.net/wiki/Legends:Heal)

### 817 · Soleil-dans-l’Ombre et Guide parjure

Au début de V25, Soleil-dans-l’Ombre est déjà en main. À 00:10–00:16, le joueur explique qu’il l’a fait revenir avec le Crevassais pour un coût de deux points de magie. Le pointeur partant de la carte en main est dirigé sur un Guide parjure 5/5. À 00:16–00:17, des chaînes apparaissent sur Guide et une liste d’actions s’ouvre. À 00:35,7, le joueur choisit Négation du sorcier. La carte est brûlée car la main est pleine (00:38–00:39). Puis le client propose de copier Insurrection d'Ulfric au moyen de Trahison. Ainsi, après le départ de la source, le joueur prend encore une décision qui affecte le résultat. C’est un solide élément en faveur de l’idée qu’un Invoquer ciblé continue, conformément à la 2.3. Les limites de la déduction sont en B-915.

**Observation**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP) · [Z02 · Catalogue](https://tesl-decks.com/en/cards/forsworn-guide-gF) · [Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 818 · Nage-la-Nuit et le supplément qui disparaît

Selon la 2.9, Nage-la-Nuit n’obtient pas le bonus lorsqu’une carte initialement gratuite devenue plus chère renvoie elle-même en main la source du supplément. Un exemple tiré des textes de cartes, sans autres modificateurs, est De justesse, coûtant 0 + 2, jouée sur votre propre Adepte de la Main de Gloire. Après le retour, le supplément disparaît, et aucun +1/+1 n’est dû pour cette carte jouée. Les noms de la paire sont reconstitués. Une vérification de la condition au moment de jouer, comme une vérification tardive du coût mémorisé, explique le résultat. Le patch exclut un recalcul d’après le seul plateau final. Nage-la-Nuit elle-même reste en jeu.

**Déduction**　[Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [Z12 · Catalogue](https://tesl-decks.com/en/cards/withered-hand-cultist-rW) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1001 · D’où vient la carte

Pour chaque effet, établissez d’où il tire la carte. Chantre cherche une créature dans le deck, Invocatrice de Hauteroche crée une carte dans la main, et Tuteur d'invocation réagit à une invocation qui a déjà eu lieu. Conjuratrice Alfiq vérifie le type de la carte consumée et choisit entre deux résultats fixés. Pour prouver l’inclusion dans une réserve aléatoire, il faut voir une sortie issue exactement de l’effet étudié.

**Déduction**　[X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [Y12 · Catalogue](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1002 · Qui est reconnu comme un Atronach

En juin 2017, Bethesda a décrit le doublement de l’Atronach de lave, de l’Atronach de foudre provenant de Brèche noire et de l’Atronach de chair à l’aide de Tuteur d'invocation. En juillet 2024, Solo_mag a écrit que l’Orb of Vaermina prend des cartes dans la liste d’origine du deck et non dans le deck restant (E435). En 2.8, Golem de mouches chercheuses a reçu le type Atronach, et les cartes Atronach ont commencé à afficher ce type. Un joueur a plus tard décrit le doublement du Golem. En 2.14, la mise en surbrillance de tous les Atronach pour la Consumation de Conjuratrice Alfiq a été corrigée. Lorsqu’elle consume un Atronach, Alfiq invoque un Atronach de foudre au lieu d’un Atronach de feu. La mise en surbrillance montre ce qui convient au choix. Il n’en découle pas que le Golem peut sortir d’Invocatrice de Hauteroche.

**Règle**　[Y01 · Original](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cec9sa/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1004 · Ce que Petit pain vous apprend

Lorsque Chantre ne trouve pas de créature adaptée dans le deck, un Petit pain spécial peut apparaître. Il a un coût de 1 et des caractéristiques 0/1. Le zéro désigne la puissance. Le coût de la recherche ne peut pas être reconstitué à partir de cette carte (B-815). Avec Wabbajack, la situation est différente. En 2.6, les développeurs ont directement ajouté Petit pain à la liste des résultats possibles de la transformation. Dans un enregistrement, établissez d’abord exactement quel effet s’est déclenché.

**Déduction**　[Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1005 · Quand Ancien géant apparaît

Le patch 2.14 décrit deux cas. S’il n’y a pas de créature neutre adaptée pour Collectionneur de rouages, il invoque Ancien géant, en tenant compte du nombre de déclenchements de Chapardage. Dans la rangée Folie, une créature de coût 12 se transforme en un Ancien géant de coût 13 après Chapardage. Le coût peut aussi croître davantage. Ces exemples ne fixent pas de limite de coût générale pour d’autres effets.

**Patch**　[Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 622 · Trois explications de When et After

Trois modèles sont comparés. Le premier est tiré du document original de Solo (le fichier When and After TESL.docx dans le dossier origin du paquet 0.16 ; il ne fait pas partie du registre des sources) : When se résout immédiatement après l’événement qui l’a provoqué, After se résout après que l’événement et toutes les compétences When qu’il a provoquées, Prophétie comprise, ont fini, et seulement si la source est encore en jeu. Le deuxième : les mots ne portent aucun sens, l’ordre est fixé séparément pour chaque carte. Le troisième : le mot reflète un drapeau de moment que les développeurs ont posé sur la compétence. Le sens du drapeau est confirmé pour des familles d’événements particulières, et le texte et le drapeau peuvent différer.

Le premier modèle prédit correctement la famille des runes. Selon la déclaration des développeurs, Héraut des Compagnons se résout avant Prophétie, Pilleuse et Guérisseur après elle. Cela est étendu à Forme de bête par déduction. Voir 703.3. Il existe un contre-exemple direct : avant la 1.63, Artisane, avec une condition When, recevait déjà son bonus après l’effet de l’action, c’est-à-dire que When ne garantissait pas une résolution précoce. Deux autres de ses parties ne sont pas réfutées, mais pas prouvées non plus. En 1.66, quatre cartes avec Protection ont changé After en When pour la première fois sans changement de comportement annoncé, et la conséquence du modèle pour elles n’est pas vérifiée (B-928). L’exigence portant sur la source n’est confirmée que pour Silence au moyen d’une Prophétie, c’est-à-dire pour la perte de la compétence, et non pour le départ hors du jeu (B-929).

Le deuxième modèle n’explique pas pourquoi les développeurs ont changé le mot au profit d’un résultat annoncé pour Pilleuse et Guérisseur, ni pourquoi en 2.4 ils ont aligné Chantre et Delphine sur le moment After “as dictated by the card text”. Cette dernière mention montre que After est une propriété distincte de la compétence. Les développeurs considéraient un désaccord entre cette propriété et le texte comme une erreur.

Le troisième modèle est cohérent avec toutes les mentions citées. Son prix est un pouvoir de prédiction plus faible. Pour une carte hors des familles confirmées, le mot donne une attente, et non une règle. C’est pourquoi le livret de règles ne fixe l’ordre que pour les cartes nommées (602.3–602.7, 703.3–703.4a).

**Déduction**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 623 · Audit du chapitre 6

Chaque règle des sections 600–605 et 703.3–703.4a est rattachée à l’un de cinq niveaux. Depuis l’édition 0.19 trois règles, depuis 0.22 quatre, depuis 0.23 cinq et depuis 0.25 six reposent sur l’observation directe d’un enregistrement du client. Déclaration des développeurs : 600.4, 602.4a, 602.5, 602.6, 602.7, 603.3a, 603.4a, 603.4b, 603.4c, 603.5a, 603.6, 604.3, 604.4a, 604.4b, 605.1, 605.2, 605.2a, 605.3, 605.4a, 605.4b, 605.5, 605.6a, 703.3, 703.4, 703.4a. Texte des cartes et wiki de référence : 600.1, 600.2, 601.2, 601.3, 603.2. Généralisation éditoriale : 600.3, 601.1, 601.2a, 602.1, 602.2, 602.3, 602.4, 602.4b, 603.1, 603.3, 603.4, 603.5, 604.1, 604.2, 604.4, 605.4. Solution écrite d’un casse-tête : 605.2b. Observation d’un enregistrement du client : 602.4c, 603.5b, 604.1a, 604.1b, 605.6, 605.6b. Depuis l’édition 0.21, la règle 605.2b est aussi visible dans l’enregistrement d’une partie jouée (H69) ; son niveau n’est pas modifié, parce que la deuxième créature n’a pas été identifiée sur les images. Depuis l’édition 0.24, la règle 703.4 est aussi visible dans des enregistrements (E19, E20, E21, E22) ; son niveau reste, parce que la règle a été tirée de la déclaration des développeurs. Depuis l’édition 0.25, il en va de même pour 602.4a : pour Ensorcemage, l’ordre est visible dans des enregistrements (E27, E28).

Les généralisations sont conservées comme cadre pour les règles particulières. Pour chacune d’elles, à l’exception des règles terminologiques et de renvoi 600.3, 602.1, 603.1 et 605.4, la matrice désigne une observation qui la réfuterait. Les règles 602.3 et 602.4 ont été réécrites dans l’édition 0.17 afin de ne pas promettre d’ordre pour les cartes sans source propre. Des remarques dans le même sens ont été ajoutées à 603.4a et 703.4a. Les règles de premier niveau sont formulées dans les limites des cartes nommées dans la source. En 703.3, la déclaration directe concerne Héraut des Compagnons ; pour Forme de bête, l’ordre en est déduit. Pour chaque règle, l’explication concurrente et l’observation qui la réfuterait sont consignées dans le fichier TESL_rule_matrix.csv.

Les notes de patch disent ce qui doit se passer après une correction. Elles ne montrent pas de partie. Les règles du premier niveau restent des déclarations ; un enregistrement qui concorde avec l’une d’elles, comme pour 703.4, ne change pas à lui seul son niveau. Les six règles avec observation décrivent ce qui est visible sur les images : 603.5b, 604.1a, 605.6 et 605.6b dans un enregistrement chacune, 604.1b dans trois, 602.4c dans quatre. Le numéro de version n’est pas visible dans ces enregistrements.

**Recoupement**　[H10 · 1.71.0](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H11 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk)

### 624 · Protection : de After à When

Avant le patch 1.66, quatre cartes avec Protection portaient After. Dans l’extraction de données de février 2017, c’est After … loses a Ward. Le patch 1.63 a remplacé la formulation par After … Ward is broken et a lié la retouche à “the proper timing of breaking a Ward”. Avec le même patch, Ahnassi a commencé à voler une Protection sans la briser. Le patch 1.66, sans explication, a donné When à ces cartes pour la première fois. Dans le même patch, la description de Forme de bête a reçu When, et un mois plus tard, Héraut des Compagnons a été réglé pour se résoudre avant Prophétie.

Il en résulte une limite de la méthode. Le mot sur une carte ne peut pas se lire sans version. Les enregistrements antérieurs à la 1.66 montrent ces cartes avec After, les enregistrements postérieurs avec When. L’affirmation du document original selon laquelle ces cartes relèvent de When est vraie pour le texte à partir de la 1.66 et fausse pour les versions antérieures. Aucun nouveau changement de ce texte n’a été trouvé dans les notes de patch postérieures à la 1.66.

La raison du changement de mot en 1.66 est inconnue. La vérification du comportement est décrite en B-928.

**Patch**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792)

### 625 · Ce qui a été confirmé dans le document original

Confirmé par des déclarations des développeurs : After pour une rune sur Pilleuse et Guérisseur se résout après la réponse au moyen d’une Prophétie. Héraut des Compagnons se résout avant elle ; cela est étendu à Forme de bête par déduction (703.3). After pour une action jouée sur Artisane, Savant et Ensorcemage se résout après l’effet de l’action ; Chantre et Delphine sont marqués comme After (602.4a). Silence au moyen d’une Prophétie annule After pour une rune. Pour les cartes portant un When imprimé pour une rune, comme Bourreau de Morthal, l’ordre n’est pas montré séparément (B-919).

Non confirmé comme règle générale : l’exigence “la source d’un After doit rester en jeu”. Il n’existe une mention directe que pour Silence, c’est-à-dire pour la perte de la compétence, et non pour le départ hors du jeu. La mention de la 1.65 concernant Chantre détruit par une action permet les deux lectures. Voir B-929.

Réfuté comme règle générale : “When toujours avant After”. Avant la 1.63, Artisane, avec le texte When, recevait son bonus après l’effet de l’action. Paladin d'Auridia et Marché de l'escroc conservent When. Pour Paladin, l’ordre n’est pas établi séparément. Marché se résout bien avant l’effet de l’action et avant Ensorcemage avec After (602.4c) ; c’est l’observation d’une seule carte, et non un retour à la règle générale.

Nécessite une réserve sur la version : les listes de cartes When et After. Pilleuse et Guérisseur portaient When jusqu’au milieu de 2017, les cartes avec Protection portaient After jusqu’à la 1.66.

**Déduction**　[R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J07 · Auridon Paladin](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J12 · Swindler’s Market](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 626 · Mentions de patch sur l’ordre hors des règles du chapitre 6

L’arborescence des notes de patch contient des mentions sur l’ordre des événements. À l’exception des mentions concernant Chasse aux trésors (603.6) et Haut-Hrothgar (605.2a), elles n’ont pas été intégrées aux règles du chapitre 6. Chacune parle d’une carte nommée, d’une paire de cartes ou d’une seule mécanique et décrit le comportement après le changement. Aucune règle générale ne peut en être déduite.

Une réaction attend la fin de l’effet. Depuis la 1.69.0, Chasse aux trésors n’interrompt pas un effet en cours d’exécution.

La source ou un participant est mort. Une créature avec Pourfendre ne reçoit pas le bonus de son propre Pourfendre si elle est détruite. Collectionneur de rouages, tué par une créature dont le Pourfendre fait piocher une carte, invoque une créature du bon coût. Lucien Lachance, mort à cause de l’Invoquer d’Alduin avec les créatures ennemies, renforce quand même Alduin. Messager du pacte du sang pioche deux cartes s’il est mort dans un échange de dégâts de combat tant que Sous-boss de skouma est présent. Cambriolage risqué peut être joué si une créature avec Percée a infligé des dégâts à l’adversaire et est morte. Maître des incunables n’utilise pas l’Expertise d’une Langue de miel de la Guilde détruite par une autre compétence Expertise. Pour Brute des Cendrais, l’infliction de dégâts après la destruction des cibles possibles a été corrigée ; la mention ne donne pas de détails.

L’ordre au sein d’une compétence. Si l’Invoquer de Tisseuse Os de la Terre applique Silence à une créature et la tue, Espadon ancestral ne revient pas dans la main de son propriétaire. Assaut du mage de bataille pioche des cartes dans l’ordre indiqué dans le texte de la carte. Capitaine mercenaire, en consumant Érudite funeste, met d’abord en jeu Esprit insidieux, et Esprit insidieux obtient +1/+1.

Runes. Une créature avec Forme de bête volée par Seigneur de la serre nocturne ne change pas à cause d’une rune que ce même Seigneur de la serre nocturne a détruite. Une créature transformée au moyen de Wabbajack en une créature avec Forme de bête ne peut pas attaquer au même tour après le déclenchement de Forme de bête. Une carte avec Prophétie piochée pour la destruction d’une rune reçoit le bonus de Portes de la folie. Lance de braise et les objets avec Mobiliser et Prophétie, joués depuis une rune, reçoivent un trait d’Enchanteur arcanique.

Fin du tour. Observation des Deux-Lunes se déclenche après les dégâts de Noctule-garou corrompue et de Camp Sombrage. Esprit de l'invocateur ne compte pas le soin du tour précédent et compte le soin de Régénératrice de la Guilde à la fin du tour. Depuis la 2.11, Disciple de Namira pioche des cartes à la fin de chaque tour pour les créatures alliées mortes dans sa rangée.

Autres. Trône de rubis ne donne pas la couronne à plusieurs créatures Unique invoquées en même temps. Masse de bataille de Sentinelle et Pièce maîtresse de l'Alliance ne rendent pas une Protection brisée lors du recalcul dû à Forgeron expérimenté. Depuis la 1.60.1, Bosquet d'Hist se déclenche au début du tour. Depuis la 1.68.0, Haut-Hrothgar compte un bonus reçu par une créature à son invocation.

La liste complète des mentions avec le texte mot pour mot figure dans les fichiers patch_chronology.csv et patch_timing.csv, les chaînes par carte sont dans TESL_patch_tree.html.

**Déclarations des développeurs**　[H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H28 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H29 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H30 · 1.65.1](https://en.uesp.net/wiki/Legends:Patch/1.65.1) · [H31 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H32 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H33 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0) · [H34 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H35 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H36 · 2.4](https://en.uesp.net/wiki/Legends:Patch/2.4) · [H37 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [H38 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H39 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H41 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H42 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H43 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H44 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H45 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H46 · 2.11.1](https://en.uesp.net/wiki/Legends:Patch/2.11.1) · [H47 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H49 · 1.60.1](https://en.uesp.net/wiki/Legends:Patch/1.60.1) · [H50 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

### 627 · Les casse-têtes face au chapitre 6

Six casse-têtes ont été confrontés aux solutions écrites : C03, N10, D07, S10, D11 et D09. Les déductions ont été obtenues par calcul : sans le déclencheur nommé, le compte des dégâts ou de la magie ne tombe pas juste. Pour D11 et S10, des enregistrements de parties jouées ont été visionnés dans l’édition 0.21 (A-632) ; pour les quatre autres, aucune partie jouée n’a été regardée. En dehors de ces enregistrements, les images du dernier client n’existent que pour les positions de départ. Pour ces quatre-là, les seules images de solutions complètes sont des illustrations isolées d’un article de 2018.

Le calcul confirme 601.1, 601.2, 603.2 et 604.2. Les créatures invoquées grâce à Pourfendre sont visibles pour les compétences qui surveillent une invocation (N10). Invoquer se résout pour les créatures renvoyées ou copiées par un effet (D07, D11), et de nouveau au moyen de la carte Insurrection d'Ulfric (D09). Les dégâts au moyen de Subterfuge de l'archère et d’Arbalète Vif-argent sont infligés par la créature déplacée ou équipée, de sorte que son Coup fatal et son Pourfendre s’appliquent (C03, N10, D07).

Aucun casse-tête n’exige l’ordre général “When avant After”. Artisane de l'empire Oriental, dans S10, agit avant l’Invoquer de Chercheur de noise, et avec Allié robuste elle compte la santé déjà augmentée par le propre Invoquer de cette créature. Si la correction de la 2.14 a changé l’ordre dans le temps, cette paire fait obstacle à un schéma unique pour When à l’invocation. Si elle n’a changé que la santé comptée, aucune contradiction n’est prouvée. Voir B-937.

La solution de D11 du 15.04.2018 contient déjà le comportement de 603.4a. Pour les 13 dégâts de D11, il faut aussi les dégâts des deux copies de Vasard pince-orteils, dont l’une est renvoyée en main par Guide parjure au cours de la même Insurrection d'Ulfric. Soit les compétences Invoquer des Vasard se résolvent avant l’Invoquer de Guide, soit un Invoquer non ciblé se résout même après le départ de sa source. Dans deux enregistrements de D11 de 2018, les dégâts des Vasard arrivent après toutes les invites, ce qui plaide contre la première hypothèse. De l’enregistrement d’avril, on déduit que le Vasard renvoyé inflige aussi ses dégâts. Dans un enregistrement du client 2.0 d’octobre 2018, le Vasard renvoyé n’inflige pas de dégâts (E01), de sorte que là il manque 1 à la solution. La règle 603.4a n’est pas étendue à ce cas. Voir A-632 et B-936.

Magie de départ sur les images du 17.01.2025 : C03 10, N10 12, D07 12, D09 40. Pour N10, D07 et D09, cela fait 1, 1 et 5 de plus que les valeurs des textes des wikis de référence rédigés avant la fermeture des serveurs, et que celles des lignes du registre. Pour C03, une image de 2018, l’ancien texte de UESP et le catalogue Legends Decks donnent 9, le wiki de référence allemand donne 10. La différence compense des changements apportés aux cartes par des patchs : une hausse de coût et, dans D09, une réduction de la magie venant de l’Invoquer de Bœuf-nix. La date du changement n’est pas établie. Dans l’édition 0.19, l’atlas des casse-têtes est corrigé d’après ces images : les titres de N10, D07 et D09 indiquent 12, 12 et 40. Des enregistrements de décembre 2021 montrent déjà 12 de magie maximum dans N10 (E97) et D07 (E96) ; le changement de ces deux-là est donc plus ancien.

**Calcul d’après des solutions écrites**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H51 · C03](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52 · N10](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [H53 · D07](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [H56 · D09](https://en.uesp.net/wiki/Legends:Unite_the_Houses_%28puzzle%29) · [H57 · frames](https://www.elderscrollsportal.de/almanach/Datei:LG_R%C3%A4tsel_Hlaalu-Initiation.jpg) · [PQ02 · GameSkinny](https://www.gameskinny.com/tips/elder-scrolls-legends-houses-of-morrowind-puzzles-solutions-guide/) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [E97 · YouTube](https://www.youtube.com/watch?v=qoLjMioUtQQ&t=24s) · [E96 · YouTube](https://www.youtube.com/watch?v=N4zZX8y94o8&t=20s)

### 628 · Ce que les enregistrements de Solo_mag de 2023 ont montré pour le chapitre 6

Dix séquences et quatre courts enregistrements de 2023 ont été revérifiés image par image. Il s’agit du client d’origine ; le numéro de version n’est visible dans aucun enregistrement, et la date est tirée du nom de fichier. Voici ce qui concerne l’ordre des événements. Pour chaque observation, il est indiqué ce qui n’est pas à l’image.

Lucereine et Ancano. Ancano est joué dans la rangée de gauche. Deux Lucereine en créent tour à tour des copies dans la rangée de droite ; la deuxième copie apparaît à 00:22,9. L’invite de cible “Infligez 5 points de dégâts.” de l’original apparaît à 00:23,0, quand les deux copies sont déjà en place. Puis trois effets Invoquer infligent 5 chacun : l’original, la première copie, la deuxième copie. Non visible : pourquoi seules deux des cinq Lucereine se sont déclenchées, et ce qui se serait passé s’il y avait eu des emplacements libres pour les autres. Voir 605.6 et B-942.

Doigts de la Montagne. Les trois éclairs partent séparément. La créature 1/1 qui a reçu le premier est retirée du jeu avant le deuxième, et la rangée se décale. Non visible : les fenêtres de sélection de cible (la carte a été jouée par l’adversaire) et les déclenchements d’autres cartes entre les instances. Voir 603.5b. Un enregistrement de 2024 avec trois éclairs montre le Dernier souffle d’une créature tuée par le deuxième éclair seulement après le troisième (E112).

Deux copies de Mère de la nuit. Les deux sont jouées avant la première mort de créatures ennemies et comptent les mêmes morts. Après le troisième groupe de huit cartes Recrue, le support de gauche, joué en premier, exécute son effet en entier : 20 dégâts, 20 soins, une pioche de huit cartes jusqu’à une main pleine. Ce n’est qu’ensuite que celui de droite inflige 20 et soigne de 20 ; il n’y a pas de pioche : la main est pleine. Non visible : à quelle mort le compteur a atteint 20. Voir 604.1a, 604.1b et B-940.

Bataille de la bastille Chalman. Dans deux enregistrements, les rangées se remplissent dans le même ordre : la gauche de l’adversaire, la droite de l’adversaire, la gauche du joueur lui-même, sa droite, puis Garde. Dans l’enregistrement du 31.01.2023, le remplissage des rangées de gauche et de droite d’un joueur se chevauche de 0,1 s, et il y a une pause entre les joueurs. Dans le court enregistrement du 23.04.2023 (H62), il y a des pauses entre toutes les étapes. C’est l’ordre de l’animation. Sur les images de ces enregistrements, aucune carte visible n’a un résultat qui dépendrait de cet ordre ; la règle 604.3 n’a donc pas été modifiée.

Mort simultanée. Dans l’enregistrement du 31.01.2023, après l’Invoquer de Dragon du feu sauvage (“Summon: Deal 1 damage to all other creatures.” ; Coup fatal accordé par un effet extérieur), huit créatures restent à 0 santé pendant environ 25 secondes. Puis elles et sept autres créatures à santé non nulle sont détruites en une seule image. Pendant ce temps, deux supports identiques du joueur clignotent 15 fois chacun. Le Pourfendre du Dragon donne ses bonus +1/+1 un par un. Non visible : les textes des supports et la cause de la mort des créatures qui avaient encore de la santé après 1 dégât. Voir 800.2a et B-939. Dans le même court enregistrement du 23.04.2023, les huit cartes Recrue de Frappe résonnante meurent elles aussi en une seule image.

Fin de la partie. Le client affiche la santé du perdant en négatif : “-25” après un coup de 51 à 26, “-4”, “-10”, “-2”. Sur un tel coup, aucune carte n’est piochée pour les seuils de rune franchis ; la partie se termine aussitôt. Non visible : un cas où un tel coup est porté à un joueur qui aurait pioché une carte avec Prophétie pour une rune franchie.

**Observation image par image · limites indiquées**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H61 · Chalman Keep](../en/TESL_Solo_2023.html) · [H64 · end of the game 12.04.2023](../en/TESL_Solo_2023.html) · [E112 · YouTube](https://www.youtube.com/watch?v=CPUfEdeTh0Q&t=1265s)

### 629 · Le glossaire du client au 23.04.2023

Dans l’enregistrement de la diffusion du 23.04.2023, on fait défiler la section Glossaire → Termes du jeu. C’est le texte du client lui-même, au niveau “carte et texte du client”. Il ne montre pas le comportement et ne décrit pas l’ordre des événements.

Les formulations concordent avec les règles 700.2, 704, 706.1, 706.3, 801.1, 801.3, 804.2 et 806.1. Trois entrées apportent des précisions. Taille de votre main nomme une exception à la limite de la main : une carte avec Prophétie non jouée (700.3a). Coup fatal s’applique aux dégâts “through combat or other abilities”, c’est-à-dire pas seulement au combat (800.2). Chasse aux trésors vérifie les cartes piochées pendant votre propre tour, pas forcément au cours du même tour, et l’effet se produit une seule fois (806.1, 806.2).

Le glossaire n’ajoute rien aux questions ouvertes. L’entrée Protection (“The first time a creature with a Ward takes damage, that damage is prevented and the Ward is destroyed.”) ne dit pas quand se résout une réaction à la destruction de la Protection (B-928). Il n’y a aucune entrée sur l’exigence que la source d’un After soit en jeu (B-929). Le texte d’Alit affligé dans la collection à la même date est “Summon: Deal 2 damage to each player.” ; il ne nomme aucune règle pour une défaite simultanée (B-911, B-935).

Les deux diffusions de 2023 ne contiennent aucune partie. L’enregistrement du 13.03.2023 (69 minutes) ne se rapporte pas au jeu : il a été examiné sur des planches-contacts à intervalles de 10 secondes, et il n’a pas de ligne dans le registre. La diffusion du 23.04.2023 (3,2 heures) montre le menu, la collection et le glossaire jusqu’à 60:42, puis un écran noir avec des incrustations.

**Texte du client**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit)

### 630 · V25 après la revérification : ce qu’il y a réellement dans la séquence

La séquence V25 a été réexaminée image par image. La déduction pour 603.4a tient : l’Invoquer de Soleil-dans-l’Ombre choisit une cible et effectue la recherche quand la carte elle-même est déjà en main. La flèche et les chaînes partent de la carte en main. Le moment du retour n’est pas à l’image ; il est reconstitué à partir du journal et des deux bonus Guide Crevassais sur Guide parjure.

Précisions sur la description antérieure. Le journal à 00:26 montre une fois antérieure où Soleil-dans-l’Ombre a été jouée normalement : cette fois-là, elle a appliqué Entrave à Therana et pioché Insurrection d'Ulfric. Pendant la chaîne actuelle, le journal ne change pas, et il est réécrit en entier à 01:13,5. Déduction : la chaîne est écrite dans le journal quand elle se termine ; elle ne contredit donc pas la paire “Guide parjure et Négation du sorcier”.

Therana se déclenche deux fois. La première fois, trois copies d’Insurrection d'Ulfric (0) vont dans le deck entre 00:39,2 et 00:40,3, après l’effet de l’original et avant l’invite de Trahison. La deuxième fois a lieu entre 01:13,5 et 01:14,8, après l’effet de la copie de Trahison et tous ses effets Invoquer, y compris celui qui a été annulé. Entre les deux : le sacrifice de Fournisseur déterminé, son Dernier souffle (magie maximum 44, puis 50), l’effet de la copie. La taille du deck après les mélanges n’est pas montrée à l’image ; la mesure de B-927 n’a donc pas été effectuée.

Dans la copie de Trahison, Soleil-dans-l’Ombre n’a pas de déclenchement : elle est en main. La créature 8/8, dans son propre Invoquer, la choisit en main et montre trois copies (5, 7/9), qui vont dans le deck. L’invite “Désinvoquez une créature.” de Guide parjure est annulée avec le bouton Annuler. Entre 01:15 et 01:17, la carte Soleil-dans-l’Ombre a été glissée au-dessus du plateau puis remise en main ; elle n’a pas été jouée.

**Observation image par image**　[V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 631 · La main, le sacrifice, les runes et l’anneau dans les enregistrements de 2023

Limite de la main. Avec dix cartes en main, une carte qu’un effet pioche dans le deck est brûlée avec le message “Votre main est pleine” (V25). Une carte piochée par l’adversaire au début du tour est brûlée avec le message “La main de votre adversaire est pleine” ; la taille de la main de l’adversaire à ce moment n’est pas montrée. Dans les mêmes enregistrements, des infobulles montrent une main allant jusqu’à 45 cartes et une main adverse de 100 cartes. La main a grossi après des déclenchements de Mecinar, dont l’Invoquer met la carte créée en main ; le deck n’a pas changé au cours de ce processus. Déduction : la limite s’applique à la pioche d’une carte dans le deck, et non à toute arrivée d’une carte en main. Dans l’enregistrement du 13.11.2023, quatre relevés de la main de l’adversaire, 84, 92, 97 et 100, correspondent au nombre de cycles de l’adversaire entre eux, une carte par cycle (A-632). Le glossaire ne nomme qu’une seule exception, Prophétie.

Sacrifice avec une rangée pleine. La fenêtre de sacrifice apparaît quand une créature est jouée dans une rangée pleine. Avant le choix, elle n’a qu’un bouton Annuler ; le bouton de confirmation apparaît après le choix. Annuler remet la carte en main, et aucune magie n’est dépensée. Après le sacrifice, la nouvelle créature se tient dans le dernier emplacement, le quatrième, et les autres sont décalées (enregistrements du 12.04.2023 et du 07.11.2023). Avec deux rangées pleines, on choisit d’abord le sacrifice, puis la cible de l’Invoquer.

Cinquième support. Avec quatre supports, en jouer un cinquième ouvre la même fenêtre de sacrifice. Le nouveau support a pris l’emplacement de celui qui a été sacrifié.

Annulation de Consumation. L’Invoquer de Faucheuse Dro-m'Athra a ouvert une fenêtre de choix dans la défausse. Après annulation, la créature est restée en jeu en 3/2, la magie a été dépensée et la santé du joueur n’a pas changé. Une vérification ultérieure d’un autre enregistrement montre Cancel dans la fenêtre de Consumation d’un Vétéran, où il semble être utilisé (E113).

Chapardage et une autre pile. Un enregistrement de juillet 2021 montre qu’une carte déplacée par Chapardage depuis la défausse de l’adversaire perd son “+2/+2” (de 4/5 à 2/3), et que Faucheuse Dro-m'Athra réagit à une créature que Mannimarco a sortie d’une pile qui n’est pas celle du joueur lui-même, bien que son texte dise “your discard pile” (E115).

Runes. La santé du joueur est passée de 20 → 14 ; le joueur a pioché une carte, s’est soigné jusqu’à 20 et est de nouveau passé de 20 → 14 : la deuxième fois, il n’y a pas de carte. Cela concorde avec 702.2. Anneau de Namira, après avoir soigné de 42, inflige des dégâts par instances de 1 et s’arrête quand la santé de l’adversaire atteint 0, à l’instance n° 27. La série de coups n’est pas interrompue aux seuils de rune. Sur les images examinées, aucune carte avec Prophétie n’est jouée depuis une rune ; les enregistrements n’ajoutent donc rien à 703. Voir B-941. Des enregistrements de 2019 et 2024 montrent la même série après Journey to Sovngarde : le soin en un seul nombre à chaque fois, puis les dégâts par instances de 1 sans Prophétie (E103, E102).

Anneau de magie. Le second joueur a trois utilisations. Après une utilisation, le client affiche “5/4” : la magie actuelle est au-dessus du maximum, et le maximum est inchangé. L’activation elle-même n’est pas à l’image.

Mulligan. Le premier joueur a trois cartes. Une marque peut être posée et retirée. Toutes les cartes marquées sont remplacées en une seule passe. L’une des cartes de remplacement avait le même nom qu’une carte écartée ; il n’est pas visible s’il s’agit de la même copie.

**Observation image par image · limites indiquées**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [H65 · hand](../en/TESL_Solo_2023.html) · [H64 · sacrifice and runes](../en/TESL_Solo_2023.html) · [H63 · Consume and Ring of Namira](../en/TESL_Solo_2023.html) · [H66 · ring and mulligan](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E115 · YouTube](https://www.youtube.com/watch?v=gWcpflipHCk&t=204s) · [E103 · YouTube](https://www.youtube.com/watch?v=lSZlt42qsnQ&t=215s) · [E102 · YouTube](https://www.youtube.com/watch?v=dSl1Ud-KD34&t=3790s) · [E113 · YouTube](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

### 632 · D11 et S10 dans des enregistrements, et les enregistrements de 2023 visionnés jusqu’au bout

Deux enregistrements du casse-tête D11 et un de S10 ont été visionnés image par image dans un navigateur, sans téléchargement. Tous trois proviennent du client d’origine ; le numéro de version n’est visible sur aucun d’eux, et la date est la date de publication. Les deux enregistrements de 2023 de Solo_mag qui n’avaient été visionnés qu’en partie l’ont été jusqu’au bout.

D11, le Vasard renvoyé. Dans l’enregistrement publié le 06.04.2018, Insurrection d'Ulfric est jouée avec deux Vasard pince-orteils en jeu. La première invite de Guide parjure renvoie un Vasard en main, la deuxième renvoie Soleil-dans-l’Ombre. Viennent ensuite les invites de la Soleil-dans-l’Ombre renvoyée : la flèche part de sa carte affichée hors des rangées, et les recherches dans le deck suivent. La santé de l’adversaire reste à 11 pendant toutes les invites. Après la dernière recherche, il y a deux coups de 1 : le premier sans clignotement d’aucune créature en jeu, le second après un clignotement du Vasard restant. La magie ne change pas entre l’Insurrection et les coups ; aucune carte n’a donc été jouée. Déduction : l’Invoquer du Vasard qui avait quitté le jeu a été exécuté, et les deux Vasard ont infligé leurs dégâts après toutes les invites, et non avant l’Invoquer de Guide. C’est le client d’avant 2.0. Dans le client 2.0, c’est différent. Voir B-936.

D11, l’ordre. Dans l’enregistrement publié le 05.06.2018, les invites de Guide renvoient les deux copies de Soleil-dans-l’Ombre, et les deux Vasard restent en jeu. L’ordre est le même : les deux invites de Guide, les invites et les recherches des deux Soleils renvoyés, et seulement ensuite les deux Vasard, chacun avec un clignotement sur la carte et un coup de 1. Les dégâts des Vasard arrivent environ 4 s après la dernière recherche, quand le bouton de fin de tour est déjà allumé et que le joueur vise l’action suivante. L’ordre ne suit pas la position dans la rangée : le Soleil de la rangée de gauche se tenait avant les Guides, et les Vasard se tenaient avant le Soleil de la rangée de droite. Ce qui fixe l’ordre n’est pas visible. Dans les deux enregistrements, la santé de l’adversaire est affichée à 14 au début et passe à 13 quelques secondes plus tard ; dans l’enregistrement de juin, aucune carte n’est jouée avant cela. Le wiki indique 13.

S10. Dans l’enregistrement publié le 15.04.2022, Chercheur de noise est joué avec une créature 2/4 dans l’autre rangée. Le libellé “Garde” apparaît sur Chercheur de noise à 00:34,0, et l’invite “Affrontez une créature.” à 00:36,0. Dans l’Affrontement avec Guetteur de la forteresse 5/4, sa puissance est affichée à 4, il subit 5 dégâts et se retrouve en 4/1. L’enregistrement concorde avec 605.2b, à condition que la créature 2/4 soit Artisane de l'empire Oriental. Le texte de la créature 2/4 n’a pas été lu ; qu’il s’agisse d’Artisane de l'empire Oriental est tiré de la description du casse-tête. Allié robuste n’est pas dans la vidéo ; B-937 reste donc ouverte.

Une main de 100 cartes. Dans l’enregistrement du 13.11.2023, l’infobulle de la main adverse a été ouverte entre les cycles de l’adversaire (un effet répété d’environ 9 s avec un portail violet au niveau de la main adverse) et a montré 84, 92, 97 et 100. Entre les relevés, il y a huit, cinq et trois portails violets au niveau de la main adverse. Un portail ajoute une carte. Les comptes aux bords des intervalles sont exacts à une unité près. Après 100, les cycles s’arrêtent ; il n’est pas visible si 100 est une limite.

L’enregistrement du 12.04.2023. L’infobulle à 10:03 appartient à l’objet “Carte au trésor” (à l’écran : «Карта сокровищ») attaché à une créature. Son texte mentionne Chasse aux trésors, mais aucune créature avec Chasse aux trésors n’est en jeu, et chacune des deux fois que l’objet est joué fait piocher une carte. L’enregistrement ne dit rien de Chasse aux trésors elle-même. Le seul Dernier souffle trouvé est sur Courrière de Varanis (à l’écran : «Посланница Вараниса») : elle meurt trois fois au combat, et à chaque fois la carte est piochée après les chiffres de dégâts et après le début de l’explosion, y compris quand la créature de l’adversaire meurt dans la même explosion. Aucune carte avec Pourfendre n’est visible ; l’ordre de Dernier souffle et de Pourfendre ne peut donc pas être tiré de cet enregistrement.

**Observation image par image · limites indiquées**　[H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [H70 · hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023](../en/TESL_Solo_2023.html)

## Annexe B · Questions ouvertes et vérification des hypothèses

Annexe de référence. Les numéros sont conservés pour la comparaison avec les éditions précédentes. Les observations, explications, calculs et propositions de vérification ne sont pas des règles à part entière.

### 610 · Ce que signifie l’ordre favorable

Les développeurs ont indiqué une ligne directrice : d’abord la magie, puis les nouveaux objets, les déplacements, les changements de caractéristiques, et la destruction et Voler en dernier. Le code du client a une échelle du même genre (CC08) : chaque compétence déclenchée y porte une place, bien que le code qui utilise l’échelle soit retiré. La place d’une carte donnée est écrite dans des données de cartes qui n’ont pas été lues ; la ligne directrice ne prédit donc pas chaque paire.

> Nécessaire : les données de cartes du client d’origine, ou un enregistrement de la paire en question.

**Observation**　[DC11 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1487821700182704288) · [DC12 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1483556755333185646) · [DC24 · Discord](https://discord.com/channels/186207370303504384/1432535406171390014/1515855149610963074) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [E94 · YouTube](https://www.youtube.com/watch?v=zSsh4EHUL44&t=365s) · [E93 · YouTube](https://www.youtube.com/watch?v=76NwYUl24ag&t=826s) · [CC08](TESL_client_code.txt)

### 611 · Chantre pendant le mélange et le remplacement

Une nouvelle ère au coût 11 mélange toutes les créatures dans le deck du joueur. L’hôte de TES MEISTERS rapporte que Chantre part avant son effet et que Gardien ayléide n’apparaît pas. Par ailleurs, un message Reddit décrit l’absence d’une créature de coût trois après Sombre renaissance sur Chantre lui-même. La copie est apparue au cours de l’action. La présence à la fin d’une carte du même nom ne suffit pas pour une prédiction sûre. Aucun des deux rapports n’établit le moment exact où la réaction est enregistrée. Voir B-912.

**Observation**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 612 · Trahison et la disponibilité de l’action elle-même

Selon le rapport d’un joueur, si l’action est prise dans la défausse entre la première fois qu’elle est jouée et la répétition, la proposition d’un sacrifice peut rester alors que la répétition n’a pas lieu. Pour Therana, vérifiez séparément si les copies issues de la première fois que la carte a été jouée ont été ajoutées et s’il y a eu une seconde fois. Sans cela, l’absence de nouvelles copies après le sacrifice peut s’expliquer de plusieurs façons. X08 contient une solution complète, mais il n’est pas établi que V13 et X08 montrent un seul et même tour. Pour l’analyse des étapes et de la branche alternative, voir B-925–B-927.

**Point ouvert**　[X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 615 · Quand la source a quitté le jeu

Le patch 2.3 permet à un Invoquer ciblé de se résoudre après le départ de sa source. Dans le même patch, Disciple de Namira a cessé de faire piocher lorsqu’il meurt en même temps que d’autres créatures. L’absence de pioche ne prouve pas qu’un effet prêt a été annulé. Une joueuse de 2016 dit qu’elle ne piochait déjà rien dans un tel cas à l’époque (E405).

> Nécessaire : rien pour le client tardif : depuis 2.11, Disciple pioche à la fin de chaque tour. Pour les anciens enregistrements, vérifiez le texte de la carte.

**Patch**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z14 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z15 · 2.11 announcement](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E405 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/213381918882791425)

### 617 · Ce que prouve une animation depuis une autre zone

En 2.7, les chaînes de Massacreur glaçant qui partaient du portrait du joueur après la mort de la source ont été corrigées. Avant le correctif de la 2.13, le retour d’Insurrection d'Ulfric depuis la défausse par Ayrenn pouvait ressembler à une pioche dans le deck. Vérifiez donc le changement d’état de la cible et le nouveau choix disponible. Le point de départ d’une animation ne peut pas servir à déterminer où et quand le jeu a enregistré la compétence.

**Déduction**　[Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Z08 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 618 · Deux compétences revendiquent la même créature

Trois rapports décrivent différentes paires de compétences. Pour Umaril et Zumog Phoom, la 1/1 attendue n’est pas apparue. Quand Umaril a été tué par Seigneur de la serre nocturne, la créature est revenue avec Silence de son côté précédent, dans l’autre rangée. Quand un Mage d'Hist des ronces marqué a été tué par le Seigneur, l’auteur a obtenu une seule 1/1. Les trois résultats sont compatibles avec l’idée que le premier retour réussi rend la carte indisponible pour le second. Ils ne suffisent pas pour établir une échelle de priorité générale. Pour Umaril, l’événement est le départ ; pour Zumog, c’est la mort ; pour le Seigneur, c’est Pourfendre.

**Déduction**　[K05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/drzfys/) · [K06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K13 · Catalogue](https://tesl-decks.com/en/cards/zumog-phoom-vZ) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx)

### 619 · Comment distinguer une annulation d’une absence de cible

Notez séparément la source, l’objet affecté et le résultat. Pour une invocation répétée, vérifiez si la carte elle-même était encore dans la zone requise. Si un autre effet l’a déjà prise, l’absence d’une seconde créature est compatible même avec le fait que les deux compétences aient commencé. Dans A-817, après le départ de la source, il restait une cible disponible et le choix d’une action. Dans A-416, la créature nouvellement invoquée a été touchée par des dégâts de masse. Pour Magistère dans l’original, il faut une image avec une cible vivante au moment où la source est retirée (B-910).

**Déduction**　[K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 811 · Que découle-t-il des 999/999 de Crindombre ?

Résolu pour le client tardif. Le code du client limite à 999 la puissance, la santé maximum et le coût d’une carte, et la santé d’une créature ou d’un joueur ne peut pas non plus dépasser 999 ; c’est une limite de la valeur enregistrée, et non de l’affichage (CC07, versions 2.5.2 et 2.17.0). Une image de Crindombre avec un coût de 999 et 999/999 (P05), une capture d’écran de 999/999 (E196) et les propos d’un joueur de longue date (E88) concordent. La santé d’un joueur n’a pas de limite inférieure dans le code. En décembre 2018, avant 2.5.2, un joueur a signalé une puissance supérieure à un milliard (H88) ; il n’y a pas d’enregistrement, on ne sait donc pas quand la limite est apparue.

> Nécessaire : rien pour le client tardif. Pour le client d’avant 2.0 : un article de l’assistance de Bethesda dit que les nombres n’étaient pas limités (N10), tandis qu’une capture d’écran d’avril 2018 montre 999 (E139).

**Résolue**　[P05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [P06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12vev9w/999999_shadowmere/) · [P01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12mb7hs/brand_new_otk_shadowmere/) · [V38 · YouTube](https://www.youtube.com/watch?v=PSe16z-5q74&t=30s) · [V39 · YouTube](https://www.youtube.com/watch?v=0TBHAIveT7U&t=148s) · [E196 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E139 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/431530740002586627) · [CC07](TESL_client_code.txt) · [N10](https://web.archive.org/web/20200921181720id_/https://help.bethesda.net/app/answers/detail/a_id/35442/~/why-do-i-have-an-issue-in-the-elder-scrolls%3A-legends-where-triple-digits-are)

### 815 · Défense de Bruma et le coût pour Chantre

Lorsqu’un bonus venant de l’action elle-même change son coût, on ne sait pas si Chantre d'Akatosh cherche le coût d’avant ou d’après. Un joueur avec une créature au coût de deux dans le deck a obtenu un Petit pain plus d’une fois ; cela contredit 603.3a pour une telle action. Il n’y a pas de capture d’écran.

> Nécessaire : un enregistrement avec des créatures connues de coût 0 et 2 dans le deck, un emplacement libre et le coût visible au moment de jouer.

**Point ouvert**　[A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y16 · Catalogue](https://tesl-decks.com/en/cards/defense-of-bruma-yj) · [Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [H90 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bdhfdf/)

### 901 · Huscarl et Prophétie

On ne sait pas si, dans l’ancien client, Huscarl d'Ulfric piochait avant la réaction de Prophétie. Une demande de décembre 2017 laisse penser que ce joueur a vu la pioche d’abord (H91). C’est indirect.

> Nécessaire : un enregistrement historique avec la main de l’attaquant, Huscarl, une rune détruite et une réaction de Prophétie réelle.

**Point ouvert**　[V10 · YouTube](https://www.youtube.com/watch?v=51P1XFwXCb8&t=1380s) · [D05 · various](https://legends-decks.com/archives/29038) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H91 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/7jdmgj/)

### 902 · Vétéran et Prophétie

Le wiki de référence exige que la créature survive. Des joueurs décrivent Vétéran interrompu par Prophétie (X05, A-411). Cela montre que la créature doit survivre à la réaction, et non quand la compétence se déclenche.

> Nécessaire : une image où l’effet de survie changerait le résultat de la réaction, par exemple en faisant monter la santé au-dessus des dégâts.

**Point ouvert**　[U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 903 · Anciennes Actions

Avant la 2.11, Ensorcemage infligeait 2 dégâts par action, ensuite 1. Pour la datation, les caractéristiques visibles, le texte et le numéro du client ont plus de poids. Dans V07, la source des dégâts qui ont détruit la rune n’est pas déterminée. Dans A09, le Siège répété reste peu clair.

**Point ouvert**　[A08 · 2.11](https://legends-decks.com/archives/29695) · [V07 · YouTube](https://www.youtube.com/watch?v=n0znEUAVKQI&t=263s) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 904 · Zones et états limites

Résolue : une créature volée qui est renvoyée en main va dans la main de son contrôleur actuel. Le code du client l’y envoie (CC10), un article de la bêta dit la même chose de la main et de la défausse (N13), et des joueurs de 2017 et de 2019 sont du même avis (E63). Le glossaire du client dit “its owner’s hand” (N19) ; dans le code, le propriétaire est le contrôleur actuel. C’est désormais la règle 404.1a. Pour un deck vide voir A-507 et A-511, pour des dégâts mortels aux deux joueurs B-911.

> Nécessaire : rien pour cette question. L’ordre de plusieurs réactions à un seul coup fait partie de B-941.

**Résolue**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [CC10](TESL_client_code.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/)

### 905 · Qu’est-ce qui réfuterait une décision précise ?

Pour A-806, il suffirait d’un enregistrement de la version d’origine après la 2.10, dans lequel un Silence réussi pour la même rune laisse tout de même en place les dégâts supplémentaires propres à Pilleuse. Pour A-802, ce qui compte est une image avant et après l’échange sans autres bonus. Dans les deux cas, conservez le lien, l’heure, les indices de version et les explications alternatives. L’ordre des clignotements sans changement de l’état de la partie est plus faible.

**Note de méthode**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 906 · Comment compter la santé perdue ?

Résolue pour le client tardif. Quand un bonus à la santé maximum est perdu, la santé actuelle est seulement réduite au nouveau maximum ; si elle est déjà inférieure, elle ne change pas. Le code du client le fait pour le Silence et pour toute autre perte d’un bonus (CC06, versions 2.5.2 et 2.17.0). Les exemples de joueurs de 2017, 2019 et 2024 donnent les mêmes résultats (E64, E170, E249). La règle est 704.5c. Une Malédiction abaisse le maximum, donc la même limite s’applique.

> Nécessaire : rien. Un enregistrement avec toutes les valeurs avant et après serait tout de même bienvenu.

**Résolue**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [F01 · Article](https://legends-decks.com/archives/1310) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [E249 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E170 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [CC06](TESL_client_code.txt)

### 907 · Quel moment observons-nous dans l’ancienne boucle ?

Dans des discussions sur une séquence le 2 mai 2019, des joueurs ont décrit la Grâce de la Feuille détrempée comme de nouveau disponible dans la défausse au moment des soins venant d’Ayrenn. Cela suffit à expliquer le cycle. Le moment interne où When est enregistré et la possibilité de jouer une Prophétie donnée ne peuvent pas être établis à partir de ces remarques. Le 12 octobre 2026, Solo_mag a publié une vidéo sur la boucle dans Reborn et a nommé Beta 1.2.1. En novembre, il a renvoyé à ce message et au changement dans l’original. L’archive contient un lien vers YouTube, mais l’enregistrement n’a pas été vérifié. Le 1 décembre, le lien est apparu sur Discord. Le 6 décembre, un changement de la pioche avec une main pleine a été annoncé dans Reborn (DC13, DC23). Pour une preuve vidéo, il faut une main, une défausse et une vraie Prophétie visibles sur un même passage.

**Point ouvert**　[L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk1f2x/) · [L08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1x49ded/bug_otk_leafwater_blessing/) · [L09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1y69nlo/game_exploit_with_fix_suggestion_leafwater/) · [L05 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-1)

### 908 · Qu’est-ce qui est limité exactement ?

Résolue pour le client tardif. La puissance, la santé et le coût d’une carte s’arrêtent à 999 (voir B-811). La magie d’un joueur n’a pas de limite supérieure dans le code, hormis la taille du nombre, un entier signé de 32 bits (CC07) ; l’image avec 10,199,292 de magie concorde (P02). La légende sur 103 milliards ne tient pas dans un tel nombre et n’est pas confirmée par l’image. D’autres valeurs d’une carte, comme le Ralliement du Capitaine de Balmora (P10), ne sont pas coupées à 999.

> Nécessaire : les utilisations de l’Atelier de Yagrum (P08) n’ont pas été recherchées dans le code. Ce qui se passe quand le nombre déborde n’a été décrit que par un joueur en 2018 (H88).

**Résolue**　[P02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12nm8zy/maximum_magika_maximum_power/) · [P08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17po5rh/workshops_cringe_but/) · [P10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1eb2fav/new_otk_clan_stupid_record/) · [H88 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/a5n6n9/) · [CC07](TESL_client_code.txt)

### 909 · Reborn · Le test de Solo_mag avec Magistère et Exiler

Le 23 décembre 2026, Solo_mag a confirmé qu’il avait lui-même enregistré DC19 dans Reborn. L’épisode est exclu des preuves concernant l’original. Éclair foudroyant fait passer les caractéristiques de la cible de 3/5 à 3/1. La santé de l’adversaire descend de 26 à 22. Exiler est jouée par Prophétie. À la seconde 13, Magistère est déjà en main, la cible est toujours en jeu. À la seconde 15, la cible a disparu, et l’adversaire est à 18. Deux fois 4 concorde avec Chercheur de noise, qui redirige les dégâts qu’il subit vers son contrôleur. Le résultat ne concerne que la version de Reborn montrée. Son numéro est inconnu. On ne peut pas déterminer quand le serveur a calculé les seconds dégâts. La destruction par Javelot de DC07 reste une question distincte.

**Reborn uniquement**　[DC19 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455611165399846954) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC20 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1476310733179588679) · [DC21 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1487865895358566550)

### 910 · Quel matériau trancherait le débat sur Magistère ?

Cherchez un enregistrement daté de l’original avec Éclair foudroyant sur un Chercheur de noise 3/5, à 26 santé, avec la rune à 25 intacte et une cible vivante après la première instance de dégâts. La variante avec Exiler teste le renvoi, Javelot teste la mort, Silence teste la perte du texte. Avec la cible à 3/1 et son contrôleur à 22, le maintien des seconds dégâts signifie la mort de Chercheur de noise et 18 santé ; leur annulation laisse 3/1 et 22. Excluez Protection, la prévention et les autres sources de dégâts. Quand les deux modèles permettent le même résultat, la partie n’établit pas comment la file est construite.

**Point ouvert**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC22 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456345004229263552) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479)

### 911 · Les deux joueurs subissent des dégâts mortels

Les deux joueurs à 0 ou moins à cause d’un seul effet. Pour le client 2.10–2.11, deux tests enregistrés tranchent la question : la santé finale la plus basse perd, et à santé égale le joueur qui l’a provoqué pendant son propre tour a gagné (104.6a). Les récits de joueurs depuis 2016 concordent pour la plupart (E376, E278, E188). Trois points sont ouverts. Premièrement, la santé égale pendant le tour de l’adversaire de l’initiateur : un récit dit que le joueur dont c’était le tour a gagné (E189). Deuxièmement, le client d’avant la 2.0 : les récits se contredisent (H84, E12, E13, E65, E372). Troisièmement, le match nul : le client a un texte pour cela (E33) et son code a une fin de partie sans vainqueur, mais la partie qui l’appellerait n’est pas dans le client (CC05). B-935 est fusionnée avec cette entrée.

> Nécessaire : un enregistrement du client tardif où Alit affligé ou Aura enflammée agit pendant le tour de l’adversaire à santé égale ; n’importe quel enregistrement d’avant la 2.0 où l’initiateur a moins de santé ; n’importe quel enregistrement de l’écran “MATCH NUL”.

**Point ouvert**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [X09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [X10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/qwuame/) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [H85 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/aev0tz/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E188 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/718511233501888632) · [E189 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1138445605656604753) · [E312 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/330598359012474884) · [E313 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/366232425489104896) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176) · [E411 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/210579091789840406) · [CC05](TESL_client_code.txt)

### 912 · Que prouve un plateau vide après Une nouvelle ère ?

Un plateau vide est compatible avec l’absence d’invocation et avec une invocation avant le mélange. Pour les distinguer, il faut l’historique des invocations, un emplacement disponible, un coût réel de 11 et une cible confirmée coûtant 11 dans le deck avant l’action. Si le seul Gardien ayléide est en jeu, une recherche précoce ne le trouvera pas. Vérifiez aussi si un Petit pain apparaît, même brièvement (A-1004). Pour Umaril, la condition est le départ du jeu lui-même. Son retour avec Silence pendant la même action teste un autre événement. L’action donnée par Collège de Fortdhiver à l’utilisation n° 11 est une sélection distincte dans un autre ensemble.

**Note de méthode**　[V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/)

### 913 · Que vérifier dans un enregistrement de Maraudeur d'Haafingar ?

Dans la discussion d’une vidéo de Justin Larson, vers 28:00, il est affirmé qu’à 18 santé une attaque a franchi le seuil de 15, que l’Aubéclat reçu a détruit Templier implacable, et que des soins ont ramené l’adversaire à 18. Puis un autre coup aurait activé de nouveau le même seuil. Il faut : le nombre de runes, les deux pioches, l’icône de rangée et la source de chaque objet. Il s’agit de l’ancienne arène du Chaos, et la version est inconnue. Le lien mène à un récit rapporté.

**Point ouvert**　[Y33 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ohe705/) · [Y32 · Original](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-july-monthly-card)

### 914 · Quel résultat distinguerait un effet annulé d’une chaîne interrompue ?

À 26 santé, un coup de 1 laisse 25. Si l’une de cinq copies de Pilleuse a été retirée par une Prophétie, cinq points supplémentaires feraient tomber la santé à 20, et quatre laisseraient 21. À 24 juste après le coup, avec la rune à 25 déjà détruite, les deux résultats détruisent la rune suivante. Pour vérifier à partir d’une vidéo, comptez la santé avant la réaction suivante, et excluez les soins, les autres dégâts et la prévention. Pour un Silence venu d’une rune après la 2.10, A-504 s’applique. Javelot et Exiler exigent leurs propres observations.

**Déduction**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y34 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/k7b1cw/) · [V14 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=512s) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/)

### 915 · Qu’est-ce qui a survécu au retour de Soleil-dans-l’Ombre ?

L’hypothèse “seule l’animation est restée” n’explique pas le libre choix d’une action ni le fait que ce soit exactement la carte choisie qui est brûlée. Cependant, tant un Invoquer distinct conservé qu’une liste d’effets enregistrée au moment où l’Insurrection a été jouée donnent ce résultat. La séquence commence après le retour. Une remarque faite pendant la partie confirme la reconstitution, mais ne remplace pas une image du Désinvoquer. Le journal à 00:26 montre Therana et l’Insurrection, alors que la cible actuelle est Guide. La revérification de la 0.19 explique l’écart : le journal montre la fois antérieure où Soleil-dans-l’Ombre a été jouée normalement. Pendant la chaîne actuelle, il ne change pas, et il est réécrit en entier à 01:13,5. Que la chaîne ne soit consignée qu’à sa fin est une déduction. Voir A-630. À 01:13, l’invite de Désinvoquer est annulée. Il n’y a pas de test répété ici. Pour vérifier l’ordre, il faut un segment antérieur de cette partie. Pour le débat When/After, il faut un autre épisode (B-910). Aucun lien vers une pièce jointe Discord précise n’a été établi.

**Point ouvert**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [Z04 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456316172764057771) · [Z05 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467122602660331574) · [Z06 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467131414138061044) · [Z18 · October 2020 reward](https://bethesda.net/en-US/news/the-elder-scrolls-legends-october-2020-monthly-reward-card) · [Z19 · OBS release date](https://obsproject.com/blog/obs-studio-27-released)

### 916 · Gardienne des murmures et un retour avec Silence

Tranché pour le client tardif par un enregistrement (V26, publié le 13.09.2022). Gardienne des murmures est en jeu, et son texte “Other friendly creatures are immune to Silence” est lisible. Umaril est détruit dans la rangée de droite et revient dans celle de gauche avec son texte complet, Garde et aucune marque de Silence. Après une seconde destruction, il revient dans la rangée de droite, là encore sans Silence. Puis la Gardienne elle-même passe sous Silence. La troisième fois, Umaril apparaît avec Garde, et environ 0.6 s plus tard le Silence lui est appliqué. La protection s’étend donc à l’Umaril revenu, et le Silence est une étape distincte après l’entrée. La règle est 704.5b.

Limites. Le 10 octobre 2019, un joueur a rapporté le contraire (K04), sans enregistrement ; l’hôte de TES MEISTERS a décrit la protection le 1 décembre 2019 (V35). On ne sait pas si le comportement a changé entre ces dates ou si le rapport décrit une situation différente. Le patch 2.15 corrige Transformer et ne mentionne pas la Gardienne. Une vérification image par image de cet épisode montre une 6/3 revenant dans l’autre rangée au moins quatre fois sans Silence, et un effet semblable au Silence seulement après la mort d’une créature voisine ; les noms des cartes ne sont donnés que par la légende (E133).

**Observation**　[K04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/) · [V26 · YouTube](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K14 · Catalogue](https://tesl-decks.com/en/cards/keeper-of-whispers-jl) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V35 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s) · [E133 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s)

### 917 · Paladin obtiendra-t-il Ponction avant l’Affrontement ?

L’obtention de Ponction après Silence est analysée dans B-922. Pour déterminer le moment des soins dans une partie archivée, cherchez la première Action du tour sans Ponction préalable. Squish la mauviette envoie un Paladin d'Auridia 4/4 contre une 4/5 sans Protection ni autres effets. L’adversaire se retrouvera avec une 4/1, et Paladin mourra. Avec une Ponction précoce et des soins normaux pendant son propre tour, le joueur gagnera 4 points de santé. Des soins nuls sont ambigus sans comparaison avec un combat auquel Paladin survit et avec une mort alors que Ponction était déjà présente. Même +4 prouvera que Ponction avait été obtenue au moment du coup, et non que la compétence a été exécutée après la mort. Une telle image n’existe pas encore.

**Point ouvert**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/fyu3e7/) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action)

### 918 · Comment vérifier les dégâts d’Ensorcemage quand il meurt

Ensorcemage de Lillandril inflige-t-il ses dégâts quand il meurt à cause de la même action ? Les rapports se contredisent : oui pour le client de mars 2018 (H86) ; non quand Sombre renaissance le sacrifie, aussi bien dans l’ancien client (E318) qu’en décembre 2018 (E17). Ce ne sont que des paroles sans enregistrement.

> Nécessaire : un enregistrement postérieur à la 2.11 : Squish la mauviette avec un seul Ensorcemage de 5/4 contre une 4/6, sans autres effets, à distance d’une rune. Ensorcemage meurt ; regardez si l’adversaire perd 1 de santé.

**Point ouvert**　[J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E318 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/369625372787998722)

### 919 · Une rune et deux seuils de puissance

Marché de l'escroc (When), Nage-la-Nuit (After) et Bourreau de Morthal (When une rune est détruite) peuvent réagir à une même carte gratuite. Les dégâts du Marché viennent avant l’effet de l’action (602.4c), mais la Prophétie pour la rune n’a été proposée qu’après cet effet (E29). L’ordre de Nage-la-Nuit et du Bourreau par rapport à la Prophétie n’est pas établi.

> Nécessaire : un enregistrement : une Nage-la-Nuit 2/2 et un Bourreau 2/4 chez un même joueur, une Protection mineure gratuite, l’adversaire à 26 avec la rune à 25 intacte, et un Chien de Nix sorti de cette rune. Celle des deux qu’il frappe d’Entrave montre quel bonus était déjà là.

**Point ouvert**　[J10 · Catalogue](https://tesl-decks.com/en/cards/morthal-executioner-kQ) · [J11 · Catalogue](https://tesl-decks.com/en/cards/nix-hound-lA) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [J16 · Before 1.64](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-lane-effects-and-prophecies) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg)

### 920 · Magistère et deux raisons à des dégâts manquants

Pourquoi Magistère renégat ne répète parfois pas les dégâts : la cible a pu mourir d’abord, ou le Magistère lui-même a pu partir. Un rapport de bug de 2019 dit qu’il ne répète jamais Orage de feu (H89), sans dire qui a survécu. Voir aussi B-910.

> Nécessaire : un enregistrement avec une seule cible telle que Chercheur de noise (B-910), ou des dégâts de masse où l’on voit qu’une cible à 4–6 de santé a perdu 3 avant le départ du Magistère. Tenez compte séparément du Silence et du retour.

**Point ouvert**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [J15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cq1miw/) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [H89 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ajfd2j/)

### 921 · Comment lire les dégâts dans d’anciennes vidéos

L’ordre entre le Marché et Ensorcemage est établi. Avant la 2.11, un seul Ensorcemage infligeait 2 par action et le Marché 1, les deux coups diffèrent donc en taille. Dans un enregistrement publié en avril 2019, une Malédiction gratuite est jouée avec l’adversaire à 14 de santé : le Marché laisse 13, la créature reçoit ensuite −1/−1, et Ensorcemage laisse alors 11 (E27). Dans un enregistrement publié en mai 2019, une Debilitate gratuite est jouée avec l’adversaire à 15 : le Marché laisse 14, les créatures sont affaiblies et deux meurent, et Ensorcemage laisse alors 12 (E28). La règle est 602.4c. Dans un enregistrement publié en septembre 2019, après la 2.11, deux Marchés frappent de même avant Debilitate ; Ensorcemage n’y est pas en jeu (E30).

La place de la rune reste ouverte. Dans E27, la rune à 10 s’éteint juste après le coup du Marché, avant que le résultat de la Malédiction soit visible, et Ensorcemage frappe plus tard. Dans E29, deux Marchés font passer la santé de l’adversaire de 26 à 24 sur une Cruel Firebloom gratuite, la rune à 25 reste allumée jusqu’à l’arrivée des dégâts de l’action, et ce n’est qu’alors qu’une Prophétie est proposée ; l’adversaire joue Shrieking Harpy. Ensorcemage n’y est pas en jeu. Il faut un enregistrement où le Marché détruit une rune avec une Prophétie et où Ensorcemage est en jeu.

La place de la rune peut se lire sur la santé. L’adversaire a 26 de santé et une rune intacte à 25, le Marché et Ensorcemage sont en jeu, et une seule action gratuite sans dégâts propres est jouée. Si la santé est à 25 à la fenêtre de Prophétie, la fenêtre s’est ouverte avant le coup d’Ensorcemage ; si elle est à 23, après lui. Après la 2.11, Ensorcemage inflige 1, et le second nombre est 24. Dans V29, l’ordre dans lequel le Marché et Ensorcemage sont énumérés change déjà dans l’introduction. Dans V27, V28 et V30, les mots Tempête de glace et Ensorcemage dans une même vidéo n’établissent pas à eux seuls une présence conjointe au moment requis.

**Observation**　[V27 · YouTube](https://www.youtube.com/watch?v=R1f7U2MAruE&t=120s) · [V28 · YouTube](https://www.youtube.com/watch?v=9D2AdO0jBfY&t=948s) · [V29 · YouTube](https://www.youtube.com/watch?v=MW1IdvT0RS8&t=33s) · [V30 · YouTube](https://www.youtube.com/watch?v=8hlkEloguF8&t=215s) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [J14 · Catalogue](https://tesl-decks.com/en/cards/lightning-bolt-jH) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 922 · Paladin d'Auridia · ce que Silence permet de distinguer

Selon le témoignage de Solo, dans TES MEISTERS, Paladin obtient Ponction après Silence. L’épisode avec cette image n’a pas encore été identifié. V31 et V32 contiennent des conseils pour appliquer Silence à ses propres créatures ; les sous-titres ne contiennent aucune confirmation de cette combinaison. Si la première action du tour applique elle-même Silence à Paladin et qu’une nouvelle Ponction est ensuite visible sans autres sources, le modèle simple “When donne le bonus avant l’action, une fois” prédit un résultat faux. Avec le bonus donné et Silence appliqué simultanément, l’ordre de A-409 laisserait aussi la carte sans Ponction. Un enregistrement précoce avec un don tardif du bonus, ou un ordre spécial pour cette carte, est possible. Vérifiez la présence de Ponction avant et après, la disparition du texte d’origine et l’absence d’une seconde action. La question distincte du moment de l’Affrontement reste dans B-917.

**Témoignage de Solo · recherche d’images**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [T02 · Patch archive](https://legends-decks.com/archives/30854) · [V31 · YouTube](https://www.youtube.com/watch?v=30TjfGUsYl4&t=22s) · [V32 · YouTube](https://www.youtube.com/watch?v=-z-8Ye7s8hI&t=85s)

### 923 · Chef de la Main sanglante · double Silence

Dans TES MEISTERS n° 12, à 01:37, l’hôte cite TESLA175 d’après les commentaires du n° 11. D’abord, le Silence retire un bonus à une créature, puis il affecte le Chef. Selon le rapport, le Chef conserve le bonus qu’il a obtenu. C’est un témoignage unique. Réduire au silence convient d’après son texte ; il faut l’identifier à l’image. Si la créature ennemie perd un bonus +3/+0, alors, pour un Chef 2/2 d’origine sans autres effets, deux totaux peuvent être distingués. Avec un bonus immédiat puis son retrait, il restera 2/2. Avec le bonus appliqué après le Silence, le résultat sera 5/2. Le second résultat permet aussi un traitement conjoint des deux cibles avec le bonus donné ensuite. Le choix des cibles ne date pas à lui seul l’application des effets. Contrairement à Paladin, la condition When survient ici quand les caractéristiques changent à l’intérieur de l’action. L’expiration du bonus d’une autre carte aurait aussi pu produire l’augmentation ; il faut donc une image d’avant la fin du tour. Des vérifications image par image d’enregistrements de 2019–2021 montrent un seul effet −1/−1 donnant au Chef à la fois +1 de puissance et +1 de santé (E108, E107). Dans la vidéo V11 elle-même, à 02:04, une action à deux cibles laisse une ennemie 14/10 à 1/1 avec Silence, et la 2/2 du joueur, nommée Chef par la légende, finit à 15/11 (E109) : le gain est conservé, bien qu’il ne soit pas lisible si le Chef a subi le Silence.

**Paroles et commentaires · exemple de calcul**　[V33 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=97s) · [V34 · YouTube](https://www.youtube.com/watch?v=a9UGY1eV37s&t=0s) · [TM01 · Catalogue](https://tesl-decks.com/en/cards/bloody-hand-chef-yl) · [TM02 · Catalogue](https://tesl-decks.com/en/cards/mute-yq) · [TM03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [T04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dx25h6/) · [E108 · YouTube](https://www.youtube.com/watch?v=1ohO2h8sc_c&t=813s) · [E107 · YouTube](https://www.youtube.com/watch?v=tI9e5hpg2Uw&t=213s) · [E109 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=124s)

### 924 · Deux copies d’Umaril · quand le sacrifice pour Trahison est disponible

Dans l’épisode du 13 octobre 2020, l’hôte décrit un Umaril de chaque côté. Après Une nouvelle ère, les deux se retrouvent chez le joueur qui l’a jouée. L’hôte parle de sacrifier l’un d’eux pour une action répétée grâce à Tour fongique. C’est une description antérieure à X05. Si le menu de Trahison permet de choisir exactement l’Umaril revenu, celui-ci est disponible dès le choix du sacrifice, avant l’exécution de la répétition. Pour vérifier, cherchez les emplacements vides dans les rangées, les deux cartes avant l’action, la mise en évidence des sacrifices permis et la disparition de la carte choisie. L’identité des instances et la présence de copies dans le deck ne peuvent pas être établies à partir de la parole. Pour Chantre, la condition est liée au fait de jouer une action, pour Umaril au départ du jeu. Une comparaison de V11 et de V37 ne fixe pas une priorité générale de When sur After. Une vérification image par image de l’épisode montre qu’après Une nouvelle ère, deux Umaril 6/3 avec Silence apparaissent dans la rangée de droite du joueur qui l’a jouée ; l’invite de Trahison ne vient qu’après le retour des deux, un Umaril revenu peut être choisi, et après la copie de Trahison aucun des deux ne revient (E92). On ne peut pas dire lequel des deux était celui de l’adversaire.

À propos des objets des créatures prises par Une nouvelle ère, un joueur a écrit en décembre 2024 qu’ils vont dans la défausse du joueur qui les a prises, et non dans celle du propriétaire précédent (E210). Sa capture d’écran montre une défausse contenant des objets, mais ni à qui elle est, ni Une nouvelle ère, ni le vol ; l’affirmation repose donc sur sa seule parole.

**Observation image par image · limites indiquées**　[V37 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=60s) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [E92 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=84s) · [E210 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1323781456668917840)

### 925 · Trahison et Therana · deux compétences After lorsque l’action est jouée pour la première fois

Dans l’annonce de Bethesda, la condition de Trahison commence par After you play this action. Therana a After you play an action. Pour une action sous Tour fongique, les deux conditions se rapportent à un même fait de jouer. Si le joueur sacrifie Therana, le mot After à lui seul ne suffit pas pour prédire si trois copies iront dans le deck. Le patch 2.6 donne un repère distinct. Après que la seule créature alliée a été transformée par Bricolage de Barilzar, son résultat peut être sacrifié pour transformer une ennemie. Pour cette décision, c’est donc la situation après le premier effet qui compte. Le patch ne définit pas l’ordre entre deux compétences After. Dans la séquence V25, Therana n’est pas sacrifiée, mais l’ordre est visible : trois copies d’Insurrection d'Ulfric vont dans le deck après l’effet de l’action et avant l’invite de Trahison, et après l’effet de la copie de Trahison, Therana se déclenche une fois de plus. Voir A-630. Un enregistrement d’août 2024, la vidéo V13 vérifiée image par image, montre des copies d’une action jouée pendant qu’une créature 5/10, supposée être Therana, est en jeu, et aucune après que cette créature est sacrifiée pour Trahison et que l’action est rejouée (E106). Le nom de la créature et le compteur du deck ne sont pas visibles, et les images n’excluent pas qu’une répétition par Trahison ne compte pas pour elle comme le fait de jouer. Un enregistrement de décembre 2024 montre que Speaker Terenus, créé par Bricolage de Barilzar, ne donne aucune action pour cette carte jouée et en donne une après la répétition par Trahison (E91).

**Règle officielle et ses limites**　[BT01 · Houses of Morrowind announcement](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Houses of Morrowind release](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [V25 · Video](../en/TESL_Sun_in_Shadow.html) · [E106 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [E91 · YouTube](https://www.youtube.com/watch?v=PRsZX6i7Ytc&t=2306s)

### 926 · Tour fongique · une vérification par des dégâts mortels exacts

Dans la solution écrite X08, l’adversaire a 21 santé. Therana attaque pour 3 à l’étape 12. Artisane commence avec 1 puissance. Elle reçoit quatre bonus directs de la Grâce de la Feuille détrempée aux étapes 1, 6, 7 et 15. Des 16 étapes, nous excluons la créature à l’étape 3 et les deux attaques aux étapes 12 et 16. Il reste 13 actions jouées. Huit actions jouées sans répétition donnent à Artisane huit bonus. Cinq autres reviennent aux répétitions aux étapes 5, 7, 9, 11 et 14. On obtient 1 + 4 + 8 + 5 = 18 de puissance. Avec l’attaque de Therana, cela fait exactement 21. Si les effets des cartes sont répétés, en gardant les quatre bonus directs de la Grâce de la Feuille détrempée mais en retirant les réactions d’Artisane aux répétitions, on n’obtient que 16 dégâts. C’est un calcul d’après le parcours publié avec des caractéristiques normales et sans autres bonus. Dans un enregistrement, il faut 18 de puissance avant le coup et la confirmation du parcours.

**Reconstitution à partir d’une solution**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [BT08 · Catalogue](https://legends-decks.com/archives/30286) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s)

### 927 · Que mesurer quand Therana est sacrifiée

Dans X08, Therana est sacrifiée pour Force implacable. Avant l’étape 13, nous attendons 14 de puissance sur Artisane, après la Force implacable répétée 16, après la dernière Grâce de la Feuille détrempée 18. Pour Therana elle-même, comparez la taille du deck immédiatement avant l’étape 13, dans la fenêtre de sacrifice, et après l’étape 14 avant la Grâce de la Feuille détrempée. S’il n’y a pas d’autres mouvements, une augmentation de 3 avant le choix prouvera que les copies sont déjà dans le deck. Si la taille du deck n’est pas visible entre les cartes jouées, une augmentation finale de 3 ne déterminera pas le moment de l’enregistrement. Une augmentation nulle avec deux Cris comptés exclura l’absence de répétition comme seule cause. Pour le tour complet, comptez séparément la pioche de Mentor et les retours de la Grâce de la Feuille détrempée depuis la défausse. DC08 montre Therana augmentée à 4/9 et un bonus à une autre créature après son départ. Dans la ligne écrite, le sacrifice s’accompagne d’un Cri sans un tel bonus. Les preuves de ces sources ne doivent pas être raccordées en une seule séquence. Dans V25, les deux mélanges de Therana sont visibles d’après l’animation, mais la taille du deck après 00:30 n’est pas montrée ; l’augmentation n’a donc pas été mesurée.

**Critères de vérification d’un enregistrement**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT06 · Catalogue](https://tesl-decks.com/en/cards/greybeard-mentor-hC) · [BT07 · Catalogue](https://tesl-decks.com/en/cards/dragon-aspect-eJ) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 1003 · Quels Atronach sont sortis au hasard

Pour Invocatrice de Hauteroche (en main) et Retraite de la guilde des mages (en jeu), des joueurs ont cité en 2019 Atronach de feu, Atronach de glace et Atronach de foudre. Pour chaque effet, c’est une liste de travail. Un seul cas confirmé où un Atronach de chair, un Atronach de lave ou un autre est donné réfuterait le caractère complet du trio correspondant pour cette version. Il n’existe pas encore de tableau officiel exhaustif ni de données sur l’égalité des chances.

**Observation**　[Y03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/c2jiej/) · [Y05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dep72w/) · [Y06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e3ok46/) · [Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y09 · Catalogue](https://tesl-decks.com/en/cards/mages-guild-retreat-kd) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types)

### 1006 · Vérification du sens

Un joueur a rapporté qu’Allié draconique avait invoqué Paarthurnax. La question inverse reste ouverte. Pour confirmer que Paarthurnax lui-même donne Allié draconique, il faut voir l’origine du Cri. Le fait qu’il ne sorte pas en plusieurs parties distingue mal une interdiction d’un résultat rare. De même, les rapports de Vision du Dixième œil au lieu d’Une nouvelle ère à la onzième utilisation de Collège de Fortdhiver ne concernent que le Collège. Un rapport précoce du 18 juillet 2019 (V40) donne le résultat de référence avant l’apparition d’Une nouvelle ère. V12 et X07 concordent avec lui. Les observations ne permettent pas de choisir entre une liste inchangée et une restriction des cartes disponibles.

**Observation**　[Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/f1rxo4/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/) · [V40 · YouTube](https://www.youtube.com/watch?v=4gkvrRWJM4o&t=69s)

### 928 · Protection : ce qui distingue When et After

Il faut un enregistrement dans lequel la réaction à la destruction d’une Protection pourrait changer le résultat du même événement. Un combat normal ne convient pas pour cela : selon 504.2, les participants infligent leurs dégâts simultanément, et le doublement de la puissance de Sorcier d'Iliac n’affecte pas le résultat de l’échange. Un effet à deux instances de dégâts consécutives sur Champion de Taillemont avec Protection convient. La première instance retire Protection, la seconde n’est pas inférieure à sa santé actuelle et est inférieure à sa santé avec le bonus +3. Si Champion a survécu, le bonus est intervenu entre les instances. Vérifiez la version du client et le texte de la carte sur l’image. Il faut des enregistrements d’avant la 1.66 et d’après. Le même résultat est compatible avec une modification rédactionnelle, mais ne la prouve pas. Un résultat différent montrerait que le mot a changé le comportement. Sur les images examinées des enregistrements de Solo_mag de 2023, aucun épisode de ce genre n’a été trouvé. L’entrée Protection du glossaire du client au 23.04.2023 ne nomme pas le moment de la réaction.

Le patch 1.63 explique le mot After sur ces cartes comme une clarification : “to help clarify the proper timing of breaking a Ward”. Le changement de comportement dans la même entrée ne concerne qu’Ahnassi. Le patch 1.66 a rétabli When sans explication. Cela plaide pour une modification rédactionnelle, mais ne la prouve pas.

Un rapport Steam du 04.07.2017, quand le texte d’Invocateur bréton avait After, décrit un cas voisin : l’Invocateur attaque Brute des Cendrais, la Protection est détruite, et la compétence de la Brute inflige 3 dégâts et tue l’Invocateur avant que l’Atronach soit invoqué (E18). Si le rapport est exact, sous After la réaction à la Protection est venue après la compétence adverse ; il n’y a pas d’enregistrement. Pour le texte avec When, à partir de la 1.66, la même paire n’a pas été trouvée.

**Point ouvert**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E18 · Steam](https://steamcommunity.com/app/364470/discussions/1/1368380934290860184/)

### 929 · La source d’un After doit-elle rester en jeu ?

La source d’une compétence After doit-elle encore être en jeu quand la compétence se résout ? Indices en faveur du oui : un développeur a écrit en octobre 2019 que Hannibal Traven doit survivre à l’action pour l’apprendre (N08) ; des rapports sur Ensorcemage (E17) et Chantre d'Akatosh (E158, E302). Indices en faveur du non : un rapport de mars 2018 sur Chantre et Speaker Terenus (H86), avant que Chantre reçoive le moment After en 2.4. Le développeur parle d’une seule carte, aucune règle générale n’est donc écrite. Le client a une méthode selon laquelle toute compétence sauf Dernier souffle exigerait la présence en jeu, mais rien dans le client ne l’appelle (CC03).

> Nécessaire : le client d’origine à partir de la 2.4 : Chantre dans une rangée pleine, l’autre rangée pleine, une action détruit Chantre, et l’on sait qu’une créature de même coût est dans le deck. Pour la famille des runes : une Prophétie qui détruit ou renvoie Pilleuse implacable.

**Point ouvert**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [A03 · 1.68.0](https://legends-decks.com/archives/31059) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E158 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/579696991618203649) · [E302 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/510828243885228042) · [N08](https://web.archive.org/web/20191020225130/https://twitter.com/wrapter/status/1185967576712712192)

### 930 · Maître des voleurs et Double frappe en 1.64

L’entrée de la 1.64 peut être prise pour un argument sur le sort d’un effet après le départ de sa source. Elle porte sur autre chose. Maître des voleurs permet en continu une attaque supplémentaire aux créatures avec Chapardage. Double frappe donne à une créature une attaque supplémentaire au moyen d’une action. Avant le correctif, retirer Maître des voleurs par Prophétie privait aussi la créature de l’attaque que Double frappe avait donnée. Il s’agit d’une interaction entre deux permissions d’attaquer. L’entrée ne se rapporte ni au moment de When et d’After ni à la règle 603.4.

**Réserve**　[H14 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 931 · La capitulation sous Vivec

Résolue : un joueur sous Vivec qui capitule perd. Dans le code du client, une capitulation termine la partie immédiatement ; aucune protection contre la défaite n’est examinée (CC05, versions 2.5.2 et 2.17.0). Un enregistrement de 2019 concorde avec cela : une défaite sous un Vivec exalté avec 39 de santé (E32). La cause n’y est pas montrée ; d’après les mots de l’auteur et la note de patch de la 2.5 (E36), il s’agissait probablement d’une capitulation automatique. La réponse repose sur le code.

> Nécessaire : rien. Aucun enregistrement d’une capitulation choisie dans le menu sous Vivec n’a été trouvé.

**Résolue**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [E32 · YouTube](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E33 · Client text](TESL_client_strings.txt) · [CC05](TESL_client_code.txt)

### 932 · La protection de Vivec lors de dégâts mortels simultanés

La règle 104.6 n’a pas été observée pour le cas où les deux joueurs ont atteint 0 ou moins et où Vivec est en vigueur pour l’un d’eux. Il faut un enregistrement : Alit affligé ou Aura enflammée, les deux joueurs à portée de dégâts mortels, l’un d’eux a Vivec et une créature avec le statut Exalté.

**Point ouvert**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [PZD08 · D08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

### 933 · Jarl Balgruuf et l’ordre du début du tour

Que Jarl Balgruuf gagne contre Vivec est affirmé par des joueurs qui l’ont testé ou ont perdu ainsi (H80, H81, E31) et par le wiki de référence ; il n’y a pas d’enregistrement (104.4d). On ne sait pas ce qui vient en premier au début du tour : la vérification de Jarl Balgruuf, la pioche dans un deck vide ou les dégâts d’Alit maudit. Un rapport dit que de tels effets se produisent un par un et qu’une victoire au milieu arrête le reste (E12).

> Nécessaire : un enregistrement du début d’un tel tour.

**Point ouvert**　[H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [W02 · Catalogue](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H80 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [H81 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E31 · Steam](https://steamcommunity.com/app/364470/discussions/0/1692669912387551036/)

### 934 · La pioche sans runes : condition distincte ou santé à 0

Deux des trois cas trouvent leur réponse dans le code du client (CC02) ; pour le premier, il existe aussi une source en dehors de lui. Une pioche dans un deck vide sans runes met la santé à 0 même si le joueur s’était soigné bien au-dessus (la description d’une vidéo de 2017 dit la même chose, E44). Sous Vivec, une santé positive devient 0 et une santé négative ne change pas. Le troisième cas est ouvert : Le cœur mécanique sauve-t-il le joueur d’une telle pioche ? D’après le rapport d’un joueur, il s’est bien déclenché quand The Ultimate Heist a amené un joueur sans runes à 0 (E14), mais l’instruction du Cœur lui-même est une donnée de carte qui n’a pas été lue.

> Nécessaire : un enregistrement d’une pioche dans un deck vide sans runes avec Le cœur mécanique en jeu.

**Point ouvert**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H26 · 2.9](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H78 · YouTube](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [H79 · YouTube](https://www.youtube.com/watch?v=fBi3BqqJ3_4) · [H92 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9tbr8q/) · [E02 · YouTube](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [E14 · Steam](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E44 · YouTube](https://www.youtube.com/watch?v=RDUmDUo3Dig) · [E33 · Client text](TESL_client_strings.txt) · [E362 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/242747571326550017) · [CC02](TESL_client_code.txt)

### 935 · La règle de la défaite simultanée a-t-elle changé entre les clients ?

Fusionnée avec B-911 : la question de savoir si la règle a changé entre le client d’avant la 2.0 et le client ultérieur y est le deuxième point ouvert, et le match nul est le troisième.

> Nécessaire : voir B-911.

**Fusionnée avec B-911**　[H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E372 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/290572905836969985) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176)

### 936 · D11 : le Vasard pince-orteils renvoyé dans le client à partir de la 2.0

Tranché pour le client 2.0, octobre 2018, par un enregistrement (E01). Lors d’Insurrection d'Ulfric sur le plateau de ce casse-tête, le Vasard renvoyé en main n’inflige aucun dégât : seul le Vasard restant frappe, et la santé de l’adversaire passe de 12 à 11. Le Guide parjure renvoyé exécute bien son Invoquer : la flèche de sélection part de la main. L’auteur écrit que cela diffère de l’ancien client.

Comparaison avec les observations antérieures. Les enregistrements d’avril et de juin 2018 proviennent du client d’avant la 2.0, où les Vasards infligent leurs dégâts après toutes les invites, et de celui d’avril on déduit que le Vasard renvoyé inflige aussi ses dégâts (A-632). Le rapport d’octobre 2018 selon lequel il manquait 1 à la solution concorde avec E01, bien que son auteur n’ait pas nommé l’étape qui a échoué. La note d’UESP du 13.06.2022 dit qu’une créature renvoyée active tout de même son Invoquer depuis la main, mais son exemple est Guide parjure (H77), et pour le Guide l’enregistrement concorde.

Limites. L’auteur qualifie ce comportement de bug. Le patch 2.3 du 01.11.2018 ne nomme que l’Invoquer ciblé, et on ne sait pas si le Vasard a été corrigé plus tard : aucun enregistrement de 2019 ou postérieur n’a été trouvé. La solution de D11 donne 13 dégâts dans le client d’avant la 2.0 ; pour les versions ultérieures, cela n’est pas confirmé. Ce qui fixe l’ordre dans lequel l’Insurrection exécute les compétences Invoquer n’est pas visible ; ce n’est pas la position dans la rangée.

Sur l’ordre lui-même, il existe des affirmations de joueurs de 2018 et de 2019 : Insurrection d'Ulfric suit un ordre fixe intégré aux créatures, tandis que Conscription les invoque l’une après l’autre (E138). Personne n’a donné l’ordre, et il n’y a pas d’enregistrement.

D’autres affirmations de 2018, issues du client de Dire Wolf, nomment des paires de créatures (E270) et une priorité de chaque carte avec Bœuf-nix en premier, qu’un joueur applique aussi à Conscription (E271). Ce sont des souvenirs, pas un test.

**Observation**　[H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H77 · Ulfric’s Uprising](https://en.uesp.net/w/index.php?title=Legends:Ulfric%27s_Uprising&oldid=2642138) · [E01 · 20.10.2018](https://www.youtube.com/watch?v=vL63fiSBGEw) · [E270 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/446154361660375041) · [E271 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/481256781373505536) · [E138 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/467338099140067329)

### 937 · Ce qui distingue 605.2 et 605.2b

Artisane de l'empire Oriental agit avant l’Invoquer de la créature invoquée (605.2b) mais tient compte de la santé qu’Allié robuste reçoit de son propre Invoquer (605.2). Soit un tel Invoquer avec une cible vient plus tard qu’un simple changement de caractéristiques, soit la correction de la 2.14 n’a changé que ce que regarde la vérification de l’Artisane. Le texte du patch est plus proche de la seconde possibilité. Des rapports antérieurs à la 2.14 montrent que des cartes semblables se comportaient différemment (H87), ce qui plaide pour un ordre fixé carte par carte.

> Nécessaire : un enregistrement où l’ordre entre le bonus propre de la créature et le bonus de l’Artisane est visible.

**Point ouvert**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H69 · S10, recording](https://www.youtube.com/watch?v=k8si48VnEbk) · [H87 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cx3p2b/) · [E162 · 1.60](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E319 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154) · [E403 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/212057308723675136)

### 938 · Ce qui est absent des enregistrements de Solo_mag de 2023

Dix séquences, quatre courts enregistrements et deux diffusions ont été visionnés. Non trouvés sur les images examinées : Chantre d'Akatosh, Vivec, Paladin d'Auridia, Magistère renégat, Artisane de l'empire Oriental, Alit affligé dans une partie, Protection sous deux instances de dégâts, une carte avec Prophétie jouée depuis une rune, une défaite simultanée des deux joueurs, une pioche dans un deck vide, une créature avec Chasse aux trésors, une carte avec Pourfendre. L’infobulle à 10:03 de l’enregistrement du 12.04.2023, notée auparavant comme “Chasse aux trésors”, appartient à l’objet “Carte au trésor” (à l’écran : «Карта сокровищ»), dont le texte mentionne Chasse aux trésors (à l’écran : «Охота за сокровищами») ; voir A-632. Ces enregistrements ne ferment pas les questions B-910, B-922, B-928, B-929, B-936 et B-937. Les diffusions ne contiennent aucune partie. Voir A-629.

Depuis l’édition 0.21, les enregistrements du 12.04.2023 et du 13.11.2023 ont été visionnés jusqu’au bout. Dans le premier, les morts n’ont pas toutes été vérifiées par pas de 0,1 seconde : les sacrifices et une partie des combats ont été vérifiés sur six images chacun. Une main de plus de 100 cartes et une tentative d’ajouter une carte à une main de 100 ne figurent pas dans les enregistrements.

**Note de méthode**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H59 · 17.04.2023](../en/TESL_Solo_2023.html) · [H61 · 31.01.2023](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H65 · 07.11 and 13.11.2023](../en/TESL_Solo_2023.html) · [H70 · 13.11.2023, hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023, whole](../en/TESL_Solo_2023.html)

### 939 · Coup fatal s’applique-t-il aux dégâts d’un Invoquer ?

Oui. Dans un enregistrement publié le 26.11.2018, Dragon du feu sauvage avec Coup fatal inflige 1 dégât avec son Invoquer à sept créatures ennemies. Il leur reste 2 ou 8 de santé, et les sept sont ensuite détruites avec l’effet vert de Coup fatal (H73). L’article de Bethesda sur ce clip attribue le résultat à Coup fatal (H72). La règle est 800.2a.

L’enregistrement a été publié en novembre 2018, et le numéro de version n’est pas visible. Pour le client tardif, deux éléments concordent avec lui. Le glossaire du client dit que Coup fatal détruit une créature blessée “through combat or other abilities”. Dans l’enregistrement du 31.01.2023, Dragon du feu sauvage avec un Coup fatal accordé inflige 1 dégât à quinze créatures, et les quinze meurent, y compris celles à qui il restait de la santé ; la cause de la mort n’y est pas nommée à l’écran.

**Observation**　[H61 · Wildfire Dragon](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H72 · Bethesda](https://bethesda.net/en-US/news/top-highlights-of-the-month-november-2018) · [H73 · YouTube](https://www.youtube.com/watch?v=gU_7-ZQXaWM)

### 940 · Quand Mère de la nuit vérifie le compteur

Tranché pour une mort isolée. Dans un enregistrement publié le 06.01.2019, l’auteur nomme le compte à voix haute : 16. Deux créatures ennemies meurent, puis encore une, et le support ne se déclenche pas. Puis une seule créature meurt, et Mère de la nuit clignote pendant que l’animation de mort est encore en cours ; les dégâts, le soin et la pioche suivent. D’après ce compte, c’est la vingtième mort. La compétence n’attend pas la fin du tour. La règle est 604.1b.

Limites. Le compteur n’est pas montré dans l’image, et peu avant la dernière mort l’auteur nomme un nombre inférieur d’une unité au compte des morts. Pour des morts simultanées, deux lectures subsistent et se ressemblent vues de l’extérieur : la condition est remplie à la vingtième mort et l’effet est montré après le lot, ou le compteur est vérifié après le lot entier. Dans les deux enregistrements avec un lot (H62, H75), l’effet vient après la mort de toutes les créatures du lot.

**Observation**　[H62 · Night Mother](../en/TESL_Solo_2023.html) · [H74 · single death](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75 · Ice Storm](https://www.youtube.com/watch?v=XH-IGIcR1l8)

### 941 · Les pioches des runes dans une série de coups

Une Prophétie interrompt bien une chaîne construite sur After : des enregistrements montrent Pilleuse implacable et Guérisseur d'Aubétoile attendant la réponse de l’adversaire puis poursuivant (E19, E22, aussi E20, E21, E105). Le code du client a une file distincte pour de telles compétences (CC08) ; qu’elle attende une Prophétie n’y est pas visible. Deux choses sont ouvertes : ce qui se passe si la Prophétie retire la Pilleuse ou le Guérisseur lui-même (sur un enregistrement, la Pilleuse a disparu après la fenêtre de Prophétie et n’inflige aucun point, E104), et si une série de coups indépendants attend aussi.

> Nécessaire : un enregistrement où la Prophétie retire la Pilleuse ou le Guérisseur et où le retrait est visible ; un enregistrement de plusieurs coups indépendants avec une Prophétie venant d’une rune au milieu.

**Point ouvert**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H63 · Ring of Namira](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H93 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/6o1cse/) · [H94 · YouTube](https://www.youtube.com/watch?v=wx6vyaL4CNw) · [E03 · 08.05.2017](https://www.youtube.com/watch?v=A6n9WDyEwNw) · [E04 · 02.07.2017](https://www.youtube.com/watch?v=RC5la-HVKSE) · [E05 · 09.04.2018](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E06 · 01.10.2018](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [E07 · 22.08.2019](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [E19 · 16.03.2019](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E20 · 17.03.2018](https://www.youtube.com/watch?v=ppmfWCVc7m0) · [E21 · 09.10.2017](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E22 · 21.12.2018](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E23 · Steam](https://steamcommunity.com/app/364470/discussions/0/1470840994980124364/) · [E105 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s) · [E104 · YouTube](https://www.youtube.com/watch?v=nYHVG_v1tbo&t=776s) · [CC08](TESL_client_code.txt)

### 942 · Quelles Lucereine créent une copie

Avec cinq Lucereine en jeu, deux copies sont apparues, puis l’autre rangée était pleine (H59). Deux Lucereine donnent deux copies (H82, E09). Cela concorde avec une copie de chaque Lucereine tant qu’il y a de la place (605.4), mais une limite de deux n’est pas exclue.

> Nécessaire : le client tardif : au moins trois Lucereine et trois emplacements libres.

**Point ouvert**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H82 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4ymlx6/) · [H83 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4zijt8/) · [H76 · 1.59.2](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E09 · 21.08.2016](https://www.youtube.com/watch?v=hyHNQ2ePSmg) · [E110 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=173s) · [E116 · YouTube](https://www.youtube.com/watch?v=UUu093qxKOE&t=263s) · [E237 · Twitch](https://www.twitch.tv/eolis/clip/ExpensiveStupidHummingbirdSwiftRage)

La structure et la numérotation sont préparées sur le modèle des Magic Comprehensive Rules du 06.11.2026. Les termes de jeu, les conditions de victoire et l’ordre des événements relèvent de TESL. Les règles MTG ne sont pas appliquées pour combler les lacunes. [Formatting model](https://magic.wizards.com/en/rules) · [Atlas](../en/TESL_Puzzles.html) · [Sources](../en/TESL_sources.html)

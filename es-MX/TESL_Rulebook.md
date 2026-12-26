# The Elder Scrolls: Legends · Reglas del juego

Juego original · edición 1.0 · reconstrucción no oficial. Las referencias con la forma 104.4d remiten a reglas. Las designaciones A-105 y B-911 remiten a un análisis y a una pregunta abierta. Los ejemplos y las notas aclaran los límites de las reglas.

Acerca de esta edición. Esta es una traducción del texto maestro en inglés de la edición 1.0; sigue el texto inglés línea por línea. Los números de las reglas, los números de los análisis y de las preguntas y los identificadores de las fuentes son los mismos en todos los idiomas. Los nombres de las cartas, los rasgos y los términos del juego son los nombres oficiales del cliente del juego en este idioma, tomados de sus archivos de localización; cuando el cliente no tiene un nombre en este idioma, se conserva el nombre en inglés. Las palabras When y After, las citas de fuentes en inglés y los textos de los enlaces se dejan en inglés. El registro de fuentes y las páginas complementarias solo están disponibles en inglés. El índice de términos está ordenado alfabéticamente, por lo que su orden difiere del índice inglés.

Después de cada regla, una línea indica hasta qué punto está respaldada. Probado: lo afirma el editor, un desarrollador o el propio texto del cliente, o se ve en una grabación del cliente original, o se lee en el código del cliente y al menos una fuente independiente coincide. Deducido: se desprende de indicios indirectos, solo de la wiki de referencia o de palabras de jugadores, o es una definición editorial. Desconocido: nadie lo ha establecido. El estado se refiere a la afirmación principal; una parte más débil se nombra en la línea. Los identificadores enlazan con las propias fuentes; el registro de fuentes describe cada una de ellas.

Las notas con citas y dudas están en un documento aparte, [Evidence](../en/TESL_Evidence.html). Todo lo que no está resuelto está en una sola lista, [Open questions](../en/TESL_Open_questions.html).

## Contenido

1. Conceptos básicos
2. Cartas y características
3. Tipos de carta
4. Zonas y calles
5. Turno y combate
6. Jugar, habilidades y efectos
7. Acciones de juego y estados
8. Rasgos y mecánicas

## 1. Conceptos básicos

### 100. Alcance

**100.1** El reglamento describe una partida para dos jugadores de The Elder Scrolls: Legends original en la edición tardía de las reglas, incluida la actualización 2.16.

> **Deducido.** Declaración editorial del alcance del reglamento. Ninguna fuente lo afirma.

**100.2** Si un modo establece calles especiales, valores iniciales, composición del mazo u objetivo de la partida, las condiciones indicadas se aplican a ese modo.

> **Deducido.** Principio general editorial sobre los modos de juego. Ninguna fuente lo afirma en esta forma.

**100.2a** La condición de rompecabezas “gana en este turno” limita el tiempo para lograr la victoria. Una partida normal no tiene ese límite.

> **Probado.** Un artículo oficial dice que un rompecabezas puede exigir ganar en un solo turno. La observación sobre una partida normal es editorial.　[E401](https://web.archive.org/web/20201109041235/https://legends.bethesda.net/en/article/5QNbW0yNPyy0ue0wyK4Oe8/introducing-puzzle-sets)

### 101. Aplicación de las reglas

**101.1** Si una instrucción de una carta cambia una regla general, el cambio se aplica dentro de los límites indicados en la carta.

> **Deducido.** Principio general editorial de que el texto de las cartas cambia las reglas generales. Ninguna fuente lo afirma.

**101.1a** El permiso para realizar una acción fuera de su momento normal solo cambia el momento de su realización. Los demás requisitos se mantienen, excepto los que el efecto también cambie.

> **Deducido.** Generalización editorial, ilustrada con la Profecía. Ninguna fuente la enuncia como regla general.

> **Ejemplo.** La Profecía permite jugar inmediatamente y gratis la carta robada por una runa. Las restricciones para elegir un objetivo se mantienen. Véase 703.2.

**101.2** Cuando se comprueba una habilidad, se tienen en cuenta todas las condiciones de su texto, incluidos el jugador, la fuente del evento, la zona y el turno indicado.

> **Deducido.** Principio editorial de lectura del texto de las cartas. Ninguna fuente lo enuncia como regla general.

**101.2a** Si una habilidad especifica una forma concreta de realizar una acción, lograr el mismo resultado de otra forma no cumple por sí mismo la condición.

> **Deducido.** Generalizado a partir de unos pocos casos: la wiki de referencia sobre Experiencia y una distinción oficial entre Jugar e Invocación para las misiones.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Ejemplo.** Si se requiere jugar un objeto, equiparlo mediante la habilidad de una criatura no cuenta. Véase 601.3.

**101.3** Si varios efectos se aplican a un mismo evento, el juego determina su orden. Para las combinaciones conocidas se aplican las aclaraciones de 604 y 605.

> **Probado.** Las notas oficiales del parche hablan del orden de clasificación y de la prioridad de efectos que establece el juego. El código del cliente tiene una comparación para este orden; no se ha visto su uso.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [CC08](TESL_client_code.txt)

### 102. Jugadores y control

**102.1** Cada jugador tiene un rival. El jugador de quien es el turno se considera el jugador activo.

> **Deducido.** Definición editorial de rival y jugador activo. Ninguna fila del registro lo afirma.

**102.2** El controlador de una carta en juego es el jugador en cuyo lado está. Las palabras “you” y “your” en una habilidad en juego se refieren a su controlador.

> **Deducido.** Definición editorial de controlador. El código del cliente solo muestra que el regreso a la mano sigue al controlador actual.　[CC10](TESL_client_code.txt)

**102.2a** Las criaturas aliadas están bajo el control del jugador indicado. Las criaturas enemigas están bajo el control del rival de ese jugador.

> **Deducido.** Definición editorial de criaturas aliadas y enemigas. Ninguna fila del registro lo afirma.

**102.2b** Cuando cambia el control, las comprobaciones posteriores sobre a qué lado pertenece una carta se hacen según el nuevo control. Véase 404 y 502.3.

> **Deducido.** Generalizado a partir de casos aislados: en una grabación, un Vivec robado deja de proteger a su bando anterior, y el código devuelve una carta a su controlador actual.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [CC10](TESL_client_code.txt)

### 103. Preparación de la partida

**103.1** En una partida normal cada jugador empieza con 30 de salud, cinco runas y tres cartas en la mano.

> **Probado.** Las grabaciones muestran 30 de salud y tres cartas iniciales. La parte sobre las cinco runas se basa en la wiki de referencia.　[E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s) · [H66](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**103.1a** El cliente indica a cada jugador quién va primero: “YOU GO FIRST” o “YOU GO SECOND”. En una grabación, el mensaje está en pantalla mientras se sustituye la mano inicial (H66). Las filas del registro disponibles no dicen cómo se elige al primer jugador.

> **Probado.** Ambos mensajes están en el texto del cliente, y las grabaciones los muestran durante la sustitución.　[H66](../en/TESL_Solo_2023.html) · [E33](TESL_client_strings.txt) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s)

**103.2** Antes del primer turno cada jugador puede elegir una vez cualquier número de cartas iniciales para sustituirlas. Se permite conservar toda la mano.

> **Probado.** Las grabaciones y el texto del cliente muestran la sustitución de las cartas elegidas y el botón Conservar mano.　[H66](../en/TESL_Solo_2023.html) · [E134](https://www.youtube.com/watch?v=B3leWhlZDIc&t=7544s) · [E33](TESL_client_strings.txt)

**103.2a** La sustitución de la mano inicial tiene un tiempo limitado: el cliente muestra “Time remaining”. Desde la versión 2.6, este temporizador está desactivado en los desafíos amistosos. Véase 107.2.

> **Probado.** El texto del temporizador está en el archivo del cliente, y el cambio de 2.6 es una nota del parche. No se dan las duraciones de los temporizadores.　[E33](TESL_client_strings.txt) · [E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538)

**103.2b** Desde la versión 2.2.1, una carta apartada en la sustitución no puede volver a robarse en la misma sustitución. Sí puede robarse otra copia de esa carta que estuviera en el mazo.

> **Probado.** Lo afirma la nota del parche 2.2.1. Lo contradice el recuerdo de un jugador: E239.　[E48](https://en.uesp.net/wiki/Legends:Patch/2.2.1) · [E350](https://discord.com/channels/186207370303504384/186207370303504384/226109422676475905) · [E239](https://discord.com/channels/186207370303504384/186207370303504384/525753460885553164) · [E72](https://discord.com/channels/186207370303504384/620315959730765846/632626131484278816)

**103.3** El segundo jugador recibe el Anillo de magia con tres usos. Véase 106.3.

> **Probado.** Un artículo oficial da al segundo jugador un anillo con tres usos, y las grabaciones lo muestran.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [H66](../en/TESL_Solo_2023.html) · [E185](https://www.youtube.com/watch?v=GKZKrZBm92k&t=6669s)

**103.4** Cada jugador hace también el robo normal en su primer turno. Véase 500.

> **Probado.** Los desarrolladores afirman que cada jugador roba una carta en el primer turno.　[B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

### 104. Fin de la partida

**104.1** En una partida para dos jugadores, la victoria de uno de ellos termina la partida. La victoria puede deberse a la derrota del rival o a un efecto que la concede directamente.

> **Probado.** Las grabaciones muestran que la partida termina con una victoria. Las victorias directas proceden de textos de cartas citados por la wiki de referencia.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.1a** Si un jugador da por perdida la partida, esta termina con la victoria del rival, sin importar la salud del jugador que abandona ni la protección de Vivec.

> **Probado.** El código del cliente termina de inmediato una partida dada por perdida y no comprueba la protección contra la derrota; el cliente tiene un texto para una partida dada por perdida (E33). La parte sobre Vivec se basa en el código; una grabación concuerda con ella, pero no muestra la causa (E32).　[CC05](TESL_client_code.txt) · [E33](TESL_client_strings.txt) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5)

**104.1b** Si un jugador se desconecta y no vuelve a conectarse antes de que pasen tres de sus propios turnos, el cliente da por perdida la partida en nombre de ese jugador, y gana el rival. Los desarrolladores lo afirman desde la versión 2.5. Por inferencia a partir de una grabación, la protección de Vivec no lo impide.

> **Probado.** Una nota del parche indica que la partida se da por perdida automáticamente tras tres turnos. La parte sobre Vivec está deducida.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E402](TESL_sources.html#E402) · [E32](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E294](https://discord.com/channels/186207370303504384/186207370303504384/507876571349254144)

> **Nota.** El cliente también puede desconectar a un jugador por inactividad (E41).

**104.2** Un jugador gana la partida por uno de los siguientes motivos, además del abandono según 104.1a y del abandono automático según 104.1b.

> **Deducido.** Introducción editorial a la lista de motivos de victoria.

**104.2a** El rival pierde la partida y el jugador no la pierde al mismo tiempo. Véase 104.3. Si la condición de derrota se cumple para ambos jugadores al mismo tiempo, se aplica 104.6.

> **Probado.** Las grabaciones muestran que un jugador gana cuando solo pierde el rival.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s)

**104.2b** Se lleva a cabo un efecto que ordena que este jugador gane la partida. Esa victoria no exige que antes se cumpla la condición de derrota del rival.

> **Probado.** El código del cliente tiene un efecto que gana la partida; un texto de carta citado por la wiki de referencia dice “you win the game” (H24). En el registro no hay ninguna grabación de una victoria así.　[CC05](TESL_client_code.txt) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H24](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/)

**104.3** Un jugador pierde la partida en los siguientes casos, a menos que se impida el resultado.

> **Deducido.** Introducción editorial a la lista de casos de derrota.

**104.3a** La salud del jugador es cero o inferior a cero.

> **Probado.** Las grabaciones muestran que un jugador pierde con la salud a cero o menos.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis)

**104.3b** Si un jugador debe robar una carta de un mazo vacío y en el momento de ese intento no tiene runas intactas, su salud se reduce a cero y se aplica 104.3a. Un mazo vacío no causa por sí mismo una derrota. Véase 701.

> **Probado.** Las grabaciones muestran que la salud cae a 0 al robar de un mazo vacío sin runas. El código del cliente y la wiki de referencia coinciden.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E526](https://clips.twitch.tv/BoldShinyMarjoramPanicVis) · [CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**104.4** El efecto de Vivec protege a su controlador de perder según 104.3 mientras la habilidad de Vivec esté en vigor y ese jugador controle al menos una criatura con el estado Exaltada. El texto de la carta es más amplio: “you can’t lose the game”. Los límites de la protección respecto a una victoria directa del rival se indican en 104.4d.

> **Probado.** El texto de la carta otorga la protección con una criatura Exaltada, y las grabaciones muestran que la partida continúa bajo ella.　[X11](https://legends-decks.com/archives/29387) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**104.4a** La condición puede cumplirla el propio Vivec u otra criatura. La presencia de una habilidad de Exaltar en una carta sin que obtenga el estado Exaltada no basta. Véase 804.1.

> **Probado.** El texto de la carta exige cualquier criatura Exaltada. Una nota del parche menciona además a Vivec con otra criatura exaltada.　[X11](https://legends-decks.com/archives/29387) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Ejemplo.** En la solución del rompecabezas D08, un jugador con 1 de salud y Vivec en juego primero paga Exaltar en Guardián de Enamor, después juega Alit atribulado y continúa la partida.

**104.4b** La protección conserva la posibilidad de seguir la partida con salud no positiva. El jugador sigue recibiendo daño y su salud puede ser negativa.

> **Probado.** Las grabaciones muestran salud negativa bajo la protección; las notas del parche y un artículo de soporte dicen lo mismo.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [N07](https://web.archive.org/web/20200921181740id_/https://help.bethesda.net/app/answers/detail/a_id/43060/~/why-did-i-lose-a-match-when-my-opponent-had-negative-health-in-the-elder) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [V19](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s)

**104.4c** Si la protección ha terminado y la salud del jugador sigue sin superar cero, se aplica 104.3a. Para ello no hace falta nuevo daño.

> **Probado.** Una grabación muestra la derrota inmediata cuando se roba la criatura protectora con la salud en negativo, sin ningún daño nuevo.　[E525](https://www.youtube.com/watch?v=SRfC-XIvZ74&t=940s) · [E252](https://discord.com/channels/186207370303504384/186207370303504384/548040814551629824) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [H25](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**104.4d** La protección contra la derrota no impide que gane el controlador de Vivec. Tampoco impide una victoria directa del rival según 104.2b. En el caso de Une a las casas, lo informan un jugador que probó la pareja y otro que perdió una partida así. En el caso de Jarl Balgruuf, también hay uno que lo probó y otro que perdió. En el caso de ¡Se está acabando el tiempo!, así lo afirma la wiki de referencia. No hay grabaciones.

> **Deducido.** Se basa en informes de jugadores, la wiki de referencia y una solución escrita de un rompecabezas. No hay grabaciones.　[H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [H80](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [H20](https://en.uesp.net/wiki/Legends:Vivec) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [PZD08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

> **Ejemplo.** A tiene −2 de salud y Vivec está en vigor. A puede ganar con un ataque normal si B pierde. Si B cumple la condición de Une a las casas, gana B. Si en cambio B elimina con Silencio la habilidad del único Vivec, A pierde según 104.3a a falta de otra protección.

**104.4e** Desde la versión 2.15, la activación de El Corazón Mecánico no anula la protección de Vivec. Si la salud vuelve a caer a cero y las condiciones de 104.4 se siguen cumpliendo, el jugador continúa la partida. Antes de 2.15 el jugador podía perder en este caso.

> **Probado.** La nota del parche 2.15 corrige la derrota con un Vivec activo después de El Corazón Mecánico. No hay grabación.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

**104.4f** Desde la versión 2.9, El Corazón Mecánico invocado mientras la salud de su controlador es 0 o inferior bajo la protección de Vivec se activa inmediatamente.

> **Probado.** La nota del parche 2.9 indica la activación inmediata. No hay ninguna grabación de la versión 2.9 o posterior.　[H26](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [E524](https://clips.twitch.tv/EntertainingEnjoyablePoxM4xHeh) · [E309](https://discord.com/channels/186207370303504384/186207370303504384/429697537864368138)

**104.5** Las condiciones de las cartas que conceden directamente la victoria se comprueban en el momento que ellas especifican.

> **Deducido.** Generalización editorial a partir de las cartas que conceden la victoria.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**104.5a** Une a las casas comprueba, cuando se lleva a cabo la acción, si los cinco atributos están representados entre las cartas en juego del jugador que la ha jugado. En tal caso, ese jugador gana. Véase 105 y 403.

> **Deducido.** El texto de la carta solo se conoce por un catálogo de cartas; un jugador y una solución escrita de un rompecabezas coinciden. No hay grabación.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**104.5b** Jarl Balgruuf comprueba al principio del turno de su controlador si las calles de ese jugador están llenas. En tal caso, ese jugador gana. Llenar las calles durante un turno no da por sí mismo la victoria. Véase 402.2.

> **Deducido.** El texto de la carta solo se conoce por un catálogo de cartas; un jugador informa de una derrota así. No hay grabación.　[W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H81](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/)

**104.6** Si un efecto reduce simultáneamente la salud de ambos jugadores a cero o menos, la protección en vigor se aplica a cada jugador por separado. Si solo un jugador cae bajo la condición de derrota, se aplica 104.2a.

> **Deducido.** Generalización editorial. La aplicación de la protección a cada jugador por separado no se ha observado directamente.

**104.6a** Si ambos jugadores caen bajo la condición de derrota, pierde el jugador cuya salud tras el efecto es menor. Con salud igual, gana el jugador cuyo efecto ha provocado esto, si ocurrió en su propio turno.

> **Probado.** Las grabaciones muestran tanto el caso desigual como el igual en el turno del jugador que actúa. Lo contradice el recuerdo de un jugador: E13.　[V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E122](https://www.youtube.com/watch?v=Ij8XlyH-DPs&t=159s) · [E121](https://www.youtube.com/watch?v=0TBHAIveT7U&t=234s) · [X09](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [E278](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E13](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/)

> **Ejemplo.** Cliente 2.10–2.11, turno de A. A con 2 de salud juega Alit atribulado contra B con 2 de salud. Ambos quedan a 0, gana A. Si A tuviera 1 de salud, después de Alit A tiene −1 contra 0, y A pierde.

**104.7** El cliente tiene textos que indican el motivo de una derrota. Distinguen la derrota a manos del rival, quedarse sin cartas, quedarse sin tiempo y dar la partida por perdida.

> **Probado.** Los textos de derrota están en el archivo de localización del cliente. No se ha observado cuándo se muestra cada uno.　[E33](TESL_client_strings.txt)

**104.7a** El cliente también tiene un texto para una partida que termina en empate: “The game ended in a draw.” No se ha observado ninguna partida con este resultado, y no está establecido cuándo usa el cliente este texto. Véanse 104.6 y B-935.

> **Probado.** El texto de empate está en el archivo de localización del cliente. No se ha observado ninguna partida con una pantalla de empate.　[E33](TESL_client_strings.txt)

### 105. Atributos

**105.1** El juego tiene cinco atributos: Fuerza, Inteligencia, Voluntad, Agilidad y Resistencia. Una carta neutral no añade ningún atributo.

> **Probado.** El glosario del cliente nombra los cinco atributos. Que una carta neutral no añade ninguno se desprende de su entrada sobre las cartas neutrales.　[N22](TESL_client_strings.txt) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [W06](https://legends-decks.com/archives/29048) · [E428](https://discord.com/channels/915948762638221362/915948762638221366/1102729898285617202)

**105.2** Si un efecto exige que cada atributo esté presente, se determina el conjunto combinado de atributos de las cartas admisibles. Basta con representar cada atributo una vez.

> **Deducido.** Generalizado a partir de Une a las casas, cuyo texto pide al menos una carta de cada atributo.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**105.2a** Una carta con varios atributos representa cada uno de ellos. Varias cartas de un mismo atributo no suplen un atributo que falta.

> **Deducido.** Se basa en la wiki de referencia, el informe de un jugador y una solución escrita de un rompecabezas.　[W06](https://legends-decks.com/archives/29048) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29)

**105.2b** Para Une a las casas, se cuentan las criaturas, los objetos equipados y los apoyos del jugador correspondiente. Las cartas de la mano, del mazo y de la pila de descartes no se cuentan.

> **Deducido.** Se basa en la wiki de referencia, el informe de un jugador y una solución escrita de un rompecabezas. No hay grabación.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [PZD09](https://www.elderscrollsportal.de/almanach/Legends%3AVereinige_die_H%C3%A4user_%28R%C3%A4tsel%29) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W09](https://tesl-decks.com/en/cards/heavy-battleaxe-hX)

> **Ejemplo.** En el rompecabezas D09 cuatro atributos están representados por criaturas, y Fuerza la aporta Hacha de batalla pesada sobre Espectro de la memoria. Si la única fuente de Fuerza se elimina antes de que se lleve a cabo la acción, no se cumplirá la condición de 104.5a.

### 106. Magia y costo

**106.1** La magia actual determina cuánta magia puede gastar el jugador ahora. La magia máxima determina la restauración normal de la magia actual.

> **Deducido.** El glosario del cliente dice que la magia se gasta en costos y que la magia máxima crece cada turno. El resto es una definición editorial.　[N22](TESL_client_strings.txt) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A)

**106.2** Al principio de su turno, el jugador aumenta la magia máxima normal en 1 hasta 12 y restaura la magia actual hasta el máximo. La magia sobrante del turno anterior no se suma a este valor.

> **Probado.** Una grabación muestra el aumento de 1 y la restauración; un artículo de soporte confirma que el aumento se detiene después del duodécimo turno. La pérdida de la magia sobrante está deducida.　[H66](../en/TESL_Solo_2023.html) · [N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**106.2a** El efecto de una carta puede elevar la magia máxima por encima de 12.

> **Probado.** Un artículo de soporte dice que los efectos de las cartas pueden elevar la cifra por encima del máximo; las grabaciones muestran de 13 a 16.　[N15](https://web.archive.org/web/20200921181416id_/https://help.bethesda.net/app/answers/detail/a_id/36955/~/why-is-my-magicka-pool-not-going-up-past-12%2C-13%2C-or-14-in-the-elder-scrolls%3A) · [E186](https://www.youtube.com/watch?v=GKZKrZBm92k&t=3471s) · [E197](https://discord.com/channels/186207370303504384/186207370303504384/809398874263257108)

**106.3** Un jugador puede, una vez en cada uno de sus propios turnos, gastar un uso del Anillo de magia para obtener 1 de magia adicional durante ese turno. El anillo no ocupa un hueco de apoyo. La magia máxima normal no cambia en este caso: la magia actual puede quedar por encima del máximo.

> **Probado.** Las grabaciones y los textos oficiales muestran los usos, la magia adicional y que no ocupa hueco de apoyo. El límite de una vez por turno no se afirma directamente.　[H66](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [E460](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0)

> **Ejemplo.** En el cuarto turno del segundo jugador, tras un uso del anillo, el cliente muestra la magia como “5/4”. El momento de la activación no aparece en el fotograma; el resultado sí se ve.

**106.4** Para pagar la jugada de una carta se usa el costo en vigor, teniendo en cuenta los cambios. El pago adicional de Exaltar se rige por la regla 804.1.

> **Deducido.** Generalizado a partir de cartas aisladas y de una calle en la que se usa un costo modificado. Ninguna fuente enuncia la regla general.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [E446](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E256](https://discord.com/channels/186207370303504384/186207370303504384/566944494398734356)

> **Nota.** Desde 2.14, las jugadas consecutivas de Soulrest Marshal ya no acumulan sus reducciones de costo (E164).

> **Nota.** El Anillo de magia no se puede destruir mediante la eliminación de apoyos y no activa las cartas relacionadas con apoyos (E460).

### 107. Temporizador de turno y conexión

**107.1** En una partida contra otro jugador, cada turno tiene un tiempo limitado, excepto el primer turno de cada jugador (107.1a) y en un desafío amistoso sin temporizador (107.1b). Cuando el tiempo se está acabando, el cliente avisa al jugador y muestra los segundos restantes. Cuando se ha agotado, el turno termina.

> **Probado.** Los textos de temporizador del cliente y las notas del parche indican que hay un temporizador de turno. Que el turno termina por sí solo al agotarse el tiempo está deducido; los desarrolladores no dan su duración.　[E33](TESL_client_strings.txt) · [E42](https://en.uesp.net/wiki/Legends:Patch/2.11) · [E449](https://web.archive.org/web/20191207080729id_/https://legends.bethesda.net/en/article/3ysg6x1KyQCIeKUe0cg0Gu/game-update-1-67-patch-notes) · [E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E183](https://www.youtube.com/watch?v=GKZKrZBm92k&t=7567s)

**107.1a** El temporizador de turno nunca está activo en el primer turno de ninguno de los jugadores.

> **Deducido.** Los desarrolladores solo lo dicen para el desafío amistoso. Para los demás modos es una conclusión, y las palabras de jugadores la contradicen (E280, E79, E146).　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E280](https://discord.com/channels/186207370303504384/186207370303504384/472468984256790538) · [E79](https://discord.com/channels/186207370303504384/210450466914566144/447355661702135808) · [E146](https://discord.com/channels/186207370303504384/186207622909788161/479750199657627676)

**107.1b** En un desafío amistoso, el temporizador de turno solo se usa si se activó al crear la partida. La opción existe desde la versión 1.72.0.

> **Probado.** Notas del parche de los desarrolladores y el texto de la opción en el cliente; un artículo de soporte confirma que antes no había temporizador.　[E37](https://en.uesp.net/wiki/Legends:Patch/1.72.0) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [N14](https://web.archive.org/web/20200921181606id_/https://help.bethesda.net/app/answers/detail/a_id/35439/~/why-do-the-turn-timers-not-work-when-playing-a-friend-in-the-elder-scrolls%3A) · [E33](TESL_client_strings.txt) · [E412](https://discord.com/channels/186207370303504384/212992054526083072/1182402241341161482)

**107.1c** Desde la versión 2.11, una carta que se ha puesto en juego desde la mano pero no ha llegado al tablero cuando termina el temporizador vuelve a la mano. Desde la versión 2.1, la petición de elegir una criatura para sacrificar desaparece si no se elige ninguna criatura antes de que termine el temporizador.

> **Probado.** Notas del parche de los desarrolladores de 2.11 y 2.1, recogidas por UESP y halladas en las noticias de Steam. No hay grabación.　[E42](https://en.uesp.net/wiki/Legends:Patch/2.11)

**107.2** La sustitución de la mano inicial y la decisión sobre una carta con Profecía robada por una runa destruida tienen sus propios límites de tiempo. Desde la versión 2.6, el temporizador de la sustitución está desactivado en los desafíos amistosos (103.2a). La Profecía del rival no acorta el temporizador de turno del jugador activo.

> **Probado.** Las notas de los desarrolladores y los textos del cliente nombran estos temporizadores y correcciones; no dan duraciones. Las palabras de jugadores contradicen la última frase: E193.　[E39](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E40](https://en.uesp.net/wiki/Legends:Patch/2.3) · [E33](TESL_client_strings.txt) · [E193](https://discord.com/channels/186207370303504384/186207370303504384/649303389917675562)

**107.3** En el cliente anterior a 2.0, un jugador que dejaba agotarse un turno entero tenía menos tiempo en sus turnos siguientes. Esto se basa en una nota del parche y en el informe de un jugador; no hay ninguna fuente para el cliente posterior.

> **Deducido.** Una nota del parche menciona un temporizador aparte para un jugador AFK; que sea más corto procede de palabras de jugadores. No hay grabación.　[E38](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E43](https://steamcommunity.com/app/364470/discussions/0/2425614539590860096/) · [E406](https://discord.com/channels/186207370303504384/186207370303504384/212675180193906688) · [E353](https://discord.com/channels/186207370303504384/186207370303504384/227163048882733088)

**107.4** Si un jugador pierde la conexión, la partida continúa, y el rival ve “Waiting for opponent to reconnect...”. Un jugador que regresa continúa la misma partida. Si el jugador no regresa antes de que pasen tres de sus propios turnos, se aplica 104.1b.

> **Probado.** Nota de los desarrolladores sobre el abandono automático, texto del cliente y una grabación de la pantalla de espera. El regreso a la misma partida se basa en parte en el relato de un jugador.　[E36](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E135](https://www.youtube.com/watch?v=JutwKFZvf7Y&t=3197s) · [E33](TESL_client_strings.txt) · [E227](https://discord.com/channels/186207370303504384/186207370303504384/631573534056906762)

**107.5** Desde la versión 2.13, una carta de la mano del rival que ambos jugadores ya conocen se muestra boca arriba mientras permanezca en esa mano.

> **Probado.** Nota del parche 2.13 de los desarrolladores. No hay grabación.　[E45](https://en.uesp.net/wiki/Legends:Patch/2.13) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

### 108. Arena y Guantelete

**108.1** La Arena y el Guantelete son modos de 100.2. En ellos, un jugador disputa una serie: varias partidas seguidas con un mazo que se conserva de una partida a otra. Dentro de cada partida se aplican estas reglas, salvo cuando el modo disponga otra cosa.

> **Probado.** Los artículos oficiales describen series con un solo mazo. Que estas reglas se aplican dentro de cada partida es una declaración editorial.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder)

**108.2** Un mazo de Arena se construye al principio de la serie. El jugador elige una de tres clases ofrecidas y después, una y otra vez, una de tres cartas ofrecidas, hasta que el mazo tiene 30 cartas. En el Duelo de arena, las tres cartas son de la misma rareza. El mazo se usa hasta el final de la serie. Los límites de tamaño de 201 no se le aplican.

> **Probado.** Los artículos oficiales indican la elección de clase y las selecciones de una entre tres hasta 30 cartas. Que la rareza es la misma y que el mazo se usa en toda la serie se basa principalmente en la wiki.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E390](https://web.archive.org/web/20201109034713/https://legends.bethesda.net/en/article/67ZaA0Ht3G82CGOoMAcsEU/morrowind-comes-to-arena) · [E392](https://web.archive.org/web/20201108013532/https://legends.bethesda.net/en/article/3szThclff23G9s3HWPRXUf/the-alliance-war-comes-to-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena) · [E484](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682864512)

**108.3** En el Duelo de arena, las partidas se juegan contra otros jugadores. La serie termina con la séptima victoria o la tercera derrota.

> **Probado.** Los artículos oficiales nombran la serie de 7 victorias y el final tras tres derrotas; la wiki afirma lo mismo. No hay grabación.　[E394](https://web.archive.org/web/20220523230306/https://legends.bethesda.net/en/article/7BMD71VpVwE28edPVDiEVr/get-ready-to-climb-the-versus-arena-ranked-ladder) · [E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E463](https://web.archive.org/web/20261214224229id_/https://bethesda.net/en-EU/news/the-elder-scrolls-legends-enter-the-chaos-arena) · [E57](https://en.uesp.net/wiki/Legends:Versus_Arena)

**108.4** En la Arena en solitario, las partidas se juegan contra rivales controlados por el cliente: ocho rivales y un jefe final. La serie termina con la tercera derrota o con una victoria contra el jefe. Después de cada victoria, el jugador añade al mazo una de tres cartas ofrecidas.

> **Probado.** Un artículo oficial de la beta indica ocho rivales, un jefe, tres derrotas y la carta añadida; la wiki coincide para la época posterior.　[E462](https://web.archive.org/web/20160803173435id_/https://legends.bethesda.net/articles/enter-the-arena?locale=en) · [E58](https://en.uesp.net/wiki/Legends:Solo_Arena)

**108.5** Un Guantelete es un evento en el que un jugador participa con un mazo construido de antemano y usado durante todo el evento. Un evento puede cambiar el tamaño mínimo del mazo, el número de copias de una carta, el conjunto de cartas permitidas, los valores iniciales y las calles.

> **Probado.** Los anuncios oficiales de eventos indican el mazo propio y cada uno de los tipos de cambios enumerados.　[E382](https://web.archive.org/web/20171228122950/https://legends.bethesda.net/articles/introducing-gauntlet-mode?locale=en) · [E388](https://web.archive.org/web/20200925015050/https://legends.bethesda.net/en/article/53av8yRncmXuhnlsJrLamP/the-micro-gauntlet-begins-november-29) · [E495](https://web.archive.org/web/20200311203145id_/https://legends.bethesda.net/en/article/1V2lvoCObkMhpGypPSp55u/skyrim-gauntlet) · [E488](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861319) · [E497](https://web.archive.org/web/20200921220055id_/https://legends.bethesda.net/en/article/7kdLK3M63nyXOuFglxDMXc/mage-tower-gauntlet) · [E59](https://en.uesp.net/wiki/Legends:Gauntlet)

> **Nota.** La duración de una serie depende del evento: por ejemplo, 9 victorias o 3 derrotas, 7 victorias o 3 derrotas, o 12 partidas (E385, E386, E384).

## 2. Cartas y características

### 200. Nombre de carta e instancia de carta

**200.1** Un nombre designa una carta, pero varias cartas con el mismo nombre pueden tener distintos objetos, modificadores y daño recibido.

> **Deducido.** Declaración editorial; ninguna fuente lo afirma en esta forma. La descripción que hace un jugador de una copia sin objetos solo concuerda con ello.　[Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/)

**200.2** Si un efecto invoca una criatura por su nombre, las mejoras de otra instancia del mismo nombre no pasan a la carta invocada. Para una copia véase 706.2.

> **Deducido.** Conclusión editorial; ninguna de las fuentes enumeradas afirma que una invocación por nombre ignore las mejoras de otra instancia.

### 201. Composición del mazo

**201.1** Un mazo construido normal tiene de 50 a 100 cartas. Se permiten cartas neutrales y cartas de no más de dos atributos, salvo en el caso de 201.2.

> **Probado.** Los artículos oficiales y las notas del parche indican de 50 a 100 cartas y el límite de atributos.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&)

**201.2** Una carta con tres atributos permite usar su combinación. Ese mazo tiene de 75 a 100 cartas.

> **Probado.** Anuncio oficial de Houses of Morrowind: un mazo de tres atributos necesita al menos 75 cartas, el máximo es 100.　[B03](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind)

**201.3** Un mazo puede contener hasta tres copias de una misma carta. Para una carta marcada como Única el límite es una.

> **Probado.** Los artículos oficiales sobre construcción de mazos indican tres copias, y una para las cartas con la marca Única.　[B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [E502](https://web.archive.org/web/20160624052132id_/https://legends.bethesda.net/articles/Introduction-to-Deck-Building?locale=en&) · [E387](https://web.archive.org/web/20200921220057/https://legends.bethesda.net/en/article/3xZdI9tlPb2r09VZSK49tB/double-up-for-the-twin-gauntlet-november-8)

**201.3a** La comprobación de 201.3 se aplica a la construcción del mazo. No prohíbe crear una copia adicional durante una partida.

> **Deducido.** Se desprende de textos de cartas que crean copias, como Therana; ninguna fuente enuncia la regla general.　[BT04](https://tesl-decks.com/en/cards/therana-qt) · [B02](https://bethesda.net/zh-TW/news/introduction-to-deck-building)

### 202. Poder y salud

**202.1** El poder de una criatura determina su daño de combate normal. La salud de una criatura determina cuánto daño más puede soportar.

> **Probado.** El glosario del cliente define así el poder y la salud.　[N22](TESL_client_strings.txt) · [U04](https://en.uesp.net/wiki/Legends:Creatures) · [E34](TESL_client_strings.txt)

**202.1a** En el cliente tardío, el poder, la salud y el costo de una carta se detienen en 999, y la salud de un jugador también se detiene en 999.

> **Probado.** Código del cliente de 2.5.2 y 2.17.0; las capturas de pantalla muestran una carta con costo 999 y criaturas a 999/999. El límite de la salud del jugador se basa solo en el código.　[CC07](TESL_client_code.txt) · [P05](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [E196](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E88](https://discord.com/channels/186207370303504384/395334200053465088/1555332339536756797)

**202.2** El daño reduce la salud actual. Un cambio de la salud máxima y la imposición de daño son eventos distintos. Véase 704.1.

> **Probado.** El código del cliente mantiene el daño separado de los cambios de salud máxima, y el glosario del cliente y la wiki coinciden.　[CC06](TESL_client_code.txt) · [E34](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**202.3** La notación +X/+Y cambia el poder en X y la salud en Y. El primer valor se refiere al poder, el segundo a la salud.

> **Deducido.** Explicación editorial de la notación usada en los textos de cartas y oficiales; ninguna fuente enumerada define el orden.　[E464](https://web.archive.org/web/20161222102713id_/https://legends.bethesda.net/articles/exploring-the-chaos-arena?locale=en) · [BT09](https://tesl-decks.com/en/cards?role=draw.discard)

### 203. Cartas dobles

**203.1** Una carta doble cuenta como una carta en el mazo. Tras un robo normal, sus mitades se convierten en cartas independientes en la mano.

> **Probado.** Una grabación muestra que una carta doble robada se divide en dos cartas. Que cuenta como una sola carta en el mazo está deducido.　[E120](https://www.youtube.com/watch?v=WhqOlILrnzM&t=468s) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**203.1a** Una carta doble en el mazo tiene un costo igual a la suma de los costos de sus dos mitades.

> **Probado.** El glosario del cliente lo dice; un jugador dijo lo mismo en 2019.　[N23](TESL_client_strings.txt) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

**203.2** Si un efecto cambia o descarta la pareja antes de que se divida, el resultado del efecto puede aplicarse a toda la pareja. Tras la división, elegir una mitad no elige por sí mismo la otra.

> **Deducido.** Se desprende de palabras de jugadores y de una corrección oficial sobre el descarte de una mitad; ninguna fuente enuncia la regla general.　[Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [E231](https://discord.com/channels/186207370303504384/186207370303504384/1049908145302032424) · [E246](https://discord.com/channels/186207370303504384/186207370303504384/602124428729516034) · [E245](https://discord.com/channels/186207370303504384/186207370303504384/541059515894988821)

> **Ejemplo.** Con nueve cartas en la mano, robar una carta doble puede dejar once cartas en la mano. Véase 700.3.

## 3. Tipos de carta

### 300. Disposiciones generales

**300.1** Los principales tipos de carta son Criatura, Acción, Objeto y Apoyo. El tipo de una carta determina la forma en que se usa normalmente.

> **Probado.** El glosario del cliente enumera estos cuatro tipos.　[N22](TESL_client_strings.txt) · [U03](https://en.uesp.net/wiki/Legends:Card_Types) · [E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes)

**300.2** El tipo de una carta y sus atributos se comprueban por separado. La palabra “card” abarca todos los tipos aplicables, a menos que la condición se restrinja.

> **Deducido.** Convención editorial de lectura; ninguna fuente la afirma.

### 301. Criaturas · Criatura

**301.1** Una criatura en juego ocupa un hueco en el lado de su controlador en una calle. Véase 402.

> **Probado.** Las notas oficiales del parche sobre calles llenas y la wiki muestran que las criaturas ocupan huecos en las calles.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E60](https://en.uesp.net/wiki/Legends:Lanes) · [U05](https://en.uesp.net/wiki/Legends:Lanes)

**301.2** Cuando se juega una criatura, se invoca. Si la criatura tiene una habilidad de Invocación, se lleva a cabo según las reglas 601 y 605.

> **Probado.** Las notas oficiales del parche hablan de habilidades de Invocación y distinguen entre jugar e invocar. Ningún texto único lo define.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**301.3** Una criatura puede atacar con arreglo a 503. Puede convertirse en portadora de un objeto según 303.

> **Probado.** Los textos de rechazo del cliente se refieren a ataques de criaturas, y las notas oficiales hablan de objetos sobre criaturas.　[E35](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**301.4** Algunos textos de cartas nombran un grupo de tipos de criatura. Animal abarca Bestia, Pez, Mamut, Cangrejo del barro, Netch, Reptil, Skeever, Araña y Lobo. No muerto abarca Momia, Esqueleto, Espíritu y Vampiro.

> **Probado.** El glosario del cliente da ambas listas palabra por palabra; una nota del parche coincide en parte de Animal.　[E34](TESL_client_strings.txt) · [E443](https://web.archive.org/web/20170709135510id_/https://legends.bethesda.net/articles/game-update-164-patch-notes?locale=en)

> **Nota.** Una criatura puede tener más de un tipo de criatura (E514).

### 302. Acciones · Acción

**302.1** Cuando se juega una acción, se llevan a cabo sus instrucciones. La invocación, la imposición de daño, el robo y los demás eventos indicados en ellas se comprueban por separado.

> **Probado.** Las grabaciones muestran acciones jugadas que llevan a cabo sus instrucciones. La comprobación por separado de cada evento está deducida.　[H63](../en/TESL_Solo_2023.html) · [E08](https://www.youtube.com/watch?v=2SIWvQpLsJA)

**302.2** Jugar una acción y llevar a cabo su efecto pueden activar habilidades distintas. Véase 602–604.

> **Probado.** Las notas oficiales separan jugar una carta de los eventos que produce su efecto y les asignan activaciones distintas.　[A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364)

### 303. Objetos · Objeto

**303.1** Cuando se juega un objeto normalmente, el jugador elige una criatura admisible y la equipa con ese objeto.

> **Probado.** El glosario del cliente dice que una criatura se equipa con un objeto cuando se juega el objeto. Que el jugador elige la criatura es común a todas las fuentes, pero allí no se afirma.　[N22](TESL_client_strings.txt) · [E399](https://web.archive.org/web/20191207081941/https://bethesda.net/community/topic/86946/game-update-66-1-release-notes) · [U16](https://en.uesp.net/wiki/Legends:Expertise) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8)

**303.2** El portador obtiene los cambios de características, rasgos y habilidades indicados. El objeto no ocupa un hueco aparte en la calle.

> **Probado.** El glosario del cliente dice que el portador obtiene las bonificaciones de características y los Rasgos. Que obtiene también otras habilidades, y que un objeto no ocupa hueco de calle, está deducido.　[N22](TESL_client_strings.txt) · [E514](https://web.archive.org/web/20201109032933id_/https://bethesda.net/community/topic/137621/game-update-68-patch-notes) · [E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [CC12](TESL_client_code.txt)

**303.2a** Si el texto de un objeto dice que el portador inflige el daño, la fuente de ese daño es la criatura. Véase 603.2.

> **Deducido.** Las notas oficiales sobre el estado del portador y una corrección del daño de un objeto apuntan en este sentido, pero no enuncian la regla.　[E54](https://en.uesp.net/wiki/Legends:Patch/2.8) · [Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

**303.3** Para jugar un objeto en una calle vacía con Movilizar véase 805.2.

> **Deducido.** Referencia cruzada editorial; el glosario del cliente solo nombra Movilizar entre los rasgos de los objetos.　[E34](TESL_client_strings.txt) · [PZS17](https://www.elderscrollsportal.de/almanach/Legends%3AMobilisieren_f%C3%BCr_den_Krieg)

### 304. Apoyos · Apoyo

**304.1** Un apoyo jugado ocupa uno de los cuatro huecos de apoyo de su controlador. No usa un hueco en ninguna de las calles.

> **Probado.** La nota oficial del parche de la compilación 60 reduce los huecos de apoyo de seis a cuatro.　[E459](https://web.archive.org/web/20260811134720id_/https://bethesda.net/en-US/news/the-elder-scrolls-legends-patch-notes-build-60-0) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**304.1a** Si los cuatro huecos de apoyo están ocupados, cuando se juega un nuevo apoyo el jugador elige uno de sus propios apoyos para sacrificarlo. El nuevo apoyo ocupa el hueco liberado.

> **Probado.** Una grabación del cliente original muestra la elección de un apoyo que sacrificar y el nuevo ocupando su hueco.　[H63](../en/TESL_Solo_2023.html) · [E89](https://discord.com/channels/186207370303504384/542218194434129930/544044199016661012)

> **Nota.** La ventana para elegir el apoyo que sacrificar tiene un botón Cancelar (H63).

**304.2** Las habilidades con Activación se usan cuando el jugador lo decide. Una habilidad normal de este tipo puede usarse una vez en cada uno de los turnos propios del jugador si se dispone de los usos necesarios.

> **Probado.** Los textos del cliente dicen que la Activación se usa una vez por turno. Las partes sobre los turnos propios y los usos están deducidas.　[E34](TESL_client_strings.txt) · [E35](TESL_client_strings.txt)

**304.3** La habilidad de un apoyo con una condición de activación se aplica cuando se cumple esa condición, sin elegir Activación.

> **Deducido.** Generalizado a partir de una grabación, en la que el Anillo de Namira actúa según su condición sin Activación.　[H63](../en/TESL_Solo_2023.html)

## 4. Zonas y calles

### 400. Zonas

**400.1** El mazo, la mano, el tablero y la pila de descartes son distintos. La posición de una carta determina qué efectos pueden referirse a ella.

> **Deducido.** Definición editorial de las zonas, respaldada solo por la wiki de referencia. Ninguna fuente la enuncia como regla.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U03](https://en.uesp.net/wiki/Legends:Card_Types)

**400.2** Si una habilidad nombra expresamente una zona, una carta en otra zona no satisface esa especificación.

> **Deducido.** Consecuencia editorial de las definiciones de las zonas. Ninguna fuente la afirma.

### 401. Mazo, mano y pila de descartes

**401.1** Un robo normal mueve la carta superior del mazo a la mano. Los casos especiales se indican en 203, 700 y 701.

> **Deducido.** Los robos se ven en una grabación y se nombran en textos oficiales. Ninguna de las fuentes citadas aquí afirma que la carta robada sea la de arriba.　[H65](../en/TESL_Solo_2023.html) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**401.2** Normalmente un jugador juega cartas desde la mano. Si un efecto pone una carta en la mano de otra forma, la condición “draw a card” se comprueba según la operación especificada.

> **Deducido.** Jugar desde la mano se afirma oficialmente. La parte sobre comparar “draw a card” con la operación se generaliza a partir de textos de cartas.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E508](https://web.archive.org/web/20170204034628id_/https://bethesda.net/community/topic/22977/game-update-1-61-patch-notes) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

**401.3** La pila de descartes contiene las cartas puestas allí por destrucción, por descartar de la mano y por otros movimientos especificados. Para Desterrar y Consumir véase 705.

> **Deducido.** Los movimientos por destrucción y por descarte se apoyan en la wiki de referencia. Solo el caso de la mano llena se ha leído en el código del cliente junto con el informe de un jugador.　[U19](https://en.uesp.net/wiki/Legends:Steal) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [CC11](TESL_client_code.txt) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

### 402. El tablero y las calles

**402.1** En una partida normal la calle izquierda es la Calle de campo y la calle derecha es la Calle sombría. Cada jugador tiene su propio lado de cada calle.

> **Probado.** Textos oficiales y una grabación: la Calle sombría es la derecha y la otra calle normal es la Calle de campo.　[E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E35](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**402.1a** La Calle de campo no tiene reglas especiales. Las calles especiales se usan en los modos de 100.2; el cliente describe cada una de ellas en el texto emergente de la calle.

> **Probado.** El texto del cliente dice que la Calle de campo no tiene reglas especiales y da los textos de las calles especiales.　[E35](TESL_client_strings.txt) · [E386](https://web.archive.org/web/20201109004830/https://legends.bethesda.net/en/article/jXHbnuKNjiyYMcOyC0Usc/a-new-gauntlet-mode-fields-of-battle)

**402.2** Un lado de una calle admite cuatro criaturas. Para un jugador una calle está llena si los cuatro huecos de su lado están ocupados.

> **Probado.** Artículo oficial: hasta cuatro criaturas por calle. Las grabaciones muestran una calle llena con la nueva criatura en el cuarto hueco.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.2a** Cuando se exige llenar las dos calles normales, se comprueban los cuatro huecos de cada una. Las criaturas del rival no se cuentan.

> **Deducido.** Se desprende del límite de cuatro huecos. El caso de las dos calles solo lo respalda la wiki de referencia.　[E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd)

**402.3** Al jugar una criatura en una calle llena, el jugador puede sacrificar una de sus criaturas de esa calle para liberar un hueco.

> **Probado.** Grabaciones del cliente original muestran la ventana de sacrificio cuando se juega una carta en una calle llena.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.3a** En una invocación por un efecto, el derecho a sacrificar una criatura según 402.3 no se concede automáticamente. Véase 605.4.

> **Deducido.** Ninguna fuente lo enuncia para las invocaciones por efecto en general. Se ha extraído de correcciones de cartas concretas.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [A03](https://legends-decks.com/archives/31059) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

**402.3b** La elección del sacrificio según 402.3 puede cancelarse antes de la confirmación: la carta vuelve a la mano y no se gasta magia. Tras el sacrificio, la nueva criatura ocupa el último hueco de la calle y las demás se desplazan.

> **Probado.** Las grabaciones muestran que Cancelar devuelve la carta sin gastar magia, y la nueva criatura en el último hueco.　[H64](../en/TESL_Solo_2023.html) · [H65](../en/TESL_Solo_2023.html)

**402.4** Al entrar en la Calle sombría, una criatura sin Guardia obtiene normalmente Cobertura hasta el principio del siguiente turno de su controlador. Para elegir el objetivo de un ataque véase 503.3.

> **Probado.** Texto de calle del cliente, artículos oficiales, una grabación y el código del cliente. Un artículo de la beta excluye además Carga (E503).　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E503](https://web.archive.org/web/20160604174928id_/https://legends.bethesda.net/articles/duck-and-cover-lane-strategies?locale=en&)

> **Nota.** Una criatura sin Cobertura de la que alguien se apropia desde la Calle sombría no obtiene Cobertura (E454).

**402.4a** Un Transformar en el sitio no cuenta como una nueva entrada en la Calle sombría a efectos de obtener Cobertura.

> **Probado.** Los desarrolladores afirman en el parche 2.3 que las criaturas transformadas en la Calle sombría ya no vuelven a obtener Cobertura.　[E470](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2407631646372555052) · [E127](https://www.youtube.com/watch?v=JmSmgePYhis&t=432s) · [E285](https://discord.com/channels/186207370303504384/186207370303504384/491780994521890816) · [E410](https://discord.com/channels/186207370303504384/186207370303504384/210470196048166912)

**402.4b** Cuando Pico de oro de la Liga de los gremios se mueve a la Calle sombría al final del turno, la Cobertura que obtiene se retira al principio del turno del nuevo controlador.

> **Deducido.** La nota del parche solo dice que Pico de oro de la Liga de los gremios obtiene Cobertura. Cuándo termina se deriva de la regla general de Cobertura.　[Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**402.5** Cuando una criatura se mueve, se saca de la calle que ocupa y se coloca en la otra calle. Si no puede colocarse allí porque ese lado de la calle está lleno, permanece donde está, y esto no cuenta como moverse.

> **Probado.** El glosario del cliente enuncia la primera frase. La segunda es una generalización de la nota de los desarrolladores del parche 1.69 sobre una sola carta; un jugador dice lo mismo de Depredador alfa.　[N19](TESL_client_strings.txt) · [E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E223](https://discord.com/channels/186207370303504384/186207370303504384/1113366415441940541)

**402.5a** Una criatura que una apropiación pone en la otra calle de quien se la apropia según 404.3 cuenta como que se ha movido.

> **Probado.** Lo dice la nota de los desarrolladores del parche 1.68. Una línea posterior sobre Euraxia Tharn no dice si su apropiación cuenta como un movimiento (A-208).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

### 403. Cartas en juego

**403.1** Para comprobar las cartas en juego de un jugador, se cuentan sus criaturas en juego, los objetos que llevan y sus apoyos, a menos que el efecto exija un conjunto más restringido.

> **Deducido.** Generalizado a partir de la wiki de referencia y del relato de un jugador sobre Une a las casas.　[W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/)

**403.2** Un objeto sobre una criatura puede aportar un atributo para 105.2b, aunque no cuenta como una criatura más para 402.2.

> **Deducido.** Se apoya en el relato de un jugador según el cual un objeto equipado aportó el quinto atributo.　[W10](https://www.reddit.com/r/elderscrollslegends/comments/gc3zba/) · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh)

### 404. Cambio de control y apropiación

**404.1** Cuando alguien se apropia de una criatura en juego, su controlador cambia. Si hay un hueco libre, permanece en la misma calle.

> **Probado.** El glosario del cliente dice que una carta de la que alguien se apropia se mueve a tu lado de la misma calle; un artículo de soporte coincide. Para una calle llena véase 404.3.　[N19](TESL_client_strings.txt) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [U19](https://en.uesp.net/wiki/Legends:Steal) · [E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

**404.1a** Una criatura apropiada que se devuelve a la mano va a la mano de su controlador actual. Una criatura apropiada que es destruida va a la pila de descartes de ese jugador.

> **Probado.** El código del cliente devuelve la carta a su propietario actual; un artículo y los jugadores dicen lo mismo. El glosario del cliente dice que una carta apropiada va a tu pila de descartes cuando es destruida.　[CC10](TESL_client_code.txt) · [N19](TESL_client_strings.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/) · [E63](https://discord.com/channels/186207370303504384/233312983734943744/571774004222885889) · [E559](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2415540140456756825)

**404.2** Apropiarse de una carta del mazo la mueve a la mano de quien se la apropia. Jugar esa carta es un evento aparte.

> **Probado.** El glosario del cliente dice que una carta apropiada del mazo va a la mano. La segunda frase es editorial.　[N19](TESL_client_strings.txt) · [U19](https://en.uesp.net/wiki/Legends:Steal)

**404.3** Si tu lado de esa calle está lleno, la criatura apropiada se mueve a tu otra calle. Si esa calle también está llena, la apropiación no hace nada y la criatura permanece con su controlador. El procedimiento de 402.3 para una calle llena en una jugada normal no se aplica a la apropiación.

> **Probado.** La nota de los desarrolladores del parche 1.68 lo dice para una sola calle llena; el caso de las dos calles llenas se apoya en el código del cliente y en jugadores (E523). En el código la otra calle se define carta por carta. Antes de 1.68 la criatura se quedaba (N01, E364).　[E450](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [CC01](TESL_client_code.txt) · [E523](https://discord.com/channels/186207370303504384/186207370303504384/655767166901026816) · [Y39](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [N01](https://web.archive.org/web/20200921181521id_/https://help.bethesda.net/app/answers/detail/a_id/35437/~/why-did-a-creature-i-stole-in-the-elder-scrolls%3A-legends-bounce-back-to-my) · [E364](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

> **Nota.** Los desarrolladores escriben que desde el parche 1.68 una criatura apropiada hacia una calle llena se mueve a tu otra calle (E450); en 2.2.1 corrigieron la apropiación desde calles llenas para Miraak, Dragonborn, Arresto, Voluntad de Mecinar y Traición de Chodala (X01).

## 5. Turno y combate

### 500. Principio del turno

**500.1** Al principio del turno se aplican la restauración de la magia según 106.2, el robo normal según 401.1 y las habilidades de principio del turno aplicables.

> **Probado.** Las notas oficiales del parche nombran el robo del turno y los efectos de principio del turno. La parte sobre la restauración de la magia se infiere aquí.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [H65](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**500.2** Maestro espadero mejora un objeto antes del robo normal. El robo normal precede a las habilidades de principio del turno que añaden cartas a la mano.

> **Probado.** Lo enuncian las notas del parche 2.7 y 2.2.1. Lo contradice para el cliente 2.0 anterior a 2.2.1 el informe de un jugador: E26.　[B11](https://legends-decks.com/archives/30659) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E26](https://steamcommunity.com/app/364470/discussions/0/1734340257884329220/)

**500.3** La Regeneración surte efecto al principio del turno del controlador de la criatura. Véase 704.3.

> **Probado.** Lo dice el glosario del cliente.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

> **Nota.** La lista de 500.1 no fija un orden completo para todas las parejas de eventos. Por ejemplo, esta regla no establece el orden relativo de Regeneración y Maestro espadero.

### 501. Acciones del jugador activo

**501.1** En su turno un jugador puede, en el orden que elija, jugar cartas, atacar, usar las habilidades de Activación disponibles y usar el Anillo de magia.

> **Deducido.** Ningún texto oficial de los citados aquí enuncia el orden libre de las acciones. Se apoya en la wiki de referencia y en la observación general.　[U02](https://en.uesp.net/wiki/Legends:Getting_Started) · [E35](TESL_client_strings.txt) · [B01](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

**501.1a** Un jugador puede jugar una carta entre dos ataques. No se requiere declarar aparte a todos los atacantes.

> **Deducido.** Ninguna de las fuentes citadas aquí enuncia o muestra como regla una carta jugada entre dos ataques.　[U04](https://en.uesp.net/wiki/Legends:Creatures)

**501.2** Una oportunidad concedida durante el turno del rival solo se extiende a la acción prevista. Véase 703.

> **Deducido.** Resumen editorial de la oportunidad de Profecía. Ninguna fuente enuncia el límite en general.　[U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**501.3** Un jugador puede finalizar su turno aunque todavía tenga ataques, cartas o magia disponibles.

> **Deducido.** Ninguna de las fuentes citadas aquí lo enuncia directamente. Es una formulación editorial del juego habitual.

### 502. Final del turno y Experiencia

**502.1** Al final del turno, Experiencia comprueba si el jugador ha jugado durante ese turno al menos una carta de tipo Acción, Objeto o Apoyo.

> **Probado.** Diario oficial de los desarrolladores: Experiencia funciona al final de tu turno si has jugado una acción, un objeto o un apoyo.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2** Cada habilidad de Experiencia aplicable se resuelve una vez en ese final del turno, sin importar el número de jugadas que cumplan la condición.

> **Deducido.** El texto oficial no dice cuántas veces. Que se resuelva una vez se lee en la forma de la condición.　[B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U16](https://en.uesp.net/wiki/Legends:Expertise)

**502.2a** Equipar sin jugar un objeto no cumple la condición. Con Movilizar, se cuenta la jugada del objeto.

> **Deducido.** Lo de equipar mediante un efecto se apoya en la wiki de referencia. La parte sobre Movilizar no tiene fuente directa.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [B04](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower)

**502.3** Si la Experiencia de Pico de oro de la Liga de los gremios y la de Caballero de la Liga de los gremios o Sanguinaria de la Liga de gremio son aplicables al mismo tiempo, primero ocurre el intercambio de Pico de oro de la Liga de los gremios. Después se tiene en cuenta el control cambiado.

> **Probado.** El parche oficial 2.12 sitúa a Pico de oro de la Liga de los gremios antes que Caballero de la Liga de los gremios y Sanguinaria de la Liga de gremio.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y30](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 503. Ataque y elección de objetivo

**503.1** Una criatura con poder positivo puede atacar normalmente una vez en cada uno de los turnos de su controlador, a partir del primer turno de ese controlador posterior a la invocación.

> **Probado.** Los mensajes de rechazo del cliente cubren la falta de poder, una criatura recién jugada y un ataque ya usado.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E516](https://web.archive.org/web/20181119032538id_/https://legends.bethesda.net/en/article/tk87e42hmScco4s0aEucw/the-elder-scrolls-legends-2-3-patch-notes)

**503.1a** Carga levanta la restricción de atacar en el turno de la invocación. Las restricciones sobre el objetivo y sobre el número de ataques se mantienen.

> **Probado.** Una grabación muestra una criatura con Carga atacando en el turno en que se juega. La parte sobre los demás límites es inferida.　[E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.1b** El Encadenamiento prohíbe atacar mientras dura el Encadenamiento. Véase 704.4.

> **Probado.** Mensaje del cliente: las criaturas encadenadas no pueden atacar.　[E35](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle)

**503.2** Un objetivo legal de un ataque normal es el rival o una criatura enemiga disponible en la calle del atacante.

> **Probado.** Mensajes de rechazo del cliente y un artículo oficial: no hay ataques a través de la barrera de calle.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.3** Una criatura con Cobertura no puede elegirse como objetivo de un ataque. La Cobertura no protege por sí misma contra ser elegida por una acción o una habilidad.

> **Probado.** Mensaje del cliente y artículos oficiales: Cobertura detiene los ataques, pero no los hechizos ni las habilidades.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en)

**503.3a** Una criatura con Guardia no puede obtener Cobertura.

> **Probado.** Lo dice el glosario del cliente, y en el código del cliente no se añade Cobertura a una criatura con Guardia. El parche 1.70.1 corrigió una carta que daba Cobertura a una Guardia.　[N23](TESL_client_strings.txt) · [E62](https://en.uesp.net/wiki/Legends:Patch/1.70.1) · [CC04](TESL_client_code.txt) · [E373](https://discord.com/channels/186207370303504384/186207370303504384/321207316084948992)

> **Nota.** Un artículo sobre mazos en el sitio del juego y un jugador dicen que dar Guardia a una criatura con Cobertura hace que pueda ser atacada (E465, E373). No se ha encontrado ninguna grabación de esto.

**503.3b** Cuando una criatura con Cobertura ataca, pierde Cobertura.

> **Probado.** Lo dice el glosario del cliente. En una grabación ataca una criatura con una marca que parece Cobertura, y la marca desaparece tras el ataque.　[N23](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s)

**503.4** Si hay una Guardia enemiga disponible en la calle del atacante, el objetivo del ataque debe ser una de esas Guardias.

> **Probado.** El mensaje del cliente “Guards must be attacked” y una guía de la beta que liga Guardia a la calle.　[E35](TESL_client_strings.txt) · [E461](https://web.archive.org/web/20160531115521id_/https://legends.bethesda.net/articles/starters-guide-to-combat?locale=en) · [E465](https://web.archive.org/web/20161213000319id_/https://legends.bethesda.net/articles/wisdom-of-ancients-halls-of-the-dwemer?locale=en) · [E95](https://www.youtube.com/watch?v=4Us9MLKkdxI&t=249s)

> **Ejemplo.** Una Guardia en la Calle de campo no impide que una criatura de la Calle sombría ataque al rival.

> **Nota.** Desde el parche 71 Serpentine Stalker no puede sortear las Guardias para atacar en la otra calle (E515).

**503.5** El cliente rechaza un ataque no permitido y dice el motivo. Sus mensajes cubren 503.1–503.4 y los casos siguientes.

> **Probado.** Los mensajes de rechazo están en el archivo de localización del cliente.　[E35](TESL_client_strings.txt)

**503.5a** Una criatura no puede atacar a una criatura enemiga de la otra calle: “You can’t attack across a lane barrier.” Véase 503.2.

> **Probado.** Mensaje del cliente citado palabra por palabra, coincidente con un artículo oficial.　[E35](TESL_client_strings.txt) · [E504](https://web.archive.org/web/20191207080751id_/https://legends.bethesda.net/en/article/6EBZLWgSQ0mku60MAyWwye/the-ins-and-outs-of-lanes)

**503.5b** Una criatura que ya ha usado su ataque del turno no puede volver a atacar: “This creature can’t attack again.” Véase 503.1. Un efecto puede conceder un ataque adicional.

> **Probado.** Mensaje del cliente. Que un efecto pueda conceder un ataque adicional se infiere de una entrada oficial sobre Maestro de los ladrones y Golpe relámpago.　[E35](TESL_client_strings.txt) · [H14](https://en.uesp.net/wiki/Legends:Patch/1.64)

**503.5c** Algunas criaturas no pueden atacar al rival, y algunas no pueden ser atacadas: “This creature can’t attack your opponent.”, “This creature can’t be attacked.”

> **Probado.** Los mensajes del cliente dan ambas restricciones. No se ha examinado qué cartas las causan.　[E35](TESL_client_strings.txt)

**503.5d** Desde la versión 2.6, una criatura o un jugador inmune al daño no puede ser atacado: “That is immune to damage.” Véase A-415.

> **Probado.** Nota del parche 2.6 y el mensaje del cliente.　[E55](https://en.uesp.net/wiki/Legends:Patch/2.6) · [E35](TESL_client_strings.txt)

### 504. Daño de combate y Combate

**504.1** Cuando se ataca a un jugador, la criatura atacante le inflige un daño igual a su poder.

> **Probado.** El glosario del cliente define el poder como el daño infligido en combate; las grabaciones muestran que la salud del jugador baja con los ataques.　[N22](TESL_client_strings.txt) · [E521](https://www.youtube.com/watch?v=dfd9QVjn4Wg&t=516s) · [U04](https://en.uesp.net/wiki/Legends:Creatures)

**504.2** Cuando se ataca a una criatura, los participantes en el combate se infligen simultáneamente daño igual a su poder. El daño de cada fuente se procesa teniendo en cuenta sus habilidades y la protección del receptor.

> **Deducido.** El daño de respuesta se apoya en la wiki de referencia y en el relato de un jugador. Ninguna fuente enuncia la simultaneidad.　[U04](https://en.uesp.net/wiki/Legends:Creatures) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E202](https://discord.com/channels/186207370303504384/186207370303504384/858874721898856469)

**504.3** Si un efecto prescribe un Combate, las criaturas especificadas intercambian daño de combate. Ese combate no consume por sí mismo el ataque normal ni concede un ataque adicional.

> **Probado.** Una grabación muestra un Combate en el que ambas criaturas infligen daño. La parte sobre no usar el ataque normal es inferida.　[E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [E425](https://discord.com/channels/915948762638221362/915948762638221366/1191381321260470354) · [J08](https://tesl-decks.com/en/cards/squish-the-wimpy-pe)

**504.3a** Una habilidad con una condición de ataque requiere un ataque. Para una habilidad con una condición de infligir daño, también se cuenta el daño de un Combate que cumpla la condición.

> **Deducido.** En el código del cliente Asesinar y las condiciones similares dependen del daño y no de un ataque. Ninguna fuente habla directamente de las condiciones de Combate.　[CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

**504.4** Un daño de combate mortal puede destruir una criatura antes de la siguiente mejora. La obtención de salud por el jugador y la supervivencia de la criatura se comprueban por separado.

> **Probado.** Parche 2.2.1: Dragón inmortal recibe el daño de combate mortal antes de la mejora. La parte sobre las comprobaciones separadas es editorial.　[B11](https://legends-decks.com/archives/30659) · [Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Ejemplo.** Ante un golpe de respuesta mortal, el +5/+5 posterior no salva a Dragón inmortal. En la calle de Monasterio, el +1/+1 posterior tampoco salva a una criatura con Absorción.

## 6. Jugar, habilidades y efectos

### 600. Jugada · Jugar

**600.1** Un jugador que juega una carta debe tener permiso para jugarla, hacer las elecciones legales necesarias y pagar el costo en vigor, a menos que la jugada sea gratuita.

> **Deducido.** Formulación general extraída de una nota oficial sobre una carta y de la memoria de jugadores. Ninguna fuente enuncia la regla completa.　[E520](https://web.archive.org/web/20190804205338id_/https://legends.bethesda.net/en/article/1wn8v5BiABbER7ObqOLy7v/the-elder-scrolls-legends-2-12-patch-notes) · [E297](https://discord.com/channels/186207370303504384/186207370303504384/505742493015605259)

> **Nota.** Desde 2.12 Winter’s Grasp y Winter’s Touch no pueden jugarse si todas las criaturas enemigas ya están encadenadas (E520).

**600.2** El permiso para jugar una carta gratis la exime del costo normal. La jugada en sí sigue siendo un evento de jugada.

> **Probado.** La editora cuenta como jugadas las jugadas desde la zona de Profecía, y las notas del parche tratan una jugada con costo 0 como una jugada. La exención del costo es el significado de una jugada gratuita.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**600.3** El resultado de la jugada lo determina el tipo de carta según 301–304. Los eventos adicionales causados por la carta se cuentan por separado.

> **Deducido.** Remisión editorial que fija los términos. Ninguna fuente lo enuncia.

**600.4** Una carta invocada desde el mazo, desde la pila de descartes o desde fuera de la partida no cuenta como jugada para las habilidades que se refieren a jugar una carta. Esas habilidades cuentan una jugada desde la mano y la jugada inmediata de una carta robada por una runa según 703.1. Véase 601.1. Para volver a jugar mediante Traicionar véase 803.1a.

> **Probado.** La nota del parche 71 de la editora dice que solo las cartas jugadas desde la mano o desde la zona de Profecía cuentan como jugadas.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

### 601. Invocar y equipar

**601.1** Invocar una criatura la pone en juego. La jugada normal de una criatura incluye una invocación. Una invocación mediante un efecto que no especifica que se juegue la carta no crea un evento de jugada para esa criatura.

> **Probado.** La editora dice que las criaturas invocadas desde el mazo, el descarte o fuera de la partida no se jugaron. La parte sobre una invocación desde la mano mediante un efecto es inferida.　[E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [H10](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**601.2** Una habilidad de Invocación se resuelve cuando se invoca la criatura que tiene esa habilidad. Un efecto puede prescribir por separado que se lleve a cabo la Invocación de una criatura que ya está en juego.

> **Probado.** El glosario del cliente dice que la Invocación se activa cuando la carta se juega, y que una criatura invocada mediante Sustituir también la activa. El texto de una carta y una nota oficial de parche muestran que la Invocación de criaturas que ya están en juego vuelve a llevarse a cabo.　[N21](TESL_client_strings.txt) · [N19](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Nota.** Thief of Dreams jugado contra una mano rival vacía entra en juego y se paga su costo, pero su Invocación no hace nada (E236).

> **Nota.** Desde 1.62 la elección de una Invocación puede cancelarse para toda criatura salvo Ravenous Crocodile (E509).

**601.2a** Volver a llevar a cabo una Invocación no crea por sí mismo una nueva entrada de la criatura en juego ni una nueva jugada. Si la Invocación llevada a cabo de nuevo transforma la criatura, se aplica 706.3 a la nueva criatura.

> **Deducido.** Leído en el texto de Sublevación de Ulfric. Ninguna fuente ni observación afirma que no haya una nueva entrada o jugada.　[Z03](https://tesl-decks.com/en/cards/ulfrics-uprising-rb)

> **Nota.** Desde 2.10 Back-Alley Footpad no puede elegir como objetivo una criatura que ya tiene Cobertura (E163).

> **Ejemplo.** Sublevación de Ulfric activa la Invocación de criaturas aliadas. Si una de esas Invocaciones invoca a otra criatura, esa es una invocación aparte para las habilidades que estén atentas a ella.

**601.3** Equipar une un objeto al portador. Un evento de jugada para un objeto surge solo cuando se juega.

> **Deducido.** Se apoya sobre todo en la wiki de referencia, que separa jugar un objeto de equiparlo mediante un efecto.　[U16](https://en.uesp.net/wiki/Legends:Expertise) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

> **Nota.** Telekinesis que mueve un objeto a una criatura no repite la Invocación de un objeto que esta ya lleva (E132).

### 602. Condición y resolución de una habilidad

**602.1** La condición de una habilidad define el evento al que reacciona. Cuando se comprueba una condición, jugar una carta, infligir daño, la destrucción y la salida del juego son eventos distintos.

> **Deducido.** Definición editorial de términos. Las correcciones oficiales de cartas concretas solo ilustran que los eventos son distintos.　[E453](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [E451](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682863406)

> **Nota.** Grappling Hook usado sobre una criatura que no puede moverse porque la calle está llena no cuenta como un movimiento (E453). Las cartas recibidas de Blackmail cuentan como robadas (E451).

**602.2** La activación significa que se cumple la condición de la reacción. La resolución significa la aplicación de sus instrucciones. Estos conceptos describen el orden de los resultados y no presuponen una implementación concreta de una cola.

> **Deducido.** Definición editorial. La nota del parche sobre Caza del tesoro solo ilustra que cumplir una condición y resolverse pueden estar separados.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**602.3** When vincula la reacción al evento nombrado. Esta palabra no fija un orden único para todas las cartas. Para Forma bestial y Heraldo acompañante ante la destrucción de una runa, el momento se establece en 703.3. Para la jugada de una acción y la destrucción de una Custodia, una regla general no establece el momento en que se resuelve When. Véase 602.4b, 602.4c y 602.6.

> **Deducido.** Generalización editorial: una nota oficial muestra que una habilidad con When podía resolverse después del efecto. Los casos abiertos se declaran no establecidos.　[A01](https://legends-decks.com/archives/30443) · [H02](https://en.uesp.net/wiki/Legends:Patch/1.66.0)

**602.4** After sitúa la resolución de la reacción en el momento posterior al evento nombrado. Los límites del evento se establecen para cartas concretas. Para Saqueadora implacable y Sanador de Lucero del Alba la destrucción de una runa incluye la respuesta concedida mediante Profecía. Véase 703.4. Para Artesana de la Torre de Cristal, Sabio de Artaeum y Maga de sortilegios de Lillandril la jugada de una acción incluye la aplicación de su efecto. Véase 602.4a. Para las demás cartas, la palabra After por sí sola no establece ni un orden ni requisitos para la fuente.

> **Probado.** Las notas oficiales del parche cambiaron a After, o lo confirmaron, para fijar el momento de la resolución. El código del cliente tiene una cola aparte para las habilidades posteriores a una runa. El límite para las demás cartas es editorial.　[R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A01](https://legends-decks.com/archives/30443) · [CC08](TESL_client_code.txt)

**602.4a** Para Artesana de la Torre de Cristal, Sabio de Artaeum y Maga de sortilegios de Lillandril, la habilidad con la condición After you play an action se resuelve después de que se aplique el efecto de la acción. Las habilidades de Cantor de Akatosh y Delphine la Posadera están marcadas como After. Cantor de Akatosh tiene en cuenta el estado del tablero después de la acción. Véase 603.3a. No está establecido el orden para Delphine la Posadera cuando se juega un Dragón.

> **Probado.** Notas oficiales para estas cartas, y las grabaciones muestran que la Maga de sortilegios actúa después del efecto. El punto abierto sobre Delphine se declara como tal.　[A01](https://legends-decks.com/archives/30443) · [A04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [A03](https://legends-decks.com/archives/31059)

> **Ejemplo.** Si Tormenta de hielo destruye una Artesana de la Torre de Cristal con 3 de salud, la mejora por la acción no la salva.

**602.4b** Para una habilidad con la condición When you play, una regla general no establece el orden entre su resultado y el efecto de la carta jugada.

> **Desconocido.** La propia regla dice que no está establecido un orden general.　[A01](https://legends-decks.com/archives/30443) · [J07](https://tesl-decks.com/en/cards/auridon-paladin-bm)

> **Ejemplo.** Antes de la actualización 1.63 Artesana de la Torre de Cristal tenía la condición When, y recibía la mejora solo después del efecto de la acción. Sustituir la palabra por After no cambió el comportamiento.

**602.4c** La habilidad de Mercado del timador se resuelve antes de que se aplique el efecto de la acción gratuita que la activó. Si el mismo jugador tiene además en juego a Maga de sortilegios de Lillandril, el orden es: Mercado, el efecto de la acción, la Maga de sortilegios.

> **Probado.** Visto en varias grabaciones del cliente original. El orden con la Maga de sortilegios solo se ha visto antes de 2.11.　[E28](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E27](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E29](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30](https://www.youtube.com/watch?v=s57llLpZSGk) · [E126](https://www.youtube.com/watch?v=UBHUnesIGf4&t=1041s)

> **Ejemplo.** El rival tiene 15 de salud. El jugador juega gratis un Debilitate con Mercado y la Maga de sortilegios en juego. Mercado deja al rival en 14, después Debilitate debilita a las criaturas y dos de ellas mueren, después la Maga de sortilegios inflige sus 2 de daño (E28).

**602.5** Un cambio de controlador causado por una acción no da al nuevo controlador la reacción de Sabio de Artaeum o Maga de sortilegios de Lillandril a la jugada de la propia acción de apropiación.

> **Probado.** Las notas del parche 2.7 de la editora enuncian esta corrección para ambas cartas.　[A05](https://legends-decks.com/archives/30865) · [B06](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

**602.6** Una reacción a la destrucción de una Custodia requiere que la Custodia sea destruida. Apropiarse de una Custodia con la habilidad de Ahnassi no la destruye ni causa esa reacción.

> **Probado.** La nota del parche 1.63 dice que Ahnassi se apropia de una Custodia sin destruirla. Un jugador informó de lo contrario para la beta de 2016 (E357).　[H01](https://en.uesp.net/wiki/Legends:Patch/1.63) · [E407](https://discord.com/channels/186207370303504384/186207370303504384/214098024488501248) · [E357](https://discord.com/channels/186207370303504384/186207370303504384/231071851382571008)

**602.7** Bibliotecario del Arcaneum recibe la mejora por una carta robada aunque esa carta se descarte después.

> **Probado.** Nota del parche 1.70.0 de la editora tal como la relata UESP. Se refiere a esta sola carta.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

### 603. Fuente, objetivo y magnitud de un efecto

**603.1** La fuente de una habilidad es la carta a la que pertenece la habilidad. El objetivo es el objeto o jugador elegido para el efecto. La carta que causó el evento y la fuente de la habilidad que reacciona pueden ser distintas.

> **Deducido.** Definición editorial de fuente y objetivo. Ninguna fuente lo enuncia.

**603.2** Si una instrucción prescribe que una criatura inflija daño, la criatura especificada se considera la fuente de ese daño.

> **Deducido.** Se desprende de soluciones escritas de rompecabezas y del texto de una carta. Ninguna grabación ni declaración de los desarrolladores da la regla general.　[H51](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [RM02](https://tesl-decks.com/en/cards/renegade-magister-sn)

> **Ejemplo.** En la solución del rompecabezas C03, Cónsul de las Lámparas Gemelas con Letal se mueve mediante Gambito de la arquera e inflige 1 de daño a un Tirano de la montaña 6/6. Tirano de la montaña es destruido.

> **Ejemplo.** Maestro renegado inflige su propio daño adicional después del daño de la acción. Cuando se comprueba la fuente, estos dos casos de daño se distinguen. Véase B-920.

**603.3** Si distintas partes de un efecto se refieren a un valor y al estado del tablero, el momento en que se comprueba cada condición se establece por separado.

> **Deducido.** Principio editorial extraído de las dos correcciones de Cantor de Akatosh.　[A03](https://legends-decks.com/archives/31059) · [A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

**603.3a** Cantor de Akatosh tiene en cuenta el costo de la acción cuando se juega. Si hay un hueco libre se comprueba en el momento de la invocación.

> **Probado.** Notas oficiales del parche: el costo queda fijado al lanzar, y un hueco liberado por la acción permite la invocación.　[A07](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A03](https://legends-decks.com/archives/31059)

> **Ejemplo.** Si ambas calles estaban llenas, pero la acción liberó un hueco y Cantor de Akatosh permaneció en juego, el hecho de que las calles estuvieran llenas al principio no impide la invocación.

**603.4** La salida de la fuente del juego, la pérdida de su habilidad y la desaparición del objetivo son cambios distintos. Una consecuencia establecida para uno de ellos no se extiende automáticamente a los demás.

> **Deducido.** Cautela editorial extraída de dos correcciones oficiales distintas. Ninguna fuente lo enuncia en general.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes)

> **Nota.** Desde el parche 70.1 la mejora de Skeleton otorgada por Bone Colossus se retira cuando este sale del juego (E400).

**603.4a** Si una Invocación con objetivo ya se ha activado, la salida de la fuente del juego no cancela por sí misma la elección prevista por esa Invocación, cuando esa elección todavía puede llevarse a cabo. Para volver a activarla véase 601.2.

> **Probado.** La nota del parche 2.3 afirma que la Invocación con objetivo funciona después de que la criatura haya salido del juego. Las grabaciones coinciden.　[S04](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [E01](https://www.youtube.com/watch?v=vL63fiSBGEw) · [H67](https://www.youtube.com/watch?v=otTRhd6c8WI) · [V25](../en/TESL_Sun_in_Shadow.html) · [H55](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29)

> **Ejemplo.** Durante Sublevación de Ulfric, Sol en la Sombra puede volver a la mano antes de que se complete la búsqueda ya iniciada. Jugar la carta devuelta crearía una nueva Invocación.

**603.4b** Para la pérdida de una habilidad por la fuente mediante Silencio durante una respuesta a la destrucción de una runa, se aplica 703.4a.

> **Deducido.** Remisión editorial a 703.4a. El caso subyacente se enuncia en las notas oficiales del parche 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC03](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

**603.4c** Movimiento entre sombras al final del turno no mueve una criatura que haya salido del juego para ese momento.

> **Probado.** La nota del parche 1.68.0 de la editora corrige exactamente esto para Movimiento entre sombras.　[H08](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**603.5** Una habilidad puede constar de partes sucesivas. Si las consecuencias de la parte anterior se llevan a cabo entre las partes se establece para cada carta por separado. Véase 603.5a.

> **Deducido.** Generalización editorial a partir de cartas concretas. Ninguna fuente lo enuncia.　[H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

**603.5a** Matacazadores lleva a cabo dos Combates como dos partes. Si es destruido tras el primer Combate, el segundo Combate no se lleva a cabo. Una criatura invocada tras el primero puede convertirse en objetivo del segundo Combate.

> **Probado.** Notas del parche de la editora: dos partes, la muerte por Letal antes del segundo Combate, y una criatura posterior como objetivo.　[H17](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H18](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09](https://en.uesp.net/wiki/Legends:Patch/1.70.0)

**603.5b** Dedos de la montaña inflige tres instancias de daño sucesivamente. Una criatura destruida por la primera instancia sale del juego antes de la segunda.

> **Probado.** Visto en una grabación: la primera criatura sale antes del segundo rayo. El orden de las animaciones se toma como orden de resolución.　[H60](../en/TESL_Solo_2023.html)

**603.6** Desde la versión 1.69.0 Caza del tesoro no interrumpe un efecto que se está llevando a cabo. Si la carta que completa la Caza del tesoro se roba en el transcurso de un efecto, la habilidad se resuelve después de que ese efecto se complete.

> **Probado.** Nota del parche 1.69.0 de la editora tal como la relata UESP, con el mismo ejemplo de dos cartas.　[H27](https://en.uesp.net/wiki/Legends:Patch/1.69.0)

> **Ejemplo.** Un efecto roba dos cartas, y la primera completa la Caza del tesoro. La habilidad de Caza del tesoro se resuelve después de robar la segunda carta.

### 604. Varios efectos aplicables

**604.1** Si varias habilidades se refieren a un mismo evento, el juego determina el orden en que se resuelven. Un jugador solo hace las elecciones que se le dan.

> **Probado.** Las notas oficiales del parche fijan órdenes de clasificación. Una grabación muestra dos respuestas sucesivas. El código del cliente tiene una comparación para este orden; no se ha visto su uso.　[B07](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [B05](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E100](https://www.youtube.com/watch?v=Yc5Gm9VdmtA&t=139s) · [CC08](TESL_client_code.txt)

**604.1a** Si la condición de dos copias de Madre Noche controladas por un mismo jugador se cumple con un mismo evento, se resuelven sucesivamente en el orden en que se jugaron. La primera lleva a cabo todo su efecto, incluido el robo, antes de que empiece la segunda.

> **Probado.** Visto en una grabación de dos copias. La comparación del código del cliente también pone las cartas iguales en el orden de jugada.　[H62](../en/TESL_Solo_2023.html) · [E431](https://discord.com/channels/915948762638221362/915948762638221366/1100516406648389693) · [CC08](TESL_client_code.txt)

**604.1b** Madre Noche se activa en cuanto su condición se cumple por la muerte de una criatura. No espera al final del turno. Si varias criaturas mueren al mismo tiempo, su efecto sigue a la muerte de todas ellas.

> **Probado.** Visto en grabaciones: el apoyo reacciona mientras la muerte todavía se está animando, y después de varias muertes a la vez.　[H74](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75](https://www.youtube.com/watch?v=XH-IGIcR1l8) · [H62](../en/TESL_Solo_2023.html)

**604.2** La resolución de una habilidad puede cambiar el estado que comprueba otra. Si una regla especial fija su orden relativo, se aplica a la pareja especificada. Véase 502.3 y 605.

> **Deducido.** Principio editorial que remite a otras reglas. Las correcciones oficiales de parejas concretas solo lo ilustran.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

> **Nota.** Con Altar of Despair la nueva criatura entra y lleva a cabo su Invocación antes del Último aliento de la criatura sacrificada, a juzgar por la animación (E94, E93).

**604.3** Cuando se invocan varias criaturas simultáneamente, para la habilidad de Dragón de lanza llameante una se considera la última invocada. La posición en la calle no determina por sí misma esta elección.

> **Probado.** Las notas oficiales del parche 2.13 dicen que el Dragón elige una última criatura en una invocación en grupo. La parte sobre la posición en la calle es inferida.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

> **Nota.** Con Raise Dead ambas criaturas entran en juego antes de que se lleve a cabo la Invocación de la primera (E131).

**604.4** Para una habilidad que reacciona a un evento de su propia carta, se aplican las condiciones de esa habilidad.

> **Deducido.** Principio editorial. Las correcciones oficiales y la solución de un rompecabezas muestran que las cartas difieren.　[J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H53](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29)

> **Ejemplo.** Según la solución del rompecabezas D07, la habilidad de Atromante suprema que reacciona a la invocación de otra criatura también se activa con las criaturas Atronach de las llamas invocadas por su propia Invocación. La inferencia se obtuvo mediante cálculo a partir de la solución escrita.

**604.4a** Mercado del timador no reacciona a su propia jugada gratuita.

> **Probado.** La nota oficial del parche 1.62 lo enuncia para un costo reducido a 0.　[E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [J04](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017)

**604.4b** Una Bendición de Leafwater jugada gratis no se devuelve a sí misma en respuesta a la curación que Mercado del timador proporciona por esa jugada. Otra copia en la pila de descartes puede volver.

> **Probado.** Las notas del parche 1.65.1 de la editora corrigen el regreso de sí misma. La parte sobre otra copia es inferida.　[J05](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [H05](https://en.uesp.net/wiki/Legends:Patch/1.65.1)

### 605. Orden en una invocación

**605.1** Estratega de la Guardia del León concede Custodia antes de que se resuelva la Invocación de Dragón caído.

> **Probado.** La nota oficial del parche 2.12 enuncia este orden.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**605.2** Artesana del Imperio Oriental comprueba la salud de Aliado fiel teniendo en cuenta la mejora que Aliado fiel recibe de su propia habilidad.

> **Probado.** La nota oficial del parche 2.14 afirma que Aliado fiel recibe la mejora condicional.　[S03](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

**605.2a** Alto Hrothgar aplica su efecto después de las habilidades de Dragón mecánico y Thane de la Grieta.

> **Probado.** La nota del parche 2.7 fija este orden para las dos criaturas.　[S05](https://legends-decks.com/archives/30865) · [H50](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

**605.2b** Artesana del Imperio Oriental da a Camorrero +1/+1 y Guardia antes del Combate realizado por la Invocación de ese Camorrero.

> **Probado.** Visto en una grabación y exigido por dos soluciones escritas de rompecabezas. La predicción de un jugador discrepa (E319).　[H69](https://www.youtube.com/watch?v=k8si48VnEbk) · [H54](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [E319](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154)

> **Nota.** Otras cartas pueden reaccionar antes de la Invocación de la criatura que entra: Berserker of the Pale mejora a Mulaamnir antes de su Combate (E98), los apoyos curan antes que Blackreach Rebuilder (E99).

**605.3** Fabricante de Shalk, Fabricante de sabueso Nix y Fabricante de Kagouti tienen en cuenta una carta neutral creada en su invocación.

> **Probado.** La nota oficial del parche 2.15 corrige esto para los tres Fabricantes.　[S02](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [S01](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/)

> **Nota.** Desde 2.3 los efectos que comprueban el poder o la salud al invocar reciben antes las demás mejoras aplicadas (E471).

**605.4** Cuando no hay sitio suficiente, se tienen en cuenta el tipo de invocación y las restricciones del efecto que la crea.

> **Deducido.** Generalización editorial: las correcciones oficiales muestran que cartas distintas se comportan de forma distinta cuando las calles están llenas.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E469](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3167611029753566696) · [E457](https://web.archive.org/web/20180621161705id_/https://legends.bethesda.net/en/article/2CqOPfim24IaU2QqCEaOkc/game-update-72-patch-notes-may-2-2018)

> **Nota.** Raise Dead pone ambas criaturas en la única calle con sitio; Conscription ya no descarta las cartas que no puede colocar (E469). Genius Pathmage en una calle llena invoca en la otra (E457).

**605.4a** Si la calle de Erudito de la conjuración está llena, su Atronach de la escarcha puede aparecer en la otra calle.

> **Probado.** La nota oficial del parche 2.2.1 lo enuncia para Erudito de la conjuración.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

**605.4b** Si ambas calles están llenas, Arboleda del hist no se sacrifica al principio del turno por una invocación que no puede ocurrir.

> **Probado.** Nota oficial del parche 2.2.1: Arboleda del hist no se sacrifica sin efecto cuando ambas calles están llenas.　[X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E507](https://web.archive.org/web/20171228123236id_/https://legends.bethesda.net/articles/letter-from-the-devs-jan-2017)

**605.5** La Invocación de Juramentado del Pacto se resuelve después de que se haya puesto por completo en juego.

> **Probado.** Nota del parche 2.10 de la editora tal como la relata UESP. Se refiere a esta sola carta.　[H11](https://en.uesp.net/wiki/Legends:Patch/2.10)

**605.6** Madre fatua crea copias de la criatura jugada antes de que la Invocación de esa criatura pida un objetivo. Después las habilidades de Invocación del original y de las copias se resuelven en el orden de su aparición.

> **Probado.** Visto en una grabación: las copias aparecen antes de la indicación de objetivo. El orden de las Invocaciones posteriores es inferido.　[H59](../en/TESL_Solo_2023.html) · [E269](https://discord.com/channels/186207370303504384/186207370303504384/447912624341123085)

**605.6a** Desde la versión 1.59.2 Madre fatua no se copia a sí misma, aunque su costo sea 2.

> **Probado.** Nota del parche 1.59.2 de la editora tal como la relata UESP. Habla de sí misma, no de otra Madre fatua.　[H76](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E378](https://discord.com/channels/186207370303504384/186207370303504384/214873850750566400)

**605.6b** Madre fatua también copia una criatura jugada mediante Profecía en el turno del rival.

> **Probado.** Visto en una grabación del cliente anterior a 2.0. No se cita ninguna grabación del cliente final.　[E10](https://www.youtube.com/watch?v=K37fjiH11HE)

## 7. Acciones de juego y estados

### 700. Robo y límite de la mano

**700.1** En un robo normal, el jugador toma la carta superior de su mazo. Si el mazo está vacío, se aplica 701.

> **Deducido.** Definición editorial: ninguna fuente afirma que se tome la carta superior. La referencia sobre el mazo vacío coincide con el código del cliente y con un artículo de consejos.　[CC02](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2** El límite normal de la mano es de diez cartas. Si la mano ya está llena, un robo normal no le añade otra carta.

> **Probado.** El glosario del cliente enuncia el límite de diez cartas; el código del cliente coincide en que una carta robada con la mano llena no permanece en ella.　[H58](../en/TESL_Solo_2023.html) · [CC11](TESL_client_code.txt) · [F01](https://legends-decks.com/archives/1310)

**700.2a** Una carta que un efecto roba del mazo mientras la mano está llena no pasa a la mano. El cliente muestra “Tu mano está llena” y la carta se quema.

> **Probado.** Las grabaciones muestran el mensaje y la carta quemada; un artículo de soporte y el código del cliente coinciden y nombran la pila de descartes.　[CC11](TESL_client_code.txt) · [N04](https://web.archive.org/web/20200921181835id_/https://help.bethesda.net/app/answers/detail/a_id/38161/~/why-did-the-card-i-drew-disappear-and-not-go-into-my-hand-in-the-elder-scrolls%3A) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E07](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [H65](../en/TESL_Solo_2023.html) · [E238](https://discord.com/channels/186207370303504384/186207370303504384/529887476106657812)

> **Nota.** Una carta quemada con la mano llena va a la pila de descartes (N04, CC11).

**700.3** Este límite no obliga a reducir la mano a diez inmediatamente después de que una carta doble se divida. Véase 203.

> **Deducido.** Se apoya en informes de jugadores sobre manos de más de diez cartas tras una división y en un consejo del cliente relatado por la wiki. Ninguna grabación muestra una división.　[F03](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [U06](https://en.uesp.net/wiki/Legends:Loading_Tips)

**700.3a** Según el glosario del cliente, una carta con Profecía sin jugar puede aumentar la mano por encima de diez.

> **Probado.** Lo dicen el propio glosario del cliente y un artículo de soporte. Lo contradice para la beta el recuerdo de un jugador: E356.　[H58](../en/TESL_Solo_2023.html) · [N03](https://web.archive.org/web/20200921180502id_/https://help.bethesda.net/app/answers/detail/a_id/35431/~/why-was-my-opponent-able-to-have-more-than-10-cards-in-their-hand-in-the-elder) · [E377](https://discord.com/channels/186207370303504384/186207370303504384/215536857679790080) · [E69](https://discord.com/channels/186207370303504384/233312983734943744/432841884269019139) · [E356](https://discord.com/channels/186207370303504384/186207370303504384/218459687580860416)

> **Nota.** Las grabaciones muestran manos muy por encima de diez; las cartas que Mecinar pone en la mano parecen, por inferencia, no estar sujetas al límite (H65).

**700.4** Cuando la mano está llena, una Bendición de Leafwater que debería regresar al curar se queda en la pila de descartes. Recuperar no devuelve más copias que huecos libres haya.

> **Probado.** La nota oficial 2.10 y el anuncio de una corrección urgente dicen que estos dos efectos no añaden cartas a una mano llena.　[L06](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L03](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04](https://legends-decks.com/archives/31218)

### 701. Mazo vacío · Sin cartas

**701.1** Si un jugador debe robar una carta de un mazo vacío y tiene una runa intacta, se destruye una runa intacta.

> **Probado.** Visto en grabaciones del cliente original y leído en su código; una nota oficial coincide.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

**701.1a** Por la destrucción de una runa según 701.1 no se realiza ningún robo nuevo. Las runas restantes no se destruyen automáticamente por el mismo intento.

> **Probado.** La nota oficial 2.6 afirma que no hay un robo repetido; el código del cliente y las grabaciones coinciden en que cae una runa por intento.　[CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [H78](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe)

**701.1b** Una mano llena no anula 701.1 ni 701.2.

> **Probado.** Las grabaciones muestran Sin cartas resolviéndose con diez cartas en la mano.　[E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [E02](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [CC02](TESL_client_code.txt) · [E16](https://steamcommunity.com/app/364470/discussions/0/3109141414219557899/)

> **Nota.** Sin cartas también baja la salud hasta el umbral de la runa destruida (de 48 a 20 cuando quedan cuatro runas); si no queda ninguna runa, la salud cae a 0 (E528, CC02).

**701.1c** 701.1 y 701.2 se aplican a todo robo para el que el mazo no tenga carta, una vez por cada uno de esos robos, tanto si es el robo normal como el efecto de una carta. Para Lockpick esto es así desde la versión 1.66.0; para Recluta del gremio de ladrones, Fate Weaver y Nahkriin, desde la versión 1.69.0.

> **Probado.** El código del cliente aplica la regla una vez por cada robo que falte, sea cual sea su causa; las notas oficiales corrigen de la misma manera cartas concretas que roban. Una acción de robo puede tener la regla desactivada; no se sabe si alguna carta lo hace.　[CC02](TESL_client_code.txt) · [E50](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [E49](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [E455](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682861751) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553)

**701.2** Si ya no quedaban runas intactas antes del intento de robo, se aplica 104.3b, con sujeción a 104.4.

> **Probado.** Leído en el código del cliente y visto en grabaciones en las que la salud cae a 0 una vez que no queda ninguna runa.　[CC02](TESL_client_code.txt) · [E528](https://clips.twitch.tv/BumblingEphemeralPicklesCharlieBitMe) · [V18](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [E363](https://discord.com/channels/186207370303504384/186207370303504384/217700470075031553) · [H21](https://en.uesp.net/wiki/Legends:Out_of_Cards)

> **Ejemplo.** Un jugador tiene una runa y ninguna carta en el mazo. El primer intento de robo destruye la runa. Solo el siguiente intento, sin runa, cumple la condición de 104.3b.

### 702. Runas

**702.1** Los umbrales iniciales de runa son 25, 20, 15, 10 y 5 de salud. Cuando la salud baja hasta un umbral o por debajo de él, se destruye la runa intacta correspondiente.

> **Probado.** Las grabaciones muestran runas destruidas en estos umbrales; un artículo de soporte y la wiki coinciden.　[H63](../en/TESL_Solo_2023.html) · [E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2** Cada runa intacta que se cruza se cuenta una sola vez. La curación posterior no restaura las runas destruidas.

> **Probado.** Una grabación muestra que, tras curarse, cruzar de nuevo el mismo umbral no hace robar ninguna carta.　[H64](../en/TESL_Solo_2023.html) · [U02](https://en.uesp.net/wiki/Legends:Getting_Started)

**702.2a** Una runa restaurada cuando la salud de su propietario ya está por debajo del umbral de esa runa permanece intacta hasta que ese jugador vuelva a perder salud.

> **Probado.** Visto en una grabación: una runa restaurada con salud negativa permanece hasta la siguiente pérdida de salud.　[H79](https://www.youtube.com/watch?v=fBi3BqqJ3_4)

**702.2b** Desde la versión 2.10, si un jugador recibe daño mortal y la curación lo salva de él, las runas cruzadas por ese daño se destruyen y el jugador roba las cartas correspondientes.

> **Probado.** Se indica en la nota oficial del parche 2.10. No hay ninguna grabación del cliente.　[H95](https://en.uesp.net/wiki/Legends:Patch/2.10)

> **Ejemplo.** Un jugador tiene 26 de salud. Tras 7 de daño le quedan 19. Si las dos runas, en 25 y 20, están intactas, ambas se destruyen.

**702.3** Por cada runa destruida, su propietario normalmente roba una carta. La excepción para Sin cartas se indica en 701.1a.

> **Probado.** Las grabaciones muestran una carta robada por una runa destruida; la excepción de Sin cartas está en el código del cliente y en una nota oficial.　[E06](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [H64](../en/TESL_Solo_2023.html) · [E05](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [CC02](TESL_client_code.txt) · [B13](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**702.4** Si una habilidad solo exige que se destruya una runa, la destrucción por daño de una calle especial también cumple. Si se especifica una criatura aliada, es esa misma criatura la que debe destruir la runa.

> **Probado.** La nota oficial 2.12 indica la parte sobre las calles especiales. La parte sobre una criatura aliada especificada es inferida.　[B08](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

**702.5** Si un efecto exige que se destruya una runa de un jugador y ese jugador no tiene ninguna runa intacta, la salud de ese jugador se reduce a cero y se aplica 104.3a, con sujeción a 104.4 y a El Corazón Mecánico. Para un robo de un mazo vacío se aplica 701.2.

> **Deducido.** Una publicación oficial sobre Lyris Titanborn y la respuesta de un desarrollador sobre The Ultimate Heist dicen que ese jugador pierde. Que la salud se reduce a cero, y la parte sobre El Corazón Mecánico, se apoyan en la wiki de referencia y en jugadores.　[E187](https://discord.com/channels/186207370303504384/186207370303504384/636242643348750366) · [E169](https://discord.com/channels/186207370303504384/360856235676925952/563462855685308489) · [H23](https://en.uesp.net/wiki/Legends:Runes) · [E14](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E15](https://en.uesp.net/wiki/Legends:The_Ultimate_Heist) · [E68](https://discord.com/channels/186207370303504384/233312983734943744/699606508043894885)

> **Ejemplo.** El rival tiene 40 de salud y ninguna runa intacta. The Ultimate Heist reduce la salud del rival a cero y aun así roba una carta.

### 703. Respuesta de runa · Profecía

**703.1** Cuando un jugador roba una carta con Profecía por la destrucción de una runa, puede jugarla inmediatamente sin costo. Si no lo hace, la carta normalmente se queda en la mano.

> **Probado.** Las grabaciones muestran la jugada inmediata; un artículo de soporte dice que no cuesta nada; el glosario muestra en la mano una carta sin jugar.　[E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [N09](https://web.archive.org/web/20200921180454id_/https://help.bethesda.net/app/answers/detail/a_id/33127/~/what-are-runes-in-the-elder-scrolls%3A-legends%3F) · [H58](../en/TESL_Solo_2023.html) · [E472](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3316234163929076582) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.1a** El cliente tiene el aviso “REACTION” para la decisión pendiente. La decisión tiene un límite de tiempo. Véase 107.2.

> **Probado.** El aviso está en el archivo de textos del cliente y el temporizador en las notas del parche. El vínculo del aviso con la Profecía se lee en el nombre interno de la cadena.　[E33](TESL_client_strings.txt) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64)

**703.1b** Se considera que una carta robada por una runa y jugada mediante Profecía ha sido robada. Se considera que una habilidad que se aplica a una carta cuando se roba se aplica a esa carta.

> **Deducido.** Una generalización a partir de tres correcciones oficiales de cartas concretas; ninguna fuente enuncia la regla general.　[E51](https://en.uesp.net/wiki/Legends:Patch/2.3) · [H39](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40](https://en.uesp.net/wiki/Legends:Patch/2.11)

**703.1c** Desde la versión 2.6.1, Seducer Darkfire también impide que una carta del costo elegido se juegue mediante Profecía.

> **Probado.** Se indica en la nota oficial del parche 2.6.1. No hay ninguna grabación del cliente.　[E52](https://en.uesp.net/wiki/Legends:Patch/2.6.1)

**703.2** La jugada inmediata también está permitida en el turno del rival. Las condiciones obligatorias para elegir objetivo y hueco siguen aplicándose. Un robo normal de una carta con Profecía no concede este permiso.

> **Probado.** Las grabaciones muestran una Profecía jugada en el turno del otro jugador. Las partes sobre objetivos, huecos y un robo normal son inferidas.　[E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E47](https://en.uesp.net/wiki/Legends:Patch/1.64) · [E371](https://discord.com/channels/186207370303504384/186207370303504384/267142142596612098)

**703.3** Cuando se destruye una runa enemiga, una Forma bestial aplicable cambia a la criatura antes de la respuesta mediante Profecía. Heraldo acompañante da +1/+1 a los Hombres lobo aliados antes de esa respuesta.

> **Deducido.** El orden de la Forma bestial se infiere de su redacción con When y de informes de jugadores. La parte de Heraldo acompañante se indica en la nota oficial 1.66.1.　[R01](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [E341](https://discord.com/channels/186207370303504384/186207370303504384/330024306329255936) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

**703.4** El daño adicional de Saqueadora implacable y la curación de Sanador de Lucero del Alba por esa runa se realizan después de que se haya dado la oportunidad de jugar la Profecía y se haya completado la respuesta elegida.

> **Probado.** Las notas oficiales pasaron ambas habilidades a After para una respuesta mediante Profecía; las grabaciones muestran la cadena en espera.　[R03](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [E19](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E22](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E21](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E105](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s)

**703.4a** Si durante esa respuesta la fuente se ve privada de la habilidad correspondiente mediante Silencio, la habilidad no se ejecuta para esa runa.

> **Probado.** Se indica en la nota oficial del parche 2.10.　[R05](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

> **Ejemplo.** Un jugador responde a la destrucción de una runa y aplica Silencio a Saqueadora implacable. El daño que ya ha destruido la runa se mantiene. No hay punto de daño adicional de la Saqueadora por ella.

> **Nota.** La regla 703.4a está establecida para Silencio. El resultado cuando la fuente se destruye, vuelve a la mano o cambia de controlador durante una respuesta de runa no está fijado por una declaración de los desarrolladores. Véase B-929.

### 704. Heridas, curación y restricciones

**704.1** Una criatura puede quedar en estado Herida por daño o por un modificador de salud negativo. Salir del juego elimina Herida.

> **Probado.** El glosario del cliente define así Herida; una nota oficial dice que salir del juego lo elimina.　[N20](TESL_client_strings.txt) · [E34](TESL_client_strings.txt) · [E473](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2462808914513937186) · [E474](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2480825216207337357) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes)

> **Nota.** Desde 2.7, las mejoras posteriores no eliminan el estado Herida causado por una penalización de salud (E474).

**704.2** Curar elimina el daño dentro de la salud máxima actual de la criatura. Una penalización de características permanece.

> **Probado.** El glosario del cliente dice que una criatura curada recupera toda su salud. Que una penalización de características permanece se apoya en la wiki de referencia.　[N20](TESL_client_strings.txt) · [U09](https://en.uesp.net/wiki/Legends:Heal)

**704.3** Regeneración restaura la salud al principio del turno del controlador. Una penalización activa por una Maldición permanece.

> **Probado.** El glosario del cliente lo dice. Que una Maldición permanece se apoya en la wiki de referencia.　[N20](TESL_client_strings.txt) · [U10](https://en.uesp.net/wiki/Legends:Regenerate)

**704.4** Un Encadenamiento normal priva a la criatura de su siguiente oportunidad de atacar en su propio turno. Termina al final de un turno en el que la criatura haya perdido un ataque a causa de él. Un Encadenamiento permanente no se elimina cuando vence la duración normal.

> **Probado.** El glosario del cliente enuncia el Encadenamiento normal y su final. Un Encadenamiento permanente que perdura se ve en una grabación.　[N20](TESL_client_strings.txt) · [U24](https://en.uesp.net/wiki/Legends:Shackle) · [E334](https://discord.com/channels/186207370303504384/186207370303504384/378935721030975489) · [E119](https://www.youtube.com/watch?v=mgCSbcc1UC8&t=115s) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes)

> **Nota.** Dres Renegade elimina el Encadenamiento permanente de Vigilant Ancestor solo mientras Dres Renegade está en juego; el Encadenamiento vuelve cuando Dres Renegade sale (E518).

**704.5** Silencio elimina habilidades, objetos, modificadores de características, Cobertura y Encadenamiento. No cura el daño; para una bonificación de salud perdida véase 704.5c.

> **Probado.** El glosario del cliente nombra objetos, modificadores de características, habilidades, Rasgos y Cobertura; el código del cliente coincide. El Encadenamiento se apoya en la wiki de referencia; que el daño permanece, en el código (CC06). En el código, los cambios de costo, poder y salud almacenados como permanentes se mantienen; no se sabe qué cartas los producen.　[N20](TESL_client_strings.txt) · [CC12](TESL_client_code.txt) · [CC06](TESL_client_code.txt) · [N06](https://web.archive.org/web/20200921180330id_/https://help.bethesda.net/app/answers/detail/a_id/35443/~/why-did-one-of-my-creatures-lose-both-its-abilities-and-keywords-when-it-was) · [U08](https://en.uesp.net/wiki/Legends:Silence) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E510](https://web.archive.org/web/20171228123250id_/https://legends.bethesda.net/articles/game-update-162-patch-notes) · [E380](https://discord.com/channels/186207370303504384/186207370303504384/214501310970593281)

> **Nota.** Dos correcciones oficiales muestran que una criatura silenciada todavía puede recibir mejoras posteriores y recuperar Rasgos robados (E477, E448).

**704.5a** Cuando se conceden rasgos y se aplica Silencio al mismo tiempo, primero se conceden los rasgos y después se aplica Silencio.

> **Probado.** Se indica en la nota oficial del parche 1.69.　[E452](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682862850) · [T02](https://legends-decks.com/archives/30854)

**704.5b** Mientras el controlador de Umaril tenga en juego una Guardiana de los susurros que no esté Silenciada, Umaril the Unfeathered regresa sin Silencio y puede volver a regresar. Si esa Guardiana de los susurros está Silenciada, Umaril entra en juego y después queda Silenciado.

> **Probado.** Una grabación del cliente original muestra ambos casos. El registro anota un resultado opuesto en K04.　[V26](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K04](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/)

**704.5c** Cuando se pierde una bonificación a la salud máxima, por Silencio o de cualquier otra forma, la salud actual se rebaja al nuevo máximo solo si está por encima de él. En caso contrario, la salud actual no cambia.

> **Probado.** Código del cliente de 2.5.2 y 2.17.0; los ejemplos de jugadores de 2017 a 2024 dan los mismos resultados. No hay ninguna grabación.　[CC06](TESL_client_code.txt) · [E64](https://discord.com/channels/186207370303504384/233312983734943744/584643112022835201) · [E170](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [E249](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E314](https://discord.com/channels/186207370303504384/186207370303504384/336844994818080768)

> **Ejemplo.** Una criatura 1/1 ha sido mejorada a 3/3 y ha recibido 2 de daño, de modo que le queda 1 de salud. Tras Silencio es una 1/1 con toda la salud. Si no hubiera recibido daño, también sería una 1/1.

### 705. Destrucción, sacrificio y destierro

**705.1** Una criatura destruida normalmente va a la pila de descartes. Último aliento se activa cuando se destruye una criatura con esa habilidad.

> **Probado.** El glosario del cliente dice que Último aliento se activa cuando la carta se destruye; capturas de pantalla y notas oficiales muestran cartas muertas en la pila de descartes.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E448](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682866388) · [E477](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2451574645855155847)

**705.2** Con Sacrificio, el jugador destruye su propia carta. Si una criatura con Último aliento se destruye de este modo, se aplica 705.1.

> **Probado.** El glosario del cliente define Sacrificio como destruir tu propia carta, y Último aliento como algo que se activa con la destrucción. Las grabaciones muestran sacrificios.　[N19](TESL_client_strings.txt) · [X01](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [H64](../en/TESL_Solo_2023.html) · [H63](../en/TESL_Solo_2023.html)

**705.3** Desterrar elimina una carta de la partida. Desterrar no cumple por sí mismo una condición de destrucción.

> **Probado.** El glosario del cliente dice que una carta desterrada se elimina de la partida. Que esto no es destrucción es inferido.　[N19](TESL_client_strings.txt) · [E414](https://discord.com/channels/915948762638221362/915948762638221366/1179522359414235237) · [E198](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [U18](https://en.uesp.net/wiki/Legends:Consume)

> **Nota.** Desterrar sigue contando como salir del juego: Umaril, alcanzado por Cast Into Time, aparece en la otra calle con Silencio. Los fotogramas no muestran el texto de la carta (E125).

> **Nota.** Según palabras de jugadores y capturas de pantalla, Desterrar mediante Asesinar no cancela Último aliento: la criatura muere, Último aliento se activa y después la carta sale de la pila de descartes (E414).

**705.4** Con Consumir, la carta elegida se elimina de la pila de descartes del propio jugador. No hay una segunda destrucción.

> **Probado.** El glosario del cliente lo dice. Que no hay una segunda destrucción es inferido.　[N19](TESL_client_strings.txt) · [U18](https://en.uesp.net/wiki/Legends:Consume) · [H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

**705.4a** La elección de una carta para Consumir se puede cancelar. La criatura cuya Invocación ofrecía Consumir permanece en juego, la magia gastada no se devuelve y Consumir no se ejecuta.

> **Probado.** Visto en grabaciones: la ventana de Consumir se cierra con Cancelar y no se consume nada. El clic en sí no se ve.　[H63](../en/TESL_Solo_2023.html) · [E113](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s) · [E123](https://www.youtube.com/watch?v=AE6eFBwU1-E&t=149s)

### 706. Convertirse, sustitución y copia

**706.1** Con Convertirse se conservan el daño recibido, los objetos y los modificadores. Forma bestial es un tipo de Convertirse.

> **Probado.** El parche 1.63 dice que Convertirse conserva el daño, los objetos y los modificadores; el glosario del cliente dice que Forma bestial cambia a la criatura.　[E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [N21](TESL_client_strings.txt) · [U11](https://en.uesp.net/wiki/Legends:Change) · [U12](https://en.uesp.net/wiki/Legends:Beast_Form)

> **Nota.** Whiterun Protector sigue obteniendo Guardia cuando su Forma bestial se activa bajo Arresto (E166).

> **Nota.** Según un fotograma y palabras de jugadores, Underforge usado sobre Aela the Huntress la convierte en Hombre lobo, pero no da ninguna bonificación de Forma bestial (E429).

> **Nota.** Una carta que cambia de forma después de convertirse en hombre lobo conserva el tipo de criatura Hombre lobo (E512).

**706.2** Una copia de una carta no tiene ninguno de los cambios de características ni de los Rasgos añadidos del original. Sus demás propiedades, y cualquier excepción, las determina el efecto que copia. La invocación por nombre se rige por 200.2.

> **Probado.** El glosario del cliente enuncia la primera frase. La segunda se extrae de cartas concretas.　[N19](TESL_client_strings.txt) · [Y23](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [X06](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes)

> **Nota.** Renacimiento oscuro no copia de forma permanente la inmunidad continua, y los Fabricantes personalizados copiados conservan su texto (E515).

**706.3** Con Transformar, la criatura anterior es sustituida por una nueva sin los objetos ni modificadores anteriores. Si la nueva criatura tiene Invocación, esa habilidad se ejecuta.

> **Probado.** El glosario del cliente y el parche 1.63 describen Transformar como la sustitución por una criatura nueva que ejecuta su Invocación. Lo contradice el recuerdo de un jugador: E149.　[H58](../en/TESL_Solo_2023.html) · [E445](https://web.archive.org/web/20171228121058id_/https://legends.bethesda.net/articles/game-update-163-patch-notes?locale=en) · [E149](https://discord.com/channels/186207370303504384/186207622909788161/814557671247708191)

> **Nota.** Una criatura transformada en una con una habilidad estática, como Hist Speaker o Covenant Marauder, obtiene esa habilidad (E514).

**706.3a** Para Cobertura al Transformar en la Calle sombría, véase 402.4a.

> **Deducido.** Una referencia cruzada a 402.4a; no enuncia nada propio.

### 707. Búsqueda y creación de cartas

**707.1** Una búsqueda en un mazo solo puede encontrar una carta que esté en el mazo especificado y cumpla las condiciones de la búsqueda. Crear una carta no exige que esté en el mazo.

> **Deducido.** Una definición editorial de buscar y crear. El texto del cliente sobre las cartas de tipo Creada concuerda con la segunda frase; ninguna fuente enuncia la regla completa.　[Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [E34](TESL_client_strings.txt)

**707.2** Ser del tipo Atronach basta para la comprobación de tipo correspondiente. El conjunto de resultados posibles de la generación aleatoria se determina por separado para el efecto creador.

> **Deducido.** Extraído de unas pocas cartas y líneas de parches sobre el tipo Atronach. Ninguna fuente indica qué contiene cada conjunto aleatorio.　[Y02](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y12](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11](https://tesl-decks.com/en/cards/alfiq-conjurer-vD) · [Y01](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y10](https://tesl-decks.com/en/cards?role=synergies.creature-types)

> **Ejemplo.** Invocadora de Roca Alta crea una carta en la mano. Tutor de la conjuración comprueba una invocación. Tener el tipo Atronach no garantiza que una carta pueda obtenerse mediante Invocadora de Roca Alta.

**707.3** Si no hay ninguna carta adecuada, se aplica el resultado que el efecto especifica para ese caso.

> **Deducido.** Una generalización editorial: cada efecto nombra su propio resultado cuando nada cumple las condiciones. Ninguna fuente lo enuncia como regla.　[Y13](https://legends-decks.com/archives/30402)

**707.3a** Cuando no hay una criatura adecuada para Cantor de Akatosh, puede aparecer un Bollo de canela especial 0/1 con costo 1. Esto no establece el costo original de la acción.

> **Deducido.** Se apoya en la wiki de referencia y en informes de jugadores. Ningún texto oficial ni grabación muestra el resultado alternativo de Cantor de Akatosh.　[Y13](https://legends-decks.com/archives/30402) · [Y14](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y15](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y37](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes)

**707.3b** Cuando no hay una criatura neutral adecuada, Coleccionista de piezas invoca a Gigante antiguo, teniendo en cuenta el número de activaciones de Hurto. En la calle de Locura, una criatura con costo 12 se transforma tras Hurto en un Gigante antiguo con costo 13.

> **Deducido.** La nota del parche 2.14 indica que una criatura con costo 12 en la calle de Locura se convierte en un Gigante antiguo con costo 13. El resultado alternativo de Coleccionista de piezas en sí no se cita.　[Y38](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

## 8. Rasgos y mecánicas

### 800. Custodia, Letal y Perforación

**800.1** Custodia impide la primera instancia de daño que recibiría la criatura, y desaparece. Las instancias de daño posteriores se comprueban por separado.

> **Probado.** El glosario del cliente define así Custodia, y el código del cliente coincide.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt)

> **Nota.** Un jugador también puede tener Custodia, por ejemplo por Tel Vos Magister (E458).

**800.2** Letal destruye a una criatura a la que una fuente con Letal ha infligido daño. Si todo el daño se impide, Letal no destruye al objetivo.

> **Probado.** El glosario del cliente define Letal. Que el daño impedido por completo no destruye se desprende de su redacción sobre las criaturas dañadas.　[H58](../en/TESL_Solo_2023.html)

**800.2a** Letal se aplica también al daño que una criatura inflige con su propia Invocación.

> **Probado.** El glosario del cliente dice que Letal funciona mediante el combate u otras habilidades. El daño de Invocación no se nombra por separado.　[H58](../en/TESL_Solo_2023.html)

**800.3** Cuando una criatura atacante con Perforación inflige daño a una criatura, el exceso sobre la salud restante del objetivo se inflige a su controlador.

> **Probado.** La definición de la editora en el parche 1.64, confirmada por el código del cliente.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt)

**800.3a** El golpe de respuesta de una criatura que defiende no traslada el exceso. Letal no rebaja el umbral para calcular el exceso. Si Custodia impidió todo el golpe, no hay exceso.

> **Probado.** El parche 1.64 dice que Perforación no se aplica al defender; el código respalda la parte de Custodia. La parte sobre Letal se apoya en la wiki de referencia.　[E442](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/4249665521682868804) · [CC09](TESL_client_code.txt) · [E137](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough)

> **Nota.** Una criatura con Perforación a la que se hizo entrar en Combate en el turno de su rival no infligió daño sobrante al rival (E137).

**800.3b** En una acción con Perforación, el exceso se calcula por separado para cada objetivo dañado.

> **Deducido.** Solo el código del cliente muestra que el exceso se cuenta para cada objetivo y no solo en un ataque. Una carta que da Perforación a las acciones concuerda con esto.　[CC09](TESL_client_code.txt) · [PC17](https://tesl-decks.com/en/cards/ancano-aA) · [U07](https://en.uesp.net/wiki/Legends:Breakthrough) · [N21](TESL_client_strings.txt)

> **Ejemplo.** El atacante tiene 5 de poder, Letal y Perforación. El objetivo tiene 3 de salud. Sin otros efectos, el rival recibirá 2 de daño. Si el objetivo está protegido por Custodia, sobrevivirá al golpe y el rival no recibirá daño.

### 801. Absorción, Hurto y Asesinar

**801.1** En el turno del controlador de la fuente, Absorción restaura a ese controlador salud igual al daño infligido por la fuente.

> **Probado.** El glosario del cliente lo enuncia; el código del cliente y dos capturas de pantalla coinciden.　[H58](../en/TESL_Solo_2023.html) · [CC09](TESL_client_code.txt) · [E413](https://discord.com/channels/915948762638221362/915948762638221366/1033345578958073898)

**801.2** Hurto se activa cuando una criatura con Hurto inflige daño al rival, incluso fuera de un ataque o mediante Perforación. El daño a una criatura por sí solo no basta.

> **Probado.** El glosario del cliente habla de cualquier daño a tu rival; las notas del parche muestran Hurto mediante Perforación.　[N21](TESL_client_strings.txt) · [B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [B10](https://legends-decks.com/archives/30437) · [E423](https://discord.com/channels/915948762638221362/918993525939523624/1005221502691594281) · [E342](https://discord.com/channels/186207370303504384/186207370303504384/388101363877281792)

**801.2a** La muerte de Líder de la manada cuando Hurto se activa mediante Perforación o Lugarteniente de skooma no impide la invocación de Lobezno.

> **Probado.** Se indica en las notas del parche 2.13 de la editora.　[B09](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25](https://en.uesp.net/wiki/Legends:Patch/2.13)

**801.3** Para Asesinar, la criatura debe destruir a otra criatura en el turno de su controlador. Esa criatura puede ser aliada o enemiga. Una muerte fuera del combate también cuenta.

> **Probado.** El anuncio de la editora y el parche 1.63 lo indican; el código del cliente coincide.　[E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E53](https://en.uesp.net/wiki/Legends:Patch/1.63) · [CC03](TESL_client_code.txt) · [E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903)

**801.3a** Si dos criaturas se han destruido mutuamente, la condición se comprueba por separado para cada una, teniendo en cuenta de quién es el turno. La muerte de Señor de Garra Nocturna al mismo tiempo que su víctima no anula su Asesinar.

> **Probado.** La nota del parche 1.65 dice que el Asesinar de Señor de Garra Nocturna se activa aunque este muera al mismo tiempo; el código del cliente coincide. En contra, para el cliente antiguo: un clip con un Asesinar concedido (E561) y palabras de jugadores (E359, E348).　[B10](https://legends-decks.com/archives/30437) · [CC03](TESL_client_code.txt) · [E358](https://discord.com/channels/186207370303504384/186207370303504384/227913404948545536) · [E561](https://www.twitch.tv/justalazygamer/clip/CrackySpikyDelicataOMGScoots) · [E359](https://discord.com/channels/186207370303504384/186207370303504384/285757132073205762) · [E348](https://discord.com/channels/186207370303504384/186207370303504384/336420879221260288)

**801.3b** Destruirse a sí misma, destruir un apoyo y descartar una carta no cumplen la condición de Asesinar.

> **Probado.** La editora dice que Asesinar necesita otra criatura. Para los apoyos y los descartes existe además una línea del parche 2.2 conocida solo tal como la cita un jugador.　[E500](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3140604542259608903) · [CC03](TESL_client_code.txt) · [E511](https://web.archive.org/web/20170313164841id_/https://legends.bethesda.net/articles/the-fall-of-the-dark-brotherhood?locale=en) · [E288](https://discord.com/channels/186207370303504384/186207370303504384/495091614700666880) · [E148](https://discord.com/channels/186207370303504384/186207622909788161/494739854668595202)

> **Ejemplo.** En el rompecabezas N10, el portador de Ballesta de mercurio mata a otro Aspirante del Morag Tong aliado. Asesinar se ejecuta para el portador. Si el portador se destruye a sí mismo, se aplica 801.3b.

> **Nota.** Antes del parche 2.8, una criatura que se destruía a sí misma podía activar su propio Asesinar (E500).

### 802. Reagrupación y Veterano

**802.1** Cuando una criatura ataca, cada Reagrupación que tenga da +1/+1 a una criatura al azar de la mano del controlador. Si solo hay una criatura en la mano, esta recibe todas esas mejoras.

> **Probado.** El glosario del cliente lo dice. Lo relativo a varias Reagrupación en una misma criatura se apoya en la wiki de referencia.　[N21](TESL_client_strings.txt) · [U15](https://en.uesp.net/wiki/Legends:Rally) · [E300](https://discord.com/channels/186207370303504384/186207370303504384/517181198519500801)

**802.2** Veterano concede su bonificación después del primer ataque si la criatura ha sobrevivido a él.

> **Probado.** El glosario del cliente lo dice; una grabación muestra el marcador después de un ataque.　[N21](TESL_client_strings.txt) · [U14](https://en.uesp.net/wiki/Legends:Veteran) · [E136](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

**802.3** Obtener de nuevo un rasgo que ya tiene no da a Maníaco otro +1/+1. Obtener un rasgo nuevo también puede mejorarlo mientras está fuera del juego.

> **Probado.** Las notas del parche 2.7 de la editora indican ambas partes. Lo contradice el recuerdo de un jugador: E220.　[Y29](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [E220](https://discord.com/channels/186207370303504384/186207370303504384/1209136244618170368)

### 803. Traicionar y Conspiración

**803.1** Después de jugar una acción con Traicionar, el jugador puede sacrificar una criatura propia para jugar esa acción de nuevo. Para la jugada repetida se eligen objetivos legales.

> **Probado.** Los artículos de la editora describen Traicionar. La elección de nuevos objetivos para la repetición no tiene aquí ninguna fuente directa.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [E517](https://web.archive.org/web/20181125164328id_/https://legends.bethesda.net/en/article/8wRqlkUnCgSoUMqCykmqs/the-elder-scrolls-legends-2-4-patch-notes)

> **Nota.** Traicionar se sigue ofreciendo cuando la propia acción llena tus calles (E456, E475).

**803.1a** La repetición de Traicionar está disponible una vez. La jugada repetida también cuenta como jugar una acción para las habilidades aplicables que sigan en juego.

> **Probado.** La editora limita la repetición a una vez. La parte sobre que cuenta como jugar una acción se apoya en la wiki y en jugadores.　[BT01](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [E11](https://en.uesp.net/wiki/Legends:Betray) · [E73](https://discord.com/channels/186207370303504384/620315959730765846/634413261168574484) · [E329](https://discord.com/channels/186207370303504384/186207370303504384/431457669111349249)

**803.1b** En la jugada repetida no se gasta magia. Un cambio de costo que se aplicaba solo a la primera jugada no pasa a la repetición; los cambios de costo vigentes para todas las acciones o todas las cartas sí se cuentan.

> **Deducido.** Se apoya solo en la wiki de referencia; no hay ninguna grabación.　[E11](https://en.uesp.net/wiki/Legends:Betray)

> **Nota.** Invención de Barilzar no puede Traicionar a tu última criatura (E517); desde 2.6 puedes sacrificar la única después de transformarla si hay una criatura enemiga (Y37).

**803.2** Conspiración exige que este jugador haya jugado antes otra carta en el mismo turno. La mera invocación de otra carta por un efecto no cumple esta condición.

> **Probado.** El glosario del cliente lo dice. Que una mera invocación no cuenta se extrae del parche 71 y de un jugador.　[N21](TESL_client_strings.txt) · [E515](https://web.archive.org/web/20201109013148id_/https://bethesda.net/community/topic/200032/game-update-71-patch-notes) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E324](https://discord.com/channels/186207370303504384/186207370303504384/432354625270841344)

> **Nota.** Balmora Puppeteer obtiene +1/+1 incluso cuando la carta que la invoca es la que activaría su Conspiración ese turno (E518).

### 804. Exaltar, Reforzar y Grito

**804.1** Al jugar una criatura con Exaltar, el jugador puede pagar el costo adicional indicado. Si lo hace, se aplica el efecto de Exaltar y la criatura obtiene el estado Exaltada.

> **Probado.** El glosario del cliente lo dice.　[N21](TESL_client_strings.txt) · [U22](https://en.uesp.net/wiki/Legends:Exalt) · [X11](https://legends-decks.com/archives/29387) · [E154](https://discord.com/channels/186207370303504384/186207622909788161/1298299007814205452)

**804.1a** Patriarca del Templo activa por separado el Exaltar de las criaturas aliadas sin el pago adicional normal. La condición de la protección de Vivec se comprueba según 104.4.

> **Deducido.** Los textos de las cartas solo se conocen por catálogos de cartas. Que no se necesita ningún pago se desprende de la redacción.　[PC06](https://tesl-decks.com/en/cards/temple-patriarch-qi) · [X11](https://legends-decks.com/archives/29387)

**804.2** Cada vez que se inflige daño al rival por separado aumenta un Reforzar aplicable durante este turno.

> **Probado.** El glosario del cliente y el parche 2.9 definen Reforzar; una grabación muestra dos golpes separados que dan dos pasos.　[H58](../en/TESL_Solo_2023.html) · [E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [H62](../en/TESL_Solo_2023.html)

> **Ejemplo.** Dos golpes de 20 de daño cada uno, de dos copias de Madre Noche, redujeron el costo de Botín de guerra en la mano de 5 a 4 y a 3: el total es menos 2 por dos veces que se infligió daño, no por cuarenta puntos de daño. Ambas reducciones se muestran después del inicio de la segunda activación (00:36,3 y 00:37,5). La atribución de cada paso a su propio golpe es una inferencia.

**804.3** Jugar un Grito sube el nivel de las demás copias de ese Grito. El nivel máximo es el tres.

> **Probado.** El glosario del cliente lo dice. El tercer nivel como el último se apoya en la wiki de referencia.　[N21](TESL_client_strings.txt) · [U23](https://en.uesp.net/wiki/Legends:Shouts)

### 805. Creciente, Menguante y Movilizar

**805.1** En el ciclo normal, Creciente está activo en los turnos impares y Menguante en los pares.

> **Probado.** Se indica en las notas del parche 2.11 de la editora.　[E519](https://web.archive.org/web/20190630020505id_/https://legends.bethesda.net/en/article/c4KdbrBH2EINvGELZT0An/the-elder-scrolls-legends-2-11-patch-notes) · [U21](https://en.uesp.net/wiki/Legends:Wax_and_Wane)

**805.2** Movilizar permite jugar un objeto en una calle vacía. Entonces se invoca un Recluta 1/1 que queda equipado con ese objeto. El jugador juega el objeto e invoca al Recluta.

> **Probado.** El parche 2.9 y un diario de desarrolladores lo indican.　[E518](https://web.archive.org/web/20190422050517id_/https://legends.bethesda.net/en/article/2WMbs0azgppc5NeSbbqGRZ/the-elder-scrolls-legends-2-9-patch-notes) · [E397](https://web.archive.org/web/20201107225742/https://legends.bethesda.net/en/article/5Tg22iag2BluIwDATa0QQB/alliance-war-developer-diary-making-mobilize)

> **Nota.** El tipo de criatura del Recluta depende de la carta con Movilizar que lo invoca (E397).

### 806. Caza del tesoro

**806.1** Caza del tesoro cuenta los robos adecuados en el turno del controlador de la criatura. La lista puede completarse a lo largo de varios turnos.

> **Probado.** El glosario del cliente lo enuncia.　[H58](../en/TESL_Solo_2023.html)

**806.2** La recompensa se concede una vez. Cuando la criatura sale del juego, el progreso acumulado se restablece.

> **Probado.** El glosario del cliente dice que la recompensa llega una vez; el parche 2.4 dice que salir del juego restablece el progreso.　[H58](../en/TESL_Solo_2023.html) · [Y36](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

**806.3** Si la primera carta de un mismo robo de dos cartas completa la lista, la recompensa se concede después de robar la segunda carta.

> **Probado.** Se indica en las notas del parche 1.69.0.　[T02](https://legends-decks.com/archives/30854)

### 807. Otros términos del cliente

**807.1** Las reglas de esta sección repiten las descripciones que el propio cliente da de términos que no tienen una sección propia. Son texto del cliente, no observaciones de comportamiento.

> **Deducido.** Una declaración editorial sobre la procedencia de las redacciones de la sección.　[E34](TESL_client_strings.txt)

**807.2** Montaje. El jugador elige una bonificación. Se otorga a la criatura con Montaje y a todos los factótums de la mano y el mazo de ese jugador.

> **Probado.** Texto del cliente. Una grabación muestra con Bedeviling Scamp una desviación que parece un error del cliente: E90.　[E34](TESL_client_strings.txt) · [E90](https://www.youtube.com/watch?v=3Bb6UcboK8k&t=4s)

**807.3** Indestructible. Una carta con Indestructible no se puede destruir ni devolver a la mano.

> **Probado.** Texto del cliente.　[E34](TESL_client_strings.txt)

**807.4** Pillaje. Realizar un Pillaje es destruir una runa aliada.

> **Probado.** Texto del cliente.　[E34](TESL_client_strings.txt)

**807.5** Sustituir. Se elimina una criatura de la partida y se invoca en su lugar una criatura nueva. La criatura nueva activa sus propias habilidades de Invocación, pero las demás cartas no responden a su invocación.

> **Probado.** El glosario del cliente lo dice íntegramente.　[N19](TESL_client_strings.txt) · [E34](TESL_client_strings.txt)

**807.6** Creada. Una carta creada es una carta puesta en la mano de un jugador que no procede del mazo de ese jugador. Véase 707.

> **Probado.** Texto del cliente.　[E34](TESL_client_strings.txt)

**807.7** Rasgos. Cuando un texto habla de rasgos en general, el cliente enumera Perforación, Carga, Absorción, Guardia, Letal, Reagrupación, Regeneración y Custodia. Para los objetos, la lista incluye además Movilizar.

> **Probado.** Texto del cliente.　[E34](TESL_client_strings.txt)

**807.8** Inmortal. El cliente tiene un estado con este nombre y la descripción “You can’t lose the game.” Según la wiki de referencia, la habilidad de Vivec da al jugador este efecto (H20). Véase 104.4.

> **Probado.** El nombre del estado y su descripción son texto del cliente. Que Vivec lo otorga se apoya en la wiki de referencia.　[E34](TESL_client_strings.txt) · [H20](https://en.uesp.net/wiki/Legends:Vivec)

**807.9** Invadir. Invadir es mejorar el Portal de Oblivion de nivel más alto del jugador. Si el jugador no tiene ningún Portal de Oblivion, se invoca uno en la calle derecha. Para los niveles del portal véase A-710.

> **Probado.** El glosario del cliente lo dice; el artículo de los desarrolladores del 27.09.2019 describe lo mismo.　[N23](TESL_client_strings.txt) · [E396](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [Y22](https://legends-decks.com/archives/29067)

> **Nota.** Un jugador dice que, con la calle derecha llena, el Portal de Oblivion se invoca en la calle izquierda (E209). Es un único comentario sin ninguna prueba; no se encontró ninguna grabación.

**807.9a** Si varios Portales de Oblivion del jugador tienen el mismo nivel más alto, Invadir mejora el portal de la calle situada más a la derecha; de varios de esos portales en una misma calle, el situado más a la izquierda.

> **Probado.** La publicación oficial del 21.11.2019 lo dice; se leyó en la vista incrustada de un mensaje de Discord. No se encontró ninguna grabación de la elección.　[E56](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539)

**807.10** Inspire. El archivo del cliente tiene un término Inspire con la misma descripción que Reagrupación (802.1). El glosario del cliente grabado en 2023 no lo incluye.

> **Probado.** Texto del cliente y una grabación del glosario. No está establecido si alguna carta del juego publicado tenía Inspire.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

**807.11** Frenesí. Según el archivo del cliente, una criatura con Frenesí debe atacar durante su turno o se destruye al final de ese turno. El glosario del cliente grabado en 2023 no incluye Frenesí.

> **Probado.** Texto del cliente y una grabación del glosario. No se encontró ninguna carta con Frenesí, y el comportamiento no se observó.　[N23](TESL_client_strings.txt) · [N24](../en/TESL_Solo_2023.html)

## Índice de términos

**Absorción** · 801.1　En el turno del controlador de la fuente, Absorción restaura a ese controlador salud igual al daño infligido por la fuente.

**Acción** · 302　Cuando se juega una acción, se ejecutan sus instrucciones. La invocación, el daño infligido, el robo y otros eventos indicados en ellas se comprueban por separado.

**Activación** · 304.2　Las habilidades con Activación se usan a elección del jugador. Una habilidad normal de este tipo puede usarse una vez en cada uno de los turnos propios del jugador si los usos necesarios están disponibles.

**Activación y resolución** · 602.2　La activación significa que se cumple la condición de la reacción. La resolución significa la aplicación de sus instrucciones.

**After** · 602.4　Indica que la reacción se resuelve después del evento nombrado. Los límites del evento se establecen para cada carta: para una respuesta de runa véase 703.4; para la jugada de una acción, 602.4a.

**Anillo de magia** · 106.3　Un jugador puede, una vez en cada uno de sus propios turnos, gastar un uso del Anillo de magia para obtener 1 de magia adicional durante ese turno. El anillo no ocupa un hueco de apoyo.

**Anulación de invocación** · 603.4a　La expresión del cliente para devolver una criatura del juego a la mano: el aviso “Anula la invocación de una criatura.” Para la Invocación de una criatura devuelta de este modo véase 603.4a.

**Apoyo** · 304　Un apoyo jugado ocupa uno de los cuatro huecos de apoyo de su controlador. No usa un hueco en ninguna de las calles.

**Arena** · 108.2　Un modo en el que el jugador forma, eligiendo carta a carta, un mazo de 30 cartas y juega una serie de partidas con él: Arena en solitario contra el ordenador, Duelo de arena contra otros jugadores. Conocido por la wiki.

**Asesinar** · 801.3　Para Asesinar, la criatura debe destruir a otra criatura en el turno de su controlador. Esa criatura puede ser aliada o enemiga. Una muerte fuera del combate también cuenta.

**Ataque** · 503　Una criatura con poder positivo normalmente puede atacar una vez en cada uno de los turnos de su controlador, a partir del primer turno de ese controlador después de la invocación.

**Atributos** · 105　Fuerza, Inteligencia, Voluntad, Agilidad, Resistencia.

**Calle de campo** · 402　La calle izquierda en una partida normal; la calle derecha es la Calle sombría. Cada jugador tiene su propio lado en cada calle.

**Calle sombría** · 402.4　Al entrar en la Calle sombría, una criatura sin Guardia normalmente obtiene Cobertura hasta el principio del siguiente turno de su controlador. Para elegir el objetivo de un ataque véase 503.3.

**Calle y hueco** · 402.2　Un lado de una calle admite cuatro criaturas. Para un jugador, una calle está llena si los cuatro huecos de su lado están ocupados.

**Carga** · 503.1a　Carga elimina la restricción de atacar en el turno de la invocación. Las restricciones sobre el objetivo y sobre el número de ataques permanecen.

**Carta doble** · 203.1　Una carta doble se cuenta como una sola carta en el mazo. Tras un robo normal, sus mitades pasan a ser cartas independientes en la mano.

**Caza del tesoro** · 806　Caza del tesoro cuenta los robos adecuados en el turno del controlador de la criatura. La lista puede completarse a lo largo de varios turnos.

**Cobertura** · 402.4　Protección contra ser elegido como objetivo de un ataque.

**Combate** · 504.3　Un intercambio de daño de combate prescrito por un efecto, sin gastar el ataque normal.

**Conspiración** · 803.2　Conspiración exige que este jugador haya jugado antes otra carta en el mismo turno. La mera invocación de otra carta por un efecto no cumple esta condición.

**Consumir** · 705.4　Con Consumir, la carta elegida se elimina de la pila de descartes del propio jugador. No hay una segunda destrucción.

**Control** · 102　En el lado de qué jugador está una carta en un momento dado.

**Convertirse** · 706.1　Con Convertirse se conservan el daño recibido, los objetos y los modificadores. Forma bestial es un tipo de Convertirse.

**Copia** · 706.2　Una copia de una carta no tiene ninguno de los cambios de características ni de los Rasgos añadidos del original. Sus demás propiedades, y cualquier excepción, las determina el efecto que copia. La invocación por nombre se rige por 200.2.

**Costo** · 106.4　Para pagar la jugada de una carta se usa el costo vigente, teniendo en cuenta los cambios. Una jugada gratuita está exenta del costo normal; véase 600.2.

**Creciente / Menguante** · 805.1　En el ciclo normal, Creciente está activo en los turnos impares y Menguante en los pares.

**Criatura** · 301　Una carta que, mientras está en juego, ocupa un hueco en el lado de su controlador en una calle. Véase 402.

**Curar** · 704.2　Curar elimina el daño dentro de la salud máxima actual de la criatura. Una penalización de características permanece.

**Custodia** · 800.1　Custodia impide la primera instancia de daño que recibiría la criatura, y desaparece. Las instancias de daño posteriores se comprueban por separado.

**Dar por perdida la partida** · 104.1a　Si un jugador da por perdida la partida, esta termina con la victoria del rival, sea cual sea la salud del jugador que abandona y con independencia de la protección de Vivec.

**Derrota** · 104.3　La derrota se produce con salud 0 o menos. Un robo de un mazo vacío sin runas intactas reduce la salud a cero. Para la protección de Vivec véase 104.4.

**Desterrar** · 705.3　Eliminación de una carta de la partida. Por sí mismo no cuenta como destrucción.

**Encadenamiento** · 704.4　Un Encadenamiento normal priva a la criatura de su siguiente oportunidad de atacar en su propio turno. Termina al final de un turno en el que la criatura haya perdido un ataque a causa de él. Un Encadenamiento permanente no se elimina cuando vence la duración normal.

**Equipar** · 601.3　Equipar une un objeto al portador. Un evento de jugada para un objeto solo se produce cuando se juega.

**Exaltar / Exaltada** · 804.1　Al jugar una criatura con Exaltar, el jugador puede pagar el costo adicional indicado. Si lo hace, se aplica el efecto de Exaltar y la criatura obtiene el estado Exaltada.

**Experiencia** · 502　Al final del turno, Experiencia comprueba si el jugador jugó al menos una carta de tipo Acción, Objeto o Apoyo durante ese turno.

**Forma bestial** · 703.3　Un tipo de Convertirse. Cuando se destruye una runa enemiga, una Forma bestial aplicable cambia a la criatura antes de la respuesta mediante Profecía. Véase 706.1.

**Frenesí** · 807.11　Según el archivo del cliente, una criatura con Frenesí debe atacar durante su turno o se destruye al final de ese turno.

**Fuente** · 603　La fuente de una habilidad es la carta a la que pertenece la habilidad. El objetivo es el objeto o jugador elegido para el efecto. La carta que causó el evento y la fuente de la habilidad que reacciona pueden ser distintas.

**Grito** · 804.3　Jugar un Grito sube el nivel de las demás copias de ese Grito. El nivel máximo es el tres.

**Guantelete** · 108.5　Un evento temporal con sus propias reglas para los mazos o las calles. Conocido por la wiki y por los anuncios de los eventos.

**Guardia** · 503.4　Restringe la elección del objetivo de un ataque en la calle del atacante.

**Herida** · 704.1　Una criatura puede quedar en estado Herida por daño o por un modificador de salud negativo. Salir del juego elimina Herida.

**Hurto** · 801.2　Hurto se activa cuando una criatura con Hurto inflige daño al rival, incluso fuera de un ataque o mediante Perforación. El daño a una criatura por sí solo no basta.

**Indestructible** · 807.3　Una carta con Indestructible no se puede destruir ni devolver a la mano.

**Inspire** · 807.10　Un término del archivo del cliente con la misma descripción que Reagrupación (802.1).

**Invadir** · 807.9　Invadir es mejorar el Portal de Oblivion de nivel más alto del jugador. Si el jugador no tiene ningún Portal de Oblivion, se invoca uno en la calle derecha.

**Invocación** · 601　La invocación de una criatura, o la etiqueta de una habilidad que se ejecuta al invocar.

**Jugar** · 600　La jugada de una carta. Para la diferencia con una invocación véase 601.

**Letal** · 800.2　Letal destruye a una criatura a la que una fuente con Letal ha infligido daño. Si todo el daño se impide, Letal no destruye al objetivo.

**Magia** · 106　La magia actual determina cuánta magia puede gastar el jugador ahora. La magia máxima determina la restauración normal de la magia actual.

**Maldición** · 704.3　Una penalización activa por una Maldición permanece cuando Regeneración restaura la salud. Las reglas no tienen una sección aparte sobre Maldición.

**Mano** · 700.2　El límite normal de la mano es de diez cartas. Un jugador normalmente juega cartas desde la mano; véase 401.2.

**Mazo** · 201.1　Un mazo construido normal tiene de 50 a 100 cartas. Para robar del mazo véase 700; para un mazo vacío, 701.

**Montaje** · 807.2　El jugador elige una bonificación. Se otorga a la criatura con Montaje y a todos los factótums de la mano y el mazo de ese jugador.

**Movilizar** · 805.2　Movilizar permite jugar un objeto en una calle vacía. Entonces se invoca un Recluta 1/1 que queda equipado con ese objeto. El jugador juega el objeto e invoca al Recluta.

**Movimiento** · 402.5　Cuando una criatura se mueve, se saca de la calle que ocupa y se coloca en la otra calle.

**Objetivo** · 603.1　Un objeto o jugador elegido para que se le aplique un efecto.

**Objeto** · 303　Cuando se juega un objeto de la forma normal, el jugador elige una criatura que cumpla las condiciones y la equipa con ese objeto. El portador obtiene los cambios indicados. Para jugar un objeto en una calle vacía con Movilizar véase 303.3.

**Perforación** · 800.3　Cuando una criatura atacante con Perforación inflige daño a una criatura, el exceso sobre la salud restante del objetivo se inflige a su controlador.

**Pila de descartes** · 401.3　La pila de descartes contiene las cartas puestas allí por destrucción, por descarte desde la mano y por otros movimientos especificados. Para Desterrar y Consumir véase 705.

**Poder** · 202.1　El poder de una criatura determina su daño de combate normal. En la notación +X/+Y, el primer valor se refiere al poder; véase 202.3.

**Portador** · 303.2　La criatura equipada con un objeto. El portador obtiene los cambios indicados en características, rasgos y habilidades.

**Profecía** · 703　Cuando un jugador roba una carta con Profecía por la destrucción de una runa, puede jugarla inmediatamente sin costo. Si no lo hace, la carta normalmente se queda en la mano.

**Reagrupación** · 802.1　Cuando una criatura ataca, cada Reagrupación que tenga da +1/+1 a una criatura al azar de la mano del controlador. Si solo hay una criatura en la mano, esta recibe todas esas mejoras.

**Reforzar** · 804.2　Cada vez que se inflige daño al rival por separado aumenta un Reforzar aplicable durante este turno.

**Regeneración** · 704.3　Regeneración restaura la salud al principio del turno del controlador. Una penalización activa por una Maldición permanece.

**Robar** · 404.1　Cuando alguien se apropia de una criatura en juego, cambia su controlador. Apropiarse de una carta del mazo la lleva a la mano de quien se apropia; véase 404.2.

**Robo** · 700　En un robo normal, el jugador toma la carta superior de su mazo. Si el mazo está vacío, se aplica 701.

**Runas** · 702　Los umbrales iniciales de runa son 25, 20, 15, 10 y 5 de salud. Cuando la salud baja hasta un umbral o por debajo de él, se destruye la runa intacta correspondiente.

**Sacrificio** · 705.2　Con Sacrificio, el jugador destruye su propia carta. Si una criatura con Último aliento se destruye de este modo, se aplica 705.1.

**Salud** · 202　Para una criatura, cuánto daño más puede soportar; véase 202.1. Para un jugador, la salud determina la derrota (104.3) y los umbrales de runa (702).

**Silencio** · 704.5　Silencio elimina habilidades, objetos, modificadores de características, Cobertura y Encadenamiento. No cura el daño; para una bonificación de salud perdida véase 704.5c.

**Sin cartas** · 701　Si un jugador debe robar una carta de un mazo vacío y tiene una runa intacta, se destruye una runa intacta.

**Temporizador de turno** · 107　El límite de tiempo de un turno. Para un jugador desconectado y el abandono automático véase 107.4 y 104.1b.

**Traicionar** · 803.1　Después de jugar una acción con Traicionar, el jugador puede sacrificar una criatura propia para jugar esa acción de nuevo. Para la jugada repetida se eligen objetivos legales.

**Transformar** · 706.3　Con Transformar, la criatura anterior es sustituida por una nueva sin los objetos ni modificadores anteriores. Si la nueva criatura tiene Invocación, esa habilidad se ejecuta.

**Último aliento** · 705.1　Una habilidad que se activa cuando se destruye una criatura que la tiene.

**Única** · 201.3　Un límite de una copia de la carta al construir un mazo.

**Veterano** · 802.2　Veterano concede su bonificación después del primer ataque si la criatura ha sobrevivido a él.

**Victoria** · 104.2　La partida termina por la derrota del rival, porque el rival la da por perdida o por un efecto que concede directamente la victoria.

**When** · 602.3　When vincula una reacción al evento nombrado. Esta palabra no establece un orden único para todas las cartas. Para una runa véase 703.3; para una acción, 602.4b y 602.4c; para Custodia, 602.6.

## Apéndice A · Fuentes y análisis

Apéndice de referencia. Los números se conservan para compararlos con ediciones anteriores. Las observaciones, explicaciones, cálculos y propuestas de verificación no son reglas por sí mismos.

### 101 · Mazo normal

Para una partida normal con un mazo ya preparado, toma de 50 a 100 cartas. Normalmente hay disponibles hasta dos atributos y cartas neutrales. Se permiten hasta tres copias de una carta, y una de una carta Única. El límite se aplica a la composición del mazo cuando empieza la partida.

**Regla**　[B02 · Official](https://bethesda.net/zh-TW/news/introduction-to-deck-building) · [B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 102 · Tres atributos

Una carta con tres atributos desbloquea esa combinación para todo el mazo. El tamaño mínimo pasa a ser 75 y el máximo sigue siendo 100. Esta regla se aplica desde Houses of Morrowind. El artículo introductorio de UESP todavía describe el primer sistema de dos colores.

**Regla**　[B03 · 1.71 announcement](https://bethesda.net/zh-CN/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [U01 · Patch](https://en.uesp.net/wiki/Legends:Patch) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started)

### 103 · Inicio y cambio de cartas robadas

Cada jugador tiene 30 de salud y tres cartas iniciales. Se puede sustituir cualquier número de ellas, incluidas las tres. Cada jugador roba una carta al principio de su primer turno, incluido el jugador que empieza.

**Regla**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 104 · La magia y el anillo

La magia máxima normal crece en uno por turno hasta 12, y la magia actual se restaura hasta el máximo. Las cartas pueden subir la magia máxima por encima. La magia sobrante no se conserva. El segundo jugador tiene el Anillo de magia con tres usos. Puede gastar uno por turno para obtener un punto de magia adicional durante ese turno. El anillo no ocupa un hueco de apoyo.

**Regla**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [B01 · Official](https://bethesda.net/ja-JP/news/january-dev-update-who-goes-first)

### 105 · Condición de victoria

En una partida normal, el resultado lo determina 104. Reducir la salud es un camino hacia la victoria. Una discusión de 2020 describe una victoria mediante Une a las casas con Vivec presente. En 2023, el autor de la pregunta retiró a Vivec antes de la jugada, y otro comentarista informó de una comprobación con Vivec. Para Jarl Balgruuf existen el texto de la carta, informes de 2018 de un jugador que probó la pareja y de un jugador que perdió una partida contra Jarl Balgruuf (H80, H81), y una declaración directa de la wiki de referencia UESP del 18.08.2019, donde Jarl Balgruuf, Une a las casas y ¡Se está acabando el tiempo! se nombran como victorias contra las que Vivec no protege. No hay ninguna grabación de una victoria de Jarl Balgruuf contra Vivec, y el episodio de Une a las casas no la sustituye.

Contraste · [W01](https://tesl-decks.com/en/cards/unite-the-houses-rh) · [W02](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [W03](https://www.reddit.com/r/elderscrollslegends/comments/cxybhy/) · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/)

**Regla**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H24 · Time is Running Out!](https://en.uesp.net/wiki/Legends:Time_is_Running_Out!)

### 201 · Cuatro tipos de carta

Una Criatura pone una criatura en juego. Una Acción ejecuta un efecto de un solo uso. Un Objeto equipa a una criatura. Un Apoyo permanece en su hueco de apoyo y actúa según su texto. Cada jugador tiene hasta cuatro apoyos. Una habilidad normal de Activación puede usarse una vez por turno, con sujeción a los usos restantes.

**Regla**　[U03 · Card Types](https://en.uesp.net/wiki/Legends:Card_Types) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 202 · Calles y huecos libres

El tablero estándar consta de la Calle de campo a la izquierda y la Calle sombría a la derecha. Cada jugador tiene cuatro huecos en cada calle. Al jugar manualmente una carta en una calle llena, puedes sacrificar una criatura propia. La invocación automática por un efecto se trata por separado. Véase 605.4.

**Regla**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [A03 · 1.68.0](https://legends-decks.com/archives/31059)

### 203 · Cobertura y Guardia

En la Calle sombría, una criatura que ha entrado sin Guardia normalmente obtiene Cobertura durante un turno. Para Transformar y el cambio de control véase A-307. Una criatura con Cobertura no puede ser atacada, pero sigue siendo objetivo de acciones y habilidades si su texto permite ese objetivo. Guardia protege su calle. Mientras haya una Guardia enemiga disponible, un atacante de esa calle debe elegir una Guardia adecuada. Una Guardia no obtiene Cobertura.

**Regla**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes) · [D06 · various](https://legends-decks.com/archives/29299)

### 204 · Robar y la pila de descartes

Cuando Robar toma una criatura, esta normalmente pasa al lado de quien se apropia de ella, en la misma calle. Si no hay hueco, véase A-208. Cuando alguien se apropia de una carta del mazo de otro jugador, la carta se pone en su mano. Si se destruye una carta de la que alguien se ha apropiado, va a la pila de descartes de quien se apropió de ella. Anulación de invocación ordena devolver la carta a la mano de su propietario. Para el caso concreto de una apropiación seguida de un regreso véase B-904.

El 01.05.2023, los jugadores discutieron cómo sale del juego una Abominación formada a partir de dos criaturas robadas: uno sostenía que sus partes van a las pilas de descartes de sus antiguos propietarios, otros dos que va a la pila de descartes como una sola Abominación; una prueba rápida de uno de ellos mostró una sola Abominación en su propia pila de descartes, pero ella misma exceptuó los robos, de modo que no resuelve el caso de las criaturas robadas (E426). Las capturas de pantalla muestran una sola carta de Abominación con ambas partes nombradas en su texto emergente y ningún segundo componente aparte en la parte visible de la lista de descartes. Uno de ellos dijo que Mecinar, sin criaturas en los mazos, da una Abominación 1/1 con cifras erróneas (E427). En septiembre de 2023, un jugador vio que unos orbes seguían mejorando a un Coloso robado, lo que se explicaba por su vínculo con esa criatura en particular (E433).

**Regla**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [E426 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1102652166524637255) · [E427 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1173674851354026057) · [E433 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1156971629931397181)

### 205 · Destrucción, sacrificio y eliminación

Cuando una criatura muere normalmente, va a la pila de descartes. Sacrificio destruye tu propia carta. Último aliento reacciona a la destrucción. Desterrar elimina una carta de la partida. Consumir elimina una carta elegida de tu pila de descartes. Estos eventos no deben sustituirse entre sí al leer una condición.

**Regla**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U18 · Consume](https://en.uesp.net/wiki/Legends:Consume) · [D06 · various](https://legends-decks.com/archives/29299)

### 206 · Cambio de forma y sustitución

Cuando una criatura experimenta Convertirse, se conservan el daño recibido, los objetos y los modificadores. Forma bestial es un caso especial de Convertirse. Cuando una criatura experimenta Transformar, una nueva criatura con su propia Invocación ocupa el lugar de la anterior, sin los objetos ni modificadores de su predecesora. Para la copia, contrasta la operación con el texto de la carta (A-211). La salida, la sustitución y la muerte normal pueden provocar reacciones distintas (A-210).

**Regla**　[U11 · Change](https://en.uesp.net/wiki/Legends:Change) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form) · [D06 · various](https://legends-decks.com/archives/29299)

### 207 · Cartas dobles

En el mazo, la pareja cuenta como una sola carta. Una vez completado un robo normal, hay dos mitades independientes en la mano. Si el efecto que obtuvo la carta aún continúa, ambas mitades pueden recibir un mismo modificador o ir juntas a la pila de descartes. Véanse A-212–A-213 y A-512.

En octubre de 2024, una jugadora informó de que una carta doble con Profecía se niega a entrar en juego (E434). Su captura de pantalla muestra la carta sostenida, en su propio turno, sobre su calle, que ya tiene cuatro criaturas; la calle llena probablemente explica la negativa, y no se demuestra ningún fallo.

**Regla**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [E434 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1291870157257441330)

### 208 · Robar cuando no hay huecos suficientes

En 2.2.1 se corrigió el robo desde calles llenas para Miraak, Arresto, Voluntad de Mecinar y Traición de Chodala. Si tu lado de la calle correspondiente está lleno y el de la calle vecina está libre, los jugadores informan de un movimiento hacia ella. Para Depredador alfa se describe una activación por el movimiento. Un caso distinto es el Último aliento de Euraxia Tharn. Cuando los huecos de apoyo del controlador anterior están llenos, el autor de un experimento informa de que el apoyo se quedó con quien se había apropiado de él. Comprueba los huecos en el momento de volver a apropiarse de él.

Para el cliente antiguo (anterior a 2.0, de Dire Wolf) hay otros dos relatos, sin grabaciones: con su propia calle llena, Voluntad de Mecinar movió la criatura robada a la otra calle y esta se quedó allí después de regresar (E326); Miraak no podía robar hacia una calle llena aunque hubiera sitio en la otra (E336).

El parche 2.15 tiene una línea oficial para un caso en 2.x: “When Euraxia Tharn steals a creature from the right lane, that creature is now properly put into the left lane if the enemy’s right lane is full.” (Y39). La línea no dice de quién es el lado al que se refiere “enemy”, ni si esto cuenta como un movimiento.

Ya en la beta de 2016, jugadores del cliente antiguo (de Dire Wolf) escribieron que Miraak no robaba hacia una calle llena y no ofrecía ningún sacrificio (E364). No hay grabación.

**Observación**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [X13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gh1jvg/) · [X23 · Catalogue](https://tesl-decks.com/en/cards/apex-predator-wz) · [V20 · YouTube](https://www.youtube.com/watch?v=-sbWExmwa9Q&t=230s) · [X14 · Catalogue](https://legends-decks.com/archives/31033) · [V21 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=102s) · [E326 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/403341818491568128) · [E336 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/350698350946942977) · [E364 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/222476060237889536)

### 209 · Qué se conserva tras salir del juego

Desde 2.2.1, el estado Herida se elimina cuando una criatura sale del juego. No uses el estado Herida anterior para una nueva comprobación tras el regreso. El parche confirma por separado que una criatura que acaba de ser sacrificada puede devolverse cuando Nigromante del Gusano Negro, Nigromante odirniran y Araña mecánica se juegan en una calle llena, si se cumplen las condiciones de la habilidad correspondiente. Con una única carta apta, Nigromante odirniran la invocó sin ventana de elección en una grabación de 2018 (E118).

Para los objetos solo hay respuestas de jugadores de abril de 2018: Mentor’s Ring no vuelve a la mano cuando su portador es devuelto mediante De milagro (E86). No hay grabación.

Jugadores del cliente antiguo (anterior a 2.0, de Dire Wolf) también escribieron en septiembre de 2017 que una criatura cuya invocación se anula pierde su objeto, que va a la pila de descartes (E333). Sin grabación.

**Parche**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E118 · YouTube](https://www.youtube.com/watch?v=dpj-nXXpp7k&t=771s) · [E333 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/361251543405821952)

### 210 · Cuándo una sustitución no cuenta como salida para una habilidad

En una discusión del 13 de octubre de 2019, los jugadores describieron que aparecía un Umaril adicional al Transformar. El parche 2.15, del 31 de octubre, excluye expresamente este resultado. Según 2.7, Mansión encantada no cuenta las transformaciones al calcular su mejora. En 2.11 se corrigió una marca falsa en el historial sobre la muerte del objetivo de Portador de pesadillas. Para Una nueva era, Anulación de invocación y Transformar, comprueba los distintos casos.

**Parche**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH)

### 211 · Copia, invocación por nombre y recuperación de objetos

Para Dopplegänger, los jugadores describen una copia base sin los objetos del objetivo. En 2.12, cinco cartas, entre ellas Beata dorada, recibieron una redacción sobre invocar una carta por su nombre en lugar de crear una copia. Para Maestro de armas tras Renacimiento oscuro, el parche 2.7 garantiza por separado el acceso a los objetos anteriores para volver a equiparlos. Que los objetos vuelvan a verse no demuestra todavía que la propia copia herede los objetos.

**Inferencia**　[Y23 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bpp3re/) · [Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 212 · Un efecto de robo, dos mitades

Participantes de dos discusiones informan de que Juramentado de la Alianza, cuando se cumplen ambas condiciones, mejora las dos mitades de Capa y Daga. Cuando Noble élitro y Rocío alquímico se roban mediante Recluta del gremio de ladrones, un jugador describe una comprobación del costo combinado de 8 y un descuento de 1 para cada mitad. Esto es coherente con que la pareja se procese antes de dividirse. A partir de los números finales no puede descartarse que el modificador se transfiera a ambas mitades en la división.

**Observación**　[Y24 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bn2kam/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 213 · Descartar una pareja y revelar la carta restante

Para el Hurto de Ladrona perspicaz, un jugador informó de que, en el paso del descarte, Maníaco y Mutación maníaca recién robados todavía formaban una sola opción de elección. Tras la división es posible descartar una mitad. En 2.14 se corrigió la revelación de la otra mitad cuando se juega la primera; en 2.15 se corrigió lo mismo para el caso en que la primera se descarta mediante Jugadora de Cornerclub o Conspirador palaciego. Estas dos correcciones se refieren a la visibilidad de la información para el rival.

**Observación**　[Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 214 · Umaril tras De milagro

Informes de 2019 y 2020 describen el regreso del propio Umaril de la mano al juego. El autor del segundo informe precisó que, tras De milagro, la criatura pasó de la mano a la otra calle, en estado Silenciado. No quedó ninguna copia en la mano. Esto distingue un regreso de la creación de una copia adicional. Para Transformar se aplica A-210. Para Una nueva era, X05 trata de la criatura de otro jugador y de una zona de destino distinta.

**Observación**　[Y17 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dhbgq8/) · [Z13 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 215 · Regreso y copia de Umaril

Renacimiento oscuro crea expresamente una copia. Por tanto, cuando se sacrifica a Umaril, su propio regreso y la creación de una copia son compatibles. Según un informe del 8 de octubre de 2019, el jugador obtuvo un Umaril adicional. Para Ilusionista de Hibernalia, el texto promete el regreso de la criatura que desapareció. En el informe de ese mismo jugador, Umaril apareció en estado Silenciado en la otra calle, y al final del turno no apareció una segunda copia. En el episodio de TES MEISTERS del 1 de marzo de 2020, el presentador también informa de la ausencia de una segunda copia (V36). La corrección de 2.15 se refiere a Transformar. Una comprobación fotograma a fotograma de ese episodio muestra que Umaril aparece de inmediato en la otra calle y que no aparece un segundo al final del turno; un segundo Illusionist sobre ese Umaril no lleva nada a la otra calle, y Umaril regresa a su propia calle al final del turno (E128). Una grabación de 2019 con Cast Into Time muestra el mismo movimiento a la otra calle (E125).

**Observación**　[K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [K15 · Catalogue](https://tesl-decks.com/en/cards/winterhold-illusionist-rT) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V36 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=165s) · [E128 · YouTube](https://www.youtube.com/watch?v=FbQz5Pf8n4g&t=193s) · [E125 · YouTube](https://www.youtube.com/watch?v=vWAb_HEfJqc&t=43s)

### 301 · Principio del turno

La mejora de objeto de Maestro espadero llega antes del robo normal. El propio robo normal precede a los efectos de principio del turno que añaden cartas a la mano. Para Regeneración se conoce la fase, pero estas correcciones no fijan su posición respecto al Maestro espadero.

**Parche**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [B11 · 2.2.1](https://legends-decks.com/archives/30659) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 302 · Jugada y resultado

Distingue Jugar, Invocación y Equipar. Una criatura puede aparecer por la habilidad de otra carta. Ha sido invocada, pero el jugador no ha jugado necesariamente esa carta. Asimismo, equipar un objeto mediante un efecto no es lo mismo que jugar un objeto. No cuentes automáticamente tales eventos para las condiciones de Jugar.

**Regla**　[B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 303 · Ataques y acciones

En tu turno puedes jugar cartas con la magia disponible y atacar con las criaturas preparadas. El orden de las distintas decisiones importa. Por ejemplo, para que Forma bestial se active cuando se destruye una runa, pon primero en juego una criatura con este efecto. Profecía crea una oportunidad aparte de jugar una carta durante el turno de otro jugador.

**Regla**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 304 · Final del turno

Experiencia comprueba si el jugador jugó al menos una Acción, un Objeto o un Apoyo en su turno. La bonificación se aplica al final del turno. Tres cartas adecuadas en un turno no dan por sí solas tres activaciones de una misma habilidad de Experiencia. Equipar mediante un efecto sin jugar un objeto no cumple la condición. Un regreso al final del turno puede llegar demasiado tarde para otra habilidad de final del turno. En septiembre de 2018 un jugador explicó que Tel Vos Magister, devuelto por Ilusionista de Hibernalia, no da Custodia en ese mismo final del turno, porque reaparece solo después de él (E25). No hay grabación.

**Regla**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [E25 · Steam](https://steamcommunity.com/app/364470/discussions/0/1734338354736797104/)

### 305 · Orden dentro de Experiencia

Desde el parche 2.12, la habilidad de Pico de oro de la Liga de los gremios se procesa antes que las habilidades de Caballero de la Liga de los gremios y Sanguinaria de la Liga de gremio. El orden relativo de estas dos últimas no se indica en esta entrada.

**Parche**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 306 · Calles especiales

Al principio de su turno, el jugador que controla la criatura con mayor poder en Demencia inflige 3 de daño al rival. En Manía se comprueba la mayor salud, y la recompensa es una carta. Estas condiciones sustituyen la propiedad normal de la calle. Para valores iguales no hay aquí ningún dictamen. Para interacciones concretas de otras calles véase A-308.

**Regla**　[U05 · Lanes](https://en.uesp.net/wiki/Legends:Lanes)

### 307 · Cobertura al cambiar de estado y de control

Desde 2.3, Transformar en la Calle sombría no vuelve a conceder Cobertura por sí mismo. En 2.11, el intercambio de Pico de oro de la Liga de los gremios al final del turno es ilustrativo. Al llegar a la Calle sombría, Pico de oro obtiene Cobertura y la pierde inmediatamente al principio del turno del nuevo controlador. La ausencia del icono en la posición final no demuestra que no se concediera Cobertura.

**Parche**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes)

### 308 · Monasterio y Locura

En Monasterio, una criatura con Absorción que muere por el golpe de respuesta no recibe el +1/+1 salvador antes de la muerte, según la corrección de 2.7. En Locura, desde 2.14, el Hurto de una criatura con costo 12 lleva a un Gigante antiguo con costo 13. Es posible un nuevo aumento del costo. La regla de Locura no determina el comportamiento de la Calle sombría normal.

**Parche**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 309 · Delphine la Posadera y los Dragones invocados por un efecto

Primero determina qué jugó el jugador. Según dos discusiones, la aparición de un Dragón mediante Reanimar o el efecto de Alduin, y la aparición de Autómata reflexivo mediante Ataque de Viejo Salado, no transformaron a Delphine. La jugada del propio Alduin como Dragón sería un evento distinto. Estos casos ponen a prueba la condición de Jugar. El parche 2.4 indica por separado el momento After para Delphine y el Cantor de Akatosh. Probar ese momento requiere jugar una carta adecuada en la que el orden cambie el resultado.

**Observación**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [K01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/daryt4/) · [K02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e0vsgz/)

### 401 · Derecho a atacar

Una criatura normal con poder positivo ataca una vez en cada uno de los turnos de su controlador, a partir del turno posterior a su aparición. Carga le permite atacar de inmediato. Encadenamiento le hace perder un ataque. El objetivo es el rival o una criatura enemiga disponible en la misma calle. Véase A-203.

**Regla**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle) · [D06 · various](https://legends-decks.com/archives/29299)

### 402 · Daño y Combate

Cuando se ataca a una criatura, ambos participantes se infligen mutuamente daño igual a su poder. Cuando se ataca a un jugador, el jugador recibe el daño. Combate también provoca un intercambio de daño. La mera presencia de un intercambio no demuestra todavía que se cumpla la condición “attacks”. Para Perforación durante un Combate hay una instrucción aparte. Una grabación de 2019 no muestra ningún exceso al jugador cuando a una criatura con Perforación se la obliga a un Combate en el turno de su rival (E137).

**Regla**　[U04 · Creatures](https://en.uesp.net/wiki/Legends:Creatures) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [E137 · YouTube](https://www.youtube.com/watch?v=Ofz1x2rDP3U&t=267s)

### 403 · Custodia y Letal

Custodia impide el primer daño y desaparece. Letal destruye a una criatura a la que la fuente haya infligido daño de hecho. Si Custodia absorbe todo el daño, este golpe no da a Letal motivo para destruir a la criatura protegida.

**Inferencia**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 404 · Perforación

Al atacar, el exceso sobre la salud restante del objetivo lo recibe el rival. Al defender, este traslado no se aplica. Letal no reduce a uno el umbral de cálculo. Custodia en la criatura que defiende absorbe el golpe por completo. El daño trasladado puede activar Hurto y destruir una runa.

**Regla**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough)

### 405 · Absorción y Hurto

Absorción restaura al jugador salud igual al daño infligido por la fuente en el turno de ese jugador. Hurto puede activarse por cualquier daño de esta criatura al rival, incluidas Perforación y el daño fuera de un ataque (véase A-810). El daño infligido solo a una criatura no cumple por sí mismo Hurto. Algunas cartas pueden activar expresamente la habilidad de otro modo.

**Regla**　[D06 · various](https://legends-decks.com/archives/29299) · [U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 406 · Reagrupación, Asesinar y Veterano

Reagrupación al atacar da +1/+1 a una criatura al azar de la mano y puede producirse varias veces. Asesinar exige destruir a otra criatura en tu turno. Veterano exige sobrevivir al primer ataque y concede la bonificación después de él. La muerte antes de la comprobación de supervivencia descarta Veterano.

**Regla**　[U13 · Slay](https://en.uesp.net/wiki/Legends:Slay) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U15 · Rally](https://en.uesp.net/wiki/Legends:Rally)

### 407 · Muerte en el curso de un efecto

Para Señor de Garra Nocturna, Asesinar se activa igualmente si muere a la vez que su víctima. Para Líder de la manada, cuando muere durante Hurto mediante Perforación o Lugarteniente de skooma, Lobezno aparece igualmente. Ambos resultados están registrados para estas cartas. Véase también A-607.

Un jugador escribió en noviembre de 2019 que, cuando Cicero y la criatura que destruye mueren ambos y ambos tienen Asesinar, las dos habilidades se activan (E74). No hay grabación.

**Parche**　[B10 · 1.65](https://legends-decks.com/archives/30437) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 408 · Heridas y curación

El daño recibido y un modificador de salud negativo pueden dar el estado Herida. Curar elimina el daño hasta el máximo actual. Regeneración lo hace al principio del turno del controlador. Ambos dejan la reducción de características por una Maldición.

**Regla**　[U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal) · [U10 · Regenerate](https://en.uesp.net/wiki/Legends:Regenerate)

### 409 · Silencio

Silencio elimina habilidades, objetos, modificadores de características, Cobertura y Encadenamiento. Por sí mismo no cura el daño normal. Si se elimina una mejora positiva de salud, véase B-906. Cuando se conceden rasgos y Silencio a la vez, primero se conceden los rasgos y después se aplica Silencio. Esta es una corrección aparte de 1.69.

**Regla**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 410 · Duración de Encadenamiento

Un Encadenamiento normal priva a una criatura de su siguiente ataque. Cuando la duración importe, lee la carta concreta: por ejemplo, Arresto aplica un Encadenamiento permanente.

**Regla**　[U24 · Shackle](https://en.uesp.net/wiki/Legends:Shackle)

### 411 · Hurto y Veterano con una runa destruida

Según informes de los jugadores, Hurto por daño al rival se resuelve antes de la respuesta de runa. Para Veterano se describe el resultado contrario. Precursor del Pacto destruye una runa en su primer ataque y muere por Relámpago salido de Profecía. Según el informe de un participante, el jugador no obtiene la copia adicional. Para descartar otras razones de la ausencia del robo hacen falta espacio en la mano y una copia más en el mazo. De este informe no puede inferirse un orden único para todas las habilidades When y After. Una grabación de abril de 2021 muestra que el marcador de Veterano permanece mientras hay una Profecía pendiente (E136); no muestra si quedaba una copia en el mazo.

**Observación**　[T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ezme8m/) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [X20 · Catalogue](https://tesl-decks.com/en/cards/forerunner-of-the-pact-sX) · [E136 · YouTube](https://www.youtube.com/watch?v=mfWefjLHoAw&t=694s)

### 412 · Daño mortal y una mejora posterior

En 2.2.1 se establece expresamente para Dragón inmortal que el daño de combate mortal se procesa antes de la mejora de +5/+5. Si el daño original es mortal, esta mejora no salva al Dragón. El mismo parche excluye las activaciones de Asesinar por destruir un apoyo y por descartar cartas. Para Santuario de la Hermandad y Destiladora de Bosque Negro se señala una corrección relativa a la muerte del que mata, pero no se revela el resultado exacto. En 2.12.1 se corrigió un caso aparte: mientras haya en juego un Lugarteniente de skooma aliado, el Hurto de Destiladora de Bosque Negro se activa si esta muere durante Asesinar.

**Parche**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [U13 · UESP](https://en.uesp.net/wiki/Legends:Slay) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1)

### 413 · La Custodia del jugador y Embajada de Thalmor

Para Tormenta de hielo con Ancano presente, el daño que exceda la salud de varios objetivos puede afectar al jugador. En un experimento con la Custodia del jugador, el autor informa de que parte del daño la atravesó. En otro experimento, con Embajada de Thalmor, el jugador no recibió daño. El apoyo prohíbe el daño de acciones. Custodia protege contra una instancia de daño. Para saber el número exacto de golpes separados se necesitan los valores de cada paso.

**Observación**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [V22 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=220s) · [V24 · YouTube](https://www.youtube.com/watch?v=4suuDm8U6_k&t=106s) · [X22 · Catalogue](https://tesl-decks.com/en/cards/thalmor-embassy-ql)

### 414 · Autodestrucción y Asesinar

Desde 2.8, una criatura que se destruye a sí misma no activa su Asesinar. En una muerte mutua, comprueba por separado la muerte de la otra criatura (A-407). Para Ballesta de mercurio y Espada del infierno, el propio portador se tiene en cuenta al elegir el objetivo. Por ejemplo, un Dragón enemigo con un objeto así no elude la protección de Delphine la Gran Maestra. Una grabación de 2025 muestra la ganancia de Dawnfang contada seis veces por criaturas que murieron después de que su portador hubiera sido sacrificado (E111).

**Parche**　[Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [B10 · Patch archive](https://legends-decks.com/archives/30437) · [E111 · YouTube](https://www.youtube.com/watch?v=QaTMhM5xX-s&t=8645s)

### 415 · Invulnerabilidad y objetivos disponibles

En 2.6 se corrigió la selección de criaturas y jugadores con inmunidad al daño para ataques y efectos que solo infligen daño. En 2.7, las cartas temporalmente invulnerables quedaron excluidas de los objetivos de daño aleatorio. Desde 2.11, cuando Asesino de magos es la única criatura, está prohibido jugar Tormenta de hielo, Tormenta de fuego, Quemar y saquear, Estallido flamígero, Llamas del Traidor y El Año Rojo. Comprueba por separado el alcance de la inmunidad y la presencia de otros objetivos.

En mayo de 2023 unos jugadores señalaron de pasada que una acción de tormenta no puede jugarse con el tablero vacío, aunque un rayo sí puede dirigirse a uno mismo (E441). Es una conversación y no una prueba.

Para una carta esto figura en las notas del parche: desde 2.10 “Debilitate can no longer be played while the board is empty.” (E555).

**Parche**　[Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y30 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [E441 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1108340870295605268)

### 416 · Cuando su propio Último aliento mata a una criatura devuelta

Un Señor de Garra Nocturna 8/8 ataca a un Archimago de Indoril 6/6. Tras el intercambio, al Señor le quedan 2 de salud. Según el informe, Asesinar devuelve al Archimago en el lado del Señor. Entonces el Último aliento del Archimago muerto inflige 6 de daño al lado del Señor, incluido el Archimago devuelto. Su segunda muerte inflige 6 de daño de vuelta a sus antiguos aliados de la misma calle. Si la primera oleada hubiera terminado antes de la invocación, no habría podido matar al Archimago devuelto. La observación sugiere que el primer efecto conserva el lado al que se dirigió cuando cambia el control de la criatura.

**Observación**　[K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx) · [K12 · Catalogue](https://tesl-decks.com/en/cards/indoril-archmage-iR) · [B10 · Patch archive](https://legends-decks.com/archives/30437)

### 417 · Desterrar mediante Quebrantadora del amanecer

Desde el 27 de junio de 2019, el portador de Quebrantadora del amanecer destierra, mediante Asesinar, al No muerto que ha matado. Según un informe del 7 de noviembre, Espíritu fantasmagórico dio +3/+3 aunque fue desterrado. Al comprobar el resultado, distingue entre una muerte seguida de destierro y una muerte sustituida por destierro. Este caso es compatible con dos órdenes. La mejora pudo aplicarse antes del destierro o conservarse hasta una ejecución posterior. Compara con A-416, donde el resultado distingue el orden.

Antes de esa fecha, el 04.06.2019, unos jugadores respondieron que el Asesinar del portador no se activa cuando Quebrantadora del amanecer destruye a un No muerto: la destrucción la hace el objeto (E75). No hay grabación.

Sobre el orden de destrucción y destierro hay una declaración de un jugador del 04.04.2023: Quebrantadora del amanecer sigue activando Último aliento (E145). Habla a favor de una muerte seguida de destierro. No hay grabación.

Otros jugadores describen el mismo orden en 2019, 2021 y 2022, y uno de ellos nombra un vídeo del 27 de junio de 2019 que no se abrió (E198). En diciembre de 2021 otro jugador escribió que el destierro sustituye a la destrucción y que Último aliento no se activa, y más tarde ese mismo día reconoció que se equivocaba, después de que el otro jugador hablara de un vídeo (E199). No hay ninguna grabación que se haya comprobado.

En junio y julio de 2019 un jugador enlazó una grabación (no abierta) y escribió que Quebrantadora del amanecer no elude Último aliento, y otro informó de que el Último aliento de su Skeletal Dragon se activó aunque Quebrantadora del amanecer lo desterró (E248). No hay ninguna grabación que se haya comprobado.

**Observación**　[K09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dt0hkb/) · [K10 · 2.11 · effective date](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [E145 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/1092854227296079882) · [E198 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/635028681114255360) · [E199 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/923932798132310058) · [E248 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/595816856686821386)

### 501 · Umbrales

Las runas estándar corresponden a 25, 20, 15, 10 y 5 de salud. Cuando la salud cae por primera vez hasta un umbral o por debajo de él, la runa intacta correspondiente se destruye y normalmente da una carta (para la excepción de Sin cartas véase A-507). Restaurar salud no devuelve por sí solo una runa.

**Regla**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [D05 · various](https://legends-decks.com/archives/29038)

### 502 · La elección al robar

Una carta con Profecía recibida por la destrucción de una runa puede jugarse gratis de inmediato o conservarse en la mano. Un robo normal de la misma carta no ofrece esta opción. En una grabación de una partida, el dorso de la carta no demuestra que el jugador haya recibido una Profecía.

**Regla**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [D06 · various](https://legends-decks.com/archives/29299)

### 503 · Antes de la respuesta del rival

Cuando se destruye una runa enemiga, tus criaturas con Forma bestial cambian de forma. Para Heraldo acompañante los desarrolladores establecieron específicamente que se otorga +1/+1 a los hombres lobo aliados antes de que se juegue cualquier Profecía. En 1.66 se aclaró el glosario; en 1.66.1 se corrigió la mejora.

**Parche**　[R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [U12 · Beast Form](https://en.uesp.net/wiki/Legends:Beast_Form)

### 504 · Después de la respuesta del rival

Saqueadora implacable y Sanador de Lucero del Alba, tras los cambios correspondientes, permiten que una Profecía intervenga antes del daño o la curación adicionales. Desde 2.10, si el rival ha aplicado Silencio mediante una Profecía a la fuente de un After de este tipo, la habilidad no se lleva a cabo para esa runa.

**Parche**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 505 · Quién destruyó la runa

Desde 2.12 la destrucción de una runa por el daño de una calle especial también activa las reacciones aplicables. Comprueba la condición completa. Las frases “a rune is destroyed” y “a friendly creature destroyed a rune” requieren pruebas distintas. El daño de calle no establece por sí solo la identidad de una criatura.

**Parche**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [D05 · various](https://legends-decks.com/archives/29038)

### 506 · Varias runas

Un golpe de 26 a 19 cruza los umbrales 25 y 20. Si ambas runas están intactas, normalmente hay dos motivos para robar. Esto es una inferencia aritmética; para la excepción con un mazo vacío véase A-507. El orden de dos Profecías, de la curación y del daño repetido de Anillo de Namira no puede determinarse a partir del número de runas.

**Inferencia**　[U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227)

### 507 · Mazo vacío

Según informes de jugadores, un intento de robar una carta de un mazo vacío destruye una de las runas restantes. Si en el momento del intento ya no quedan runas, el jugador pierde la partida a menos que esté protegido de la derrota (A-511). El mero hecho de que se haya sacado la última carta no significa la derrota inmediata.

**Observación**　[F01 · Article](https://legends-decks.com/archives/1310) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/)

### 508 · Mano llena

Normalmente diez cartas es el punto de referencia para robar. Se describen casos con once, cuando la décima era una carta doble o el jugador conservó una Profecía. En el fotograma P09 hay 100 cartas en la mano (véase A-510). Para Bendición de Leafwater y Recuperar, el intento de añadir por encima del límite normal está prohibido desde el hotfix 2.9.1 de mayo. Véase A-509. No extiendas una restricción concreta a todos los efectos.

**Observación**　[F01 · Article](https://legends-decks.com/archives/1310) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/) · [F04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/kj8poh/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 509 · Mano llena antes del intento de robo

Si la mano está llena en el momento de la curación, Bendición de Leafwater se queda en la pila de descartes y no intenta volver. No hay ningún nuevo robo de esta copia que pueda causar el daño de Ayrenn. Recuperar solo roba tantos objetos como quepan. La corrección se anunció el 3 de mayo de 2019; el archivo la fecha el 4 de mayo. La publicación de 2.10 del 28 de mayo repite el resultado. En el periodo del 3–4 de mayo, la fecha de un vídeo por sí sola no basta.

**Parche**　[L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [L04 · Patch archive](https://legends-decks.com/archives/31218) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 510 · Cien cartas en la mano

El texto emergente de Kisel999-OTK muestra 182 cartas en el mazo y 100 en la mano. Así que el cliente original podía mostrar un estado con más de diez cartas. Para decidir sobre una carta concreta, establece qué operación añade cartas a la mano. Por separado, Solo_mag describe que conservó las acciones de Hannibal Traven y repitió Asedio de Stros M'Kai mediante Therana. La fecha de su fotograma según el pie es el 6 de diciembre de 2019; la publicación está fechada el 24 de abril de 2023. No se sabe cómo se obtuvieron las cien. En otra grabación con el mismo rival (A-817), Solo_mag tiene 79 cartas en el mazo y 10 en la mano, y la acción elegida se quema. Son estados de partida distintos. La lectura del contador no anula la comprobación particular de A-509.

En octubre de 2021 un jugador del canal ruso vio 16 cartas en la mano del rival, y otro respondió que las cartas de Hannibal Traven y del Asedio pueden ponerse en la mano más allá de diez. En noviembre Solo_mag objetó que las cartas aun así empiezan a quemarse hacia la carta número 29, o 32 según un recuento posterior (E70). Este límite aproximado no concuerda con las 100 cartas de arriba; las capturas de pantalla no se abrieron y no hay grabación.

Un jugador de otro canal nombra las mismas vías para pasar de diez: una Profecía no jugada, Asedio de Stros M'Kai (junio de 2020) y Hannibal Traven (marzo de 2022) (E171); en 2020 otro participante calificó de fallo la vía a través de Traven. No hay grabación.

En septiembre de 2021 un jugador que hizo pruebas con Hannibal Traven dio un límite distinto: “The true maximum is 37”, tras lo cual la carta añadida desaparece (E195). Esto difiere de la quema hacia la carta número 29 o 32 mencionada arriba (E70); ninguno de los dos valores está confirmado por una grabación.

**Observación**　[P09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17ui4ul/new_stupid_world_record_by_otk_clan/) · [P07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12xvnov/not_a_bug_but_a_feature/) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/) · [E195 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/888872469115576350) · [E171 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/957366134187917363)

### 511 · Vivec y el mazo vacío

Vivec protege con salud no positiva y al robar sin cartas ni runas. En una grabación de junio de 2019 el jugador tiene 0 de salud, el mazo está vacío, el cliente muestra “Tu mazo está vacío” (en pantalla: «Ваша колода пуста»), la salud se queda en 0 y el jugador sigue jugando cartas. En una grabación de julio de 2019 sin Vivec, la salud con un mazo vacío pasa 10 → 5 → 0, tras lo cual el jugador pierde la partida. Centinela estampida no lo impide. La wiki de referencia UESP describe lo mismo: sin runas, la salud se reduce a 0. La discrepancia con la discusión de 2023 puede explicarse por una salud inicial distinta; esto no está verificado. Vivec no impide la victoria directa del rival mediante Une a las casas. Véanse 104.3b, 104.4 y 701.

Un jugador que hacía pruebas en abril de 2018 escribió que, bajo Vivec con salud negativa, su runa permanecía intacta mientras el mazo estaba vacío, y que podía volver a destruirse una vez que su salud fuera positiva, pues solo estaba fuera de alcance hasta tener 5 o más de salud (E274). Unas capturas de pantalla, no una grabación, muestran una runa todavía encendida con −209, y con −944 con Sin cartas; no muestran qué la rompió después.

Contraste · [W04](https://www.reddit.com/r/elderscrollslegends/comments/ilrbx1/) · [W05](https://www.reddit.com/r/elderscrollslegends/comments/120cbz6/) · [W07](https://www.reddit.com/r/elderscrollslegends/comments/g3ya98/) · [W08](https://tesl-decks.com/en/cards/vivec-rt)

**Observación**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [X12 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/151e1g7/) · [F02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/p7m4id/) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H23 · Runes](https://en.uesp.net/wiki/Legends:Runes) · [E274 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/440260550220447744)

### 512 · Ocho cartas y dos robos

Hay ocho cartas en la mano. La primera carta robada es una carta doble, la segunda una normal. Si el efecto toma ambas cartas antes de la división, el resultado es diez cartas, luego once. Si la primera se divide a tiempo, la mano ya está llena antes del segundo robo. Ambos desenlaces se dan en la respuesta de un jugador, pero sin los nombres de las fuentes. Para una carta concreta el orden queda abierto por ahora.

**Abierto**　[Y26 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dmdvkx/) · [Y25 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d53x0h/) · [Y35 · Developer diary](https://bethesda.net/en-AU/news/dev-diary-double-cards-and-the-art-of-lane-conditions) · [F03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cdjjqj/)

### 513 · Adónde va la mejora al desbordarse la mano

Si, a causa de una mano llena, se destruye una criatura que un Desgarro del alma de segundo o tercer nivel intentó devolver, la mejora no pasa a la criatura situada más a la derecha en la mano. Esto se corrigió en 2.7. Compáralo con Bendición de Leafwater (A-509), para la cual la comprobación de capacidad puede detener el propio intento de devolución.

**Parche**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [L03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk94kh/)

### 601 · Qué indica el texto

Primero lee la condición completa. En el cliente original, los desarrolladores señalaron explícitamente el momento de After para una serie de cartas. When no garantiza por sí solo la resolución antes del efecto principal (A-602). Distingue el momento del evento, el orden de los efectos y los requisitos sobre la fuente (A-609, B-610). Una sola palabra no fija un orden general entre dos cartas cualesquiera. Un evento puede tener condiciones adicionales, por ejemplo la supervivencia o la fuente del daño.

**Inferencia**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran)

### 602 · El texto y el comportamiento pueden diferir

En 1.63 se aclaró el texto de tres reacciones a acciones sin cambiar cómo funcionan. Las formulaciones inglesas tempranas se reconstruyen en A-620. En 2.4, por el contrario, para Cantor de Akatosh y Delphine la Posadera los desarrolladores corrigieron el propio momento para que coincidiera con el texto. Para un clip antiguo, comprueba la fecha de ambos cambios.

**Parche**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 603 · Quién vio la jugada

Si un jugador se apropia de Sabio de Artaeum o de Maga de sortilegios de Lillandril con una acción, la nueva carta aliada no reacciona a la propia acción de apropiación. Comprobar a quién pertenece la carta en el momento en que termina la acción no basta por sí solo para predecir este resultado.

**Parche**　[A05 · 2.7](https://legends-decks.com/archives/30865) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 604 · Qué datos se recuerdan

Según el parche 2.10, Cantor de Akatosh registra el costo de la acción cuando se juega. Para un descuento dinámico hay un informe posterior y discutido (B-815). Compáralo con la desaparición del recargo en A-818. El espacio disponible para la invocación tiene en cuenta el resultado de la acción. Si ambas calles estaban llenas, y la acción liberó un hueco y el Cantor siguió en juego, el hecho de que las calles estuvieran llenas al principio no impide la invocación.

**Parche**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 605 · Acciones anidadas

Traicionar te permite sacrificar una criatura para jugar la acción otra vez. El anuncio de Bethesda permite una de esas repeticiones. No inicia una serie interminable de nuevas ofertas de Traicionar. Para el cálculo de la Artesana véase B-926. Para las habilidades que vigilan las jugadas, cada jugada cuenta por separado. Con un sacrificio, distingue la reacción a la primera jugada de la posibilidad de advertir la segunda (B-612). El orden exacto en que Hannibal recuerda un Asedio anidado sigue abierto.

**Regla**　[D06 · various](https://legends-decks.com/archives/29299) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/) · [BT01 · Official](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Official](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now)

### 606 · Prioridad dentro de un evento

La condición de una habilidad y el orden en que se lleva a cabo son cuestiones distintas. En 2.4 se corrigió la prioridad de destrucción excesiva de Alduin y Mantícora. En 2.12 se cambió explícitamente el orden de tres habilidades de Experiencia. Esto basta para comparar cartas concretas. En estas fuentes no se publica una escala numérica de prioridades.

**Parche**　[B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 607 · Si la habilidad persiste

No anules un efecto automáticamente si la carta ha salido del juego. Desde 2.3 los desarrolladores han admitido por separado una Invocación con objetivo cuando la fuente sale antes de que la habilidad se resuelva. Líder de la manada tiene su propio caso de un efecto que sobrevive. Para una habilidad After que reacciona a una runa, tras Silencio el resultado es el opuesto. Son eventos distintos y formas distintas de perder una habilidad.

**Parche**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 608 · Cómo emitir un dictamen

Anota la versión, el estado inicial, la acción, quién la realizó y qué cambió. Nombra por separado los datos conocidos cuando se juega la carta y las condiciones que deben comprobarse más tarde. Ordena solo los pares de efectos para los que exista una base. Si dos órdenes admisibles dan desenlaces distintos, deja la pregunta abierta.

**Inferencia**　[A03 · 1.68.0](https://legends-decks.com/archives/31059) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 609 · Cómo distinguir el momento de la prioridad

En un análisis, pregunta si el rival tuvo la oportunidad de intervenir. Después averigua cuáles de los efectos pueden llevarse a cabo y en qué orden. Por último, comprueba las condiciones de la carta concreta cuando la fuente sale. Son preguntas para el análisis, no una descripción del código. En 2.4 los desarrolladores, por separado, ajustaron al Cantor y a Delphine al momento de After y redujeron la prioridad de destrucción excesiva. Por tanto, el significado de After no puede limitarse a las dos cartas de runas. En 2.10 se indica explícitamente para las runas el Silencio procedente de una Profecía. De ello no se sigue una regla universal de anulación al morir.

**Parche**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [B05 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [DC02 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455594640244867215) · [DC03 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455627836143435816)

### 613 · ¿Qué queda del Dragón de Punta Mellada original?

En 2.7 se corrigió una situación en la que el aura del antiguo Dragón de Punta Mellada, tras Renacimiento oscuro, seguía afectando a la Invocación del nuevo. En el mismo parche, los antiguos objetos de Maestro de armas ya están disponibles para su nueva Invocación. De ello se sigue que las distintas propiedades de una misma posición se comprueban de forma independiente. Para el caso del Cantor, son motivos para distinguir el original de la copia, pero este parche no resuelve si un After que ya se ha activado persiste.

**Parche**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 614 · Vínculo elegido, progreso e Invocación pendiente

En 2.12 apropiarse de Zumog Phoom dejó de romper el vínculo con la criatura elegida. Desde 2.4 la salida de la fuente reinicia la Caza del tesoro. Para una Invocación con objetivo, el funcionamiento tras la salida de la fuente está previsto por separado desde 2.3. En 2.4 se corrigió un caso en el que dos copias de Portador de pesadillas se activaban al mismo tiempo: la segunda se transformaba antes de que se usara su Invocación, dejando un efecto visual sin resultado. El parche no contiene la secuencia completa tras la corrección.

**Parche**　[Y40 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Y31 · Catalogue](https://tesl-decks.com/en/cards/bringer-of-nightmares-ct)

### 616 · Activar una Invocación sin volver a jugar la carta

Sublevación de Ulfric activa la Invocación de cada una de tus criaturas. El parche 2.8 menciona explícitamente la activación conjunta de Thadon y Syl. Para Rey supremo Emeric en 2.11, el número de Custodias antes de la activación repetida influye en el nuevo daño. Esta es una cuestión distinta de la conservación de datos entre el comienzo y la finalización de una Invocación. En la grabación analizada en A-817, el autor confirmó la Sublevación, y tras la búsqueda de una acción aparece en pantalla un aviso de Traicionar para la propia Sublevación. El comienzo de la jugada quedó fuera de plano.

**Inferencia**　[Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z16 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Z17 · 2.11](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-11-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP)

### 620 · Cuatro condiciones idénticas antes de 1.63

cards.json da como fecha de los datos el 28 de febrero de 2017. La publicación del 24 de marzo precede a 1.63. Artesana de la Torre de Cristal, Sabio de Artaeum, Maga de sortilegios de Lillandril y Paladín de Auridon tienen When al jugar una acción. En el cambio del 5 de abril las tres primeras recibieron After sin cambio de mecánicas. En la tabla posterior el Paladín conserva When. Para la Artesana se conoce el resultado con una Tormenta de hielo mortal. Para el Sabio y la Maga, el cambio de texto por sí solo es demasiado poco para decidir si el efecto externo ocurrirá al morir. Para las marcas de tiempo de las grabaciones antiguas véase B-921.

**Inferencia**　[J01 · Catalogue](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J02 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3AListe_aller_Karten_%28englisch%29) · [J03 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [A08 · Patch archive](https://legends-decks.com/archives/29695)

### 621 · Qué descartan las dos correcciones del Mercado

En 1.62 un Mercado del timador reducido a costo cero dejó de activarse con su propia jugada. Desde 1.65.1 una Bendición de Leafwater gratuita no se devuelve a sí misma por la curación del Mercado que causó esa misma carta. Otra copia en la pila de descartes puede volver. En un mensaje del 23 de agosto de 2019 un jugador explica por qué se necesita la segunda carta. Estos hechos limitan el resultado. No permiten determinar si la primera Bendición había llegado a la pila de descartes en el momento de la curación. Comprueba por separado si la mano está llena, según A-509.

**Parche**　[J04 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J05 · Patch archive](https://www.elderscrollsportal.de/almanach/Legends%3APatches/Archiv2017) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 701 · Invocación propia y efecto externo

Para Dragón caído, primero se aplica la Custodia de Estratega de la Guardia del León y después su Invocación. Para Aliado fiel, la comprobación de Artesana del Imperio Oriental tiene en cuenta la salud tras la mejora de la propia Invocación del Aliado. El parche no dice si el orden temporal cambió en el proceso. La regla general “el efecto propio siempre va primero” ya queda refutada por el ejemplo de Dragón caído. Si el orden de Aliado fiel cambió, el par refuta también la regla opuesta “el efecto externo siempre va primero”. Véanse 605.2, 605.2b y B-937.

**Parche**　[B08 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 702 · Otras comprobaciones al invocar

Alto Hrothgar se procesa después de los efectos de Dragón mecánico y Thane de la Grieta. Fabricante de Shalk, Fabricante de sabueso Nix y Fabricante de Kagouti tienen en cuenta una carta neutral creada cuando son invocados. Esto hace que la interacción con Barco corsario dependa del momento de la comprobación.

**Parche**　[S05 · 2.7](https://legends-decks.com/archives/30865) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [S02 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes)

### 703 · Invocación simultánea

Si se invocan varias cartas simultáneamente, una de ellas cuenta como la última invocada para Dragón de lanza llameante. El parche no dice cómo determinarla a partir de las coordenadas, del momento de colocación o del orden en el mazo. Para la destrucción completa de calles llenas, el número de invocaciones de Campamento de la avanzada se corrigió por separado.

**Parche**　[U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13) · [B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes)

### 704 · Caza del tesoro

La criatura comprueba los robos en tu turno. La lista puede completarse a lo largo de varios turnos. La recompensa se da una sola vez. Si la primera de las dos cartas de un robo completó la lista, la recompensa espera a la segunda carta. El evento del cumplimiento de la condición precede a la propia recompensa. Para el reinicio del progreso cuando la fuente sale, véase A-614.

**Regla**　[D06 · various](https://legends-decks.com/archives/29299) · [T02 · Patch archive](https://legends-decks.com/archives/30854)

### 705 · Grito, Reforzar y Exaltar

Un Grito es una acción. Jugarlo sube el nivel de las demás copias, hasta el tercero. Cada instancia de daño separada al rival aumenta el efecto de Reforzar correspondiente durante este turno. Exaltar da la opción de pagar un costo adicional al jugar para obtener un efecto adicional.

**Regla**　[U23 · Shouts](https://en.uesp.net/wiki/Legends:Shouts) · [U06 · Loading Tips](https://en.uesp.net/wiki/Legends:Loading_Tips) · [B04 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-the-expertise-of-empower) · [U17 · Empower](https://en.uesp.net/wiki/Legends:Empower) · [U22 · Exalt](https://en.uesp.net/wiki/Legends:Exalt)

### 706 · Creciente, Menguante y Conspiración

En el ciclo normal, Creciente está activo en un turno impar y Menguante en un turno par. Para Conspiración, debe haberse jugado otra carta antes en el mismo turno. La mera aparición de una criatura por un efecto no demuestra que se haya jugado una carta nueva.

**Regla**　[U21 · Wax and Wane](https://en.uesp.net/wiki/Legends:Wax_and_Wane) · [D06 · various](https://legends-decks.com/archives/29299) · [B06 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 707 · Objetos y Movilizar

Un objeto jugado da al portador las características y los rasgos que proporciona. Movilizar te permite jugar un objeto en una calle vacía, invocar un Recluta 1/1 y equiparlo. Aquí se juega una carta de tipo Objeto, a diferencia de equipar mediante un apoyo que ya está en juego.

**Regla**　[D06 · various](https://legends-decks.com/archives/29299) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 708 · Hueco libre para una invocación automática

Para Erudito de la conjuración, el parche 2.2.1 permite directamente que Atronach de la escarcha aparezca en la calle adyacente si la suya está llena. Para Arboleda del hist con dos calles llenas, se corrigió el sacrificio inútil al principio del turno. No intentes deducir de estas dos correcciones una forma universal de elegir la calle.

Para el cliente antiguo (de Dire Wolf), en 2016 (beta) y 2017, unos jugadores escribieron que los efectos que invocan en cada calle pierden la copia de una calle llena en lugar de moverla (E365). Sin grabación.

Las declaraciones de dos jugadores tocan esto. El 30.09.2018, antes del parche, uno informó de que Erudito de la conjuración ya no invocaba en la otra calle. En mayo de 2019 otro escribió que todo efecto de invocación usa la otra calle cuando la suya está llena y no invoca nada cuando lo están ambas (E71). No hay grabaciones.

También de 2018: una línea de parche pegada por un jugador en mayo de 2018 envía a la criatura de Genius Pathmage a la otra calle cuando la suya está llena (E267), y en el lanzamiento del cliente 2.0 unos jugadores escribieron que acciones como Conscription enviaban a la pila de descartes a las criaturas sin sitio (E287), un fallo que las notas del parche 2.1, pegadas el 29.09.2018 (mensaje 495585220398022668), dan por corregido para Tullius’ Conscription. Lo primero se refiere a una sola carta; lo segundo, a un fallo del lanzamiento.

Los relatos de los jugadores también nombran a Adoring Fan: Solo_mag describió un turno sin fin cuando los fans regresan junto con otras cartas. Su grabación muestra que el turno no avanza desde aproximadamente 2:28, mientras las criaturas siguen desapareciendo y reapareciendo durante varios minutos; una segunda grabación suya no muestra ningún fallo, y la causa no está establecida (E419). En enero de 2025 recordó que, cuando tenían que aparecer 9 cartas a la vez, el juego repetía el mismo turno (E420); de esto no hay grabación. En febrero de 2024 él y otro jugador señalaron que el regreso de una criatura escondida por Alfiq Illusionist también necesita un hueco libre y que el Illusionist no puede esconderse a sí mismo; una grabación hecha entonces muestra que la petición vuelve a salir para un Illusionist devuelto o copiado y no pone a prueba esos dos puntos (E436).

**Parche**　[X01 · 2.2.1](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-2-1-patch-notes) · [E267 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/441602234841694208) · [E287 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/495085796085334017) · [E365 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/312809538799665164) · [E419 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1025361059445489746) · [E420 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1334435162758578228) · [E436 · Discord](https://discord.com/channels/915948762638221362/915948762638221366/1211243700957483018)

### 709 · Maníaco fuera del juego

Según 2.7, obtener un rasgo que Maníaco ya tiene no le da otro +1/+1. Un rasgo nuevo puede dar la mejora fuera del juego. En 2.7 se señala por separado un problema conocido con Eco de Akatosh al robar una carta doble. En 2.8 se corrigió la obtención de +1/+1 cuando se otorga un rasgo durante un robo. Para un vídeo con esta combinación, importa la fecha límite del 21 de marzo de 2019.

**Parche**　[Y29 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes)

### 710 · Invadir tras las correcciones de otoño

Si no hay ningún Portal de Oblivion, se invoca un portal en la calle derecha. En la descripción tardía, Invadir mejora un portal del nivel más alto. Los jugadores comentaron la corrección de este comportamiento el 21 de noviembre de 2019. Por separado, el 31 de octubre, se describe el regreso al nivel 1 al salir del juego y al copiarse. El costo normal del portal pasó a ser 3. Los informes de octubre anteriores a la corrección registran que el nivel se conservaba en la mano. Para portales del mismo nivel, la publicación oficial del 21 de noviembre de 2019 indica el orden: “If you have multiple Oblivion Gates at the same level, Invading will upgrade the gate in the right-most lane. If you have multiple gates in the same lane, Invading will upgrade the left-most gate.” No se ha encontrado ninguna grabación de esta elección.

Una grabación de agosto de 2020 muestra el texto de un portal de nivel 4, “Immune to Silence. Permanently Shackled.”, y la indicación sobre los niveles: +1/+1 para los Daedra invocados y +0/+2 por nivel para el portal a partir del nivel 2, la reducción de 1 a partir del nivel 3 y rasgos a partir del nivel 4 (E530). Las declaraciones de jugadores añaden lo siguiente; ninguna tiene grabación propia. Un portal no puede ser Silenciado (octubre de 2019, febrero de 2020; E142). Un portal tomado mediante Arresto conservó su nivel alto para su nuevo controlador (octubre de 2020; E143; la captura de pantalla muestra un portal 0/13 dañado en su lado, no la toma). En octubre–noviembre de 2019 los niveles se relataron así: un 0/4 que da +0/+1 a los Daedra aliados; cada mejora añade 2 de salud; +1/+1 en el nivel 2; además, una reducción de costo de 1 en el nivel 3; rasgos aleatorios a partir del nivel 4; y las reducciones de varios portales se suman (E144).

Un desarrollador de Sparkypants, [participant 23], declaró el 6 de octubre de 2019 que la copia de un portal mantiene su nivel actual, “Copying a lvl 2 0/6 with doppel makes a second lvl 2 0/6.” (se entiende que la carta es Dopplegänger), y que un portal no sale de la reserva aleatoria: “Can you pull a gate from the rng pool? If that's what you are asking, nope.” (E160). La declaración es anterior a la descripción del 31 de octubre citada arriba, según la cual un portal vuelve al nivel 1 al copiarse; por tanto, no es prueba de cómo funciona la copia después de ese cambio. No hay grabación.

Más informes de jugadores, ninguno con grabación. Antes de la corrección del 21 de noviembre de 2019, un solo Invadir mejoraba todos los Portales de Oblivion del tablero (octubre y noviembre de 2019; recordado en 2021; E205). Unexpected Arrival da una carta según el nivel del Portal de Oblivion; un jugador vio que en el nivel 20 la carta no pasaba del costo 12, que supuso que era Iron Atronach (octubre de 2019; E206; su captura de pantalla muestra el texto de costo 12, Iron Atronach y un portal 0/42). Un Portal de Oblivion de nivel alto robado mediante Miraak seguía dando rasgos a las criaturas Atronach invocadas (diciembre de 2019; E207), en línea con E143. Un Portal de Oblivion barajado en un mazo por Una nueva era no tiene nivel (noviembre de 2023; E208). Con la calle derecha llena, el Portal de Oblivion llega a la izquierda (octubre de 2019; E209).

El artículo de los desarrolladores del 27 de septiembre de 2019, anterior al lanzamiento de Jaws of Oblivion, afirma: “When you Invade, if you don’t have an Oblivion Gate, you summon one in the right lane.” Cada Invadir posterior mejora el portal con dos de salud y una habilidad: el nivel 1 da +0/+1 a un Daedra invocado; el nivel 2, +1/+1; el nivel 3, además, un costo 1 menor; el nivel 4, además, un rasgo aleatorio; el nivel 5, dos rasgos aleatorios, y después del nivel 5 el portal sigue ganando dos de salud y un rasgo más. Un portal no puede atacar (E396). Esta es la fuente oficial de los niveles relatados arriba; los cambios del 31 de octubre y del 21 de noviembre de 2019 son posteriores al artículo.

En 2022 unos jugadores recordaron que antes de las correcciones un portal conservaba su nivel al volver a la mano, que los portales se acumulaban y costaban 0 (E439). Son recuerdos de años después, en parte de oídas; en cuanto al nivel, coinciden con E205.

**Observación**　[Y18 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/di5tti/) · [Y19 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dpojow/) · [Y20 · Catalogue](https://legends-decks.com/archives/29281) · [Y21 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzlt7p/) · [Y22 · Catalogue](https://legends-decks.com/archives/29067) · [E56 · Discord](https://discord.com/channels/186207370303504384/209696564724236289/647115607300374539) · [E142 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/632101306848509973) · [E143 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/761692849242243142) · [E144 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/646641965479493643) · [E160 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/630210495604850698) · [E205 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631280347514011658) · [E206 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/634591697665261568) · [E207 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/657325313809842188) · [E208 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1178672390016880651) · [E209 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/631183145168797716) · [E396 · 2019](https://web.archive.org/web/20220523233154/https://legends.bethesda.net/en/article/45t21rDxe5657E9Y0asL1J/daedra-and-the-plan-to-invade) · [E439 · Discord](https://discord.com/channels/915948762638221362/918993525939523624/1045996469867511848) · [E530 · Discord](https://clips.twitch.tv/KathishBlazingChowderSoBayed)

### 801 · ¿Por qué la Artesana no se salva a sí misma?

Tienes una Artesana de la Torre de Cristal 3/3 sin Custodia. Juegas Tormenta de hielo. Los 3 de daño matan a la Artesana antes de que obtenga +1/+1. Este desenlace se da directamente en la descripción de 1.63. La antigua formulación con When de la captura de pantalla no lo cambia por sí sola.

**Parche**　[A01 · 1.63](https://legends-decks.com/archives/30443)

### 802 · ¿A quién mejorará el Caballero?

Tienes Pico de oro de la Liga de los gremios y el Caballero. El rival tiene una criatura normal 2/2. La condición de Experiencia se cumple. Aceptas el intercambio. Si nada más interviene, la criatura recibida ya es aliada en el momento del +1/+1 y pasa a ser 3/3. El parche confirma el orden, mientras que 3/3 es una inferencia a partir de los textos.

**Inferencia**　[B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise)

### 803 · ¿Por qué el Cantor busca un diez?

Se juega Asedio de Stros M'Kai con un costo de 10 y trae Obra maestra de Seht. El mazo contiene una criatura adecuada de costo 10 y hay un hueco libre. El Cantor usa 10. El informe de mayo sobre Bramman el Rojo con costo 9 describe un error anterior a 2.10. No refuta la regla posterior.

**Inferencia**　[A06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bl6pvg/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 804 · ¿Cuánto pasará a través del defensor?

El poder del atacante es 5 y tiene Letal y Perforación. Al objetivo le quedan 3 de salud. Sin Custodia el rival recibirá 2, no 4. Con Custodia en el objetivo, el rival recibirá 0. En el primer caso puede activarse el Hurto del atacante. En el segundo no hay daño sobrante.

**Inferencia**　[U07 · Breakthrough](https://en.uesp.net/wiki/Legends:Breakthrough) · [D06 · various](https://legends-decks.com/archives/29299)

### 805 · ¿Cómo distinguir Maldición del daño?

La criatura es 4/4. Tras una Maldición de −1/−1 y un daño normal es 3/2. Curar da 3/3. Si después se aplica Silencio, la Maldición desaparece y las características pasan a ser 4/4. Ambos números importan para la comprobación.

**Inferencia**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [U09 · Heal](https://en.uesp.net/wiki/Legends:Heal)

### 806 · ¿Qué anula una respuesta de runa?

Un ataque que baja la salud de 26 a 25 destruye una runa. Hay una Saqueadora implacable. Con un Silencio con éxito procedente de una Profecía y sin otros efectos, el rival se quedará en 25. Sin respuesta, la Saqueadora infligirá un daño más, hasta 24. Esta es una inferencia a partir de las correcciones; no hay una grabación aparte de esta partida.

**Inferencia**　[R03 · 1.64 / 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 807 · ¿Qué queda tras la muerte mutua?

Líder de la manada inflige daño excedente mediante Perforación y muere por el daño recibido a su vez. Si Hurto se activó y hay un hueco, aparece Lobezno. En el parche 2.13 se nombra esta situación directamente. Para Veterano el resultado sería distinto, porque ahí la supervivencia forma parte de la condición.

**Parche**　[B09 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [U25 · Patch/2.13](https://en.uesp.net/wiki/Legends:Patch/2.13)

### 808 · ¿Experiencia gracias a Barco corsario?

El apoyo está en juego desde el turno anterior. En este turno el jugador ha jugado solo una criatura, que ha recibido un objeto del apoyo. Esto no cumple la condición de Experiencia. Si en cambio el jugador juega él mismo un objeto con Movilizar, la condición se cumple.

**Inferencia**　[U16 · Expertise](https://en.uesp.net/wiki/Legends:Expertise) · [S01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dcvfhn/) · [D06 · various](https://legends-decks.com/archives/29299)

### 809 · Ayrenn y dos copias de Bendición de Leafwater

Hay diez cartas en la mano, incluida Ayrenn, reina del Dominio. Las únicas acciones de tu pila de descartes son dos copias de Bendición de Leafwater. Juegas Ayrenn y quedan nueve cartas en la mano. La Invocación toma una copia y la mano vuelve a estar llena. Si nada lo impide, Ayrenn inflige 1 de daño y cura mediante Absorción. La segunda copia se queda en la pila de descartes según A-509. El total, sin otras reacciones, es un daño. Para comparar, empieza con nueve cartas. Tras la Invocación hay nueve en la mano, la segunda copia cabe y da una activación más. Dos de daño en total. Este es un cálculo a partir de las reglas, sin que las propias Bendiciones se jueguen. Se supone que las runas y otros efectos no cambian la posición.



Unos jugadores describieron el bucle en Discord el 26 de abril y el 2 de mayo de 2019: ignoraba las runas y continuaba después de que se agotara el temporizador del turno, aunque dos sostenían que un efecto se detiene en ese momento, uno de ellos sin estar seguro, y otro respondió que actualmente no ocurre (E250). Allí se discute si el otro jugador podía dar la partida por perdida: uno dijo que no; otros, que sigue siendo posible salir o rendirse. En la misma conversación se dijo que el bucle era involuntario y que estaba a punto de corregirse con un hotfix, y el 03.05.2019 se anunció un hotfix de Bendición de Leafwater; no se ve qué cambió (E250). 104.1a no se modifica. No hay grabación.

**Inferencia**　[L10 · Catalogue](https://legends-decks.com/archives/29307) · [L06 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ctw9cw/) · [E250 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/571405038162018328)

### 810 · Hurto sin un ataque

Una criatura con Hurto inflige ella misma 1 de daño al rival con su propia habilidad, fuera de un ataque. Según el texto emergente del cliente en el segundo fotograma de P11, esto basta para la condición de Hurto. Si el mismo daño lo infligió una acción aparte del jugador, la criatura no tiene ningún evento de daño propio. Para distinguir estos casos en una grabación, comprueba la fuente del daño y el cambio por Hurto. El fotograma contiene el texto emergente; no muestra la propia partida.

**Inferencia**　[P11 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1idozo7/thats_it/)

### 812 · ¿Puede una Profecía elegir al atacante?

Diablillo ígneo destruye una runa con el daño adicional de su ataque. El rival obtiene una Profecía con objetivo. Tras la corrección de 2.4, la fase actual del ataque no impide por sí sola elegir al Diablillo, si es un objetivo legal. Decide por separado qué ocurre con el golpe principal si el atacante ha sido retirado. El parche solo responde a la pregunta de si el objetivo está disponible.

**Parche**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [DC17 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467133569871773778)

### 813 · Látigo de llamas y el Maestro

Supongamos que Látigo de llamas inflige 2 de daño y cura 2. El objetivo tiene 5 de salud, no hay Custodia y el Maestro permanece en juego. Tras la primera instancia, el objetivo tiene 3 de salud. Según la descripción del jugador, el Maestro inflige 2 más y al objetivo le queda 1. La curación es 2, una sola vez. El ejemplo separa el daño adicional de una jugada repetida de toda la acción. Para las condiciones de comprobación de la salida del juego del Maestro en el cliente original, véase B-910.

**Inferencia**　[DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [X21 · Catalogue](https://tesl-decks.com/en/cards/dragonfire-wizard-yR)

### 814 · Dos objetos y una animación

Una criatura tiene dos copias de Tenedor de la horripilación. Lleva a cabo Asesinar. Con suficiente espacio en la mano y seis cartas disponibles, dos habilidades de tres cada una dan seis cartas. El presentador del experimento informa exactamente de este resultado, aunque solo advirtió una animación característica. Es más fiable contar las activaciones por el número de cartas antes y después.

**Observación**　[V23 · YouTube](https://www.youtube.com/watch?v=gFXVJt0QYTU&t=317s) · [X18 · Catalogue](https://legends-decks.com/archives/29095)

### 816 · Maldición y la retirada de una mejora positiva

Tras una Maldición, una 3/3 se queda como una 2/2 con el máximo reducido. Según el informe de un jugador, Suprimir puede dar una carta, aunque la curación no devuelve el tercer punto. Silencio retira la Maldición y devuelve 3/3. En otro informe, Mamut joven, tras 2 de daño, una mejora de +2/+2 y Silencio, acaba en 4/4. Para una mejora puramente positiva de este tipo, un límite de la salud actual en el máximo base es coherente con la observación. No extiendas este modelo a efectos mixtos.

**Observación**　[Y27 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d6j8gp/) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [Y28 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dzpda7/) · [U09 · UESP](https://en.uesp.net/wiki/Legends:Heal)

### 817 · Sol en la Sombra y Guía renegado

Al comienzo de V25, Sol en la Sombra ya está en la mano. En 00:10–00:16 el jugador explica que la devolvió con el Nativo de la Cuenca por un costo de dos de magia. El puntero desde la carta en la mano apunta a un Guía renegado 5/5. En 00:16–00:17 aparecen cadenas sobre el Guía y se abre una lista de acciones. En 00:35,7 el jugador elige Negación del hechicero. La carta se quema con la mano llena (00:38–00:39). Después el cliente ofrece copiar Sublevación de Ulfric mediante Traicionar. Así que, después de que la fuente ha salido, el jugador todavía toma una decisión que afecta al resultado. Esta es una prueba sólida de que una Invocación con objetivo continúa, según 2.3. Los límites de la inferencia están en B-915.

**Observación**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z01 · Catalogue](https://tesl-decks.com/en/cards/sun-in-shadow-pP) · [Z02 · Catalogue](https://tesl-decks.com/en/cards/forsworn-guide-gF) · [Z03 · Catalogue](https://tesl-decks.com/en/cards/ulfrics-uprising-rb) · [Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes)

### 818 · Nadador de noche y el recargo que desaparece

Según 2.9, Nadador de noche no obtiene la mejora cuando una carta originalmente gratuita que se ha encarecido devuelve ella misma a la mano la fuente del recargo. Un ejemplo a partir de los textos de las cartas, sin otros modificadores, es De milagro, de costo 0 + 2, jugada sobre tu propio Sectario de la Mano Marchita. Tras la devolución el recargo desaparece y no corresponde ningún +1/+1 por esta jugada. Los nombres del par están reconstruidos. Tanto una comprobación de la condición al jugar como una comprobación tardía del costo almacenado explican el resultado. El parche descarta un recálculo basado solo en el tablero final. El propio Nadador permanece en juego.

**Inferencia**　[Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z11 · Catalogue](https://tesl-decks.com/en/cards/close-call-dq) · [Z12 · Catalogue](https://tesl-decks.com/en/cards/withered-hand-cultist-rW) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1001 · De dónde viene la carta

Para cada efecto, establece de dónde toma la carta. El Cantor busca una criatura en el mazo, Invocadora de Roca Alta crea una carta en la mano y Tutor de la conjuración reacciona a una invocación que ya ha ocurrido. Conjuradora alfiq comprueba el tipo de la carta consumida y elige entre dos resultados fijados. Para demostrar la inclusión en una reserva aleatoria, necesitas ver una salida obtenida exactamente del efecto estudiado.

**Inferencia**　[X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types) · [Y12 · Catalogue](https://tesl-decks.com/en/cards/conjuration-tutor-dw) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1002 · Quién se reconoce como Atronach

En junio de 2017 Bethesda describió la duplicación del Atronach de lava, del Atronach de la tormenta de Sima oscura y del Atronach de carne con ayuda de Tutor de la conjuración. En julio de 2024 Solo_mag escribió que Orb of Vaermina toma cartas de la lista original del mazo y no del mazo restante (E435). En 2.8 Gólem de moscas recaderas recibió el tipo Atronach y las cartas Atronach empezaron a mostrar este tipo. Más tarde un jugador describió la duplicación del Gólem. En 2.14 se corrigió el resaltado de todos los Atronach para el Consumir de Conjuradora alfiq. Cuando consume un Atronach, la Conjuradora invoca al Atronach de la tormenta en lugar del Atronach de las llamas. El resaltado muestra qué es adecuado para la elección. De él no se sigue que el Gólem pueda salir de Invocadora de Roca Alta.

**Regla**　[Y01 · Original](https://bethesda.net/zh-TW/news/the-elder-scrolls-legends-june-monthly-card) · [Y02 · 2.8](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-8-patch-notes) · [Y04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cec9sa/) · [Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [Y11 · Catalogue](https://tesl-decks.com/en/cards/alfiq-conjurer-vD)

### 1004 · Qué te dice Bollo de canela

Cuando el Cantor no encuentra una criatura adecuada en el mazo, puede aparecer un Bollo de canela especial. Tiene costo 1 y características 0/1. El cero indica el poder. El costo de la búsqueda no puede reconstruirse a partir de esta carta (B-815). Con Wabbajack la situación es distinta. En 2.6 los desarrolladores añadieron directamente Bollo de canela a la lista de posibles resultados de la transformación. En una grabación, establece primero exactamente qué efecto se activó.

**Inferencia**　[Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes)

### 1005 · Cuándo aparece Gigante antiguo

El parche 2.14 describe dos casos. Si no hay una criatura neutral adecuada para Coleccionista de piezas, invoca un Gigante antiguo, teniendo en cuenta el número de activaciones de Hurto. En la calle de Locura, una criatura de costo 12 se convierte en un Gigante antiguo de costo 13 tras Hurto. El costo también puede seguir subiendo. Estos ejemplos no fijan un límite general de costo para otros efectos.

**Parche**　[Y38 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes)

### 622 · Tres explicaciones de When y After

Se comparan tres modelos. El primero está tomado del documento original de Solo (el archivo When and After TESL.docx de la carpeta de origen del paquete 0.16; no forma parte del registro de fuentes): When se resuelve inmediatamente después del evento que lo causó; After se resuelve después de que hayan terminado el evento y todas las habilidades When que causó, incluida la Profecía, y solo si la fuente sigue en juego. El segundo: las palabras no tienen ningún significado, el orden se fija por separado para cada carta. El tercero: la palabra refleja un indicador de momento que los desarrolladores pusieron en la habilidad. El significado del indicador está confirmado para familias concretas de eventos, y el texto y el indicador pueden diferir.

El primer modelo predice correctamente la familia de las runas. Según la declaración de los desarrolladores, Heraldo acompañante se resuelve antes de la Profecía; la Saqueadora y el Sanador, después de ella. Esto se traslada a Forma bestial por inferencia. Véase 703.3. Hay un contraejemplo directo: antes de 1.63, la Artesana con una condición When ya recibía su mejora después del efecto de la acción, es decir, When no garantizaba la resolución temprana. Otras dos partes del modelo no están refutadas, pero tampoco demostradas. En 1.66 cuatro cartas con Custodia cambiaron After por When por primera vez sin un cambio de comportamiento anunciado, y la consecuencia del modelo para ellas no está verificada (B-928). El requisito sobre la fuente solo está confirmado para Silencio mediante Profecía, es decir, para la pérdida de la habilidad, no para la salida del juego (B-929).

El segundo modelo no explica por qué los desarrolladores cambiaron la palabra en aras de un resultado declarado para la Saqueadora y el Sanador, ni por qué en 2.4 ajustaron al Cantor y a Delphine al momento de After “as dictated by the card text”. Este último registro muestra que After es una propiedad separada de la habilidad. Los desarrolladores consideraron un error la discrepancia entre esta propiedad y el texto.

El tercer modelo es coherente con todos los registros enumerados. Su precio es un menor poder predictivo. Para una carta fuera de las familias confirmadas, la palabra da una expectativa, no una regla. Por eso el reglamento fija el orden solo para las cartas nombradas (602.3–602.7, 703.3–703.4a).

**Inferencia**　[A01 · 1.63](https://legends-decks.com/archives/30443) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 623 · Auditoría del capítulo 6

Cada regla de las secciones 600–605 y 703.3–703.4a se asigna a uno de cinco niveles. Desde la edición 0.19, tres reglas; desde la 0.22, cuatro; desde la 0.23, cinco, y desde la 0.25, seis se apoyan en la observación directa de una grabación del cliente. Declaración de los desarrolladores: 600.4, 602.4a, 602.5, 602.6, 602.7, 603.3a, 603.4a, 603.4b, 603.4c, 603.5a, 603.6, 604.3, 604.4a, 604.4b, 605.1, 605.2, 605.2a, 605.3, 605.4a, 605.4b, 605.5, 605.6a, 703.3, 703.4, 703.4a. Texto de carta y wiki de referencia: 600.1, 600.2, 601.2, 601.3, 603.2. Generalización editorial: 600.3, 601.1, 601.2a, 602.1, 602.2, 602.3, 602.4, 602.4b, 603.1, 603.3, 603.4, 603.5, 604.1, 604.2, 604.4, 605.4. Solución escrita de rompecabezas: 605.2b. Observación de una grabación del cliente: 602.4c, 603.5b, 604.1a, 604.1b, 605.6, 605.6b. Desde la edición 0.21 la regla 605.2b también se ve en una grabación de una partida completa (H69); su nivel no cambia, porque la segunda criatura no se identificó en los fotogramas. Desde la edición 0.24 la regla 703.4 también se ve en grabaciones (E19, E20, E21, E22); su nivel se mantiene, porque la regla se tomó de la declaración de los desarrolladores. Desde la edición 0.25 lo mismo vale para 602.4a: para Maga de sortilegios de Lillandril el orden se ve en grabaciones (E27, E28).

Las generalizaciones se mantienen como un marco para las reglas concretas. Para cada una de ellas, salvo las reglas terminológicas y de remisión 600.3, 602.1, 603.1 y 605.4, la matriz nombra una observación que la refutaría. Las reglas 602.3 y 602.4 se reescribieron en la edición 0.17 para no prometer un orden para cartas sin una fuente propia. Se añadieron notas en el mismo sentido a 603.4a y 703.4a. Las reglas de primer nivel se formulan dentro de los límites de las cartas nombradas en la fuente. En 703.3 la declaración directa se refiere a Heraldo acompañante; para Forma bestial el orden se infiere de ella. Para cada regla, la explicación competidora y la observación que la refutaría se registran en el archivo TESL_rule_matrix.csv.

Las notas del parche dicen qué debería ocurrir tras una corrección. No muestran una partida. Las reglas del primer nivel siguen siendo declaraciones; una grabación que coincida con una, como ocurre con 703.4, no cambia por sí sola su nivel. Las seis reglas con una observación describen lo que se ve en los fotogramas: 603.5b, 604.1a, 605.6 y 605.6b en una grabación cada una, 604.1b en tres, 602.4c en cuatro. El número de compilación no se ve en estas grabaciones.

**Contraste**　[H10 · 1.71.0](https://en.uesp.net/wiki/Legends:Patch/1.71.0) · [H09 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H11 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk)

### 624 · Custodia: de After a When

Antes del parche 1.66, cuatro cartas con Custodia decían After. En el volcado de datos de febrero de 2017 esto es After … loses a Ward. El parche 1.63 sustituyó la formulación por After … Ward is broken y vinculó el cambio a “the proper timing of breaking a Ward”. Con el mismo parche, Ahnassi empezó a apropiarse de una Custodia sin romperla. El parche 1.66, sin explicación, puso When en estas cartas por primera vez. En el mismo parche la descripción de Forma bestial recibió When, y un mes después se estableció que Heraldo acompañante se resuelve antes de la Profecía.

De esto se sigue un límite del método. La palabra de una carta no puede leerse sin una versión. Las grabaciones anteriores a 1.66 muestran estas cartas con After; las grabaciones posteriores, con When. La afirmación del documento original de que estas cartas pertenecen a When es cierta para el texto desde 1.66 en adelante y falsa para las versiones anteriores. No se han encontrado nuevos cambios en este texto en las notas del parche posteriores a 1.66.

Se desconoce la razón del cambio de palabra en 1.66. La comprobación del comportamiento se describe en B-928.

**Parche**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792)

### 625 · Qué se confirmó del documento original

Confirmado por declaraciones de los desarrolladores: After para una runa en la Saqueadora y el Sanador se resuelve después de la respuesta mediante Profecía. Heraldo acompañante se resuelve antes de ella; esto se traslada a Forma bestial por inferencia (703.3). After para jugar una acción en la Artesana, el Sabio y la Maga se resuelve después del efecto de la acción; el Cantor y Delphine están marcados como After (602.4a). Silencio mediante Profecía anula After para una runa. Para las cartas con un When impreso para una runa, como Verdugo de Morthal, el orden no se muestra por separado (B-919).

No confirmado como regla general: el requisito “la fuente de un After debe permanecer en juego”. Solo hay un registro directo para Silencio, es decir, para la pérdida de la habilidad, no para la salida del juego. El registro de 1.65 sobre el Cantor destruido por una acción admite ambas lecturas. Véase B-929.

Refutado como regla general: “When siempre antes que After”. Antes de 1.63, la Artesana, con el texto When, recibía su mejora después del efecto de la acción. Paladín de Auridon y Mercado del timador conservan When. Para el Paladín el orden no está establecido por separado. El Mercado sí se resuelve antes del efecto de la acción y antes que la Maga de sortilegios con After (602.4c); es una observación de una sola carta, no un regreso a la regla general.

Requiere una salvedad sobre la versión: las listas de cartas When y After. La Saqueadora y el Sanador decían When hasta mediados de 2017; las cartas con Custodia decían After hasta 1.66.

**Inferencia**　[R03 · 1.64.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1496436364) · [R04 · 1.65.2](https://store.steampowered.com/news/posts/?appids=364470&enddate=1501101227) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [A01 · 1.63](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [R01 · 1.66](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [R02 · 1.66.1](https://store.steampowered.com/news/posts/?appids=364470&enddate=1503584792) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18) · [J07 · Auridon Paladin](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J12 · Swindler’s Market](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 626 · Registros de parches sobre el orden fuera de las reglas del capítulo 6

El árbol de notas de parches contiene registros sobre el orden de los eventos. Salvo los registros sobre la Caza del tesoro (603.6) y Alto Hrothgar (605.2a), no se incluyeron en las reglas del capítulo 6. Cada uno habla de una carta nombrada, de un par de cartas o de una mecánica, y describe el comportamiento tras el cambio. No puede inferirse de ellos ninguna regla general.

Una reacción espera al final del efecto. Desde 1.69.0 la Caza del tesoro no interrumpe un efecto que se está llevando a cabo.

La fuente o un participante murió. Una criatura con Asesinar no recibe la mejora de su propio Asesinar si es destruida. Coleccionista de piezas, matado por una criatura cuyo Asesinar roba una carta, invoca una criatura del costo correcto. Lucien Lachance, habiendo muerto por la Invocación de Alduin junto con las criaturas enemigas, aun así mejora a Alduin. Mensajero del pacto de sangre roba dos cartas si murió en un intercambio de daño de combate mientras Lugarteniente de skooma está presente. Atraco temerario puede jugarse si una criatura con Perforación infligió daño al rival y murió. Maestra de incunables no usa la Experiencia de un Pico de oro de la Liga de los gremios destruido por otra habilidad de Experiencia. Para Cenicio brutal se corrigió la forma de infligir el daño tras la destrucción de los posibles objetivos; el registro no da detalles.

Orden dentro de una habilidad. Si la Invocación de Tejedora de los Huesos de la tierra Silencia a una criatura y la mata, Espadón familiar no vuelve a la mano de su propietario. Acometida del mago guerrero roba cartas en el orden nombrado en el texto de la carta. Capitán mercenario, al consumir Erudita desdichada, pone primero Espíritu insidioso en juego, y Espíritu insidioso obtiene +1/+1.

Runas. Una criatura con Forma bestial de la que se ha apropiado Señor de Garra Nocturna no cambia por una runa que el mismo Señor de Garra Nocturna destruyó. Una criatura transformada mediante Wabbajack en una criatura con Forma bestial no puede atacar en el mismo turno después de que Forma bestial se active. Una carta con Profecía robada por la destrucción de una runa recibe la mejora de Las puertas de la locura. Lanza de brasas y los objetos con Movilizar y Profecía, jugados desde una runa, reciben un rasgo de Encantador arcano.

Final del turno. Contemplación de las Dos Lunas se activa después del daño de Hombre murciélago maldito y Campamento Capa de la Tormenta. Espíritu del conjurador no cuenta la curación del turno anterior y cuenta la curación de Revitalizadora de la Liga de los gremios al final del turno. Desde 2.11 Discípula de Namira roba cartas al final de cada turno por las criaturas aliadas que murieron en su calle.

Otros. El Trono de Rubí no da la corona a varias criaturas Únicas invocadas al mismo tiempo. Maza de guerra de Centinela y Obra maestra de la Alianza no devuelven una Custodia rota en el recálculo de Herrero habilidoso. Desde 1.60.1 Arboleda del hist se activa al principio del turno. Desde 1.68.0 Alto Hrothgar cuenta una mejora recibida por una criatura al ser invocada.

La lista completa de registros con el texto literal está en los archivos patch_chronology.csv y patch_timing.csv; las cadenas por carta están en TESL_patch_tree.html.

**Declaraciones de los desarrolladores**　[H27 · 1.69.0](https://en.uesp.net/wiki/Legends:Patch/1.69.0) · [H28 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H29 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [H30 · 1.65.1](https://en.uesp.net/wiki/Legends:Patch/1.65.1) · [H31 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H32 · 1.67.1](https://en.uesp.net/wiki/Legends:Patch/1.67.1) · [H33 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0) · [H34 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H35 · 1.70.0](https://en.uesp.net/wiki/Legends:Patch/1.70.0) · [H36 · 2.4](https://en.uesp.net/wiki/Legends:Patch/2.4) · [H37 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [H38 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H39 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H40 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H41 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H42 · 2.9](https://en.uesp.net/wiki/Legends:Patch/2.9) · [H43 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H44 · 2.10](https://en.uesp.net/wiki/Legends:Patch/2.10) · [H45 · 2.11](https://en.uesp.net/wiki/Legends:Patch/2.11) · [H46 · 2.11.1](https://en.uesp.net/wiki/Legends:Patch/2.11.1) · [H47 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H48 · 2.12.1](https://en.uesp.net/wiki/Legends:Patch/2.12.1) · [H49 · 1.60.1](https://en.uesp.net/wiki/Legends:Patch/1.60.1) · [H50 · 1.68.0](https://en.uesp.net/wiki/Legends:Patch/1.68.0)

### 627 · Los rompecabezas frente al capítulo 6

Se comprobaron seis rompecabezas frente a soluciones escritas: C03, N10, D07, S10, D11 y D09. Las inferencias se obtuvieron por cálculo: sin la activación nombrada, el daño o la magia no cuadran. Para D11 y S10 se vieron grabaciones de partidas completas en la edición 0.21 (A-632); para los otros cuatro no se vio ninguna partida completa. Aparte de estas grabaciones, los fotogramas del último cliente existen solo para las posiciones iniciales. Para esos cuatro, los únicos fotogramas de recorridos son ilustraciones sueltas de un artículo de 2018.

El cálculo confirma 601.1, 601.2, 603.2 y 604.2. Las criaturas invocadas mediante Asesinar son visibles para las habilidades que vigilan una invocación (N10). La Invocación se resuelve para las criaturas devueltas o copiadas por un efecto (D07, D11), y de nuevo mediante Sublevación de Ulfric (D09). El daño mediante Gambito de la arquera y Ballesta de mercurio lo inflige la criatura movida o equipada, así que se aplican su Letal y su Asesinar (C03, N10, D07).

Ningún rompecabezas requiere el orden general “When antes que After”. Artesana del Imperio Oriental en S10 actúa antes de la Invocación de Camorrero, y con Aliado fiel cuenta la salud ya aumentada por la propia Invocación de esa criatura. Si la corrección de 2.14 cambió el orden temporal, este par impide un esquema único para When al invocar. Si cambió solo la salud que se cuenta, no se demuestra una contradicción. Véase B-937.

La solución de D11 del 15.04.2018 ya contiene el comportamiento de 603.4a. Para 13 de daño en D11 también se necesita el daño de ambas copias de Cangrejo del barro rompetobillos, una de las cuales Guía renegado devuelve a la mano en la misma Sublevación de Ulfric. O bien las habilidades de Invocación de los cangrejos se resuelven antes de la Invocación del Guía, o bien una Invocación sin objetivo se resuelve incluso después de que su fuente haya salido. En dos grabaciones de D11 de 2018 el daño de los cangrejos llega después de todos los avisos, lo que va en contra de lo primero. De la grabación de abril se infiere que el cangrejo devuelto también inflige su daño. En una grabación del cliente 2.0 de octubre de 2018 el cangrejo devuelto no inflige daño (E01), así que allí a la solución le falta 1. La regla 603.4a no se extiende a este caso. Véanse A-632 y B-936.

Magia inicial en los fotogramas del 17.01.2025: C03 10, N10 12, D07 12, D09 40. Para N10, D07 y D09 esto es 1, 1 y 5 más que los valores de los textos de las wikis de referencia escritos antes del cierre de los servidores, y de las filas del registro. Para C03, un fotograma de 2018, el texto temprano de UESP y el catálogo de Legends Decks dan 9; la wiki de referencia alemana da 10. La diferencia compensa cambios hechos en las cartas por parches: un aumento de costo y, en D09, una reducción de la magia de la Invocación de Buey Nix. La fecha del cambio no está establecida. En la edición 0.19 el atlas de rompecabezas está corregido según estos fotogramas: los encabezados de N10, D07 y D09 muestran 12, 12 y 40. Las grabaciones de diciembre de 2021 ya muestran 12 de magia máxima en N10 (E97) y D07 (E96), así que el cambio de estos dos es anterior.

**Cálculo a partir de soluciones escritas**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H51 · C03](https://en.uesp.net/wiki/Legends:Hlaalu_Initiation) · [H52 · N10](https://en.uesp.net/wiki/Legends:Morag_Tong_Aspirant_%28puzzle%29) · [H53 · D07](https://en.uesp.net/wiki/Legends:Falkreath_Defiler_%28puzzle%29) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [H56 · D09](https://en.uesp.net/wiki/Legends:Unite_the_Houses_%28puzzle%29) · [H57 · frames](https://www.elderscrollsportal.de/almanach/Datei:LG_R%C3%A4tsel_Hlaalu-Initiation.jpg) · [PQ02 · GameSkinny](https://www.gameskinny.com/tips/elder-scrolls-legends-houses-of-morrowind-puzzles-solutions-guide/) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [E97 · YouTube](https://www.youtube.com/watch?v=qoLjMioUtQQ&t=24s) · [E96 · YouTube](https://www.youtube.com/watch?v=N4zZX8y94o8&t=20s)

### 628 · Lo que mostraron las grabaciones de Solo_mag de 2023 para el capítulo 6

Diez clips y cuatro grabaciones cortas de 2023 se volvieron a revisar fotograma a fotograma. Es el cliente original; el número de compilación no se ve en ninguna grabación, y la fecha se toma del nombre del archivo. A continuación figura lo relativo al orden de los eventos. Para cada observación se indica qué no aparece en el fotograma.

Madre fatua y Ancano. Ancano se juega en la calle izquierda. Dos criaturas Madre fatua crean por turno copias de él en la calle derecha; la segunda copia aparece en 00:22,9. La petición de objetivo “Inflige 5 de daño.” del original aparece en 00:23,0, cuando ambas copias ya están en su sitio. Después, tres habilidades de Invocación infligen 5 cada una: la del original, la de la primera copia y la de la segunda copia. No se ve: por qué solo se activaron dos de las cinco criaturas Madre fatua, ni qué habría ocurrido si hubiera habido huecos libres para las demás. Véase 605.6 y B-942.

Dedos de la montaña. Los tres rayos van por separado. La criatura 1/1 que recibió el primero sale del juego antes del segundo, y la calle se reordena. No se ve: las ventanas de selección de objetivo (la carta la jugó el rival) ni las activaciones de otras cartas entre las instancias. Véase 603.5b. Una grabación de 2024 con tres rayos muestra el Último aliento de una criatura muerta por el segundo rayo solo después del tercero (E112).

Dos copias de Madre Noche. Ambas se juegan antes de la primera muerte de criaturas enemigas y cuentan las mismas muertes. Tras la tercera tanda de ocho Reclutas, el apoyo izquierdo, jugado primero, lleva a cabo todo su efecto: 20 de daño, 20 de curación y el robo de ocho cartas hasta completar la mano. Solo entonces el derecho inflige 20 y cura 20; no hay robo: la mano está llena. No se ve: en qué muerte llegó el contador a 20. Véase 604.1a, 604.1b y B-940.

Batalla del Fuerte Chalman. En dos grabaciones las calles se llenan en el mismo orden: la izquierda del rival, la derecha del rival, la izquierda del propio jugador, la derecha del propio jugador y, después, Guardia. En la grabación del 31.01.2023 el llenado de las calles izquierda y derecha de un mismo jugador se solapa en 0,1 s, y hay una pausa entre los jugadores. En la grabación corta del 23.04.2023 (H62) hay pausas entre todas las fases. Este es el orden de la animación. En los fotogramas de estas grabaciones no se ve ninguna carta cuyo resultado dependa de este orden, por lo que la regla 604.3 no se modificó.

Muerte simultánea. En la grabación del 31.01.2023, tras la Invocación de Dragón flamígero (“Summon: Deal 1 damage to all other creatures.”; Letal concedido por un efecto externo), ocho criaturas permanecen con salud 0 durante unos 25 segundos. Luego, ellas y otras siete criaturas con salud distinta de cero son destruidas en un mismo fotograma. Durante ese tiempo, dos apoyos idénticos del jugador destellan 15 veces cada uno. La habilidad Asesinar del Dragón concede sus bonificaciones de +1/+1 de una en una. No se ve: los textos de los apoyos ni la causa de la muerte de las criaturas a las que les quedaba salud después de 1 de daño. Véase 800.2a y B-939. En la misma grabación corta del 23.04.2023 los ocho Reclutas de Ataque reverberante también mueren en un mismo fotograma.

Final de la partida. El cliente muestra en negativo la salud del perdedor: “-25” tras un golpe de 51 con 26, “-4”, “-10”, “-2”. Con un golpe así no se roban cartas por los umbrales de runa cruzados; la partida termina de inmediato. No se ve: un caso en el que se inflija un golpe así a un jugador que habría robado una carta con Profecía por una runa cruzada.

**Observación fotograma a fotograma · límites indicados**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H60 · Fingers](../en/TESL_Solo_2023.html) · [H62 · Night Mother](../en/TESL_Solo_2023.html) · [H61 · Chalman Keep](../en/TESL_Solo_2023.html) · [H64 · end of the game 12.04.2023](../en/TESL_Solo_2023.html) · [E112 · YouTube](https://www.youtube.com/watch?v=CPUfEdeTh0Q&t=1265s)

### 629 · El glosario del cliente a 23.04.2023

En la grabación del directo del 23.04.2023 se recorre la sección Glosario → Términos del juego. Es el texto del propio cliente, con el nivel “texto de carta y del cliente”. No muestra el comportamiento ni describe el orden de los eventos.

Las formulaciones concuerdan con las reglas 700.2, 704, 706.1, 706.3, 801.1, 801.3, 804.2 y 806.1. Tres entradas añaden aclaraciones. Tamaño de la mano menciona una excepción al límite de la mano: una carta con Profecía no jugada (700.3a). Letal se aplica al daño “through combat or other abilities”, es decir, no solo en combate (800.2). Caza del tesoro comprueba las cartas robadas en tu propio turno, no necesariamente en el mismo turno, y el efecto ocurre una sola vez (806.1, 806.2).

El glosario no añade nada a las preguntas abiertas. La entrada de Custodia (“The first time a creature with a Ward takes damage, that damage is prevented and the Ward is destroyed.”) no dice cuándo se resuelve una reacción a la destrucción de la Custodia (B-928). No hay entradas sobre el requisito de que la fuente de un After esté en juego (B-929). El texto de Alit atribulado en la colección en la misma fecha es “Summon: Deal 2 damage to each player.”; no menciona ninguna regla para la derrota simultánea (B-911, B-935).

Ninguno de los dos directos de 2023 contiene partidas. La grabación del 13.03.2023 (69 minutos) no está relacionada con el juego: se revisó en hojas de contacto a intervalos de 10 segundos y no tiene fila en el registro. El directo del 23.04.2023 (3,2 horas) muestra el menú, la colección y el glosario hasta 60:42, y después una pantalla negra con superposiciones.

**Texto del cliente**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit)

### 630 · V25 tras la nueva revisión: lo que realmente hay en el clip

El clip V25 se revisó de nuevo fotograma a fotograma. La inferencia a favor de 603.4a se mantiene: la Invocación de Sol en la Sombra elige un objetivo y lleva a cabo la búsqueda cuando la propia carta ya está en la mano. La flecha y las cadenas salen de la carta que está en la mano. El momento del regreso no aparece en el fotograma; se reconstruye a partir del registro y de las dos bonificaciones de Guía de la Cuenca sobre Guía renegado.

Aclaraciones a la descripción anterior. El registro en 00:26 muestra una jugada normal anterior de Sol en la Sombra: aquella vez aplicó Encadenamiento a Therana y robó Sublevación de Ulfric. Durante la cadena actual el registro no cambia, y se reescribe por completo en 01:13,5. Inferencia: la cadena se anota en el registro cuando termina, por lo que no entra en conflicto con el par “Guía y Negación del hechicero”.

Therana se activa dos veces. La primera vez, tres copias de Sublevación de Ulfric (0) entran en el mazo en 00:39,2–00:40,3, después del efecto del original y antes de la petición de Traicionar. La segunda vez es en 01:13,5–01:14,8, después del efecto de la copia de Traicionar y de todas sus habilidades de Invocación, incluida la cancelada. Entre ambas: el sacrificio de Proveedor decidido, su Último aliento (magia máxima 44 y luego 50) y el efecto de la copia. El tamaño del mazo después de barajar no se muestra en el fotograma, así que la medición de B-927 no se ha realizado.

En la copia de Traicionar, Sol en la Sombra no tiene activación: está en la mano. La criatura 8/8, en su propia Invocación, lo elige en la mano y muestra tres copias (5, 7/9), que entran en el mazo. La petición “Anula la invocación de una criatura.” de Guía renegado se cancela con el botón Cancelar. En 01:15–01:17 la carta Sol en la Sombra se arrastró sobre el tablero y se devolvió a la mano; no se jugó.

**Observación fotograma a fotograma**　[V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 631 · Mano, sacrificio, runas y anillo en las grabaciones de 2023

Límite de la mano. Con diez cartas en la mano, una carta que un efecto roba del mazo se quema con el mensaje “Tu mano está llena” (V25). Una carta robada por el rival al principio del turno se quema con el mensaje “La mano de tu rival está llena”; el tamaño de la mano del rival en ese momento no se muestra. En las mismas grabaciones, los textos emergentes muestran una mano de hasta 45 cartas y una mano del rival de 100 cartas. La mano creció tras las activaciones de Mecinar, cuya Invocación pone en la mano la carta creada; el mazo no cambió en el proceso. Inferencia: el límite se aplica a robar una carta del mazo, no a cualquier llegada de una carta a la mano. En la grabación del 13.11.2023 cuatro lecturas de la mano del rival, 84, 92, 97 y 100, coinciden con el número de ciclos del rival entre ellas, una carta por ciclo (A-632). El glosario menciona una sola excepción: Profecía.

Sacrificio con una calle llena. La ventana de sacrificio aparece cuando se juega una criatura en una calle llena. Antes de elegir solo tiene un botón Cancelar; el botón de confirmación aparece después de elegir. Al cancelar, la carta vuelve a la mano y no se gasta magia. Tras el sacrificio, la nueva criatura queda en el último hueco, el cuarto, y las demás se desplazan (grabaciones del 12.04.2023 y del 07.11.2023). Con las dos calles llenas se elige primero el sacrificio y luego el objetivo de la Invocación.

Quinto apoyo. Con cuatro apoyos, jugar un quinto abre la misma ventana de sacrificio. El nuevo apoyo ocupó el hueco del sacrificado.

Cancelación de Consumir. La Invocación de Dro-m'Athra segadora abrió una ventana para elegir de la pila de descartes. Tras cancelar, la criatura permaneció en juego como 3/2, la magia se gastó y la salud del jugador no cambió. Una comprobación posterior de otra grabación muestra Cancelar en la ventana de Consumir de un Veterano, donde parece usarse (E113).

Hurto y otra pila. Una grabación de julio de 2021 muestra que una carta movida mediante Hurto desde la pila de descartes del rival pierde su “+2/+2” (de 4/5 a 2/3), y que Dro-m'Athra segadora reacciona a una criatura que Mannimarco sacó de una pila que no es la del propio jugador, aunque su texto dice “your discard pile” (E115).

Runas. La salud del jugador bajó 20 → 14; el jugador robó una carta, se curó hasta 20 y volvió a bajar 20 → 14: la segunda vez no hay carta. Esto concuerda con 702.2. Anillo de Namira, tras curar 42, inflige daño en instancias de 1 y se detiene cuando la salud del rival llega a 0, en la instancia 27. La serie de golpes no se interrumpe en los umbrales de runa. En los fotogramas revisados no se juega ninguna carta con Profecía desde una runa, así que las grabaciones no añaden nada a 703. Véase B-941. Grabaciones de 2019 y 2024 muestran la misma serie tras Journey to Sovngarde: la curación como un solo número cada vez y después el daño en instancias de 1 sin Profecía (E103, E102).

Anillo de magia. El segundo jugador tiene tres usos. Después de un uso el cliente muestra “5/4”: la magia actual está por encima de la máxima, y la máxima no cambia. La activación en sí no aparece en el fotograma.

Cambio de cartas robadas. El primer jugador tiene tres cartas. Se puede poner y quitar una marca. Todas las cartas marcadas se sustituyen en una sola pasada. Una de las cartas de sustitución tenía el mismo nombre que una apartada; no se ve si es la misma copia.

**Observación fotograma a fotograma · límites indicados**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [H65 · hand](../en/TESL_Solo_2023.html) · [H64 · sacrifice and runes](../en/TESL_Solo_2023.html) · [H63 · Consume and Ring of Namira](../en/TESL_Solo_2023.html) · [H66 · ring and mulligan](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E115 · YouTube](https://www.youtube.com/watch?v=gWcpflipHCk&t=204s) · [E103 · YouTube](https://www.youtube.com/watch?v=lSZlt42qsnQ&t=215s) · [E102 · YouTube](https://www.youtube.com/watch?v=dSl1Ud-KD34&t=3790s) · [E113 · YouTube](https://www.youtube.com/watch?v=h2pwCHUkm_Q&t=10405s)

### 632 · D11 y S10 en grabaciones, y las grabaciones de 2023 vistas hasta el final

Dos grabaciones del rompecabezas D11 y una del S10 se vieron fotograma a fotograma en un navegador, sin descargarlas. Las tres son del cliente original; el número de compilación no se ve en ninguna, y la fecha es la de publicación. Las dos grabaciones de Solo_mag de 2023 que solo se habían visto en parte se vieron hasta el final.

D11, el Cangrejo devuelto. En la grabación publicada el 06.04.2018, Sublevación de Ulfric se juega con dos copias de Cangrejo del barro rompetobillos en juego. La primera petición de Guía renegado devuelve un Cangrejo a la mano; la segunda devuelve Sol en la Sombra. Después vienen las peticiones del Sol en la Sombra devuelto: la flecha sale de su carta, mostrada fuera de las calles, y siguen las búsquedas en el mazo. La salud del rival se mantiene en 11 durante todas las peticiones. Tras la última búsqueda hay dos golpes de 1: el primero sin destello en ninguna criatura en juego, el segundo tras un destello en el Cangrejo restante. La magia no cambia entre Sublevación y los golpes, así que no se jugó ninguna carta. Inferencia: la Invocación del Cangrejo que había salido del juego se llevó a cabo, y ambos Cangrejos infligieron su daño después de todas las peticiones, no antes de la Invocación del Guía. Este es el cliente anterior a 2.0. En el cliente 2.0 es distinto. Véase B-936.

D11, el orden. En la grabación publicada el 05.06.2018 las peticiones del Guía devuelven las dos copias de Sol en la Sombra, y ambos Cangrejos se quedan en juego. El orden es el mismo: las dos peticiones del Guía, las peticiones y búsquedas de los dos Sol devueltos, y solo entonces los dos Cangrejos, cada uno con un destello en la carta y un golpe de 1. El daño de los Cangrejos llega unos 4 s después de la última búsqueda, cuando el botón de final del turno ya está encendido y el jugador está apuntando la siguiente acción. El orden no sigue la posición en la calle: el Sol de la calle izquierda estaba antes que los Guías, y los Cangrejos estaban antes que el Sol de la calle derecha. No se ve qué determina el orden. En ambas grabaciones la salud del rival se muestra como 14 al principio y pasa a 13 unos segundos después; en la grabación de junio no se juega ninguna carta antes de eso. La wiki da 13.

S10. En la grabación publicada el 15.04.2022, Camorrero se juega con una criatura 2/4 en la otra calle. La etiqueta “Guardia” aparece sobre Camorrero en 00:34,0, y la petición “Combate contra una criatura.” en 00:36,0. En el Combate con Vigía del fuerte 5/4, su poder se muestra como 4, recibe 5 de daño y queda como 4/1. La grabación concuerda con 605.2b, siempre que la criatura 2/4 sea Artesana del Imperio Oriental. El texto de la criatura 2/4 no se leyó; que es Artesana del Imperio Oriental se toma de la descripción del rompecabezas. Aliado fiel no está en el vídeo, así que B-937 sigue abierta.

Una mano de 100 cartas. En la grabación del 13.11.2023 el texto emergente con la mano del rival se abrió entre los ciclos del rival (un efecto repetido de unos 9 s con un portal morado en la mano del rival) y mostró 84, 92, 97 y 100. Entre las lecturas hay ocho, cinco y tres portales morados en la mano del rival. Un portal añade una carta. Los recuentos en los extremos de los intervalos tienen una precisión de una unidad. Después de 100 los ciclos se detienen; no se ve si 100 es un límite.

La grabación del 12.04.2023. El texto emergente en 10:03 pertenece al objeto “Mapa del tesoro” (en pantalla: «Карта сокровищ») unido a una criatura. Su texto menciona Caza del tesoro, pero no hay en juego ninguna criatura con Caza del tesoro, y cada una de las dos jugadas del objeto roba una carta. La grabación no dice nada sobre la propia Caza del tesoro. El único Último aliento encontrado está en Mensajera de Varanis (en pantalla: «Посланница Вараниса»): muere tres veces en combate, y cada vez la carta se roba después de los números de daño y después de que haya empezado la explosión, también cuando la criatura del rival muere en la misma explosión. No se ve ninguna carta con Asesinar, así que el orden entre Último aliento y Asesinar no puede sacarse de esta grabación.

**Observación fotograma a fotograma · límites indicados**　[H67 · D11, 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · D11, 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H69 · S10](https://www.youtube.com/watch?v=k8si48VnEbk) · [H70 · hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023](../en/TESL_Solo_2023.html)

## Apéndice B · Preguntas abiertas y comprobación de hipótesis

Apéndice de referencia. Los números se conservan para compararlos con ediciones anteriores. Las observaciones, explicaciones, cálculos y propuestas de verificación no son reglas por sí mismos.

### 610 · Qué significa el orden favorable

Los desarrolladores indicaron una pauta: primero la magia, después los objetos nuevos, los movimientos, los cambios de características, y por último la destrucción y el robo. El código del cliente tiene una escala del mismo tipo (CC08): cada habilidad activada lleva un lugar en ella, aunque el código que usa la escala está recortado. El lugar de una carta concreta está escrito en datos de cartas que no se han leído, así que la pauta no predice todos los pares.

> Se necesita: Datos de cartas del cliente original, o una grabación del par en cuestión.

**Observación**　[DC11 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1487821700182704288) · [DC12 · Discord](https://discord.com/channels/186207370303504384/1476663166888054805/1483556755333185646) · [DC24 · Discord](https://discord.com/channels/186207370303504384/1432535406171390014/1515855149610963074) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes) · [E94 · YouTube](https://www.youtube.com/watch?v=zSsh4EHUL44&t=365s) · [E93 · YouTube](https://www.youtube.com/watch?v=76NwYUl24ag&t=826s) · [CC08](TESL_client_code.txt)

### 611 · Cantor durante el barajado y la sustitución

Una nueva era con costo 11 baraja todas las criaturas en el mazo del jugador. El presentador de TES MEISTERS informa de que Cantor de Akatosh sale antes de su efecto y Guardiana ayleid no aparece. Por separado, una publicación de Reddit describe la ausencia de una criatura de costo tres tras Renacimiento oscuro sobre el propio Cantor de Akatosh. La copia apareció en el transcurso de la acción. La presencia de una carta con el mismo nombre al final no basta para una predicción segura. Ninguno de los dos informes establece el momento exacto en que se registra la reacción. Véase B-912.

**Observación**　[A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X06 · Catalogue](https://tesl-decks.com/en/cards/dark-rebirth-ef)

### 612 · Traicionar y la disponibilidad de la propia acción

Según el informe de un jugador, si la acción se toma de la pila de descartes entre la primera jugada y la repetición, la oferta de un sacrificio puede mantenerse aunque la repetición no tenga lugar. En el caso de Therana, comprueba por separado si se añadieron las copias de la primera jugada y si hubo una segunda jugada. Sin ello, la ausencia de nuevas copias tras el sacrificio puede explicarse de varias maneras. X08 contiene una solución completa, pero no está establecido que V13 y X08 muestren un mismo turno. Para el análisis de los pasos y de la rama alternativa véase B-925–B-927.

**Abierto**　[X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 615 · Cuando la fuente ha salido del juego

El parche 2.3 permite que una Invocación con objetivo se resuelva después de que su fuente haya salido. En el mismo parche, Discípula de Namira dejó de dar un robo cuando muere junto con otras criaturas. La ausencia de un robo no demuestra que se cancelara un efecto ya preparado. Una jugadora de 2016 dice que ya entonces no robó nada en un caso así (E405).

> Se necesita: Nada para el cliente tardío: desde 2.11 la Discípula roba al final de cada turno. Para las grabaciones antiguas comprueba el texto de la carta.

**Parche**　[S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z14 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [Z15 · 2.11 announcement](https://bethesda.net/en-US/news/upcoming-balance-changes-with-patch-2-11) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [E405 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/213381918882791425)

### 617 · Qué demuestra una animación desde otra zona

En 2.7 se corrigieron las cadenas de Confusión gélida que salían del retrato del jugador tras la muerte de la fuente. Antes de la corrección de 2.13, el regreso de Sublevación de Ulfric desde la pila de descartes mediante Ayrenn podía parecer un robo del mazo. Así pues, comprueba el cambio en el estado del objetivo y la nueva opción disponible. El punto de partida de una animación no sirve para determinar dónde y cuándo registró el juego la habilidad.

**Inferencia**　[Z07 · 2.7](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-7-patch-notes) · [Z08 · 2.13](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-13-patch-notes) · [Y36 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes)

### 618 · Dos habilidades reclaman la misma criatura

Tres informes describen parejas distintas de habilidades. En el caso de Umaril y Zumog Phoom, el 1/1 esperado no apareció. Cuando Umaril fue matado por Señor de Garra Nocturna, la criatura volvió en estado Silenciado a su bando anterior, en la otra calle. Cuando un Mago hist de Thorn marcado fue matado por el Señor, el autor obtuvo un único 1/1. Los tres resultados son compatibles con que el primer regreso que tiene éxito deje la carta fuera del alcance del segundo. No bastan para una escala general de prioridades. Para Umaril el evento es la salida del juego, para Zumog es la muerte, para el Señor es Asesinar.

**Inferencia**　[K05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/drzfys/) · [K06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/jiffzj/) · [K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K13 · Catalogue](https://tesl-decks.com/en/cards/zumog-phoom-vZ) · [K11 · Catalogue](https://tesl-decks.com/en/cards/night-talon-lord-lx)

### 619 · Cómo distinguir una cancelación de la ausencia de objetivo

Anota por separado la fuente, el objeto afectado y el resultado. En una invocación repetida, comprueba si la propia carta seguía en la zona necesaria. Si otro efecto ya se la ha llevado, la ausencia de una segunda criatura es compatible incluso con que ambas habilidades hayan comenzado. En A-817, tras salir la fuente, seguían existiendo un objetivo disponible y la elección de una acción. En A-416, la criatura recién invocada recibió daño masivo. En el caso de Maestro renegado en el original, hace falta un fotograma con un objetivo vivo en el momento en que se retira la fuente (B-910).

**Inferencia**　[K07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/i2mlbn/) · [K08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/gjfj24/) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 811 · ¿Qué se desprende del 999/999 de Sombra?

Respondida para el cliente tardío. El código del cliente recorta a 999 el poder, la salud máxima y el costo de una carta, y la salud de una criatura o de un jugador tampoco puede subir por encima de 999; es un límite del valor almacenado, no de la visualización (CC07, versiones 2.5.2 y 2.17.0). Un fotograma de Sombra con costo 999 y 999/999 (P05), una captura de pantalla de 999/999 (E196) y las palabras de un jugador veterano (E88) coinciden. La salud de un jugador no tiene límite inferior en el código. En diciembre de 2018, antes de 2.5.2, un jugador informó de un poder superior a mil millones (H88); no hay grabación, así que no se sabe cuándo apareció el límite.

> Se necesita: Nada para el cliente tardío. Para el cliente anterior a 2.0: un artículo del soporte de Bethesda dice que los números no estaban limitados (N10), mientras que una captura de pantalla de abril de 2018 muestra 999 (E139).

**Respondida**　[P05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12v1au8/just_a_teaser_of_another_insane_combo_getting_to/) · [P06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12vev9w/999999_shadowmere/) · [P01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12mb7hs/brand_new_otk_shadowmere/) · [V38 · YouTube](https://www.youtube.com/watch?v=PSe16z-5q74&t=30s) · [V39 · YouTube](https://www.youtube.com/watch?v=0TBHAIveT7U&t=148s) · [E196 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/651565789194747955) · [E139 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/431530740002586627) · [CC07](TESL_client_code.txt) · [N10](https://web.archive.org/web/20200921181720id_/https://help.bethesda.net/app/answers/detail/a_id/35442/~/why-do-i-have-an-issue-in-the-elder-scrolls%3A-legends-where-triple-digits-are)

### 815 · Defensa de Bruma y el costo para Cantor

Cuando una mejora procedente de la propia acción cambia su costo, no se sabe si Cantor de Akatosh mira el costo antes o después. Un jugador con una criatura de costo dos en el mazo obtuvo un Bollo de canela más de una vez; esto no concuerda con 603.3a para una acción así. No hay captura de pantalla.

> Se necesita: Una grabación con criaturas conocidas de costo 0 y 2 en el mazo, un hueco libre y el costo visible en el momento de la jugada.

**Abierto**　[A07 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [Y16 · Catalogue](https://tesl-decks.com/en/cards/defense-of-bruma-yj) · [Y13 · Catalogue](https://legends-decks.com/archives/30402) · [Y14 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1htx4qy/) · [H90 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bdhfdf/)

### 901 · Edecán y Profecía

No se sabe si, en el cliente antiguo, Edecán de Ulfric robaba antes de la respuesta mediante Profecía. Una petición de diciembre de 2017 sugiere que ese jugador vio primero el robo (H91). Es un indicio indirecto.

> Se necesita: Una grabación histórica con la mano del atacante, el Edecán, una runa destruida y una respuesta real mediante Profecía.

**Abierto**　[V10 · YouTube](https://www.youtube.com/watch?v=51P1XFwXCb8&t=1380s) · [D05 · various](https://legends-decks.com/archives/29038) · [R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [H91 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/7jdmgj/)

### 902 · Veterano y Profecía

La wiki de referencia exige que la criatura sobreviva. Los jugadores describen que Veterano se interrumpe mediante Profecía (X05, A-411). Esto muestra que la criatura debe sobrevivir a la respuesta, no cuándo se activa la habilidad.

> Se necesita: Un fotograma en el que el efecto de supervivencia cambie el desenlace de la respuesta, por ejemplo al subir la salud por encima del daño.

**Abierto**　[U14 · Veteran](https://en.uesp.net/wiki/Legends:Veteran) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/)

### 903 · Acciones antiguas

Antes de 2.11, Maga de sortilegios de Lillandril infligía 2 de daño por acción; después, 1. Para fechar, pesan más las características visibles, el texto y el número del cliente. En V07 no está determinada la fuente del daño que destruyó la runa. En A09 el Asedio repetido sigue sin estar claro.

**Abierto**　[A08 · 2.11](https://legends-decks.com/archives/29695) · [V07 · YouTube](https://www.youtube.com/watch?v=n0znEUAVKQI&t=263s) · [A09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/h8uqkj/)

### 904 · Zonas y estados límite

Respondida: una criatura robada que se devuelve a la mano va a la mano de su controlador actual. El código del cliente la envía allí (CC10), un artículo de la beta dice lo mismo sobre la mano y la pila de descartes (N13) y jugadores de 2017 y 2019 coinciden (E63). El glosario del cliente dice “its owner’s hand” (N19); en el código, el propietario es el controlador actual. Esta es ahora la regla 404.1a. Para un mazo vacío véanse A-507 y A-511; para el daño letal a ambos jugadores, B-911.

> Se necesita: Nada para esta pregunta. El orden de varias respuestas a un solo golpe forma parte de B-941.

**Respondida**　[U19 · Steal](https://en.uesp.net/wiki/Legends:Steal) · [U20 · Unsummon](https://en.uesp.net/wiki/Legends:Unsummon) · [U02 · Getting Started](https://en.uesp.net/wiki/Legends:Getting_Started) · [CC10](TESL_client_code.txt) · [N13](https://web.archive.org/web/20230628214148id_/https://legends-decks.com/article-4-some-things-new-players-might-find-helpful/)

### 905 · ¿Qué refutaría un dictamen concreto?

Para A-806 bastaría una grabación de la versión original posterior a 2.10 en la que un Silencio con éxito para la misma runa siga dejando en pie el daño adicional propio de Saqueadora implacable. Para A-802, lo que importa es un fotograma de antes y después del intercambio sin otras bonificaciones. En ambos casos, guarda el enlace, el momento, los indicios de la versión y las alternativas. El orden de los destellos sin un cambio en el estado del juego tiene menos peso.

**Nota de método**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [B07 · 2.12](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-12-patch-notes)

### 906 · ¿Cómo contar la salud perdida?

Respondida para el cliente tardío. Cuando se pierde una bonificación a la salud máxima, la salud actual solo se recorta hasta el nuevo máximo; si ya es menor, no cambia. El código del cliente hace esto con el Silencio y con cualquier otra pérdida de una bonificación (CC06, versiones 2.5.2 y 2.17.0). Ejemplos de jugadores de 2017, 2019 y 2024 dan los mismos resultados (E64, E170, E249). La regla es 704.5c. Una Maldición reduce el máximo, así que se aplica el mismo límite.

> Se necesita: Nada. Aun así, una grabación con todos los valores antes y después sería bienvenida.

**Respondida**　[U08 · Silence](https://en.uesp.net/wiki/Legends:Silence) · [F01 · Article](https://legends-decks.com/archives/1310) · [F05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/buy8sl/) · [E249 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/579367670500163585) · [E170 · Discord](https://discord.com/channels/186207370303504384/360856235676925952/1293596903912636549) · [CC06](TESL_client_code.txt)

### 907 · ¿Qué momento observamos en el antiguo bucle?

En conversaciones sobre un clip el 2 de mayo de 2019, unos jugadores describieron que Bendición de Leafwater volvía a estar disponible en la pila de descartes en el momento de la curación de Ayrenn. Esto basta para explicar el ciclo. El momento interno en que se registra When y la posibilidad de jugar una Profecía concreta no pueden establecerse a partir de estos comentarios. El 12 de octubre de 2026, Solo_mag publicó un vídeo sobre el bucle en Reborn y mencionó Beta 1.2.1. En noviembre hizo referencia a esta publicación y al cambio en el original. El archivo contiene un enlace a YouTube, pero la grabación no se ha verificado. El 1 de diciembre el enlace apareció en Discord. El 6 de diciembre se anunció en Reborn un cambio en el robo con la mano llena (DC13, DC23). Como prueba en vídeo, hacen falta una mano visible, la pila de descartes y una Profecía real en un mismo tramo de metraje.

**Abierto**　[L01 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bjuan3/) · [L02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/bk1f2x/) · [L08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1x49ded/bug_otk_leafwater_blessing/) · [L09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1y69nlo/game_exploit_with_fix_suggestion_leafwater/) · [L05 · Alliance War](https://bethesda.net/tr-TR/news/alliance-war-developer-diary-1)

### 908 · ¿Qué está limitado exactamente?

Respondida para el cliente tardío. El poder, la salud y el costo de una carta se detienen en 999 (véase B-811). La magia de un jugador no tiene en el código ningún límite superior aparte del tamaño del número, un entero de 32 bits con signo (CC07); el fotograma con 10,199,292 de magia concuerda (P02). El pie que habla de 103 miles de millones no cabe en un número así y el fotograma no lo confirma. Otros valores de una carta, como la Reagrupación de Capitán de Balmora (P10), no se recortan en 999.

> Se necesita: Los usos de Taller de Yagrum (P08) no se consultaron en el código. Lo que ocurre cuando el número se desborda solo lo describió un jugador en 2018 (H88).

**Respondida**　[P02 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/12nm8zy/maximum_magika_maximum_power/) · [P08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/17po5rh/workshops_cringe_but/) · [P10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/1eb2fav/new_otk_clan_stupid_record/) · [H88 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/a5n6n9/) · [CC07](TESL_client_code.txt)

### 909 · Reborn · La prueba de Solo_mag con Maestro renegado y Destierro

El 23 de diciembre de 2026, Solo_mag confirmó que él mismo grabó DC19 en Reborn. El episodio queda excluido de las pruebas sobre el original. Relámpago cambia las características del objetivo de 3/5 a 3/1. La salud del rival baja de 26 a 22. Destierro se juega mediante Profecía. En el segundo 13, Maestro renegado ya está en la mano, y el objetivo sigue en juego. Para el segundo 15, el objetivo ha desaparecido y el rival está en 18. Dos veces 4 es coherente con Camorrero, que redirige a su controlador el daño que recibe. El resultado se refiere solo a la compilación de Reborn mostrada. Su número se desconoce. No puede determinarse cuándo calculó el servidor el segundo daño. La destrucción mediante Javelin de DC07 sigue siendo una pregunta aparte.

**Solo en Reborn**　[DC19 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1455611165399846954) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC20 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1476310733179588679) · [DC21 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1487865895358566550)

### 910 · ¿Qué material zanjaría la disputa sobre Maestro renegado?

Busca una grabación fechada del original con Relámpago sobre un Camorrero 3/5, con 26 de salud, la runa de 25 intacta y un objetivo vivo tras la primera instancia de daño. La variante con Destierro pone a prueba el regreso, Javelin la muerte y Silencio la pérdida del texto. Con el objetivo en 3/1 y su controlador en 22, que se mantenga el segundo daño significa la muerte de Camorrero y 18 de salud; la cancelación deja 3/1 y 22. Excluye Custodia, la prevención y otras fuentes de daño. Cuando ambos modelos permiten el mismo resultado, la partida no establece cómo se construye la cola.

**Abierto**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC22 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456345004229263552) · [DC16 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456314272769511425) · [DC27 · Official](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479)

### 911 · Ambos jugadores reciben daño letal

Ambos jugadores a 0 o menos por un solo efecto. Para el cliente 2.10–2.11 lo resuelven dos pruebas grabadas: pierde quien tenga la salud final más baja y, con salud igual, ganó el jugador que lo causó en su propio turno (104.6a). Los relatos de jugadores desde 2016 coinciden en su mayoría (E376, E278, E188). Hay tres puntos abiertos. Primero, la salud igual en el turno del rival del iniciador: un relato dice que ganó el jugador cuyo turno era (E189). Segundo, el cliente anterior a 2.0: los relatos se contradicen entre sí (H84, E12, E13, E65, E372). Tercero, el empate: el cliente tiene un texto para él (E33) y su código tiene un final de partida sin ganador, pero la parte que lo invocaría no está en el cliente (CC05). B-935 se ha fusionado con esta entrada.

> Se necesita: Una grabación del cliente tardío en la que Alit atribulado o Capa de llamas actúe en el turno del rival con salud igual; cualquier grabación anterior a 2.0 en la que el iniciador tenga menos salud; cualquier grabación de la pantalla “EMPATE”.

**Abierto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [X09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/td33wt/) · [X10 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/qwuame/) · [H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [H85 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/aev0tz/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E188 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/718511233501888632) · [E189 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1138445605656604753) · [E312 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/330598359012474884) · [E313 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/366232425489104896) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176) · [E411 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/210579091789840406) · [CC05](TESL_client_code.txt)

### 912 · ¿Qué demuestra un tablero vacío tras Una nueva era?

Un tablero vacío es compatible con que no haya invocación y con una invocación anterior al barajado. Para distinguirlos hacen falta el historial de invocaciones, un hueco disponible, un costo real de 11 y un objetivo de costo 11 confirmado en el mazo antes de la acción. Si la única carta Guardiana ayleid está en juego, una búsqueda temprana no la encontrará. Comprueba también si aparece un Bollo de canela, aunque sea brevemente (A-1004). En el caso de Umaril, la condición es la propia salida del juego. Su regreso en estado Silenciado durante la misma acción pone a prueba un evento distinto. La acción que da Colegio de Hibernalia en el uso número 11 es una selección aparte de un conjunto distinto.

**Nota de método**　[V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [X02 · Catalogue](https://tesl-decks.com/en/cards/chanter-of-akatosh-cU) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ewyx80/) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/)

### 913 · ¿Qué comprobar en una grabación de Merodeador de Haafingar?

En la conversación sobre un vídeo de Justin Larson, hacia 28:00, se afirma que con 18 de salud un ataque cruzó el umbral de 15, que la Quebrantadora del amanecer recibida destruyó Templario incansable y que la curación devolvió al rival a 18. Después, supuestamente, otro golpe volvió a activar el mismo umbral. Lo que hace falta: el número de runas, los dos robos, el icono de la calle y la fuente de cada objeto. Es la antigua Arena del caos, y se desconoce la compilación. El enlace lleva a un relato de segunda mano.

**Abierto**　[Y33 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ohe705/) · [Y32 · Original](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-july-monthly-card)

### 914 · ¿Qué resultado distinguiría un efecto cancelado de una cadena rota?

Con 26 de salud, un golpe de 1 deja 25. Si una de cinco copias de Saqueadora implacable fue retirada por una Profecía, cinco puntos adicionales bajarían la salud a 20, y cuatro dejarían 21. Con 24 justo después del golpe, con la runa de 25 ya destruida, ambos resultados destruyen la siguiente runa. Para comprobarlo en vídeo, cuenta la salud antes de la siguiente respuesta y descarta curación, otros daños y prevención. Para un Silencio desde una runa después de 2.10 se aplica A-504. Javelin y Destierro necesitan observaciones propias.

**Inferencia**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [Y34 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/k7b1cw/) · [V14 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=512s) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/)

### 915 · ¿Qué sobrevivió al regreso de Sol en la Sombra?

La hipótesis “solo quedó la animación” no explica la libre elección de una acción ni la quema de exactamente la carta elegida. Sin embargo, tanto una Invocación aparte conservada como una lista de efectos guardada al jugar Sublevación dan este resultado. El clip empieza después del regreso. Un comentario durante la partida confirma la reconstrucción, pero no sustituye a un fotograma de la Anulación de invocación. El registro en 00:26 muestra Therana y Sublevación, mientras que el objetivo actual es el Guía. La nueva revisión de 0.19 explica la discrepancia: el registro muestra la jugada normal anterior de Sol en la Sombra. Durante la cadena actual no cambia, y se reescribe por completo en 01:13,5. Que la cadena solo se anote cuando termina es una inferencia. Véase A-630. En 01:13 se cancela la petición de Anulación de invocación. Aquí no hay una prueba repetida. Para comprobar el orden, hace falta un tramo anterior de esta partida. Para la disputa sobre When/After hace falta un episodio distinto (B-910). No se ha establecido un enlace a un adjunto concreto de Discord.

**Abierto**　[V25 · Video](../en/TESL_Sun_in_Shadow.html) · [Z04 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456316172764057771) · [Z05 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467122602660331574) · [Z06 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1467131414138061044) · [Z18 · October 2020 reward](https://bethesda.net/en-US/news/the-elder-scrolls-legends-october-2020-monthly-reward-card) · [Z19 · OBS release date](https://obsproject.com/blog/obs-studio-27-released)

### 916 · Guardiana de los susurros y un regreso en estado Silenciado

Resuelto para el cliente tardío mediante una grabación (V26, publicada el 13.09.2022). Guardiana de los susurros está en juego y su texto “Other friendly creatures are immune to Silence” se puede leer. Umaril es destruido en la calle derecha y regresa en la izquierda con su texto completo, Guardia y sin marca de Silencio. Tras una segunda destrucción regresa en la calle derecha, de nuevo sin Silencio. Después la propia Guardiana es Silenciada. La tercera vez Umaril aparece con Guardia y, unos 0,6 s más tarde, se le aplica Silencio. Así pues, la protección alcanza al Umaril devuelto y el Silencio es un paso aparte posterior a la entrada. La regla es 704.5b.

Límites. El 10 de octubre de 2019 un jugador informó de lo contrario (K04), sin grabación; el presentador de TES MEISTERS describió la protección el 1 de diciembre de 2019 (V35). No se sabe si el comportamiento cambió entre esas fechas o si el informe describe una posición distinta. El parche 2.15 corrige Transformar y no menciona a la Guardiana. Una comprobación por fotogramas de ese episodio muestra un 6/3 que regresa a la otra calle al menos cuatro veces sin Silencio, y un efecto parecido al Silencio solo después de que muera una criatura vecina; los nombres de las cartas solo los da el pie (E133).

**Observación**　[K04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg4rbg/) · [V26 · YouTube](https://www.youtube.com/watch?v=Il0t5Nh-ogQ) · [K14 · Catalogue](https://tesl-decks.com/en/cards/keeper-of-whispers-jl) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [K03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/df5hcb/) · [Y39 · 2.15](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-2-15-patch-notes) · [V35 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s) · [E133 · YouTube](https://www.youtube.com/watch?v=QFf9qv0bnz4&t=30s)

### 917 · ¿Obtendrá Paladín Absorción antes del Combate?

La obtención de Absorción tras Silencio se analiza en B-922. Para determinar el momento de la curación en una partida archivada, busca la primera Acción del turno sin Absorción previa. Aplasta a los debiluchos lanza un Paladín de Auridon 4/4 contra un 4/5 sin Custodia ni otros efectos. El rival se quedará con un 4/1, y Paladín morirá. Con una Absorción temprana y una curación normal en su propio turno, el jugador ganará 4 de salud. Una curación de cero es ambigua sin una comparación con un combate al que Paladín sobreviva y con una muerte cuando la Absorción ya estaba presente. Incluso un +4 demostrará que se había obtenido Absorción en el momento del golpe, no que la habilidad se llevara a cabo después de la muerte. Todavía no existe tal fotograma.

**Abierto**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J09 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/fyu3e7/) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action)

### 918 · Cómo comprobar el daño de Maga de sortilegios al morir

¿Inflige Maga de sortilegios de Lillandril su daño cuando muere por la misma acción? Los informes se contradicen: sí para el cliente de marzo de 2018 (H86); no cuando Renacimiento oscuro la sacrifica, tanto en el cliente antiguo (E318) como en diciembre de 2018 (E17). Todo son palabras sin grabación.

> Se necesita: Una grabación posterior a 2.11: Aplasta a los debiluchos con una sola Maga de sortilegios 5/4 contra un 4/6, sin otros efectos, lejos de una runa. La Maga muere; mira si el rival pierde 1 de salud.

**Abierto**　[J08 · Catalogue](https://tesl-decks.com/en/cards/squish-the-wimpy-pe) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [A01 · Patch archive](https://legends-decks.com/archives/30443) · [A04 · 2.4](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-4-patch-notes) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E318 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/369625372787998722)

### 919 · Una runa y dos umbrales de poder

Mercado del timador (When), Nadador de noche (After) y Verdugo de Morthal (When una runa es destruida) pueden reaccionar a una sola carta gratuita. El daño del Mercado llega antes que el efecto de la acción (602.4c), pero la Profecía por la runa solo se ofreció después de ese efecto (E29). El orden de Nadador y Verdugo respecto a la Profecía no está establecido.

> Se necesita: Una grabación: un Nadador 2/2 y un Verdugo 2/4 bajo un mismo jugador, una Custodia menor gratuita, el rival a 26 con la runa de 25 intacta y Sabueso Nix saliendo de esa runa. A cuál de los dos aplica Encadenamiento el Sabueso Nix muestra qué bonificación ya estaba.

**Abierto**　[J10 · Catalogue](https://tesl-decks.com/en/cards/morthal-executioner-kQ) · [J11 · Catalogue](https://tesl-decks.com/en/cards/nix-hound-lA) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [Z10 · Catalogue](https://tesl-decks.com/en/cards/swims-at-night-pX) · [Z09 · 2.9](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-9-patch-notes) · [J16 · Before 1.64](https://bethesda.net/en-EU/news/the-elder-scrolls-legends-lane-effects-and-prophecies) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg)

### 920 · Maestro renegado y dos razones para la falta de daño

Por qué Maestro renegado a veces no repite el daño: puede que el objetivo muriera antes, o que el propio Maestro se hubiera ido. Un informe de error de 2019 dice que nunca repite Tormenta de fuego (H89), sin decir quién sobrevivió. Véase también B-910.

> Se necesita: Una grabación con un único objetivo como Camorrero (B-910), o daño masivo en la que se vea que un objetivo con 4–6 de salud había perdido 3 antes de que el Maestro se fuera. El Silencio y el regreso se cuentan por separado.

**Abierto**　[DC07 · Discord](https://discord.com/channels/186207370303504384/1455542404156231895/1456327767212953804) · [DC27 · Original](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-january-2019-monthly-reward-card) · [DC28 · Catalogue](https://legends-decks.com/archives/30479) · [J15 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cq1miw/) · [X16 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/hjb6lz/) · [H89 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ajfd2j/)

### 921 · Cómo leer el daño en vídeos antiguos

El orden entre el Mercado y la Maga de sortilegios está establecido. Antes de 2.11 una sola Maga infligía 2 por acción y el Mercado 1, así que los dos golpes difieren en tamaño. En una grabación publicada en abril de 2019 se juega una Maldición gratuita con el rival a 14 de salud: el Mercado deja 13, después la criatura recibe −1/−1 y la Maga deja entonces 11 (E27). En una grabación publicada en mayo de 2019 se juega un Debilitate gratuito con el rival a 15: el Mercado deja 14, las criaturas se debilitan y dos mueren, y la Maga deja entonces 12 (E28). La regla es 602.4c. En una grabación publicada en septiembre de 2019, después de 2.11, dos Mercados golpean igualmente antes que Debilitate; allí la Maga no está en juego (E30).

El lugar de la runa sigue abierto. En E27 la runa de 10 se apaga justo después del golpe del Mercado, antes de que se vea el resultado de Maldición, y la Maga golpea más tarde. En E29 dos Mercados bajan la salud del rival de 26 a 24 con un Cruel Firebloom gratuito, la runa de 25 sigue encendida hasta que cae el daño de la acción y solo entonces se ofrece una Profecía; el rival juega Shrieking Harpy. Allí la Maga no está en juego. Hace falta una grabación en la que el Mercado rompa una runa con Profecía y la Maga esté en juego.

El lugar de la runa puede leerse en la salud. El rival tiene 26 de salud y una runa intacta en 25, el Mercado y la Maga de sortilegios están en juego y se juega una acción gratuita sin daño propio. Si la salud es 25 en la ventana de Profecía, la ventana se abrió antes del golpe de la Maga; si es 23, después. Después de 2.11 la Maga inflige 1, y el segundo número es 24. En V29 el orden en que se enumeran el Mercado y la Maga ya cambia en la introducción. En V27, V28 y V30 las palabras Tormenta de hielo y Maga de sortilegios en un mismo vídeo no establecen por sí solas la presencia conjunta en el momento requerido.

**Observación**　[V27 · YouTube](https://www.youtube.com/watch?v=R1f7U2MAruE&t=120s) · [V28 · YouTube](https://www.youtube.com/watch?v=9D2AdO0jBfY&t=948s) · [V29 · YouTube](https://www.youtube.com/watch?v=MW1IdvT0RS8&t=33s) · [V30 · YouTube](https://www.youtube.com/watch?v=8hlkEloguF8&t=215s) · [A08 · Patch archive](https://legends-decks.com/archives/29695) · [J12 · Catalogue](https://tesl-decks.com/en/cards/swindlers-market-pZ) · [J13 · Catalogue](https://tesl-decks.com/en/cards/lesser-ward-jE) · [J14 · Catalogue](https://tesl-decks.com/en/cards/lightning-bolt-jH) · [E27 · YouTube](https://www.youtube.com/watch?v=X_a8KTcNjIw) · [E28 · YouTube](https://www.youtube.com/watch?v=0U9uJdVSD3E) · [E29 · YouTube](https://www.youtube.com/watch?v=QcA5N9lQ3Xg) · [E30 · YouTube](https://www.youtube.com/watch?v=s57llLpZSGk)

### 922 · Paladín de Auridon · qué distingue Silencio

Según el testimonio de Solo, en TES MEISTERS Paladín de Auridon obtiene Absorción tras Silencio. El episodio con este fotograma aún no se ha identificado. V31 y V32 contienen consejos sobre silenciar las criaturas propias; los subtítulos no contienen ninguna confirmación de esta combinación. Si la propia primera acción del turno aplica Silencio a Paladín y después se ve una nueva Absorción sin otras fuentes, el modelo simple “When da la bonificación antes de la acción, una vez” predice un resultado erróneo. Si la bonificación se da y Silencio se aplica a la vez, el orden de A-409 también dejaría la carta sin Absorción. Es posible un registro temprano con entrega tardía de la bonificación, o un orden especial para esta carta. Comprueba la presencia de Absorción antes y después, la desaparición del texto original y la ausencia de una segunda acción. La pregunta aparte sobre el momento del Combate queda en B-917.

**Testimonio de Solo · búsqueda por fotogramas**　[J07 · Catalogue](https://tesl-decks.com/en/cards/auridon-paladin-bm) · [T02 · Patch archive](https://legends-decks.com/archives/30854) · [V31 · YouTube](https://www.youtube.com/watch?v=30TjfGUsYl4&t=22s) · [V32 · YouTube](https://www.youtube.com/watch?v=-z-8Ye7s8hI&t=85s)

### 923 · Chef de los Mano Sangrienta · doble Silencio

En TES MEISTERS n.º 12, en 01:37, el presentador cita a TESLA175 de los comentarios del n.º 11. Primero el Silencio quita una bonificación a una criatura y después afecta al Chef. Según el informe, el Chef conserva la bonificación que obtuvo. Es un único testimonio. Enmudecer encaja por su texto; hay que identificarlo en el fotograma. Si la criatura enemiga pierde una bonificación de +3/+0, entonces para un Chef original 2/2 sin otros efectos se pueden distinguir dos totales. Con una bonificación inmediata y su posterior eliminación, quedará un 2/2. Con la bonificación aplicada después del Silencio, el resultado será 5/2. El segundo resultado también admite un procesamiento conjunto de ambos objetivos con la bonificación entregada después. La elección de objetivos no fecha por sí sola la aplicación de los efectos. A diferencia del caso de Paladín, aquí la condición When surge cuando las características cambian dentro de la acción. La expiración de la bonificación de otra carta también podría haber producido el aumento, así que hace falta un fotograma anterior al final del turno. Las comprobaciones por fotogramas de grabaciones de 2019–2021 muestran que un solo efecto de −1/−1 da al Chef tanto +1 de poder como +1 de salud (E108, E107). En el propio vídeo V11, en 02:04, una acción de dos objetivos deja a un 14/10 enemigo en 1/1 con Silencio, y el 2/2 del jugador, llamado Chef por el pie, termina en 15/11 (E109): la ganancia se conserva, aunque no se puede leer si el Chef fue Silenciado.

**Voz y comentarios · cálculo de ejemplo**　[V33 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=97s) · [V34 · YouTube](https://www.youtube.com/watch?v=a9UGY1eV37s&t=0s) · [TM01 · Catalogue](https://tesl-decks.com/en/cards/bloody-hand-chef-yl) · [TM02 · Catalogue](https://tesl-decks.com/en/cards/mute-yq) · [TM03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dg41vx/) · [T04 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dx25h6/) · [E108 · YouTube](https://www.youtube.com/watch?v=1ohO2h8sc_c&t=813s) · [E107 · YouTube](https://www.youtube.com/watch?v=tI9e5hpg2Uw&t=213s) · [E109 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=124s)

### 924 · Dos copias de Umaril · cuándo está disponible el sacrificio para Traicionar

En el episodio del 13 de octubre de 2020 el presentador describe un Umaril en cada bando. Tras Una nueva era, ambos acaban con el jugador que la jugó. El presentador habla de sacrificar uno de ellos para una acción repetida mediante Torre de setas. Es una descripción anterior a X05. Si el menú de Traicionar permite elegir exactamente al Umaril devuelto, este está disponible ya en la elección del sacrificio, antes de que se lleve a cabo la repetición. Para comprobarlo, busca huecos vacíos en las calles, ambas cartas antes de la acción, el resaltado de los sacrificios permitidos y la desaparición de la carta elegida. La identidad de las instancias y la presencia de copias en el mazo no pueden establecerse a partir de lo que se dice. Para Cantor la condición está ligada a la jugada de una acción; para Umaril, a la salida del juego. Una comparación de V11 y V37 no fija una prioridad general de When sobre After. Una comprobación por fotogramas del episodio muestra que después de Una nueva era aparecen dos Umaril 6/3 con Silencio en la calle derecha del jugador que la jugó; la petición de Traicionar solo llega después de que ambos hayan regresado, un Umaril devuelto es elegible y después de la copia de Traicionar ninguno regresa (E92). No se puede saber cuál de los dos era el del rival.

Sobre los objetos de las criaturas tomadas por Una nueva era, un jugador escribió en diciembre de 2024 que van a la pila de descartes del jugador que las tomó, no del propietario anterior (E210). Su captura de pantalla muestra una pila de descartes con objetos en ella, pero no de quién es, ni Una nueva era ni el robo, así que la afirmación descansa solo en sus palabras.

**Observación fotograma a fotograma · límites indicados**　[V37 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=60s) · [X05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/ney85s/) · [X03 · Catalogue](https://tesl-decks.com/en/cards/a-new-era-Be) · [X17 · Catalogue](https://tesl-decks.com/en/cards/umaril-the-unfeathered-yH) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [E92 · YouTube](https://www.youtube.com/watch?v=dn8O1hCRQZ8&t=84s) · [E210 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/1323781456668917840)

### 925 · Traicionar y Therana · dos habilidades After en la primera jugada

En el anuncio de Bethesda, la condición de Traicionar empieza con After you play this action. Therana tiene After you play an action. Para una acción bajo Torre de setas, ambas condiciones se refieren a una misma jugada. Si el jugador sacrifica a Therana, la sola palabra After no basta para predecir si tres copias entrarán en el mazo. El parche 2.6 aporta un punto de referencia aparte. Después de que la única criatura aliada se transforme mediante Invención de Barilzar, su resultado puede sacrificarse para transformar a una enemiga. Así pues, para esta decisión lo que importa es la posición posterior al primer efecto. El parche no define el orden entre dos habilidades After. En el clip V25 Therana no se sacrifica, pero el orden es visible: tres copias de Sublevación de Ulfric entran en el mazo después del efecto de la acción y antes de la petición de Traicionar, y después del efecto de la copia de Traicionar Therana se activa una vez más. Véase A-630. Una grabación de agosto de 2024, el vídeo V13 comprobado fotograma a fotograma, muestra copias de una acción jugada mientras está en juego una criatura 5/10, que se toma por Therana, y ninguna después de que esa criatura sea sacrificada para Traicionar y la acción se vuelva a jugar (E106). El nombre de la criatura y el contador del mazo no son visibles, y los fotogramas no excluyen que una repetición de Traicionar no sea para ella una jugada. Una grabación de diciembre de 2024 muestra que Speaker Terenus, creado por Invención de Barilzar, no da ninguna acción por esa jugada y da una después de la repetición de Traicionar (E91).

**Regla oficial y sus límites**　[BT01 · Houses of Morrowind announcement](https://bethesda.net/en-EU/news/announcing-the-elder-scrolls-legends-houses-of-morrowind) · [BT03 · Houses of Morrowind release](https://bethesda.net/zh-CN/news/the-elder-scrolls-legends-houses-of-morrowind-available-now) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [Y37 · 2.6](https://bethesda.net/en-AU/news/the-elder-scrolls-legends-2-6-patch-notes) · [V25 · Video](../en/TESL_Sun_in_Shadow.html) · [E106 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [E91 · YouTube](https://www.youtube.com/watch?v=PRsZX6i7Ytc&t=2306s)

### 926 · Torre de setas · comprobación mediante el daño letal exacto

En la solución escrita X08 el rival tiene 21 de salud. Therana ataca por 3 en el paso 12. La Artesana empieza con 1 de poder. Recibe cuatro bonificaciones directas de Bendición de Leafwater en los pasos 1, 6, 7 y 15. De los 16 pasos excluimos la criatura del paso 3 y los dos ataques de los pasos 12 y 16. Quedan 13 jugadas de acciones. Ocho jugadas sin repeticiones dan a la Artesana ocho bonificaciones. Otras cinco corresponden a las repeticiones de los pasos 5, 7, 9, 11 y 14. Obtenemos 1 + 4 + 8 + 5 = 18 de poder. Junto con el ataque de Therana suman exactamente 21. Si los efectos de las cartas se repiten, conservando las cuatro bonificaciones directas de Bendición de Leafwater pero quitando las reacciones de la Artesana a las repeticiones, solo salen 16 de daño. Es un cálculo a partir de la ruta publicada con características normales y sin otras bonificaciones. En una grabación hacen falta 18 de poder antes del golpe y la confirmación de la ruta.

**Reconstrucción a partir de una solución**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [BT08 · Catalogue](https://legends-decks.com/archives/30286) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT05 · Catalogue](https://tesl-decks.com/en/cards/mushroom-tower-li) · [J06 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.action) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s)

### 927 · Qué medir cuando se sacrifica a Therana

En X08 Therana se sacrifica para Fuerza implacable. Antes del paso 13 esperamos 14 de poder en la Artesana, tras la Fuerza implacable repetida 16 y tras la última Bendición de Leafwater 18. Para la propia Therana, compara el tamaño del mazo justo antes del paso 13, en la ventana de sacrificio y después del paso 14, antes de Bendición de Leafwater. Si no hay otros movimientos, un aumento de 3 antes de la elección demostrará que las copias ya están en el mazo. Si el tamaño del mazo no se ve entre las jugadas, un aumento final de 3 no determinará el momento del registro. Un aumento de cero con dos Gritos contados descartará que la ausencia de repetición sea la única causa. Para el turno completo, contabiliza por separado el robo del Mentor y los regresos de Bendición de Leafwater desde la pila de descartes. DC08 muestra a Therana mejorada a 4/9 y una bonificación a otra criatura después de que ella salga. En la línea escrita, el sacrificio va acompañado de un Grito sin esa bonificación. No se deben empalmar las pruebas de estas fuentes en una sola secuencia. En V25 los dos barajados de Therana se ven por la animación, pero el tamaño del mazo después de 00:30 no se muestra, así que el aumento no se ha medido.

**Criterios para comprobar una grabación**　[X08 · Catalogue](https://www.elderscrollsportal.de/almanach/Legends%3APilzturm_%28R%C3%A4tsel%29) · [DC08 · Discord](https://discord.com/channels/186207370303504384/1471981802175598592/1490052778268164307) · [V13 · YouTube](https://www.youtube.com/watch?v=oJVb5VGXUsQ&t=157s) · [BT04 · Catalogue](https://tesl-decks.com/en/cards/therana-qt) · [BT06 · Catalogue](https://tesl-decks.com/en/cards/greybeard-mentor-hC) · [BT07 · Catalogue](https://tesl-decks.com/en/cards/dragon-aspect-eJ) · [BT09 · Catalogue](https://tesl-decks.com/en/cards?role=draw.discard) · [V41 · YouTube](https://www.youtube.com/watch?v=RWANI6F6j1o&t=446s) · [V42 · YouTube](https://www.youtube.com/watch?v=bUS9eC_QnIs&t=1025s) · [V25 · Video](../en/TESL_Sun_in_Shadow.html)

### 1003 · Qué atronaches salieron al azar

Para Invocadora de Roca Alta (a la mano) y Refugio del gremio de magos (al juego), en 2019 unos jugadores enumeraron Atronach de las llamas, Atronach de la escarcha y Atronach de la tormenta. Para cada efecto esta es una lista de trabajo. Un solo caso confirmado en que se entregue Atronach de carne, Atronach de lava u otro Atronach refutaría que el trío correspondiente esté completo en esa versión. Todavía no hay una tabla oficial exhaustiva ni datos sobre si las probabilidades son iguales.

**Observación**　[Y03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/c2jiej/) · [Y05 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/dep72w/) · [Y06 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/e3ok46/) · [Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y09 · Catalogue](https://tesl-decks.com/en/cards/mages-guild-retreat-kd) · [Y10 · Catalogue](https://tesl-decks.com/en/cards?role=synergies.creature-types)

### 1006 · Comprobación de la dirección

Un jugador informó de que Llamar al dragón invocó a Paarthurnax. La pregunta inversa sigue abierta. Para confirmar que el propio Paarthurnax da Llamar al dragón, hay que ver el origen del Grito. Que no salga en varias partidas distingue mal entre una prohibición y un resultado poco frecuente. Del mismo modo, los informes de Visión del décimo ojo en lugar de Una nueva era en el undécimo uso de Colegio de Hibernalia se refieren solo al Colegio. Un informe temprano del 18 de julio de 2019 (V40) da el resultado de partida antes de que apareciera Una nueva era. V12 y X07 concuerdan con él. Las observaciones no permiten elegir entre una lista sin cambios y una restricción de las cartas disponibles.

**Observación**　[Y07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/eesrrw/) · [Y08 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/f1rxo4/) · [V12 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=184s) · [X07 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/q26v3m/) · [V40 · YouTube](https://www.youtube.com/watch?v=4gkvrRWJM4o&t=69s)

### 928 · Custodia: qué distingue When de After

Hace falta una grabación en la que la reacción a la destrucción de una Custodia pueda cambiar el resultado del mismo evento. El combate normal no sirve para esto: según 504.2, los participantes infligen daño simultáneamente, y la duplicación del poder de Hechicero de Iliac no afecta al resultado del intercambio. Sirve un efecto de dos instancias consecutivas de daño a Campeón de Yelmo Cortado con Custodia. La primera instancia quita la Custodia, y la segunda no es menor que su salud actual y es menor que su salud con la bonificación de +3. Si el Campeón sobrevivió, la bonificación llegó entre las instancias. Comprueba la versión del cliente y el texto de la carta en el fotograma. Hacen falta grabaciones de antes de 1.66 y de después. El mismo resultado es compatible con un cambio editorial, pero no lo demuestra. Un resultado distinto mostraría que la palabra cambió el comportamiento. En los fotogramas vistos de las grabaciones de Solo_mag de 2023 no se encontró ningún episodio así. La entrada de Custodia en el glosario del cliente a 23.04.2023 no indica el momento de la reacción.

El parche 1.63 explica la palabra After en estas cartas como una aclaración: “to help clarify the proper timing of breaking a Ward”. El cambio de comportamiento de esa misma entrada se refiere solo a Ahnassi. El parche 1.66 devolvió When sin explicación. Esto habla a favor de un cambio editorial, pero no lo demuestra.

Un informe de Steam del 04.07.2017, cuando el texto de Conjurador bretón tenía After, describe un caso relacionado: el Conjurador ataca a Cenicio brutal, se rompe la Custodia y la habilidad del Salvaje inflige 3 de daño y mata al Conjurador antes de que se invoque el Atronach (E18). Si el informe es exacto, con After la reacción a la Custodia llegó más tarde que la habilidad contraria; no hay grabación. Para el texto con When, de 1.66 en adelante, no se ha encontrado esa misma pareja.

**Abierto**　[H01 · 1.63](https://en.uesp.net/wiki/Legends:Patch/1.63) · [H02 · 1.66](https://en.uesp.net/wiki/Legends:Patch/1.66.0) · [H15 · text history](https://en.uesp.net/w/index.php?title=Legends:Daggerfall_Mage&action=history) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [E18 · Steam](https://steamcommunity.com/app/364470/discussions/1/1368380934290860184/)

### 929 · ¿Debe la fuente de un After seguir en juego?

¿Debe la fuente de una habilidad After seguir en juego cuando la habilidad se resuelve? Indicios a favor: un desarrollador escribió en octubre de 2019 que Hannibal Traven tiene que sobrevivir a la acción para aprenderla (N08); informes sobre la Maga de sortilegios (E17) y Cantor de Akatosh (E158, E302). Indicios en contra: un informe de marzo de 2018 sobre Cantor y Speaker Terenus (H86), antes de que en 2.4 se diera a Cantor el momento After. El desarrollador habla de una sola carta, así que no se escribe ninguna regla general. El cliente tiene un método por el cual todas las habilidades excepto Último aliento exigirían la presencia en juego, pero nada en el cliente lo invoca (CC03).

> Se necesita: El cliente original a partir de 2.4: Cantor en una calle llena, la otra calle llena, una acción destruye a Cantor y se sabe que en el mazo hay una criatura del mismo costo. Para la familia de la runa: una Profecía que destruya o devuelva a Saqueadora implacable.

**Abierto**　[R05 · 2.10](https://bethesda.net/tr-TR/news/the-elder-scrolls-legends-2-10-patch-notes) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H04 · 1.65](https://en.uesp.net/wiki/Legends:Patch/1.65) · [A03 · 1.68.0](https://legends-decks.com/archives/31059) · [T03 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/d7fku1/) · [V11 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=246s) · [H86 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/87rtal/) · [E17 · Steam](https://steamcommunity.com/app/364470/discussions/1/1743355067100629856/) · [E158 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/579696991618203649) · [E302 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/510828243885228042) · [N08](https://web.archive.org/web/20191020225130/https://twitter.com/wrapter/status/1185967576712712192)

### 930 · Maestro de los ladrones y Golpe relámpago en 1.64

La entrada de 1.64 puede tomarse por un argumento sobre el destino de un efecto después de que su fuente haya salido. Trata de otra cosa. Maestro de los ladrones permite de forma continua a las criaturas con Hurto un ataque adicional. Golpe relámpago da a una criatura un ataque adicional mediante una acción. Antes de la corrección, retirar Maestro de los ladrones mediante Profecía también privaba a la criatura del ataque que había dado Golpe relámpago. Es una interacción entre dos permisos para atacar. La entrada no tiene que ver con el momento de When y After ni con la regla 603.4.

**Salvedad**　[H14 · 1.64](https://en.uesp.net/wiki/Legends:Patch/1.64) · [J01 · cards.json](https://gist.github.com/Ungaminga/5631b2ed131701802a81cdcd2ef64e18)

### 931 · Dar por perdida la partida bajo Vivec

Respondida: un jugador bajo Vivec que da por perdida la partida pierde. En el código del cliente, darla por perdida termina la partida de inmediato; no se consulta ninguna protección contra la derrota (CC05, versiones 2.5.2 y 2.17.0). Una grabación de 2019 encaja con esto: una derrota bajo un Vivec Exaltado con 39 de salud (E32). Allí no se muestra la causa; según las palabras del autor y la nota del parche 2.5 (E36), probablemente fue un abandono automático. La respuesta descansa en el código.

> Se necesita: Nada. No se ha encontrado una grabación de un abandono elegido en el menú bajo Vivec.

**Respondida**　[X11 · Catalogue](https://legends-decks.com/archives/29387) · [H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [E32 · YouTube](https://www.youtube.com/watch?v=60Z1uwPmDAI) · [E36 · 2.5](https://en.uesp.net/wiki/Legends:Patch/2.5) · [E33 · Client text](TESL_client_strings.txt) · [CC05](TESL_client_code.txt)

### 932 · La protección de Vivec ante daño letal simultáneo

La regla 104.6 no se ha observado para el caso en que ambos jugadores hayan llegado a 0 o menos y Vivec esté en efecto para uno de ellos. Hace falta una grabación: Alit atribulado o Capa de llamas, ambos jugadores al alcance del daño letal, y uno de ellos con Vivec y una criatura con el estado Exaltada.

**Abierto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [PZD08 · D08](https://www.elderscrollsportal.de/almanach/Legends%3AVivec_%28R%C3%A4tsel%29)

### 933 · Jarl Balgruuf y el orden del principio del turno

Que Jarl Balgruuf gana contra Vivec lo dicen jugadores que lo probaron o perdieron así (H80, H81, E31) y la wiki de referencia; no hay grabación (104.4d). No se sabe qué ocurre primero al principio del turno: la comprobación de Jarl Balgruuf, el robo de un mazo vacío o el daño de Alit maldito. Un informe dice que tales efectos van uno a uno y que una victoria a mitad detiene el resto (E12).

> Se necesita: Una grabación del principio de un turno así.

**Abierto**　[H20 · Vivec](https://en.uesp.net/wiki/Legends:Vivec) · [W02 · Catalogue](https://tesl-decks.com/en/cards/jarl-balgruuf-jd) · [H80 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/8a5tgr/) · [H81 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/93vom9/) · [E12 · Steam](https://steamcommunity.com/app/364470/discussions/0/3223871682613635548/) · [E31 · Steam](https://steamcommunity.com/app/364470/discussions/0/1692669912387551036/)

### 934 · Robo sin runas: una condición aparte o salud 0

Dos de los tres casos los responde el código del cliente (CC02); para el primero de ellos hay además una fuente ajena a él. Un robo de un mazo vacío sin runas pone la salud en 0 aunque el jugador se hubiera curado muy por encima de ello (la descripción de un vídeo de 2017 dice lo mismo, E44). Bajo Vivec, la salud positiva pasa a 0 y la salud negativa no cambia. El tercer caso está abierto: si El Corazón Mecánico salva al jugador de un robo así. Según el informe de un jugador, sí se activó cuando The Ultimate Heist dejó en 0 a un jugador sin runas (E14), pero la instrucción del propio Corazón son datos de carta que no se han leído.

> Se necesita: Una grabación de un robo de un mazo vacío sin runas con El Corazón Mecánico en juego.

**Abierto**　[V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [V19 · YouTube](https://www.youtube.com/watch?v=sp78wjXtdGY&t=31s) · [H21 · Out of Cards](https://en.uesp.net/wiki/Legends:Out_of_Cards) · [H26 · 2.9](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-9-patch-notes) · [H78 · YouTube](https://www.youtube.com/watch?v=cwAKILl5TNQ) · [H79 · YouTube](https://www.youtube.com/watch?v=fBi3BqqJ3_4) · [H92 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9tbr8q/) · [E02 · YouTube](https://www.youtube.com/watch?v=tQRu6yCTp_M) · [E14 · Steam](https://steamcommunity.com/app/364470/discussions/0/3057365873442241570/) · [E44 · YouTube](https://www.youtube.com/watch?v=RDUmDUo3Dig) · [E33 · Client text](TESL_client_strings.txt) · [E362 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/242747571326550017) · [CC02](TESL_client_code.txt)

### 935 · ¿Cambió la regla de la derrota simultánea entre clientes?

Fusionada con B-911: si la regla cambió entre el cliente anterior a 2.0 y el posterior es allí el segundo punto abierto, y el empate es el tercero.

> Se necesita: Véase B-911.

**Fusionada con B-911**　[H22 · Afflicted Alit](https://en.uesp.net/wiki/Legends:Afflicted_Alit) · [V18 · YouTube](https://www.youtube.com/watch?v=dPnn9FMvM5k&t=26s) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H84 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/9k66dx/) · [E13 · Steam](https://steamcommunity.com/app/364470/discussions/0/1368380934286038550/) · [E33 · Client text](TESL_client_strings.txt) · [E278 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/475710072132075525) · [E372 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/290572905836969985) · [E376 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/215811968785842176)

### 936 · D11: el Cangrejo del barro rompetobillos devuelto en el cliente a partir de 2.0

Resuelto para el cliente 2.0, octubre de 2018, mediante una grabación (E01). En la Sublevación de Ulfric del tablero de este rompecabezas, el Cangrejo devuelto a la mano no inflige daño: solo golpea el Cangrejo restante, y la salud del rival pasa de 12 a 11. El Guía renegado devuelto sí lleva a cabo su Invocación: la flecha de selección sale de la mano. El autor escribe que esto difiere del cliente antiguo.

Comparado con observaciones anteriores. Las grabaciones de abril y junio de 2018 son del cliente anterior a 2.0, donde los Cangrejos infligen su daño después de todas las peticiones, y de la de abril se infiere que el Cangrejo devuelto también inflige su daño (A-632). El informe de octubre de 2018 de que a la solución le faltaba 1 concuerda con E01, aunque su autor no nombró el paso que falló. La nota de UESP del 13.06.2022 dice que una criatura devuelta sigue activando su Invocación desde la mano, pero su ejemplo es Guía renegado (H77), y con el Guía la grabación concuerda.

Límites. El autor llama error a este comportamiento. El parche 2.3 del 01.11.2018 solo nombra la Invocación con objetivo, y no se sabe si el Cangrejo se corrigió más tarde: no se encontró ninguna grabación de 2019 o posterior. La solución de D11 da 13 de daño en el cliente anterior a 2.0; para versiones posteriores esto no está confirmado. No se ve qué fija el orden en que Sublevación lleva a cabo las habilidades de Invocación; no es la posición en la calle.

Sobre el orden en sí hay afirmaciones de jugadores de 2018 y 2019: Sublevación de Ulfric sigue un orden fijo incorporado en las criaturas, mientras que Conscription las invoca una tras otra (E138). Nadie dio el orden, y no hay grabación.

Otras afirmaciones de 2018, del cliente de Dire Wolf, nombran parejas de criaturas (E270) y una prioridad de cada carta con Buey Nix primero, que un jugador aplica también a Conscription (E271). Son memoria, no una prueba.

**Observación**　[H55 · D11](https://en.uesp.net/wiki/Legends:Sun-in-Shadow_%28puzzle%29) · [S04 · 2.3](https://bethesda.net/en-US/news/the-elder-scrolls-legends-2-3-patch-notes) · [H67 · 06.04.2018](https://www.youtube.com/watch?v=otTRhd6c8WI) · [H68 · 05.06.2018](https://www.youtube.com/watch?v=Mtm8Hhjzgwc) · [H77 · Ulfric’s Uprising](https://en.uesp.net/w/index.php?title=Legends:Ulfric%27s_Uprising&oldid=2642138) · [E01 · 20.10.2018](https://www.youtube.com/watch?v=vL63fiSBGEw) · [E270 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/446154361660375041) · [E271 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/481256781373505536) · [E138 · Discord](https://discord.com/channels/186207370303504384/186207622909788161/467338099140067329)

### 937 · Qué distingue 605.2 de 605.2b

Artesana del Imperio Oriental actúa antes que la Invocación de la criatura invocada (605.2b), pero tiene en cuenta la salud que Aliado fiel obtiene de su propia Invocación (605.2). O bien una Invocación así, con objetivo, llega más tarde que un simple cambio de características, o bien la corrección de 2.14 solo cambió qué mira la comprobación de la Artesana. El texto del parche se acerca más a lo segundo. Informes anteriores a 2.14 muestran que cartas similares se comportaban de forma distinta (H87), lo que habla a favor de un orden fijado carta por carta.

> Se necesita: Una grabación en la que se vea el orden de la bonificación propia de la criatura y la bonificación de la Artesana.

**Abierto**　[S03 · 2.14](https://bethesda.net/ko-KR/news/the-elder-scrolls-legends-2-14-patch-notes) · [H54 · S10](https://en.uesp.net/wiki/Legends:Seeking_Trouble) · [PQ03 · Ragnarocker](https://steamcommunity.com/sharedfiles/filedetails/?id=1950921364) · [H59 · Wispmother](../en/TESL_Solo_2023.html) · [H69 · S10, recording](https://www.youtube.com/watch?v=k8si48VnEbk) · [H87 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/cx3p2b/) · [E162 · 1.60](https://en.uesp.net/wiki/Legends:Patch/1.60) · [E319 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/425470455449649154) · [E403 · Discord](https://discord.com/channels/186207370303504384/186207370303504384/212057308723675136)

### 938 · Lo que no aparece en las grabaciones de Solo_mag de 2023

Se vieron diez clips, cuatro grabaciones cortas y dos directos. No se encontraron en los fotogramas vistos: Cantor de Akatosh, Vivec, Paladín de Auridon, Maestro renegado, Artesana del Imperio Oriental, Alit atribulado en una partida, Custodia ante dos instancias de daño, una carta con Profecía jugada desde una runa, la derrota simultánea de ambos jugadores, un robo de un mazo vacío, una criatura con Caza del tesoro, una carta con Asesinar. El texto emergente en 10:03 de la grabación del 12.04.2023, anotado antes como “Caza del tesoro”, pertenece al objeto “Mapa del tesoro” (en pantalla: «Карта сокровищ»), cuyo texto menciona Caza del tesoro (en pantalla: «Охота за сокровищами»); véase A-632. Estas grabaciones no cierran las preguntas B-910, B-922, B-928, B-929, B-936 y B-937. Los directos no contienen ninguna partida. Véase A-629.

Desde la edición 0.21, las grabaciones del 12.04.2023 y del 13.11.2023 se han visto hasta el final. En la primera, no todas las muertes se comprobaron en pasos de 0,1 segundos: los sacrificios y parte de los combates se comprobaron en seis fotogramas cada uno. Una mano de más de 100 cartas y un intento de añadir una carta a una mano de 100 no están en las grabaciones.

**Nota de método**　[H58 · Glossary](../en/TESL_Solo_2023.html) · [H59 · 17.04.2023](../en/TESL_Solo_2023.html) · [H61 · 31.01.2023](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H65 · 07.11 and 13.11.2023](../en/TESL_Solo_2023.html) · [H70 · 13.11.2023, hand](../en/TESL_Solo_2023.html) · [H71 · 12.04.2023, whole](../en/TESL_Solo_2023.html)

### 939 · ¿Se aplica Letal al daño de Invocación?

Sí. En una grabación publicada el 26.11.2018, Dragón flamígero con Letal inflige 1 de daño con su Invocación a siete criaturas enemigas. Quedan con 2 u 8 de salud, y las siete son entonces destruidas con el efecto verde de Letal (H73). El artículo de Bethesda sobre este clip atribuye el resultado a Letal (H72). La regla es 800.2a.

La grabación se publicó en noviembre de 2018, y el número de compilación no es visible. Para el cliente tardío dos cosas concuerdan con ella. El glosario del cliente dice que Letal destruye una criatura dañada “through combat or other abilities”. En la grabación del 31.01.2023, Dragón flamígero con un Letal otorgado inflige 1 de daño a quince criaturas, y las quince mueren, incluidas las que aún tenían salud; allí la causa de la muerte no se nombra en pantalla.

**Observación**　[H61 · Wildfire Dragon](../en/TESL_Solo_2023.html) · [H58 · Glossary](../en/TESL_Solo_2023.html) · [H72 · Bethesda](https://bethesda.net/en-US/news/top-highlights-of-the-month-november-2018) · [H73 · YouTube](https://www.youtube.com/watch?v=gU_7-ZQXaWM)

### 940 · Cuándo comprueba Madre Noche el contador

Resuelto para una muerte individual. En una grabación publicada el 06.01.2019 el autor dice la cuenta en voz alta: 16. Mueren dos criaturas enemigas, después una más, y el apoyo no se activa. Luego muere una sola criatura, y Madre Noche destella mientras la animación de muerte aún se está reproduciendo; siguen el daño, la curación y el robo. Según esta cuenta, es la vigésima muerte. La habilidad no espera al final del turno. La regla es 604.1b.

Límites. El contador no se muestra en el fotograma, y poco antes de la última muerte el autor dice un número inferior en uno a la cuenta de muertes. Para muertes simultáneas quedan dos lecturas que desde fuera se ven igual: la condición se cumple en la vigésima muerte y el efecto se muestra después del lote, o el contador se comprueba después de todo el lote. En las dos grabaciones con un lote (H62, H75) el efecto llega después de que hayan muerto todas las criaturas del lote.

**Observación**　[H62 · Night Mother](../en/TESL_Solo_2023.html) · [H74 · single death](https://www.youtube.com/watch?v=3D6elXHrS6U) · [H75 · Ice Storm](https://www.youtube.com/watch?v=XH-IGIcR1l8)

### 941 · Robo por runas en una serie de golpes

Una Profecía sí interrumpe una cadena construida sobre After: las grabaciones muestran a Saqueadora implacable y a Sanador de Lucero del Alba esperando la respuesta del rival y continuando después (E19, E22, también E20, E21, E105). El código del cliente tiene una cola aparte para tales habilidades (CC08); allí no se ve que esta espere a una Profecía. Hay dos cosas abiertas: qué ocurre si la Profecía retira a la propia Saqueadora o al propio Sanador (en una grabación la Saqueadora ha desaparecido tras la ventana de Profecía y no inflige ningún punto, E104), y si una serie de golpes independientes también espera.

> Se necesita: Una grabación en la que la Profecía retire a la Saqueadora o al Sanador y la retirada sea visible; una grabación de varios golpes independientes con una Profecía procedente de una runa en medio.

**Abierto**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H63 · Ring of Namira](../en/TESL_Solo_2023.html) · [H64 · 12.04.2023](../en/TESL_Solo_2023.html) · [H93 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/6o1cse/) · [H94 · YouTube](https://www.youtube.com/watch?v=wx6vyaL4CNw) · [E03 · 08.05.2017](https://www.youtube.com/watch?v=A6n9WDyEwNw) · [E04 · 02.07.2017](https://www.youtube.com/watch?v=RC5la-HVKSE) · [E05 · 09.04.2018](https://www.youtube.com/watch?v=hPnQWp_vcDQ) · [E06 · 01.10.2018](https://www.youtube.com/watch?v=SqUZD5aWp6Y) · [E07 · 22.08.2019](https://www.youtube.com/watch?v=GUL6Rr0sK_4) · [E19 · 16.03.2019](https://www.youtube.com/watch?v=6pdbCB1dfmE) · [E20 · 17.03.2018](https://www.youtube.com/watch?v=ppmfWCVc7m0) · [E21 · 09.10.2017](https://www.youtube.com/watch?v=0xgaEVhdp04) · [E22 · 21.12.2018](https://www.youtube.com/watch?v=cE45a5EKW_8) · [E23 · Steam](https://steamcommunity.com/app/364470/discussions/0/1470840994980124364/) · [E105 · YouTube](https://www.youtube.com/watch?v=WFi8PqRw_DY&t=516s) · [E104 · YouTube](https://www.youtube.com/watch?v=nYHVG_v1tbo&t=776s) · [CC08](TESL_client_code.txt)

### 942 · Qué criaturas Madre fatua crean una copia

Con cinco Madres fatuas en juego aparecieron dos copias, y entonces la otra calle quedó llena (H59). Dos Madres fatuas dan dos copias (H82, E09). Esto concuerda con una copia por cada Madre fatua mientras haya sitio (605.4), pero no se excluye un límite de dos.

> Se necesita: El cliente tardío: al menos tres Madres fatuas y tres huecos libres.

**Abierto**　[H59 · Wispmother](../en/TESL_Solo_2023.html) · [H82 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4ymlx6/) · [H83 · Reddit](https://www.reddit.com/r/elderscrollslegends/comments/4zijt8/) · [H76 · 1.59.2](https://en.uesp.net/wiki/Legends:Patch/1.59.2) · [E09 · 21.08.2016](https://www.youtube.com/watch?v=hyHNQ2ePSmg) · [E110 · YouTube](https://www.youtube.com/watch?v=e5Vw1gXgfBs&t=173s) · [E116 · YouTube](https://www.youtube.com/watch?v=UUu093qxKOE&t=263s) · [E237 · Twitch](https://www.twitch.tv/eolis/clip/ExpensiveStupidHummingbirdSwiftRage)

La estructura y la numeración se han preparado según el modelo de Magic Comprehensive Rules del 06.11.2026. Los términos del juego, las condiciones de victoria y el orden de los eventos pertenecen a TESL. Las reglas de MTG no se aplican para llenar lagunas. [Formatting model](https://magic.wizards.com/en/rules) · [Atlas](../en/TESL_Puzzles.html) · [Sources](../en/TESL_sources.html)

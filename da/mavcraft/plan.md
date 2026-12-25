# Plan-visning

> Byg en mission i MavCraft GCS' Plan-visning, skriv den til køretøjet, start eller genoptag den, se dens statistik, tilføj opmålingsmønstre og hegn, og gem dens kort til offline flyvning.

Plan-visningen er stedet, hvor du bygger en mission: vejpunkterne, start-, land- og retur-punkterne, som et køretøj flyver. Åbn den med knappen **Plan** i venstre kant.

> **Alpha-software**
>
> MavCraft GCS er i alpha. Tjek hver mission på kortet og i listen, før du skriver den, og test den i simulatoren først.

## Overblik

![Plan-visningen: kortet øverst med en mission med seks punkter tegnet over et satellitbillede af Mestia, Georgien, og missionslisten i et panel under det, med knappen Skriv og fanerne Mission, Hegn og Samlepunkter i værktøjslinjen](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Kortet fylder toppen af skærmen. **Missionslisten** løber langs bunden: én række pr. punkt, med kommandoen, dens parametre, positionen, højden og referencerammen, og afstanden, hældningen, pejlingen og den anslåede tid fra punktet før. Den første række, **Hjem**, er altid der.

Du kan planlægge uden et køretøj. Tilføj, flyt og gem vejpunkter, uden at noget er forbundet. **Læs** og **Skriv** kræver et køretøj, som MavCraft kan se, så de er nedtonede, indtil et er forbundet. En plan, du har ændret, viser en markør **Ikke gemt**.

## Opret en mission

- **Tilføj et vejpunkt:** klik på kortet. Vejpunktet placeres til sidst i missionen, i standardhøjden og referencerammen, der er sat i værktøjslinjen.
- **Tilføj andre punkter:** brug **+Takeoff**, **+Waypoint**, **+Land** eller **+RTL** i værktøjslinjen, eller brug knappen **+** på en række for at tilføje et punkt efter den.
- **Redigér en række:** skift dens kommando i listen, eller skriv dens værdier direkte i rækken.
- **Omarrangér:** træk en række i dens greb til et nyt sted i listen. Du kan også vælge en række og bruge pilene **Flyt op** og **Flyt ned**.
- **Slet:** vælg en række, og tryk på **Slet**, eller brug sletknappen på rækken.

Hjem bliver altid først. Et vejpunkt ved 0° 0° har ingen position: MavCraft markerer det som sådan, for ArduPilot ville flyve det som ”hvor køretøjet er lige nu”. Klik på rækkens markør, og træk den derefter til det sted, du vil have det.

## Skriv missionen til køretøjet

![Nærbillede af missionslistens rækker, med chippen Skrevet til køretøj 1, knapperne Læs og Skriv over dem, og kolonnerne Kommando, P1 til P4, Lat, Lon og Højde](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Tryk på **Skriv** i værktøjslinjen for at sende missionen til det forbundne køretøj. **Læs** gør det modsatte: den indlæser køretøjets mission på kortet.

![Plan-værktøjslinjen med fanerne Mission, Hegn og Samlepunkter, en grøn chip med teksten Skrevet til køretøj 1, 6 punkter, 19:16, og knapperne Læs og Skriv](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Chippen ved knapperne siger, hvad køretøjet har:

- **Skriver til køretøj, med en statuslinje:** punkterne er ved at blive sendt. Chippen tæller dem, efterhånden som de sendes.
- **Skrevet til køretøj, med antal punkter og tidspunkt:** køretøjet har denne plan.
- **Ikke på køretøjet endnu:** planen på skærmen er ændret, siden den blev skrevet eller læst. Tryk på **Skriv** for at sende den.
- **Har en anden plan:** køretøjets plan blev erstattet fra en anden jordstation eller et script. Læs den, eller skriv denne.
- **Ikke skrevet, med en årsag:** køretøjet afviste et punkt. Årsagen siger, hvad der er galt, fx ”ugyldigt punkt” eller ”højdereferencen understøttes ikke”. Klik på beskeden for at vælge punktet, den handler om, ret det, og skriv igen.

## Start en mission

Start den skrevne mission fra **Handlinger**-sektionen i **Køretøj**-panelet på Flyv-visningen. **Start mission** beder om en bekræftelse, før den kører. **Arm og start mission** armerer køretøjet først, hvis det ikke er armeret.

- **Genoptag mission:** hvis køretøjet stoppede undervejs, fx efter RTL eller en landing, tilbyder kortet **Genoptag mission** på Flyv-visningen at fortsætte fra et vejpunkt, du vælger. Skift vejpunkt med pilene, og fortsæt derefter. Er intet vejpunkt nået endnu, siger kortet, at missionen starter fra begyndelsen.
- **Afbryd landing:** mens køretøjet er armeret, i AUTO og flyver et landingspunkt, vises **Afbryd landing**. Den får køretøjet til at stige op til landingens afbrydelseshøjde og flyve landingen igen. Den er kun til ArduPlane og QuadPlane.
- **Skift hastighed:** Flyv-visningen kan ændre krydshastigheden under flyvning. ArduPlane tager den i AUTO, GUIDED eller AVOID_ADSB. Copter tager den i AUTO, GUIDED, RTL, FOLLOW eller AVOID_ADSB. Et spring på 5 m/s eller mere op beder dig om en bekræftelse.
- **Kredsflyv her:** højreklik på et punkt på kortet, og vælg **Kredsflyv her…** for at sætte dets radius, retning, hastighed og højde. Det kræver et flyvende køretøj, der kan kredse.

## Missionsstatistik

Antallet af punkter i enden af værktøjslinjen åbner statistikpanelet for missionen (dets tooltip siger ”Vis missionsstatistik”). Det regner ud, hvad missionen kræver, før du flyver den.

![Flyvetid-gruppen i statistikpanelet for missionen: i alt 12:23, krydstogt 11:18, stigning 0:12, nedstigning 0:53, hold og forsinkelser 0:00 og retur hjem 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Flyvetid:** det samlede, og hvor meget af det der er krydstogt, stigning, nedstigning, hold og forsinkelser, samt retur hjem.
- **Rute:** afstanden, hvor meget af den der flyves hjem, det fjerneste punkt fra hjem, og højden over hjem og over jorden.
- **Batteri:** den brugte ladning, og hvad der er tilbage ved landing. Det kræver, at batterikapaciteten er sat under **Opsætning › Batteri**. Den gennemsnitlige strøm kommer fra dette køretøjs flyvninger over et minut eller mere, eller du kan skrive din egen værdi.
- **Andet:** antallet af fotopunkter, hvordan missionen slutter, og stignings- og nedstigningshastighederne.

Højderne over jorden kræver terrænhøjder, som sættes under **Kortindstillinger**. Uden dem regner MavCraft terrænhøjder som højder over hjem.

## Opmåling, hegn og samlepunkter

- **+Opmåling:** tilføjer et opmålingsmønster. **Gitter** flyver baner frem og tilbage over et område. **Korridor** flyver baner langs en vej, en flod eller en kraftledning. **Struktur** flyver ringe omkring en bygning eller et tårn, lag for lag. En køretøjstype, der ikke kan flyve opmålingsmissioner, viser disse valg som utilgængelige.
- **Hegn:** fanen **Hegn** tegner områder og cirkler. Keep-in-områder er dem, køretøjet skal blive inden for. Keep-out-områder er dem, det ikke må flyve ind i. Sæt, hvad køretøjet gør ved hegnet, i **Sikkerhed**-panelet. Se [Indstillingspaneler](https://docs.uavmatrix.com/da/mavcraft/settings/).
- **Samlepunkter:** fanen **Samlepunkter** tilføjer samlepunkter. Klik på kortet for at placere hvert enkelt.

![Fanen Hegn i Plan-værktøjslinjen, med knapperne Læs og Skriv, de fire knapper Keep-in-område, Keep-in-cirkel, Keep-out-område og Keep-out-cirkel, og beskeden om at der endnu ikke er sat nogen zoner](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Fanerne Hegn og Samlepunkter har deres egne knapper **Læs**, **Skriv**, **Indlæs** og **Gem**.

## Gem denne mission til offline brug

**Gem denne mission** (skyikonet i værktøjslinjen) henter kortfliserne og terrænet omkring missionen, så du kan flyve den uden internet. En prik på knappen viser, om området er gemt (grøn) eller delvist gemt (gul). Det offline-preflight-punkt under **Plan › Gem denne mission** lister, hvad der mangler.

Source: https://docs.uavmatrix.com/da/mavcraft/plan/

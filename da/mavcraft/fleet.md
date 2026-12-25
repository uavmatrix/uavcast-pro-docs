# Flåde

> Brug Flåde-panelet i MavCraft GCS' Flyv-visning til at vælge, styre og flyve flere droner, lede en formation og sende én plan til en flåde.

MavCraft GCS er i alpha. Forvent fejl, og test enhver ny arbejdsgang grundigt, før du regner med den.

**Flåde**-panelet viser hvert køretøj, du har parret med MavCraft GCS. Vælg et eller flere køretøjer i det, og send dem derefter kommandoer, flyv dem i formation eller giv dem den samme plan.

## Flåde-panelet

![Flåde-panelet i Flyv-visningen med fire køretøjer: Copter 1 er aktiv og armeret i 42 m med 76 procent batteri; Copter 2 er også armeret og valgt; Copter 3 er afarmeret i Loiter med en batterialarm; Copter 4 er armeret med en forældet forbindelse. Kommandolinjen står nederst i panelet](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Hver række viser ét køretøj:

- Dets navn, med **Aktiv** og en krone på det aktive køretøj.
- Dets flyvetilstand, højde over hjem og afstand til hjem, eller en advarsel som *Batteri på 31 %*.
- **Armeret** eller **Afarmeret**, dets batteriniveau og en prik for forbindelsen: grøn når dataene er aktuelle, gul når de er forældede, rød når forbindelsen er tabt.

Panelets header viser, hvor mange køretøjer der er valgt, ud af det samlede antal.

## Vælg og gør et køretøj aktivt

- Klik på en række for at vælge det køretøj. Shift-klik eller Ctrl-klik tilføjer et køretøj til valget.
- Dobbeltklik på en række, eller tryk på Enter på den, for at gøre køretøjet **aktivt**. HUD'et, Opsætning og Parametre følger det aktive køretøj, medmindre du beholder HUD'et på ét køretøj med **Behold HUD på dette køretøj**.
- **Vælg alle** vælger alle køretøjer. **Ryd** tømmer valget.
- Med to eller flere valgte køretøjer navngiver **Gem som gruppe** valget. Gemte grupper vises som chips over rækkerne: klik på en chip for at vælge dens medlemmer, og brug dens sletteknap for at fjerne gruppen.
- Højreklik på en række for at åbne dens menu.

![Højreklikmenuen for Copter 2 i Flåde-panelet: Vis på kortet, Gør aktiv, Behold HUD på dette køretøj, Følg mig, Led en formation, Opsætning, Parametre, Video, Navn og farve, Køretøjsikon, Køretøjsetiketter, Grupper, Tilstand, Retur til start, Land, Stop og hold, Afbryd og Fjern parring](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Menuen har disse handlinger for ét køretøj:

- **Vis på kortet** centrerer kortet på det og følger det.
- **Gør aktiv**, **Behold HUD på dette køretøj**, **Opsætning**, **Parametre** og **Video**.
- **Følg mig…** og **Led en formation**.
- **Navn og farve**, **Køretøjsikon**, **Køretøjsetiketter** og **Grupper**.
- **Tilstand**, **Retur til start**, **Land** og **Stop og hold**, som kun gælder dette køretøj.
- **Afbryd** holder op med at lytte til køretøjet, men beholder parringen. **Fjern parring** fjerner det fra flåden.

## Kommandér valget

Kommandolinjen nederst i panelet sender kommandoer til de valgte køretøjer. Uden valg sender den til hele flåden, og etiketten siger det (*Kommando, alle 4 køretøjer*).

![Flåde-kommandolinjen for to valgte køretøjer: knapperne Arm, Takeoff, Mission, Tilstand, RTL, Land og Afarm på en række; under dem en knap Formation og en rød bjælke Hold for at stoppe alle](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Knapperne er **Arm**, **Takeoff**, **Mission**, **Tilstand**, **RTL**, **Land** og **Afarm**. **Tilstand** viser de flyvetilstande, alle målene deler, og derefter dem, kun nogle af dem har.

Hver kommando åbner en forhåndsvisning, før noget sendes. Forhåndsvisningen siger, hvad der sker med hvert køretøj, fx *Lander her fra 40 m*, og den lister alle køretøjer, der springes over, og hvorfor, fx *Allerede afarmeret*. Du kan forskyde højderne, så hvert køretøj stiger et trin højere end det før, og sætte et startinterval i sekunder, så køretøjerne starter et efter et. Skub for at sende.

**Hold for at stoppe alle** stopper alle armerede køretøjer, hvor de er. Tryk og hold den nede i et sekund.

## Formationsflyvning

En formation har én leder og vingemænd. Lederen flyver som normalt, og vingemændene holder deres pladser omkring den.

![Dialogen Flyv i formation med Copter 1 som leder, formen V valgt, afstand 15 m og højdelag 5 m. Copter 2 er afkrydset som vingemand i lag 1 og 5 m højere; Copter 3 er afkrydset, men flyver ikke; Copter 4 er ikke afkrydset. En skyder nederst læser Skub for at starte med 1 vingemand](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Sådan starter du en formation:

1. Vælg køretøjerne, to eller flere, og vælg **Formation** i kommandolinjen. Eller højreklik på et køretøj og vælg **Led en formation**.
2. Vælg **Leder**. Det aktive køretøj vælges først.
3. Vælg en form: V, Linje side om side, Kolonne, Echelon højre, Echelon venstre, Diamant, Boks eller Cirkel.
4. Sæt **Afstand**, fra 5 til 200 m mellem nabopladser, og **Højdelag**, fra 0 til 20 m, så ingen to vingemænd flyver i samme højde.
5. Sæt kryds ved vingemændene. En vingemand skal være armeret og flyve med en position for at være med. Et køretøj, der ikke er klar, siger hvorfor, fx *Flyver ikke*.
6. Skub for at starte.

Fra da af skifter vingemændene til Guided og følger lederens position og kurs. Flyv hertil, mission, hold, højde og hastighed, der sendes til gruppen, går til lederen, og vingemændene følger den. Retur, land og tilstandsskift går til alle køretøjer. En vingemand forlader formationen, når dens tilstand skifter, eller når du sender den en kommando af sin egen. Fly flyver til et punkt foran deres plads og sætter fart op eller ned for at holde det.

**Stop** i formationskommandolinjen i Flåde-panelet afslutter formationen, og vingemændene holder, hvor de er, indtil du sender dem en kommando. Hvis lederen går tabt eller afarmeres, holder alle vingemændene.

## Send én plan til en flåde

I Plan-visningen sender knappen **Til flåden** i værktøjslinjen én plan til flere køretøjer, hver på sin egen rute. Den kræver to eller flere køretøjer i flåden.

![Plan-visningens værktøjslinje med fanerne Mission, Hegn og Samlepunkter, knapperne Læs og Skriv, knappen Til flåden med et gruppeikon, og en delvis synlig knap Flyv](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Hvert køretøj får sin egen kopi af planen. Du vælger, hvordan rutene deles ud:

- **Side om side** giver hvert køretøj hele planen, flyttet sidelæns i forhold til det næste, med et mellemrum mellem rutene.
- **Del baner** fordeler vejpunkterne, så hvert køretøj flyver sit eget sæt opmålingsbaner.

Du kan også sætte højdetrinnet mellem køretøjerne, startintervallet i sekunder og den mindsteafstand, rutene skal holde fra hinanden. Før noget sendes, tjekker MavCraft rutene mod hinanden over tid og advarer, hvis to køretøjer kommer tættere på hinanden end mindsteafstanden.

## Tilføj en drone

![Overskriften på Flåde-panelet: titlen Flåde, en tæller 2 af 4 valgt, linkene Ryd og Vælg alle, en knap + Tilføj, og ikonerne for minimer og åbn i eget vindue](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Klik på **+ Tilføj** i Flåde-panelets header for at forbinde endnu et køretøj ved siden af dem, der allerede er forbundet. Indtast dets Connect ID, UDP-port, TCP-adresse eller USB-port. Den samme formular åbnes med **Tilføj køretøj** i Forbindelser-panelet.

Køretøjer, som MavCraft hører på en forbindelse, men som ikke er i flåden, vises under **Nyt køretøj set**. Kun køretøjer, du tilføjer, får kommandoer. Et køretøj, der deler system-ID med et andet køretøj, beder dig om at give det et nyt ID.

## Minimer og åbn i eget vindue

Flåde-panelets header har også to knapper:

- **Minimer** flytter flåden ind i navigationen.
- **Åbn flåden i sit eget vindue** viser panelet i et separat vindue. Valg og følge-indstillinger holdes i takt mellem hovedvinduet og Flåde-vinduet.

Til de flyvekontroller, der styrer de valgte køretøjer under flyvning, se [Flyvekontroller](https://docs.uavmatrix.com/da/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/da/mavcraft/fleet/

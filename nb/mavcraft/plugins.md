# Utvidelser

> Hva en MavCraft GCS-utvidelse er og hvordan du bruker den: installering fra registeret, merkene Offisiell, Fellesskap, Gjennomgått og Ikke verifisert, hva en utvidelse legger til (temaer, HUD-oppsett, kartlag, sjekklister, Lua-skript, kommandoer, erstattede visninger og drivere), forslag til parametere og oppdrag, merket Flyr dronen og Flytilgang, utvidelser med full tilgang, sikkerhetslinjen, signering og trygg oppstart.

Utvidelser legger til gadgeter, temaer, kartdata, kommandoer, enhetsdrivere og andre funksjoner i MavCraft GCS uten å endre appen. Du installerer dem fra siden **Utvidelser**. UAVmatrix' egne utvidelser, som **Agent MCP** (se [Agentstyring (MCP)](https://docs.uavmatrix.com/nb/mavcraft/plugins/agent-control/)), er oppført under **Fra UAVmatrix**.

## Typer utvidelser

Utvidelsens side sier hvilken type den er.

| Type | Hva den er | Hva som kjører |
| --- | --- | --- |
| **Bare data** (pakke) | Fargetemaer, HUD-oppsett, kartlag, sjekklister før flyging og Lua-skript for dronen. | Ingenting. MavCraft bruker dataene selv. |
| **Gadgeter og sider** (UI-utvidelse) | En liten nettside: gadgeter, kommandoer, en side som kjører i bakgrunnen, eller en side som erstatter en innebygd visning. | Koden kjører i en sandkasse. Den når MavCraft bare gjennom SDK-en. Se [Sandkassen](https://docs.uavmatrix.com/nb/mavcraft/plugins/#the-sandbox). |
| **Enhetsdriver** | Leser en enhet, som en sonar eller en gassensor, på én port du velger, og viser verdiene. | I en sandkasse inne i MavCraft, med begrenset CPU og minne. Den får bare den porten. Bare på datamaskin. |
| **Program med full tilgang** | Sitt eget program på datamaskinen din, for ting en sandkasse ikke kan gjøre, som et leverandørs kameraprogram eller radioprogram. | Et eget program med brukerkontoens fulle rettigheter. Se [Full tilgang til denne datamaskinen](https://docs.uavmatrix.com/nb/mavcraft/plugins/#full-access-to-this-computer). Bare på datamaskin. |

## Installer en utvidelse

1. Åpne **Utvidelser** fra venstre sidefelt. Bruk brikkene for å vise bare **Pakker**, **Gjennomgåtte** utvidelser, **Oppdateringer** eller utvidelser som **Fungerer med denne dronen**.

2. Velg en utvidelse. Panelet lister hva den har lov til å gjøre, med det farligste først.

3. Klikk på **Installer**. Dialogen ber deg godta hver tillatelse utvidelsen lister.

   - Fellesskapsutvidelser ber deg krysse av i en risikoboks.
   - En utvidelse som kan fly dronen ber om sin egen avkrysning. Se [Flyr dronen](https://docs.uavmatrix.com/nb/mavcraft/plugins/#flies-the-drone).
   - En utvidelse med full tilgang ber deg krysse av for **Jeg forstår at dette programmet kan gjøre alt brukerkontoen min kan**, ved hver installasjon og hver oppdatering.

4. Bruk det den legger til fra siden sin. Se [Hva den legger til](https://docs.uavmatrix.com/nb/mavcraft/plugins/#what-it-adds).

For å administrere installerte utvidelser, åpne **App › Utvidelser**. Der kan du slå en utvidelse av eller på, rulle tilbake en oppdatering, fjerne den, eller slå **Alle utvidelser av** på en gang.

Ingenting installeres eller oppdateres av seg selv. En oppdatering som legger til en tillatelse, spør deg igjen. Oppdateringer venter til alle droner er avarmert.

## Hva den legger til

En utvidelses side har en liste som heter **Hva den legger til**. Hvert punkt har en knapp som bruker det, så du slipper å lete i appen. Knappene virker mens utvidelsen er på.

| Punkt | Knapp | Hva skjer |
| --- | --- | --- |
| Gadget | **Legg til i Fly** eller **Vis** | Legger gadgeten til i Fly-visningen, eller viser den som allerede er der. |
| Fargetema | **Bruk** | Bytter appen til temaet. Du kan også velge det under **App › Utseende › Utvidelsestema**. |
| HUD-oppsett | **Bruk på HUD** | Erstatter HUD-oppsettet ditt for den fartøystypen. **Tilbakestill** i HUD-oppsettredigereren henter standarden tilbake. |
| Kartlag | **Vis** eller **Skjul** | Viser laget på alle kart. Du finner også utvidelseslag under **Kart › Utvidelseslag**. |
| Preflight-sjekkliste | **Legg til i forflyvning** | Legger punktene til i sjekklisten din før flyging. De blir dine, så de blir værende hvis du fjerner utvidelsen. |
| Lua-skript | **Installer på dronen** | Kopierer skriptet til flykontrolleren (bare ArduPilot). Bare når alle droner er avarmert, og etter en bekreftelse. |
| Kommando | **Kjør** | Kjører en Ctrl+K-kommando. Se [Kommandoer](https://docs.uavmatrix.com/nb/mavcraft/plugins/#commands). |
| Erstatter en visning | **Bruk i stedet for Fly** (eller en annen visning) | Se [Visninger vist av en utvidelse](https://docs.uavmatrix.com/nb/mavcraft/plugins/#views-shown-by-a-plugin). |
| Verdi | (ingen) | En verdi fra en enhetsdriver. Se [Enhetsdrivere](https://docs.uavmatrix.com/nb/mavcraft/plugins/#device-drivers). |

### Temaer

Et utvidelsestema endrer fargene, og kan også endre skrifter, størrelser og former i hele appen. Det gjelder bare mens utvidelsen er på. I trygg oppstart, når utvidelsen er av, og etter **Alle utvidelser av**, går appen tilbake til det vanlige utseendet.

Mens et utvidelsestema er på, vises [sikkerhetslinjen](https://docs.uavmatrix.com/nb/mavcraft/plugins/#the-safety-strip) nederst i vinduet.

### Kommandoer

Utvidelser kan legge til kommandoer på tre steder:

- **Ctrl+K**, kommandopaletten;
- **høyreklikkmenyen på alle kart**, med stedet du klikket på;
- **et fartøys meny**, med det fartøyet.

Hver kommando vises med utvidelsens navn. En kommando kan ikke gjøre noe utvidelsen ikke allerede kan gjøre: hvert kall den gjør, kontrolleres mot tillatelsene. Hvis en kommando trenger utvidelsens gadget og ingen vises, sier MavCraft at du må vise gadgeten først.

Noen utvidelser kjører en side uten vindu mens de er på, så kommandoene deres virker uten en gadget. Det er tillatelsen **Kjør i bakgrunnen**.

### Forslag

En utvidelse kan foreslå endringer i parametere eller et oppdrag. Den skriver dem aldri selv. Du får et kort som sier hva utvidelsen foreslår:

1. Trykk **Gjennomgå**. Endringene går inn i **Parametere**, eller oppdraget inn i **Planlegg**, som ulagrede endringer merket med utvidelsens navn.
2. Se på dem. Endre eller fjern dem som du vil.
3. Bare **Skriv** din sender noe til dronen.

Trykk **Avvis** for å kaste forslaget.

### Visninger vist av en utvidelse

En utvidelse med tillatelsen **Erstatt innebygde visninger** kan vise sin egen side i stedet for Fly, Planlegg, Oppsett, Parametere eller Verktøy. Ingenting endres før du trykker **Bruk i stedet for Fly** (eller visningen den nevner) på utvidelsens side.

Visningen viser da en linje øverst: **Vist av** utvidelsen, og **Bruk innebygd visning**. Ett klikk tar deg tilbake, og MavCraft husker valget ditt for den visningen. [Sikkerhetslinjen](https://docs.uavmatrix.com/nb/mavcraft/plugins/#the-safety-strip) blir nederst. Ingenting erstattes i trygg oppstart, eller mens utvidelsen er av.

### Enhetsdrivere

En driver leser en enhet på en seriell port på denne datamaskinen, en UDP-socket eller en TCP-forbindelse. På utvidelsens side, under **Enhetsport**:

1. Velg porten (og farten for en seriell port), eller skriv inn enhetens adresse.
2. Trykk **Start**.

Siden viser om den kjører, hvor mange verdier per sekund den leser, verdiene sine og siste feil. Tallverdier vises også i **Status** under **Plugin-verdier**, i verdivelgeren for gadgeter (Hurtigverdier, visere og stolper) og i varselregler, med navn som «Distance (Line sensor)».

En driver kan ikke ta en seriell port som en forbindelse til en drone bruker. Hvis den feiler, prøver den på nytt tre ganger, og stopper så helt til du trykker **Start**. Drivere kjører bare på datamaskin.

## Merker

Hver utvidelse har ett av disse merkene.

| Merke | Betydning |
| --- | --- |
| **Offisiell** | Laget av UAVmatrix. |
| **Fellesskap** | Laget av noen andre og oppført i registeret etter en pull request. UAVmatrix har ikke testet den fullstendig. Installasjonsprogrammet ber deg krysse av i en risikoboks. Test den i simulatoren først. |
| **Gjennomgått** | En fellesskapsutvidelse der en vedlikeholder har lest den nåværende versjonen. Det er ikke et løfte om at den er trygg å fly med. |
| **Ikke verifisert** | Lastet fra en mappe på datamaskinen din, ikke fra registeret. Se [Ikke verifiserte utvidelser](https://docs.uavmatrix.com/nb/mavcraft/plugins/#unverified-plugins). |

To røde merker advarer deg om hva en utvidelse kan gjøre:

- **Flyr dronen**: den kan sende flykommandoer. Se [Flyr dronen](https://docs.uavmatrix.com/nb/mavcraft/plugins/#flies-the-drone).
- **Full tilgang til denne datamaskinen**: den kjører sitt eget program. Se [Full tilgang til denne datamaskinen](https://docs.uavmatrix.com/nb/mavcraft/plugins/#full-access-to-this-computer).

## Tillatelser

Installasjonsdialogen lister hver tillatelse før du godtar. En oppdatering som legger til én, spør igjen.

| Tillatelse | I dialogen | Hva den lar utvidelsen gjøre | Risiko |
| --- | --- | --- | --- |
| `telemetry.read` | Les telemetri | Lese posisjon, høyde, fart, batteri og modus for dronene dine, og verdiene til kjørende enhetsdrivere. | Lav |
| `gadget` | Legg til gadgeter | Legge gadgeter til i Fly-visningen og beholde innstillingene deres med oppsettet ditt. | Lav |
| `notify` | Vis meldinger | Vise korte popuper med navnet sitt, opptil 6 i minuttet. | Lav |
| `storage` | Behold egne innstillinger | Beholde en liten lagring på denne datamaskinen, opptil 256 KB. | Lav |
| `net` | Nå internett | Hente https-adresser, bare på vertene den lister. En pakke bruker den til kartfliser. | Middels |
| `service` | Kjør i bakgrunnen | Kjøre en side uten vindu mens utvidelsen er på. | Middels |
| `params.propose` | Foreslå parameterendringer | Lese dronens parametere og foreslå nye verdier. Ingenting skrives før du trykker Skriv. | Middels |
| `mission.propose` | Foreslå oppdrag | Lese planen og foreslå et oppdrag. Ingenting sendes før du trykker Skriv. | Middels |
| `ui.replace` | Erstatt innebygde visninger | Vise sin egen side i stedet for en innebygd visning, bare etter at du slår det på. | Middels |
| `local.server` | Lytt på denne datamaskinen | Lytte på 127.0.0.1, bare for programmer på denne datamaskinen. Agent MCP bruker den. | Middels |
| `device.port` | Bruk en enhetsport | Lese og skrive til den ene porten du velger på siden. Ingen droner, filer eller internett. Bare drivere. | Høy |
| `vehicle.scripts` | Legg Lua-skript på dronen | Tilby Lua-skript du kan installere på flykontrolleren, bare når du trykker Installer med alle droner avarmert. | Høy |
| `flight.command` | Flyr dronen | Sende flykommandoer gjennom kommandogrensen, bare til droner du tillater. Vises med det røde merket **Flyr dronen**. | Høy |
| `system.full` | Full tilgang til denne datamaskinen | Kjøre sitt eget program med brukerkontoens rettigheter. MavCraft kan ikke begrense hva det gjør. | Full (over høy) |

Det finnes ingen tillatelse for rene MAVLink-meldinger, armering utenfor kommandogrensen, skriving av parametere uten deg, forbindelser eller filer. Porten en driver bruker, er den du velger, aldri en forbindelse til en drone.

## Flyr dronen

En utvidelse med tillatelsen `flight.command` har et rødt merke **Flyr dronen** på oppføringen sin, i installasjonsdialogen og i utvidelseslisten. Installasjonsdialogen ber om en ekstra avkrysning.

- **Bare gjennom kommandogrensen.** Utvidelsen sender typede forespørsler, som ta av, fly til, kretse, returnere eller lande. MavCraft kontrollerer hver mot dronens type, tilstand og grensene dine, og overvåkeren følger med på oppdraget. Utvidelsen sender aldri kommandoer rett til dronen.
- **Ingenting flyr før du tillater det.** Installering gir ingen tillatelser. På utvidelsens side, under **Flytilgang**, velg for hver drone: **Nei (kun se)**, **Spør for hver jobb** (hver jobb venter på at du godkjenner den i topplinjen) eller **Uten å spørre**. Velg **Denne økten** eller **Alltid**.
- **Stopp den når som helst.** **Trekk tilbake** (per drone, eller **Trekk tilbake alle**) stopper utvidelsens oppdrag med én gang; dronene holder posisjon. **Stopp** i topplinjen eller i sikkerhetslinjen gjør det samme. Å slå utvidelsen av, fjerne den, oppdatere den og **Alle utvidelser av** stopper oppdragene også.
- **Du tar alltid over.** Endrer du modus, beveger sticksene eller trykker Return, slipper jobben taket på den dronen med en gang.
- **Bare simulatorer.** I denne versjonen avvises alle ekte droner, uansett hva du tillater. En ikke verifisert utvidelse kan bare fly simulatorer.

Grensene en utvidelse må holde seg innenfor, som høyeste høyde og lengste avstand, er de under **App › Utvidelser › Grenser for flyvende utvidelser**. De gjelder for alle flyvende utvidelser, også Agent MCP. Hver forespørsel, avvisning og kommando skrives til `plugin-flight-audit.jsonl` i loggmappen.

For Agent MCP, se [Agentstyring (MCP)](https://docs.uavmatrix.com/nb/mavcraft/plugins/agent-control/).

## Full tilgang til denne datamaskinen

En utvidelse med full tilgang kjører sitt eget program på datamaskinen din, med brukerkontoens rettigheter. Den kan lese, endre og sende filene dine, bruke nettverket og enhetene, og gjøre alt du kan gjøre. MavCraft kan ikke sette den i sandkasse. Derfor:

- den har det største røde merket, **Full tilgang til denne datamaskinen**, på kortet, siden og i **App › Utvidelser**;
- installasjonsdialogen ber deg krysse av for **Jeg forstår at dette programmet kan gjøre alt brukerkontoen min kan**, ved hver installasjon og hver oppdatering;
- i registeret må den være **åpen kildekode**, programmet må være **bygget fra kildekode av registeret**, og **hver versjon må være gjennomgått** av en vedlikeholder. MavCraft nekter å installere en som ikke er gjennomgått;
- MavCraft kontrollerer at programmet er det registeret signerte, før hver oppstart. Er det endret, starter det ikke.

Flykommandoene går fortsatt bare gjennom kommandogrensen, til droner du tillater.

På utvidelsens side, under **Program**, ser du om den kjører, hvor ofte den har startet på nytt etter en krasj, og loggen sin. **Stopp** holder den til du trykker **Start**. Hvis den krasjer tre ganger på rad, forblir den stoppet til du trykker **Start**.

Den kjører aldri i trygg oppstart. **Alle utvidelser av**, å slå den av, fjerne, oppdatere eller rulle tilbake den, en blokkering fra registeret og å lukke MavCraft stopper den og alt den startet. Utvidelser med full tilgang kjører bare på datamaskin.

Installer en bare når du stoler på forfatteren og trenger det den gjør.

## Sikkerhetslinjen

Mens et utvidelsestema er på, en visning vises av en utvidelse, eller en utvidelse flyr, har MavCraft en tynn linje nederst i vinduet. Ingen utvidelse kan dekke den eller endre utseendet på den. Den viser:

- hvor mange droner som er armert;
- det nyeste kritiske alarmet eller failsafe-hendelsen;
- hvilken utvidelse som flyr, med **Stopp**;
- **Bruk innebygd visning** når en utvidelse viser en visning;
- **Alle utvidelser av**, som ber deg bekrefte i selve linjen.

## Signering og kontroller

Utvidelser fra registeret kontrolleres før de installeres.

- **Signert liste.** Registeret publiserer listen sin over utvidelser (`index.json`) med en Ed25519-signatur. MavCraft har med seg registerets offentlige nøkler. En liste som ingen av disse nøklene kan verifisere, avvises, også en hurtiglagret kopi.
- **Pakkekontroll.** En nedlastet pakke må samsvare med størrelsen og SHA-256-hashen som den signerte listen oppgir. Hvis ikke, pakker MavCraft den ikke ut.
- **Filkontroll.** Den signerte listen har også SHA-256 for hver fil i pakken. Etter utpakking må ingenting mangle, være endret eller være ekstra. En utvidelse med full tilgang kan ikke installeres uten denne listen.
- **Manifestkontroll.** `plugin.toml` i pakken må samsvare nøyaktig med den signerte oppføringen, også tillatelsene, vertene den kan nå og gadgetene sine.
- **Trygg utpakking.** Filer pakkes ut i en ny mappe. Stier som ville havne utenfor den mappen, og lenker, avvises.
- **Blokkeringsliste.** Registeret kan blokkere en utvidelse. MavCraft slår den da av: en utvidelse som kan fly, stoppes med én gang, og andre ved neste avarmering. En blokkert utvidelse kan ikke slås på igjen.

Utvidelser som er lastet fra en mappe, er ikke signert av registeret, så de er alltid **Ikke verifisert**.

## Ikke verifiserte utvidelser

En utvidelse som er lastet fra en mappe på datamaskinen din, kjører bare med en simulator, demoen eller avspilling av en logg. For å la den kjøre med ekte droner, slå på **Ikke verifiserte utvidelser på ekte droner** under **App › Utvidelser**. Slå det av igjen når du ikke trenger det.

Det er to ting som aldri endres med den bryteren:

- En ikke verifisert utvidelse kan bare fly simulatorer.
- Programmet til en ikke verifisert utvidelse med full tilgang starter bare når du slår på **Kjør ikke-verifiserte utvidelser med full tilgang** under **App › Utvidelser**, og aldri mens en ekte drone er tilkoblet. Den bryteren er for utviklere av utvidelser.

## Sandkassen

Utvidelseskode kjører ikke i MavCraft-hovedvinduet.

- En UI-utvidelses side vises i en sandkassert ramme. Den har ingen informasjonskapsler, ingen lokal lagring, ingen tilgang til appens indre og ingen tilgang til MavCraft-vinduet.
- Den kan bare laste sine egne filer. Den kan ikke åpne nettforbindelser eller rammer på egen hånd.
- Hvert kall til MavCraft går gjennom en megler, som kontrollerer det mot tillatelsene du godtok. En utvidelse som er av, får ingenting.
- Nettverkstilgang går bare gjennom MavCraft, bare til vertene utvidelsen lister, over https.
- En enhetsdriver kjører i en tolk inne i MavCraft, med grenser for CPU og minne. Den får bare sin port.

## Trygg oppstart

For å kjøre MavCraft med alle utvidelser av, start det med alternativet `--no-plugins`. Du kan også trykke **App › Utvidelser › Alle utvidelser av** mens MavCraft kjører. Ingenting kjører før du slår utvidelsene på igjen: ingen gadgeter, temaer, erstattede visninger, drivere, programmer eller flyoppdrag. Utvidelsessiden viser en melding når MavCraft ble startet i trygg modus.

## Gode vaner

- Installer bare det du trenger, og les tillatelsene før du godtar.
- Foretrekk en pakke eller en gjennomgått utvidelse når du har valget.
- Test en fellesskapsutvidelse eller en ikke verifisert utvidelse i simulatoren eller demoen først.
- Hold **Ikke verifiserte utvidelser på ekte droner** og **Kjør ikke-verifiserte utvidelser med full tilgang** av, med mindre du har en grunn til å slå dem på.
- Meld fra om en skadelig utvidelse til [utvidelsesregisteret](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Eksempelutvidelser

[Utvidelsesregisteret](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) har et eksempel på hver type. Last inn ett med **Utvidelser › Last inn fra mappe…** for å se hva det gjør.

| Eksempel | Viser |
| --- | --- |
| Regnvarsel | En gadget med regnvarsel og en advarsel. Se [Regnvarsel](https://docs.uavmatrix.com/nb/mavcraft/plugins/rain-watch/). |
| Feltpakke | Et tema, et HUD-oppsett, kartlag, en sjekkliste og et Lua-skript. |
| Hurtigkommandoer | Kommandoer i Ctrl+K og i kart- og fartøymenyene, med forslag til parametere og oppdrag. |
| Enkelt cockpit | Et cockpit med store tall, som du kan bruke i stedet for Fly-visningen. |
| Kretsing her | En flyvende utvidelse: kretser en simulator rundt stedet den er. |
| Linjesensor | En enhetsdriver for en seriell avstandssensor. |
| Hello (full tilgang) | Et program med full tilgang som viser en popup når en drone stiger over 10 m. |

## Sider i denne delen

- [Agentstyring (MCP)](https://docs.uavmatrix.com/nb/mavcraft/plugins/agent-control/): Agent MCP-utvidelsen, som lar KI-agenter fly simulatorer.
- [Regnvarsel](https://docs.uavmatrix.com/nb/mavcraft/plugins/rain-watch/): den offisielle eksempelutvidelsen.
- [Bygg en utvidelse](https://docs.uavmatrix.com/nb/mavcraft/plugins/developers/): hvordan du skriver en utvidelse av hver type, tester den og legger den inn i registeret.

Source: https://docs.uavmatrix.com/nb/mavcraft/plugins/

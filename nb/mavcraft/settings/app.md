# App, logger og hjelp

> Endre temaet, språket og enhetene i MavCraft GCS, styr utvidelser og oppdateringer, finn og spill av flylogger, og send diagnostikk til support.

Disse panelene er i **venstre sidefelt**. De handler om MavCraft selv, ikke om ett fartøy.

## Utseende

![Utseende-seksjonen: tema Mørkt eller Lyst, grensesnittstørrelse fra 80 til 150, språk, og Startskjerm på](https://docs.uavmatrix.com/nb/img/mavcraft/settings/app-appearance.webp)

- **Tema:** mørkt, eller lyst for sterkt dagslys.
- **Grensesnittstørrelse:** gjør alt større eller mindre. **Ctrl +**, **Ctrl −** og **Ctrl 0** gjør det samme.
- **Språk:** MavCraft snakker 36 språk. Endringen skjer med en gang.
- **Startskjerm:** vises i Fly mens ingen drone er tilkoblet, med dronene dine og det du jobbet med sist.

## Enheter

![Enhetsseksjonen: systemene Metrisk, Imperial og Luftfart, og et valg for avstand, høyde, fart, stigehastighet og temperatur](https://docs.uavmatrix.com/nb/img/mavcraft/settings/app-units.webp)

Velg et **System**, eller sett hver enhet selv. **Luftfart** bruker fot for høyde, knop og fot per minutt, og meter for avstand.

Enhetene endrer bare det du ser. Parametere på fartøyet beholder sine egne enheter.

## Utvidelser

![Utvidelses-seksjonen: Alle utvidelser av, satt til Av, og en knapp Åpne Utvidelser](https://docs.uavmatrix.com/nb/img/mavcraft/settings/app-plugins.webp)

**Alle utvidelser av** stopper alle utvidelser på en gang. Bruk den for å finne ut om en utvidelse skaper et problem. **Åpne Utvidelser** viser listen over utvidelser du kan installere. Se [Utvidelser](https://docs.uavmatrix.com/nb/mavcraft/plugins/).

### Grenser for flyvende utvidelser

![Grenser for flyvende utvidelser: høyeste høyde 120 m, lengst fra hjem 500 m, høyeste fart 15 m/s, lavest batteri 25 %, største vipp 60° og lengste jobb 30 minutter](https://docs.uavmatrix.com/nb/img/mavcraft/settings/app-limits.webp)

Ingen utvidelse som flyr en drone kan gå utenfor disse grensene, og det gjelder også KI-agenter. Du velger også, per drone og per utvidelse, om den i det hele tatt får fly. Se [Agentstyring](https://docs.uavmatrix.com/nb/mavcraft/plugins/agent-control/).

## Oppdateringer

- **Se etter oppdateringer** ser etter en ny versjon når appen starter, og deretter hver få timer. Ingenting lastes ned eller installeres før du velger det.
- **Kanal:** **Stabil** er for alle. **Beta** får nye funksjoner tidligere.
- **Sjekk nå** ser med en gang.

En oppdatering installeres aldri mens et fartøy er armert.

## Åpne filer

MavCraft åpner telemetrilogger (`.tlog`), flylogger (`.bin`, `.ulg`) og oppdrag (`.plan`, `.waypoints`) når du dobbeltklikker på dem. For å gjøre MavCraft til standardappen:

**Windows**

Høyreklikk på en logg og velg **Åpne med › Velg en annen app**. Velg MavCraft GCS og kryss av for **Alltid**.

**macOS**

Velg en logg i Finder og trykk **⌘I**. Under **Åpne med** velger du MavCraft GCS, og klikker deretter på **Endre alle**.

**Linux**

Høyreklikk på en logg og velg **Åpne med**. Velg MavCraft GCS og sett den som standard. Dette krever pakken `.deb` eller `.rpm`.

## Logger

**Logger**-panelet tar opp hver flyging og spiller den av igjen.

### Opptak

![Opptak-seksjonen: telemetrilogg Alltid, mappen, lagre logg etter hver flyging på, slett gamle logger Aldri og lagre CSV-logg av](https://docs.uavmatrix.com/nb/img/mavcraft/settings/logs-recording.webp)

- **Telemetrilogg:** **Alltid** tar opp alt fra det øyeblikket du kobler til. **Bare når armert** beholder bare økter der fartøyet var armert.
- **Mappe:** hvor loggene lagres. Mappeikonet åpner den.
- **Lagre logg etter hver flyging:** lager én fil per flyging.
- **Slett gamle logger:** fjerner telemetrilogger som er eldre enn dette. Logger lastet ned fra fartøyet beholdes.
- **Lagre CSV-logg:** skriver også en fil du kan åpne i et regneark.
- **Legg til bokmerke:** markerer dette øyeblikket i loggen. Trykk **B** under flyging.

### Driftslogg

![Driftslogg-seksjonen, fortsatt tom: kommandoer, moduskifter, parameterskrivinger og bokmerker vises her](https://docs.uavmatrix.com/nb/img/mavcraft/settings/logs-operator.webp)

En liste over det du gjorde: kommandoer, moduskifter, endrede parametere og bokmerker, med tid og fartøyets svar.

### Loggfiler

![Logg-seksjonen med knappen Åpne en logg for å spille av](https://docs.uavmatrix.com/nb/img/mavcraft/settings/logs-files.webp)

Loggene dine, nyeste først. **Avspilling** spiller flyturen av igjen på kartet og HUD-en. **Eksporter** lagrer den som CSV, KML for Google Earth eller GPX.

## Hjelp

**Hjelp**-panelet har versjonsnummeret, lenker og hurtigtaster, og hjelper deg når noe er galt.

### Diagnostikk

![Diagnostikk-seksjonen: Last ned diagnostikk, Kopier diagnostikk, Åpne saksiden, detaljert logging av og appens logg med en Vis-knapp](https://docs.uavmatrix.com/nb/img/mavcraft/settings/help-diagnostics.webp)

Hvis noe ikke virker:

1. Slå på **Detaljert logging**.
2. Få problemet til å skje igjen.
3. Klikk på **Last ned diagnostikk** og send filen til support, eller legg den ved en sak på GitHub.

Nøkler, tokener og passord fjernes fra filen. Ingenting sendes av seg selv. Kryss bare av for **Ta med den nyeste flyloggen** hvis du vil dele hvor du har fløyet.

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/app/

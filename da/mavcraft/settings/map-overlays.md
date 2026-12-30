# Kortlag

> Vis luftrum, lufthavne, regnradar, vind og lufttrafik på MavCraft GCS-kortet, hent din gratis openAIP-nøgle, og vælg etiketter, retningslinjer og planlægningsstandarder.

Disse afsnit på fanen **Kort** vælger, hvad der tegnes ovenpå kortet. For selve kortet, se [Kort](https://docs.uavmatrix.com/da/mavcraft/settings/map/).

## Luftrum og lufthavne

![Afsnittet Luftrum og lufthavne: Luftrum slået til, typerne Forbudt, Begrænset, Fare, Kontrolleret og Andet, skjul over 1500 m, fyld, missionstjek og et felt til openAIP-nøglen](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-airspace.webp)

Luftrum kræver en gratis nøgle fra openAIP:

1. Opret en konto på [openaip.net](https://www.openaip.net/), og log ind.
2. Åbn din profil, og gå til **API clients**.
3. Opret en klient, og kopiér dens **API key**.
4. Indsæt den i **openAIP-nøgle**, og klik på **Gem**.

Vælg derefter, hvilke typer du vil vise, og skjul luftrum, der starter langt over dig, med **Skjul over**. **Missionstjek** advarer i Plan, når ruten krydser luftrum eller kommer tæt på en lufthavn.

- **Hent, når kortet flyttes** henter luftrum for de lande, der ses, og gemmer det, så du kan flyve offline.
- **OpenAir-filer** importerer en fil fra din myndighed eller klub. Den kræver ingen nøgle.
- **Lufthavne**, **Helikopterlandingspladser** og **Ring omkring lufthavne** kræver ingen nøgle. Klik på **Opdater** én gang for at hente lufthavnslisten.

> **advarsel**
>
> Dette er kun til planlægning. Kontrollér altid de officielle kort og NOTAM'er, før du flyver.

## Vejr

![Første del af afsnittet Vejr: regnradar med kilde, synlighed og animation, og vind med højde, stil, tæthed, vejrlinje og prognose](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-weather-radar.webp)

- **Vis regnradar:** de sidste to timers regn, i bevægelse. **Radarkilde** kan også være NEXRAD for USA, eller din egen adresse.
- **Vis vind:** vind som bevægelige linjer eller pile. **Højde: Auto** følger dit køretøj.
- **Vejrlinje på kortet:** skydere for tid og højde, lige på kortet.
- **Prognose:** vind op til 12 timer frem.

![Anden del af afsnittet Vejr: stedet til briefingen ved opsendelsen, Åbn briefing, Tilføj vejr-gadget og Mine grænser for vind, vindstød, regn, torden, temperatur og Kp-indeks](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-weather-limits.webp)

**Åbn briefing** viser vejret ved din opsendelsesplads time for time og siger **Go**, **Forsigtig** eller **No-go** ved at sammenligne det med **Mine grænser**. Sæt grænserne ud fra manualen til din drone.

Vindkortene er gratis til ikke-kommerciel brug. Kommercielle brugere tilføjer deres egen [Open-Meteo](https://open-meteo.com/en/pricing)-nøgle nederst i afsnittet.

## Plugin-lag

Udvidelser kan tilføje deres egne kortlag, fx NOTAM'er eller skibstrafik. De vises her med en kontakt hver, når du har installeret en. Se [Udvidelser](https://docs.uavmatrix.com/da/mavcraft/plugins/).

## Telemetristrimmel

![Afsnittet Telemetristrimmel: Vis på Fly-visningen slået til, tekststørrelse Normal, og et afkrydsningsfelt for hver værdi](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-tele-strip.webp)

Et lille kort på Fly-visningen med de vigtigste tal. Vælg tekststørrelse, og sæt kryds ved de værdier, du vil have.

## Retningslinjer

![Afsnittet Retningslinjer: kontakter for kurs-, nav-, waypoint-, spor- og drejelinjer med deres farver, linjelængde, vindpil, detaljer ved hover, køretøjsikon og ikonstørrelse](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-lines.webp)

Farvede linjer viser, hvor køretøjet peger, og hvor det er på vej hen. **Vis forklaring** sætter navnene på linjerne på kortet.

Dette afsnit har også **Vindpil**, forhindringer fra **Nærhed**-sensorer, de detaljer du ser, når du holder musen over et køretøj, og størrelsen og udseendet af køretøjsikonet.

| Linje | Farve | Viser |
| --- | --- | --- |
| Kurs | Rød | Hvor næsen peger |
| Nav | Grøn | Den kurs autopiloten vil have |
| Waypoint | Orange | Retningen til det aktuelle waypoint |
| Spor | Sort | Hvor køretøjet faktisk bevæger sig hen |
| Sving | Cyan | Kurven det flyver nu |

## Køretøjsetiketter

![Afsnittet Køretøjsetiketter: Vis sat til Flåde, med Navn, Tilstand, Højde og Batteri % valgt](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-vehicle-label.webp)

En etiket over hvert køretøj. **Flåde** viser etiketter, når der er mere end ét køretøj. Klik på de værdier, du vil have i etiketten. Værdier fra dine egne Lua-scripts vises også her:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B-trafik

![Afsnittet ADS-B-trafik: Vis trafik slået til, Vis demotrafik, kaldesignal og højde, og trafikkilde Kun køretøj](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-adsb.webp)

Viser bemandede fly i nærheden. **Trafikkilde** er, hvor de kommer fra:

- **Kun køretøj:** en ADS-B-modtager på dronen.
- **Lokal modtager (SBS):** dump1090, readsb eller PiAware på dit netværk. Skriv dens adresse og port, normalt `30003`.
- **Internet:** gratis, men nogle sekunder forsinket og med huller. Brug den aldrig til at undgå en kollision.

**Vis demotrafik** viser opdigtede fly, så du kan se, hvordan det ser ud.

### Svæveflyvere og nærhedsadvarsler

![Svæveflyvere (OGN) med Vis svæveflyvere og paragliders fra, og nærhedsadvarslens afstande: advarsel inden for 1000 m og 150 m lodret, oplysning inden for 3000 m og 300 m lodret](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-ogn.webp)

- **Vis svæveflyvere og paragliders:** tilføjer FLARM-, FANET- og OGN-trackere fra Open Glider Network, over internettet.
- **Advarsel inden for** og **Oplysning inden for:** hvor tæt et fly skal være, vandret og i højden, før du bliver advaret. Du får også en advarsel, hvis dets kurs vil bringe det så tæt på inden for 30 sekunder.

## Planlægning

![Afsnittet Planlægning: standardhøjde 30 m, starthøjde 10 m, højdereference Relativ, kontrollér højde fra, waypoint-type Lige, hold position, accepteradius og krydshastighed](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-planning.webp)

Startværdierne for nye waypoints i [Plan](https://docs.uavmatrix.com/da/mavcraft/plan/). Waypoints, du allerede har, ændres ikke.

- **Højdereference:** hvad højden måles fra: hjem, havniveau eller jorden under.
- **Kontrollér højde:** holder nye waypoints i samme højde over jorden, også i bakket terræn.
- **Waypoint-type:** **Lige** flyver fra punkt til punkt. **Spline** flyver en jævn kurve (ArduCopter og Rover).
- **Accepteradius:** 0 bruger køretøjets egen indstilling.
- **Krydshastighed (til tider):** bruges kun til at regne flyvetiden ud.

## Markørinfo

![Afsnittet Markørinfo: Markørinfo-boks slået til, position Markør og koordinater Decimal](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-cursor-info.webp)

En lille boks på Plan-kortet med positionen og jordhøjden under musen og afstanden fra det sidste waypoint og fra hjem. Den kan følge musen eller blive i et hjørne. **Koordinater** kan være decimale, grader-minutter-sekunder eller MGRS.

Source: https://docs.uavmatrix.com/da/mavcraft/settings/map-overlays/

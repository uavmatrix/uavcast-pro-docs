# Kartöverlägg

> Visa luftrum, flygplatser, regnradar, vind och flygtrafik på MavCraft GCS-kartan, hämta din kostnadsfria openAIP-nyckel, och välj etiketter, riktningslinjer och planeringsstandarder.

Avsnitten på fliken **Karta** väljer vad som ritas ovanpå kartan. För kartan i sig, se [Karta](https://docs.uavmatrix.com/sv/mavcraft/settings/map/).

## Luftrum och flygplatser

![Avsnittet Luftrum och flygplatser: Luftrum på, typerna Förbjudet, Begränsat, Fara, Kontrollerat och Övrigt, Dölj över 1500 m, fyllning, uppdragskontroll och ett fält för openAIP-nyckeln](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-airspace.webp)

Luftrum kräver en gratis nyckel från openAIP:

1. Skapa ett konto på [openaip.net](https://www.openaip.net/) och logga in.
2. Öppna din profil och gå till **API clients**.
3. Skapa en klient och kopiera dess **API key**.
4. Klistra in den i **openAIP-nyckel** och klicka på **Spara**.

Välj sedan vilka typer du vill visa, och dölj luftrum som börjar långt över dig med **Dölj över**. **Uppdragskontroll** varnar i Planera när rutten korsar luftrum eller kommer nära en flygplats.

- **Hämta när kartan flyttas** laddar luftrum för de länder som syns, och behåller det för flygning offline.
- **OpenAir-filer** importerar en fil från din myndighet eller klubb. Den behöver ingen nyckel.
- **Flygplatser**, **Helikopterplatser** och **Ring runt flygplatser** behöver ingen nyckel. Klicka på **Uppdatera** en gång för att ladda ner flygplatslistan.

> **varning**
>
> Det här är bara för planering. Kontrollera alltid de officiella kartorna och NOTAM innan du flyger.

## Väder

![Den första delen av avsnittet Väder: regnradar med källa, opacitet och animering, och vind med höjd, stil, täthet, vädermätare på kartan och prognos](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-weather-radar.webp)

- **Visa regnradar:** de senaste två timmarnas regn, i rörelse. **Radarkälla** kan också vara NEXRAD för USA, eller din egen adress.
- **Visa vind:** vinden som rörliga linjer eller pilar. **Höjd: Auto** följer din farkost.
- **Vädermätare på kartan:** reglage för tid och höjd, direkt på kartan.
- **Prognos:** vind upp till 12 timmar framåt.

![Den andra delen av avsnittet Väder: platsen för briefingen vid startplatsen, Öppna briefing, Lägg till väder-gadget och Mina gränser för vind, byvind, regn, åska, temperatur och Kp-index](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-weather-limits.webp)

**Öppna briefing** visar vädret vid din startplats timme för timme och säger **Go**, **Försiktighet** eller **No-go** genom att jämföra det med **Mina gränser**. Ställ in gränserna utifrån manualen för din drönare.

Vindkartorna är gratis för icke-kommersiellt bruk. Kommersiella användare lägger till sin egen [Open-Meteo](https://open-meteo.com/en/pricing)-nyckel längst ned i avsnittet.

## Pluginlager

Tillägg kan lägga till egna kartskikt, till exempel NOTAM eller fartygstrafik. De listas här med en brytare var, när du har installerat ett. Se [Tillägg](https://docs.uavmatrix.com/sv/mavcraft/plugins/).

## Telemetrirad

![Avsnittet Telemetrirad: Visa på vyn Flyg på, textstorlek Normal och en kryssruta för varje värde](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-tele-strip.webp)

Ett litet kort på vyn Flyg med de viktigaste siffrorna. Välj textstorlek och bocka i de värden du vill ha.

## Riktningslinjer

![Avsnittet Riktningslinjer: brytare för kurs-, nav-, vägpunkts-, bana- och svängningslinjer med deras färger, linjelängd, vindpil, detaljer vid muspekaren, farkostikon och ikonstorlek](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-lines.webp)

Färgade linjer visar vart farkosten pekar och vart den är på väg. **Visa förklaring** lägger namnen på linjerna på kartan.

Det här avsnittet har också **Vindpil**, hinder från närhetssensorer, detaljerna du ser när du håller muspekaren över en farkost, och storleken och utseendet på farkostikonen.

| Linje | Färg | Visar |
| --- | --- | --- |
| Kurs | Röd | Vart nosen pekar |
| Nav | Grön | Kursen som autopiloten vill ha |
| Vägpunkt | Orange | Riktningen till aktuell vägpunkt |
| Bana | Svart | Vart farkosten verkligen rör sig |
| Sväng | Cyan | Kurvan den flyger just nu |

## Farkostetiketter

![Avsnittet Farkostetiketter: Visa satt till Flotta, med Namn, Läge, Höjd och Batteri % valda](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-vehicle-label.webp)

En etikett ovanför varje farkost. **Flotta** visar etiketter när det finns fler än en farkost. Klicka på de värden du vill ha i etiketten. Värden från dina egna Lua-skript visas här också:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B-trafik

![Avsnittet ADS-B-trafik: Visa trafik på, Visa demotrafik, anropssignal och höjd, och trafikkälla Endast farkost](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-adsb.webp)

Visar bemannade luftfartyg nära dig. **Trafikkälla** är varifrån de kommer:

- **Endast farkost:** en ADS-B-mottagare på drönaren.
- **Lokal mottagare (SBS):** dump1090, readsb eller PiAware på ditt nätverk. Skriv dess adress och port, oftast `30003`.
- **Internet:** gratis, men några sekunder sent och med luckor. Använd aldrig det för att undvika en krock.

**Visa demotrafik** visar påhittade luftfartyg, så att du ser hur det ser ut.

### Segelflygplan och närhetsvarningar

![Segelflygplan (OGN) med Visa segelflygplan och paragliders av, och varningsavstånden för närhet: Varning inom 1000 m och 150 m vertikalt, Information inom 3000 m och 300 m vertikalt](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-ogn.webp)

- **Visa segelflygplan och paragliders:** lägger till FLARM-, FANET- och OGN-spårare från Open Glider Network, över internet.
- **Varning inom** och **Information inom:** hur nära ett luftfartyg måste vara, sidled och i höjd, innan du varnas. Du får också en varning när dess bana tar det så nära inom 30 sekunder.

## Planering

![Avsnittet Planering: standardhöjd 30 m, starthöjd 10 m, höjdreferens Relativ, verifiera höjd av, vägpunktstyp Rak, håll position, acceptansradie och kryssfart](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-planning.webp)

Startvärdena för nya vägpunkter i [Planera](https://docs.uavmatrix.com/sv/mavcraft/plan/). Vägpunkter du redan har ändras inte.

- **Höjdreferens:** vad höjden mäts från: hem, havsnivån eller marken under.
- **Verifiera höjd:** håller nya vägpunkter på samma höjd över marken, även i kullar.
- **Vägpunktstyp:** **Rak** går från punkt till punkt. **Spline** flyger en mjuk kurva (ArduCopter och Rover).
- **Acceptansradie:** 0 använder farkostens egen inställning.
- **Kryssfart (för tider):** används bara för att räkna ut flygtiden.

## Markörinfo

![Avsnittet Markörinfo: rutan Markörinfo på, position Markör och koordinater Decimalgrader](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-cursor-info.webp)

En liten ruta på Planera-kartan med positionen och markhöjden under musen, och avståndet från sista vägpunkten och från hem. Den kan följa musen eller stå kvar i ett hörn. **Koordinater** kan vara decimalgrader, grader-minuter-sekunder eller MGRS.

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/map-overlays/

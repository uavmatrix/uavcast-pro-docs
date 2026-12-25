# Kartoverlegg

> Vis luftrom, flyplasser, regnradar, vind og lufttrafikk på MavCraft GCS-kartet, få din gratis openAIP-nøkkel, og velg etiketter, retningslinjer og planleggingsstandarder.

Disse seksjonene i **Kart**-fanen velger hva som tegnes oppå kartet. For selve kartet, se [Kart](https://docs.uavmatrix.com/nb/mavcraft/settings/map/).

## Luftrom og flyplasser

![Seksjonen Luftrom og flyplasser: Luftrom på, typene Forbudt, Restriktivt, Fare, Kontrollert og Annet, skjul over 1500 m, fyll, oppdragskontroll og et felt for openAIP-nøkkelen](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-airspace.webp)

Luftrom trenger en gratis nøkkel fra openAIP:

1. Lag en konto på [openaip.net](https://www.openaip.net/) og logg inn.
2. Åpne profilen din og gå til **API clients**.
3. Lag en klient og kopier **API key**.
4. Lim den inn i **openAIP-nøkkel** og klikk på **Lagre**.

Velg deretter hvilke typer som skal vises, og skjul luftrom som starter langt over deg med **Skjul over**. **Oppdragskontroll** advarer i Planlegg når ruten krysser luftrom eller kommer nær en flyplass.

- **Hent når kartet flyttes** laster luftrom for landene i bildet, og beholder det for flyging frakoblet.
- **OpenAir-filer** importerer en fil fra myndigheten eller klubben din. Den trenger ingen nøkkel.
- **Flyplasser**, **Helikopterplasser** og **Sone rundt flyplasser** trenger ingen nøkkel. Klikk på **Oppdater** én gang for å laste ned flyplasslisten.

> **advarsel**
>
> Dette er bare for planlegging. Sjekk alltid de offisielle kartene og NOTAM-ene før du flyr.

## Vær

![Den første delen av Vær-seksjonen: regnradar med kilde, ugjennomsiktighet og animasjon, og vind med høyde, stil, tetthet, værlinje og prognose](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-weather-radar.webp)

- **Vis regnradar:** regnet de siste to timene, i bevegelse. **Radarkilde** kan også være NEXRAD for USA, eller din egen adresse.
- **Vis vind:** vind som bevegelige linjer eller piler. **Høyde: Auto** følger fartøyet ditt.
- **Værlinje på kartet:** glidere for tid og høyde, rett på kartet.
- **Prognose:** vind opptil 12 timer frem i tid.

![Den andre delen av Vær-seksjonen: stedet for startbriefingen, Åpne briefing, Legg til værgadget, og Mine grenser for vind, vindkast, regn, torden, temperatur og Kp-indeks](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-weather-limits.webp)

**Åpne briefing** viser været på startstedet time for time, og sier **Gå**, **Forsiktig** eller **Ikke gå** ved å sammenligne det med **Mine grenser**. Sett grensene fra håndboken til dronen din.

Vindkartene er gratis for ikke-kommersiell bruk. Kommersielle brukere legger inn sin egen [Open-Meteo](https://open-meteo.com/en/pricing)-nøkkel nederst i seksjonen.

## Utvidelseslag

Utvidelser kan legge til egne kartlag, som NOTAM-er eller skipstrafikk. De står her med en bryter hver, når du har installert én. Se [Utvidelser](https://docs.uavmatrix.com/nb/mavcraft/plugins/).

## Telemetristripe

![Seksjonen Telemetristripe: Vis på Fly-visningen på, tekststørrelse Normal, og et avkrysningsfelt for hver verdi](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-tele-strip.webp)

Et lite kort på Fly-visningen med de viktigste tallene. Velg tekststørrelse, og kryss av for verdiene du vil ha.

## Retningslinjer

![Seksjonen Retningslinjer: brytere for kurs-, nav-, veipunkt-, bane- og svingelinjene med farger, linjelengde, vindpil, detaljer ved sveving, fartøyikon og ikonstørrelse](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-lines.webp)

Fargede linjer viser hvor fartøyet peker, og hvor det skal. **Vis forklaring** setter navnene på linjene på kartet.

Denne seksjonen har også **Vindpil**, hindringer fra nærhetssensorer, detaljene du ser når du holder musepekeren over et fartøy, og størrelsen og utseendet på fartøyikonet.

| Linje | Farge | Viser |
| --- | --- | --- |
| Kurs | Rød | Hvor nesen peker |
| Nav | Grønn | Kursen autopiloten vil ha |
| Veipunkt | Oransje | Retningen til neste veipunkt |
| Bane | Svart | Hvor fartøyet faktisk beveger seg |
| Sving | Cyan | Kurven det flyr akkurat nå |

## Fartøyetiketter

![Seksjonen Fartøyetiketter: Vis satt til Flåte, med Navn, Modus, Høyde og Batteri % valgt](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-vehicle-label.webp)

En etikett over hvert fartøy. **Flåte** viser etiketter når det er mer enn ett fartøy. Klikk på verdiene du vil ha i etiketten. Verdier fra dine egne Lua-skript vises her også:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B-trafikk

![Seksjonen ADS-B-trafikk: Vis trafikk på, Vis demotrafikk, kallesignal og høyde, og trafikkilde Bare fartøy](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-adsb.webp)

Viser bemannede fly i nærheten. **Trafikkilde** er hvor de kommer fra:

- **Bare fartøy:** en ADS-B-mottaker på dronen.
- **Lokal mottaker (SBS):** dump1090, readsb eller PiAware på nettverket ditt. Skriv inn adressen og porten, vanligvis `30003`.
- **Internett:** gratis, men noen sekunder forsinket og med hull. Bruk den aldri for å unngå kollisjon.

**Vis demotrafikk** viser oppdiktede fly, så du kan se hvordan det ser ut.

### Seilfly og nærhetsvarsler

![Seilfly (OGN) med Vis seilfly og paraglidere av, og avstandene for nærhetsvarsel: varsel innen 1000 m og 150 m vertikalt, informasjon innen 3000 m og 300 m vertikalt](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-ogn.webp)

- **Vis seilfly og paraglidere:** legger til FLARM-, FANET- og OGN-sporere fra Open Glider Network, over internett.
- **Varsel innen** og **Informasjon innen:** hvor nær et fly må være, sideveis og i høyden, før du får varsel. Du får også et varsel når kursen gjør at det kommer så nær innen 30 sekunder.

## Planlegging

![Seksjonen Planlegging: standardhøyde 30 m, avgangshøyde 10 m, høyderamme Relativ, verifiser høyde av, veipunkttype Rett, hold, aksepteringsradius og krysshastighet](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-planning.webp)

Startverdiene for nye veipunkter i [Planlegg](https://docs.uavmatrix.com/nb/mavcraft/plan/). Veipunkter du allerede har, endres ikke.

- **Høyderamme:** hva høyden måles fra: hjemposisjonen, havnivå eller bakken under.
- **Verifiser høyde:** holder nye veipunkter i samme høyde over bakken, også i åser.
- **Veipunkttype:** **Rett** går fra punkt til punkt. **Spline** flyr en jevn kurve (ArduCopter og Rover).
- **Aksepteringsradius:** 0 bruker fartøyets egen innstilling.
- **Krysshastighet (for tider):** brukes bare til å regne ut flytiden.

## Markørinfo

![Seksjonen Markørinfo: Markørinfo-boksen på, posisjon Markør og koordinater Desimal](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-cursor-info.webp)

En liten boks på Planlegg-kartet med posisjonen og bakkehøyden under musen, og avstanden fra siste veipunkt og fra hjemposisjonen. Den kan følge musen, eller stå i et hjørne. **Koordinater** kan være desimalgrader, grader-minutter-sekunder eller MGRS.

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/map-overlays/

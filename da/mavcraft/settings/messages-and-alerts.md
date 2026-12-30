# Beskeder og advarsler

> Vælg hvilke beskeder der popper op i MavCraft GCS, hvor længe de bliver stående, og hvad der læses op. Sæt advarselsniveauer for batteri og forbindelse, og lav dine egne advarselsregler.

Fanen **Beskeder og advarsler** på højre kant bestemmer, hvordan du hører om problemer. Indstillingerne gælder for denne computer. De ændrer ikke, hvad køretøjet gør. Det finder du under [Sikkerhed](https://docs.uavmatrix.com/da/mavcraft/settings/safety/).

## Pop-up-beskeder

![Afsnittet Pop-up-beskeder: en positionsvælger, tekststørrelse, det laveste niveau der popper op for appbeskeder og for autopilottekster, hvor længe hvert niveau vises, og en knap Vis en testbesked](https://docs.uavmatrix.com/da/img/mavcraft/settings/alerts-popups.webp)

- **Position** og **Tekststørrelse:** hvor pop-ups vises, og hvor store de er.
- **App-beskeder springer op fra:** det laveste niveau, der popper op for MavCraft's egne beskeder.
- **Autopilottekster springer op fra:** det samme for de tekster, køretøjet sender.
- **Vises i:** hvor længe hvert niveau bliver på skærmen. **Indtil den lukkes** lader den blive.
- **Vis en testbesked** viser dig resultatet.

Alt står altid på listen i Beskeder, også når det ikke popper op. Sikkerhedsalarmer fra et armeret køretøj popper altid op.

## Beskedpanelet

![Afsnittet Beskedpanel: Gruppér gentagelser slået til, føj en gentagelse til, der kommer inden for 2 minutter, og kolonnen Aktiv nu slået til](https://docs.uavmatrix.com/da/img/mavcraft/settings/alerts-panel.webp)

- **Gruppér gentagelser:** den samme tekst igen lægger til en tæller i stedet for en ny række.
- **Føj en gentagelse til, der kommer inden for:** hvor længe der skal gå, før en gentagelse får en ny række.
- **Kolonnen Aktiv nu:** viser advarsler og fejl, der stadig er i gang.

## Stilnet for nu

![Afsnittet Stilnet for nu med én besked, GPS 1: jamming registreret, 15 minutter tilbage, og en knap Ophæv stilhed](https://docs.uavmatrix.com/da/img/mavcraft/settings/alerts-silenced.webp)

Højreklik på en pop-up eller en række i Beskeder for at stilne den fra 1 minut til 1 time, eller for **denne flyvning**. Den står stadig på listen i Beskeder, men den popper ikke op og læses ikke op. Stilnede beskeder vises her, med en knap til at få dem tilbage.

Mens køretøjet er armeret, kan en sikkerhedsalarm stilnes i højst 5 minutter.

## Dæmpede tekster

![Afsnittet Dæmpede tekster med én tekst, EKF3 IMU0 is using GPS, en knap Hæv dæmpning og Nulstil beskedindstillinger](https://docs.uavmatrix.com/da/img/mavcraft/settings/alerts-muted.webp)

En dæmpet tekst forbliver stille, til du hæver dæmpningen. Dæmp en tekst fra dens række i beskedpanelet. **Nulstil beskedindstillinger** henter standarderne tilbage.

## Stemme

![Afsnittet Stemme: Læs alarmer op slået til, stemme Ava engelsk, lydstyrke, talehastighed, advarselstoner og en knap Test](https://docs.uavmatrix.com/da/img/mavcraft/settings/alerts-voice.webp)

- **Læs alarmer op:** slår stemmen til eller fra.
- **Stemme:** **Ava** er en indspillet engelsk stemme. Hun følger med som en gratis udvidelse. **Systemstandard** bruger din computers stemme.
- **Indtal nye navne og tekster:** første gang Ava har brug for et nyt navn eller en ny tekst, bliver de ord sendt én gang til UAVmatrix for at blive indtalt, og indspilningen gemmes på denne computer. Teksten gemmes ikke. Slå det fra for at sende intet.
- **Advarselstoner:** én tone for en advarsel, to for en kritisk.
- **Test** spiller et eksempel.

## Oplæsning

![Afsnittet Oplæsning: en til/fra-kontakt for skift af tilstand, armering, waypoints, batteri, forbindelse, GPS, autopilotbeskeder og trafik, og højdeoplæsning](https://docs.uavmatrix.com/da/img/mavcraft/settings/alerts-announce.webp)

Vælg hvad der læses op.

- **Læs beskeder op fra:** hvor alvorlig en autopilotbesked skal være, før den læses op.
- **Højdeoplæsning:** siger højden for hver så mange meter. 0 slår den fra.
- **Statusoplæsning:** siger højde, hastighed og batteri for hver så mange sekunder. 0 slår den fra.

Et kritisk batteri bliver altid oplæst.

## Advarselsgrænser

![Afsnittet Advarselsgrænser: batteri lavt 30 %, batteri kritisk 15 %, spændinger, cellespredning, radiosignal, pakketab, højde og afstand fra hjem](https://docs.uavmatrix.com/da/img/mavcraft/settings/alerts-thresholds.webp)

Niveauerne, hvor MavCraft advarer dig på HUD'et, i topbjælken og med stemme. 0 slår en kontrol fra.

- Brug de to niveauer for **spænding**, når batteriprocenten ikke er kalibreret. De gælder for hele pakken.
- **Advarsel om cellespredning** kræver et batteri, der rapporterer hver celle.
- **Højde over hjemmepunkt** og **Afstand fra hjemmepunkt** advarer kun. De stopper ikke køretøjet. Til det, brug [geofencen](https://docs.uavmatrix.com/da/mavcraft/settings/safety/#geofence).

## Advarselsregler

Lav dine egne advarsler på enhver værdi, køretøjet sender.

![En åben advarselsregel: værdi Strøm, når over 45 A, i mindst 3 s, sig Høj strøm, alvorlighed Advarsel, derefter oplæs, tone og besked, for det aktive køretøj, gentag hver 30 s](https://docs.uavmatrix.com/da/img/mavcraft/settings/alerts-rule-open.webp)

1. Klik på **Tilføj regel**.
2. Vælg **Værdi**, fx **Strøm**.
3. Under **Når** vælger du over eller under, og skriver grænsen. **Nu** viser værdien i dette øjeblik.
4. **I mindst** er hvor længe den skal vare. Et par sekunder forhindrer falske alarmer.
5. Under **Sig** skriver du det, du vil høre og se.
6. Vælg **Alvorlighed** og hvad der skal ske: **Oplæs**, **Tone** eller **Besked**.
7. Klik på **Test** for at prøve den.

Nogle nyttige regler:

| Regel | Værdi | Når | I mindst |
| --- | --- | --- | --- |
| Høj strøm | Strøm | over 45 A | 3 s |
| Tæt på højdegrænsen | Højde | over 110 m | 1 s |
| Få satellitter | Satellitter | under 8 | 5 s |

Source: https://docs.uavmatrix.com/da/mavcraft/settings/messages-and-alerts/

# Meldinger og varsler

> Velg hvilke meldinger som vises som popuper i MavCraft GCS, hvor lenge de står, og hva som leses opp. Sett nivåer for batteri- og forbindelsesvarsler, og lag dine egne varselregler.

**Meldinger og varsler**-fanen på høyre kant setter hvordan du hører om problemer. Disse innstillingene gjelder denne datamaskinen. De endrer ikke hva fartøyet gjør. For det, se [Sikkerhet](https://docs.uavmatrix.com/nb/mavcraft/settings/safety/).

## Popup-meldinger

![Seksjonen Popup-meldinger: en posisjonsvelger, tekststørrelse, lavest nivå som gir popup for appmeldinger og for autopilottekster, hvor lenge hvert nivå står, og knappen Vis en testmelding](https://docs.uavmatrix.com/nb/img/mavcraft/settings/alerts-popups.webp)

- **Posisjon** og **Tekststørrelse:** hvor popuper vises, og hvor store de er.
- **App-meldinger vises som popup fra:** lavest nivå som gir popup for MavCraft sine egne meldinger.
- **Autopilot-tekster vises som popup fra:** det samme for tekster fartøyet sender.
- **Vises i:** hvor lenge hvert nivå står på skjermen. **Til lukket** lar den stå der.
- **Vis en testmelding** viser deg resultatet.

Alt står alltid på listen i Meldinger-panelet, også når det ikke gir popup. Sikkerhetsalarmer fra et armert fartøy gir alltid popup.

## Meldingspanelet

![Seksjonen Meldingspanelet: Gruppér gjentakelser på, slå sammen en gjentakelse som kommer innen 2 minutter, og kolonnen Aktiv nå på](https://docs.uavmatrix.com/nb/img/mavcraft/settings/alerts-panel.webp)

- **Gruppér gjentakelser:** samme tekst igjen legger til i en teller i stedet for en ny rad.
- **Slå sammen en gjentakelse som kommer innen:** hvor lenge det skal gå før en gjentakelse får en ny rad.
- **Aktiv nå-kolonne:** viser advarsler og feil som fortsatt pågår.

## Dempet for nå

![Seksjonen Dempet for nå med én melding, GPS 1: jamming detected, 15 minutes left, og en knapp Opphev demping](https://docs.uavmatrix.com/nb/img/mavcraft/settings/alerts-silenced.webp)

Høyreklikk på en popup eller en rad i Meldinger for å dempe den i 1 minutt til 1 time, eller for **denne flyginga**. Den står fortsatt i Meldinger, men den gir ikke popup og leses ikke opp. Dempede meldinger står oppført her, med en knapp for å hente dem tilbake.

Mens fartøyet er armert, kan en sikkerhetsalarm dempes i høyst 5 minutter.

## Dempede tekster

![Seksjonen Dempede tekster med én tekst, EKF3 IMU0 is using GPS, en knapp Slå på lyd og Tilbakestill meldingsinnstillinger](https://docs.uavmatrix.com/nb/img/mavcraft/settings/alerts-muted.webp)

En dempet tekst forblir stille til du slår på lyden igjen. Demp en tekst fra raden i Meldinger-panelet. **Tilbakestill meldingsinnstillinger** henter standardverdiene tilbake.

## Stemme

![Stemme-seksjonen: Les opp varsler på, stemmen Ava engelsk, volum, talehastighet, advarselstoner og en Test-knapp](https://docs.uavmatrix.com/nb/img/mavcraft/settings/alerts-voice.webp)

- **Les opp varsler:** slår stemmen på eller av.
- **Stemme:** **Ava** er en innspilt engelsk stemme. Hun kommer som en gratis utvidelse. **Systemstandard** bruker stemmen på datamaskinen din.
- **Spill inn nye navn og tekster:** første gang Ava trenger et nytt navn eller en ny tekst, sendes disse ordene én gang til UAVmatrix for å bli spilt inn, og innspillingen lagres på denne datamaskinen. Teksten lagres ikke. Slå det av for ikke å sende noe.
- **Advarselstoner:** én tone for en advarsel, to for en kritisk.
- **Test** spiller av et eksempel.

## Opplesning

![Seksjonen Opplesning: en på- eller av-bryter for moduskifte, armering, veipunkter, batteri, forbindelse, GPS, autopilotmeldinger og trafikk, og høydeutrop](https://docs.uavmatrix.com/nb/img/mavcraft/settings/alerts-announce.webp)

Velg hva som leses opp.

- **Les opp meldinger fra:** hvor alvorlig en autopilotmelding må være for å bli lest opp.
- **Høydeutrop:** sier høyden for hver så mange meter. 0 slår det av.
- **Statusopplesning:** sier høyde, fart og batteri hvert så mange sekund. 0 slår det av.

Kritisk batteri leses alltid opp.

## Varselgrenser

![Seksjonen Varselgrenser: lavt batteri 30 %, kritisk batteri 15 %, spenninger, cellespredning, radiosignal, pakketap, høyde og avstand fra hjemposisjon](https://docs.uavmatrix.com/nb/img/mavcraft/settings/alerts-thresholds.webp)

Nivåene der MavCraft advarer deg på HUD-en, i topplinjen og med stemme. 0 slår av en kontroll.

- Bruk de to **spenning**-nivåene når batteriprosenten ikke er kalibrert. De gjelder for hele pakken.
- **Advarsel om cellespredning** krever et batteri som rapporterer hver celle.
- **Høyde over hjem** og **Avstand fra hjem** advarer bare. De stopper ikke fartøyet. For det, bruk [geogjerdet](https://docs.uavmatrix.com/nb/mavcraft/settings/safety/#geofence).

## Varselregler

Lag dine egne varsler på alle verdier fartøyet sender.

![En åpen varselregel: verdi Strøm, når over 45 A, i minst 3 s, si Høy strøm, alvorlighet Advarsel, deretter Snakk, tone og melding, for det aktive fartøyet, gjenta hvert 30 s](https://docs.uavmatrix.com/nb/img/mavcraft/settings/alerts-rule-open.webp)

1. Klikk på **Legg til regel**.
2. Velg **Verdi**, for eksempel **Strøm**.
3. Under **Når** velger du over eller under, og skriver inn grensen. **Nå** viser verdien akkurat nå.
4. **I minst** er hvor lenge den må vare. Noen få sekunder unngår falske alarmer.
5. Under **Si** skriver du det du vil høre og se.
6. Velg **Alvorlighet** og hva som skal skje: **Snakk**, **Tone** eller **Melding**.
7. Klikk på **Test** for å prøve den.

Noen nyttige regler:

| Regel | Verdi | Når | I minst |
| --- | --- | --- | --- |
| Høy strøm | Strøm | over 45 A | 3 s |
| Nær høydegrensen | Høyde | over 110 m | 1 s |
| Få satellitter | Satellitter | under 8 | 5 s |

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/messages-and-alerts/

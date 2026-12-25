# Plan-visningen

> Lag et oppdrag i MavCraft GCS sin Plan-visning, skriv det til fartøyet, start eller gjenoppta det, sjekk statistikken, legg til kartleggingsmønstre og gjerder, og lagre kartet for flyging uten nett.

Plan-visningen er der du lager et oppdrag: waypointene, avgangen, landingen og returen som et fartøy flyr. Åpne den med knappen **Plan** i venstre sidefelt.

> **Alfaprogramvare**
>
> MavCraft GCS er i alfa. Sjekk hvert oppdrag på kartet og i listen før du skriver det, og test det i simulatoren først.

## Oversikt

![Plan-visningen: kartet øverst med et oppdrag på seks punkter tegnet over satellittbilder av Mestia i Georgia, og oppdragslisten i et panel under, med knappen Skriv og fanene Oppdrag, Gjerde og Samlingspunkt i verktøylinjen](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Kartet fyller toppen av skjermen. **Oppdragslisten** går langs bunnen: én rad per punkt, med kommandoen, parameterne, posisjonen, høyden og høydereferansen, og avstanden, stigningen, peilingen og estimert tid fra punktet før. Den første raden, **Hjem**, er alltid der.

Du kan planlegge uten fartøy. Legg til, flytt og lagre waypoint uten at noe er tilkoblet. **Les** og **Skriv** krever et fartøy som MavCraft kan se, så de er gråtonet til ett kobler til. En plan du har endret, viser en markør **Ikke lagret**.

## Lag et oppdrag

- **Legg til et waypoint:** klikk på kartet. Waypointet legges til sist i oppdraget, med standardhøyden og høydereferansen som er satt i verktøylinjen.
- **Legg til andre punkter:** bruk **+Avgang**, **+Waypoint**, **+Land** eller **+RTL** i verktøylinjen, eller bruk **+**-knappen på en rad for å legge til et punkt etter den.
- **Rediger en rad:** endre kommandoen fra listen, eller skriv inn verdiene i raden.
- **Endre rekkefølge:** dra en rad i grepet til et nytt sted i listen. Du kan også velge en rad og bruke pilene **Flytt opp** og **Flytt ned**.
- **Slett:** velg en rad og trykk **Slett**, eller bruk slettknappen på raden.

Hjem står alltid først. Et waypoint på 0° 0° har ingen posisjon: MavCraft markerer det slik, fordi ArduPilot ville flydd det som «der fartøyet er nå». Klikk på markøren til den raden, og dra den deretter til stedet du vil ha det.

## Skriv oppdraget til fartøyet

![Nærbilde av radene i oppdragslisten, med brikken Skrevet til fartøy 1, knappene Les og Skriv over dem, og kolonnene Kommando, P1 til P4, Lat, Lon og Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Trykk **Skriv** i verktøylinjen for å sende oppdraget til det tilkoblede fartøyet. **Les** gjør det motsatte: den laster fartøyets oppdrag inn på kartet.

![Verktøylinjen i Plan med fanene Oppdrag, Gjerde og Samlingspunkt, en grønn brikke som sier Skrevet til fartøy 1, 6 punkter, 19:16, og knappene Les og Skriv](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Brikken ved siden av knappene sier hva fartøyet har:

- **Skriver til fartøy, med en fremdriftslinje:** punktene sendes over. Brikken teller dem etter hvert som de sendes.
- **Skrevet til fartøy, med antall punkter og tidspunkt:** fartøyet har denne planen.
- **Ikke på fartøyet ennå:** planen på skjermen er endret siden den ble skrevet eller lest. Trykk **Skriv** for å sende den.
- **Har en annen plan:** fartøyets plan er erstattet fra en annen bakkestasjon eller et skript. Les den, eller skriv denne.
- **Ikke skrevet, med en årsak:** fartøyet avviste et punkt. Årsaken sier hva som er galt, for eksempel "invalid item" eller "its altitude frame is not supported". Klikk på meldingen for å velge punktet den gjelder, endre det, og skriv på nytt.

## Start et oppdrag

Start det skrevne oppdraget fra delen **Handlinger** i panelet **Fartøy** i Fly-visningen. Start oppdrag ber deg bekrefte før det kjører. **Arm og start oppdrag** armerer fartøyet først hvis det ikke er armert.

- **Gjenoppta oppdrag:** hvis fartøyet stoppet midtveis, for eksempel etter RTL eller en landing, tilbyr kortet **Gjenoppta oppdrag** i Fly-visningen å fortsette fra et waypoint du velger. Bruk pilene til å flytte waypointet stegvis, og fortsett deretter. Hvis ingen waypoint er nådd ennå, sier kortet at oppdraget starter fra begynnelsen.
- **Avbryt landing:** mens fartøyet er armert, i AUTO og flyr et landingspunkt, vises **Avbryt landing**. Den får fartøyet til å stige til landingens avbruddshøyde og fly landingen på nytt. Den er bare for ArduPlane og QuadPlane.
- **Endre fart:** Fly-visningen kan endre kruisefarten under flyging. ArduPlane tar den i AUTO, GUIDED eller AVOID_ADSB. Copter tar den i AUTO, GUIDED, RTL, FOLLOW eller AVOID_ADSB. Et hopp på 5 m/s eller mer opp ber om en bekreftelse.
- **Sirkle her:** høyreklikk på et punkt på kartet og velg **Sirkle her…** for å sette radius, retning, fart og høyde. Det krever et flygende fartøy som kan sirkle.

## Oppdragsstatistikk

Antallet punkter på slutten av verktøylinjen åpner panelet for oppdragsstatistikk (verktøytipset sier «Vis oppdragsstatistikk»). Det regner ut hva oppdraget krever før du flyr det.

![Gruppen Flytid i panelet for oppdragsstatistikk: totalt 12:23, krysning 11:18, stigning 0:12, nedstigning 0:53, holdinger og forsinkelser 0:00 og retur hjem 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Flytid:** totalen, og hvor mye av den som er krysning, stigning, nedstigning, holdinger og forsinkelser, og retur hjem.
- **Rute:** avstanden, hvor mye av den som flys hjem, lengste punkt fra hjem, og høyden over hjem og over bakken.
- **Batteri:** ladningen som brukes, og hva som er igjen ved landing. Dette krever batterikapasiteten som er satt under **Oppsett › Batteri**. Gjennomsnittlig strøm kommer fra dette fartøyets flyginger på ett minutt eller mer, eller du kan skrive inn din egen verdi.
- **Annet:** antall bildepunkter, hvordan oppdraget avsluttes, og stignings- og nedstigningshastighetene.

Høydene over bakken krever terrenghøyde, satt under **Kartinnstillinger**. Uten den regner MavCraft terrenghøyder som høyder over hjem.

## Kartlegging, gjerde og samlingspunkt

- **+Kartlegging:** legger til et kartleggingsmønster. **Rutenett** flyr baner fram og tilbake over et område. **Korridor** flyr baner langs en vei, elv eller kraftlinje. **Struktur** flyr ringer rundt en bygning eller et tårn, lag for lag. En fartøytype som ikke kan fly kartleggingsoppdrag, viser disse valgene som utilgjengelige.
- **Gjerde:** fanen **Gjerde** tegner områder og sirkler der fartøyet skal være, og områder der det ikke skal være. Innsone-områder er der fartøyet skal holde seg. Utsone-områder er der det ikke skal fly. Sett hva fartøyet gjør ved gjerdet i panelet **Sikkerhet**. Se [Innstillingspanelene](https://docs.uavmatrix.com/nb/mavcraft/settings/).
- **Samlingspunkt:** fanen **Samlingspunkt** legger til samlingspunkter. Klikk på kartet for å plassere hvert ett.

![Fanen Gjerde i verktøylinjen i Plan, med knappene Les og Skriv, de fire knappene Innsone-område, Innsone-sirkel, Utsone-område og Utsone-sirkel, og meldingen om at ingen soner er satt ennå](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Fanene Gjerde og Samlingspunkt har egne knapper **Les**, **Skriv**, **Last inn** og **Lagre**.

## Lagre dette oppdraget for frakoblet bruk

**Lagre dette oppdraget** (skyikonet i verktøylinjen) laster ned kartfliser og terreng rundt oppdraget, slik at du kan fly det uten internett. En prikk på knappen viser om området er lagret (grønn) eller delvis lagret (gul). Punktet for klargjøringssjekken for frakoblet bruk, under **Plan › Lagre dette oppdraget**, lister opp det som mangler.

Source: https://docs.uavmatrix.com/nb/mavcraft/plan/

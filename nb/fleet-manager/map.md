# Flåtekart

> Følg alle droner i flåten på ett live kart, med statusringer, kurslinjer, spor for de siste 5 minuttene, følgemodus og luftromslag fra OpenAIP.

**Flåtekart** (sidemenyen **Oversikt → Flåtekart**) viser alle droner i den valgte organisasjonen på ett kart, oppdatert live etter hvert som telemetrien kommer inn. Det er laget for et kontrollrom: la det stå åpent, så ser du med et blikk hvilke fartøy som er i luften, hvor de er på vei, og hvilke som trenger oppmerksomhet.

![Flåtekart med mange fargede dronemarkører, kurslinjer og flyspor over et område](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Flåtekart med mørk stil over havnen i Rotterdam: hver drone har sin egen farge med kurslinje og spor, og grå frakoblede markører er merket med hvor lenge siden de sist ble sett.*

## Lese en markør

Hver drone tegnes i sin egen farge, med et ikon for fartøytypen: firerotor, sekserotor, fly, VTOL, rover, båt eller ubåt. Ringer og merker rundt markøren viser problemer:

| På markøren | Betydning |
| --- | --- |
| Dronens egen farge, ingen ring | Tilkoblet og i orden. |
| Grå markør, grå stiplet ring og klokkemerke | **Frakoblet**: ingenting mottatt på 20 sekunder. |
| Oransje ring med **!**-merke | **INGEN MAVLINK**: UAVcast-Pro er tilkoblet, men har ikke mottatt telemetri fra flykontrolleren på 10 sekunder. Sjekk forbindelsen til flykontrolleren. |
| Rød stiplet ring | **GPS tapt**: ingen satellitter eller ingen fiks. |
| Gul stiplet ring | **SVAK GPS**: færre enn 6 satellitter eller bare en 2D-fiks. |
| **H**-markør | Dronens hjemposisjon, satt når den armeres. Hold musepekeren over for å se høyden (AMSL). |

Armert eller avarmert vises ikke av selve markøren. Åpne popupen, eller bruk [kontrollpanelet](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-control/), for å se **Armert**.

Etiketten ved markøren viser `Name • FLIGHTMODE`, med **INGEN MAVLINK**, **INGEN GPS** eller **SVAK GPS** lagt til når de gjelder, eller `Name • OFFLINE • 5 mins ago` for en frakoblet drone.

### Kurslinje og spor

- Den **kurslinjen** er en stiplet linje i dronens farge som peker dit nesen peker. Den er skjult når dronen er frakoblet.
- **Flysporet** viser de siste **5 minuttene** av banen, som en stiplet linje i dronens farge (grå når den er frakoblet). Et nytt punkt legges til omtrent hver 11. meter bevegelse.

## Popup for drone

Velg en markør for å åpne popupen: navn, organisasjon og status, deretter **Batteri**, **Høyde**, **Modus**, **Armert**, **GPS** (satellitter og type fiks: Ingen fiks, 2D, 3D, DGPS eller RTK), **Signal** og, når dronen er frakoblet, **Sist sett**. Den siste statusmeldingen fra flykontrolleren vises også, som ofte er den raskeste måten å lese en feil før armering på.

**Signal** er rundturtiden mellom Fleet Manager og dronen, målt hvert 10. sekund: utmerket under 100 ms, god under 300 ms, middels under 600 ms, dårlig over det eller etter tre tapte pinger.

![Dronepopup på kartet med rader for batteri, høyde, modus, armert, GPS og signal, og knappene Følg, Historikk og Styring](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Popup for en armert kartleggingsdrone i AUTO: Batteri 71 %, Høyde 85,5 m, GPS 20 satellitter (3D), Signal 61 ms (Utmerket), med Følg, Historikk og Styring.*

Tre knapper:

- **Følg** holder dronen i synsfeltet. Se under.
- **Historikk** åpner [flyhistorikk](https://docs.uavmatrix.com/nb/fleet-manager/map/flight-history/) for denne dronen.
- **Styring** åpner [kontrollpanelet for drone](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-control/).

## Følg en drone

Velg **Følg** i popupen. Kartet zoomer inn (til minst zoomnivå 14) og sentrerer på dronen, og panorerer bare når dronen kommer nær kanten av skjermen, slik at kartet ikke hopper. Et banner **Følger *navn*** vises. Velg **X** i banneret, eller **Slutt å følge**, for å stoppe. Å åpne **Historikk** stopper også følgingen.

![Kartet følger én drone, med banneret Følger øverst](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Følgemodus på et fastvinget fly som kartlegger en korridor, med banneret Følger og sporet bak.*

## Droner uten GPS

Droner som er tilkoblet, men som ikke har en posisjon ennå, står i en boks **droner uten GPS** på kartet. Velg en av dem for å åpne kontrollpanelet. Telleren **n droner på kartet** viser hvor mange som er tegnet inn.

## Kartinnstillinger

Velg tannhjulknappen øverst til høyre for å åpne **Kartinnstillinger**. Valgene dine lagres i denne nettleseren.

| Seksjon | Alternativ | Standard |
| --- | --- | --- |
| **Kartlag** | **Luftromslag**: restriktivt luftrom, flyplasser, helikopterplasser | Av |
| **Dronefilter** | **Alle droner**, **Kun tilkoblede** eller **Kun frakoblede** | Alle droner |
| **Markørvalg** | **Kurslinje** | På |
|  | **Markøretikett**: navnetikett på markørene | På |
|  | **Alltid synlig**: vis etiketten hele tiden i stedet for ved pekeren | På |
|  | **Flyspor**: nylig flybane (siste 5 min) | På |
| **Kartstil** | **Satellitt**, **Lyst** eller **Mørkt** | Mørkt |

![Panelet Kartinnstillinger med kartlag, dronefilter, markørvalg og kartstil](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panelet Kartinnstillinger med Luftromslag på, Dronefilter satt til Kun tilkoblede og Kartstil Satellitt.*

> **For et travelt kart**
>
> Med 20 eller flere droner i samme område slår du av **Alltid synlig**, slik at etiketter bare vises når du holder pekeren over, og bruker **Kun tilkoblede** for å skjule parkerte fartøy.

## Luftromslag

**Luftromslag** tegner restriktivt luftrom, flyplasser og helikopterplasser fra OpenAIP oppå kartet. Laget vises fra zoomnivå 7 og nærmere. Det er ett samlet lag; du kan ikke slå av kategoriene hver for seg.

> **Erstatter ikke offisielle sjekker av luftrom**
>
> Laget er ment for situasjonsforståelse. Sjekk NOTAM og det nasjonale dronekartet ditt eller UTM-tjenesten før hver flyging.

Source: https://docs.uavmatrix.com/nb/fleet-manager/map/

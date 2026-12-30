# Livekort

> Følg hver drone i din flåde på ét livekort med statusringe, kurslinjer, spor på 5 minutter, følgetilstand og OpenAIP-luftrumslag.

**Flådekort** (sidepanel **Oversigt → Flådekort**) viser alle droner i den valgte organisation på ét kort, opdateret live, når telemetrien kommer ind. Det er bygget til et kontrolrum: Lad det stå åbent, og du ser med det samme, hvilke droner der er i luften, hvilken vej de er på vej, og hvilke der kræver opmærksomhed.

![Flådekort med mange farvede dronemarkører, kurslinjer og flyvespor over en region](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Flådekort i den mørke stil over Port of Rotterdam: hver drone i sin egen farve med kurslinje og spor, og grå offline-markører med et mærke for, hvor længe siden de blev set.*

## Sådan læser du en markør

Hver drone tegnes i sin egen farve med et ikon for dens type: quadcopter, hexacopter, fly, VTOL, rover, båd eller ubåd. Ringe og mærker omkring markøren markerer problemer:

| På markøren | Betydning |
| --- | --- |
| Dronens egen farve, ingen ring | Online og i orden. |
| Grå markør, grå stiplet ring og urmærke | **Offline**: intet modtaget i 20 sekunder. |
| Orange ring med **!**-mærke | **INGEN MAVLINK**: UAVcast-Pro er online, men har ikke fået telemetri fra flycontrolleren i 10 sekunder. Tjek forbindelsen til flycontrolleren. |
| Rød stiplet ring | **GPS tabt**: ingen satellitter eller ingen fix. |
| Gul stiplet ring | **SVAG GPS**: under 6 satellitter eller kun et 2D-fix. |
| **H**-markør | Dronens hjemmeposition, som sættes, når den armeres. Hold musen over for at se højden (AMSL). |

Armeret eller afarmeret vises ikke af selve markøren. Åbn pop-up’en eller brug [UAV-kontrolpanelet](https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-control/) for at se **Armeret**.

Etiketten ved markøren viser `Name • FLIGHTMODE`, med **INGEN MAVLINK**, **INGEN GPS** eller **SVAG GPS** tilføjet, når de gælder, eller `Name • OFFLINE • 5 mins ago` for en offline drone.

### Kurslinje og flyvespor

- **Kurslinjen** er en stiplet linje i dronens farve, der peger, hvor næsen peger hen. Den skjules, når dronen er offline.
- **Flyvesporet** viser de sidste **5 minutter** af stien som en stiplet linje i dronens farve (grå, når den er offline). Et nyt punkt tilføjes ca. hver 11 m, som dronen bevæger sig.

## Drone-pop-up

Vælg en markør for at åbne dens pop-up: navn, organisation og status, derefter **Batteri**, **Højde**, **Tilstand**, **Armeret**, **GPS** (satellitter og fix-type: No Fix, 2D, 3D, DGPS eller RTK), **Signal** og, når den er offline, **Sidst set**. Den seneste statusbesked fra flycontrolleren vises også, og det er ofte den hurtigste måde at læse en fejl i pre-arm-tjekket på.

**Signal** er rundturstiden mellem Fleet Manager og dronen, målt hvert 10. sekund: fremragende under 100 ms, god under 300 ms, middel under 600 ms, dårlig over det eller efter tre manglende pings.

![Drone-pop-up på kortet med rækker for batteri, højde, tilstand, armeret, GPS og signal og knapperne Følg, Historik og Betjening](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Pop-up for en armeret opmålingsdrone i AUTO: Batteri 71 %, Højde 85,5 m, GPS 20 sats (3D), Signal 61 ms (Fremragende), med Følg, Historik og Betjening.*

Tre knapper:

- **Følg** holder dronen i billedet. Se nedenfor.
- **Historik** åbner [flyvehistorik](https://docs.uavmatrix.com/da/fleet-manager/map/flight-history/) for denne drone.
- **Betjening** åbner [UAV-kontrolpanelet](https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-control/).

## Følg en drone

Vælg **Følg** i pop-up’en. Kortet zoomer ind (til mindst zoomniveau 14) og centrerer på dronen. Derefter panorerer det kun, når dronen kommer tæt på skærmens kant, så kortet ikke hopper. Et banner **Følger *navn*** vises; vælg dens **X** eller **Stop med at følge** for at stoppe. Når du åbner **Historik**, stopper følgningen også.

![Kort der følger én drone med banneret Følger øverst](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Følg-tilstand på et fastvinget fly, der kortlægger en korridor, med banneret Følger og sporet bag ved.*

## Droner uden GPS

Droner, der er online, men endnu ikke har en position, vises i feltet **droner uden GPS** på kortet. Vælg en for at åbne dens UAV-kontrolpanel. Tælleren **n droner på kortet** viser, hvor mange der er vist.

## Kortindstillinger

Vælg tandhjulsknappen øverst til højre for at åbne **Kortindstillinger**. Dine valg gemmes i denne browser.

| Sektion | Valgmulighed | Standard |
| --- | --- | --- |
| **Overlejringer** | **Luftrumslag**: restriktioneret luftrum, lufthavne, heliporte | Fra |
| **Dronefilter** | **Alle droner**, **Kun online** eller **Kun offline** | Alle droner |
| **Markørindstillinger** | **Kurslinje** | Til |
|  | **Markørens værktøjstip**: navnetekst på markører | Til |
|  | **Altid synlig**: vis etiketten hele tiden i stedet for kun, når du holder musen over den | Til |
|  | **Flyvespor**: nylig flyvesti (sidste 5 min) | Til |
| **Kortstil** | **Satellit**, **Lys** eller **Mørk** | Mørk |

![Panelet Kortindstillinger med overlejringer, dronefilter, markørindstillinger og kortstil](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panelet Kortindstillinger med Luftrumslag til, Dronefilter sat til Kun online og Kortstil Satellit.*

> **Til et travlt kort**
>
> Har du 20 eller flere droner på samme sted, så slå **Altid synlig** fra, så etiketterne kun vises, når du holder musen over dem, og brug **Kun online** til at skjule parkerede droner.

## Luftrumslag

**Luftrumslag** tegner restriktioneret luftrum, lufthavne og heliporte fra OpenAIP oven på kortet. Laget vises fra zoomniveau 7 og tættere på. Det er ét samlet lag; du kan ikke slå kategorierne til og fra hver for sig.

> **Erstatter ikke officielle tjek af luftrum**
>
> Laget giver et situationsbillede. Tjek NOTAM’er og dit nationale dronekort eller din UTM-tjeneste før hver flyvning.

Source: https://docs.uavmatrix.com/da/fleet-manager/map/

# Ta opp flyginger og gå gjennom dem

> Ta opp kameravideo og telemetri på dronen automatisk når den armeres, lagre på USB eller SSD, og spill av video, kart og flydata på én tidslinje.

Fra v6.5.1 tar UAVcast-Pro opp på selve dronen: kameravideo pluss en telemetrilogg, med ett klikk på flykartet eller automatisk hver gang du armerer. Opptaket bruker strømmen som allerede er kodet, så det koster ingen ekstra CPU og avbryter aldri den direkte videoen til bakkestasjonen. Etterpå viser avspilleren for flygjennomgang videoen, kartsporet, cockpitvisningen og flydataene på én tidslinje.

## 1. Velg hvor opptakene lagres

1. Koble til en USB-stasjon eller SSD hvis du vil ta opp til den. Opptak fyller lagringen raskt, og en USB-SSD er mer robust enn et SD-kort.
2. Åpne **Kamera → Opptak** og fanen **Innstillinger**.
3. Under **Lagringssted** velger du disken eller **Intern lagring**. Trykk på **Søk etter disker på nytt** hvis disken ble koblet til etter at siden ble åpnet. **Eller en annen mappe** lar deg skrive inn en bane og bekrefte med **Bruk denne mappen**.
4. Sett **Hold ledig** (standard 2 GB). Opptak fyller aldri disken utover dette.

![Fanen Innstillinger for opptak med lagringssted, Hold ledig, slett eldste opptak, slett opptak eldre enn og ta opp automatisk når armert](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Opptak → Innstillinger med Intern lagring valgt og Ta opp automatisk når armert på.*

## 2. Bestem når det skal tas opp

| Innstilling | Standard | Hva den gjør |
| --- | --- | --- |
| **Ta opp automatisk når armert** | På | Starter når motorene armeres, og stopper når de avarmeres. Hvis forbindelsen brytes under flyging, fortsetter opptaket. |
| **Ta opp kamera 1** / **Ta opp kamera 2** | På | Kamera 2 tar bare opp når dobbel strøm er på. |
| **Slett eldste opptak når plassen er lav** | På | Fungerer som et dashcam: opptaket stopper aldri fordi det mangler plass. Når den er av, stopper opptaket i stedet. |
| **Slett opptak eldre enn** | 0 dager | 0 beholder opptakene til plassen trengs. |
| **Fillengde** | 1 min | Opptak lagres i biter på 1–30 minutter. Kortere biter mister mindre etter et strømbrudd. |
| **Ta opp telemetri** | **Når armert** | **Alltid når tilkoblet** logger også på bakken og starter en ny fil ved hver armering, avarmering og time. **Av** tar opp bare video. |

## 3. Ta opp manuelt

På **Flykart** starter og stopper knappene **Opptak** hvert kamera (**Ta opp kamera 1**, **Stopp opptak av kamera 1**) og telemetriloggen. Brukere med kun lesetilgang kan se på, men ikke starte opptak.

## 4. Finn en flyging

Åpne **Kamera → Opptak → Bibliotek**. Hver flyging står oppført med videoen, et miniatyrbilde og telemetrien. Et opptak som pågår, viser merket **REC**.

![Opptaksbiblioteket med en lagringsbjelke og to opptatte flyginger, hver med KAM 1- og Telemetri-merker og en Spill av-knapp](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Opptak → Bibliotek med to opptatte flyginger, med kameravideo og telemetri.*

Fra biblioteket kan du:

- **Spill av** en flyging i spilleren for flygjennomgang,
- **Last ned** videoklipp som MP4,
- **Slett** et opptak: **Slett bare video**, eller **Slett video og telemetri**.

## 5. Gå gjennom flyginga

Avspilleren for flygjennomgang spiller av videoen ved siden av kartsporet, cockpitvisningen og flydataene (**Høyde**, **Fart**, **Batteri**, **Satellitter**, **Modus**) på én tidslinje.

![Avspiller for flygjennomgang med videoområdet, kartet, cockpitvisningen og en tidslinje med avspillingsknapper](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Avspiller for flygjennomgang: video, kart og cockpitvisning over én tidslinje.*

- Tidslinjen viser når den armeres, avarmeres og når flymodusen endres, slik at du kan hoppe til øyeblikket som betyr noe.
- Bruk **Tilbake 10 sekunder** og **Frem 10 sekunder**, og **Avspillingshastighet** fra 0,5× til 4×.
- Med to kameraer bytter **Endre videooppsett** mellom **Bilde-i-bilde** og **Side om side**. **Vis dette kameraet stort** bytter dem.
- Hvis et opptak ikke har telemetri, sier spilleren *Ingen telemetrilogg for dette opptaket. Telemetri logges mens dronen er armert.*

## Greit å vite

- Opptakene lagres på dronen. Last ned det du vil beholde, før **Slett eldste opptak når plassen er lav** fjerner det.
- Dashbordets kort **Lagring** og oppsummeringen **Lagring av opptak** viser ledig plass.
- Opptak fortsetter med **Aktiver direkte forhåndsvisning?** slått av.
- Hvis opptakstjenesten slutter å svare, står det *Opptakstjenesten svarer ikke.* på siden. Start kameratjenesten på nytt fra **Kamera → Kamerainnstillinger**, og [samle inn logger](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) hvis det skjer igjen.

Source: https://docs.uavmatrix.com/nb/guides/recording-flight-review/

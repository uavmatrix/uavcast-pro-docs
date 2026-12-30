# Opptak og flygjennomgang

> Ta opp kameravideo og MAVLink-telemetri på dronen med UAVcast-Pro, automatisk når motorene er armert, til SD-kortet eller en USB-SSD, og gå gjennom flyvninger med video, kart og data.

UAVcast-Pro tar opp hver flyvning på dronen selv: kameravideoen og en MAVLink-telemetrilogg (`.tlog`). Opptaket bruker strømmen som allerede er kodet, så det koster ingen ekstra CPU og avbryter aldri den direkte videoen til bakkestasjonen din. Siden filene skrives på dronen, får du video i full kvalitet selv når mobilforbindelsen brytes. Opptak starter automatisk når du armerer, eller manuelt fra Flykart. Krever v6.5.1 eller nyere.

Åpne **Kamera → Opptak**. Der finnes to faner: **Bibliotek** og **Innstillinger**.

![Opptaksbibliotek med en lagringslinje og to registrerte flyvninger med varigheter og merkene KAM 1 og Telemetri](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Opptak → Bibliotek med to registrerte flyvninger.*

## Ta opp automatisk når motorene er armert

Dette er på som standard. Opptaket starter når motorene blir armert, og stopper når de blir avarmert. Hvis forbindelsen brytes under flyging, fortsetter opptaket.

Før du stoler på det:

- Sjekk ledig plass under **Lagring av opptak** i Flykart eller under **Innstillinger**.
- Opptak krever ikke **Aktiver direkte forhåndsvisning?**. Når opptak er på, beholder kameraet en kopi av strømmen i den innebygde mediaserveren, selv når forhåndsvisningen er av.

## Ta opp manuelt

Topplinjen i Flykart har en gruppe **Opptak**: **KAM 1** (og **KAM 2** med dobbel strøm) for å starte og stoppe video, og **Telemetri** for å starte og stoppe en telemetrilogg. En rød prikk viser hva som tas opp. Brukere med kun lesetilgang kan ikke starte opptak.

## Lagringsinnstillinger

Åpne **Kamera → Opptak → Innstillinger**.

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Lagringssted** | **Intern lagring** | Intern lagring, en oppdaget USB-stasjon eller SSD, **Eller en annen mappe** | Sett inn en disk og velg **Søk etter disker på nytt** for å se den. Intern lagring er `/opt/uavcast-pro/recordings/video`. |
| **Hold ledig** | `2` GB | 0,5–1000 GB | Opptak fyller aldri disken forbi denne grensen. Systemet trenger også plass. |
| **Slett eldste opptak når plassen er lav** | På | På, av | Som et bilkamera: opptaket stopper aldri på grunn av manglende plass. Av: opptaket stopper i stedet. |
| **Slett opptak eldre enn** | `0` dager | 0–3650 dager | `0` beholder opptak til plassen trengs. |
| **Ta opp automatisk når armert** | På | På, av |  |
| **Ta opp kamera 1** | På | På, av | Gjelder automatisk opptak. |
| **Ta opp kamera 2** | På | På, av | Bare når dobbel strøm er på. |
| **Fillengde** | `1` min | 1–30 min | Video lagres i biter med denne lengden. Kortere biter mister mindre etter et strømbrudd. |
| **Ta opp telemetri** | **Når armert** | **Når armert**, **Alltid når tilkoblet**, **Av** | `.tlog`-filen som vises ved siden av videoen. **Alltid** logger også på bakken og starter en ny fil ved hver armering, avarmering og hver time. |

![Opptaksinnstillinger med Intern lagring valgt, 2 GB hold ledig, sletting av eldste opptak på og automatisk opptak ved armering på](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Intern lagring valgt, med automatisk opptak når motorene armeres.*

> **Ta opp til en USB-SSD**
>
> En USB 3-SSD er raskere og langt mer holdbar enn et microSD-kort for kontinuerlig video. Koble den til, velg **Søk etter disker på nytt**, og velg den under **Lagringssted**.

## Filer og formater

- Video skrives som fragmenterte MP4-segmenter, som forblir avspillbare hvis strømmen brytes midt i flyvningen. Nedlastinger er MP4.
- Telemetri er en standard MAVLink-`.tlog`, som kan leses i Mission Planner, MAVExplorer, UAV Log Viewer og [Flyanalyse](https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/flight-analytics/).
- Et opptak i biblioteket er ett klipp, så lenge filene følger hverandre uten et gap på mer enn 15 sekunder.

## Gå gjennom en flyvning

Velg **Spill av** på et opptak for å åpne **Flygjennomgang**: video, kartsporet, cockpitvisningen og flydataene på én tidslinje.

- Tidslinjen markerer **Armert**, **Avarmert** og endringer av flymodus.
- **Tilbake 10 sekunder**, **Spill av**/**Pause**, **Frem 10 sekunder** og **Avspillingshastighet** (0,5× til 4×).
- Med to kameraer bytter **Endre videooppsett** mellom **Bilde-i-bilde** og **Side om side**. **Vis dette kameraet stort** bytter dem.
- Dataområdet viser **Høyde**, **Fart**, **Batteri**, **Satellitter** og **Modus** på det aktuelle tidspunktet.
- **Last ned** lagrer klippet som MP4.

![Flygjennomgangs-spiller med videoområde, kartspor, cockpitvisning og en tidslinje med avspillingskontroller](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Flygjennomgang: video, kart, cockpit og telemetri på én tidslinje.*

Hvis spilleren sier *Ingen telemetrilogg for dette opptaket*, var ikke telemetri med på opptaket på det tidspunktet. Som standard logger den bare når motorene er armert.

## Slett opptak

Velg **Slett** på et opptak. Hvis det har en telemetrilogg, velger du **Slett bare video** eller **Slett video og telemetri**. Sletting er permanent. Et opptak som fortsatt kjører, må stoppes først.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/

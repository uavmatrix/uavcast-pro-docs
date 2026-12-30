# Optagelser og flyvegennemgang

> Optag kameravideo og MAVLink-telemetri på dronen med UAVcast-Pro, automatisk når den er armeret, til SD-kortet eller en USB-SSD, og gennemgå flyvninger med video, kort og data.

UAVcast-Pro optager hver flyvning på selve dronen: kameravideoen og en MAVLink-telemetrilog (`.tlog`). Optagelsen bruger den allerede kodede stream, så den koster ingen ekstra CPU, og den afbryder aldrig den live video til din jordstation. Fordi filerne skrives på dronen, får du video i fuld kvalitet, selv når mobilforbindelsen falder ud. Optagelser starter automatisk, når du armerer, eller manuelt fra flykortet. Kræver v6.5.1 eller nyere.

Åbn **Kamera → Optagelser**. Den har to faner: **Bibliotek** og **Indstillinger**.

![Optagelsesbibliotek med en lagerbjælke og to optagne flyvninger med varighed og mærkerne CAM 1 og Telemetri](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Optagelser → Bibliotek med to optagne flyvninger.*

## Optag automatisk, når armeret

Det er slået til som standard. Optagelsen starter, når motorerne bliver armeret, og stopper, når de bliver afarmeret. Hvis forbindelsen falder væk under flyvningen, fortsætter optagelsen.

Før du stoler på det:

- Kontrollér den ledige plads under **Lagerplads til optagelser** på flykortet eller under **Indstillinger**.
- Optagelse kræver ikke **Aktivér live-forhåndsvisning?**. Når optagelse er slået til, holder kameraet en kopi af streamen i den indbyggede medieserver, også når forhåndsvisningen er fra.

## Optag manuelt

Flykortets øverste bjælke har en gruppe **Optagelse**: **CAM 1** (og **CAM 2** med dobbelt stream) til at starte og stoppe video, og **Telemetri** til at starte og stoppe en telemetrilog. En rød prik viser, hvad der optages. Brugere med kun visning kan ikke starte optagelser.

## Lagerindstillinger

Åbn **Kamera → Optagelser → Indstillinger**.

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Lagerplacering** | **Intern lagring** | Intern lagring, et fundet USB-drev eller en SSD, **Eller en anden mappe** | Sæt en disk i, og vælg **Søg efter diske igen** for at se den. Intern lagring er `/opt/uavcast-pro/recordings/video`. |
| **Hold ledigt** | `2` GB | 0,5–1000 GB | Optagelse fylder aldrig disken op over denne grænse. Systemet har også brug for plads. |
| **Slet ældste optagelser, når pladsen bliver lille** | Til | Til, fra | Som et dashcam: optagelsen stopper aldrig, fordi der mangler plads. Fra: optagelsen stopper i stedet. |
| **Slet optagelser ældre end** | `0` dage | 0–3650 dage | `0` beholder optagelser, indtil pladsen skal bruges. |
| **Optag automatisk, når armeret** | Til | Til, fra |  |
| **Optag kamera 1** | Til | Til, fra | Gælder for automatisk optagelse. |
| **Optag kamera 2** | Til | Til, fra | Kun når dobbelt stream er slået til. |
| **Fillængde** | `1` min | 1–30 min | Video gemmes i stykker af denne længde. Kortere stykker mister mindre efter et strømsvigt. |
| **Optag telemetri** | **Mens armeret** | **Mens armeret**, **Altid, mens der er forbindelse**, **Fra** | `.tlog`-filen, der vises ved siden af videoen. **Altid** logger også på jorden og starter en ny fil ved hver armering, afarmering og hver time. |

![Optagelsesindstillinger med intern lagring valgt, 2 GB hold ledigt, slet ældste optagelser til og optag automatisk, når armeret, til](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Intern lagring valgt, med automatisk optagelse, når armeret.*

> **Optag til en USB-SSD**
>
> En USB 3-SSD er hurtigere og langt mere holdbar end et microSD-kort ved kontinuerlig video. Sæt den i, vælg **Søg efter diske igen**, og vælg den derefter under **Lagerplacering**.

## Filer og formater

- Video skrives som fragmenterede MP4-segmenter, der forbliver til at afspille, hvis strømmen bliver afbrudt midt i en flyvning. Downloads er MP4-filer.
- Telemetri er en standard MAVLink-`.tlog`, der kan læses i Mission Planner, MAVExplorer, UAV Log Viewer og [Flight Analytics](https://docs.uavmatrix.com/da/uavcast-pro/flight-map/flight-analytics/).
- En optagelse i biblioteket er ét klip, så længe dens filer følger efter hinanden uden hul på mere end 15 sekunder.

## Gennemgå en flyvning

Vælg **Afspil** på en optagelse for at åbne **Flyvegennemgang**: videoen, kortsporet, cockpitvisningen og flydata på én tidslinje.

- Tidslinjen markerer **Armeret**, **Afarmeret** og ændringer af flyvetilstand.
- **Tilbage 10 sekunder**, **Afspil**/**Pause**, **Frem 10 sekunder** og **Afspilningshastighed** (0,5× til 4×).
- Med to kameraer skifter **Skift videolayout** mellem **Billede i billede** og **Side om side**; **Vis dette kamera stort** bytter dem om.
- Datapanelet viser **Højde**, **Hastighed**, **Batteri**, **Satellitter** og **Tilstand** på det aktuelle tidspunkt.
- **Download** gemmer klippet som MP4.

![Afspiller til flyvegennemgang med videoområdet, kortspor, cockpitvisning og en tidslinje med afspilningsknapper](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Flyvegennemgang: video, kort, cockpit og telemetri på én tidslinje.*

Hvis afspilleren siger *Ingen telemetrilog for denne optagelse*, var telemetrien ikke optaget på det tidspunkt (som standard logger den kun, mens den er armeret).

## Slet optagelser

Vælg **Slet** på en optagelse. Hvis den har en telemetrilog, vælger du **Slet kun video** eller **Slet video og telemetri**. Sletning er permanent. En optagelse, der stadig kører, skal stoppes først.

Source: https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/

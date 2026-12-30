# Optag flyvninger og gennemgå dem

> Optag kameravideo og telemetri på dronen automatisk, når den er armeret, gem det på USB eller SSD, og afspil video, kort og flydata på én tidslinje.

Fra v6.5.1 optager UAVcast-Pro direkte på dronen: kameravideo plus en telemetrilog, med ét klik på flykortet eller automatisk hver gang du armerer. Optagelsen genbruger den stream, der allerede er kodet, så den koster ingen ekstra CPU og afbryder aldrig den live video til jordstationen. Bagefter viser flyvegennemgangens afspiller videoen, kortsporet, cockpitvisningen og flydataene på én tidslinje.

## 1. Vælg, hvor optagelserne skal gemmes

1. Sæt et USB-drev eller en SSD i, hvis du vil optage til den. Optagelser fylder hurtigt, og en USB-SSD er mere robust end et SD-kort.
2. Åbn **Kamera → Optagelser**, og vælg fanen **Indstillinger**.
3. Under **Lagerplacering** vælger du disken eller **Intern lagring**. Tryk på **Søg efter diske igen**, hvis drevet blev sat i, efter siden åbnede. **Eller en anden mappe** lader dig indtaste en sti og bekræfte med **Brug denne mappe**.
4. Indstil **Hold ledigt** (standard 2 GB). Optagelse fylder aldrig disken ud over dette.

![Fanen Indstillinger under Optagelser med lagerplacering, Hold ledigt, Slet ældste optagelser, Slet optagelser ældre end og Optag automatisk, når armeret](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Optagelser → Indstillinger med Intern lagring valgt og Optag automatisk, når armeret slået til.*

## 2. Bestem, hvornår der skal optages

| Indstilling | Standard | Hvad den gør |
| --- | --- | --- |
| **Optag automatisk, når armeret** | Til | Starter, når motorerne armeres, og stopper, når de afarmeres. Hvis forbindelsen afbrydes under flyvning, fortsætter optagelsen. |
| **Optag kamera 1** / **Optag kamera 2** | Til | Kamera 2 optager kun, når dobbelt stream er slået til. |
| **Slet ældste optagelser, når pladsen bliver lille** | Til | Fungerer som et dashcam: optagelsen stopper aldrig på grund af manglende plads. Når den er slået fra, stopper optagelsen i stedet. |
| **Slet optagelser ældre end** | 0 dage | 0 beholder optagelser, indtil pladsen er nødvendig. |
| **Fillængde** | 1 min | Optagelser gemmes i stykker på 1–30 minutter. Kortere stykker mister mindre efter et strømsvigt. |
| **Optag telemetri** | **Mens armeret** | **Altid, mens der er forbindelse** logger også på jorden og starter en ny fil ved hver armering, afarmering og time. **Fra** optager kun video. |

## 3. Optag manuelt

På **Flykort** starter og stopper knapperne **Optagelse** hvert kamera (**Optag kamera 1**, **Stop optagelse af kamera 1**) og telemetriloggen. Brugere med kun visning kan se med, men kan ikke starte optagelser.

## 4. Find en flyvning

Åbn **Kamera → Optagelser → Bibliotek**. Hver flyvning vises med sin video, et miniaturebillede og sin telemetri. En optagelse, der kører, viser en **Rec**-badge.

![Optagelsesbibliotek med en lagerlinje og to optagede flyvninger, hver med badgerne CAM 1 og Telemetri og en knap til Afspil](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Optagelser → Bibliotek med to optagede flyvninger, hver med kameravideo og telemetri.*

Fra biblioteket kan du:

- **Afspil** en flyvning i flyvegennemgangens afspiller,
- **Download** videoklip som MP4,
- **Slet** en optagelse: **Slet kun video** eller **Slet video og telemetri**.

## 5. Gennemgå flyvningen

Flyvegennemgangens afspiller viser videoen ved siden af kortsporet, cockpitvisningen og flydataene (**Højde**, **Hastighed**, **Batteri**, **Satellitter**, **Tilstand**) på én tidslinje.

![Flyvegennemgangens afspiller med videoområdet, kortet, cockpitvisningen og en tidslinje med afspilningsknapper](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Flyvegennemgangens afspiller: video, kort og cockpitvisning over én tidslinje.*

- Tidslinjen markerer armering, afarmering og skift af flyvetilstand, så du kan hoppe til det øjeblik, der betyder noget.
- Brug **Tilbage 10 sekunder** og **Frem 10 sekunder**, og **Afspilningshastighed** fra 0,5× til 4×.
- Med to kameraer skifter **Skift videolayout** mellem **Billede i billede** og **Side om side**. **Vis dette kamera stort** bytter dem om.
- Hvis en optagelse ingen telemetri har, siger afspilleren *Ingen telemetrilog for denne optagelse. Telemetri logges, mens dronen er armeret.*

## Godt at vide

- Optagelserne gemmes på dronen. Download det, du vil beholde, før **Slet ældste optagelser, når pladsen bliver lille** fjerner det.
- Dashboardets kort **Lager** og oversigten **Lagerplads til optagelser** viser ledig plads.
- Optagelsen fortsætter, selv om **Aktivér live-forhåndsvisning?** er slået fra.
- Hvis optagetjenesten holder op med at svare, siger siden *Optagetjenesten svarer ikke.* Genstart kameratjenesten fra **Kamera → Kameraindstillinger**, og [indsaml logs](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/), hvis det sker igen.

Source: https://docs.uavmatrix.com/da/guides/recording-flight-review/

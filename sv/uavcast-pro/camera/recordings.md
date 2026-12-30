# Inspelningar och flyggranskning

> Spela in kamerans video och MAVLink-telemetri på drönaren med UAVcast-Pro, automatiskt vid armering, till SD-kortet eller en USB-SSD, och granska flygningar med video, karta och data.

UAVcast-Pro spelar in varje flygning på själva drönaren: kamerans video och en MAVLink-telemetrilogg (`.tlog`). Inspelningen använder strömmen som redan är kodad, så den kostar ingen extra processorkraft och avbryter aldrig den levande videon till din markstation. Eftersom filerna skrivs på drönaren får du video i full kvalitet även när mobillänken bryts. Inspelningar startar automatiskt när du armerar, eller för hand från Flygkartan. Kräver v6.5.1 eller nyare.

Öppna **Kamera → Inspelningar**. Den har två flikar: **Bibliotek** och **Inställningar**.

![Inspelningsbibliotek med en lagringsindikator och två inspelade flygningar med längd samt märkena KAM 1 och Telemetri](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Inspelningar → Bibliotek med två inspelade flygningar.*

## Spela in automatiskt vid armering

Det här är på som standard. Inspelningen startar när motorerna armeras och stoppas när de avarmeras. Om länken bryts under flygningen fortsätter inspelningen.

Innan du litar på det:

- Kontrollera det lediga utrymmet under **Lagring av inspelningar** på Flygkartan eller under **Inställningar**.
- Inspelningen kräver inte **Aktivera live-förhandsvisning?**. Med inspelningen påslagen behåller kameran en kopia av strömmen i den inbyggda mediaservern även när förhandsvisningen är av.

## Spela in för hand

Den översta raden på Flygkartan har en grupp för **Inspelning**: **KAM 1** (och **KAM 2** med dubbel ström) för att starta och stoppa video, och **Telemetri** för att starta och stoppa en telemetrilogg. En röd prick visar vad som spelas in. Användare med endast läsning kan inte starta inspelningar.

## Lagringsinställningar

Öppna **Kamera → Inspelningar → Inställningar**.

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Lagringsplats** | **Intern lagring** | Intern lagring, en identifierad USB-enhet eller SSD, **Eller en annan mapp** | Anslut en disk och välj **Sök efter diskar igen** för att se den. Intern lagring är `/opt/uavcast-pro/recordings/video`. |
| **Håll ledigt** | `2` GB | 0.5–1000 GB | Inspelningen fyller aldrig disken över den här gränsen. Systemet behöver också plats. |
| **Ta bort äldsta inspelningar när utrymmet tryter** | På | På, av | Som en bilkamera: inspelningen stoppas aldrig för brist på utrymme. Av: inspelningen stoppas i stället. |
| **Ta bort inspelningar äldre än** | `0` dagar | 0–3650 dagar | `0` behåller inspelningar tills utrymmet behövs. |
| **Spela in automatiskt när armerad** | På | På, av |  |
| **Spela in kamera 1** | På | På, av | Gäller automatisk inspelning. |
| **Spela in kamera 2** | På | På, av | Bara när dubbel ström är på. |
| **Fillängd** | `1` min | 1–30 min | Videon sparas i delar av den här längden. Kortare delar går mindre förlorat vid strömavbrott. |
| **Spela in telemetri** | **Medan armerad** | **Medan armerad**, **Alltid när ansluten**, **Av** | `.tlog` som visas bredvid videon. **Alltid** loggar även på marken och startar en ny fil vid varje armering, avarmering och timme. |

![Inspelningsinställningar med Intern lagring vald, 2 GB håll ledigt, ta bort äldsta inspelningar på och spela in automatiskt vid armering på](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Intern lagring vald, med automatisk inspelning vid armering.*

> **Spela in till en USB-SSD**
>
> En USB 3-SSD är snabbare och betydligt mer hållbar än ett microSD-kort för kontinuerlig video. Anslut den, välj **Sök efter diskar igen** och välj den sedan under **Lagringsplats**.

## Filer och format

- Videon skrivs som fragmenterade MP4-segment, som förblir spelbara om strömmen bryts mitt i flygningen. Nedladdningar är MP4.
- Telemetrin är en vanlig MAVLink-`.tlog`, som går att läsa i Mission Planner, MAVExplorer, UAV Log Viewer och [Flight Analytics](https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/flight-analytics/).
- En inspelning i biblioteket är ett klipp så länge dess filer följer på varandra utan något uppehåll på mer än 15 sekunder.

## Granska en flygning

Välj **Spela upp** på en inspelning för att öppna **Flyggranskning**: videon, kartspåret, cockpitvyn och flygdatan på en och samma tidslinje.

- Tidslinjen markerar **Armerad**, **Avarmerad** och ändringar av flygläge.
- **Bakåt 10 sekunder**, **Spela upp**/**Pausa**, **Framåt 10 sekunder** och **Uppspelningshastighet** (0.5× till 4×).
- Med två kameror växlar **Ändra videolayout** mellan **Bild i bild** och **Sida vid sida**. **Visa den här kameran stor** byter plats på dem.
- Datapanelen visar **Höjd**, **Hastighet**, **Batteri**, **Satelliter** och **Läge** vid den aktuella tidpunkten.
- **Ladda ner** sparar klippet som MP4.

![Flyggranskningens spelare med videoytan, kartspåret, cockpitvyn och en tidslinje med uppspelningsknappar](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Flyggranskning: video, karta, cockpit och telemetri på en och samma tidslinje.*

Om spelaren säger *No telemetry log for this recording* spelades telemetrin inte in då. Som standard loggar den bara medan armerad.

## Ta bort inspelningar

Välj **Ta bort** på en inspelning. Om den har en telemetrilogg väljer du **Ta bort endast video** eller **Ta bort video och telemetri**. Borttagning är permanent. En inspelning som fortfarande pågår måste stoppas först.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/

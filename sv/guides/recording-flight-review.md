# Spela in flygningar och granska dem

> Spela in kamerans video och telemetri på drönaren automatiskt när den armeras, lagra på USB eller SSD och spela upp video, karta och flygdata på en gemensam tidslinje.

Sedan v6.5.1 spelar UAVcast-Pro in direkt på drönaren: kamerans video plus en telemetrilogg, med ett klick på flygkartan eller automatiskt varje gång du armerar. Inspelningen använder den ström som redan är kodad, så den kostar ingen extra processorkraft och avbryter aldrig livevideon till markstationen. Efteråt visar uppspelaren för flyggranskning videon, kartspåret, cockpitvyn och flygdata på en gemensam tidslinje.

## 1. Välj var inspelningar sparas

1. Anslut en USB-enhet eller SSD om du vill spela in till den. Inspelningar fyller lagringen snabbt, och en USB-SSD är robustare än ett SD-kort.
2. Öppna **Kamera → Inspelningar** och fliken **Inställningar**.
3. Under **Lagringsplats** väljer du disken eller **Intern lagring**. Klicka på **Sök efter diskar igen** om enheten kopplades in efter att sidan öppnades. **Eller en annan mapp** låter dig ange en sökväg och bekräfta med **Använd den här mappen**.
4. Ställ in **Håll ledigt** (standard 2 GB). Inspelningen fyller aldrig disken över den här gränsen.

![Fliken Inställningar för inspelningar med lagringsplats, Håll ledigt, Ta bort äldsta inspelningar, Ta bort inspelningar äldre än och Spela in automatiskt när armerad](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Inspelningar → Inställningar med Intern lagring vald och Spela in automatiskt när armerad på.*

## 2. Bestäm när du spelar in

| Inställning | Standard | Vad den gör |
| --- | --- | --- |
| **Spela in automatiskt när armerad** | På | Startar när motorerna armeras och stoppar när de avarmeras. Om länken bryts under flygningen fortsätter inspelningen. |
| **Spela in kamera 1** / **Spela in kamera 2** | På | Kamera 2 spelar bara in när dubbel ström är på. |
| **Ta bort äldsta inspelningar när utrymmet tryter** | På | Fungerar som en dashcam: inspelningen stoppar aldrig för brist på utrymme. När den är av stoppar inspelningen i stället. |
| **Ta bort inspelningar äldre än** | 0 dagar | 0 behåller inspelningar tills utrymmet behövs. |
| **Fillängd** | 1 min | Inspelningar sparas i delar på 1–30 minuter. Kortare delar förlorar mindre efter ett strömavbrott. |
| **Spela in telemetri** | **Medan armerad** | **Alltid när ansluten** loggar också på marken och startar en ny fil vid varje armering, avarmering och varje timme. **Av** spelar in enbart video. |

## 3. Spela in för hand

På **Flygkarta** startar och stoppar knapparna **Inspelning** varje kamera (**Spela in kamera 1**, **Stoppa inspelning kamera 1**) och telemetriloggen. Användare med endast läsbehörighet kan titta men inte starta inspelningar.

## 4. Hitta en flygning

Öppna **Kamera → Inspelningar → Bibliotek**. Varje flygning listas med sin video, en miniatyr och sin telemetri. En inspelning som pågår visar en **Rec**-märkning.

![Inspelningsbiblioteket med en lagringsbalk och två inspelade flygningar, var och en med märkena KAM 1 och Telemetri och en knapp för Spela upp](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Inspelningar → Bibliotek med två inspelade flygningar, var och en med kamerans video och telemetri.*

Från biblioteket kan du:

- **Spela upp** en flygning i uppspelaren för flyggranskning,
- **Ladda ner** videoklipp som MP4,
- **Ta bort** en inspelning: **Ta bort endast video**, eller **Ta bort video och telemetri**.

## 5. Granska flygningen

Uppspelaren för flyggranskning spelar upp videon bredvid kartspåret, cockpitvyn och flygdata (**Höjd**, **Hastighet**, **Batteri**, **Satelliter**, **Läge**) på en gemensam tidslinje.

![Uppspelaren för flyggranskning med videoytan, kartan, cockpitvyn och en tidslinje med uppspelningsknappar](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Uppspelaren för flyggranskning: video, karta och cockpitvy ovanför en gemensam tidslinje.*

- Tidslinjen markerar armering, avarmering och lägesbyten, så att du kan hoppa till det ögonblick som betyder något.
- Använd **Bakåt 10 sekunder** och **Framåt 10 sekunder**, och **Uppspelningshastighet** från 0.5× till 4×.
- Med två kameror växlar **Ändra videolayout** mellan **Bild i bild** och **Sida vid sida**. **Visa den här kameran stor** byter plats på dem.
- Om en inspelning saknar telemetri säger spelaren *Ingen telemetrilogg för den här inspelningen. Telemetri loggas medan drönaren är armerad.*

## Bra att veta

- Inspelningar lagras på drönaren. Ladda ner det du vill behålla innan **Ta bort äldsta inspelningar när utrymmet tryter** tar bort det.
- Kortet **Lagring** i översikten och sammanfattningen **Lagring av inspelningar** visar ledigt utrymme.
- Inspelningen fortsätter när **Aktivera live-förhandsvisning?** är avstängd.
- Om inspelningstjänsten slutar svara visar sidan *Inspelningstjänsten svarar inte.* Starta om kameratjänsten från **Kamera → Kamerainställningar** och [samla in loggar](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) om det händer igen.

Source: https://docs.uavmatrix.com/sv/guides/recording-flight-review/

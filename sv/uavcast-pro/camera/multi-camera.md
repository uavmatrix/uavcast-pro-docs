# Två kameror: kamerabyte via RC och dubbel ström

> Anslut två kameror till UAVcast-Pro och byt mellan dem från din RC-sändare, eller strömma båda samtidigt till QGroundControl eller Mission Planner på separata UDP-portar.

UAVcast-Pro klarar två kameror, till exempel en framåtriktad FPV-kamera och en nedåtriktad kamera eller gimbalkamera. Du kan använda dem på två sätt:

- **Växling**: en ström, och du väljer vilken kamera som matar den, från webbgränssnittet eller från en RC-kanal på din sändare. Använder bandbredden och processorkraften för en ström.
- **Dubbel ström**: båda kamerorna strömmar samtidigt, var och en till sin egen UDP-port, var och en med egen upplösning, FPS och bitrate. Använder dubbelt så mycket bandbredd och processorkraft.

Kombinationer som stöds: CSI + USB, två USB-kameror, eller två CSI-kameror på kort med två kamerakontakter (Raspberry Pi 5, bärkort för Compute Module).

## Lägg till den andra kameran

1. Gå till **Kamera → Kamerainställningar**. Kontrollera att **KAM 1** har en kamera.
2. Välj **Lägg till kamera** bredvid KAM 1 och välj den andra kameran. Den visas i platsen **KAM 2**.
3. Klicka på en plats för att göra den kameran aktiv (*Klicka för att byta till kamera 2*).

I växlingsläget delar båda kamerorna kamera 1:s upplösning och bildfrekvens (*Upplösning och FPS från kamera 1 används*). Om kamera 2 inte stöder den storleken använder den sin egen upplösning och skalas, såvida du inte slår på **Matcha kamera 1:s upplösning** för en kamera som stöder det.

## Byt kamera med RC-sändaren

**Kamerabyte via RC-kanal** visas när två kameror är inställda och dubbel ström är av.

1. Tilldela en tvålägesomkopplare på sändaren till en ledig kanal, till exempel kanal 7. Kontrollera i Mission Planner eller under **Flygkarta → Radio** att kanalen rör sig mellan cirka 1000 och 2000 µs.
2. Under **Kamerabyte via RC-kanal** slår du på **Aktivera kamerabyte via RC-kanal**.
3. Välj **RC-kanal**.
4. Flytta omkopplaren och titta på **Aktuell PWM**. Under 1500 väljs kamera 1, över 1500 väljs kamera 2.

![Kamerakontrollpanelen med KAM 1 ifylld och en tom plats för Lägg till kamera](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kameraplatserna: KAM 1 i bruk och Lägg till kamera för den andra kameran. Kamerabyte via RC-kanal visas när båda platserna är ifyllda och dubbel ström är av.*

Så länge kamerabyte via RC är på gör det ingenting att klicka på en kameraplats: sändaren har kontrollen. Stäng av kamerabyte via RC för att välja kameror för hand.

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Aktivera kamerabyte via RC-kanal** | Av | På, av |  |
| **RC-kanal** | Kanal 7 | Kanal 1–18 | Läses från flygkontrollens RC-ingång. |
| Brytpunkt | 1500 µs | fast | PWM under 1500 = kamera 1, PWM över 1500 = kamera 2. |

## Strömma båda kamerorna samtidigt (dubbel ström)

1. När två kameror är inställda slår du på **Dubbel ström** på sidan Kamera. Märket visar **Båda live**.
2. Under **Inställningar per kamera** ställer du in upplösning, FPS och bitrate för varje kamera.
3. Under [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) har varje mål nu **Videoport (kamera 2)**. Lämna den tom för att använda **Videoport** + 1 (`5601`), eller ange en annan port. Med flera mål på samma dator ska videoportarna ligga minst 3 från varandra (`5600`, `5603` …), så att kamera 2 och ljudet inte hamnar på ett annat måls port.
4. Ställ in en andra videomottagare på markstationen för den porten.

Kamera 1 skickas till varje markstations **Videoport** (standard `5600`) och kamera 2 till **Videoport (kamera 2)** (standard `5601`).

QGroundControl visar en videoström i taget. För att titta på kamera 2 kör du en andra mottagare, till exempel en andra instans av QGroundControl på port 5601, Mission Planner med en GStreamer-källa på 5601, eller GStreamer direkt:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Håll koll på processorn och länken**
>
> Två strömmar dubblar kodningsbelastningen och bandbredden. Håll koll på **Systemlast** (*CPU:n är nära sin gräns. Sänk en strömsupplösning/bitrate, eller stäng av den andra strömmen.*) och håll den sammanlagda bitraten väl inom din mobila upplänk. En vanlig fördelning är 1280x720 med 1500 kbps för huvudkameran och 854x480 med 600 kbps för den andra.

Flygkartan visar ett videofönster per aktiv ström. Inspelningar kan innehålla båda kamerorna: se **Spela in kamera 2** under [Inspelningar](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/).

## Felsökning

- **Andra kameran saknas i listan**: två CSI-kameror kräver ett kort med två kameraportar. På en Raspberry Pi startar du om efter installationen av UAVcast-Pro. Installationsprogrammet utökar kameraminnespoolen (CMA) så att två kameror kan köra samtidigt.
- **Bilden från kamera 2 är sträckt**: kamera 2 skalas till kamera 1:s upplösning i växlingsläget. Använd kameror med samma bildformat, eller slå på **Matcha kamera 1:s upplösning**.
- **Byte gör ingenting**: kontrollera **Aktuell PWM**. *Ingen signal* betyder att flygkontrollen inte rapporterar någon RC-ingång på den kanalen.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/

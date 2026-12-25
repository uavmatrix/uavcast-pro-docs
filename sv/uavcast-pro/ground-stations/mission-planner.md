# Mission Planner

> Anslut Mission Planner till en UAVcast-Pro-drönare: MAVLink över UDP 14550, direkt H.264-video i HUD:en med exakt GStreamer-källa, Windows-brandvägg, andra kamera och vanliga fel.

Mission Planner tar emot UAVcast-Pro-telemetri på UDP-port 14550 och visar direktvideon i sin HUD via en GStreamer-källa på port 5600. Telemetri kräver ett klick. Video kräver en pipeline som klistras in en gång, och Mission Planner kommer ihåg den.

## Innan du börjar

- På drönaren ett mål på [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) med den här datorns IP-adress (VPN-adressen över 4G), **Aktivera telemetri** på, och **Aktivera video** på för video.
- Kameran strömmar på **Kamera → Kamerainställningar**.
- En aktuell Mission Planner för Windows. Ta reda på datorns IP med `ipconfig` i kommandotolken.

## Anslut telemetri

1. Välj **UDP** i anslutningsmenyn längst upp till höger i Mission Planner. Baudhastigheten ignoreras.
2. Välj **Connect**.
3. När Mission Planner frågar efter lyssningsporten behåller du `14550` (eller den **Telemetriport** du angav på drönaren) och väljer **OK**.
4. Mission Planner hämtar parametrarna, och drönaren visas på kartan.

![Mission Planner, vyn Flight Data ansluten via UDP: anslutningsrutan längst upp till höger visar UDP och länken UDP14550-1-QUADRO samt knappen DISCONNECT; HUD:en visar DISARMED, Unhealthy AHRS och GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Ansluten. Anslutningsrutan längst upp till höger visar UDP och länken UDP14550-1-QUADRO, och knappen säger nu DISCONNECT. Det här är en bänkuppställning utan GPS, så HUD:en visar DISARMED, Unhealthy AHRS och GPS: No Fix.*

## Visa videon i HUD:en

1. Högerklicka på HUD:en (den konstgjorda horisonten) och välj **Video → Set GStreamer Source**.

2. Klistra in den här pipelinen och välj **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Videon ersätter HUD:ens bakgrund inom några sekunder. Flygdatan ligger kvar ovanpå den.

*Illustration av Mission Planner: snabbmenyn på HUD:en med Video markerat och undermenyn Set GStreamer Source.*

*Illustration Mission Planner, förenklad. (1) Högerklicka på HUD:en, (2) Video, (3) Set GStreamer Source, och klistra sedan in pipelinen.*

Mission Planner använder sin egen kopia av GStreamer för HUD:en, så du behöver inte den separata installationen från [GStreamer på Windows](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/) för det här. Om Mission Planner erbjuder att ladda ner GStreamer låter du den göra det.

Behåll slutet av pipelinen exakt som det visas. Mission Planner behöver `video/x-raw,format=BGRA ! appsink name=outsink` för att rita bilden. Ändra bara porten.

### Lägre latens

`rtpjitterbuffer` jämnar ut paket som kommer sent, till priset av cirka 200 ms fördröjning. På en bra länk kan du sänka den:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

På en svag 4G-länk behåller du standardjitterbufferten. Bilden bryts upp mindre då.

## Tillåt Mission Planner i Windows-brandväggen

Windows frågar första gången Mission Planner lyssnar på nätverket. Tillåt det på **Privata** och **Offentliga** nätverk. En ZeroTier- eller Tailscale-adapter klassas ofta som offentlig, så om du bara bockar i privata blockeras VPN:en.

Om du avfärdade frågan öppnar du portarna i en PowerShell som administratör:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Andra kamera (dubbel ström)

Med [dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/) på går kamera 2 till **Videoport (kamera 2)**, som standard `5601`. Mission Planners HUD visar en källa. Antingen byter du HUD-källan till port 5601 när du behöver kamera 2, eller tittar på kamera 2 i ett separat GStreamer-fönster. Se [GStreamer på Windows](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/).

Ljud (Videoport + 2) ignoreras av Mission Planner. Spela upp det med GStreamer.

## Vanliga problem

| Symptom | Orsak och åtgärd |
| --- | --- |
| Ansluter över Wi-Fi, inget över 4G | Målet använder LAN-IP. Använd den här datorns VPN-IP. |
| *No heartbeat packets received* | Drönaren skickar inte till den här datorn: fel IP, **Aktivera telemetri** är av, eller brandväggen blockerar UDP 14550. |
| Telemetrin fungerar, HUD:en förblir svart | **Aktivera video** är av för målet, kameran körs inte, eller UDP 5600 är blockerad. Testa med [GStreamer på Windows](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/). |
| Videon fryser eller blir grå och suddig | Paketförlust. Sänk bitraten på drönaren och sätt **Återhämtningshastighet för ström** till 15–30 bildrutor. |
| Videon stannar när ett annat program öppnas | Bara ett program kan lyssna på en UDP-port. Stäng GStreamer-fönstret eller QGroundControl som också använder 5600. |

Fler kontroller: [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/) och [Ingen telemetri i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/

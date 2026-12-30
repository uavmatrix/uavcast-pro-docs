# Nätverkskameror (IP)

> Lägg till en RTSP-IP-kamera eller gimbal som SIYI, ViewPro, Hikvision, Dahua eller Axis i UAVcast-Pro och skicka H.264- eller H.265-videon till dina markstationer utan att koda om den.

En nätverkskamera är en IP-kamera eller gimbal som skickar sin video över Ethernet med RTSP: SIYI- och ViewPro-gimbaler, värmekameror och övervakningskameror från Hikvision, Dahua, Axis och andra. UAVcast-Pro tar emot videon och skickar vidare den som alla andra kameror: till din lista med markstationer, över direktlänken, till live-förhandsvisningen och till inspelaren. Den fungerar ensam, med [RC-byte och dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/), och bredvid en USB- eller CSI-kamera.

H.264- och H.265-video vidarebefordras oförändrad. Drönaren avkodar och kodar den inte, så den ger nästan ingen fördröjning och belastar nästan inte processorn.

Nätverkskameror kräver en UAVcast-Pro-version v6.6.7 eller nyare.

## Anslut kameran

Anslut kameran till drönarens Ethernet-port, eller till en switch som drönaren också är ansluten till. Drönaren och kameran måste ha adresser i samma nätverksområde. En kamera med fast adress, till exempel en SIYI-gimbal på `192.168.144.25`, kräver att drönarens Ethernet-port sätts till en adress inom området, till exempel `192.168.144.20`.

På ett kort med NetworkManager (Raspberry Pi OS och de flesta andra system) ställer du in det en gång över SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Det första kommandot visar anslutningsnamnen. Använd namnet som hör till `eth0` eller `end0`, och skriv in det i de andra två kommandona.

> **Endast för en Ethernet-port som används till kameran**
>
> Kommandona ger Ethernet-porten en fast adress utan gateway. Om du når drönaren eller internet via den porten i dag förlorar du anslutningen. Med ett 4G-modem eller Wi-Fi för internet ändras ingenting annat.

Kontrollera att drönaren når kameran med `ping 192.168.144.25`.

## Lägg till kameran

1. Gå till **Kamera → Kamerainställningar**.
2. Klicka på platsen **KAM 1** eller på **Lägg till kamera** för en andra kamera och välj **Nätverkskamera (RTSP)…**.
3. Välj din kamera under **Kameramodell**. Då fylls **Kameraadress** i. För en IP-kamera ersätter du `CAMERA-IP` med kamerans IP-adress. Finns inte din kamera i listan skriver du in RTSP-adressen från dess manual.
4. Ber kameran om inloggning fyller du i **Användarnamn** och **Lösenord**.
5. Välj **Testa anslutningen**. Efter några sekunder ser du **Kameran svarar** med format, storlek och bildfrekvens, eller vad som är fel och vad du ska kontrollera.
6. Välj **Lägg till kamera**.

![Dialogrutan för nätverkskamera med kameraadressen, användarnamnet, ett sparat lösenord och ett godkänt anslutningstest som visar H.264, 1280×720 och 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Ett godkänt test visar vad kameran skickar. Den här kamerans H.264-video vidarebefordras oförändrad.*

Strömmen startar av sig själv. Varje nätverkskamera har en egen rad under kameraplatserna med sin adress, status och vad den skickar. **Redigera** öppnar inställningarna igen.

![Två nätverkskameror, Gimbal och Thermal, båda Live, med adress, format, storlek och bildfrekvens](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Två nätverkskameror i dubbel ström. Den gröna pricken och Live betyder att kameran skickar.*

### Kameraadresser

**Kameramodell** känner till dessa adresser. Många kameror har en huvudström i full storlek och en mindre delström. Över 4G är delströmmen ofta det bättre valet.

| Kamera | Adress |
| --- | --- |
| SIYI A8 mini, ZR10 och andra | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (värmekamera), `/video2` (dagkamera) |
| ViewPro (T-serien) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (delström: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (delström: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (delström: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Det här är tillverkarnas standardadresser. En kamera med ändrade inställningar eller annan firmware kan använda en annan: kamerans manual eller dess egna inställningssida visar den.

## Vidarebefordra eller koda om

Under **Video** väljer du vad drönaren gör med kamerans video:

| Val | Vad som händer | Använd det när |
| --- | --- | --- |
| **Vidarebefordra oförändrad** (standard) | Videon går till markstationerna precis som kameran skickar den. Lägst fördröjning och nästan ingen processorbelastning. | Nästan alltid. Ställ in storlek, bildfrekvens och bitrate i kameran själv. |
| **Koda om på dronen** | Drönaren avkodar videon och kodar om den till H.264 med den **Upplösning**, **Bildfrekvens** och **Bitrate** du väljer på kamerasidan. Du kan också spegla eller rotera bilden. Använder processorkraft och ger lite extra fördröjning. | Kamerans bitrate är för hög för din länk och du kan inte sänka den i kameran, eller så kan markstationen inte spela upp H.265. |

Medan en kamera vidarebefordras oförändrad döljs dess inställningar för **Upplösning**, **Bildfrekvens**, **Bitrate** samt spegling och rotation på sidan Kamera, eftersom dronen inte ändrar bilden. De visas igen när du väljer **Koda om på dronen**.

Videon kodas alltid om i två fall:

- Kameran skickar MJPEG. Drönaren kodar då om den till H.264. Kan kameran skicka H.264 eller H.265 väljer du det i kameran för att spara processorkraft.
- Två kameror med [RC-byte](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/). Växling kräver ett gemensamt bildformat. I dubbel ström vidarebefordras varje kamera oförändrad.

### H.265-kameror

H.265 vidarebefordras som H.265, så mottagaren måste vänta sig det:

- **MavCraft GCS** spelar upp H.264 och H.265 på samma port. Inget att ändra.
- **QGroundControl**: sätt **Källa** till **UDP h.265 Video Stream** i stället för **UDP h.264 Video Stream**. Se [QGroundControl](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: högerklicka på HUD:en, välj **Video → Set GStreamer Source** och klistra in den här pipelinen. Se [Mission Planner](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Vissa webbläsare kan inte spela upp H.265. Då blir live-förhandsvisningen svart och kamerasidan säger det. Dina markstationer får ändå videon. Inspelningar från en H.265-kamera är H.265-filer: spela upp dem i VLC om din webbläsare inte klarar det.

## Fler inställningar

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Namn** | Tomt | Fri text | Visas på kameraplatsen och i förhandsvisningen, till exempel *Gimbal*. |
| **Anslutning** | **Automatisk (UDP, sedan TCP)** | Automatisk, **UDP (lägst fördröjning)**, **TCP (inga förlorade paket)** | Hur drönaren får videon från kameran. Välj TCP när bilden hackar mellan kamera och drönare. |
| **Buffert** | **Ingen (lägst fördröjning)** | Ingen, 100 ms, 300 ms, 1000 ms | Jämnar ut en hackig kamera. Det lägger till så mycket fördröjning. |

## När kameran inte svarar

Drönaren väntar på en nätverkskamera i stället för att stanna. Vid start börjar den strömma så snart kameran svarar, och om en kamera slutar skicka under flygningen ansluter den på nytt av sig själv. I dubbel ström och vid RC-byte fortsätter den andra kameran att strömma under tiden. Kamerans rad visar orsaken:

| Meddelande | Vad du ska kontrollera |
| --- | --- |
| **Inget svar från** kameraadressen | Kabeln, kamerans ström och att drönaren har en adress i samma område som kameran. Se [Anslut kameran](https://docs.uavmatrix.com/sv/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kameran nekade inloggningen** | Användarnamnet och lösenordet. |
| **Kameran svarar, men har ingen video på den här adressen** | Den del av adressen som kommer efter IP-adressen. Den skiljer sig mellan kameramodeller. |
| **Kameran svarade, men ingen video kom i tid** | Försök igen. Om det händer igen, ställ **Anslutning** på TCP. |
| **Kameran skickar ett videoformat som inte kan användas** | Ställ in kameran på H.264 eller H.265 i kamerans egna inställningar. |
| **Kameran slutade skicka** | Kabeln och kamerans ström. |

## Lösenordet

Kamerans lösenord sparas bara på drönaren. Det skickas aldrig tillbaka till webbläsaren och skrivs aldrig i loggarna, så det går inte att läsa i webbgränssnittet efteråt. För att ändra det öppnar du **Redigera** och skriver in det nya. Ett tomt fält behåller det sparade lösenordet, och **Ta bort det** tar bort det.

## Begränsningar

- Ljud från en nätverkskamera vidarebefordras inte. För ljud lägger du till en mikrofon på drönaren: se [Ljud](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/).
- Kameror hittas inte automatiskt. Du anger adressen eller väljer kameramodellen.
- Endast RTSP-kameror. För en kamera som skickar något annat använder du en [anpassad pipeline](https://docs.uavmatrix.com/sv/uavcast-pro/camera/custom-pipeline/).

## Relaterat

- [Kamerainställningar](https://docs.uavmatrix.com/sv/uavcast-pro/camera/)
- [Två kameror: RC-byte och dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/)
- [Inspelningar och flyggranskning](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/)
- [Felsökning: ingen video i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/sv/uavcast-pro/camera/network-camera/

# Markstationer

> Lägg till mål för markstationer i UAVcast-Pro för att strömma MAVLink-telemetri (UDP 14550) och H.264-video (UDP 5600) till Mission Planner, QGroundControl eller flera datorer.

Ett mål talar om för UAVcast-Pro vart telemetri och video ska skickas. Varje mål är en IP-adress plus en telemetriport och en videoport. UAVcast-Pro skickar till alla aktiverade mål samtidigt över UDP, så att Mission Planner på en bärbar dator och QGroundControl på en surfplatta kan ta emot drönaren båda två. Öppna **Markstationer** i sidofältet.

![Sidan Markstationer med två målkort och knappen Lägg till mål](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Två målkort: ett inaktiverat, tomt mål och ett aktiverat mål med telemetri och video på.*

## Lägg till ett mål

1. Välj **Lägg till mål**. Ett nytt kort visas. (En ny installation har redan ett tomt kort.)
2. Ange ett **Namn**, till exempel `Pilot laptop`.
3. Ange markstationens IPv4-adress i **Mål-IP eller värd** och tryck Enter. En grön bock betyder att den är sparad.
4. Kontrollera **Telemetriport** (standard `14550`) och **Videoport** (standard `5600`). Använd de portar som din markstation lyssnar på.
5. Slå på **Aktivera telemetri** och, om du vill ha video, **Aktivera video**.

Varje fält sparas när du trycker Enter eller lämnar det. Det finns ingen spara-knapp. Telemetrirouten använder ändringen inom några sekunder.

> **Använd en IPv4-adress, inte ett värdnamn**
>
> Trots etiketten **Mål-IP eller värd** accepterar UAVcast-Pro bara en IPv4-adress, till exempel `192.168.1.20` eller en VPN-adress som `10.147.17.5`. Värdnamn avvisas med *Enter a valid IPv4 address, for example 192.168.1.10.*

## Vilken IP-adress ska du använda

| Var markstationen är | Använd |
| --- | --- |
| Samma Wi-Fi- eller Ethernet-nätverk som drönaren | Markstationens LAN-adress, till exempel `192.168.1.20`. |
| Var som helst, över 4G/LTE | Markstationens **VPN**-adress (ditt eget ZeroTier- eller Tailscale-nätverk). Se [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/). |
| Flera datorer | Ett mål per dator. |

## Målinställningar

| Inställning | Standard | Värden | Anmärkning |
| --- | --- | --- | --- |
| **Aktivera slutpunkt** | På | På, av | Huvudbrytare. Av stoppar telemetri, video och ljud till det här målet men behåller dess inställningar. |
| **Namn** | tomt | upp till 49 tecken | Visas på kortet och på instrumentpanelen. |
| **Mål-IP eller värd** | tomt | IPv4-adress | Krävs innan du kan slå på telemetri eller video. |
| **Telemetriport** | `14550` | 1–65535 | UDP-port som markstationen lyssnar på för MAVLink. |
| **Videoport** | `5600` | 1–65535 | UDP-port för H.264 RTP-video (kamera 1). |
| **Videoport (kamera 2)** | tomt = Videoport + 1 | 1–65535 | Visas bara när [dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/) är på. |
| **Aktivera video** | Av | På, av | Skickar kameraströmmen till det här målet. |
| **Aktivera telemetri** | Av | På, av | Skickar MAVLink till det här målet och tar emot kommandon från det. |
| **Endast läsning** | Av | På, av | Kräver **Aktivera telemetri**. Markstationen tar emot telemetri men kan inte ändra något på farkosten: kommandon, armering, lägesbyten, parameterskrivningar, uppdragsskrivningar, RC-överstyrning och manuell styrning från den blockeras. Detta gäller från UAVcast-Pro 6.5.3. I tidigare versioner blockerar Endast läsning inte parameterskrivningar. |

Ljud, när du slår på **Skicka ljud till markstationer** på sidan Kamera, går till varje mål som tar emot video, på **Videoport + 2** (till exempel `5602`). Se [Ljud](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/).

Varje mål använder alltså tre portar på videosidan: **Videoport**, + 1 (kamera 2) och + 2 (ljud). Om två mål pekar på samma dator, ha deras videoportar tre steg isär, till exempel `5600` och `5603`. Se [Två markstationer på samma dator](https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Ställ in mottagarsidan

Välj det program du använder på marken. Varje sida har de exakta inställningarna, brandväggssteget och lösningar för de vanligaste felen.

| Markstation | Telemetri | Video | Sida |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer-källa på 5600 | [Mission Planner](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, ansluter av sig själv | UDP h.264 på 5600 | [QGroundControl](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android-surfplatta eller -telefon | QGroundControl, UDP 14550 | UDP h.264 på 5600 | [Android](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/android/) |
| GStreamer på Windows | – | `gst-launch-1.0` på 5600 | [GStreamer på Windows](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer på Linux | – | `gst-launch-1.0` på 5600 | [GStreamer på Linux](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer på macOS | – | `gst-launch-1.0` på 5600 | [GStreamer på macOS](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, eller att hämta RTSP från drönaren | – | SDP-fil, eller RTSP på 8554 | [VLC och RTSP](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Vad drönaren skickar

| Ström | Format | Port på markstationen |
| --- | --- | --- |
| Telemetri | MAVLink över UDP | **Telemetriport** (standard `14550`) |
| Kamera 1-video | H.264 i RTP, payloadtyp 96, över UDP | **Videoport** (standard `5600`) |
| Kamera 2-video (dubbel ström) | H.264 i RTP, payloadtyp 96, över UDP | **Videoport (kamera 2)** (standard Videoport + 1, `5601`) |
| Ljud (valfritt) | Opus i RTP, payloadtyp 97, 48 kHz, över UDP. Med [AAC](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac): payloadtyp 98 | Videoport + 2 (`5602`) |

Drönaren skickar varje ström till målet. Ingenting behöver ansluta till drönaren, men markstationens brandvägg måste släppa in UDP-paketen.

## Flera markstationer

Lägg till ett mål per dator. Om två markstationer kör på **samma** dator (till exempel QGroundControl och ett loggningsverktyg) ger du dem olika telemetriportar, till exempel `14550` och `14551`, och ställer in varje program på sin port.

Använd **Endast läsning** för observatörer, nyttolastoperatörer eller en andra skärm. De ser allt men kan inte styra farkosten.

## Godkänn en direktlänk från Fleet Manager

När drönaren är parkopplad med Fleet Manager kan en MavCraft-markstation nå den över drönarens direkta länk. En väntande förfrågan visas på den här sidan under **Direct link**: välj **Allow** och bekräfta den 6-siffriga koden för att godkänna den. Se [Anslut en markstation till Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/).

## Kontrollera att data flödar

- Raden **Markstation** på [instrumentpanelen](https://docs.uavmatrix.com/sv/uavcast-pro/dashboard/) visar *Skickar · 16 paket/s* eller *Skickar till 2 · … paket/s*.
- **Flygkontroller → Anslutning → Anslutningskontroll** listar varje mål med dess paketfrekvens.
- *1 konfigurerad · väntar på flygkontrollern* betyder att målet är i ordning men att ingen telemetri kommer från flygkontrollen ännu.

Användare med endast läsåtkomst ser den här sidan men kan inte ändra den.

## Felsökning

- [Ingen telemetri i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/)
- [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/

# Ingen video i QGroundControl eller Mission Planner

> Telemetrin fungerar men videon är svart i QGroundControl eller Mission Planner? Kontrollera kameran, Aktivera video, mål-IP, UDP 5600 och GCS.

Telemetrin kommer fram och drönaren syns på kartan, men videoytan är kvar svart, eller så visar QGroundControls videofönster **WAITING FOR VIDEO**. Gå igenom kontrollerna i ordning. De flesta fall löses med kontroll 2 eller 3.

![QGroundControls vy Fly ansluten till en ArduPilot-farkost: verktygsfält med Not Ready och Stabilize, ett uppdrag med fem vägpunkter på kartan med No GPS Lock for Vehicle, och videofönstret i nedre vänstra hörnet som visar WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Symptomet i QGroundControl: telemetrin kommer fram (Not Ready och Stabilize i verktygsfältet; No GPS Lock eftersom den här testuppställningen saknar GPS), men videofönstret i nedre vänstra hörnet säger WAITING FOR VIDEO.*

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Videon är svart i GCS och i UAVcast-Pros live-förhandsvisning | Kameran går inte på drönaren | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-1) |
| Live-förhandsvisningen fungerar, men markstationen är kvar svart | Aktivera video är av för den markstationen, eller så är IP-adressen fel | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-2) |
| Fungerade på Wi-Fi hemma, men svart över 4G | Målet använder en lokal IP-adress i stället för VPN-adressen | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-2) |
| Allt ser rätt ut, men fortfarande svart på Windows | Brandväggen blockerar inkommande UDP på port 5600 | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl visar video, men Mission Planner gör inte det | Ingen GStreamer-källa är inställd i Mission Planner | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-4) |

## Kontrollera att kameran strömmar på drönaren

Om drönaren inte producerar någon video hjälper inga inställningar i markstationen.

1. Öppna UAVcast-Pros webbgränssnitt och gå till **Kamera → Kamerainställningar**.
2. Kontrollera att **Aktivera kamera?** är **Ja** och att en kamera är vald under **Markera kamera**.
3. Kontrollera att kameran går: raden **Video** i översikten ska säga **Kör**. Om den står still trycker du på **Start** på sidan Kamera (knappen säger **Starta om** när kameran går).
4. Slå på **Aktivera live-förhandsvisning?** och titta på **Live-förhandsvisning**. Om du ser en bild fungerar kameran och du kan gå vidare till kontroll 2.
5. Om **Markera kamera** säger **Inga kameror tillgängliga** går du till [Kameran hittas inte](https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/).

![UAVcast-Pro-sidan Kamerainställningar med CAM 1 aktiverad och panelen Live-förhandsvisning som visar Ingen video tillgänglig](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kamerainställningar med CAM 1 aktiverad. Live-förhandsvisning visar Ingen video tillgänglig tills du bockar i Aktivera live-förhandsvisning?.*

> **Förhandsvisningen är inte strömmen till markstationen**
>
> Förhandsvisningen i webbläsaren går via den inbyggda mediaservern (WebRTC på port 8889). Markstationen får en separat H.264-ström över UDP. En fungerande förhandsvisning visar att kameran fungerar, men inte att UDP-strömmen når din bärbara dator.

Om **Åtgärdsloggar** på sidan Kamera säger att en kamera *does not support* en upplösning, väljer du ett annat värde under **Upplösning**. UAVcast-Pro går då tillbaka till största storlek som stöds och loggar vilken den använde.

## Kontrollera målet för markstationen

UAVcast-Pro skickar bara video till mål där video är påslagen. Telemetri och video har egna reglage, och **båda är av på ett nytt mål**.

1. Gå till **Markstationer** och hitta kortet för datorn som kör din markstation.
2. Kontrollera att **Aktivera slutpunkt** och **Aktivera video** båda är på.
3. Kontrollera **Mål-IP eller värd**. Det måste vara IPv4-adressen för markstationens dator sett från drönaren. Värdnamn godkänns inte.
4. Kontrollera att **Videoport** är `5600`, eller den port din markstation lyssnar på.
5. Fälten sparas när du lämnar dem eller trycker på Enter. En grön bock bekräftar att det sparats.

![Videoport 5600 och brytaren Aktivera video påslagen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Markstationer: ett mål med Aktivera video på och Videoport 5600.*

> **Flyger du över 4G? Använd VPN-adressen**
>
> Över mobilnätet når inte drönaren din bärbara dators lokala adress (som `192.168.1.20`). Använd den adress din bärbara dator har på VPN:et (Fleet Manager VPN, Tailscale eller ZeroTier). Kör `ipconfig` på Windows och leta efter Tailscale- eller ZeroTier-adaptern.

Använder du Fleet Manager? Mål skapas åt dig när du lägger till en strömbindning, och varje extra drönare på samma markstation får egna portar. Kontrollera videoporten som visas på bindningen, inte 5600. Se [Strömbindningar](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/).

## Tillåt UDP 5600 i brandväggen

Video kommer fram som inkommande UDP-trafik. På Windows blockeras den som standard, även när telemetrin går igenom, eftersom markstationen har fått ett undantag.

**Windows**

Öppna **PowerShell som administratör** och kör:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

ZeroTier- och Tailscale-adaptrarna klassas ofta som ett *Offentligt* nätverk. En regel som skapas så här gäller alla profiler.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Brandväggen på macOS tillåter inkommande UDP för appar du godkänt. Om du klickade på *Neka* när QGroundControl startade första gången, tillåter du den igen under **Systeminställningar → Nätverk → Brandvägg → Alternativ**.

## Ställ in video i din markstation

**QGroundControl**

1. Klicka på **Q**-ikonen och sedan **Application Settings**.
2. Öppna videoinställningarna (**Video**, eller **General → Video** i äldre versioner).
3. Ställ in **Source** till **UDP h.264 Video Stream** och kontrollera att UDP-adressen använder port `5600` (**UDP URL** `0.0.0.0:5600` i nyare versioner, **UDP Port** `5600` i äldre).
4. Gå tillbaka till Fly-vyn. Videorutan ska visa en bild inom några sekunder.

**Mission Planner**

Mission Planner visar video i HUD:en. Om den är kvar svart ställer du in källan manuellt:

1. Högerklicka på HUD:en och välj **Video → Set GStreamer Source**.
2. Klistra in den här pipelinen och bekräfta:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Testa strömmen utan markstation

Det här tar bort markstationens programvara ur bilden. Om ett fönster med video öppnas fungerar drönaren, nätverket och brandväggen, och problemet ligger i GCS-inställningarna.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: välj den fullständiga installationen**
>
> När du installerar GStreamer (MSVC 64-bit runtime) väljer du **Complete**. Installationen Typical utelämnar H.264-avkodaren, och kommandot misslyckas med `no element "avdec_h264"`.

Stäng testet innan du öppnar markstationen igen: bara ett program i taget kan lyssna på port 5600. Steg-för-steg-installation av mottagaren: [Mission Planner](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/qgroundcontrol/) och GStreamer på [Windows](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video nu, men hackig över 4G?**
>
> Se [Hackig eller fördröjd video](https://docs.uavmatrix.com/sv/troubleshooting/choppy-or-delayed-video/).

## Fortfarande ingen video?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **Kameraserver** valt i loggistan och skicka dem till **[support@uavmatrix.com](mailto:support@uavmatrix.com)** tillsammans med din UAVcast-Pro-version, kameramodellen och markstationen du använder.

Relaterat: [Kamerainställningar](https://docs.uavmatrix.com/sv/uavcast-pro/camera/) · [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/

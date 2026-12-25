# Snabbstart

> Anslut en MAVLink-flygkontroll till UAVcast-Pro och få telemetri och direktvideo i Mission Planner eller QGroundControl, först på ditt lokala nätverk och sedan över 4G/LTE.

Den här guiden tar en drönare med installerat UAVcast-Pro till direkt telemetri och video i Mission Planner eller QGroundControl. Du gör det först på ditt lokala nätverk, där det finns färre saker som kan gå fel, och växlar sedan till 4G/LTE. Den lokala delen tar cirka 10 minuter.

## Innan du börjar

- UAVcast-Pro är installerat och enheten har startats om. Se [Installation](https://docs.uavmatrix.com/sv/get-started/installation/).
- Din licensnyckel. Se [Licens och aktivering](https://docs.uavmatrix.com/sv/get-started/license-activation/).
- Flygkontrollen ansluten till följedatorn via USB eller en TELEM-port, och påslagen.
- En kamera ansluten (valfritt).
- En bärbar dator med Mission Planner eller QGroundControl på **samma nätverk** som drönaren. Anteckna den bärbara datorns IP-adress (`ipconfig` på Windows, `ip a` på Linux, **Systeminställningar → Nätverk** på macOS).

## 1. Aktivera licensen

> Du behöver en UAVcast-Pro-licens för att aktivera drönaren. Köp en i UAVmatrix-butiken.
>
> [Köp UAVcast-Pro](https://uavmatrix.com/sv/checkout) · [Se abonnemang och priser](https://uavmatrix.com/sv/products)

1. Öppna `http://<drone-ip>` i en webbläsare. Du hamnar på **Applikation**.
2. Klistra in nyckeln i **Ange licensnyckel** och välj **Validera**.

Sidofältet låses upp. Gå nu till **Användare**, välj **Lägg till användare** och skapa ett adminkonto, så att webbgränssnittet inte är öppet för alla på nätverket.

## 2. Anslut flygkontrollen

1. Gå till **Flygkontroller → Anslutning**.
2. Under **Länktyp** väljer du **USB** eller **UART / seriell** efter hur du har kopplat.
3. Låt **Port** och **Baudrate** stå på **Automatisk**.
4. Om statuspanelen visar **Länk stoppad** väljer du **Anslut**.
5. Vänta tills statusen ändras till **Ansluten**. **MAVLink-information** fylls i med farkostens typ, flygläge, GPS och batteri, och det översta fältet visar **FC ansluten**.

![Sidan Anslutning under Flygkontroller som visar Ansluten via USB, anslutningskontrollen med fyra godkända steg och MAVLink-inspektören](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flygkontroller → Anslutning med en fungerande USB-länk.*

Fastnar du på **Väntar på enhet**, **Identifierar baudhastighet** eller **Ingen heartbeat**? Välj **Identifiera automatiskt** och läs panelen **Anslutningskontroll**: den pekar ut det första som är fel. Mer finns i [Flygkontroll](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/).

## 3. Skicka telemetri och video till din bärbara dator

1. Gå till **Markstationer**. Det finns redan ett tomt kort för ett mål.
2. Ange ett **Namn**, till exempel `Laptop`.
3. I **Mål-IP eller värd** anger du den bärbara datorns IPv4-adress, till exempel `192.168.1.20`, och trycker på Enter. En grön bock betyder att den är sparad.
4. Låt **Telemetriport** vara `14550` och **Videoport** vara `5600`.
5. Slå på **Aktivera telemetri**.
6. Slå på **Aktivera video** om du har en kamera.

Fälten sparas när du lämnar dem. Det finns ingen knapp för att spara.

## 4. Starta kameran

Hoppa över detta om du inte har någon kamera.

1. Gå till **Kamera → Kamerainställningar**.
2. Ställ in **Aktivera kamera?** på **Ja**.
3. Klicka på platsen **KAM 1** och välj din kamera, till exempel *Raspberry Pi Camera - imx708 (CSI)* eller din USB-webbkamera.
4. Under **Kamerainställningar** väljer du en **Upplösning**. Börja med `1280x720` eller närmaste storlek som kameran erbjuder.
5. Låt **Markera FPS** stå på **Auto** och **Bitrate** på `0` (auto).
6. Under **Ströminställningar** bockar du i **Aktivera live-förhandsvisning?** och väljer **Start**. **Live-förhandsvisning** visar bilden.

## 5. Öppna din markstation

**QGroundControl**

QGroundControl lyssnar på UDP 14550 som standard, så drönaren dyker upp av sig själv inom några sekunder.

För video: klicka på ikonen **Q** → **Application Settings** → **Video** (i äldre versioner, avsnittet **Video** under **General**). Ställ in **Source** på **UDP h.264 Video Stream** och behåll standardporten `5600`. Videon visas i vyn Fly.

**Mission Planner**

Uppe till höger väljer du **UDP**, väljer **Connect** och godkänner porten `14550`.

![Mission Planner Flight Data-vy ansluten över UDP: anslutningsrutan uppe till höger visar UDP, länken UDP14550-1-QUADRO och knappen DISCONNECT; HUD:t visar DISARMED, Unhealthy AHRS och GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner ansluten över UDP 14550: anslutningsrutan (uppe till höger) visar länken och DISCONNECT. Bänkuppställning utan GPS, därför Unhealthy AHRS och GPS: No Fix på HUD:t.*

För video: högerklicka på HUD:t → **Video** → **Set GStreamer Source** och klistra in:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Fullständiga genomgångar med skärmbilder och åtgärder: [Mission Planner](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/android/) samt GStreamer på [Windows](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-macos/).

> **Windows brandvägg**
>
> Windows blockerar inkommande UDP om inte appen har begärt ett undantag. Om telemetri eller video inte kommer fram, tillåt Mission Planner eller QGroundControl genom brandväggen för **privata och offentliga** nätverk, eller öppna UDP 14550 och 5600.

Nu har du telemetri och video på ditt lokala nätverk. Raden **Markstation** på instrumentpanelen visar *Skickar · … packets/s*.

## 6. Flyga över 4G/LTE

Över ett mobilnät har drönaren ingen adress som din bärbara dator kan nå, så båda ansluter till samma VPN. Fleet Manager-VPN:et ingår i din licens.

1. Anslut modemet. Under **Modem** ställer du in **Modemtyp** på **HiLink** eller **Traditionellt (PPP)**. Lämna **Access Point Name** tomt: UAVcast-Pro hittar APN:en. Se [Mobilmodem](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/).
2. Logga in på [Fleet Manager](https://fleet-manager.uavmatrix.com/), öppna **Nätverk** och välj **Aktivera VPN-nätverk** om det inte redan är aktiverat.
3. Parkoppla drönaren: i UAVcast-Pro går du till **Hantering → Flotthantering → Anslut till Fleet Manager**, och anger sedan koden i Fleet Manager under **Flotta → Parkoppla enhet**. Låt **Aktivera VPN för den här drönaren** vara ibockad.
4. Lägg den bärbara datorn på VPN:et: installera Tailscale och kör **Anslutningskommando för GCS** från sidan **Nätverk** i Fleet Manager, markera sedan den bärbara datorn som **Markstation (GCS)**.
5. Under **Nätverk → Strömbindningar** lägger du till en bindning från drönaren till den bärbara datorn. Fleet Manager skickar målet till drönaren, och kolumnen **Portar** visar vilka portar du ska lyssna på.
6. Under **Nätverk** väljer du **Modemprioritet (utomhusläge)** så att trafiken går över modemet när Wi-Fi tappas.

Fullständig genomgång: [Flyg bortom synhåll över 4G](https://docs.uavmatrix.com/sv/guides/bvlos-4g/). Kör du redan ditt eget Tailscale- eller ZeroTier-nätverk? Anslut drönaren och den bärbara datorn till det i stället och använd den bärbara datorns VPN-IP som mål. Se [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/).

> **Ställ in en GCS-failsafe innan du flyger över LTE**
>
> Mobila länkar kan brytas. Se till att flygkontrollen har en GCS-failsafe konfigurerad (`FS_GCS_ENABLE` på ArduPilot, `NAV_DLL_ACT` på PX4). Det översta fältet visar **GCS-failsafe aktiverad** eller **GCS-failsafe inaktiverad**.

## Nästa steg

- [Två kameror, RC-växling och dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/)
- [Spela in varje flygning på drönaren](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/)
- [RTK-korrigeringar över 4G med NTRIP](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/ntrip-rtk/)
- [Parkoppla drönaren med Fleet Manager](https://docs.uavmatrix.com/sv/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/sv/get-started/quick-start/

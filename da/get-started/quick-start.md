# Hurtig start

> Tilslut en MAVLink-flycontroller til UAVcast-Pro, og få telemetri og live-video i Mission Planner eller QGroundControl, først på dit lokale netværk og derefter over 4G/LTE.

Denne guide tager en drone med installeret UAVcast-Pro til live-telemetri og video i Mission Planner eller QGroundControl. Du gør det først på dit lokale netværk, hvor der er færre ting, der kan gå galt, og skifter derefter til 4G/LTE. Den lokale del tager ca. 10 minutter.

## Før du begynder

- UAVcast-Pro er installeret, og enheden er genstartet. Se [Installation](https://docs.uavmatrix.com/da/get-started/installation/).
- Din licensnøgle. Se [Licens og aktivering](https://docs.uavmatrix.com/da/get-started/license-activation/).
- Flycontrolleren er tilsluttet companion-computeren via USB eller en TELEM-port og har strøm.
- Et kamera er tilsluttet (valgfrit).
- En bærbar computer med Mission Planner eller QGroundControl på **samme netværk** som dronen. Notér den bærbares IP-adresse (`ipconfig` på Windows, `ip a` på Linux, **Systemindstillinger → Netværk** på macOS).

## 1. Aktivér licensen

> Du skal bruge en UAVcast-Pro-licens for at aktivere dronen. Køb en i UAVmatrix-butikken.
>
> [Køb UAVcast-Pro](https://uavmatrix.com/da/checkout) · [Se planer og priser](https://uavmatrix.com/da/products)

1. Åbn `http://<drone-ip>` i en browser. Du lander på **Applikation**.
2. Indsæt din nøgle i **Indtast licensnøgle**, og vælg **Validér**.

Sidepanelet låses op. Gå nu til **Brugere**, vælg **Tilføj bruger**, og opret en administratorkonto, så webgrænsefladen ikke står åben for alle på netværket.

## 2. Tilslut flycontrolleren

1. Gå til **Flycontroller → Forbindelse**.
2. Under **Linktype** vælger du **USB** eller **UART / Serial**, alt efter din kabling.
3. Lad **Port** og **Baudrate** stå på **Automatisk**.
4. Hvis statuspanelet siger **Forbindelse stoppet**, vælger du **Forbind**.
5. Vent, til tilstanden skifter til **Forbundet**. **MAVLink-oplysninger** udfyldes med køretøjstype, flyvetilstand, GPS og batteri, og topbjælken viser **FC forbundet**.

![Siden Flycontroller → Forbindelse med en fungerende USB-forbindelse: Forbundet over USB, forbindelsestjekket med fire bestået trin og MAVLink-inspektøren](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flycontroller → Forbindelse med en fungerende USB-forbindelse.*

Sidder du fast på **Venter på enhed**, **Finder baudrate** eller **Intet heartbeat**? Vælg **Find automatisk**, og læs panelet **Forbindelsestjek**: det nævner den første ting, der er galt. Mere i [Flycontroller](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/).

## 3. Send telemetri og video til din bærbare

1. Gå til **Jordstationer**. Der findes allerede et tomt destinationskort.
2. Indtast et **Navn**, for eksempel `Laptop`.
3. Indtast den bærbares IPv4-adresse, for eksempel `192.168.1.20`, under **Destinations-IP eller vært**, og tryk på Enter. Et grønt flueben betyder, at den er gemt.
4. Lad **Telemetriport** stå på `14550` og **Videoport** på `5600`.
5. Slå **Aktivér telemetri** til.
6. Slå **Aktivér video** til, hvis du har et kamera.

Felterne gemmes, når du forlader dem. Der er ingen gem-knap.

## 4. Start kameraet

Spring dette over, hvis du ikke har et kamera.

1. Gå til **Kamera → Kameraindstillinger**.
2. Sæt **Aktivér kamera?** til **Ja**.
3. Klik på pladsen **CAM 1**, og vælg dit kamera, for eksempel *Raspberry Pi Camera - imx708 (CSI)* eller dit USB-webkamera.
4. Under **Kameraindstillinger** vælger du en **Opløsning**. Start med `1280x720` eller den nærmeste størrelse, dit kamera understøtter.
5. Lad **Vælg FPS** stå på **Auto**, og **Bitrate** på `0` (auto).
6. Under **Streamindstillinger** markerer du **Aktivér live-forhåndsvisning?** og vælger **Start**. **Live-forhåndsvisning** viser billedet.

## 5. Åbn din jordstation

**QGroundControl**

QGroundControl lytter på UDP 14550 som standard, så dronen dukker op af sig selv inden for få sekunder.

Til video: klik på **Q**-ikonet → **Application Settings** → **Video** (i ældre versioner under afsnittet **Video** i **General**). Sæt **Source** til **UDP h.264 Video Stream**, og behold standard-UDP-porten `5600`. Videoen vises i Fly-visningen.

**Mission Planner**

I det øverste højre hjørne vælger du **UDP**, klikker på **Connect** og accepterer porten `14550`.

![Mission Planner-visningen Flight Data forbundet over UDP: forbindelsesboksen øverst til højre viser UDP, linket UDP14550-1-QUADRO og knappen DISCONNECT. HUD'et viser DISARMED, Unhealthy AHRS og GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner forbundet over UDP 14550: forbindelsesboksen (øverst til højre) viser linket og DISCONNECT. Opsætning på bænk uden GPS, derfor Unhealthy AHRS og GPS: No Fix på HUD'et.*

Til video: højreklik på HUD'et → **Video** → **Set GStreamer Source**, og indsæt:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Fulde gennemgange med skærmbilleder og rettelser: [Mission Planner](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/android/), og GStreamer på [Windows](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-linux/) eller [macOS](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-macos/).

> **Windows-firewall**
>
> Windows blokerer indgående UDP, medmindre programmet har bedt om en undtagelse. Hvis telemetri eller video ikke kommer frem, så tillad Mission Planner eller QGroundControl gennem firewallen for **private og offentlige** netværk, eller åbn UDP 14550 og 5600.

Du har nu telemetri og video på dit lokale netværk. Rækken **Jordstation** på dashboardet viser *Sender · … pakker/s*.

## 6. Flyv over 4G/LTE

Over et mobilnet har dronen ingen adresse, som din bærbare kan nå, så begge tilslutter sig den samme VPN. Fleet Manager-VPN'en er inkluderet i din licens.

1. Sæt modemmet i. Under **Modem** sætter du **Modemtype** til **HiLink** eller **Traditionel (PPP)**. Lad **Access Point Name** stå tomt: UAVcast-Pro finder APN'en. Se [Mobilmodem](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/cellular-modem/).
2. Log ind på [Fleet Manager](https://fleet-manager.uavmatrix.com/), åbn **Netværk**, og vælg **Aktivér VPN-netværk**, hvis det ikke allerede er slået til.
3. Par dronen: I UAVcast-Pro går du til **Administration → Flådestyring → Forbind til Fleet Manager**, og så indtaster du koden i Fleet Manager under **Flåde → Par enhed**. Lad **Aktivér VPN for denne UAV** være markeret.
4. Læg den bærbare på VPN'en: Installér Tailscale, kør **GCS-forbindelseskommando** fra siden **Netværk** i Fleet Manager, og markér derefter den bærbare som **Jordstation (GCS)**.
5. Under **Netværk → Stream-bindinger** tilføjer du en binding fra dronen til den bærbare. Fleet Manager sender destinationen til dronen, og kolonnen **Porte** viser, hvilke porte du skal lytte på.
6. Under **Netværk** vælger du **Modemprioritet (udendørstilstand)**, så trafikken går over modemmet, når Wi-Fi forsvinder.

Fuld gennemgang: [Flyvning uden for synsrækkevidde over 4G](https://docs.uavmatrix.com/da/guides/bvlos-4g/). Har du allerede dit eget Tailscale- eller ZeroTier-netværk? Så tilslut dronen og den bærbare til det i stedet, og brug den bærbares VPN-IP som destination. Se [VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/).

> **Konfigurér en GCS-failsafe, før du flyver over LTE**
>
> Mobillinks falder ud. Sørg for, at flycontrolleren har en GCS-failsafe konfigureret (`FS_GCS_ENABLE` på ArduPilot, `NAV_DLL_ACT` på PX4). Topbjælken viser **GCS-failsafe er aktiveret** eller **GCS-failsafe er deaktiveret**.

## Næste trin

- [To kameraer, RC-skift og dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/)
- [Optag hver flyvning på dronen](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/)
- [RTK-korrektioner over 4G med NTRIP](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/ntrip-rtk/)
- [Par dronen med Fleet Manager](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/da/get-started/quick-start/

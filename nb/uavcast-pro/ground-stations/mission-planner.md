# Mission Planner

> Koble Mission Planner til en UAVcast-Pro-drone: MAVLink over UDP 14550, live H.264-video i HUD med nøyaktig GStreamer-kilde, Windows-brannmur, andre kamera og vanlige feil.

Mission Planner tar imot UAVcast-Pro-telemetri over UDP-port 14550 og viser live video i HUD-et gjennom en GStreamer-kilde på port 5600. Telemetri krever ett klikk; video krever at en pipeline limes inn én gang, og Mission Planner husker den.

## Før du begynner

- På dronen et mål under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) med IP-adressen til denne PC-en (VPN-adressen over 4G), **Aktiver telemetri** på, og **Aktiver video** på for video.
- Kameraet strømmer under **Kamera → Kamerainnstillinger**.
- En oppdatert Mission Planner på Windows. Finn IP-en til denne PC-en med `ipconfig` i Command Prompt.

## Koble til telemetri

1. Øverst til høyre i Mission Planner velger du **UDP** i nedtrekkslisten for tilkobling. Baudraten ignoreres.
2. Velg **Connect**.
3. Når den spør om lytteporten, behold `14550` (eller **Telemetriport** du satte på dronen) og velg **OK**.
4. Mission Planner laster ned parameterne, og dronen vises på kartet.

![Mission Planner-visningen Flight Data koblet til over UDP: boksen øverst til høyre viser UDP, forbindelsen UDP14550-1-QUADRO og knappen DISCONNECT; HUD-et viser DISARMED, Unhealthy AHRS og GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Tilkoblet. Boksen øverst til høyre viser UDP og forbindelsen UDP14550-1-QUADRO, og knappen står nå på DISCONNECT. Dette er et benkoppsett uten GPS, så HUD-et viser DISARMED, Unhealthy AHRS og GPS: No Fix.*

## Vis videoen i HUD

1. Høyreklikk HUD-et (den kunstige horisonten) og velg **Video → Set GStreamer Source**.

2. Lim inn denne pipelinen og velg **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Videoen erstatter HUD-bakgrunnen i løpet av noen få sekunder. Flydataene ligger fortsatt oppå den.

*Illustrasjon av Mission Planner: høyreklikkmeny på HUD-et med Video uthevet, og undermenyen Set GStreamer Source.*

*Illustrasjon Mission Planner, forenklet. (1) Høyreklikk HUD-et, (2) Video, (3) Set GStreamer Source, og lim deretter inn pipelinen.*

Mission Planner bruker sin egen kopi av GStreamer for HUD-et, så du trenger ikke den separate installasjonen fra [GStreamer på Windows](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/) til dette. Hvis Mission Planner tilbyr å laste ned GStreamer, la den gjøre det.

Behold slutten av pipelinen nøyaktig som vist: Mission Planner trenger `video/x-raw,format=BGRA ! appsink name=outsink` for å tegne bildet. Endre bare porten.

### Lavere forsinkelse

`rtpjitterbuffer` jevner ut pakker som kommer for sent, på bekostning av rundt 200 ms forsinkelse. På en god forbindelse kan du kutte den ned:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

På en svak 4G-forbindelse beholder du standard jitterbuffer; bildet brytes mindre opp.

## Tillat Mission Planner i Windows-brannmuren

Windows spør første gang Mission Planner lytter på nettverket. Tillat det på **Private**- og **Public**-nettverk. En ZeroTier- eller Tailscale-adapter klassifiseres ofte som **Public**, så hvis du bare krysser av for Private, blokkeres VPN-et.

Hvis du avviste spørsmålet, åpner du portene i en PowerShell som administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Andre kamera (dobbel strøm)

Med [dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/) på går kamera 2 til **Videoport (Kamera 2)**, som som standard er `5601`. HUD-et i Mission Planner viser én kilde. Enten bytter du HUD-kilden til port 5601 når du trenger kamera 2, eller så ser du kamera 2 i et eget GStreamer-vindu: se [GStreamer på Windows](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/).

Lyd (Videoport + 2) ignoreres av Mission Planner. Spill den av med GStreamer.

## Vanlige problemer

| Symptom | Årsak og løsning |
| --- | --- |
| Kobler til på Wi-Fi, men ingenting over 4G | Målet bruker LAN-IP-en. Bruk denne PC-ens VPN-IP. |
| *No heartbeat packets received* | Dronen sender ikke til denne PC-en: feil IP, **Aktiver telemetri** er av, eller brannmuren blokkerer UDP 14550. |
| Telemetri fungerer, men HUD-et er svart | **Aktiver video** er av for dette målet, kameraet kjører ikke, eller UDP 5600 er blokkert. Test med [GStreamer på Windows](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video fryser eller blir grått | Pakketap. Senk bitraten på dronen og sett **Gjenopprettingshastighet for strømmen** til 15–30 bilder. |
| Video stopper når et annet program åpnes | Bare ett program kan lytte på en UDP-port. Lukk GStreamer-vinduet eller QGroundControl som også bruker 5600. |

Flere sjekker: [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/) og [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/

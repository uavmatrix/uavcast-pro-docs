# Mission Planner

> Forbind Mission Planner til en UAVcast-Pro-drone: MAVLink over UDP 14550, live H.264-video i HUD’et med den præcise GStreamer-kilde, Windows-firewall, et andet kamera og almindelige fejl.

Mission Planner modtager UAVcast-Pro-telemetri på UDP-port 14550 og viser live-video i sit HUD via en GStreamer-kilde på port 5600. Telemetri kræver ét klik; video kræver, at en pipeline indsættes én gang, hvorefter Mission Planner husker den.

## Før du går i gang

- På dronen en destination på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) med denne pc’s IP-adresse (VPN-adressen over 4G), **Aktivér telemetri** slået til, og **Aktivér video** slået til for video.
- Kameraet streamer under **Kamera → Kameraindstillinger**.
- En aktuel version af Mission Planner på Windows. Find pc’ens IP med `ipconfig` i en Command Prompt.

## Forbind telemetri

1. Vælg **UDP** i rullemenuen for forbindelse øverst til højre i Mission Planner. Baudraten ignoreres.
2. Vælg **Connect**.
3. Når den spørger om lytteporten, lader du `14550` stå (eller den **Telemetriport**, du har sat på dronen), og vælger **OK**.
4. Mission Planner henter parametrene, og dronen vises på kortet.

![Mission Planner, visningen Flight Data, forbundet via UDP: boksen øverst til højre viser UDP og linket UDP14550-1-QUADRO samt knappen DISCONNECT; HUD’et viser DISARMED, Unhealthy AHRS og GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Forbundet. Boksen øverst til højre viser UDP og linket UDP14550-1-QUADRO, og knappen hedder nu DISCONNECT. Dette er en testopstilling uden GPS, så HUD’et viser DISARMED, Unhealthy AHRS og GPS: No Fix.*

## Vis video i HUD’et

1. Højreklik på HUD’et (den kunstige horisont), og vælg **Video → Set GStreamer Source**.

2. Indsæt denne pipeline, og vælg **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Videoen erstatter HUD’ets baggrund inden for få sekunder. Flydataene ligger stadig ovenpå den.

*Illustration af Mission Planner: højreklikmenu på HUD’et med Video fremhævet og undermenupunktet Set GStreamer Source.*

*Illustration Mission Planner, forenklet. (1) Højreklik på HUD’et, (2) Video, (3) Set GStreamer Source, og indsæt derefter pipelinen.*

Mission Planner bruger sin egen kopi af GStreamer til HUD’et, så du behøver ikke den separate installation fra [GStreamer på Windows](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/) til dette. Hvis Mission Planner tilbyder at hente GStreamer, skal du lade den gøre det.

Behold slutningen af pipelinen præcis som vist: Mission Planner skal bruge `video/x-raw,format=BGRA ! appsink name=outsink` for at tegne billedet. Ændr kun porten.

### Lavere latens

`rtpjitterbuffer` udjævner pakker, der kommer for sent, på bekostning af cirka 200 ms forsinkelse. På en god forbindelse kan du skære det ned:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

På en svag 4G-forbindelse skal du beholde standard-jitterbufferen; billedet bryder mindre op.

## Tillad Mission Planner i Windows-firewallen

Windows spørger første gang, Mission Planner lytter på netværket. Tillad det på **Private** og **Public** netværk. En ZeroTier- eller Tailscale-adapter bliver ofte klassificeret som **Public**, så hvis du kun markerer Private, blokerer du VPN’et.

Har du afvist spørgsmålet, så åbn portene i en PowerShell som administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Andet kamera (dobbelt stream)

Med [dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/) slået til sendes kamera 2 til **Videoport (kamera 2)**, som som standard er `5601`. Mission Planners HUD viser kun én kilde. Enten skifter du HUD-kilden til port 5601, når du har brug for kamera 2, eller også ser du kamera 2 i et separat GStreamer-vindue: se [GStreamer på Windows](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/).

Lyd (Videoport + 2) ignoreres af Mission Planner. Afspil den med GStreamer.

## Almindelige problemer

| Symptom | Årsag og løsning |
| --- | --- |
| Forbinder på Wi-Fi, intet over 4G | Destinationen bruger LAN-IP’en. Brug pc’ens VPN-IP. |
| *No heartbeat packets received* | Dronen sender ikke til denne pc: forkert IP, **Aktivér telemetri** er fra, eller firewallen blokerer UDP 14550. |
| Telemetri virker, HUD’et forbliver sort | **Aktivér video** er fra for denne destination, kameraet kører ikke, eller UDP 5600 er blokeret. Test med [GStreamer på Windows](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video fryser eller bliver grå og udtværet | Pakketab. Sænk bitraten på dronen, og sæt **Stream-genopretningshastighed** til 15–30 billeder. |
| Video stopper, når et andet program åbnes | Kun ét program kan lytte på en UDP-port ad gangen. Luk GStreamer-vinduet eller QGroundControl, der også bruger 5600. |

Flere tjek: [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/) og [Ingen telemetri i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/

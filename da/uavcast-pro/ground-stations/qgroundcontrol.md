# QGroundControl

> Få UAVcast-Pro-telemetri og live H.264-video ind i QGroundControl på Windows, macOS eller Linux: automatisk UDP 14550-forbindelse, videokilde UDP h.264 på port 5600, lav latenstilstand og rettelser.

QGroundControl lytter efter MAVLink på UDP-port 14550 som standard, så en UAVcast-Pro-drone vises, så snart telemetrien kommer frem. Til video skal du sætte videokilden til **UDP h.264 Video Stream** på port 5600 én gang. QGroundControl har GStreamer indbygget, så der er intet andet at installere. Det virker ens på Windows, macOS og Linux; til tablets se [Android](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/android/).

## Før du går i gang

- På dronen en destination på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) med denne computers IP-adresse (VPN-adressen over 4G), **Aktivér telemetri** slået til, og **Aktivér video** slået til for video.
- Kameraet streamer under **Kamera → Kameraindstillinger**.
- QGroundControl fra [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetri

Start QGroundControl. Inden for få sekunder efter det første datapaket vises køretøjet, og værktøjslinjen viser dets flyvetilstand og batteri.

![QGroundControl, visningen Fly, forbundet til et ArduPilot-køretøj: værktøjslinje med Not Ready og Stabilize, en mission med fem waypoints på kortet med No GPS Lock for Vehicle, og videovinduet nederst til venstre med WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetri virker: værktøjslinjen viser køretøjets tilstand og flyvetilstand (Not Ready, Stabilize). Dette er en testopstilling uden GPS, derfor No GPS Lock for Vehicle. Videovinduet (nederst til venstre) siger WAITING FOR VIDEO, indtil video er sat op nedenfor.*

Intet dukker op? Tjek, at automatisk UDP-forbindelse er slået til: **Q**-ikonet → **Application Settings**, derefter **AutoConnect to the following devices** → **UDP** markeret (standard). Afhængigt af din QGroundControl-version ligger AutoConnect-listen på siden **Comm Links** eller på siden **General**. Har du sat en **Telemetriport** på dronen, der ikke er 14550, skal du i stedet tilføje et link: **Application Settings** → **Comm Links** → **Add**, skriv **UDP**, den port du valgte, og derefter **Connect**.

## Video

1. Klik på **Q**-ikonet (øverst til venstre) → **Application Settings**.
2. Åbn siden **Video**. I ældre versioner er video en sektion **Video** på siden **General**.
3. Sæt **Source** til **UDP h.264 Video Stream**.
4. Tjek UDP-adressen. Standarden `0.0.0.0:5600` lytter på port 5600, hvilket matcher dronens standard **Videoport**. Har du ændret **Videoport** på dronen, skal du bruge den port her. Nyere versioner kalder feltet **UDP URL**; ældre viser et **UDP Port**-nummer.
5. Gå tilbage til visningen **Fly**. Videoen vises i det lille vindue i hjørnet. Klik på det for at skifte mellem video og kort.

*Illustration af QGroundControl-programindstillinger: siden Video med Source sat til UDP h.264 Video Stream, UDP-adressen 0.0.0.0:5600 og Low Latency Mode.*

*Illustration QGroundControl, forenklet. (1) Q-ikonet → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL med port 5600.*

### Lav latenstilstand

I de samme videoindstillinger slår du **Low Latency Mode** til. QGroundControl dropper så sene billeder i stedet for at bufre dem, hvilket mærkbart mindsker forsinkelsen på en god forbindelse. På en svag 4G-forbindelse kan det få billedet til at hakke; slå det fra igen, hvis det sker.

## Firewall

- **Windows**: tillad QGroundControl på **Private** og **Public** netværk, når Windows spørger. VPN-adaptere (ZeroTier, Tailscale) bliver ofte klassificeret som Public. Vil du åbne portene selv, se [Mission Planner: Windows-firewallen](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); de samme regler gælder.
- **macOS**: tillad indgående forbindelser til QGroundControl, når macOS spørger.
- **Linux**: er `ufw` aktiv, kør `sudo ufw allow 14550/udp` og `sudo ufw allow 5600:5602/udp`.

## Andet kamera og lyd

QGroundControl afspiller én videostream. Med [dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/) slået til sendes kamera 2 til port 5601: Skift UDP-porten til `5601` for at se det, eller åbn kamera 2 i et GStreamer-vindue ([Windows](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-macos/)) ved siden af QGroundControl.

QGroundControl ignorerer lyd. Afspil den med GStreamer på Videoport + 2 (`5602`).

## Almindelige problemer

| Symptom | Årsag og løsning |
| --- | --- |
| *Waiting For Vehicle Connection* | Der kommer ingen telemetri til denne computer. Tjek destinations-IP’en (VPN-IP over 4G), **Aktivér telemetri** og firewallen. |
| Telemetri virker, videovinduet siger ingen video | **Aktivér video** er fra, kameraet kører ikke, kilden er ikke **UDP h.264 Video Stream**, eller UDP 5600 er blokeret. |
| Video vises, og fryser så over 4G | Pakketab. Sænk bitraten på dronen, sæt **Stream-genopretningshastighed** til 15–30 billeder, og slå **Low Latency Mode** fra. |
| Køretøjet vises to gange | To destinationer peger på denne computer, eller et ekstra link dublerer den automatiske forbindelse. Fjern én. |
| Video stopper, når du starter en GStreamer-test | Kun ét program kan lytte på en UDP-port ad gangen. Luk et af dem. |

Flere tjek: [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/qgroundcontrol/

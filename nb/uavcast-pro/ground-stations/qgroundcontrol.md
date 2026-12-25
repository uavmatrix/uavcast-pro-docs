# QGroundControl

> Få UAVcast-Pro-telemetri og live H.264-video inn i QGroundControl på Windows, macOS eller Linux: automatisk UDP 14550-tilkobling, videokilde UDP h.264 på port 5600, lav forsinkelse og løsninger.

QGroundControl lytter etter MAVLink på UDP-port 14550 som standard, så en UAVcast-Pro-drone vises så snart telemetrien kommer frem. For video setter du videokilden til **UDP h.264 Video Stream** på port 5600 én gang. QGroundControl har GStreamer innebygd, så det er ingenting annet å installere. Dette fungerer likt på Windows, macOS og Linux; for nettbrett, se [Android](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/android/).

## Før du begynner

- På dronen et mål under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) med IP-adressen til denne datamaskinen (VPN-adressen over 4G), **Aktiver telemetri** på, og **Aktiver video** på for video.
- Kameraet strømmer under **Kamera → Kamerainnstillinger**.
- QGroundControl fra [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetri

Start QGroundControl. Noen få sekunder etter den første pakken vises fartøyet, og verktøylinjen viser flymodus og batteri.

![QGroundControl Fly-visningen koblet til et ArduPilot-fartøy: verktøylinje med Not Ready og Stabilize, et oppdrag med fem waypoints på kartet med No GPS Lock for Vehicle, og videovinduet nederst til venstre som viser WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetri fungerer: verktøylinjen viser fartøyets tilstand og flymodus (Not Ready, Stabilize). Dette er et benkoppsett uten GPS, derav No GPS Lock for Vehicle. Videovinduet (nederst til venstre) sier WAITING FOR VIDEO til video er satt opp nedenfor.*

Ser du ingenting? Sjekk at automatisk UDP-tilkobling er på: **Q**-ikonet → **Application Settings**, deretter **AutoConnect to the following devices** → **UDP** avkrysset (standard). Avhengig av QGroundControl-versjonen ligger AutoConnect-listen på siden **Comm Links** eller siden **General**. Hvis du satte en **Telemetriport** på dronen som ikke er 14550, legger du til en forbindelse i stedet: **Application Settings** → **Comm Links** → **Add**, skriv **UDP**, porten du valgte, og velg **Connect**.

## Video

1. Klikk på **Q**-ikonet (øverst til venstre) → **Application Settings**.
2. Åpne siden **Video**. I eldre versjoner er video en seksjon **Video** på siden **General**.
3. Sett **Source** til **UDP h.264 Video Stream**.
4. Kontroller UDP-adressen. Standarden `0.0.0.0:5600` lytter på port 5600, som samsvarer med dronens standard **Videoport**. Hvis du endret **Videoport** på dronen, bruk den porten her. Nyere versjoner kaller feltet **UDP URL**; eldre viser et **UDP Port**-nummer.
5. Gå tilbake til **Fly**-visningen. Videoen vises i det lille vinduet i hjørnet. Klikk på det for å bytte mellom video og kart.

*Illustrasjon av QGroundControl-programinnstillinger: videosiden med Source satt til UDP h.264 Video Stream, UDP-adressen 0.0.0.0:5600 og Low Latency Mode.*

*Illustrasjon QGroundControl, forenklet. (1) Q-ikonet → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL med port 5600.*

### Lav forsinkelse

I de samme videoinnstillingene slår du på **Low Latency Mode**. QGroundControl dropper da sene bilder i stedet for å buffere dem, noe som kutter forsinkelsen tydelig på en god forbindelse. På en svak 4G-forbindelse kan bildet hakke; slå det av igjen hvis det gjør det.

## Brannmur

- **Windows**: tillat QGroundControl på **Private**- og **Public**-nettverk når Windows spør. VPN-adaptere (ZeroTier, Tailscale) klassifiseres ofte som Public. For å åpne portene manuelt, se [Mission Planner: Windows-brannmur](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); de samme reglene gjelder.
- **macOS**: tillat innkommende forbindelser for QGroundControl når macOS spør.
- **Linux**: hvis `ufw` er aktiv, kjør `sudo ufw allow 14550/udp` og `sudo ufw allow 5600:5602/udp`.

## Andre kamera og lyd

QGroundControl spiller av én videostrøm. Med [dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/) på går kamera 2 til port 5601: endre UDP-porten til `5601` for å se den, eller åpne kamera 2 i et GStreamer-vindu ([Windows](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-macos/)) ved siden av QGroundControl.

QGroundControl ignorerer lyd. Spill den av med GStreamer på Videoport + 2 (`5602`).

## Vanlige problemer

| Symptom | Årsak og løsning |
| --- | --- |
| *Waiting For Vehicle Connection* | Ingen telemetri når denne datamaskinen. Sjekk mål-IP-en (VPN-IP over 4G), **Aktiver telemetri** og brannmuren. |
| Telemetri fungerer, men videovinduet sier ingen video | **Aktiver video** er av, kameraet kjører ikke, **Source** er ikke **UDP h.264 Video Stream**, eller UDP 5600 er blokkert. |
| Video vises, og fryser deretter over 4G | Pakketap. Senk bitraten på dronen, sett **Gjenopprettingshastighet for strømmen** til 15–30 bilder, og slå **Low Latency Mode** av. |
| Fartøyet vises to ganger | To mål peker til denne datamaskinen, eller en andre forbindelse dobler den automatiske tilkoblingen. Fjern én. |
| Video stopper når du starter en GStreamer-test | Bare ett program kan lytte på en UDP-port. Lukk ett av dem. |

Flere sjekker: [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/qgroundcontrol/

# Bakkestasjoner

> Legg til mål for bakkestasjoner i UAVcast-Pro for å sende MAVLink-telemetri (UDP 14550) og H.264-video (UDP 5600) til Mission Planner, QGroundControl eller flere PC-er.

Et mål forteller UAVcast-Pro hvor telemetri og video skal sendes. Hvert mål er en IP-adresse pluss en telemetriport og en videoport. UAVcast-Pro sender til alle aktiverte mål samtidig over UDP, så Mission Planner på én bærbar PC og QGroundControl på et nettbrett kan begge motta dronen. Åpne **Bakkestasjoner** i sidepanelet.

![Bakkestasjonssiden med to målkort og knappen Legg til mål](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*To målkort: et deaktivert, tomt kort og et aktivert mål med telemetri og video på.*

## Legg til et mål

1. Velg **Legg til mål**. Et nytt kort vises. (En ny installasjon har allerede ett tomt kort.)
2. Skriv inn et **Navn**, for eksempel `Pilot laptop`.
3. Skriv inn bakkestasjonens IPv4-adresse i **Mål-IP eller vert** og trykk Enter. En grønn hake betyr at den er lagret.
4. Kontroller **Telemetriport** (standard `14550`) og **Videoport** (standard `5600`). Bruk portene bakkestasjonen din lytter på.
5. Slå på **Aktiver telemetri** og, hvis du vil ha video, **Aktiver video**.

Hvert felt lagres når du trykker Enter eller forlater det. Det finnes ingen lagreknapp. Telemetriruting plukker opp endringen i løpet av noen få sekunder.

> **Bruk en IPv4-adresse, ikke et vertsnavn**
>
> Til tross for etiketten **Mål-IP eller vert** godtar UAVcast-Pro bare en IPv4-adresse, for eksempel `192.168.1.20` eller en VPN-adresse som `10.147.17.5`. Vertsnavn avvises med *Enter a valid IPv4 address, for example 192.168.1.10.*

## Hvilken IP-adresse du skal bruke

| Der bakkestasjonen er | Bruk |
| --- | --- |
| Samme Wi-Fi- eller Ethernet-nettverk som dronen | Bakkestasjonens LAN-adresse, for eksempel `192.168.1.20`. |
| Hvor som helst, over 4G/LTE | Bakkestasjonens **VPN**-adresse (ditt eget ZeroTier- eller Tailscale-nettverk). Se [VPN](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/). |
| Flere datamaskiner | Ett mål per datamaskin. |

## Innstillinger for mål

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Aktiver endepunkt** | På | På, av | Hovedbryter. Av stopper telemetri, video og lyd til dette målet, men beholder innstillingene. |
| **Navn** | tom | opptil 49 tegn | Vises på kortet og på dashbordet. |
| **Mål-IP eller vert** | tom | IPv4-adresse | Må fylles ut før du kan slå på telemetri eller video. |
| **Telemetriport** | `14550` | 1–65535 | UDP-porten bakkestasjonen lytter på for MAVLink. |
| **Videoport** | `5600` | 1–65535 | UDP-port for H.264 RTP-video (kamera 1). |
| **Videoport (Kamera 2)** | tom = Videoport + 1 | 1–65535 | Vises bare når [dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/) er på. |
| **Aktiver video** | Av | På, av | Sender kamerastrømmen til dette målet. |
| **Aktiver telemetri** | Av | På, av | Sender MAVLink til dette målet og tar imot kommandoer fra det. |
| **Kun lesing** | Av | På, av | Krever **Aktiver telemetri**. Bakkestasjonen mottar telemetri, men kan ikke endre noe på fartøyet: kommandoer, armering, modusendringer, parameterskriving, oppdragsskriving, RC-overstyring og manuell styring fra den blokkeres. Dette gjelder fra UAVcast-Pro 6.5.3; i tidligere versjoner blokkerer Kun lesing ikke parameterskriving. |

Lyd, når du slår på **Send lyd til bakkestasjoner** på Kamera-siden, går til alle mål som mottar video, på **Videoport + 2** (for eksempel `5602`). Se [Lyd](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/).

Hvert mål bruker altså tre videoporter: **Videoport**, + 1 (kamera 2) og + 2 (lyd). Peker to mål på samme datamaskin, skal videoportene ligge 3 fra hverandre, for eksempel `5600` og `5603`. Se [To stasjoner på én datamaskin](https://docs.uavmatrix.com/nb/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Sett opp mottakersiden

Velg programmet du bruker på bakken. Hver side har de nøyaktige innstillingene, brannmurtrinnet og løsninger på de vanlige feilene.

| Bakkestasjon | Telemetri | Video | Side |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer-kilde på 5600 | [Mission Planner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, kobler seg til selv | UDP h.264 på 5600 | [QGroundControl](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android-nettbrett eller -telefon | QGroundControl, UDP 14550 | UDP h.264 på 5600 | [Android](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/android/) |
| GStreamer på Windows | – | `gst-launch-1.0` på 5600 | [GStreamer på Windows](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer på Linux | – | `gst-launch-1.0` på 5600 | [GStreamer på Linux](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer på macOS | – | `gst-launch-1.0` på 5600 | [GStreamer på macOS](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, eller henting av RTSP fra dronen | – | SDP-fil, eller RTSP på 8554 | [VLC og RTSP](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Hva dronen sender

| Strøm | Format | Port på bakkestasjonen |
| --- | --- | --- |
| Telemetri | MAVLink over UDP | **Telemetriport** (standard `14550`) |
| Kamera 1-video | H.264 i RTP, nyttelasttype 96, over UDP | **Videoport** (standard `5600`) |
| Kamera 2-video (dobbel strøm) | H.264 i RTP, nyttelasttype 96, over UDP | **Videoport (Kamera 2)** (standard Videoport + 1, `5601`) |
| Lyd (valgfritt) | Opus i RTP, nyttelasttype 97, 48 kHz, over UDP. Med [AAC](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac): nyttelasttype 98 | Videoport + 2 (`5602`) |

Dronen sender hver strøm til målet. Ingenting må koble seg til dronen, men bakkestasjonens brannmur må slippe inn UDP-pakkene.

## Flere bakkestasjoner

Legg til ett mål per datamaskin. Hvis to bakkestasjoner kjører på **samme** datamaskin (for eksempel QGroundControl og et loggverktøy), gi dem ulike telemetriporter, for eksempel `14550` og `14551`, og sett hvert program til sin port.

Bruk **Kun lesing** for observatører, nyttelastoperatører eller en andre skjerm: de ser alt, men kan ikke styre fartøyet.

## Godkjenn en direkte forbindelse fra Fleet Manager

Når dronen er paret med Fleet Manager, kan du la en MavCraft-bakkestasjon nå den over dronens direkte forbindelse. En ventende forespørsel vises på denne siden under **Direct link**: velg **Allow** og bekreft den 6-sifrede koden for å godkjenne den. Se [Koble bakkestasjonen til Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/).

## Kontroller at data flyter

- Raden **Bakkestasjon** på [dashbordet](https://docs.uavmatrix.com/nb/uavcast-pro/dashboard/) viser *Sender · 16 pakker/s* eller *Sender til 2 · … pakker/s*.
- **Flykontroller → Tilkobling → Tilkoblingssjekk** lister hvert mål med pakkehastigheten.
- *1 satt opp · venter på flykontrolleren* betyr at målet er i orden, men at ingen telemetri kommer fra flykontrolleren ennå.

Brukere med bare lesetilgang ser siden, men kan ikke endre den.

## Feilsøking

- [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/)
- [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/

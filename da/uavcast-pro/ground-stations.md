# Jordstationer

> Tilføj jordstationsdestinationer i UAVcast-Pro, så MAVLink-telemetri (UDP 14550) og H.264-video (UDP 5600) sendes til Mission Planner, QGroundControl eller flere pc’er.

En destination fortæller UAVcast-Pro, hvor telemetri og video skal sendes hen. Hver består af en IP-adresse plus en telemetriport og en videoport. UAVcast-Pro sender til alle aktiverede destinationer samtidig over UDP, så Mission Planner på én bærbar og QGroundControl på en tablet kan modtage dronen begge to. Åbn **Jordstationer** i sidepanelet.

![Siden Jordstationer med to destinationskort og knappen Tilføj destination](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*To destinationskort: et deaktiveret, tomt kort og en aktiveret destination med telemetri og video slået til.*

## Tilføj en destination

1. Vælg **Tilføj destination**. Et nyt kort vises. (En frisk installation har allerede et tomt kort.)
2. Indtast et **Navn**, for eksempel `Pilot laptop`.
3. Indtast jordstationens computers IPv4-adresse i **Destinations-IP eller vært**, og tryk på Enter. Et grønt flueben betyder, at den er gemt.
4. Tjek **Telemetriport** (standard `14550`) og **Videoport** (standard `5600`). Brug de porte, din jordstation lytter på.
5. Slå **Aktivér telemetri** til, og hvis du vil have video, **Aktivér video**.

Hvert felt gemmes, når du trykker på Enter, eller forlader det. Der findes ingen knap til at gemme. Telemetriens routing opfanger ændringen inden for få sekunder.

> **Brug en IPv4-adresse, ikke et værtsnavn**
>
> Trods etiketten **Destinations-IP eller vært** accepterer UAVcast-Pro kun en IPv4-adresse, for eksempel `192.168.1.20` eller en VPN-adresse som `10.147.17.5`. Værtsnavne afvises med *Indtast en gyldig IPv4-adresse, for eksempel 192.168.1.10.*

## Hvilken IP-adresse skal du bruge?

| Hvor jordstationen er | Brug |
| --- | --- |
| Samme Wi-Fi- eller Ethernet-netværk som dronen | Jordstationens LAN-adresse, for eksempel `192.168.1.20`. |
| Hvor som helst, over 4G/LTE | Jordstationens **VPN**-adresse (dit eget ZeroTier- eller Tailscale-netværk). Se [VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/). |
| Flere computere | Én destination pr. computer. |

## Destinationsindstillinger

| Indstilling | Standard | Værdier | Bemærkninger |
| --- | --- | --- | --- |
| **Aktivér endpoint** | Til | Til, fra | Hovedkontakt. Fra stopper telemetri, video og lyd til denne destination, men beholder dens indstillinger. |
| **Navn** | tom | op til 49 tegn | Vises på kortet og på dashboardet. |
| **Destinations-IP eller vært** | tom | IPv4-adresse | Skal være udfyldt, før du kan slå telemetri eller video til. |
| **Telemetriport** | `14550` | 1–65535 | UDP-port, som jordstationen lytter på for MAVLink. |
| **Videoport** | `5600` | 1–65535 | UDP-port for H.264 RTP-video (kamera 1). |
| **Videoport (kamera 2)** | tom = Videoport + 1 | 1–65535 | Vises kun, når [dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/) er slået til. |
| **Aktivér video** | Fra | Til, fra | Sender kamerastreamen til denne destination. |
| **Aktivér telemetri** | Fra | Til, fra | Sender MAVLink til denne destination og modtager kommandoer tilbage fra den. |
| **Kun visning** | Fra | Til, fra | Kræver **Aktivér telemetri**. Jordstationen modtager telemetri, men kan ikke ændre noget på køretøjet: kommandoer, armering, skift af tilstand, skrivning af parametre, skrivning af missioner, RC-overstyring og manuel styring fra den er blokeret. Det gælder fra UAVcast-Pro 6.5.3; i tidligere versioner blokerer Kun visning ikke skrivning af parametre. |

Lyd går, når du slår **Send lyd til jordstationer** til på siden Kamera, til alle destinationer, der modtager video, på **Videoport + 2** (for eksempel `5602`). Se [Lyd](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/).

Hver destination optager altså tre videoporte: **Videoport**, + 1 (kamera 2) og + 2 (lyd). Hvis to destinationer peger på samme computer, skal du placere deres videoporte 3 fra hinanden, for eksempel `5600` og `5603`. Se [To jordstationer på én computer](https://docs.uavmatrix.com/da/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Opsæt modtagersiden

Vælg det program, du bruger på jorden. Hver side har de præcise indstillinger, trinnet til firewallen og rettelser af de typiske fejl.

| Jordstation | Telemetri | Video | Side |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer-kilde på 5600 | [Mission Planner](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, forbinder selv | UDP h.264 på 5600 | [QGroundControl](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android-tablet eller -telefon | QGroundControl, UDP 14550 | UDP h.264 på 5600 | [Android](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/android/) |
| GStreamer på Windows | – | `gst-launch-1.0` på 5600 | [GStreamer på Windows](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer på Linux | – | `gst-launch-1.0` på 5600 | [GStreamer på Linux](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer på macOS | – | `gst-launch-1.0` på 5600 | [GStreamer på macOS](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, eller hentning af RTSP fra dronen | – | SDP-fil, eller RTSP på 8554 | [VLC og RTSP](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Hvad dronen sender

| Stream | Format | Port på jordstationen |
| --- | --- | --- |
| Telemetri | MAVLink over UDP | **Telemetriport** (standard `14550`) |
| Video fra kamera 1 | H.264 i RTP, payload-type 96, over UDP | **Videoport** (standard `5600`) |
| Video fra kamera 2 (dobbelt stream) | H.264 i RTP, payload-type 96, over UDP | **Videoport (kamera 2)** (standard Videoport + 1, `5601`) |
| Lyd (valgfri) | Opus i RTP, payload-type 97, 48 kHz, over UDP. Med [AAC](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac): payload-type 98 | Videoport + 2 (`5602`) |

Dronen sender hver stream til destinationen. Intet behøver at forbinde til dronen, men jordstationens firewall skal lukke UDP-pakkerne ind.

## Flere jordstationer

Tilføj én destination pr. computer. Kører to jordstationer på **samme** computer (for eksempel QGroundControl og et logværktøj), skal de have forskellige telemetriporte, for eksempel `14550` og `14551`, og du skal sætte hvert program til sin port.

Brug **Kun visning** til observatører, nyttelastoperatører eller en ekstra skærm: De ser alt, men kan ikke styre køretøjet.

## Godkend et direkte link fra Fleet Manager

Når dronen er parret med Fleet Manager, kan en MavCraft-jordstation nå den over dronens direkte link. En ventende anmodning vises på denne side under **Direct link**: vælg **Allow** og bekræft den 6-cifrede kode for at godkende den. Se [Forbind en jordstation til Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).

## Kontrollér at data flyder

- Rækken **Jordstation** på [Dashboard](https://docs.uavmatrix.com/da/uavcast-pro/dashboard/) viser *Sender · 16 pakker/s* eller *Sender til 2 · … pakker/s*.
- **Flycontroller → Forbindelse → Forbindelsestjek** viser hver destination med dens pakkehastighed.
- *1 opsat · venter på flycontrolleren* betyder, at destinationen er i orden, men at der endnu ikke kommer telemetri fra flycontrolleren.

Brugere med skrivebeskyttet adgang ser denne side, men kan ikke ændre den.

## Fejlfinding

- [Ingen telemetri i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/)
- [Ingen video i QGroundControl eller Mission Planner](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/

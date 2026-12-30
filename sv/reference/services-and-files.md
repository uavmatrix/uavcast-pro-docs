# Tjänster, filer och alternativ för installationsprogrammet

> Systemd-tjänsterna som UAVcast-Pro installerar, var databasen, loggarna och inspelningarna finns, installationsalternativ för versioner och användbara SSH-kommandon.

För när du arbetar på enheten via SSH: vilka tjänster som utgör UAVcast-Pro, var dess filer finns och hur du installerar en viss version.

## Tjänster

UAVcast-Pro körs som en uppsättning systemd-tjänster. Varje startar om sig själv om den misslyckas.

| Tjänst | Vad den gör |
| --- | --- |
| `uavcast-web` | Webbgränssnittet (Node.js). Lyssnar på port 80 om du inte har ändrat **Serverport**. |
| `uavcast-factory` | Bakgrunds-API: licens, modem, VPN, nätverk, loggar, lagring av inspelningar och anslutningen till Fleet Manager. |
| `mavlink-manager` | Länken till flygkontrollen och telemetriroutern till markstationerna. Startar utan att vänta på internet. |
| `uavcast-camera` | Kamerafångst, H.264-kodning och UDP-videoströmmen. Startar utan att vänta på internet. |
| `mediamtx` | Mediaserver för förhandsvisningen i webbläsaren, RTSP och inspelningar. |
| `uavcast-ntrip` | NTRIP-klient för RTK-korrigeringar. |
| `uavcast-dns` | Uppdaterare för dynamisk DNS. |
| `redis-server` | Intern meddelandebuss som de andra tjänsterna är beroende av. |
| `zerotier-one`, `tailscaled` | VPN-klienter, installerade av UAVcast-Pro-installationsprogrammet. |

Användbara kommandon:

```bash
sudo systemctl status uavcast-web            # körs den?
sudo systemctl restart uavcast-camera        # starta om en tjänst
journalctl -u mavlink-manager -f             # följ en tjänsts logg live
journalctl -u uavcast-web --since yesterday  # läs den senaste historiken
```

## Filer och mappar

Allt ligger under `/opt/uavcast-pro`.

| Sökväg | Innehåll |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Inställningsdatabas (SQLite). Säkerhetskopiera den under **Applikation → Databas → Säkerhetskopiera databasen**. |
| `/opt/uavcast-pro/logs/` | Tjänsteloggar, roteras automatiskt. Ladda ner dem under **Applikation → Loggning**. |
| `/opt/uavcast-pro/recordings/` | Kamerainspelningar och telemetriloggar på intern lagring (om inte **Lagringsplats** pekar på en USB-enhet eller en annan mapp). |
| `/opt/uavcast-pro/missions/` | Sparade uppdrag. |
| `/opt/uavcast-pro/installer.log` | Logg från den senaste installationen. |
| `/etc/systemd/system/uavcast-web.service` | Tjänst för webbgränssnittet, inklusive `SERVER_PORT`. |

## Alternativ för installationsprogrammet

Installationsprogrammet är ett enda kommando. Kör det igen när som helst för att reparera eller uppdatera en installation.

```bash
# Installera eller uppdatera till senaste version
curl -fsSL https://install.uavmatrix.com | sudo bash

# Lista versionerna som finns för enhetens arkitektur
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Installera en viss version
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Alternativ | Betydelse |
| --- | --- |
| `-l` | Lista tillgängliga versioner för den här arkitekturen (arm64 eller amd64). |
| `-b <version>` | Installera den versionen i stället för den senaste. |

Installationsprogrammet identifierar arkitekturen och operativsystemet, installerar systempaket, ZeroTier, Tailscale och kamerapaketen, konfigurerar UART:en på Raspberry Pi, ställer in tjänsterna och startar webbgränssnittet. Dess logg är `/opt/uavcast-pro/installer.log`.

Du kan också uppdatera från webbgränssnittet: **Applikation → Uppdatera applikation**, välj en version under **Välj version att uppdatera** och välj sedan **Uppdatera nu**.

## Integrationspunkter

UAVcast-Pro har inget publikt REST-API. För att integrera med den, använd:

- **MAVLink över UDP** till varje markstationsmål (port 14550 som standard), för all programvara som stöder MAVLink.
- **Video** över RTP/UDP (port 5600) eller RTSP från drönaren (port 8554). Se [VLC och RTSP](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektorer** för att skicka in egna sensorvärden i MAVLink-strömmen via HTTP, UDP eller seriell anslutning. Se [Injektorer](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/sv/reference/services-and-files/

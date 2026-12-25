# Tjenester, filer og installationsindstillinger

> De systemd-tjenester UAVcast-Pro installerer, hvor den gemmer sin database, logfiler og optagelser, installationsindstillinger for versioner og nyttige SSH-kommandoer.

Til når du arbejder på enheden over SSH: hvilke tjenester UAVcast-Pro består af, hvor dens filer ligger, og hvordan du installerer en bestemt version.

## Tjenester

UAVcast-Pro kører som en række systemd-tjenester. Hver genstarter sig selv, hvis den fejler.

| Tjeneste | Hvad den gør |
| --- | --- |
| `uavcast-web` | Webgrænsefladen (Node.js). Lytter på port 80, medmindre du har ændret **Serverport**. |
| `uavcast-factory` | Baggrunds-API til licens, modem, VPN, netværk, logfiler, lagring af optagelser og forbindelsen til Fleet Manager. |
| `mavlink-manager` | Forbindelsen til flycontrolleren og telemetrirouteren til jordstationerne. Starter uden at vente på internet. |
| `uavcast-camera` | Kameraoptagelse, H.264-kodning og UDP-videostreamen. Starter uden at vente på internet. |
| `mediamtx` | Mediaserver til forhåndsvisning i browseren, RTSP og optagelser. |
| `uavcast-ntrip` | NTRIP-klient til RTK-korrektioner. |
| `uavcast-dns` | Opdatering af dynamisk DNS. |
| `redis-server` | Intern beskedbus, som de andre tjenester afhænger af. |
| `zerotier-one`, `tailscaled` | VPN-klienter, installeret af UAVcast-Pro-installationsprogrammet. |

Nyttige kommandoer:

```bash
sudo systemctl status uavcast-web            # kører den?
sudo systemctl restart uavcast-camera        # genstart én tjeneste
journalctl -u mavlink-manager -f             # følg en tjenestes log live
journalctl -u uavcast-web --since yesterday  # læs den seneste historik
```

## Filer og mapper

Alt ligger under `/opt/uavcast-pro`.

| Sti | Indhold |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Indstillingsdatabasen (SQLite). Sikkerhedskopiér den under **Applikation → Database → Sikkerhedskopiér database**. |
| `/opt/uavcast-pro/logs/` | Tjenestelogfiler, roteres automatisk. Download dem under **Applikation → Logning**. |
| `/opt/uavcast-pro/recordings/` | Kameraoptagelser og telemetrilogs på intern lagring (medmindre **Lagerplacering** peger på et USB-drev eller en anden mappe). |
| `/opt/uavcast-pro/missions/` | Gemte missioner. |
| `/opt/uavcast-pro/installer.log` | Log for den seneste installation. |
| `/etc/systemd/system/uavcast-web.service` | Tjenesten for webgrænsefladen, inklusive `SERVER_PORT`. |

## Installationsindstillinger

Installationsprogrammet er en enkelt kommando. Kør den igen når som helst for at reparere eller opdatere en installation.

```bash
# Installér eller opdatér til den nyeste version
curl -fsSL https://install.uavmatrix.com | sudo bash

# Vis de versioner, der findes til denne enheds arkitektur
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Installér en bestemt version
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Indstilling | Betydning |
| --- | --- |
| `-l` | Vis de tilgængelige versioner til denne arkitektur (arm64 eller amd64). |
| `-b <version>` | Installér den version i stedet for den nyeste. |

Installationsprogrammet finder arkitektur og OS, installerer systempakker, ZeroTier, Tailscale og kamerapakkerne, konfigurerer Raspberry Pi-UART'en, opsætter tjenesterne og starter webgrænsefladen. Dets log er `/opt/uavcast-pro/installer.log`.

Du kan også opdatere fra webgrænsefladen: **Applikation → Opdater applikation**, vælg en version under **Vælg version til opdatering**, og vælg derefter **Opdater nu**.

## Integrationspunkter

UAVcast-Pro har ingen offentlig REST-API. Til integration bruger du:

- **MAVLink over UDP** til hver jordstationsdestination (port 14550 som standard), til enhver MAVLink-kompatibel software.
- **Video** over RTP/UDP (port 5600) eller RTSP fra dronen (port 8554). Se [VLC og RTSP](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektorer** til at sende dine egne sensorværdier ind i MAVLink-strømmen over HTTP, UDP eller seriel. Se [Injektorer](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/da/reference/services-and-files/

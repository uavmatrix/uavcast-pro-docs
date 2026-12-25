# Tjenester, filer og installasjonsvalg

> Systemd-tjenestene UAVcast-Pro installerer, hvor databasen, loggene og opptakene ligger, installasjonsvalg for versjoner og nyttige SSH-kommandoer.

For når du jobber på enheten over SSH: hvilke tjenester UAVcast-Pro består av, hvor filene ligger, og hvordan du installerer en bestemt versjon.

## Tjenester

UAVcast-Pro kjører som et sett med systemd-tjenester. Hver tjeneste starter seg selv på nytt hvis den feiler.

| Tjeneste | Hva den gjør |
| --- | --- |
| `uavcast-web` | Nettgrensesnittet (Node.js). Lytter på port 80 med mindre du har endret **Serverport**. |
| `uavcast-factory` | API i bakgrunnen: lisens, modem, VPN, nettverk, logger, lagring av opptak og tilkoblingen til Fleet Manager. |
| `mavlink-manager` | Forbindelsen til flykontrolleren og telemetriruteren til bakkestasjonene. Starter uten å vente på internett. |
| `uavcast-camera` | Kamerafangst, H.264-koding og UDP-videostrømmen. Starter uten å vente på internett. |
| `mediamtx` | Mediaserver for forhåndsvisningen i nettleseren, RTSP og opptak. |
| `uavcast-ntrip` | NTRIP-klient for RTK-korreksjoner. |
| `uavcast-dns` | Oppdaterer for dynamisk DNS. |
| `redis-server` | Intern meldingsbuss som de andre tjenestene er avhengige av. |
| `zerotier-one`, `tailscaled` | VPN-klienter, installert av UAVcast-Pro-installasjonsprogrammet. |

Nyttige kommandoer:

```bash
sudo systemctl status uavcast-web            # kjører den?
sudo systemctl restart uavcast-camera        # start én tjeneste på nytt
journalctl -u mavlink-manager -f             # følg en tjenestes logg direkte
journalctl -u uavcast-web --since yesterday  # les den nyeste historikken
```

## Filer og mapper

Alt ligger under `/opt/uavcast-pro`.

| Sti | Innhold |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Innstillingsdatabasen (SQLite). Ta sikkerhetskopi under **Applikasjon → Database → Sikkerhetskopier database**. |
| `/opt/uavcast-pro/logs/` | Tjenestelogger, roteres automatisk. Last dem ned under **Applikasjon → Logging**. |
| `/opt/uavcast-pro/recordings/` | Kameraopptak og telemetrilogger på intern lagring (med mindre **Lagringssted** peker på en USB-disk eller en annen mappe). |
| `/opt/uavcast-pro/missions/` | Lagrede oppdrag. |
| `/opt/uavcast-pro/installer.log` | Logg for siste installasjon. |
| `/etc/systemd/system/uavcast-web.service` | Tjenesten for nettgrensesnittet, inkludert `SERVER_PORT`. |

## Installasjonsvalg

Installasjonsprogrammet er én kommando. Kjør den på nytt når som helst for å reparere eller oppdatere en installasjon.

```bash
# Installer eller oppdater til nyeste versjon
curl -fsSL https://install.uavmatrix.com | sudo bash

# Vis versjonene som finnes for denne enhetens arkitektur
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Installer en bestemt versjon
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Valg | Betydning |
| --- | --- |
| `-l` | Vis versjonene som finnes for denne arkitekturen (arm64 eller amd64). |
| `-b <version>` | Installer den versjonen i stedet for den nyeste. |

Installasjonsprogrammet finner arkitektur og operativsystem, installerer systempakker, ZeroTier, Tailscale og kamerapakkene, konfigurerer Raspberry Pi-UART-en, setter opp tjenestene og starter nettgrensesnittet. Loggen ligger i `/opt/uavcast-pro/installer.log`.

Du kan også oppdatere fra nettgrensesnittet: gå til **Applikasjon → Oppdater applikasjon**, velg en versjon under **Velg versjon å oppdatere til**, og velg deretter **Oppdater nå**.

## Integrasjonspunkter

UAVcast-Pro har ingen offentlig REST-API. For å integrere med den bruker du:

- **MAVLink over UDP** til hvert bakkestasjonsmål (port 14550 som standard), for all programvare som støtter MAVLink.
- **Video** over RTP/UDP (port 5600) eller RTSP fra dronen (port 8554). Se [VLC og RTSP](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektorer** for å sende dine egne sensorverdier inn i MAVLink-strømmen over HTTP, UDP eller seriell. Se [Injektorer](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/nb/reference/services-and-files/

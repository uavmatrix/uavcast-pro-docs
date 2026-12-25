# Porte og protokoller

> Alle porte, UAVcast-Pro og Fleet Manager bruger: MAVLink UDP 14550, video UDP 5600, kamera 2 og lyd, web, forhåndsvisning, RTSP, NTRIP og MQTT 8883.

Brug denne side til at opsætte firewalls på jordstationen, på dronens netværk og i virksomhedsnetværk. Standardværdierne vises; hvor en port kan ændres, nævnes indstillingen.

## Jordstation: indgående trafik

UAVcast-Pro **sender** telemetri og video til hver jordstation. Jordstationen skal kun acceptere indgående UDP; intet skal lytte på dronen for dette.

| Port (standard) | Protokol | Hvad | Indstilling |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink-telemetri i begge retninger, når jordstationen svarer | **Jordstationer → Telemetriport** |
| **5600** | UDP | Video: H.264 i RTP, payload-type 96 | **Videoport** |
| **Videoport + 1** (5601) | UDP | Video fra kamera 2, når **Dobbelt stream** er slået til | **Videoport (kamera 2)** (tom = Videoport + 1) |
| **Videoport + 2** (5602) | UDP | Lyd: Opus (payload-type 97) eller AAC (98) i RTP, når **Send lyd til jordstationer** er slået til | Følger **Videoport** |

> **TCP 5760 er lukket**
>
> Siden v6.5.0 lytter telemetrirouteren ikke på TCP 5760. Jordstationer forbinder over UDP til de destinationer, du tilføjer.

**Med Fleet Manager-stream-bindinger** bruger den første drone, der er bundet til en jordstation, 5600/14550, og hver ekstra drone får sin egen blok af porte: en videoport med plads til kamera 2 og lyd efter den samt en telemetriport. Læs portene på hver binding.

## Drone: tjenester, du forbinder til

| Port | Protokol | Hvad | Noter |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Webgrænseflade | Ændres under **Applikation → Indstillinger → Serverport** (80 eller højere). |
| **8889** | TCP (HTTP) | Live-forhåndsvisning i browseren (WebRTC) | Bruges af **Kamera → Live-forhåndsvisning** og videovinduerne i Flykortet. |
| 8189 | UDP | WebRTC-medier til live-forhåndsvisningen | Mediaserverens standard. |
| **9996** | TCP (HTTP) | Afspilning af optagelser | Bruges af optagelsesbiblioteket og afspilleren til flyvegennemgang. |
| **8554** | TCP (RTSP) | RTSP-kopi af kamerastrømmen (`/camera`, `/camera2`) | Tilgængelig, mens live-forhåndsvisningen eller optagelsen er slået til. |
| 8888 | TCP (HTTP) | HLS-kopi af kamerastrømmen | Bruges ikke af webgrænsefladen. |
| HTTP-injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Serveres på webgrænsefladens port. Se [Injektorer](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/injectors/). |
| UDP-injektor | UDP | Dit valg (14600 er en sikker standard) | Sættes pr. injektor under **Flycontroller → Injektorer**. |

Over en VPN skal disse porte kunne nås på dronens VPN-adresse. Der kræves ingen portvideresendelse på mobilsiden.

## Drone: udgående trafik

Dronen åbner selv disse forbindelser. Netværk, der kun tillader webtrafik, blokerer nogle af dem.

| Destination | Port | Protokol | Hvad |
| --- | --- | --- | --- |
| Jordstationer | 14550, 5600 (+1, +2) | UDP | Telemetri, video, lyd |
| `uavmatrix.com` | 443 | HTTPS | Licensaktivering og periodiske kontroller |
| `install.uavmatrix.com` | 443 | HTTPS | Installationsprogram og opdateringer |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Parring med Fleet Manager |
| Fleet Manager-broker | **8883** | MQTT over TLS (klientcertifikater) | Fleet Manager-status, telemetri og kommandoer |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Login-server til Fleet Manager-VPN'en |
| Din NTRIP-caster | 2101 (eller som angivet) | TCP, valgfri TLS | RTCM-korrektioner |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (og 443 som reserve) | UDP | VPN-tunneler |
| Din DNS-udbyder | 443 | HTTPS | Opdateringer af dynamisk DNS |

## Inde i dronen (kun lokalt)

Disse porte bruges mellem UAVcast-Pros egne tjenester og kræver ingen firewallregler:

| Port | Hvad |
| --- | --- |
| 6379 | Redis, intern beskedbus |
| 12550, 12551 | Telemetrirouter til UAVcast-Pro-appen og til NTRIP-klienten |
| 8090 | Injektorens HTTP-lytter (nås via `/api/inject/…` på port 80) |
| 9997 | Mediaserverens API |
| 5000 | API for UAVcast-Pro's baggrundstjeneste, brugt af webgrænsefladen |

## Firewallregler for jordstationen

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

Tilføj flere porte, hvis du bruger andre telemetri- eller videoporte, eller flere droner gennem Fleet Manager-stream-bindinger.

Source: https://docs.uavmatrix.com/da/reference/ports-and-protocols/

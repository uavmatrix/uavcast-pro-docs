# Porter og protokoller

> Alle portene UAVcast-Pro og Fleet Manager bruker: MAVLink UDP 14550, video UDP 5600, kamera 2 og lyd, web, forhåndsvisning, RTSP, NTRIP og MQTT 8883.

Bruk denne siden til å sette opp brannmurer på bakkestasjonen, på nettverket til dronen og i bedriftsnettverk. Standardverdier vises. Der en port kan endres, står innstillingen som styrer den.

## Bakkestasjon: innkommende trafikk

UAVcast-Pro **sender** telemetri og video til hver bakkestasjon. Bakkestasjonen trenger bare å godta innkommende UDP. Ingenting må lytte på dronen for dette.

| Port (standard) | Protokoll | Hva | Innstilling |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink-telemetri, i begge retninger når bakkestasjonen svarer | **Bakkestasjoner → Telemetriport** |
| **5600** | UDP | Video: H.264 i RTP, payload-type 96 | **Videoport** |
| **Videoport + 1** (5601) | UDP | Video fra kamera 2 når **Dobbel strøm** er på | **Videoport (Kamera 2)** (tom = Videoport + 1) |
| **Videoport + 2** (5602) | UDP | Lyd: Opus (payload-type 97) eller AAC (98) i RTP, når **Send lyd til bakkestasjoner** er på | Følger **Videoport** |

> **TCP 5760 er stengt**
>
> Fra v6.5.0 lytter ikke telemetriruteren på TCP 5760. Bakkestasjoner kobler seg til over UDP til målene du legger til.

**Med strømbindinger i Fleet Manager** bruker den første dronen som er bundet til en bakkestasjon, 5600/14550. Hver ekstra drone får sitt eget portblokk: en videoport med plass til kamera 2 og lyd etter den, og en telemetriport. Les portene på hver binding.

## Drone: tjenester du kobler til

| Port | Protokoll | Hva | Merknader |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Nettgrensesnitt | Endre i **Applikasjon → Innstillinger → Serverport** (80 eller høyere). |
| **8889** | TCP (HTTP) | Direkte forhåndsvisning i nettleseren (WebRTC) | Brukes av **Kamera → Direkte forhåndsvisning** og videovinduene i Flykart. |
| 8189 | UDP | WebRTC-media for direkte forhåndsvisning | Standard for mediaserveren. |
| **9996** | TCP (HTTP) | Avspilling av opptak | Brukes av opptaksbiblioteket og avspilleren for flygjennomgang. |
| **8554** | TCP (RTSP) | RTSP-kopi av kamerastrømmen (`/camera`, `/camera2`) | Tilgjengelig mens direkte forhåndsvisning eller opptak er på. |
| 8888 | TCP (HTTP) | HLS-kopi av kamerastrømmen | Brukes ikke av nettgrensesnittet. |
| HTTP-injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Serveres på nettgrensesnittets port. Se [Injektorer](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/injectors/). |
| UDP-injektor | UDP | Ditt valg (14600 er en trygg standard) | Settes per injektor under **Flykontroller → Injektorer**. |

Over et VPN må disse portene være nåbare på dronens VPN-adresse. Det trengs ingen portvideresending på mobilsiden.

## Drone: utgående trafikk

Dronen åpner disse forbindelsene selv. Nettverk som bare tillater nettrafikk, blokkerer noen av dem.

| Mål | Port | Protokoll | Hva |
| --- | --- | --- | --- |
| Bakkestasjoner | 14550, 5600 (+1, +2) | UDP | Telemetri, video, lyd |
| `uavmatrix.com` | 443 | HTTPS | Lisensaktivering og periodiske sjekker |
| `install.uavmatrix.com` | 443 | HTTPS | Installasjonsprogram og oppdateringer |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Paring med Fleet Manager |
| Fleet Manager-megler | **8883** | MQTT over TLS (klientsertifikater) | Fleet Manager-status, telemetri og kommandoer |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Innloggingsserver for VPN-en i Fleet Manager |
| Din NTRIP-caster | 2101 (eller som satt) | TCP, valgfri TLS | RTCM-korreksjoner |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (og 443 som reserve) | UDP | VPN-tunneler |
| DNS-leverandøren din | 443 | HTTPS | Oppdateringer av dynamisk DNS |

## Inne i dronen (kun lokalt)

Disse portene brukes mellom UAVcast-Pro sine egne tjenester, og de trenger ingen brannmurregler:

| Port | Hva |
| --- | --- |
| 6379 | Redis, intern meldingsbuss |
| 12550, 12551 | Telemetriruter til UAVcast-Pro-programmet og til NTRIP-klienten |
| 8090 | HTTP-lytter for injektor (nås via `/api/inject/…` på port 80) |
| 9997 | API for mediaserveren |
| 5000 | API for UAVcast-Pro-bakgrunnstjenesten, brukt av nettgrensesnittet |

## Brannmurregler for bakkestasjonen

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

Legg til flere porter hvis du bruker andre telemetri- eller videoporter, eller flere droner gjennom strømbindinger i Fleet Manager.

Source: https://docs.uavmatrix.com/nb/reference/ports-and-protocols/

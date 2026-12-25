# Portar och protokoll

> Alla portar som UAVcast-Pro och Fleet Manager använder: MAVLink UDP 14550, video UDP 5600, kamera 2 och ljud, webb, förhandsvisning, RTSP, NTRIP och MQTT 8883.

Använd den här sidan för att ställa in brandväggar på markstationen, på drönarens nätverk och i företagsnätverk. Standardvärden visas. Där en port kan ändras anges inställningen.

## Markstation: inkommande trafik

UAVcast-Pro **skickar** telemetri och video till varje markstation. Markstationen behöver bara ta emot inkommande UDP. Ingenting behöver lyssna på drönaren för detta.

| Port (standard) | Protokoll | Vad | Inställning |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink-telemetri, i båda riktningarna när GCS svarar | **Markstationer → Telemetriport** |
| **5600** | UDP | Video: H.264 i RTP, payload-typ 96 | **Videoport** |
| **Videoport + 1** (5601) | UDP | Video från kamera 2 när **Dubbel ström** är på | **Videoport (kamera 2)** (tomt = Videoport + 1) |
| **Videoport + 2** (5602) | UDP | Ljud: Opus (payload-typ 97) eller AAC (98) i RTP, när **Skicka ljud till markstationer** är på | Följer **Videoport** |

> **TCP 5760 är stängd**
>
> Sedan v6.5.0 lyssnar telemetriroutern inte på TCP 5760. Markstationer ansluter via UDP till de mål du lägger till.

**Med strömbindningar i Fleet Manager** använder den första drönaren som är bunden till en markstation 5600/14550, och varje ytterligare drönare får ett eget block av portar: en videoport med plats för kamera 2 och ljud efter den, och en telemetriport. Läs av portarna på varje bindning.

## Drönare: tjänster du ansluter till

| Port | Protokoll | Vad | Anmärkningar |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Webbgränssnitt | Ändra under **Applikation → Inställningar → Serverport** (80 eller högre). |
| **8889** | TCP (HTTP) | Live-förhandsvisning i webbläsaren (WebRTC) | Används av **Kamera → Live-förhandsvisning** och videofönstren i Flygkartan. |
| 8189 | UDP | WebRTC-media för live-förhandsvisningen | Standard för mediaservern. |
| **9996** | TCP (HTTP) | Uppspelning av inspelningar | Används av inspelningsbiblioteket och uppspelaren för flyggranskning. |
| **8554** | TCP (RTSP) | RTSP-kopia av kameraströmmen (`/camera`, `/camera2`) | Finns tillgänglig medan live-förhandsvisningen eller inspelningen är på. |
| 8888 | TCP (HTTP) | HLS-kopia av kameraströmmen | Används inte av webbgränssnittet. |
| HTTP-injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Levereras på webbgränssnittets port. Se [Injektorer](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/injectors/). |
| UDP-injektor | UDP | Valfritt (14600 är ett säkert standardval) | Ställs in per injektor under **Flygkontroller → Injektorer**. |

Över ett VPN måste dessa portar vara nåbara på drönarens VPN-adress. Ingen portvidarebefordran behövs på mobilsidan.

## Drönare: utgående trafik

Drönaren öppnar dessa anslutningar själv. Nätverk som bara tillåter webbtrafik blockerar några av dem.

| Mål | Port | Protokoll | Vad |
| --- | --- | --- | --- |
| Markstationer | 14550, 5600 (+1, +2) | UDP | Telemetri, video, ljud |
| `uavmatrix.com` | 443 | HTTPS | Licensaktivering och periodiska kontroller |
| `install.uavmatrix.com` | 443 | HTTPS | Installationsprogram och uppdateringar |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Parkoppling med Fleet Manager |
| Fleet Manager-broker | **8883** | MQTT över TLS (klientcertifikat) | Fleet Manager-status, telemetri och kommandon |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Inloggningsserver för Fleet Manager-VPN |
| Din NTRIP-caster | 2101 (eller som ställts in) | TCP, valfri TLS | RTCM-korrigeringar |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (och 443 som reserv) | UDP | VPN-tunnlar |
| Din DNS-leverantör | 443 | HTTPS | Uppdateringar av dynamisk DNS |

## Inuti drönaren (endast lokalt)

Dessa portar används mellan UAVcast-Pro:s egna tjänster och behöver inga brandväggsregler:

| Port | Vad |
| --- | --- |
| 6379 | Redis, intern meddelandebuss |
| 12550, 12551 | Telemetriroutern till UAVcast-Pro-appen och till NTRIP-klienten |
| 8090 | HTTP-lyssnare för injektorer (nås via `/api/inject/…` på port 80) |
| 9997 | API för mediaservern |
| 5000 | API för UAVcast-Pro:s bakgrundstjänst, används av webbgränssnittet |

## Brandväggsregler för markstationen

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

Lägg till fler portar om du använder andra telemetri- eller videoportar, eller flera drönare via strömbindningar i Fleet Manager.

Source: https://docs.uavmatrix.com/sv/reference/ports-and-protocols/

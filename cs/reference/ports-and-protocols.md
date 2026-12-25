# Porty a protokoly

> Všechny porty, které UAVcast-Pro a Fleet Manager používají: MAVLink UDP 14550, video UDP 5600, kamera 2 a zvuk, web, náhled, RTSP, NTRIP a MQTT 8883.

Tuto stránku použijte k nastavení firewallů na pozemní stanici, v síti dronu a ve firemních sítích. Jsou uvedeny výchozí hodnoty. Tam, kde lze port změnit, je uveden název nastavení.

## Pozemní stanice: příchozí provoz

UAVcast-Pro **posílá** telemetrii a video na každou pozemní stanici. Pozemní stanice potřebuje jen přijímat příchozí UDP. Na dronu k tomu nic naslouchat nemusí.

| Port (výchozí) | Protokol | Co | Nastavení |
| --- | --- | --- | --- |
| **14550** | UDP | Telemetrie MAVLink, v obou směrech, jakmile GCS odpoví | **Pozemní stanice → Port telemetrie** |
| **5600** | UDP | Video: H.264 v RTP, typ payloadu 96 | **Port videa** |
| **Port videa + 1** (5601) | UDP | Video kamery 2, když je zapnutý **Dvojitý stream** | **Port videa (kamera 2)** (prázdné = Port videa + 1) |
| **Port videa + 2** (5602) | UDP | Zvuk: Opus (typ payloadu 97) nebo AAC (98) v RTP, když je zapnuté **Posílat zvuk pozemním stanicím** | Řídí se podle **Port videa** |

> **TCP 5760 je uzavřený**
>
> Od verze 6.5.0 telemetrický router nenaslouchá na TCP 5760. Pozemní stanice se připojují přes UDP k cílům, které přidáte.

**Při přiřazení streamů ve Fleet Manager** používá první dron přiřazený k pozemní stanici porty 5600/14550 a každý další dron dostane vlastní blok portů: port videa s místem pro kameru 2 a zvuk za ním, a port telemetrie. Porty si přečtěte u každého přiřazení.

## Dron: služby, ke kterým se připojujete

| Port | Protokol | Co | Poznámky |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Webové rozhraní | Změňte v **Aplikace → Nastavení → Port serveru** (80 nebo vyšší). |
| **8889** | TCP (HTTP) | Živý náhled v prohlížeči (WebRTC) | Používá **Kamera → Živý náhled** a okna videa na letové mapě. |
| 8189 | UDP | Média WebRTC pro živý náhled | Výchozí hodnota media serveru. |
| **9996** | TCP (HTTP) | Přehrávání záznamů | Používá knihovna nahrávek a přehrávač vyhodnocení letu. |
| **8554** | TCP (RTSP) | Kopie streamu kamery přes RTSP (`/camera`, `/camera2`) | Dostupné, když je zapnutý živý náhled nebo nahrávání. |
| 8888 | TCP (HTTP) | Kopie streamu kamery přes HLS | Webové rozhraní ji nepoužívá. |
| HTTP injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Běží na portu webového rozhraní. Viz [Injektory](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/injectors/). |
| UDP injektor | UDP | Podle vaší volby (14600 je bezpečná výchozí hodnota) | Nastavuje se u každého injektoru v **Řídicí jednotka → Injektory**. |

Přes VPN musí být tyto porty dostupné na VPN adrese dronu. Na straně mobilní sítě není potřeba přesměrování portů.

## Dron: odchozí provoz

Dron tato spojení otevírá sám. Sítě, které povolují jen webový provoz, některá z nich zablokují.

| Cíl | Port | Protokol | Co |
| --- | --- | --- | --- |
| Pozemní stanice | 14550, 5600 (+1, +2) | UDP | Telemetrie, video, zvuk |
| `uavmatrix.com` | 443 | HTTPS | Aktivace licence a pravidelné kontroly |
| `install.uavmatrix.com` | 443 | HTTPS | Instalátor a aktualizace |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Párování s Fleet Manager |
| Broker Fleet Manager | **8883** | MQTT přes TLS (klientské certifikáty) | Stav, telemetrie a příkazy Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Přihlašovací server VPN Fleet Manager |
| Váš NTRIP caster | 2101 (nebo podle nastavení) | TCP, volitelně TLS | Korekce RTCM |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (a záložně 443) | UDP | Tunely VPN |
| Váš poskytovatel DNS | 443 | HTTPS | Aktualizace dynamického DNS |

## Uvnitř dronu (jen místně)

Tyto porty používají služby UAVcast-Pro mezi sebou a nepotřebují pravidla firewallu:

| Port | Co |
| --- | --- |
| 6379 | Redis, interní sběrnice zpráv |
| 12550, 12551 | Telemetrický router k aplikaci UAVcast-Pro a ke klientovi NTRIP |
| 8090 | HTTP posluchač injektoru (dosažitelný přes `/api/inject/…` na portu 80) |
| 9997 | API media serveru |
| 5000 | API služby UAVcast-Pro na pozadí, používá ho webové rozhraní |

## Pravidla firewallu pro pozemní stanici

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

Přidejte další porty, pokud používáte jiné porty telemetrie nebo videa, nebo více dronů přes přiřazení streamů ve Fleet Manager.

Source: https://docs.uavmatrix.com/cs/reference/ports-and-protocols/

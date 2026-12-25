# Portok és protokollok

> Az UAVcast-Pro és a Fleet Manager által használt összes port: MAVLink UDP 14550, videó UDP 5600, 2. kamera és hang, webes felület, előnézet, RTSP, NTRIP és MQTT 8883.

Ezt az oldalt a földi állomás, a drón hálózata és a céges hálózatok tűzfalának beállításához használja. Az alapértelmezett értékek szerepelnek; ahol a port megváltoztatható, a beállítás neve is ott van.

## Földi állomás: bejövő forgalom

Az UAVcast-Pro minden földi állomásnak **elküldi** a telemetriát és a videót. A földi állomásnak csak a bejövő UDP-forgalmat kell engedélyeznie; ehhez a drónon semminek nem kell figyelnie.

| Port (alapértelmezett) | Protokoll | Mi | Beállítás |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink-telemetria, mindkét irányban, miután a GCS válaszolt | **Földi állomások → Telemetriaport** |
| **5600** | UDP | Videó: H.264 RTP-ben, payload type 96 | **Videóport** |
| **Videóport + 1** (5601) | UDP | 2. kamera videója, ha a **Kettős adatfolyam** be van kapcsolva | **Videóport (2. kamera)** (üresen = Videóport + 1) |
| **Videóport + 2** (5602) | UDP | Hang: Opus (payload type 97) vagy AAC (98) RTP-ben, ha a **Hang küldése a földi állomásoknak** be van kapcsolva | A **Videóport** értékét követi |

> **A TCP 5760 zárva van**
>
> Az UAVcast-Pro 6.5.0-tól a telemetria-útválasztó nem figyel a TCP 5760-as porton. A földi állomások a hozzáadott célállomásokhoz UDP-n keresztül kapcsolódnak.

**Fleet Manager adatfolyam-hozzárendelések** esetén az első, egy földi állomáshoz kötött drón az 5600/14550-es portokat használja, minden további drón pedig a saját portblokkját kapja: egy videóportot, amely után a 2. kamerának és a hangnak van hely, valamint egy telemetriaportot. Minden hozzárendelésnél olvassa le a portokat.

## Drón: csatlakozott szolgáltatások

| Port | Protokoll | Mi | Megjegyzés |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Webes felület | Módosítható az **Alkalmazás → Beállítások → Szerver port** menüpontban (80 vagy annál nagyobb). |
| **8889** | TCP (HTTP) | Élő előnézet a böngészőben (WebRTC) | A **Kamera → Élő előnézet** és a Repülési térkép videóablakai használják. |
| 8189 | UDP | WebRTC-média az élő előnézethez | Médiaszerver alapértelmezett értéke. |
| **9996** | TCP (HTTP) | Felvételek lejátszása | A felvételi könyvtár és a repüléselemző lejátszó használja. |
| **8554** | TCP (RTSP) | A kamerafolyam RTSP-másolata (`/camera`, `/camera2`) | Az élő előnézet vagy a felvétel bekapcsolt állapotában érhető el. |
| 8888 | TCP (HTTP) | A kamerafolyam HLS-másolata | A webes felület nem használja. |
| HTTP-injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | A webes felület portján érhető el. Lásd: [Injektorok](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/injectors/). |
| UDP-injektor | UDP | Tetszőleges (a 14600 biztonságos alapérték) | Injektoronként állítható a **Repülésvezérlő → Injektorok** menüpontban. |

VPN-en keresztül ezeknek a portoknak elérhetőnek kell lenniük a drón VPN-címén. A mobilhálózati oldalon nincs szükség port-továbbításra.

## Drón: kimenő forgalom

A drón maga nyitja meg ezeket a kapcsolatokat. Azok a hálózatok, amelyek csak webes forgalmat engedélyeznek, egy részüket blokkolni fogják.

| Célállomás | Port | Protokoll | Mi |
| --- | --- | --- | --- |
| Földi állomások | 14550, 5600 (+1, +2) | UDP | Telemetria, videó, hang |
| `uavmatrix.com` | 443 | HTTPS | Licenc-aktiválás és időszakos ellenőrzések |
| `install.uavmatrix.com` | 443 | HTTPS | Telepítő és frissítések |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Fleet Manager párosítás |
| Fleet Manager közvetítő (broker) | **8883** | MQTT TLS-en (kliens-tanúsítványokkal) | Fleet Manager állapot, telemetria és parancsok |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Fleet Manager VPN bejelentkezési kiszolgáló |
| Saját NTRIP-szerver | 2101 (vagy a beállított) | TCP, opcionálisan TLS | RTCM-korrekciók |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (443-as tartalékkal) | UDP | VPN-alagutak |
| Saját DNS-szolgáltató | 443 | HTTPS | Dinamikus DNS-frissítések |

## Drón: belső (csak helyi)

Ezeket a portokat az UAVcast-Pro saját szolgáltatásai használják egymás között, ezekhez nincs szükség tűzfalszabályra:

| Port | Mi |
| --- | --- |
| 6379 | Redis, belső üzenetbusz |
| 12550, 12551 | Telemetria-útválasztó az UAVcast-Pro alkalmazáshoz és az NTRIP-klienshez |
| 8090 | Injektor HTTP-figyelő (a `/api/inject/…` útvonalon keresztül, a 80-as porton érhető el) |
| 9997 | Médiaszerver API |
| 5000 | Az UAVcast-Pro háttérszolgáltatásának API-ja, a webes felület használja |

## Tűzfalszabályok a földi állomáshoz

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

Ha más telemetria- vagy videóportot használ, vagy több drónt kezel a Fleet Manager adatfolyam-hozzárendelésein keresztül, adjon hozzá további portokat.

Source: https://docs.uavmatrix.com/hu/reference/ports-and-protocols/

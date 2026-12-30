# Szolgáltatások, fájlok és telepítőbeállítások

> Az UAVcast-Pro telepített systemd-szolgáltatásai, az adatbázis, a naplók és a felvételek helye, a telepítő verziós beállításai és hasznos SSH-parancsok.

SSH-n keresztül végzett munkához: mely szolgáltatások alkotják az UAVcast-Pro szoftvert, hol vannak a fájljai, és hogyan telepít egy adott verziót.

## Szolgáltatások

Az UAVcast-Pro systemd-szolgáltatásokból áll. Ha egy szolgáltatás meghibásodik, magától újraindul.

| Szolgáltatás | Mit csinál |
| --- | --- |
| `uavcast-web` | A webes felület (Node.js). A 80-as porton figyel, hacsak nem módosította a **Szerver portot**. |
| `uavcast-factory` | Háttér-API: licenc, modem, VPN, hálózat, naplók, felvételi tárhely és a Fleet Manager kapcsolat. |
| `mavlink-manager` | A repülésvezérlő kapcsolata és a telemetria-útválasztó a földi állomásokhoz. Internet nélkül is elindul. |
| `uavcast-camera` | Kamerafelvétel, H.264-kódolás és az UDP-videóadatfolyam. Internet nélkül is elindul. |
| `mediamtx` | Médiaszerver a böngészős előnézethez, az RTSP-hez és a felvételekhez. |
| `uavcast-ntrip` | NTRIP-kliens az RTK-korrekciókhoz. |
| `uavcast-dns` | Dinamikus DNS-frissítő. |
| `redis-server` | Belső üzenetbusz, amelytől a többi szolgáltatás függ. |
| `zerotier-one`, `tailscaled` | VPN-kliensek, amelyeket az UAVcast-Pro telepítője telepít. |

Hasznos parancsok:

```bash
sudo systemctl status uavcast-web            # fut-e?
sudo systemctl restart uavcast-camera        # egy szolgáltatás újraindítása
journalctl -u mavlink-manager -f             # egy szolgáltatás naplójának követése élőben
journalctl -u uavcast-web --since yesterday  # a közelmúlt bejegyzéseinek olvasása
```

## Fájlok és mappák

Minden a `/opt/uavcast-pro` alatt található.

| Útvonal | Tartalom |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Beállítási adatbázis (SQLite). Mentése: **Alkalmazás → Adatbázis → Adatbázis biztonsági mentése**. |
| `/opt/uavcast-pro/logs/` | Szolgáltatásnaplók, automatikusan forgatva. Letöltés: **Alkalmazás → Naplózás**. |
| `/opt/uavcast-pro/recordings/` | Kamerafelvételek és telemetriai naplók a belső tárhelyen (hacsak a **Tárolási hely** másik USB-meghajtóra vagy mappára nem mutat). |
| `/opt/uavcast-pro/missions/` | Mentett missziók. |
| `/opt/uavcast-pro/installer.log` | Az utolsó telepítés naplója. |
| `/etc/systemd/system/uavcast-web.service` | A webes felület szolgáltatása, benne a `SERVER_PORT` értékkel. |

## Telepítőbeállítások

A telepítő egyetlen parancs. Bármikor újra lefuttatható egy telepítés javításához vagy frissítéséhez.

```bash
# Telepítés vagy frissítés a legújabb verzióra
curl -fsSL https://install.uavmatrix.com | sudo bash

# Az eszköz architektúrájához elérhető verziók listázása
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Adott verzió telepítése
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Kapcsoló | Jelentés |
| --- | --- |
| `-l` | Az elérhető verziók listázása ehhez az architektúrához (arm64 vagy amd64). |
| `-b <version>` | A megadott verzió telepítése a legújabb helyett. |

A telepítő felismeri az architektúrát és az operációs rendszert, telepíti a rendszercsomagokat, a ZeroTier-t, a Tailscale-t és a kamerás csomagokat, beállítja a Raspberry Pi UART-ját, beállítja a szolgáltatásokat, és elindítja a webes felületet. Naplója: `/opt/uavcast-pro/installer.log`.

A webes felületről is frissíthet: **Alkalmazás → Alkalmazás frissítése**, válassza ki a verziót a **Válassza ki a frissítés verzióját** mezőben, majd válassza a **Frissítés most** gombot.

## Integrációs pontok

Az UAVcast-Pro szoftvernek nincs nyilvános REST API-ja. Az integrációhoz használja a következőket:

- **MAVLink UDP-n** minden földi állomás-célállomásra (alapértelmezetten a 14550-es porton), bármely MAVLinkre képes szoftverhez.
- **Videó** RTP/UDP-n (5600-as port) vagy a drón RTSP-jén keresztül (8554-es port). Lásd: [VLC és RTSP](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektorok**: ezekkel szenzorértékeit HTTP-n, UDP-n vagy soros porton keresztül juttathatja a MAVLink-adatfolyamba. Lásd: [Injektorok](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/hu/reference/services-and-files/

# Služby, súbory a možnosti inštalátora

> Služby systemd, ktoré UAVcast-Pro inštaluje, kde ukladá databázu, záznamy a nahrávky, možnosti inštalátora pre verzie a užitočné príkazy SSH.

Pre prácu so zariadením cez SSH: aké služby tvoria UAVcast-Pro, kde sú jeho súbory a ako nainštalovať konkrétnu verziu.

## Služby

UAVcast-Pro beží ako sada služieb systemd. Každá sa sama reštartuje, keď zlyhá.

| Služba | Čo robí |
| --- | --- |
| `uavcast-web` | Webové rozhranie (Node.js). Počúva na porte 80, pokiaľ ste nezmenili **Port servera**. |
| `uavcast-factory` | API na pozadí: licencia, modem, VPN, sieť, záznamy, úložisko nahrávok a pripojenie k službe Fleet Manager. |
| `mavlink-manager` | Spojenie s riadiacou jednotkou letu a telemetrický smerovač do pozemných staníc. Štartuje bez čakania na internet. |
| `uavcast-camera` | Snímanie kamery, kódovanie H.264 a video stream cez UDP. Štartuje bez čakania na internet. |
| `mediamtx` | Media server pre náhľad v prehliadači, RTSP a nahrávky. |
| `uavcast-ntrip` | Klient NTRIP pre korekcie RTK. |
| `uavcast-dns` | Aktualizátor dynamického DNS. |
| `redis-server` | Interná zbernica správ, na ktorej závisia ostatné služby. |
| `zerotier-one`, `tailscaled` | Klienti VPN, nainštalovaní inštalátorom UAVcast-Pro. |

Užitočné príkazy:

```bash
sudo systemctl status uavcast-web            # beží služba?
sudo systemctl restart uavcast-camera        # reštart jednej služby
journalctl -u mavlink-manager -f             # živé sledovanie záznamu služby
journalctl -u uavcast-web --since yesterday  # prečítanie nedávnej histórie
```

## Súbory a priečinky

Všetko je v `/opt/uavcast-pro`.

| Cesta | Obsah |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Databáza nastavení (SQLite). Zálohujte ju cez **Aplikácia → Databáza → Zálohovať databázu**. |
| `/opt/uavcast-pro/logs/` | Záznamy služieb, automaticky rotované. Stiahnite ich cez **Aplikácia → Záznam**. |
| `/opt/uavcast-pro/recordings/` | Nahrávky kamery a záznamy telemetrie na internom úložisku (pokiaľ **Úložisko** nesmeruje na USB disk alebo iný priečinok). |
| `/opt/uavcast-pro/missions/` | Uložené misie. |
| `/opt/uavcast-pro/installer.log` | Záznam poslednej inštalácie. |
| `/etc/systemd/system/uavcast-web.service` | Služba webového rozhrania vrátane `SERVER_PORT`. |

## Možnosti inštalátora

Inštalátor je jeden príkaz. Spustite ho kedykoľvek znova na opravu alebo aktualizáciu inštalácie.

```bash
# Nainštaluje alebo aktualizuje na najnovšiu verziu
curl -fsSL https://install.uavmatrix.com | sudo bash

# Vypíše verzie dostupné pre architektúru tohto zariadenia
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Nainštaluje konkrétnu verziu
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Voľba | Význam |
| --- | --- |
| `-l` | Vypíše dostupné verzie pre túto architektúru (arm64 alebo amd64). |
| `-b <version>` | Nainštaluje túto verziu namiesto najnovšej. |

Inštalátor zistí architektúru a OS, nainštaluje systémové balíky, ZeroTier, Tailscale a balíky kamery, nastaví UART na Raspberry Pi, pripraví služby a spustí webové rozhranie. Jeho záznam je `/opt/uavcast-pro/installer.log`.

Aktualizovať môžete aj z webového rozhrania: **Aplikácia → Aktualizovať aplikáciu**, vyberte verziu v **Vyberte verziu na aktualizáciu** a potom **Aktualizovať teraz**.

## Body integrácie

UAVcast-Pro nemá verejné REST API. Na integráciu použite:

- **MAVLink cez UDP** na každý cieľ pozemnej stanice (predvolene port 14550), pre ľubovoľný softvér s podporou MAVLink.
- **Video** cez RTP/UDP (port 5600) alebo RTSP z dronu (port 8554). Pozrite [VLC a RTSP](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektory** na odosielanie vlastných hodnôt senzorov do toku MAVLink cez HTTP, UDP alebo sériový port. Pozrite [Injektory](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/sk/reference/services-and-files/

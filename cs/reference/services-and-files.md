# Služby, soubory a možnosti instalátoru

> Služby systemd, které UAVcast-Pro instaluje, kde uchovává databázi, logy a záznamy, možnosti instalátoru pro verze a užitečné příkazy přes SSH.

Pro práci se zařízením přes SSH: z jakých služeb se UAVcast-Pro skládá, kde jsou jeho soubory a jak nainstalovat konkrétní verzi.

## Služby

UAVcast-Pro běží jako sada služeb systemd. Každá se při selhání sama restartuje.

| Služba | Co dělá |
| --- | --- |
| `uavcast-web` | Webové rozhraní (Node.js). Naslouchá na portu 80, pokud jste nezměnili **Port serveru**. |
| `uavcast-factory` | API na pozadí: licence, modem, VPN, síť, logy, úložiště nahrávek a připojení k Fleet Manager. |
| `mavlink-manager` | Spojení s řídicí jednotkou a telemetrický router k pozemním stanicím. Startuje bez čekání na internet. |
| `uavcast-camera` | Záchyt z kamery, kódování H.264 a stream videa přes UDP. Startuje bez čekání na internet. |
| `mediamtx` | Media server pro náhled v prohlížeči, RTSP a nahrávání. |
| `uavcast-ntrip` | Klient NTRIP pro korekce RTK. |
| `uavcast-dns` | Aktualizátor dynamického DNS. |
| `redis-server` | Interní sběrnice zpráv, na které ostatní služby závisí. |
| `zerotier-one`, `tailscaled` | Klienti VPN, nainstalovaní instalátorem UAVcast-Pro. |

Užitečné příkazy:

```bash
sudo systemctl status uavcast-web            # běží?
sudo systemctl restart uavcast-camera        # restartovat jednu službu
journalctl -u mavlink-manager -f             # sledovat log služby živě
journalctl -u uavcast-web --since yesterday  # přečíst nedávnou historii
```

## Soubory a složky

Všechno je uloženo v `/opt/uavcast-pro`.

| Cesta | Obsah |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Databáze nastavení (SQLite). Zálohujte ji v **Aplikace → Databáze → Zálohovat databázi**. |
| `/opt/uavcast-pro/logs/` | Logy služeb, automaticky rotované. Stáhněte je v **Aplikace → Logování**. |
| `/opt/uavcast-pro/recordings/` | Záznamy z kamery a logy telemetrie na interním úložišti (pokud **Umístění úložiště** neukazuje na USB disk nebo jinou složku). |
| `/opt/uavcast-pro/missions/` | Uložené mise. |
| `/opt/uavcast-pro/installer.log` | Log poslední instalace. |
| `/etc/systemd/system/uavcast-web.service` | Služba webového rozhraní, včetně `SERVER_PORT`. |

## Možnosti instalátoru

Instalátor je jeden příkaz. Kdykoli ho můžete spustit znovu, aby opravil nebo aktualizoval instalaci.

```bash
# Nainstalujte nebo aktualizujte na nejnovější verzi
curl -fsSL https://install.uavmatrix.com | sudo bash

# Vypište verze dostupné pro architekturu tohoto zařízení
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Nainstalujte konkrétní verzi
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Přepínač | Význam |
| --- | --- |
| `-l` | Vypíše dostupné verze pro tuto architekturu (arm64 nebo amd64). |
| `-b <version>` | Nainstaluje tuto verzi místo nejnovější. |

Instalátor zjistí architekturu a systém, nainstaluje systémové balíčky, ZeroTier, Tailscale a balíčky kamery, nastaví UART na Raspberry Pi, připraví služby a spustí webové rozhraní. Jeho log je `/opt/uavcast-pro/installer.log`.

Aktualizovat můžete také z webového rozhraní: **Aplikace → Aktualizovat aplikaci**, vyberte verzi v **Vyberte verzi k aktualizaci** a pak **Aktualizovat nyní**.

## Body napojení

UAVcast-Pro nemá veřejné REST API. Pro napojení použijte:

- **MAVLink přes UDP** na každý cíl pozemní stanice (výchozí port 14550), pro libovolný software s podporou MAVLinku.
- **Video** přes RTP/UDP (port 5600) nebo RTSP z dronu (port 8554). Viz [VLC a RTSP](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektory**, které posílají hodnoty vašich senzorů do streamu MAVLink přes HTTP, UDP nebo sériově. Viz [Injektory](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/cs/reference/services-and-files/

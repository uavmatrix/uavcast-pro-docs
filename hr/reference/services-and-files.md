# Servisi, datoteke i opcije instalacijskog programa

> Systemd servisi koje UAVcast-Pro instalira, gdje čuva bazu podataka, zapise i snimke, opcije instalacijskog programa za verzije te korisne naredbe za SSH.

Ova stranica je za rad na uređaju preko SSH-a: koji servisi čine UAVcast-Pro, gdje su njegove datoteke i kako instalirati određenu verziju.

## Servisi

UAVcast-Pro radi kao skup systemd servisa. Svaki se sam ponovno pokrene ako zakaže.

| Servis | Što radi |
| --- | --- |
| `uavcast-web` | Web sučelje (Node.js). Sluša na portu 80, osim ako ste promijenili **Port poslužitelja**. |
| `uavcast-factory` | Pozadinski API: licenca, modem, VPN, mreža, zapisi, pohrana snimki i veza s Fleet Managerom. |
| `mavlink-manager` | Veza s kontrolerom leta i usmjerivač telemetrije prema zemaljskim stanicama. Pokreće se bez čekanja na internet. |
| `uavcast-camera` | Snimanje kamere, H.264 enkodiranje i UDP video tok. Pokreće se bez čekanja na internet. |
| `mediamtx` | Medijski poslužitelj za pregled u pregledniku, RTSP i snimke. |
| `uavcast-ntrip` | NTRIP klijent za RTK korekcije. |
| `uavcast-dns` | Program za ažuriranje dinamičkog DNS-a. |
| `redis-server` | Interna sabirnica poruka o kojoj ovise ostali servisi. |
| `zerotier-one`, `tailscaled` | VPN klijenti koje instalira instalacijski program UAVcast-Pro. |

Korisne naredbe:

```bash
sudo systemctl status uavcast-web            # radi li?
sudo systemctl restart uavcast-camera        # ponovno pokreni jedan servis
journalctl -u mavlink-manager -f             # prati zapise servisa uživo
journalctl -u uavcast-web --since yesterday  # pročitaj nedavnu povijest
```

## Datoteke i mape

Sve se nalazi pod `/opt/uavcast-pro`.

| Putanja | Sadržaj |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Baza podataka s postavkama (SQLite). Sigurnosnu kopiju napravite u **Aplikacija → Baza podataka → Sigurnosno kopiraj bazu podataka**. |
| `/opt/uavcast-pro/logs/` | Zapisi servisa, rotiraju se automatski. Preuzmite ih iz **Aplikacija → Zapisivanje**. |
| `/opt/uavcast-pro/recordings/` | Snimke kamere i zapisi telemetrije na unutarnjoj pohrani (osim ako **Mjesto pohrane** ne pokazuje na USB pogon ili drugu mapu). |
| `/opt/uavcast-pro/missions/` | Spremljene misije. |
| `/opt/uavcast-pro/installer.log` | Zapis zadnje instalacije. |
| `/etc/systemd/system/uavcast-web.service` | Servis web sučelja, uključujući `SERVER_PORT`. |

## Opcije instalacijskog programa

Instalacijski program je jedna naredba. Pokrenite je ponovno kad god želite popraviti ili ažurirati instalaciju.

```bash
# Instalacija ili ažuriranje na najnoviju verziju
curl -fsSL https://install.uavmatrix.com | sudo bash

# Popis verzija dostupnih za arhitekturu ovog uređaja
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Instalacija određene verzije
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Opcija | Značenje |
| --- | --- |
| `-l` | Popis dostupnih verzija za ovu arhitekturu (arm64 ili amd64). |
| `-b <version>` | Instalira tu verziju, a ne najnoviju. |

Instalacijski program sam prepoznaje arhitekturu i OS, instalira sistemske pakete, ZeroTier, Tailscale i pakete za kameru, konfigurira UART na Raspberry Pi-ju, postavlja servise i pokreće web sučelje. Njegov zapis je `/opt/uavcast-pro/installer.log`.

Aplikaciju možete ažurirati i iz web sučelja: otvorite **Aplikacija → Ažuriraj aplikaciju**, odaberite verziju u polju **Odaberite verziju za ažuriranje** i kliknite **Ažuriraj sada**.

## Integracija

UAVcast-Pro nema javni REST API. Za integraciju koristite:

- **MAVLink preko UDP-a** na svako odredište zemaljske stanice (zadano port 14550), za bilo koji softver koji podržava MAVLink.
- **Video** preko RTP/UDP-a (port 5600) ili RTSP-a s drona (port 8554). Vidi [VLC i RTSP](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektori** za slanje vlastitih senzorskih vrijednosti u MAVLink tok preko HTTP-a, UDP-a ili serijskog porta. Vidi [Injektori](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/hr/reference/services-and-files/

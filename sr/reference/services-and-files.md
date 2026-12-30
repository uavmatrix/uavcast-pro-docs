# Servisi, fajlovi i opcije instalacionog programa

> systemd servisi koje UAVcast-Pro instalira, gde čuva bazu, zapise i snimke, opcije instalacionog programa za verzije i korisne SSH komande.

Za rad na uređaju preko SSH-a: koji servisi čine UAVcast-Pro, gde su njegovi fajlovi i kako da instalirate određenu verziju.

## Servisi

UAVcast-Pro radi kao skup systemd servisa. Svaki se sam ponovo pokreće ako otkaže.

| Servis | Šta radi |
| --- | --- |
| `uavcast-web` | Veb-interfejs (Node.js). Sluša na portu 80, osim ako ste promenili **Port servera**. |
| `uavcast-factory` | Pozadinski API: licenca, modem, VPN, mreža, zapisi, skladište snimaka i veza sa aplikacijom Fleet Manager. |
| `mavlink-manager` | Veza sa kontrolerom leta i telemetrijski ruter ka zemaljskim stanicama. Pokreće se bez čekanja na internet. |
| `uavcast-camera` | Snimanje kamere, H.264 enkodiranje i UDP video strim. Pokreće se bez čekanja na internet. |
| `mediamtx` | Medijski server za pregled u pregledaču, RTSP i snimke. |
| `uavcast-ntrip` | NTRIP klijent za RTK korekcije. |
| `uavcast-dns` | Ažurator dinamičkog DNS-a. |
| `redis-server` | Interna magistrala poruka od koje zavise ostali servisi. |
| `zerotier-one`, `tailscaled` | VPN klijenti koje instalira UAVcast-Pro instalacioni program. |

Korisne komande:

```bash
sudo systemctl status uavcast-web            # Da li radi?
sudo systemctl restart uavcast-camera        # Ponovo pokreni jedan servis
journalctl -u mavlink-manager -f             # Prati zapis servisa uživo
journalctl -u uavcast-web --since yesterday  # Pročitaj skorašnju istoriju
```

## Fajlovi i fascikle

Sve se nalazi u `/opt/uavcast-pro`.

| Putanja | Sadržaj |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Baza podešavanja (SQLite). Napravite rezervnu kopiju u **Aplikacija → Baza podataka → Napravi rezervnu kopiju baze podataka**. |
| `/opt/uavcast-pro/logs/` | Zapisi servisa, automatski rotirani. Preuzmite ih iz **Aplikacija → Beleženje**. |
| `/opt/uavcast-pro/recordings/` | Snimci kamere i zapisi telemetrije na internom skladištu (osim ako **Lokacija skladišta** ne pokazuje na USB disk ili drugu fasciklu). |
| `/opt/uavcast-pro/missions/` | Sačuvane misije. |
| `/opt/uavcast-pro/installer.log` | Zapis poslednje instalacije. |
| `/etc/systemd/system/uavcast-web.service` | Servis veb-interfejsa, uključujući `SERVER_PORT`. |

## Opcije instalacionog programa

Instalacioni program je jedna komanda. Pokrenite je ponovo kad god želite da popravite ili ažurirate instalaciju.

```bash
# Instaliraj ili ažuriraj na najnoviju verziju
curl -fsSL https://install.uavmatrix.com | sudo bash

# Izlistaj verzije dostupne za arhitekturu ovog uređaja
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Instaliraj određenu verziju
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Opcija | Značenje |
| --- | --- |
| `-l` | Izlistava verzije dostupne za ovu arhitekturu (arm64 ili amd64). |
| `-b <version>` | Instalira tu verziju umesto najnovije. |

Instalacioni program prepoznaje arhitekturu i operativni sistem, instalira sistemske pakete, ZeroTier, Tailscale i pakete za kameru, podešava UART na Raspberry Pi-ju, postavlja servise i pokreće veb-interfejs. Njegov zapis je `/opt/uavcast-pro/installer.log`.

Ažurirati možete i iz veb-interfejsa: **Aplikacija → Ažuriraj aplikaciju**, izaberite verziju u **Izaberite verziju za ažuriranje**, pa **Ažuriraj sada**.

## Tačke povezivanja

UAVcast-Pro nema javni REST API. Za povezivanje sa njim koristite:

- **MAVLink preko UDP-a** do svakog odredišta zemaljske stanice (podrazumevano port 14550), za bilo koji softver koji podržava MAVLink.
- **Video** preko RTP/UDP-a (port 5600) ili RTSP-a sa drona (port 8554). Pogledajte [VLC i RTSP](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injektori** za slanje sopstvenih vrednosti senzora u MAVLink tok preko HTTP-a, UDP-a ili serijskog porta. Pogledajte [Injektori](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/sr/reference/services-and-files/

# Servicii, fișiere și opțiuni ale programului de instalare

> Serviciile systemd instalate de UAVcast-Pro, locul unde sunt baza de date, jurnalele și înregistrările, opțiunile de instalare pentru versiuni și comenzile SSH utile.

Pentru când lucrați pe dispozitiv prin SSH: ce servicii formează UAVcast-Pro, unde sunt fișierele și cum instalați o anumită versiune.

## Servicii

UAVcast-Pro rulează ca un set de servicii systemd. Fiecare se repornește singur dacă pică.

| Serviciu | Ce face |
| --- | --- |
| `uavcast-web` | Interfața web (Node.js). Ascultă pe portul 80, dacă nu ați schimbat **Port server**. |
| `uavcast-factory` | API de fundal: licența, modemul, VPN-ul, rețeaua, jurnalele, stocarea înregistrărilor și conexiunea cu Fleet Manager. |
| `mavlink-manager` | Legătura cu controlerul de zbor și routerul de telemetrie către stațiile la sol. Pornește fără să aștepte internetul. |
| `uavcast-camera` | Captura camerei, codificarea H.264 și fluxul video UDP. Pornește fără să aștepte internetul. |
| `mediamtx` | Server media pentru previzualizarea din browser, RTSP și înregistrări. |
| `uavcast-ntrip` | Client NTRIP pentru corecțiile RTK. |
| `uavcast-dns` | Actualizatorul DNS dinamic. |
| `redis-server` | Magistrala internă de mesaje de care depind celelalte servicii. |
| `zerotier-one`, `tailscaled` | Clienții VPN, instalați de programul de instalare UAVcast-Pro. |

Comenzi utile:

```bash
sudo systemctl status uavcast-web            # rulează?
sudo systemctl restart uavcast-camera        # repornește un singur serviciu
journalctl -u mavlink-manager -f             # urmărește jurnalul unui serviciu în timp real
journalctl -u uavcast-web --since yesterday  # citește istoricul recent
```

## Fișiere și foldere

Totul se află sub `/opt/uavcast-pro`.

| Cale | Conținut |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | Baza de date cu setările (SQLite). Faceți o copie de rezervă din **Aplicație → Bază de date → Fă backup bazei de date**. |
| `/opt/uavcast-pro/logs/` | Jurnalele serviciilor, rotite automat. Le descărcați din **Aplicație → Jurnalizare**. |
| `/opt/uavcast-pro/recordings/` | Înregistrările camerei și jurnalele de telemetrie din stocarea internă (dacă **Locația stocării** nu indică o unitate USB sau alt dosar). |
| `/opt/uavcast-pro/missions/` | Misiunile salvate. |
| `/opt/uavcast-pro/installer.log` | Jurnalul ultimei instalări. |
| `/etc/systemd/system/uavcast-web.service` | Serviciul interfeței web, inclusiv `SERVER_PORT`. |

## Opțiunile programului de instalare

Programul de instalare este o singură comandă. Rulați-o din nou oricând, ca să reparați sau să actualizați o instalare.

```bash
# Instalează sau actualizează la ultima versiune
curl -fsSL https://install.uavmatrix.com | sudo bash

# Listează versiunile disponibile pentru arhitectura acestui dispozitiv
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Instalează o versiune anume
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| Opțiune | Înseamnă |
| --- | --- |
| `-l` | Listează versiunile disponibile pentru această arhitectură (arm64 sau amd64). |
| `-b <version>` | Instalează acea versiune în locul celei mai noi. |

Programul de instalare detectează arhitectura și sistemul de operare, instalează pachetele de sistem, ZeroTier, Tailscale și pachetele camerei, configurează UART-ul Raspberry Pi, pornește serviciile și interfața web. Jurnalul său este `/opt/uavcast-pro/installer.log`.

Puteți actualiza și din interfața web: **Aplicație → Actualizează aplicația**, alegeți o versiune în **Selectează versiunea de actualizat**, apoi selectați **Actualizează acum**.

## Puncte de integrare

UAVcast-Pro nu are un API REST public. Pentru integrare, folosiți:

- **MAVLink peste UDP** către fiecare destinație de stație la sol (portul 14550 implicit), pentru orice software compatibil cu MAVLink.
- **Video** prin RTP/UDP (portul 5600) sau RTSP de pe dronă (portul 8554). Vezi [VLC și RTSP](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/vlc-and-rtsp/).
- **Injectori**, ca să trimiteți valorile dvs. de senzori în fluxul MAVLink, prin HTTP, UDP sau serial. Vezi [Injectori](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/injectors/).

Source: https://docs.uavmatrix.com/ro/reference/services-and-files/

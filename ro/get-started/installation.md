# Instalați UAVcast-Pro

> Instalați UAVcast-Pro cu o singură comandă pe Raspberry Pi OS, Debian sau Ubuntu pe 64 de biți (arm64 sau amd64), apoi deschideți interfața web și creați un utilizator administrator.

Instalați dintr-o singură comandă

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Rulați-o pe calculatorul companion (Raspberry Pi OS pe 64 de biți, Debian sau Ubuntu, cu internet). Pașii de mai jos explică ce face și cum pregătiți dispozitivul.

> Aveți nevoie de o licență UAVcast-Pro ca să activați drona. Cumpărați una din magazinul UAVmatrix.
>
> [Cumpărați UAVcast-Pro](https://uavmatrix.com/ro/checkout) · [Vedeți planurile și prețurile](https://uavmatrix.com/ro/products)

UAVcast-Pro se instalează cu o singură comandă pe orice sistem Linux pe 64 de biți, bazat pe Debian: Raspberry Pi OS, Debian sau Ubuntu, pe arm64 sau amd64. Programul de instalare descarcă ultima versiune, instalează dependențele și serviciile și afișează adresa interfeței web la final. Durează aproximativ 10 minute, sau aproximativ 30 de minute pe Raspberry Pi Zero 2 W, 2 sau 3.

## Înainte de a începe

- Un sistem pe 64 de biți pe calculatorul companion. Verificați cu `uname -m`: trebuie să afișeze `aarch64` sau `x86_64`.
- Cel puțin 500 MB liberi pe discul principal (`df -h /`).
- Acces la internet pe dispozitiv în timpul instalării.
- Acces SSH sau tastatură și ecran la dispozitiv, și un utilizator cu drepturi `sudo`.

## Pasul 1: Scrieți sistemul de operare pe card

**Raspberry Pi**

1. Deschideți [Raspberry Pi Imager](https://www.raspberrypi.com/software/) și alegeți modelul Pi-ului.
2. Alegeți **Raspberry Pi OS (64-bit)**. Versiunea **Lite** este suficientă și lasă mai mult procesor pentru video.
3. Deschideți setările de personalizare a sistemului de operare. Setați un nume de gazdă, un nume de utilizator și o parolă, rețeaua Wi-Fi și țara, apoi activați SSH.
4. Scrieți cardul, puneți-l în Pi și porniți-l.

Ubuntu Server pe 64 de biți pentru Raspberry Pi funcționează și el.

**Alte plăci arm64**

Scrieți imaginea de 64 de biți Ubuntu sau Debian a producătorului (de exemplu, Ubuntu din JetPack pe NVIDIA Jetson), terminați configurarea de la prima pornire și activați SSH.

Plăcile arm64 care nu sunt Raspberry Pi necesită UAVcast-Pro 6.5.3 sau mai nou; programele de instalare mai vechi se opresc cu mesajul *Device is not a Raspberry Pi*.

**PC x86-64**

Instalați un Debian sau un Ubuntu pe 64 de biți (Server sau Desktop). Programul de instalare nu verifică versiunea lansării, așa că folosiți o versiune actuală și suportată, de exemplu Ubuntu 22.04 LTS sau mai nouă.

Apoi conectați-vă prin SSH și actualizați sistemul:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Pasul 2: Rulați programul de instalare

Pe dronă:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Programul de instalare:

1. Detectează arhitectura și descarcă versiunea potrivită în `/opt/uavcast-pro`.
2. Instalează pachetele de sistem de care are nevoie: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python și altele.
3. Pe Raspberry Pi, eliberează UART-ul GPIO pentru controlerul de zbor (scoate consola serială din `cmdline.txt`, mută Bluetooth de pe UART) și mărește zona de memorie a camerei pentru configurațiile cu două camere. Fișierele originale `config.txt` și `cmdline.txt` sunt salvate întâi.
4. Instalează ZeroTier, Tailscale, mavlink-router și MediaMTX.
5. Instalează și pornește serviciile UAVcast-Pro.
6. Verifică prezența uneltelor principale și afișează adresa web.

La final vedeți:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Reporniți dispozitivul ca modificările pentru UART și cameră să intre în vigoare:

```bash
sudo reboot
```

> **Lăsați plăcile lente să termine**
>
> Pe un Pi Zero 2 W, bara de progres poate sta pe loc câteva minute cât timp apt lucrează. Nu porniți o a doua instalare: programul de instalare refuză să ruleze de două ori, iar o a doua copie doar încetinește prima. Jurnalul complet este în `/opt/uavcast-pro/installer.log`.

### Instalați o versiune anume

Listați versiunile disponibile pentru arhitectura dvs.:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Instalați una dintre ele cu `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Puteți schimba versiunea și mai târziu din interfața web. Vezi [Actualizarea UAVcast-Pro](https://docs.uavmatrix.com/ro/get-started/updating/).

## Pasul 3: Deschideți interfața web

Pe un calculator din aceeași rețea, deschideți un browser și mergeți la adresa afișată de programul de instalare, de exemplu `http://192.168.1.50`. Interfața web rulează pe portul **80**.

Dacă nu știți adresa:

- Încercați numele de gazdă setat în Raspberry Pi Imager, de exemplu `http://raspberrypi.local`. Este nevoie de mDNS, care funcționează în majoritatea rețelelor de acasă și pe macOS, Linux și Windows 10 sau mai nou.
- Căutați dispozitivul în lista clienților conectați din routerul dvs.
- Pe dispozitiv, rulați `hostname -I`.

Prima pagină pe care o vedeți este **Aplicație**, pentru că UAVcast-Pro nu are încă licență. Bara laterală rămâne estompată (*Funcția necesită licență*) până când dispozitivul primește licență.

## Pasul 4: Activați licența

În **Aplicație → Manager de licențe**, lipiți cheia în **Introdu cheia de licență** și selectați **Validează**. Dispozitivul are nevoie de internet pentru asta. Procesul complet, locurile pentru dispozitive și mutarea unei licențe sunt descrise în [Licență și activare](https://docs.uavmatrix.com/ro/get-started/license-activation/).

## Pasul 5: Creați un utilizator administrator

O instalare nouă nu are **niciun utilizator și nicio autentificare**: oricine poate ajunge la interfața web are acces complet de administrator. Creați un cont de administrator înainte ca drona să ajungă pe o rețea comună sau pe internet.

1. Mergeți la **Utilizatori** din bara laterală (sub **Administrare**).
2. Selectați **Adaugă utilizator**.
3. Introduceți un **Nume de utilizator** (cel puțin 3 caractere) și o **Parolă** (cel puțin 6 caractere). Primul utilizator este întotdeauna **Administrator**.
4. Selectați **Creează utilizator**.

De acum, interfața web cere autentificare. Sesiunile durează 7 zile. Pentru conturi doar cu citire, vezi [Utilizatori și acces](https://docs.uavmatrix.com/ro/uavcast-pro/users/).

## Ce se instalează

| Element | Locație |
| --- | --- |
| Aplicația, fișierele binare, baza de date (`uavcast.db`), jurnalele | `/opt/uavcast-pro` |
| Jurnalul de instalare | `/opt/uavcast-pro/installer.log` |
| Servicii systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Configurația routerului MAVLink | `/etc/mavlink-router/main.conf` (generată de UAVcast-Pro, nu o editați) |

Verificați că serviciul web rulează:

```bash
sudo systemctl status uavcast-web
```

## Dezinstalare

Programul de instalare are un mod de dezinstalare. Oprește și elimină toate serviciile UAVcast-Pro, baza de date cu setările și fișierele programului din `/opt/uavcast-pro`, și șterge complet ZeroTier, Tailscale și Redis, dacă le-a instalat UAVcast-Pro. Pachetele generale, precum NetworkManager, ModemManager și GStreamer, rămân.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Din UAVcast-Pro 6.5.3, înregistrările de zbor din `/opt/uavcast-pro/recordings` sunt păstrate. Adăugați `--delete-recordings` ca să le ștergeți și pe ele, sau `--purge-deps` ca să eliminați și ZeroTier, Tailscale și Redis instalate înainte de UAVcast-Pro. În versiunile mai vechi, dezinstalarea șterge tot folderul `/opt/uavcast-pro`, inclusiv înregistrările, așa că copiați întâi înregistrările pe care vreți să le păstrați.

> **Anulați întâi înregistrarea licenței**
>
> Dezinstalarea nu eliberează locul din licență. Anulați înregistrarea dispozitivului în **Aplicație → Manager de licențe** înainte să îl ștergeți, altfel nu puteți elibera locul decât cu un alt dispozitiv. Vezi [Licență și activare](https://docs.uavmatrix.com/ro/get-started/license-activation/#unregister-a-device).

## Trecerea de la UAVcast-Pro 4.x sau 5.x

Versiunea 6 este o rescriere completă și nu poate importa setările din 4.x sau 5.x. Notați setările stației la sol, ale camerei și ale modemului, scrieți pe un card un sistem de operare nou, pe 64 de biți, și instalați versiunea 6.

Dacă programul de instalare raportează *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, eliminați-o întâi. Asta șterge setările vechi:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Dacă instalarea eșuează

| Mesaj sau simptom | Soluție |
| --- | --- |
| *No installation candidate for … found!* | Sistemul de operare este pe 32 de biți, sau arhitectura nu este acceptată. Verificați cu `uname -m` și scrieți din nou un sistem pe 64 de biți. |
| *Not enough free space. … need 500MB* | Eliberați spațiu sau folosiți un card mai mare. |
| *Another process is currently using the system package manager* | Rulează o actualizare automată. Așteptați câteva minute și rulați din nou programul de instalare. |
| *Another installer is already running* | Lăsați prima instalare să termine. |
| *Installation completed with errors* cu un ✗ roșu | Rulați din nou programul de instalare. Dacă se repetă, trimiteți `/opt/uavcast-pro/installer.log` la [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Pagina web nu se deschide | Verificați `sudo systemctl status uavcast-web`, încercați IP-ul în loc de numele de gazdă și asigurați-vă că nimic altceva nu folosește portul 80. |

Mai multe soluții: [Instalarea eșuează](https://docs.uavmatrix.com/ro/troubleshooting/installation-fails/) și [Interfața web nu se deschide](https://docs.uavmatrix.com/ro/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/ro/get-started/installation/

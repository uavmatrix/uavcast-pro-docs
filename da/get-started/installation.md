# Installér UAVcast-Pro

> Installér UAVcast-Pro med én kommando på et 64-bit Raspberry Pi OS, Debian eller Ubuntu (arm64 eller amd64), åbn webgrænsefladen og opret en administrator.

Installér med én kommando

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Kør den på companion-computeren (64-bit Raspberry Pi OS, Debian eller Ubuntu, med internet). Trinene nedenfor forklarer, hvad den gør, og hvordan du forbereder enheden.

> Du skal bruge en UAVcast-Pro-licens for at aktivere dronen. Køb en i UAVmatrix-butikken.
>
> [Køb UAVcast-Pro](https://uavmatrix.com/da/checkout) · [Se planer og priser](https://uavmatrix.com/da/products)

UAVcast-Pro installeres med én kommando på ethvert 64-bit, Debian-baseret Linux-system: Raspberry Pi OS, Debian eller Ubuntu, på arm64 eller amd64. Installationsprogrammet henter den nyeste udgivelse, installerer dens afhængigheder og tjenester og skriver adressen til webgrænsefladen, når det er færdigt. Det tager ca. 10 minutter, eller ca. 30 minutter på en Raspberry Pi Zero 2 W, 2 eller 3.

## Før du begynder

- Et 64-bit OS på companion-computeren. Tjek med `uname -m`: der skal stå `aarch64` eller `x86_64`.
- Mindst 500 MB ledig plads på rodisken (`df -h /`).
- Internetadgang på enheden under installationen.
- SSH eller et tastatur og en skærm på enheden, og en bruger med `sudo`-rettigheder.

## Trin 1: Flash operativsystemet

**Raspberry Pi**

1. Åbn [Raspberry Pi Imager](https://www.raspberrypi.com/software/) og vælg din Pi-model.
2. Vælg **Raspberry Pi OS (64-bit)**. **Lite**-versionen er nok og efterlader mere CPU til video.
3. Åbn indstillingerne for OS-tilpasning. Angiv et værtsnavn, et brugernavn og en adgangskode, dit Wi-Fi-netværk og land, og aktivér SSH.
4. Skriv kortet, sæt det i Pi'en, og tænd for den.

Ubuntu Server 64-bit til Raspberry Pi virker også.

**Andre arm64-kort**

Flash leverandørens 64-bit Ubuntu- eller Debian-image (for eksempel JetPacks Ubuntu til NVIDIA Jetson), gennemfør den første opstartsopsætning, og aktivér SSH.

Arm64-kort, der ikke er en Raspberry Pi, kræver UAVcast-Pro 6.5.3 eller nyere; ældre installationsprogrammer stopper med *Device is not a Raspberry Pi*.

**x86-64-pc**

Installér en 64-bit Debian eller Ubuntu (Server eller Desktop). Installationsprogrammet kontrollerer ikke udgivelsesversionen, så brug en aktuel, understøttet udgivelse, for eksempel Ubuntu 22.04 LTS eller nyere.

Log derefter ind over SSH og opdater systemet:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Trin 2: Kør installationsprogrammet

På dronen:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Installationsprogrammet:

1. Registrerer arkitekturen og henter den matchende udgivelse til `/opt/uavcast-pro`.
2. Installerer de systempakker, det har brug for: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python med flere.
3. På en Raspberry Pi frigør det GPIO-UART'en til flycontrolleren (fjerner den serielle konsol fra `cmdline.txt` og flytter Bluetooth væk fra UART'en) og hæver kameraets hukommelsespulje til opsætninger med to kameraer. Dine oprindelige `config.txt` og `cmdline.txt` sikkerhedskopieres først.
4. Installerer ZeroTier, Tailscale, mavlink-router og MediaMTX.
5. Installerer og starter UAVcast-Pro-tjenesterne.
6. Kontrollerer, at de vigtigste værktøjer er til stede, og skriver webadressen.

Når den er færdig, ser du:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Genstart enheden, så ændringerne af UART og kamera træder i kraft:

```bash
sudo reboot
```

> **Lad langsomme kort blive færdige**
>
> På en Pi Zero 2 W kan statuslinjen stå stille i flere minutter, mens apt arbejder. Start ikke en ny installation: installationsprogrammet nægter at køre to gange, og en ekstra kopi bremser kun den første ned. Den fulde log ligger i `/opt/uavcast-pro/installer.log`.

### Installér en bestemt version

Vis de versioner, der findes til din arkitektur:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Installér en af dem med `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Du kan også skifte version senere fra webgrænsefladen. Se [Opdatering](https://docs.uavmatrix.com/da/get-started/updating/).

## Trin 3: Åbn webgrænsefladen

Åbn en browser på en computer på samme netværk, og gå til den adresse, installationsprogrammet skrev, for eksempel `http://192.168.1.50`. Webgrænsefladen kører på port **80**.

Kender du ikke adressen:

- Prøv det værtsnavn, du angav i Raspberry Pi Imager, for eksempel `http://raspberrypi.local`. Det kræver mDNS, som virker på de fleste hjemmenetværk og på macOS, Linux og Windows 10 eller nyere.
- Find enheden i din routers liste over tilsluttede klienter.
- Kør `hostname -I` på enheden.

Den første side, du ser, er **Applikation**, fordi UAVcast-Pro endnu ikke har en licens. Sidepanelet forbliver nedtonet (*Funktionen kræver licens*), indtil enheden er licenseret.

## Trin 4: Aktivér din licens

Under **Applikation → Licensadministration** indsætter du din nøgle i **Indtast licensnøgle** og vælger **Validér**. Enheden skal have internetadgang til dette. Hele forløbet, enhedspladserne og flytning af en licens er beskrevet i [Licens og aktivering](https://docs.uavmatrix.com/da/get-started/license-activation/).

## Trin 5: Opret en administrator

En ny installation har **ingen brugere og intet login**: alle, der kan nå webgrænsefladen, har fuld administratoradgang. Opret en administratorkonto, før dronen kommer på et delt netværk eller på internettet.

1. Gå til **Brugere** i sidepanelet (under **Administration**).
2. Vælg **Tilføj bruger**.
3. Indtast et **Brugernavn** (mindst 3 tegn) og en **Adgangskode** (mindst 6 tegn). Den første bruger er altid **Administrator**.
4. Vælg **Opret bruger**.

Fra nu af beder webgrænsefladen om et login. Sessioner varer 7 dage. Se [Brugere og adgang](https://docs.uavmatrix.com/da/uavcast-pro/users/) for konti med kun visningsadgang.

## Hvad der installeres

| Element | Placering |
| --- | --- |
| Applikation, programmer, database (`uavcast.db`), logfiler | `/opt/uavcast-pro` |
| Installationslog | `/opt/uavcast-pro/installer.log` |
| systemd-tjenester | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| MAVLink-routerens konfiguration | `/etc/mavlink-router/main.conf` (genereret af UAVcast-Pro, redigér den ikke) |

Kontrollér, at webtjenesten kører:

```bash
sudo systemctl status uavcast-web
```

## Afinstallation

Installationsprogrammet har en afinstallationstilstand. Den stopper og fjerner alle UAVcast-Pro-tjenester, indstillingsdatabasen og programfilerne i `/opt/uavcast-pro`, og den fjerner ZeroTier, Tailscale og Redis, hvis UAVcast-Pro installerede dem. Almindelige pakker som NetworkManager, ModemManager og GStreamer bliver.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Fra UAVcast-Pro 6.5.3 beholdes flyoptagelser i `/opt/uavcast-pro/recordings`. Tilføj `--delete-recordings` for også at fjerne dem, eller `--purge-deps` for også at fjerne ZeroTier, Tailscale og Redis, som var installeret, før UAVcast-Pro blev sat op. I tidligere versioner sletter afinstallation hele mappen `/opt/uavcast-pro`, også optagelserne, så kopiér de optagelser, du vil beholde, først.

> **Afregistrer licensen først**
>
> Afinstallation frigiver ikke licenspladsen. Afregistrer enheden under **Applikation → Licensadministration**, før du rydder den, ellers kan du ikke frigøre pladsen uden en anden enhed. Se [Licens og aktivering](https://docs.uavmatrix.com/da/get-started/license-activation/#unregister-a-device).

## Opgradering fra UAVcast-Pro 4.x eller 5.x

Version 6 er en fuldstændig omskrivning og kan ikke importere indstillinger fra 4.x eller 5.x. Skriv dine indstillinger for jordstation, kamera og modem ned, flash et nyt 64-bit OS, og installér version 6.

Hvis installationsprogrammet melder *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, skal du fjerne den først. Det sletter de gamle indstillinger:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Hvis installationen fejler

| Besked eller symptom | Løsning |
| --- | --- |
| *No installation candidate for … found!* | OS'et er 32-bit, eller arkitekturen understøttes ikke. Tjek `uname -m`, og flash et 64-bit image igen. |
| *Not enough free space. … need 500MB* | Frigør plads, eller brug et større kort. |
| *Another process is currently using the system package manager* | En automatisk opdatering kører. Vent nogle minutter, og kør installationsprogrammet igen. |
| *Another installer is already running* | Lad den første færdiggøre. |
| *Installation completed with errors* med et rødt ✗ | Kør installationsprogrammet igen. Gentager fejlen sig, så send `/opt/uavcast-pro/installer.log` til [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Websiden indlæses ikke | Tjek `sudo systemctl status uavcast-web`, prøv IP-adressen i stedet for værtsnavnet, og sørg for, at intet andet bruger port 80. |

Flere løsninger: [Installation fejler](https://docs.uavmatrix.com/da/troubleshooting/installation-fails/) og [Webgrænsefladen åbner ikke](https://docs.uavmatrix.com/da/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/da/get-started/installation/

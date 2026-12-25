# Installer UAVcast-Pro

> Installer UAVcast-Pro med én kommando på 64-bit Raspberry Pi OS, Debian eller Ubuntu (arm64 eller amd64), åpne nettgrensesnittet og opprett en administratorbruker.

Installer med én kommando

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Kjør den på følgedatamaskinen (64-bit Raspberry Pi OS, Debian eller Ubuntu, med internett). Trinnene under forklarer hva den gjør og hvordan du klargjør enheten.

> Du trenger en UAVcast-Pro-lisens for å aktivere dronen. Kjøp en i UAVmatrix-butikken.
>
> [Kjøp UAVcast-Pro](https://uavmatrix.com/nb/checkout) · [Se planer og priser](https://uavmatrix.com/nb/products)

UAVcast-Pro installeres med én kommando på alle 64-bit, Debian-baserte Linux-systemer: Raspberry Pi OS, Debian eller Ubuntu, på arm64 eller amd64. Installasjonsprogrammet laster ned den nyeste utgivelsen, installerer avhengighetene og tjenestene, og skriver ut adressen til nettgrensesnittet når det er ferdig. Det tar omtrent 10 minutter, eller omtrent 30 minutter på en Raspberry Pi Zero 2 W, 2 eller 3.

## Før du begynner

- Et 64-bit OS på følgedatamaskinen. Sjekk med `uname -m`: det må skrive ut `aarch64` eller `x86_64`.
- Minst 500 MB ledig på rotdisken (`df -h /`).
- Internettilgang på enheten under installasjonen.
- SSH, eller tastatur og skjerm på enheten, og en bruker med `sudo`-rettigheter.

## Steg 1: Skriv operativsystemet til kortet

**Raspberry Pi**

1. Åpne [Raspberry Pi Imager](https://www.raspberrypi.com/software/) og velg Pi-modellen din.
2. Velg **Raspberry Pi OS (64-bit)**. **Lite**-versjonen er nok og gir mer CPU-kraft til video.
3. Åpne innstillingene for OS-tilpasning. Angi vertsnavn, brukernavn og passord, Wi-Fi-nettverk og land, og slå på SSH.
4. Skriv avbildningen til kortet, sett det i Pi-en og slå på strømmen.

Ubuntu Server 64-bit for Raspberry Pi fungerer også.

**Andre arm64-kort**

Skriv leverandørens 64-bit Ubuntu- eller Debian-avbildning til kortet (for eksempel JetPacks Ubuntu på NVIDIA Jetson), fullfør oppsettet ved første oppstart og slå på SSH.

Arm64-kort som ikke er en Raspberry Pi, trenger UAVcast-Pro 6.5.3 eller nyere. Eldre installasjonsprogrammer stopper med *Device is not a Raspberry Pi*.

**x86-64-PC**

Installer en 64-bit Debian eller Ubuntu (Server eller Desktop). Installasjonsprogrammet sjekker ikke versjonsnummeret, så bruk en aktuell, støttet utgave, for eksempel Ubuntu 22.04 LTS eller nyere.

Logg deretter inn over SSH og oppdater systemet:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Steg 2: Kjør installasjonsprogrammet

På dronen:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Installasjonsprogrammet:

1. Finner arkitekturen og laster ned den tilsvarende utgivelsen til `/opt/uavcast-pro`.
2. Installerer systempakkene det trenger: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python med flere.
3. På en Raspberry Pi frigjør det GPIO-UART-en for flykontrolleren (fjerner seriell innloggingskonsoll fra `cmdline.txt` og flytter Bluetooth bort fra UART-en), og øker minnepoolen for kamera for oppsett med to kameraer. De opprinnelige filene `config.txt` og `cmdline.txt` sikkerhetskopieres først.
4. Installerer ZeroTier, Tailscale, mavlink-router og MediaMTX.
5. Installerer og starter UAVcast-Pro-tjenestene.
6. Sjekker at de viktigste verktøyene finnes, og skriver ut webadressen.

Når det er ferdig, ser du:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Start enheten på nytt, slik at UART- og kameraendringene trer i kraft:

```bash
sudo reboot
```

> **La trege kort bli ferdige**
>
> På en Pi Zero 2 W kan fremdriftslinjen stå stille i flere minutter mens apt jobber. Ikke start en ny installasjon: installasjonsprogrammet nekter å kjøre to ganger, og en ekstra kopi bremser bare den første ned. Hele loggen ligger i `/opt/uavcast-pro/installer.log`.

### Installer en bestemt versjon

List opp versjonene som finnes for arkitekturen din:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Installer en av dem med `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Du kan også bytte versjon senere i nettgrensesnittet. Se [Oppdater UAVcast-Pro](https://docs.uavmatrix.com/nb/get-started/updating/).

## Steg 3: Åpne nettgrensesnittet

På en datamaskin på samme nettverk åpner du en nettleser og går til adressen installasjonsprogrammet skrev ut, for eksempel `http://192.168.1.50`. Nettgrensesnittet kjører på port **80**.

Hvis du ikke vet adressen:

- Prøv vertsnavnet du satte i Raspberry Pi Imager, for eksempel `http://raspberrypi.local`. Dette krever mDNS, som fungerer på de fleste hjemmenettverk og på macOS, Linux og Windows 10 eller nyere.
- Se etter enheten i listen over tilkoblede klienter i ruteren din.
- Kjør `hostname -I` på enheten.

Den første siden du ser, er **Applikasjon**, fordi UAVcast-Pro ennå ikke har en lisens. Sidepanelet forblir grått (*Funksjonen krever lisens*) til enheten er lisensiert.

## Steg 4: Aktiver lisensen din

Under **Applikasjon → Lisensbehandler** limer du inn nøkkelen din i **Skriv inn lisensnøkkel** og velger **Valider**. Enheten trenger internettilgang til dette. Hele flyten, enhetsplassene og hvordan du flytter en lisens, er beskrevet i [Lisens og aktivering](https://docs.uavmatrix.com/nb/get-started/license-activation/).

## Steg 5: Opprett en administratorbruker

En ny installasjon har **ingen brukere og ingen innlogging**: alle som kan nå nettgrensesnittet, har full administratortilgang. Opprett en administratorkonto før dronen kobles til et delt nettverk eller til internett.

1. Gå til **Brukere** i sidepanelet (under **Administrasjon**).
2. Velg **Legg til bruker**.
3. Skriv inn et **Brukernavn** (minst 3 tegn) og et **Passord** (minst 6 tegn). Den første brukeren er alltid **Administrator**.
4. Velg **Opprett bruker**.

Fra nå av ber nettgrensesnittet om innlogging. Øktene varer i 7 dager. Se [Brukere og tilgang](https://docs.uavmatrix.com/nb/uavcast-pro/users/) for kontoer med kun lesetilgang.

## Hva som installeres

| Element | Plassering |
| --- | --- |
| Applikasjon, binærfiler, database (`uavcast.db`), logger | `/opt/uavcast-pro` |
| Installasjonslogg | `/opt/uavcast-pro/installer.log` |
| systemd-tjenester | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| MAVLink-routerkonfigurasjon | `/etc/mavlink-router/main.conf` (generert av UAVcast-Pro, ikke rediger den) |

Sjekk at webtjenesten kjører:

```bash
sudo systemctl status uavcast-web
```

## Avinstaller

Installasjonsprogrammet har en avinstalleringsmodus. Den stopper og fjerner alle UAVcast-Pro-tjenestene, innstillingsdatabasen og programfilene i `/opt/uavcast-pro`, og fjerner ZeroTier, Tailscale og Redis hvis UAVcast-Pro installerte dem. Vanlige pakker som NetworkManager, ModemManager og GStreamer blir liggende.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Fra UAVcast-Pro 6.5.3 beholdes flyopptak i `/opt/uavcast-pro/recordings`. Legg til `--delete-recordings` for å fjerne dem også, eller `--purge-deps` for også å fjerne ZeroTier, Tailscale og Redis som ble installert før UAVcast-Pro. I eldre versjoner sletter avinstallering hele mappen `/opt/uavcast-pro`, med opptakene, så kopier opptak du vil beholde først.

> **Avregistrer lisensen først**
>
> Avinstallering frigjør ikke lisensplassen. Avregistrer enheten under **Applikasjon → Lisensbehandler** før du tørker den, ellers kan du bare frigjøre plassen med en annen enhet. Se [Lisens og aktivering](https://docs.uavmatrix.com/nb/get-started/license-activation/#unregister-a-device).

## Oppgradering fra UAVcast-Pro 4.x eller 5.x

Versjon 6 er en fullstendig omskriving og kan ikke importere innstillinger fra 4.x eller 5.x. Skriv ned innstillingene for bakkestasjon, kamera og modem, skriv et nytt 64-bit OS til kortet og installer versjon 6.

Hvis installasjonsprogrammet melder *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, fjerner du den gamle versjonen først. Dette sletter de gamle innstillingene:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Hvis installasjonen mislykkes

| Melding eller symptom | Løsning |
| --- | --- |
| *No installation candidate for … found!* | OS-et er 32-bit, eller arkitekturen støttes ikke. Sjekk `uname -m` og skriv et 64-bit image til kortet på nytt. |
| *Not enough free space. … need 500MB* | Frigjør plass, eller bruk et større kort. |
| *Another process is currently using the system package manager* | En automatisk oppdatering kjører. Vent noen minutter og kjør installasjonsprogrammet på nytt. |
| *Another installer is already running* | La den første installasjonen bli ferdig. |
| *Installation completed with errors* med rød ✗ | Kjør installasjonsprogrammet på nytt. Hvis det gjentar seg, send `/opt/uavcast-pro/installer.log` til [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Nettsiden laster ikke | Sjekk `sudo systemctl status uavcast-web`, prøv IP-adressen i stedet for vertsnavnet, og sjekk at ingenting annet bruker port 80. |

Flere løsninger: [Installasjonen mislykkes](https://docs.uavmatrix.com/nb/troubleshooting/installation-fails/) og [Nettgrensesnittet åpnes ikke](https://docs.uavmatrix.com/nb/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/nb/get-started/installation/

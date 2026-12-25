# Installera UAVcast-Pro

> Installera UAVcast-Pro med ett kommando på 64-bitars Raspberry Pi OS, Debian eller Ubuntu (arm64 eller amd64). Öppna sedan webbgränssnittet och skapa en adminanvändare.

Installera med ett kommando

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Kör det på följedatorn (64-bitars Raspberry Pi OS, Debian eller Ubuntu, med internet). Stegen nedan förklarar vad det gör och hur du förbereder enheten.

> Du behöver en UAVcast-Pro-licens för att aktivera drönaren. Köp en i UAVmatrix-butiken.
>
> [Köp UAVcast-Pro](https://uavmatrix.com/sv/checkout) · [Se abonnemang och priser](https://uavmatrix.com/sv/products)

UAVcast-Pro installeras med ett kommando på alla 64-bitars Debian-baserade Linux-system: Raspberry Pi OS, Debian eller Ubuntu, på arm64 eller amd64. Installationsprogrammet laddar ner den senaste utgåvan, installerar dess beroenden och tjänster och skriver ut adressen till webbgränssnittet när det är klart. Det tar cirka 10 minuter, eller cirka 30 minuter på en Raspberry Pi Zero 2 W, 2 eller 3.

## Innan du börjar

- Ett 64-bitars OS på följedatorn. Kontrollera med `uname -m`: det ska skriva ut `aarch64` eller `x86_64`.
- Minst 500 MB ledigt på rotdisken (`df -h /`).
- Internetåtkomst på enheten under installationen.
- SSH eller tangentbord och skärm på enheten, samt en användare med `sudo`-rättigheter.

## Steg 1: Flasha operativsystemet

**Raspberry Pi**

1. Öppna [Raspberry Pi Imager](https://www.raspberrypi.com/software/) och välj din Pi-modell.
2. Välj **Raspberry Pi OS (64-bit)**. Versionen **Lite** räcker och lämnar mer processorkraft åt video.
3. Öppna inställningarna för OS-anpassning. Ange ett värdnamn, ett användarnamn och lösenord, ditt Wi-Fi-nätverk och land, och aktivera SSH.
4. Skriv avbildningen till kortet, sätt in det i Pi:n och slå på strömmen.

Ubuntu Server 64-bit för Raspberry Pi fungerar också.

**Andra arm64-kort**

Skriv tillverkarens 64-bitars Ubuntu- eller Debian-avbildning (till exempel JetPacks Ubuntu på NVIDIA Jetson), slutför installationen vid första start och aktivera SSH.

Arm64-kort som inte är en Raspberry Pi kräver UAVcast-Pro 6.5.3 eller senare. Äldre installationsprogram avbryter med *Device is not a Raspberry Pi*.

**x86-64-dator**

Installera en 64-bitars Debian eller Ubuntu (Server eller Desktop). Installationsprogrammet kontrollerar inte versionen, så använd en aktuell, supportad version, till exempel Ubuntu 22.04 LTS eller nyare.

Logga sedan in med SSH och uppdatera systemet:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Steg 2: Kör installationsprogrammet

På drönaren:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Installationsprogrammet:

1. Identifierar arkitekturen och laddar ner motsvarande version till `/opt/uavcast-pro`.
2. Installerar de systempaket som behövs: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python med mera.
3. På en Raspberry Pi frigör den GPIO-UART:en för flygkontrollen (tar bort seriekonsolen från `cmdline.txt` och flyttar Bluetooth bort från UART:en) och höjer kamerans minnespool för uppsättningar med två kameror. Dina ursprungliga `config.txt` och `cmdline.txt` säkerhetskopieras först.
4. Installerar ZeroTier, Tailscale, mavlink-router och MediaMTX.
5. Installerar och startar UAVcast-Pro-tjänsterna.
6. Kontrollerar att de viktiga verktygen finns och skriver ut webbadressen.

När den är klar ser du:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Starta om så att ändringarna av UART och kamera börjar gälla:

```bash
sudo reboot
```

> **Låt långsamma kort bli klara**
>
> På en Pi Zero 2 W kan förloppsindikatorn stå still i flera minuter medan apt arbetar. Starta inte en andra installation: installationsprogrammet vägrar köra två gånger, och en andra kopia gör bara den första långsammare. Hela loggen finns i `/opt/uavcast-pro/installer.log`.

### Installera en viss version

Lista versionerna som finns för din arkitektur:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Installera en av dem med `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Du kan också byta version senare från webbgränssnittet. Se [Uppdatera UAVcast-Pro](https://docs.uavmatrix.com/sv/get-started/updating/).

## Steg 3: Öppna webbgränssnittet

Öppna en webbläsare på en dator i samma nätverk och gå till adressen som installationsprogrammet skrev ut, till exempel `http://192.168.1.50`. Webbgränssnittet körs på port **80**.

Om du inte vet adressen:

- Testa värdnamnet du angav i Raspberry Pi Imager, till exempel `http://raspberrypi.local`. Det kräver mDNS, som fungerar i de flesta hemnätverk och på macOS, Linux och Windows 10 eller nyare.
- Leta efter enheten i routerns lista över anslutna klienter.
- Kör `hostname -I` på enheten.

Den första sidan du ser är **Applikation**, eftersom UAVcast-Pro ännu inte har någon licens. Sidofältet är nedtonat (*Funktionen kräver licens*) tills enheten är licensierad.

## Steg 4: Aktivera din licens

Under **Applikation → Licenshantering** klistrar du in nyckeln i **Ange licensnyckel** och väljer **Validera**. Enheten behöver internetåtkomst för detta. Hela flödet, enhetsplatser och hur du flyttar en licens beskrivs i [Licens och aktivering](https://docs.uavmatrix.com/sv/get-started/license-activation/).

## Steg 5: Skapa en adminanvändare

En ny installation har **inga användare och ingen inloggning**: alla som når webbgränssnittet har full adminåtkomst. Skapa ett adminkonto innan drönaren kopplas till ett delat nätverk eller internet.

1. Gå till **Användare** i sidofältet (under **Hantering**).
2. Välj **Lägg till användare**.
3. Ange ett **Användarnamn** (minst 3 tecken) och ett **Lösenord** (minst 6 tecken). Den första användaren blir alltid **Admin**.
4. Välj **Skapa användare**.

Från och med nu frågar webbgränssnittet efter inloggning. Sessioner varar i 7 dagar. Se [Användare och åtkomst](https://docs.uavmatrix.com/sv/uavcast-pro/users/) för konton med endast läsning.

## Vad som installeras

| Del | Plats |
| --- | --- |
| Program, binärfiler, databas (`uavcast.db`), loggar | `/opt/uavcast-pro` |
| Installationslogg | `/opt/uavcast-pro/installer.log` |
| systemd-tjänster | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Konfiguration för MAVLink-routern | `/etc/mavlink-router/main.conf` (genereras av UAVcast-Pro, redigera inte) |

Kontrollera att webbtjänsten körs:

```bash
sudo systemctl status uavcast-web
```

## Avinstallera

Installationsprogrammet har ett avinstallationsläge. Det stoppar och tar bort alla UAVcast-Pro-tjänster, inställningsdatabasen och programfilerna i `/opt/uavcast-pro`, och tar bort ZeroTier, Tailscale och Redis om UAVcast-Pro installerade dem. Allmänna paket som NetworkManager, ModemManager och GStreamer finns kvar.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Från UAVcast-Pro 6.5.3 behålls flyginspelningar i `/opt/uavcast-pro/recordings`. Lägg till `--delete-recordings` för att ta bort dem också, eller `--purge-deps` för att även ta bort ZeroTier, Tailscale och Redis som installerades före UAVcast-Pro. I tidigare versioner tar avinstallationen bort hela mappen `/opt/uavcast-pro`, inklusive inspelningar, så kopiera de inspelningar du vill behålla först.

> **Avregistrera licensen först**
>
> Avinstallation frigör inte licensplatsen. Avregistrera enheten under **Applikation → Licenshantering** innan du rensar den, annars går det inte att frigöra platsen utan en annan enhet. Se [Licens och aktivering](https://docs.uavmatrix.com/sv/get-started/license-activation/#unregister-a-device).

## Uppgradera från UAVcast-Pro 4.x eller 5.x

Version 6 är en helt omskriven version och kan inte importera inställningar från 4.x eller 5.x. Skriv ned dina inställningar för markstation, kamera och modem, flasha ett nytt 64-bitars OS och installera version 6.

Om installationsprogrammet rapporterar *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, ta bort den först. Detta raderar de gamla inställningarna:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Om installationen misslyckas

| Meddelande eller symptom | Åtgärd |
| --- | --- |
| *No installation candidate for … found!* | OS:et är 32-bitars eller så stöds inte arkitekturen. Kontrollera `uname -m` och flasha om med en 64-bitarsavbildning. |
| *Not enough free space. … need 500MB* | Frigör utrymme eller använd ett större kort. |
| *Another process is currently using the system package manager* | En automatisk uppdatering körs. Vänta några minuter och kör installationsprogrammet igen. |
| *Another installer is already running* | Låt den första bli klar. |
| *Installation completed with errors* med ett rött ✗ | Kör installationsprogrammet igen. Om det upprepas, skicka `/opt/uavcast-pro/installer.log` till [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Webbsidan laddas inte | Kontrollera `sudo systemctl status uavcast-web`, prova IP-adressen i stället för värdnamnet och se till att inget annat använder port 80. |

Fler åtgärder: [Installationen misslyckas](https://docs.uavmatrix.com/sv/troubleshooting/installation-fails/) och [Webbgränssnittet öppnas inte](https://docs.uavmatrix.com/sv/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/sv/get-started/installation/

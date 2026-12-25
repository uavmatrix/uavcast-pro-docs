# Inštalácia UAVcast-Pro

> Nainštalujte UAVcast-Pro jedným príkazom na 64-bitový Raspberry Pi OS, Debian alebo Ubuntu (arm64 alebo amd64), potom otvorte webové rozhranie a vytvorte správcu.

Inštalácia jedným príkazom

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Spustite ho na palubnom počítači (64-bitový Raspberry Pi OS, Debian alebo Ubuntu, s internetom). Kroky nižšie vysvetľujú, čo robí, a ako zariadenie pripraviť.

> Na aktiváciu dronu potrebujete licenciu UAVcast-Pro. Kúpte si ju v obchode UAVmatrix.
>
> [Kúpiť UAVcast-Pro](https://uavmatrix.com/sk/checkout) · [Pozrieť balíky a ceny](https://uavmatrix.com/sk/products)

UAVcast-Pro sa nainštaluje jedným príkazom na ľubovoľný 64-bitový systém na báze Debianu: Raspberry Pi OS, Debian alebo Ubuntu, na arm64 alebo amd64. Inštalátor stiahne najnovšie vydanie, nainštaluje jeho závislosti a služby a po dokončení vypíše adresu webového rozhrania. Trvá to asi 10 minút, na Raspberry Pi Zero 2 W, 2 alebo 3 asi 30 minút.

## Než začnete

- 64-bitový OS na palubnom počítači. Overte príkazom `uname -m`: musí vypísať `aarch64` alebo `x86_64`.
- Najmenej 500 MB voľného miesta na koreňovom disku (`df -h /`).
- Pripojenie na internet na zariadení počas inštalácie.
- SSH alebo klávesnica a obrazovka na zariadení a používateľ s právami `sudo`.

## Krok 1: Nahrajte operačný systém

**Raspberry Pi**

1. Otvorte [Raspberry Pi Imager](https://www.raspberrypi.com/software/) a vyberte model Raspberry Pi.
2. Vyberte **Raspberry Pi OS (64-bit)**. Verzia **Lite** postačí a nechá viac výkonu procesora na video.
3. Otvorte nastavenia prispôsobenia OS. Nastavte názov hostiteľa, používateľské meno a heslo, sieť Wi-Fi a krajinu a zapnite SSH.
4. Zapíšte obraz na kartu, vložte ju do Raspberry Pi a zapnite ho.

Ubuntu Server 64-bit pre Raspberry Pi je tiež vhodný.

**Iné dosky arm64**

Nahrajte 64-bitový obraz Ubuntu alebo Debian od výrobcu (napríklad JetPack s Ubuntu pre NVIDIA Jetson), dokončite prvé spustenie a zapnite SSH.

Dosky arm64 iné ako Raspberry Pi vyžadujú UAVcast-Pro 6.5.3 alebo novší; staršie inštalátory skončia s hláškou *Device is not a Raspberry Pi*.

**PC x86-64**

Nainštalujte 64-bitový Debian alebo Ubuntu (Server alebo Desktop). Inštalátor nekontroluje verziu vydania, preto použite aktuálne podporované vydanie, napríklad Ubuntu 22.04 LTS alebo novší.

Potom sa prihláste cez SSH a aktualizujte systém:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Krok 2: Spustite inštalátor

Na drone:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Inštalátor:

1. Zistí architektúru a stiahne zodpovedajúce vydanie do `/opt/uavcast-pro`.
2. Nainštaluje systémové balíky, ktoré potrebuje: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python a ďalšie.
3. Na Raspberry Pi uvoľní GPIO UART pre riadiacu jednotku letu (odstráni sériovú konzolu z `cmdline.txt` a presunie Bluetooth z UART) a zvýši pamäťový pool kamery pre zostavy s dvoma kamerami. Pôvodné `config.txt` a `cmdline.txt` sa najprv zálohujú.
4. Nainštaluje ZeroTier, Tailscale, mavlink-router a MediaMTX.
5. Nainštaluje a spustí služby UAVcast-Pro.
6. Overí, že sú prítomné kľúčové nástroje, a vypíše webovú adresu.

Keď skončí, uvidíte:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Reštartujte, aby sa prejavili zmeny UART a kamery:

```bash
sudo reboot
```

> **Pomalým doskám dajte čas**
>
> Na Pi Zero 2 W môže ukazovateľ priebehu minúty stáť, kým apt pracuje. Nespúšťajte druhú inštaláciu: inštalátor sa nespustí dvakrát a druhá kópia iba spomalí prvú. Úplný záznam je v `/opt/uavcast-pro/installer.log`.

### Inštalácia konkrétnej verzie

Vypíšte si verzie dostupné pre vašu architektúru:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Jednu z nich nainštalujte s `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Verziu môžete neskôr zmeniť aj vo webovom rozhraní. Pozrite [Aktualizácia UAVcast-Pro](https://docs.uavmatrix.com/sk/get-started/updating/).

## Krok 3: Otvorte webové rozhranie

Na počítači v rovnakej sieti otvorte prehliadač a zadajte adresu, ktorú vypísal inštalátor, napríklad `http://192.168.1.50`. Webové rozhranie beží na porte **80**.

Ak adresu nepoznáte:

- Skúste názov hostiteľa, ktorý ste nastavili v Raspberry Pi Imager, napríklad `http://raspberrypi.local`. Tento spôsob potrebuje mDNS, ktoré funguje v hlavnej časti domácich sietí a v systémoch macOS, Linux a Windows 10 alebo novší.
- Pozrite sa do zoznamu pripojených klientov vášho smerovača.
- Na zariadení spustite `hostname -I`.

Prvá stránka, ktorú uvidíte, je **Aplikácia**, pretože UAVcast-Pro zatiaľ nemá licenciu. Bočný panel zostane sivý (*Funkcia vyžaduje licenciu*), kým sa zariadenie nelicencuje.

## Krok 4: Aktivujte licenciu

V časti **Aplikácia → Správa licencií** vložte kľúč do poľa **Zadajte licenčný kľúč** a vyberte **Overiť**. Zariadenie na to potrebuje pripojenie na internet. Celý postup, licenčné sloty a presun licencie sú popísané v článku [Licencovanie a aktivácia](https://docs.uavmatrix.com/sk/get-started/license-activation/).

## Krok 5: Vytvorte správcu

Nová inštalácia **nemá žiadnych používateľov ani prihlasovanie**: ktokoľvek, kto sa dostane k webovému rozhraniu, má plný správcovský prístup. Vytvorte účet správcu skôr, ako dron pripojíte do zdieľanej siete alebo na internet.

1. Na bočnom paneli prejdite na **Používatelia** (v časti **Správa**).
2. Vyberte **Pridať používateľa**.
3. Zadajte **Používateľské meno** (aspoň 3 znaky) a **Heslo** (aspoň 6 znakov). Prvý používateľ je vždy **Správca**.
4. Vyberte **Vytvoriť používateľa**.

Od tejto chvíle webové rozhranie vyžaduje prihlásenie. Relácie trvajú 7 dní. Účty len na čítanie nájdete v článku [Používatelia a prístup](https://docs.uavmatrix.com/sk/uavcast-pro/users/).

## Čo sa nainštaluje

| Položka | Umiestnenie |
| --- | --- |
| Aplikácia, binárne súbory, databáza (`uavcast.db`), záznamy | `/opt/uavcast-pro` |
| Záznam inštalátora | `/opt/uavcast-pro/installer.log` |
| Služby systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Konfigurácia smerovača MAVLink | `/etc/mavlink-router/main.conf` (generuje UAVcast-Pro, neupravujte) |

Skontrolujte, či beží webová služba:

```bash
sudo systemctl status uavcast-web
```

## Odinštalovanie

Binárny súbor inštalátora má režim odinštalovania. Zastaví a odstráni všetky služby UAVcast-Pro, databázu nastavení a programové súbory v `/opt/uavcast-pro` a vyčistí ZeroTier, Tailscale a Redis, ak ich nainštaloval UAVcast-Pro. Všeobecné balíky, ako NetworkManager, ModemManager a GStreamer, zostanú.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Od UAVcast-Pro 6.5.3 sa letové nahrávky v `/opt/uavcast-pro/recordings` zachovávajú. Pridajte `--delete-recordings`, aby sa odstránili aj ony, alebo `--purge-deps`, aby sa odstránili aj ZeroTier, Tailscale a Redis, ktoré boli nainštalované pred UAVcast-Pro. Staršie verzie pri odinštalovaní zmažú celý priečinok `/opt/uavcast-pro` vrátane nahrávok, preto si nahrávky, ktoré chcete zachovať, najprv skopírujte.

> **Najprv zrušte registráciu licencie**
>
> Odinštalovanie neuvoľní licenčný slot. Pred vymazaním zariadenia zrušte jeho registráciu v **Aplikácia → Správa licencií**, inak slot neuvoľníte bez ďalšieho zariadenia. Pozrite [Licencovanie a aktivácia](https://docs.uavmatrix.com/sk/get-started/license-activation/#unregister-a-device).

## Aktualizácia z UAVcast-Pro 4.x alebo 5.x

Verzia 6 je úplne prepísaná a nedokáže importovať nastavenia z verzií 4.x alebo 5.x. Zapíšte si nastavenia pozemnej stanice, kamery a modemu, nahrajte čistý 64-bitový OS a nainštalujte verziu 6.

Ak inštalátor nahlási *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, najprv túto verziu odstráňte. Tým sa zmažú staré nastavenia:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Ak inštalácia zlyhá

| Hláška alebo príznak | Riešenie |
| --- | --- |
| *No installation candidate for … found!* | OS je 32-bitový alebo architektúra nie je podporovaná. Overte `uname -m` a nahrajte 64-bitový obraz. |
| *Not enough free space. … need 500MB* | Uvoľnite miesto alebo použite väčšiu kartu. |
| *Another process is currently using the system package manager* | Beží automatická aktualizácia. Počkajte niekoľko minút a inštalátor spustite znova. |
| *Another installer is already running* | Počkajte, kým sa dokončí prvý inštalátor. |
| *Installation completed with errors* s červeným ✗ | Spustite inštalátor znova. Ak sa to opakuje, pošlite `/opt/uavcast-pro/installer.log` na [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Webová stránka sa nenačíta | Skontrolujte `sudo systemctl status uavcast-web`, skúste IP adresu namiesto názvu hostiteľa a overte, že port 80 nepoužíva iná aplikácia. |

Ďalšie riešenia: [Inštalácia zlyhá](https://docs.uavmatrix.com/sk/troubleshooting/installation-fails/) a [Webové rozhranie sa neotvorí](https://docs.uavmatrix.com/sk/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/sk/get-started/installation/

# Instalace UAVcast-Pro

> Nainstalujte UAVcast-Pro jedním příkazem na 64bitový systém Raspberry Pi OS, Debian nebo Ubuntu (arm64 nebo amd64), pak otevřete webové rozhraní a vytvořte uživatele správce.

Instalace jedním příkazem

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Spusťte ho na palubním počítači (64bitový Raspberry Pi OS, Debian nebo Ubuntu, s internetem). Kroky níže vysvětlují, co dělá, a jak zařízení připravit.

> Pro aktivaci dronu potřebujete licenci UAVcast-Pro. Koupíte ji v obchodě UAVmatrix.
>
> [Koupit UAVcast-Pro](https://uavmatrix.com/cs/checkout) · [Zobrazit tarify a ceny](https://uavmatrix.com/cs/products)

UAVcast-Pro se nainstaluje jedním příkazem na libovolný 64bitový systém Linux založený na Debianu: Raspberry Pi OS, Debian nebo Ubuntu, na arm64 nebo amd64. Instalátor stáhne nejnovější vydání, nainstaluje jeho závislosti a služby a po dokončení vypíše adresu webového rozhraní. Trvá to asi 10 minut, na Raspberry Pi Zero 2 W, 2 nebo 3 asi 30 minut.

## Než začnete

- 64bitový OS na palubním počítači. Ověřte příkazem `uname -m`: musí vypsat `aarch64` nebo `x86_64`.
- Alespoň 500 MB volného místa na kořenovém disku (`df -h /`).
- Přístup k internetu na zařízení během instalace.
- SSH, nebo klávesnice a monitor u zařízení, a uživatel s právy `sudo`.

## Krok 1: Zapište operační systém

**Raspberry Pi**

1. Otevřete [Raspberry Pi Imager](https://www.raspberrypi.com/software/) a vyberte svůj model Pi.
2. Vyberte **Raspberry Pi OS (64-bit)**. Verze **Lite** stačí a nechá více výkonu procesoru pro video.
3. Otevřete nastavení přizpůsobení systému. Nastavte název hostitele, uživatelské jméno a heslo, Wi-Fi síť a zemi a zapněte SSH.
4. Zapište kartu, vložte ji do Pi a zapněte ho.

Funguje i Ubuntu Server 64bit pro Raspberry Pi.

**Jiné desky arm64**

Zapište 64bitový obraz Ubuntu nebo Debianu od výrobce (například Ubuntu z JetPacku na NVIDIA Jetson), dokončete úvodní nastavení po prvním spuštění a zapněte SSH.

Desky arm64 jiné než Raspberry Pi potřebují UAVcast-Pro 6.5.3 nebo novější. Starší instalátory skončí hlášením *Device is not a Raspberry Pi*.

**PC x86-64**

Nainstalujte 64bitový Debian nebo Ubuntu (Server nebo Desktop). Instalátor nekontroluje verzi vydání, použijte proto aktuální podporované vydání, například Ubuntu 22.04 LTS nebo novější.

Potom se přihlaste přes SSH a aktualizujte systém:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Krok 2: Spusťte instalátor

Na dronu:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Instalátor:

1. Zjistí architekturu a stáhne odpovídající vydání do `/opt/uavcast-pro`.
2. Nainstaluje systémové balíčky, které potřebuje: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python a další.
3. Na Raspberry Pi uvolní GPIO UART pro řídicí jednotku (odstraní sériovou konzoli z `cmdline.txt`, přesune Bluetooth mimo UART) a zvýší paměťový prostor kamery pro sestavy se dvěma kamerami. Původní `config.txt` a `cmdline.txt` se předtím zálohují.
4. Nainstaluje ZeroTier, Tailscale, mavlink-router a MediaMTX.
5. Nainstaluje a spustí služby UAVcast-Pro.
6. Zkontroluje, že jsou přítomné hlavní nástroje, a vypíše webovou adresu.

Po dokončení uvidíte:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Restartujte, aby se projevily změny UART a kamery:

```bash
sudo reboot
```

> **Pomalým deskám nechte čas**
>
> Na Pi Zero 2 W se ukazatel průběhu může minutami zastavit, zatímco apt pracuje. Nespouštějte druhou instalaci: instalátor se nespustí dvakrát a druhá kopie jen zpomalí tu první. Úplný log je v `/opt/uavcast-pro/installer.log`.

### Instalace konkrétní verze

Vypište verze dostupné pro vaši architekturu:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Některou z nich nainstalujte přepínačem `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Verzi můžete přepnout i později z webového rozhraní. Viz [Aktualizace UAVcast-Pro](https://docs.uavmatrix.com/cs/get-started/updating/).

## Krok 3: Otevřete webové rozhraní

V počítači ve stejné síti otevřete prohlížeč a přejděte na adresu, kterou vypsal instalátor, například `http://192.168.1.50`. Webové rozhraní běží na portu **80**.

Pokud adresu neznáte:

- Zkuste název hostitele, který jste nastavili v Raspberry Pi Imageru, například `http://raspberrypi.local`. To vyžaduje mDNS, které funguje ve většině domácích sítí a v macOS, Linuxu a ve Windows 10 nebo novějším.
- Najděte zařízení v seznamu připojených klientů vašeho routeru.
- Na zařízení spusťte `hostname -I`.

První stránka, kterou uvidíte, je **Aplikace**, protože UAVcast-Pro zatím nemá licenci. Boční panel zůstane šedý (*Funkce vyžaduje licenci*), dokud zařízení nebude licencované.

## Krok 4: Aktivujte licenci

Na stránce **Aplikace → Správa licencí** vložte klíč do pole **Zadejte licenční klíč** a vyberte **Ověřit**. Zařízení k tomu potřebuje přístup k internetu. Celý postup, místa pro zařízení a přesun licence jsou popsány v [Licence a aktivace](https://docs.uavmatrix.com/cs/get-started/license-activation/).

## Krok 5: Vytvořte uživatele správce

Čerstvá instalace nemá **žádné uživatele a žádné přihlášení**: kdokoli, kdo se dostane k webovému rozhraní, má plný přístup správce. Vytvořte účet správce dřív, než dron připojíte do sdílené sítě nebo na internet.

1. V bočním panelu přejděte na **Uživatelé** (v části **Správa**).
2. Vyberte **Přidat uživatele**.
3. Zadejte **Uživatelské jméno** (alespoň 3 znaky) a **Heslo** (alespoň 6 znaků). První uživatel je vždy **Správce**.
4. Vyberte **Vytvořit uživatele**.

Od této chvíle webové rozhraní vyžaduje přihlášení. Relace trvají 7 dní. Účty jen pro čtení najdete v [Uživatelé a přístup](https://docs.uavmatrix.com/cs/uavcast-pro/users/).

## Co se nainstaluje

| Položka | Umístění |
| --- | --- |
| Aplikace, spustitelné soubory, databáze (`uavcast.db`), logy | `/opt/uavcast-pro` |
| Log instalátoru | `/opt/uavcast-pro/installer.log` |
| Služby systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Konfigurace MAVLink routeru | `/etc/mavlink-router/main.conf` (generuje UAVcast-Pro, neupravujte) |

Ověřte, že webová služba běží:

```bash
sudo systemctl status uavcast-web
```

## Odinstalace

Instalátor má režim odinstalace. Zastaví a odstraní všechny služby UAVcast-Pro, databázi nastavení a programové soubory v `/opt/uavcast-pro` a smaže ZeroTier, Tailscale a Redis, pokud je nainstaloval UAVcast-Pro. Obecné balíčky, jako NetworkManager, ModemManager a GStreamer, zůstanou.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Od UAVcast-Pro 6.5.3 se záznamy letů v `/opt/uavcast-pro/recordings` zachovávají. Přidejte `--delete-recordings`, pokud je chcete smazat také, nebo `--purge-deps`, aby se odstranily i ZeroTier, Tailscale a Redis nainstalované dříve než UAVcast-Pro. Ve starších verzích odinstalace smaže celou složku `/opt/uavcast-pro` včetně záznamů, takže nejdřív zkopírujte záznamy, které chcete zachovat.

> **Nejdřív odregistrujte licenci**
>
> Odinstalace neuvolní místo pro licenci. Před vymazáním zařízení ho odregistrujte na **Aplikace → Správa licencí**, jinak místo nepůjde uvolnit bez dalšího zařízení. Viz [Licence a aktivace](https://docs.uavmatrix.com/cs/get-started/license-activation/#unregister-a-device).

## Přechod z UAVcast-Pro 4.x nebo 5.x

Verze 6 je úplné přepsání a nastavení z verzí 4.x a 5.x nelze importovat. Zapište si nastavení pozemní stanice, kamery a modemu, nainstalujte čerstvý 64bitový OS a nainstalujte verzi 6.

Pokud instalátor nahlásí *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, nejdřív ji odstraňte. Tím se smažou stará nastavení:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Když instalace selže

| Hlášení nebo příznak | Oprava |
| --- | --- |
| *No installation candidate for … found!* | OS je 32bitový nebo architektura není podporována. Ověřte `uname -m` a znovu zapište 64bitový obraz. |
| *Not enough free space. … need 500MB* | Uvolněte místo nebo použijte větší kartu. |
| *Another process is currently using the system package manager* | Běží automatická aktualizace. Počkejte několik minut a instalátor spusťte znovu. |
| *Another installer is already running* | Nechte dokončit první instalaci. |
| *Installation completed with errors* s červeným ✗ | Spusťte instalátor znovu. Pokud se chyba opakuje, pošlete soubor `/opt/uavcast-pro/installer.log` na [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Webová stránka se nenačítá | Zkontrolujte `sudo systemctl status uavcast-web`, zkuste IP adresu místo názvu hostitele a ověřte, že port 80 nepoužívá jiná aplikace. |

Další opravy: [Instalace selže](https://docs.uavmatrix.com/cs/troubleshooting/installation-fails/) a [Webové rozhraní se neotevře](https://docs.uavmatrix.com/cs/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/cs/get-started/installation/

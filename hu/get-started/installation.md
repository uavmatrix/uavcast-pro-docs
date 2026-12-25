# UAVcast-Pro telepítése

> Telepítse az UAVcast-Pro szoftvert egyetlen paranccsal 64 bites Raspberry Pi OS, Debian vagy Ubuntu rendszeren (arm64 vagy amd64), majd nyissa meg a webes felületet, és hozzon létre rendszergazdai felhasználót.

Telepítés egyetlen paranccsal

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Futtassa a társszámítógépen (64 bites Raspberry Pi OS, Debian vagy Ubuntu, internet-kapcsolattal). Az alábbi lépések leírják, mit csinál, és hogyan készítse elő az eszközt.

> A drón aktiválásához UAVcast-Pro licenc kell. Vásároljon egyet az UAVmatrix áruházban.
>
> [UAVcast-Pro megvásárlása](https://uavmatrix.com/hu/checkout) · [Csomagok és árak](https://uavmatrix.com/hu/products)

Az UAVcast-Pro egyetlen paranccsal telepíthető bármely 64 bites, Debian-alapú Linux-rendszerre: Raspberry Pi OS, Debian vagy Ubuntu, arm64 vagy amd64 architektúrán. A telepítő letölti a legfrissebb kiadást, telepíti a függőségeket és a szolgáltatásokat, a végén pedig kiírja a webes felület címét. Körülbelül 10 percig tart, egy Raspberry Pi Zero 2 W, 2 vagy 3 esetében körülbelül 30 percig.

## Mielőtt kezdene

- 64 bites operációs rendszer a társszámítógépen. Ellenőrizze az `uname -m` paranccsal: a kimenetnek `aarch64` vagy `x86_64` kell lennie.
- Legalább 500 MB szabad hely a gyökérlemezen (`df -h /`).
- Internet-hozzáférés az eszközön a telepítés alatt.
- SSH-hozzáférés, vagy billentyűzet és monitor az eszközön, valamint `sudo` jogokkal rendelkező felhasználó.

## 1. lépés: Az operációs rendszer kiírása

**Raspberry Pi**

1. Nyissa meg a [Raspberry Pi Imagert](https://www.raspberrypi.com/software/), és válassza ki a Pi típusát.
2. Válassza a **Raspberry Pi OS (64-bit)** lehetőséget. A **Lite** változat is elég, és több processzoridőt hagy a videónak.
3. Nyissa meg az operációs rendszer testreszabási beállításait. Állítson be gépnevet, felhasználónevet és jelszót, a Wi-Fi-hálózatot és az országot, és engedélyezze az SSH-t.
4. Írja ki a kártyát, helyezze a Pi-be, és kapcsolja be.

A 64 bites Ubuntu Server Raspberry Pi-hez szintén működik.

**Más arm64-es kártyák**

Írja ki a gyártó 64 bites Ubuntu vagy Debian képfájlját (például a JetPack Ubuntu-verzióját NVIDIA Jetsonon), végezze el az első indításkori beállítást, és engedélyezze az SSH-t.

A Raspberry Pi-tól eltérő arm64-es kártyákhoz az UAVcast-Pro 6.5.3-as vagy újabb verziója kell; a régebbi telepítők *Device is not a Raspberry Pi* üzenettel leállnak.

**x86-64 PC**

Telepítsen 64 bites Debian vagy Ubuntu rendszert (Server vagy Desktop változatot). A telepítő nem ellenőrzi a kiadás verzióját, ezért használjon egy aktuális, támogatott kiadást, például az Ubuntu 22.04 LTS-t vagy újabbat.

Ezután jelentkezzen be SSH-val, és frissítse a rendszert:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## 2. lépés: A telepítő futtatása

A drónon:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

A telepítő:

1. Felismeri az architektúrát, és letölti a hozzá illő kiadást a `/opt/uavcast-pro` mappába.
2. Telepíti a szükséges rendszercsomagokat: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python és még több.
3. Raspberry Pi-n felszabadítja a GPIO UART-ot a repülésvezérlő számára: eltávolítja a soros konzolt a `cmdline.txt` fájlból, és a Bluetooth-t kiviszi az UART-ról. Megnöveli a kamera memóriakészletét a két kamerás beállításokhoz is. Előbb biztonsági másolatot készít az eredeti `config.txt` és `cmdline.txt` fájlokról.
4. Telepíti a ZeroTier-t, a Tailscale-t, a mavlink-routert és a MediaMTX-et.
5. Telepíti és elindítja az UAVcast-Pro szolgáltatásait.
6. Ellenőrzi, hogy a fontos eszközök megvannak-e, és kiírja a webes címet.

Amikor a telepítő végzett, ezt látja:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Indítsa újra az eszközt, hogy az UART- és a kamerabeállítások érvénybe lépjenek:

```bash
sudo reboot
```

> **Hagyja befejezni a lassú kártyákat**
>
> Egy Pi Zero 2 W-n a folyamatjelző percekig állhat, miközben az apt dolgozik. Ne indítson második telepítést: a telepítő nem enged kétszer futni, a második példány pedig csak lassítaná az elsőt. A teljes napló a `/opt/uavcast-pro/installer.log` fájlban található.

### Adott verzió telepítése

Listázza ki az architektúrájához elérhető verziókat:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Telepítse valamelyiket a `-b` kapcsolóval:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

A verziót később a webes felületről is megváltoztathatja. Lásd: [UAVcast-Pro frissítése](https://docs.uavmatrix.com/hu/get-started/updating/).

## 3. lépés: A webes felület megnyitása

Egy, ugyanazon a hálózaton lévő számítógépen nyisson meg egy böngészőt, és lépjen a telepítő által kiírt címre, például `http://192.168.1.50`. A webes felület a **80**-as porton fut.

Ha nem ismeri a címet:

- Próbálja ki a Raspberry Pi Imagerben megadott gépnevet, például `http://raspberrypi.local`. Ehhez mDNS kell, amely a legtöbb otthoni hálózaton működik, valamint macOS, Linux és Windows 10 vagy újabb rendszeren.
- Keresse meg az eszközt a router csatlakozott kliensek listájában.
- Az eszközön futtassa a `hostname -I` parancsot.

Mivel az UAVcast-Pro szoftverhez még nincs licenc, az első oldal az **Alkalmazás** lesz. Az oldalsáv szürke marad (*A funkcióhoz licenc szükséges*), amíg az eszköz licencet nem kap.

## 4. lépés: A licenc aktiválása

Az **Alkalmazás → Licenckezelő** oldalon illessze be a kulcsot a **Licenckulcs megadása** mezőbe, és válassza az **Ellenőrzés** gombot. Ehhez az eszköznek internet-hozzáféréssel kell rendelkeznie. A teljes folyamatot, az eszközhelyeket és a licenc áthelyezését a [Licenc és aktiválás](https://docs.uavmatrix.com/hu/get-started/license-activation/) oldal ismerteti.

## 5. lépés: Rendszergazdai felhasználó létrehozása

Friss telepítés után **nincs felhasználó és nincs bejelentkezés**: bárki, aki eléri a webes felületet, teljes rendszergazdai hozzáféréssel rendelkezik. Hozzon létre rendszergazdai fiókot, mielőtt a drón megosztott hálózatra vagy az internetre kerül.

1. Lépjen az oldalsávban a **Felhasználók** menüpontra (a **Kezelés** alatt).
2. Válassza a **Felhasználó hozzáadása** gombot.
3. Adjon meg egy **Felhasználónevet** (legalább 3 karakter) és egy **Jelszót** (legalább 6 karakter). Az első felhasználó mindig **Rendszergazda** lesz.
4. Válassza a **Felhasználó létrehozása** gombot.

Mostantól a webes felület bejelentkezést kér. A munkamenetek 7 napig maradnak érvényben. Csak olvasható fiókokért lásd: [Felhasználók és hozzáférés](https://docs.uavmatrix.com/hu/uavcast-pro/users/).

## Mi települ?

| Elem | Hely |
| --- | --- |
| Alkalmazás, binárisok, adatbázis (`uavcast.db`), naplók | `/opt/uavcast-pro` |
| Telepítési napló | `/opt/uavcast-pro/installer.log` |
| systemd-szolgáltatások | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| MAVLink-router konfiguráció | `/etc/mavlink-router/main.conf` (az UAVcast-Pro generálja, ne szerkessze) |

Ellenőrizze, hogy a webes szolgáltatás fut-e:

```bash
sudo systemctl status uavcast-web
```

## Eltávolítás

A telepítőbinárisnak van eltávolító módja. Leállítja és eltávolítja az összes UAVcast-Pro szolgáltatást, a beállítási adatbázist és a programfájlokat a `/opt/uavcast-pro` mappában, valamint a ZeroTier-t, a Tailscale-t és a Redis-t, ha ezeket az UAVcast-Pro telepítette. Az általános csomagok, például a NetworkManager, a ModemManager és a GStreamer, megmaradnak.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Az UAVcast-Pro 6.5.3-tól kezdve a `/opt/uavcast-pro/recordings` mappában lévő repülési felvételek megmaradnak. Ha ezeket is törölni szeretné, adja hozzá a `--delete-recordings` kapcsolót. A `--purge-deps` kapcsolóval az UAVcast-Pro telepítése előtt telepített ZeroTier-t, Tailscale-t és Redis-t is eltávolíthatja. A korábbi verziókban az eltávolítás a teljes `/opt/uavcast-pro` mappát törli, a felvételekkel együtt, ezért előbb másolja ki a megtartani kívánt felvételeket.

> **Először törölje az eszköz regisztrációját**
>
> Az eltávolítás nem szabadítja fel a licenc helyét. Mielőtt letörölné az eszközt, törölje a regisztrációját az **Alkalmazás → Licenckezelő** oldalon, különben a helyet csak egy másik eszközzel tudja felszabadítani. Lásd: [Licenc és aktiválás](https://docs.uavmatrix.com/hu/get-started/license-activation/#unregister-a-device).

## Frissítés a 4.x vagy 5.x verzióból

A 6-os verzió teljesen újraírt változat, ezért a 4.x vagy 5.x beállításait nem tudja importálni. Jegyezze fel a földi állomás, a kamera és a modem beállításait, írjon ki egy friss 64 bites operációs rendszert, majd telepítse a 6-os verziót.

Ha a telepítő a következőt jelzi: *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, előbb távolítsa el a régi verziót. Ez törli a régi beállításokat:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Ha a telepítés nem sikerül

| Üzenet vagy tünet | Megoldás |
| --- | --- |
| *No installation candidate for … found!* | Az operációs rendszer 32 bites, vagy az architektúra nem támogatott. Ellenőrizze az `uname -m` kimenetét, és írja ki újra a kártyát 64 bites képfájllal. |
| *Not enough free space. … need 500MB* | Szabadítson fel helyet, vagy használjon nagyobb kártyát. |
| *Another process is currently using the system package manager* | Egy automatikus frissítés fut. Várjon néhány percet, és futtassa újra a telepítőt. |
| *Another installer is already running* | Várja meg, amíg az első telepítés befejeződik. |
| *Installation completed with errors*, piros ✗ jellel | Futtassa újra a telepítőt. Ha megismétlődik, küldje el a `/opt/uavcast-pro/installer.log` fájlt a [support@uavmatrix.com](mailto:support@uavmatrix.com) címre. |
| A weboldal nem tölt be | Ellenőrizze a `sudo systemctl status uavcast-web` kimenetét, próbálja az IP-címet a gépnév helyett, és győződjön meg róla, hogy más szolgáltatás nem használja a 80-as portot. |

További megoldások: [Telepítési hibák](https://docs.uavmatrix.com/hu/troubleshooting/installation-fails/) és [A webes felület nem nyílik meg](https://docs.uavmatrix.com/hu/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/hu/get-started/installation/

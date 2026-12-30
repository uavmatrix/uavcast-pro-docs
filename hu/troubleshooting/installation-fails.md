# A telepítés nem sikerül

> Az UAVcast-Pro telepítőhibáinak javítása, például a No installation candidate found vagy a failed dependencies hibák esetén: 64 bites operációs rendszer, internet, lemezterület és a telepítőnapló ellenőrzése.

Lefuttatta a `curl -fsSL https://install.uavmatrix.com | sudo bash` parancsot, és a telepítés hibával leállt, beakadt, vagy úgy fejeződött be, hogy nincs működő webes felület.

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| No installation candidate for … found! | 32 bites operációs rendszer vagy nem támogatott architektúra | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, vagy Failed to install dependencies | Nincs internet, vagy hibás apt-beállítás | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/installation-fails/#check-2) |
| Hosszan beakad Pi Zero 2 W-n | Kevés memória és lassú tárhely | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/installation-fails/#check-3) |
| A szolgáltatás nem indult el | Egy összetevő a telepítés után nem tudott elindulni | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/installation-fails/#check-4) |

## 1. ellenőrzés: 64 bites operációs rendszer

Az UAVcast-Pro v6 64 bites operációs rendszert igényel: arm64 vagy amd64 (x86 PC-k) architektúrát. Az arm64 platformon a Raspberry Pi-tól eltérő kártyákhoz (Jetson és más ARM-kártyák) az UAVcast-Pro 6.5.3 vagy újabb verzió kell. A régebbi telepítők ezzel állnak le: *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # arm64 vagy amd64 kell legyen
uname -m                    # aarch64 vagy x86_64
```

Ha `armhf`, `armv7l` vagy `i686` jelenik meg, 32 bites operációs rendszeren van. Írja ki a **Raspberry Pi OS (64-bit)** rendszerképet a Raspberry Pi Imagerrel, és telepítsen újra. Támogatott rendszerek a Raspberry Pi OS, a Debian és az Ubuntu; lásd: [Támogatott hardver](https://docs.uavmatrix.com/hu/reference/supported-hardware/).

## 2. ellenőrzés: Internet és apt

A telepítő letölti az UAVcast-Pro-t és a rendszercsomagokat, valamint telepíti a ZeroTier-t és a Tailscale-t.

1. Ellenőrizze az internet-hozzáférést: `curl -I https://install.uavmatrix.com`.
2. Futtassa kézzel a `sudo apt update` parancsot, és javítsa ki a kiírt hibákat, például egy lejárt kulcsú külső tárolót.
3. Futtassa újra a telepítőt. Többször is biztonságosan lefuttatható.

## 3. ellenőrzés: Kis teljesítményű kártyák

Raspberry Pi Zero 2 W-n a telepítés sokkal tovább tart, mint Pi 4-en vagy 5-ön, és a telepítő időbecslést jelenít meg. Hagyja befejeződni. Használjon gyors SD-kártyát és stabil tápellátást: a telepítés közbeni alulfeszültség miatti újraindulás félbehagyott telepítést hagy maga után.

## 4. ellenőrzés: Olvassa el a telepítőnaplót

A telepítő mindent a `/opt/uavcast-pro/installer.log` fájlba ír.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Nézze meg az utolsó hibasorokat. Ha a telepítő azelőtt hibázik, hogy létrehozhatná a `/opt/uavcast-pro` mappát, a napló a `/tmp/uavcast-installer.log` fájlban van.

## Adott verzió telepítése

A kártyájához elérhető verziók listázásához, vagy egy adott verzió telepítéséhez:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # verziók listázása
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # a 6.5.2 telepítése
```

## Még mindig nem sikerül?

Küldje el a `/opt/uavcast-pro/installer.log` fájlt, a `cat /etc/os-release` és a `dpkg --print-architecture` parancs kimenetét, valamint a kártya típusát a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre.

Kapcsolódó: [Az UAVcast-Pro telepítése](https://docs.uavmatrix.com/hu/get-started/installation/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/installation-fails/

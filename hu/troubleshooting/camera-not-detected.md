# A kamera nem érzékelhető

> Az UAVcast-Pro Nincs elérhető kamera üzenetet mutat? Ellenőrizze a CSI szalagkábelt, az rpicam-hello parancsot, az Ubuntu kameratámogatását és a v4l2-ctl parancsot USB-kamerákhoz.

A **Kamera → Kamerabeállítások** oldalon a **Kamera kiválasztása** listában **Nincs elérhető kamera** látszik, a keresett kamera hiányzik a listából, vagy a **Műveleti naplók** ezt írják: *No camera detected*.

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| A Raspberry Pi CSI-kamera (szalagkábel) hiányzik | Kábel, csatlakozó vagy a kamera szoftvercsomagja | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/#check-1) |
| CSI-kamera Ubuntun | Az Ubuntuban alapból nincs Raspberry Pi kamera-szoftvercsomag | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/#check-2) |
| USB-kamera hiányzik | A Linux nem látja, vagy nem videórögzítő eszköz | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/#check-3) |
| A kamera szerepel a listán, de a videó sosem indul | Nem támogatott felbontás, vagy másik program használja | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/#check-4) |

## 1. ellenőrzés: Raspberry Pi CSI-kamera

1. Kapcsolja ki a Pi-t. Illessze vissza a szalagkábelt mindkét végén úgy, hogy az érintkezők a helyes irányba nézzenek, és zárja be a csatlakozó reteszeit. A Pi 5-höz és a Pi Zero 2 W-hez a keskenyebb, 22 tűs kábel kell.

2. Indítsa el a Pi-t, és futtassa rajta:

   ```bash
   rpicam-hello --list-cameras
   ```

   Régebbi Raspberry Pi OS-rendszerképeken a parancs: `libcamera-hello --list-cameras`.

3. Ha a kamera nincs itt felsorolva, a Linux nem látja. Próbáljon másik kábelt vagy kamerát, mielőtt bármit módosítana az UAVcast-Pro-ban.

4. Ha szerepel a listán, indítsa újra a kamerát a Kamera oldalon (**Újraindítás**, vagy **Leállítás**, majd **Indítás**), és nyissa meg újra a **Kamera kiválasztása** listát. Minden CSI-kamera külön bejegyzésként jelenik meg, például *CSI Camera 0 - imx708 (libcamera)*.

> **Két CSI-kamera**
>
> Két kamerához a kameraillesztőnek több memória kell. A v6.2.2-től a telepítő automatikusan megemeli a CMA-memóriát a `config.txt` fájlban többkamerás beállításoknál. Ha a második kamerát később adta hozzá, a telepítés után indítsa újra az eszközt.

## 2. ellenőrzés: CSI-kamera Ubuntun vagy Debianon

Az UAVcast-Pro a CSI-kamerákhoz a `rpicam-vid` programot használja. A telepítő a `rpicam-apps` (vagy a `rpicam-apps-core`) csomagot telepíti a Raspberry Pi OS-en és a Debianon. Ubuntun a Raspberry Pi kamera-szoftvercsomag nem érhető el csomagként, és a naplóban ez áll: *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Ha CSI-kamerára van szüksége, használja a 64 bites Raspberry Pi OS-t, vagy Ubuntun használjon USB-kamerát.

## 3. ellenőrzés: USB-kamera

1. Dugja a kamerát közvetlenül a társszámítógépbe, ne áramellátás nélküli elosztón keresztül.

2. Futtassa:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Ha a kamera hiányzik, a Linux nem látja. Ellenőrizze az `lsusb` parancsot, és próbáljon másik portot és kábelt.

4. Ha szerepel a listán, indítsa újra a kamerát a Kamera oldalon az **Újraindítás** gombbal, majd nyissa meg újra a **Kamera kiválasztása** listát.

A legtöbb UVC-webkamera működik, például a Logitech C920 és a C615. Azok a kamerák, amelyek csak olyan formátumot adnak ki, amelyet a kódoló nem tud feldolgozni, vagy azok az eszközök, amelyek nem videórögzítő eszközök (egyes képrögzítő kártyák), nem jelennek meg a listában.

## 4. ellenőrzés: A kamera a listán van, de a videó nem indul

- Ha a naplóban ez áll: *Camera … does not support …x… - streaming at …x… instead*, válasszon a **Felbontás** beállításnál olyan felbontást, amelyet a kamera támogat.
- Zárjon be minden más programot, amely használja a kamerát. Egyszerre csak egy program nyithatja meg.
- Ha az **Engedélyezi a kamerát?** mellett *Insufficient permissions* látszik, frissítsen a v6.5.2 vagy újabb verzióra, amelyben ez javítva van.

## Még mindig nem érzékelhető?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy az **Összes napló** legyen kiválasztva, mellékelje az `rpicam-hello --list-cameras` vagy a `v4l2-ctl --list-devices` kimenetét, és küldjön mindent a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre.

Kapcsolódó: [Kamerabeállítások](https://docs.uavmatrix.com/hu/uavcast-pro/camera/) · [Támogatott hardver](https://docs.uavmatrix.com/hu/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/

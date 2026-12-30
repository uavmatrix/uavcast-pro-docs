# Hálózatok

> Tekintse meg a drón összes hálózati interfészét, és válassza ki, hogy a Wi-Fi vagy a 4G/LTE-modem vigye-e a forgalmat, hogy a kapcsolat a mobilhálózaton maradjon, ha kilép a Wi-Fi hatótávolságából.

A Hálózatok oldal mutatja a drón összes hálózati interfészét (Ethernet, Wi-Fi, modem, VPN), és azt, melyik az alapértelmezett útvonal. Itt adható meg az is, hogy a Wi-Fi vagy a mobilmodem legyen az előnyben, ha mindkettő csatlakozik. Nyissa meg az oldalsávon a **Hálózatok** oldalt.

![Hálózatok oldal összegző kártyákkal, a Hálózati prioritás értéke Automatikus, és az interfészek táblázata az eth0 és wlan0 sorral](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Hálózatok az Automatikus (rendszer alapértelmezése) beállítással, Wi-Fi az alapértelmezett útvonallal.*

## Hálózati prioritás kiválasztása

Ha a Wi-Fi és a modem is csatlakozik, a Linux azon át küldi a forgalmat, amelyiknek a legkisebb az útvonal-metrikája. Ezeket a metrikákat a **Hálózati prioritás** állítja be:

| Lehetőség | Mikor használja | Hatás |
| --- | --- | --- |
| **WiFi elsőbbsége (beltéri mód)** | Padon vagy otthon, a mobiladat megtakarítására. | Wi-Fi metrika 100, modem metrika 600. |
| **Modem elsőbbsége (kültéri mód)** | Minden mobilhálózaton történő repülés előtt. | Modem metrika 100, Wi-Fi metrika 600. |
| **Automatikus (rendszer alapértelmezése)** | Nem szeretné, hogy az UAVcast-Pro bármit változtasson. | A NetworkManager saját metrikái. |

> **Váltson Modem elsőbbségre felszállás előtt**
>
> Ha a drón Wi-Fi elsőbbséggel száll fel, a kapcsolat a Wi-Fi-n marad, amíg a Wi-Fi el nem veszik, és a levegőben kell átváltania a modemre. Ez megszakítást okoz a telemetriában és a videóban. A **Modem elsőbbsége (kültéri mód)** beállítást a földön válassza ki.

A módosítás újraindítás nélkül érvényesül az aktív kapcsolatokon (*Változtatások alkalmazása…*).

> **Mely kapcsolatok módosulnak**
>
> A Wi-Fi metrikát a `preconfigured` nevű NetworkManager-kapcsolaton állítja be, ez az a név, amelyet a Raspberry Pi Imager ad az íráskor megadott Wi-Fi-nek. Más módon beállított Wi-Fi megtartja a saját metrikáját, az Ethernetet pedig soha nem módosítja.

## Interfészadatok

Az összegző kártyák az **Aktív interfészek**, az **Alapértelmezett átjáró** (és az az interfész, amelyen keresztül megy) és az **Összes interfész** adatait mutatják. A **Hálózati interfészek** listázza az egyes interfészeket a **Név**, **IP-cím**, **Átjáró**, **Állapot** (**Aktív**, **Inaktív**, **VPN**), **Sebesség**, **Típus** adatokkal, és hogy melyik az **Alapértelmezett**.

Gyakori interfésznevek:

| Név | Mit jelent |
| --- | --- |
| `eth0`, `end0` | Vezetékes Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Hagyományos modem |
| `usb0`, `eth1` | HiLink modem |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/networks/

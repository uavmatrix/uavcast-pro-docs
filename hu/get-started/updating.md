# UAVcast-Pro frissítése

> Frissítse az UAVcast-Pro szoftvert a webes felületről vagy a parancssorból, telepítsen régebbi verziót, és tudja meg, mi marad meg a beállításoknak, a szerverportnak és a felvételeknek.

Frissítse az UAVcast-Pro szoftvert az **Alkalmazás → Alkalmazás frissítése** menüpontból a webes felületen, vagy futtassa újra a telepítőt SSH-n keresztül. Mindkét módszer megtartja a beállításokat, a felhasználókat, a licencet és a felvételeket. A drónnak internet-hozzáféréssel kell rendelkeznie, a frissítés végén pedig újra kell indítani.

> **Soha ne frissítsen repülés előtt**
>
> A frissítés leállítja az UAVcast-Pro összes szolgáltatását, beleértve a telemetriát és a videót, és újraindítást igényel. A frissítést a földön végezze, a drón lefegyverzett állapotában.

## A frissítés a webes felületről

1. Lépjen az **Alkalmazás** oldalra. Az **Alkalmazás frissítése** kártyán látszik a **Jelenlegi verzió** és a **Legújabb verzió**. Ha újabb kiadás érhető el, zöld *Új verzió … elérhető* üzenet jelenik meg.
2. Hagyja a **Válassza ki a frissítés verzióját** mezőt a legújabb verzión, vagy válasszon másikat.
3. Válassza a **Frissítés …** gombot (vagy a **Frissítés most** gombot). Az **Előrehaladás** mutatja a letöltés és a telepítés lépéseit. Ez néhány percig tart, Pi Zero 2 W-n vagy Pi 3-on tovább.
4. Amikor megjelenik az **Újraindítás függőben** sáv, válassza az **Újraindítás most** gombot. Az eszköz újraindul.
5. Nyissa meg újra a webes felületet, és ellenőrizze a **Jelenlegi verzió** értékét.

![Alkalmazás frissítése kártya a jelenlegi és a legújabb verzióval, egy Új verzió érhető el üzenettel és a Frissítés gombbal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Alkalmazás → Alkalmazás frissítése, amikor újabb verzió érhető el.*

## Frissítés parancssorból

Futtassa újra a telepítőt. Ez lecseréli a programfájlokat, és megtartja az adatbázist:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Adott verzió telepítéséhez először listázza a verziókat (nincs szükség root-jogra), majd telepítsen egyet a `-b` kapcsolóval:

```bash
# Az eszközön elérhető verziók listázása
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Adott verzió telepítése
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Visszatérés régebbi verzióra

Válassza ki a régebbi verziót a **Válassza ki a frissítés verzióját** mezőben, és frissítsen a szokásos módon, vagy használja a `-b` kapcsolót a parancssorban. Az újabb verzióban végzett beállítások előfordulhat, hogy nem léteznek a régebbiben.

## Mit tart meg és mit cserél le a frissítés

| Megtartva | Lecserélve |
| --- | --- |
| Beállítási adatbázis (`/opt/uavcast-pro/uavcast.db`): földi állomások, kamera, modem, VPN, felhasználók, licenc | Programfájlok a `/opt/uavcast-pro` mappában (`build`, `dist`, `factory`, `install`) |
| Felvételek és telemetriai naplók | systemd-szolgáltatásfájlok |
| ZeroTier- és Tailscale-tagság | Rendszercsomagok, amelyektől az UAVcast-Pro függ (az apt frissíti) |

Az UAVcast-Pro 6.5.3-tól az **Alkalmazás** oldalon beállított egyéni **Szerver port** frissítéskor is megmarad. A korábbi verziók 80-ra állítják vissza. Ha ilyen verzióról frissít, a frissítés után a 80-as porton nyissa meg a webes felületet, és mentse el újra a portot.

## Változások megtekintése

Minden kiadás megjelenik a változásaival együtt a [változásnaplóban](https://docs.uavmatrix.com/hu/reference/changelog/). Olyan drónon, amely üzemszerűen repül, frissítés előtt olvassa el.

Source: https://docs.uavmatrix.com/hu/get-started/updating/

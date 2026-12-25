# Repülés látótávolságon túl 4G-n

> Drón repülése 4G/LTE-n az UAVcast-Pro, egy mobilmodem és a Fleet Manager VPN segítségével, telemetriával és élő videóval QGroundControlban vagy Mission Plannerben.

Ez az útmutató a drónt a műhelyasztaltól a mobilhálózaton át történő repülésig viszi: telemetria és élő videó QGroundControlban vagy Mission Plannerben, ahol mindkét végén van mobilhálózati lefedettség. A [Fleet Manager](https://docs.uavmatrix.com/hu/fleet-manager/) VPN-jét használja, amely az UAVcast-Pro licencével jár, így egyik oldalnak sincs szüksége nyilvános IP-címre vagy porttovábbításra.

**Időigény:** körülbelül egy óra. **Amire szüksége lesz:**

- Társszámítógép (Raspberry Pi 4 vagy 5, vagy egy másik [támogatott kártya](https://docs.uavmatrix.com/hu/reference/supported-hardware/)), az UAVcast-Pro [telepítve](https://docs.uavmatrix.com/hu/get-started/installation/) és a [licenc aktiválva](https://docs.uavmatrix.com/hu/get-started/license-activation/).
- MAVLink-kompatibilis repülésvezérlő (ArduPilot vagy PX4), USB-adatkábel vagy TELEM-bekötés.
- USB-s 4G/LTE modem és adathozzáférésű SIM-kártya. Először telefonon tiltsa le a SIM-kártya PIN-kódját, így elkerülheti a bajt.
- Kamera, ha videót is szeretne továbbítani.
- Laptop QGroundControllal vagy Mission Plannerrel, valamint a [Tailscale-kliens](https://tailscale.com/download).
- Egy [Fleet Manager-szervezet](https://docs.uavmatrix.com/hu/fleet-manager/set-up-organization/), amelyben tulajdonosi vagy admin szerepköre van.

> **Szabályok a látótávolságon kívüli (BVLOS) repüléshez**
>
> A látótávolságon kívüli (BVLOS) repüléshez a legtöbb országban engedély szükséges. Az UAVcast-Pro a kapcsolatot biztosítja; a működési engedély, a kockázatelemzés és a failsafe-beállítások a pilóta felelőssége.

## Hogyan működik együtt

```text
Repülésvezérlő ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetria és videó az adatfolyam-hozzárendelés portjain
```

A drón a MAVLink-üzeneteket és a H.264 videót a laptop VPN-címére küldi. A VPN úgy teszi elérhetővé a laptopot 4G-n, mintha mindkettő ugyanazon a helyi hálózaton lenne.

> **Saját VPN-t használna inkább?**
>
> A Fleet Manager helyett használhat saját ZeroTier-hálózatot vagy Tailscale-tailnetet is: lásd a [VPN](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/) és a [Távoli elérés a Tailscale-lel](https://docs.uavmatrix.com/hu/guides/remote-access-tailscale/) oldalakat. Az alábbi 1., 2. és 7–9. lépés változatlan marad.

## 1. A repülésvezérlő csatlakoztatása

1. Dugja be a repülésvezérlőt a társszámítógépbe USB-n keresztül, vagy kösse be a TELEM portot (TX→RX, RX→TX, GND→GND), és engedélyezze rajta a MAVLinket (`SERIALx_PROTOCOL = 2` ArduPilotnál, `MAV_x_CONFIG` PX4-nél).
2. Az UAVcast-Pro szoftverben nyissa meg a **Repülésvezérlő → Kapcsolat** menüt. A **Kapcsolat típusa** alatt válassza a **USB** vagy az **UART / soros** lehetőséget, a **Port** és a **Baud-ráta** mezőt pedig hagyja **Automatikus** értéken.
3. Várja meg, hogy az állapot **Csatlakozva** legyen, és a **Jármű** mezőben megjelenjen a jármű. Ha továbbra is a **Nincs heartbeat** felirat látszik, olvassa el a [MAVLink heartbeat hiánya](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/) részt.

## 2. A modem beállítása

1. Dugja be a modemet, és nyissa meg a **Modem** menüt.
2. Az **Engedélyezi a mobil modemet?** beállítást állítsa **Igen** értékre, és válassza ki a **Modem típusát**: a **HiLink** típust azokhoz a modemekhez, amelyek USB-s hálózati adapterként működnek (például Huawei E3372h), a **Hagyományos (PPP)** típust a többihez.
3. Hagyományos modem esetén hagyja üresen a **Hozzáférési pontnév (opcionális)** mezőt. Az UAVcast-Pro megkeresi a SIM-kártyához tartozó APN-t, és megjegyzi.
4. A **Modem adatai** alatt várja meg, hogy megjelenjen a mobilszolgáltató és egy IPv4-cím.
5. Lépjen a **Hálózatok** menübe, és válassza a **Modem elsőbbsége (kültéri mód)** lehetőséget, hogy az adatforgalom a modemen keresztül távozzon akkor is, ha van Wi-Fi a közelben.

Részletek: [Mobilmodem](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/). Ha a modem csatlakozik, de semmi nem tölt be: [Modem csatlakozik, nincs internet](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/).

## 3. A VPN bekapcsolása a Fleet Managerben

A Fleet Managerben nyissa meg a **Hálózat** menüt. Ha megjelenik a **VPN-hálózat engedélyezése** lehetőség, válassza ki. Ez létrehozza a szervezet privát hálózatát. Lásd: [Hálózat és VPN](https://docs.uavmatrix.com/hu/fleet-manager/network/).

## 4. A drón párosítása és a VPN-re kötése

1. Az UAVcast-Pro szoftverben lépjen a **Kezelés → Flottakezelés** menübe, és válassza a **Csatlakozás a Fleet Managerhez** lehetőséget. Jegyezze fel a 8 jegyű kódot.
2. A Fleet Managerben lépjen a **Flotta → Eszköz párosítása** menübe, adja meg a kódot, és erősítse meg az eszközt.
3. A **VPN-kapcsolat** lépésben hagyja bejelölve a **VPN engedélyezése ennél az UAV-nál** jelölőnégyzetet, és válassza a **Párosítás befejezése** gombot.
4. A drón a **Hálózat → Csatlakoztatott eszközök** alatt jelenik meg, **UAV** típussal és `100.x.y.z` címmel.

Részletes leírás: [Az első UAV párosítása](https://docs.uavmatrix.com/hu/fleet-manager/pair-uav/).

## 5. A laptop VPN-re kötése

1. Telepítse a Tailscale-t a laptopra. Tailscale-fiókra nincs szükség, mert a Fleet Manager saját VPN-szervert működtet.
2. A Fleet Managerben a **Hálózat → Eszközök** oldalon az **Eszköz csatlakoztatása** alatt másolja ki a **GCS csatlakozási parancs** feliratú parancsot, és futtassa a laptopon rendszergazdaként (macOS-en és Linuxon `sudo`-val).
3. A laptop megjelenik a **Csatlakoztatott eszközök** között. A **Típus** oszlopban válassza a **Beállítás** lehetőséget, jelölje ki a **Földi irányítóállomás (GCS)** lehetőséget, és válassza a **Beállítás befejezése** gombot.
4. Teszt: a laptopról futtassa a `ping <drone VPN IP>` parancsot. Ezután megnyithatja a drón webes felületét a `http://<drone VPN IP>/` címen.

Részletek és képernyőképek: [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/).

## 6. Telemetria és videó küldése a laptopra

1. A Fleet Managerben lépjen a **Hálózat → Adatfolyam-hozzárendelések** menübe, és válassza a **Hozzárendelés hozzáadása** lehetőséget.
2. Válassza ki a drónt és a laptopot, majd a **Hozzárendelés létrehozása** gombot. A Fleet Manager elküldi a célt a drónnak; az a drón **Földi állomások** oldalán jelenik meg, felhő ikonnal.
3. Olvassa le a hozzárendelés videó- és telemetriaportjait a **Portok** oszlopból. Az első drónnál egy laptopon ezek az alapértelmezett `5600` és `14550`.
4. A laptopon engedélyezze a bejövő UDP-forgalmat ezeken a portokon a tűzfalban (a parancsok: [Nincs videó, 3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/#check-3)).

## 7. A kamera indítása

1. Nyissa meg a **Kamera → Kamerabeállítások** menüt, az **Engedélyezi a kamerát?** beállítást állítsa **Igen** értékre, és a **Kamera kiválasztása** mezőben válassza ki a kamerát.
2. LTE-n kezdje a **Felbontás** 1280×720 értékkel, a **Válasszon FPS-t** 15–20 értékkel, a **Bitráta:** pedig körülbelül 1000–1500 kbps legyen.
3. A beállítások a módosításkor mentődnek. Ha a kamera még nem fut, nyomja meg az **Indítás** gombot.

## 8. A földi állomás megnyitása

- A **QGroundControl** magától csatlakozik az UDP 14550-es porthoz. Videóhoz a videóbeállításoknál állítsa be a **Source** mezőt **UDP h.264 Video Stream** értékre a hozzárendelés videoportján.
- **Mission Planner**: válassza a **UDP**-t, nyomja meg a **Connect** gombot, és adja meg a hozzárendelés telemetriaportját. Videóhoz állítsa be a GStreamer-forrást, ahogy a [Mission Planner](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/) oldalon le van írva.

## 9. 4G-s tesztelés repülés előtt

1. Kapcsolja ki a társszámítógép Wi-Fi-jét, vagy vigye messzebb a drónt tőle, hogy az egyetlen útvonal a modem legyen.
2. Ellenőrizze a **Műszerfalat**: a **Mobilhálózat** és a **VPN** legyen csatlakozva, a **Földi állomás** mezőben *Küldés* látszódjon, a **Videó** pedig fusson.
3. Figyelje a kapcsolatot 10 percen át a földön, lehetőleg a felszállási helyszínen. Figyeljen a videó megakadására és a telemetriahiányokra.
4. A **Repülésvezérlő → Kapcsolat** oldalon ellenőrizze a **GCS failsafe információ** részt. Ha az **Figyelmeztetés – GCS failsafe letiltva** feliratot mutatja, engedélyezze a GCS failsafe-et a repülésvezérlőn (ArduPilotnál: `FS_GCS_ENABL` Plane-en, `FS_GCS_ENABLE` Copteren; PX4-nél: `NAV_DLL_ACT`), és válassza ki a hozzá tartozó műveletet, hogy a drón a kapcsolat megszakadásakor magától cselekedjen.

> **Minden repülést rögzítsen**
>
> A **Kamera → Felvételek → Beállítások** menüben kapcsolja be az **Automatikus felvétel élesítéskor** beállítást. Így minden repülésről megkapja a videót és a telemetriai naplót, amelyet később visszanézhet: [Repülések rögzítése és visszanézése](https://docs.uavmatrix.com/hu/guides/recording-flight-review/).

> **A UAVnet megszűnik**
>
> A UAVnet, az UAVmatrix üzemeltetett ZeroTier-vezérlője a Fleet Manager javára megszűnik. Ha a drónjai ma UAVnet-hálózatot használnak, a fentiek szerint költöztesse őket a Fleet Manager VPN-jére.

## Következő lépések

- [Továbbítás több földi állomásra](https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/)
- [RTK-korrekciók hozzáadása NTRIP-szerverről](https://docs.uavmatrix.com/hu/guides/rtk-ntrip-caster/)
- Több drónt kezel? [Flotta bevezetése a Fleet Managerrel](https://docs.uavmatrix.com/hu/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/hu/guides/bvlos-4g/

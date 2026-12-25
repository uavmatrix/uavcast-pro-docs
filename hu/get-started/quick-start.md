# Gyors kezdés

> Csatlakoztasson MAVLink-repülésvezérlőt az UAVcast-Pro szoftverhez, és kapjon telemetriát és élő videót a Mission Plannerben vagy a QGroundControlban, előbb a helyi hálózaton, majd 4G/LTE-n keresztül.

Ez az útmutató egy telepített UAVcast-Pro szoftverrel rendelkező drónt visz el az élő telemetriáig és videóig a Mission Plannerben vagy a QGroundControlban. Először a helyi hálózaton dolgozik, ahol kevesebb minden mehet rosszul, majd áttér a 4G/LTE-re. A helyi rész körülbelül 10 percet vesz igénybe.

## Mielőtt kezdene

- Az UAVcast-Pro telepítve van, és az eszköz újra lett indítva. Lásd: [Telepítés](https://docs.uavmatrix.com/hu/get-started/installation/).
- A licenckulcs. Lásd: [Licenc és aktiválás](https://docs.uavmatrix.com/hu/get-started/license-activation/).
- A repülésvezérlő csatlakoztatva van a társszámítógéphez USB-n vagy a TELEM-porton keresztül, és be van kapcsolva.
- Egy kamera csatlakoztatva (opcionális).
- Egy laptop a Mission Plannerrel vagy a QGroundControllel, amely **ugyanazon a hálózaton** van, mint a drón. Jegyezze fel a laptop IP-címét (`ipconfig` Windowson, `ip a` Linuxon, **Rendszerbeállítások → Hálózat** macOS-en).

## 1. A licenc aktiválása

> A drón aktiválásához UAVcast-Pro licenc kell. Vásároljon egyet az UAVmatrix áruházban.
>
> [UAVcast-Pro megvásárlása](https://uavmatrix.com/hu/checkout) · [Csomagok és árak](https://uavmatrix.com/hu/products)

1. Nyissa meg a `http://<drone-ip>` címet a böngészőben. Az **Alkalmazás** oldal jelenik meg.
2. Illessze be a kulcsot a **Licenckulcs megadása** mezőbe, és válassza az **Ellenőrzés** gombot.

Feloldódik az oldalsáv. Most lépjen a **Felhasználók** menüpontra, válassza a **Felhasználó hozzáadása** gombot, és hozzon létre egy rendszergazdai fiókot, hogy a hálózaton senki ne férhessen hozzá a webes felülethez.

## 2. A repülésvezérlő csatlakoztatása

1. Lépjen a **Repülésvezérlő → Kapcsolat** oldalra.
2. A **Kapcsolat típusa** alatt válassza a **USB** vagy a **UART / Serial** lehetőséget, a bekötésnek megfelelően.
3. A **Port** és a **Baud-ráta** mezőt hagyja **Automatikus** állapotban.
4. Ha az állapotpanelen ez áll: **A kapcsolat leállt**, válassza a **Csatlakozás** gombot.
5. Várja meg, amíg az állapot **Csatlakozva** lesz. A **MAVLink-információk** kitöltődik a jármű típusával, a repülési móddal, a GPS-szel és az akkumulátorral, a felső sávban pedig megjelenik az **FC csatlakoztatva** felirat.

![Repülésvezérlő → Kapcsolat oldal, USB-n csatlakozva, a Kapcsolat-ellenőrzés négy sikeres lépéssel, és a MAVLink-vizsgáló](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Repülésvezérlő → Kapcsolat működő USB-kapcsolattal.*

Elakadt a **Eszközre várakozás**, a **Baud-ráta észlelése** vagy a **Nincs heartbeat** állapotnál? Válassza az **Automatikus észlelés** gombot, és olvassa el a **Kapcsolat-ellenőrzés** panelt: az megnevezi az első hibát. Részletek: [Repülésvezérlő](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/).

## 3. Telemetria és videó küldése a laptopra

1. Lépjen a **Földi állomások** oldalra. Ott már van egy üres célkártya.
2. Töltse ki a **Név** mezőt, például `Laptop` értékkel.
3. A **Cél IP-címe vagy gépneve** mezőbe írja be a laptop IPv4-címét, például `192.168.1.20`, és nyomja meg az Entert. A zöld pipa jelzi, hogy mentve lett.
4. Hagyja a **Telemetriaport** mezőt az alapértelmezett `14550`, a **Videóport** mezőt pedig az `5600` értéken.
5. Kapcsolja be a **Telemetria engedélyezése** opciót.
6. Ha van kamerája, kapcsolja be a **Videó engedélyezése** opciót.

A mezők a kilépéskor automatikusan mentődnek. Nincs Mentés gomb.

## 4. A kamera indítása

Ha nincs kamerája, hagyja ki ezt a részt.

1. Lépjen a **Kamera → Kamerabeállítások** oldalra.
2. Állítsa az **Engedélyezi a kamerát?** beállítást **Igen** értékre.
3. Kattintson a **CAM 1** helyre, és válassza ki a kamerát, például a *Raspberry Pi Camera - imx708 (CSI)* eszközt vagy az USB-webkamerát.
4. A **Kamerabeállítások** alatt válassza ki a **Felbontást**. Kezdje a `1280x720` értékkel, vagy a kamera által kínált legközelebbi mérettel.
5. Hagyja a **Válasszon FPS-t** mezőt **Auto** értéken, a **Bitráta** mezőt pedig `0` (automatikus) értéken.
6. Az **Adatfolyam beállításai** alatt jelölje be az **Engedélyezi az élő előnézetet?** lehetőséget, majd válassza az **Indítás** gombot. Az **Élő előnézet** megmutatja a képet.

## 5. A földi állomás megnyitása

**QGroundControl**

A QGroundControl alapértelmezés szerint az UDP 14550-es porton figyel, ezért a drón néhány másodpercen belül magától megjelenik.

Videóhoz kattintson a **Q** ikonra → **Application Settings** → **Video** (régebbi verziókban a **General** alatti **Video** szakasz). Állítsa a **Source** értékét **UDP h.264 Video Stream** értékre, és hagyja az alapértelmezett `5600`-as UDP-portot. A videó a Fly nézetben jelenik meg.

**Mission Planner**

A jobb felső sarokban válassza az **UDP**-t, válassza a **Connect** gombot, és fogadja el a `14550` portot.

![Mission Planner Flight Data nézete UDP-n csatlakozva: a jobb felső csatlakozási dobozban az UDP, a UDP14550-1-QUADRO kapcsolat és a DISCONNECT gomb látszik; a HUD DISARMED, Unhealthy AHRS és GPS: No Fix állapotot mutat](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*A Mission Planner UDP 14550-en csatlakozva: a csatlakozási doboz (jobb felül) a kapcsolatot és a DISCONNECT gombot mutatja. Próbapadi beállítás GPS nélkül, ezért látszik az Unhealthy AHRS és a GPS: No Fix a HUD-on.*

Videóhoz kattintson jobb gombbal a HUD-ra, válassza a **Video** → **Set GStreamer Source** menüpontot, és illessze be:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

A teljes, képernyőképekkel és megoldásokkal kiegészített útmutatók: [Mission Planner](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/android/), továbbá a GStreamer-útmutatók: [Windows](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-linux/) vagy [macOS](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/gstreamer-macos/).

> **Windows-tűzfal**
>
> A Windows blokkolja a bejövő UDP-forgalmat, hacsak az alkalmazás nem kért kivételt. Ha a telemetria vagy a videó nem érkezik meg, engedélyezze a Mission Plannert vagy a QGroundControlt a tűzfalon **privát és nyilvános** hálózatokon, vagy nyissa meg az UDP 14550-es és 5600-as portot.

Most már van telemetriája és videója a helyi hálózaton. A műszerfal **Földi állomás** sorában a *Sending · … packets/s* felirat látszik.

## 6. Repülés 4G/LTE-n

Mobilhálózaton a drónnak nincs olyan címe, amelyet a laptop elérne, ezért mindkettő ugyanahhoz a VPN-hez csatlakozik. A Fleet Manager VPN a licenccel jár.

1. Csatlakoztassa a modemet. A **Modem** oldalon állítsa a **Modem típusa** értékét **HiLink** vagy **Hagyományos (PPP)** értékre. A **Hozzáférési pontnév** mezőt hagyja üresen: az UAVcast-Pro megtalálja az APN-t. Lásd: [Mobilmodem](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/).
2. Jelentkezzen be a [Fleet Managerbe](https://fleet-manager.uavmatrix.com/), nyissa meg a **Hálózat** oldalt, és ha még nincs bekapcsolva, válassza a **VPN-hálózat engedélyezése** gombot.
3. Párosítsa a drónt. Az UAVcast-Pro szoftverben válassza a **Kezelés → Flottakezelés → Csatlakozás a Fleet Managerhez** menüpontot, majd a Fleet Managerben a **Flotta → Eszköz párosítása** menüpontban adja meg a kódot. Hagyja bejelölve a **VPN engedélyezése ennél az UAV-nál** lehetőséget.
4. Csatlakoztassa a laptopot a VPN-hez: telepítse a Tailscale-t, futtassa a Fleet Manager **Hálózat** oldalán megjelenő **GCS csatlakozási parancsot**, majd jelölje meg a laptopot **Földi irányítóállomás (GCS)** eszközként.
5. A **Hálózat → Adatfolyam-hozzárendelések** oldalon adjon hozzá egy hozzárendelést a drónról a laptopra. A Fleet Manager elküldi a célt a drónnak, a **Portok** oszlop pedig megmutatja, melyik porton kell figyelnie.
6. A **Hálózatok** oldalon válassza a **Modem elsőbbsége (kültéri mód)** lehetőséget, hogy a forgalom a modemen menjen, amikor a Wi-Fi kiesik.

Teljes útmutató: [Repülés a látótávolságon túl 4G-n](https://docs.uavmatrix.com/hu/guides/bvlos-4g/). Már van saját Tailscale- vagy ZeroTier-hálózata? Ehelyett csatlakoztassa hozzá a drónt és a laptopot, és a laptop VPN-IP-címét adja meg célként. Lásd: [VPN](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/).

> **Állítson be GCS failsafe-et LTE-n való repülés előtt**
>
> A mobilkapcsolatok szakadhatnak. Győződjön meg róla, hogy a repülésvezérlőn be van állítva a GCS failsafe (`FS_GCS_ENABLE` ArduPilotnál, `NAV_DLL_ACT` PX4-nél). A felső sávban a **GCS failsafe bekapcsolva** vagy a **GCS failsafe kikapcsolva** felirat látszik.

## Következő lépések

- [Két kamera, RC-kapcsolás és kettős adatfolyam](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/)
- [Minden repülés rögzítése a drónon](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/)
- [RTK-korrekciók 4G-n NTRIP-pel](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/ntrip-rtk/)
- [A drón párosítása a Fleet Managerrel](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/hu/get-started/quick-start/

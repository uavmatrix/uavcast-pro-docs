# Továbbítás több földi állomásra

> Telemetria és élő videó küldése egy drónról több QGroundControl- vagy Mission Planner-állomásra az UAVcast-Pro segítségével, csak olvasható megfigyelőkkel.

Egy drón, több képernyő: egy pilóta a Mission Planneren, egy hasznos teher kezelője a QGroundControlon, egy felügyelő az irodából figyel. Az UAVcast-Pro minden hozzáadott célnak telemetriát és videót küld, mindegyiknek a saját kapcsolóival.

## Hogyan működik

A **Földi állomások** alatt minden bejegyzés egy célt jelent: egy IPv4-címet, egy telemetriaportot és egy videóportot. Az UAVcast-Pro a következőket küldi:

- MAVLink-telemetria UDP-n a **Telemetriaport** (alapértelmezés: 14550) címére, ha a **Telemetria engedélyezése** be van kapcsolva,
- H.264-videó RTP/UDP-n a **Videóport** (alapértelmezés: 5600) címére, ha a **Videó engedélyezése** be van kapcsolva,
- semmit, ha a **Végpont engedélyezése** ki van kapcsolva.

Minden célról érkező parancs eljut a repülésvezérlőhöz, kivéve, ha az adott cél **Csak olvasható**.

## 1. Cél hozzáadása állomásonként

1. Nyissa meg a **Földi állomások** menüt, és minden állomáshoz nyomja meg egyszer a **Cél hozzáadása** gombot.
2. Adjon minden célnak olyan **Nevet**, amelyről felismeri a mezőben, például *Pilóta – Mission Planner* és *Hasznos teher – QGC*.
3. Írja be minden számítógép IPv4-címét a **Cél IP-címe vagy gépneve** mezőbe. 4G-n VPN-címeket használjon.
4. Ahol szükséges, kapcsolja be a **Telemetria engedélyezése** és a **Videó engedélyezése** beállítást. Az olyan állomás, amelynek csak telemetria kell, videó nélkül spórolja a sávszélességet.

![Földi állomások oldal két célkártyával és a Cél hozzáadása gombbal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Földi állomások két célkártyával. A Cél hozzáadása gomb állomásonként egy kártyát ad hozzá.*

## 2. Csak olvasható cél a megfigyelőknek

Azoknak, akik csak figyelhetnek, de soha nem repülhetnek, kapcsolja be a **Csak olvasható** beállítást a céljukon. Az állomás továbbra is megkapja az élő telemetriát, de nem változtathat semmit a járművön: a parancsait, az üzemmódváltásokat, az élesítést, a paraméterírásokat, a misszióírásokat és az RC-felülírásokat letiltja. Ez az UAVcast-Pro 6.5.3-as verziójától érvényes; a korábbi verziókban a Csak olvasható nem tiltja a paraméterírást. Ebben a módban a földi állomás szoftvere figyelmeztetéseket mutathat, mert néhány kérése (például a paraméterek vagy a misszió letöltése) válasz nélkül marad.

> **Két pilóta, egy drón**
>
> A Csak olvasható nélkül minden állomás irányíthatja a drónt. Egyeztessen arról, ki repül, és minden más állomást állítson csak olvasható módba.

## 3. Két állomás egy számítógépen

Egy számítógépen két program nem figyelhet ugyanazon a porton. Adjon hozzá két célt ugyanazzal az IP-címmel, de eltérő portokkal, például:

| Cél | Telemetriaport | Videóport |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Ezután állítsa be a második programot, hogy erre a portokra figyeljen (a QGroundControlban adjon hozzá egy UDP-s kommunikációs kapcsolatot a 14551-es porton, és állítsa az UDP videóportot 5603-ra).

Tartson **3 számnyi** távolságot a videóportok között (5600, 5603, 5606 …). Minden cél a saját videóportját használja, a második kamerához a videóport + 1 portot [kettős adatfolyamnál](https://docs.uavmatrix.com/hu/guides/dual-camera-rc-switching/), a hanghoz pedig a videóport + 2 portot [hangnál](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/). A közelebbi portok ütköznek, amint bekapcsolja a kettős adatfolyamot vagy a hangot.

## 4. A felmenő kapcsolat figyelése

Minden videocél az adatfolyam külön másolatát kapja. Három videocélhoz 1500 kbps-sel körülbelül 4.5 Mbit/s felmenő sávszélesség kell a drónról. 4G-n csak arra az állomásra küldjön videót, amelyiknek szüksége van rá, vagy csökkentse a bitrátát a **Kamera → Kamerabeállítások** menüben. A **Műszerfal → Hálózati forgalom** mutatja, mit küld ténylegesen a modem.

## 5. Minden állomás adatkapásának ellenőrzése

A **Műszerfalon** a **Földi állomás** sor ezt mutatja: *Küldés n célnak · x csomag/s*. A **Repülésvezérlő → Kapcsolat** oldalon lévő **Kapcsolat-ellenőrzés** felsorolja az egyes földi állomás-kimeneteket, valamint azokat a célokat, amelyeket kihagyott, mert az címük érvénytelen.

## Fleet Managerrel

A Fleet Managerben a földi állomások csatlakoznak a szervezet VPN-jéhez, és a **Hálózat** oldalon lévő **Adatfolyam-hozzárendelések** segítségével köti őket a drónokhoz. Minden további, ugyanahhoz a földi állomáshoz kötött drón saját portblokkot kap. Lásd: [Adatfolyam-hozzárendelések](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/).

Source: https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/

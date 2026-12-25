# Adatfolyam-hozzárendelések

> Videó és MAVLink továbbítása bármely drónról bármely földi állomásra VPN-en át, a Fleet Manager UDP-portkiosztása, valamint QGC és Mission Planner beállítása.

Az adatfolyam-hozzárendelés megmondja a drónnak, hogy a videóját és telemetriáját a szervezete VPN-jén keresztül egy földi állomásnak küldje. Egy drón több földi állomásra is küldhet adatfolyamot, és egy földi állomás több drónt is fogadhat. A Fleet Manager úgy választja ki a portokat, hogy az adatfolyamok sose ütközzenek.

## Mielőtt elkezdi

- A [VPN engedélyezve](https://docs.uavmatrix.com/hu/fleet-manager/network/#enable-vpn), és a drón a VPN-en van (típus **UAV** a **Csatlakoztatott eszközök** listában).
- A földi állomás [csatlakoztatva és **GCS**-ként beállítva](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/).
- **Tulajdonos** vagy **Admin** szerepkör.
- A drón **online** állapotban van. A Fleet Manager azonnal elküldi az új célokat az UAVcast-Pro szoftvernek, és megvárja a visszaigazolását.

## Hozzárendelés hozzáadása

1. Lépjen a **Hálózat → Adatfolyam-hozzárendelések** menübe, és válassza a **Hozzárendelés hozzáadása** gombot.
2. Az **Adatfolyam-hozzárendelés hozzáadása** ablakban válassza ki a **Drónt** és a **Földi állomást**.
3. Válassza a **Hozzárendelés létrehozása** gombot.

![Adatfolyam-hozzárendelés hozzáadása ablak drón- és földi állomásválasztóval, valamint az automatikus portokra vonatkozó megjegyzéssel](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Adatfolyam-hozzárendelés hozzáadása ablak egy kiválasztott drónnal és földi állomással, és a megjegyzés, hogy a portok automatikusan kerülnek kiosztásra.*

A hozzárendelés a táblázatban megjelenik, a **Videó** és **Telemetria** kapcsolókkal bekapcsolva, a **Portok** (videó / telemetria) oszlopával. Az UAVcast-Pro másodperceken belül küldeni kezd.

Ha a drón 15 másodpercen belül nem igazolja vissza, a Fleet Manager törli a hozzárendelést ezzel az üzenettel: **Nem sikerült elküldeni a konfigurációt a drónnak – lehet, hogy offline**. Ellenőrizze, hogy a drón online-e, és próbálja újra.

## Így kerülnek kiosztásra a portok

A portokat **földi állomásonként** számoljuk. Minden hozzárendelés saját UDP-portblokkot kap azon a földi állomáson, így a drónok sosem fedik egymást:

- egy **videó** port az 1. kamerának, utána pedig hely a **2. kamerának** (kettős adatfolyam) és a **hangnak**, amelyet az UAVcast-Pro a videóport utáni következő portokra küld;
- egy **telemetria** port a MAVLink-hez.

Az első hozzárendelés egy földi állomáson az alapértelmezett értékeket használja: videó **5600**, telemetria **14550**. A későbbi hozzárendelések a következő szabad blokkot kapják.

Néhány következmény, amelyet érdemes tudni:

- **Minden földi állomás az alapértelmezésekkel indul.** Ugyanannak a drónnak két laptopon eltérő portjai lehetnek, attól függően, hogy az adott laptop mit fogad még.
- **A felszabadult portokat újra kiosztja a rendszer.** Egy hozzárendelés törlése felszabadítja a blokkját, a laptop következő új hozzárendelése ezt használhatja.
- **A portok nem követik a drónt.** Egy hozzárendelés törlése és újbóli hozzáadása más portokat eredményezhet. A földi állomás szoftverének beállítása előtt mindig olvassa le a **Portok** oszlopot.
- A portokat a Fleet Manager osztja ki, és az alkalmazásban nem szerkeszthetők.
- A drónon kézzel beállított **Videóport (2. kamera)** megmarad, ha a Fleet Manager csak az UAVcast-Pro 6.5.3-as verziójától frissíti a célokat. Korábbi verzióknál a következő frissítés törli.

## A földi állomás szoftverének beállítása

Használja a hozzárendelés **Portok** oszlopában lévő portokat. Az adatfolyam a drón VPN-címéről érkezik.

**QGroundControl**

- **Telemetria:** a QGroundControl alapértelmezés szerint az UDP 14550-es porton figyel, így az első drón magától csatlakozik. További drónokhoz nyissa meg az **Alkalmazásbeállítások → Kommunikációs kapcsolatok** menüpontot, adjon hozzá **UDP** típusú kapcsolatot a hozzárendelés telemetriaportjával, és csatlakoztassa.
- **Videó:** az **Alkalmazásbeállítások → Videó** menüpontban (régebbi verziókban az **Általános** alatt) állítsa a **Forrás** mezőt **UDP h.264 Video Stream** értékre, az UDP-portot pedig a hozzárendelés videóportjára (az újabb verziókban **UDP URL**: `0.0.0.0:<port>`). A QGroundControl egyszerre csak egy videót mutat; több drón megtekintéséhez indítson második példányt, vagy használjon más drónokhoz videólejátszót.

**Mission Planner**

- **Telemetria:** a jobb felső sarokban lévő kapcsolódási legördülő listában válassza az **UDP**-t, majd a **Csatlakozás** gombot, és adja meg a hozzárendelés telemetriaportját. Több drónhoz portonként csatlakozzon egyszer; a Mission Planner rendszerazonosító szerint sorolja fel a járműveket.
- **Videó:** kattintson jobb gombbal a HUD-on, válassza a **Videó → GStreamer-forrás beállítása** menüpontot, és adjon meg egy olyan pipeline-t, amely a hozzárendelés videóportját figyeli. A pontos pipeline-ért lásd: [Mission Planner](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/mission-planner/).

> **Minden drónnak egyedi MAVLink-rendszerazonosítót adjon**
>
> Ha egy földi állomás több drónt fogad, minden repülésvezérlőnek egyedi `SYSID_THISMAV` (ArduPilot) vagy `MAV_SYS_ID` (PX4) értékre van szüksége. Különben a földi állomás összekeveri őket.

Több jármű egy állomásról történő kezeléséről bővebben: [Adatfolyam több földi állomásra](https://docs.uavmatrix.com/hu/guides/multiple-ground-stations/).

## Hozzárendelés szüneteltetése vagy eltávolítása

- A táblázatban kapcsolja ki a **Videó** vagy a **Telemetria** kapcsolót, így az adatfolyam leáll anélkül, hogy a hozzárendelés vagy a portjai elvesznének. Ezt akkor tegye, amikor a drón online, hogy megkapja a módosítást.
- A hozzárendelés törléséhez válassza a kuka ikont. A portok szabaddá válnak a földi állomás következő hozzárendelése számára.

Nagy flottában a keresőmezővel és a **Videó állapota** szűrővel (**Minden videó**, **Videó be**, **Videó ki**) keresse meg a hozzárendeléseket.

![Adatfolyam-hozzárendelések táblázat a drónokkal, földi állomásokkal, videó- és telemetriakapcsolókkal és portokkal](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Adatfolyam-hozzárendelések fül: minden hozzárendelésnél látható a drón, a földi állomás, a Videó és Telemetria kapcsoló, valamint a portok.*

## Hozzárendelések az UAV oldalán

Minden drón [UAV oldalán](https://docs.uavmatrix.com/hu/fleet-manager/fleet/uav-details/#connected-ground-stations) a **Csatlakoztatott földi állomások** alatt láthatók a földi állomások ugyanazokkal a kapcsolókkal és a **Szünet** / **Folytatás** gombokkal. Ott a **GCS hozzáadása** ugyanúgy hoz létre hozzárendelést, mint itt a **Hozzárendelés hozzáadása**, a földi állomás következő szabad portjaival.

## Nem érkezik adatfolyam?

Lásd: [Nincs telemetria a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/) és [Nincs videó a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/). A leggyakoribb okok: a laptop tűzfala blokkolja a bejövő UDP-forgalmat, a földi állomás szoftvere rossz porton figyel, vagy az adatfolyam ki van kapcsolva a hozzárendelésben.

Source: https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/

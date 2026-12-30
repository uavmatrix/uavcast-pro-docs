# Repülési térkép

> Kövesse a drónt élőben az UAVcast-Pro Repülési térképen kokpit HUD-dal, videóablakokkal, élesítéssel és lefegyverzéssel, repülési módokkal, RTL-lel, körözéssel, GCS failsafe-fel és a repülésvezérlő üzeneteivel.

Az UAVcast-Pro beépített, böngészőből használható földi állomása a Repülési térkép. A drónt mutatja a térképen az iránya, a nyoma, az aktív misszió és a home pozíció jelölésével, kokpit HUD-dal, élő videóval és a repülésvezérlő üzeneteivel. Élesíthet és lefegyverezhet, módot válthat, elindíthat egy missziót, és RTL-t vagy körözést indíthat, mindezt megerősítő párbeszédablakokon keresztül. Nyissa meg a **Repülési térkép → Térképnézet** lapot.

Ez a figyelésre és egyszerű parancsokra való bármelyik telefonról, tabletről vagy laptopról. A teljes misszióteervezéshez és a paraméteres munkához továbbra is használja a Mission Plannert vagy a QGroundControlt mellette.

![Repülési térkép a térképpel, a kokpit HUD-dal a jobb oldalon, és az Állapot fül kártyáival: kapcsolat, akkumulátor, repülésvezérlő, telemetria, GPS és helyzet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Repülési térkép → Térképnézet egy olyan padi egységen, amelynek nincs GPS-pozíciója, ezért a térkép nem mutat drónpozíciót.*

## Elrendezés

- **Térkép** (bal oldal): a drón az irányával, nyomával, a home-jelölővel és a misszióval. A **Műholdak** a műholdak számát mutatja; az **Automatikus panorámázás** középen tartja a drónt. A rétegeket a rétegváltó gombbal válthatja (**Utcatérkép**, **Műholdas** és mások). Ha a drónnak nincs GPS-pozíciója, a **Nincs GPS-pozíció** üzenetet látja: *Legalább 4 műhold szükséges*.
- **Felső sáv**: a **Felvétel** gombok (**Telemetria**, **CAM 1**, **CAM 2**), a szabad felvételi terület, a telemetria frissítési sebessége (**1 Hz**-től **10 Hz**-ig), az aktuális adatsebesség, valamint egy gomb, amellyel a térkép saját ablakban nyílik meg.
- **Kokpit** (jobb oldal): dőlésszög-HUD sebesség- és magasságszalagokkal, az aktuális repülési mód, az élesítési állapot, az akkumulátorfeszültség és a legutóbbi PreArm üzenet.
- **Oldalsó fülek**: **Állapot**, **Műszer**, **Műveletek**, **Üzenetek** és **Felvételek**. Húzza a panel szélét az átméretezéshez; a fogantyúra duplán kattintva állítsa vissza.
- **Videóablakok**: aktív kamerafolyamonként egy. Húzhatók, maximalizálhatók, minimalizálhatók vagy elrejthetők; az elrejtett ablakok a térkép alján fülekként dokkolnak.

A minden oldalon látható felső sáv is mutatja a **FC csatlakoztatva** jelzést, az **Élesítve**/**Lefegyverezve** állapotot, a jármű típusát, a repülési módot, valamint a **GCS failsafe bekapcsolva** vagy **GCS failsafe kikapcsolva** állapotot.

## Élesítés és lefegyverzés

1. Nyissa meg a **Műveletek** fület, vagy használja a kokpit alatti élesítési gombot.
2. Válassza az **Élesítés** lehetőséget. A párbeszédablak figyelmeztet: *A légcsavarok elkezdhetnek forogni. Győződjön meg róla, hogy senki nincs a drón közelében, és a környéke szabad.*
3. Erősítse meg az **Élesítés** gombbal.

A repülésvezérlő saját élesítés előtti ellenőrzései továbbra is döntenek. Ha nem engedi, ezt látja: *A drón nem engedte az élesítést. Ellenőrizze a képernyőn látható PreArm üzenetet.* Az okot a kokpit alatt és az **Üzenetek** fülön látja.

A **Lefegyverzés** azonnal leállítja a motorokat. Repülés közben a repülésvezérlő nem engedi.

## Repülési mód váltása

Válasszon módot a repülési mód vezérlőjéből. A lista a jármű típusának felel meg (Copter, Plane, Rover, Sub), és csoportokba van rendezve: **Biztonságos módok** (pozíciótartás és stabilizálás), **Navigáció** (autonóm módok) és **Haladó** (kézi és vészhelyzeti módok). A nagyobb kockázatú módokat figyelmeztető ikon jelöli, és a parancs elküldése előtt megerősítést kérnek.

## Műveletek fül

| Csoport | Gombok | Mi történik |
| --- | --- | --- |
| **Misszió** | **Beolvasás**, **Elrejtés**, **Indítás**, **Törlés** | A **Beolvasás** betölti a missziót a repülésvezérlőről a térképre. Az **Indítás** elindítja (megerősítéssel). A **Törlés** törli a missziót a repülésvezérlőről, és megvárja annak visszaigazolását. |
| **Módok** | **Korl. körözés**, **RTL** | Gyors módváltások. |
| **Repülés előtt** | **Repülés előtti kalibrálás**, **Misszió betöltése**, **Misszió törlése** | A kalibrálás a repülésvezérlő földi kalibrálását futtatja (giroszkóp, barométer). Csak a földön. |
| **Vészhelyzeti parancsok** | **Visszatérés a felszállási pontra**, **Korlátlan körözés** | Megerősítés után. Az RTL a repülésvezérlő beállításai szerint tér vissza, és leszáll vagy körözni kezd. A **Korlátlan körözés** az aktuális pozíció körül kering. |
| **Failsafe** | **GCS failsafe** kapcsoló | Beírja a `FS_GCS_ENABLE` (Copter) és a `FS_GCS_ENABL` (Plane) értéket a repülésvezérlőre. |

> **Kapcsolja be a GCS failsafe-et mobilhálózaton történő repülésnél**
>
> A GCS failsafe akkor lép működésbe, amikor a repülésvezérlő nem kap MAVLink heartbeat-jeleket a földi állomástól. 4G/LTE-n a kapcsolat bármikor megszakadhat. Mielőtt rá támaszkodik, a földi állomáson állítsa be, mit tegyen a failsafe (`FS_GCS_ENABLE` művelet, `FS_GCS_TIMEOUT`).

Csak olvasási jogosultsággal rendelkező felhasználók látják a Műveletek fület, de nem használhatják (*Csak olvasási jogosultsággal nem vezérelhető a drón*).

## Üzenetek

Az **Üzenetek** listázza a repülésvezérlő összes szöveges üzenetét. A jelenlegi problémákat (például élesítés előtti hibákat) az **Aktív riasztások** mutatja, az Üzenetnaplótól külön. Kapcsolja be a **Csak a problémák** opciót a rutinüzenetek elrejtéséhez, a **Napló törlése** gombbal pedig újrakezdheti. A fül jelvénye az aktív riasztások számát mutatja.

## Állapot és Műszer fül

- **Állapot**: kártyák a **KAPCSOLAT** (csomagvesztés, kapcsolódva), a **REPÜLÉSVEZÉRLŐ** (élesítve, mód, jármű), a telemetria adatsebessége, a pozíció, a **GPS** (GPS-pozíció, műholdak, **MAGASSÁG (AGL)**, **MAGASSÁG (AMSL)**) és az **AKKUMULÁTOR**.
- **Műszer**: a kerek műszerek ugyanazokat az adatokat mutatják.

Az AGL a felszállási ponttól mért magasság; az AMSL a tengerszint feletti magasság.

## Térképbeállítások

| Beállítás | Mit csinál |
| --- | --- |
| **Automatikus panorámázás** | A drónt a térkép közepén tartja. |
| **A jármű irányának megjelenítése** | Irányvonalat rajzol a drónból. |
| **Nyom hossza** | A repülési nyomban megtartott pontok száma. |
| **Nyom színe** | A nyom színe. A **Nyom törlése** eltávolítja. |
| **Távolság megjelenítése a home-tól** | A home-jelölőig mért távolságot mutatja. |
| **Visszaállítás alapértelmezésre** | Visszaállítja az összes térképbeállítást. |

## Kiemelt ablakok

- **Repülési térkép ablak**: a felső sáv jobb oldalán lévő gomb csak a térképet nyitja meg új ablakban (`/flightmapwindow`), második monitorhoz méretezve.
- **HUD-ablak**: a kokpitből a HUD saját ablakban nyitható meg (`/hud`).

![Kokpit HUD dőlésszög-jelzővel, sebesség- és magasságszalagokkal, iránnyal és repülési módval](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*A kokpit HUD a /hud címen. A horizont fejjel lefelé látszik, mert ennek a padi egységnek a repülésvezérlője fejjel lefelé van szerelve.*

## A telemetria frissítési gyakorisága

A felső sáv gyakoriságválasztója (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) azt állítja be, milyen gyakran küldi az UAVcast-Pro a telemetriát a böngészőnek. Ez nem változtatja meg, mit kapnak a földi állomások. Lassú kapcsolat esetén, a webes felülethez használjon alacsony értéket.

## Kapcsolódó oldalak

- [Missziótervezés fül](https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/mission-planner/)
- [Rádió (RC-csatornák)](https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/radio/)
- [MAVLink-vizsgáló](https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/inspector/)
- [Repülésanalitika](https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/flight-analytics/)
- [Felvételek és repüléselemzés](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/

# Felvételek és repülés-visszanézés

> Kamera videó és MAVLink-telemetria rögzítése a dróntól az UAVcast-Pro szoftverrel, automatikusan élesítéskor, SD-kártyára vagy USB SSD-re, és repülések visszanézése videóval, térképpel és adatokkal.

Az UAVcast-Pro minden repülést a drónon rögzít: a kameravideót és egy MAVLink-telemetrianaplót (`.tlog`). A felvétel a már kódolt adatfolyamot használja, ezért nem jelent plusz processzorterhelést, és soha nem szakítja meg az élő videót a földi állomásnak. Mivel a fájlok a drónon íródnak, teljes minőségű videót kap akkor is, ha a mobilhálózati kapcsolat megszakad. A felvétel élesítéskor automatikusan indul, vagy kézzel a Repülési térképről. A funkcióhoz 6.5.1-es vagy újabb verzió szükséges.

Nyissa meg a **Kamera → Felvételek** oldalt. Két lapja van: a **Könyvtár** és a **Beállítások**.

![Felvételi könyvtár tárhelysávval és két rögzített repüléssel, időtartamokkal, CAM 1 és Telemetria jelzésekkel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Felvételek → Könyvtár két rögzített repüléssel.*

## Automatikus rögzítés élesítéskor

Ez alapértelmezés szerint be van kapcsolva. A felvétel a motorok élesítésekor indul, és a lefegyverzésükkor áll le. Ha repülés közben megszakad a kapcsolat, a felvétel folytatódik.

Mielőtt ezzel számolna:

- Ellenőrizze a szabad helyet a **Felvételi tárhely** részben a Repülési térképen vagy a **Beállítások** oldalon.
- A felvételhez nem kell bekapcsolni az **Engedélyezi az élő előnézetet?** opciót. Ha a rögzítés be van kapcsolva, a kamera a beépített médiaszerveren akkor is megtart egy másolatot az adatfolyamról, ha az előnézet ki van kapcsolva.

## Kézi rögzítés

A Repülési térkép felső sávjában van egy **Felvétel** csoport: a **CAM 1** (kettős adatfolyam esetén a **CAM 2** is) a videó indításához és leállításához, a **Telemetria** pedig a telemetrianapló indításához és leállításához. Piros pont jelzi, mi rögzít. A csak olvasható felhasználók nem indíthatnak felvételt.

## Tárolási beállítások

Nyissa meg a **Kamera → Felvételek → Beállítások** oldalt.

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Tárolási hely** | **Belső tárhely** | Belső tárhely, észlelt USB-meghajtó vagy SSD, **Vagy másik mappa** | Dugjon be egy lemezt, és kattintson a **Lemezek keresése újra** gombra, hogy megjelenjen. A belső tárhely a `/opt/uavcast-pro/recordings/video`. |
| **Szabadon hagyandó** | `2` GB | 0.5–1000 GB | A felvétel sosem tölti meg a lemezt e fölé. A rendszernek is kell hely. |
| **Legrégebbi felvételek törlése, ha kevés a hely** | Be | Be, ki | Mint egy autós kamera: hely hiányában soha nem áll le a felvétel. Kikapcsolva a felvétel leáll. |
| **Törlés, ha régebbi, mint** | `0` nap | 0–3650 nap | A `0` addig tartja meg a felvételeket, amíg szükség van a helyre. |
| **Automatikus felvétel élesítéskor** | Be | Be, ki |  |
| **1. kamera felvétele** | Be | Be, ki | Az automatikus rögzítésre vonatkozik. |
| **2. kamera felvétele** | Be | Be, ki | Csak kettős adatfolyam esetén. |
| **Fájlhossz** | `1` perc | 1–30 perc | A videó ilyen hosszú darabokban mentődik. A rövidebb darabok áramszünet után kevesebbet vesznek el. |
| **Telemetria rögzítése** | **Élesítve** | **Élesítve**, **Mindig, amíg csatlakoztatva van**, **Ki** | A videó mellett látható `.tlog`. A **Mindig, amíg csatlakoztatva van** lehetőség a földön is naplóz, és minden élesítéskor, lefegyverzéskor és óránként új fájlt indít. |

![Felvételi beállítások: a Belső tárhely van kiválasztva, 2 GB szabadon hagyva, a régi felvételek törlése és az élesítéskor történő automatikus felvétel be van kapcsolva](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*A Belső tárhely van kiválasztva, az élesítéskor történő automatikus felvétellel.*

> **Felvétel USB SSD-re**
>
> Egy USB 3-as SSD gyorsabb és sokkal tartósabb, mint a microSD-kártya folyamatos videóhoz. Dugja be, kattintson a **Lemezek keresése újra** gombra, majd válassza ki a **Tárolási hely** alatt.

## Fájlok és formátumok

- A videó töredezett MP4-szegmensekben íródik, amelyek repülés közbeni áramszünet után is lejátszhatók maradnak. A letöltések MP4 formátumúak.
- A telemetria szabványos MAVLink `.tlog`, amely olvasható a Mission Plannerben, a MAVExploreren, az UAV Log Vieweren és a [Repülésanalitikában](https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/flight-analytics/).
- A könyvtárban egy felvétel egyetlen klipnek számít, ha a fájljai egymást követik, és közöttük nincs 15 másodpercnél hosszabb szünet.

## Repülés visszanézése

Egy felvételnél kattintson a **Lejátszás** gombra, és megnyílik a **Repülés-visszanézés**: a videó, a térképi útvonal, a pilótafülke-nézet és a repülési adatok egy idővonalon.

- Az idővonalon megjelölődnek az **Élesítve** és **Lefegyverezve** események, valamint a repülési módváltások.
- **10 másodperc vissza**, **Lejátszás**/**Szünet**, **10 másodperc előre** és **Lejátszási sebesség** (0.5× és 4× között).
- Két kamera esetén a **Videó elrendezésének módosítása** a **Kép a képben** és az **Egymás mellett** között vált; az **Ezt a kamerát nagyban mutatja** opció felcseréli őket.
- Az adatpanel az aktuális pillanatban mutatja a **Magasság**, a **Sebesség**, az **Akkumulátor**, a **Műholdak** és a **Mód** értékeket.
- A **Letöltés** MP4-ként menti a klipet.

![Repülés-visszanézés lejátszó: videóterület, térképi útvonal, pilótafülke-nézet és idővonal lejátszóvezérlőkkel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Repülés-visszanézés: videó, térkép, pilótafülke-nézet és telemetria egy idővonalon.*

Ha a lejátszó ezt írja: *Ehhez a felvételhez nincs telemetrianapló*, akkor a telemetria nem rögzített abban az időben (alapértelmezés szerint csak élesítve naplóz).

## Felvételek törlése

Kattintson egy felvételnél a **Törlés** gombra. Ha van hozzá telemetrianapló is, válassza a **Csak a videó törlése** vagy a **Videó és telemetria törlése** lehetőséget. A törlés végleges. A még futó felvételt először le kell állítani.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/

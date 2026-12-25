# Repülések rögzítése és visszanézése

> Kamera videó és telemetria automatikus rögzítése a drónon élesítéskor, tárolás USB-n vagy SSD-n, és a videó, a térkép és a repülési adatok visszajátszása egy idővonalon.

A v6.5.1-es verziótól kezdve az UAVcast-Pro magán a drónon rögzít: kamera videó és telemetriai napló, egyetlen kattintással a repülési térképen, vagy automatikusan minden élesítéskor. A rögzítés a már kódolt adatfolyamot használja fel, így nem terheli extra CPU-val, és soha nem szakítja meg a földi állomásnak küldött élő videót. Ezután a repüléselemző lejátszó egy idővonalon mutatja a videót, a térképi útvonalat, a pilótafülke-nézetet és a repülési adatokat.

## 1. A felvételek helyének kiválasztása

1. Ha oda szeretne rögzíteni, dugjon be egy USB-meghajtót vagy SSD-t. A felvételek gyorsan megtöltik a tárhelyet, és egy USB-s SSD robusztusabb, mint egy SD-kártya.
2. Nyissa meg a **Kamera → Felvételek** menüt, és a **Beállítások** fület.
3. A **Tárolási hely** alatt válassza ki a lemezt, vagy a **Belső tárhely** lehetőséget. Ha a meghajtót az oldal megnyitása után dugta be, nyomja meg a **Lemezek keresése újra** gombot. A **Vagy másik mappa** lehetőséggel megadhat egy útvonalat, és a **Ezt a mappát használja** gombbal erősítheti meg.
4. Állítsa be a **Szabadon hagyandó** értéket (alapértelmezés: 2 GB). A rögzítés soha nem tölti meg a lemezt ezen felül.

![Felvételek beállításai fül: tárolási hely, szabadon hagyandó, a legrégebbi felvételek törlése, törlés régebbi felvételeknél és automatikus felvétel élesítéskor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Felvételek → Beállítások, a Belső tárhely kiválasztva és az Automatikus felvétel élesítéskor bekapcsolva.*

## 2. A rögzítés idejének beállítása

| Beállítás | Alapértelmezés | Mit csinál |
| --- | --- | --- |
| **Automatikus felvétel élesítéskor** | Be | Az élesítéskor (amikor a motorok élesek lesznek) elindul, a lefegyverezéskor leáll. Ha a kapcsolat megszakad repülés közben, a felvétel folytatódik. |
| **1. kamera felvétele** / **2. kamera felvétele** | Be | A 2. kamera csak akkor rögzít, ha a kettős adatfolyam be van kapcsolva. |
| **Legrégebbi felvételek törlése, ha kevés a hely** | Be | Mint egy menetrögzítő: a rögzítés soha nem áll le helyhiány miatt. Ha ki van kapcsolva, a rögzítés helyette leáll. |
| **Törlés, ha régebbi, mint** | 0 nap | A 0 érték mindaddig megtartja a felvételeket, amíg a hely szükségessé nem válik. |
| **Fájlhossz** | 1 perc | A felvételek 1–30 perces darabokban mentődnek. A rövidebb darabokból áramkimaradás után kevesebb vész el. |
| **Telemetria rögzítése** | **Élesítve** | **Mindig, amíg csatlakoztatva van** a földön is naplóz, és minden élesítésnél, lefegyverezésnél és óránként új fájlt kezd. **Ki** csak videót rögzít. |

## 3. Kézi rögzítés

A **Repülési térkép**en a **Felvétel** gombok indítják és állítják le az egyes kamerákat (**1. kamera felvétele**, **1. kamera felvételének leállítása**) és a telemetriai naplót. A csak olvasható felhasználók nézhetnek, de nem indíthatnak felvételt.

## 4. Egy repülés megkeresése

Nyissa meg a **Kamera → Felvételek → Könyvtár** menüt. Minden repülés listázva van a videójával, előnézeti képével és a telemetriájával. A folyamatban lévő felvétel **REC** jelvénnyel jelenik meg.

![Felvételi könyvtár tárolási sávval és két rögzített repüléssel, mindegyiken CAM 1 és telemetria jelvény, valamint lejátszás gomb](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Felvételek → Könyvtár két rögzített repüléssel, mindegyik kamera videóval és telemetriával.*

A könyvtárból a következőket teheti:

- **Lejátszás** egy repülést a repüléselemző lejátszóban,
- **Letöltés** videóklipeket MP4 formátumban,
- **Törlés** egy felvételt: **Csak a videó törlése** vagy **Videó és telemetria törlése**.

## 5. A repülés visszanézése

A repüléselemző lejátszó egy idővonalon játssza le a videót a térképi útvonal, a pilótafülke-nézet és a repülési adatok (**Magasság**, **Sebesség**, **Akkumulátor**, **Műholdak**, **Mód**) mellett.

![Repüléselemző lejátszó: videoterület, térkép, pilótafülke-nézet és egy idővonal lejátszásvezérlőkkel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Repüléselemző lejátszó: videó, térkép és pilótafülke-nézet egy idővonal felett.*

- Az idővonalon jelölve vannak az élesítések, a lefegyverezések és a repülési módváltások, így a fontos pillanathoz ugorhat.
- Használja a **10 másodperc vissza** és a **10 másodperc előre** gombot, valamint a **Lejátszási sebesség** értéket 0.5×-tól 4×-ig.
- Két kamera esetén a **Videó elrendezésének módosítása** gomb a **Kép a képben** és az **Egymás mellett** nézet között vált; a **Ezt a kamerát nagyban mutatja** gomb felcseréli őket.
- Ha egy felvételhez nincs telemetria, a lejátszó ezt írja: *Ehhez a felvételhez nincs telemetriai napló. A telemetria a drón élesítése alatt kerül naplózásra.*

## Jó tudni

- A felvételek a drónon tárolódnak. Töltse le, amit meg akar tartani, mielőtt a **Legrégebbi felvételek törlése, ha kevés a hely** eltávolítaná.
- A műszerfal **Tárhely** kártyája és a **Felvételi tárhely** összesítés mutatja a szabad helyet.
- A rögzítés folytatódik akkor is, ha az **Engedélyezi az élő előnézetet?** ki van kapcsolva.
- Ha a felvételi szolgáltatás nem válaszol, az oldal ezt írja: *A felvételi szolgáltatás nem válaszol.* Indítsa újra a kameraszolgáltatást a **Kamera → Kamerabeállítások** menüből, és ha ismét előfordul, [gyűjtse össze a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/hu/guides/recording-flight-review/

# Két kamera: RC-váltás vagy kettős adatfolyam

> Csatlakoztasson két kamerát az UAVcast-Prohoz, és váltson közöttük az RC-adóról, vagy sugározza mindkettőt egyszerre kettős adatfolyammal. Beállítás, portok és CPU.

Az UAVcast-Pro két kamerát is kezel, például egy előre néző és egy lefelé néző vagy zoomos kamerát. Két mód közül választhat:

|  | **Váltás** (alapértelmezett) | **Kettős adatfolyam** |
| --- | --- | --- |
| Ezt kapja a földi állomás | Egy videó-adatfolyam, amely az 1. vagy a 2. kamerát mutatja | Két videó-adatfolyam egyidejűleg |
| Így választ | A kamerajelvények a webes felületen, vagy egy RC-csatorna | Mindkettő mindig élőben |
| Portok | **Videóport** | Az 1. kamera a **Videóport** mezőn, a 2. kamera a **Videóport (2. kamera)** mezőn (alapérték: Videóport + 1) |
| CPU és sávszélesség | Egy kódolás | Két kódolás, a felmenő forgalom nagyjából duplája |

## 1. A második kamera hozzáadása

1. Csatlakoztassa mindkét kamerát. Két CSI-kamera Pi 5-ön, egy CSI- és egy USB-kamera, vagy két USB-kamera mind működik.
2. Nyissa meg a **Kamera → Kamerabeállítások** menüt. A kameraherelyek a **CAM 1** és a **CAM 2** feliratot mutatják.
3. Kattintson a második helyen lévő **Kamera hozzáadása** gombra, és válassza ki a kamerát.
4. **Az 1. kamera felbontása és FPS-e lesz használva** váltási módban. Ha a 2. kamera támogatja az 1. kamera felbontását, kapcsolja be az **Igazítás az 1. kamera felbontásához** beállítást; ellenkező esetben a 2. kamera a saját felbontását használja, és a rendszer átméretezi.

Ha egy kamera nincs a listában, lásd: [A kamera nem érzékelhető](https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/).

## 2a. Kamerák váltása az adóról

1. Az **RC-csatornás kameraváltás** alatt kapcsolja be az **RC-csatornás kameraváltás engedélyezése** beállítást.
2. Válasszon szabad csatornát az **RC-csatorna** mezőben. Az alapértelmezett a 7. csatorna.
3. Rendelje hozzá az adó egyik kétállású kapcsolóját ehhez a csatornához.
4. Kapcsolja át a kapcsolót, és figyelje az **Aktuális PWM** értéket: 1500 µs alatt az 1. kamera, 1500 µs felett a 2. kamera lesz kiválasztva.

![Kameravezérlő panel: az Engedélyezi a kamerát? értéke Igen, a CAM 1 foglalt, a Kamera hozzáadása hely üres](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kameravezérlő panel egy kamerával. Az RC-csatornás kameraváltás panel csak akkor jelenik meg alatta, ha a CAM 2 hozzá van adva és a kettős adatfolyam ki van kapcsolva.*

Amíg az RC-váltás be van kapcsolva, a webes felület kamerajelvényei nem váltanak kamerát. Kapcsolja ki az RC-váltást, ha ismét kézzel szeretne kamerát választani.

## 2b. Mindkét kamera egyidejű továbbítása

1. Kapcsolja be a **Kettős adatfolyam** beállítást. A jelvény a **Mindkettő élőben** feliratot mutatja.
2. Most minden kameránál külön felbontás, FPS és bitráta van a **Kameránkénti beállítások** alatt.
3. Nyissa meg a **Földi állomások** menüt. Minden célnál most a **Videóport (2. kamera)** látszik. Hagyja üresen, ekkor a **Videóport** + 1 (5601) lesz használatban, vagy adjon meg egy portot.
4. A földi állomáson erre a portra fogadja a második adatfolyamot, például egy második QGroundControl-videóforrással vagy egy GStreamer-ablakkal. Lásd: [Földi állomások és videó](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/#set-up-the-receiving-side) a QGroundControl, a Mission Planner és a GStreamer beállításához minden operációs rendszeren.

> **Figyelje a CPU-t**
>
> Az UAVcast-Pro szoftveresen kódolja a videót. Két adatfolyamnál figyelje a **Rendszerterhelés** értéket. Ha az **A CPU közel van a határához** üzenetet látja, csökkentse az egyik adatfolyam felbontását vagy bitrátáját, vagy kapcsolja ki a második adatfolyamot. Kettős adatfolyamhoz Raspberry Pi 4 vagy 5 ajánlott.

A **Repülési térkép** minden aktív adatfolyamhoz egy videóablakot mutat. Ezeket a térkép alján, füleken keresztül el is rejtheti.

## Portok tervezése

Kettős adatfolyam mellett minden célállomás két videóportot használ, a hang (ha a **Hang küldése a földi állomásoknak** be van kapcsolva) pedig a videóport + 2 portot. Ha több célt ad hozzá ugyanazon a számítógépen, legyen a videóportjaik között legalább három szám különbség, például 5600 és 5610.

## Mindkét kamera felvétele

A **Kamera → Felvételek → Beállítások** menüben a **2. kamera felvétele** csak akkor működik, ha a kettős adatfolyam be van kapcsolva. Lásd: [Repülések rögzítése és visszanézése](https://docs.uavmatrix.com/hu/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/hu/guides/dual-camera-rc-switching/

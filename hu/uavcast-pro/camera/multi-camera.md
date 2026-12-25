# Két kamera: RC-csatornás kameraváltás és kettős adatfolyam

> Két kamera csatlakoztatása az UAVcast-Pro szoftverhez, és váltás közöttük az RC-adóról, vagy mindkettő egyidejű streamelése QGroundControl vagy Mission Planner felé külön UDP-portokon.

Az UAVcast-Pro két kamerát kezel, például egy előre néző FPV-kamerát és egy lefelé néző vagy gimbalkamerát. Kétféleképpen használhatja őket:

- **Váltás**: egy adatfolyam, és Ön választja ki, melyik kamera táplálja: a webfelületről vagy az adó egyik RC-csatornájáról. Egy adatfolyam sávszélességét és processzorterhelését használja.
- **Kettős adatfolyam**: mindkét kamera egyszerre streamel, mindegyik a saját UDP-portján, mindegyik saját felbontással, FPS-sel és bitrátával. Kétszer annyi sávszélességet és processzorterhelést használ.

Támogatott kombinációk: CSI + USB, két USB-kamera, vagy két CSI-kamera olyan kártyán, amelynek két kameracsatlakozója van (Raspberry Pi 5, Compute Module hordozókártyák).

## Második kamera hozzáadása

1. Nyissa meg a **Kamera → Kamerabeállítások** oldalt. Győződjön meg róla, hogy a **CAM 1** rendelkezik kamerával.
2. Kattintson a **Kamera hozzáadása** gombra a CAM 1 mellett, és válassza ki a második kamerát. A **CAM 2** helyen jelenik meg.
3. Kattintson egy helyre, hogy azt a kamerát tegye aktívvá (*Kattintson a 2. kamerára váltáshoz*).

Váltási módban mindkét kamera az 1. kamera felbontását és FPS-ét használja (*Az 1. kamera felbontása és FPS-e lesz használva*). Ha a 2. kamera nem támogatja azt a méretet, a saját natív felbontását használja, és skálázódik, kivéve ha bekapcsolja az **Igazítás az 1. kamera felbontásához** opciót egy olyan kameránál, amely támogatja.

## Váltás az RC-adóról

Az **RC-csatornás kameraváltás** akkor jelenik meg, ha két kamera be van állítva, és a kettős adatfolyam ki van kapcsolva.

1. Az adón rendeljen egy kétállású kapcsolót egy szabad csatornához, például a 7-eshez. A Mission Plannerben vagy a **Repülési térkép → Rádió** menüpontban ellenőrizze, hogy a csatorna nagyjából 1000 és 2000 µs között mozog.
2. Az **RC-csatornás kameraváltás** részben kapcsolja be az **RC-csatornás kameraváltás engedélyezése** opciót.
3. Válassza ki az **RC-csatornát**.
4. Kapcsolja át a kapcsolót, és figyelje az **Aktuális PWM** értéket. 1500 alatt az 1. kamera, 1500 felett a 2. kamera van kiválasztva.

![Kameravezérlő panel: a CAM 1 foglalt, a Kamera hozzáadása üres hellyel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*A kamerahelyek: a CAM 1 foglalt, a második kamerához a Kamera hozzáadása. Az RC-csatornás kameraváltás akkor jelenik meg, ha mindkét hely foglalt, és a kettős adatfolyam ki van kapcsolva.*

Az RC-váltás bekapcsolt állapotában a kamerahelyekre kattintva nem történik semmi: az adó irányít. Kézzel való kameraválasztáshoz kapcsolja ki az RC-váltást.

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **RC-csatornás kameraváltás engedélyezése** | Ki | Be, ki |  |
| **RC-csatorna** | 7. csatorna | 1–18. csatorna | A repülésvezérlő RC-bemenetéről olvassa. |
| Váltási pont | 1500 µs | fix | PWM < 1500 = 1. kamera, PWM > 1500 = 2. kamera. |

## Mindkét kamera egyszerre streamelése (kettős adatfolyam)

1. Ha két kamera be van állítva, kapcsolja be a **Kettős adatfolyam** opciót a Kamera oldalon. A jelvény **Mindkettő élőben** feliratot mutat.
2. A **Kameránkénti beállítások** alatt állítsa be minden kamerára a felbontást, az FPS-t és a bitrátát.
3. A [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon minden célnál megjelenik a **Videóport (2. kamera)** mező. Hagyja üresen, hogy a **Videóport** + 1 (`5601`) legyen, vagy adjon meg másik portot. Ha több cél van ugyanazon a számítógépen, a videóportjaik legyenek 3-mal eltolva egymástól (`5600`, `5603` …), hogy a 2. kamera és a hang ne egy másik cél portjára érkezzen.
4. Állítson be egy második videóvevőt a földi állomáson, ehhez a porthoz.

Az 1. kamera minden földi állomás **Videóport** (alapérték `5600`) portjára megy, a 2. kamera a **Videóport (2. kamera)** portra (alapérték `5601`).

A QGroundControl egyszerre egy videóadatfolyamot jelenít meg. A 2. kamera megtekintéséhez futtasson második vevőt, például egy második QGroundControl-példányt az 5601-es porton, a Mission Plannert GStreamer-forrással az 5601-es porton, vagy közvetlenül a GStreamert:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Figyelje a processzort és a kapcsolatot**
>
> Két adatfolyam kétszeres kódolási terhelést és sávszélességet jelent. Figyelje a **Rendszerterhelés** jelzőt (*A processzor a határához közel jár. Csökkentsen egy adatfolyam felbontását vagy bitrátáját, vagy kapcsolja ki a második adatfolyamot.*), és tartsa a teljes bitrátát jóval a mobilhálózati felmenő kapcsolat határán belül. Gyakori felosztás: a fő kamerának 1280x720 felbontás 1500 kbps bitrátával, a másodiknak 854x480 felbontás 600 kbps bitrátával.

A Repülési térkép aktív adatfolyamonként egy videóablakot mutat. A felvételek mindkét kamerát tartalmazhatják: lásd a **2. kamera felvétele** beállítást a [Felvételek](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/) oldalon.

## Hibaelhárítás

- **A második kamera hiányzik a listából**: két CSI-kamerához két kameraportos kártya kell. Raspberry Pi-n az UAVcast-Pro telepítése után indítsa újra az eszközt: a telepítő megnöveli a kamera memóriakészletét (CMA), hogy két kamera egyszerre futhasson.
- **A 2. kamera képe nyújtott**: váltási módban a 2. kamera az 1. kamera felbontására skálázódik. Használjon azonos képarányú kamerákat, vagy kapcsolja be az **Igazítás az 1. kamera felbontásához** opciót.
- **A váltás nem működik**: ellenőrizze az **Aktuális PWM** értéket. A *Nincs jel* azt jelenti, hogy a repülésvezérlő nem jelez RC-bemenetet azon a csatornán.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/

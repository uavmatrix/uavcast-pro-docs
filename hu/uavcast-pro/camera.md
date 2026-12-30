# Kamerabeállítások

> Raspberry Pi CSI-kamera vagy USB-webkamera beállítása az UAVcast-Pro szoftverben, és alacsony késleltetésű H.264-videó küldése UDP-n QGroundControl vagy Mission Planner felé. Felbontás, FPS és bitráta.

Az UAVcast-Pro Raspberry Pi CSI-kameráról vagy USB-webkameráról vesz videót, H.264 formátumban kódolja, és RTP-ként, UDP-n küldi minden olyan földi állomásnak, amelynél a **Videó engedélyezése** be van kapcsolva. A Mission Planner és a QGroundControl közvetlenül az 5600-as porton játssza le. A webfelület élő előnézetét és a drónon lévő rögzítőt az adatfolyam egy másolata táplálja. Nyissa meg a **Kamera → Kamerabeállítások** oldalt.

![Kameravezérlő panel: a CAM 1 Raspberry Pi kamerára van állítva, a felbontás, az FPS, a bitráta és az adatfolyam-helyreállítás beállításai, valamint az Élő előnézet panel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kamerabeállítások, CAM 1 Raspberry Pi kamerával, 1536×864-es felbontással és 30 FPS-sel, a bitráta Automatikus. Az Élő előnézet itt ki van kapcsolva.*

## Kamera beállítása

1. Csatlakoztassa a kamerát, majd nyissa meg a **Kamera → Kamerabeállítások** oldalt.
2. Állítsa az **Engedélyezi a kamerát?** mezőt **Igen** értékre.
3. Kattintson a **CAM 1** helyre, és válassza ki a kamerát. A CSI-kamerák *Raspberry Pi Camera - imx708 (CSI)* vagy hasonló néven jelennek meg, az USB-kamerák a saját nevükön.
4. A **Kamerabeállítások** alatt válasszon olyan **Felbontást**, amelyet a kamera támogat. A nem támogatott méretek meg vannak jelölve.
5. Hagyja a **Válasszon FPS-t** mezőt **Automatikus** értéken, a **Bitráta** pedig `0` (automatikus) értéken, így kezdje.
6. Az **Adatfolyam beállításai** alatt jelölje be az **Engedélyezi az élő előnézetet?** opciót, majd kattintson az **Indítás** gombra.
7. A [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon kapcsolja be a **Videó engedélyezése** opciót minden olyan földi állomásnál, amely videót kell kapjon.

Ha nem jelenik meg kamera a listában, az oldal alján lévő **Műveleti naplók** mutatják, hogy a kameradetektor melyik eszközt ellenőrizte, és miért hagyta ki.

## Beállítások leírása

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Engedélyezi a kamerát?** | **Igen** | **Igen**, **Nem** | A **Nem** teljesen leállítja a videót. |
| **CAM 1** | Raspberry Pi kamera | Észlelt kamerák, **Hálózati kamera (RTSP)…**, **Egyéni pipeline megadása** | Válassza a **Hálózati kamera (RTSP)…** lehetőséget IP-kamerához vagy gimbal kamerához. Lásd: [Hálózati (IP) kamerák](https://docs.uavmatrix.com/hu/uavcast-pro/camera/network-camera/). Az **Egyéni pipeline megadása** lehetőséggel saját GStreamer-pipeline-t írhat. Lásd: [Egyéni pipeline](https://docs.uavmatrix.com/hu/uavcast-pro/camera/custom-pipeline/). |
| **Felbontás** | `640x480` | A kamera által jelentett méretek | Ha a kamera nem tudja a méretet, az UAVcast-Pro a legnagyobb támogatott méretre vált, és naplózza, melyiket használta. |
| **Válasszon FPS-t** | **Automatikus** | **Automatikus** vagy a kamera által támogatott sebességek ebben a felbontásban | Az **Automatikus** esetén a kamera dönt. |
| **Bitráta** | `0` (**Automatikus**) | 0–10000 kbps, 100-as lépésekben | Mobilhálózati kapcsolatokhoz állítson be fix értéket. |
| **Adatfolyam-helyreállítási sebesség** | **Automatikus** | **Automatikus** (0), 1, 5, 10, 15, 30, 60, 90, 120 képkocka | A kulcskockák gyakorisága. Az alacsonyabb érték csomagvesztés után gyorsabban helyreáll, és VPN-en át megszünteti a szürke elmosódást, a sávszélesség rovására. |
| **Tükrözés beállításai** | Ki | **Függőleges tükrözés**, **Vízszintes tükrözés** | CSI-kamerák. |
| **Forgatás** | `0°` | 0°, 90°, 180°, 270° | USB és más, nem CSI-kamerák. |
| **Engedélyezi az élő előnézetet?** | Be | Be, ki | Az előnézet ezen az oldalon és a Repülési térképen. A rögzítés is ezt az adatfolyam-másolatot használja. |

A beállítások módosításkor azonnal mentődnek. Ha a futó adatfolyam nem veszi át a változtatást, kattintson az **Adatfolyam beállításai** alatt az **Újraindítás** gombra.

## Válassza meg a beállításokat a kapcsolatához

Nincs egyetlen helyes beállítás: a bitrátának a kapcsolat leglassabb részébe kell beférnie úgy, hogy legyen hely a telemetriának is. Kiindulási értékek egy kamerához:

| Kapcsolat | Felbontás | FPS | Bitráta | Adatfolyam-helyreállítási sebesség |
| --- | --- | --- | --- | --- |
| Helyi Wi-Fi vagy Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Automatikus |
| Jó 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 képkocka |
| Gyenge 4G vagy nagy hatótávolság | 1280x720 vagy 854x480 | 15–20 | 800–1200 kbps | 15 képkocka |

Ha a kép megfagy, vagy csomagvesztés után szürkén elmosódik, előbb csökkentse a bitrátát, majd az **Adatfolyam-helyreállítási sebességet**, hogy a kulcskockák gyakrabban érkezzenek.

### Processzorterhelés

A **Rendszerterhelés** jelző mutatja, mennyire dolgozik a kódoló. A Raspberry Pi 5-ön minden adatfolyamot szoftveresen kódol a rendszer (a Pi 5-ben nincs hardveres H.264-kódoló), ezért a magas felbontás vagy két adatfolyam teljesen kihasználhatja a processzort. Ha ez jelenik meg: *A processzor a határához közel jár. Csökkentse a felbontást vagy a bitrátát.*, ezt tegye meg még a repülés előtt.

## Élő előnézet

Az **Élő előnézet** a beépített médiaszerveren keresztül játssza le az adatfolyamot a böngészőben (WebRTC, a **8889**-es porton). A hálózattól függően néhány száz milliszekundummal késik ahhoz az UDP-adatfolyamhoz képest, amelyet a földi állomás kap. Az új lapon megnyíló gombbal teljes képernyőn nézheti. A böngészők némítva indítják az előnézetet; ha használja a [hangot](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/), a lejátszóban szüntesse meg a némítást.

Az előnézethez a böngészőnek közvetlenül el kell érnie a drón 8889-es portját. Működik a helyi hálózaton és VPN-en keresztül, de a Fleet Manager **Megnyitás proxyn át** lehetőségén keresztül nem, mert az csak a webfelületet továbbítja. Interneten keresztül a drón saját VPN-címén (Tailscale vagy ZeroTier) érheti el az előnézetet.

## Hogyan küldi az adatfolyamot

| Adatfolyam | Átvitel | Port a földi állomáson |
| --- | --- | --- |
| Kamera 1 videó | H.264, RTP UDP-n | **Videóport** (alapérték `5600`) |
| Kamera 2 videó (kettős adatfolyam) | H.264, RTP UDP-n | **Videóport (2. kamera)**, alapértelmezetten a Videóport + 1 (`5601`) |
| Hang (opcionális) | Opus vagy [AAC](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/#aac), RTP UDP-n | Videóport + 2 (`5602`) |
| Előnézet | WebRTC | A böngészőtől a drónig, 8889-es port |

A drón küldi az adatfolyamot a földi állomásnak. A földi állomásnak nem kell kérnie, és a drónon semmi nem figyeli a bejövő videókapcsolatokat.

## Kapcsolódó

- [Hálózati (IP) kamerák](https://docs.uavmatrix.com/hu/uavcast-pro/camera/network-camera/)
- [Két kamera: RC-csatornás kameraváltás és kettős adatfolyam](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/)
- [Hang](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/)
- [Felvételek és repülés-visszanézés](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/)
- [Egyéni GStreamer-pipeline](https://docs.uavmatrix.com/hu/uavcast-pro/camera/custom-pipeline/)
- [Hibaelhárítás: a kamera nem észlelhető](https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/)
- [Hibaelhárítás: akadozó vagy késleltetett videó](https://docs.uavmatrix.com/hu/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/hu/uavcast-pro/camera/

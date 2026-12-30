# Videó

> Drónvideó beállítása a MavCraft GCS-ben: kamera keresése vagy RTSP-, UDP- vagy MJPEG-cím megadása, a HUD a videó fölé helyezése, a dekódoló kiválasztása és felvétel lemezre mentése.

A **Videó** fül a jobb szélen azt állítja be, honnan jön a videó, és hogyan látszik és rögzítődik. A nézőknek küldéshez lásd: [Élő közvetítés](https://docs.uavmatrix.com/hu/mavcraft/settings/go-live/) és [HUD-kimenet](https://docs.uavmatrix.com/hu/mavcraft/settings/hud-output/).

## Forrás

![A Forrás szakasz: egy címmező udp://0.0.0.0:5600 értékkel, egy Megjelenítés és egy Leállítás gomb, és Állapot: Videó ki](https://docs.uavmatrix.com/hu/img/mavcraft/settings/video-source.webp)

Írja be vagy illessze be az adatfolyam címét, és kattintson a **Megjelenítés** gombra. Az **Állapot** megmutatja, mi történik.

Ha nem ismeri a címet, használja a következő szakaszban a **Videóforrások keresése** gombot.

```text
udp://0.0.0.0:5600                        H.264 vagy H.265 RTP-n át, az 5600-as portra ezen a számítógépen
udp://239.255.0.1:5600                    ugyanez, egy multicast-csoportból
rtsp://192.168.1.20:8554/main             RTSP-kamera vagy -kiszolgáló
rtsp://user:password@192.168.1.20/stream  RTSP-kamera bejelentkezéssel
http://192.168.1.20:8080/video            MJPEG egy weboldalon
```

Ha a drónon UAVcast-Pro fut, és [közvetlen kapcsolaton](https://docs.uavmatrix.com/hu/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) csatlakozik, nincs szükség címre. A videó magától elindul.

## Források

![A Források szakasz: Még nincs videó találva, egy Videóforrások keresése gomb, egy USB rögzítő eszközök gomb, és Videó automatikus indítása bekapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/video-sources.webp)

- A **Videóforrások keresése** a hálózaton keres adatfolyamokat, és felsorolja őket. Kattintson egyre a megjelenítéshez, vagy adja hozzá másik adatfolyamként.
- Az **USB rögzítő eszközök** felsorolja a webkamerákat és a HDMI-rögzítőpálcákat ezen a számítógépen, például egy analóg vagy digitális FPV-szemüveg vevőjét.
- A **Videó automatikus indítása** megjeleníti az első talált adatfolyamot: az UDP 5600-as és 5602-es port között, RTSP-n át a járművön, vagy a jármű kamerája által bejelentett adatfolyamot.

## Megjelenítés

![A Megjelenítés szakasz: HUD átfedés Teljes, Aktív jármű követése bekapcsolva, Legtöbb adatfolyam egyszerre 6, Fő nézet Térkép, Képarány Automatikus és a videó hangereje](https://docs.uavmatrix.com/hu/img/mavcraft/settings/video-display.webp)

- **HUD átfedés**: a műszerek a videó fölött. Válassza a **Teljes**, a **Minimális** vagy a **Ki** értéket.
- **Aktív jármű követése**: ha másik járműre vált, a videó annak a kameráját mutatja.
- **Legtöbb adatfolyam egyszerre**: hány videoablak játszhat le egyszerre. Lassú számítógépen csökkentse.
- **Fő nézet**: a térkép vagy a videó töltse ki az ablakot. A kicsit duplán kattintva felcserélheti őket.
- **Képarány**: hagyja **Automatikus** értéken, hacsak a kép nem nyúltnak tűnik.
- **Videó hangereje**: az egyes videók hangját az adott videón lévő hangszóró gombbal kapcsolhatja be.

## Dekódolás

![A Dekódolás szakasz: Videódekóder Automatikus, és Alacsony késleltetésű mód bekapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/video-decoding.webp)

- **Videódekóder**: az **Automatikus** a grafikus kártyát használja, ha tudja, egyébként szoftveresen dolgozik. Másikat csak akkor válasszon, ha a kép hibás vagy megfagy.
- **Alacsony késleltetésű mód**: a legrövidebb késleltetésért kihagyja a késve érkező képkockákat. Kapcsolja ki, ha simább képet szeretne egy kicsit nagyobb késleltetéssel, például ha csak nézi vagy rögzíti.

## Helyi videótárolás

![A Helyi videótárolás szakasz: Felvételi fájlformátum MP4, Mentett felvételek automatikus törlése kikapcsolva, és Maximális tárhelyhasználat 20 GB](https://docs.uavmatrix.com/hu/img/mavcraft/settings/video-storage.webp)

- **Felvételi fájlformátum**: az MP4 mindenhol lejátszható, és a repülési naplókkal együtt visszajátszható. Az MKV megőrzi azt, amit rögzítettek, ha az alkalmazás vagy a számítógép félúton leáll. A H.265 adatfolyamok mindig MKV-ként mentődnek.
- **Mentett felvételek automatikus törlése**: ha ez be van kapcsolva, egy új felvétel törli a legrégebbieket, amint a mappa nagyobb lesz a **Maximális tárhelyhasználat** értéknél.

Felvételt a videó jobb gombos menüjéből indíthat.

A videó addig ki van kapcsolva, amíg el nem indítja. A [demó](https://docs.uavmatrix.com/hu/mavcraft/connections/#demo) egy szimulált kamerát mutat.

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/video/

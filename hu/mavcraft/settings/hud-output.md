# HUD-kimenet

> HUD-kimenet a MavCraft GCS-ben: a videó a HUD-dal RTSP-n vagy RTP/UDP-n át másik programnak küldése, vagy rögzítése. Másolható példák az OBS-hez, a VLC-hez, az ffplayhez és a QGroundControlhoz.

A **HUD-kimenet** a HUD-dal együtt küldi a videót más programoknak ezen a számítógépen vagy a hálózatán, és fel is tudja venni. Ha az interneten, például a YouTube-ra szeretne közvetíteni, használja helyette az [Élő közvetítést](https://docs.uavmatrix.com/hu/mavcraft/settings/go-live/).

Nyissa meg a **Videó** fület a jobb szélen, és nyissa meg a **HUD-kimenet** szakaszt.

## Indítás

![A HUD-kimenet szakasz: Küldés Videó + HUD, RTSP-szerver bekapcsolva, port 8554, Ki nézheti: Ez a számítógép, a rtsp://127.0.0.1:8554/hud link másoló gombbal, RTP/UDP kikapcsolva, Felvétel kikapcsolva, méret, képkockasebesség, bitráta, HUD stílusa és a HUD-kimenet indítása gomb](https://docs.uavmatrix.com/hu/img/mavcraft/settings/video-hud-out.webp)

1. Válassza ki, mit **Küldés**: **Videó + HUD**, **Csak HUD** vagy **Csak videó**.

2. Kapcsoljon be egy vagy több kimeneti módot:

   - **RTSP-szerver:** más programok egy linket nyitnak meg. Ez a legegyszerűbb.
   - **RTP/UDP:** a MavCraft a videót egy címre és portra küldi.
   - **Felvétel:** fájlt ment a Videók mappába.

3. Kattintson a **HUD-kimenet indítása** gombra.

4. Másolja a linket a mellette lévő gombbal, és illessze be a másik programba.

> **Ki nézheti meg**
>
> Az **Ez a számítógép** a linket csak ezen a számítógépen futó programok számára tartja privátban. Az **Más számítógépek** a számítógép hálózati címeivel együtt is mutat linkeket. Az adatfolyamnak nincs jelszava, ezért bárki megnézheti, aki el tudja érni ezt a számítógépet.

## Megnyitás másik programban

**OBS Studio**

1. Az OBS-ben a **Sources** alatt kattintson a **+** gombra, és válassza a **Media Source** lehetőséget.
2. Törölje a **Local File** jelölését.
3. Illessze be a linket az **Input** mezőbe.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Válassza a **Media › Open Network Stream** menüpontot, és illessze be a linket, vagy indítsa el a VLC-t terminálból, rövid késleltetéssel:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Kapcsolja be az **RTP/UDP** lehetőséget a MavCraftban, és állítsa a **Küldés ide** mezőt a másik számítógép címére és az 5600-as portra, például `192.168.1.30:5600`. A QGroundControlban nyissa meg az **Application Settings › Video** részt, állítsa a **Source** beállítást **UDP h.264 Video Stream** értékre, és használja az 5600-as portot.

Egy másik számítógépen cserélje le a `127.0.0.1` címet arra a címre, amelyet a MavCraft mutat, miután a **Más számítógépek** lehetőséggel elindította a kimenetet.

## RTP/UDP részletek

Az adatfolyam H.264 RTP-n, 96-os payload-típussal. A VLC nem nyitja meg csak a címből. Miközben a MavCraft küld, kattintson a **SDP másolása VLC-hez** gombra, mentse a szöveget `hud.sdp` néven, és nyissa meg ezt a fájlt a VLC-ben.

GStreamer-példa a fogadó oldalra:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Jó tudni

- A **Csak videó** a kamera adatfolyamát újrakódolás nélkül továbbítja. Ehhez RTSP- vagy RTP/UDP-adatfolyam kell a fő nézetben.
- A HUD-kimenet és az [Élő közvetítés](https://docs.uavmatrix.com/hu/mavcraft/settings/go-live/) egyszerre is futhat.
- A fő videón lévő **KIM** jelvény mutatja, hogy a kimenet be van kapcsolva.
- A felvételek a [Videó › Helyi videótárolás](https://docs.uavmatrix.com/hu/mavcraft/settings/video/#storage) alatt beállított formátumot és méretkorlátot használják.

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/hud-output/

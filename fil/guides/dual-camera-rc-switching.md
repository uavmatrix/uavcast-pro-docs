# Dalawang camera: RC switching o dual stream

> Ikonekta ang dalawang camera sa UAVcast-Pro at lumipat sa pagitan nila mula sa RC transmitter, o i-stream ang dalawa nang sabay gamit ang dual stream. Setup, port at CPU.

Kayang hawakan ng UAVcast-Pro ang dalawang camera, halimbawa isang forward camera at isang downward o zoom camera. Pumili ka sa pagitan ng dalawang mode:

|  | **Switching** (default) | **Dual stream** |
| --- | --- | --- |
| Ano ang natatanggap ng ground station | Isang video stream, na nagpapakita ng camera 1 o camera 2 | Dalawang video stream nang sabay |
| Paano pumili | Ang camera badge sa web interface, o isang RC channel | Parehong live palagi |
| Mga port | **Port ng Video** | Camera 1 sa **Port ng Video**, camera 2 sa **Port ng Video (Camera 2)** (default: Port ng Video + 1) |
| CPU at bandwidth | Isang encode | Dalawang encode, mga doble ng uplink |

## 1. Idagdag ang pangalawang camera

1. Ikonekta ang dalawang camera. Gumagana ang dalawang CSI camera sa Pi 5, isang CSI at isang USB camera, o dalawang USB camera.
2. Buksan ang **Camera → Mga setting ng camera**. Ipinapakita ng mga camera slot ang **CAM 1** at **CAM 2**.
3. I-click ang **Magdagdag ng Camera** sa ikalawang slot at piliin ang camera.
4. **Gagamitin ang resolution at FPS ng Camera 1** sa switching mode. Kung sinusuportahan ng camera 2 ang resolution ng camera 1, i-on ang **Itugma sa Resolution ng Camera 1**; kung hindi, gagamitin ng camera 2 ang sarili nitong resolution at i-scale ito para tumugma.

Kung wala sa listahan ang isang camera, tingnan ang [Hindi natukoy ang camera](https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/).

## 2a. Lumipat ng camera gamit ang transmitter

1. Sa ilalim ng **Paglipat ng RC Channel**, i-on ang **I-enable ang paglipat ng camera sa RC channel**.
2. Pumili ng bakanteng channel sa **RC Channel**. Ang default ay channel 7.
3. I-map sa channel na iyon ang two-position switch ng transmitter mo.
4. I-flip ang switch at bantayan ang **Kasalukuyang PWM**: kapag mas mababa sa 1500 µs, camera 1 ang napipili; kapag mas mataas sa 1500 µs, camera 2 ang napipili.

![Panel ng kontrol ng camera na may I-enable ang Camera? na naka-Oo, puno ang CAM 1 at bakante ang slot ng Magdagdag ng Camera](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Panel ng kontrol ng camera na may isang camera. Lumalabas ang panel na Paglipat ng RC Channel sa ibaba nito kapag naidagdag na ang CAM 2 at naka-off ang dual stream.*

Habang naka-on ang RC switching, hindi napapalitan ng camera badge sa web interface ang camera. I-off ang RC switching para muling makapili ng camera nang manu-mano.

## 2b. I-stream nang sabay ang dalawang camera

1. I-on ang **Dual stream**. Ipapakita ng badge ang **Parehong live**.
2. Ang bawat camera ay may sariling resolution, FPS at bitrate sa ilalim ng **Mga setting bawat camera**.
3. Buksan ang **Mga ground station**. Lalabas na ngayon sa bawat destination ang **Port ng Video (Camera 2)**. Iwanang walang laman para gamitin ang **Port ng Video** + 1 (5601), o maglagay ng port.
4. Sa ground station, tanggapin ang ikalawang stream sa port na iyon, halimbawa gamit ang pangalawang video source sa QGroundControl o GStreamer window: tingnan ang [Mga ground station at video](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/#set-up-the-receiving-side) para sa QGroundControl, Mission Planner at GStreamer sa bawat OS.

> **Bantayan ang CPU**
>
> Nag-e-encode ng video sa software ang UAVcast-Pro. Kapag dalawa ang stream, bantayan ang **Load ng system**. Kapag nakasaad na ang **Malapit na sa limitasyon ang CPU**, babaan ang resolution o bitrate ng isang stream, o i-off ang pangalawang stream. Inirerekomenda ang Raspberry Pi 4 o 5 para sa dual stream.

Nagpapakita ang **Flight Map** ng isang video window sa bawat aktibong stream. Maitatago mo ang mga ito bilang tab sa ibaba ng mapa.

## Pagpaplano ng port

Kapag naka-on ang dual stream, dalawang video port ang gamit ng bawat destination, at ang audio (kapag naka-on ang **Ipadala ang audio sa ground station**) ay gumagamit ng video port + 2. Kung magdaragdag ka ng mas maraming destination sa iisang computer, dapat may agwat na hindi bababa sa tatlo ang mga video port nila, halimbawa 5600 at 5610.

## Pag-record ng dalawang camera

Sa ilalim ng **Camera → Mga recording → Mga setting**, gumagana lang ang **I-record ang camera 2** kapag naka-on ang dual stream. Tingnan ang [I-record ang mga flight at i-review ang mga ito](https://docs.uavmatrix.com/fil/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/fil/guides/dual-camera-rc-switching/

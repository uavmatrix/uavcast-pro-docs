# Dalawang camera: RC switching at dual stream

> Ikonekta ang dalawang camera sa UAVcast-Pro at lumipat sa pagitan nila mula sa RC transmitter, o i-stream silang pareho nang sabay papunta sa QGroundControl o Mission Planner sa magkakahiwalay na UDP port.

Kayang hawakan ng UAVcast-Pro ang dalawang camera, halimbawa ang forward na FPV camera at ang nakaharap pababang camera o gimbal camera. Puwede mo itong gamitin sa dalawang paraan:

- **Switching**: isang stream, at ikaw ang pumipili kung aling camera ang magpapakain dito, mula sa web interface o sa RC channel ng transmitter mo. Gumagamit ito ng bandwidth at CPU ng isang stream.
- **Dual stream**: sabay na nagsi-stream ang dalawang camera, bawat isa sa sarili nitong UDP port, at bawat isa ay may sariling resolution, FPS at bitrate. Dobleng bandwidth at CPU ang nagagamit.

Mga suportadong kombinasyon: CSI + USB, dalawang USB camera, o dalawang CSI camera sa mga board na may dalawang camera connector (Raspberry Pi 5, Compute Module carrier board).

## Magdagdag ng pangalawang camera

1. Pumunta sa **Camera → Mga setting ng camera**. Siguraduhing may camera ang **CAM 1**.
2. Piliin ang **Magdagdag ng Camera** sa tabi ng CAM 1 at piliin ang pangalawang camera. Lalabas ito sa slot na **CAM 2**.
3. I-click ang isang slot para gawing aktibo ang camera na iyon (*I-click para lumipat sa Camera 2*).

Sa switching mode, pareho ang resolution at frame rate ng Camera 1 para sa parehong camera (*Gagamitin ang resolution at FPS ng Camera 1*). Kung hindi sinusuportahan ng Camera 2 ang size na iyon, gagamitin nito ang sarili nitong native na resolution at ii-scale ito, maliban kung i-on mo ang **Itugma sa Resolution ng Camera 1** para sa camera na sumusuporta nito.

## Lumipat ng camera gamit ang RC transmitter

Lalabas ang **Paglipat ng RC Channel** kapag nakatakda na ang dalawang camera at naka-off ang dual stream.

1. Sa transmitter mo, italaga ang two-position switch sa isang bakanteng channel, halimbawa channel 7. Tingnan sa Mission Planner o sa **Flight Map → Radyo** kung gumagalaw ang channel sa pagitan ng mga 1000 at 2000 µs.
2. Sa ilalim ng **Paglipat ng RC Channel**, i-on ang **I-enable ang paglipat ng camera sa RC channel**.
3. Piliin ang **RC Channel**.
4. I-flip ang switch at tingnan ang **Kasalukuyang PWM**. Sa ibaba ng 1500 ay pumipili ng Camera 1, at sa itaas ng 1500 ay pumipili ng Camera 2.

![Camera Control Panel na may napunong CAM 1 at bakanteng slot na Magdagdag ng Camera](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Ang mga camera slot: CAM 1 na ginagamit at Magdagdag ng Camera para sa pangalawang camera. Lalabas ang Paglipat ng RC Channel kapag napuno na ang dalawang slot at naka-off ang dual stream.*

Habang naka-on ang RC switching, walang nangyayari kapag nag-click ka sa camera slot, dahil nasa transmitter ang kontrol. I-off ang RC switching kung gusto mong pumili ng camera nang manu-mano.

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **I-enable ang paglipat ng camera sa RC channel** | Off | On, off |  |
| **RC Channel** | Channel 7 | Channel 1–18 | Binabasa mula sa RC input ng flight controller. |
| Punto ng switch | 1500 µs | naayos | PWM < 1500 = Camera 1, PWM > 1500 = Camera 2. |

## I-stream ang dalawang camera nang sabay (dual stream)

1. Kapag nakatakda na ang dalawang camera, i-on ang **Dual stream** sa Camera page. Ang badge ay magpapakitang **Parehong live**.
2. Sa ilalim ng **Mga setting bawat camera**, itakda ang resolution, FPS at bitrate para sa bawat camera.
3. Sa [Ground Control Stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/), may **Port ng Video (Camera 2)** na ang bawat destination. Iwanang blangko para gamitin ang **Port ng Video** + 1 (`5601`), o maglagay ng ibang port. Kapag maraming destination sa iisang computer, ilayo ang mga video port nila nang 3 (`5600`, `5603` …) para hindi mapunta ang Camera 2 at audio sa port ng ibang destination.
4. Mag-set up ng pangalawang video receiver sa ground station para sa port na iyon.

Napupunta ang Camera 1 sa **Port ng Video** ng bawat ground station (default `5600`), at ang Camera 2 sa **Port ng Video (Camera 2)** (default `5601`).

Isang video stream lang ang ipinapakita ng QGroundControl sa bawat pagkakataon. Para mapanood ang Camera 2, magpatakbo ng pangalawang receiver. Halimbawa, pangalawang instance ng QGroundControl sa port 5601, Mission Planner na may GStreamer source sa 5601, o direktang GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Bantayan ang CPU at ang link**
>
> Dinodoble ng dalawang stream ang encoding load at bandwidth. Bantayan ang **Load ng system** (*Malapit na sa limit ang CPU. Ibaba ang resolution/bitrate ng isang stream, o i-off ang pangalawang stream.*) at panatilihing malayo sa limit ang pinagsamang bitrate sa cellular uplink mo. Karaniwang hati ang 1280x720 sa 1500 kbps para sa pangunahing camera at 854x480 sa 600 kbps para sa pangalawa.

Nagpapakita ang Flight Map ng isang video window sa bawat aktibong stream. Puwedeng isama sa recording ang parehong camera: tingnan ang **I-record ang camera 2** sa [Mga recording](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/).

## Pag-troubleshoot

- **Walang pangalawang camera sa listahan**: kailangan ng dalawang CSI camera ng board na may dalawang camera port. Sa Raspberry Pi, mag-reboot pagkatapos i-install ang UAVcast-Pro: pinalalaki ng installer ang camera memory pool (CMA) para magkasabay na gumana ang dalawang camera.
- **Nakaunat ang larawan ng Camera 2**: ii-scale ang Camera 2 sa resolution ng Camera 1 sa switching mode. Gumamit ng mga camera na may parehong aspect ratio, o i-on ang **Itugma sa Resolution ng Camera 1**.
- **Walang nangyayari sa switch**: tingnan ang **Kasalukuyang PWM**. Ibig sabihin ng *Walang signal* na hindi nag-uulat ang flight controller ng RC input sa channel na iyon.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/

# Mga setting ng camera

> I-set up ang Raspberry Pi camera o USB webcam sa UAVcast-Pro at mag-stream ng low-latency na H.264 video over UDP papunta sa QGroundControl o Mission Planner. Resolution, FPS at bitrate.

Kumukuha ng video ang UAVcast-Pro mula sa Raspberry Pi CSI camera o USB webcam, ini-encode ito bilang H.264 at ipinapadala bilang RTP over UDP sa bawat ground station na naka-on ang **Enable Video**. Diretsong nagpe-play ang Mission Planner at QGroundControl nito sa port 5600. May kopya ng stream na napupunta sa live preview sa web interface at sa recorder sa drone. Buksan ang **Camera → Mga setting ng camera**.

![Camera Control Panel na may CAM 1 na nakatakda sa Raspberry Pi camera, mga setting ng camera para sa resolution, FPS, bitrate at stream recovery, at ang panel ng Live Preview](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Camera → Mga setting ng camera na may Raspberry Pi camera bilang CAM 1 sa 1536×864 at 30 FPS, bitrate Auto. Naka-off ang Live Preview dito.*

## Mag-set up ng camera

1. Ikonekta ang camera at pumunta sa **Camera → Mga setting ng camera**.
2. Itakda ang **Enable Camera?** sa **Oo**.
3. I-click ang slot na **CAM 1** at piliin ang camera. Lumalabas ang mga CSI camera bilang *Raspberry Pi Camera - imx708 (CSI)* o katulad nito; ang mga USB camera ay sa pangalan nila.
4. Sa ilalim ng **Camera Settings**, pumili ng **Resolution** na kayang suportahan ng camera. Mamamarkahan ang mga size na hindi suportado.
5. Iwanan ang **Select FPS** sa **Auto** at ang **Bitrate** sa `0` (auto) para sa simula.
6. Sa ilalim ng **Stream Settings**, lagyan ng tsek ang **Enable Live Preview?** at piliin ang **Simulan**.
7. Sa [Ground Control Stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/), i-on ang **Enable Video** para sa bawat ground station na dapat makatanggap ng video.

Kung walang lumabas na camera sa listahan, tingnan ang **Action Logs** sa ibaba ng page. Ipinapakita nito ang bawat device na sinuri ng camera detector at kung bakit ito nilaktawan.

## Reference ng mga setting

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **Enable Camera?** | **Oo** | **Oo**, **Hindi** | Ang **Hindi** ay tuluyang humihinto sa video. |
| **CAM 1** | Raspberry Pi camera | Mga nakitang camera, **Network camera (RTSP)…**, **Ilagay ang Custom Pipeline** | Piliin ang **Network camera (RTSP)…** para sa IP camera o gimbal. Tingnan ang [Mga network (IP) camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/network-camera/). Piliin ang **Ilagay ang Custom Pipeline** para isulat ang sarili mong GStreamer pipeline. Tingnan ang [Custom pipeline](https://docs.uavmatrix.com/fil/uavcast-pro/camera/custom-pipeline/). |
| **Resolution** | `640x480` | Mga size na kayang i-report ng camera | Kung hindi kayang ibigay ng camera ang size, babalik ang UAVcast-Pro sa pinakamalaking suportadong size at itatala kung alin ang ginamit. |
| **Select FPS** | **Auto** | **Auto** o ang mga rate na kayang suportahan ng camera sa resolution na ito | Hinahayaan ng **Auto** na ang camera ang pumili. |
| **Bitrate** | `0` (**Auto**) | 0–10000 kbps, sa hakbang na 100 | Magtakda ng fixed na value para sa mga cellular link. |
| **Stream Recovery Rate** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 na frame | Keyframe interval. Mas mabilis makabawi ang mas mababang value pagkatapos ng packet loss at naaayos nito ang grey na smearing sa VPN, pero dumadagdag ito sa bandwidth. |
| **Flip Settings** | Off | **Vertical Flip**, **Horizontal Flip** | Para sa mga CSI camera. |
| **Rotation** | `0°` | 0°, 90°, 180°, 270° | Para sa USB at iba pang non-CSI camera. |
| **Enable Live Preview?** | On | On, off | Preview sa page na ito at sa Flight Map. Ginagamit din ng recording ang kopyang ito ng stream. |

Awtomatikong nase-save ang mga setting habang binabago mo ang mga ito. Kung hindi nakukuha ng tumatakbong stream ang pagbabago, piliin ang **I-restart** sa ilalim ng **Stream Settings**.

## Pumili ng setting para sa link mo

Walang iisang tamang setting. Dapat kasya ang bitrate sa pinakamabagal na bahagi ng link, at may natitira pang espasyo para sa telemetry. Mga panimulang setting para sa isang camera:

| Link | Resolution | FPS | Bitrate | Bilis ng Pagbawi ng Stream |
| --- | --- | --- | --- | --- |
| Local na Wi-Fi o Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Maayos na 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 frame |
| Mahinang 4G o long range | 1280x720 o 854x480 | 15–20 | 800–1200 kbps | 15 frame |

Kung nagfi-freeze ang larawan o nagkakaroon ng grey na smear pagkatapos ng packet loss, ibaba muna ang bitrate, saka ibaba ang **Stream Recovery Rate** para mas madalas dumating ang keyframe.

### Load ng CPU

Ipinapakita ng indicator na **Load ng system** kung gaano kabigat ang trabaho ng encoder. Sa Raspberry Pi 5, software ang nag-e-encode ng bawat stream dahil walang H.264 encoder ang Pi 5. Kaya ang mataas na resolution o dalawang stream ay maaaring magpaubos ng CPU nang buo. Kapag lumabas ang babalang *Malapit na sa limit ang CPU. Ibaba ang resolution o bitrate.*, gawin ito bago lumipad.

## Live preview

Ipinapakita ng **Live Preview** ang stream sa browser sa pamamagitan ng built-in media server (WebRTC sa port **8889**). Ilang daang milisegundo itong nahuhuli sa UDP stream na nakukuha ng ground station mo, depende sa network. Gamitin ang button na buksan sa bagong tab para mapanood ito nang full screen. Naka-mute ang preview sa simula sa mga browser. I-unmute ito sa player kung gumagamit ka ng [audio](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/).

Kailangang maabot ng browser ang port 8889 ng drone nang direkta. Gumagana ito sa LAN at sa VPN, pero hindi sa pamamagitan ng **Buksan sa proxy** ng Fleet Manager, dahil web interface lang ang dinadala nito. Sa internet, abutin ang drone gamit ang sarili nitong VPN address (Tailscale o ZeroTier) para makita ang preview.

## Paano ipinapadala ang stream

| Stream | Transport | Port sa ground station |
| --- | --- | --- |
| Camera 1 video | H.264, RTP over UDP | **Port ng Video** (default `5600`) |
| Camera 2 video (dual stream) | H.264, RTP over UDP | **Port ng Video (Camera 2)**, default ay Port ng Video + 1 (`5601`) |
| Audio (opsyonal) | Opus o [AAC](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac), RTP over UDP | Port ng Video + 2 (`5602`) |
| Preview | WebRTC | Browser papunta sa drone, port 8889 |

Ang drone ang nagpapadala ng stream sa ground station. Hindi kailangang humiling ng ground station nito, at walang nakikinig sa drone para sa mga papasok na video connection.

## Kaugnay

- [Mga network (IP) camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/network-camera/)
- [Dalawang camera: RC switching at dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/)
- [Audio](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/)
- [Mga recording at pagsusuri ng flight](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/)
- [Custom GStreamer pipeline](https://docs.uavmatrix.com/fil/uavcast-pro/camera/custom-pipeline/)
- [Pag-troubleshoot: hindi natukoy ang camera](https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/)
- [Pag-troubleshoot: putol-putol o naantalang video](https://docs.uavmatrix.com/fil/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/fil/uavcast-pro/camera/

# QGroundControl

> Makuha ang UAVcast-Pro telemetry at live H.264 video sa QGroundControl sa Windows, macOS o Linux: auto-connect sa UDP 14550, Video Source na UDP h.264 sa port 5600, low latency mode at mga ayos.

Nakikinig ang QGroundControl para sa MAVLink sa UDP port 14550 bilang default, kaya lumalabas ang UAVcast-Pro drone sa sandaling dumating ang telemetry nito. Para sa video, itakda nang isang beses ang video source sa **UDP h.264 Video Stream** sa port 5600. May built-in na GStreamer ang QGroundControl, kaya wala nang kailangang i-install. Pareho ito sa Windows, macOS at Linux; para sa tablet, tingnan ang [Android](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/android/).

## Bago ka magsimula

- Sa drone, isang destination sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) na may IP address ng computer na ito (ang VPN address sa 4G), naka-on ang **I-enable ang Telemetry**, at naka-on ang **I-enable ang Video** para sa video.
- Naka-stream ang camera sa **Camera → Mga setting ng camera**.
- Ang QGroundControl mula sa [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetry

Simulan ang QGroundControl. Sa loob ng ilang segundo mula sa unang packet, lalabas ang sasakyan at ipapakita ng toolbar ang flight mode at baterya nito.

![QGroundControl Fly view na konektado sa ArduPilot na sasakyan: toolbar na may Not Ready at Stabilize, limang waypoint na misyon sa map na may No GPS Lock for Vehicle, at ang video window sa kaliwang sulok sa ibaba na nagpapakitang WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Gumagana ang telemetry: ipinapakita ng toolbar ang estado at flight mode ng sasakyan (Not Ready, Stabilize). Bench setup ito na walang GPS, kaya No GPS Lock for Vehicle. Nagsasabing WAITING FOR VIDEO ang video window (kaliwang ibaba) hanggang ma-set up ang video sa ibaba.*

Walang lumalabas? Tingnan kung naka-on ang automatic na UDP connection: **Q** icon → **Application Settings**, saka **AutoConnect to the following devices** → naka-tick ang **UDP** (ang default). Depende sa bersyon ng QGroundControl, nasa page na **Comm Links** o **General** ang listahan ng AutoConnect. Kung nagtakda ka ng **Telemetry port** na iba sa 14550 sa drone, magdagdag na lang ng link: **Application Settings** → **Comm Links** → **Add**, i-type ang **UDP**, ang port na pinili mo, saka **Connect**.

## Video

1. I-click ang **Q** icon (sa kaliwang itaas) → **Application Settings**.
2. Buksan ang pahinang **Video**. Sa mas lumang bersyon, nasa seksyong **Video** sa pahinang **General** ang video.
3. Itakda ang **Source** sa **UDP h.264 Video Stream**.
4. Tingnan ang UDP address. Ang default na `0.0.0.0:5600` ay nakikinig sa port 5600, na tumutugma sa default na **Port ng Video** ng drone. Kung binago mo ang **Port ng Video** sa drone, gamitin ang port na iyon dito. Tinatawag ng mga kasalukuyang bersyon ang field na **UDP URL**; ipinapakita ng mas luma ang numero ng **UDP Port**.
5. Bumalik sa **Fly** view. Lalabas ang video sa maliit na window sa sulok. I-click ito para magpalit ng video at map.

*Larawan ng Application Settings ng QGroundControl: ang pahina ng Video na may Source na nakatakda sa UDP h.264 Video Stream, ang UDP address na 0.0.0.0:5600 at Low Latency Mode.*

*Larawan QGroundControl, pinasimple. (1) Q icon → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL na may port 5600.*

### Low Latency Mode

Sa parehong video settings, i-on ang **Low Latency Mode**. Dinadrop ng QGroundControl ang mga huling frame sa halip na i-buffer ang mga ito, kaya bumababa nang malaki ang delay sa magandang link. Sa mahinang 4G link, maaari nitong gawing putol-putol ang larawan; i-off ito ulit kung mangyari iyon.

## Firewall

- **Windows**: payagan ang QGroundControl sa **Private** at **Public** na network kapag nagtanong ang Windows. Madalas na naka-classify bilang Public ang mga VPN adapter (ZeroTier, Tailscale). Para buksan ang mga port nang manu-mano, tingnan ang [Mission Planner: Windows firewall](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); pareho ang mga patakaran.
- **macOS**: payagan ang incoming connections para sa QGroundControl kapag nagtanong ang macOS.
- **Linux**: kung aktibo ang `ufw`, patakbuhin ang `sudo ufw allow 14550/udp` at `sudo ufw allow 5600:5602/udp`.

## Pangalawang camera at audio

Isang video stream lang ang kayang i-play ng QGroundControl. Kapag naka-on ang [dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/), mapupunta ang camera 2 sa port 5601: palitan ang UDP port sa `5601` para mapanood ito, o buksan ang camera 2 sa GStreamer window ([Windows](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-macos/)) kasama ng QGroundControl.

Hindi pinapansin ng QGroundControl ang audio. I-play ito gamit ang GStreamer sa Video Port + 2 (`5602`).

## Karaniwang problema

| Sintomas | Sanhi at ayos |
| --- | --- |
| *Waiting For Vehicle Connection* | Walang telemetry na nakakarating sa computer na ito. Suriin ang destination IP (VPN IP sa 4G), ang **I-enable ang Telemetry**, at ang firewall. |
| Gumagana ang telemetry, sinasabi ng video window na walang video | Naka-off ang **I-enable ang Video**, hindi tumatakbo ang camera, hindi **UDP h.264 Video Stream** ang source, o hinaharangan ang UDP 5600. |
| Lumalabas ang video, pagkatapos natitigil sa 4G | Packet loss. Bawasan ang bitrate sa drone, itakda ang **Bilis ng Pagbawi ng Stream** sa 15–30 frame, at i-off ang **Low Latency Mode**. |
| Dalawang beses lumalabas ang sasakyan | Dalawang destination ang tumuturo sa computer na ito, o dinodoble ng pangalawang link ang auto-connect. Alisin ang isa. |
| Huminto ang video kapag sinimulan ang GStreamer test | Isang program lang ang puwedeng makinig sa isang UDP port. Isara ang isa sa kanila. |

Mas marami pang check: [Walang video sa QGroundControl o Mission Planner](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/qgroundcontrol/

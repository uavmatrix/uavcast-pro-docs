# Mission Planner

> Ikonekta ang Mission Planner sa UAVcast-Pro drone: MAVLink sa UDP 14550, live H.264 video sa HUD gamit ang eksaktong GStreamer source, Windows firewall, pangalawang camera at mga karaniwang error.

Tumatanggap ang Mission Planner ng UAVcast-Pro telemetry sa UDP port 14550 at ipinapakita ang live video sa HUD nito sa pamamagitan ng GStreamer source sa port 5600. Isang click lang ang kailangan para sa telemetry; ang video ay nangangailangan ng pipeline na idinidikit nang isang beses, na naaalala ng Mission Planner.

## Bago ka magsimula

- Sa drone, isang destination sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) na may IP address ng PC na ito (ang VPN address sa 4G), naka-on ang **I-enable ang Telemetry**, at naka-on ang **I-enable ang Video** para sa video.
- Naka-stream ang camera sa **Camera → Mga setting ng camera**.
- Isang kasalukuyang Mission Planner sa Windows. Hanapin ang IP ng PC na ito gamit ang `ipconfig` sa Command Prompt.

## Ikonekta ang telemetry

1. Sa kanang itaas na sulok ng Mission Planner, piliin ang **UDP** sa connection drop-down. Hindi pinapansin ang baud rate.
2. Piliin ang **Connect**.
3. Kapag tinanong ang listen port, panatilihin ang `14550` (o ang **Telemetry port** na itinakda mo sa drone) at piliin ang **OK**.
4. Dina-download ng Mission Planner ang mga parameter, at lumalabas ang drone sa map.

![Mission Planner Flight Data view na konektado sa UDP: sa kanang itaas na kahon ay nakasulat ang UDP, ang link na UDP14550-1-QUADRO at ang button na DISCONNECT; ang HUD ay nagpapakita ng DISARMED, Unhealthy AHRS at GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Konektado. Sa kanang itaas na kahon nakasulat ang UDP at ang link na UDP14550-1-QUADRO, at nagbago na ang button sa DISCONNECT. Bench setup ito na walang GPS, kaya nagpapakita ang HUD ng DISARMED, Unhealthy AHRS at GPS: No Fix.*

## Ipakita ang video sa HUD

1. I-right-click ang HUD (ang artificial horizon) at piliin ang **Video → Set GStreamer Source**.

2. Idikit ang pipeline na ito at piliin ang **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Mapapalitan ng video ang background ng HUD sa loob ng ilang segundo. Nananatili sa ibabaw nito ang flight data.

*Larawan ng Mission Planner: right-click menu sa HUD na naka-highlight ang Video at ang sub-item nitong Set GStreamer Source.*

*Larawan Mission Planner, pinasimple. (1) I-right-click ang HUD, (2) Video, (3) Set GStreamer Source, saka idikit ang pipeline.*

Gumagamit ang Mission Planner ng sarili nitong kopya ng GStreamer para sa HUD, kaya hindi mo kailangan ang hiwalay na install mula sa [GStreamer sa Windows](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/) para dito. Kung mag-alok ang Mission Planner na mag-download ng GStreamer, payagan mo ito.

Panatilihing eksakto ang dulo ng pipeline gaya ng ipinakita: kailangan ng Mission Planner ang `video/x-raw,format=BGRA ! appsink name=outsink` para maiguhit ang larawan. Palitan lang ang port.

### Mas mababang latency

Nagpapakinis ang `rtpjitterbuffer` ng mga packet na huli ang dating, kapalit ng mga 200 ms na delay. Sa magandang link, maaari mo itong bawasan:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Sa mahinang 4G link, panatilihin ang default na jitter buffer; mas kaunti ang nagiging putol ng larawan.

## Payagan ang Mission Planner sa Windows firewall

Nagtatanong ang Windows sa unang pagkakataong makinig ang Mission Planner sa network. Payagan ito sa **Private** at **Public** na network. Madalas na naka-classify bilang **Public** ang ZeroTier o Tailscale adapter, kaya kapag Private lang ang itinick mo, mahaharang ang VPN.

Kung na-dismiss mo ang prompt, buksan ang mga port sa administrator PowerShell:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Pangalawang camera (dual stream)

Kapag naka-on ang [dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/), mapupunta ang camera 2 sa **Port ng Video (Camera 2)**, na default na `5601`. Isang source lang ang ipinapakita ng HUD ng Mission Planner. Alinman: ilipat ang HUD source sa port 5601 kapag kailangan mo ang camera 2, o panoorin ang camera 2 sa hiwalay na GStreamer window: tingnan ang [GStreamer sa Windows](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/).

Hindi pinapansin ng Mission Planner ang audio (Video Port + 2). I-play ito gamit ang GStreamer.

## Mga karaniwang problema

| Sintomas | Sanhi at ayos |
| --- | --- |
| Kumokonekta sa Wi-Fi, walang lumalabas sa 4G | Ang destination ay gumagamit ng LAN IP. Gamitin ang VPN IP ng PC na ito. |
| *No heartbeat packets received* | Hindi nagpapadala ang drone sa PC na ito: maling IP, naka-off ang **I-enable ang Telemetry**, o hinaharangan ng firewall ang UDP 14550. |
| Gumagana ang telemetry, nananatiling itim ang HUD | Naka-off ang **I-enable ang Video** para sa destination na ito, hindi tumatakbo ang camera, o hinaharangan ang UDP 5600. Subukan gamit ang [GStreamer sa Windows](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/). |
| Natitigil ang video o kulay abo at magulo | Packet loss. Bawasan ang bitrate sa drone at itakda ang **Bilis ng Pagbawi ng Stream** sa 15–30 frame. |
| Huminto ang video kapag may ibang program na nagbukas | Isang program lang ang puwedeng makinig sa isang UDP port. Isara ang GStreamer window o QGroundControl na gumagamit din ng 5600. |

Mas marami pang check: [Walang video sa QGroundControl o Mission Planner](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/) at [Walang telemetry sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/

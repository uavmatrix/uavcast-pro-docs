# Walang video sa QGroundControl o Mission Planner

> Gumagana ang telemetry pero nananatiling itim ang video sa QGroundControl o Mission Planner? Suriin ang camera, I-enable ang Video, destination IP, UDP 5600 at GCS.

Dumarating ang telemetry at lumalabas ang drone sa mapa, pero nananatiling itim ang video area, o sinasabi ng video window ng QGroundControl na **WAITING FOR VIDEO**. Sundin ang mga suriin nang sunud-sunod. Karamihan sa kaso ay nalulutas ng suriin 2 o 3.

![Fly view ng QGroundControl na nakakonekta sa ArduPilot na sasakyan: toolbar na may Not Ready at Stabilize, misyon na may limang waypoint sa mapa na may No GPS Lock for Vehicle, at ang video window sa kaliwang ibaba na nagpapakitang WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Ang sintomas sa QGroundControl: dumarating ang telemetry (Not Ready, Stabilize sa toolbar; No GPS Lock dahil walang GPS ang bench setup na ito), pero ang video window sa kaliwang ibaba ay nagsasabing WAITING FOR VIDEO.*

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Itim ang video sa GCS at sa live preview ng UAVcast-Pro | Hindi tumatakbo ang camera sa drone | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-1) |
| Gumagana ang live preview, nananatiling itim ang ground station | Naka-off ang I-enable ang Video para sa ground station na ito, o mali ang IP | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-2) |
| Gumana sa Wi-Fi sa bahay, itim sa 4G | Lokal na IP ang gamit ng destination sa halip na VPN IP | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-2) |
| Mukhang tama ang lahat, itim pa rin sa Windows | Hinaharangan ng firewall ang incoming UDP sa port 5600 | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-3) |
| Nagpapakita ng video ang QGroundControl, pero hindi ang Mission Planner | Walang GStreamer source na nakatakda sa Mission Planner | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-4) |

## Suriin 1: Kumpirmahing nagsti-stream ang camera sa drone

Kung walang video ang drone, walang setting sa ground station ang makakatulong.

1. Buksan ang web interface ng UAVcast-Pro at pumunta sa **Camera → Mga setting ng camera**.
2. Tiyaking **Oo** ang sagot sa **I-enable ang Camera?**, at may napiling camera sa **Piliin ang Camera**.
3. Tiyaking tumatakbo ang camera: dapat sabihin ng row na **Video** sa dashboard na **Tumatakbo**. Kung nakatigil ito, pindutin ang **Simulan** sa Camera page. Nagiging **I-restart** ang button kapag tumatakbo na ang camera.
4. I-on ang **I-enable ang Live Preview?** at tingnan ang **Live preview**. Kung may nakikita kang larawan, gumagana ang camera at puwede ka nang pumunta sa suriin 2.
5. Kung sinasabi ng **Piliin ang Camera** na **Walang available na camera**, pumunta sa [Hindi natukoy ang camera](https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/).

![Pahina ng Mga setting ng camera sa UAVcast-Pro na naka-enable ang CAM 1, at ipinapakita ng Live preview panel ang Walang available na video](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Camera → Mga setting ng camera na naka-enable ang CAM 1. Nagpapakita ang Live preview ng Walang available na video hangga't hindi nalalagyan ng tsek ang I-enable ang Live Preview?.*

> **Hindi ang ground station stream ang preview**
>
> Dumadaan ang browser preview sa built-in media server (WebRTC sa port 8889). Hiwalay na H.264 stream sa UDP ang nakukuha ng ground station. Pinapatunayan ng gumaganang preview na gumagana ang camera, pero hindi nito pinapatunayang nakakarating ang UDP stream sa laptop mo.

Kung sinasabi ng **Mga Action Log** sa Camera page na *does not support* ang isang resolution, pumili ng ibang value sa **Resolution**. Bumabalik ang UAVcast-Pro sa pinakamalaking suportadong laki at itinatala kung alin ang ginamit nito.

## Suriin 2: Suriin ang destination ng ground station

Nagpapadala lang ang UAVcast-Pro ng video sa mga destination na naka-on ang video. Magkahiwalay ang switch ng telemetry at video, at **parehong naka-off sa bagong destination**.

1. Pumunta sa **Mga ground station** at hanapin ang card ng computer na nagpapatakbo ng ground station mo.
2. Tiyaking naka-on ang **I-enable ang Endpoint** at **I-enable ang Video**.
3. Suriin ang **Destination IP o Host**. Dapat ito ang IPv4 address ng computer ng ground station gaya ng nakikita mula sa drone. Hindi tinatanggap ang hostname.
4. Tiyaking `5600` ang **Port ng Video**, o ang port na pinapakinggan ng ground station mo.
5. Nase-save ang mga field kapag umalis ka sa mga ito o pinindot ang Enter. Kinukumpirma ng berdeng tsek ang pag-save.

![Port ng Video na 5600 at naka-on ang switch na I-enable ang Video](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Mga ground station: destination na naka-on ang I-enable ang Video at Port ng Video na 5600.*

> **Lumilipad sa 4G? Gamitin ang VPN IP**
>
> Sa cellular link, hindi maaabot ng drone ang local address ng laptop mo (gaya ng `192.168.1.20`). Gamitin ang address na mayroon ang laptop mo sa VPN (VPN ng Fleet Manager, Tailscale, o ZeroTier). Sa Windows, patakbuhin ang `ipconfig` at hanapin ang Tailscale o ZeroTier adapter.

Gumagamit ng Fleet Manager? Awtomatikong ginagawa ang mga destination kapag nagdagdag ka ng stream binding, at bawat dagdag na drone sa parehong ground station ay may sariling port. Tingnan ang video port na nakalagay sa binding, hindi ang 5600. Tingnan ang [Mga stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/).

## Suriin 3: Payagan ang UDP 5600 sa firewall

Dumarating ang video bilang incoming UDP traffic. Sa Windows, hinaharangan ito bilang default, kahit nakakarating ang telemetry dahil humingi ang ground station ng exception.

**Windows**

Buksan ang **PowerShell as Administrator** at patakbuhin ang:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Madalas na itinuturing na *Public* network ang ZeroTier at Tailscale adapter. Ang rule na ginawa sa ganitong paraan ay naaangkop sa lahat ng profile.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Pinapayagan ng macOS firewall ang incoming UDP para sa mga app na inaaprubahan mo. Kung na-click mo ang *Deny* noong unang nagsimula ang QGroundControl, payagan ulit ito sa **System Settings → Network → Firewall → Options**.

## Suriin 4: I-set up ang video sa ground station mo

**QGroundControl**

1. I-click ang **Q** icon, saka ang **Application Settings**.
2. Buksan ang video settings (**Video**, o **General → Video** sa mas lumang bersyon).
3. Itakda ang **Source** sa **UDP h.264 Video Stream**, at tiyaking gumagamit ang UDP address ng port na `5600` (**UDP URL** `0.0.0.0:5600` sa kasalukuyang bersyon, **UDP Port** `5600` sa mas luma).
4. Bumalik sa Fly view. Dapat magpakita ng larawan ang video tile sa loob ng ilang segundo.

**Mission Planner**

Ipinapakita ng Mission Planner ang video sa HUD. Kung nananatili itong itim, itakda ang source nang mano-mano:

1. I-right-click ang HUD at piliin ang **Video → Set GStreamer Source**.
2. I-paste ang pipeline na ito at kumpirmahin:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Suriin 5: Subukan ang stream nang walang ground station

Inaalis nito ang ground station software sa usapan. Kung may bumukas na window na may video, maayos ang drone, network, at firewall, at nasa mga setting ng GCS ang problema.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Sa Windows: piliin ang Complete na installation**
>
> Kapag ini-install mo ang GStreamer (MSVC 64-bit runtime), piliin ang **Complete**. Inaalis ng Typical na installation ang H.264 decoder, at papalpak ang command sa `no element "avdec_h264"`.

Isara ang test bago mo buksan ulit ang ground station mo: isang program lang ang puwedeng makinig sa port 5600 sa isang pagkakataon. Hakbang-hakbang na setup ng receiver: [Mission Planner](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/qgroundcontrol/), at GStreamer sa [Windows](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-linux/), o [macOS](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video na ngayon, pero putol-putol sa 4G?**
>
> Tingnan ang [Putol-putol, may lag o grey ang video sa 4G](https://docs.uavmatrix.com/fil/troubleshooting/choppy-or-delayed-video/).

## Hindi pa rin may video?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **Camera Server** sa listahan ng log, at ipadala ang mga ito sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kasama ang bersyon ng UAVcast-Pro mo, ang model ng camera, at ang ground station na gamit mo.

Kaugnay: [Mga setting ng camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/) · [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/

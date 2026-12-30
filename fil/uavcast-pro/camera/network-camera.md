# Mga network (IP) camera

> Idagdag ang RTSP IP camera o gimbal tulad ng SIYI, ViewPro, Hikvision, Dahua o Axis sa UAVcast-Pro at ipadala ang H.264 o H.265 video nito sa mga ground station nang walang re-encode.

Ang network camera ay IP camera o gimbal na nagpapadala ng video nito sa Ethernet gamit ang RTSP: SIYI at ViewPro gimbal, thermal camera, at security camera mula sa Hikvision, Dahua, Axis at iba pa. Kinukuha ng UAVcast-Pro ang video na iyon at ipinapadala ito tulad ng ibang camera: sa listahan ng ground station mo, sa direktang link, sa live preview, at sa recorder. Kaya rin itong gumana nang mag-isa, kasama ang [RC switching at dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/), at kasabay ng USB o CSI camera.

Ipinapasa nang buo ang H.264 at H.265 video. Hindi ito dine-decode o ini-encode ng drone, kaya halos walang dagdag na delay at halos walang dagdag na load sa CPU.

Kailangan ng network camera ang UAVcast-Pro v6.6.7 o mas bago.

## Ikonekta ang camera

Ikonekta ang camera sa Ethernet port ng drone, o sa switch na nakakonekta rin sa drone. Dapat nasa iisang range ang address ng drone at ng camera. Kung may nakatakdang static IP address ang camera, gaya ng SIYI gimbal sa `192.168.144.25`, kailangang i-set ang Ethernet port ng drone sa address na nasa range na iyon, halimbawa `192.168.144.20`.

Sa board na may NetworkManager (Raspberry Pi OS at karamihan ng ibang system), i-set ito nang isang beses sa pamamagitan ng SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Ipinapakita ng unang command ang mga pangalan ng connection. Gamitin ang pangalan na tumutugma sa `eth0` o `end0` sa dalawa pang command.

> **Para lang sa Ethernet port na ginagamit ng camera**
>
> Binibigyan ng mga command na ito ang Ethernet port ng fixed na address nang walang gateway. Kung sa port na iyon ka kasalukuyang nakakakonekta sa drone o sa internet, mawawala ang koneksyong iyon. Kung 4G modem o Wi-Fi ang gamit mo para sa internet, walang ibang magbabago.

Tiyaking naaabot ng drone ang camera gamit ang `ping 192.168.144.25`.

## Magdagdag ng camera

1. Pumunta sa **Camera → Mga setting ng camera**.
2. I-click ang slot na **CAM 1**, o ang **Magdagdag ng Camera** para sa pangalawang camera, at piliin ang **Network camera (RTSP)…**.
3. Piliin ang camera mo sa ilalim ng **Modelo ng camera**. Mapupunan nito ang **Address ng camera**. Para sa IP camera, palitan ang `CAMERA-IP` ng IP address ng camera. Kung wala sa listahan ang camera mo, i-type ang RTSP address mula sa manual nito.
4. Kung humihingi ng login ang camera, ilagay ang **User name** at **Password**.
5. Piliin ang **Subukan ang koneksyon**. Pagkaraan ng ilang segundo, makikita mo ang **Sumasagot ang camera** kasama ang format, size, at frame rate, o kung ano ang mali at dapat tingnan.
6. Piliin ang **Magdagdag ng camera**.

![Dialog ng network camera na may address ng camera, user name, naka-save na password, at matagumpay na connection test na nagpapakita ng H.264, 1280×720 at 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Ipinapakita ng matagumpay na test ang ipinapadala ng camera. Ipinapasa nang buo ang H.264 video ng camera na ito.*

Awtomatikong nagsisimula ang stream. May sariling row ang bawat network camera sa ilalim ng camera slots, na may address, state, at ipinapadala nito. Binubuksan ng **I-edit** ulit ang mga setting.

![Dalawang network camera, Gimbal at Thermal, parehong Live, kasama ang address, format, size at frame rate](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dalawang network camera sa dual stream. Ibig sabihin ng berdeng tuldok at Live na nagpapadala ang camera.*

### Mga address ng camera

**Modelo ng camera** ang nakakaalam ng mga address na ito. Maraming camera ang may pangunahing stream na buong size at mas maliit na sub stream. Sa 4G, kadalasang mas magandang pagpipilian ang sub stream.

| Camera | Address |
| --- | --- |
| SIYI A8 mini, ZR10 at iba pa | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (thermal), `/video2` (daylight) |
| ViewPro (T series) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (sub stream: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (sub stream: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (sub stream: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Ito ang mga default address ng mga tagagawa. Maaaring gumamit ng iba ang camera na may binagong setting o ibang firmware: nasa manual ng camera o sa sarili nitong settings page ang tamang address.

## Ipasa nang buo o i-encode ulit

Sa ilalim ng **Video**, pipiliin mo kung ano ang gagawin ng drone sa video ng camera:

| Pagpipilian | Ang nangyayari | Gamitin kapag |
| --- | --- | --- |
| **Ipasa nang buo** (default) | Ipinapadala ang video sa mga ground station nang eksakto kung paano ito ipinapadala ng camera. Pinakamababang delay at halos walang load sa CPU. | Halos palagi. I-set ang size, frame rate, at bitrate sa mismong camera. |
| **I-encode ulit sa drone** | Dine-decode ng drone ang video at ini-encode ito sa H.264 gamit ang **Resolution**, **Frame rate** at **Bitrate** na pipiliin mo sa Camera page. Maaari mo ring i-flip o i-rotate ang larawan. Gumagamit ng CPU at nagdadagdag ng kaunting delay. | Masyadong mataas ang bitrate ng camera para sa link mo at hindi mo ito mapababa sa camera, o hindi kayang i-play ng ground station ang H.265. |

Habang ipinapasa nang buo ang isang camera, nakatago sa pahina ng Camera ang mga setting na **Resolution**, **Frame rate** at **Bitrate**, pati ang flip at rotation, dahil hindi binabago ng drone ang larawan. Babalik ang mga ito kapag pinili mo ang **I-encode ulit sa drone**.

Laging ini-encode ulit ang video sa dalawang kaso:

- Nagpapadala ang camera ng MJPEG. Ini-encode ito ng drone sa H.264. Kung kaya ng camera na magpadala ng H.264 o H.265, piliin iyon sa camera para makatipid ng CPU.
- Dalawang camera na may [RC switching](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/). Kailangan ng switching ang iisang larawan. Sa dual stream, ipinapasa nang buo ang bawat camera.

### Mga H.265 camera

Ipinapasa ang H.265 bilang H.265, kaya dapat ready ang receiver para dito:

- **MavCraft GCS** ay nagpe-play ng H.264 at H.265 sa iisang port. Walang kailangang baguhin.
- **QGroundControl**: i-set ang **Source** sa **UDP h.265 Video Stream** sa halip na **UDP h.264 Video Stream**. Tingnan ang [QGroundControl](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: i-right-click ang HUD, piliin ang **Video → Set GStreamer Source** at ilagay ang pipeline na ito. Tingnan ang [Mission Planner](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Hindi kayang i-play ng ilang browser ang H.265. Mananatiling itim ang Live preview at sinasabi ito ng Camera page. Nakukuha pa rin ng ground station mo ang video. Ang recording ng H.265 camera ay mga H.265 file: i-play sa VLC kung hindi kaya ng browser mo.

## Higit pang setting

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **Pangalan** | Walang laman | Free text | Lumalabas sa camera slot at sa preview, halimbawa *Gimbal*. |
| **Koneksyon** | **Awtomatiko (UDP, saka TCP)** | Awtomatiko, **UDP (pinakamababang delay)**, **TCP (walang nawawalang packet)** | Paano kinukuha ng drone ang video mula sa camera. Piliin ang TCP kapag nagkakapira-piraso ang larawan sa pagitan ng camera at drone. |
| **Buffer** | **Wala (pinakamababang delay)** | Wala, 100 ms, 300 ms, 1000 ms | Pinapakinis ang camera na nauutal. Nagdadagdag ito ng delay na ganoon katagal. |

## Kapag hindi sumasagot ang camera

Hindi humihinto ang drone sa paghihintay ng network camera. Pagka-boot, sinisimulan nito ang stream sa sandaling sumagot ang camera, at kapag tumigil sa pagpapadala ang camera habang nasa flight, awtomatiko itong kumokonekta ulit. Sa dual stream at sa RC switching, patuloy na nagsi-stream ang kabilang camera sa panahong iyon. Ipinapakita ng row ng camera ang dahilan:

| Mensahe | Ano ang titingnan |
| --- | --- |
| **Walang sagot mula sa** address ng camera | Ang cable, power ng camera, at kung may address ang drone na nasa parehong range ng camera. Tingnan ang [Ikonekta ang camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Tinanggihan ng camera ang login** | Ang user name at password. |
| **Sumasagot ang camera, pero walang video sa address na ito** | Ang bahagi ng address pagkatapos ng IP address. Iba-iba ito sa bawat modelo ng camera. |
| **Sumagot ang camera, pero walang video na dumating sa tamang oras** | Subukan ulit. Kung paulit-ulit, i-set ang **Koneksyon** sa TCP. |
| **Nagpapadala ang camera ng video format na hindi magamit** | I-set ang camera sa H.264 o H.265 sa sarili nitong settings. |
| **Tumigil sa pagpapadala ang camera** | Ang cable at power ng camera. |

## Ang password

Nakaimbak lang sa drone ang password ng camera. Hindi ito ibinabalik sa browser at hindi isinusulat sa mga log, kaya hindi ito mababasa sa web interface pagkatapos. Para palitan ito, buksan ang **I-edit** at i-type ang bago. Nananatili ang naka-save na password kapag walang laman ang field, at **Alisin ito** ang nagbubura nito.

## Mga limitasyon

- Hindi naipapasa ang tunog mula sa network camera. Para sa tunog, magdagdag ng mikropono sa drone: tingnan ang [Audio](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/).
- Hindi awtomatikong natutukoy ang mga camera. Ilalagay mo ang address o pipiliin ang modelo ng camera.
- Mga RTSP camera lang. Para sa camera na nagpapadala ng iba, gumamit ng [custom pipeline](https://docs.uavmatrix.com/fil/uavcast-pro/camera/custom-pipeline/).

## Kaugnay

- [Mga setting ng camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/)
- [Dalawang camera: RC switching at dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/)
- [Mga recording at pagsusuri ng flight](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/)
- [Pag-troubleshoot: walang video sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/fil/uavcast-pro/camera/network-camera/

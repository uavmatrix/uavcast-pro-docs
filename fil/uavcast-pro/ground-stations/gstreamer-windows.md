# GStreamer sa Windows

> I-install ang GStreamer sa Windows (MSVC 64-bit, Complete), idagdag sa PATH at i-play ang UAVcast-Pro H.264 video at Opus audio gamit ang gst-launch-1.0 sa PowerShell o cmd. Firewall at mga ayos.

Ipinapakita ng GStreamer ang video stream ng UAVcast-Pro sa sarili nitong window, nang hindi kailangan ng ground station program. Gamitin ito para subukan kung nakakarating ang video sa PC, para panoorin ang pangalawang camera sa tabi ng Mission Planner o QGroundControl, o para pakinggan ang audio track. Mga limang minuto ang setup nito.

## Bago ka magsimula

Sa drone, magdagdag ng destination sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) gamit ang IP address ng PC na ito (ipinapakita ito ng `ipconfig`; gamitin ang VPN address sa 4G) at i-on ang **I-enable ang Video**.

## Hakbang 1: I-install ang GStreamer

1. Pumunta sa [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) at i-download ang Windows **runtime** installer para sa **MSVC 64-bit** (hindi ang development installer, at hindi ang MinGW).
2. Patakbuhin ito at piliin ang **Complete** kapag tinanong ang uri ng installation.
3. Tandaan ang install folder. Ang mas bagong installer ay gumagamit ng `C:\Program Files\gstreamer\1.0\msvc_x86_64`, ang mas luma naman ng `C:\gstreamer\1.0\msvc_x86_64`.

> **Piliin ang Complete, hindi Typical**
>
> Hindi kasama sa **Typical** na installation ang H.264 decoder (`avdec_h264`). Papalya ang command sa ibaba na may *no element "avdec_h264"*. Patakbuhin ulit ang installer at piliin ang **Complete**.

## Hakbang 2: Idagdag ang GStreamer sa PATH

Para mapatakbo ang `gst-launch-1.0` mula sa anumang folder, idagdag ang `bin` folder nito sa user PATH mo. Sa PowerShell (hindi kailangan ng administrator rights), gamit ang install folder mo:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Isara at buksan ulit ang terminal, saka suriin:

```powershell
gst-launch-1.0 --version
```

O gamitin ang Windows settings: hanapin ang **Edit environment variables for your account**, piliin ang **Path** → **Edit** → **New**, at idikit ang `bin` folder.

## Hakbang 3: I-play ang video

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Panatilihin ang single quotes sa paligid ng `caps=…`: kung wala ang mga ito, hahatiin ng PowerShell ang value sa mga kuwit.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Lalabas ang window sa sandaling dumating ang unang keyframe. Isara ito, o pindutin ang **Ctrl+C** sa terminal, para huminto.

> **Ano ang dapat mong makita**
>
> 1. Ipinapakita ng terminal ang `Setting pipeline to PLAYING ...` at naghihintay ng video.
> 2. Kapag dumating ang unang packet, naglilimbag ang `-v` ng mga linyang may `caps = application/x-rtp`.
> 3. Lumalabas ang video window na may larawan ng camera.
>
> Kung tumigil ito pagkatapos ng hakbang 1, walang video na nakakarating sa computer na ito: tingnan ang troubleshooting table sa ibaba.

Para sa camera 2 sa [dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/), patakbuhin ang parehong command sa pangalawang terminal gamit ang `port=5601`.

### Bersyon na mas mababa ang latency

Sa magandang link, bawasan ang delay ng jitter buffer:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Sa 4G, panatilihin ang default na jitter buffer (ang unang command); itinatago nito ang mga huling packet.

### Shortcut na double-click

I-save ito bilang `uavcast-video.cmd` sa desktop at i-double-click:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Kung wala sa PATH ang GStreamer, idagdag ang `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` bilang pangalawang linya.

## Pakinggan ang audio

I-on ang **Audio** at **Ipadala ang audio sa ground station** sa **Camera** page ng drone. Dumarating ang audio sa Video Port + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kung nakatakda ang audio **Format** sa [AAC](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Payagan sa firewall

Sa unang pagkakataong makinig ang `gst-launch-1.0`, magtatanong ang Windows kung papayagan ito. I-tick ang **Private** at **Public** (madalas na naka-classify bilang Public ang VPN adapter). Para buksan ang mga port para sa anumang program, sa administrator PowerShell:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Pag-troubleshoot

| Mensahe o sintomas | Ayos |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | Wala sa PATH ang GStreamer. Gawin ang hakbang 2 at magbukas ng bagong terminal, o patakbuhin ito mula sa `bin` folder. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typical installation ito. I-reinstall gamit ang **Complete**. |
| *no element "rtph264depay"* o *"udpsrc"* | Pareho ang sanhi: hindi na-install ang mga plugin set. I-reinstall gamit ang **Complete**. |
| Tumatakbo, pero walang lumalabas na window | Walang dumarating. Suriin ang destination IP sa drone (VPN IP sa 4G), ang **I-enable ang Video**, ang camera, at ang firewall. Gamit ang `-v`, lumalabas ang linyang may `caps = application/x-rtp` kapag dumating na ang mga packet. |
| *Could not get/set settings from/on resource* o bind error | May ibang program (Mission Planner, QGroundControl, ibang GStreamer) na nakikinig na sa port na iyon. Isara ito. |
| Magulo ang kulay abong larawan o natitigil | Packet loss. Bawasan ang bitrate sa drone at itakda ang **Bilis ng Pagbawi ng Stream** sa 15–30 frame. |
| *erroneous pipeline: could not parse caps* sa PowerShell | Nawawala ang quotes sa paligid ng `caps=…`, o double quotes na may espasyo ang gamit. Gamitin ang PowerShell command nang eksakto gaya ng ipinakita. |

Linux o Mac? Tingnan ang [GStreamer sa Linux](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-linux/) o [GStreamer sa macOS](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/

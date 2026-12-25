# GStreamer sa Linux

> I-install ang GStreamer sa Ubuntu, Debian o Fedora at i-play ang UAVcast-Pro H.264 drone video at Opus audio gamit ang gst-launch-1.0, kasama ang pangalawang camera, low latency at ufw.

Ipinapakita ng GStreamer ang video stream ng UAVcast-Pro sa isang window gamit ang isang command. Gamitin ito para subukan ang video path, panoorin ang pangalawang camera, o pakinggan ang audio. Gumagana ito sa anumang desktop Linux, kasama ang Raspberry Pi na ginagamit bilang ground station.

## Bago ka magsimula

Sa drone, magdagdag ng destination sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) gamit ang IP address ng computer na ito (`ip -4 addr`; gamitin ang VPN address sa 4G) at i-on ang **I-enable ang Video**.

## I-install ang GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

Ang `gstreamer1.0-libav` ang nagbibigay ng H.264 decoder (`avdec_h264`). Kung wala ito, papalya ang command sa ibaba.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Hindi isinasama ng sariling repository ng Fedora ang karamihan sa H.264 support dahil sa patent, kaya maaaring kulang pa rin ang `avdec_h264` pagkatapos nito. Kung pumalya ang check sa ibaba, i-enable ang [RPM Fusion](https://rpmfusion.org/) at sundin ang multimedia guide nito para makuha ang buong codec library.

Tiyaking nandiyan ang H.264 decoder:

```bash
gst-inspect-1.0 avdec_h264
```

Ipinapakita nito ang detalye ng element. Ang *No such element or plugin* ay nangangahulugang kulang ang decoder.

## I-play ang video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Lalabas ang window kapag dumating na ang unang keyframe. Pindutin ang **Ctrl+C** para huminto.

> **Ano ang dapat mong makita**
>
> 1. Ipinapakita ng terminal ang `Setting pipeline to PLAYING ...` at naghihintay ng video.
> 2. Kapag dumating ang unang packet, naglilimbag ang `-v` ng mga linyang may `caps = application/x-rtp`.
> 3. Lumalabas ang video window na may larawan ng camera.
>
> Kung tumigil ito pagkatapos ng hakbang 1, walang video na nakakarating sa computer na ito: tingnan ang troubleshooting table sa ibaba.

- **Camera 2** sa [dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/): patakbuhin ulit gamit ang `port=5601`.
- **Mas mababang latency** sa magandang link: palitan ang `rtpjitterbuffer` ng `rtpjitterbuffer latency=0`. Panatilihin ang default sa 4G.

## Pakinggan ang audio

Kapag naka-on ang **Ipadala ang audio sa ground station**, dumarating ang audio sa Video Port + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kung nakatakda ang audio **Format** sa [AAC](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Firewall

Karamihan sa desktop distribution ay hindi humaharang sa papasok na UDP. Kung aktibo ang `ufw`:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Pag-troubleshoot

| Mensahe o sintomas | Ayos |
| --- | --- |
| *no element "avdec_h264"* | I-install ang `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | I-install ang `gstreamer1.0-plugins-good`. |
| Tumatakbo, pero walang window | Walang dumarating. Suriin ang destination IP sa drone, ang **I-enable ang Video**, at ang firewall. Ipinapakita ng `sudo tcpdump -ni any udp port 5600` kung nakakarating ang mga packet sa computer. |
| Bind error sa pagsisimula | May ibang program (QGroundControl, ibang GStreamer) na nakikinig sa port. Isara ito. |
| Bumubukas ang window, pero kulay abo at magulo ang larawan | Packet loss. Bawasan ang bitrate sa drone at itakda ang **Bilis ng Pagbawi ng Stream** sa 15–30 frame. |

Source: https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-linux/

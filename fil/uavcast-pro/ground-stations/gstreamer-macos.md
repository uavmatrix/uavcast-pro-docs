# GStreamer sa macOS

> I-install ang GStreamer sa Mac gamit ang Homebrew o ang opisyal na package at i-play ang UAVcast-Pro H.264 drone video at Opus audio gamit ang gst-launch-1.0, kasama ang macOS firewall prompt.

Ipinapakita ng GStreamer ang video stream ng UAVcast-Pro sa isang window mula sa Terminal. Gamitin ito para subukan ang video path, panoorin ang pangalawang camera sa tabi ng QGroundControl, o pakinggan ang audio. Gumagana ito sa Mac na may Apple silicon at sa Intel na Mac.

## Bago ka magsimula

Sa drone, magdagdag ng destination sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) gamit ang IP address ng Mac na ito (**System Settings → Network**; gamitin ang VPN address sa 4G) at i-on ang **I-enable ang Video**.

## I-install ang GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Kasama sa Homebrew formula ang base, good, bad, ugly at libav na plugin set, kaya nandiyan ang `avdec_h264`.

**Opisyal na package**

1. I-download ang macOS **runtime** package mula sa [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) at i-install ito.

2. Idagdag ito sa PATH mo sa Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Suriin ang install gamit ang `gst-launch-1.0 --version`, at suriin ang H.264 decoder gamit ang `gst-inspect-1.0 avdec_h264` (nagpapakita ito ng detalye ng element; ang *No such element or plugin* ay nangangahulugang kulang ito).

## I-play ang video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Sa unang pagkakataon, magtatanong ang macOS kung puwedeng tumanggap ng papasok na network connection ang `gst-launch-1.0`. Piliin ang **Allow**. Lalabas ang window kapag dumating na ang unang keyframe; pindutin ang **Ctrl+C** sa Terminal para huminto.

> **Ano ang dapat mong makita**
>
> 1. Ipinapakita ng terminal ang `Setting pipeline to PLAYING ...` at naghihintay ng video.
> 2. Kapag dumating ang unang packet, naglilimbag ang `-v` ng mga linyang may `caps = application/x-rtp`.
> 3. Lumalabas ang video window na may larawan ng camera.
>
> Kung tumigil ito pagkatapos ng hakbang 1, walang video na nakakarating sa computer na ito: tingnan ang troubleshooting table sa ibaba.

- **Camera 2** sa [dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/): patakbuhin ulit gamit ang `port=5601`.
- **Mas mababang latency** sa magandang link: palitan ang `rtpjitterbuffer` ng `rtpjitterbuffer latency=0`.
- Kung walang lumalabas na window kahit dumarating ang mga packet, palitan ang `autovideosink` ng `osxvideosink`.

## Pakinggan ang audio

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kung nakatakda ang audio **Format** sa [AAC](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Kailangang naka-on ang **Audio** at **Ipadala ang audio sa ground station** sa **Camera** page ng drone.

## Pag-troubleshoot

| Mensahe o sintomas | Ayos |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: patakbuhin ang `brew doctor`. Opisyal na package: idagdag ang `bin` folder ng framework sa PATH gaya ng ipinakita sa itaas. |
| *no element "avdec_h264"* | Kulang ang libav plugin. I-reinstall gamit ang Homebrew, o i-install ang buong opisyal na runtime package. |
| Tumatakbo, pero walang window | Walang dumarating. Suriin ang destination IP, ang **I-enable ang Video**, at kung pinayagan mo ang papasok na koneksyon (**System Settings → Network → Firewall → Options**). |
| Bind error sa pagsisimula | Gumagamit na ng port ang QGroundControl o ibang GStreamer. Isara ito. |

Source: https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-macos/

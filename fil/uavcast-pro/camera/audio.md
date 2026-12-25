# Audio

> Magdagdag ng tunog mula sa USB microphone o built-in mic ng webcam sa UAVcast-Pro live preview, at ipadala sa ground station bilang Opus o AAC over RTP sa Video Port + 2.

Makakapagdagdag ang UAVcast-Pro ng tunog mula sa USB microphone o sa built-in mic ng USB camera. Naka-encode ang audio bilang Opus o AAC, kaya kaunti lang ang CPU at bandwidth na kailangan nito. Laging nagpe-play ito sa live preview, at puwede rin itong ipadala sa mga ground station bilang hiwalay na RTP stream. Nasa **Audio** card ito sa **Camera → Mga setting ng camera**.

## I-on ang audio

1. Isaksak ang USB microphone, o gumamit ng webcam na may built-in mic.
2. Sa **Camera → Mga setting ng camera**, i-on ang **Audio**.
3. Iwanan ang **Audio device** sa **Auto (mic ng camera kung mayroon)**, o pumili ng device. Gamitin ang **Test tone (hindi kailangan ng mikropono)** para masubukan ang daan ng audio kahit walang mic.
4. Tingnan ang indicator. Kapag may gumagalaw na level meter at nakasulat na **Live ang audio**, ibig sabihin nakukuha ang tunog.
5. Sa **Live Preview**, i-unmute ang player. Naka-mute ang preview sa simula dahil ganoon ang ginagawa ng mga browser.

![Audio card sa Camera page, naka-off ang Audio switch at naka-off ang audio ang status](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Camera → Audio, naka-off. I-on ito para pumili ng mikropono at bitrate.*

Hindi kailanman naaantala ng mikropono na pumalya ang video. Sa halip, ipinapakita ng indicator ang **Error sa audio** kasama ang dahilan.

## Ipadala ang audio sa ground station

I-on ang **Ipadala ang audio sa ground station**. Magpapadala ang UAVcast-Pro ng hiwalay na RTP stream sa bawat ground station na tumatanggap ng video, sa **Video Port + 2** ng destination na iyon. Sa default na video port, `5602` ito. Kaya kung may dalawang destination sa parehong computer, kailangang magkalayo ng hindi bababa sa 3 ang kanilang video port, halimbawa `5600` at `5603`.

Hindi pinapansin ng QGroundControl at Mission Planner ang audio. I-play ito gamit ang GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ang stream ay Opus sa 48 kHz, RTP payload type 97. Kaya rin itong i-play ng VLC gamit ang SDP file na naglalarawan sa mga value na iyon.

## Pumili ng Opus o AAC

> **tala**
>
> Kailangan ng UAVcast-Pro v6.6.5 o mas bago ang setting na **Format**.

Tinatakda ng **Format** kung paano naka-encode ang tunog. Panatilihin ang **Opus** maliban kung hindi ito sinusuportahan ng tumatanggap. Marami sa mga streaming server ang walang suporta dito, kaya **AAC** ang piliin sa kasong iyon. Medyo nadaragdagan nito ang delay.

Nakukuha ng streaming server at recorder ang larawan at tunog sa iisang stream kapag [kinuha ito sa pamamagitan ng RTSP](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Ipinapasa ng command na ito ang H.264 video at AAC na tunog sa RTMP server nang hindi muling ini-encode:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Kapag naka-on ang **Ipadala ang audio sa ground station**, mapupunta ang AAC sa parehong port ng Opus, na may payload type 98. I-play ito gamit ang GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

AAC-LC ito sa 48 kHz na stereo, ipinapadala bilang `mpeg4-generic` (RFC 3640). Nasa VLC page ang kaukulang [SDP lines](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/vlc-and-rtsp/).

- Pareho ang format na kayang i-play ng MavCraft. I-update muna ito: hindi nakikilala ng mas lumang bersyon ang AAC sa UDP o sa direktang link.
- May tunog ang **Live Preview** sa Camera page sa parehong format. Hindi kayang i-play ng browser ang AAC sa WebRTC, kaya walang tunog ang sariling page ng media server sa port 8889 kapag AAC.

## Reference ng mga setting

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **Audio** | Off | On, off | Kapag nagbago ang anumang audio setting, magre-restart ang camera service. |
| **Audio device** | **Auto (mic ng camera kung mayroon)** | Auto, mga nakitang capture device, **Test tone (hindi kailangan ng mikropono)** | Ipinapakita bilang *(hindi konektado)* ang na-save na device kapag naka-unplug ito. |
| **Format** | **Opus** | Opus, AAC | Para sa mga streaming server at player na walang suporta sa Opus ang AAC. Kailangan ng v6.6.5 o mas bago. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | Sapat na ang 32–64 kbps para sa boses at ingay ng makina. |
| **Send audio to ground stations** | Off | On, off | RTP (Opus o AAC) papunta sa Video Port + 2 sa bawat destination na may naka-enable na video. |

## Pag-troubleshoot

- *Walang nakitang audio capture device*: Isaksak ang USB microphone o camera na may built-in mic. Sa drone, inililista ng `arecord -l` ang mga capture device.
- **Walang signal**: bukas ang device pero tahimik. Tingnan ang mute switch ng mic, o subukan ang **Test tone**.
- Nasa preview ang audio pero wala sa ground station: siguraduhing naka-on ang **Ipadala ang audio sa ground station**, naka-on ang **Enable Video** sa destination, at nakikinig ang receiver mo sa Video Port + 2 at tumatanggap ng napiling **Format**.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/

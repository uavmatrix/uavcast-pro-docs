# Audio

> Add sound from a USB microphone or a webcam's built-in mic to the UAVcast-Pro live preview, and send it to ground stations as Opus or AAC over RTP on Video Port + 2.

UAVcast-Pro can add sound from a USB microphone or a USB camera's built-in mic. Audio is encoded as Opus or AAC, which costs little CPU and bandwidth. It always plays in the live preview, and you can also send it to your ground stations as a separate RTP stream. Find it in the **Audio** card on **Camera → Camera settings**.

## Turn on audio

1. Plug in a USB microphone, or use a webcam with a built-in mic.
2. On **Camera → Camera settings**, turn on **Audio**.
3. Leave **Audio device** on **Auto (camera microphone if present)**, or pick a device. Use **Test tone (no microphone needed)** to test the path without a mic.
4. Watch the indicator. **Audio live** with a moving level meter means sound is captured.
5. In **Live Preview**, unmute the player. Browsers start the preview muted.

![Audio card on the Camera page with the Audio switch off and the status Audio off](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Camera → Audio, switched off. Turn it on to choose the microphone and bitrate.*

A microphone that fails never interrupts the video. The indicator shows **Audio error** with the reason instead.

## Send audio to ground stations

Turn on **Send audio to ground stations**. UAVcast-Pro then sends a separate RTP stream to every ground station that receives video, on that destination's **Video Port + 2**. With the default video port that's `5602`. Two destinations on the same computer therefore need video ports at least 3 apart, for example `5600` and `5603`.

QGroundControl and Mission Planner ignore audio. Play it with GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

The stream is Opus at 48 kHz, RTP payload type 97. VLC can play it with an SDP file that describes those values.

## Choose Opus or AAC

> **note**
>
> The **Format** setting needs UAVcast-Pro v6.6.5 or newer.

**Format** sets how the sound is encoded. Keep **Opus** unless what receives it doesn't support Opus. Many streaming servers don't, and then **AAC** is the one to pick. It adds slightly more delay.

Streaming servers and recorders get the picture and the sound in one stream when they [pull it over RTSP](https://docs.uavmatrix.com/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). This passes H.264 video and AAC sound on to an RTMP server without encoding them again:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

With **Send audio to ground stations** on, AAC goes to the same port as Opus, with payload type 98. Play it with GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

It is AAC-LC at 48 kHz in stereo, sent as `mpeg4-generic` (RFC 3640). The matching [SDP lines](https://docs.uavmatrix.com/uavcast-pro/ground-stations/vlc-and-rtsp/) are on the VLC page.

- MavCraft plays both formats. Update it first: older versions don't recognise AAC over UDP or the direct link.
- **Live Preview** on the Camera page has sound with both formats. Browsers can't play AAC over WebRTC, so the media server's own page on port 8889 is silent with AAC.

## Settings reference

| Setting | Default | Values | Notes |
| --- | --- | --- | --- |
| **Audio** | Off | On, off | Changing any audio setting restarts the camera service. |
| **Audio device** | **Auto (camera microphone if present)** | Auto, detected capture devices, **Test tone (no microphone needed)** | A saved device that is unplugged shows as *(not connected)*. |
| **Format** | **Opus** | Opus, AAC | AAC is for streaming servers and players without Opus support. Needs v6.6.5 or newer. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps is plenty for speech and engine noise. |
| **Send audio to ground stations** | Off | On, off | RTP (Opus or AAC) to Video Port + 2 on every destination with video enabled. |

## Troubleshooting

- *No audio capture device found*: plug in a USB microphone or a camera with a built-in mic. On the drone, `arecord -l` lists capture devices.
- **No signal**: the device is open but silent. Check the mic's mute switch, or try **Test tone**.
- Audio in the preview but not on the ground station: make sure **Send audio to ground stations** is on, that the destination has **Enable Video** on, and that your receiver listens on Video Port + 2 and expects the chosen **Format**.

Source: https://docs.uavmatrix.com/uavcast-pro/camera/audio/

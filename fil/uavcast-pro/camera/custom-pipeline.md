# Custom GStreamer pipeline

> Gumamit ng custom GStreamer pipeline sa UAVcast-Pro para i-stream ang RTSP IP camera, thermal camera, H.265 o test pattern, may mga halimbawa at paliwanag kung paano kumikilos ang preview at mga destination.

Kapag hindi sakop ng built-in camera support ang camera mo, bigyan ang UAVcast-Pro ng sarili mong GStreamer pipeline. Karaniwang kaso nito ang RTSP IP o gimbal camera, thermal camera, H.265, o pagpapadala sa isang fixed na address. Pinapatakbo ng UAVcast-Pro ang pipeline bilang camera service, nire-restart ito kapag pumalya, at napapakain pa rin nito ang live preview at ang recorder.

> **Ang RTSP IP camera o gimbal ay hindi nangangailangan ng pipeline**
>
> Idagdag ito bilang [network camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/network-camera/). Gagamitin nito ang listahan ng ground station mo, ang direktang link, dual stream at RC switching tulad ng ibang camera, at awtomatiko itong kumokonekta ulit.

## Mag-set up ng custom pipeline

1. Pumunta sa **Camera → Mga setting ng camera**.
2. I-click ang slot na **CAM 1** at piliin ang **Ilagay ang Custom Pipeline**.
3. I-type ang pipeline sa **Custom Pipeline**, nang walang prefix na `gst-launch-1.0`. (Kapag kasama ang prefix sa pag-paste, tinatanggal ito ng UAVcast-Pro.)
4. Piliin ang **Simulan** (o **I-restart**) at tingnan ang **Action Logs** para sa mga error.

> **Hindi pinapansin ng custom pipeline ang listahan mo ng ground station**
>
> Ang pipeline ang nagdedesisyon kung saan mapupunta ang video. Walang epekto ang **Video Port** at **Enable Video** sa [Ground Control Stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/): ilagay ang address at port ng ground station sa `udpsink` ng pipeline.

Subukan muna ang pipeline sa SSH gamit ang `gst-launch-1.0 -v <pipeline>` bago i-paste. Mas malinaw doon ang mga error message.

## Mga halimbawa

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

Palitan ang mga IP address ng address ng mga ground station mo (mga VPN address kung nasa ibabaw ng 4G).

## Live preview at recording

Kapag naka-tsek ang **Enable Live Preview?**, maglalagay ang UAVcast-Pro ng branch sa pipeline mo na nagpapadala ng naka-encode na video sa built-in media server. Sa ganitong paraan, patuloy na gagana ang preview, ang video window ng Flight Map, at ang recording. Awtomatiko nitong hinahanap ang tamang lugar:

- Kung may `tee name=t` ang pipeline mo, magdadagdag ito ng branch mula sa tee na iyon.
- Kung wala, hahatiin nito ang stream bago ang `rtph264pay` o `rtph265pay`.
- Para sa RTSP source na walang nakikilalang parser, hindi nito gagalawin ang pipeline, at walang magiging preview.

Para sa pinaka-predictable na resulta, tapusin ang naka-encode mong stream sa `h264parse` at `tee name=t`, at ilagay ang sarili mong `udpsink` sa isang branch ng tee na iyon.

## Mga limitasyon

- Hindi nalalapat sa custom pipeline ang dual stream, RC switching at mga setting bawat camera. Ang pipeline na ang buong video setup.
- Nakatago ang mga setting ng resolution, FPS, bitrate at flip, dahil ang pipeline na ang nagtatakda ng mga ito.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/camera/custom-pipeline/

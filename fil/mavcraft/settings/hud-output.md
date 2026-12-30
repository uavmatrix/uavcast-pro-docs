# HUD output

> Gamitin ang HUD output sa MavCraft GCS para ibahagi ang video na may HUD sa RTSP o RTP/UDP, o i-record ito. May mga halimbawang copy-paste para sa OBS, VLC, ffplay at QGroundControl.

Ipinapadala ng **HUD output** ang video na may HUD sa ibang program sa computer na ito o sa network mo, at puwede rin itong i-record. Para mag-stream sa YouTube o ibang serbisyo sa internet, gamitin ang [Mag-live](https://docs.uavmatrix.com/fil/mavcraft/settings/go-live/) sa halip.

Buksan ang tab na **Video** sa kanang gilid at buksan ang seksyong **HUD output**.

## Simulan ito

![Ang seksyong HUD output: Ipadala ang Video + HUD, naka-on ang RTSP server, port 8554, Sino ang puwedeng manood ang Ang computer na ito, ang link na rtsp://127.0.0.1:8554/hud na may button na kopyahin, naka-off ang RTP/UDP, naka-off ang Record, laki, frame rate, bitrate, istilo ng HUD at ang button na Simulan ang HUD output](https://docs.uavmatrix.com/fil/img/mavcraft/settings/video-hud-out.webp)

1. Piliin kung ano ang **Ipadala**: **Video + HUD**, **HUD lang** o **Video lang**.

2. I-on ang isa o higit pang labasan:

   - **RTSP server:** magbubukas ng link ang ibang program. Ito ang pinakamadaling paraan.
   - **RTP/UDP:** ipinapadala ng MavCraft ang video sa isang address at port.
   - **Record:** nagse-save ng file sa folder ng Videos mo.

3. I-click ang **Simulan ang HUD output**.

4. Kopyahin ang link gamit ang button sa tabi nito at i-paste ito sa kabilang program.

> **Sino ang puwedeng manood**
>
> **Ang computer na ito** ay pinananatiling pribado ang link sa mga program sa computer na ito. Ipinapakita rin ng **Ibang computer** ang mga link gamit ang network address ng computer na ito. Walang password ang stream, kaya sinumang nakakaabot sa computer na ito ay puwede nang manood.

## Buksan ito sa ibang program

**OBS Studio**

1. Sa **Sources**, i-click ang **+** at piliin ang **Media Source**.
2. Alisin ang tsek sa **Local File**.
3. I-paste ang link sa **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Piliin ang **Media › Open Network Stream** at i-paste ang link, o simulan ang VLC mula sa terminal na may maikling delay:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

I-on ang **RTP/UDP** sa MavCraft at itakda ang **Ipadala sa** sa address ng kabilang computer at sa port 5600, halimbawa `192.168.1.30:5600`. Sa QGroundControl, buksan ang **Application Settings › Video**, itakda ang **Source** sa **UDP h.264 Video Stream**, at gamitin ang port 5600.

Sa ibang computer, palitan ang `127.0.0.1` ng address na ipinapakita ng MavCraft pagkatapos mong simulan ang output na may napiling **Ibang computer**.

## Mga detalye ng RTP/UDP

H.264 sa RTP ang stream, na may payload type na 96. Hindi ito mabubuksan ng VLC gamit lang ang address. I-click ang **Kopyahin ang SDP para sa VLC** habang nagpapadala ang MavCraft, i-save ang teksto bilang `hud.sdp`, at buksan ang file na iyon sa VLC.

Halimbawa ng GStreamer para sa panig ng tumatanggap:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Dapat mong malaman

- Ipinapasa ng **Video lang** ang stream ng camera nang hindi muling ini-encode. Kailangan nito ng RTSP o RTP/UDP stream sa pangunahing view.
- Puwedeng tumakbo nang sabay ang HUD output at ang [Mag-live](https://docs.uavmatrix.com/fil/mavcraft/settings/go-live/).
- Lumalabas ang badge na **OUT** sa pangunahing video kapag naka-on ang output.
- Sumusunod ang mga recording sa format at limitasyon sa laki na nasa ilalim ng [Video › Lokal na storage ng video](https://docs.uavmatrix.com/fil/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/hud-output/

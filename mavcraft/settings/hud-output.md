# HUD output

> Use HUD output in MavCraft GCS to share the video with the HUD over RTSP or RTP/UDP, or record it. Copy-paste examples for OBS, VLC, ffplay and QGroundControl.

**HUD output** sends the video with the HUD to other programs on this computer or on your network, and can record it. To stream to YouTube or another service on the internet, use [Go live](https://docs.uavmatrix.com/mavcraft/settings/go-live/) instead.

Open the **Video** tab on the right edge and open the **HUD output** section.

## Start it

![The HUD output section: Send Video + HUD, RTSP server on, port 8554, Who can watch This computer, the link rtsp://127.0.0.1:8554/hud with a copy button, RTP/UDP off, Record off, size, frame rate, bitrate, HUD style and the Start HUD output button](https://docs.uavmatrix.com/img/mavcraft/settings/video-hud-out.webp)

1. Choose what to **Send**: **Video + HUD**, **HUD only** or **Video only**.

2. Turn on one or more ways out:

   - **RTSP server:** other programs open a link. This is the easiest one.
   - **RTP/UDP:** MavCraft sends the video to one address and port.
   - **Record:** saves a file in your Videos folder.

3. Click **Start HUD output**.

4. Copy the link with the button beside it and paste it in the other program.

> **Who can watch**
>
> **This computer** keeps the link private to programs on this computer. **Other computers** also shows links with this computer's network addresses. The stream has no password, so anyone who can reach this computer can then watch.

## Open it in another program

**OBS Studio**

1. In **Sources**, click **+** and choose **Media Source**.
2. Clear **Local File**.
3. Paste the link in **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Choose **Media › Open Network Stream** and paste the link, or start VLC from a terminal with a short delay:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Turn on **RTP/UDP** in MavCraft and set **Send to** to the other computer's address and port 5600, for example `192.168.1.30:5600`. In QGroundControl, open **Application Settings › Video**, set **Source** to **UDP h.264 Video Stream** and use port 5600.

On another computer, replace `127.0.0.1` with the address MavCraft shows after you start the output with **Other computers** selected.

## RTP/UDP details

The stream is H.264 over RTP with payload type 96. VLC can't open it from the address alone. Click **Copy SDP for VLC** while MavCraft is sending, save the text as `hud.sdp` and open that file in VLC.

GStreamer example for the receiving side:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Good to know

- **Video only** passes on the camera's stream without encoding it again. It needs an RTSP or RTP/UDP stream in the main view.
- HUD output and [Go live](https://docs.uavmatrix.com/mavcraft/settings/go-live/) can run at the same time.
- An **OUT** badge on the main video shows that the output is on.
- Recordings use the format and size limit under [Video › Local video storage](https://docs.uavmatrix.com/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/mavcraft/settings/hud-output/

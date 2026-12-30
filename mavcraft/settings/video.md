# Video

> Set up drone video in MavCraft GCS: find a camera or type an RTSP, UDP or MJPEG address, put the HUD over the video, choose the decoder and record to disk.

The **Video** tab on the right edge sets where the video comes from and how it is shown and recorded. To send the video on to viewers, see [Go live](https://docs.uavmatrix.com/mavcraft/settings/go-live/) and [HUD output](https://docs.uavmatrix.com/mavcraft/settings/hud-output/).

## Source

![The Source section: an address field with udp://0.0.0.0:5600, a Show and a Stop button, and State: Video off](https://docs.uavmatrix.com/img/mavcraft/settings/video-source.webp)

Type or paste the address of your stream and click **Show**. **State** tells you what is happening.

If you don't know the address, use **Find video sources** in the next section.

```text
udp://0.0.0.0:5600                        H.264 or H.265 over RTP, sent to port 5600 on this computer
udp://239.255.0.1:5600                    the same, from a multicast group
rtsp://192.168.1.20:8554/main             an RTSP camera or server
rtsp://user:password@192.168.1.20/stream  an RTSP camera with a login
http://192.168.1.20:8080/video            MJPEG in a web page
```

A drone with UAVcast-Pro on a [direct link](https://docs.uavmatrix.com/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) needs no address. Its video starts by itself.

## Sources

![The Sources section: No video found yet, a Find video sources button, a USB capture devices button, and Start video automatically turned on](https://docs.uavmatrix.com/img/mavcraft/settings/video-sources.webp)

- **Find video sources** looks for streams on the network and lists them. Click one to show it, or add it as another stream.
- **USB capture devices** lists webcams and HDMI capture sticks on this computer, for example an analog or digital goggles receiver.
- **Start video automatically** shows the first stream it finds: on UDP 5600 to 5602, over RTSP on the vehicle, or announced by the vehicle's camera.

## Display

![The Display section: HUD overlay Full, Follow active vehicle on, Most streams at once 6, Main view Map, Aspect ratio Auto and the video sound volume](https://docs.uavmatrix.com/img/mavcraft/settings/video-display.webp)

- **HUD overlay:** the instruments over the video. Choose **Full**, **Minimal** or **Off**.
- **Follow active vehicle:** when you switch to another vehicle, the video switches to its camera.
- **Most streams at once:** how many video cards can play together. Lower it on a slow computer.
- **Main view:** whether the map or the video fills the window. Double-click the small one to swap them.
- **Aspect ratio:** leave it on **Auto** unless the picture looks stretched.
- **Video sound volume:** turn the sound of one video on with the speaker button on that video.

## Decoding

![The Decoding section: Video decoder Automatic, and Low latency mode on](https://docs.uavmatrix.com/img/mavcraft/settings/video-decoding.webp)

- **Video decoder:** **Automatic** uses the graphics card when it can, and software otherwise. Pick another one only if the picture is broken or freezes.
- **Low latency mode:** skips late frames for the shortest delay. Turn it off for a smoother picture with a little more delay, for example when you only watch or record.

## Local video storage

![The Local video storage section: Record file format MP4, Auto-delete saved recordings off, and Max storage usage 20 GB](https://docs.uavmatrix.com/img/mavcraft/settings/video-storage.webp)

- **Record file format:** MP4 plays everywhere and can be replayed with flight logs. MKV keeps what was recorded if the app or computer stops in the middle. H.265 streams are always saved as MKV.
- **Auto-delete saved recordings:** when this is on, a new recording deletes the oldest ones once the folder is larger than **Max storage usage**.

Start a recording from the video's right-click menu.

Video is off until you start it. The [demo](https://docs.uavmatrix.com/mavcraft/connections/#demo) shows a simulated camera.

Source: https://docs.uavmatrix.com/mavcraft/settings/video/

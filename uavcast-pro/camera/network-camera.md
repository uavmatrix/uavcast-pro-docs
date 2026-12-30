# Network (IP) cameras

> Add an RTSP IP camera or gimbal such as SIYI, ViewPro, Hikvision, Dahua or Axis to UAVcast-Pro and send its H.264 or H.265 video to your ground stations without re-encoding.

A network camera is an IP camera or gimbal that sends its video over Ethernet with RTSP: SIYI and ViewPro gimbals, thermal cameras, and security cameras from Hikvision, Dahua, Axis and others. UAVcast-Pro takes that video and sends it on like any other camera: to your ground station list, over the direct link, to the live preview and to the recorder. It works alone, with [RC switching and dual stream](https://docs.uavmatrix.com/uavcast-pro/camera/multi-camera/), and next to a USB or CSI camera.

H.264 and H.265 video is passed on as it is. The drone doesn't decode or encode it, so it adds almost no delay and almost no CPU load.

Network cameras need UAVcast-Pro v6.6.7 or newer.

## Connect the camera

Plug the camera into the drone's Ethernet port, or into a switch that the drone is also plugged into. The drone and the camera must have addresses in the same range. A camera that comes with a fixed address, such as a SIYI gimbal on `192.168.144.25`, needs the drone's Ethernet port set to an address in that range, for example `192.168.144.20`.

On a board with NetworkManager (Raspberry Pi OS and most other systems), set it once over SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

The first command lists the connection names. Use the name that belongs to `eth0` or `end0` in the other two.

> **Only for an Ethernet port that is used for the camera**
>
> These commands give the Ethernet port a fixed address without a gateway. If you reach the drone or the internet through that port today, you lose that connection. With a 4G modem or Wi-Fi for the internet, nothing else changes.

Check that the drone reaches the camera with `ping 192.168.144.25`.

## Add the camera

1. Go to **Camera → Camera settings**.
2. Click the **CAM 1** slot, or **Add Camera** for a second camera, and choose **Network camera (RTSP)…**.
3. Pick your camera under **Camera model**. That fills in **Camera address**. For an IP camera, replace `CAMERA-IP` with the camera's IP address. If your camera isn't in the list, type the RTSP address from its manual.
4. If the camera asks for a login, enter **User name** and **Password**.
5. Select **Test connection**. After a few seconds you see **The camera answers** with the format, size and frame rate, or what is wrong and what to check.
6. Select **Add camera**.

![Network camera dialog with the camera address, user name, a saved password and a passed connection test showing H.264, 1280×720 and 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*A passed test shows what the camera sends. This camera's H.264 video is passed on as it is.*

The stream starts by itself. Each network camera has its own row under the camera slots with its address, its state and what it sends. **Edit** opens the settings again.

![Two network cameras, Gimbal and Thermal, both Live, with their address, format, size and frame rate](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Two network cameras in dual stream. The green dot and Live mean the camera is sending.*

### Camera addresses

**Camera model** knows these addresses. Many cameras have a main stream in full size and a smaller sub stream. Over 4G the sub stream is often the better choice.

| Camera | Address |
| --- | --- |
| SIYI A8 mini, ZR10 and others | `rtsp://192.168.144.25:8554/main.264` |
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

These are the makers' default addresses. A camera with changed settings or other firmware can use another one: the camera's manual or its own settings page has it.

## Pass on or encode again

Under **Video** you choose what the drone does with the camera's video:

| Choice | What happens | Use it when |
| --- | --- | --- |
| **Pass on as it is** (default) | The video goes to the ground stations exactly as the camera sends it. Lowest delay and almost no CPU load. | Nearly always. Set the size, frame rate and bitrate in the camera itself. |
| **Encode again on the drone** | The drone decodes the video and encodes it to H.264 with the **Resolution**, **Frame rate** and **Bitrate** you pick on the Camera page. You can also flip or rotate the picture. Uses CPU and adds a little delay. | The camera's bitrate is too high for your link and you can't lower it in the camera, or the ground station can't play H.265. |

While a camera is passed on, its **Resolution**, **Frame rate**, **Bitrate**, flip and rotation settings are hidden on the Camera page, because the drone doesn't change the picture. They come back when you choose **Encode again on the drone**.

The video is always encoded again in two cases:

- The camera sends MJPEG. The drone then encodes it to H.264. If the camera can send H.264 or H.265, choose that in the camera to save CPU.
- Two cameras with [RC switching](https://docs.uavmatrix.com/uavcast-pro/camera/multi-camera/). Switching needs one common picture. In dual stream each camera is passed on as it is.

### H.265 cameras

H.265 is passed on as H.265, so the receiver must expect it:

- **MavCraft GCS** plays H.264 and H.265 on the same port. Nothing to change.
- **QGroundControl**: set **Source** to **UDP h.265 Video Stream** instead of **UDP h.264 Video Stream**. See [QGroundControl](https://docs.uavmatrix.com/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: right-click the HUD, choose **Video → Set GStreamer Source** and enter this pipeline. See [Mission Planner](https://docs.uavmatrix.com/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Some browsers can't play H.265. The live preview then stays black and the Camera page says so. Your ground stations still get the video. Recordings of an H.265 camera are H.265 files: play them in VLC if your browser can't.

## More settings

| Setting | Default | Values | Notes |
| --- | --- | --- | --- |
| **Name** | Empty | Free text | Shown on the camera slot and in the preview, for example *Gimbal*. |
| **Connection** | **Automatic (UDP, then TCP)** | Automatic, **UDP (lowest delay)**, **TCP (no lost packets)** | How the drone gets the video from the camera. Pick TCP when the picture breaks up between the camera and the drone. |
| **Buffer** | **None (lowest delay)** | None, 100 ms, 300 ms, 1000 ms | Smooths a stuttering camera. It adds that much delay. |

## When the camera doesn't answer

The drone waits for a network camera instead of stopping. At boot it starts the stream as soon as the camera answers, and when a camera drops out in flight it reconnects by itself. In dual stream and with RC switching the other camera keeps streaming meanwhile. The camera's row shows the reason:

| Message | What to check |
| --- | --- |
| **No answer from** the camera's address | The cable, the camera's power, and that the drone has an address in the same range as the camera. See [Connect the camera](https://docs.uavmatrix.com/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **The camera refused the login** | The user name and the password. |
| **The camera answers, but has no video at this address** | The part of the address after the IP address. It differs per camera model. |
| **The camera answered, but no video arrived in time** | Try again. If it keeps happening, set **Connection** to TCP. |
| **The camera sends a video format that can't be used** | Set the camera to H.264 or H.265 in its own settings. |
| **The camera stopped sending** | The cable and the camera's power. |

## The password

The camera's password is stored on the drone only. It is never sent back to the browser and never written to the logs, so it can't be read from the web interface afterwards. To change it, open **Edit** and type the new one. An empty field keeps the saved password, and **Remove it** deletes it.

## Limits

- Sound from a network camera is not passed on. For sound, add a microphone on the drone: see [Audio](https://docs.uavmatrix.com/uavcast-pro/camera/audio/).
- Cameras are not found automatically. You enter the address or pick the camera model.
- Only RTSP cameras. For a camera that sends something else, use a [custom pipeline](https://docs.uavmatrix.com/uavcast-pro/camera/custom-pipeline/).

## Related

- [Camera settings](https://docs.uavmatrix.com/uavcast-pro/camera/)
- [Two cameras: RC switching and dual stream](https://docs.uavmatrix.com/uavcast-pro/camera/multi-camera/)
- [Recordings and flight review](https://docs.uavmatrix.com/uavcast-pro/camera/recordings/)
- [Troubleshooting: no video in the ground station](https://docs.uavmatrix.com/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/uavcast-pro/camera/network-camera/

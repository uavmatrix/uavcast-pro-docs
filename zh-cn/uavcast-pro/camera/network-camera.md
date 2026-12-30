# 网络 (IP) 摄像头

> 在 UAVcast-Pro 中添加 SIYI、ViewPro、Hikvision、Dahua、Axis 等 RTSP 网络摄像头或云台，无需重新编码即可将其 H.264 或 H.265 视频发送到地面站。

网络摄像头是通过 RTSP 经 Ethernet 发送视频的 IP 摄像头或云台，例如 SIYI 和 ViewPro 云台、热成像摄像头，以及 Hikvision、Dahua、Axis 等品牌的安防摄像头。UAVcast-Pro 会像处理其他摄像头一样处理这路视频：发送到地面站列表、直连链路、实时预览和录制器。它可以单独使用，可与 [RC 切换与双路流](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/multi-camera/) 组合使用，也可与 USB 或 CSI 摄像头并用。

H.264 和 H.265 视频会原样转发。无人机不解码也不编码，因此几乎不增加延迟，也几乎不占用 CPU。

网络摄像头需要 UAVcast-Pro 版本 v6.6.7 或更高。

## 连接摄像头

将摄像头接入无人机的 Ethernet 端口，或接入无人机也连接的交换机。无人机和摄像头必须使用同一网段的地址。若摄像头使用固定 IP 地址（例如 `192.168.144.25` 的 SIYI 云台），则需要将无人机的 Ethernet 端口设置为该网段内的地址，例如 `192.168.144.20`。

在使用 NetworkManager 的主板（Raspberry Pi OS 及大多数其他系统）上，通过 SSH 设置一次即可：

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

第一条命令会列出连接名称。在另外两条命令中，请使用对应 `eth0` 或 `end0` 的名称。

> **仅适用于用于连接摄像头的 Ethernet 端口**
>
> 这些命令会为 Ethernet 端口设置不带网关的固定 IP 地址。如果您目前通过该端口访问无人机或互联网，连接将会中断。若互联网通过 4G 模块或 Wi-Fi 连接，则不会有其他变化。

使用 `ping 192.168.144.25` 检查无人机能否访问摄像头。

## 添加摄像头

1. 前往 **摄像头 → 摄像头设置**。
2. 点击 **CAM 1** 插槽；如需添加第二台摄像头，请点击 **添加摄像头**，然后选择 **网络摄像头 (RTSP)…**。
3. 在 **摄像头型号** 中选择您的摄像头，这会填入 **摄像头地址**。对于 IP 摄像头，请将 `CAMERA-IP` 替换为摄像头的 IP 地址。如果列表中没有您的摄像头，请输入其手册中的 RTSP 地址。
4. 如果摄像头需要登录，请输入 **用户名** 和 **密码**。
5. 选择 **测试连接**。几秒钟后，您会看到 **摄像头已响应**，以及格式、尺寸和帧率；如果存在问题，会显示问题所在及需要检查的内容。
6. 选择 **添加摄像头**。

![网络摄像头对话框，包含摄像头地址、用户名、已保存的密码，以及显示 H.264、1280×720、30 fps 的连接测试通过状态](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*测试通过后会显示摄像头发送的内容。此摄像头的 H.264 视频原样转发。*

视频流会自动开始。每台网络摄像头在摄像头插槽下方都有自己的一行，显示其地址、状态和发送的内容。点击 **编辑** 可重新打开设置。

![两台网络摄像头 Gimbal 和 Thermal 均为直播中，显示各自的地址、格式、尺寸和帧率](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*双路流中的两台网络摄像头。绿点和“直播中”表示摄像头正在发送。*

### 摄像头地址

**摄像头型号** 已知以下地址。许多摄像头同时提供全尺寸主码流和较小的子码流。在 4G 下，子码流通常是更好的选择。

| 摄像头 | 地址 |
| --- | --- |
| SIYI A8 mini、ZR10 等 | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1`（热成像）、`/video2`（可见光） |
| ViewPro（T 系列） | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S、Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101`（子码流：`102`） |
| Dahua、Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0`（子码流：`subtype=1`） |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main`（子码流：`Preview_01_sub`） |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

以上是各厂商的默认地址。如果摄像头更改了设置或使用其他固件，地址可能不同。正确地址请参阅摄像头手册或其自身的设置页面。

## 原样转发或重新编码

在 **视频** 下，您可以选择无人机如何处理摄像头视频：

| 选项 | 作用 | 适用情况 |
| --- | --- | --- |
| **原样转发**（默认） | 视频按摄像头发送的原样发给地面站。延迟最低，几乎不占用 CPU。 | 几乎总是如此。请在摄像头本身设置尺寸、帧率和码率。 |
| **在无人机上重新编码** | 无人机解码视频，并以您在摄像头页面中选择的 **分辨率**、**选择帧率** 和 **码率** 重新编码为 H.264。您还可以翻转或旋转画面。会占用 CPU，并增加一点延迟。 | 摄像头码率对您的链路来说过高，而且您无法在摄像头中降低；或地面站无法播放 H.265。 |

摄像头被原样转发时，摄像头页面会隐藏 **分辨率**、**选择帧率**、**码率**，以及翻转和旋转设置，因为无人机不会改变画面。选择 **在无人机上重新编码** 后，这些设置会重新出现。

在以下两种情况下，视频一定会重新编码：

- 摄像头发送 MJPEG。无人机随后将其编码为 H.264。如果摄像头可以发送 H.264 或 H.265，请在摄像头中选择它，以节省 CPU。
- 两台带 [RC 切换](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/multi-camera/) 的摄像头。切换需要一路统一的画面。在双路流中，每台摄像头都原样转发。

### H.265 摄像头

H.265 会以 H.265 原样转发，因此接收端必须支持：

- **MavCraft GCS** 可以在同一端口播放 H.264 和 H.265，无需更改。
- **QGroundControl**：将 **Source** 设为 **UDP h.265 Video Stream**，而不是 **UDP h.264 Video Stream**。参见 [QGroundControl](https://docs.uavmatrix.com/zh-cn/uavcast-pro/ground-stations/qgroundcontrol/)。
- **Mission Planner**：右键单击 HUD，选择 **Video → Set GStreamer Source**，然后输入此管道。参见 [Mission Planner](https://docs.uavmatrix.com/zh-cn/uavcast-pro/ground-stations/mission-planner/)。

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

部分浏览器无法播放 H.265。此时实时预览会保持黑屏，摄像头页面也会提示。地面站仍可接收视频。H.265 摄像头的录像是 H.265 文件：如果浏览器无法播放，请使用 VLC 打开。

## 更多设置

| 设置 | 默认值 | 可选值 | 说明 |
| --- | --- | --- | --- |
| **名称** | 空 | 自由文本 | 显示在摄像头插槽和预览中，例如 *Gimbal*。 |
| **连接方式** | **自动（先 UDP，再 TCP）** | 自动、**UDP（延迟最低）**、**TCP（不丢包）** | 无人机从摄像头获取视频的方式。若摄像头与无人机之间的画面出现花屏，请选择 TCP。 |
| **缓冲** | **无（延迟最低）** | 无、100 ms、300 ms、1000 ms | 使抖动的摄像头画面更平滑，但会增加相应的延迟。 |

## 摄像头无响应时

无人机会一直等待网络摄像头，而不会停止。开机时，摄像头一响应就开始推流；飞行中如果摄像头断开，会自动重新连接。在双路流和 RC 切换模式下，另一台摄像头会继续推流。摄像头所在行会显示原因：

| 提示 | 检查内容 |
| --- | --- |
| 摄像头地址**无响应** | 线缆、摄像头电源，以及无人机是否使用与摄像头同一网段的地址。参见 [连接摄像头](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/network-camera/#connect-the-camera)。 |
| **摄像头拒绝了登录** | 用户名和密码。 |
| **摄像头有响应，但此地址没有视频** | IP 地址之后的部分。不同型号的摄像头各不相同。 |
| **摄像头已响应，但视频未及时到达** | 请重试。如果持续出现，请将 **连接方式** 设为 TCP。 |
| **摄像头发送的视频格式无法使用** | 在摄像头自身设置中，将其设为 H.264 或 H.265。 |
| **摄像头已停止发送** | 线缆和摄像头电源。 |

## 密码

摄像头密码仅保存在无人机上。它不会发回浏览器，也不会写入日志，因此之后无法在 Web 界面中读取。如需更改，请打开 **编辑** 并输入新密码。若留空，则保留已保存的密码；点击 **删除** 则会删除密码。

## 限制

- 网络摄像头的声音不会被转发。如需声音，请在无人机上添加麦克风：参见 [音频](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/audio/)。
- 摄像头不会自动发现。您需要输入地址或选择摄像头型号。
- 仅支持 RTSP 摄像头。如果摄像头使用其他方式发送，请使用 [自定义管道](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/custom-pipeline/)。

## 相关内容

- [摄像头设置](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/)
- [两台摄像头：RC 切换与双路流](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/multi-camera/)
- [录制与飞行回放](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/recordings/)
- [故障排除：地面站无视频](https://docs.uavmatrix.com/zh-cn/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/network-camera/

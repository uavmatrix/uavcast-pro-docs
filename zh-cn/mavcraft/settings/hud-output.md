# HUD 输出

> 在 MavCraft GCS 中使用 HUD 输出，通过 RTSP 或 RTP/UDP 共享带 HUD 的视频，或将其录制下来。附有 OBS、VLC、ffplay 和 QGroundControl 的复制粘贴示例。

**HUD 输出**会将带 HUD 的视频发送到本机或您网络中的其他程序，也可以将其录制下来。若要推流到 YouTube 或其他互联网服务，请改用[开始直播](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/go-live/)。

打开右侧边缘的**视频**标签页，然后打开 **HUD 输出**分区。

## 开始输出

![HUD 输出分区：发送视频 + HUD，RTSP 服务器已开启，端口 8554，可观看范围为本机，链接 rtsp://127.0.0.1:8554/hud 带有复制按钮，RTP/UDP 已关闭，录制已关闭，并可设置尺寸、帧率、码率和 HUD 样式，还有开始 HUD 输出按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/video-hud-out.webp)

1. 选择要**发送**的内容：**视频 + HUD**、**仅 HUD** 或**仅视频**。

2. 开启一种或多种输出方式：

   - **RTSP 服务器**：其他程序打开一个链接。这是最简单的方式。
   - **RTP/UDP**：MavCraft 将视频发送到一个地址和端口。
   - **录制**：将文件保存到您的“视频”文件夹中。

3. 点击**开始 HUD 输出**。

4. 点击旁边的按钮复制链接，然后将其粘贴到其他程序中。

> **可观看范围**
>
> **本机**会将链接限制为仅本机上的程序可以访问。**其他电脑**还会显示使用本机网络地址的链接。该视频流没有密码，因此任何能够访问本机的人都可以观看。

## 在其他程序中打开

**OBS Studio**

1. 在**来源**中点击 **+**，然后选择**媒体源**。
2. 取消勾选**本地文件**。
3. 将链接粘贴到**输入**中。

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

选择**媒体 › 打开网络串流**并粘贴链接；或者在终端中启动 VLC，并设置较短的缓存时间：

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

在 MavCraft 中开启 **RTP/UDP**，并将**发送到**设置为另一台电脑的地址和端口 5600，例如 `192.168.1.30:5600`。在 QGroundControl 中，打开 **Application Settings › Video**，将 **Source** 设置为 **UDP h.264 Video Stream**，并使用端口 5600。

在另一台电脑上，选择**其他电脑**并启动输出后，将 `127.0.0.1` 替换为 MavCraft 显示的地址。

## RTP/UDP 详细信息

该视频流为基于 RTP 的 H.264，负载类型为 96。VLC 无法仅凭地址打开它。在 MavCraft 发送视频期间，点击**复制 VLC 用的 SDP**，将文本保存为 `hud.sdp`，然后在 VLC 中打开该文件。

接收端的 GStreamer 示例：

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## 其他注意事项

- **仅视频**会直接转发摄像头的视频流，不会重新编码。它需要主画面中有一路 RTSP 或 RTP/UDP 视频流。
- HUD 输出和[开始直播](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/go-live/)可以同时运行。
- 主视频上的 **OUT** 标记表示输出已开启。
- 录像使用的格式和大小限制，请参见[视频 › 本地视频存储](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/video/#storage)。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/settings/hud-output/

# 视频

> 在 MavCraft GCS 中设置无人机视频：查找摄像头，或输入 RTSP、UDP 或 MJPEG 地址，将 HUD 叠加到视频上，选择解码器并录制到磁盘。

右侧边缘的**视频**标签页用于设置视频的来源、显示方式和录制方式。若要将视频转发给观众，请参见[开始直播](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/go-live/)和 [HUD 输出](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/hud-output/)。

## 来源

![来源分区：地址输入框中为 udp://0.0.0.0:5600，带有显示和停止按钮，状态为视频已关闭](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/video-source.webp)

输入或粘贴视频流的地址，然后点击**显示**。**状态**会告诉您当前的情况。

如果您不知道地址，请使用下一节中的**查找视频源**。

```text
udp://0.0.0.0:5600                        通过 RTP 发送 H.264 或 H.265，发往本机的 5600 端口
udp://239.255.0.1:5600                    同上，来自组播组
rtsp://192.168.1.20:8554/main             RTSP 摄像头或服务器
rtsp://user:password@192.168.1.20/stream  需要登录的 RTSP 摄像头
http://192.168.1.20:8080/video            网页中的 MJPEG
```

装有 UAVcast-Pro 的无人机通过[直连链路](https://docs.uavmatrix.com/zh-cn/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g)连接时，无需输入地址，其视频会自动开始播放。

## 视频源

![视频源分区：显示尚未找到视频，带有查找视频源按钮和 USB 采集设备按钮，并已开启自动开始播放视频](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/video-sources.webp)

- **查找视频源**会在网络上搜索视频流并列出。点击某一项即可显示它，或将其添加为另一路视频流。
- **USB 采集设备**列出本机的网络摄像头和 HDMI 采集棒，例如模拟或数字图传接收器。
- **自动开始播放视频**会显示它找到的第一路视频流：UDP 5600 至 5602 端口上的视频流、飞行器上的 RTSP 视频流，或由飞行器摄像头公布的视频流。

## 显示

![显示分区：HUD 叠加设为完整，已开启跟随当前飞行器，同时最多视频流为 6，主画面为地图，宽高比为自动，并可调节视频音量](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/video-display.webp)

- **HUD 叠加**：视频上方的仪表。可选择**完整**、**精简**或**关闭**。
- **跟随当前飞行器**：切换到另一架飞行器时，视频会切换到该飞行器的摄像头。
- **同时最多视频流**：可同时播放的视频卡片数量。在较慢的电脑上请调低此值。
- **主画面**：决定地图还是视频占满窗口。双击较小的那个即可互换。
- **宽高比**：除非画面看起来变形，否则保持为**自动**。
- **视频音量**：点击某个视频上的扬声器按钮，即可开启该视频的声音。

## 解码

![解码分区：视频解码器为自动，低延迟模式已开启](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/video-decoding.webp)

- **视频解码器**：选择**自动**时，可用则使用显卡，否则使用软件解码。只有在画面损坏或卡住时，才需要改选其他选项。
- **低延迟模式**：跳过延迟到达的帧，以获得最短的延迟。如果您只是观看或录制，并且希望画面更流畅、延迟稍高，请关闭此选项。

## 本地视频存储

![本地视频存储分区：录制文件格式为 MP4，自动删除已保存的录像已关闭，最大存储占用为 20 GB](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/video-storage.webp)

- **录制文件格式**：MP4 可在各种播放器中播放，也可以与飞行日志一起回放。如果应用或电脑在录制中途停止，MKV 会保留已录制的内容。H.265 视频流始终保存为 MKV。
- **自动删除已保存的录像**：开启后，当文件夹超过**最大存储占用**时，新录像会删除最旧的录像。

从视频的右键菜单开始录制。

在您开始之前，视频是关闭的。[演示](https://docs.uavmatrix.com/zh-cn/mavcraft/connections/#demo)会显示一个模拟摄像头。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/settings/video/

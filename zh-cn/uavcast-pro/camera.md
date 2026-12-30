# 摄像头设置

> 在 UAVcast-Pro 中设置树莓派摄像头或 USB 网络摄像头，并通过 UDP 将低延迟 H.264 视频流传输到 QGroundControl 或 Mission Planner。包括分辨率、帧率和比特率。

UAVcast-Pro 从树莓派 CSI 摄像头或 USB 网络摄像头采集视频，将其编码为 H.264，并以 RTP over UDP 的形式发送到每个启用了 **启用视频** 的地面控制站。Mission Planner 和 QGroundControl 可直接通过端口 5600 播放。视频流的副本会用于 Web 界面中的实时预览以及无人机上的录制器。打开 **摄像头 → 摄像头设置**。

![摄像头控制面板，CAM 1 设置为树莓派摄像头，包含分辨率、帧率、比特率和流恢复等摄像头设置，以及实时预览面板](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*摄像头 → 摄像头设置，CAM 1 为树莓派摄像头，分辨率 1536×864，帧率 30 FPS，比特率为自动。此处实时预览处于关闭状态。*

## 设置摄像头

1. 连接摄像头，然后前往 **摄像头 → 摄像头设置**。
2. 将 **启用摄像头？** 设置为 **是**。
3. 点击 **CAM 1** 插槽并选择摄像头。CSI 摄像头显示为 *Raspberry Pi Camera - imx708 (CSI)* 或类似名称；USB 摄像头则显示其名称。
4. 在 **摄像头设置** 下，选择摄像头支持的 **分辨率**。不受支持的尺寸会被标记。
5. 首次设置时，将 **选择帧率** 保持为 **自动**，并将 **比特率** 保持为 `0`（自动）。
6. 在 **流设置** 下，勾选 **启用实时预览？** 并选择 **启动**。
7. 在 [地面控制站](https://docs.uavmatrix.com/zh-cn/uavcast-pro/ground-stations/) 中，为每个需要接收视频的地面站启用 **启用视频**。

如果列表中没有出现摄像头，请查看页面底部的 **操作日志**：其中会显示摄像头检测器检查过的每个设备，以及跳过该设备的原因。

## 设置参考

| 设置 | 默认值 | 可选值 | 说明 |
| --- | --- | --- | --- |
| **启用摄像头？** | **是** | **是**、**否** | 选择 **否** 将完全停止视频。 |
| **CAM 1** | 树莓派摄像头 | 检测到的摄像头、**网络摄像头 (RTSP)…**、**输入自定义管道** | 对于 IP 摄像头或云台，请选择 **网络摄像头 (RTSP)…**。请参阅 [网络 (IP) 摄像头](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/network-camera/)。选择 **输入自定义管道** 可编写您自己的 GStreamer 管道。请参阅 [自定义管道](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/custom-pipeline/)。 |
| **分辨率** | `640x480` | 摄像头报告的尺寸 | 如果摄像头无法输出该尺寸，UAVcast-Pro 会回退到支持的最大尺寸，并在日志中记录所使用的尺寸。 |
| **选择帧率** | **自动** | **自动**，或摄像头在此分辨率下支持的帧率 | **自动** 由摄像头自行选择。 |
| **比特率** | `0`（**自动**） | 0–10000 kbps，步长为 100 | 蜂窝链路请设置固定值。 |
| **流恢复速率** | **自动** | **自动**（0）、1、5、10、15、30、60、90、120 帧 | 关键帧间隔。较低的值可加快丢包后的恢复，并修复 VPN 上的灰色拖影，但会占用更多带宽。 |
| **翻转设置** | 禁用 | **垂直翻转**、**水平翻转** | 适用于 CSI 摄像头。 |
| **旋转** | `0°` | 0°、90°、180°、270° | 适用于 USB 及其他非 CSI 摄像头。 |
| **启用实时预览？** | 启用 | 启用、禁用 | 本页和飞行地图中的预览。录制也会使用此视频流副本。 |

设置会在您更改时自动保存。如果正在运行的视频流未应用某项更改，请在 **流设置** 下选择 **重启**。

## 为您的链路选择设置

没有唯一正确的设置：比特率必须适配链路中最慢的部分，并为遥测保留余量。以下是单个摄像头的起始参考值：

| 链路 | 分辨率 | 帧率 | 比特率 | 流恢复速率 |
| --- | --- | --- | --- | --- |
| 本地 Wi-Fi 或有线以太网 | 1920x1080 | 30 | 4000–6000 kbps | 自动 |
| 良好的 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 帧 |
| 较弱的 4G 或远距离链路 | 1280x720 或 854x480 | 15–20 | 800–1200 kbps | 15 帧 |

如果丢包后画面卡顿或出现灰色拖影，请先降低比特率，然后降低 **流恢复速率**，使关键帧更频繁地出现。

### CPU 负载

**系统负载** 指示器显示编码器的工作强度。在树莓派 5 上，每路视频流都使用软件编码（树莓派 5 没有 H.264 硬件编码器），因此高分辨率或两路视频流可能会使 CPU 满载。当它提示 *CPU 接近上限。请降低分辨率或比特率。* 时，请在飞行前进行调整。

## 实时预览

**实时预览** 通过内置媒体服务器（WebRTC，端口 **8889**）在浏览器中播放视频流。根据网络情况，它比地面站接收到的 UDP 视频流延迟约数百毫秒。使用新标签页打开按钮可全屏观看。浏览器默认以静音状态启动预览；如果您使用 [音频](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/audio/)，请在播放器中取消静音。

预览需要浏览器能够直接访问无人机的 8889 端口。它可在局域网和 VPN 中使用，但无法通过 Fleet Manager 的 **Open via Proxy** 访问，因为该功能仅转发 Web 界面。通过互联网访问时，请使用无人机自己的 VPN 地址（Tailscale 或 ZeroTier）查看预览。

## 视频流的发送方式

| 视频流 | 传输方式 | 地面站上的端口 |
| --- | --- | --- |
| 摄像头 1 视频 | H.264，RTP over UDP | **视频端口**（默认 `5600`） |
| 摄像头 2 视频（双路流） | H.264，RTP over UDP | **视频端口（摄像头 2）**，默认为视频端口 + 1（`5601`） |
| 音频（可选） | Opus，RTP over UDP | 视频端口 + 2（`5602`） |
| 预览 | WebRTC | 浏览器到无人机，端口 8889 |

无人机会将视频流推送到地面站。地面站无需请求视频流，无人机上也不会监听传入的视频连接。

## 相关内容

- [网络 (IP) 摄像头](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/network-camera/)
- [双摄像头：RC 切换与双路流](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/multi-camera/)
- [音频](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/audio/)
- [录制与飞行回放](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/recordings/)
- [自定义 GStreamer 管道](https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/custom-pipeline/)
- [故障排除：未检测到摄像头](https://docs.uavmatrix.com/zh-cn/troubleshooting/camera-not-detected/)
- [故障排除：视频卡顿或延迟](https://docs.uavmatrix.com/zh-cn/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/zh-cn/uavcast-pro/camera/

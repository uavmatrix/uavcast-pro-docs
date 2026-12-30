# 开始直播

> 在哪里找到 YouTube 串流密钥，将其粘贴到 MavCraft GCS 的什么位置，以及如何在视频上叠加 HUD 并开始直播。也涵盖 Twitch、Facebook、任意 RTMP 服务器和 SRT。

**开始直播**会将无人机的视频（叠加 HUD）直接从 MavCraft 发送到 YouTube、Twitch、Facebook、您自己的服务器或广播接收端。您无需 OBS 或其他任何程序。

打开右侧边缘的**视频**标签页，然后打开**开始直播**分区。

## 推流到 YouTube

您需要从 YouTube 获取一样东西：您的**串流密钥**。它告诉 YouTube 该视频属于哪个频道。

### 1. 复制串流密钥

*YouTube Studio 示意图：1 右上角的 Create 按钮及其菜单中的 Go live，2 左侧菜单中的 Stream，3 Stream key 字段及旁边的 Copy 按钮。*

*示意图 YouTube Studio 中串流密钥的位置。*

1. 在 MavCraft 的**开始直播**分区中，点击**打开 YouTube Studio**，然后登录您的频道。
2. 点击右上角的**创建**，然后点击**开始直播**。
3. 点击左侧菜单中的**直播**。第一次使用时，点击**创建直播**并填写标题。
4. 在**串流密钥**旁边点击**复制**。

您无需该页面上的串流网址。MavCraft 已经知道 YouTube 的地址，并会以加密方式发送视频。

> **这是您第一次使用此频道吗？**
>
> YouTube 开通实时直播功能可能需要**最多 24 小时**，并且频道必须通过验证。请在需要使用的前一天完成这些设置。参见 YouTube 帮助中的[开始直播](https://support.google.com/youtube/answer/2474026)。

### 2. 粘贴到 MavCraft 并开始直播

![开始直播分区，带有五个编号标记：推送至设为 YouTube、串流密钥栏中填有圆点、发送设为视频 + HUD、码率，以及橙色的开始直播按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/golive-youtube.webp)

1. 将**推送至**设置为 **YouTube**。
2. 将密钥粘贴到**串流密钥**中，然后按 **Enter**。它会保存在本机的钥匙串中，因此只需操作一次。
3. 选择要**发送**的内容。通常选择**视频 + HUD**。
4. 首次尝试时，请保持默认的大小和码率。参见[画质](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/go-live/#quality)。
5. 点击**开始直播**。

### 3. 确认已开始直播

![直播时开始直播分区的底部：带有停止推流按钮，以及一行内容，显示红点、直播中、1280×720、30 fps、4.1 Mbit/s、GPU 编码器、声音已开启](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/golive-live.webp)

按钮下方的那一行会在 YouTube 接受视频后显示**直播中**。这需要几秒钟。

顶栏中会始终显示一个红色的**直播中**标签，并附带已播出的时间，这样您就不会忘记直播仍在进行。点击它即可返回这些设置。

![顶栏中显示播出时间的直播中标签](data:image/webp;base64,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)

YouTube Studio 会在几秒后显示画面。如果您的直播未开启**自动开始**，还需在 YouTube Studio 中点击**开始直播**。

完成后，请在 MavCraft 中点击**停止推流**。

> **先在私享模式下试播**
>
> 测试前，请在 YouTube Studio 中将直播设置为**私享**或**不公开**。观众会看到 HUD 显示的所有内容。

> **请妥善保管串流密钥**
>
> 拥有您密钥的任何人都可以向您的频道推流。MavCraft 从不显示已保存的密钥，也绝不会将其写入设置文件或日志。如果密钥已泄露（例如出现在截图中），请在 YouTube Studio 中点击其旁边的**重置**，然后在 MavCraft 中粘贴新密钥。

## Twitch、Facebook 和其他 RTMP 服务器

![开始直播分区，推送至设为 RTMP，服务器地址以 rtmps://live.example.com/app 开头，串流密钥以圆点显示](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/golive-rtmp.webp)

1. 将**推送至**设置为 **RTMP**。
2. 在下表中找到对应的**服务器**地址并输入。
3. 粘贴**串流密钥**，然后按 **Enter**。
4. 点击**开始直播**。

如果服务商给了您一个末尾带有密钥的长地址，请将整个地址粘贴到**服务器**中。MavCraft 会把密钥移到它自己的输入框中。

| 服务 | 服务器 | 密钥位置 |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | 密钥旁边显示的 **Server URL** | Live Producer › Streaming software |
| Vimeo、Wowza 和其他服务 | 活动设置中的 RTMP 或 RTMPS 地址 | 同一页面 |
| 您自己的 MediaMTX 或 nginx-rtmp 服务器 | `rtmp://192.168.1.10/live` | 任意您喜欢的名称，例如 `drone` |

如果服务提供以 `rtmps://` 开头的地址，请选择它。这样视频在传输过程中会被加密。

## SRT，用于指挥中心或广播方

SRT 会重新发送丢失的视频，因此在网络较差时比 RTMP 更稳定。当接收端要求使用时再选择它。

![开始直播分区，推送至设为 SRT，服务器为 203.0.113.5:9000，流 ID 和密码短语以圆点显示，延迟为 200 毫秒](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/golive-srt.webp)

1. 将**推送至**设置为 **SRT**。
2. 在**服务器**中输入接收端的主机和端口，例如 `203.0.113.5:9000`。
3. 如果您获得了**流 ID**和**密码短语**，请填入。密码短语为 10 至 79 个字符，用于加密视频流。
4. 设置**延迟**。大约设为到接收端往返时间的四倍，网络较差时可以更高。200 毫秒是一个不错的起点。
5. 点击**开始直播**。

您也可以在**服务器**中粘贴完整的 SRT 地址。MavCraft 会从中填入其他字段：

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

如需在自己的网络中使用 [MediaMTX](https://mediamtx.org/) 进行测试，请将服务器设为 `192.168.1.10:8890`，流 ID 设为 `publish:drone`。然后在浏览器中打开 `http://192.168.1.10:8888/drone` 即可观看。

## 画质

| 您的网络连接 | 大小 | 帧率 | 码率 |
| --- | --- | --- | --- |
| 较弱的 4G，上行约 3 Mbit/s | 480p | 25 | 1500 kbit/s |
| 普通 4G 或 5G，上行 6 Mbit/s 或以上 | 720p | 30 | 4000 kbit/s（默认值） |
| 快速网络，上行 12 Mbit/s 或以上 | 1080p | 30 | 8000 kbit/s |

这些是不错的起始值。由于网络连接并不稳定，您的上传速度应约为码率的 1.5 倍。YouTube 也提供了自己的[推荐码率](https://support.google.com/youtube/answer/2853702)列表。

- **发送**：选择**视频 + HUD**时，仪表会绘制在视频上。选择**仅 HUD**时，只发送仪表，不包含摄像头画面。选择**仅视频**时，会原样转发摄像头自身的视频流，几乎不占用 CPU。
- **HUD**：推流中使用**完整**或**精简**仪表。这不会改变您自己屏幕上的显示。
- **声音**：即使您本机的扬声器已关闭，也会发送主视频的声音。您可以在直播过程中切换此选项。

直播期间，其他设置将被锁定。请停止推流后再修改。

## 故障排除

| 提示信息 | 处理方法 |
| --- | --- |
| **等待视频** | 主视频尚未播放。请在[视频 › 视频源](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/video/#source)中开始播放。 |
| **服务器拒绝了视频流。请检查串流密钥** | 重新复制密钥。确认它是此频道的密钥，并且没有被重置。 |
| **服务器持续断开连接** | 密钥错误，或该频道尚未开启直播功能。 |
| **未找到服务器名称**或**无法连接到服务器** | 检查服务器地址和本机的网络连接。某些公司网络会屏蔽 1935 端口（RTMP）。请尝试 `rtmps://` 地址。 |
| **网络连接无法跟上** | 先降低**码率**，再降低**大小**。 |
| **本机无法足够快地绘制视频流** | 降低**大小**或**帧率**，或改用**仅视频**。 |
| **接收端没有响应**（SRT） | 检查地址，并确认接收端正在运行且在该 UDP 端口上监听。 |
| **密码短语错误，或仅一方使用了密码短语**（SRT） | 双方输入相同的密码短语，或双方都留空。 |
| **正在重新连接** | 连接已断开。MavCraft 会自动持续重试。 |

推流[演示](https://docs.uavmatrix.com/zh-cn/mavcraft/connections/#demo)时，HUD 上会标有**演示**字样，以免有人误以为是真实飞行。

如果您想将画面发送给本机网络中的程序，请参见 [HUD 输出](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/hud-output/)。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/settings/go-live/

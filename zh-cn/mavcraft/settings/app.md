# 应用、日志和帮助

> 更改 MavCraft GCS 的主题、语言和单位，控制插件和更新，查找并回放飞行日志，以及将诊断信息发送给技术支持。

这些抽屉位于**左侧栏**。它们针对 MavCraft 本身，而不是某一架飞行器。

## 外观

![外观分区：主题为深色或浅色，界面大小为 80 至 150，语言设置，并已开启开始页面](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/app-appearance.webp)

- **主题**：深色，或在明亮的日光下使用浅色。
- **界面大小**：放大或缩小所有内容。**Ctrl +**、**Ctrl −**和 **Ctrl 0** 的作用相同。
- **语言**：MavCraft 支持 36 种语言。更改后立即生效。
- **开始页面**：在未连接无人机时显示在 Fly 视图中，其中包含您的无人机以及您最近的工作内容。

## 单位

![单位分区：公制、英制和航空三种单位系统，以及距离、高度、速度、爬升率和温度的选项](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/app-units.webp)

选择一个**单位系统**，或为每个单位单独设置。**航空**制式的高度使用英尺，速度使用节，爬升率使用英尺每分钟，距离使用米。

单位设置只改变您看到的显示。飞行器上的参数仍保留其自身的单位。

## 插件

![插件分区：关闭所有插件，设为关，以及打开插件按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/app-plugins.webp)

**关闭所有插件**会立即停止所有插件。当您想确认是否某个插件导致了问题时，请使用它。**打开插件**会显示您可以安装的插件列表。参见[插件](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/)。

### 飞行插件的限制

![飞行插件的限制分区：最高高度 120 m，离返航点最远 500 m，最快速度 15 m/s，最低电量 25 %，最大倾斜角 60°，最长任务 30 分钟](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/app-limits.webp)

凡是驾驶无人机的插件，都不能超出这些限制，AI 代理也不例外。您还可以分别针对每架无人机和每个插件，决定它是否可以飞行。参见[代理控制](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/agent-control/)。

## 更新

- **检查更新**会在应用启动时以及每隔几小时检查一次新版本。在您选择之前，不会下载或安装任何内容。
- **渠道**：**稳定版**适合所有人。**测试版**会更早获得新功能。
- **立即检查**会立即进行检查。

飞行器解锁期间，绝不会安装更新。

## 打开文件

MavCraft 会在您双击遥测日志（`.tlog`）、飞行日志（`.bin`、`.ulg`）和任务文件（`.plan`、`.waypoints`）时将其打开。要将其设为默认应用：

**Windows**

右键点击某个日志，选择**打开方式 › 选择其他应用**。选择 MavCraft GCS，并勾选**始终**。

**macOS**

在访达中选中一个日志，然后按 **⌘I**。在**打开方式**下选择 MavCraft GCS，然后点击**全部更改**。

**Linux**

右键点击某个日志，选择**打开方式**。选择 MavCraft GCS 并将其设为默认。这需要 `.deb` 或 `.rpm` 安装包。

## 日志

**日志**抽屉会记录每次飞行，并可以回放。

### 录制

![录制分区：遥测日志设为始终，文件夹，已开启每次飞行后保存日志，删除旧日志设为从不，保存 CSV 日志已关闭](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/logs-recording.webp)

- **遥测日志**：**始终**会从您连接的那一刻起记录所有内容。**仅在解锁时**只保留飞行器解锁期间的会话。
- **文件夹**：日志的保存位置。点击文件夹图标即可打开该文件夹。
- **每次飞行后保存日志**：每次飞行生成一个文件。
- **删除旧日志**：删除早于所设时间的遥测日志。从飞行器下载的日志会被保留。
- **保存 CSV 日志**：同时写入一个可在电子表格中打开的文件。
- **添加书签**：在日志中标记此刻。飞行中按 **B** 键。

### 操作日志

![操作日志分区，目前为空：命令、模式切换、参数写入和书签会显示在此处](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/logs-operator.webp)

这是您所做操作的列表：命令、模式切换、更改的参数和书签，并附有时间以及飞行器的响应。

### 日志文件

![日志分区，带有“打开日志以回放”按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/logs-files.webp)

您的日志，最新的排在最前。**回放**会在地图和 HUD 上重新播放该次飞行。**导出**可将其保存为 CSV、用于 Google Earth 的 KML 或 GPX。

## 帮助

**帮助**抽屉显示版本号、链接和键盘快捷键，并在出现问题时为您提供帮助。

### 诊断

![诊断分区：下载诊断、复制诊断、打开问题页面、详细日志已关闭，以及带有显示按钮的应用日志](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/help-diagnostics.webp)

如果某项功能无法正常工作：

1. 开启**详细日志**。
2. 再次复现该问题。
3. 点击**下载诊断**，并将文件发送给技术支持，或将其附加到 GitHub 上的一个问题中。

文件中的密钥、令牌和密码已被移除。文件不会自动发送。只有在您希望分享飞行地点时，才勾选**包含最新的飞行日志**。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/settings/app/

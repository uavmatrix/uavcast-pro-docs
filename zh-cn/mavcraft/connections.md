# 连接

> 通过 USB、UDP 或 TCP 连接 MavCraft GCS，或使用 Connect ID 通过 4G 或 5G 连接 UAVcast 无人机。添加飞行器、保存机队并试用演示。

点击顶部栏中的链接标签，即可打开**连接**抽屉。它会显示你当前连接的内容，也是连接、添加飞行器和试用演示的地方。

![连接抽屉，已连接到一个 UDP 链路](https://docs.uavmatrix.com/zh-cn/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## 两种连接方式

**连接**区域有两个标签页：

- **本地**：附近的飞行器，通过 USB、遥测电台、Wi-Fi 或本机的网络端口连接。
- **UAVcast 4G/5G**：互联网上任意位置运行 UAVcast-Pro 的无人机，通过 4G 或 5G 连接，无需端口转发，也无需 VPN。

## 连接本地链路

![本地标签页上的连接面板：查找飞行器按钮，启动时自动连接复选框，以及手动连接选项（串口、UDP 和 TCP），带有监听端口和连接按钮](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. 打开**连接**，并停留在**本地**标签页。

2. 点击**查找飞行器**。MavCraft 会在 UDP 14550、TCP 5760 以及 USB 自动驾驶仪或遥测电台上查找飞行器。如果希望每次打开应用时都自动执行此操作，请开启**启动时自动连接**。

3. 或者在**最近使用**下选择一个链路，或打开**手动连接**并选择类型：

   - **串口**：选择端口和波特率（9600 至 921600）。
   - **UDP**：监听端口（通常为 14550）。
   - **TCP**：主机和端口。模拟器监听 TCP 5760。

## 连接 UAVcast 无人机（4G/5G）

首先，在无人机上：

![UAVcast-Pro 地面控制站页面：Direct link 开关已打开，Connect ID 框带有复制按钮](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. 在 UAVcast-Pro 中打开**地面控制站**。
2. 开启 **Direct link**，并复制无人机的 **Connect ID**。它长 64 个字符，由数字 0 到 9 和字母 a 到 f 组成。

然后，在 MavCraft 中：

![切换链路面板，已选中 UAVcast 4G/5G 标签页：Connect ID 框、名称字段、禁用的添加飞行器按钮，以及链接显示本机的 Connect ID](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. 打开**连接**，选择 **UAVcast 4G/5G** 标签页。
2. 粘贴 Connect ID。如有需要可为无人机命名，然后选择**连接**。
3. MavCraft 会显示**等待批准**和一个批准代码。在 UAVcast-Pro 中，于**地面控制站 › Direct link** 下，在请求提示处输入此代码并允许连接。

![UAVcast-Pro 批准提示：MavCraft 请求连接，带有六个用于 6 位代码的输入框，以及拒绝、仅允许查看和允许按钮](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

允许后，遥测和视频会自动开始。状态标签会显示路径是**直连**还是**中继**。只有在直连路径被阻断时才会使用中继，无论哪种方式，链路都保持加密。

如果需要代码，也可以使用**显示本机的 Connect ID**复制本机自己的 Connect ID。只允许显示你预期代码的请求，因为名称可能被伪造。

> **备注**
>
> 在无人机上开启 Direct link 需要 UAVcast-Pro 中的管理员账户。没有管理员账户的无人机上，该链路保持关闭。

## 添加飞行器

点击**添加飞行器**即可同时飞行多架飞行器。已连接的飞行器保持连接。新飞行器会通过自己的链路自动加入机群：在 UAVcast 标签页中输入 Connect ID，或在本地标签页中输入 UDP 端口、TCP 地址或 USB 端口。

每架飞行器都需要自己的链路。如果两架飞行器共享同一个系统 ID，MavCraft 会提议为其中一架分配新的 ID，这会重启该无人机的自动驾驶仪。无人机必须先上锁。

## 状态卡片

![连接时的状态卡片：已连接标签及断开按钮、保存按钮和添加飞行器，以及一行 UDP 链路及其 ⋯ 菜单](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

顶部的状态卡片会显示已开启的链路数量，以及有多少飞行器状态正常、等待中或丢失。每个链路占一行：

- **筛选飞行器**可按名称或链路查找飞行器。
- 每行上的 **⋯** 菜单包含该链路的操作，例如复制 Connect ID 或关闭链路。
- **双击**名称即可重命名。
- **全部断开**会关闭所有链路。

## 已保存的机队

![已保存的机队部分：名为 Survey team 的机队，包含三个链路，以及保存到文件、删除和打开按钮，还有打开机队文件](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/link-fleets.webp)

**已保存的机队**可将一组链路保存在同一个名称下，以便一起打开多架飞行器。连接你的无人机，然后点击**添加飞行器**旁边的保存按钮。点击**打开**即可重新连接所有飞行器，或将机队保存到文件，并在另一台电脑上打开。

## 你的位置

![你的位置部分：来源为串口/USB GPS，串口，波特率 9600，尚未定位，位置丢失判定为 3 秒](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/link-position.webp)

告诉 MavCraft **你**所在的位置。跟随我模式和天线跟踪器需要此信息。选择**来源**：

- **串口/USB GPS**：连接到本机的 GPS 接收器。
- **TCP NMEA** 或 **UDP**：通过 Wi-Fi 共享 GPS 的手机应用。
- **本机定位**：设置简单，但精度通常只有几十米。

**位置丢失判定**指跟随我模式在等待新位置多长时间后，飞行器才会停止并悬停。

## 演示

![连接抽屉中的演示部分：启动演示模式按钮，以及打开更多模拟器的按钮，并附有简短说明](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**演示**会启动四架模拟无人机，它们会自行飞行任务，并带有视频、警告和模拟空中交通。此处的任何操作都不会接触真实硬件。你可以随时接管：更改模式、解锁或上传任务。连接真实飞行器会结束演示。

- **启动演示模式**启动四机演示。
- 在**更多模拟器**下，可以启动单架 ArduCopter 或 PX4 模拟器、由 2 至 20 架多旋翼组成的机群，或气球或火箭飞行。
- 对于机群，可以选择多旋翼数量、地面布局（直线、网格或圆形），以及它们之间的间距（3 至 50 米）。

演示在运行的任何地方都会标明自己。在同一位置停止演示。

## 高级

**高级**中包含大多数人从不更改的设置。

### 地面站

![地面站设置：MAVLink 系统 ID 255，发送心跳已开启，此设备仅查看已关闭](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink 系统 ID**：本应用发送时使用的 ID，范围 1 至 255。255 是常用的地面站 ID。当两个地面站控制同一架飞行器时，请使用其他 ID。
- **发送心跳**：让飞行器知道地面站在线。[GCS 故障保护](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/safety/#gcs-link)需要此功能。
- **此设备仅查看**：阻止本应用发送任何会改变飞行器状态的内容。在普通 UDP 或 TCP 链路上，这一限制仅由 MavCraft 执行，飞行器本身不会执行。

### MAVLink 转发

![MAVLink 转发设置：启用关闭，主机名为 localhost:14445](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/link-forwarding.webp)

将飞行器发出的所有数据转发给另一个程序，例如 QGroundControl 或你自己的脚本。在**主机名**中输入该程序的地址和端口。

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target（TAK）

![Cursor-on-Target 设置：发送飞行器已关闭，地址 239.2.3.1:6969，呼号 UAV，显示为友方](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/link-cot.webp)

在 ATAK、WinTAK 和 iTAK 的地图上显示你的飞行器。

1. 开启**发送飞行器**。
2. 如果 TAK 设备位于同一网络，请保留地址 `239.2.3.1:6969`。否则，输入一台 TAK 设备的地址，或 TAK 服务器 UDP 输入的地址。
3. 选择**呼号**。飞行器的 ID 会添加到呼号后面，例如 UAV-1。

### 遥测速率

![遥测速率设置：速率为自动，来自飞行器的数据约 3.7 kB/s](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/link-rates.webp)

飞行器发送数据的频率。大多数链路使用**自动**即可。对于速度较慢的电台，请选择**自定义**，并降低速率，直到估算值符合要求。波特率为 57600 的电台大约可承载 5 kB/s。**飞行器**则保持飞行器自身设定的速率。

### 消息签名

![消息签名设置：密码短语输入框，带生成密钥和随机密钥按钮，密钥，将密钥发送到飞行器，从飞行器移除密钥，为我的链路签名和接受未签名的消息](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/link-signing.webp)

开启签名后，只有持有相同密钥的地面站才能向飞行器下达命令。

1. 通过你信任的链路连接，例如 USB。
2. 输入密码短语并点击**生成密钥**，或点击**随机密钥**。
3. 点击**将密钥发送到飞行器**。
4. 开启**为我的链路签名**并重新连接。

在 Mission Planner 中，相同的密码短语会生成相同的密钥。请保存一份副本。如果丢失了密钥，请通过 USB 连接 ArduPilot 飞行器（无需密钥即可连接），并在那里移除密钥。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/connections/

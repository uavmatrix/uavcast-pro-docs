# 连接地面控制站

> 配对后，Fleet Manager 无需 VPN、无需任何设置即可显示您的无人机。您可以通过无人机的直连链路在 MavCraft 中飞行，或通过无人机自己的 VPN 在 QGroundControl 或 Mission Planner 中飞行。

无人机一旦[完成配对](https://docs.uavmatrix.com/zh-cn/fleet-manager/pair-uav/)，Fleet Manager 就已经能在实时地图上显示它、传输其遥测数据，并允许您对其进行控制，无需 VPN，也无需任何设置。该连接通过无人机自身的加密链路运行，因此对大多数团队而言，**这里无需再做任何操作**：Fleet Manager 本身就是您在浏览器中的地面站。

只有当您还想从自己电脑上的独立地面控制软件中飞行该无人机时，才需要阅读本页的其余部分。

> **Fleet Manager 的 VPN 已停用**
>
> Fleet Manager 不再为您的组织运行私有 VPN。无人机通过自身的加密连接与 Fleet Manager 通信，地面站则通过无人机的直连链路或无人机自身的 VPN 连接（如下所述）。在 UAVcast-Pro 中设置的无人机自有 Tailscale 或 ZeroTier 网络仍然有效。

## 通过 MavCraft 飞行

[MavCraft](https://docs.uavmatrix.com/zh-cn/mavcraft/) 是 UAVmatrix 为 Windows、macOS 和 Linux 提供的地面控制应用。它通过无人机的**直连链路**直接连接到无人机，无需 VPN、无需端口转发，也无需在路由器上开放任何端口。

1. **复制无人机的 Connect ID。** 在 Fleet Manager 中，打开侧边栏中的 **Connect GCS**。您的每架无人机都会显示一个 **Connect ID**，即标识其直连链路的代码。复制您要飞行的无人机的 Connect ID。
2. **在 MavCraft 中添加连接。** 在 MavCraft 中添加一个连接，并粘贴 Connect ID。（在 Fleet Manager 中打开无人机的 **Open in MavCraft** 卡片，会自动为您填入 Connect ID。）
3. **在无人机上批准地面站。** 打开 UAVcast-Pro，进入 **Ground Control Stations**，在 **Direct link** 下为等待中的地面站选择 **Allow**。确认 MavCraft 显示的 6 位数字代码。

MavCraft 现在即可通过直连链路接收无人机的视频和遥测数据。每台地面站都需按无人机单独批准，因此任何人都无法访问其他操作员的无人机。

## 通过 QGroundControl 或 Mission Planner 飞行

QGroundControl 和 Mission Planner 通过专用网络而非直连链路访问无人机。Fleet Manager 已不再提供该网络，因此请使用无人机**自己的 VPN**：

1. **在 UAVcast-Pro 中开启 VPN。** 在无人机上打开 UAVcast-Pro，在 VPN 设置中启用 **Tailscale** 或 **ZeroTier**。参见[使用 VPN 通过 4G 连接您的无人机](https://docs.uavmatrix.com/zh-cn/uavcast-pro/connectivity/vpn/)。

2. **让地面站处于同一网络。** 将运行 QGroundControl 或 Mission Planner 的笔记本电脑加入同一个 Tailscale tailnet 或 ZeroTier 网络，使其与无人机共享一个私有地址。

3. **将数据流发送给它。** 在 UAVcast-Pro 中打开 **Ground Control Stations**，添加笔记本电脑的 VPN 地址作为目的地，并设置其遥测和视频端口。参见[向地面站发送遥测和视频](https://docs.uavmatrix.com/zh-cn/uavcast-pro/ground-stations/)。

4. **连接地面控制软件。**

   - **QGroundControl：** 14550 UDP 上的遥测会自动连接。对于视频，打开 **Application Settings → Video**，将 **Source** 设置为 **UDP h.264 Video Stream**，并将 UDP 端口设置为您在 UAVcast-Pro 中设定的端口。
   - **Mission Planner：** 在连接下拉列表中选择 **UDP**，选择 **Connect**，然后输入遥测端口。

如需在一台笔记本电脑上接收多架无人机的数据，以及了解端口布局，请参见[向多个地面站传输数据流](https://docs.uavmatrix.com/zh-cn/guides/multiple-ground-stations/)。

Source: https://docs.uavmatrix.com/zh-cn/fleet-manager/connect-gcs/

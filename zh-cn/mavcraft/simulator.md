# 模拟器

> 在你自己的电脑上，通过 MavCraft GCS 启动真正的 ArduPilot 或 PX4 自动驾驶仪，模拟多旋翼、固定翼、垂直起降机、地面车或潜航器，并在实际飞行前测试任务。

**模拟器**抽屉会在你的电脑上运行真正的 ArduPilot 或 PX4 代码，并驱动一架模拟飞行器。你可以用它来学习，也可以在实际飞行前测试任务或安全设置。

在没有连接任何飞行器时，点击顶部栏中的**模拟器**，或在飞行地图上右键点击并选择**在此模拟**。

## 启动模拟飞行器

![模拟器抽屉：返航点、ArduPilot 或 PX4、飞行器类型、机型、固件、航向、模拟速度、飞行器数量，以及启动并连接按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/sim-drawer.webp)

1. **返航点**：将地图上的橙色图钉拖到飞行器应该起始的位置。
2. 选择 **ArduPilot** 或 **PX4**、飞行器类型以及**机型**。
3. 选择**固件**版本。通常使用**稳定版**。
4. 点击**启动并连接**。

首次使用时需要下载模拟器，大小约为几 MB。之后即使离线也能使用。此时飞行器的表现与真实飞行器相同：你可以解锁、切换模式、上传任务。

- **模拟速度**可加快时间流逝，例如用来测试较长的任务。
- **飞行器数量**可启动一组飞行器。每架飞行器都有自己的 ID，彼此间隔 5 米。
- **清除参数**会从默认设置开始，而不是使用上次的设置。
- **运行中**列出所有飞行器，并提供**重启**和**停止**按钮。

要测试规划，请打开[规划](https://docs.uavmatrix.com/zh-cn/mavcraft/plan/)并选择**在模拟器中飞行**。规划会自动上传。

> **Windows 与 PX4**
>
> 在 Windows 上，PX4 运行在 WSL 中。如果尚未安装 WSL，请以管理员身份在 PowerShell 中运行一次以下命令，然后重启 Windows：
>
> ```powershell
> wsl --install
> ```

## 高级

![高级部分：附加命令行参数的输入框（示例为 --rate 400），以及使用我自己的 SITL 构建](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/sim-advanced.webp)

- **附加命令行参数**：传递给模拟器的选项。对于 PX4，请以 `NAME=VALUE` 的形式输入参数。
- **使用我自己的 SITL 构建**：运行你自己构建的程序。在 macOS 上需要使用此选项，或者当你修改过固件时也需要使用。

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# 然后选择 build/sitl/bin/arducopter
```

如果想无需任何设置就快速体验，请使用[演示](https://docs.uavmatrix.com/zh-cn/mavcraft/connections/#demo)。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/simulator/

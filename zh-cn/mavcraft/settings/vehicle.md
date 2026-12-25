# 飞行器、输出和起飞前检查

> 在 MavCraft GCS 中解锁、起飞、切换飞行模式并检查飞行器状态。移动舵机和继电器，运行遥控器辅助功能，并设置起飞前检查清单。

右侧边缘的这三个标签页都与您当前操作的飞行器有关。

## 操作

![飞行器抽屉的操作分区：滑动解锁、解锁并起飞 10 m、解锁并开始任务、返航、降落、起飞高度 10 m，以及带有设置按钮的地速](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/vehicle-actions.webp)

- **滑动解锁**：将滑块一直拖到另一端。再次滑动即可上锁。
- **解锁并起飞**：解锁并爬升到您在按钮下方设置的**起飞高度**。
- **解锁并开始任务**：执行飞行器上的任务。
- **返航**会飞回起飞点。**降落**会在飞行器当前位置降落。
- **地速**：在飞行中更改速度。

> **危险**
>
> 飞行器解锁后，电机随时可能启动。请让人员远离螺旋桨，在台架上测试时请卸下螺旋桨。

## 飞行模式

![飞行模式分区：每种模式一个按钮，例如 Stabilize、Guided、Loiter 和 RTL](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/vehicle-modes.webp)

点击某个模式即可切换到该模式。列表会显示此飞行器支持的模式。飞行器解锁期间，如果要切换到需要驾驶员操纵摇杆的模式，MavCraft 会先询问您。

## 健康

![健康分区：遥控器正常，EKF 方差 0.10，振动、CPU 负载和链路质量，良好的数值以绿色显示](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/vehicle-health.webp)

- **EKF 方差**：自动驾驶仪对其位置的确定程度。绿色表示良好。ArduPilot 在 0.8 时会发出警告。
- **振动**：三个轴上的振动，单位为 m/s²。请保持在 30 以下。
- 飞控的 **CPU 负载**。
- **链路**：每秒消息数，以及丢失的消息数。

## 设置与校准

![设置与校准分区：每个设置页面一个按钮，以及重启飞行器按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/vehicle-setup.webp)

每个按钮都会在**设置**中打开一个页面，例如机架、罗盘、遥控器和电机测试。**重启飞行器**会重新启动飞控。它仅在飞行器已上锁时可用。

## 输出

**输出**标签页用于手动移动舵机和切换继电器，例如控制夹爪、灯光或相机快门。

> **注意**
>
> 驱动电机或控制面的输出可能会使飞行器移动。在您点击**+4 个电机输出**之前，MavCraft 会将其隐藏；在向这些输出发送任何内容之前，或飞行器解锁期间，MavCraft 都会先询问您。测试前请卸下螺旋桨。

### 舵机输出

![舵机输出分区：每个输出一行，带有低、中、高和切换按钮。输出 9 命名为夹爪，输出 10 命名为灯光](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/outputs-servos.webp)

- **低**、**中**和**高**会发送对应的 PWM 值。**切换**会转到低或高中距离当前值较远的一端。
- 点击铅笔图标可**为输出命名**，并设置其低值和高值。默认值为 1100 和 1900 µs，并会为该飞行器保存。
- ArduPilot 只允许您移动未分配、遥控器直通、夹爪或喷洒器类型的输出。其他输出会标记为**使用中**。

### 继电器

![继电器分区：一个名为聚光灯的继电器，带有关、开和切换按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/outputs-relays.webp)

飞行器上每个已设置的继电器各占一行。点击铅笔图标可为它们命名。

列表中没有继电器？请在**参数**中设置继电器的功能和引脚，例如：

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### 辅助功能

![辅助功能分区：相机触发、夹爪、围栏启用和 Relay2 开/关的行，每行带有低、中和高按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/outputs-aux.webp)

无需遥控器上的开关，即可运行 ArduPilot 的某个遥控器辅助功能。从列表中选择一个功能，然后像拨动开关一样点击**低**、**中**或**高**。点击 **+** 可添加一行。这些行会为该飞行器保存。

### PX4 输出

![PX4 飞行器上的 Offboard 执行器分区：执行器 1 位于 MAIN 5，执行器 2 位于 MAIN 6，带有低、中和高按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/px4-actuators.webp)

在 PX4 上，您可以移动功能设为 **Offboard Actuator Set 1** 至 **6** 的输出。请先在**设置 › Actuators** 中设置该功能。**实时输出**会显示当前每个输出上的数值。

## 起飞前检查

**起飞前检查**标签页会显示您的检查清单，其中多旋翼、固定翼、VTOL 和地面车各有单独的列表。MavCraft 会为已连接的飞行器选择合适的列表。顶部的计数器显示已通过的项目数量。

### 自动驾驶仪检查

![自动驾驶仪检查分区：无法解锁，其中未校准的罗盘以红色显示，并带有修复链接](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/preflight-autopilot.webp)

这是自动驾驶仪自身对解锁状态的说明。如果无法解锁，每个原因都会列在此处，点击**修复**即可打开可解决该问题的页面。

### 自动检查

![自动分区：GPS 定位、卫星、电池、EKF 和其他检查，分别以绿色、黄色或红色圆点显示，并附带当前值和限制值](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/preflight-automatic.webp)

MavCraft 从飞行器读取这些数据。绿色表示已通过，红色表示未通过，黄色表示尚无信息。右侧的灰色数字是限制值。点击抽屉顶部的铅笔图标，可更改限制值，或添加和删除检查项。

### 手动检查

![手动分区：一组复选框，例如螺旋桨已固定且完好，电池已固定](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/preflight-manual.webp)

这些是只有您自己能确认的事项。绕飞行器检查时逐项勾选。每次飞行后，勾选都会被清除。使用铅笔图标可以添加您自己的检查项。

### 选项

![选项分区：已开启解锁时警告](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/preflight-options.webp)

如果您在仍有未完成项目时滑动解锁，**解锁时警告**会先行询问。它绝不会阻止解锁。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/settings/vehicle/

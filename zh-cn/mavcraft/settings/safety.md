# 安全

> 在 MavCraft GCS 中设置您的 ArduPilot 或 PX4 飞行器在电池电量低、遥控器信号丢失或地面站失去连接时的动作，以及返航高度、降落速度和电子围栏。

右侧边缘的**安全**标签页用于设置出现问题时飞行器自动执行的动作。这些设置是飞行器上的参数，因此即使 MavCraft 已关闭，它们仍会生效。

您每次更改设置时，数值都会发送到飞行器。您只会看到飞行器支持的分区和设置。此处的图片展示的是 ArduPilot 多旋翼。**显示全部参数**会在**参数**页面中打开完整列表。

> **信任之前请先测试**
>
> 更改设置后，请先卸下螺旋桨，在地面上检查，或先在[模拟器](https://docs.uavmatrix.com/zh-cn/mavcraft/simulator/)中飞行测试。

## 电池

![电池分区：低电压为 14 V，动作为返航；严重电压为 13.2 V，动作为降落；低容量已关闭，容量为 5200 mAh](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/safety-battery.webp)

共有两个级别。**低**级别应保留足够的电量，使飞行器能飞回起飞点。**严重**级别是最后的降落机会。

- **低电压**和**低电量动作**：通常设为**返航**。
- **严重电压**和**严重动作**：通常设为**降落**。
- **低容量**：当剩余容量低于此数值（单位 mAh）时，也视为低电量。设为 0 即可关闭。
- **容量**：电池的容量，单位为 mAh。

LiPo 电池常见的起始设置为：低电量时每单体 3.5 V，严重电量时每单体 3.3 V。对于 4 串电池，即 14.0 V 和 13.2 V。请查阅您电池的数据手册。

在 PX4 上，各级别以百分比设置：**低**、**严重**和**紧急阈值**。

## 遥控器

![遥控器分区：遥控动作为返航，遥控 PWM 为 975 µs](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/safety-radio.webp)

遥控器信号丢失时飞行器的动作。

- **遥控动作**：通常设为**返航**。
- **遥控 PWM**：油门低于此数值时，视为信号丢失。请将其设为比您的最低油门至少低 10 µs，并高于接收机在失去遥控器连接时发送的数值。

在 PX4 上，**遥控丢失超时**是信号中断需要持续的时长。

## GCS 链路

![GCS 链路分区：GCS 动作为返航，GCS 超时为 5 秒](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/safety-gcs.webp)

飞行器无法再接收到 MavCraft 的信号时的动作。

- **GCS 动作**：要执行的动作。如果您不使用遥控器飞行（例如通过 4G），请开启此项。
- **GCS 超时**：等待的秒数。移动网络可能出现短暂中断，因此设为 5 秒或更长可避免误报。

> **备注**
>
> 开启此项后，飞行中关闭 MavCraft 或断开其链路也会触发该动作。

## EKF

![EKF 分区：EKF 动作为降落，EKF 阈值为 0.8](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/safety-ekf.webp)

EKF 用于计算飞行器的位置。当它无法确定位置时（例如 GPS 信号不佳或罗盘受到干扰），此动作就会启动。除非您清楚更改的原因，否则请将阈值保持为 0.8。

## 返航

![返航分区：返航高度为 30 m，返航速度为 0，在起飞点盘旋 5 秒，降落速度为 0.5 m/s](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/safety-return.webp)

- **返航高度**：飞行器在飞回起飞点之前会爬升到此高度。请将其设得高于您周围的每一棵树、每一根桅杆和每一栋建筑。
- **返航速度**：设为 0 时，使用飞行器的正常速度。
- **在起飞点盘旋**：飞行器在起飞点上方等待多久后再降落。
- **降落速度**：降落最后阶段的速度。

## 电子围栏

![电子围栏分区：围栏已开启，最大高度 100 m，半径 300 m，围栏动作为返航或降落](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/safety-fence.webp)

飞行器会在此限制处折返。

- **围栏**：开启或关闭。
- **最大高度**和**半径**：以起飞点为基准进行测量。
- **围栏动作**：到达限制时发生的动作。

如需在地图上绘制禁入区和禁出区，请使用[规划](https://docs.uavmatrix.com/zh-cn/mavcraft/plan/)中的**围栏**标签页。

## Offboard（PX4）

![PX4 飞行器上的 Offboard 分区：Offboard 丢失动作为位置模式](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/px4-offboard.webp)

当以 Offboard 模式飞行的伴随计算机失去响应时，PX4 飞行器的动作。

## 其他自动驾驶仪

有些飞控会将自己标识为 ArduPilot 或 PX4，但使用它们自己的参数名称。此时 MavCraft 会列出看起来与安全相关的参数。更改之前，请先阅读该飞控的手册。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/settings/safety/

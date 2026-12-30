# 地图叠加层

> 在 MavCraft GCS 地图上显示空域、机场、降雨雷达、风和空中交通，获取免费的 openAIP 密钥，并选择标签、方向线和规划默认值。

**地图**标签页中的这些分区用于选择叠加在地图上方显示的内容。关于地图本身，请参见[地图](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/map/)。

## 空域与机场

![空域与机场分区：已开启空域，类型包括禁区、限制区、危险区、管制区和其他，隐藏高于 1500 m 的空域，填充，任务检查，以及 openAIP 密钥输入框](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-airspace.webp)

空域需要从 openAIP 获取一个免费的密钥：

1. 在 [openaip.net](https://www.openaip.net/) 注册账户并登录。
2. 打开您的个人资料，然后进入 **API clients**。
3. 创建一个客户端，并复制其 **API key**。
4. 将其粘贴到 **openAIP 密钥**中，然后点击**保存**。

然后选择要显示的类型，并使用**隐藏高于**隐藏起始高度远高于您的空域。**任务检查**会在 Plan 中提示：当航线穿越空域或靠近机场时发出警告。

- **随地图移动获取**会加载当前视野内各国家的空域，并保留这些数据以便离线飞行。
- **OpenAir 文件**可导入来自航空管理部门或俱乐部的文件。无需密钥。
- **机场**、**直升机场**和**机场周围的环形区**无需密钥。点击一次**更新**即可下载机场列表。

> **注意**
>
> 本功能仅用于规划。飞行前请务必查看官方地图和 NOTAM。

## 天气

![天气分区第一部分：降雨雷达及其来源、不透明度和动画，以及风的高度、样式、密度、地图上的天气栏和预报](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-weather-radar.webp)

- **显示降雨雷达**：最近两小时的降雨，并以动画展示。**雷达源**也可以选择美国的 NEXRAD，或您自己的地址。
- **显示风**：以移动的线条或箭头显示风。**高度：自动**会跟随您的飞行器。
- **地图上的天气栏**：直接在地图上显示用于调整时间和高度的滑块。
- **预报**：提供未来 12 小时的风况。

![天气分区第二部分：起飞场地的简报站点、打开简报、添加天气仪表，以及风、阵风、雨、雷暴、温度和 Kp 指数的我的限制](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-weather-limits.webp)

**打开简报**会按小时显示您起飞场地的天气，并通过与**我的限制**比较，显示**可飞**、**注意**或**不可飞**。请参考您无人机的手册设置这些限制。

风图对非商业用途免费。商业用户可在该分区底部添加自己的 [Open-Meteo](https://open-meteo.com/en/pricing) 密钥。

## 插件图层

插件可以添加自己的地图图层，例如 NOTAM 或船舶交通。安装插件后，它们会在此列出，每项都带有一个开关。参见[插件](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/)。

## 遥测条

![遥测条分区：在 Fly 视图上显示已开启，文字大小为普通，并为每个数值提供一个复选框](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-tele-strip.webp)

Fly 视图上的一张小卡片，显示最重要的数值。选择文字大小，并勾选您想要显示的数值。

## 方向线

![方向线分区：航向、导航、航点、航迹和转弯线的开关及其颜色，线长，风向箭头，悬停详情，飞行器图标及图标大小](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-lines.webp)

彩色线条显示飞行器指向哪里，以及它要飞往哪里。**显示图例**会在地图上显示这些线条的名称。

本分区还包括**风向箭头**、来自**接近传感器**的障碍物、将鼠标悬停在飞行器上时看到的详情，以及飞行器图标的大小和外观。

| 线条 | 颜色 | 显示内容 |
| --- | --- | --- |
| 航向 | 红色 | 机头指向的方向 |
| 导航 | 绿色 | 自动驾驶仪想要的航向 |
| 航点 | 橙色 | 指向当前航点的方向 |
| 航迹 | 黑色 | 飞行器实际运动的方向 |
| 转弯 | 青色 | 飞行器当前正在飞行的弧线 |

## 飞行器标签

![飞行器标签分区：显示设为机群，并已选择名称、模式、高度和电池百分比](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-vehicle-label.webp)

每架飞行器上方都有一个标签。**机群**会在有多架飞行器时显示标签。点击您想在标签中显示的数值即可选择。您自己的 Lua 脚本中的数值也会显示在此处：

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B 交通

![ADS-B 交通分区：已开启显示交通，显示演示空中交通，呼号和高度，交通数据源为仅飞行器](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-adsb.webp)

显示您附近的载人航空器。**交通数据源**是这些数据的来源：

- **仅飞行器**：无人机上的 ADS-B 接收机。
- **本地接收机(SBS)**：您网络中的 dump1090、readsb 或 PiAware。输入其地址和端口，通常为 `30003`。
- **互联网**：免费，但会延迟几秒，并且可能出现数据空缺。切勿依靠它来避免碰撞。

**显示演示空中交通**会显示虚构的航空器，方便您了解其外观。

### 滑翔机与接近警告

![滑翔机（OGN）分区：显示滑翔机和滑翔伞已关闭，接近警告距离：警告距离为 1000 m 且垂直 150 m，提示距离为 3000 m 且垂直 300 m](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-ogn.webp)

- **显示滑翔机和滑翔伞**：通过互联网添加来自 Open Glider Network 的 FLARM、FANET 和 OGN 追踪器。
- **警告距离**和**提示距离**：在您收到警告之前，航空器需要与您靠得多近（水平距离和高度差）。如果其航迹会在 30 秒内使其靠近到这一距离，您也会收到警告。

## 规划

![规划分区：默认高度 30 m，起飞高度 10 m，高度基准为相对，校验高度已关闭，航点类型为直线，悬停，接受半径和巡航速度](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-planning.webp)

这些是在 [规划](https://docs.uavmatrix.com/zh-cn/mavcraft/plan/) 中新建航点时的初始值。已有的航点不会改变。

- **高度基准**：高度的测量基准：返航点、海平面或下方的地面。
- **校验高度**：使新航点在地面上方保持相同的高度，即使在山区也是如此。
- **航点类型**：**直线**从一个点飞到另一个点。**样条**会飞出平滑的曲线（适用于 ArduCopter 和 Rover）。
- **接受半径**：设为 0 时使用飞行器自身的设置。
- **巡航速度（用于计算时间）**：仅用于计算飞行时间。

## 光标信息

![光标信息分区：光标信息框已开启，位置为光标，坐标格式为十进制](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-cursor-info.webp)

在 Plan 地图上显示的一个小框，包含鼠标下方的位置和地面高度，以及与上一个航点和返航点的距离。它可以跟随鼠标，也可以固定在某个角落。**坐标格式**可选择十进制、度分秒或 MGRS。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/settings/map-overlays/

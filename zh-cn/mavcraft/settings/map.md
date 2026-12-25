# 地图

> 在 MavCraft GCS 中选择地图提供商，开启 3D 地形和合成视景，下载地图以便离线飞行，并添加 Mapbox、Esri、MapTiler 或 Google 密钥。

右侧边缘的**地图**标签页用于设置您看到的地图。关于叠加在地图上的内容，请参见[地图叠加层](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/map-overlays/)。所有设置都适用于每一种地图：Fly、Plan、3D 以及在独立窗口中打开的地图。

## 地图提供商

![地图分区：提供商为 OpenStreetMap，类型为街道，深色地图已关闭，高程为 Terrain Tiles，并已开启为飞行器提供地形](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-base.webp)

- **提供商**：OpenStreetMap 可立即使用。其他一些提供商需要密钥。参见 [API 密钥](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/map/#api-keys)。
- **类型**：街道、卫星、混合或地形，取决于提供商。
- **深色地图**：夜间观看更舒适。
- **高程**：地面高度的来源。它们用于光标下方的高度、Plan 中的地形剖面以及 3D 视图。
- **为飞行器提供地形**：当飞行器请求时，将地面高度发送给它，因此无需在其 SD 卡上放置地形文件，也能实现地形跟随。

| 提供商 | 覆盖范围 | 需要密钥 | 可下载用于离线使用 |
| --- | --- | --- | --- |
| OpenStreetMap、OpenTopoMap | 全球 | 否 | 否 |
| Kartverket | 挪威 | 否 | 是 |
| USGS National Map | 美国 | 否 | 是 |
| Esri、Mapbox、MapTiler | 全球 | 是 | 否，但您浏览过的瓦片会保留在缓存中 |
| VWorld | 韩国 | 是 | 否 |
| 自定义瓦片服务器 | 由您选择 | 取决于服务器 | 如果您的服务器允许 |

## 3D 视图

![3D 视图分区：来自 AWS Terrain Tiles 的地形、夸张系数、建筑为无、OSM buildings 或 Google Photorealistic 3D，以及用于 Cesium ion 令牌和 Google Maps Platform 密钥的输入框](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-3d.webp)

使用顶栏中的按钮在 2D 和 3D 之间切换。3D 视图是免费的。您的地图会铺在地面上。

- **地形**：AWS Terrain Tiles 无需密钥，并且对于您已下载的区域可离线使用。
- **夸张系数**：将山丘绘制得更高，使地面更易于辨认。数值保持真实。
- **建筑与三维表面**：简单建筑需要一个免费的 Cesium ion 令牌。Google Photorealistic 3D 需要您自己的 Google Maps Platform 密钥，Google 会就其使用向您收费。
- **我的每月 Google 会话预算**：当您已使用 80% 时，MavCraft 会发出提醒。

密钥保存在本机的钥匙串中。

要获取 Cesium ion 令牌，请在 [ion.cesium.com](https://ion.cesium.com/) 注册账户，打开 **Access Tokens** 并复制默认令牌。

## 合成视景

![合成视景分区：已开启 HUD 后方的地形，显示地形视图，视场角与 HUD 匹配，相机俯仰为固定，并已开启任务路径和其他飞行器](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-synth.webp)

显示从飞行器视角看到的前方地形。

- **HUD 后方的地形**：当 HUD 下方没有视频时使用。
- **显示地形视图**：以相机的方式打开地形画面。
- **视场角**和**相机俯仰**：请按照您真实相机的参数进行设置，使两个画面保持一致。
- **任务路径**和**其他飞行器与空中交通**：在地形画面中绘制它们。

合成视景是一种辅助手段，而不是传感器。它不会显示树木、起重机或电线。

## 离线地图

![离线地图分区：浏览缓存，为未缓存区域加阴影（离线），以及添加区域、导入和导出按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-offline.webp)

在家中下载一片区域，然后无需网络即可飞行。

1. 选择允许下载的提供商，例如 Kartverket、USGS 或您自己的瓦片服务器。
2. 点击**添加区域**，然后在地图上绘制该区域。
3. 设置**缩放级别**。数字越大，细节越多，下载的内容也越大。点击**下载**。

**为未缓存区域加阴影**会在地图上没有网络时会显示为空白的部分绘制图案。**导入**用于打开 MBTiles 文件或来自另一台电脑的瓦片包。**导出**可保存一个这样的文件。

## API 密钥

![API 密钥分区：Mapbox、Esri、MapTiler 和 VWorld 的空白输入框](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-tokens.webp)

粘贴您要使用的提供商的密钥，然后在**提供商**下选择它。密钥会保存在本机上。

- **Mapbox**：[account.mapbox.com](https://account.mapbox.com/) › **Tokens**。请使用以 `pk.` 开头的公共令牌。
- **Esri**：来自 [ArcGIS Location Platform](https://location.arcgis.com/) 的 API 密钥。
- **MapTiler**：[cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**。
- **VWorld**：[vworld.kr](https://www.vworld.kr/)。

## Mapbox 样式

![Mapbox 样式分区，带有账户和样式两个输入框](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-mapbox.webp)

使用您在 Mapbox Studio 中制作的地图。在 Studio 中，打开样式的 **Share** 菜单，并查看样式网址。其中包含这两个值：

```text
mapbox://styles/<account>/<style>
```

然后将 Mapbox 选为提供商，并将**类型**选为**自定义**。

## 自定义瓦片服务器

![自定义瓦片服务器分区：一个网址输入框、一个署名输入框，以及使用自定义瓦片按钮](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-custom.webp)

输入您自己瓦片服务器的地址，然后点击**使用自定义瓦片**。

- `{z}`、`{x}` 和 `{y}` 分别表示缩放级别、列和行。
- `{-y}` 适用于从底部开始计算行数的服务器（TMS）。
- `{s}` 适用于具有子域名 a、b 和 c 的服务器。

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## 瓦片缓存

![瓦片缓存分区：最大磁盘缓存为 1024 MB，最大内存缓存为 128 MB](https://docs.uavmatrix.com/zh-cn/img/mavcraft/settings/map-cache.webp)

浏览时地图瓦片可占用的空间大小。您已下载的离线区域不计入此限制，也绝不会因此限制而被删除。

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/settings/map/

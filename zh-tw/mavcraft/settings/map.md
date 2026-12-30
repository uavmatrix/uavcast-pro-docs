# 地圖

> 在 MavCraft GCS 中選擇地圖圖資來源、開啟 3D 地形與合成視覺、下載離線飛行用的地圖，並新增 Mapbox、Esri、MapTiler 或 Google 金鑰。

右側邊緣的**地圖**分頁用來設定您看到的地圖。若要了解地圖上方繪製的內容，請參閱[地圖疊加層](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/map-overlays/)。所有設定都會套用到每一張地圖：飛行、規劃、3D，以及在獨立視窗中開啟的地圖。

## 地圖提供者

![地圖區段：圖資來源為 OpenStreetMap、類型為街道、深色地圖關閉、高程為 Terrain Tiles，以及為載具提供地形已開啟](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/map-base.webp)

- **圖資來源：** OpenStreetMap 可以立即使用。部分其他來源需要金鑰。請參閱 [API 金鑰](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/map/#api-keys)。
- **類型：** 依圖資來源而定，可能是街道、衛星、混合或地形。
- **深色地圖：** 夜間較不刺眼。
- **高程：** 地面高度的來源。這些數值會用於游標下方的高度、規劃中的地形剖面，以及 3D 檢視。
- **為載具提供地形：** 載具要求時，會將地面高度傳送給載具，因此無需在其 SD 卡上放置地形檔案，也能使用地形跟隨功能。

| 圖資來源 | 涵蓋範圍 | 需要金鑰 | 可離線下載 |
| --- | --- | --- | --- |
| OpenStreetMap、OpenTopoMap | 全球 | 否 | 否 |
| Kartverket | 挪威 | 否 | 是 |
| USGS National Map | 美國 | 否 | 是 |
| Esri、Mapbox、MapTiler | 全球 | 是 | 否，但已瀏覽過的圖磚會保留在快取中 |
| VWorld | 南韓 | 是 | 否 |
| 自訂圖磚伺服器 | 您自行決定 | 視伺服器而定 | 若您的伺服器允許 |

## 3D 檢視

![3D 檢視區段：地形來自 AWS Terrain Tiles、誇大比例、建築物可選擇無、OSM 建築或 Google Photorealistic 3D，以及 Cesium ion 權杖與 Google Maps Platform 金鑰欄位](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/map-3d.webp)

使用頂端列的按鈕即可在 2D 與 3D 之間切換。3D 檢視是免費的。您的地圖會鋪在地面上。

- **地形：** AWS Terrain Tiles 不需要金鑰，且對於您已下載的區域可離線使用。
- **誇大比例：** 將山丘畫得更高，讓地面更容易辨識。數值本身保持正確。
- **建築與 3D 表面：** 簡易建築需要免費的 Cesium ion 權杖。Google Photorealistic 3D 需要您自己的 Google Maps Platform 金鑰，而且 Google 會依使用量向您收費。
- **我的每月 Google 工作階段預算：** 使用量達到 80 % 時，MavCraft 會提醒您。

金鑰會保存在這台電腦的鑰匙圈中。

若要取得 Cesium ion 權杖，請在 [ion.cesium.com](https://ion.cesium.com/) 建立帳戶，開啟 **Access Tokens**，並複製預設權杖。

## 合成視覺

![合成視覺區段：HUD 後方顯示地形已開啟、顯示地形視圖、視野角與 HUD 相符、相機傾角固定，任務路徑與其他載具已開啟](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/map-synth.webp)

顯示從載具視角看到的前方地形。

- **HUD 後方顯示地形：** 當 HUD 下方沒有影像時使用。
- **顯示地形視圖：** 以相機的方式開啟地形檢視。
- **視野角**與**相機傾角：** 請依照您實際使用的相機設定，讓兩個畫面一致。
- **任務路徑**與**其他載具與空中交通：** 在地形畫面中繪製它們。

合成視覺只是輔助，不是感測器。它不會顯示樹木、起重機或電線。

## 離線地圖

![離線地圖區段：瀏覽快取、為未快取區域加上陰影為離線，以及新增區域、匯入與匯出按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/map-offline.webp)

在家中先下載一個區域，然後即可在沒有網路的情況下飛行。

1. 選擇允許下載的圖資來源，例如 Kartverket、USGS 或您自己的圖磚伺服器。
2. 點選**新增區域**，並在地圖上繪製該區域。
3. 設定**縮放等級**。數字越大，細節越多，下載量也越大。點選**下載**。

**為未快取區域加上陰影**會在地圖上沒有網路就會空白的部分加上圖樣。**匯入**可開啟 MBTiles 檔案，或來自其他電腦的圖磚包。**匯出**會儲存一個此類檔案。

## API 金鑰

![API 金鑰區段，Mapbox、Esri、MapTiler 與 VWorld 的欄位皆為空白](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/map-tokens.webp)

貼上您要使用之圖資來源的金鑰，然後在**圖資來源**下選取它。金鑰只會保存在這台電腦上。

- **Mapbox：** 前往 [account.mapbox.com](https://account.mapbox.com/) › **Tokens**。請使用以 `pk.` 開頭的公開權杖。
- **Esri：** 從 [ArcGIS Location Platform](https://location.arcgis.com/) 取得的 API 金鑰。
- **MapTiler：** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**。
- **VWorld：** [vworld.kr](https://www.vworld.kr/)。

## Mapbox 樣式

![Mapbox 樣式區段，欄位為帳戶與樣式](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/map-mapbox.webp)

使用您在 Mapbox Studio 中製作的地圖。在 Studio 中，開啟樣式的 **Share** 選單，並查看樣式網址。網址中包含以下兩個數值：

```text
mapbox://styles/<account>/<style>
```

然後將圖資來源選為 Mapbox，並將類型選為**自訂**。

## 自訂圖磚伺服器

![自訂圖磚伺服器區段，有網址欄位、版權標示欄位，以及使用自訂圖磚按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/map-custom.webp)

輸入您自己圖磚伺服器的位址，然後點選**使用自訂圖磚**。

- `{z}`、`{x}` 與 `{y}` 分別代表縮放等級、欄與列。
- `{-y}` 用於從底部開始計算列數的伺服器（TMS）。
- `{s}` 用於具有子網域 a、b 與 c 的伺服器。

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## 圖磚快取

![圖磚快取區段：磁碟快取上限 1024 MB，記憶體快取上限 128 MB](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/map-cache.webp)

瀏覽時地圖圖磚可使用的空間大小。您已下載的離線區域不會計入此上限，也不會因此上限而被移除。

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/settings/map/

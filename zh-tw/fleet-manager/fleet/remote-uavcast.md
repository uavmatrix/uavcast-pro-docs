# 遠端開啟 UAVcast-Pro

> 透過 Fleet Manager 內建的代理從任何地方存取無人機的 UAVcast-Pro 設定，無需 VPN，也無需連接埠轉發。

您可以在不與無人機位於同一網路的情況下，變更其 UAVcast-Pro 設定（攝影機、數據機、地面站等）。在 [UAV page](https://docs.uavmatrix.com/zh-tw/fleet-manager/fleet/uav-details/) 上，**UAVcast Application** 卡片有 **Open via Proxy** 按鈕。它會透過 Fleet Manager 與無人機之間的加密連線連到無人機，適用於任何在線上的無人機，不需要 VPN。適用於設定變更與基本管理。

代理供 Owner 與 Admin 使用。Fleet Manager 會拒絕 Viewer 使用，並顯示 **Access denied. Only administrators can access UAVcast remotely.**

## 透過代理開啟

1. 在 UAV page 上，選擇 **Open via Proxy**。
2. 閱讀 **Remote UAVcast Access via Proxy** 對話框，然後選擇 **Continue**。
3. UAVcast-Pro 會在新分頁中開啟其**應用程式**頁面。請使用該無人機的 UAVcast-Pro 使用者登入：代理不會傳遞您的 Fleet Manager 登入資訊。（尚未建立 UAVcast-Pro 使用者的無人機會直接開啟，不需登入。）

![透過代理遠端存取 UAVcast 的對話框，列出無法使用的功能](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*透過代理遠端存取 UAVcast 的對話框，列出無法使用的 WebSocket 功能：即時遙測、MAVLink 連線狀態與飛行地圖。*

代理只負責一般的頁面請求，不支援即時連線。**WebSocket features unavailable** 表示以下功能無法透過代理使用：

- 即時遙測與即時更新
- MAVLink 連線狀態
- 飛行地圖

每個請求有 30 秒可以完成。在慢速連線上，較大的頁面可能會逾時，並顯示 **Request timed out. UAVcast may be unreachable.**。若無人機離線，您會看到 **Drone is offline. UAVcast interface is not available.**

> **透過代理時請小心網路設定**
>
> 代理會經由無人機自身的網際網路連線運作。若您變更數據機、網路優先順序或 VPN 設定，導致無人機失去網際網路，代理也會一併中斷，屆時您需要本地存取才能修復。

Source: https://docs.uavmatrix.com/zh-tw/fleet-manager/fleet/remote-uavcast/

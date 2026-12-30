# 連接地面站

> 配對後，Fleet Manager 會在地圖上顯示您的無人機，無需 VPN，也無需任何設定。您可以透過 MavCraft（經由無人機的 direct link）飛行，或透過無人機自己的 VPN 以 QGroundControl 或 Mission Planner 飛行。

一旦無人機已[配對](https://docs.uavmatrix.com/zh-tw/fleet-manager/pair-uav/)，Fleet Manager 就會在即時地圖上顯示它、串流其遙測，並讓您遠端控制 — 無需 VPN，也無需任何設定。此連線透過無人機自己的加密連線運作，因此對大多數團隊而言**這裡沒有其他需要做的事**：Fleet Manager 本身就是您在瀏覽器中的地面站。

只有當您也想從自己電腦上的獨立地面控制軟體飛行無人機時，才需要閱讀本頁其餘內容。

> **Fleet Manager VPN 已停止服務**
>
> Fleet Manager 不再為您的組織運行私有 VPN。無人機會透過自己的加密連線連到 Fleet Manager；地面站則可透過無人機的 direct link 或無人機自己的 VPN 連線，如下所述。在 UAVcast-Pro 中設定的無人機自有 Tailscale 或 ZeroTier 網路仍可正常運作。

## 以 MavCraft 飛行

[MavCraft](https://docs.uavmatrix.com/zh-tw/mavcraft/) 是 UAVmatrix 適用於 Windows、macOS 與 Linux 的地面控制應用程式。它會透過無人機的 **direct link** 直接連到無人機，無需 VPN、無需連接埠轉發，也不需要在路由器上開啟任何連接埠。

1. **複製無人機的 Connect ID。** 在 Fleet Manager 的側邊欄中開啟 **Connect GCS**。您的每架無人機都會顯示 **Connect ID**，即標示其 direct link 的代碼。複製您要飛行之無人機的 Connect ID。
2. **在 MavCraft 中新增連線。** 在 MavCraft 中新增連線，並貼上 Connect ID。（在 Fleet Manager 中開啟無人機的 **Open in MavCraft** 卡片，會自動填入 Connect ID。）
3. **在無人機上核准地面站。** 開啟 UAVcast-Pro，前往 **Ground Control Stations**，並在 **Direct link** 下為等待中的地面站選擇 **Allow**。確認 MavCraft 顯示的 6 位數代碼。

MavCraft 現在會透過 direct link 接收無人機的影像與遙測。每個地面站都需逐架無人機核准，因此任何人都無法連到其他操作員的無人機。

## 以 QGroundControl 或 Mission Planner 飛行

QGroundControl 與 Mission Planner 是透過私有網路而非 direct link 連到無人機。Fleet Manager 已不再提供該網路，因此請使用無人機**自己的 VPN**：

1. **在 UAVcast-Pro 中開啟 VPN。** 在無人機上開啟 UAVcast-Pro，並在 VPN 設定中啟用 **Tailscale** 或 **ZeroTier**。請參閱[透過 VPN 經 4G 連線無人機](https://docs.uavmatrix.com/zh-tw/uavcast-pro/connectivity/vpn/)。

2. **讓地面站位於同一個網路。** 將運行 QGroundControl 或 Mission Planner 的筆電加入同一個 Tailscale tailnet 或 ZeroTier 網路，使其與無人機共用一個私有位址。

3. **將串流傳送給它。** 在 UAVcast-Pro 中開啟 **Ground Control Stations**，並將筆電的 VPN 位址加入為目的地，同時設定其遙測與視訊連接埠。請參閱[將遙測與視訊傳送到地面站](https://docs.uavmatrix.com/zh-tw/uavcast-pro/ground-stations/)。

4. **連接地面控制軟體。**

   - **QGroundControl：** UDP 14550 的遙測會自動連線。若要接收視訊，請開啟 **Application Settings → Video**，將 **Source** 設為 **UDP h.264 Video Stream**，並將 UDP 連接埠設為您在 UAVcast-Pro 中設定的連接埠。
   - **Mission Planner：** 在連線下拉選單中選擇 **UDP**，選擇 **Connect**，然後輸入遙測連接埠。

若要讓多架無人機連到同一台筆電，以及連接埠的配置方式，請參閱[將串流傳送至多個地面站](https://docs.uavmatrix.com/zh-tw/guides/multiple-ground-stations/)。

Source: https://docs.uavmatrix.com/zh-tw/fleet-manager/connect-gcs/

# 透過 4G 超視距飛行

> 使用 UAVcast-Pro、行動數據機與您自己的 Tailscale 或 ZeroTier VPN 透過 4G/LTE 飛行無人機，並在 QGroundControl 或 Mission Planner 中查看遙測與即時視訊。

本指南帶您從工作台一路完成透過行動網路的飛行：只要兩端都有訊號，就能在 QGroundControl 或 Mission Planner 中查看遙測與即時視訊。在 4G 下，無人機沒有筆電可連到的公開位址，因此無人機與筆電需加入同一個 VPN（您自己的 Tailscale tailnet 或 ZeroTier 網路），且兩端都不需要公開 IP 或連接埠轉發。

[Fleet Manager](https://docs.uavmatrix.com/zh-tw/fleet-manager/) 完全不需要 VPN 即可顯示與控制無人機；本指南適用於您還想在此之上另外使用自己地面站的情況。

**時間：**約一小時。**您需要：**

- 一台伴隨電腦（Raspberry Pi 4 或 5，或其他[支援的開發板](https://docs.uavmatrix.com/zh-tw/reference/supported-hardware/)），已[安裝](https://docs.uavmatrix.com/zh-tw/get-started/installation/) UAVcast-Pro 並[啟用授權](https://docs.uavmatrix.com/zh-tw/get-started/license-activation/)。
- 一台 MAVLink 飛行控制器（ArduPilot 或 PX4），以及 USB 資料線或 TELEM 接線。
- 一台 USB 4G/LTE 數據機與數據 SIM 卡。請先在手機上停用 SIM PIN，可省去麻煩。
- 一台攝影機（若需要視訊）。
- 一台安裝 QGroundControl 或 Mission Planner 的筆電，以及 [Tailscale 用戶端](https://tailscale.com/download) 或 ZeroTier。
- 您自己的 Tailscale tailnet 或 ZeroTier 網路，且您有可以讓裝置登入的帳戶。

> **超視距飛行的規定**
>
> 在大多數國家，超視距（BVLOS）飛行都需要取得授權。UAVcast-Pro 提供通訊連結；營運核准、風險評估與故障保護則由您負責。

## 架構概覽

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

無人機會將 MAVLink 與 H.264 視訊傳送到筆電的 VPN 位址。VPN 讓筆電能透過 4G 被連到，就如同兩者位於同一個區域網路。

## 1. 連接飛行控制器

1. 透過 USB 將飛行控制器連接到伴隨電腦，或接線到 TELEM 連接埠（TX→RX、RX→TX、GND→GND），並在該連接埠上啟用 MAVLink（ArduPilot 為 `SERIALx_PROTOCOL = 2`，PX4 為 `MAV_x_CONFIG`）。
2. 在 UAVcast-Pro 中開啟 **Flight Controller → Connection**。在 **Link type** 下選擇 **USB** 或 **UART / Serial**，並將 **Port** 與 **Baud rate** 保持在 **Automatic**。
3. 等待狀態顯示 **Connected**，且 **Vehicle** 中出現飛行器。若一直停留在 **No heartbeat**，請參閱[無 MAVLink 心跳](https://docs.uavmatrix.com/zh-tw/troubleshooting/no-mavlink-heartbeat/)。

## 2. 設定數據機

1. 插入數據機並開啟 **Modem**。
2. 將 **Enable cellular Modem?** 設為 **是**，並選擇 **Modem type**：作為 USB 網路轉接器的數據機（例如 Huawei E3372h）選 **HiLink**，其餘則選 **Traditional (PPP)**。
3. 若使用 Traditional 數據機，請將 **Access Point Name (Optional)** 留空。UAVcast-Pro 會為您的 SIM 找到 APN 並記住它。
4. 在 **Modem Information** 下，等待顯示電信業者與 IPv4 位址。
5. 前往 **Networks**，選擇 **Modem Priority (Outdoor Mode)**，即使附近有 Wi-Fi，流量也會經由數據機送出。

詳細說明：[行動數據機](https://docs.uavmatrix.com/zh-tw/uavcast-pro/connectivity/cellular-modem/)。若數據機已連線但無法載入任何內容：[數據機已連線但沒有網際網路](https://docs.uavmatrix.com/zh-tw/troubleshooting/modem-no-internet/)。

## 3. 讓無人機加入 VPN

1. 在 UAVcast-Pro 中開啟 **VPN** 設定，並將 **Enable VPN** 設為 **是**。
2. 選擇 **Tailscale** 或 **ZeroTier**，並讓無人機登入：Tailscale 請使用 **Web Login → Generate Login URL**，或 **Auth Key**；ZeroTier 請輸入您的 **Network ID**，並在您的 ZeroTier 控制器中授權無人機。
3. 等待 **VPN Information** 顯示 **Connected**，並出現 `100.x.y.z`（Tailscale）或 `10.x`（ZeroTier）位址。

詳細說明：[透過 VPN 經 4G 連線無人機](https://docs.uavmatrix.com/zh-tw/uavcast-pro/connectivity/vpn/) 與 [使用 Tailscale 透過 4G 連線至無人機](https://docs.uavmatrix.com/zh-tw/guides/remote-access-tailscale/)。

## 4. 讓筆電加入同一個 VPN

1. 在筆電上安裝 Tailscale 或 ZeroTier 用戶端，並加入同一個 tailnet 或網路。
2. 記下筆電的 VPN 位址：執行 `tailscale ip`（或使用 Tailscale 應用程式），或取得 ZeroTier 網路卡的位址。
3. 測試：從筆電執行 `ping <drone VPN IP>`。現在您可以在 `http://<drone VPN IP>/` 開啟無人機的網頁介面。

## 5. 將遙測與視訊傳送到筆電

1. 在 UAVcast-Pro 中開啟 **Ground Control Stations**，然後選擇 **Add Destination**。
2. 在 **Destination IP or Host** 中，輸入筆電的 **VPN** 位址，而非其 Wi-Fi 位址。
3. 設定遙測與視訊連接埠。預設值為 `14550` 與 `5600`。將 **Telemetry** 與 **Video** 開關開啟。
4. 在筆電上，於防火牆中允許這些連接埠的入站 UDP（指令請見[沒有視訊，檢查 3](https://docs.uavmatrix.com/zh-tw/troubleshooting/no-video-in-gcs/#check-3)）。

## 6. 啟動攝影機

1. 開啟 **Camera → Camera settings**，將 **Enable Camera?** 設為 **是**，並在 **Select Camera** 中選擇攝影機。
2. 使用 LTE 時，建議先將 **Resolution** 設為 1280×720、**Select FPS** 設為 15–20，**Bitrate:** 約 1000–1500 kbps。
3. 設定會在您變更時自動儲存。若攝影機尚未運行，請按下 **Start**。

## 7. 開啟地面站

- **QGroundControl** 會自行連到 UDP 14550。若要接收視訊，請在視訊設定中，於目的地的視訊連接埠上將 **Source** 設為 **UDP h.264 Video Stream**。
- **Mission Planner**：選擇 **UDP**，按下 **Connect**，輸入目的地的遙測連接埠。若要接收視訊，請依照 [Mission Planner](https://docs.uavmatrix.com/zh-tw/uavcast-pro/ground-stations/mission-planner/) 頁面所述設定 GStreamer 來源。

## 8. 飛行前在 4G 上測試

1. 關閉伴隨電腦的 Wi-Fi，或將無人機移離其 Wi-Fi 範圍，使唯一的路徑為數據機。
2. 檢查儀表板：**Cellular** 已連線、**VPN** 已連線、**Ground station** 為 *Sending*、**Video** 正在運行。
3. 在地面上觀察連線 10 分鐘，最好是在起飛地點。留意視訊凍結與遙測中斷。
4. 在 **Flight Controller → Connection** 中檢查 **GCS Failsafe Information**。若顯示 **Warning - Failsafe Disabled**，請在飛行控制器上啟用 GCS 故障保護（ArduPilot：Plane 為 `FS_GCS_ENABL`，Copter 為 `FS_GCS_ENABLE`；PX4 為 `NAV_DLL_ACT`），並選擇其動作，讓無人機在連線中斷時能自行應變。

> **記錄每一次飛行**
>
> 在 **Camera → Recordings → Settings** 下開啟 **Record automatically when armed**。您將取得每次飛行的視訊與遙測紀錄，以便日後檢視：[錄製飛行並檢視](https://docs.uavmatrix.com/zh-tw/guides/recording-flight-review/)。

> **UAVnet 即將停止服務**
>
> UAVnet 是 UAVmatrix 託管的 ZeroTier 控制器，即將停止服務。若您的無人機目前使用 UAVnet 網路，請依上述方式將其移至您自己的 Tailscale 或 ZeroTier 網路。

## 後續步驟

- [將串流傳送至多個地面站](https://docs.uavmatrix.com/zh-tw/guides/multiple-ground-stations/)
- [加入來自 NTRIP caster 的 RTK 校正](https://docs.uavmatrix.com/zh-tw/guides/rtk-ntrip-caster/)
- 管理多架無人機？[使用 Fleet Manager 完成機隊上線](https://docs.uavmatrix.com/zh-tw/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/zh-tw/guides/bvlos-4g/

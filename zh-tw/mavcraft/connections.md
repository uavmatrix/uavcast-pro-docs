# 連線

> 透過 USB、UDP 或 TCP 連接 MavCraft GCS，或使用 Connect ID 透過 4G 或 5G 連接 UAVcast 無人機。新增飛行器、儲存機隊並試用示範。

點按頂端列中的連線標籤，即可開啟 **連線** 抽屜。這裡會顯示您目前連接的對象，也是您連線、新增飛行器與試用示範的地方。

![連線抽屜，已連接 UDP 連線](https://docs.uavmatrix.com/zh-tw/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## 兩種連線方式

**連線** 區段有兩個分頁：

- **本機：** 附近的飛行器，透過 USB、遙測無線電、Wi-Fi，或本機電腦上的網路連接埠。
- **UAVcast 4G/5G：** 網際網路上任何地方執行 UAVcast-Pro 的無人機，透過 4G 或 5G 連線，不需要連接埠轉送，也不需要 VPN。

## 連接本機連線

![本機分頁上的連線面板：有尋找載具按鈕、啟動時連線核取方塊，以及手動連線的選項序列埠、UDP 與 TCP，並附有監聽連接埠與連線按鈕](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. 開啟 **連線**，並停留在 **本機** 分頁。

2. 按一下 **尋找載具**。MavCraft 會在 UDP 14550、TCP 5760，以及 USB 自駕儀或遙測無線電上尋找飛行器。如果希望每次開啟 App 時都自動執行，請勾選 **啟動時連線**。

3. 或從 **最近使用** 中選擇一個連線，或開啟 **手動連線** 並選擇類型：

   - **序列埠：** 選擇連接埠與鮑率（9600 到 921600）。
   - **UDP：** 監聽連接埠（通常使用 14550）。
   - **TCP：** 主機與連接埠。模擬器會監聽 TCP 5760。

## 連接 UAVcast 無人機（4G/5G）

首先，在無人機上：

![UAVcast-Pro 的 Ground Control Stations 頁面：Direct link 開關已開啟，Connect ID 方塊旁有複製按鈕](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. 在 UAVcast-Pro 中，開啟 **Ground Control Stations**。
2. 開啟 **Direct link**，並複製無人機的 **Connect ID**。它有 64 個字元，由數字 0 到 9 與字母 a 到 f 組成。

然後，在 MavCraft 中：

![切換連線面板，已選取 UAVcast 4G/5G 分頁：有 Connect ID 方塊、名稱欄位、停用的新增載具按鈕，以及顯示本機 Connect ID 的連結](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. 開啟 **連線**，並選擇 **UAVcast 4G/5G** 分頁。
2. 貼上 Connect ID。如有需要，可為無人機取名，然後選擇 **連線**。
3. MavCraft 會顯示 **等待核准** 與一組核准碼。在 UAVcast-Pro 中，前往 **Ground Control Stations › Direct link**，在出現的請求中輸入此代碼，並允許連線。

![UAVcast-Pro 的核准提示：MavCraft 的請求要求連線，附有六個用於 6 位數代碼的方塊，以及拒絕、僅允許檢視與允許按鈕](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

允許後，遙測與影像會自動開始。狀態標籤會顯示連線路徑是 **Direct**（直連）還是 **Relay**（中繼）。只有在直接路徑被阻擋時才會使用中繼，無論哪種方式，連線都會加密。

如果您需要核准碼，也可以使用 **顯示本機的 Connect ID** 複製本電腦自己的 Connect ID。只允許顯示您預期代碼的請求，因為名稱可能遭到偽造。

> **備註**
>
> 在無人機上開啟 Direct link 需要 UAVcast-Pro 的管理員帳戶。沒有管理員帳戶的無人機，此連結會保持關閉。

## 新增飛行器

按一下 **新增載具**，即可同時飛行多架飛行器。已連接的飛行器會保持連線。新飛行器會透過自己的連線自動加入機群：在 UAVcast 分頁輸入 Connect ID，或在本機分頁輸入 UDP 連接埠、TCP 位址或 USB 連接埠。

每架飛行器都需要自己的連線。如果兩架飛行器使用相同的系統 ID，MavCraft 會提供為其中一架指定新 ID 的選項，這會重新啟動該架無人機的自駕儀。無人機必須先上鎖。

## 狀態卡片

![連線時的狀態卡片：顯示已連線標籤與中斷連線按鈕、儲存按鈕與新增載具，以及一列 UDP 連線與其 ⋯ 選單](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

頂端的狀態卡片會顯示已開啟的連線數，以及有多少架載具正常、等待中或已失聯。每條連線為一列：

- **篩選飛行器** 可依名稱或連線尋找飛行器。
- 列上的 **⋯** 選單包含該連線的操作，例如複製 Connect ID 或關閉連線。
- **按兩下** 名稱即可重新命名。
- **全部中斷** 會關閉所有連線。

## 儲存的機隊

![已儲存的機隊區段：名為 Survey team 的機隊、三條連線，以及儲存至檔案、刪除與開啟按鈕，還有開啟機隊檔案](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/link-fleets.webp)

**已儲存的機隊** 可將一組連線保存在同一個名稱下，方便同時開啟多架飛行器。先連接您的無人機，然後按下 **新增載具** 旁邊的儲存按鈕。按一下 **開啟** 即可重新連接所有飛行器，也可以將機隊儲存為檔案，在另一台電腦上開啟。

## 您的位置

![您的位置區段：來源為序列埠/USB GPS、序列埠、鮑率 9600、尚未定位，以及定位遺失判定為 3 秒](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/link-position.webp)

告訴 MavCraft **您**的位置。**跟隨我**與天線追蹤器需要此資訊。請選擇 **來源**：

- **序列埠/USB GPS：** 接到本電腦的 GPS 接收器。
- **TCP NMEA** 或 **UDP：** 透過 Wi-Fi 分享 GPS 的手機應用程式。
- **本機定位：** 最方便，但通常只準確到數十公尺。

**定位遺失判定** 是「跟隨我」在等待新位置多久後，飛行器才會停止並懸停。

## 示範

![連線抽屜中的示範區段：一個開始示範模式按鈕，以及一個開啟更多模擬器的按鈕，附有簡短說明](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**示範** 會啟動四架自行執行任務的模擬無人機，並提供影像、警示與模擬空中交通。示範不會接觸任何實體硬體。您可以隨時接手：切換模式、解鎖或上傳任務。連接實體飛行器會結束示範。

- **開始示範模式** 會啟動四架無人機的示範。
- 在 **更多模擬器** 下，您可以啟動單一 ArduCopter 或 PX4 模擬器、2 到 20 架多旋翼的群飛，或是氣球或火箭飛行。
- 若是群飛，請選擇多旋翼數量、地面排列方式（直線、網格或圓形），以及彼此間距（3 到 50 公尺）。

示範會在執行的所有位置標示自己。請從同一個地方將它停止。

## 進階

**進階** 區段包含大多數人很少變更的設定。

### 地面站

![地面站設定：MAVLink 系統 ID 為 255、發送心跳已開啟，此裝置僅供檢視已關閉](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink 系統 ID：** 本 App 傳送時使用的 ID，範圍為 1 到 255。255 是地面站的常用 ID。如果兩個地面站控制同一架飛行器，請改用其他 ID。
- **發送心跳：** 讓飛行器知道有地面站存在。[GCS 故障保護](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/safety/#gcs-link)需要此功能。
- **此裝置僅供檢視：** 阻止本 App 傳送任何會改變飛行器的指令。在一般 UDP 或 TCP 連線上，只有 MavCraft 會執行此限制，飛行器本身不會。

### MAVLink 轉送

![MAVLink 轉送設定：啟用為關閉，主機名稱為 localhost:14445](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/link-forwarding.webp)

將飛行器傳送的所有資料轉送給另一個程式，例如 QGroundControl 或您自己的指令碼。在 **主機名稱** 中輸入該程式的位址與連接埠。

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Cursor-on-Target 設定：傳送飛行器為關閉，位址為 239.2.3.1:6969，呼號為 UAV，並顯示為友軍](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/link-cot.webp)

在 ATAK、WinTAK 與 iTAK 的地圖上顯示您的飛行器。

1. 開啟 **傳送飛行器**。
2. 若 TAK 裝置位於同一個網路，請保留位址 `239.2.3.1:6969`。否則，請輸入某台 TAK 裝置的位址，或 TAK 伺服器的 UDP 輸入位址。
3. 選擇 **呼號**。飛行器的 ID 會加在呼號後面，例如 UAV-1。

### 遙測速率

![遙測速率設定：速率為自動，來自飛行器約 3.7 kB/s](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/link-rates.webp)

飛行器傳送資料的頻率。大多數連線適合使用 **自動**。若使用慢速無線電，請選擇 **自訂**，並降低速率，直到估計值符合為止。以 57600 鮑率運作的無線電大約可承載 5 kB/s。**飛行器** 會保留飛行器本身設定的速率。

### 訊息簽章

![訊息簽章設定：通關密碼欄位，附有產生金鑰與隨機金鑰、金鑰、將金鑰傳送至載具、從載具移除金鑰、為我的連線加上簽章，以及接受未簽章的訊息](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/link-signing.webp)

開啟簽章後，只有持有相同金鑰的地面站可以對飛行器下達指令。

1. 透過您信任的連線（例如 USB）連接。
2. 輸入通關密碼，然後按一下 **產生金鑰**，或按一下 **隨機金鑰**。
3. 按一下 **將金鑰傳送至載具**。
4. 開啟 **為我的連線加上簽章**，然後重新連線。

在 Mission Planner 中，相同的通關密碼會產生相同的金鑰。請保留一份副本。如果遺失金鑰，請透過 USB 連接 ArduPilot 飛行器，因為 USB 連線不需要金鑰即可運作，並在該處移除金鑰。

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/connections/

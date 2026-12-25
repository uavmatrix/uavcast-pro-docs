# 載具、輸出與起飛前檢查

> 在 MavCraft GCS 中解鎖、起飛、變更飛行模式並檢查載具健康狀態。移動伺服馬達與繼電器、執行 RC 輔助功能，並設定起飛前檢查清單。

右側邊緣的這三個分頁都與您面前的載具有關。

## 操作

![載具抽屜面板的操作區段：滑動以解鎖、解鎖並起飛 10 公尺、解鎖並開始任務、返航、降落、起飛高度 10 公尺，以及地速與設定按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/vehicle-actions.webp)

- **滑動以解鎖：** 將把手一路拖曳到另一端。再次滑動即可上鎖。
- **解鎖並起飛：** 解鎖後，爬升到您在按鈕下方設定的**起飛高度**。
- **解鎖並開始任務：** 執行載具上的任務。
- **返航**會飛回起飛點。**降落**會在載具目前位置降落。
- **地速：** 變更飛行中的速度。

> **危險**
>
> 載具一經解鎖，馬達就可能開始轉動。請讓人員遠離螺旋槳，並在工作台上測試時把螺旋槳拆下。

## 飛行模式

![飛行模式區段，每個模式各有一個按鈕，例如 Stabilize、Guided、Loiter 與 RTL](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/vehicle-modes.webp)

點選模式即可切換到該模式。清單會顯示此載具具備的模式。載具解鎖期間，若要切換到需要駕駛員操縱桿的模式，MavCraft 會先詢問。

## 健康狀態

![健康狀態區段：RC 正常、EKF 變異數 0.10、振動、CPU 負載與連線品質，良好的數值以綠色顯示](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/vehicle-health.webp)

- **EKF 變異數：** 自動駕駛儀對自身位置的確定程度。綠色表示良好。ArduPilot 會在 0.8 時發出警告。
- **振動：** 三個軸向的振動值，單位為 m/s²。請保持在 30 以下。
- 飛行控制器的 **CPU 負載**。
- **連線：** 每秒訊息數，以及遺失的數量。

## 設定與校正

![設定與校正區段，包含每個設定頁面的按鈕，以及重新啟動載具按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/vehicle-setup.webp)

每個按鈕都會在**設定**中開啟一個頁面，例如機架、羅盤、遙控器與馬達測試。**重新啟動載具**會重新啟動飛行控制器，且只有在載具未解鎖時才能使用。

## 輸出

**輸出**分頁可手動移動伺服馬達與切換繼電器，例如夾爪、燈光或相機觸發器。

> **注意**
>
> 驅動馬達或操縱面的輸出可能會讓載具移動。MavCraft 會先隱藏這些輸出，直到您點選 **+4 個馬達輸出** 為止；在您傳送任何指令給它們之前，或載具解鎖期間，MavCraft 都會先詢問。測試前請先把螺旋槳拆下。

### 伺服輸出

![伺服輸出區段：每個輸出一列，各有低、中、高與切換按鈕。輸出 9 命名為夾爪，輸出 10 命名為燈光](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/outputs-servos.webp)

- **低**、**中** 和 **高** 會傳送該 PWM 值。**切換** 會切換到低或高，以距離較遠者為準。
- 點選鉛筆圖示即可**為輸出命名**，並設定其低與高的數值。預設值為 1100 與 1900 µs，並會為此載具儲存。
- ArduPilot 只允許您移動未指定、RC 直通、夾爪或噴灑器的輸出。其他輸出會標記為**使用中**。

### 繼電器

![繼電器區段，有一個命名為 Spotlight 聚光燈的繼電器，以及關閉、開啟與切換按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/outputs-relays.webp)

每個在載具上設定好的繼電器各佔一列。點選鉛筆圖示即可為它們命名。

清單中沒有繼電器？請在參數中設定繼電器的功能與腳位，例如：

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### 輔助功能

![輔助功能區段，各列分別為相機觸發、夾爪、圍欄啟用與 Relay2 開/關，每列都有低、中、高按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/outputs-aux.webp)

在不需要遙控器上撥桿的情況下，執行 ArduPilot 的 RC 輔助功能之一。請先從清單中選擇功能，然後點選**低**、**中**或**高**，就像撥動開關一樣。點選 **+** 即可新增一列。各列會為此載具儲存。

### PX4 輸出

![PX4 載具的 Offboard 致動器區段：致動器 1 位於 MAIN 5，致動器 2 位於 MAIN 6，各有低、中、高按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/px4-actuators.webp)

在 PX4 上，您可以移動設定為 **Offboard Actuator Set 1** 到 **6** 的輸出。請先在 **設定 › 致動器** 中設定該功能。**即時輸出**會顯示每個輸出目前的數值。

## 起飛前檢查

**起飛前檢查**分頁會顯示您的檢查清單，並為多旋翼、固定翼、VTOL 與地面車分別提供清單。MavCraft 會依據已連線的載具，選擇適合的清單。頂端的計數器會顯示已通過的項目數量。

### 自動駕駛儀檢查

![自動駕駛儀檢查區段：無法解鎖，其中羅盤未校正以紅色顯示，並附有修正連結](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/preflight-autopilot.webp)

自動駕駛儀本身對解鎖的說明。若無法解鎖，每個原因都會列在這裡，而**修正**會開啟可以解決問題的頁面。

### 自動檢查

![自動檢查區段：GPS 定位、衛星、電池、EKF 與其他檢查，各有綠色、黃色或紅色圓點，顯示目前數值與上限](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/preflight-automatic.webp)

MavCraft 會從載具讀取這些數值。綠色表示通過，紅色表示未通過，黃色表示尚無資訊。右側的灰色數字為上限。點選抽屜面板頂端的鉛筆圖示，即可變更上限，或新增與移除檢查項目。

### 手動檢查

![手動檢查區段：一份核取方塊清單，例如螺旋槳已固定且無損壞，以及電池已綁緊](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/preflight-manual.webp)

只有您能看到的項目。繞著載具走一圈時，請逐一勾選。每次飛行後，勾選會被清除。您可以使用鉛筆圖示撰寫自己的項目。

### 選項

![選項區段，解鎖時發出警告已開啟](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/preflight-options.webp)

若您在有未完成項目時滑動解鎖，**解鎖時發出警告**會先詢問。它絕不會阻止解鎖。

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/settings/vehicle/

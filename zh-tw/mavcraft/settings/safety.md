# 安全

> 在 MavCraft GCS 中設定 ArduPilot 或 PX4 載具在電量低、遙控器訊號遺失或地面站失聯時的行為，以及返航高度、降落速度與電子圍欄。

右側邊緣的**安全**分頁用來設定發生問題時，載具會自行採取的動作。這些設定是載具上的參數，因此即使 MavCraft 已關閉，它們仍會持續運作。

您變更數值時，該數值就會傳送到載具。您只會看到載具具備的區段與設定。這裡的圖片是 ArduPilot 多旋翼。**顯示所有參數**會在參數頁面中開啟完整清單。

> **使用前請先測試**
>
> 變更設定後，請在地面上拆下螺旋槳進行檢查，或先在[模擬器](https://docs.uavmatrix.com/zh-tw/mavcraft/simulator/)中飛行測試。

## 電池

![電池區段：低電壓 14 V，動作為返航；嚴重電壓 13.2 V，動作為降落；低容量關閉，容量 5200 mAh](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/safety-battery.webp)

電量分為兩個等級。**低**應保留足夠的電力讓載具飛回家。**嚴重**是最後能夠降落的機會。

- **低電壓**與**低電量動作**：通常設為**返航**。
- **嚴重電壓**與**嚴重動作**：通常設為**降落**。
- **低容量：** 剩餘容量低於此 mAh 數值時，也視為電量低。設為 0 即可關閉。
- **容量：** 電池的容量，單位為 mAh。

LiPo 電池常見的起始值為：低電壓每芯 3.5 V，嚴重電壓每芯 3.3 V。若為 4 芯，即為 14.0 V 與 13.2 V。請查閱您電池的規格書。

在 PX4 上，等級以百分比表示：**低**、**嚴重**與**緊急門檻**。

## 遙控器

![遙控器區段：遙控器動作為返航，遙控 PWM 為 975 µs](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/safety-radio.webp)

遙控器訊號遺失時，載具會採取的動作。

- **遙控器動作**：通常設為**返航**。
- **遙控 PWM：** 油門低於此數值時，即視為訊號遺失。請將它設定在您最低油門值之下至少 10 µs，並高於接收器在遺失遙控器訊號時所送出的數值。

在 PX4 上，**遙控訊號遺失逾時**是訊號必須中斷的時間長度。

## 地面站連線

![地面站連線區段：地面站動作為返航，地面站逾時為 5 秒](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/safety-gcs.webp)

載具不再收到 MavCraft 的訊號時，會採取的動作。

- **地面站動作：** 要執行的動作。若您不使用遙控器飛行（例如透過 4G），請開啟此功能。
- **地面站逾時：** 等待的秒數。行動網路可能會有短暫中斷，因此設為 5 秒或更長，可避免誤報。

> **備註**
>
> 開啟此功能後，飛行中關閉 MavCraft 或其連線，也會觸發該動作。

## EKF

![EKF 區段：EKF 動作為降落，EKF 門檻為 0.8](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/safety-ekf.webp)

EKF 負責推算載具的位置。當它不再能確定位置時（例如 GPS 狀況不佳或羅盤受到干擾），就會啟動此動作。除非您清楚知道為何要變更，否則請將門檻維持在 0.8。

## 返航

![返航區段：返航高度 30 公尺、返航速度 0、在起飛點盤旋 5 秒，以及降落速度 0.5 m/s](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/safety-return.webp)

- **返航高度：** 載具在飛回起飛點前會爬升到此高度。請將它設定得高於您周圍所有的樹木、桅杆與建築物。
- **返航速度：** 設為 0 時，使用載具的一般速度。
- **在起飛點盤旋：** 降落前在起飛點上方等待的時間。
- **降落速度：** 降落最後階段的速度。

## 電子圍欄

![電子圍欄區段：圍欄已開啟，最大高度 100 公尺，半徑 300 公尺，圍欄動作為返航或降落](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/safety-fence.webp)

載具會在此界線處折返的限制範圍。

- **圍欄：** 開啟或關閉。
- **最大高度**與**半徑：** 以起飛點為基準量測。
- **圍欄動作：** 載具抵達界線時會發生的情況。

若要在地圖上繪製允許飛行區與禁飛區，請使用[規劃](https://docs.uavmatrix.com/zh-tw/mavcraft/plan/)中的**圍欄**分頁。

## Offboard（PX4）

![PX4 載具的 Offboard 區段：Offboard 失聯動作為 Position 模式](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/px4-offboard.webp)

以 Offboard 模式由伴飛電腦操控的 PX4 載具，在伴飛電腦失去回應時會採取的動作。

## 其他自動駕駛儀

有些飛行控制器會回報自己是 ArduPilot 或 PX4，但使用它們自己的參數名稱。此時 MavCraft 會列出看起來與安全相關的參數。變更前請先閱讀該飛行控制器的手冊。

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/settings/safety/

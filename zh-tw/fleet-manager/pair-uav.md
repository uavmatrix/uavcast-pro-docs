# 新增第一架無人機

> 使用 8 位數配對碼將 UAVcast-Pro 無人機與 Fleet Manager 組織配對，並在機隊地圖上即時查看。

配對會將一架執行 UAVcast-Pro 的無人機連結到您的組織。配對完成後，無人機會與 Fleet Manager 保持憑證驗證的連線，並在重新開機或網路變更後自動重新連線。每架無人機只需配對一次，大約需要兩分鐘。

您需要同時開啟兩個瀏覽器分頁：無人機的 UAVcast-Pro 網頁介面，以及 Fleet Manager。請保持兩者都開啟。

## 開始之前

- **已安裝 UAVcast-Pro 並啟用授權。** 沒有有效授權時，UAVcast-Pro 會拒絕開始配對，並顯示 **No valid license found. Please activate your license first.** 請參閱[啟用您的授權](https://docs.uavmatrix.com/zh-tw/get-started/license-activation/)。
- **授權由您組織的成員擁有。** Fleet Manager 會比對 UAVmatrix 商店中授權擁有者的電子郵件與您組織成員的電子郵件。請參閱[授權](https://docs.uavmatrix.com/zh-tw/fleet-manager/licenses/)。
- **組織中的 Owner 或 Admin 角色。** Viewer 看不到 **Connect a drone**。請參閱[角色與權限](https://docs.uavmatrix.com/zh-tw/fleet-manager/team/roles-and-permissions/)。
- **無人機可連上網際網路**，可透過乙太網路、Wi-Fi 或行動數據機連線，並需開放對外 HTTPS（TCP 443）與 TCP **8883**。連接埠 8883 負責加密的 MQTT 連線，用來與 Fleet Manager 通訊。
- **較新的 UAVcast-Pro 6 版本。** 配對從 UAVcast-Pro 的 **Management → Fleet Management** 開始。若要從 Fleet Manager 執行解鎖/上鎖與飛行前校準，需要 UAVcast-Pro 6.3.0_rc13 或更新版本；Fleet Manager 會在較舊的無人機上以版本標章標示。

## 配對無人機

1. **在 UAVcast-Pro 取得配對碼。** 開啟無人機的網頁介面。在側邊欄的 **Management** 下選擇 **Fleet Management**，然後選擇 **Connect to Fleet Manager**。UAVcast-Pro 會顯示 8 位數的 **Pairing Code**、**Expires in** 倒數計時，以及 **Waiting for Manager to confirm pairing...**

   ![UAVcast-Pro 的 Connect to Fleet Manager 卡片，包含 Connect to Fleet Manager 按鈕](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *配對前的 UAVcast-Pro → Fleet Management。選擇 Connect to Fleet Manager 後會顯示 8 位數配對碼、Expires in 倒數計時，以及 Waiting for Manager to confirm pairing...*

   > **配對碼有效期為 5 分鐘**
   >
   > 若您輸入前倒數計時已結束，請再次選擇 **Connect to Fleet Manager**。務必輸入畫面上目前顯示的配對碼：UAVcast-Pro 只會等待最新的配對碼。

2. **在 Fleet Manager 中開啟 Connect a drone。** 前往 **Fleet** 並選擇 **Connect a drone**。**Connect a drone** 精靈隨即開啟。

3. **選擇組織。** 在 **Organization** 步驟中，選擇此無人機應隸屬的組織，然後選擇 **Continue**。清單只會顯示您擔任 Owner 或 Admin 的組織。若您只有一個組織，Fleet Manager 會自動選取並略過此步驟。

4. **輸入配對碼。** 在 **Pairing Code** 步驟中，輸入 8 位數字並選擇 **Continue**。Fleet Manager 會查詢此配對碼，並前往 **Confirm Device**。

   ![Connect a drone 精靈的 Pairing Code 步驟，已輸入 8 位數配對碼](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Fleet → Connect a drone，位於 Pairing Code 步驟，進度列顯示 Organization 已完成。*

5. **確認裝置。** 檢查 UAVcast-Pro 傳送的詳細資料：**Name**、**Hostname**、**OS**、**Architecture** 與 **UAVcast Version**。確認它們與您眼前的無人機相符，然後選擇 **Complete Pairing**。

   ![確認裝置步驟，列出名稱、主機名稱、作業系統、架構與 UAVcast 版本](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *確認裝置步驟：請檢查 Name、Hostname、OS、Architecture 與 UAVcast Version 是否與眼前的無人機相符。*

6. **為無人機命名。** **Pairing Complete!** 會出現，並附有 **UAV Name** 欄位。請輸入團隊在地圖上能辨識的名稱，例如機身的機號或「Survey-14」，然後選擇 **Save**。無人機上線時，名稱會同步到 UAVcast-Pro。選擇 **View UAV** 可開啟其頁面。

   ![Pairing Complete 畫面，包含 UAV Name 欄位與 View UAV 按鈕](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Pairing Complete!，UAV Name 欄位已編輯為機號。*

同時，UAVcast-Pro 每 5 秒會再次查詢一次，接收無人機的憑證與連線設定。其 Fleet Management 頁面會切換為 **Connected**。

## 檢查連線

無人機會在數秒內出現在 **Fleet** 與 **Fleet Map** 上。其標章含義如下：

| 標章 | 意義 |
| --- | --- |
| **PAIRING** | Fleet Manager 已核發憑證，正在等待無人機的第一個心跳訊號。 |
| **ONLINE** | 無人機已連線。UAVcast-Pro 每 5 秒傳送一次心跳訊號。 |
| **OFFLINE** | 20 秒內未收到任何訊號。卡片會顯示最後一次看到該無人機的時間。 |

若標章持續顯示 **PAIRING** 或變為 **OFFLINE**，請從無人機確認其能否連到 Fleet Manager 的 8883 連接埠：

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

若結果行以 `succeeded!` 結尾，表示連接埠已開放。其他結果則表示防火牆或電信業者封鎖了此連接埠。請參閱[Fleet Manager 中無人機離線](https://docs.uavmatrix.com/zh-tw/troubleshooting/drone-offline-fleet-manager/)。

## 將視訊與遙測傳送到地面站

配對本身不會啟動任何串流，而且 Fleet Manager 已會在即時地圖上顯示該無人機的遙測，無需額外設定。若要在您自己電腦上的獨立地面控制軟體中飛行，請參閱[連接地面站](https://docs.uavmatrix.com/zh-tw/fleet-manager/connect-gcs/)：MavCraft 透過無人機的 direct link 連線，QGroundControl 或 Mission Planner 則透過無人機自己的 VPN 連線。

## 配對失敗時

| 訊息 | 原因與解決方法 |
| --- | --- |
| **Invalid pairing code** | 沒有此配對碼。請檢查數字，或在 UAVcast-Pro 中取得新的配對碼。 |
| **This pairing code has expired** | 已超過 5 分鐘。請在 UAVcast-Pro 中再次選擇 **Connect to Fleet Manager**。 |
| **This pairing code has already been used** | 此配對碼已被認領，可能是您或同事。重新配對前，請先在 **Fleet** 中檢查該無人機。 |
| **License is not owned by any member of this organization** | 無人機上的授權屬於不是成員的電子郵件。請邀請該人員加入，或請支援人員將該電子郵件新增到您的帳戶。請參閱[授權](https://docs.uavmatrix.com/zh-tw/fleet-manager/licenses/#licenses-bought-with-another-email)。 |
| **License has expired** / **License has been refunded** | 無人機上的授權已不再有效。請續約，或在 UAVcast-Pro 中啟用另一個授權。 |
| **This UAV is already paired to an organization** | 此無人機屬於另一個組織，必須先在該組織中移除。請參閱[移除或轉移無人機](https://docs.uavmatrix.com/zh-tw/fleet-manager/fleet/remove-or-transfer/)。 |
| **Too many attempts. Please wait a minute and try again.** | 一分鐘內配對碼檢查超過 10 次，或配對嘗試超過 5 次。請等待一分鐘。 |

更多原因與檢查方式請參閱：[配對碼無效或已過期](https://docs.uavmatrix.com/zh-tw/troubleshooting/pairing-code-invalid/)。

## 重新配對同一架無人機

將無人機重新配對到**同一個**組織時，會保留其名稱與遙測紀錄，只會更新其憑證。當您在 UAVcast-Pro 中選擇 **Disconnect from Fleet**，或 Fleet Manager 顯示 **Re-pair required** 時，就需要這麼做。請參閱[重新配對無人機](https://docs.uavmatrix.com/zh-tw/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)。

Source: https://docs.uavmatrix.com/zh-tw/fleet-manager/pair-uav/

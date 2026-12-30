# 網路 (IP) 攝影機

> 在 UAVcast-Pro 中加入 SIYI、ViewPro、Hikvision、Dahua、Axis 等 RTSP 網路攝影機或雲台，無需重新編碼即可將其 H.264 或 H.265 視訊傳送至地面站。

網路攝影機是透過 RTSP 經 Ethernet 傳送視訊的 IP 攝影機或雲台，例如 SIYI 與 ViewPro 雲台、熱像攝影機，以及 Hikvision、Dahua、Axis 等品牌的監控攝影機。UAVcast-Pro 會像處理其他攝影機一樣處理這路視訊：傳送到地面站清單、直接連結、即時預覽與錄製器。它可以單獨使用，可與 [RC 切換與雙路串流](https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/multi-camera/) 搭配，也可與 USB 或 CSI 攝影機並用。

H.264 與 H.265 視訊會原樣轉送。無人機不解碼也不編碼，因此幾乎不增加延遲，也幾乎不佔用 CPU。

網路攝影機需要 UAVcast-Pro 版本 v6.6.7 或更新版本。

## 連接攝影機

將攝影機接到無人機的 Ethernet 連接埠，或接到無人機也連接的交換器。無人機與攝影機必須使用同一網段的位址。若攝影機使用固定 IP 位址（例如 `192.168.144.25` 的 SIYI 雲台），就必須將無人機的 Ethernet 連接埠設為該網段內的位址，例如 `192.168.144.20`。

在使用 NetworkManager 的主機板（Raspberry Pi OS 及大多數其他系統）上，請透過 SSH 設定一次：

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

第一個指令會列出連線名稱。在其餘兩個指令中，請使用對應 `eth0` 或 `end0` 的名稱。

> **僅適用於用來連接攝影機的 Ethernet 連接埠**
>
> 這些指令會為 Ethernet 連接埠設定不含閘道的固定位址。若您目前是透過該連接埠連到無人機或網際網路，該連線會中斷。若網際網路是透過 4G 數據機或 Wi-Fi，則其他部分都不會改變。

請執行 `ping 192.168.144.25`，確認無人機可以連到攝影機。

## 新增攝影機

1. 前往 **攝影機 → 攝影機設定**。
2. 點擊 **CAM 1** 插槽；若要新增第二台攝影機，請點擊 **新增攝影機**，然後選擇 **網路攝影機 (RTSP)…**。
3. 在 **攝影機型號** 下選擇您的攝影機，這會填入 **攝影機位址**。若為 IP 攝影機，請將 `CAMERA-IP` 換成攝影機的 IP 位址。若清單中沒有您的攝影機，請輸入手冊中的 RTSP 位址。
4. 若攝影機要求登入，請輸入 **使用者名稱** 與 **密碼**。
5. 選擇 **測試連線**。幾秒後會看到 **攝影機有回應**，並顯示格式、尺寸與幀率；若有問題，則會顯示問題內容與應檢查的項目。
6. 選擇 **新增攝影機**。

![網路攝影機對話框，包含攝影機位址、使用者名稱、已儲存的密碼，以及顯示 H.264、1280×720、30 fps 的通過連線測試](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*測試通過後會顯示攝影機傳送的內容。此攝影機的 H.264 視訊會原樣轉送。*

串流會自動開始。每台網路攝影機在攝影機插槽下方都有自己的一列，顯示位址、狀態與傳送內容。點擊 **編輯** 可再次開啟設定。

![兩台網路攝影機 Gimbal 與 Thermal 皆為直播中，並顯示各自的位址、格式、尺寸與幀率](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*雙路串流中的兩台網路攝影機。綠點與「直播中」表示攝影機正在傳送。*

### 攝影機位址

**攝影機型號** 已知以下位址。許多攝影機同時有全尺寸主串流，以及較小的次要串流。在 4G 網路下，次要串流通常是較好的選擇。

| 攝影機 | 位址 |
| --- | --- |
| SIYI A8 mini、ZR10 等 | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1`（熱像）、`/video2`（可見光） |
| ViewPro（T 系列） | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S、Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101`（次要串流：`102`） |
| Dahua、Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0`（次要串流：`subtype=1`） |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main`（次要串流：`Preview_01_sub`） |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

以上為各廠商的預設位址。若攝影機更改過設定或使用其他韌體，位址可能不同。正確位址請參閱攝影機手冊或攝影機自身的設定頁面。

## 原樣轉送或重新編碼

在 **影像** 下，您可以選擇無人機要如何處理攝影機視訊：

| 選項 | 作用 | 適用時機 |
| --- | --- | --- |
| **原樣轉送**（預設） | 視訊會依攝影機傳送的原樣送到地面站。延遲最低，幾乎不佔用 CPU。 | 幾乎都是如此。請在攝影機本身設定尺寸、幀率與位元率。 |
| **在無人機上重新編碼** | 無人機會解碼視訊，並以您在攝影機頁面選擇的 **解析度**、**選擇幀率** 與 **位元率**，重新編碼為 H.264。您也可以翻轉或旋轉畫面。會佔用 CPU，並增加一點延遲。 | 攝影機位元率對您的連線來說太高，而且無法在攝影機中降低；或地面站無法播放 H.265。 |

攝影機被原樣轉送時，攝影機頁面會隱藏 **解析度**、**選擇幀率**、**位元率**，以及翻轉和旋轉設定，因為無人機不會改變影像。選擇 **在無人機上重新編碼** 後，這些設定會再次出現。

在以下兩種情況下，視訊一定會重新編碼：

- 攝影機傳送 MJPEG。無人機會再將它編碼為 H.264。若攝影機可傳送 H.264 或 H.265，請在攝影機中選擇該格式以節省 CPU。
- 兩台使用 [RC 切換](https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/multi-camera/) 的攝影機。切換需要統一的一路畫面。在雙路串流中，每台攝影機都會原樣轉送。

### H.265 攝影機

H.265 會以 H.265 原樣轉送，因此接收端必須支援：

- **MavCraft GCS** 可在同一個連接埠播放 H.264 與 H.265，不需要更改。
- **QGroundControl**：將 **Source** 設為 **UDP h.265 Video Stream**，而不是 **UDP h.264 Video Stream**。請參閱 [QGroundControl](https://docs.uavmatrix.com/zh-tw/uavcast-pro/ground-stations/qgroundcontrol/)。
- **Mission Planner**：在 HUD 上按滑鼠右鍵，選擇 **Video → Set GStreamer Source**，然後輸入此管道。請參閱 [Mission Planner](https://docs.uavmatrix.com/zh-tw/uavcast-pro/ground-stations/mission-planner/)。

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

部分瀏覽器無法播放 H.265。此時即時預覽會保持黑色，攝影機頁面也會提示。地面站仍能收到視訊。H.265 攝影機的錄影為 H.265 檔案：若瀏覽器無法播放，請改用 VLC。

## 更多設定

| 設定 | 預設值 | 可選值 | 說明 |
| --- | --- | --- | --- |
| **名稱** | 空白 | 自由輸入 | 顯示在攝影機插槽與預覽中，例如 *Gimbal*。 |
| **連線方式** | **自動（先 UDP，再 TCP）** | 自動、**UDP（延遲最低）**、**TCP（不遺失封包）** | 無人機從攝影機取得視訊的方式。若攝影機與無人機之間畫面出現破碎，請選擇 TCP。 |
| **緩衝** | **無（延遲最低）** | 無、100 ms、300 ms、1000 ms | 讓抖動的攝影機畫面更平順，但會增加相應的延遲。 |

## 攝影機無回應時

無人機會等待網路攝影機，而不會停止。開機時，攝影機一有回應就會開始串流；飛行中若攝影機斷線，會自行重新連線。在雙路串流與 RC 切換時，另一台攝影機會持續串流。攝影機那一列會顯示原因：

| 訊息 | 檢查項目 |
| --- | --- |
| 攝影機位址**沒有回應** | 線材、攝影機電源，以及無人機是否使用與攝影機同一網段的位址。請參閱[連接攝影機](https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/network-camera/#connect-the-camera)。 |
| **攝影機拒絕了登入** | 使用者名稱與密碼。 |
| **攝影機有回應，但此位址沒有影片** | IP 位址之後的部分。各攝影機型號不同。 |
| **攝影機有回應，但影片未及時到達** | 請再試一次。若持續發生，請將 **連線方式** 設為 TCP。 |
| **攝影機傳送的影片格式無法使用** | 在攝影機自身設定中，改為 H.264 或 H.265。 |
| **攝影機已停止傳送** | 線材與攝影機電源。 |

## 密碼

攝影機密碼只儲存在無人機上。它不會回傳到瀏覽器，也不會寫入日誌，因此之後無法從網頁介面讀取。要變更時，請開啟 **編輯** 並輸入新密碼。若欄位留空，會保留已儲存的密碼；點擊 **移除** 則會刪除密碼。

## 限制

- 網路攝影機的聲音不會被轉送。若需要聲音，請在無人機上加裝麥克風：請參閱[音訊](https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/audio/)。
- 攝影機不會自動搜尋。您需要輸入位址或選擇攝影機型號。
- 僅支援 RTSP 攝影機。若攝影機以其他方式傳送，請使用[自訂管道](https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/custom-pipeline/)。

## 相關連結

- [攝影機設定](https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/)
- [兩台攝影機：RC 切換與雙路串流](https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/multi-camera/)
- [錄製與飛行回放](https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/recordings/)
- [疑難排解：地面站沒有視訊](https://docs.uavmatrix.com/zh-tw/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/zh-tw/uavcast-pro/camera/network-camera/

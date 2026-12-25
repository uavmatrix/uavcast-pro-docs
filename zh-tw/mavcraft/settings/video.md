# 影片

> 在 MavCraft GCS 中設定無人機影像：尋找相機，或輸入 RTSP、UDP 或 MJPEG 位址，將 HUD 疊加在影像上，選擇解碼器並錄製到硬碟。

右側邊緣的**影片**分頁用來設定影像的來源，以及影像如何顯示與錄製。若要將影像轉送給觀看者，請參閱[開始直播](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/go-live/)與 [HUD 輸出](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/hud-output/)。

## 來源

![來源區段：位址欄位填有 udp://0.0.0.0:5600，並有顯示與停止按鈕，狀態為：影片已關閉](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/video-source.webp)

輸入或貼上串流的位址，然後點選 **顯示**。**狀態** 會告訴您目前的情況。

如果您不知道位址，請使用下一個區段中的 **尋找影片來源**。

```text
udp://0.0.0.0:5600                        透過 RTP 傳送的 H.264 或 H.265，送到本機的 5600 連接埠
udp://239.255.0.1:5600                    同上，來自多點傳送群組
rtsp://192.168.1.20:8554/main             RTSP 攝影機或伺服器
rtsp://user:password@192.168.1.20/stream  需要登入的 RTSP 攝影機
http://192.168.1.20:8080/video            網頁中的 MJPEG
```

若無人機搭載 UAVcast-Pro 並透過[直接連線](https://docs.uavmatrix.com/zh-tw/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g)，則不需要位址，影像會自動開始。

## 可用來源

![可用來源區段：尚未找到影像，並有尋找影片來源按鈕、USB 擷取裝置按鈕，以及自動開始影片已開啟](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/video-sources.webp)

- **尋找影片來源** 會在網路上尋找串流並列出。點選其中一個即可顯示，或將它加入為另一個串流。
- **USB 擷取裝置** 會列出這台電腦上的網路攝影機與 HDMI 擷取裝置，例如類比或數位 FPV 眼鏡的接收器。
- **自動開始影片** 會顯示它找到的第一個串流：UDP 5600 到 5602 上的串流、載具上 RTSP 的串流，或由載具相機宣告的串流。

## 顯示

![顯示區段：HUD 疊加設為完整、跟隨目前載具已開啟、同時最多視訊串流數為 6、主畫面為地圖、長寬比為自動，以及影片音量](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/video-display.webp)

- **HUD 疊加：** 影像上方的儀表。可選擇 **完整**、**精簡** 或 **關閉**。
- **跟隨目前載具：** 當您切換到另一台載具時，影像會切換到該載具的相機。
- **同時最多視訊串流：** 可同時播放的影像卡片數量。在較慢的電腦上請調低。
- **主畫面：** 決定地圖或影像要佔滿視窗。在小的那個上按兩下即可互換。
- **長寬比：** 請保持在 **自動**，除非畫面看起來變形。
- **影片音量：** 使用該影片上的喇叭按鈕，即可開啟單一影片的聲音。

## 解碼

![解碼區段：影片解碼器為自動，低延遲模式已開啟](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/video-decoding.webp)

- **影片解碼器：** **自動** 會在可行時使用顯示卡，否則使用軟體。只有在畫面損壞或凍結時，才需要選擇其他解碼器。
- **低延遲模式：** 會略過延遲的影格，以取得最短的延遲。若您只是觀看或錄影，想要更流暢的畫面並可接受稍多的延遲，請將它關閉。

## 本機影片儲存

![本機影片儲存區段：錄影檔格式為 MP4、自動刪除已儲存的錄影為關閉，以及最大儲存用量 20 GB](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/video-storage.webp)

- **錄影檔格式：** MP4 可在各種播放器中播放，並可搭配飛行紀錄重播。若應用程式或電腦在錄影中途停止，MKV 仍會保留已錄製的內容。H.265 串流一律會儲存為 MKV。
- **自動刪除已儲存的錄影：** 開啟時，當資料夾大小超過**最大儲存用量**後，新的錄影會刪除最舊的錄影。

請從影片的右鍵選單開始錄影。

影像在您開始之前是關閉的。[示範](https://docs.uavmatrix.com/zh-tw/mavcraft/connections/#demo)會顯示模擬的相機。

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/settings/video/

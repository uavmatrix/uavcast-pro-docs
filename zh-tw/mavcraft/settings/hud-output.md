# HUD 輸出

> 使用 MavCraft GCS 的 HUD 輸出，透過 RTSP 或 RTP/UDP 分享帶有 HUD 的影像，或將其錄下來。提供 OBS、VLC、ffplay 與 QGroundControl 的複製貼上範例。

**HUD 輸出**會把帶有 HUD 的影像傳送給這台電腦或您網路上的其他程式，也可以錄下來。若要串流到 YouTube 或其他網際網路上的服務，請改用[開始直播](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/go-live/)。

在右側邊緣開啟 **影片** 分頁，然後開啟 **HUD 輸出** 區段。

## 開始輸出

![HUD 輸出區段：傳送設為影像 + HUD、RTSP 伺服器已開啟、連接埠 8554、誰可以觀看設為本電腦，連結為 rtsp://127.0.0.1:8554/hud 並附有複製按鈕、RTP/UDP 關閉、錄影關閉，以及尺寸、影格率、位元率、HUD 樣式和開始 HUD 輸出按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/video-hud-out.webp)

1. 選擇要 **傳送** 的內容：**影像 + HUD**、**僅 HUD** 或 **僅影像**。

2. 開啟一種或多種輸出方式：

   - **RTSP 伺服器：** 其他程式會開啟一個連結。這是最簡單的方式。
   - **RTP/UDP：** MavCraft 會將影像傳送到一個位址與連接埠。
   - **錄影：** 將檔案儲存在您的「影片」資料夾。

3. 點選 **開始 HUD 輸出**。

4. 使用旁邊的按鈕複製連結，並貼到其他程式中。

> **誰可以觀看**
>
> **本電腦** 會讓連結只供這台電腦上的程式使用。**其他電腦** 則會顯示含有這台電腦網路位址的連結。串流沒有密碼，因此任何能連到這台電腦的人都可以觀看。

## 在其他程式中開啟

**OBS Studio**

1. 在 **Sources** 中點選 **+**，然後選擇 **Media Source**。
2. 取消勾選 **Local File**。
3. 將連結貼到 **Input**。

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

選擇 **Media › Open Network Stream** 並貼上連結，或在終端機中啟動 VLC 並設定較短的延遲：

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

在 MavCraft 中開啟 **RTP/UDP**，並將 **傳送至** 設為另一台電腦的位址與連接埠 5600，例如 `192.168.1.30:5600`。在 QGroundControl 中開啟 **Application Settings › Video**，將 **Source** 設為 **UDP h.264 Video Stream**，並使用連接埠 5600。

在另一台電腦上，請將 `127.0.0.1` 換成您在選擇 **其他電腦** 並開始輸出後，MavCraft 顯示的位址。

## RTP/UDP 細節

串流為 RTP 上的 H.264，payload type 為 96。VLC 無法只靠位址開啟它。在 MavCraft 傳送期間點選 **複製 VLC 用的 SDP**，將文字存成 `hud.sdp`，然後在 VLC 中開啟該檔案。

接收端的 GStreamer 範例：

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## 需要注意的事項

- **僅影像** 會原樣轉送相機的串流，不會重新編碼。它需要主畫面中有 RTSP 或 RTP/UDP 串流。
- HUD 輸出與[開始直播](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/go-live/)可以同時執行。
- 主要影像上的 **OUT** 標記表示輸出已開啟。
- 錄影會使用 [影片 › 本機影片儲存](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/video/#storage) 下設定的格式與大小上限。

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/settings/hud-output/

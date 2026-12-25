# 開始直播

> 在哪裡找到 YouTube 串流金鑰、如何貼到 MavCraft GCS，以及如何開始直播並讓 HUD 疊加在影像上。也說明 Twitch、Facebook、任何 RTMP 伺服器與 SRT。

**開始直播**會把無人機的影像（上面疊加 HUD）直接從 MavCraft 傳送到 YouTube、Twitch、Facebook、您自己的伺服器或廣播接收端。您不需要 OBS 或其他程式。

在右側邊緣開啟 **影片** 分頁，然後開啟 **開始直播** 區段。

## 串流到 YouTube

您需要從 YouTube 取得一樣東西：您的 **串流金鑰**。它會告訴 YouTube 這段影像屬於哪一個頻道。

### 1. 複製串流金鑰

*YouTube Studio 示意圖：1 右上角的 Create 按鈕及其選單中的 Go live，2 左側選單中的 Stream，3 Stream key 欄位及旁邊的 Copy 按鈕。*

*示意圖 串流金鑰在 YouTube Studio 中的位置。*

1. 在 MavCraft 中，於 **開始直播** 區段點選 **開啟 YouTube Studio**，然後登入您的頻道。
2. 點選右上角的 **Create**，然後點選 **Go live**。
3. 點選左側選單的 **Stream**。第一次使用時，點選 **Create stream**，並為它取一個標題。
4. 在 **Stream key** 旁邊點選 **Copy**。

在該頁面上不需要串流網址。MavCraft 已經知道 YouTube 的位址，並會以加密方式傳送影像。

> **第一次在這個頻道直播？**
>
> YouTube 可能需要 **最多 24 小時** 才會開啟直播功能，而且頻道必須完成驗證。請在需要使用的前一天先完成設定。請參閱 YouTube 說明中的 [開始使用直播](https://support.google.com/youtube/answer/2474026)。

### 2. 貼到 MavCraft 並開始直播

![「開始直播」區段的五個編號標記：串流至設為 YouTube、串流金鑰欄位以圓點表示已填入、傳送設為影像 + HUD、位元率，以及橘色的開始直播按鈕](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/golive-youtube.webp)

1. 將 **串流至** 設為 **YouTube**。
2. 將金鑰貼到 **串流金鑰** 欄位，然後按下 **Enter**。金鑰會儲存在這台電腦的鑰匙圈中，因此只需要做一次。
3. 選擇要 **傳送** 的內容。通常使用 **影像 + HUD**。
4. 第一次嘗試時，請維持目前的尺寸與位元率。請參閱 [影像品質](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/go-live/#quality)。
5. 點選 **開始直播**。

### 3. 確認已在直播

![直播中的「開始直播」區段底部：有停止串流按鈕，以及一行資訊，包含紅點、直播中、1280×720、30 fps、4.1 Mbit/s、GPU 編碼器、聲音開啟](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/golive-live.webp)

按鈕下方的那一行會在 YouTube 接受影像後顯示 **直播中**。這需要幾秒鐘。

頂端列在每個頁面上都會顯示一個紅色的 **直播中** 標籤，並附上已直播的時間，讓您不會忘記正在直播。點選它即可回到這些設定。

![頂端列中的直播中標籤，顯示直播時間](data:image/webp;base64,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)

YouTube Studio 會在幾秒鐘後顯示畫面。如果您的串流未開啟 **auto-start**，也請在 YouTube Studio 中按下 **Go live**。

完成後，請在 MavCraft 中點選 **停止串流**。

> **先用私人模式試播**
>
> 測試前，請在 YouTube Studio 中將直播設為 **Private** 或 **Unlisted**。觀看者會看到 HUD 顯示的所有內容。

> **請保密串流金鑰**
>
> 任何擁有您金鑰的人都可以串流到您的頻道。MavCraft 不會顯示已儲存的金鑰，也絕不會寫入設定檔或記錄檔。如果金鑰外洩（例如出現在截圖中），請在 YouTube Studio 中點選金鑰旁的 **Reset**，然後在 MavCraft 中貼上新的金鑰。

## Twitch、Facebook 及其他 RTMP 伺服器

![「開始直播」區段，串流至設為 RTMP，伺服器位址為 rtmps://live.example.com/app，串流金鑰以圓點表示](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/golive-rtmp.webp)

1. 將 **串流至** 設為 **RTMP**。
2. 輸入下表中的 **伺服器** 位址。
3. 貼上 **串流金鑰**，然後按下 **Enter**。
4. 點選 **開始直播**。

如果您拿到的是一個長位址，且金鑰放在最後面，請將整段都貼到 **伺服器** 欄位。MavCraft 會把金鑰移到它自己的欄位。

| 服務 | 伺服器 | 在哪裡找到金鑰 |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream，**Primary Stream key** |
| Facebook | 金鑰旁顯示的 **Server URL** | Live Producer › Streaming software |
| Vimeo、Wowza 及其他 | 活動設定中的 RTMP 或 RTMPS 位址 | 同一頁面 |
| 您自己的 MediaMTX 或 nginx-rtmp 伺服器 | `rtmp://192.168.1.10/live` | 任意名稱，例如 `drone` |

服務有提供時，請選擇以 `rtmps://` 開頭的位址。這樣影像在傳輸過程中就會被加密。

## SRT，適用於指揮中心或廣播端

SRT 會重新傳送遺失的影像，因此在網路不佳時，比 RTMP 更能應付。接收端有要求時再使用它。

![「開始直播」區段，串流至設為 SRT：伺服器 203.0.113.5:9000，串流 ID 與通關密碼以圓點表示，延遲為 200 ms](https://docs.uavmatrix.com/zh-tw/img/mavcraft/settings/golive-srt.webp)

1. 將 **串流至** 設為 **SRT**。
2. 在 **伺服器** 中輸入接收端的主機與連接埠，例如 `203.0.113.5:9000`。
3. 如果接收端有提供，請填入 **串流 ID** 與 **通關密碼**。通關密碼長度為 10 到 79 個字元，並用來加密串流。
4. 設定 **延遲**。建議設為與接收端之間來回時間的約四倍，網路不佳時可再增加。200 ms 是不錯的起點。
5. 點選 **開始直播**。

您也可以將完整的 SRT 位址貼到 **伺服器** 欄位。MavCraft 會從中自動填入其他欄位：

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

若要在您自己的網路上使用 [MediaMTX](https://mediamtx.org/) 測試，請將伺服器設為 `192.168.1.10:8890`，串流 ID 設為 `publish:drone`。接著在瀏覽器中開啟 `http://192.168.1.10:8888/drone` 即可觀看。

## 影像品質

| 您的網路連線 | 尺寸 | 影格率 | 位元率 |
| --- | --- | --- | --- |
| 較弱的 4G，上傳約 3 Mbit/s | 480p | 25 | 1500 kbit/s |
| 一般 4G 或 5G，上傳 6 Mbit/s 以上 | 720p | 30 | 4000 kbit/s（預設值） |
| 快速網路，上傳 12 Mbit/s 以上 | 1080p | 30 | 8000 kbit/s |

這些是很好的起點。您的上傳速度最好約為位元率的一點五倍，因為網路連線並不會一直穩定。YouTube 也有自己的 [建議位元率](https://support.google.com/youtube/answer/2853702) 清單。

- **傳送：** **影像 + HUD** 會將儀表繪製在影像上。**僅 HUD** 只傳送儀表，不含相機畫面。**僅影像** 會原樣轉送相機本身的串流，幾乎不佔用 CPU。
- **HUD：** 串流中要顯示 **完整** 或 **精簡** 的儀表。這不會改變您自己的螢幕。
- **聲音：** 傳送主要影片的聲音，即使您自己的喇叭是關閉的。直播中也可以切換。

直播中其他設定會被鎖定。若要變更，請先停止串流。

## 無法運作時

| 訊息 | 處理方式 |
| --- | --- |
| **等待影像** | 主要影像尚未播放。請在 [影片 › 來源](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/video/#source) 下開始播放。 |
| **伺服器拒絕了串流。請檢查串流金鑰** | 請重新複製金鑰。請確認這是此頻道的金鑰，而且尚未被重設。 |
| **伺服器一直中斷連線** | 金鑰錯誤，或此頻道尚未開啟直播功能。 |
| **找不到伺服器名稱**，或 **無法連線到伺服器** | 請檢查伺服器位址，以及這台電腦的網路連線。部分公司網路會封鎖連接埠 1935（RTMP）。請試試 `rtmps://` 位址。 |
| **網路連線跟不上** | 請先降低 **位元率**，再降低 **尺寸**。 |
| **這台電腦處理串流的速度不夠快** | 請降低 **尺寸** 或 **影格率**，或改用 **僅影像**。 |
| **接收端沒有回應**（SRT） | 請檢查位址，並確認接收端正在執行，且正在該 UDP 連接埠上監聽。 |
| **通關密碼錯誤，或只有一方使用通關密碼**（SRT） | 請在兩端輸入相同的通關密碼，或兩端都留空。 |
| **重新連線中** | 連線已中斷。MavCraft 會自動持續嘗試。 |

當您串流[示範](https://docs.uavmatrix.com/zh-tw/mavcraft/connections/#demo)時，HUD 會加上 **DEMO** 標記，免得有人誤以為是真實飛行。

若要將畫面傳送給您網路上的其他程式，請參閱 [HUD 輸出](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/hud-output/)。

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/settings/go-live/

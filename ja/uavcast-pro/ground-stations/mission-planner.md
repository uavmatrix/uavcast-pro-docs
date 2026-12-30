# Mission Planner

> Mission Planner を UAVcast-Pro のドローンに接続します。UDP 14550 の MAVLink、GStreamer ソースで HUD に表示するライブ H.264 映像、Windows ファイアウォール、2 台目のカメラ、よくあるエラーを説明します。

Mission Planner は、UDP ポート 14550 で UAVcast-Pro のテレメトリを受信し、ポート 5600 の GStreamer ソースを通じて、ライブ映像を HUD に表示します。テレメトリは 1 回のクリックで接続できます。映像には、パイプラインを 1 度貼り付ける必要があります。その設定は Mission Planner が記憶します。

## 始める前に

- ドローンの [グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) に、この PC の IP アドレス（4G の場合は VPN アドレス）を送信先として追加し、**テレメトリを有効にする** をオンにします。映像も使う場合は **映像を有効にする** もオンにします。
- 「**カメラ → カメラ設定**」で、カメラの配信が有効になっていること。
- Windows の最新の Mission Planner。この PC の IP は、コマンド プロンプトで `ipconfig` を実行して確認します。

## テレメトリの接続

1. Mission Planner の右上で、接続のドロップダウンから **UDP** を選びます。ボーレートは無視されます。
2. **Connect** を選択します。
3. 待ち受けポートを尋ねられたら、`14550` のまま（またはドローンで設定した **テレメトリーポート**）にして、**OK** を選択します。
4. Mission Planner がパラメーターをダウンロードし、ドローンが地図に表示されます。

![UDP で接続された Mission Planner の Flight Data 画面。右上の接続ボックスに UDP、リンク UDP14550-1-QUADRO、DISCONNECT ボタンが表示され、HUD には DISARMED、Unhealthy AHRS、GPS: No Fix が表示されている](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*接続されました。右上のボックスに UDP とリンク UDP14550-1-QUADRO が表示され、ボタンは DISCONNECT に変わっています。GPS のない作業台のセットアップなので、HUD には DISARMED、Unhealthy AHRS、GPS: No Fix が表示されています。*

## HUD に映像を表示する

1. HUD（人工水平儀）を右クリックし、**Video → Set GStreamer Source** を選択します。

2. 次のパイプラインを貼り付け、**OK** を選択します:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. 数秒で映像が HUD の背景に置き換わります。飛行データは映像の上に表示されたままです。

*Mission Planner の図：HUD の右クリックメニューで Video が選ばれ、そのサブメニューに Set GStreamer Source があります。*

*図 Mission Planner を簡略化した図。(1) HUD を右クリック、(2) Video、(3) Set GStreamer Source を選び、パイプラインを貼り付けます。*

Mission Planner は、HUD 用に独自の GStreamer を使います。そのため、この用途では [Windows の GStreamer](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/) の個別インストールは不要です。Mission Planner が GStreamer のダウンロードを提案したら、そのまま進めてください。

パイプラインの末尾は、示したとおりに残してください。Mission Planner が映像を描画するには、`video/x-raw,format=BGRA ! appsink name=outsink` が必要です。変更するのはポートだけです。

### 遅延を減らす

`rtpjitterbuffer` は、遅れて届くパケットを滑らかにしますが、約 200 ms の遅延を伴います。電波の良い回線では、これを減らせます。

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

電波の弱い 4G では、既定のジッターバッファーのままにしてください。映像の乱れが少なくなります。

## Windows ファイアウォールで Mission Planner を許可する

Mission Planner が初めてネットワークで待ち受けると、Windows が尋ねます。**Private** と **Public** のネットワークの両方で許可してください。ZeroTier や Tailscale のアダプターは **Public** に分類されることが多いため、Private だけにチェックを入れると VPN がブロックされます。

通知を閉じてしまった場合は、管理者権限の PowerShell でポートを開いてください。

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## 2 台目のカメラ（デュアルストリーム）

[デュアルストリーム](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)をオンにすると、カメラ 2 は **映像ポート (カメラ 2)** に送られます。既定値は `5601` です。Mission Planner の HUD に表示できるソースは 1 つです。カメラ 2 が必要なときは、HUD のソースをポート 5601 に切り替えるか、別の GStreamer ウィンドウでカメラ 2 を見てください。[Windows の GStreamer](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/)を参照してください。

音声（映像ポート + 2）は、Mission Planner では無視されます。GStreamer で再生してください。

## よくある問題

| 症状 | 原因と対処 |
| --- | --- |
| Wi-Fi では接続できるが、4G では何も届かない | 送信先が LAN の IP になっています。この PC の VPN IP を使ってください。 |
| *No heartbeat packets received* | ドローンがこの PC に送信していません。IP が正しくない、**テレメトリを有効にする** がオフ、またはファイアウォールが UDP 14550 をブロックしています。 |
| テレメトリは届くが、HUD が黒いまま | この送信先で **映像を有効にする** がオフか、カメラが動作していないか、UDP 5600 がブロックされています。[Windows の GStreamer](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/) で確認してください。 |
| 映像が止まる、または灰色に乱れる | パケット損失です。ドローン側でビットレートを下げ、**配信の回復速度** を 15〜30 フレームに設定してください。 |
| 別のプログラムを開くと映像が止まる | UDP ポートで待ち受けられるのは 1 つのプログラムだけです。5600 を使っている GStreamer のウィンドウまたは QGroundControl を閉じてください。 |

ほかの確認方法: [QGroundControl や Mission Planner で映像が表示されない](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/)と[地上局にテレメトリが届かない](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/)。

Source: https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/mission-planner/

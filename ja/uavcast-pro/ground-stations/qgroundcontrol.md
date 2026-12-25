# QGroundControl

> Windows、macOS、Linux の QGroundControl で、UAVcast-Pro のテレメトリとライブ H.264 映像を受信します。UDP 14550 の自動接続、UDP h.264 の映像ソース（ポート 5600）、低遅延モード、対処法を説明します。

QGroundControl は既定で UDP ポート 14550 の MAVLink を待ち受けるため、UAVcast-Pro のドローンはテレメトリが届くとすぐに表示されます。映像は、映像ソースを一度だけ **UDP h.264 Video Stream** に、ポート 5600 で設定します。QGroundControl には GStreamer が組み込まれているため、ほかにインストールするものはありません。Windows、macOS、Linux で同じように動作します。タブレットの場合は [Android](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/android/) を参照してください。

## 始める前に

- ドローンの [グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) に、このコンピューターの IP アドレス（4G の場合は VPN アドレス）を送信先として追加し、**テレメトリを有効にする** をオンにします。映像も使う場合は **映像を有効にする** もオンにします。
- 「**カメラ → カメラ設定**」で、カメラの配信が有効になっていること。
- [qgroundcontrol.com](https://qgroundcontrol.com/) の QGroundControl。

## テレメトリ

QGroundControl を起動します。最初のパケットが届いてから数秒で機体が表示され、ツールバーに飛行モードとバッテリーが表示されます。

![ArduPilot の機体に接続された QGroundControl の Fly ビュー。ツールバーに Not Ready と Stabilize、地図上に 5 つのウェイポイントのミッション、機体の No GPS Lock for Vehicle、左下の映像ウィンドウに WAITING FOR VIDEO が表示されている](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*テレメトリが動作しています。ツールバーに機体の状態と飛行モード（Not Ready、Stabilize）が表示されています。GPS のない作業台のセットアップなので、No GPS Lock for Vehicle と表示されています。映像ウィンドウ（左下）は、下の手順で映像を設定するまで WAITING FOR VIDEO と表示されます。*

何も表示されない場合は、自動 UDP 接続がオンになっているか確認してください: **Q** アイコン → **Application Settings**、次に **AutoConnect to the following devices** → **UDP** にチェック（既定）。QGroundControl のバージョンによっては、AutoConnect の一覧は **Comm Links** ページか **General** ページにあります。ドローンで 14550 以外の **テレメトリーポート** を設定している場合は、代わりにリンクを追加します: **Application Settings** → **Comm Links** → **Add** の順に選び、**UDP** と設定したポートを入力して、**Connect** を選択します。

## 映像

1. 左上の **Q** アイコンをクリックして **Application Settings** を選択します。
2. **Video** ページを開きます。古いバージョンでは、映像は **General** ページの **Video** セクションにあります。
3. **Source** を **UDP h.264 Video Stream** に設定します。
4. UDP アドレスを確認します。既定の `0.0.0.0:5600` はポート 5600 で待ち受けます。これはドローンの既定の **映像ポート** と一致します。ドローンで **映像ポート** を変更した場合は、ここでもそのポートを使ってください。新しいバージョンでは、欄の名前は **UDP URL** です。古いバージョンでは **UDP Port** の番号が表示されます。
5. **Fly** ビューに戻ります。隅の小さなウィンドウに映像が表示されます。それをクリックすると、映像と地図が入れ替わります。

*QGroundControl のアプリケーション設定の図：映像のページで、ソースが UDP h.264 Video Stream に設定され、UDP アドレスは 0.0.0.0:5600、Low Latency Mode が選ばれています。*

*図 QGroundControl を簡略化した図。(1) Q アイコン → Application Settings、(2) Video、(3) Source で UDP h.264 Video Stream、(4) ポート 5600 の UDP URL。*

### 低遅延モード

同じ映像設定で **Low Latency Mode** をオンにします。QGroundControl は、遅れたフレームをバッファリングせずに破棄するため、電波の良い回線では遅延がはっきり減ります。電波の弱い 4G では、映像がカクつくことがあります。その場合は、オフに戻してください。

## ファイアウォール

- **Windows**: Windows が尋ねたら、**Private** と **Public** のネットワークで QGroundControl を許可してください。VPN アダプター（ZeroTier、Tailscale）は Public に分類されることが多いです。手動でポートを開くには、[Mission Planner の Windows ファイアウォール](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall)を参照してください。同じルールが適用されます。
- **macOS**: macOS が尋ねたら、QGroundControl の受信接続を許可してください。
- **Linux**: `ufw` が有効な場合は、`sudo ufw allow 14550/udp` と `sudo ufw allow 5600:5602/udp` を実行してください。

## 2 台目のカメラと音声

QGroundControl が再生できる映像ストリームは 1 つです。[デュアルストリーム](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)をオンにすると、カメラ 2 はポート 5601 に送られます。見るには、UDP ポートを `5601` に変更するか、QGroundControl の横にある GStreamer ウィンドウでカメラ 2 を開いてください（[Windows](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/)、[Linux](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-linux/)、[macOS](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-macos/)）。

QGroundControl は音声を無視します。映像ポート + 2（`5602`）で、GStreamer を使って再生してください。

## よくある問題

| 症状 | 原因と対処 |
| --- | --- |
| *Waiting For Vehicle Connection* | このコンピューターにテレメトリが届いていません。送信先 IP（4G の場合は VPN IP）、**テレメトリを有効にする**、ファイアウォールを確認してください。 |
| テレメトリは届くが、映像ウィンドウに映像がないと表示される | **映像を有効にする** がオフ、カメラが動作していない、ソースが **UDP h.264 Video Stream** になっていない、または UDP 5600 がブロックされています。 |
| 4G で映像が表示された後に止まる | パケット損失です。ドローン側でビットレートを下げ、**配信の回復速度** を 15〜30 フレームに設定して、**Low Latency Mode** をオフにしてください。 |
| 機体が 2 つ表示される | 2 つの送信先がこのコンピューターを指しているか、2 つ目のリンクが自動接続を重複させています。どちらかを削除してください。 |
| GStreamer のテストを始めると映像が止まる | UDP ポートで待ち受けられるのは 1 つのプログラムだけです。どちらか一方を閉じてください。 |

ほかの確認方法: [QGroundControl や Mission Planner で映像が表示されない](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/)。

Source: https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/qgroundcontrol/

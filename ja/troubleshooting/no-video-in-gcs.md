# QGroundControl や Mission Planner で映像が出ない

> テレメトリは届くのに QGroundControl や Mission Planner の映像が真っ黒？ カメラ、映像を有効にする設定、送信先の IP、UDP 5600、GCS の設定を確認します。

テレメトリは届いてドローンが地図に表示されるのに、映像のエリアが真っ黒のままか、QGroundControl の映像ウィンドウに **WAITING FOR VIDEO** と表示されます。順番に確認してください。多くの場合は確認 2 か 3 で解決します。

![ArduPilot 機に接続された QGroundControl の Fly view。ツールバーには Not Ready と Stabilize、地図には 5 つのウェイポイントのミッション、機体には No GPS Lock for Vehicle、左下の映像ウィンドウには WAITING FOR VIDEO と表示されている](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*QGroundControl で見える症状：テレメトリは届いています（ツールバーに Not Ready と Stabilize、この試験環境には GPS がないため No GPS Lock）。それでも左下の映像ウィンドウには WAITING FOR VIDEO と表示されています。*

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| GCS と UAVcast-Pro のライブプレビューの両方で映像が真っ黒 | ドローン側でカメラが動いていない | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-1) |
| ライブプレビューは映るが、グラウンドステーションは真っ黒のまま | そのグラウンドステーションで映像を有効にする設定がオフ、または IP が間違っている | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-2) |
| 自宅の Wi-Fi では動いたが、4G では真っ黒 | 送信先がローカルの IP になっていて、VPN の IP ではない | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-2) |
| すべて正しく見えるのに、Windows で真っ黒のまま | ファイアウォールが UDP ポート 5600 の受信をブロックしている | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl では映像が出るが、Mission Planner では出ない | Mission Planner に GStreamer のソースが設定されていない | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-4) |

## 確認 1：カメラがドローン上で配信しているか確認する

ドローンが映像を出していない場合は、グラウンドステーションの設定をいくら変えても効果はありません。

1. UAVcast-Pro の Web 画面を開き、**Camera → Camera settings** に進みます。
2. **Enable Camera?** が **Yes** になっていて、**Select Camera** でカメラが選ばれていることを確認します。
3. ダッシュボードの **Video** の行が **Running** になっているか確認します。止まっている場合は、カメラのページで **Start** を押してください（カメラが動いている間、ボタンには **Restart** と表示されます）。
4. **Enable Live Preview?** をオンにして、**Live Preview** を確認します。映像が映ればカメラは動いているので、確認 2 へ進めます。
5. **Select Camera** に **No cameras available** と表示される場合は、[カメラが検出されない](https://docs.uavmatrix.com/ja/troubleshooting/camera-not-detected/) へ進んでください。

![CAM 1 が有効で、Live Preview のパネルに No Video Available と表示されている UAVcast-Pro のカメラ設定ページ](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*CAM 1 を有効にした Camera → Camera settings。Enable Live Preview? にチェックを入れるまで、Live Preview には No Video Available と表示されます。*

> **プレビューはグラウンドステーションへの配信ではありません**
>
> ブラウザーのプレビューは、内蔵のメディアサーバー（ポート 8889 の WebRTC）を経由します。グラウンドステーションは、UDP で別の H.264 ストリームを受け取ります。プレビューが映ることは、カメラが動いていることの証明にはなりますが、UDP のストリームがノートパソコンに届いていることの証明にはなりません。

カメラのページの **Action Logs** に、カメラが解像度に対応していないと表示される場合は、**Resolution** で別の値を選んでください。UAVcast-Pro は対応する最大のサイズに切り替え、使ったサイズをログに記録します。

## 確認 2：グラウンドステーションの送信先を確認する

UAVcast-Pro は、映像が有効になっている送信先にだけ映像を送ります。テレメトリと映像には別々のスイッチがあり、**新しい送信先では両方ともオフ**になっています。

1. **Ground Control Stations** を開き、グラウンドステーションのソフトを動かしているコンピューターのカードを探します。
2. **Enable Endpoint** と **Enable Video** の両方がオンになっていることを確認します。
3. **Destination IP or Host** を確認します。ドローン側から見た、グラウンドステーションのコンピューターの IPv4 アドレスである必要があります。ホスト名は受け付けられません。
4. **Video Port** が `5600`、またはグラウンドステーションが待ち受けているポートになっていることを確認します。
5. 項目は、フィールドを離れるか Enter を押したときに保存されます。緑のチェックマークが表示されれば保存されています。

![Video Port が 5600 で、Enable Video のスイッチがオンになっている](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Ground Control Stations。Enable Video がオンで、Video Port が 5600 の送信先。*

> **4G で飛ばす場合は VPN の IP を使う**
>
> セルラー回線では、ドローンはノートパソコンのローカルのアドレス（`192.168.1.20` など）に届きません。Fleet Manager の VPN、Tailscale、または ZeroTier で、ノートパソコンに割り当てられたアドレスを使ってください。Windows では `ipconfig` を実行して、Tailscale または ZeroTier のアダプターを探します。

Fleet Manager を使っていますか？ ストリームバインディングを追加すると送信先が自動で作られ、同じグラウンドステーションに接続する機体ごとに別のポートが割り当てられます。5600 ではなく、バインディングに表示される映像ポートを確認してください。[ストリームバインディング](https://docs.uavmatrix.com/ja/fleet-manager/network/stream-bindings/) をご覧ください。

## 確認 3：ファイアウォールで UDP 5600 を許可する

映像は、受信する UDP の通信として届きます。Windows ではこれがデフォルトでブロックされます。テレメトリはグラウンドステーションの例外設定によって届いている場合でも、映像はブロックされたままのことがあります。

**Windows**

**管理者として PowerShell を開き**、次のコマンドを実行します。

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

ZeroTier と Tailscale のアダプターは、多くの場合 *Public* のネットワークに分類されます。この方法で作成したルールは、すべてのプロファイルに適用されます。

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

macOS のファイアウォールは、承認したアプリの受信 UDP を許可します。QGroundControl を初めて起動したときに *Deny* を選んだ場合は、**System Settings → Network → Firewall → Options** で再度許可してください。

## 確認 4：グラウンドステーションで映像を設定する

**QGroundControl**

1. 「Q」アイコンをクリックし、**Application Settings** を選びます。
2. 映像の設定を開きます（**Video**。古いバージョンでは **General → Video**）。
3. **Source** を **UDP h.264 Video Stream** に設定し、UDP のアドレスがポート `5600` を使っていることを確認します（新しいバージョンでは **UDP URL** が `0.0.0.0:5600`、古いバージョンでは **UDP Port** が `5600`）。
4. Fly view に戻ります。数秒以内に映像のタイルに映像が表示されるはずです。

**Mission Planner**

Mission Planner は HUD に映像を表示します。黒いままの場合は、ソースを手動で設定します。

1. HUD を右クリックし、**Video → Set GStreamer Source** を選びます。
2. 次のパイプラインを貼り付けて、確定します。

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## 確認 5：グラウンドステーションを使わずにストリームをテストする

グラウンドステーションのソフトを使わずに確認します。映像のウィンドウが開けば、ドローン、ネットワーク、ファイアウォールは問題なく、原因はグラウンドステーションの設定にあります。

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows では Complete を選ぶ**
>
> GStreamer（MSVC 64 ビットのランタイム）をインストールするときは、**Complete** を選んでください。**Typical** では H.264 のデコーダーが含まれず、コマンドが `no element "avdec_h264"` で失敗します。

グラウンドステーションを再び開く前に、テストを終了してください。ポート 5600 を待ち受けられるのは、一度に 1 つのプログラムだけです。受信側の設定手順は、[Mission Planner](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/mission-planner/)、[QGroundControl](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/qgroundcontrol/)、そして [Windows](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/)、[Linux](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-linux/)、[macOS](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-macos/) の GStreamer のページをご覧ください。

> **映像は出ているが、4G でカクつく場合**
>
> [映像がカクつく、または遅延する](https://docs.uavmatrix.com/ja/troubleshooting/choppy-or-delayed-video/) をご覧ください。

## それでも映像が出ない場合

ログの一覧で **Camera Server** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)し、UAVcast-Pro のバージョン、カメラの機種、使用しているグラウンドステーションを添えて **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[カメラ設定](https://docs.uavmatrix.com/ja/uavcast-pro/camera/) · [Ground Control Stations](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/

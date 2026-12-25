# クイックスタート

> MAVLink のフライトコントローラーを UAVcast-Pro に接続し、まずローカルネットワークで、次に 4G/LTE 経由で、Mission Planner や QGroundControl にテレメトリと映像を表示します。

このガイドでは、UAVcast-Pro がインストールされたドローンで、Mission Planner または QGroundControl にライブのテレメトリと映像を表示するまでの手順を説明します。まずはトラブルの原因が少ないローカルネットワークで行い、その後に 4G/LTE へ切り替えます。ローカルネットワークでの作業は約 10 分です。

## 始める前に

- UAVcast-Pro がインストールされ、デバイスが再起動済みであること。[インストール](https://docs.uavmatrix.com/ja/get-started/installation/)を参照してください。
- ライセンスキーがあること。[ライセンスとアクティベーション](https://docs.uavmatrix.com/ja/get-started/license-activation/)を参照してください。
- フライトコントローラーが、USB または TELEM ポートでコンパニオンコンピューターに接続され、電源が入っていること。
- カメラが接続されていること（任意）。
- Mission Planner または QGroundControl を入れたノートパソコンが、ドローンと**同じネットワーク**に接続されていること。ノートパソコンの IP アドレスをメモしてください（Windows では `ipconfig`、Linux では `ip a`、macOS では「**システム設定 → ネットワーク**」）。

## 1. ライセンスをアクティベートする

> ドローンをアクティベートするには UAVcast-Pro のライセンスが必要です。UAVmatrix ストアで購入してください。
>
> [UAVcast-Pro を購入](https://uavmatrix.com/ja/checkout) · [プランと料金を見る](https://uavmatrix.com/ja/products)

1. ブラウザーで `http://<drone-ip>` を開きます。「**アプリケーション**」ページが表示されます。
2. 「**ライセンスキーを入力**」欄にキーを貼り付け、「**検証**」を選択します。

サイドバーが使えるようになります。次に「**ユーザー**」へ進み、「**ユーザーを追加**」を選択して管理者アカウントを作成してください。これで、ネットワーク上のだれもが Web 画面を操作できる状態を避けられます。

## 2. フライトコントローラーを接続する

1. 「**フライトコントローラー → 接続**」へ移動します。
2. 「**リンクの種類**」で、配線に合わせて「**USB**」または「**UART / Serial**」を選択します。
3. 「**ポート**」と「**ボーレート**」は「**自動**」のままにします。
4. ステータスパネルに「**リンク停止**」と表示されている場合は、「**接続**」を選択します。
5. 状態が「**接続済み**」に変わるまで待ちます。「**MAVLink 情報**」に機体の種類、飛行モード、GPS、バッテリーの情報が表示され、上部バーに「**FC 接続済み**」と表示されます。

![フライトコントローラーの「接続」ページ。USB で接続済みと表示され、「接続チェック」で 4 つの項目が合格しており、MAVLink インスペクターも表示されている](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*「フライトコントローラー → 接続」。USB による接続が正常な状態です。*

「**デバイスを待機中**」、「**ボーレートを検出中**」、「**ハートビートなし**」で止まっていますか？「**自動検出**」を選択し、「**接続チェック**」パネルを確認してください。最初に問題のある箇所が表示されます。詳しくは[フライトコントローラー](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/)を参照してください。

## 3. テレメトリと映像をノートパソコンに送る

1. 「**グラウンドステーション**」へ移動します。空の転送先カードが 1 つ、すでに表示されています。
2. 「**名前**」を入力します（例：`Laptop`）。
3. 「**送信先の IP またはホスト**」に、ノートパソコンの IPv4 アドレスを入力します（例：`192.168.1.20`）。Enter キーを押すと、緑のチェックマークが表示され、保存されたことがわかります。
4. 「**テレメトリーポート**」は `14550` のまま、「**映像ポート**」は `5600` のままにします。
5. 「**テレメトリを有効にする**」をオンにします。
6. カメラがある場合は、「**映像を有効にする**」をオンにします。

項目は、入力欄から離れると自動で保存されます。「**保存**」ボタンはありません。

## 4. カメラを起動する

カメラがない場合は、この手順を飛ばしてください。

1. 「**カメラ → カメラ設定**」へ移動します。
2. 「**カメラを有効にしますか？**」を「**はい**」にします。
3. 「**CAM 1**」のスロットをクリックし、お使いのカメラを選択します（例：*Raspberry Pi Camera - imx708 (CSI)*、または USB の Web カメラ）。
4. 「**カメラ設定**」で「**解像度**」を選択します。まずは `1280x720`、またはカメラが対応する最も近いサイズにしてください。
5. 「**FPS を選択**」は「**自動**」、「**ビットレート**」は `0`（自動）のままにします。
6. 「**配信設定**」で「**ライブプレビューを有効にしますか？**」にチェックを入れ、「**開始**」を選択します。「**ライブプレビュー**」に映像が表示されます。

## 5. グラウンドステーションを開く

**QGroundControl**

QGroundControl は初期設定で UDP 14550 を待ち受けるため、数秒以内にドローンが自動で表示されます。

映像の設定は、**Q** アイコンをクリックして **Application Settings** → **Video** を選択します（古いバージョンでは、**General** の中の **Video** セクション）。**Source** を **UDP h.264 Video Stream** にして、初期設定の UDP ポート `5600` のままにします。映像は Fly ビューに表示されます。

**Mission Planner**

右上で **UDP** を選び、ポート `14550` のまま **Connect** を選択します。

![UDP で接続された Mission Planner の Flight Data 画面。右上の接続ボックスには UDP、リンク UDP14550-1-QUADRO、DISCONNECT ボタンが表示され、HUD には DISARMED、Unhealthy AHRS、GPS: No Fix が表示されている](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*UDP 14550 で接続された Mission Planner。右上の接続ボックスにリンクと DISCONNECT が表示されています。テスト台での構成で GPS がないため、HUD に Unhealthy AHRS と GPS: No Fix が表示されています。*

映像の設定：HUD を右クリックし、**Video** → **Set GStreamer Source** を選択して、次を貼り付けます：

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

スクリーンショット付きの詳しい手順と対処法は、[Mission Planner](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/mission-planner/)、[QGroundControl](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/qgroundcontrol/)、[Android](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/android/) を参照してください。GStreamer のインストールは、[Windows](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/)、[Linux](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-linux/)、[macOS](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-macos/) の各ページにあります。

> **Windows のファイアウォール**
>
> アプリがアクセスの許可を求めていない限り、Windows は受信する UDP をブロックします。テレメトリや映像が届かない場合は、Mission Planner または QGroundControl を**プライベートとパブリック**の両方のネットワークでファイアウォールの許可に追加するか、UDP 14550 と 5600 を開放してください。

これで、ローカルネットワーク上でテレメトリと映像が届くようになりました。ダッシュボードの「**グラウンドステーション**」の行に、*送信中 · … packets/s* と表示されます。

## 6. 4G/LTE で飛ばす

携帯回線では、ドローンにノートパソコンから届くアドレスがないため、両方を同じ VPN に参加させます。Fleet Manager の VPN は、お使いのライセンスに含まれています。

1. モデムを接続します。「**モデム**」で「**モデムの種類**」を「**HiLink**」または「**従来型 (PPP)**」にします。「**アクセスポイント名（任意）**」は空のままにします。UAVcast-Pro が APN を自動で見つけます。[セルラーモデム](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/cellular-modem/)を参照してください。
2. [Fleet Manager](https://fleet-manager.uavmatrix.com/) にサインインし、「**ネットワーク**」を開きます。まだオンになっていない場合は、「**VPN ネットワークを有効化**」を選択します。
3. ドローンをペアリングします。UAVcast-Pro で「**管理 → フリート管理 → Fleet Manager に接続**」へ進み、Fleet Manager の「**フリート → デバイスをペアリング**」でコードを入力します。「**この UAV の VPN を有効にする**」にチェックを入れたままにしてください。
4. ノートパソコンを VPN に参加させます。Tailscale をインストールし、Fleet Manager の「**ネットワーク**」ページにある「**GCS 接続コマンド**」を実行します。その後、ノートパソコンを「**地上管制局（GCS）**」として登録します。
5. 「**ネットワーク → ストリームバインディング**」で、ドローンからノートパソコンへのバインディングを追加します。Fleet Manager が送信先をドローンへ送信し、「**ポート**」列に、待ち受けるべきポートが表示されます。
6. 「**ネットワーク**」で「**モデム優先 (屋外モード)**」を選択します。Wi-Fi が切れたときに、通信がモデム経由になります。

完全な手順：[4G で目視外飛行する](https://docs.uavmatrix.com/ja/guides/bvlos-4g/)。すでに独自の Tailscale や ZeroTier ネットワークを運用していますか？その場合は、ドローンとノートパソコンをそのネットワークに参加させ、ノートパソコンの VPN IP アドレスを送信先に指定してください。[VPN](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/)を参照してください。

> **LTE で飛行する前に GCS フェイルセーフを設定する**
>
> 携帯回線は切れることがあります。フライトコントローラーで GCS フェイルセーフが設定されていることを確認してください（ArduPilot では `FS_GCS_ENABLE`、PX4 では `NAV_DLL_ACT`）。上部バーには「**GCS フェイルセーフを有効にしました**」または「**GCS フェイルセーフを無効にしました**」と表示されます。

## 次のステップ

- [カメラ 2 台、RC 切り替え、デュアル配信](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)
- [飛行ごとにドローン上へ録画する](https://docs.uavmatrix.com/ja/uavcast-pro/camera/recordings/)
- [NTRIP で 4G 経由の RTK 補正データを受け取る](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/ntrip-rtk/)
- [ドローンを Fleet Manager とペアリングする](https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ja/get-started/quick-start/

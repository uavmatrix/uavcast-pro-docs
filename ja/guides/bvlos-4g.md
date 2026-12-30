# 4G 経由の目視外飛行

> UAVcast-Pro、携帯モデム、ご自身の Tailscale または ZeroTier の VPN を使い、4G/LTE 経由でドローンを飛ばします。テレメトリとライブ映像は QGroundControl や Mission Planner で確認できます。

このガイドでは、ドローンを作業台から、携帯電話網を使ったフライトまで導きます。両端で電波が届く場所であれば、テレメトリとライブ映像を QGroundControl か Mission Planner で確認できます。4G 経由では、ノートパソコンから届く公開アドレスをドローンが持たないため、ドローンとノートパソコンを同じ VPN に参加させます。VPN はご自身の Tailscale の tailnet か ZeroTier ネットワークです。どちら側にもグローバル IP アドレスやポート転送は不要です。

[Fleet Manager](https://docs.uavmatrix.com/ja/fleet-manager/) は VPN を使わずにドローンを表示・操縦できます。このガイドは、それに加えてご自身の地上局も使いたい場合のものです。

**所要時間：** 約 1 時間。 **必要なもの：**

- UAVcast-Pro を[インストール](https://docs.uavmatrix.com/ja/get-started/installation/)し、[ライセンスを有効化](https://docs.uavmatrix.com/ja/get-started/license-activation/)したコンパニオンコンピューター（Raspberry Pi 4 か 5、または[対応ボード](https://docs.uavmatrix.com/ja/reference/supported-hardware/)）
- MAVLink 対応のフライトコントローラー（ArduPilot または PX4）、USB データケーブルまたは TELEM 配線
- USB 接続の 4G/LTE モデムと、データ通信用の SIM カード。SIM PIN は先にスマートフォンで無効にしておくと、トラブルを防げます。
- カメラ（映像を使う場合）
- QGroundControl か Mission Planner を入れたノートパソコンと、[Tailscale クライアント](https://tailscale.com/download)または ZeroTier
- ご自身の Tailscale の tailnet または ZeroTier ネットワーク。デバイスを登録できるアカウントが必要です。

> **目視外飛行（BVLOS）の規則**
>
> 目視外飛行（BVLOS）には、多くの国で許可が必要です。UAVcast-Pro が提供するのは通信リンクです。運航の承認、リスクアセスメント、フェイルセーフはお客様の責任になります。

## 全体の構成

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

ドローンは、MAVLink と H.264 映像をノートパソコンの VPN アドレスへ送ります。VPN を使うと、両者が同じローカルネットワーク上にあるかのように、4G 経由でノートパソコンへ届きます。

## 1. フライトコントローラーを接続する

1. フライトコントローラーをコンパニオンコンピューターに USB で接続します。または、TELEM ポートに配線（TX→RX、RX→TX、GND→GND）し、そのポートで MAVLink を有効にします（ArduPilot では `SERIALx_PROTOCOL = 2`、PX4 では `MAV_x_CONFIG`）。
2. UAVcast-Pro で **「フライトコントローラー」 → 「接続」** を開きます。**「リンクの種類」** で **「USB」** か **「UART / シリアル」** を選び、**「ポート」** と **「ボーレート」** は **「自動」** のままにします。
3. ステータスに **「接続済み」** と表示され、**「機体」** に機体が表示されるまで待ちます。**「ハートビートなし」** のままの場合は、[MAVLink のハートビートが届かない](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/)を参照してください。

## 2. モデムを設定する

1. モデムを接続し、**「モデム」** を開きます。
2. **「携帯モデムを有効にしますか？」** を **「はい」** にして、**「モデムの種類」** を選びます。USB ネットワークアダプターとして動作するモデム（例：Huawei E3372h）は **「HiLink」**、それ以外は **「従来型 (PPP)」** を選びます。
3. 従来型のモデムの場合は、**「アクセスポイント名（任意）」** を空欄のままにします。UAVcast-Pro が SIM に合った APN を見つけて、記憶します。
4. **「モデム情報」** で、携帯事業者と IPv4 アドレスが表示されるまで待ちます。
5. **「ネットワーク」** を開き、**「モデム優先（屋外モード）」** を選びます。Wi-Fi が近くにあっても、通信はモデム経由で送られるようになります。

詳しくは [セルラーモデム](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/cellular-modem/)を参照してください。モデムは接続されているのに、インターネットに出られない場合は、[モデムに接続されるがインターネットに出られない](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/)を参照してください。

## 3. ドローンを VPN に接続する

1. UAVcast-Pro で **VPN** の設定を開き、**Enable VPN** を **Yes** にします。
2. **Tailscale** か **ZeroTier** を選び、ドローンをログインさせます。Tailscale の場合は **Web Login → Generate Login URL** か **Auth Key** を使います。ZeroTier の場合は **Network ID** を入力し、ZeroTier コントローラーでドローンを承認します。
3. **VPN Information** に **Connected** と、Tailscale の `100.x.y.z` または ZeroTier の `10.x` アドレスが表示されるまで待ちます。

詳しくは [VPN で 4G 経由のドローンに接続する](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/)と [Tailscale による遠隔アクセス](https://docs.uavmatrix.com/ja/guides/remote-access-tailscale/)を参照してください。

## 4. ノートパソコンを同じ VPN に接続する

1. ノートパソコンに Tailscale か ZeroTier のクライアントをインストールし、同じ tailnet またはネットワークに参加します。
2. ノートパソコンの VPN アドレスを確認します。`tailscale ip`（または Tailscale アプリ）、あるいは ZeroTier アダプターのアドレスです。
3. テスト：ノートパソコンから `ping <drone VPN IP>` を実行します。これで `http://<drone VPN IP>/` でドローンの Web 画面を開けるようになります。

## 5. テレメトリと映像をノートパソコンへ送る

1. UAVcast-Pro で **Ground Control Stations** を開き、**Add Destination** を選択します。
2. **Destination IP or Host** に、ノートパソコンの Wi-Fi アドレスではなく、**VPN** のアドレスを入力します。
3. テレメトリと映像のポートを設定します。既定値は `14550` と `5600` です。**Telemetry** と **Video** をオンにします。
4. ノートパソコンのファイアウォールで、これらのポートへの受信 UDP を許可します（コマンドは [映像が表示されない場合の確認 3](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-3)を参照してください）。

## 6. カメラを起動する

1. **Camera → Camera settings** を開き、**Enable Camera?** を **Yes** にして、**Select Camera** でカメラを選びます。
2. LTE の場合は、まず **Resolution** を 1280×720、**Select FPS** を 15〜20、**Bitrate:** を 1000〜1500 kbps 程度にします。
3. 設定は変更すると自動で保存されます。カメラがまだ動いていない場合は **Start** を押します。

## 7. 地上局を開く

- **QGroundControl** は UDP 14550 に自動で接続します。映像は、映像設定で **Source** を **UDP h.264 Video Stream** に設定し、送信先の映像ポートを指定します。
- **Mission Planner**：**UDP** を選び、**Connect** を押して、送信先のテレメトリポートを入力します。映像は、[Mission Planner](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/mission-planner/)のページで説明している GStreamer ソースを設定します。

## 8. 飛行前に 4G で動作確認する

1. コンパニオンコンピューターの Wi-Fi をオフにするか、ドローンを Wi-Fi の届かない場所へ移動して、通信経路をモデムだけにします。
2. ダッシュボードで、**Cellular** が接続済みか、**VPN** が接続済みか、**Ground station** が *Sending* か、**Video** が動作しているかを確認します。
3. 地上で 10 分間、通信を監視します。できれば離陸地点で行ってください。映像の停止やテレメトリの途切れがないか確認します。
4. **Flight Controller → Connection** で **GCS Failsafe Information** を確認します。**Warning - Failsafe Disabled** と表示された場合は、フライトコントローラーで GCS フェイルセーフを有効にし（ArduPilot: Plane では `FS_GCS_ENABL`、Copter では `FS_GCS_ENABLE`、PX4 では `NAV_DLL_ACT`）、その動作を選択します。こうすると、通信が切れたときにドローンが自律的に動作します。

> **すべてのフライトを録画する**
>
> **Camera → Recordings → Settings** で **Record automatically when armed** をオンにします。各フライトの映像とテレメトリログが保存され、後から確認できます。[フライトを録画して確認する](https://docs.uavmatrix.com/ja/guides/recording-flight-review/)を参照してください。

> **UAVnet は提供を終了します**
>
> UAVnet は、UAVmatrix がホストしている ZeroTier コントローラーで、提供を終了します。現在ドローンで UAVnet のネットワークを使っている場合は、上記のとおり、ご自身の Tailscale または ZeroTier ネットワークに移行してください。

## 次のステップ

- [複数の地上局へ配信する](https://docs.uavmatrix.com/ja/guides/multiple-ground-stations/)
- [NTRIP キャスターから RTK 補正データを追加する](https://docs.uavmatrix.com/ja/guides/rtk-ntrip-caster/)
- 複数のドローンを管理する場合は、[Fleet Manager でフリートを導入する](https://docs.uavmatrix.com/ja/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/ja/guides/bvlos-4g/

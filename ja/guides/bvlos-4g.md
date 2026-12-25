# 4G 経由の目視外飛行

> UAVcast-Pro、携帯モデム、Fleet Manager の VPN を使い、4G/LTE 経由でドローンを飛ばします。テレメトリと映像は QGroundControl や Mission Planner で確認できます。

このガイドでは、ドローンの準備から携帯電話網を使った飛行までを扱います。両端で電波が届く場所であれば、テレメトリとライブ映像を QGroundControl か Mission Planner で確認できます。使うのは、UAVcast-Pro のライセンスに含まれる [Fleet Manager](https://docs.uavmatrix.com/ja/fleet-manager/) の VPN です。そのため、どちらの側にもグローバル IP アドレスやポート転送は必要ありません。

**所要時間：** 約 1 時間。 **必要なもの：**

- UAVcast-Pro を[インストール](https://docs.uavmatrix.com/ja/get-started/installation/)し、[ライセンスを有効化](https://docs.uavmatrix.com/ja/get-started/license-activation/)したコンパニオンコンピューター（Raspberry Pi 4 か 5、または[対応ボード](https://docs.uavmatrix.com/ja/reference/supported-hardware/)）
- MAVLink 対応のフライトコントローラー（ArduPilot または PX4）、USB データケーブルまたは TELEM 配線
- USB 接続の 4G/LTE モデムと、データ通信用の SIM カード。SIM PIN は先にスマートフォンで無効にしておくと、トラブルを防げます。
- カメラ（映像を使う場合）
- QGroundControl か Mission Planner を入れたノートパソコンと、[Tailscale クライアント](https://tailscale.com/download)
- オーナーまたは管理者として所属している [Fleet Manager の組織](https://docs.uavmatrix.com/ja/fleet-manager/set-up-organization/)

> **目視外飛行（BVLOS）の規則**
>
> 目視外飛行（BVLOS）には、多くの国で許可が必要です。UAVcast-Pro が提供するのはデータ接続です。運航の承認、リスクアセスメント、フェイルセーフはお客様の責任になります。

## 全体の構成

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  テレメトリと映像はストリームバインディングのポートを使用
```

ドローンは、MAVLink と H.264 映像をノートパソコンの VPN アドレスへ送ります。VPN を使うと、両者が同じローカルネットワーク上にあるかのように、4G 経由でノートパソコンへ届きます。

> **独自の VPN を使う場合**
>
> Fleet Manager の代わりに、独自の ZeroTier ネットワークまたは Tailscale のテールネットを使うこともできます。詳しくは [VPN](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/) と [Tailscale による遠隔アクセス](https://docs.uavmatrix.com/ja/guides/remote-access-tailscale/) を参照してください。下記の手順 1、2、7〜9 は変わりません。

## 1. フライトコントローラーを接続する

1. フライトコントローラーをコンパニオンコンピューターに USB で接続します。または、TELEM ポートに配線（TX→RX、RX→TX、GND→GND）し、そのポートで MAVLink を有効にします（ArduPilot では `SERIALx_PROTOCOL = 2`、PX4 では `MAV_x_CONFIG`）。
2. UAVcast-Pro で **「フライトコントローラー」 → 「接続」** を開きます。**「リンクの種類」** で **「USB」** か **「UART / シリアル」** を選び、**「ポート」** と **「ボーレート」** は **「自動」** のままにします。
3. **「接続済み」** と表示され、**「機体」** に機体が表示されるまで待ちます。**「ハートビートなし」** のままの場合は、[MAVLink のハートビートが届かない](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/)を参照してください。

## 2. モデムを設定する

1. モデムを接続し、**「モデム」** を開きます。
2. **「携帯モデムを有効にしますか？」** を **「はい」** にして、**「モデムの種類」** を選びます。USB ネットワークアダプターとして動作するモデム（例：Huawei E3372h）は **「HiLink」**、それ以外は **「従来型 (PPP)」** を選びます。
3. 従来型のモデムの場合は、**「アクセスポイント名（任意）」** を空欄のままにします。UAVcast-Pro が SIM に合った APN を見つけて、記憶します。
4. **「モデム情報」** で、携帯事業者と IPv4 アドレスが表示されるまで待ちます。
5. **「ネットワーク」** を開き、**「モデム優先（屋外モード）」** を選びます。Wi-Fi が近くにあっても、通信はモデム経由で送られるようになります。

詳しくは [セルラーモデム](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/cellular-modem/) を参照してください。モデムは接続されているのに何も表示されない場合は、[モデムに接続されるがインターネットに出られない](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/)を参照してください。

## 3. Fleet Manager で VPN を有効にする

Fleet Manager で **「ネットワーク」** を開きます。**「VPN ネットワークを有効化」** が表示されていれば、それを選択します。これで組織専用のプライベートネットワークが作成されます。[ネットワークと VPN](https://docs.uavmatrix.com/ja/fleet-manager/network/) を参照してください。

## 4. ドローンをペアリングして VPN に接続する

1. UAVcast-Pro で **「管理」 → 「フリート管理」** を開き、**「Fleet Manager に接続」** を選択します。表示された 8 桁のコードを控えます。
2. Fleet Manager で **「フリート」 → 「デバイスをペアリング」** を開き、コードを入力してデバイスを確認します。
3. **「VPN 接続」** の手順で、**「この UAV の VPN を有効にする」** にチェックが入ったままにして、**「ペアリングを完了」** を選択します。
4. ドローンは、**「ネットワーク」 → 「接続されたデバイス」** に、種類 **UAV** と `100.x.y.z` 形式のアドレス付きで表示されます。

手順の全体は [Fleet Manager に最初のドローンを追加する](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/) を参照してください。

## 5. ノートパソコンを VPN に接続する

1. ノートパソコンに Tailscale をインストールします。Tailscale のアカウントは不要です。Fleet Manager が独自の VPN サーバーを運用しています。
2. Fleet Manager の **「ネットワーク」 → 「デバイス」** で、**「デバイスを接続」** にある **「GCS 接続コマンド」** をコピーし、ノートパソコンで管理者として実行します（macOS と Linux では `sudo` を付けます）。
3. ノートパソコンが **「接続されたデバイス」** に表示されます。**「種類」** 列で **「設定」** を選択し、**「地上管制局（GCS）」** を選んで、**「セットアップを完了」** を選択します。
4. 動作確認：ノートパソコンから `ping <drone VPN IP>` を実行します。これで `http://<drone VPN IP>/` でドローンの Web 画面を開けるようになります。

詳細とスクリーンショットは [地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/) を参照してください。

## 6. テレメトリと映像をノートパソコンへ送る

1. Fleet Manager で **「ネットワーク」 → 「ストリームバインディング」** を開き、**「バインディングを追加」** を選択します。
2. ドローンとノートパソコンを選び、**「バインディングを作成」** を選択します。Fleet Manager は送信先をドローンに送ります。送信先は、ドローンの **「グラウンドステーション」** ページに雲のアイコン付きで表示されます。
3. バインディングの映像ポートとテレメトリポートは、**「ポート」** 列で確認します。ノートパソコンで最初のドローンの場合、既定値は `5600` と `14550` です。
4. ノートパソコンのファイアウォールで、これらのポートへの UDP の受信を許可します（コマンドは [映像が表示されない場合の確認 3](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-3) を参照）。

## 7. カメラを起動する

1. **「カメラ」 → 「カメラ設定」** を開き、**「カメラを有効にしますか？」** を **「はい」** にして、**「カメラを選択」** でカメラを選びます。
2. LTE の場合は、まず **「解像度」** を 1280×720、**「FPS を選択」** を 15〜20、**「ビットレート」：** 1000〜1500 kbps 程度にします。
3. 設定は、変更すると自動で保存されます。カメラがまだ動いていない場合は、**「開始」** を押します。

## 8. 地上局を開く

- **QGroundControl** は、UDP 14550 に自動で接続します。映像は、映像設定で **Source** を **UDP h.264 Video Stream** に設定し、バインディングの映像ポートを指定します。
- **Mission Planner**：**UDP** を選び、**Connect** を押して、バインディングのテレメトリポートを入力します。映像は、[Mission Planner](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/mission-planner/) のページで説明している GStreamer ソースを設定します。

## 9. 飛行前に 4G で動作確認する

1. コンパニオンコンピューターの Wi-Fi をオフにするか、ドローンを Wi-Fi の届かない場所へ移動して、通信経路をモデムだけにします。
2. ダッシュボードで、**「モバイル回線」** が接続済みか、**「VPN」** が接続済みか、**「グラウンドステーション」** が *送信中* か、**「映像」** が動作しているかを確認します。
3. 地上で 10 分間、通信を監視します。できれば離陸地点で行ってください。映像の停止やテレメトリの途切れがないか確認します。
4. **「フライトコントローラー」 → 「接続」** で **「GCS フェイルセーフの情報」** を確認します。**「警告 - フェイルセーフが無効です」** と表示された場合は、フライトコントローラーで GCS フェイルセーフを有効にし（ArduPilot: Plane では `FS_GCS_ENABL`、Copter では `FS_GCS_ENABLE`、PX4 では `NAV_DLL_ACT`）、動作も選択します。こうすると、通信が途切れたときにドローンが自律的に動作します。

> **すべてのフライトを録画する**
>
> **「カメラ」 → 「録画」 → 「設定」** の **「アーム時に自動で録画」** をオンにします。各フライトの映像とテレメトリログが保存され、後から確認できます：[フライトを録画して確認する](https://docs.uavmatrix.com/ja/guides/recording-flight-review/)。

> **UAVnet の提供終了について**
>
> UAVnet（UAVmatrix がホストする ZeroTier コントローラー）は、Fleet Manager に統合するため提供を終了します。現在ドローンで UAVnet のネットワークを使っている場合は、上記の手順で Fleet Manager の VPN へ移行してください。

## 次のステップ

- [複数の地上局へ配信する](https://docs.uavmatrix.com/ja/guides/multiple-ground-stations/)
- [NTRIP キャスターから RTK 補正データを追加する](https://docs.uavmatrix.com/ja/guides/rtk-ntrip-caster/)
- 複数のドローンを管理する場合は、[Fleet Manager でフリートを導入する](https://docs.uavmatrix.com/ja/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/ja/guides/bvlos-4g/

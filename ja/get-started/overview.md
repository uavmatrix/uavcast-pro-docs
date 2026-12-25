# UAVcast-Pro とは？

> UAVcast-Pro は、Raspberry Pi などのコンパニオンコンピューターを、MAVLink テレメトリと H.264 映像を送る 4G/LTE 回線に変えます。Fleet Manager との連携方法も紹介します。

UAVcast-Pro は、ドローンに搭載するコンパニオンコンピューター（通常は Raspberry Pi）用のソフトウェアです。任意の MAVLink フライトコントローラー（ArduPilot または PX4）から MAVLink を読み取り、1 台または 2 台のカメラから H.264 映像を配信します。両方を、Wi-Fi、イーサネット、または 4G/LTE モデム経由でグラウンドステーションに送ります。セットアップと監視は、ドローン上で動作する Web 画面から行います。

UAVmatrix Fleet Manager は、UAVcast-Pro と組み合わせて使うクラウドのダッシュボードです。UAVcast-Pro を動かしているドローンを Fleet Manager とペアリングすると、フリート全体を 1 つの地図で確認したり、リモートターミナルを開いたり、ミッションを計画したりできます。また、ポート転送を使わずに、映像とテレメトリをグラウンドステーションへ転送できます。Fleet Manager は、すべての UAVcast-Pro ライセンスに含まれています。

## 各部の接続

```text
 フライトコントローラー ──USB/UART──►  UAVcast-Pro を実行するコンパニオンコンピューター
 （ArduPilot、PX4）                   │  MAVLink ルーター、カメラサーバー、モデム、
 カメラ ──CSI/USB──────────────►      │  VPN、NTRIP クライアント、録画、Web 画面
                                      │
                                      ├── UDP 14550（テレメトリ）──────┐
                                      ├── UDP 5600（映像）──────────────┼─► Mission Planner / QGroundControl
                                      │                                 │   LAN、VPN、4G 経由
                                      └── MQTT/TLS 8883 ────────────────┴─► Fleet Manager（任意）
```

- **ドローン上**：UAVcast-Pro は、フライトコントローラーのシリアルポートを占有し、MAVLink を追加したすべてのグラウンドステーションへ転送します。カメラサーバーは H.264 をエンコードし、同じグラウンドステーションへ UDP で RTP として送ります。追加しない限り、テレメトリの接続を待ち受けるものはありません。
- **ドローンとグラウンドの間**：ローカルネットワークなら、グラウンドステーションの IP アドレスだけで十分です。4G 経由では、ドローンにグローバル IP アドレスがないため、両端を VPN に参加させます。[Fleet Manager の VPN](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/)は、すべてのライセンスに含まれており、この設定を自動で行います。UAVcast-Pro は、お使いの Tailscale や ZeroTier ネットワークに参加することもできます。
- **クラウド上**：ペアリングすると、ドローンは証明書で認証された MQTT 接続を、外向きに Fleet Manager へ維持します。[Fleet Manager とドローンのペアリング](https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/)を参照してください。

## できること

| 領域 | 機能 | ページ |
| --- | --- | --- |
| テレメトリ | フライトコントローラーのポートとボーレートを自動検出し、MAVLink を任意の数のグラウンドステーションへ転送します。読み取り専用の転送先も任意で設定できます。 | [フライトコントローラー](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/)、[グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) |
| 映像 | Raspberry Pi の CSI カメラと USB カメラに対応します。RC 切り替えまたはデュアル配信で 2 台のカメラを使えます。音声やカスタム GStreamer パイプラインにも対応しています。 | [カメラと映像](https://docs.uavmatrix.com/ja/uavcast-pro/camera/) |
| 録画 | 飛行ごとの映像とテレメトリをドローン上に記録します。フライトレビュー用のプレーヤーも備えています。 | [録画](https://docs.uavmatrix.com/ja/uavcast-pro/camera/recordings/) |
| 飛行マップ | ライブマップ、コックピット HUD、アーム／ディスアーム、RTL とロイター、ミッション計画、MAVLink インスペクター、ログ分析。 | [飛行マップ](https://docs.uavmatrix.com/ja/uavcast-pro/flight-map/) |
| 接続 | APN を自動で設定する 4G/LTE モデム、Fleet Manager の VPN または独自の Tailscale や ZeroTier ネットワーク、ダイナミック DNS、Wi-Fi とモデムの優先順位。 | [接続](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/) |
| RTK | RTCM3 補正データをフライトコントローラーへ送る NTRIP クライアント。 | [NTRIP / RTK](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/ntrip-rtk/) |
| カスタムデータ | センサーやスクリプトの値を MAVLink に取り込み、グラフで表示します。 | [インジェクター](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/injectors/)、[データストリーム](https://docs.uavmatrix.com/ja/uavcast-pro/data-streams/) |

## 必要なもの

- 64 ビットの Linux コンパニオンコンピューター（arm64 または amd64）。よく使われるのは Raspberry Pi 3、4、5、Zero 2 W です。x86 のミニ PC も使えます。NVIDIA Jetson、Orange Pi などのそのほかの arm64 ボードは、UAVcast-Pro 6.5.3 以降で使えます。[ハードウェア要件](https://docs.uavmatrix.com/ja/get-started/hardware-requirements/)を参照してください。
- MAVLink フライトコントローラー（ArduPilot または PX4）。飛行モードのボタンは、ArduPilot のモード名に従います。
- [UAVmatrix ストア](https://uavmatrix.com/products/)で購入した UAVcast-Pro のライセンス。[ライセンスとアクティベーション](https://docs.uavmatrix.com/ja/get-started/license-activation/)を参照してください。
- Wi-Fi の届かない距離で飛ばす場合は、4G/LTE モデムとデータ通信対応の SIM。

## 次のステップ

[クイックスタート新しい Raspberry Pi から、Mission Planner や QGroundControl でテレメトリと映像を見るまで。](https://docs.uavmatrix.com/ja/get-started/quick-start/)[UAVcast-Pro のインストールRaspberry Pi OS、Debian、Ubuntu（arm64 と amd64）にコマンド 1 行でインストールします。](https://docs.uavmatrix.com/ja/get-started/installation/)[ライセンスをアクティベートするデバイスでアクティベートし、デバイス枠を確認して、ライセンスを新しいハードウェアに移行します。](https://docs.uavmatrix.com/ja/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ja/get-started/overview/

# ハードウェア要件

> UAVcast-Pro に対応する Raspberry Pi や Linux コンピューター、フライトコントローラー、カメラ、4G/LTE モデムを紹介します。配線、電源、ストレージの要件もまとめています。

UAVcast-Pro は、任意の MAVLink フライトコントローラー（ArduPilot または PX4）に接続した 64 ビットの Linux コンパニオンコンピューターで動作します。映像が必要ならカメラを、Wi-Fi の届かない距離で飛ばすなら 4G/LTE モデムを追加してください。最もよくある構成は、Raspberry Pi 4 または 5 に Pi カメラと USB モデムを組み合わせたものです。

## コンパニオンコンピューター

UAVcast-Pro は、Raspberry Pi OS、Debian、Ubuntu が動作する **arm64** または **amd64**（x86-64）CPU の **64 ビット** Linux ボードや PC にインストールできます。32 ビットのシステム（`armv7l`、`i686`）には対応していません。

| ボード | 状態 | 備考 |
| --- | --- | --- |
| Raspberry Pi 5 | 対応 | ハードウェア H.264 エンコーダーがありません。映像はソフトウェアでエンコードされるため、高解像度や 2 ストリームで使うときは、カメラページの「**システム負荷**」を確認してください。 |
| Raspberry Pi 4 | 対応（推奨） | CPU の性能、消費電力、価格のバランスが良い機種です。RAM は 2 GB 以上を使ってください。 |
| Raspberry Pi 3 / 3B+ | 対応 | テレメトリと 720p のストリーム 1 本なら問題ありません。インストールには約 30 分かかります。 |
| Raspberry Pi Zero 2 W | 対応 | 最も小型で軽量です。インストールには約 30 分かかります。映像は控えめな設定にしてください。 |
| Raspberry Pi Compute Module 3+/4 | 対応 | 対応する Pi モデルと同じです。 |
| NVIDIA Jetson、Orange Pi、Banana Pi、そのほかの arm64 ボード | 対応 | メーカー提供の 64 ビット Ubuntu または Debian イメージを使用してください。UAVcast-Pro はこれらのボードを認識し、フライトコントローラー用のシリアルポートを提案します。カメラは USB カメラを使用してください（Raspberry Pi の CSI カメラは Pi でのみ使えます）。 |
| x86-64 PC（Intel NUC、ミニ PC、ノート PC） | 対応 | amd64 版を使用します。USB シリアルアダプターは `/dev/ttyUSB*` または `/dev/ttyACM*` として認識されます。 |

ボードで `uname -m` を実行して、アーキテクチャを確認してください。`aarch64` または `x86_64` と表示されるはずです。

> **Raspberry Pi 以外の arm64 ボード**
>
> Raspberry Pi 以外の arm64 ボード（Jetson、Orange Pi、Banana Pi など）には、UAVcast-Pro 6.5.3 以降が必要です。それより古いインストーラーは、「*Device is not a Raspberry Pi*」と表示して停止します。

### ストレージ

- ルートディスクに**最低 500 MB** の空き容量が必要です。足りない場合、インストーラーは停止します。実用上の最小容量は 8 GB 以上のカードです。ドローンで映像を録画する場合は、32 GB 以上を使用してください。
- A1 または A2 規格の高品質な microSD カードを使うか、SSD から起動してください。録画は USB ドライブや SSD に保存することもできます（[録画](https://docs.uavmatrix.com/ja/uavcast-pro/camera/recordings/)を参照）。

> **ライセンスはストレージデバイスに結び付いています**
>
> UAVcast-Pro は、CPU のシリアル番号と起動ディスク（SD カードまたは SSD）のシリアル番号の組み合わせで、デバイスを識別します。SD カードを交換すると、新しいデバイスとして扱われます。先に古いデバイスの登録を解除してください。[新しいハードウェアへの移行](https://docs.uavmatrix.com/ja/get-started/license-activation/#move-to-new-hardware)を参照してください。

### 電源

Raspberry Pi には、Pi 本体と USB ポートに接続したすべての機器をまかなえる、安定した **5.1 V** の電源が必要です。4G モデムは送信時に 500 mA を大きく超える電流を消費することがあり、USB カメラを使うとさらに増えます。

- Pi には、全体の消費電力に見合った専用の 5 V BEC またはレギュレーターから給電してください。フライトコントローラーの TELEM ポートや USB ポートから Pi に給電することはできません。
- モデムが原因で Pi の電圧が落ちる（ブラウンアウト）場合は、外部電源付きの USB ハブ、または別の 5 V 電源から給電してください。
- [ダッシュボード](https://docs.uavmatrix.com/ja/uavcast-pro/dashboard/)の「**電源**」の行を確認してください。*電圧が低すぎます。より強力な電源を使用してください* は、Pi の電圧が今まさに不足していることを示します。*速度を落としています (発熱または電源)* は、CPU が速度を落として動作していることを示します。

## フライトコントローラー

UAVcast-Pro は、**あらゆる MAVLink フライトコントローラー**に対応します。ArduPilot（Copter、Plane、Rover、Sub）と PX4 に対応し、Pixhawk や Cube のシリーズ、Matek、Holybro、CUAV、mRo など、その他の多くのボードで使えます。MAVLink 2 を推奨します。

飛行モードの名前と、モード切り替えボタン（飛行マップと Fleet Manager）は、Copter、Plane、Rover、Sub では ArduPilot のモードを使います。PX4 のフライトコントローラーでも、テレメトリ、映像、グラウンドステーションへの転送、マップ、HUD は同じように動作します。PX4 の飛行モードは、グラウンドステーションから変更してください。

接続方法は次の 2 通りです。

| 接続方式 | 配線 | 使うとき |
| --- | --- | --- |
| **USB** | フライトコントローラーの USB ポートから、コンパニオンコンピューターへ USB ケーブルで接続します。 | 最も簡単です。ボーレートの設定は不要です。短くて品質の良いデータ対応ケーブルを使ってください。 |
| **UART / Serial** | TELEM ポートの TX → コンピューターの RX、RX → コンピューターの TX、GND → GND。または USB シリアル（FTDI）ケーブルを使います。 | USB ポートを別の用途で使う場合や、すっきり配線したい場合。そのポートで MAVLink を有効にします。ArduPilot では `SERIALx_PROTOCOL = 2`（MAVLink2）、PX4 では `MAV_x_CONFIG` を設定します。 |

**Raspberry Pi のみ**：GPIO の UART は `/dev/serial0`（GPIO 14 が TX、GPIO 15 が RX）です。インストーラーは、フライトコントローラー用にこの UART を空けます。シリアルのログインコンソールを無効にし、Pi 3、Pi 4、Pi Zero 2 W では Bluetooth を UART から外します。両方がそれぞれ独自の電源を持つ場合、フライトコントローラーの 5 V ピンを Pi に絶対に接続しないでください。

そのほかのボードでは、ボードの UART（例：Jetson では `ttyTHS*`、Orange Pi では `ttyS*`）か、USB シリアルアダプターを使ってください。

| フライトコントローラーの TELEM ポート | Raspberry Pi の GPIO ヘッダー |
| --- | --- |
| TX | GPIO 15（RXD）、ピン 10 |
| RX | GPIO 14（TXD）、ピン 8 |
| GND | GND（例：ピン 6） |

TX は必ず RX に接続します。TELEM ポートの 5 V ピンは接続しないでください。

UAVcast-Pro はポートとボーレートを自動で検出します。[フライトコントローラーの接続](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/)を参照してください。

## カメラ

| カメラ | 備考 |
| --- | --- |
| Raspberry Pi カメラモジュール（v1、v2、v3、HQ、Global Shutter）およびそのほかの libcamera 対応 CSI カメラ | 遅延が最も少ないです。Raspberry Pi 5 と Compute Module は、CSI カメラを 2 台同時に使えます。 |
| Logitech C920 や C615 などの USB（UVC）Web カメラ | 接続するだけで使えます。`/dev/video*` として認識されます。 |
| HDMI 入力機器（GoPro、カメラ用ジンバル） | HDMI から CSI への変換基板（CSI カメラとして認識されます）、または USB の HDMI キャプチャースティック（USB カメラとして認識されます）を経由して接続します。 |
| RTSP 対応の IP カメラとジンバル | [ネットワークカメラ](https://docs.uavmatrix.com/ja/uavcast-pro/camera/network-camera/)として追加します。 |
| GStreamer で読み込めるそのほかの機器 | [カスタムパイプライン](https://docs.uavmatrix.com/ja/uavcast-pro/camera/custom-pipeline/)を経由します。 |

2 台のカメラは同時に使えます。プロポの RC チャンネルで切り替えるか、両方を同時に配信できます。[2 台のカメラと RC 切り替え](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)を参照してください。音声には、USB マイクや内蔵マイク付きの Web カメラなど、どれでも使えます。[音声](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/)を参照してください。

## 4G/LTE モデム

UAVcast-Pro は、2 種類の USB モデムに対応しています。

| 種類 | 動作の仕組み | 例 |
| --- | --- | --- |
| **HiLink** | モデムは小型のルーターとして動作します。ネットワークカード（通常は `eth1` または `usb0`）として認識され、自動的に接続します。UAVcast-Pro での設定は不要です。 | Huawei E3372**h**（HiLink ファームウェア）、E8372、「Web UI 付き LTE USB ドングル」の多くのスティック型製品 |
| **従来型 (PPP)** | ModemManager と NetworkManager で管理されます。UAVcast-Pro が接続し、APN を見つけて、切断後に再接続します。 | Huawei E3372**s**（スティック型ファームウェア）、USB アダプターに入った Quectel EC25 / EG25 / EM06 および Sierra Wireless モジュール |

[ModemManager の対応機器一覧](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/)に載っているモデムは、従来型 (PPP) として使えるはずです。お住まいの地域のデータプラン付き SIM を使い、携帯事業者が外部からの通信をブロックしていないか確認してください（VPN を使うと回避できます）。[セルラーモデム](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/cellular-modem/)を参照してください。

## グラウンドステーションのコンピューター

Mission Planner、QGroundControl、またはそのほかの MAVLink 対応のグラウンドステーションソフトを動かせるコンピューターなら、どれでも使えます。初期設定では、テレメトリを UDP 14550 で、映像を UDP 5600 で受信します。Mission Planner で映像を見るには GStreamer をインストールしておく必要があります。QGroundControl には最初から組み込まれています。

Source: https://docs.uavmatrix.com/ja/get-started/hardware-requirements/

# 対応ハードウェア

> UAVcast-Pro v6 が動作するボード、OS、フライトコントローラー、カメラ、LTE モデム、RTK 受信機を紹介します。Raspberry Pi、Jetson などの arm64 ボード、x86 PC に対応しています。

UAVcast-Pro v6 は、Raspberry Pi OS、Debian、Ubuntu が動作する、**arm64** または **amd64** の 64 ビット Linux コンピューターなら、どれでも動作します（Raspberry Pi 以外の arm64 ボードは UAVcast-Pro 6.5.3 以降で使えます）。以下の表には、検出されテストされた対象を記載しています。電源、配線、購入の際のアドバイスについては、[ハードウェア要件](https://docs.uavmatrix.com/ja/get-started/hardware-requirements/)を参照してください。

## コンパニオンコンピューター

| ボード | アーキテクチャ | TELEM 用のシリアルポート | 備考 |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART（`uart0`） | 映像性能が最も高いです。エンコードを継続する場合は、能動冷却が必要です。 |
| Raspberry Pi 4 | arm64 | GPIO UART | 総合的にお勧めの機種です。 |
| Raspberry Pi 3 | arm64 | GPIO UART | 中程度の設定なら、テレメトリとカメラ 1 台で問題ありません。 |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | 動作しますが、インストールに時間がかかり、映像性能に制限があります。カメラは 1 台、低解像度で使ってください。 |
| Raspberry Pi Compute Module | arm64 | キャリアボードによって異なります | インストーラーの対応は v6.3.1 で修正されました。 |
| NVIDIA Jetson（Nano、Orin Nano、Xavier NX、AGX、TX2） | arm64 | 40 ピンヘッダーの `ttyTHS*` | USB カメラ。Jetson の CSI カメラはカメラサーバーでは扱えないため、手書きの「**カスタムパイプライン**」が必要です。 |
| Orange Pi（Zero、Zero 2、3、4、5、Plus） | arm64 | `ttyS*`（機種により異なります） | USB カメラ。UART はデバイスツリーで有効化が必要な場合があります。 |
| Banana Pi およびそのほかの arm64 ボード | arm64 | 機種により異なります | USB カメラ。 |
| x86 のミニ PC、Intel NUC、ノート PC | amd64 | USB シリアルアダプター | USB カメラ。 |

> **Raspberry Pi 以外の arm64 ボード**
>
> Jetson、Orange Pi、Banana Pi などの Raspberry Pi 以外の arm64 ボードには、UAVcast-Pro 6.5.3 以降が必要です。それより古いインストーラーは、「*Device is not a Raspberry Pi*」と表示して停止します。

**Raspberry Pi のみ**：CSI カメラ（rpicam/libcamera）には Raspberry Pi が必要です。Pi では、インストーラーが UART を有効にし、シリアルコンソールを削除します。また Pi 3、Pi 4、Pi Zero 2 W では、UART 全体を使えるように Bluetooth を無効にします。

## オペレーティングシステム

| OS | 状態 |
| --- | --- |
| Raspberry Pi OS（64 ビット） | Raspberry Pi で推奨します。CSI カメラに必要です。 |
| Debian（64 ビット） | 対応 |
| Ubuntu（64 ビット）。Raspberry Pi 向けの Ubuntu を含みます | 対応。Raspberry Pi の CSI カメラは、Raspberry Pi のカメラスタックがパッケージ化されていないため、Ubuntu では動作しません。USB カメラは動作します。 |
| 32 ビットの OS すべて | **非対応です。** インストーラーは *No installation candidate* と表示して停止します。 |

## フライトコントローラー

UAVcast-Pro v6 は、USB または TELEM ポート経由で、任意の MAVLink フライトコントローラーに対応します。ArduPilot（Copter、Plane、Rover、VTOL などの機体の種類）と PX4 に対応し、Pixhawk や Cube シリーズのボード、Matek、Holybro、CUAV などで使えます。飛行マップと Fleet Manager の飛行モード名とモードボタンは、ArduPilot に従います。PX4 の場合は、グラウンドステーションからモードを変更してください。

## カメラ

| 種類 | 例 | 備考 |
| --- | --- | --- |
| Raspberry Pi の CSI | Camera Module 2 および 3、HQ Camera、そのほかの libcamera センサー（imx219、imx708 …） | Raspberry Pi OS または Debian。コネクターが 2 つあるボード（Pi 5、Compute Module）では、CSI カメラを 2 台使えます。 |
| USB（UVC） | Logitech C920、C615、およびほとんどの UVC 対応 Web カメラ | どの OS でも使えます。 |
| ネットワークカメラ | RTSP 対応の IP カメラとジンバル（H.264、H.265、MJPEG） | [ネットワークカメラ](https://docs.uavmatrix.com/ja/uavcast-pro/camera/network-camera/)として追加します。 |
| そのほかの映像源 | HDMI キャプチャー | 「**カスタムパイプライン**」を経由します。 |

カメラは最大 2 台まで、切り替えて使うか、同時に配信できます。音声は、USB マイク、またはカメラの内蔵マイクから取り込めます。

## LTE / 4G モデム

| 種類 | 動作の仕組み | 例 |
| --- | --- | --- |
| **HiLink** | モデムは小型のルーターとして動作し、ネットワークアダプターとして認識されます（ドライバー：`cdc_ether`、`huawei_cdc_ncm`、`rndis_host`） | Huawei E3372h、E8372h |
| **従来型 (PPP)** | ModemManager で管理されます。UAVcast-Pro が接続し、APN を選び、再接続します。 | Huawei E3372s、USB キャリアボード上の Quectel および Sierra Wireless モジュール |

従来型 (PPP) のモデムは、ModemManager に対応している必要があります。[ModemManager の対応機器一覧](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/)を参照してください。お使いの携帯事業者の周波数帯に合ったモデムを選んでください。

## RTK GPS 受信機

NTRIP の補正データを使うには、フライトコントローラーに RTK 対応（搬送波位相）の受信機が必要です。たとえば、u-blox ZED-F9P ベースのモジュール、CubePilot Here3+、Septentrio Mosaic などです。M8N、M9N、M10 のような一般的な航法用の測位モジュールでは、RTK の補正データを使えません。

Source: https://docs.uavmatrix.com/ja/reference/supported-hardware/

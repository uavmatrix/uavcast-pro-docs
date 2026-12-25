# UAVcast-Pro

> UAVcast-Pro の Web 画面のリファレンスです。ダッシュボード、フライトコントローラー、飛行マップ、地上局、カメラ、モデム、VPN、Fleet Manager とのペアリング、ユーザー、設定を解説します。

このセクションでは、UAVcast-Pro の Web 画面のすべてのページを、アプリのサイドバーの順に説明します。各ページでは、その画面の役割と設定の手順を紹介し、既定値を含むすべての設定項目を一覧にしています。UAVcast-Pro を初めて使う場合は、まず[クイックスタート](https://docs.uavmatrix.com/ja/get-started/quick-start/)をご覧ください。

## 運用

[ダッシュボードフライトコントローラー、GPS、リンク、映像、電源の状態をひと目で確認できます。](https://docs.uavmatrix.com/ja/uavcast-pro/dashboard/)[データストリームMAVLink の値やセンサーの値を表示する、自分専用のライブダッシュボードです。](https://docs.uavmatrix.com/ja/uavcast-pro/data-streams/)[フライトコントローラーUSB または UART でリンクします。ポートとボーレートを自動で検出し、NTRIP/RTK とインジェクターを設定できます。](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/)[飛行マップライブマップ、コックピット HUD、アーム / ディスアーム、モード、ミッション、無線、インスペクター、ログ解析。](https://docs.uavmatrix.com/ja/uavcast-pro/flight-map/)[地上局と映像送信先の設定と、Mission Planner、QGroundControl、GStreamer、Android、VLC の手順を順番に説明します。](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/)

## 接続

[モデムHiLink 方式と従来方式の 4G/LTE モデムに対応し、APN を自動で設定します。](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/cellular-modem/)[仮想プライベートネットワークFleet Manager の VPN、または独自の Tailscale や ZeroTier のネットワークを使えます。](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/)[ダイナミック DNSホスト名を、機体のグローバル IP アドレスに向けたままにします。](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/dynamic-dns/)[ネットワークインターフェースと、Wi-Fi とモデムの優先順位。](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/networks/)

## 映像・音声

[カメラ設定CSI カメラと USB カメラ、解像度、ビットレート、UDP による低遅延の H.264。](https://docs.uavmatrix.com/ja/uavcast-pro/camera/)[2 台のカメラRC チャンネルによる切り替え、またはデュアル配信。](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)[音声プレビューと地上局へ送るマイクの音声。](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/)[録画機体上での映像とテレメトリの録画、およびフライトレビュー。](https://docs.uavmatrix.com/ja/uavcast-pro/camera/recordings/)

## 管理

[フリート管理ドローンを UAVmatrix Fleet Manager とペアリングします。](https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/)[ユーザー管理者のログインと、読み取り専用ユーザー。](https://docs.uavmatrix.com/ja/uavcast-pro/users/)[アプリケーションポート、言語、サポート用のログ、データベースのバックアップと復元。](https://docs.uavmatrix.com/ja/uavcast-pro/application-settings/)

## ポート一覧

| ポート | 方向 | 用途 |
| --- | --- | --- |
| TCP 80 | ブラウザ → ドローン | Web 画面（変更可能）と HTTP インジェクター |
| UDP 14550 | ドローン → 地上局 | MAVLink テレメトリ（送信先ごと、変更可能） |
| UDP 5600 | ドローン → 地上局 | 映像、カメラ 1（送信先ごと、変更可能） |
| UDP 5601 | ドローン → 地上局 | 映像、デュアル配信時のカメラ 2（既定では映像ポート + 1） |
| UDP 5602 | ドローン → 地上局 | 音声（映像ポート + 2） |
| TCP 8889、UDP 8189 | ブラウザ → ドローン | ライブプレビュー（WebRTC のシグナリングとメディア） |
| TCP 8883 | ドローン → Fleet Manager | Fleet Manager との接続（TLS 上の MQTT） |
| TCP 2101 | ドローン → NTRIP キャスター | RTK 補正データ（キャスターのポート） |
| UDP 14600 | センサー → ドローン | UDP インジェクター（既定値、変更可能） |

Source: https://docs.uavmatrix.com/ja/uavcast-pro/

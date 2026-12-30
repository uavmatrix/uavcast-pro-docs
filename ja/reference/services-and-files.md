# サービス、ファイル、インストーラーのオプション

> UAVcast-Pro が導入する systemd サービス、データベース・ログ・録画の保存場所、バージョン指定のインストーラーオプション、よく使う SSH コマンドを説明します。

SSH でデバイスを操作するときのための情報です。UAVcast-Pro を構成するサービス、ファイルの場所、特定のバージョンのインストール方法を説明します。

## サービス

UAVcast-Pro は、systemd の複数のサービスとして動作します。各サービスは、失敗した場合に自動で再起動します。

| サービス | 役割 |
| --- | --- |
| `uavcast-web` | Web 画面（Node.js）。「**サーバーのポート**」を変更しない限り、ポート 80 で待ち受けます。 |
| `uavcast-factory` | バックグラウンドの API です。ライセンス、モデム、VPN、ネットワーク、ログ、録画の保存先、Fleet Manager への接続を担当します。 |
| `mavlink-manager` | フライトコントローラーのリンクと、グラウンドステーションへのテレメトリルーター。インターネット接続を待たずに起動します。 |
| `uavcast-camera` | カメラのキャプチャー、H.264 エンコード、UDP 映像ストリーム。インターネット接続を待たずに起動します。 |
| `mediamtx` | ブラウザーでのプレビュー、RTSP、録画用のメディアサーバー。 |
| `uavcast-ntrip` | RTK 補正データ用の NTRIP クライアント。 |
| `uavcast-dns` | ダイナミック DNS の更新ツール。 |
| `redis-server` | ほかのサービスが依存する内部のメッセージバス。 |
| `zerotier-one`、`tailscaled` | VPN クライアント。UAVcast-Pro のインストーラーがインストールします。 |

よく使うコマンド：

```bash
sudo systemctl status uavcast-web            # 動作していますか？
sudo systemctl restart uavcast-camera        # サービスを 1 つ再起動
journalctl -u mavlink-manager -f             # サービスのログをリアルタイムで表示
journalctl -u uavcast-web --since yesterday  # 最近の履歴を読む
```

## ファイルとフォルダー

すべてのファイルは `/opt/uavcast-pro` の下にあります。

| パス | 内容 |
| --- | --- |
| `/opt/uavcast-pro/uavcast.db` | 設定データベース（SQLite）。「**アプリケーション → データベース → データベースをバックアップ**」からバックアップできます。 |
| `/opt/uavcast-pro/logs/` | サービスのログ。自動でローテーションされます。「**アプリケーション → ログ記録**」からダウンロードできます。 |
| `/opt/uavcast-pro/recordings/` | 内蔵ストレージ上のカメラ録画とテレメトリログ（「**保存先**」で USB ドライブやほかのフォルダーを指定している場合を除きます）。 |
| `/opt/uavcast-pro/missions/` | 保存されたミッション。 |
| `/opt/uavcast-pro/installer.log` | 直近のインストールのログ。 |
| `/etc/systemd/system/uavcast-web.service` | Web 画面のサービス（`SERVER_PORT` を含みます）。 |

## インストーラーのオプション

インストーラーは 1 つのコマンドです。いつでも再実行して、インストールを修復したり更新したりできます。

```bash
# 最新バージョンをインストール、または更新
curl -fsSL https://install.uavmatrix.com | sudo bash

# このデバイスのアーキテクチャで利用できるバージョンを一覧表示
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# 特定のバージョンをインストール
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

| オプション | 意味 |
| --- | --- |
| `-l` | このアーキテクチャ（arm64 または amd64）で利用できるバージョンを一覧表示します。 |
| `-b <version>` | 最新版ではなく、指定したバージョンをインストールします。 |

インストーラーは、アーキテクチャと OS を検出し、システムパッケージ、ZeroTier、Tailscale、カメラ関連のパッケージをインストールします。さらに Raspberry Pi の UART を設定し、サービスを構成して Web 画面を起動します。ログは `/opt/uavcast-pro/installer.log` にあります。

Web 画面からも更新できます。「**アプリケーション → アプリケーションを更新**」を開き、「**更新するバージョンを選択**」でバージョンを選んでから、「**今すぐ更新**」を選択します。

## 連携ポイント

UAVcast-Pro には、公開された REST API はありません。連携には、次を使ってください：

- 各グラウンドステーションの転送先への **UDP 上の MAVLink**（初期値はポート 14550）。MAVLink に対応したあらゆるソフトウェアで使えます。
- **映像**：RTP/UDP（ポート 5600）、またはドローンからの RTSP（ポート 8554）。[VLC と RTSP](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/vlc-and-rtsp/)を参照してください。
- **インジェクター**：HTTP、UDP、またはシリアルで、独自のセンサー値を MAVLink ストリームに送ります。[インジェクター](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/injectors/)を参照してください。

Source: https://docs.uavmatrix.com/ja/reference/services-and-files/

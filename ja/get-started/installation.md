# UAVcast-Pro のインストール

> 64 ビットの Raspberry Pi OS、Debian、Ubuntu（arm64 または amd64）に、コマンド 1 行で UAVcast-Pro をインストールし、Web 画面を開いて管理者ユーザーを作成します。

1 行のコマンドでインストール

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

コンパニオンコンピューター（64 ビットの Raspberry Pi OS、Debian、Ubuntu、インターネット接続あり）で実行します。以下の手順では、コマンドの内容と機器の準備方法を説明します。

> ドローンをアクティベートするには UAVcast-Pro のライセンスが必要です。UAVmatrix ストアで購入してください。
>
> [UAVcast-Pro を購入](https://uavmatrix.com/ja/checkout) · [プランと料金を見る](https://uavmatrix.com/ja/products)

UAVcast-Pro は、64 ビットの Debian 系 Linux（Raspberry Pi OS、Debian、Ubuntu の arm64 または amd64）であれば、コマンド 1 行でインストールできます。インストーラーは最新リリースをダウンロードし、依存パッケージとサービスをインストールして、完了時に Web 画面のアドレスを表示します。所要時間は約 10 分です。Raspberry Pi Zero 2 W、Pi 2、Pi 3 では約 30 分かかります。

## 始める前に

- コンパニオンコンピューターに 64 ビットの OS が入っていること。`uname -m` で確認してください。`aarch64` または `x86_64` と表示される必要があります。
- ルートディスクに 500 MB 以上の空き容量があること（`df -h /`）。
- インストール中、デバイスがインターネットに接続できること。
- デバイスに SSH で接続できるか、キーボードとディスプレイがあること。また `sudo` の権限を持つユーザーがいること。

## 手順 1：OS を書き込む

**Raspberry Pi**

1. [Raspberry Pi Imager](https://www.raspberrypi.com/software/) を開き、お使いの Pi のモデルを選択します。
2. 「**Raspberry Pi OS (64-bit)**」を選択します。「**Lite**」版で十分で、映像処理に CPU を多く残せます。
3. OS のカスタマイズ設定を開きます。ホスト名、ユーザー名とパスワード、Wi-Fi ネットワークと国を設定し、SSH を有効にします。
4. SD カードに書き込み、Pi に挿して電源を入れます。

Raspberry Pi 向けの Ubuntu Server 64 ビット版も使えます。

**その他の arm64 ボード**

メーカー提供の 64 ビット Ubuntu または Debian イメージを書き込みます（例：NVIDIA Jetson の JetPack 版 Ubuntu）。初回起動時の設定を済ませ、SSH を有効にしてください。

Raspberry Pi 以外の arm64 ボードには UAVcast-Pro 6.5.3 以降が必要です。それより古いインストーラーは、「*Device is not a Raspberry Pi*」と表示して停止します。

**x86-64 PC**

64 ビットの Debian または Ubuntu（Server または Desktop）をインストールしてください。インストーラーはリリースのバージョンを確認しないため、現在もサポートされているリリースを使ってください（例：Ubuntu 22.04 LTS 以降）。

次に SSH でログインし、システムを更新します：

```bash
sudo apt update && sudo apt full-upgrade -y
```

## 手順 2：インストーラーを実行する

ドローン上で実行します：

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

インストーラーは次の処理を行います：

1. アーキテクチャを検出し、対応するリリースを `/opt/uavcast-pro` にダウンロードします。
2. 必要なシステムパッケージをインストールします（NetworkManager、ModemManager、GStreamer、v4l-utils、Redis、Python など）。
3. Raspberry Pi では、フライトコントローラー用に GPIO の UART を空けます（`cmdline.txt` からシリアルコンソールを削除し、Bluetooth を UART から外します）。また、2 台カメラの構成に備えてカメラ用メモリプールを拡張します。元の `config.txt` と `cmdline.txt` は、先にバックアップされます。
4. ZeroTier、Tailscale、mavlink-router、MediaMTX をインストールします。
5. UAVcast-Pro のサービスをインストールして起動します。
6. 主要なツールがそろっているかを確認し、Web 画面のアドレスを表示します。

完了すると、次のように表示されます：

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

UART とカメラの変更を反映するため、再起動してください：

```bash
sudo reboot
```

> **遅いボードは完了まで待つ**
>
> Pi Zero 2 W では、apt の処理中に進行バーが数分間止まったように見えることがあります。二重にインストールを始めないでください。インストーラーは 2 回の同時実行を拒否し、もう 1 つ起動すると最初の処理が遅くなるだけです。完全なログは `/opt/uavcast-pro/installer.log` にあります。

### 特定のバージョンをインストールする

お使いのアーキテクチャで利用できるバージョンを一覧表示します：

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

`-b` を付けて、そのうちの 1 つをインストールします：

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

あとから Web 画面でバージョンを切り替えることもできます。[UAVcast-Pro の更新](https://docs.uavmatrix.com/ja/get-started/updating/)を参照してください。

## 手順 3：Web 画面を開く

同じネットワーク上のコンピューターで、ブラウザーを開き、インストーラーが表示したアドレス（例：`http://192.168.1.50`）にアクセスします。Web 画面はポート **80** で動作します。

アドレスがわからない場合は、次の方法を試してください：

- Raspberry Pi Imager で設定したホスト名（例：`http://raspberrypi.local`）にアクセスしてみてください。mDNS が必要ですが、ほとんどの家庭用ネットワークや、macOS、Linux、Windows 10 以降で動作します。
- ルーターの接続済みクライアントの一覧で、デバイスを探してください。
- デバイス上で `hostname -I` を実行してください。

ライセンスがまだないため、最初に表示されるページは「**アプリケーション**」です。デバイスにライセンスが設定されるまで、サイドバーはグレー表示のまま（*この機能にはライセンスが必要です*）になります。

## 手順 4：ライセンスを有効にする

「**アプリケーション → ライセンス管理**」で、「**ライセンスキーを入力**」欄にキーを貼り付け、「**検証**」を選択します。この操作にはデバイスがインターネットに接続している必要があります。手順全体、デバイス枠、ライセンスの移行については、[ライセンスとアクティベーション](https://docs.uavmatrix.com/ja/get-started/license-activation/)で説明しています。

## 手順 5：管理者ユーザーを作成する

新規インストール直後は、**ユーザーもログインもありません**。Web 画面に届くすべての人が、管理者としてフルアクセスできます。ドローンを共有ネットワークやインターネットにつなぐ前に、管理者アカウントを作成してください。

1. サイドバーの「**ユーザー**」へ移動します（「**管理**」の下にあります）。
2. 「**ユーザーを追加**」を選択します。
3. 「**ユーザー名**」（3 文字以上）と「**パスワード**」（6 文字以上）を入力します。最初のユーザーは必ず「**管理者**」になります。
4. 「**ユーザーを作成**」を選択します。

これ以降、Web 画面ではログインが必要になります。セッションの有効期間は 7 日間です。閲覧専用のアカウントについては、[ユーザーとアクセス](https://docs.uavmatrix.com/ja/uavcast-pro/users/)を参照してください。

## インストールされるもの

| 項目 | 場所 |
| --- | --- |
| アプリケーション、バイナリ、データベース（`uavcast.db`）、ログ | `/opt/uavcast-pro` |
| インストーラーのログ | `/opt/uavcast-pro/installer.log` |
| systemd サービス | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| MAVLink ルーターの設定 | `/etc/mavlink-router/main.conf`（UAVcast-Pro が生成します。編集しないでください） |

Web サービスが動作しているか確認します：

```bash
sudo systemctl status uavcast-web
```

## アンインストール

インストーラーには、アンインストール用のモードがあります。UAVcast-Pro のサービスすべて、設定データベース、`/opt/uavcast-pro` のプログラムファイルを停止して削除します。また、UAVcast-Pro が導入した場合は ZeroTier、Tailscale、Redis も完全に削除します。NetworkManager、ModemManager、GStreamer などの一般的なパッケージは残ります。

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

UAVcast-Pro 6.5.3 以降では、`/opt/uavcast-pro/recordings` のフライト録画は残ります。録画も削除する場合は `--delete-recordings` を、UAVcast-Pro より前に導入されていた ZeroTier、Tailscale、Redis も削除する場合は `--purge-deps` を追加します。それより前のバージョンでは、アンインストールすると録画を含む `/opt/uavcast-pro` フォルダー全体が削除されます。残したい録画は、先にコピーしておいてください。

> **先にライセンスの登録を解除してください**
>
> アンインストールしても、ライセンスのデバイス枠は解放されません。デバイスを初期化する前に、「**アプリケーション → ライセンス管理**」でデバイスの登録を解除してください。解除しないと、ほかのデバイスを使わなければ枠を空けられなくなります。[ライセンスとアクティベーション](https://docs.uavmatrix.com/ja/get-started/license-activation/#unregister-a-device)を参照してください。

## UAVcast-Pro 4.x または 5.x からのアップグレード

バージョン 6 は全面的に書き直されており、4.x または 5.x の設定をインポートすることはできません。グラウンドステーション、カメラ、モデムの設定をメモしておき、64 ビットの OS を新たに書き込んでから、バージョン 6 をインストールしてください。

インストーラーに「*An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*」と表示された場合は、先に古いバージョンを削除してください。古い設定も削除されます：

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## インストールに失敗した場合

| 表示されるメッセージまたは症状 | 対処 |
| --- | --- |
| *No installation candidate for … found!* | OS が 32 ビットか、アーキテクチャが未対応です。`uname -m` で確認し、64 ビットのイメージを書き込み直してください。 |
| *Not enough free space. … need 500MB* | 空き容量を増やすか、より大きなカードを使ってください。 |
| *Another process is currently using the system package manager* | 自動アップデートが実行中です。数分待ってから、インストーラーを再実行してください。 |
| *Another installer is already running* | 最初のインストールが終わるまで待ってください。 |
| 赤い ✗ とともに *Installation completed with errors* と表示される | インストーラーを再実行してください。同じ現象が繰り返される場合は、`/opt/uavcast-pro/installer.log` を [support@uavmatrix.com](mailto:support@uavmatrix.com) に送ってください。 |
| Web 画面が開かない | `sudo systemctl status uavcast-web` を確認し、ホスト名ではなく IP アドレスで試してください。また、ほかのソフトがポート 80 を使っていないか確認してください。 |

そのほかの対処法：[インストールが失敗する](https://docs.uavmatrix.com/ja/troubleshooting/installation-fails/)、[Web 画面が開かない](https://docs.uavmatrix.com/ja/troubleshooting/web-interface-wont-open/)

Source: https://docs.uavmatrix.com/ja/get-started/installation/

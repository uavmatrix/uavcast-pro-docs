# インストールに失敗する

> No installation candidate found や failed dependencies などの UAVcast-Pro のインストーラーエラーを解決します。64 ビットの OS、インターネット、ディスク、インストーラーのログを確認してください。

`curl -fsSL https://install.uavmatrix.com | sudo bash` を実行したところ、エラーで止まった、動かなくなった、または終わったものの Web 画面が動かない場合です。

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| No installation candidate for … found! | 32 ビットの OS、または非対応のアーキテクチャ | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists、または Failed to install dependencies | インターネットに接続できない、または apt の設定が壊れている | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/installation-fails/#check-2) |
| Pi Zero 2 W で長時間止まる | メモリ不足と遅いストレージ | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/installation-fails/#check-3) |
| Service failed to start | インストール後にコンポーネントを起動できなかった | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/installation-fails/#check-4) |

## 確認 1：64 ビットのオペレーティングシステム

UAVcast-Pro v6 には 64 ビットの OS が必要です。arm64 または amd64（x86 の PC）です。arm64 では、Raspberry Pi 以外のボード（Jetson などの ARM ボード）には UAVcast-Pro 6.5.3 以降が必要です。古いインストーラーは *Device is not a Raspberry Pi* と表示して止まります。

```bash
dpkg --print-architecture   # arm64 または amd64 と表示される必要があります
uname -m                    # aarch64 または x86_64
```

`armhf`、`armv7l`、`i686` と表示される場合は、32 ビットの OS を使っています。Raspberry Pi Imager で **Raspberry Pi OS (64-bit)** を書き込み、インストールし直してください。対応しているシステムは Raspberry Pi OS、Debian、Ubuntu です。[対応ハードウェア](https://docs.uavmatrix.com/ja/reference/supported-hardware/) をご覧ください。

## 確認 2：インターネットと apt

インストーラーは、UAVcast-Pro とシステムのパッケージをダウンロードし、ZeroTier と Tailscale をインストールします。

1. インターネットに接続できるか確認します：`curl -I https://install.uavmatrix.com`。
2. `sudo apt update` を手動で実行し、表示されたエラーを直します。たとえば、期限切れのキーを持つサードパーティのリポジトリがある場合があります。
3. インストーラーをもう一度実行します。何度実行しても問題ありません。

## 確認 3：低電力のボード

Raspberry Pi Zero 2 W では、インストールに Pi 4 や 5 よりずっと時間がかかります。インストーラーには所要時間の目安が表示されます。完了するまで待ってください。高速な SD カードと安定した電源を使ってください。インストール中に電圧低下でリセットされると、インストールが途中で止まったままになります。

## 確認 4：インストーラーのログを読む

インストーラーは、すべてを `/opt/uavcast-pro/installer.log` に書き出します。

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

最後のエラー行を確認してください。インストーラーが `/opt/uavcast-pro` を作成する前に失敗した場合は、ログが `/tmp/uavcast-installer.log` にあります。

## 特定のバージョンをインストールする

お使いのアーキテクチャで利用できるバージョンを一覧表示する、またはそのうちの 1 つをインストールするには、次のコマンドを使います。

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # バージョンの一覧を表示
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # 6.5.2 をインストール
```

## それでも失敗する場合

`/opt/uavcast-pro/installer.log`、`cat /etc/os-release` と `dpkg --print-architecture` の出力、ボードの機種を **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[UAVcast-Pro をインストールする](https://docs.uavmatrix.com/ja/get-started/installation/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/installation-fails/

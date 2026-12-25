# Web 画面が開かない

> インストール後に http://device-ip で UAVcast-Pro が開けない？ 正しいアドレス、uavcast-web サービス、サーバーのポート、ポート 80 を確認します。

インストーラーは完了しましたが、`http://<device-ip>/` がタイムアウトする、接続を拒否される、または別のプログラムのページが表示されます。

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| タイムアウト、またはページが読み込まれない | アドレスの間違い、またはコンピューターが別のネットワークにいる | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Web サービスが動いていない | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/web-interface-wont-open/#check-2) |
| 別の Web ページが表示される（nginx や Apache など） | 別のソフトウェアがポート 80 を使っている | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/web-interface-wont-open/#check-3) |
| 以前は開けたが、設定を変えた後に開けなくなった | サーバーのポートが変更された | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/web-interface-wont-open/#check-4) |
| 画面は開くが、どのページも Application に移動する | まだ有効なライセンスがない | [確認 5](https://docs.uavmatrix.com/ja/troubleshooting/web-interface-wont-open/#check-5) |

## 確認 1：正しいアドレスを使う

Web 画面は初期設定でポート **80** を使うため、アドレスは `http://<device-ip>/` だけです。

1. デバイスの IP アドレスを確認します。インストーラーは最後に IP アドレスを表示します。デバイス上では `hostname -I` でも確認できます。
2. ホスト名が初期設定の Raspberry Pi では、`http://raspberrypi.local/` を試してください。
3. `http://` を使い、`https://` は使わないでください。Web 画面は HTTPS を提供していません。
4. コンピューターが、デバイスと同じネットワーク、または同じ VPN に接続されているか確認してください。4G 経由では、ドローンの VPN アドレスを使う必要があります。

## 確認 2：Web サービスは動いているか

デバイスで次のコマンドを実行します。

```bash
sudo systemctl status uavcast-web
```

**active (running)** と表示されるはずです。そうでない場合は、サービスを開始し、停止した理由を確認してください。

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Web 画面には、バックグラウンドのサービスも必要です。同じ方法で確認してください。`uavcast-factory`、`mavlink-manager`、`uavcast-camera`、`redis-server` です。全一覧は [サービスとファイル](https://docs.uavmatrix.com/ja/reference/services-and-files/) にあります。

## 確認 3：ポート 80 がすでに使われている

ほかの Web サーバーがデバイスにインストールされている場合、それがポート 80 を使っている可能性があります。待ち受けているものを確認してください。

```bash
sudo ss -ltnp | grep ':80 '
```

ほかの Web サーバーを停止して無効にし（たとえば `sudo systemctl disable --now nginx`）、その後 `uavcast-web` を再起動してください。

## 確認 4：サーバーのポートが変更されている

**Application → Settings → Server Port** で Web 画面のポートを変えると、アドレスは `http://<device-ip>:<port>/` になります。ポート番号を忘れた場合は、デバイス上で確認できます。

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## 確認 5：どのページも Application に移動する

デバイスで有効なライセンスがアクティベートされるまでは、これは正常な動作です。**Application → License Manager** でアクティベートしてください。失敗する場合は、[ライセンスをアクティベートできない](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/) をご覧ください。

## 確認 6：インストーラーが完了しなかった

`uavcast-web` が存在しない場合（`Unit uavcast-web.service could not be found`）、インストールが途中で止まっています。[インストールに失敗する](https://docs.uavmatrix.com/ja/troubleshooting/installation-fails/) をご覧ください。

## それでも解決しない場合

`systemctl status uavcast-web` と `journalctl -u uavcast-web --since yesterday` の出力、そして `/opt/uavcast-pro/installer.log` を **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[UAVcast-Pro をインストールする](https://docs.uavmatrix.com/ja/get-started/installation/) · [アプリケーション設定](https://docs.uavmatrix.com/ja/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/web-interface-wont-open/

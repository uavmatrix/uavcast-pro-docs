# サポート用のログを収集する

> Application の Logging、または SSH から UAVcast-Pro のログアーカイブを diagnostics.txt 付きでダウンロードし、適切な情報を添えて UAVmatrix のサポートに送ります。

ログを 1 回ダウンロードするだけで、サポートから聞かれるほとんどの質問に答えられます。アーカイブには、選んだサービスのログと、`diagnostics.txt` のスナップショットが含まれます。スナップショットには、バージョン、OS とボード、設定、生成されたテレメトリのルーター設定、シリアルデバイスとそれを使用しているプロセス、カーネルからの電源と USB のイベントが記録されます。パスワード、キー、トークンは含まれません。

## Web 画面からダウンロードする

1. **Application** を開き、**Logging** までスクロールします。
2. 最初のリストで **All Logs** のままにするか、問題に合ったサービスを選びます（下の表を参照）。
3. 2 番目のリストで、問題が起きた時間を含む期間を選びます。初期値は **Last 2 hours** です。
4. **Download** を押します。ブラウザーが `.zip` ファイルを保存します。

![ログの一覧が All Logs、期間が Last 2 hours に設定され、Download ボタンがある Application ページの Logging カード](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Application → Logging。All Logs と Last 2 hours を選択した状態。*

| 問題 | ログの一覧で選ぶ項目 |
| --- | --- |
| フライトコントローラーとのリンク、ハートビートがない、テレメトリがない | **Mavlink Manager** |
| カメラ、映像、プレビュー | **Camera Server** |
| モデム、モバイル回線 | **Modem Manager** |
| ZeroTier、Tailscale | **VPN Manager** |
| RTK、NTRIP | **NTRIP Client** |
| ライセンス | **License Manager** |
| ダイナミック DNS | **DNS Manager** |
| インストール | **Application Installer** |
| 判断できない | **All Logs** |

ダウンロードできるのは管理者だけです。**Prune All Logs** は、すべてのログファイルを削除します。元に戻せないので、先にダウンロードしてください。

## コマンドラインから行う

Web 画面が開かない場合は、SSH でログを集めます。

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

2 つのファイルを、たとえば `scp` を使ってご自分のコンピューターにコピーしてください。

## サポートに送る

**[support@uavmatrix.com](mailto:support@uavmatrix.com)** にメールして、次の情報を添えてください。

- ログのアーカイブ
- UAVcast-Pro のバージョン（サイドバーの一番下に表示されます）
- 使用しているボード、OS、フライトコントローラー、カメラ、モデム
- 期待したこと、実際に起きたこと、このページの手順で試したこと

[UAVmatrix Discord](https://discord.gg/xwqMTXh) で質問することもできます。ログファイルを公開の場に投稿しないでください。IP アドレスやデバイス名が含まれています。

関連：[アプリケーション設定](https://docs.uavmatrix.com/ja/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/

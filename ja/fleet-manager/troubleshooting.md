# Fleet Manager のトラブルシューティング

> Fleet Manager のよくある問題の解決方法です。ペアリングのエラー、ペアリング中のまま、オフライン、再ペアリングが必要、ストリームがない、コマンドの失敗を扱います。

現れている症状から確認してください。各行のリンクは、下の説明か、共通の[トラブルシューティング](https://docs.uavmatrix.com/ja/troubleshooting/) ページに移動します。

| 表示 | 考えられる原因 | 参照先 |
| --- | --- | --- |
| **無効なペアリングコードです**、**このペアリングコードは有効期限が切れています**、**このペアリングコードはすでに使用されています** | 入力ミス、5 分以上前のコード、またはすでに使われたコード | [ペアリングコードが無効または期限切れ](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/) |
| **ライセンスの所有者が、この組織のメンバーではありません** | メンバーではないメールアドレスで購入されたライセンス | [別のメールアドレスで購入したライセンス](https://docs.uavmatrix.com/ja/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **この UAV はすでに組織にペアリングされています** | ドローンがまだ別の組織に所属している | [ドローンを別の組織に移す](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro に **No valid license found** または **ライセンスが無効か、アクティブではありません** と表示される | ドローンでライセンスが有効化されていない、期限切れ、または返金済み | [ライセンスを有効化できない](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/) |
| **デバイスをペアリング** ボタンがない | 閲覧者ロールである | [ロールと権限](https://docs.uavmatrix.com/ja/fleet-manager/team/roles-and-permissions/) |
| ドローンが **ペアリング中** のまま | ドローンがまだブローカーに接続していない | [ペアリング中のまま](https://docs.uavmatrix.com/ja/fleet-manager/troubleshooting/#stuck-on-pairing) |
| ドローンが **オフライン** | インターネットに接続していない、ポート 8883 がブロックされている、または UAVcast-Pro が動いていない | [Fleet Manager でドローンがオフライン](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/) |
| **再ペアリングが必要** | 古い接続証明書 | [ドローンの再ペアリング](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| 地図に **MAVLink なし** | UAVcast-Pro にフライトコントローラーからのデータがない | [MAVLink ハートビートなし](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/) |
| バインディングが失敗する：**ドローンに構成を送信できませんでした - オフラインの可能性があります** | ドローンがオフライン、または 15 秒以内に確認されなかった | [バインディングを保存できない](https://docs.uavmatrix.com/ja/fleet-manager/troubleshooting/#binding-wont-save) |
| バインディングはあるが、地上局にテレメトリや映像がない | ファイアウォール、ポートの誤り、またはストリームがオフ | [地上局にストリームがない](https://docs.uavmatrix.com/ja/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| 地上局は VPN に参加したが、ドローンに届かない | デバイスの種類、ドローンが VPN に参加していない、または UDP がブロックされている | [VPN に接続されているがドローンに接続できない](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/) |
| コマンドが動かない、**UAVcast のアップグレードが必要です** | ドローンがオフライン、閲覧者ロール、または UAVcast-Pro が古い | [コマンドが失敗する](https://docs.uavmatrix.com/ja/fleet-manager/troubleshooting/#commands-fail) |
| UAVcast-Pro をリモートで開くときに **リクエストがタイムアウトしました。UAVcast に接続できない可能性があります** | プロキシ経由の回線が遅い | [プロキシが遅い、または不完全](https://docs.uavmatrix.com/ja/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| 招待メールが届かない | 迷惑メールフォルダへの振り分け、または宛先の誤り | [招待が届かない](https://docs.uavmatrix.com/ja/fleet-manager/troubleshooting/#invitation-not-received) |

## ペアリング中のまま

**ペアリング中** は、Fleet Manager がコードを受け付け、ドローンの最初のハートビートを MQTT で待っている状態を意味します。

1. UAVcast-Pro の **フリート管理** ページを確認します。まだ **Manager がペアリングを確認するのを待っています...** と表示されている場合、ドローンは証明書を取得していません。インターネットに接続できているか確認してください。

2. ドローンから、外向きの TCP 8883 を確認します。

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. 同じドローンの **古い** コードを入力した場合（たとえば **Fleet Manager に接続** を 2 回選択した後など）、UAVcast-Pro はそのコードを待っていません。表示されていれば **Fleet から切断** を選択し、新しいコードを取得して、同じ組織に再度ペアリングしてください。ドローンのレコードは残ります。

ドローンは、コードの期限切れから 15 分以内であれば証明書を取得できます。それを過ぎたら、もう一度ペアリングしてください。

## バインディングを保存できない

Fleet Manager は、ドローンが確認応答した後にだけ、バインディングを保存します。ドローンが **オンライン** と表示されていることを確認してから、もう一度試してください。ドローンがオンラインでもバインディングの保存に失敗する場合は、ドローンが VPN に参加していない可能性があります。**ネットワーク → 接続されたデバイス** で、種類 **UAV** のドローンがあるか確認するか、**ドローンに送信** を使ってください。

## 地上局にストリームがない

1. **ネットワーク → ストリームバインディング** で、**映像** と **テレメトリー** がオンになっているか確認し、**ポート** をメモします。
2. 地上局のソフトウェアが、正確にそのポートで待ち受けているか確認します。ノートパソコンで 5600 / 14550 を使うのは最初のドローンだけです。それ以降のドローンは、それぞれ独自のポートを使います。
3. ノートパソコンのファイアウォールで、それらのポートへの受信 UDP を許可します。Windows では、QGroundControl または Mission Planner を **プライベート** と **パブリック** のネットワークで許可してください。
4. ノートパソコンで `tailscale status` を実行し、ドローンが一覧に表示されていることを確認します。

詳しくは、[地上局にテレメトリがない](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/) と [地上局に映像がない](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/) を参照してください。

## コマンドが失敗する

- ドローンが **オンライン** である必要があります。
- コマンドを送信できるのは、オーナーと管理者だけです。閲覧者にはコマンドボタンが表示されず、サーバーも閲覧者からのコマンドを拒否します。
- アーム、ディスアーム、飛行前のキャリブレーションには、UAVcast-Pro 6.3.0_rc13 以降が必要です。[UAVcast-Pro を更新する](https://docs.uavmatrix.com/ja/get-started/updating/) を参照してください。
- フライトコントローラーは、コマンドを拒否することがあります。たとえば、プレアームチェックに失敗した状態でアームすると拒否されます。そのメッセージは、地図のポップアップまたは **ログ** タブで確認してください。

## プロキシが遅い、または不完全

**プロキシ経由で開く** では、ページのリクエストが 1 件ずつドローンの回線を通り、1 件あたり 30 秒まで待ちます。また、ライブ（WebSocket）機能は使えません。携帯回線が弱い場合は、ページの読み込みが終わるまで待つか、VPN に参加して **VPN 経由で開く** を使ってください。[UAVcast-Pro をリモートで開く](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remote-uavcast/) を参照してください。

## 招待が届かない

招待された人に、迷惑メールフォルダを確認してもらってください。**チーム** で、**保留中の招待** の下のメールを確認します。宛先が誤っている場合は、**取り消し** してから、もう一度招待してください。招待の有効期限は 7 日です。

## まだ解決しない場合

サポートボタンからスクリーンショット付きのチケットを開くか、[support@uavmatrix.com](mailto:support@uavmatrix.com) にメールしてください。ドローンの名前と、デバイス ID（UAV ページに表示）を書いてください。チケットに添付できるのは画像だけなので、UAVcast-Pro のログバンドル（ZIP）は、チケット番号を添えて [support@uavmatrix.com](mailto:support@uavmatrix.com) にメールしてください。[サポート](https://docs.uavmatrix.com/ja/fleet-manager/support/) と [ログを収集する](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/) を参照してください。

Source: https://docs.uavmatrix.com/ja/fleet-manager/troubleshooting/

# Fleet Manager でドローンが Offline と表示される

> Fleet Manager でペアリング済みの UAV が Offline や Re-pair required と表示される？ ドローンのインターネット、送信ポート 8883、UAVcast-Pro の Fleet Management、ライセンスを確認します。

UAV はペアリング済みですが、Fleet Manager では **Offline**（フリートマップでグレー表示）になり、テレメトリが止まっているか、**Re-pair required** のバッジが付いています。

Fleet Manager は、20 秒間まったく通信がない UAV をオフラインと判定します。ドローンは独自のインターネット接続を使い、暗号化された MQTT 接続で Fleet Manager と通信します。

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| Offline で、UAVcast-Pro の Fleet Management は Disconnected と表示 | ドローンがインターネットに接続できない、またはポート 8883 がブロックされている | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Re-pair required のバッジ、または This UAV must be re-paired | ドローンの証明書が古い | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/#check-2) |
| UAVcast-Pro を再インストールまたはリセットした直後から Offline | ドローン側でペアリングが削除された | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online だが、位置やバッテリーが表示されない | フライトコントローラーが UAVcast-Pro に接続されていない | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/#check-4) |

## 確認 1：ドローンと Fleet Manager の接続

1. ドローン上で UAVcast-Pro を開き、**Fleet Management** を選びます。**Fleet Connection** に **Connected** または **Disconnected**、そして **Last Connected** が表示されます。
2. **Disconnected** の場合は、ドローンがインターネットに接続しているか確認します。ダッシュボードの **Cellular** の行を見るか、デバイス上で `curl -I https://fleet-manager.uavmatrix.com` を実行してください。先に接続を直す必要があります。[モデムは接続済みだがインターネットに接続できない](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/) をご覧ください。
3. ドローンは、ポート 8883（TLS 上の MQTT）への**送信 TCP 接続**が開けなければなりません。企業ネットワーク、公衆 Wi-Fi、一部の IoT 向け SIM プランは、Web 用のポートしか許可していない場合があります。別のネットワークを試すか、通信事業者にポート 8883 を開けてもらってください。
4. `date` で、デバイスの日付と時刻を確認します。接続には証明書を使うため、時計が狂っているデバイスでは失敗します。
5. ドローンのライセンスがまだ有効か確認してください（**Application → License Manager**）。

## 確認 2：再ペアリングが必要

Fleet Manager はドローンの接続方法を変更したため、それ以前にペアリングした UAV は、もう一度ペアリングする必要があります。データは失われません。UAV は名前と履歴を保持しているので、Fleet Manager で削除する必要はありません。

1. ドローン上の UAVcast-Pro で **Fleet Management** を開き、**Disconnect from Fleet** を押して、確認します。
2. **Connect to Fleet Manager** を押します。カウントダウン付きの 8 桁の **Pairing Code** が表示されます。
3. Fleet Manager で **Fleet → Connect a drone** を開き、組織を選んでコードを入力します。

## 確認 3：ドローンのペアリングが失われた

データベースをリセットして再インストールすると、**Reset Database** や **Disconnect from Fleet** を実行した場合、ドローン上のペアリングが削除されます。そのため、ドローンは状態を報告しなくなります。確認 2 と同じ手順でペアリングし直してください。同じ組織にペアリングすると、既存の UAV のエントリーが再利用されます。

## 確認 4：オンラインだがテレメトリがない

位置、バッテリー、飛行モードは、フライトコントローラーから取得されます。UAV がオンラインでも、これらの項目が空の場合、UAVcast-Pro はフライトコントローラーの信号を受け取れていません。[MAVLink のハートビートがない](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/) をご覧ください。

## それでもオフラインの場合

ドローンから **All Logs** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)し、UAV の名前と組織を添えて **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。その他の Fleet Manager の問題は [Fleet Manager のトラブルシューティング](https://docs.uavmatrix.com/ja/fleet-manager/troubleshooting/) にまとめられています。

関連：[UAVcast-Pro での Fleet Manager のペアリング](https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/

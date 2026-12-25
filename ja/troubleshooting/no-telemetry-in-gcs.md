# QGroundControl や Mission Planner にテレメトリが届かない

> UAVcast-Pro でフライトコントローラーは接続済みなのに、QGroundControl や Mission Planner が待ち続ける？ Enable Telemetry、IP アドレス、UDP 14550、VPN を確認します。

UAVcast-Pro ではフライトコントローラーが **Connected** と表示されるのに、QGroundControl は *Waiting for vehicle connection* と表示し、Mission Planner は *No heartbeat packets received* でタイムアウトします。ドローンはフライトコントローラーの信号を受け取れています。テレメトリがグラウンドステーションに届いていないだけです。

UAVcast-Pro 自体が **No heartbeat** と表示している場合は、まずそれを直してください。[MAVLink のハートビートがない](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/) をご覧ください。

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| ダッシュボード：Ground station が None set up、または Not sending | 送信先がない、または Enable Telemetry がオフ | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/#check-1) |
| ダッシュボードは Sending と表示するが、GCS には何も見えない | IP アドレスの間違い、ファイアウォール、または GCS が別のポートで待ち受けている | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Wi-Fi では動いたが、4G では届かない | 送信先がローカル IP で、VPN の IP になっていない | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/#check-3) |
| 以前は TCP 5760 で接続していたが、アップデート後に動かなくなった | v6.5.0 で TCP 5760 が閉じられた | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/#check-4) |
| テレメトリは表示されるが、コマンドやモード変更が効かない | その送信先で Read Only がオンになっている | [確認 5](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/#check-5) |

## 確認 1：テレメトリは送信されているか

1. **Dashboard** を開き、ステータスカードの **Ground station** の行を読みます。

   - **None set up**：送信先がありません。手順 2 で追加してください。
   - **Not sending**：送信先はありますが、何も送られていません。
   - **Sending to … · n packets/s**：テレメトリがドローンから出ています。確認 2 へ進んでください。

2. **Ground Control Stations** を開きます。一覧が空の場合は **Add Destination** を押します。

3. コンピューター用のカードで、**Enable Endpoint** と **Enable Telemetry** をオンにします。新しい送信先では、映像もテレメトリも初期状態はオフです。

4. **Destination IP or Host** にコンピューターの IPv4 アドレスを入力し、**Telemetry Port** は `14550` のままにします。

![Enable Telemetry がオンで Read Only がオフの、送信先のテレメトリの設定](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Ground Control Stations。Enable Telemetry をオンにした送信先。*

> **無効なアドレスは無視されます**
>
> UAVcast-Pro が受け付けるのは `192.168.1.10` のような IPv4 アドレスだけです。ホスト名を保存しようとすると、*Enter a valid IPv4 address, for example 192.168.1.10.* と表示されます。アドレスが空または無効な場合、その送信先はテレメトリのルーターから外され、フライトコントローラーのページの **Connection check** に記載されます。

## 確認 2：グラウンドステーションが待ち受けているか

UAVcast-Pro は、設定したアドレスとポートへ UDP で MAVLink を送ります。グラウンドステーションはそのポートで待ち受けている必要があります。

- **QGroundControl** は初期設定で UDP 14550 を待ち受けます。**Telemetry Port** を変えた場合は、**Application Settings → Comm Links** で同じポートの UDP のコムリンクを追加してください。
- **Mission Planner**：右上の接続のドロップダウンで **UDP** を選び、**Connect** を押して、ポート `14550` を受け入れます。
- 一度に 1 つのプログラムしかポートを待ち受けられません。MAVProxy、2 つ目の QGroundControl、14550 を使いそうな別のツールを終了してください。
- ファイアウォールで UDP 14550 の受信を許可してください。コマンドは [グラウンドステーションで映像が出ない、確認 3](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-3) にあります。

## 確認 3：4G では VPN のアドレスを使う

4G 経由では、ドローンは `192.168.1.20` のようなローカルのアドレスに届きません。コンピューターの VPN のアドレス（Fleet Manager の VPN、Tailscale、または ZeroTier）を **Destination IP or Host** に入力してください。

コンピューターから、ドローンの VPN アドレスに ping を送ります。ping が失敗する場合は、VPN に問題があります。[VPN は接続済みだがドローンに届かない](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/) をご覧ください。

## 確認 4：TCP 5760 はもう使えない

v6.5.0 以降、テレメトリのルーターは TCP ポート 5760 の接続を受け付けません。そのため、追加して有効にしたグラウンドステーションだけがデータを受け取れます。Mission Planner を TCP 5760 で接続していた場合は、コンピューターを送信先として追加し、UDP で接続してください。

## 確認 5：コマンドが無視される

テレメトリは表示されるのに、アーム、モード変更、ミッションのアップロードが動かない場合は、その送信先の **Read Only** を確認してください。Read Only は機体を変更するすべての操作（コマンド、モード変更、パラメーターとミッションの書き込み）をブロックするので、グラウンドステーションは見るだけになります。これは UAVcast-Pro 6.5.3 以降に当てはまります。それより前のバージョンでは、Read Only でもパラメーターの書き込みはブロックされません。このモードでは、一部のリクエストに応答が返らないため、グラウンドステーションが警告を表示することがあります。

## それでも解決しない場合

**Mavlink Manager** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)し、**[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。使っているグラウンドステーションと、その IP アドレスも添えてください。

関連：[Ground Control Stations](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) · [ポートとプロトコル](https://docs.uavmatrix.com/ja/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/

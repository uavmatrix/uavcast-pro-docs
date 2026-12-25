# VPN に接続されているのに、ドローンに届かない

> Fleet Manager の VPN、Tailscale、ZeroTier は接続済みと表示されるのに、ドローンに ping が通らない？ 承認、ネットワークや tailnet、インターネット、グラウンドステーションの IP を確認します。

ドローンもノートパソコンも VPN に接続していると表示されますが、ドローンの VPN アドレスへの `ping` がタイムアウトします。VPN 越しに Web 画面が開けない、またはテレメトリや映像が届きません。

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| ZeroTier のネットワークに ACCESS_DENIED と表示される、またはIP アドレスがない | ドローンがネットワークに承認されていない | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/#check-1) |
| ドローンは正常だが、ノートパソコンのアドレスがない、または違うアドレスになる | ノートパソコンが別のネットワークまたは tailnet に参加している | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale は数週間使えたが、その後に止まった | デバイスのキーの期限が切れた | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/#check-3) |
| フィールドでは、ドローンの VPN がいつまでも接続されない | ドローンがモデム経由でインターネットに接続できていない | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/#check-4) |
| ping は通るが、テレメトリや映像が届かない | グラウンドステーションの送信先が間違った IP を使っている | [確認 5](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/#check-5) |

## 確認 1：ネットワークでドローンを承認する

**ZeroTier：**

1. UAVcast-Pro で **Virtual Private Network** を開きます。**Enable VPN** が **Yes**、**Services** が **ZeroTier**、**Network ID** が ZeroTier コントローラーのものになっていることを確認します。
2. **Connected Networks** で、ネットワークを確認します。ステータスのバッジに **ACCESS_DENIED** と表示される場合、ドローンは参加したものの承認されていません。
3. ZeroTier コントローラーでネットワークを開き、ドローンのノード ID のメンバーを承認します。
4. UAVcast-Pro に戻り、ネットワークのステータスが `OK` になって IP アドレスが表示されるまで待ちます。そのアドレスを、ノートパソコンから使います。

プライベートの ZeroTier ネットワークでは、参加するすべてのデバイス（ドローン、ノートパソコン、タブレット）を、アドレスを得る前にコントローラーで 1 回承認する必要があります。（UAVnet のネットワークもプライベートです。UAVnet は提供を終了するため、Fleet Manager の VPN に移行してください。）

**Tailscale：** ドローンが参加すると、**Connected** と **IPv4 Address**（100.x.y.z）が表示されます。**Not Connected** と表示される場合は、**Web Login → Generate Login URL** を使うか、Tailscale の管理コンソールで発行したキーを **Auth Key** のタブに入力してください。

## 確認 2：ノートパソコンを同じネットワークに入れる

両端が同じ ZeroTier のネットワークか、同じ tailnet に入っている必要があります。

- **ZeroTier**：ノートパソコンでも同じ Network ID に参加し、コントローラーでもノートパソコンを承認してください。Windows では ZeroTier のトレイアイコンを確認し、Linux では `sudo zerotier-cli listnetworks` を実行します。ステータスは `OK` である必要があります。
- **Tailscale**：Tailscale のクライアントは、一度に 1 つの tailnet にしか参加できません。ノートパソコンで `tailscale status` を実行してください。ドローンが一覧に表示されている必要があります。表示されない場合は、ノートパソコンが別のアカウントまたは tailnet にサインインしています。
- **Fleet Manager の VPN**：ドローンが Fleet Manager でペアリングされ VPN を使っている場合、ドローンは個人の Tailscale ではなく、組織のネットワークに参加しています。**Network** の下に Fleet Manager が表示するコマンド（`tailscale up --login-server=… --authkey=…`）で、ノートパソコンを接続してください。このコマンドは**ノートパソコンで実行し、ドローンでは実行しないでください**。[グラウンドステーションを接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/) をご覧ください。

> **ペアリングでドローンの VPN が置き換わることがある**
>
> Fleet Manager でドローンをペアリングするときに **Replace existing VPN with Fleet Manager network** を選ぶと、ドローンは現在の Tailscale のネットワークから離れ、組織のネットワークに参加します。古い tailnet にあるノートパソコンは、もうドローンに届かなくなります。

## 確認 3：期限切れの Tailscale キー

Tailscale のデバイスのキーには期限があります。ドローンのキーが期限切れになると、再びログインするまで tailnet から外れます。**Virtual Private Network** のページの **Expires** に、期限の日付が表示されます。Tailscale の管理コンソールでドローンのキーの期限切れを無効にすると、プロジェクトの途中で外れることを防げます。

## 確認 4：先にドローンがインターネットに接続する必要がある

VPN は、ドローン自身のインターネット接続を通って動きます。モデムがインターネットに接続できない場合、VPN は切断のままか、アドレスを取得できません。まず接続を直してください。[モデムは接続済みだがインターネットに接続できない](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/) をご覧ください。

## 確認 5：届くのにデータが来ない

`ping <drone-vpn-ip>` が通る場合：

- **Web 画面**：`http://<drone-vpn-ip>/` を開きます。ライブプレビューには、VPN 越しにポート 8889 が届く必要もあります。
- **テレメトリと映像**：これらは、ドローンから **Ground Control Stations → Destination IP or Host** のアドレスへ*送られます*。そのアドレスは、ドローンの VPN アドレスでも、ノートパソコンの Wi-Fi のアドレスでもなく、ノートパソコンの VPN アドレスである必要があります。その後、[テレメトリが届かない](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/) または [映像が出ない](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/) を確認してください。
- **遅いが動いている**：Tailscale では、使用中の **Relay** が表示されます。リレー経由の接続は動きますが、遅延が増えます。一部のモバイル回線は直接の接続を許可しないため、そのキャリアではリレーが最善の場合があります。

## それでも届かない場合

**VPN Manager** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)し、ドローンとノートパソコンの両方で `zerotier-cli listnetworks` または `tailscale status` を実行した出力を添えて、**[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[VPN 設定](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/) · [Fleet Manager のネットワーク](https://docs.uavmatrix.com/ja/fleet-manager/network/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/

# 地上局を接続する

> ドローンをペアリングすると、Fleet Manager は VPN もセットアップも不要でそのドローンを表示します。MavCraft からはドローンの直接リンク経由で、QGroundControl や Mission Planner からはドローン自身の VPN 経由で操縦できます。

[ペアリング](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/)が済んだドローンは、Fleet Manager のライブマップに表示され、テレメトリの受信と操縦もできます。VPN もセットアップも不要です。この接続はドローン自身の暗号化された回線を通るため、ほとんどのチームでは **ここで追加の作業は必要ありません**。ブラウザー上の Fleet Manager がそのまま地上局になります。

このページの残りの内容は、お使いのコンピューターにインストールした別の地上管制ソフトウェアからもドローンを操縦したい場合にだけ必要です。

> **Fleet Manager の VPN は廃止されました**
>
> Fleet Manager は組織専用の VPN を運用しなくなりました。ドローンは自身の暗号化された回線で Fleet Manager に接続します。地上局は、以下のとおり、ドローンの直接リンクまたはドローン自身の VPN で接続します。UAVcast-Pro で設定したドローン自身の Tailscale または ZeroTier ネットワークは、引き続き使えます。

## MavCraft から操縦する

[MavCraft](https://docs.uavmatrix.com/ja/mavcraft/) は UAVmatrix の地上管制アプリで、Windows、macOS、Linux に対応しています。ドローンの **Direct link** に直接接続します。VPN もポート転送も、ルーターでの開放も不要です。

1. **ドローンの Connect ID をコピーします。** Fleet Manager のサイドバーで **Connect GCS** を開きます。ドローンごとに **Connect ID** が表示されます。これは直接リンクを識別するコードです。操縦したいドローンの Connect ID をコピーします。
2. **MavCraft に接続を追加します。** MavCraft で接続を追加し、Connect ID を貼り付けます。（Fleet Manager でドローンの **Open in MavCraft** カードを開くと、Connect ID が自動で入力されます。）
3. **ドローンで地上局を承認します。** UAVcast-Pro を開き、**Ground Control Stations** → **Direct link** に進みます。待機中の地上局に対して **Allow** を選び、MavCraft に表示される 6 桁のコードを確認します。

これで MavCraft は、直接リンク経由でドローンの映像とテレメトリを受信します。地上局の承認はドローンごとに行われるため、ある担当者が別の担当者のドローンに接続することはありません。

## QGroundControl や Mission Planner から操縦する

QGroundControl と Mission Planner は、直接リンクではなくプライベートネットワーク経由でドローンに接続します。Fleet Manager はそのネットワークを提供しなくなったため、ドローン自身の **VPN** を使ってください。

1. **UAVcast-Pro で VPN を有効にします。** ドローンで UAVcast-Pro を開き、VPN の設定で **Tailscale** または **ZeroTier** を有効にします。詳しくは [VPN で 4G 経由のドローンに接続する](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/)を参照してください。

2. **地上局を同じネットワークに参加させます。** QGroundControl または Mission Planner を実行するノートパソコンを、同じ Tailscale の tailnet または ZeroTier ネットワークに参加させます。これで、ドローンと同じプライベートアドレス帯を共有します。

3. **ストリームを送信します。** UAVcast-Pro で **Ground Control Stations** を開き、ノートパソコンの VPN アドレスを、テレメトリと映像のポートとともに送信先として追加します。詳しくは [地上局へテレメトリと映像を送信する](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/)を参照してください。

4. **地上管制ソフトウェアを接続します。**

   - **QGroundControl：** UDP 14550 のテレメトリは自動的に接続されます。映像は **Application Settings → Video** を開き、**Source** を **UDP h.264 Video Stream** に設定して、UDP ポートを UAVcast-Pro で設定したポートに合わせます。
   - **Mission Planner：** 接続のドロップダウンで **UDP** を選び、**Connect** を選択して、テレメトリポートを入力します。

1 台のノートパソコンで複数のドローンを扱う場合や、ポートの構成については、[複数の地上局へのストリーム配信](https://docs.uavmatrix.com/ja/guides/multiple-ground-stations/)を参照してください。

Source: https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/

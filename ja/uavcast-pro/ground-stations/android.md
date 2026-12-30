# Android とタブレット

> Wi-Fi、または VPN 経由の 4G で、QGroundControl を使い Android のスマートフォンやタブレットに UAVcast-Pro のテレメトリとライブ映像を受信します。iPad 向けのブラウザ方法も説明します。

Android 版の QGroundControl は、デスクトップ版とまったく同じく、UDP 14550 でテレメトリを、UDP 5600 で映像を受信します。4G で使う場合は、ドローンから届くように、タブレットに Tailscale か ZeroTier のアプリをインストールしてください。

## Android で QGroundControl を設定する

1. [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol) から **QGroundControl** をインストールします。

2. タブレットを、ドローンの送信先のネットワークに接続します。

   - **同じ Wi-Fi**: タブレットの IP は、**Settings → Wi-Fi → (ご利用のネットワーク) → Advanced** などで確認できます。
   - **4G の場合**: [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) または [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn) アプリをインストールし、ドローンと同じネットワークに参加します（[VPN](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/) を参照）。タブレットの VPN アドレスを控えてください。

3. ドローンの [グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) に、タブレットの IP を送信先として追加し、「**テレメトリを有効にする**」と「**映像を有効にする**」をオンにします。

4. QGroundControl を開きます。テレメトリが届くと、機体が表示されます。

5. 映像の設定は、**Q** アイコン → **Application Settings** → **Video** の順に開きます（古いバージョンでは **General** の中の **Video** セクション）。**Source** を **UDP h.264 Video Stream** に設定し、UDP アドレスがポート `5600` になっていることを確認します。

正しく接続されると、**Fly** ビューに、ツールバーの飛行モードとバッテリー、地図上のドローン、そして隅の小さな映像ウィンドウにカメラの映像が表示されます。ウィンドウをタップすると、映像と地図が入れ替わります。

> **VPN アプリを接続したままにする**
>
> Android は、電池を節約するために、バックグラウンドの VPN アプリを停止することがあります。ZeroTier や Tailscale はバッテリー最適化の対象から除外し、飛行中は VPN をオンのままにしてください。

映像設定、低遅延モード、よくある問題の詳細は、[QGroundControl のページ](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/qgroundcontrol/)にあります。

## iPad、iPhone、その他の端末: ブラウザを使う

UAVcast-Pro の Web 画面は、最新のブラウザならどれでも動作します。iPad やスマートフォンでは、`http://<drone-ip>`（4G の場合は VPN アドレス）を開き、[飛行マップ](https://docs.uavmatrix.com/ja/uavcast-pro/flight-map/)を使います。ライブマップ、コックピット HUD、カメラ映像、アーム／ディスアーム、RTL が使えます。映像はライブプレビュー（WebRTC）なので、ブラウザがドローンのポート 8889 に届く必要があります。

## よくある問題

| 症状 | 対処 |
| --- | --- |
| 4G で機体が表示されない | タブレットの VPN アプリがオフになっているか、送信先が Wi-Fi の IP になっています。タブレットの VPN アドレスを使ってください。 |
| 画面を消すと動作しなくなる | Android が VPN アプリを一時停止しています。そのアプリのバッテリー最適化をオフにしてください。 |
| テレメトリは届くが、映像がない | **映像を有効にする**、カメラ、QGroundControl の映像ソースの設定を確認してください。 |

Source: https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/android/

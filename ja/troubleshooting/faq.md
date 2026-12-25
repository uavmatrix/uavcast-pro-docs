# よくある質問

> UAVcast-Pro のハードウェア、LTE モデム、グラウンドステーション、ポート、オフライン利用、ライセンス、アップデート、録画、Fleet Manager のペアリングについての簡単な答えです。

## ハードウェアとセットアップ

### LTE モデムは必要ですか？

いいえ。UAVcast-Pro は 4G/LTE、Wi-Fi、イーサネットなど、あらゆる IP 接続で動作します。Wi-Fi の届く範囲を超えて飛ばすには、モデムが必要です。多くのオペレーターは Wi-Fi でテストし、飛行前に **Networks → Network Priority → Modem Priority (Outdoor Mode)** を選んでモデムに切り替えています。

### どのコンピューターで UAVcast-Pro を動かせますか？

Raspberry Pi OS、Debian、Ubuntu が動く 64 ビットの Linux ボードや PC（arm64 または amd64）であれば動きます。たとえば Raspberry Pi Zero 2 W、3、4、5、NVIDIA Jetson、Orange Pi、x86 のミニ PC です。映像を扱うには Raspberry Pi 4 または 5 が快適です。詳しくは [対応ハードウェア](https://docs.uavmatrix.com/ja/reference/supported-hardware/) をご覧ください。

### どのフライトコントローラーに対応していますか？

USB または TELEM ポート経由で MAVLink を話せるフライトコントローラーであれば対応します。ArduPilot（Copter、Plane、Rover、VTOL などの機体種別を含む）と PX4 に対応しており、Pixhawk や Cube 系のボード、Matek などの類似ボードが該当します。テレメトリ、映像、グラウンドステーションへの転送は、いずれでも動作します。フライトマップと Fleet Manager の飛行モードのボタンは ArduPilot のモード名を使います。PX4 の場合は、グラウンドステーションでモードを切り替えてください。

### フライトコントローラーの USB ポートに接続できますか？

はい。最も簡単な方法です。接続して、**Port** を **Automatic** のままにしてください。データ通信に対応した短いケーブルを使ってください。見つからない場合は [MAVLink のハートビートがない](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/) をご覧ください。

## グラウンドステーションとネットワーク

### どのグラウンドステーションが使えますか？

UDP で MAVLink を扱えるソフトウェアであれば使えます。QGroundControl、Mission Planner、MAVProxy などが該当します。映像は RTP/UDP 上の H.264 で、QGroundControl と Mission Planner はそのまま再生できます。GStreamer や VLC も使えます。詳しくは [グラウンドステーションと映像](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) をご覧ください。

### 複数のグラウンドステーションで同時に見られますか？

はい。**Ground Control Stations** でコンピューターごとに送信先を 1 つずつ追加し、それぞれで映像とテレメトリのスイッチを設定します。見るだけの GCS には **Read Only** を使ってください。[複数のグラウンドステーションへの配信](https://docs.uavmatrix.com/ja/guides/multiple-ground-stations/) をご覧ください。

### UAVcast-Pro はどのポートを使いますか？

初期設定では、テレメトリは各グラウンドステーションの UDP **14550** に、映像は UDP **5600** に送られます。2 台目のカメラは映像ポート + 1、音声は映像ポート + 2 を使います。Web 画面はポート **80** です。全一覧は [ポートとプロトコル](https://docs.uavmatrix.com/ja/reference/ports-and-protocols/) にあります。

### ルーターでポート転送が必要ですか？

いいえ。4G では、ドローンとグラウンドステーションを同じ VPN に入れてください。ライセンスに含まれる Fleet Manager の VPN、または自分で用意した Tailscale や ZeroTier のネットワークを使えます。ドローンは、テレメトリと映像をグラウンドステーションの VPN アドレスへ送ります。[4G による目視外飛行](https://docs.uavmatrix.com/ja/guides/bvlos-4g/) をご覧ください。

### TCP 5760 でまだ接続できますか？

いいえ。v6.5.0 以降、TCP 5760 は閉じられています。追加したグラウンドステーションだけがデータを受け取れます。コンピューターを送信先として追加し、UDP で接続してください。

### インターネットがなくても動きますか？

はい。フライトコントローラーとのリンク、テレメトリ、映像は電源を入れると、インターネットを待たずに始まります。ローカルの Wi-Fi ネットワークや無線リンクでも動作します。ライセンスのアクティベートには、一度だけインターネットが必要です。その後、通信が途切れてライセンスの確認に失敗しても、デバイスは無効になりません。

## ライセンスとアカウント

> ドローンをアクティベートするには UAVcast-Pro のライセンスが必要です。UAVmatrix ストアで購入してください。
>
> [UAVcast-Pro を購入](https://uavmatrix.com/ja/checkout) · [プランと料金を見る](https://uavmatrix.com/ja/products)

### ライセンスがアクティベートできません。どうすればよいですか？

[ライセンスをアクティベートできない](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/) をご覧ください。主な原因は、キーの入力ミス、空いているデバイス枠がないこと、またはデバイスがインターネットに接続されていないことです。

### ライセンスが期限切れになるとどうなりますか？

UAVcast-Pro はロックされます。Web 画面では **Application** しか開けず、更新するまでテレメトリ、映像、その他のサービスは停止します。有効期限の前にストアで更新し、ドローンでキーを検証してください。[ライセンスの期限切れ](https://docs.uavmatrix.com/ja/get-started/license-activation/#when-a-license-expires) をご覧ください。

### Fleet Manager はライセンスに含まれていますか？

はい。Fleet Manager は VPN を含めて、UAVcast-Pro のライセンスに追加料金なしで含まれています。

### SD カードを交換しました。新しいライセンスが必要ですか？

いいえ。ただし、デバイスは新しいものとして扱われ、枠を 1 つ使います。古いエントリーは **Application → License Manager → Activated Devices** で登録解除してください。

### Fleet Manager は別製品ですか？

Fleet Manager は、多数のドローンを管理するための UAVmatrix の Web ダッシュボードです。アドレスは [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) です。UAVcast-Pro のライセンスに含まれています。uavmatrix.com のアカウントでサインインし、ペアリングする各ドローンには、組織のメンバーが所有する有効な UAVcast-Pro ライセンスが必要です。[Fleet Manager](https://docs.uavmatrix.com/ja/fleet-manager/) をご覧ください。

### Fleet Manager にドローンをペアリングするにはどうしますか？

UAVcast-Pro で **Fleet Management** を開き、**Connect to Fleet Manager** を押します。5 分以内に、Fleet Manager の **Fleet → Pair Device** で 8 桁のコードを入力してください。[最初の UAV をペアリングする](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/) をご覧ください。失敗する場合は [ペアリングコードが無効、または期限切れ](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/) を確認してください。

## アップデートとデータ

### UAVcast-Pro はどのようにアップデートしますか？

**Application → Update Application** を開き、**Select version to update** でバージョンを選んで **Update Now** を押します。カードに **Pending Restart** と表示されたら、**Restart Now** を押してください。インストーラーをもう一度実行することもできます。

### v4 または v5 の設定を取り込めますか？

いいえ。v6 では新しいデータベースを使うため、新規インストール後に設定し直してください。v6 の中での移行には、**Application → Database → Backup Database** と **Restore Database** を使うと、インストール間で設定を移せます。

### 映像を録画できますか？

はい。v6.5.1 から対応しています。フライトマップからカメラ 1 と 2 を録画したり、機体がアーム中に自動で録画したりできます。テレメトリのログも一緒に保存されます。[フライトを録画して確認する](https://docs.uavmatrix.com/ja/guides/recording-flight-review/) をご覧ください。

### UAVcast-Pro のファイルはどこに保存されますか？

`/opt/uavcast-pro` の下です。データベース `uavcast.db`、`logs/`、`recordings/`、`missions/` があります。[サービスとファイル](https://docs.uavmatrix.com/ja/reference/services-and-files/) をご覧ください。

### 管理者のパスワードを忘れました。

Web 画面にパスワードのリセット機能はありません。別の管理者が **Users** で自分のユーザーを削除し、作り直せます。自分だけが管理者だった場合は、自分で復旧できません。[管理者パスワードを忘れた場合](https://docs.uavmatrix.com/ja/uavcast-pro/users/#forgot-the-admin-password) に記載の情報を添えて、**[support@uavmatrix.com](mailto:support@uavmatrix.com)** にご連絡ください。

### 助けが必要な場合はどうすればよいですか？

[サポート用のログを収集する](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/) の手順でログを集め、**[support@uavmatrix.com](mailto:support@uavmatrix.com)** にメールしてください。または [UAVmatrix Discord](https://discord.gg/xwqMTXh) で質問してください。

Source: https://docs.uavmatrix.com/ja/troubleshooting/faq/

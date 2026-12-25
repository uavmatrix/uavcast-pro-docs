# Fleet Manager よくある質問

> Fleet Manager のよくある質問への回答：ドローン数の上限、ライセンス、VPN、地上局、ArduPilot と PX4、データの保存期間、ドローンの移動について。

### Fleet Manager を使うには何が必要ですか？

UAVmatrix アカウントと、有効化された UAVcast-Pro のライセンスを持つドローンが必要です。各ドローンのライセンスは、組織のメンバーが所有している必要があります。[ライセンスとデバイス枠](https://docs.uavmatrix.com/ja/fleet-manager/licenses/) を参照してください。

### Fleet Manager には追加料金がかかりますか？

いいえ。Fleet Manager は UAVcast-Pro のライセンスに含まれています。別のサブスクリプションはなく、チームメンバーは無料です。

### 何台のドローンを管理できますか？

Fleet Manager 自体に上限はありません。各ドローンには UAVcast-Pro のライセンスのアクティベートが 1 回ずつ必要なので、ドローンの数は持っているライセンスとデバイス枠に従います。

### チームメンバーにもライセンスは必要ですか？

いいえ。必要なだけ管理者や閲覧者を招待できます。[チームを招待する](https://docs.uavmatrix.com/ja/fleet-manager/team/) を参照してください。

### ロールは何がありますか？

**オーナー**、**管理者**、**閲覧者** です。「メンバー」というロールはありません。[ロールと権限](https://docs.uavmatrix.com/ja/fleet-manager/team/roles-and-permissions/) を参照してください。

### ペアリングコードはどこで取得しますか？

ドローンで取得します。UAVcast-Pro で **フリート管理 → Fleet Manager に接続** を開きます。5 分間有効な 8 桁のコードが表示されます。そのコードを Fleet Manager の **フリート → デバイスをペアリング** に入力します。[最初のドローンを追加する](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/) を参照してください。

### Fleet Manager は 4G/LTE で動作しますか？

はい。ドローンは TCP 8883 で Fleet Manager へ外向きに接続するため、グローバル IP アドレスがなくても、携帯事業者の NAT の内側で動作します。携帯事業者がポート 8883 をブロックしていないことが必要です。

### VPN は必要ですか？

Fleet Manager を経由して、ドローンの映像とテレメトリを地上局に送る場合にだけ必要です。地図、テレメトリ、コマンド、ミッション、ターミナル、UAVcast-Pro へのリモートアクセスは、VPN がなくても動作します。[ネットワークと VPN](https://docs.uavmatrix.com/ja/fleet-manager/network/) を参照してください。

### 1 台の地上局で複数のドローンを受信できますか？

はい。各[ストリームバインディング](https://docs.uavmatrix.com/ja/fleet-manager/network/stream-bindings/) には、その地上局の中に専用のポートの範囲が割り当てられます。2 台目のカメラと音声にも対応しています。最初のドローンは 5600 / 14550 を使います。

### 自分の ZeroTier や Tailscale のネットワークを引き続き使えますか？

はい。Fleet Manager のストリームバインディングが不要な場合は可能です。ペアリング時に VPN を辞退できます。承諾すると、すでに Tailscale ネットワークに参加しているドローンは組織のネットワークに移動します。ZeroTier のドローンは、ZeroTier のネットワークを保ったまま、組織のネットワークにも参加します。ZeroTier から離れるのは、ドローンのペアリングを解除したときだけです。

### ArduPilot と PX4 に対応していますか？

Fleet Manager は、UAVcast-Pro が通信できる MAVLink のフライトコントローラー（ArduPilot または PX4）であれば動作します。ライブ地図、テレメトリ、状態表示、ターミナル、ストリームバインディングは、どちらでも同じです。飛行モードの操作は、Copter、Plane、Rover、Sub 向けの ArduPilot のモードを使い、ミッションのコマンド一覧も ArduPilot の名称に従います。そのため PX4 では、地上局でモードを変更し、ミッションを計画してください。

### Fleet Manager だけでドローンを飛ばせますか？

Fleet Manager では、モードの変更、アーム、ミッションの開始、一時停止、停止ができます。手動のスティック操作には対応していません。常に、地上局または RC 送信機を持つパイロットが操縦できる状態にしてください。現地の規則にも従ってください。

### 飛行履歴はどのくらい保存されますか？

初期設定では最大 1 年です。オーナーと管理者は、7 日、14 日、30 日、60 日、90 日、または 6 か月に短縮できます。[飛行履歴](https://docs.uavmatrix.com/ja/fleet-manager/map/flight-history/#how-long-history-is-kept) を参照してください。

### フライトログを書き出せますか？

現時点ではできません。Fleet Manager は地図上で飛行を再生しますが、ファイルの書き出しや、`.tlog`、DataFlash、映像の保存は行いません。

### Fleet Manager はメールでアラートを送りますか？

まだ送りません。状態は地図、フリート一覧、UAV ページにリアルタイムで表示されます。[状態表示と通知](https://docs.uavmatrix.com/ja/fleet-manager/alerts-and-status/) を参照してください。

### ドローンの接続が切れるとどうなりますか？

20 秒間データがないと **オフライン** と表示されます。データ接続が戻ると、ドローンは自動的に再接続します。機体がどう動くかは、フライトコントローラー自身のフェイルセーフが決めます。Fleet Manager は、接続が切れた場合にも何もコマンドを送りません。

### ドローンを別の組織に移すにはどうすればよいですか？

現在の組織からドローンを削除し（その組織での履歴も削除されます）、新しい組織にペアリングします。[ドローンの削除または移行](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/) を参照してください。

### 別のメールアドレスでライセンスを購入しました。どうすればよいですか？

そのメールアドレスを組織に招待するか、サポートに依頼して、アカウントに追加のライセンス用メールとして登録してもらってください。[別のメールで購入したライセンス](https://docs.uavmatrix.com/ja/fleet-manager/licenses/#licenses-bought-with-another-email) を参照してください。

### モバイルアプリはありますか？

ブラウザで使える、スマートフォン向けの[簡易表示](https://docs.uavmatrix.com/ja/fleet-manager/lite-view/) があります。

### データは安全ですか？

各ドローンには専用の TLS クライアント証明書があり、組織ごとに暗号化された VPN があります。また、ロールはサーバー側で強制されます。[セキュリティとプライバシー](https://docs.uavmatrix.com/ja/fleet-manager/security/) を参照してください。

Source: https://docs.uavmatrix.com/ja/fleet-manager/faq/

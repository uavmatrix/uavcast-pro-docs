# Fleet Manager に最初のドローンを追加する

> 8 桁のペアリングコードを使って、UAVcast-Pro のドローンを組織にペアリングし、フリート地図でライブ表示するまでの手順です。

ペアリングとは、UAVcast-Pro を実行しているドローン 1 台を、組織に結び付けることです。ペアリング後、ドローンは証明書で認証された接続を Fleet Manager との間で保ち、再起動やネットワークの変更のあとも自動的に再接続します。ドローンのペアリングは 1 回だけで、約 2 分で完了します。

ブラウザのタブを 2 つ使います。ドローンの UAVcast-Pro の Web 画面と、Fleet Manager です。両方を開いたままにしてください。

## 始める前に

- **UAVcast-Pro がインストールされ、ライセンスが有効化されていること。** ライセンスがないと、UAVcast-Pro はペアリングを開始できず、**No valid license found. Please activate your license first.** と表示します。[ライセンスを有効化する](https://docs.uavmatrix.com/ja/get-started/license-activation/) を参照してください。
- **ライセンスの所有者が組織のメンバーであること。** Fleet Manager は、UAVmatrix ストアにおけるライセンス所有者のメールアドレスを、メンバーのメールアドレスと比較します。[ライセンス](https://docs.uavmatrix.com/ja/fleet-manager/licenses/) を参照してください。
- **組織のオーナーまたは管理者のロール。** 閲覧者には **デバイスをペアリング** が表示されません。[ロールと権限](https://docs.uavmatrix.com/ja/fleet-manager/team/roles-and-permissions/) を参照してください。
- **ドローンのインターネット接続。** Ethernet、Wi-Fi、またはセルラーモデム経由で、外向きの HTTPS（TCP 443）と TCP **8883** が開放されている必要があります。ポート 8883 は、Fleet Manager との暗号化された MQTT 接続に使われます。
- **UAVcast-Pro 6 の最新リリース。** ペアリングは、UAVcast-Pro の **管理 → フリート管理** から始めます。Fleet Manager からのアーム、ディスアーム、飛行前のキャリブレーションには、UAVcast-Pro 6.3.0_rc13 以降が必要です。Fleet Manager は、古いドローンにはそのことを示すバージョンのバッジを付けます。

## ドローンをペアリングする

1. **UAVcast-Pro でペアリングコードを取得します。** ドローンの Web 画面を開きます。サイドバーの **管理** で **フリート管理** を選び、**Fleet Manager に接続** を選択します。UAVcast-Pro に 8 桁の **ペアリングコード**、**有効期限** のカウントダウン、**Manager がペアリングを確認するのを待っています...** が表示されます。

   ![「Fleet Manager に接続」ボタンを表示した UAVcast-Pro の「Fleet Manager に接続」カード](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *ペアリング前の UAVcast-Pro の「フリート管理」。「Fleet Manager に接続」を選択すると、8 桁のコード、「有効期限」のカウントダウン、「Manager がペアリングを確認するのを待っています...」が表示されます。*

   > **コードの有効期間は 5 分です**
   >
   > 入力する前にカウントダウンが終わった場合は、もう一度 **Fleet Manager に接続** を選択してください。入力するのは、いま画面に表示されているコードにしてください。UAVcast-Pro は、最新のコードだけを待ち受けています。

2. **Fleet Manager を開きます。** **フリート** に移動し、**デバイスをペアリング** を選択します。**UAV をペアリング** ウィザードが開きます。

3. **組織を選びます。** **組織** の手順で、ドローンを所属させたい組織を選び、**続行** を選択します。一覧に表示されるのは、オーナーまたは管理者である組織だけです。組織が 1 つだけの場合は、Fleet Manager が自動的に選び、この手順を省略します。

4. **コードを入力します。** **ペアリングコード** の手順で、8 桁を入力し、**続行** を選択します。Fleet Manager がコードを確認し、**デバイスの確認** に進みます。

   ![8 桁のコードを入力した、UAV をペアリングウィザードの「ペアリングコード」の手順](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *フリート → デバイスをペアリング、「ペアリングコード」の手順。進行バーに「組織」の手順が完了と表示されています。*

5. **デバイスを確認します。** UAVcast-Pro が送ってきた詳細を確認します。**名前**、**ホスト名**、**OS**、**アーキテクチャ**、**UAVcast バージョン** が、目の前のドローンと一致しているか確かめてから、**ペアリングを完了** を選択します。

   ![名前、ホスト名、OS、アーキテクチャ、UAVcast バージョンを表示した「デバイスの確認」の手順](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *「デバイスの確認」の手順：名前、ホスト名、OS、アーキテクチャ、UAVcast バージョンが、目の前のドローンと一致しているか確認してください。*

6. **ドローンに名前を付けます。** **ペアリングが完了しました** と、**UAV 名** の欄が表示されます。機体記号や「Survey-14」など、チームが地図で見分けられる名前を入力し、**保存** を選択します。名前は、ドローンがオンラインになると UAVcast-Pro に同期されます。**UAV を表示** を選択すると、ドローンのページが開きます。

   ![UAV 名の欄と「UAV を表示」ボタンがある「ペアリングが完了しました」の画面](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *「ペアリングが完了しました」の画面。UAV 名の欄を機体記号に編集した状態。*

その間、UAVcast-Pro は 5 秒ごとに問い合わせを行い、ドローンの証明書と接続設定を受け取ります。UAVcast-Pro の **フリート管理** ページの表示は **接続済み** に切り替わります。

## 接続を確認する

ドローンは数秒以内に **フリート** と **フリート地図** に表示されます。バッジは次のように表示されます。

| バッジ | 意味 |
| --- | --- |
| **ペアリング中** | Fleet Manager が証明書を発行し、ドローンの最初のハートビートを待っています。 |
| **オンライン** | ドローンが接続されています。UAVcast-Pro は 5 秒ごとにハートビートを送ります。 |
| **オフライン** | 20 秒間データを受信していません。カードには、最後に確認された時刻が表示されます。 |

バッジが **ペアリング中** のままか **オフライン** になる場合は、ドローンから、ポート 8883 で Fleet Manager に接続できるかを確認してください。

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

`succeeded!` で終わる行が表示されれば、ポートは開いています。それ以外の結果は、ファイアウォールや、ポートをブロックしている携帯事業者が原因と考えられます。[Fleet Manager でドローンがオフライン](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/) を参照してください。

## 地上局への映像とテレメトリの送信

ペアリングではストリームは開始されず、Fleet Manager はペアリングしたドローンをテレメトリとともにライブマップにすでに表示します。追加の設定は不要です。ご自身のコンピューターの別の地上管制ソフトウェアで飛ばすには、[地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/) を参照してください。MavCraft は直接リンク経由で、QGroundControl と Mission Planner はドローン自身の VPN 経由で接続します。

## ペアリングに失敗したとき

| メッセージ | 原因と対処 |
| --- | --- |
| **無効なペアリングコードです** | そのようなコードはありません。桁を確認するか、UAVcast-Pro で新しいコードを取得してください。 |
| **このペアリングコードは有効期限が切れています** | 5 分を超えています。UAVcast-Pro で **Fleet Manager に接続** をもう一度選択してください。 |
| **このペアリングコードはすでに使用されています** | あなたか同僚が、すでにこのコードを使っています。もう一度ペアリングする前に、**フリート** でドローンを確認してください。 |
| **ライセンスの所有者が、この組織のメンバーではありません** | ドローンのライセンスは、メンバーではないメールアドレスに属しています。その人を招待するか、サポートに依頼して、そのメールアドレスをアカウントに追加してもらってください。[ライセンス](https://docs.uavmatrix.com/ja/fleet-manager/licenses/#licenses-bought-with-another-email) を参照してください。 |
| **ライセンスの有効期限が切れています** / **ライセンスは返金済みです** | ドローンのライセンスは、もう有効ではありません。更新するか、UAVcast-Pro で別のライセンスをアクティベートしてください。 |
| **この UAV はすでに組織にペアリングされています** | ドローンは別の組織に所属しています。先にそちらの組織から削除する必要があります。[ドローンの削除または移行](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/) を参照してください。 |
| **試行回数が多すぎます。1 分ほど待ってから、もう一度お試しください。** | 1 分間に 10 回を超えるコードの確認、または 5 回を超えるペアリングの試行がありました。1 分待ってください。 |

ほかの原因と確認方法は、[ペアリングコードが無効または期限切れ](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/) を参照してください。

## 同じドローンの再ペアリング

同じ組織に再度ペアリングすると、ドローンの名前とテレメトリ履歴は保たれ、証明書だけが更新されます。UAVcast-Pro で **Fleet から切断** を選択した後や、Fleet Manager に **再ペアリングが必要** と表示された場合に必要です。[ドローンの再ペアリング](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) を参照してください。

Source: https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/

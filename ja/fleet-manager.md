# Fleet Manager

> UAVmatrix Fleet Manager は、UAVcast-Pro を搭載したすべてのドローンを 1 つのライブ地図で追跡し、リモート操作、ミッション、地上局への接続、チームのロール管理を提供します。

UAVmatrix Fleet Manager は、多数のドローンを 1 か所から運用するための Web アプリです。[fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) からアクセスできます。UAVcast-Pro を搭載したドローンは、どれでも組織にペアリングできます。ペアリングすると、ライブ地図で位置を確認し、ターミナルを開き、コマンドを送り、ミッションをアップロードして、映像とテレメトリをパイロットの使う地上局に送ることができます。

![統計カード、UAV の状態一覧、最近のアクティビティを表示した Fleet Manager のダッシュボード](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*ダッシュボード：統計カード、UAV の状態一覧、複数のチームメンバーによる最近のアクティビティ。*

## できること

[最初のドローンを追加する8 桁のコードで、UAVcast-Pro のドローンを約 2 分でペアリングします。](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/)[フリートをライブで追跡すべてのドローンを 1 つの地図に表示し、状態の円、5 分間の軌跡、追従モードを備えています。](https://docs.uavmatrix.com/ja/fleet-manager/map/)[ドローンをリモートで操作ブラウザから、飛行モード、アームとディスアーム、ミッション、飛行前のキャリブレーションを行えます。](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remote-control/)[地上局を接続MavCraft からは直接リンク経由で、QGroundControl や Mission Planner からはご自身の VPN 経由で飛ばせます。](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/)[チームを招待組織ごとに、オーナー、管理者、閲覧者のロールを設定できます。](https://docs.uavmatrix.com/ja/fleet-manager/team/)[ミッションを計画地図上にウェイポイントを描き、組織用にミッションを保存して、任意のドローンにアップロードします。](https://docs.uavmatrix.com/ja/fleet-manager/missions/)

## 仕組み

Fleet Manager がフライトコントローラーと直接やり取りすることはありません。その役割は、ドローンのコンパニオンコンピューター上の UAVcast-Pro が担い、Fleet Manager との間で暗号化された接続を 1 本保ちます。

1. **ペアリング。** UAVcast-Pro がペアリングコードを要求します。そのコードを Fleet Manager に入力します。Fleet Manager は、ドローン専用のクライアント証明書を発行します。
2. **制御チャネル。** ドローンは、その証明書で認証し、TLS 上でポート **8883** を使って Fleet Manager の MQTT ブローカーに接続します。テレメトリ、ハートビート、コマンド、ターミナルセッション、UAVcast-Pro の Web 画面へのリモートアクセスは、すべてこの接続を通ります。ドローンは常に外向きに接続するため、NAT や携帯回線の内側でも動作します。
3. **地上管制ソフトウェア（任意）。** ご自身のコンピューターのソフトウェアからもドローンを操縦するには、MavCraft は直接リンク経由で、QGroundControl と Mission Planner はドローン自身の VPN 経由で接続します。Fleet Manager は、ドローンの表示と操作にこれらを必要としません。[地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/) を参照してください。

## 用語

| 用語 | Fleet Manager での意味 |
| --- | --- |
| **組織** | あなたの会社またはチームです。ドローン、ミッション、メンバーは、1 つの組織に属します。各ユーザーは 1 つの組織を所有でき、ほかの任意の数の組織のメンバーにもなれます。 |
| **UAV** | UAVcast-Pro を実行するドローン（ローバー、ボート、その他の機体を含む）です。一度に 1 つの組織にペアリングされます。Fleet Manager は、UAVcast-Pro がコンパニオンコンピューターの CPU のシリアル番号とブートディスクから導出するデバイス ID で識別します。そのため、再起動やネットワークの変更を経ても、機体の識別情報は変わりません。 |
| **ペアリング** | UAVcast-Pro に表示される 8 桁のコードを使って、UAV を組織に結び付けることです。コードの有効期間は 5 分です。 |
| **地上局（GCS）** | MavCraft、QGroundControl、Mission Planner などを実行し、ドローンの映像とテレメトリを受信するノートパソコンまたは PC です。[地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/) を参照してください。 |
| **Connect ID** | ドローンの直接リンクを識別するコードです。MavCraft に貼り付けると、VPN なしでドローンを操縦できます。 |
| **ロール** | **オーナー**、**管理者**、**閲覧者** のいずれかを、組織ごとに設定します。閲覧者は見るだけです。管理者とオーナーは、ペアリング、操作、設定ができます。[ロールと権限](https://docs.uavmatrix.com/ja/fleet-manager/team/roles-and-permissions/) を参照してください。 |
| **ライセンスとデバイス枠** | ペアリングされるすべての UAV には、組織のメンバーが所有する有効な UAVcast-Pro のライセンスが必要です。チームメンバーはデバイス枠を消費しません。[ライセンス](https://docs.uavmatrix.com/ja/fleet-manager/licenses/) を参照してください。 |
| **状態とアラート** | 地図とフリート一覧に表示される、オンライン、オフライン、MAVLink なし、GPS の警告と、システムのお知らせです。[状態表示と通知](https://docs.uavmatrix.com/ja/fleet-manager/alerts-and-status/) を参照してください。 |

## 必要なもの

Fleet Manager は UAVcast-Pro のライセンスに含まれています。別のサブスクリプションも、追加のデバイス枠も必要ありません。

> Fleet Manager は UAVcast-Pro のライセンスに含まれます。ペアリングするドローンごとに 1 つ必要です。
>
> [UAVcast-Pro を購入](https://uavmatrix.com/ja/checkout) · [プランと料金を見る](https://uavmatrix.com/ja/products)

- UAVmatrix アカウント（[uavmatrix.com](https://uavmatrix.com/) でライセンスを購入する際に使うものと同じです）。
- UAVcast-Pro がインストールされ、そのライセンスが有効化された、少なくとも 1 台のコンパニオンコンピューター。[インストール](https://docs.uavmatrix.com/ja/get-started/installation/) と [ライセンスを有効化する](https://docs.uavmatrix.com/ja/get-started/license-activation/) を参照してください。
- ドローンがインターネットに接続でき、外向きの HTTPS（443）と TCP **8883** が開放されていること。

## 最初に行うこと

1. [組織を設定する](https://docs.uavmatrix.com/ja/fleet-manager/set-up-organization/)
2. [最初のドローンを追加する](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/)
3. [地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/)
4. [チームを招待する](https://docs.uavmatrix.com/ja/fleet-manager/team/)

Source: https://docs.uavmatrix.com/ja/fleet-manager/

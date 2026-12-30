# Fleet Manager でドローンのフリートを導入する

> 先にライセンスを計画し、20 台以上の UAVcast-Pro ドローンに名前を付けて UAVmatrix Fleet Manager にペアリングして接続します。チームのロールと地上局についても説明します。

このガイドでは、たとえば 20 台のドローンを [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/ja/fleet-manager/) へまとめて導入する手順を説明します。対象は、ライセンス、名前付け、ペアリング、そして地上局とドローンの接続です。各ドローンは、フライトコントローラーを接続し、インターネットに接続した状態で UAVcast-Pro が動作していることを前提とします。

## 1. ライセンスを計画する

ドローンをペアリングできるかどうかは、次の 2 つのルールで決まります。

- **各ドローンには、そのデバイスで有効な UAVcast-Pro ライセンスが必要です。** 1 つのライセンスで複数のドローンを対応できます。**「許可されたデバイス」** の数が枠の数になります。20 台のドローンには、1 つ以上のライセンスをまたいで合計 20 枠が必要です。
- **ライセンスは、ペアリング先の組織のメンバーが所有している必要があります。** Fleet Manager は、ライセンスを購入したストアアカウントのメールアドレスと、メンバーのメールアドレスを照合します。購入時に別のアカウントでライセンスを買った場合は、そのアカウントを組織に招待するか、購入に使ったメールアドレスをご自身のユーザーに追加するよう、サポートに依頼してください。

ペアリングの日より前に確認してください。組織外の人が所有するライセンスのドローンは、**「この組織のメンバーはこのライセンスを所有していません」** と表示され、ペアリングが拒否されます。

## 2. 組織とチームを設定する

1. uavmatrix.com のアカウントで [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) にサインインし、組織を作成します。[組織を設定する](https://docs.uavmatrix.com/ja/fleet-manager/set-up-organization/)を参照してください。
2. **「チーム」** で、メンバーを招待します。オーナーと管理者は、ドローンのペアリング、操作、削除ができます。閲覧者は閲覧のみです。[ロールと権限](https://docs.uavmatrix.com/ja/fleet-manager/team/roles-and-permissions/)を参照してください。
3. ドローンが多い場合は、ペアリング作業を 2、3 人の管理者で分担します。ユーザーごとに、1 分あたり 5 回までペアリングできます。この制限は総当たりによる推測を防ぐためのもので、1 人が 20 台を続けてペアリングする場合にも、作業はゆっくり進みます。

## 3. ペアリングの前に全ドローンに名前を付ける

UAVcast-Pro でドローンに付けた名前が、そのまま Fleet Manager での名前になります。たとえば `SURVEY-01` … `SURVEY-20` のように、命名のルールを決めて、機体にも同じラベルを貼ってください。

各ドローンで、UAVcast-Pro → **「フリート管理」** を開き、**「デバイス名」** を入力します。名前を付けないと、ドローンはホスト名で表示されます。後から Fleet Manager で名前を変更することもできます。

## 4. 各ドローンをペアリングする

すべてのドローンで繰り返します。ブラウザーのウィンドウを 2 つ並べて（ドローンの UAVcast-Pro と Fleet Manager）行うと、1 台あたり約 1 分かかります。

1. UAVcast-Pro で **「フリート管理」** を開き、**「Fleet Manager に接続」** を押します。8 桁の **「ペアリングコード」** が表示されます。このコードは 5 分で期限切れになります。
2. Fleet Manager で **「フリート」 → 「デバイスをペアリング」** を開きます。
3. **「組織を選択」** を選び、次に **「ペアリングコードを入力」** を選びます。
4. **「デバイスの確認」**：名前、ホスト名、アーキテクチャー、UAVcast のバージョンを確認して、ペアリングしようとしているドローンに間違いがないことを確かめます。
5. **「ペアリングを完了」** を選択します。UAVcast-Pro で **「Fleet 接続」** が **「接続済み」** に変わります。

![Fleet Manager のペアリングウィザード。「デバイスの確認」の手順で、UAV 名、ホスト名、アーキテクチャー、UAVcast のバージョンが表示されている](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*「フリート」→「デバイスをペアリング」、「デバイスの確認」の手順。*

エラーの内容は、[ペアリングコードが無効または期限切れ](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/)を参照してください。ウィザード全体は、[最初の UAV をペアリングする](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/)で説明しています。

## 5. フリートを確認する

**「フリート」** を開きます。すべてのドローンがオンラインで表示されるはずです。**「フリート地図」** では、フライトコントローラーが測位すると、各ドローンが GPS の位置に表示されます。**「オフライン」** と表示されているドローンは、20 秒間状態を報告していません。[Fleet Manager でドローンがオフラインと表示される](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/)を参照してください。

## 6. 地上局を接続する

Fleet Manager 自体が、すべてのドローンをテレメトリと操縦付きでライブマップに表示します。VPN もセットアップも不要です。オペレーターのコンピューターの地上管制ソフトウェアからドローンを飛ばす場合は、次のとおりです。

- **MavCraft：** Fleet Manager の **Connect GCS** からドローンの **Connect ID** をコピーし、MavCraft に貼り付けます。オペレーターは、UAVcast-Pro の **Ground Control Stations → Direct link** でドローン側の接続を承認します。VPN もポート転送も不要です。
- **QGroundControl または Mission Planner：** UAVcast-Pro でドローン自身の Tailscale または ZeroTier VPN を設定し、ノートパソコンを同じネットワークに参加させて、ドローンの **Ground Control Stations** ページに送信先として、専用のポートとともに追加します。

詳しくは [地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/) を参照してください。

## 7. 日常の運用

- **「再ペアリングが必要」**：Fleet Manager にこのバッジが表示されたら、UAVcast-Pro から一度ドローンを再ペアリングします。名前と履歴は保持されます。[UAV の削除または移管](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/)を参照してください。
- **ドローンの SD カードやボードを交換すると**、それだけでは枠は解放されません。同じライセンスを使うドローンで、**「アプリケーション」 → 「ライセンス管理」 → 「アクティベート済みデバイス」** から古いデバイスを登録解除し、新しいデバイスをペアリングします。
- **ドローンでの遠隔作業**：Fleet Manager の UAV の詳細ページには、ターミナル、ログ、再起動などの操作があります。[UAV の詳細](https://docs.uavmatrix.com/ja/fleet-manager/fleet/uav-details/)を参照してください。

Source: https://docs.uavmatrix.com/ja/guides/fleet-onboarding/

# Fleet Manager とのペアリング

> UAVcast-Pro のドローンを UAVmatrix Fleet Manager に接続します。機体でペアリングコードを取得し、Fleet Manager で入力して、接続の確認、名前の変更、ペアリングの解除を行います。

ペアリングとは、UAVcast-Pro を搭載したドローンを、[UAVmatrix Fleet Manager](https://docs.uavmatrix.com/ja/fleet-manager/)（フリート管理用のクラウドダッシュボード）内の組織に接続することです。ペアリングされると、機体は証明書で認証された暗号化接続を Fleet Manager との間で維持し、再起動やネットワークの変更の後も自動で再接続します。ペアリングは機体で開始し、Fleet Manager で完了します。所要時間は約 2 分です。

## 始める前に

- UAVcast-Pro で、機体に**アクティベート済みのライセンス**があること。ライセンスがないとペアリングは拒否されます（*有効なライセンスが見つかりません。先にライセンスをアクティベートしてください。*）。
- UAVcast-Pro の**管理者**ユーザー。「**フリート管理**」は、読み取り専用ユーザーには表示されません。
- 組織で「**オーナー**」または「**管理者**」のロールを持つ Fleet Manager のアカウント。機体のライセンスは、その組織のメンバーのものである必要があります。
- 機体がインターネットに接続されていて、アウトバウンドの TCP **8883**（TLS 上の MQTT）と HTTPS（443）が許可されていること。

## ドローンをペアリングする

1. ドローンの Web 画面で、「**管理 → フリート管理**」を開きます。
2. 「**Fleet Manager に接続**」を選択します。機体が Fleet Manager にコードを要求し、「**ペアリングコード**」と「**有効期限**」のカウントダウンを表示します。その後、*Manager がペアリングを確認するのを待っています...* と表示されます。
3. 別のタブで [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) にサインインし、「**フリート → デバイスをペアリング**」を開きます。
4. 機体に表示されたコードを入力し、デバイスの詳細（ホスト名、アーキテクチャ、UAVcast-Pro のバージョン）が、手元の機体と一致することを確認します。
5. Fleet Manager で手順を完了します（VPN の選択と名前の設定）。
6. 機体の画面に戻ると、ページが「**Fleet 接続**」に切り替わり、ステータスが「**接続済み**」になります。

![「Fleet Manager に接続」カード。「Fleet Manager に接続」ボタンがあります](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*「管理」→「フリート管理」。まだペアリングされていない機体の画面です。「Fleet Manager に接続」を選ぶと、このカードが 8 桁の「ペアリングコード」と「有効期限」のカウントダウンに置き換わります。*

> **コードの有効期限は 5 分です**
>
> 入力する前に期限が切れた場合は、「**Fleet Manager に接続**」をもう一度選ぶと、新しいコードが表示されます。

Fleet Manager 側（組織、VPN、機体がフリートに入った後の操作を含む）は、[Fleet Manager に最初のドローンを追加する](https://docs.uavmatrix.com/ja/fleet-manager/pair-uav/)で説明しています。

## ペアリング後

「**Fleet 接続**」カードには、次の項目が表示されます。

| 項目 | 意味 |
| --- | --- |
| 「**接続済み**」 / 「**切断**」 | 機体がいま Fleet Manager と通信しているかどうかです。 |
| 「**デバイス名**」 | Fleet Manager に表示される名前です。ここでも Fleet Manager でも編集できます。*Fleet Manager で管理中* と表示される場合は、名前が Fleet Manager 側で設定されています。 |
| 「**ホスト名**」、「**デバイス ID**」 | Fleet Manager がこの機体を識別するための情報です。 |
| 「**Manager の URL**」 | 機体がペアリングされている Fleet Manager のインスタンスです。 |
| 「**最後の接続**」 | 機体が最後に Fleet Manager に接続した時刻です。 |

Fleet Manager が機体から受け取るのは、ライブのテレメトリ（位置、バッテリー、GPS、飛行状態）、UAVcast-Pro のシステムステータス、そしてサービスのリモート操作です。Fleet Manager がストリームバインディングを通じて作成した地上局の送信先は、クラウドのアイコン付きで[グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/)に表示されます。

後から機体を組織の VPN に参加させるには、[仮想プライベートネットワーク](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/)の「**Fleet Manager**」タブを使います。

## ペアリングを解除する

1. 「**管理 → フリート管理**」を開きます。
2. 「**Fleet から切断**」を選び、確認します。

これでペアリングと機体の証明書が削除されます。Fleet Manager で機体を再び使うには、新しいコードで再度ペアリングしてください。また、オフラインのまま一覧に残らないように、Fleet Manager のフリートからも機体を削除してください。

## トラブルシューティング

| 症状 | 確認事項 |
| --- | --- |
| *有効なライセンスが見つかりません。先にライセンスをアクティベートしてください。* | 「**アプリケーション**」でライセンスをアクティベートしてください。[ライセンスとアクティベーション](https://docs.uavmatrix.com/ja/get-started/license-activation/)を参照してください。 |
| Fleet Manager に、ライセンスが組織のメンバーのものではないと表示される | ライセンスが、組織のメンバーではないメールアドレスで購入されています。そのメールアドレスを Fleet Manager に追加するか（[ライセンス](https://docs.uavmatrix.com/ja/fleet-manager/licenses/)を参照）、そのアカウントを組織に招待してください。 |
| コードの期限切れ | 「**Fleet Manager に接続**」をもう一度選択してください。 |
| ペアリング済みですが、ステータスが「**切断**」のまま | 機体が TCP 8883 で Fleet Manager に接続できません。ネットワークによっては、これがブロックされています。機体のインターネット接続とファイアウォールを確認してください。 |

詳しくは、[ペアリングコードが無効](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/)と[Fleet Manager でドローンがオフライン](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/)を参照してください。

Source: https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/

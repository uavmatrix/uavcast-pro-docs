# VPN

> Fleet Manager VPN、または独自の Tailscale や ZeroTier ネットワークで、ドローンと地上局を同じプライベートネットワークに参加させます。4G/LTE でもテレメトリと映像を使えます。

4G/LTE では、ドローンはモバイル事業者から、地上局から届かないアドレスを受け取ります。VPN を使うと、この問題を解決できます。ドローンと地上局は同じプライベートネットワークに参加し、どこにいても、どのネットワークを使っていても、そのネットワーク上の固定のアドレスを受け取ります。サイドバーの「**仮想プライベートネットワーク**」を開いてください。

もっとも簡単な方法は **Fleet Manager VPN** です。UAVcast-Pro のライセンスに含まれています。すでに独自の Tailscale tailnet や ZeroTier ネットワークを運用している場合は、代わりにそちらへ UAVcast-Pro を参加させることもできます。

![「仮想プライベートネットワーク」ページ。VPN は有効、Tailscale を選択、「Fleet Manager」タブを表示し、「VPN 情報」に未接続と表示されている](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Tailscale を選択した「仮想プライベートネットワーク」ページ。このドローンはまだペアリングもログインもされていません。*

## どれを使えばよいか

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| アカウント | Fleet Manager の組織（ライセンスに含まれます） | 自分の Tailscale アカウント | 自分の ZeroTier ネットワーク（自己管理） |
| ドローンでの設定 | ペアリング中または後に、ワンクリック | ブラウザのリンクか認証キーでログイン | ネットワーク ID を貼り付け |
| 地上局 | Fleet Manager の「**ネットワーク**」ページから参加し、ストリームバインディングで配信を設定 | 自分の tailnet に参加 | 自分のネットワークに参加 |
| 向いている用途 | ほとんどの運用者とすべてのフリート | すでに Tailscale を使っているチーム | すでに ZeroTier を使っているチーム |

このページからは、ドローンを一度に 1 つの VPN にしか接続できません。

> **UAVnet は提供終了に向かっています**
>
> UAVnet は、UAVmatrix がホスティングしている ZeroTier コントローラー（uavnet.uavmatrix.com）です。Fleet Manager へ置き換えるため、提供を終了する予定です。ドローンが UAVnet のネットワークを使っている場合は、Fleet Manager VPN に移してください。このページの「**UAVNet コントローラーを開く**」ボタンは、UAVnet を開きます。

## Fleet Manager VPN

Fleet Manager VPN は、組織のプライベートネットワークです。Fleet Manager が Tailscale クライアントを使って運用します。Tailscale アカウントは必要ありません。

1. Fleet Manager で「**ネットワーク**」を開き、まだ有効でなければ「**VPN ネットワークを有効化**」を選択します。[ネットワークと VPN](https://docs.uavmatrix.com/ja/fleet-manager/network/) を参照してください。
2. [ドローンをペアリング](https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/)し、ペアリングの画面で「**この UAV の VPN を有効にする**」にチェックを入れたままにします。すでにペアリング済みのドローンは、このページの「**Fleet Manager**」タブから参加するか（下記参照）、Fleet Manager の「**ネットワーク**」ページにある「**ドローンに送信**」を使って参加させます。
3. Fleet Manager の「**ネットワーク**」ページから、各地上局をネットワークに参加させます: [地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/)。
4. [ストリームバインディング](https://docs.uavmatrix.com/ja/fleet-manager/network/stream-bindings/)を使って、配信をその地上局へ送ります。Fleet Manager が、ドローンの [グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) ページに送信先を自動で追加します。

4G 経由での飛行設定を手順ごとに説明しているのは、[4G で目視外飛行を行う](https://docs.uavmatrix.com/ja/guides/bvlos-4g/)です。

## Tailscale

独自の tailnet を使う場合や、すでにペアリング済みのドローンで Fleet Manager VPN を使う場合に、この方法を使います。UAVcast-Pro が Tailscale をインストールします。ドローンのログイン方法は、3 つのタブのどれかで選びます。

**Web ログイン**

1. 「**VPN を有効にする**」を「**はい**」に設定し、「**サービス**」で **Tailscale** を選択します。
2. 「**Web ログイン**」で「**ログイン URL を生成**」を選択し、次に「**このデバイスを認証**」を選択します。
3. 新しいタブで Tailscale にログインし、デバイスを承認します。
4. UAVcast-Pro に戻ると、ステータスが「**接続済み**」に変わり、「**IPv4 アドレス**」「**ホスト名**」「**Tailnet**」が表示されます。

**認証キー**

1. [Tailscale 管理コンソール](https://login.tailscale.com/admin/settings/keys)で認証キーを生成します。事前承認済みにしてください。複数のドローンを設定する場合は、再利用できるようにします。
2. UAVcast-Pro で **Tailscale** を選び、「**認証キー**」を開いて、キー（`tskey-auth-…`）を貼り付けます。必要に応じて「**ホスト名（任意）**」も設定します。
3. 「**認証キーで接続**」を選択します。

ブラウザがすぐに使えないドローンや、多数のドローンを同じ方法で設定する場合に使います。

**Fleet Manager**

ドローンが [Fleet Manager とペアリング](https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/)済みで、組織で VPN が有効になっている場合は、「**Fleet Manager VPN に接続**」を選択します。接続には最大 30 秒かかることがあります。その後、ステータスに「**Fleet Manager に接続済み**」と表示されます。

まだペアリングしていませんか。タブには「**Fleet Manager とペアリングされていません**」と表示され、「**Fleet Manager のペアリングへ**」へのリンクがあります。

地上局に Tailscale をインストールし、同じ tailnet にログインします。その Tailscale IP（`100.x.y.z`）を、グラウンドステーションの送信先に使ってください。

接続中、「**インターフェースを停止**」は、ログアウトせずに Tailscale のインターフェースを停止します。「**インターフェースを開始**」で再び開始し、「**ログアウト**」でデバイスを tailnet から削除します。

> **Fleet Manager VPN は、独自の Tailscale ログインを置き換えます**
>
> Fleet Manager VPN は、Fleet Manager 独自のログインサーバーを使う Tailscale 上で動作します。接続すると、ドローンは独自の tailnet からログアウトされます。SSH セッションがその tailnet 経由の場合は切断されます。この操作は、ローカルネットワークから行ってください。

## ZeroTier

独自の ZeroTier ネットワークを運用している場合に使います。たとえば ZeroTier Central で管理している場合や、自分のコントローラーを使っている場合です。

### ドローンを参加させる

1. UAVcast-Pro で「**仮想プライベートネットワーク**」を開きます。
2. 「**VPN を有効にする**」を「**はい**」に設定します。
3. 「**サービス**」で **ZeroTier** を選択します。
4. 16 文字のネットワーク ID を「**ネットワーク ID**」に貼り付け、「**ネットワークに参加**」を選択します。
5. ネットワークがプライベートの場合は、ZeroTier コントローラーでドローンを承認します。すると「**ZeroTier ネットワーク**」パネルに「**接続済み**」と **デバイス IP** が表示されます。

**アクセス拒否**は、そのメンバーがまだ承認されていないことを意味します。

### 地上局を参加させる

1. 地上局のコンピューターに [ZeroTier One](https://www.zerotier.com/download/) をインストールします。
2. 同じネットワーク ID に参加します。Windows と macOS では、ZeroTier のタスクトレイ（Windows）またはメニューバー（macOS）のアイコンから **Join New Network** を選びます。Linux では `sudo zerotier-cli join <network-id>` を実行します。
3. コントローラーで承認し、割り当てられた IP アドレスを控えます。

[グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/)で、「**送信先の IP またはホスト**」を地上局の **ZeroTier** IP に設定します。これでテレメトリと映像が VPN を経由して届きます。

> **Wi-Fi と 4G の切り替え**
>
> ZeroTier と Tailscale は、利用可能な中で最適なネットワークに自動で追従します。現場では Wi-Fi で開始し、Wi-Fi の範囲外に出ると、アドレスを変えずに通信がモデムへ移ります。

## 設定一覧

| 設定 | 既定値 | 値 | 備考 |
| --- | --- | --- | --- |
| **VPN を有効にする** | **いいえ** | **はい**、**いいえ** |  |
| **サービス** | **ZeroTier** | **ZeroTier**、**Tailscale** | VPN を有効にするまで無効です。 |
| **ネットワーク ID**（ZeroTier） | 空 | 16 文字の ZeroTier ネットワーク ID | 自分の ZeroTier コントローラーで発行されたものです。 |
| **認証キー**（Tailscale） | 空 | `tskey-auth-…` |  |
| **ホスト名（任意）**（Tailscale） | システムのホスト名 | テキスト | Tailscale の管理コンソールに表示される名前です。 |

## トラブルシューティング

| 症状 | 確認事項 |
| --- | --- |
| ZeroTier に **アクセス拒否** と表示される | ZeroTier コントローラーで、メンバーを承認してください。 |
| 接続済みだが、地上局にテレメトリが届かない | 送信先が LAN の IP のままです。地上局の VPN IP を使い、そのファイアウォールで UDP 14550 と 5600 を許可してください。 |
| *利用可能な VPN 情報はありません* | VPN が無効か、サービスが動作していません。**VPN を有効にする** と **操作ログ** を確認してください。 |
| Tailscale の Web ログインで *認証 URL がありません* と表示される | 代わりに **認証キー** タブを使ってください。 |

インターフェースは [ネットワーク](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/networks/) ページに、`zt…`（ZeroTier）または `tailscale0` として表示され、**VPN** と表示されます。

それでも解決しない場合は、[VPN は接続されているがドローンに到達できない](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/)を参照してください。

Source: https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/

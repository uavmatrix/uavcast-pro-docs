# VPN

> ご自身の Tailscale または ZeroTier ネットワークで、ドローンと地上局を同じプライベートネットワークに参加させます。4G/LTE でもテレメトリと映像を使えます。

4G/LTE では、ドローンはモバイル事業者から、地上局から届かないアドレスを受け取ります。VPN を使うと、この問題を解決できます。ドローンと地上局は同じプライベートネットワークに参加し、どこにいても、どのネットワークを使っていても、そのネットワーク上の固定のアドレスを受け取ります。サイドバーの「**仮想プライベートネットワーク**」を開いてください。

UAVcast-Pro は、ドローンをご自身の **Tailscale** tailnet または **ZeroTier** ネットワークに参加させます。すでに使っているものを選ぶか、チームで最も設定しやすいものを選んでください。

![VPN を有効にし、Tailscale を選択して、VPN 情報に未接続と表示されている「仮想プライベートネットワーク」ページ](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*未ログインのドローンで Tailscale を選択した「仮想プライベートネットワーク」ページ。*

> **Fleet Manager は独自の VPN を運用しなくなりました**
>
> Fleet Manager は、ドローンをライブマップに表示し、各ドローン自身の暗号化された接続を通じて操縦します。設定すべき VPN はありません。このページの VPN は、QGroundControl や Mission Planner などの地上局へテレメトリと映像を直接送る場合にだけ使います。ペアリング済みのドローンを地上局から操縦する方法は、[Fleet Manager に地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/)を参照してください。

## どちらを使えばよいか

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| アカウント | ご自身の Tailscale アカウント | ご自身の ZeroTier ネットワーク（自己管理） |
| ドローンでの設定 | ブラウザのリンクか認証キーでログイン | ネットワーク ID を貼り付け |
| 地上局 | 自分の tailnet に参加 | 自分のネットワークに参加 |
| 向いている用途 | すでに Tailscale を使っているチーム | すでに ZeroTier を使っているチーム |

このページからは、ドローンを一度に 1 つの VPN にしか接続できません。

> **UAVnet は提供を終了します**
>
> UAVnet は、UAVmatrix がホストしている ZeroTier コントローラー（uavnet.uavmatrix.com）で、提供を終了します。ドローンが UAVnet のネットワークを使っている場合は、ご自身の Tailscale または ZeroTier ネットワークに移行してください。このページの「**UAVNet コントローラーを開く**」ボタンは、UAVnet を開きます。

## Tailscale

UAVcast-Pro が Tailscale をインストールします。2 つのタブのどちらかで、ドローンのログイン方法を選んでください。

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

地上局に Tailscale をインストールし、同じ tailnet にログインします。その Tailscale IP（`100.x.y.z`）を、**Ground Control Stations** の送信先に使ってください。

接続中、「**インターフェースを停止**」は、ログアウトせずに Tailscale のインターフェースを停止します。「**インターフェースを開始**」で再び開始し、「**ログアウト**」でデバイスを tailnet から削除します。

## ZeroTier

ご自身の ZeroTier ネットワークを運用している場合に使います。たとえば ZeroTier Central で管理している場合や、ご自身のコントローラーを使っている場合です。

### ドローンを参加させる

1. UAVcast-Pro で「**仮想プライベートネットワーク**」を開きます。
2. 「**VPN を有効にする**」を「**はい**」に設定します。
3. 「**サービス**」で **ZeroTier** を選択します。
4. 16 文字のネットワーク ID を「**ネットワーク ID**」に貼り付け、「**ネットワークに参加**」を選択します。
5. ネットワークがプライベートの場合は、ZeroTier コントローラーでドローンを承認します。すると「**ZeroTier ネットワーク**」パネルに「**接続済み**」と **デバイス IP** が表示されます。

**ACCESS_DENIED** は、そのメンバーがまだ承認されていないことを意味します。

### 地上局を参加させる

1. 地上局のコンピューターに [ZeroTier One](https://www.zerotier.com/download/) をインストールします。
2. 同じネットワーク ID に参加します。Windows と macOS では、ZeroTier のタスクトレイ（Windows）またはメニューバー（macOS）のアイコンから **Join New Network** を選びます。Linux では `sudo zerotier-cli join <network-id>` を実行します。
3. コントローラーで承認し、割り当てられた IP アドレスを控えます。

[Ground Control Stations](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) で、「**送信先の IP またはホスト**」を地上局の **ZeroTier** IP に設定します。これでテレメトリと映像が VPN を経由して届きます。

> **Wi-Fi と 4G の切り替え**
>
> ZeroTier と Tailscale は、利用可能な中で最適なネットワークに自動で追従します。現場では Wi-Fi で開始し、Wi-Fi の範囲外に出ると、アドレスを変えずに通信がモデムへ移ります。

## 設定一覧

| 設定 | 既定値 | 値 | 備考 |
| --- | --- | --- | --- |
| **VPN を有効にする** | **いいえ** | **はい**、**いいえ** |  |
| **サービス** | **ZeroTier** | **ZeroTier**、**Tailscale** | VPN を有効にするまで無効です。 |
| **ネットワーク ID**（ZeroTier） | 空 | 16 文字の ZeroTier ネットワーク ID | ご自身の ZeroTier コントローラーで発行されたものです。 |
| **認証キー**（Tailscale） | 空 | `tskey-auth-…` |  |
| **ホスト名（任意）**（Tailscale） | システムのホスト名 | テキスト | Tailscale の管理コンソールに表示される名前です。 |

## トラブルシューティング

| 症状 | 確認事項 |
| --- | --- |
| ZeroTier に **ACCESS_DENIED** と表示される | ZeroTier コントローラーで、メンバーを承認してください。 |
| 接続済みだが、地上局にテレメトリが届かない | 送信先が LAN の IP のままです。地上局の VPN IP を使い、そのファイアウォールで UDP 14550 と 5600 を許可してください。 |
| *利用可能な VPN 情報はありません* | VPN が無効か、サービスが動作していません。**VPN を有効にする** と **操作ログ** を確認してください。 |
| Tailscale の Web ログインで *認証 URL がありません* と表示される | 代わりに **認証キー** タブを使ってください。 |

インターフェースは [ネットワーク](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/networks/) ページに、`zt…`（ZeroTier）または `tailscale0` として表示され、**VPN** と表示されます。

それでも解決しない場合は、[VPN は接続されているがドローンに到達できない](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/)を参照してください。

Source: https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/

# 4G モデムは接続されているがインターネットに接続できない

> LTE モデムに電波とキャリア名は出るのに、ドローンがインターネットに接続できない？ モデムの種類、APN、SIM の PIN とデータ、ネットワークの優先順位、デフォルトルートを確認します。

**Modem** のページには電波、キャリア名、場合によっては IP アドレスが表示されるのに、ドローンがインターネットに接続できません。VPN に接続できず、ライセンスの確認もできず、LTE 経由で映像とテレメトリがグラウンドステーションに届きません。

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| No Modem Connected | Linux がモデムを認識していない、または電力が足りない | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/#check-1) |
| HiLink モデムに関するエラー、または USB スティックに Connect ボタンが出ない | Modem type の選択が間違っている | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/#check-2) |
| ネットワークには登録されているが、IPv4 アドレスがない | APN または PIN が間違っている、または SIM にデータ通信がない | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/#check-3) |
| モデムに IP アドレスはあるが、インターネットは Wi-Fi 経由になる | ネットワークの優先順位が Wi-Fi になっている | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/#check-4) |
| 自宅では動くが現場では動かない（またはその逆） | ローミング、電波状況、またはモデムのサブネットと同じ自宅のネットワーク | [確認 5](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/#check-5) |

![Traditional (PPP) が選ばれ、No Modem Connected のパネルが出ている UAVcast-Pro の Modem ページ](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Traditional (PPP) を選び、モデムを接続していない状態の Modem ページ。モデムを接続すると、右側のカードに電波品質、状態、キャリア、IPv4 の情報が表示されます。*

## 確認 1：モデムが検出されているか

ページに **No Modem Connected** と表示される場合：

1. モデムの電源ランプが点いていて、USB ポートにしっかり差さっているか確認します。
2. モデムは Raspberry Pi の USB ポートが供給できる電流より多くの電流を消費することがあります。ダッシュボードの **Power supply** の行を見てください。**Voltage too low - use a stronger power supply** と表示される場合は、まず電源を直します。[電圧低下とスロットリング](https://docs.uavmatrix.com/ja/troubleshooting/undervoltage-and-throttling/) をご覧ください。
3. Pi で `lsusb` を実行してモデムを確認し、`mmcli -L` で ModemManager がモデムを見つけたか確認します。HiLink モデムは `mmcli` には表示されません。代わりに `ip addr` にネットワークインターフェースとして現れます。

モデムが検出されると、ページにはひとりでに表示されます。

## 確認 2：正しいモデムの種類を選ぶ

USB モデムには 2 つの種類があり、**Modem type** は使っているモデムと一致させる必要があります。

|  | **HiLink** | **Traditional (PPP)** |
| --- | --- | --- |
| Linux からの見え方 | ネットワークアダプター（モデムは小さなルーターです） | ModemManager が管理するモデム |
| 接続するのは | モデム自身が自動で接続します | UAVcast-Pro が **Connect** と **Disconnect** のボタンで接続します |
| Huawei の例 | E3372**h** | E3372**s** |

HiLink モデムに **Traditional (PPP)** を選ぶと、ログに *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* と出ます。**Modem type** を変更すればエラーは消えます。

## 確認 3：APN、PIN、SIM

**Traditional (PPP)** のモデムの場合：

1. まず **Access Point Name (Optional)** は空のままにします。すると UAVcast-Pro は、ネットワークの既定の APN と、SIM に対応する既知の APN を試します。動いた APN はログに記録され、以後はそれが使われます（ログに *Found a working … it will be used from now on* と出ます）。
2. それでも接続できない場合は、キャリアがモバイルデータ用に指定している APN を入力します。キャリアによっては、**Username (Optional)** と **Password (Optional)** も必要です。
3. SIM に PIN がある場合は、**PIN code (Optional)** に入力します。または、スマートフォンに SIM を入れて PIN を無効にしてください。**Modem Information** の **Unlock Required** に、SIM がロックされているかどうかが表示されます。
4. SIM をスマートフォンに入れて、モバイルデータが使えること、プランのデータ残量があることを確認します。

**HiLink** モデムの場合、APN はモデム本体の Web ページで設定します。通常は `http://192.168.8.1` です。Pi からそのページを開くか、モデムをノートパソコンに接続してください。

> **UAVcast-Pro は再試行を続けます**
>
> Traditional のモデムは起動時に接続し、電波が途切れた後も自動で再接続します。モデムが接続されてもアドレスを取得できない場合は、UAVcast-Pro が raw-IP モードに切り替えて、もう一度試します。設定を変える前に、起動後 1 分ほど待ってください。

## 確認 4：モデムをデフォルトルートにする

Pi が Wi-Fi やイーサネットにも接続している場合、通信は優先度の高いインターフェースから出ていきます。モデムから出るとは限りません。

1. **Networks** を開きます。
2. **Network Priority** で、飛行前に **Modem Priority (Outdoor Mode)** を選びます。**WiFi Priority (Indoor Mode)** は、自宅でモバイルデータを節約しますが、すべての通信が Wi-Fi を通ります。
3. **Network Interfaces** で、モデムのインターフェースに **Default** と表示されていること、**Default Gateway** がモデムのインターフェース経由（*via*）になっていることを確認します。

![Network Priority が Auto、インターフェースの表で wlan0 が default になっている Networks ページ](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Auto (System Default) が有効で、Wi-Fi（wlan0）がデフォルトルートになっている Networks ページ。モデム経由にするには、ここで Modem Priority (Outdoor Mode) を選びます。*

モデムだけを通して Pi からテストします。

```bash
ping -c 3 -I wwan0 1.1.1.1   # Traditional モデムの場合（インターフェース名は異なることがあります）
ip route                     # 最初の "default via" の行が使われているルートです
```

## 確認 5：現場でだけ起きる問題

- **ローミング**：海外で使う SIM は、キャリア側でローミングを有効にする必要がある場合があります。同じ SIM をスマートフォンで確認してください。
- **電波状況**：**Signal Quality** と **Technology** を見てください。IoT 用の SIM の中には、特定の周波数帯や通信方式でしか動かないものがあります。
- **サブネットの衝突**：HiLink モデムは `192.168.8.x` のアドレスを配布します。自宅や事務所のネットワークも `192.168.8.0/24` を使っている場合、ルーティングが壊れます。LAN かモデムのサブネットを変えてください。

## それでもインターネットに接続できない場合

**Modem Manager** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)し、`mmcli -m 0` と `ip route` の出力を添えて、モデムの機種とキャリアとともに **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[モバイルモデム](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/cellular-modem/) · [ネットワーク](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/

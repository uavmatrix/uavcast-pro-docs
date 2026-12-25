# グラウンドステーション

> UAVcast-Pro で送信先を追加し、MAVLink テレメトリ（UDP 14550）と H.264 映像（UDP 5600）を Mission Planner、QGroundControl、複数の PC へ送信します。

送信先は、UAVcast-Pro がテレメトリと映像を送る先を指定します。送信先は、IP アドレスと、テレメトリポート、映像ポートの組み合わせです。UAVcast-Pro は有効なすべての送信先へ、UDP で同時に送信します。そのため、1 台のノートパソコン上の Mission Planner と、タブレット上の QGroundControl の両方が、ドローンのデータを受信できます。サイドバーの「**グラウンドステーション**」を開いてください。

![「グラウンドステーション」ページ。送信先のカードが 2 枚と、「送信先を追加」ボタンがある](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*送信先のカードが 2 枚。無効で空のカードと、テレメトリと映像が有効な送信先のカード。*

## 送信先を追加する

1. 「**送信先を追加**」を選択します。新しいカードが表示されます。（新規インストール直後は、空のカードが 1 枚すでにあります。）
2. 「**名前**」を入力します。例: `Pilot laptop`
3. 地上局のコンピューターの IPv4 アドレスを「**送信先の IP またはホスト**」に入力し、Enter を押します。緑のチェックマークは、保存されたことを示します。
4. 「**テレメトリーポート**」（既定値 `14550`）と「**映像ポート**」（既定値 `5600`）を確認します。地上局が待ち受けるポートを使ってください。
5. 「**テレメトリを有効にする**」をオンにします。映像も必要な場合は、「**映像を有効にする**」もオンにします。

各項目は、Enter を押すか、項目から離れると保存されます。保存ボタンはありません。テレメトリの送信経路は、数秒以内に変更が反映されます。

> **ホスト名ではなく IPv4 アドレスを使う**
>
> 表示名は「**送信先の IP またはホスト**」ですが、UAVcast-Pro が受け付けるのは `192.168.1.20` などの IPv4 アドレス、または `10.147.17.5` などの VPN アドレスだけです。ホスト名は拒否され、*有効な IPv4 アドレスを入力してください。例: 192.168.1.10.* と表示されます。

## 使う IP アドレス

| 地上局の場所 | 使うアドレス |
| --- | --- |
| ドローンと同じ Wi-Fi または Ethernet のネットワーク | 地上局の LAN アドレス（例: `192.168.1.20`） |
| どこからでも、4G/LTE 経由 | 地上局の **VPN** アドレス（ZeroTier、Tailscale、Fleet Manager のいずれか）。[VPN](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/vpn/) を参照してください。 |
| 複数のコンピューター | コンピューターごとに 1 つの送信先。 |

## 送信先の設定

| 設定 | 既定値 | 値 | 備考 |
| --- | --- | --- | --- |
| **エンドポイントを有効にする** | オン | オン、オフ | 全体の切り替えです。オフにすると、この送信先へのテレメトリ、映像、音声を止めますが、設定は残ります。 |
| **名前** | 空 | 最大 49 文字 | カードとダッシュボードに表示されます。 |
| **送信先の IP またはホスト** | 空 | IPv4 アドレス | テレメトリや映像をオンにする前に必要です。 |
| **テレメトリーポート** | `14550` | 1〜65535 | 地上局が MAVLink を待ち受ける UDP ポートです。 |
| **映像ポート** | `5600` | 1〜65535 | H.264 RTP 映像用の UDP ポート（カメラ 1）。 |
| **映像ポート (カメラ 2)** | 空 = 映像ポート + 1 | 1〜65535 | [デュアルストリーム](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)がオンのときだけ表示されます。 |
| **映像を有効にする** | オフ | オン、オフ | カメラの映像ストリームを、この送信先へ送ります。 |
| **テレメトリを有効にする** | オフ | オン、オフ | MAVLink をこの送信先へ送り、そこからのコマンドを受け付けます。 |
| **読み取り専用** | オフ | オン、オフ | **テレメトリを有効にする** が必要です。地上局はテレメトリを受信しますが、機体の操作は変更できません。コマンド、アーム、モードの変更、パラメーターの書き込み、ミッションの書き込み、RC オーバーライド、そこからの手動操作はブロックされます。これは UAVcast-Pro 6.5.3 以降に適用されます。以前のバージョンでは、読み取り専用はパラメーターの書き込みをブロックしません。 |

音声は、「カメラ」ページで「**グラウンドステーションへ音声を送信**」をオンにすると、映像を受信するすべての送信先へ、**映像ポート + 2**（例: `5602`）で送られます。[音声](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/)を参照してください。

そのため、送信先 1 つにつき映像側のポートを 3 つ使います。**映像ポート**、+ 1（カメラ 2）、+ 2（音声）です。2 つの送信先が同じコンピューターを指す場合は、映像ポートを 3 つずつ空けてください（例: `5600` と `5603`）。[1 台のコンピューターに地上局を 2 つ置く](https://docs.uavmatrix.com/ja/guides/multiple-ground-stations/#3-two-stations-on-one-computer)を参照してください。

## 受信側の設定

地上で使うプログラムを選んでください。各ページには、正確な設定、ファイアウォールの手順、よくあるエラーの対処法が載っています。

| 地上局 | テレメトリ | 映像 | ページ |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | ポート 5600 の GStreamer ソース | [Mission Planner](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows、macOS、Linux) | UDP 14550、自動で接続 | ポート 5600 の UDP h.264 | [QGroundControl](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android のタブレットまたはスマートフォン | QGroundControl、UDP 14550 | ポート 5600 の UDP h.264 | [Android](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/android/) |
| Windows の GStreamer | – | `gst-launch-1.0`、ポート 5600 | [Windows の GStreamer](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/) |
| Linux の GStreamer | – | `gst-launch-1.0`、ポート 5600 | [Linux の GStreamer](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-linux/) |
| macOS の GStreamer | – | `gst-launch-1.0`、ポート 5600 | [macOS の GStreamer](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC、またはドローンから RTSP を取得する場合 | – | SDP ファイル、または RTSP のポート 8554 | [VLC と RTSP](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### ドローンが送るデータ

| ストリーム | 形式 | 地上局でのポート |
| --- | --- | --- |
| テレメトリ | UDP 上の MAVLink | **テレメトリーポート**（既定値 `14550`） |
| カメラ 1 の映像 | UDP 上の RTP で送る H.264、ペイロードタイプ 96 | **映像ポート**（既定値 `5600`） |
| カメラ 2 の映像（デュアルストリーム） | UDP 上の RTP で送る H.264、ペイロードタイプ 96 | **映像ポート (カメラ 2)**（既定値は映像ポート + 1、`5601`） |
| 音声（任意） | UDP 上の RTP で送る Opus、ペイロードタイプ 97、48 kHz。[AAC](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/#aac) の場合はペイロードタイプ 98 | 映像ポート + 2（`5602`） |

ドローンは、すべてのストリームを送信先へ送り出します。ドローンへ接続する必要はありませんが、地上局のファイアウォールで UDP パケットの受信を許可しておく必要があります。

## 複数の地上局

コンピューターごとに送信先を 1 つ追加してください。2 つの地上局が **同じ** コンピューターで動く場合（たとえば QGroundControl とログツール）、それぞれに異なるテレメトリポート（`14550` と `14551` など）を割り当て、各アプリケーションをそのポートに設定してください。

観測者、ペイロードの担当者、2 台目の画面には **読み取り専用** を使ってください。すべて見られますが、機体にコマンドは送れません。

## Fleet Manager からの送信先

ドローンが Fleet Manager とペアリングされていて、そこでストリームバインディングを作成すると、Fleet Manager が送信先を自動で追加します。これらのカードには、クラウドのアイコンが表示されます（*Fleet Manager で管理中*）。変更は、ここではなく Fleet Manager で行ってください。[Fleet Manager とペアリングする](https://docs.uavmatrix.com/ja/uavcast-pro/fleet-pairing/)を参照してください。

## データが届いているかを確認する

- [ダッシュボード](https://docs.uavmatrix.com/ja/uavcast-pro/dashboard/)の「**グラウンドステーション**」の行に、*送信中 · 16 パケット/秒* または *2 件へ送信中 · … パケット/秒* と表示されます。
- 「**フライトコントローラー → 接続 → 接続チェック**」に、各送信先とそのパケットレートが表示されます。
- *1 件設定済み · フライトコントローラーを待機中* は、送信先は問題ないが、フライトコントローラーからテレメトリがまだ来ていないことを意味します。

読み取り専用のユーザーには、このページが表示されますが、変更はできません。

## トラブルシューティング

- [地上局にテレメトリが届かない](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/)
- [QGroundControl や Mission Planner で映像が表示されない](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/

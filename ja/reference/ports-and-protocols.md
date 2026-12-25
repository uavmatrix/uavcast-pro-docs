# ポートとプロトコル

> UAVcast-Pro と Fleet Manager が使うすべてのポート：MAVLink の UDP 14550、映像の UDP 5600、カメラ 2 と音声、Web、プレビュー、RTSP、NTRIP、MQTT 8883。

このページは、グラウンドステーション、ドローンのネットワーク、社内ネットワークのファイアウォールを設定するときに使います。初期値を記載しています。ポートを変更できる場合は、その設定名も記載しています。

## グラウンドステーション：受信トラフィック

UAVcast-Pro は、テレメトリと映像を各グラウンドステーションへ**送信**します。グラウンドステーションは受信 UDP を許可するだけで済みます。このためにドローン側で待ち受ける必要はありません。

| ポート（初期値） | プロトコル | 内容 | 設定 |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink のテレメトリ。GCS が応答すると双方向に通信します | 「**グラウンドステーション → テレメトリーポート**」 |
| **5600** | UDP | 映像：RTP 内の H.264、ペイロードタイプ 96 | 「**映像ポート**」 |
| **映像ポート + 1**（5601） | UDP | 「**デュアル配信**」が有効なときのカメラ 2 の映像 | 「**映像ポート (カメラ 2)**」（空欄の場合は映像ポート + 1） |
| **映像ポート + 2**（5602） | UDP | 音声：RTP 内の Opus（ペイロードタイプ 97）または AAC（98）。「**グラウンドステーションへ音声を送信**」が有効なとき | 「**映像ポート**」に従います |

> **TCP 5760 は閉じています**
>
> v6.5.0 以降、テレメトリルーターは TCP 5760 で待ち受けません。グラウンドステーションは、追加した転送先へ UDP で接続します。

**Fleet Manager のストリームバインディングを使う場合**、グラウンドステーションに最初にバインドされたドローンは 5600 と 14550 を使います。追加のドローンには、それぞれ専用のポートのまとまりが割り当てられます。映像ポートの後ろにはカメラ 2 と音声の分の空きがあり、そのあとにテレメトリポートがあります。各バインディングでポートを確認してください。

## ドローン：接続先のサービス

| ポート | プロトコル | 内容 | 備考 |
| --- | --- | --- | --- |
| **80** | TCP（HTTP） | Web 画面 | 「**アプリケーション → 設定 → サーバーのポート**」で変更できます（80 以上）。 |
| **8889** | TCP（HTTP） | ブラウザーでのライブプレビュー（WebRTC） | 「**カメラ → ライブプレビュー**」と飛行マップの映像ウィンドウで使われます。 |
| 8189 | UDP | ライブプレビュー用の WebRTC メディア | メディアサーバーの初期値。 |
| **9996** | TCP（HTTP） | 録画の再生 | 録画ライブラリとフライトレビューのプレーヤーで使われます。 |
| **8554** | TCP（RTSP） | カメラ配信の RTSP コピー（`/camera`、`/camera2`） | ライブプレビューまたは録画がオンの間、利用できます。 |
| 8888 | TCP（HTTP） | カメラ配信の HLS コピー | Web 画面では使われません。 |
| HTTP インジェクター | TCP（HTTP） | `http://<drone>/api/inject/<token>` | Web 画面のポートで提供されます。[インジェクター](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/injectors/)を参照してください。 |
| UDP インジェクター | UDP | 任意（14600 が安全な初期値です） | 「**フライトコントローラー → インジェクター**」で、インジェクターごとに設定します。 |

VPN 経由では、これらのポートがドローンの VPN アドレスで到達できる必要があります。携帯回線側でポート転送は必要ありません。

## ドローン：送信トラフィック

ドローンは、これらの接続を自分から開始します。Web の通信しか許可していないネットワークでは、一部がブロックされます。

| 宛先 | ポート | プロトコル | 内容 |
| --- | --- | --- | --- |
| グラウンドステーション | 14550、5600（+1、+2） | UDP | テレメトリ、映像、音声 |
| `uavmatrix.com` | 443 | HTTPS | ライセンスのアクティベートと定期確認 |
| `install.uavmatrix.com` | 443 | HTTPS | インストーラーと更新 |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Fleet Manager のペアリング |
| Fleet Manager のブローカー | **8883** | TLS 上の MQTT（クライアント証明書） | Fleet Manager の状態、テレメトリ、コマンド |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Fleet Manager の VPN ログインサーバー |
| お使いの NTRIP キャスター | 2101（または設定値） | TCP、任意で TLS | RTCM 補正データ |
| ZeroTier / Tailscale | ZeroTier 9993、Tailscale 41641（予備として 443） | UDP | VPN トンネル |
| お使いの DNS プロバイダー | 443 | HTTPS | ダイナミック DNS の更新 |

## ドローン内部（ローカルのみ）

次のポートは、UAVcast-Pro 自身のサービス同士で使われるもので、ファイアウォールの設定は不要です。

| ポート | 内容 |
| --- | --- |
| 6379 | Redis（内部のメッセージバス） |
| 12550、12551 | UAVcast-Pro アプリと NTRIP クライアントへのテレメトリルーター |
| 8090 | インジェクターの HTTP リスナー（ポート 80 の `/api/inject/…` 経由で到達） |
| 9997 | メディアサーバー API |
| 5000 | UAVcast-Pro のバックグラウンドサービス API（Web 画面が使用） |

## グラウンドステーションのファイアウォールの設定

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

ほかのテレメトリや映像のポートを使う場合、または Fleet Manager のストリームバインディングで複数のドローンを使う場合は、ポートを追加してください。

Source: https://docs.uavmatrix.com/ja/reference/ports-and-protocols/

# トラブルシューティング

> 映像が出ない、MAVLink のハートビートがない、モデムや VPN の不具合、ライセンスのエラー、Fleet Manager のペアリングの問題を解決します。症状から確認を始めてください。

症状から確認を始めてください。以下の各ページには、現場でよく起きる原因を順番に並べています。UAVcast-Pro と Fleet Manager の画面に表示される名前を使って、番号付きの確認手順を載せています。

> **まずダッシュボードを確認する**
>
> UAVcast-Pro で **ダッシュボード** を開いてください。ステータスカードに機体の状態が 1 行で表示されます（**All systems normal**、または問題と警告の件数）。さらに、**フライトコントローラー**、**グラウンドステーション**、**モバイル回線**、**VPN**、**RTK 補正**、**映像**、**電源** の各行があります。最初に赤くなっている行から確認するとよいでしょう。

![問題が 2 件（GPS 測位なし、VPN 未接続）あると表示された UAVcast-Pro のダッシュボードのステータスカード](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*ダッシュボード → ステータスカード。問題のある行は赤くなり、問題バッジに数えられます。ここでは GPS（測位なし）と VPN（未接続）です。*

## 症状から探す

| 見える症状 | 考えられる原因 | 参照先 |
| --- | --- | --- |
| テレメトリは届くが、QGroundControl や Mission Planner の映像エリアが真っ黒 | そのグラウンドステーションで **Enable Video** がオフ、IP アドレスの間違い、またはファイアウォール | [グラウンドステーションで映像が出ない](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/) |
| 映像が止まる、灰色のノイズが出る、数秒遅れる | 回線に対してビットレートが高すぎる、またはキーフレームの間隔が長すぎる | [映像がカクつく、または遅延する](https://docs.uavmatrix.com/ja/troubleshooting/choppy-or-delayed-video/) |
| フライトコントローラーのページに **No heartbeat**、**Waiting for device**、**Detecting baud rate** と表示される | ケーブル、配線、ポート、またはボーレート | [MAVLink のハートビートがない](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro ではフライトコントローラーが **Connected** なのに、GCS が接続を待ち続ける | テレメトリが GCS に送られていない、または GCS が待ち受けていない | [グラウンドステーションにテレメトリが届かない](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/) |
| **Select Camera** に **No cameras available** と表示される | CSI カメラのスタックがない、リボンケーブルの問題、または USB カメラが認識されていない | [カメラが検出されない](https://docs.uavmatrix.com/ja/troubleshooting/camera-not-detected/) |
| **Invalid license key**、**Maximum activations reached**、**License activation failed** と表示される | キーの間違い、空いているデバイス枠がない、またはインターネットに接続できない | [ライセンスをアクティベートできない](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/) |
| モデムに電波とキャリア名は表示されるが、何も読み込めない | APN、ネットワークの優先順位、または SIM のデータ通信 | [モデムは接続済みだがインターネットに接続できない](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/) |
| インストール後、ブラウザで `http://<device-ip>/` を開けない | アドレスの間違い、サービスが動いていない、またはポートが変わった | [Web 画面が開かない](https://docs.uavmatrix.com/ja/troubleshooting/web-interface-wont-open/) |
| インストーラーがエラーで止まる | 32 ビットの OS、インターネットに接続できない、またはディスクの空き容量不足 | [インストールに失敗する](https://docs.uavmatrix.com/ja/troubleshooting/installation-fails/) |
| ZeroTier または Tailscale は接続済みと表示されるが、ドローンに ping も接続もできない | メンバーが承認されていない、ネットワークの間違い、または GCS が VPN に入っていない | [VPN は接続済みだがドローンに届かない](https://docs.uavmatrix.com/ja/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP の状態が **Streaming corrections** にならない、または RTK の測位が **RTK Fixed** にならない | キャスターの設定、GGA、または RTK に対応していない受信機 | [RTK 補正が届かない](https://docs.uavmatrix.com/ja/troubleshooting/rtk-corrections-not-arriving/) |
| **Voltage too low - use a stronger power supply** または **Slowed down (heat or power)** と表示される | 電源や電源ケーブルが弱い、または過熱 | [電圧低下とスロットリング](https://docs.uavmatrix.com/ja/troubleshooting/undervoltage-and-throttling/) |
| Fleet Manager でドローンが **Offline** になっている | ドローンがインターネットに接続できない、MQTT のポートがブロックされている、または再ペアリングが必要 | [Fleet Manager でドローンがオフラインになる](https://docs.uavmatrix.com/ja/troubleshooting/drone-offline-fleet-manager/) |
| **Invalid pairing code**、**This pairing code has expired**、**License is not owned by any member of this organization** と表示される | コードの入力ミスや期限切れ、または組織の外の人がライセンスを所有している | [ペアリングコードが無効、または期限切れ](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/) |

## それでも解決しない場合

1. [ログファイルを収集します](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)。ダウンロードには `diagnostics.txt` が含まれ、設定とハードウェアの状態が記録されます。サポートから改めて質問される必要がなくなります。
2. UAVcast-Pro のバージョン、使用しているハードウェア、試したことを添えて、**[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。[UAVmatrix Discord](https://discord.gg/xwqMTXh) で質問することもできます。

よくある質問への簡単な答えは [FAQ](https://docs.uavmatrix.com/ja/troubleshooting/faq/) にあります。

Source: https://docs.uavmatrix.com/ja/troubleshooting/

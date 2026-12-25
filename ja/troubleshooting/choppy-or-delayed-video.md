# 4G で映像がカクつく、遅れる、灰色になる

> UAVcast-Pro の映像で、LTE や VPN 経由のカクつき、灰色のノイズ、遅延を直します。ビットレート、解像度、FPS、Stream Recovery Rate を回線に合わせてください。

映像は届いていますが、カクつく、止まる、画面に灰色のブロックが広がる、あるいは数秒遅れます。ほとんどの場合、配信が回線の能力を超える量を要求しているか、エンコーダーがキーフレームを送る間隔が長すぎて、失われたパケットから回復できないことが原因です。

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| 灰色や緑色のノイズが出て、1、2 秒で消える | パケットが失われ、回復に使えるキーフレームが少ない | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/choppy-or-delayed-video/#check-2) |
| Wi-Fi では滑らかだが、LTE ではカクつく、または止まる | ビットレートがモバイル回線の上り速度を超えている | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/choppy-or-delayed-video/#check-1) |
| ローカルネットワークでもカクつく | ドローン側の CPU の限界、または GCS がデコードしきれない | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/choppy-or-delayed-video/#check-3) |
| 映像がドローンの数秒後になっている | ブラウザーのプレビューを見ている、または GCS がバッファしている | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/choppy-or-delayed-video/#check-4) |

## 確認 1：ビットレートと解像度を下げる

モバイル回線の上り速度は下り速度よりずっと遅く、ドローンがセルを移動すると変わります。低い値から始めて、少しずつ上げてください。

1. **Camera → Camera settings** を開きます。
2. **Resolution** を 1280×720 以下に設定します。
3. **Select FPS** を 15 または 20 に設定します。
4. **Bitrate:** のスライダーを 1000〜1500 kbps 程度に合わせます。`0` は自動です。
5. 設定は変更するたびに保存され、カメラに反映されます。
6. 確認したいルートを飛行または走行します。問題がなければ、一度に 1 つの値ずつ上げてください。

![Resolution、Select FPS、Bitrate、Stream Recovery Rate が並ぶカメラ設定のカード](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Camera → Camera Settings。回線に合わせて調整する値は Resolution、Select FPS、Bitrate、Stream Recovery Rate です。*

> **回線はどのくらいの量を運べるか？**
>
> **Dashboard → Network Traffic** には、インターフェースごとの送信レートがリアルタイムで表示されます。ビットレートをどれだけ変えても、モデムのインターフェースが同じ上限に張り付く場合、その上限があなたの上り回線の速度です。

## 確認 2：Stream Recovery Rate を速く設定する

灰色のノイズは、失われたパケットが原因です。デコーダーは次のキーフレームでしか画面を修復できません。**Stream Recovery Rate** は、キーフレームを送る頻度を決めます。

1. **Camera → Camera settings** で **Stream Recovery Rate** を探します。
2. スライダーを **Auto** から **Ultra Fast** の方へ動かします。キーフレームの間隔が短いほど画面は早く回復しますが、より多くの帯域を使います。**Bandwidth Saver** の方へ動かすと帯域は節約できますが、回復は遅くなります。スライダーの下に出るヒント（たとえば *VPN/WiFi Friendly*）が、各位置の用途を示しています。
3. 保存して比べます。回線が非常に遅い場合は、回復速度を上げるのと、ビットレートを下げること（確認 1）を組み合わせてください。

**Auto** では、UAVcast-Pro は 1 秒に 1 つのキーフレームを送ります（FPS が自動の場合は *FPS* の 1 フレームごと、FPS を指定している場合は 30 フレームごと）。

## 確認 3：CPU 負荷を確認する

UAVcast-Pro はソフトウェアで H.264 をエンコードします。Raspberry Pi Zero 2 W の場合や、カメラ 2 台で同時に配信している場合は、CPU の能力が足りなくなることがあります。

1. **Camera → Camera settings** を開き、**System load** のカードを見ます。
2. **CPU is near its limit. Lower the resolution or bitrate.** と表示されたら、その指示どおりに設定を下げてください。
3. **Dual stream** がオンの場合は、片方の配信の解像度かビットレートを下げるか、2 本目の配信をオフにしてください。
4. **Dashboard** の **Power supply** に **Slowed down (heat or power)** と表示されていないか確認します。CPU の速度が落ちているとエンコードも遅くなります。[電圧低下とスロットリング](https://docs.uavmatrix.com/ja/troubleshooting/undervoltage-and-throttling/) をご覧ください。

## 確認 4：どちらの映像を見ているか確認する

ブラウザーの **Live Preview** と、**Flight Map** の映像ウィンドウは、内蔵のメディアサーバーを経由するため遅延が生じます。これらは設定用で、飛行中に使うものではありません。グラウンドステーションへの配信は UDP で直接送られるので、遅延ははるかに小さくなります。

グラウンドステーション自体が遅れる場合は、次を確認してください。

- QGroundControl では、映像の設定で低遅延モードがオンになっているか確認します。
- GStreamer のパイプラインでは、映像のシンクに `sync=false` を使います（[テストコマンド](https://docs.uavmatrix.com/ja/troubleshooting/no-video-in-gcs/#check-5) の例を参照）。
- VPN 経由の場合は、ZeroTier または Tailscale がドローンに直接届いていて、リレー経由になっていないことを確認してください。Tailscale では、**Virtual Private Network** のページの **Relay** に使用中のリレーが表示されます。

## 確認 5：モバイル回線の電波を確認する

**Modem** を開き、**Modem Information** の **Signal Quality** と **Technology** を見てください。電波が弱い場合や、LTE から 3G に落ちている場合は、上り回線が細くなります。モデムをフライトコントローラー、ESC、電源線から離すか、外付けアンテナのあるモデムを使ってください。

## それでもカクつく場合

[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)（**Camera Server**、直近 30 分）し、カメラの機種、解像度、FPS、ビットレート、使っている回線の種類を添えて **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[カメラ設定](https://docs.uavmatrix.com/ja/uavcast-pro/camera/) · [モバイルモデム](https://docs.uavmatrix.com/ja/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/choppy-or-delayed-video/

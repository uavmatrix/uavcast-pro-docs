# Linux の GStreamer

> Ubuntu、Debian、Fedora に GStreamer をインストールし、gst-launch-1.0 で UAVcast-Pro の H.264 ドローン映像と Opus 音声を再生します。2 台目のカメラ、低遅延、ufw も扱います。

GStreamer は、1 つのコマンドで UAVcast-Pro の映像ストリームをウィンドウに再生します。映像の経路を確認したり、2 台目のカメラを見たり、音声を聞いたりするときに使います。どのデスクトップ Linux でも動作します。地上局として使う Raspberry Pi も含みます。

## 始める前に

ドローンの [グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) に、このコンピューターの IP アドレスを送信先として追加し、**映像を有効にする** をオンにします（`ip -4 addr` で確認できます。4G の場合は VPN アドレスを使います）。

## GStreamer のインストール

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` は H.264 デコーダー（`avdec_h264`）を提供します。これがないと、下のコマンドは失敗します。

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedora 標準のリポジトリは、特許上の理由から H.264 のサポートの多くを含んでいません。そのため、この後も `avdec_h264` が見つからない場合があります。下の確認が失敗する場合は、[RPM Fusion](https://rpmfusion.org/) を有効にし、そのマルチメディアガイドに従って、コーデックライブラリをすべて入れてください。

H.264 デコーダーがあることを確認します。

```bash
gst-inspect-1.0 avdec_h264
```

エレメントの詳細が表示されます。*No such element or plugin* と表示される場合は、デコーダーがありません。

## 映像を再生する

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

最初のキーフレームが届くとウィンドウが開きます。停止するには **Ctrl+C** を押します。

> **表示される内容**
>
> 1. ターミナルに `Setting pipeline to PLAYING ...` と表示され、映像を待ちます。
> 2. 最初のパケットが届くと、`-v` によって `caps = application/x-rtp` を含む行が表示されます。
> 3. カメラの映像が表示された映像ウィンドウが開きます。
>
> 手順 1 の後で止まる場合は、このコンピューターに映像が届いていません。下のトラブルシューティングの表を確認してください。

- [デュアルストリーム](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)の **カメラ 2** は、`port=5601` を指定して、もう一度実行します。
- 電波の良い回線で遅延を減らすには、`rtpjitterbuffer` を `rtpjitterbuffer latency=0` に置き換えます。4G では既定のままにしてください。

## 音声を聞く

「**グラウンドステーションへ音声を送信**」をオンにすると、音声は映像ポート + 2 に届きます。

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

音声の「**形式**」を [AAC](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/#aac) に設定している場合:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## ファイアウォール

多くのデスクトップ向けディストリビューションは、受信 UDP をブロックしません。`ufw` が有効な場合は、次のコマンドを実行します。

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## トラブルシューティング

| メッセージまたは症状 | 対処 |
| --- | --- |
| *no element "avdec_h264"* | `gstreamer1.0-libav` をインストールしてください。 |
| *no element "rtph264depay"* | `gstreamer1.0-plugins-good` をインストールしてください。 |
| 実行されるがウィンドウが出ない | 何も届いていません。ドローン側の送信先 IP、**映像を有効にする**、ファイアウォールを確認してください。`sudo tcpdump -ni any udp port 5600` で、パケットがコンピューターに届いているかを確認できます。 |
| 起動時にバインドエラーが出る | ほかのプログラム（QGroundControl、別の GStreamer）がそのポートで待ち受けています。終了してください。 |
| ウィンドウは開くが、映像が灰色に乱れる | パケット損失です。ドローン側でビットレートを下げ、**配信の回復速度** を 15〜30 フレームに設定してください。 |

Source: https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-linux/

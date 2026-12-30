# HUD出力

> MavCraft GCS の HUD 出力を使い、HUD 付きの映像を RTSP または RTP/UDP で共有、または録画する方法。OBS、VLC、ffplay、QGroundControl 向けのコピー＆ペーストの例。

「**HUD出力**」は、HUD 付きの映像を、このコンピューター上またはネットワーク上のほかのプログラムに送り、録画もできます。YouTube などインターネット上のサービスに配信する場合は、代わりに[ライブ配信](https://docs.uavmatrix.com/ja/mavcraft/settings/go-live/)を使ってください。

右端の「**映像**」タブを開き、「**HUD出力**」セクションを開きます。

## 開始方法

![HUD出力セクション: 送信内容は映像 + HUD、RTSP サーバーはオン、ポート 8554、視聴できる人は このコンピューター、リンク rtsp://127.0.0.1:8554/hud とコピーボタン、RTP/UDP はオフ、録画はオフ、サイズ、フレームレート、ビットレート、HUD のスタイル、「HUD出力を開始」ボタン](https://docs.uavmatrix.com/ja/img/mavcraft/settings/video-hud-out.webp)

1. 「**送信内容**」を選びます: **映像 + HUD**、**HUDのみ**、または **映像のみ** です。

2. 1 つ以上の出力方法をオンにします。

   - **RTSP サーバー:** ほかのプログラムがリンクを開きます。最も簡単な方法です。
   - **RTP/UDP:** MavCraft は、1 つのアドレスとポートに映像を送ります。
   - **録画:** お使いの「ビデオ」フォルダーにファイルを保存します。

3. 「**HUD出力を開始**」をクリックします。

4. 横にあるボタンでリンクをコピーし、ほかのプログラムに貼り付けます。

> **視聴できる人**
>
> 「**このコンピューター**」を選ぶと、リンクはこのコンピューター上のプログラムだけに限定されます。「**他のコンピューター**」を選ぶと、このコンピューターのネットワークアドレスを含むリンクも表示されます。ストリームにはパスワードがないため、このコンピューターに接続できる人は誰でも視聴できます。

## ほかのプログラムで開く

**OBS Studio**

1. 「**ソース**」で **+** をクリックし、 **メディアソース** を選びます。
2. 「**ローカルファイル**」のチェックを外します。
3. 「**入力**」欄にリンクを貼り付けます。

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

「**メディア › ネットワークストリームを開く**」を選んでリンクを貼り付けるか、ターミナルから短い遅延を付けて VLC を起動します:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

MavCraft で **RTP/UDP** をオンにし、「**送信先**」を、もう一方のコンピューターのアドレスとポート 5600 に設定します。例: `192.168.1.30:5600`。QGroundControl では、**Application Settings › Video** を開き、**Source** を **UDP h.264 Video Stream** に設定し、ポート 5600 を使います。

ほかのコンピューターでは、`127.0.0.1` を、「**他のコンピューター**」を選んで出力を開始したあとに MavCraft が表示するアドレスに置き換えてください。

## RTP/UDP の詳細

ストリームは、ペイロードタイプ 96 の RTP 上の H.264 です。VLC は、アドレスだけでは開けません。MavCraft が送信している間に「**VLC用のSDPをコピー**」をクリックし、テキストを `hud.sdp` として保存して、そのファイルを VLC で開いてください。

受信側の GStreamer の例:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## 知っておくと便利なこと

- **映像のみ** は、カメラのストリームを再エンコードせずに中継します。メイン表示に RTSP または RTP/UDP のストリームが必要です。
- HUD出力と[ライブ配信](https://docs.uavmatrix.com/ja/mavcraft/settings/go-live/)は同時に実行できます。
- メインの映像に **OUT** バッジが表示されると、出力がオンであることを示します。
- 録画は、[映像 › ローカル映像の保存先](https://docs.uavmatrix.com/ja/mavcraft/settings/video/#storage)の形式とサイズ上限を使います。

Source: https://docs.uavmatrix.com/ja/mavcraft/settings/hud-output/

# macOS の GStreamer

> Mac に Homebrew または公式パッケージで GStreamer をインストールし、gst-launch-1.0 で UAVcast-Pro の H.264 ドローン映像と Opus 音声を再生します。macOS のファイアウォールの確認も説明します。

GStreamer は、ターミナルから UAVcast-Pro の映像ストリームをウィンドウに再生します。映像の経路を確認したり、QGroundControl の横で 2 台目のカメラを見たり、音声を聞いたりするときに使います。Apple シリコン搭載の Mac でも Intel の Mac でも動作します。

## 始める前に

ドローンの [グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) に、この Mac の IP アドレスを送信先として追加し、**映像を有効にする** をオンにします（**システム設定 → ネットワーク** で確認できます。4G の場合は VPN アドレスを使います）。

## GStreamer のインストール

**Homebrew**

```bash
brew install gstreamer
```

Homebrew のフォーミュラには、base、good、bad、ugly、libav のプラグインセットがすべて含まれているため、`avdec_h264` も含まれています。

**公式パッケージ**

1. [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) から macOS 用の **ランタイム** パッケージをダウンロードし、インストールします。

2. ターミナルで、PATH に追加します:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

インストールは `gst-launch-1.0 --version` で、H.264 デコーダーは `gst-inspect-1.0 avdec_h264` で確認します（エレメントの詳細が表示されます。*No such element or plugin* と表示される場合は、デコーダーがありません）。

## 映像を再生する

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

初めて実行すると、macOS が `gst-launch-1.0` に受信ネットワーク接続を許可するか尋ねます。**許可** を選択してください。最初のキーフレームが届くとウィンドウが開きます。停止するには、ターミナルで **Ctrl+C** を押します。

> **表示される内容**
>
> 1. ターミナルに `Setting pipeline to PLAYING ...` と表示され、映像を待ちます。
> 2. 最初のパケットが届くと、`-v` によって `caps = application/x-rtp` を含む行が表示されます。
> 3. カメラの映像が表示された映像ウィンドウが開きます。
>
> 手順 1 の後で止まる場合は、このコンピューターに映像が届いていません。下のトラブルシューティングの表を確認してください。

- [デュアルストリーム](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)の **カメラ 2** は、`port=5601` を指定して、もう一度実行します。
- 電波の良い回線で遅延を減らすには、`rtpjitterbuffer` を `rtpjitterbuffer latency=0` に置き換えます。
- パケットが届いているのにウィンドウが出ない場合は、`autovideosink` を `osxvideosink` に置き換えます。

## 音声を聞く

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

音声の「**形式**」を [AAC](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/#aac) に設定している場合:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

音声を届けるには、ドローンの「**カメラ**」ページで「**音声**」と「**グラウンドステーションへ音声を送信**」をオンにしてください。

## トラブルシューティング

| メッセージまたは症状 | 対処 |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew の場合は `brew doctor` を実行します。公式パッケージの場合は、上で示したように framework の `bin` フォルダーを PATH に追加します。 |
| *no element "avdec_h264"* | libav プラグインがありません。Homebrew で再インストールするか、公式のランタイムパッケージを完全にインストールしてください。 |
| 実行されるがウィンドウが出ない | 何も届いていません。送信先の IP、**映像を有効にする**、受信接続を許可したことを確認してください（**システム設定 → ネットワーク → ファイアウォール → オプション**）。 |
| 起動時にバインドエラーが出る | QGroundControl か別の GStreamer がすでにそのポートを使っています。終了してください。 |

Source: https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-macos/

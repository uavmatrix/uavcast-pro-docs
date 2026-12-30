# VLC と RTSP

> SDP ファイルで UAVcast-Pro の H.264 RTP 映像を VLC で再生します。または、録画用 PC やビデオウォール、サードパーティ製ソフトのために、ポート 8554 の RTSP でドローンからカメラを取得します。

VLC は、ストリームを説明する小さな SDP ファイルを使って、UAVcast-Pro のストリームを再生できます。映像を送ってもらう代わりに、ドローンから取得したい場合は、ドローンのメディアサーバーが RTSP で各カメラを配信しています。どちらも QGroundControl、Mission Planner、GStreamer よりも遅延が大きくなります。そのため、飛行には使わず、視聴や録画に使ってください。

## VLC で UDP ストリームを再生する

1. ドローンの [グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) に、このコンピューターの IP アドレスを送信先として追加し、**映像を有効にする** をオンにします。

2. 次の内容を `uavcast.sdp` という名前で保存します:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. **Media → Open File** で VLC に開きます。

デュアルストリームのカメラ 2 では、`m=video 5601` を指定したコピーを作ります。音声トラックを追加するには、次を末尾に追加します。

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

音声の「**形式**」を [AAC](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/#aac) に設定している場合は、代わりに次を追加します。

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

遅延を減らすには、VLC の **Network caching** を下げます（**Tools → Preferences → Show settings: All → Input / Codecs**）。いずれにしても GStreamer より遅延は大きくなります。

## RTSP でドローンから映像を取得する

「**ライブプレビューを有効にしますか?**」にチェックが入っている状態でカメラが動作しているとき、またはカメラの録画が有効になっている場合は、ドローンのメディアサーバーが、各カメラをポート 8554 で RTSP（TCP のみ）により配信します。

```text
rtsp://<drone-ip>:8554/camera     # カメラ 1
rtsp://<drone-ip>:8554/camera2    # カメラ 2（デュアルストリーム）
```

「**音声**」をオンにすると、音声は同じストリームに含まれます。形式は [選んだ形式](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/#aac) のとおりです。

VLC（**Media → Open Network Stream**）、ビデオ管理システム、または GStreamer で開きます。

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

ローカルネットワーク内、または VPN 経由で使ってください。ポート 8554 をインターネットに転送しないでください。このストリームにはパスワードがありません。

## どの方法を使うか

| 目的 | 使う方法 |
| --- | --- |
| 映像を見ながら飛行する | [QGroundControl](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/qgroundcontrol/) または [Mission Planner](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/mission-planner/) |
| 手早いテスト、2 台目のカメラのウィンドウ、または音声 | [Windows](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/)、[Linux](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-linux/)、[macOS](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-macos/) の GStreamer |
| すでにインストールされている VLC を使いたい | 上の SDP ファイル |
| 映像を自分で取得する PC またはシステム | RTSP |

Source: https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/vlc-and-rtsp/

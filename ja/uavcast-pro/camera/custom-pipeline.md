# カスタム GStreamer パイプライン

> UAVcast-Pro でカスタム GStreamer パイプラインを使い、RTSP の IP カメラ、サーマルカメラ、H.265、テストパターンを配信します。例と、プレビューや送信先の動作を解説します。

内蔵のカメラ対応でお使いのカメラを扱えない場合は、独自の GStreamer パイプラインを UAVcast-Pro に指定できます。よくあるのは、RTSP の IP カメラやジンバルカメラ、サーマルカメラ、H.265、固定のアドレスへの送信です。UAVcast-Pro はパイプラインをカメラのサービスとして実行し、失敗した場合は再起動します。また、ライブプレビューと録画機能にも引き続き映像を送れます。

> **RTSP の IP カメラやジンバルはパイプラインが不要です**
>
> [ネットワークカメラ](https://docs.uavmatrix.com/ja/uavcast-pro/camera/network-camera/)として追加してください。そのあとは、ほかのカメラと同じように、地上局の一覧、直接リンク、デュアル配信、RC チャンネルによる切り替えを使え、自動で再接続します。

## カスタムパイプラインを設定する

1. 「**カメラ → カメラ設定**」を開きます。
2. 「**CAM 1**」のスロットをクリックし、「**カスタムパイプラインを入力**」を選びます。
3. 「**カスタムパイプライン**」に、`gst-launch-1.0` を付けずにパイプラインを入力します。（先頭に付けて貼り付けた場合、UAVcast-Pro がそれを取り除きます。）
4. 「**開始**」（または「**再起動**」）を選択し、「**アクションログ**」でエラーがないか確認します。

> **カスタムパイプラインでは、グラウンドステーションの一覧は使われません**
>
> 映像の送り先はパイプラインで決まります。[グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/)の「**映像ポート**」と「**映像を有効にする**」は効果がありません。地上局のアドレスとポートは、パイプラインの `udpsink` に指定してください。

貼り付ける前に、SSH で `gst-launch-1.0 -v <pipeline>` を使ってパイプラインを試してください。エラーメッセージのほうが分かりやすく表示されます。

## 例

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

IP アドレスは、お使いの地上局のアドレスに置き換えてください（4G 経由の場合は VPN のアドレス）。

## ライブプレビューと録画

「**ライブプレビューを有効にしますか？**」にチェックが入っていると、UAVcast-Pro はパイプラインに分岐を追加します。その分岐は、エンコード済みの映像を内蔵のメディアサーバーへ送ります。そのため、プレビュー、飛行マップの映像ウィンドウ、録画が引き続き動作します。分岐の位置は自動で決まります。

- パイプラインに `tee name=t` がある場合は、その tee から分岐を追加します。
- それ以外の場合は、`rtph264pay` または `rtph265pay` の直前で映像を分岐させます。
- 認識できるパーサーがない RTSP のソースでは、パイプラインはそのままにされ、プレビューは表示されません。

結果を確実にするには、エンコード後の映像ストリームを `h264parse` と `tee name=t` で終わらせ、独自の `udpsink` をその tee の分岐に置いてください。

## 制限事項

- デュアル配信、RC による切り替え、カメラごとの設定は、カスタムパイプラインには適用されません。パイプラインが映像の設定すべてです。
- 解像度、FPS、ビットレート、反転の設定は、パイプラインが設定するため表示されません。

Source: https://docs.uavmatrix.com/ja/uavcast-pro/camera/custom-pipeline/

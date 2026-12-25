# ライブ配信

> YouTube のストリーム キーを取得して MavCraft GCS に貼り付ける方法、HUD を映像に重ねてライブ配信する方法。Twitch、Facebook、任意の RTMP サーバー、SRT にも対応。

「**ライブ配信**」は、ドローンの映像に HUD を重ねたものを、MavCraft から直接、YouTube、Twitch、Facebook、お使いのサーバー、または放送用の受信機へ送ります。OBS などのほかのプログラムは必要ありません。

右端の「**映像**」タブを開き、「**ライブ配信**」セクションを開きます。

## YouTube に配信

YouTube から必要なものは 1 つだけです。それは **ストリーム キー** です。ストリーム キーは、映像をどのチャンネルに届けるかを YouTube に伝えます。

### 1. ストリーム キーをコピーする

*YouTube Studio の図：1 右上の作成ボタン、そのメニューの Go live、2 左のメニューの Stream、3 ストリームキー欄とその横のコピーボタン。*

*図 YouTube Studio でストリーム キーがある場所。*

1. MavCraft の「ライブ配信」セクションで「**YouTube Studio を開く**」をクリックし、チャンネルにサインインします。
2. 右上の「**作成**」をクリックし、次に「**ライブ配信**」をクリックします。
3. 左のメニューで「**ストリーム**」をクリックします。初めての場合は、「**ストリームを作成**」をクリックし、タイトルを付けます。
4. 「**ストリーム キー**」の横にある「**コピー**」をクリックします。

そのページのストリーム URL は必要ありません。MavCraft は YouTube のアドレスをすでに把握しており、映像を暗号化して送ります。

> **このチャンネルで初めてですか？**
>
> YouTube でライブ配信がオンになるまで、**最大 24 時間** かかることがあります。また、チャンネルの認証が必要です。配信が必要になる前日までに済ませてください。YouTube ヘルプの[ライブ配信を始める](https://support.google.com/youtube/answer/2474026)を参照してください。

### 2. MavCraft に貼り付けて配信を開始する

![ライブ配信セクション。5 つの番号が付いています: 「配信先」を YouTube に設定、「ストリーム キー」欄に点で隠した値、「送信内容」を「映像 + HUD」に設定、ビットレート、オレンジ色の「ライブ配信」ボタン](https://docs.uavmatrix.com/ja/img/mavcraft/settings/golive-youtube.webp)

1. 「**配信先**」を **YouTube** に設定します。
2. 「**ストリーム キー**」欄にキーを貼り付けて、**Enter** を押します。キーはこのコンピューターのキーチェーンに保存されるため、この操作は 1 回だけで済みます。
3. 「**送信内容**」を選びます。通常は **映像 + HUD** を選びます。
4. 初めて試すときは、サイズとビットレートを初期値のままにします。[画質](https://docs.uavmatrix.com/ja/mavcraft/settings/go-live/#quality)を参照してください。
5. 「**ライブ配信**」をクリックします。

### 3. 配信中であることを確認する

![配信中のライブ配信セクションの下部。「配信を停止」ボタンと、赤い点、Live、1280×720、30 fps、4.1 Mbit/s、GPU エンコーダー、音声オンの行](https://docs.uavmatrix.com/ja/img/mavcraft/settings/golive-live.webp)

ボタンの下の行に、YouTube が映像を受け付けると「**配信中**」と表示されます。数秒かかります。

配信時間を示す赤い **LIVE** チップが、すべてのページで上部バーに表示されるので、配信中であることを忘れることはありません。クリックすると、この設定画面に戻れます。

![上部バーにある、配信時間付きの LIVE チップ](data:image/webp;base64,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)

YouTube Studio には、数秒遅れて映像が表示されます。配信で「**自動開始**」がオフになっている場合は、YouTube Studio でも「**ライブ配信**」を押してください。

終わったら、MavCraft の「**配信を停止**」をクリックします。

> **先に非公開で試す**
>
> テストの前に、YouTube Studio で配信を **非公開** または **限定公開** に設定してください。視聴者には、HUD に表示されるすべての内容が見えます。

> **ストリーム キーを秘密にする**
>
> キーを知っている人は、誰でもお使いのチャンネルに配信できます。MavCraft は保存済みのキーを表示せず、設定ファイルやログに書き込むこともありません。スクリーンショットなどでキーが漏れた場合は、YouTube Studio でそのキーの横にある「**リセット**」をクリックし、新しいキーを MavCraft に貼り付けてください。

## Twitch、Facebook、そのほかの RTMP サーバー

![ライブ配信セクション。「配信先」を RTMP に設定し、rtmps://live.example.com/app で始まるサーバーアドレスと、点で隠したストリーム キー](https://docs.uavmatrix.com/ja/img/mavcraft/settings/golive-rtmp.webp)

1. 「**配信先**」を **RTMP** に設定します。
2. 下の表にあるサーバーアドレスを、「**サーバー**」に入力します。
3. 「**ストリーム キー**」を貼り付けて、**Enter** を押します。
4. 「**ライブ配信**」をクリックします。

キーが末尾に付いた長いアドレスを受け取った場合は、すべてを「**サーバー**」に貼り付けてください。MavCraft がキーを専用の欄に移します。

| サービス | サーバー | キーの場所 |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | クリエイターダッシュボード › 設定 › ストリーム、**Primary Stream key** |
| Facebook | キーの横に表示される **Server URL** | Live Producer › Streaming software |
| Vimeo、Wowza、そのほか | イベントの設定にある RTMP または RTMPS のアドレス | 同じページ |
| お使いの MediaMTX または nginx-rtmp サーバー | `rtmp://192.168.1.10/live` | 好きな名前（例: `drone`） |

サービスが提供している場合は、`rtmps://` で始まるアドレスを選んでください。その場合、映像は途中で暗号化されます。

## SRT（指令センターや放送局向け）

SRT は失われた映像を再送するため、RTMP よりも通信環境が悪い場合に強くなります。受信側が求める場合に使ってください。

![ライブ配信セクション。「配信先」を SRT に設定。サーバーは 203.0.113.5:9000、ストリーム ID とパスフレーズは点で隠して表示、遅延は 200 ms](https://docs.uavmatrix.com/ja/img/mavcraft/settings/golive-srt.webp)

1. 「**配信先**」を **SRT** に設定します。
2. 「**サーバー**」に、受信側のホストとポートを入力します。例: `203.0.113.5:9000`。
3. 受け取った場合は、「**ストリーム ID**」と「**パスフレーズ**」を入力します。パスフレーズは 10 文字から 79 文字で、ストリームを暗号化します。
4. 「**遅延**」を設定します。受信側との往復遅延時間の約 4 倍を目安にし、通信環境が悪い場合はさらに大きくします。200 ms が良い出発点です。
5. 「**ライブ配信**」をクリックします。

SRT のアドレス全体を「**サーバー**」に貼り付けることもできます。MavCraft は、それを元にほかの欄を埋めます:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

お使いのネットワーク上の [MediaMTX](https://mediamtx.org/) でテストするには、サーバーに `192.168.1.10:8890`、ストリーム ID に `publish:drone` を指定します。その後、ブラウザーで `http://192.168.1.10:8888/drone` を開くと視聴できます。

## 画質

| インターネット回線 | サイズ | フレームレート | ビットレート |
| --- | --- | --- | --- |
| 弱い 4G、アップロード約 3 Mbit/s | 480p | 25 | 1500 kbit/s |
| 通常の 4G または 5G、アップロード 6 Mbit/s 以上 | 720p | 30 | 4000 kbit/s（既定値） |
| 高速、アップロード 12 Mbit/s 以上 | 1080p | 30 | 8000 kbit/s |

これらは良い出発点です。回線の速度は常に一定ではないため、アップロード速度はビットレートの約 1.5 倍を目安にしてください。YouTube には独自の[推奨ビットレート](https://support.google.com/youtube/answer/2853702)の一覧があります。

- **送信内容:** **映像 + HUD** は、映像の上に計器を描きます。**HUDのみ** は、カメラの映像なしで計器だけを送ります。**映像のみ** は、カメラ自身のストリームをそのまま中継します。CPU の負荷はほとんどかかりません。
- **HUD:** 配信に含める計器を **全項目** または **最小限** から選びます。お使いの画面は変わりません。
- **音声:** お使いのスピーカーがオフでも、メインの映像の音声を送ります。配信中でも切り替えられます。

配信中は、ほかの設定はロックされます。変更するには、配信を停止してください。

## うまくいかないとき

| メッセージ | 対処 |
| --- | --- |
| **映像を待機中** | メインの映像はまだ再生されていません。[映像 › ソース](https://docs.uavmatrix.com/ja/mavcraft/settings/video/#source)で開始してください。 |
| **サーバーが配信を拒否しました。ストリーム キーを確認してください** | キーをもう一度コピーします。このチャンネルのキーであること、リセットされていないことを確認してください。 |
| **サーバーが接続を閉じ続けます** | キーが間違っているか、このチャンネルでライブ配信がまだオンになっていません。 |
| **サーバー名が見つかりません**、または **サーバーに接続できません** | サーバーのアドレスと、このコンピューターのインターネット接続を確認してください。一部の社内ネットワークは、ポート 1935（RTMP）をブロックしています。`rtmps://` のアドレスを試してください。 |
| **インターネット回線が追いつきません** | 「**ビットレート**」を下げ、次に「**サイズ**」を下げてください。 |
| **このコンピューターは、配信映像を十分な速さで描画できません** | 「**サイズ**」または「**フレームレート**」を下げるか、「**映像のみ**」を使ってください。 |
| **受信側が応答しません**（SRT） | アドレスを確認し、受信側が動いていて、その UDP ポートで待ち受けているかを確認してください。 |
| **パスフレーズが間違っているか、片方だけがパスフレーズを使用しています**（SRT） | 両側に同じパスフレーズを入力するか、両側とも空にしてください。 |
| **再接続中** | 接続が切れました。MavCraft は自動で再試行を続けます。 |

[デモ](https://docs.uavmatrix.com/ja/mavcraft/connections/#demo)を配信すると、HUD に **DEMO** の印が付くため、実際の飛行と見間違えられることはありません。

代わりに、お使いのネットワーク上のプログラムに映像を送る場合は、[HUD出力](https://docs.uavmatrix.com/ja/mavcraft/settings/hud-output/)を参照してください。

Source: https://docs.uavmatrix.com/ja/mavcraft/settings/go-live/

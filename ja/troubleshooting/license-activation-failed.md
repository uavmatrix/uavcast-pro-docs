# UAVcast-Pro のライセンスをアクティベートできない

> UAVcast-Pro で Invalid license key、Maximum activations reached、License activation failed と表示される？ キー、インターネット、空き枠、交換したハードウェアを確認します。

**Application → License Manager** でキーを入力して **Validate** を押したところ、**License activated successfully** の代わりにエラーが表示されます。このデバイスでライセンスが有効になるまで、どのページを開いても **Application** に戻されます。

> ドローンをアクティベートするには UAVcast-Pro のライセンスが必要です。UAVmatrix ストアで購入してください。
>
> [UAVcast-Pro を購入](https://uavmatrix.com/ja/checkout) · [プランと料金を見る](https://uavmatrix.com/ja/products)

![License Key 入力欄、License Details、Activated Devices の表がある、Application ページの License Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*アクティベート済みデバイスの Application → License Manager。License Details と Activated Devices の表で、このデバイスには Current と表示されています。*

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| Invalid license key、または Invalid license key format | 入力ミス、余分な空白、または別の製品のキー | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/#check-1) |
| Maximum activations reached | キーのデバイス枠がすべて使用中 | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/#check-2) |
| 以前は動いていたが、新しい SD カードや新しいボードの後にもう一度求められる | デバイスが新しいデバイスとして扱われる | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/#check-3) |
| License activation failed、または何も起きない | インターネットに接続できない、またはデバイスの時刻が正しくない | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/#check-4) |
| Cannot connect to license service | UAVcast-Pro のバックグラウンドサービスが動いていない | [確認 5](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/#check-5) |
| License Status: Expired | 期間限定のライセンスの期限が切れた | [確認 6](https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/#check-6) |

## 確認 1：キーそのもの

1. 注文の確認メール、または [uavmatrix.com](https://uavmatrix.com/) のアカウントからキーをコピーし、**License Key** の欄に貼り付けます。手で入力するのが、最も多いミスの原因です。
2. キーの前後に空白がないことを確認します。
3. **Validate** を押します。

## 確認 2：デバイス枠を空ける

各ライセンスには、使えるデバイス数（**Allowed Devices**）が決まっています。**Remaining Devices** が 0 になると、**Maximum activations reached. Please deactivate another device first or upgrade your license.** と表示されてアクティベートに失敗します。

1. ライセンスが有効なデバイスのいずれかで、**Application → License Manager → Activated Devices** を開きます。
2. 使っていないデバイスを見つけて **Unregister** を押します。枠はすぐに空きます。
3. 新しいデバイスをアクティベートします。

どのアクティベート済みデバイスにも接続できない場合は、ライセンスキーを添えて **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に連絡してください。枠を空けてもらえます。枠を増やすには、[uavmatrix.com](https://uavmatrix.com/) でライセンスにデバイスを追加購入してください。

## 確認 3：SD カードまたはボードを交換した

ライセンスはハードウェアに紐づいており、ストレージデバイスも含まれます。新しい SD カード、新しい SSD、新しいボードは新しいデバイスとして扱われ、新しい枠を使います。移動の前後どちらでも構いませんので、確認 2 の手順で **Activated Devices** から古いエントリーを登録解除してください。**License already activated on this device** はエラーではありません。このデバイスではキーがすでに有効になっていたという意味です。

## 確認 4：インターネットと時刻

アクティベートは HTTPS（ポート 443）で UAVmatrix のライセンスサーバーに接続するため、その時点でデバイスがインターネットに接続されている必要があります。

1. デバイスで `curl -I https://uavmatrix.com` を実行します。タイムアウトではなく、HTTP の応答が返ってくる必要があります。
2. モバイルモデムを使っている場合は、実際にインターネットに接続しているか確認してください。[モデムは接続済みだがインターネットに接続できない](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/) をご覧ください。
3. `date` で日付を確認します。時計が狂っているデバイスは HTTPS 接続を開けません。リアルタイムクロックのないボードは、起動後にインターネットから時刻を設定します。起動から 1 分ほど待ってから、もう一度試してください。

## 確認 5：ライセンスサービスに接続できない

このメッセージは、インターネットに接続できないという意味ではありません。Web 画面が UAVcast-Pro のバックグラウンドサービスに接続できないという意味です。サービスを再起動して、もう一度試してください。

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

**active (running)** のままにならない場合は、**License Manager** を選んで[ログを収集](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)してください。

## 確認 6：期限切れのライセンス

ライセンスの詳細に、**License Status:** と **Expiration Date:** が表示されます。期限切れのライセンスは、[uavmatrix.com](https://uavmatrix.com/) で更新する必要があります。

> **64 ビットのオペレーティングシステム**
>
> UAVcast-Pro v6 は 64 ビットの OS でのみ動作します。ここまで進められたのであれば OS は問題ありません。32 ビットの OS では、インストーラーがすでに *No installation candidate* で止まっています。

## それでも解決しない場合

**License Manager** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)してください。ログには、ライセンスサーバーからの応答コードが含まれます。たとえば、空き枠がない場合は `code 550` です。ログと、キーの最初と最後の 4 文字を **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

Fleet Manager を使っていますか？ ライセンスのアクティベートが成功しても、ペアリングで拒否される場合があります。[ペアリングコードが無効、または期限切れ](https://docs.uavmatrix.com/ja/troubleshooting/pairing-code-invalid/) をご覧ください。

関連：[ライセンスをアクティベートする](https://docs.uavmatrix.com/ja/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/license-activation-failed/

# フライトコントローラーから MAVLink のハートビートがない

> UAVcast-Pro に No heartbeat や Waiting for device と表示される？ USB ケーブル、TELEM の配線、SERIAL のプロトコルとボーレートを確認し、Auto-detect を使ってください。

**Flight Controller → Connection** のページに **No heartbeat**、**Waiting for device**、**Detecting baud rate**、**Searching** のいずれかが表示され、ダッシュボードの **Flight controller** の行が緑になりません。UAVcast-Pro はまだフライトコントローラーの信号を受け取れていません。

このページには、1 秒ごとに各手順を確かめる **Connection check** があります。最初に失敗している手順を説明してくれるので、このページを読むより早く原因がわかることが多いです。まずそちらを確認してください。

![フライトコントローラーが接続されている、読み取れるデータがある、フライトコントローラーが応答している、グラウンドステーションに送信している、の 4 行がある Connection check のカード](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*正常につながっている場合の Connection check。4 つの手順がすべて合格しています。接続に失敗すると、最初に失敗した手順が印を付けられて説明されます。*

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| Waiting for device、または Flight controller plugged in: Not detected | データケーブルがない、またはボードに電源が入っていない | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/#check-1) |
| 信号は来ているが、読み取れるデータがない | ボーレートが違う、TX と RX が入れ替わっている、またはポートが MAVLink に設定されていない | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Readable flight controller data で damaged の割合が高い | 配線がゆるい、または長すぎる、グラウンドがない、または電気的なノイズ | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/#check-3) |
| ポートが別のプログラムで使用中と表示される | 別のプログラムがシリアルポートを使っている | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Status が Off または Stopped | リンクがオフになっている | [確認 5](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/#check-5) |

## 確認 1：フライトコントローラーは認識されているか

**USB で接続する場合：**

1. フライトコントローラーに電源が入っていて、USB ケーブルがコンパニオンコンピューターにつながっているか確認します。
2. 別のケーブルを試してください。USB ケーブルの多くは充電専用で、データを通しません。ボードのランプは点くのに **Flight controller plugged in** が **Not detected** のままなら、ケーブルが原因である場合がほとんどです。
3. **Link type** で **USB** を選び、**Port** は **Automatic** のままにします。Automatic はフライトコントローラーを見つけ、デバイス番号が変わってもそれを追いかけます。

**TELEM ポート（UART / Serial）で接続する場合：**

1. **Link type** で **UART / Serial** を選びます。
2. 配線を確認します。フライトコントローラーの **TX → RX**（コンパニオンコンピューター側）、**RX → TX**、そして **GND → GND** です。グラウンドの線がないことは、よくある原因です。
3. Raspberry Pi に電力を TELEM ポートから供給しないでください。別に給電してください。

> **Raspberry Pi のシリアルポート**
>
> インストーラーは Pi の UART を有効にし、`cmdline.txt` からシリアルコンソールを削除します。Pi 3、4、Zero 2 W では、UART を完全に使えるように Bluetooth も無効にします。UAVcast-Pro をインストールしたあとに OS を入れ直した場合は、インストーラーをもう一度実行してください。

## 確認 2：フライトコントローラーのポート設定を合わせる

TELEM ポートで接続する場合、フライトコントローラーは、UAVcast-Pro が待ち受けている速度で MAVLink を話す必要があります。USB 接続ではボーレートを使いません。

1. フライトコントローラーを USB で Mission Planner または QGroundControl に接続します。
2. パラメーターの全一覧を開き、配線したシリアルポートを探します。TELEM1 は `SERIAL1`、TELEM2 は `SERIAL2` です。
3. `SERIALx_PROTOCOL` を `2`（MAVLink2）に設定します。パラメーターを書き込み、フライトコントローラーを再起動します。
4. `SERIALx_BAUD` の値を確認します。UAVcast-Pro では **Baud rate** を **Automatic** のままにするか、同じ値を選んでください。

**Automatic** の場合、UAVcast-Pro は 57600、115200、921600、1500000、460800、230400、500000 ボーの順に試し、動いたボーレートを記憶します。探索中は、*Trying … baud (n of 7)* と表示されます。

> **UAVcast-Pro に探してもらう**
>
> **Auto-detect** を押してください。リンクを一時停止し、すべてのポートとボーレートで待ち受けて、見つかった設定を保存します。最大 1 分ほどかかることがあります。**No flight controller found** と表示された場合は、**Show what was tried** を開くと、試したポートと速度を一覧で確認できます。

## 確認 3：データが壊れている

**Readable flight controller data** に *damaged* の割合が表示される場合は、バイトは届いていますが壊れています。多くは、配線がゆるい、または長すぎる、グラウンドの線がない、またはモーターや電源線からのノイズが原因です。

- コネクターを差し直し、ケーブルを短くしてください。
- 信号線を ESC やバッテリーの配線から離してください。
- `SERIALx_BAUD` をより低い値、たとえば 57600 または 115200 にしてみてください。

## 確認 4：ポートが使用中

**Port** の一覧には、別のプログラムが使用中のポートに印が付きます（*in use by …*）。そのプログラムを止めるか（たとえば、自分で起動した MAVProxy や 2 つ目のルーター）、別のポートを選んでください。

## 確認 5：リンクはオンになっているか

ページの上部で **Link enabled** がオンになっている必要があります。ステータスに **Link stopped** と表示される場合は、**Connect** を押してください。設定は再起動なしで、すぐに反映されます。

## それでもハートビートがない場合

**Mavlink Manager** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)してください。付属の `diagnostics.txt` には、シリアルデバイス、それを使っているプロセス、カーネルからの USB と電源のイベントが含まれます。リンクの問題をサポートが調べるために必要な情報です。

フライトコントローラーが **Connected** になったのに、グラウンドステーションが待ち続ける場合は、[グラウンドステーションにテレメトリが届かない](https://docs.uavmatrix.com/ja/troubleshooting/no-telemetry-in-gcs/) へ進んでください。

関連：[フライトコントローラーの接続](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/) · [ハードウェア要件](https://docs.uavmatrix.com/ja/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/

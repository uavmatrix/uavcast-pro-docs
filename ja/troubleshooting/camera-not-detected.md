# カメラが検出されない

> UAVcast-Pro に No cameras available と表示される？ CSI のリボンケーブル、rpicam-hello、Ubuntu のカメラ対応、USB カメラの v4l2-ctl を確認します。

**Camera → Camera settings** の **Select Camera** に **No cameras available** と表示される、使いたいカメラが一覧にない、または **Action Logs** に *No camera detected* と出る場合です。

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| Raspberry Pi の CSI カメラ（リボンケーブル）が表示されない | ケーブル、コネクター、またはカメラのスタック | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/camera-not-detected/#check-1) |
| Ubuntu で CSI カメラを使っている | Ubuntu には標準で Raspberry Pi のカメラスタックがない | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/camera-not-detected/#check-2) |
| USB カメラが表示されない | Linux が認識していない、またはビデオキャプチャーデバイスではない | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/camera-not-detected/#check-3) |
| カメラは表示されるが映像が始まらない | 非対応の解像度、または別のプログラムがカメラを使用中 | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/camera-not-detected/#check-4) |

## 確認 1：Raspberry Pi の CSI カメラ

1. Pi の電源を切ります。リボンケーブルの両端を差し直し、接点の向きが正しいことを確かめてから、コネクターのラッチを閉じます。Pi 5 と Pi Zero 2 W では、幅の狭い 22 ピンのケーブルが必要です。

2. 電源を入れ、Pi で次のコマンドを実行します。

   ```bash
   rpicam-hello --list-cameras
   ```

   古い Raspberry Pi OS のイメージでは、コマンドは `libcamera-hello --list-cameras` です。

3. ここにカメラが表示されない場合、Linux はカメラを認識していません。UAVcast-Pro の設定を変える前に、別のケーブルまたはカメラを試してください。

4. 表示される場合は、カメラのページでカメラを再起動し（**Restart**、または **Stop** のあと **Start**）、**Select Camera** をもう一度開きます。CSI カメラはそれぞれ別の項目として表示されます。例：*CSI Camera 0 - imx708 (libcamera)*。

> **CSI カメラが 2 台の場合**
>
> カメラが 2 台あると、カメラドライバーにより多くのメモリが必要です。v6.2.2 以降では、インストーラーが複数カメラの構成のために `config.txt` の CMA メモリを自動で増やします。2 台目のカメラを後から追加した場合は、インストール後に再起動してください。

## 確認 2：Ubuntu または Debian の CSI カメラ

CSI カメラには UAVcast-Pro が `rpicam-vid` を使います。インストーラーは、Raspberry Pi OS と Debian では `rpicam-apps`（または `rpicam-apps-core`）をインストールします。Ubuntu には Raspberry Pi のカメラスタックが用意されておらず、ログには *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.* と出ます。

CSI カメラを使う場合は、Raspberry Pi OS 64 ビットを使ってください。Ubuntu では USB カメラを使ってください。

## 確認 3：USB カメラ

1. カメラを、電源付きのハブを介さず、コンパニオンコンピューターに直接接続します。

2. 次のコマンドを実行します。

   ```bash
   v4l2-ctl --list-devices
   ```

3. カメラが表示されない場合、Linux はカメラを認識していません。`lsusb` で確認し、別のポートとケーブルを試してください。

4. 表示される場合は、カメラのページで **Restart** を押してカメラを再起動し、**Select Camera** をもう一度開きます。

ほとんどの UVC ウェブカメラは動作します。たとえば Logitech C920 や C615 です。エンコーダーが扱えない形式しか出力しないカメラや、ビデオキャプチャーデバイスではない機器（一部のキャプチャーカードなど）は一覧に表示されません。

## 確認 4：表示されるが映像が始まらない

- ログに *Camera … does not support …x… - streaming at …x… instead* と出る場合は、**Resolution** でカメラが対応する解像度を選んでください。
- カメラを使っている他のプログラムを終了してください。カメラを開けるのは一度に 1 つのプログラムだけです。
- **Enable Camera?** に *Insufficient permissions* と表示される場合は、v6.5.2 以降にアップデートしてください。この問題は v6.5.2 で修正されています。

## それでも検出されない場合

**All Logs** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)し、`rpicam-hello --list-cameras` または `v4l2-ctl --list-devices` の出力を添えて、すべてを **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[カメラ設定](https://docs.uavmatrix.com/ja/uavcast-pro/camera/) · [対応ハードウェア](https://docs.uavmatrix.com/ja/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/camera-not-detected/

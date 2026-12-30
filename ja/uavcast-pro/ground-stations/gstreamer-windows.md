# Windows の GStreamer

> Windows に GStreamer（MSVC 64-bit、Complete）をインストールして PATH に追加し、PowerShell またはコマンド プロンプトで gst-launch-1.0 を使い、UAVcast-Pro の H.264 映像と Opus 音声を再生します。ファイアウォールと対処法も説明します。

GStreamer は、地上局のプログラムを使わず、独自のウィンドウで UAVcast-Pro の映像ストリームを再生します。映像が PC に届いているかの確認、Mission Planner や QGroundControl の横で 2 台目のカメラを見る、音声トラックを聞く、といった用途に使えます。設定には約 5 分かかります。

## 始める前に

ドローンの [グラウンドステーション](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/) に、この PC の IP アドレスを送信先として追加し、**映像を有効にする** をオンにします（`ipconfig` で確認できます。4G の場合は VPN アドレスを使います）。

## 手順 1: GStreamer をインストールする

1. [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) にアクセスし、Windows 用の **ランタイム** インストーラーの **MSVC 64-bit** 版をダウンロードします（開発用インストーラーや MinGW 版は使わないでください）。
2. インストーラーを実行し、インストールの種類を尋ねられたら **Complete** を選びます。
3. インストール先のフォルダーを控えておきます。新しいインストーラーでは `C:\Program Files\gstreamer\1.0\msvc_x86_64`、古いものでは `C:\gstreamer\1.0\msvc_x86_64` が使われます。

> **Typical ではなく Complete を選ぶ**
>
> **Typical** でインストールすると、H.264 デコーダー（`avdec_h264`）が含まれません。その場合、下のコマンドは *no element "avdec_h264"* で失敗します。インストーラーをもう一度実行し、**Complete** を選んでください。

## 手順 2: GStreamer を PATH に追加する

どのフォルダーからでも `gst-launch-1.0` を実行できるように、`bin` フォルダーをユーザーの PATH に追加します。インストール先のフォルダーを指定して、PowerShell で次のように実行します（管理者権限は不要です）。

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

ターミナルを閉じてから開き直し、次のコマンドで確認します。

```powershell
gst-launch-1.0 --version
```

または Windows の設定を使います。**Edit environment variables for your account** を検索し、**Path** → **Edit** → **New** の順に選び、`bin` フォルダーを貼り付けます。

## 手順 3: 映像を再生する

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

`caps=…` の前後のシングルクォートは残してください。ないと、PowerShell がカンマで値を分割してしまいます。

**コマンド プロンプト (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

最初のキーフレームが届くとすぐにウィンドウが開きます。閉じるか、ターミナルで **Ctrl+C** を押すと停止します。

> **表示される内容**
>
> 1. ターミナルに `Setting pipeline to PLAYING ...` と表示され、映像を待ちます。
> 2. 最初のパケットが届くと、`-v` によって `caps = application/x-rtp` を含む行が表示されます。
> 3. カメラの映像が表示された映像ウィンドウが開きます。
>
> 手順 1 の後で止まる場合は、この PC に映像が届いていません。下のトラブルシューティングの表を確認してください。

[デュアルストリーム](https://docs.uavmatrix.com/ja/uavcast-pro/camera/multi-camera/)のカメラ 2 は、2 つ目のターミナルで同じコマンドを `port=5601` を指定して実行します。

### 低遅延版

電波の良い回線では、ジッターバッファーの遅延を減らします。

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

4G では、既定のジッターバッファー（最初のコマンド）のままにしてください。遅れて届くパケットを吸収します。

### ダブルクリックで起動するショートカット

このファイルを `uavcast-video.cmd` という名前でデスクトップに保存し、ダブルクリックします。

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

GStreamer が PATH に入っていない場合は、2 行目に `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` を追加してください。

## 音声を聞く

ドローンの「**カメラ**」ページで「**音声**」と「**グラウンドステーションへ音声を送信**」をオンにします。音声は映像ポート + 2 に届きます。

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

音声の「**形式**」を [AAC](https://docs.uavmatrix.com/ja/uavcast-pro/camera/audio/#aac) に設定している場合:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## ファイアウォールで許可する

初めて `gst-launch-1.0` が待ち受けるとき、Windows が許可するかを尋ねます。**Private** と **Public** の両方にチェックを入れてください（VPN アダプターは Public に分類されることが多いです）。代わりに、どのプログラムでもポートを開くには、管理者権限の PowerShell で次のコマンドを実行します。

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## トラブルシューティング

| メッセージまたは症状 | 対処 |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer が PATH にありません。手順 2 を行い、新しいターミナルを開くか、`bin` フォルダーから実行してください。 |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typical でインストールされています。**Complete** で再インストールしてください。 |
| *no element "rtph264depay"* または *"udpsrc"* | 同じ原因で、プラグインセットがインストールされていません。**Complete** で再インストールしてください。 |
| 実行されるがウィンドウが開かない | 何も届いていません。ドローン側の送信先 IP（4G の場合は VPN IP）、**映像を有効にする**、カメラ、ファイアウォールを確認してください。`-v` を付けると、パケットが届いた時点で `caps = application/x-rtp` を含む行が表示されます。 |
| *Could not get/set settings from/on resource* またはバインドエラー | 別のプログラム（Mission Planner、QGroundControl、2 つ目の GStreamer）がすでにそのポートで待ち受けています。終了してください。 |
| 映像が灰色に乱れるか、止まる | パケット損失です。ドローン側でビットレートを下げ、**配信の回復速度** を 15〜30 フレームに設定してください。 |
| PowerShell での *erroneous pipeline: could not parse caps* | `caps=…` の前後の引用符がないか、スペースを含む二重引用符になっています。上に示した PowerShell のコマンドをそのまま使ってください。 |

Linux や Mac の場合は、[Linux の GStreamer](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-linux/) または [macOS の GStreamer](https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-macos/) を参照してください。

Source: https://docs.uavmatrix.com/ja/uavcast-pro/ground-stations/gstreamer-windows/

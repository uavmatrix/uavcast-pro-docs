# UAV の詳細

> Fleet Manager のドローンのページでは、ライブのテレメトリーとコンパニオンコンピューターの状態、SSH ターミナルと MAVLink ログを確認でき、再起動や削除も行えます。

ドローンごとに専用のページがあります。[フリート](https://docs.uavmatrix.com/ja/fleet-manager/fleet/) のカードの **詳細**、ダッシュボード、またはペアリングの最後にある **UAV を表示** から開けます。

ヘッダーには、名前、ライブの状態バッジ、必要に応じて **再ペアリングが必要**、組織、デバイスの **ID**、**最終確認** が表示されます。オーナーと管理者には、さらに **名前を変更** と **削除** が表示されます。

このページには 4 つのタブがあります: **概要**、**ターミナル**、**ログ**、**アクション**。

## 概要

ライブのデータが、届くたびにブラウザーへ表示されます。

![UAV の詳細の概要タブ。UAVcast アプリケーションのカードと MAVLink / フライトコントローラーのカードがある](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*AUTO モードでアーム済みの VTOL の概要タブ。UAVcast アプリケーションのカードには CPU 温度、CPU、メモリ、ディスクが、MAVLink / フライトコントローラーのカードにはバッテリー、GPS、高度、方位が表示されています。*

**UAVcast アプリケーション** カードには、コンパニオンコンピューターの情報が表示されます。接続状態（**接続済み**、**データを待っています...**、**接続中...**）、**ホスト名**、**稼働時間**、**CPU 温度**、**CPU**、**メモリ**、**ディスク** の使用量、UAVcast-Pro のサービスとその状態、ドローンのネットワークアドレス（LAN と VPN）です。また、[UAVcast-Pro をリモートで開く](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remote-uavcast/)ためのボタン（**Open via Proxy**）もあります。

**MAVLink / フライトコントローラー** には、フライトコントローラーが報告する内容が表示されます。**アーム済み** または **ディスアーム済み**、**フェイルセーフ** と **GCS フェイルセーフ** のフラグ、**バッテリー**、**GPS**（衛星数と測位状態）、**高度**、**方位** です。

> **暑い日は CPU 温度に注意してください**
>
> Raspberry Pi は熱くなると処理速度が落ち、映像に最初に影響が出ます。飛行中に **CPU 温度** が上がる場合は、[電圧不足とスロットリング](https://docs.uavmatrix.com/ja/troubleshooting/undervoltage-and-throttling/) を参照してください。

### Open in MavCraft

カードの下には **Open in MavCraft** カードがあり、このドローンの直接リンク用の **Connect ID** が表示されます。ID をコピーすると、VPN なしで [MavCraft](https://docs.uavmatrix.com/ja/mavcraft/) からドローンを操縦できます。QGroundControl または Mission Planner の場合は、[地上局を接続する](https://docs.uavmatrix.com/ja/fleet-manager/connect-gcs/) を参照してください。

## ターミナル

Fleet Manager の暗号化された接続を通じて、ブラウザーからコンパニオンコンピューターへ SSH で接続します。ポート転送も VPN も必要ありません。オーナーと管理者だけが使えます。ドローンがオンラインである必要があります。

**接続** を選ぶとシェルが開きます。クイックコマンドのボタンを押すと、よく使う確認が自動で実行されます: `df -h`、`free -h`、`top -bn1`、`ip a`、`ip r`、`uptime`、`dmesg`、`ps aux`。**切断** を選ぶとセッションが閉じます。

![df -h の出力とクイックコマンドのボタンがある、SSH セッションのターミナルのタブ](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*フィールドのドローンに接続したターミナルのタブ。クイックコマンドの df -h を実行したあとの画面です。*

> **これは機体上で動いている実際のシェルです**
>
> ターミナルはコンパニオンコンピューターの実際のシェルです。ドローンが空中にいる間にサービスやネットワークを再起動すると、テレメトリーと映像が途切れることがあります。コマンドの働きが分かっている場合を除き、地上で使ってください。

## ログ

ドローンが Fleet Manager に送るテレメトリーとハートビートのメッセージを、ライブで表示します。**テレメトリー** と **ハートビート** のフィルター、**自動スクロール**、**一時停止**、クリアがあります。**ログをダウンロード** を選ぶと、画面に表示されている内容がテキストファイル（`mavlink-log-<id>-<time>.txt`）に保存されます。チケット番号を添えてサポートに送ると役立ちます（チケットに添付できるのは画像だけです）。

これはリアルタイムのログであり、飛行ログの保管場所ではありません。Fleet Manager は[飛行履歴](https://docs.uavmatrix.com/ja/fleet-manager/map/flight-history/)用のテレメトリーを保存しますが、DataFlash や `.tlog` ファイルは保存もエクスポートもしません。これらは、フライトコントローラーと地上局のソフトウェアに残ります。

![TELEMETRY と HEARTBEAT の項目が流れるログのタブ。テレメトリー、ハートビート、自動スクロールのスイッチがある](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*ログのタブ。TELEMETRY と HEARTBEAT の項目が流れており、テレメトリー、ハートビート、自動スクロールがオンになっています。*

## アクション

**システム操作** には、**再起動**（コンパニオンコンピューターを再起動）と **シャットダウン**（コンパニオンコンピューターの電源を切る）があります。どちらもドローンがオンラインである必要があります。確認のため、操作名を入力します。

これらの操作はコンパニオンコンピューターにだけ作用し、フライトコントローラーには作用しません。シャットダウンは遠隔から元に戻せません。誰かが現地でドローンの電源を入れ直す必要があります。

![システム操作のカードと「再起動」「シャットダウン」のボタンがあるアクションのタブ](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*アクションのタブ。「再起動」の確認ダイアログが開いており、確認のために reboot と入力するよう求めています。*

## 名前を変更

**名前を変更** を選び、**UAV を編集** で新しい名前を入力して保存します。名前は、ドローンがオンラインのときに UAVcast-Pro へ同期されます。

## 削除

**削除** を選ぶと、ドローンが組織から削除され、ペアリングも解除されます。[ドローンの再ペアリング、削除、移管](https://docs.uavmatrix.com/ja/fleet-manager/fleet/remove-or-transfer/) を参照してください。

Source: https://docs.uavmatrix.com/ja/fleet-manager/fleet/uav-details/

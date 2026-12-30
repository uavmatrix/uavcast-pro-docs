# 電圧低下とスロットリング

> UAVcast-Pro に Voltage too low や Slowed down と表示される？ Pi、モデム、カメラに合った電源の容量、細い配線や冷却を見直し、リセットを止めてください。

ダッシュボードの **Power supply** の行に警告が出る、モデムが切れる、フライトコントローラーとのリンクがリセットされる、または飛行中に Pi が再起動する場合です。ドローンでは、電源の容量が足りないことが、ソフトウェアの設定よりも奇妙な不具合の原因になることがよくあります。

![System の下に Power supply の行があり、Stable と表示されているダッシュボードのステータスカード](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*ダッシュボード → ステータスカード。Power supply の行は System の下にあります。ここでは Stable と表示されています。警告が出ると、下に示す文言に置き換わります。*

| Power supply の行 | 意味 |
| --- | --- |
| **Stable** | 起動してから、電圧低下もスロットリングも発生していない |
| **Voltage too low - use a stronger power supply** | 電源の電圧が、現在 Pi に必要な電圧を下回っている |
| **Voltage dropped since start-up** | 起動後のどこかで発生した。たとえばモデムの接続時やモーターの起動時 |
| **Slowed down (heat or power)** | 熱や低電圧から保護するために、CPU の速度を落としている |

これらの値は Raspberry Pi のファームウェアから取得されるため、Raspberry Pi でしか表示されません。

## 確認 1：接続するすべての機器に合った電源を用意する

Pi は、モデムや USB カメラに USB ポート経由で給電します。4G モデムは、接続するときや電波が弱いときに、ピーク時の電流を消費します。

1. Pi、モデム、カメラ、同じ電源系統につなぐその他の機器の合計電流より、十分に大きい定格の 5 V BEC またはレギュレーターを使ってください。Raspberry Pi の公式電源仕様には、各モデルに必要な電流が記載されています。
2. Pi の電源を、フライトコントローラーの TELEM ポートや USB ポートから取らないでください。
3. モデムへの電流が Pi の USB ポートから流せる量を超える場合は、レギュレーターからモデムに直接給電するか、電源付きの USB ハブや、別に給電できる USB ケーブルを使ってください。

## 確認 2：ケーブルとコネクター

細い、または長いケーブルは、負荷がかかると電圧が下がります。電源線は短く太いものを使い、モデムには良質な USB ケーブルを使ってください。スマートフォンの充電器で問題なかったケーブルでも、ピーク時の電流では電圧低下を起こすことがあります。

## 確認 3：熱

**System Information** の **Temperature** には、CPU の温度が表示されます。日差しの中で密閉された機体の中で映像をエンコードしている Pi は、高温になります。ヒートシンクや小型のファンを付け、筐体に空気の流れを作ってください。Pi 5 は、連続したエンコードでは冷却ファンが必要です。

## 確認 4：修正後の確認

**Voltage dropped since start-up** は、次に起動するまで残ります。再起動し、通常のミッションを台上で実行して（モデムを接続し、カメラで配信しながら）、行が **Stable** のままになることを確認してください。

## それでも警告が出る場合

`diagnostics.txt` には、カーネルからの電源と USB のイベントが含まれます。[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/) して、電源の配線の写真を添えて **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。

関連：[ハードウェア要件](https://docs.uavmatrix.com/ja/get-started/hardware-requirements/) · [ダッシュボード](https://docs.uavmatrix.com/ja/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/undervoltage-and-throttling/

# MAVLink インスペクター

> UAVcast-Pro の MAVLink インスペクターで、フライトコントローラーからのすべてのメッセージを、レート、System ID、コンポーネント ID とともに確認できます。テレメトリとインジェクターの動作確認に使えます。

インスペクターには、UAVcast-Pro が受信するすべての MAVLink メッセージが機体ごとにまとめて表示されます。各メッセージのレートと最新のフィールド値も確認できます。フライトコントローラーが想定どおりのデータを送っているかの確認、メッセージの正確なフィールド名の確認、または [インジェクター](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/injectors/) が `NAMED_VALUE_FLOAT` メッセージを生成しているかの確認に使います。「**飛行マップ → インスペクター**」を開いてください。

![接続状態と、System 1 のメッセージ一覧を表示した MAVLink インスペクター。メッセージ名、Hz 単位のレート、件数が表示されている](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*「飛行マップ → インスペクター」。フライトコントローラー（System 1）のメッセージを表示し、ATTITUDE を展開しています。*

## 表示内容

上部の「**MAVLink 接続状態**」には、「**接続**」、「**機体**」、「**GPS 衛星数**」、「**メッセージの合計**」、「**System ID**」が表示されます。

その下の「**メッセージインスペクター**」には、機体ごとのグループ（*機体 (System ID: 1)*）が表示されます。各グループには、メッセージごとに 1 行ずつ、次の情報があります。

- メッセージ名、
- 「**COMP**」: 送信したコンポーネント ID（1 はオートパイロット、194 はインジェクターの既定値）、
- **Hz** 単位のレートと、受信したメッセージの数。

メッセージを開くと、フィールドと現在の値が表示されます。

## よくある確認項目

| 確認したいこと | 見るべき項目 |
| --- | --- |
| GPS はデータを送っているか | 2〜10 Hz の `GPS_RAW_INT`、および [RTK](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/ntrip-rtk/) を使う場合は `GPS_RTK` |
| 地上局でテレメトリが遅いのはなぜか | `ATTITUDE`、`VFR_HUD`、`GLOBAL_POSITION_INT` のレートが低い。フライトコントローラーの MAVLink ポートで `SRx_` のストリームレートを上げてください。 |
| インジェクターは動作しているか | COMP 194 の下にある `NAMED_VALUE_FLOAT`（または設定したコンポーネント ID） |

一覧に *メッセージを待っています...* と表示される場合は、フライトコントローラーとのリンクが接続されていません。[フライトコントローラー](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/)を参照してください。

Source: https://docs.uavmatrix.com/ja/uavcast-pro/flight-map/inspector/

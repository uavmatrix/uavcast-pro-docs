# RTK 補正が届かない

> NTRIP が Connecting のまま、RTCM が転送されない、または RTK Fixed にならない？ キャスターのホスト、ポート、マウントポイント、認証情報、GGA の送信、GPS 受信機を確認します。

**Flight Controller → NTRIP / RTK** の状態が **Streaming corrections** にならない、**RTCM messages forwarded** がゼロのまま、または補正は届いているのにフライトコントローラーが **3D fix** や **RTK Float** から先に進まない場合です。

経路は 4 つの区間からなります。インターネット → キャスター → UAVcast-Pro → フライトコントローラー → GPS 受信機。最初に途切れている区間を探してください。

![ステータスパネル、カウンター、キャスターの応答行がある NTRIP / RTK のタブと、GPS 品質のカード](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*キャスターが設定されていないユニットの Flight Controller → NTRIP / RTK。状態は Disabled、カウンターはゼロ、Caster response は空です。正常な状態は Streaming corrections、キャスターの応答 200、そしてカウンターが増え続けることです。*

| 表示される内容 | 考えられる原因 | 開始箇所 |
| --- | --- | --- |
| 状態が Connecting または Error で、キャスターの応答がない | ホストまたはポートの間違い、TLS の不一致、またはインターネットに接続できない | [確認 1](https://docs.uavmatrix.com/ja/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| キャスターの応答が 401 Unauthorized | ユーザー名、パスワード、またはマウントポイントの間違い | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| ログに caster returned sourcetable と出る | マウントポイントの名前が間違っている | [確認 2](https://docs.uavmatrix.com/ja/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| 接続はするが RTCM のデータが来ず、数秒おきに再接続する | キャスターが先に GGA による位置を必要としている | [確認 3](https://docs.uavmatrix.com/ja/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM は転送されるが、測位は 3D fix のまま | フライトコントローラーとのリンクが切れている、または受信機が RTK に対応していない | [確認 4](https://docs.uavmatrix.com/ja/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK Float のままで、RTK Fixed にならない | 空の見通し、基準局までの距離、または時刻 | [確認 5](https://docs.uavmatrix.com/ja/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## 確認 1：キャスターに接続する

1. **Caster host** と **Port** を確認します。公開されているキャスターの多くは、ポート `2101` の通常の TCP を使います。
2. **Use TLS (HTTPS)** は、キャスターの設定と一致させる必要があります。商用のキャスター（Trimble、Hexagon、Topcon など）は、多くの場合 TLS が必要です。通常はポート 2101 のままですが、2102 や 443 の場合もあります。公開のキャスターは通常 TLS を使いません。
3. ドローンがインターネットに接続できているか確認します。**Dashboard → Cellular** が接続済みになっている必要があります。接続されていない場合は、[モデムは接続済みだがインターネットに接続できない](https://docs.uavmatrix.com/ja/troubleshooting/modem-no-internet/) をご覧ください。
4. モバイル回線の契約によっては、通常と異なる送信ポートがブロックされることがあります。キャスターがポート 443 を提供している場合は、そちらを試してください。

## 確認 2：認証情報とマウントポイント

1. **Test connection** を押します。**Caster accepted the credentials.** と表示されれば、ユーザー名とパスワードは正しいです。
2. rtk2go.com を使う場合は、**Username** に実在するメールアドレスを入力し、**Password** は空のままにします。
3. **Browse mountpoints** を押して、名前を手入力する代わりに一覧からマウントポイントを選んでください。飛行する場所に近いものが望ましいです。

キャスターがデータの代わりにソーステーブルを返す場合、NTRIP のログには *caster returned sourcetable — check mountpoint* と出ます。マウントポイントの名前が間違っているか、もう存在していません。

## 確認 3：GGA を送信する

VRS やニアレストのマウントポイントを使うキャスターは、ドローンの位置を知ってから初めて補正を送ります。マウントポイント一覧の **NMEA** 列に **Required** と表示されているものが該当します。

1. **Send GGA upstream** をオンにします（初期状態でオンです）。**Send interval (seconds)** の初期値は 10 です。
2. **Position source**：飛行中は **Live position from flight controller** が適切です。フライトコントローラーが GPS の測位を報告するまでは、UAVcast-Pro は **Fixed manual position** を使います。そのため、台上テストの場合は、近くの緯度と経度を入力してください。
3. **Last GGA sent** が更新されていくことを確認します。

キャスターからの通信が途絶えると、UAVcast-Pro はひとりでに再接続します。ログには *no data from caster for …s — reconnecting* と出ます。インターネットの接続が短時間切れた後は、数秒以内に補正が再開します。

## 確認 4：UAVcast-Pro から受信機まで

補正は、MAVLink の `GPS_RTCM_DATA` として、フライトコントローラーとのリンクを通って GPS に届きます。

1. **Flight Controller → Connection** で、フライトコントローラーが **Connected** になっている必要があります。なっていない場合は、[MAVLink のハートビートがない](https://docs.uavmatrix.com/ja/troubleshooting/no-mavlink-heartbeat/) をご覧ください。
2. **GPS quality** のカードを見ます。**No RTK status from receiver** は、フライトコントローラーが RTK の状態を一度も報告していないという意味です。接続された GPS が RTK に対応していない場合がほとんどです。RTK には、u-blox F9P、Here3+、Septentrio Mosaic などの搬送波位相 RTK 受信機が必要です。標準的な M8N や M10 のナビゲーションモジュールでは RTK はできません。
3. **Recent message types** には、受信機が使っている衛星システム（たとえば 1077 GPS、1087 GLONASS、1097 Galileo、1127 BeiDou）と、基準局の位置のメッセージ（1005 または 1006）が含まれているはずです。

## 確認 5：Float のままで Fixed にならない

- アンテナは空の見通しのよい場所に置いてください。木々、建物、ドローン自身の電子機器は、マルチパスとノイズの原因になります。
- 待ってください。条件が良くても、コールドスタートには 1、2 分かかることがあります。
- より近い基準局を選んでください。精度と測位の成功率は、基準局からの距離とともに下がります。
- **GPS quality** の **Last correction** は数秒程度に保たれているべきです。この値が増え続ける場合は、リンクで補正が失われています。

## それでも動かない場合

**NTRIP Client** を選んで[ログをダウンロード](https://docs.uavmatrix.com/ja/troubleshooting/collect-logs/)し、キャスターの事業者名と GPS の機種を添えて **[support@uavmatrix.com](mailto:support@uavmatrix.com)** に送ってください。設定の全体の流れは [NTRIP キャスターで RTK を設定する](https://docs.uavmatrix.com/ja/guides/rtk-ntrip-caster/) にあります。

関連：[NTRIP / RTK の設定](https://docs.uavmatrix.com/ja/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/ja/troubleshooting/rtk-corrections-not-arriving/

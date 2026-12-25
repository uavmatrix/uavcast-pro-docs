# 地図

> MavCraft GCS で地図プロバイダーを選び、3D 地形とシンセティックビジョンを有効にし、オフライン飛行用に地図をダウンロードして、Mapbox、Esri、MapTiler、Google のキーを追加する方法。

右端の「**地図**」タブで、表示する地図を設定します。地図の上に何を描くかは、[地図のオーバーレイ](https://docs.uavmatrix.com/ja/mavcraft/settings/map-overlays/)を参照してください。すべての設定は、すべての地図に適用されます。飛行画面、計画画面、3D 表示、そして独立したウィンドウの地図も含みます。

## 地図プロバイダー

![地図のセクション: プロバイダーは OpenStreetMap、タイプはストリート、ダーク地図はオフ、標高は Terrain Tiles、機体向けの地形はオン](https://docs.uavmatrix.com/ja/img/mavcraft/settings/map-base.webp)

- **プロバイダー:** OpenStreetMap はすぐに使えます。ほかの一部にはキーが必要です。[API キー](https://docs.uavmatrix.com/ja/mavcraft/settings/map/#api-keys)を参照してください。
- **タイプ:** プロバイダーによって、ストリート、衛星、ハイブリッド、地形から選べます。
- **ダーク地図:** 夜間に目が疲れにくくなります。
- **標高:** 地面の高さの取得元です。カーソルの下の高さ、計画画面の地形の断面、3D 表示に使われます。
- **機体向けの地形:** 機体が要求したときに地面の高さを送るので、SD カードに地形ファイルがなくても、地形追従が動作します。

| プロバイダー | 対象地域 | キーが必要 | オフラインでの利用のためのダウンロード |
| --- | --- | --- | --- |
| OpenStreetMap、OpenTopoMap | 世界 | いいえ | いいえ |
| Kartverket | ノルウェー | いいえ | はい |
| USGS National Map | 米国 | いいえ | はい |
| Esri、Mapbox、MapTiler | 世界 | はい | いいえ。ただし、表示したタイルはキャッシュに残ります |
| VWorld | 韓国 | はい | いいえ |
| 独自のタイルサーバー | 任意 | サーバーによる | サーバーが許可していれば可能 |

## 3D 表示

![3D 表示のセクション: AWS Terrain Tiles の地形、誇張、建物はなし、OSM の建物または Google Photorealistic 3D、Cesium ion トークンと Google Maps Platform キーの入力欄](https://docs.uavmatrix.com/ja/img/mavcraft/settings/map-3d.webp)

上部バーのボタンで、2D と 3D を切り替えます。3D 表示は無料です。お使いの地図が地面の上に重ねられます。

- **地形:** AWS Terrain Tiles はキーが不要で、ダウンロードした範囲ではオフラインでも動作します。
- **誇張:** 丘を高く描いて、地面を読み取りやすくします。数値は正確なままです。
- **建物と3D表面:** 簡単な建物には、無料の Cesium ion トークンが必要です。Google Photorealistic 3D には、お使いご自身の Google Maps Platform キーが必要で、利用料は Google から請求されます。
- **Googleセッションの月間予算:** 80 % を使用すると、MavCraft が警告します。

キーは、このコンピューターのキーチェーンに保存されます。

Cesium ion トークンを取得するには、[ion.cesium.com](https://ion.cesium.com/) でアカウントを作成し、**Access Tokens** を開いて、既定のトークンをコピーします。

## シンセティックビジョン

![シンセティックビジョンのセクション: HUDの背後の地形はオン、地形ビューを表示、画角は HUD に合わせる、カメラのチルトは固定、ミッション経路と他の機体はオン](https://docs.uavmatrix.com/ja/img/mavcraft/settings/map-synth.webp)

機体から見た前方の地形を表示します。

- **HUDの背後の地形:** HUD の下に映像がないときに使われます。
- **地形ビューを表示:** 地形を、まるでカメラの映像のように開きます。
- 「**画角**」と「**カメラのチルト**」: 実際のカメラと同じように設定すると、2 つの映像が一致します。
- 「**ミッション経路**」と「**他の機体と交通**」: これらを地形の映像に描きます。

シンセティックビジョンは補助であり、センサーではありません。木、クレーン、送電線は表示されません。

## オフライン地図

![オフライン地図のセクション: 閲覧キャッシュ、「未キャッシュの範囲に斜線を引く」をオフライン、ボタン「区域を追加」「インポート」「エクスポート」](https://docs.uavmatrix.com/ja/img/mavcraft/settings/map-offline.webp)

自宅で範囲をダウンロードしてから、インターネットなしで飛行します。

1. Kartverket、USGS、お使いの独自のタイルサーバーなど、ダウンロードを許可するプロバイダーを選びます。
2. 「**区域を追加**」をクリックし、地図上で範囲を描きます。
3. 「**ズームレベル**」を設定します。数値が大きいほど詳細になり、ダウンロードも大きくなります。「**ダウンロード**」をクリックします。

「**未キャッシュの範囲に斜線を引く**」は、インターネットがないと空白になる地図の部分に模様を描きます。「**インポート**」は、別のコンピューターの MBTiles ファイルまたはタイルパックを開きます。「**エクスポート**」は、それを保存します。

## API キー

![API キーのセクション。Mapbox、Esri、MapTiler、VWorld の空の入力欄](https://docs.uavmatrix.com/ja/img/mavcraft/settings/map-tokens.webp)

使いたいプロバイダーのキーを貼り付け、「**プロバイダー**」で選びます。キーはこのコンピューターに保存されたままです。

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**。`pk.` で始まる公開トークンを使ってください。
- **Esri:** [ArcGIS Location Platform](https://location.arcgis.com/) の API キーです。
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**。
- **VWorld:** [vworld.kr](https://www.vworld.kr/)。

## Mapbox のスタイル

![Mapbox スタイルのセクション。「アカウント」と「スタイル」の入力欄](https://docs.uavmatrix.com/ja/img/mavcraft/settings/map-mapbox.webp)

Mapbox Studio で作成した地図を使います。Studio では、スタイルの **Share** メニューを開き、スタイルの URL を確認します。その URL に、両方の値が含まれています:

```text
mapbox://styles/<account>/<style>
```

次に、プロバイダーとして Mapbox を、タイプとして「**カスタム**」を選びます。

## カスタムタイルサーバー

![カスタムタイルサーバーのセクション。URL 欄、帰属表示の欄、「カスタムタイルを使用」ボタン](https://docs.uavmatrix.com/ja/img/mavcraft/settings/map-custom.webp)

お使いのタイルサーバーのアドレスを入力し、「**カスタムタイルを使用**」をクリックします。

- `{z}`、`{x}`、`{y}` は、ズームレベル、列、行を表します。
- `{-y}` は、行を下から数えるサーバー（TMS）用です。
- `{s}` は、サブドメイン a、b、c を持つサーバー用です。

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## タイルキャッシュ

![タイルキャッシュのセクション: ディスクキャッシュの上限 1024 MB、メモリーキャッシュの上限 128 MB](https://docs.uavmatrix.com/ja/img/mavcraft/settings/map-cache.webp)

地図を閲覧している間に、地図タイルが使ってよい容量です。ダウンロード済みのオフライン範囲は、この上限には含まれず、この上限で削除されることもありません。

Source: https://docs.uavmatrix.com/ja/mavcraft/settings/map/

# Mapa

> Pumili ng map provider sa MavCraft GCS, i-on ang 3D terrain at synthetic vision, mag-download ng mapa para sa offline na paglipad, at magdagdag ng Mapbox, Esri, MapTiler o Google key.

Itinatakda ng tab na **Mapa** sa kanang gilid kung aling mapa ang makikita mo. Para sa kung ano ang iginuguhit sa ibabaw nito, tingnan ang [Map overlays](https://docs.uavmatrix.com/fil/mavcraft/settings/map-overlays/). Nalalapat ang lahat ng setting sa bawat mapa: Fly, Plano, 3D, at mga mapang nasa sarili nilang bintana.

## Map provider

![Ang seksyong Mapa: provider na OpenStreetMap, uri na Street, naka-off ang madilim na mapa, elevation na Terrain Tiles, at naka-on ang terrain para sa sasakyan](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-base.webp)

- **Provider:** gumagana agad ang OpenStreetMap. Ang ilan pang iba ay nangangailangan ng key. Tingnan ang [API key](https://docs.uavmatrix.com/fil/mavcraft/settings/map/#api-keys).
- **Uri:** street, satellite, hybrid o terrain, depende sa provider.
- **Madilim na mapa:** mas madali sa mata sa gabi.
- **Elevation:** kung saan galing ang taas ng lupa. Ginagamit ang mga ito para sa taas sa ilalim ng cursor, sa terrain profile sa Plano, at sa 3D view.
- **Terrain para sa sasakyan:** ipinapadala ang taas ng lupa sa sasakyan kapag hinihingi nito, kaya gumagana ang terrain following nang walang terrain file sa SD card nito.

| Provider | Saklaw | Kailangan ng key | Mag-download para sa offline na paggamit |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Buong mundo | Hindi | Hindi |
| Kartverket | Norway | Hindi | Oo |
| USGS National Map | United States | Hindi | Oo |
| Esri, Mapbox, MapTiler | Buong mundo | Oo | Hindi, pero nananatiling naka-cache ang mga tile na nakita mo na |
| VWorld | South Korea | Oo | Hindi |
| Custom tile server | Ayon sa pipiliin mo | Depende sa server | Kung pinapayagan ito ng server mo |

## 3D view

![Ang seksyong 3D view: terrain mula sa AWS Terrain Tiles, pagpapalaki, buildings na None, OSM buildings o Google Photorealistic 3D, at mga field para sa Cesium ion token at Google Maps Platform key](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-3d.webp)

Lumipat sa pagitan ng 2D at 3D gamit ang button sa top bar. Libre ang 3D view. Nakalatag ang mapa mo sa ibabaw ng lupa.

- **Terrain:** ang AWS Terrain Tiles ay hindi nangangailangan ng key, at gumagana nang offline para sa mga lugar na na-download mo.
- **Pagpapalaki:** ginagawang mas mataas ang mga burol, para mas madaling basahin ang lupa. Nananatiling tama ang mga numero.
- **Mga gusali at 3D surface:** ang simpleng buildings ay nangangailangan ng libreng Cesium ion token. Ang Google Photorealistic 3D ay nangangailangan ng sarili mong Google Maps Platform key, at sinisingil ka ng Google sa paggamit nito.
- **Buwanang badyet ko sa session ng Google:** nagbababala ang MavCraft kapag nagamit mo na ang 80 % nito.

Naka-save ang mga key sa keychain ng computer na ito.

Para makakuha ng Cesium ion token, gumawa ng account sa [ion.cesium.com](https://ion.cesium.com/), buksan ang **Access Tokens**, at kopyahin ang default na token.

## Synthetic vision

![Ang seksyong Synthetic vision: naka-on ang Terrain sa likod ng HUD, Ipakita ang terrain view, field of view na Tugma sa HUD, camera tilt na Fixed, at naka-on ang mission path at ibang sasakyan](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-synth.webp)

Ipinapakita ang lupang nasa unahan gaya ng nakikita mula sa sasakyan.

- **Terrain sa likod ng HUD:** ginagamit kapag walang video sa ilalim ng HUD.
- **Ipakita ang terrain view:** binubuksan ang terrain na parang isang camera.
- **Field of view** at **Tilt ng camera:** itakda ang mga ito gaya ng tunay mong camera, para magtugma ang dalawang larawan.
- **Mission path** at **Ibang sasakyan at trapiko:** iginuguhit ang mga ito sa larawan ng terrain.

Tulong ang synthetic vision, hindi sensor. Hindi nito ipinapakita ang mga puno, crane o linya ng kuryente.

## Offline na mapa

![Ang seksyong Offline na mapa: browsing cache, Lagyan ng shade ang mga hindi naka-cache na lugar na Offline, at ang mga button na Magdagdag ng lugar, I-import at I-export](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-offline.webp)

Mag-download ng lugar sa bahay, saka lumipad nang walang internet.

1. Pumili ng provider na nagpapahintulot ng download, gaya ng Kartverket, USGS, o sarili mong tile server.
2. I-click ang **Magdagdag ng lugar** at iguhit ang lugar sa mapa.
3. Itakda ang **Mga zoom level**. Mas mataas na numero ang mas maraming detalye at mas malaking download. I-click ang **I-download**.

Ang **Lagyan ng shade ang mga hindi naka-cache na lugar** ay gumuguhit ng pattern sa mga bahagi ng mapa na mawawalang laman kapag walang internet. Ang **I-import** ay nagbubukas ng MBTiles file o tile pack mula sa ibang computer. Ang **I-export** ay nagse-save ng isa.

## API key

![Ang seksyong API key na may walang lamang field para sa Mapbox, Esri, MapTiler at VWorld](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-tokens.webp)

I-paste ang key para sa provider na gusto mong gamitin, saka piliin ito sa ilalim ng **Provider**. Nananatili sa computer na ito ang mga key.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Gamitin ang public token na nagsisimula sa `pk.`
- **Esri:** isang API key mula sa [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API key**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Istilo ng Mapbox

![Ang seksyong istilo ng Mapbox na may mga field na Account at Style](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-mapbox.webp)

Gumamit ng mapang ginawa mo sa Mapbox Studio. Sa Studio, buksan ang **Share** menu ng style at tingnan ang style URL. Nasa URL ang dalawang value:

```text
mapbox://styles/<account>/<style>
```

Pagkatapos, piliin ang Mapbox bilang provider at ang **Custom** bilang uri.

## Custom na tile server

![Ang seksyong Custom na tile server na may URL field, attribution field at button na Gamitin ang custom tiles](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-custom.webp)

I-type ang address ng sarili mong tile server at i-click ang **Gamitin ang custom tiles**.

- `{z}`, `{x}` at `{y}` ang zoom level, column at row.
- `{-y}` ay para sa mga server na nagbibilang ng row mula sa ibaba (TMS).
- `{s}` ay para sa mga server na may subdomain na a, b at c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Tile cache

![Ang seksyong Tile cache: Pinakamalaking disk cache na 1024 MB at pinakamalaking memory cache na 128 MB](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-cache.webp)

Gaano karaming espasyo ang puwedeng gamitin ng mga map tile habang nagba-browse ka. Hindi kasama rito ang mga offline na lugar na na-download mo, at hindi sila kailanman inaalis ng limitasyong ito.

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/map/

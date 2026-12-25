# Kaart

> Kies een kaartaanbieder in MavCraft GCS, zet 3D-terrein en synthetisch zicht aan, download kaarten voor offline vliegen, en voeg Mapbox-, Esri-, MapTiler- of Google-sleutels toe.

Het tabblad **Kaart** aan de rechterrand bepaalt welke kaart u ziet. Wat er bovenop wordt getekend, staat bij [Kaartoverlays](https://docs.uavmatrix.com/nl/mavcraft/settings/map-overlays/). Alle instellingen gelden voor elke kaart: Vliegen, Plannen, 3D en kaarten in een eigen venster.

## Kaartaanbieder

![De sectie Kaart: aanbieder OpenStreetMap, type Straat, donkere kaart uit, hoogte Terrain Tiles en terrein voor voertuig aan](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-base.webp)

- **Aanbieder:** OpenStreetMap werkt meteen. Sommige andere hebben een sleutel nodig. Zie [API-sleutels](https://docs.uavmatrix.com/nl/mavcraft/settings/map/#api-keys).
- **Type:** straat, satelliet, hybride of terrein, afhankelijk van de aanbieder.
- **Donkere kaart:** prettiger voor de ogen 's nachts.
- **Hoogte:** waar de grondhoogtes vandaan komen. Ze worden gebruikt voor de hoogte onder de cursor, het terreinprofiel in Plannen en de 3D-weergave.
- **Terrein voor voertuig:** stuurt grondhoogtes naar het voertuig wanneer het erom vraagt, zodat terreinvolgen werkt zonder terreinbestanden op de SD-kaart.

| Aanbieder | Dekt | Heeft een sleutel nodig | Downloaden voor offline gebruik |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Wereld | Nee | Nee |
| Kartverket | Noorwegen | Nee | Ja |
| USGS National Map | Verenigde Staten | Nee | Ja |
| Esri, Mapbox, MapTiler | Wereld | Ja | Nee, maar tegels die u hebt bekeken blijven in de cache |
| VWorld | Zuid-Korea | Ja | Nee |
| Eigen tileserver | Uw keuze | Afhankelijk van de server | Als uw server dat toestaat |

## 3D-weergave

![De sectie 3D-weergave: terrein van AWS Terrain Tiles, overdrijving, gebouwen Geen, OSM-gebouwen of Google Photorealistic 3D, en velden voor een Cesium ion-token en een Google Maps Platform-sleutel](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-3d.webp)

Schakel tussen 2D en 3D met de knop in de bovenbalk. De 3D-weergave is gratis. Uw kaart wordt over de grond gelegd.

- **Terrein:** AWS Terrain Tiles heeft geen sleutel nodig en werkt offline voor gebieden die u hebt gedownload.
- **Overdrijving:** tekent heuvels hoger, zodat het terrein makkelijker te lezen is. De getallen blijven juist.
- **Gebouwen en 3D-oppervlak:** eenvoudige gebouwen hebben een gratis Cesium ion-token nodig. Google Photorealistic 3D heeft uw eigen Google Maps Platform-sleutel nodig, en Google rekent u voor het gebruik ervan.
- **Mijn maandelijkse Google-sessiebudget:** MavCraft waarschuwt u wanneer u 80 % ervan hebt gebruikt.

Sleutels worden bewaard in de sleutelhanger van deze computer.

Maak voor een Cesium ion-token een account aan op [ion.cesium.com](https://ion.cesium.com/), open **Access Tokens** en kopieer het standaardtoken.

## Synthetisch zicht

![De sectie Synthetisch zicht: Terrein achter de HUD aan, Terreinweergave tonen, beeldhoek Gelijk aan HUD, kantel van de camera Vast, missiepad en andere voertuigen aan](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-synth.webp)

Toont het terrein voor u zoals het vanuit het voertuig wordt gezien.

- **Terrein achter de HUD:** wordt gebruikt wanneer er geen video onder de HUD is.
- **Terreinweergave tonen:** opent het terrein alsof het een camera is.
- **Beeldhoek** en **Kantel van de camera:** stel ze in zoals uw echte camera, zodat de twee beelden overeenkomen.
- **Missiepad** en **Andere voertuigen en verkeer:** tekenen die in het terreinbeeld.

Synthetisch zicht is een hulpmiddel, geen sensor. Het toont geen bomen, kranen of hoogspanningsleidingen.

## Offline kaarten

![De sectie Offline kaarten: cache bij browsen, Niet-gecachte gebieden arceren Offline, en de knoppen Gebied toevoegen, Importeren en Exporteren](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-offline.webp)

Download een gebied thuis en vlieg daarna zonder internet.

1. Kies een aanbieder die downloaden toestaat, zoals Kartverket, USGS of uw eigen tileserver.
2. Klik op **Gebied toevoegen** en teken het gebied op de kaart.
3. Stel de **Zoomniveaus** in. Een hoger getal geeft meer detail en een grotere download. Klik op **Downloaden**.

**Niet-gecachte gebieden arceren** tekent een patroon over de delen van de kaart die zonder internet leeg zijn. **Importeren** opent een MBTiles-bestand of een tegelpakket van een andere computer. **Exporteren** slaat er een op.

## API-sleutels

![De sectie API-sleutels met lege velden voor Mapbox, Esri, MapTiler en VWorld](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-tokens.webp)

Plak de sleutel voor de aanbieder die u wilt gebruiken, en kies die daarna onder **Aanbieder**. De sleutels blijven op deze computer.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Gebruik het openbare token dat begint met `pk.`
- **Esri:** een API-sleutel van [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox-stijl

![De sectie Mapbox-stijl met de velden Account en Stijl](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-mapbox.webp)

Gebruik een kaart die u in Mapbox Studio hebt gemaakt. Open in Studio het menu **Share** van de stijl en kijk naar de stijl-URL. Die bevat beide waarden:

```text
mapbox://styles/<account>/<style>
```

Kies daarna Mapbox als aanbieder en **Aangepast** als type.

## Eigen tileserver

![De sectie Eigen tileserver met een URL-veld, een veld voor bronvermelding en een knop Aangepaste tegels gebruiken](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-custom.webp)

Typ het adres van uw eigen tileserver en klik op **Aangepaste tegels gebruiken**.

- `{z}`, `{x}` en `{y}` zijn het zoomniveau, de kolom en de rij.
- `{-y}` is voor servers die rijen vanaf onderen tellen (TMS).
- `{s}` is voor servers met de subdomeinen a, b en c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Tegelcache

![De sectie Tegelcache: Max. schijfcache 1024 MB en Max. geheugencache 128 MB](https://docs.uavmatrix.com/nl/img/mavcraft/settings/map-cache.webp)

Hoeveel ruimte kaarttegels mogen gebruiken terwijl u bladert. Offline gebieden die u hebt gedownload tellen niet mee, en worden door deze limiet nooit verwijderd.

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/map/

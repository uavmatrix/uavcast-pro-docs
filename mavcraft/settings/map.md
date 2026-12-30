# Map

> Choose a map provider in MavCraft GCS, turn on 3D terrain and synthetic vision, download maps for offline flying, and add Mapbox, Esri, MapTiler or Google keys.

The **Map** tab on the right edge sets which map you see. For what is drawn on top of it, see [Map overlays](https://docs.uavmatrix.com/mavcraft/settings/map-overlays/). All settings apply to every map: Fly, Plan, 3D and maps in their own window.

## Map provider

![The Map section: provider OpenStreetMap, type Street, dark map off, elevation Terrain Tiles and terrain for vehicle on](https://docs.uavmatrix.com/img/mavcraft/settings/map-base.webp)

- **Provider:** OpenStreetMap works right away. Some others need a key. See [API keys](https://docs.uavmatrix.com/mavcraft/settings/map/#api-keys).
- **Type:** street, satellite, hybrid or terrain, depending on the provider.
- **Dark map:** easier on the eyes at night.
- **Elevation:** where ground heights come from. They are used for the height under the cursor, the terrain profile in Plan and the 3D view.
- **Terrain for vehicle:** sends ground heights to the vehicle when it asks for them, so terrain following works without terrain files on its SD card.

| Provider | Covers | Needs a key | Download for offline use |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | World | No | No |
| Kartverket | Norway | No | Yes |
| USGS National Map | United States | No | Yes |
| Esri, Mapbox, MapTiler | World | Yes | No, but tiles you have viewed stay cached |
| VWorld | South Korea | Yes | No |
| Custom tile server | Your choice | Depends on the server | If your server allows it |

## 3D view

![The 3D view section: terrain from AWS Terrain Tiles, exaggeration, buildings None, OSM buildings or Google Photorealistic 3D, and fields for a Cesium ion token and a Google Maps Platform key](https://docs.uavmatrix.com/img/mavcraft/settings/map-3d.webp)

Switch between 2D and 3D with the button in the top bar. The 3D view is free. Your map is laid over the ground.

- **Terrain:** AWS Terrain Tiles needs no key and works offline for areas you have downloaded.
- **Exaggeration:** draws hills higher, so the ground is easier to read. The numbers stay true.
- **Buildings and 3D surface:** simple buildings need a free Cesium ion token. Google Photorealistic 3D needs your own Google Maps Platform key, and Google bills you for its use.
- **My monthly Google session budget:** MavCraft warns you when you have used 80 % of it.

Keys are kept in this computer's keychain.

To get a Cesium ion token, make an account at [ion.cesium.com](https://ion.cesium.com/), open **Access Tokens** and copy the default token.

## Synthetic vision

![The Synthetic vision section: Terrain behind the HUD on, Show terrain view, field of view Match HUD, camera tilt Fixed, mission path and other vehicles on](https://docs.uavmatrix.com/img/mavcraft/settings/map-synth.webp)

Shows the terrain ahead as seen from the vehicle.

- **Terrain behind the HUD:** used when there is no video under the HUD.
- **Show terrain view:** opens the terrain as if it were a camera.
- **Field of view** and **Camera tilt:** set them like your real camera, so the two pictures match.
- **Mission path** and **Other vehicles and traffic:** draw them in the terrain picture.

Synthetic vision is a help, not a sensor. It doesn't show trees, cranes or power lines.

## Offline maps

![The Offline maps section: browsing cache, Shade uncached areas Offline, and the buttons Add area, Import and Export](https://docs.uavmatrix.com/img/mavcraft/settings/map-offline.webp)

Download an area at home, then fly without internet.

1. Choose a provider that allows downloads, such as Kartverket, USGS or your own tile server.
2. Click **Add area** and draw the area on the map.
3. Set the **Zoom levels**. A higher number gives more detail and a larger download. Click **Download**.

**Shade uncached areas** draws a pattern over the parts of the map that will be blank without internet. **Import** opens an MBTiles file or a tile pack from another computer. **Export** saves one.

## API keys

![The API keys section with empty fields for Mapbox, Esri, MapTiler and VWorld](https://docs.uavmatrix.com/img/mavcraft/settings/map-tokens.webp)

Paste the key for the provider you want to use, then pick it under **Provider**. The keys stay on this computer.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Use the public token that starts with `pk.`
- **Esri:** an API key from [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox style

![The Mapbox style section with the fields Account and Style](https://docs.uavmatrix.com/img/mavcraft/settings/map-mapbox.webp)

Use a map you have made in Mapbox Studio. In Studio, open the style's **Share** menu and look at the style URL. It has both values:

```text
mapbox://styles/<account>/<style>
```

Then choose Mapbox as the provider and **Custom** as the type.

## Custom tile server

![The Custom tile server section with a URL field, an attribution field and a Use custom tiles button](https://docs.uavmatrix.com/img/mavcraft/settings/map-custom.webp)

Type the address of your own tile server and click **Use custom tiles**.

- `{z}`, `{x}` and `{y}` are the zoom level, column and row.
- `{-y}` is for servers that count rows from the bottom (TMS).
- `{s}` is for servers with the subdomains a, b and c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Tile cache

![The Tile cache section: Max disk cache 1024 MB and Max memory cache 128 MB](https://docs.uavmatrix.com/img/mavcraft/settings/map-cache.webp)

How much space map tiles may use while you browse. Offline areas you have downloaded don't count, and are never removed by this limit.

Source: https://docs.uavmatrix.com/mavcraft/settings/map/

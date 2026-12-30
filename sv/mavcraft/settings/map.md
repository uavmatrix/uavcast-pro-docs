# Karta

> Välj kartleverantör i MavCraft GCS, slå på 3D-terräng och syntetisk vision, ladda ner kartor för offlineflygning, och lägg till nycklar för Mapbox, Esri, MapTiler eller Google.

Fliken **Karta** på högerkanten väljer vilken karta du ser. För det som ritas ovanpå den, se [Kartöverlägg](https://docs.uavmatrix.com/sv/mavcraft/settings/map-overlays/). Alla inställningar gäller för alla kartor: Flyg, Planera, 3D och kartor i egna fönster.

## Kartleverantör

![Avsnittet Karta: leverantör OpenStreetMap, typ Gata, mörk karta av, höjd Terrängrutor och Terräng för fordon på](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-base.webp)

- **Leverantör:** OpenStreetMap fungerar direkt. Vissa andra kräver en nyckel. Se [API-nycklar](https://docs.uavmatrix.com/sv/mavcraft/settings/map/#api-keys).
- **Typ:** gata, satellit, hybrid eller terräng, beroende på leverantören.
- **Mörk karta:** lättare för ögonen på natten.
- **Höjd:** varifrån markhöjderna kommer. De används för höjden under markören, terrängprofilen i Planera och 3D-vyn.
- **Terräng för fordon:** skickar markhöjder till farkosten när den begär dem, så att terrängföljning fungerar utan terrängfiler på dess SD-kort.

| Leverantör | Täcker | Behöver nyckel | Ladda ner för offlineanvändning |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Hela världen | Nej | Nej |
| Kartverket | Norge | Nej | Ja |
| USGS National Map | USA | Nej | Ja |
| Esri, Mapbox, MapTiler | Hela världen | Ja | Nej, men rutor du har visat finns kvar i cachen |
| VWorld | Sydkorea | Ja | Nej |
| Anpassad kartserver | Ditt val | Beror på servern | Om din server tillåter det |

## 3D-vy

![Avsnittet 3D-vy: terräng från AWS Terrain Tiles, överdrivning, byggnader None, OSM-byggnader eller Google Photorealistic 3D, och fält för en Cesium ion-token och en Google Maps Platform-nyckel](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-3d.webp)

Växla mellan 2D och 3D med knappen i toppraden. 3D-vyn är gratis. Din karta läggs över marken.

- **Terräng:** AWS Terrain Tiles behöver ingen nyckel och fungerar offline för områden du har laddat ner.
- **Överdrivning:** gör kullarna högre, så att marken är lättare att läsa. Siffrorna är fortfarande sanna.
- **Byggnader och 3D-yta:** enkla byggnader kräver en gratis Cesium ion-token. Google Photorealistic 3D kräver din egen Google Maps Platform-nyckel, och Google tar betalt för användningen.
- **Min månatliga Google-sessionsbudget:** MavCraft varnar dig när du har använt 80 % av den.

Nycklarna sparas i den här datorns nyckelring.

För att få en Cesium ion-token skapar du ett konto på [ion.cesium.com](https://ion.cesium.com/), öppnar **Access Tokens** och kopierar standardtoken.

## Syntetisk vision

![Avsnittet Syntetisk vision: Terräng bakom HUD:en på, Visa terrängvy, synfält Matcha HUD, kameralutning Fast, uppdragsbana och andra farkoster på](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-synth.webp)

Visar terrängen framför dig så som den ser ut från farkosten.

- **Terräng bakom HUD:en:** används när det inte finns någon video under HUD:en.
- **Visa terrängvy:** öppnar terrängen som om den vore en kamera.
- **Synfält** och **Kameralutning:** ställ in dem som din riktiga kamera, så att de två bilderna stämmer.
- **Uppdragsbana** och **Andra farkoster och trafik:** ritar dem i terrängbilden.

Syntetisk vision är ett hjälpmedel, inte en sensor. Den visar inte träd, kranar eller kraftledningar.

## Offlinekartor

![Avsnittet Offlinekartor: cache för bläddring, Skraffera ej cachade områden Offline, och knapparna Lägg till område, Importera och Exportera](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-offline.webp)

Ladda ner ett område hemma, och flyg sedan utan internet.

1. Välj en leverantör som tillåter nedladdningar, till exempel Kartverket, USGS eller din egen kartserver.
2. Klicka på **Lägg till område** och rita området på kartan.
3. Ställ in **Zoomnivåer**. Ett högre tal ger mer detalj och en större nedladdning. Klicka på **Ladda ner**.

**Skraffera ej cachade områden** ritar ett mönster över de delar av kartan som blir tomma utan internet. **Importera** öppnar en MBTiles-fil eller ett kartpaket från en annan dator. **Exportera** sparar en.

## API-nycklar

![Avsnittet API-nycklar med tomma fält för Mapbox, Esri, MapTiler och VWorld](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-tokens.webp)

Klistra in nyckeln för den leverantör du vill använda, och välj sedan den under **Leverantör**. Nycklarna stannar på den här datorn.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Använd den publika token som börjar med `pk.`
- **Esri:** en API-nyckel från [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox-stil

![Avsnittet Mapbox-stil med fälten Konto och Stil](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-mapbox.webp)

Använd en karta som du har gjort i Mapbox Studio. I Studio öppnar du stilens meny **Share** och tittar på stil-URL:en. Den innehåller båda värdena:

```text
mapbox://styles/<account>/<style>
```

Välj sedan Mapbox som leverantör och **Anpassad** som typ.

## Anpassad kartserver

![Avsnittet Anpassad kartserver med ett URL-fält, ett fält för källangivelse och en knapp Använd egna rutor](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-custom.webp)

Skriv adressen till din egen kartserver och klicka på **Använd egna rutor**.

- `{z}`, `{x}` och `{y}` är zoomnivån, kolumnen och raden.
- `{-y}` är för servrar som räknar rader nedifrån (TMS).
- `{s}` är för servrar med underdomänerna a, b och c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Rutcache

![Avsnittet Rutcache: Högsta diskcache 1024 MB och Högsta minnescache 128 MB](https://docs.uavmatrix.com/sv/img/mavcraft/settings/map-cache.webp)

Hur mycket utrymme kartrutor får använda medan du bläddrar. Offlineområden du har laddat ner räknas inte, och tas aldrig bort av den här gränsen.

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/map/

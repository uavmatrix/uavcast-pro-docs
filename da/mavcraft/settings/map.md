# Kort

> Vælg en kortudbyder i MavCraft GCS, slå 3D-terræn og syntetisk vision til, hent kort til offline flyvning, og tilføj Mapbox-, Esri-, MapTiler- eller Google-nøgler.

Fanen **Kort** på højre kant vælger, hvilket kort du ser. For det, der tegnes ovenpå, se [Kortlag](https://docs.uavmatrix.com/da/mavcraft/settings/map-overlays/). Alle indstillinger gælder for alle kort: Fly, Plan, 3D og kort i deres eget vindue.

## Kortudbyder

![Afsnittet Kort: udbyder OpenStreetMap, type Gade, mørkt kort fra, højdedata Terrain Tiles og terræn til køretøj slået til](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-base.webp)

- **Udbyder:** OpenStreetMap virker med det samme. Nogle andre kræver en nøgle. Se [API-nøgler](https://docs.uavmatrix.com/da/mavcraft/settings/map/#api-keys).
- **Type:** gade, satellit, hybrid eller terræn, afhængigt af udbyderen.
- **Mørkt kort:** er nemmere for øjnene om natten.
- **Højdedata:** hvor jordhøjderne kommer fra. De bruges til højden under markøren, terrænprofilen i Plan og 3D-visningen.
- **Terræn til køretøj:** sender jordhøjder til køretøjet, når det beder om dem, så terrænfølgning virker uden terrænfiler på dets SD-kort.

| Udbyder | Dækker | Kræver nøgle | Hent til offline-brug |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Verden | Nej | Nej |
| Kartverket | Norge | Nej | Ja |
| USGS National Map | USA | Nej | Ja |
| Esri, Mapbox, MapTiler | Verden | Ja | Nej, men fliser du har set, bliver cachet |
| VWorld | Sydkorea | Ja | Nej |
| Brugerdefineret flisserver | Dit valg | Afhænger af serveren | Hvis serveren tillader det |

## 3D-visning

![Afsnittet 3D-visning: terræn fra AWS Terrain Tiles, overdrivelse, bygninger Ingen, OSM-bygninger eller Google Photorealistic 3D, og felter til et Cesium ion-token og en Google Maps Platform-nøgle](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-3d.webp)

Skift mellem 2D og 3D med knappen i topbjælken. 3D-visningen er gratis. Dit kort lægges over jorden.

- **Terræn:** AWS Terrain Tiles kræver ingen nøgle og virker offline for områder, du har hentet.
- **Overdrivelse:** tegner bakker højere, så jorden er lettere at læse. Tallene forbliver korrekte.
- **Bygninger og 3D-overflade:** simple bygninger kræver et gratis Cesium ion-token. Google Photorealistic 3D kræver din egen Google Maps Platform-nøgle, og Google opkræver betaling for brugen.
- **Mit månedlige Google-sessionsbudget:** MavCraft advarer dig, når du har brugt 80 % af det.

Nøgler gemmes i denne computers nøglering.

For at få et Cesium ion-token opretter du en konto på [ion.cesium.com](https://ion.cesium.com/), åbner **Access Tokens** og kopierer standardtokenet.

## Syntetisk vision

![Afsnittet Syntetisk vision: Terræn bag HUD'et slået til, Vis terrænvisning, synsfelt Match HUD, kameratilt Fast, missionsrute og andre køretøjer slået til](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-synth.webp)

Viser terrænet forude, set fra køretøjet.

- **Terræn bag HUD'et:** bruges, når der ikke er video under HUD'et.
- **Vis terrænvisning:** åbner terrænet, som var det et kamera.
- **Synsfelt** og **Kameratilt:** sæt dem, som dit rigtige kamera er sat, så de to billeder passer sammen.
- **Missionsrute** og **Andre køretøjer og trafik:** tegner dem i terrænbilledet.

Syntetisk vision er en hjælp, ikke en sensor. Den viser ikke træer, kraner eller højspændingsledninger.

## Offline-kort

![Afsnittet Offline-kort: browsing-cache, Skraver ukendte områder Offline, og knapperne Tilføj område, Importer og Eksportér](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-offline.webp)

Hent et område hjemme, og flyv derefter uden internet.

1. Vælg en udbyder, der tillader hentning, fx Kartverket, USGS eller din egen flisserver.
2. Klik på **Tilføj område**, og tegn området på kortet.
3. Sæt **Zoomniveauer**. Et højere tal giver mere detalje og en større download. Klik på **Hent**.

**Skraver ukendte områder** tegner et mønster over de dele af kortet, der bliver tomme uden internet. **Importer** åbner en MBTiles-fil eller en flisepakke fra en anden computer. **Eksportér** gemmer en.

## API-nøgler

![Afsnittet API-nøgler med tomme felter til Mapbox, Esri, MapTiler og VWorld](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-tokens.webp)

Indsæt nøglen til den udbyder, du vil bruge, og vælg den derefter under **Udbyder**. Nøglerne bliver på denne computer.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Brug det offentlige token, der starter med `pk.`
- **Esri:** en API-nøgle fra [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** log ind på [cloud.maptiler.com](https://cloud.maptiler.com/) og vælg **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox-stil

![Afsnittet Mapbox-stil med felterne Konto og Stil](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-mapbox.webp)

Brug et kort, du har lavet i Mapbox Studio. I Studio åbner du stilens menu **Share** og kigger på stil-URL'en. Den har begge værdier:

```text
mapbox://styles/<account>/<style>
```

Vælg derefter Mapbox som udbyder og **Brugerdefineret** som type.

## Brugerdefineret flisserver

![Afsnittet Brugerdefineret flisserver med et URL-felt, et felt til kreditering og en knap Brug egne fliser](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-custom.webp)

Skriv adressen på din egen flisserver, og klik på **Brug egne fliser**.

- `{z}`, `{x}` og `{y}` er zoomniveau, kolonne og række.
- `{-y}` er til servere, der tæller rækker fra bunden (TMS).
- `{s}` er til servere med underdomænerne a, b og c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Flisecache

![Afsnittet Flisecache: Maks. diskcache 1024 MB og Maks. hukommelsescache 128 MB](https://docs.uavmatrix.com/da/img/mavcraft/settings/map-cache.webp)

Hvor meget plads kortfliser må bruge, mens du browser. Offline-områder, du har hentet, tæller ikke med, og fjernes aldrig af denne grænse.

Source: https://docs.uavmatrix.com/da/mavcraft/settings/map/

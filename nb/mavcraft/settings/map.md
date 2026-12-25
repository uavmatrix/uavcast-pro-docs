# Kart

> Velg en kartleverandør i MavCraft GCS, slå på 3D-terreng og syntetisk syn, last ned kart for flyging uten nett, og legg inn nøkler for Mapbox, Esri, MapTiler eller Google.

**Kart**-fanen på høyre kant setter hvilket kart du ser. For det som tegnes oppå, se [Kartoverlegg](https://docs.uavmatrix.com/nb/mavcraft/settings/map-overlays/). Alle innstillinger gjelder alle kart: Fly, Planlegg, 3D og kart i egne vinduer.

## Kartleverandør

![Kart-seksjonen: leverandør OpenStreetMap, type Gate, mørkt kart av, høydedata Terrengfliser og terreng for fartøy på](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-base.webp)

- **Leverandør:** OpenStreetMap virker med en gang. Noen andre trenger en nøkkel. Se [API-nøkler](https://docs.uavmatrix.com/nb/mavcraft/settings/map/#api-keys).
- **Type:** gate, satellitt, hybrid eller terreng, avhengig av leverandøren.
- **Mørkt kart:** er lettere for øynene om natten.
- **Høydedata:** hvor bakkehøydene kommer fra. De brukes til høyden under markøren, terrengprofilen i Planlegg og 3D-visningen.
- **Terreng for fartøy:** sender bakkehøyder til fartøyet når det ber om dem, slik at terrengfølging virker uten terrengfiler på SD-kortet.

| Leverandør | Dekker | Trenger nøkkel | Last ned for frakoblet bruk |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Hele verden | Nei | Nei |
| Kartverket | Norge | Nei | Ja |
| USGS National Map | USA | Nei | Ja |
| Esri, Mapbox, MapTiler | Hele verden | Ja | Nei, men fliser du har sett, ligger i mellomlageret |
| VWorld | Sør-Korea | Ja | Nei |
| Egen flisserver | Ditt valg | Avhenger av serveren | Hvis serveren tillater det |

## 3D-visning

![3D-visning-seksjonen: terreng fra AWS Terrain Tiles, overdrivelse, bygninger Ingen, OSM-bygninger eller Google Photorealistic 3D, og felt for et Cesium ion-token og en Google Maps Platform-nøkkel](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-3d.webp)

Bytt mellom 2D og 3D med knappen i topplinjen. 3D-visningen er gratis. Kartet ditt legges over bakken.

- **Terreng:** AWS Terrain Tiles trenger ingen nøkkel, og virker frakoblet for områder du har lastet ned.
- **Overdrivelse:** tegner åser høyere, så bakken er lettere å lese. Tallene forblir riktige.
- **Bygninger og 3D-flate:** enkle bygninger trenger et gratis Cesium ion-token. Google Photorealistic 3D trenger din egen Google Maps Platform-nøkkel, og Google fakturerer deg for bruken.
- **Mitt månedlige budsjett for Google-økter:** MavCraft advarer deg når du har brukt 80 % av det.

Nøklene lagres i denne datamaskinens nøkkelring.

For å få et Cesium ion-token, lag en konto på [ion.cesium.com](https://ion.cesium.com/), åpne **Access Tokens** og kopier standardtokenet.

## Syntetisk syn

![Seksjonen Syntetisk syn: Terreng bak HUD på, Vis terrengvisning, synsfelt Samsvar med HUD, kameravipp Fast, oppdragsrute og andre fartøy på](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-synth.webp)

Viser terrenget foran, sett fra fartøyet.

- **Terreng bak HUD:** brukes når det ikke er video under HUD-en.
- **Vis terrengvisning:** åpner terrenget som om det var et kamera.
- **Synsfelt** og **Kameravipp:** sett dem likt det ekte kameraet, slik at de to bildene stemmer.
- **Oppdragsrute** og **Andre fartøy og trafikk:** tegner dem i terrengbildet.

Syntetisk syn er en hjelp, ikke en sensor. Det viser ikke trær, kraner eller kraftledninger.

## Frakoblede kart

![Seksjonen Frakoblede kart: buffer for kartvisning, Skraver ikke-lagrede områder Frakoblet, og knappene Legg til område, Importer og Eksporter](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-offline.webp)

Last ned et område hjemme, og flyg deretter uten internett.

1. Velg en leverandør som tillater nedlasting, for eksempel Kartverket, USGS eller din egen flisserver.
2. Klikk på **Legg til område** og tegn området på kartet.
3. Sett **Zoomnivåer**. Et høyere tall gir mer detalj og en større nedlasting. Klikk på **Last ned**.

**Skraver ikke-lagrede områder** tegner et mønster over delene av kartet som blir tomme uten internett. **Importer** åpner en MBTiles-fil eller en flispakke fra en annen datamaskin. **Eksporter** lagrer en.

## API-nøkler

![Seksjonen API-nøkler med tomme felt for Mapbox, Esri, MapTiler og VWorld](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-tokens.webp)

Lim inn nøkkelen for leverandøren du vil bruke, og velg den under **Leverandør**. Nøklene blir på denne datamaskinen.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Bruk det offentlige tokenet som starter med `pk.`
- **Esri:** en API-nøkkel fra [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox-stil

![Seksjonen Mapbox-stil med feltene Konto og Stil](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-mapbox.webp)

Bruk et kart du har laget i Mapbox Studio. I Studio åpner du stilens **Share**-meny og ser på stil-URL-en. Den har begge verdiene:

```text
mapbox://styles/<account>/<style>
```

Velg deretter Mapbox som leverandør og **Egendefinert** som type.

## Egen flisserver

![Seksjonen Egen flisserver med et URL-felt, et kildeangivelsesfelt og knappen Bruk egne fliser](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-custom.webp)

Skriv inn adressen til din egen flisserver og klikk på **Bruk egne fliser**.

- `{z}`, `{x}` og `{y}` er zoomnivå, kolonne og rad.
- `{-y}` er for servere som teller rader fra bunnen (TMS).
- `{s}` er for servere med undernavnene a, b og c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Flishurtigbuffer

![Seksjonen Flishurtigbuffer: Maks diskbuffer 1024 MB og Maks minnebuffer 128 MB](https://docs.uavmatrix.com/nb/img/mavcraft/settings/map-cache.webp)

Hvor mye plass kartfliser kan bruke mens du blar. Frakoblede områder du har lastet ned, teller ikke med, og blir aldri fjernet av denne grensen.

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/map/

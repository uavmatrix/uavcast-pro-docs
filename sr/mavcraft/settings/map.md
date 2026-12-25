# Mapa

> Izaberite dobavljača mape u MavCraft GCS-u, uključite 3D teren i sintetičku viziju, preuzmite mape za let bez interneta i dodajte ključeve za Mapbox, Esri, MapTiler ili Google.

Kartica **Mapa** na desnoj ivici određuje koju mapu vidite. Za ono što se crta preko nje, pogledajte [Slojevi mape](https://docs.uavmatrix.com/sr/mavcraft/settings/map-overlays/). Sva podešavanja važe za svaku mapu: Let, Plan, 3D i mape u sopstvenom prozoru.

## Dobavljač mape

![Odeljak Mapa: dobavljač OpenStreetMap, tip Ulica, tamna mapa isključena, nadmorska visina Terrain Tiles i teren za vozilo uključen](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-base.webp)

- **Dobavljač:** OpenStreetMap radi odmah. Neki drugi traže ključ. Pogledajte [API ključevi](https://docs.uavmatrix.com/sr/mavcraft/settings/map/#api-keys).
- **Tip:** ulica, satelit, hibrid ili teren, u zavisnosti od dobavljača.
- **Tamna mapa:** lakša za oči noću.
- **Nadmorska visina:** odakle dolaze visine terena. Koriste se za visinu ispod kursora, profil terena u Planu i 3D prikaz.
- **Teren za vozilo:** šalje visine terena vozilu kad ih zatraži, pa praćenje terena radi bez datoteka terena na njegovoj SD kartici.

| Dobavljač | Pokriva | Treba ključ | Preuzimanje za rad bez interneta |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Ceo svet | Ne | Ne |
| Kartverket | Norveška | Ne | Da |
| USGS National Map | Sjedinjene Američke Države | Ne | Da |
| Esri, Mapbox, MapTiler | Ceo svet | Da | Ne, ali pločice koje ste videli ostaju sačuvane |
| VWorld | Južna Koreja | Da | Ne |
| Prilagođeni server pločica | Po izboru | Zavisi od servera | Ako to server dozvoljava |

## 3D prikaz

![Odeljak 3D prikaz: teren iz AWS Terrain Tiles, preterivanje, zgrade: Nema, OSM zgrade ili Google Photorealistic 3D, i polja za Cesium ion token i ključ Google Maps Platform](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-3d.webp)

Prebacujete se između 2D i 3D dugmetom u gornjoj traci. 3D prikaz je besplatan. Vaša mapa se postavlja preko terena.

- **Teren:** AWS Terrain Tiles ne traži ključ i radi van mreže za oblasti koje ste preuzeli.
- **Preterivanje:** crta brda višim, pa je teren lakši za čitanje. Brojevi ostaju tačni.
- **Zgrade i 3D površina:** jednostavne zgrade traže besplatan Cesium ion token. Google Photorealistic 3D traži vaš sopstveni ključ za Google Maps Platform, a Google naplaćuje korišćenje.
- **Moj mesečni budžet za Google sesije:** MavCraft vas upozorava kad potrošite 80 % budžeta.

Ključevi se čuvaju u skladištu ključeva ovog računara.

Da biste dobili Cesium ion token, napravite nalog na [ion.cesium.com](https://ion.cesium.com/), otvorite **Access Tokens** i kopirajte podrazumevani token.

## Sintetička vizija

![Odeljak Sintetička vizija: Teren iza HUD-a uključen, Prikaži prikaz terena, vidno polje Usklađeno sa HUD-om, nagib kamere Fiksno, putanja misije i ostala vozila uključeni](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-synth.webp)

Prikazuje teren ispred, onako kako ga vidi vozilo.

- **Teren iza HUD-a:** koristi se kad nema videa ispod HUD-a.
- **Prikaži prikaz terena:** otvara teren kao da je kamera.
- **Vidno polje** i **Nagib kamere:** podesite ih kao vašu pravu kameru, da se dve slike poklapaju.
- **Putanja misije** i **Ostala vozila i saobraćaj:** crtaju se na slici terena.

Sintetička vizija je pomoć, a ne senzor. Ne prikazuje drveće, dizalice ni dalekovode.

## Mape van mreže

![Odeljak Mape van mreže: keš pregledanja, Zasenči nekeširana područja Van mreže, i dugmad Dodaj područje, Uvezi i Izvezi](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-offline.webp)

Preuzmite oblast kod kuće, pa letite bez interneta.

1. Izaberite dobavljača koji dozvoljava preuzimanje, na primer Kartverket, USGS ili svoj server za pločice.
2. Kliknite **Dodaj područje** i nacrtajte oblast na mapi.
3. Podesite **Nivoi zumiranja**. Veći broj daje više detalja i veće preuzimanje. Kliknite **Preuzmi**.

**Zasenči nekeširana područja** crta uzorak preko delova mape koji će bez interneta biti prazni. **Uvezi** otvara MBTiles datoteku ili paket pločica sa drugog računara. **Izvezi** jednu sačuva.

## API ključevi

![Odeljak API ključevi sa praznim poljima za Mapbox, Esri, MapTiler i VWorld](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-tokens.webp)

Nalepite ključ za dobavljača koji želite da koristite, pa ga izaberite pod **Dobavljač**. Ključevi ostaju na ovom računaru.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Koristite javni token koji počinje sa `pk.`
- **Esri:** API ključ sa [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Stil za Mapbox

![Odeljak Mapbox stil sa poljima Nalog i Stil](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-mapbox.webp)

Koristite mapu koju ste napravili u Mapbox Studiju. U Studiju otvorite meni **Share** stila i pogledajte URL stila. Sadrži obe vrednosti:

```text
mapbox://styles/<account>/<style>
```

Zatim izaberite Mapbox za dobavljača i **Prilagođeno** za tip.

## Prilagođeni server pločica

![Odeljak Prilagođeni server pločica sa poljem za URL, poljem za navođenje izvora i dugmetom Koristi prilagođene pločice](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-custom.webp)

Upišite adresu svog servera za pločice i kliknite **Koristi prilagođene pločice**.

- `{z}`, `{x}` i `{y}` su nivo zumiranja, kolona i red.
- `{-y}` je za servere koji broje redove od dole (TMS).
- `{s}` je za servere sa poddomenima a, b i c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Keš pločica

![Odeljak Keš pločica: najveći disk keš 1024 MB i najveći keš u memoriji 128 MB](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-cache.webp)

Koliko prostora pločice mape smeju da koriste dok pregledate. Preuzete oblasti van mreže se ne računaju i ovo ograničenje ih nikad ne briše.

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/map/

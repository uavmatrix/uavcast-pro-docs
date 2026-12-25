# Karta

> Odaberite pružatelja karte u MavCraft GCS-u, uključite 3D teren i sintetski vid, preuzmite karte za let bez interneta te dodajte ključeve za Mapbox, Esri, MapTiler ili Google.

Kartica **Karta** na desnom rubu određuje koju kartu vidite. Za ono što se crta preko nje vidi [Slojevi karte](https://docs.uavmatrix.com/hr/mavcraft/settings/map-overlays/). Sve postavke vrijede za svaku kartu: Let, Plan, 3D i karte u vlastitim prozorima.

## Pružatelj karte

![Odjeljak Karta: pružatelj OpenStreetMap, vrsta Ulica, tamna karta isključena, nadmorska visina Terrain Tiles i teren za vozilo uključen](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-base.webp)

- **Pružatelj:** OpenStreetMap radi odmah. Neki drugi trebaju ključ. Vidi [API ključevi](https://docs.uavmatrix.com/hr/mavcraft/settings/map/#api-keys).
- **Vrsta:** ulica, satelit, hibrid ili teren, ovisno o pružatelju.
- **Tamna karta:** ugodnije za oči noću.
- **Nadmorska visina:** odakle dolaze visine tla. Koriste se za visinu ispod kursora, profil terena u Planu i 3D prikaz.
- **Teren za vozilo:** šalje visine tla vozilu kad ga ono zatraži, pa praćenje terena radi bez datoteka terena na njegovoj SD kartici.

| Pružatelj | Pokriva | Treba ključ | Preuzimanje za rad bez interneta |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Cijeli svijet | Ne | Ne |
| Kartverket | Norveška | Ne | Da |
| USGS National Map | Sjedinjene Američke Države | Ne | Da |
| Esri, Mapbox, MapTiler | Cijeli svijet | Da | Ne, ali pločice koje ste pregledali ostaju u predmemoriji |
| VWorld | Južna Koreja | Da | Ne |
| Prilagođeni poslužitelj pločica | Po vašem izboru | Ovisi o poslužitelju | Ako to vaš poslužitelj dopušta |

## 3D prikaz

![Odjeljak 3D prikaz: teren iz AWS Terrain Tiles, pretjerivanje, zgrade None, OSM zgrade ili Google Photorealistic 3D, te polja za Cesium ion token i ključ za Google Maps Platform](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-3d.webp)

Prebacujte se između 2D i 3D pomoću gumba u gornjoj traci. 3D prikaz je besplatan. Vaša karta se polaže preko tla.

- **Teren:** AWS Terrain Tiles ne treba ključ i radi bez interneta za područja koja ste preuzeli.
- **Pretjerivanje:** crta brda višima, pa se tlo lakše čita. Brojevi ostaju točni.
- **Zgrade i 3D površina:** jednostavne zgrade trebaju besplatan Cesium ion token. Google Photorealistic 3D treba vlastiti ključ za Google Maps Platform, a Google vam naplaćuje korištenje.
- **Moj mjesečni budžet Google sesija:** MavCraft vas upozorava kad potrošite 80 % budžeta.

Ključevi se čuvaju u privjesku za ključeve ovog računala.

Da dobijete Cesium ion token, napravite račun na [ion.cesium.com](https://ion.cesium.com/), otvorite **Access Tokens** i kopirajte zadani token.

## Sintetski vid

![Odjeljak Sintetski vid: Teren iza HUD-a uključeno, Prikaži prikaz terena, vidno polje Prema HUD-u, nagib kamere Fiksno, putanja misije i druga vozila uključeni](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-synth.webp)

Prikazuje teren ispred, onako kako ga vidi vozilo.

- **Teren iza HUD-a:** koristi se kad nema videa ispod HUD-a.
- **Prikaži prikaz terena:** otvara teren kao da je kamera.
- **Vidno polje** i **Nagib kamere:** postavite ih kao na vašoj stvarnoj kameri, da se te dvije slike podudaraju.
- **Putanja misije** i **Ostala vozila i promet:** crtaju ih na slici terena.

Sintetski vid je pomoć, a ne senzor. Ne prikazuje drveće, dizalice ni dalekovode.

## Karte za rad bez interneta

![Odjeljak Karte za rad bez interneta: predmemorija pregledavanja, Zasjeni nepohranjena područja: Izvan mreže te gumbi Dodaj područje, Uvezi i Izvezi](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-offline.webp)

Preuzmite područje kod kuće, pa letite bez interneta.

1. Odaberite pružatelja koji dopušta preuzimanje, kao što su Kartverket, USGS ili vaš vlastiti poslužitelj pločica.
2. Kliknite **Dodaj područje** i nacrtajte područje na karti.
3. Postavite **Razine zumiranja**. Veći broj daje više detalja i veće preuzimanje. Kliknite **Preuzmi**.

**Zasjeni nepohranjena područja** crta uzorak preko dijelova karte koji će bez interneta biti prazni. **Uvezi** otvara MBTiles datoteku ili paket pločica s drugog računala. **Izvezi** ga sprema.

## API ključevi

![Odjeljak API ključevi s praznim poljima za Mapbox, Esri, MapTiler i VWorld](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-tokens.webp)

Zalijepite ključ za pružatelja kojeg želite koristiti, zatim ga odaberite pod **Pružatelj**. Ključevi ostaju na ovom računalu.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Koristite javni token koji počinje s `pk.`
- **Esri:** API ključ s [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox stil

![Odjeljak Mapbox stil s poljima Račun i Stil](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-mapbox.webp)

Koristite kartu koju ste napravili u Mapbox Studiju. U Studiju otvorite izbornik **Share** stila i pogledajte URL stila. Sadrži obje vrijednosti:

```text
mapbox://styles/<account>/<style>
```

Zatim odaberite Mapbox kao pružatelja i **Prilagođeno** kao vrstu.

## Prilagođeni poslužitelj pločica

![Odjeljak Prilagođeni poslužitelj pločica s poljem URL, poljem za atribuciju i gumbom Koristi prilagođene pločice](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-custom.webp)

Upišite adresu svog poslužitelja pločica i kliknite **Koristi prilagođene pločice**.

- `{z}`, `{x}` i `{y}` su razina zumiranja, stupac i redak.
- `{-y}` je za poslužitelje koji broje retke odozdo (TMS).
- `{s}` je za poslužitelje s poddomenama a, b i c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Predmemorija pločica

![Odjeljak Predmemorija pločica: Najveća disk predmemorija 1024 MB i Najveća memorijska predmemorija 128 MB](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-cache.webp)

Koliko prostora smiju zauzimati pločice karte dok pregledavate. Preuzeta područja za rad bez interneta se ne računaju i nikad ih ovo ograničenje ne uklanja.

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/map/

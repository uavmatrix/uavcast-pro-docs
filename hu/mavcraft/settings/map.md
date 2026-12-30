# Térkép

> Térképszolgáltató választása a MavCraft GCS-ben, 3D-domborzat és szintetikus látás bekapcsolása, térképek letöltése offline repüléshez, valamint Mapbox, Esri, MapTiler vagy Google kulcsok hozzáadása.

A **Térkép** fül a jobb szélen azt állítja be, melyik térképet látja. Ami rá van rajzolva, azért lásd: [Térképrétegek](https://docs.uavmatrix.com/hu/mavcraft/settings/map-overlays/). Minden beállítás minden térképre vonatkozik: a Repülés, a Tervezés, a 3D és a saját ablakukban lévő térképekre.

## Térképszolgáltató

![A Térkép szakasz: szolgáltató OpenStreetMap, típus Utca, sötét térkép kikapcsolva, magasság Terrain Tiles, és terep a járműhöz bekapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-base.webp)

- **Szolgáltató**: az OpenStreetMap azonnal működik. Néhány másikhoz kulcs kell. Lásd: [API-kulcsok](https://docs.uavmatrix.com/hu/mavcraft/settings/map/#api-keys).
- **Típus**: utca, műhold, hibrid vagy domborzat, a szolgáltatótól függően.
- **Sötét térkép**: éjszaka kíméli a szemet.
- **Magasság**: honnan származnak a talajmagasságok. Ezeket használja a kurzor alatti magassághoz, a Tervezés domborzatprofiljához és a 3D-nézethez.
- **Terep a járműnek**: a talajmagasságokat elküldi a járműnek, amikor kéri, így a terepkövetés domborzatfájlok nélkül is működik a jármű SD-kártyáján.

| Szolgáltató | Lefedettség | Kulcs szükséges | Letöltés offline használatra |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Világ | Nem | Nem |
| Kartverket | Norvégia | Nem | Igen |
| USGS National Map | Egyesült Államok | Nem | Igen |
| Esri, Mapbox, MapTiler | Világ | Igen | Nem, de a megtekintett csempék gyorsítótárban maradnak |
| VWorld | Dél-Korea | Igen | Nem |
| Egyéni csempekiszolgáló | Ön választja | A kiszolgálótól függ | Ha a kiszolgáló engedi |

## 3D-nézet

![A 3D-nézet szakasz: domborzat az AWS Terrain Tiles-ból, túlzás, épületek: nincs, OSM-épületek vagy Google Photorealistic 3D, és mezők egy Cesium ion tokenhez és egy Google Maps Platform kulcshoz](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-3d.webp)

A 2D és a 3D közötti váltás a felső sávban lévő gombbal történik. A 3D-nézet ingyenes. A térképe a talajra kerül.

- **Terep**: az AWS Terrain Tiles nem igényel kulcsot, és offline is működik a letöltött területeken.
- **Túlzás**: magasabbra rajzolja a dombokat, így könnyebb olvasni a terepet. A számok valósak maradnak.
- **Épületek és 3D felület**: az egyszerű épületekhez ingyenes Cesium ion token kell. A Google Photorealistic 3D-hez saját Google Maps Platform-kulcs kell, és a Google az igénybevétele után számláz.
- **Havi Google-munkamenet-keretem**: a MavCraft figyelmeztet, ha a keret 80 százalékát már felhasználta.

A kulcsok ennek a számítógépnek a kulcstartójában maradnak.

Cesium ion tokenhez hozzon létre fiókot az [ion.cesium.com](https://ion.cesium.com/) oldalon, nyissa meg az **Access Tokens** részt, és másolja ki az alapértelmezett tokent.

## Szintetikus látás

![A Szintetikus látás szakasz: Terep a HUD mögött bekapcsolva, Terepnézet megjelenítése, látószög Illesztés a HUD-hoz, kamera dőlése Rögzített, missziós útvonal és más járművek bekapcsolva](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-synth.webp)

A jármű nézőpontjából látható előttünk lévő terepet mutatja.

- **Terep a HUD mögött**: akkor használja, ha nincs videó a HUD alatt.
- **Terepnézet megjelenítése**: úgy nyitja meg a terepet, mintha kamera lenne.
- **Látószög** és **Kamera dőlése**: állítsa be őket a valódi kameráéhoz hasonlóan, hogy a két kép egyezzen.
- **Missziós útvonal** és **Más járművek és forgalom**: ezeket a terepképen rajzolja meg.

A szintetikus látás segítség, nem érzékelő. Nem mutatja a fákat, a darukat vagy a villanyvezetékeket.

## Offline térképek

![Az Offline térképek szakasz: böngészési gyorsítótár, Nem gyorsítótárazott területek árnyékolása Offline, és a gombok Terület hozzáadása, Importálás és Exportálás](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-offline.webp)

Töltsön le egy területet a bázison, majd repüljön internet nélkül.

1. Válasszon olyan szolgáltatót, amely engedi a letöltést, például a Kartverketet, az USGS-t vagy a saját csempekiszolgálóját.
2. Kattintson a **Terület hozzáadása** gombra, és rajzolja meg a területet a térképen.
3. Állítsa be a **Nagyítási szintek** értékeit. A nagyobb szám több részletet és nagyobb letöltést ad. Kattintson a **Letöltés** gombra.

A **Nem gyorsítótárazott területek árnyékolása** mintázatot rajzol azokra a térképrészekre, amelyek internet nélkül üresek maradnak. Az **Importálás** egy MBTiles-fájlt vagy egy másik számítógépről származó csempecsomagot nyit meg. Az **Exportálás** egyet ment.

## API-kulcsok

![Az API-kulcsok szakasz üres mezőkkel a Mapbox, Esri, MapTiler és VWorld számára](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-tokens.webp)

Illessze be a kívánt szolgáltató kulcsát, majd válassza ki a **Szolgáltató** alatt. A kulcsok ezen a számítógépen maradnak.

- **Mapbox**: [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. A `pk.` kezdetű nyilvános tokent használja.
- **Esri**: API-kulcs az [ArcGIS Location Platformtól](https://location.arcgis.com/).
- **MapTiler**: [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld**: [vworld.kr](https://www.vworld.kr/).

## Mapbox-stílus

![A Mapbox-stílus szakasz a mezőkkel: Fiók és Stílus](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-mapbox.webp)

Használhat olyan térképet, amelyet a Mapbox Studióban készített. A Studióban nyissa meg a stílus **Share** menüjét, és nézze meg a stílus URL-jét. Ebben mindkét érték benne van:

```text
mapbox://styles/<account>/<style>
```

Ezután válassza a Mapboxot szolgáltatónak, és az **Egyéni** típust.

## Egyéni csempekiszolgáló

![Az Egyéni csempekiszolgáló szakasz egy URL-mezővel, egy forrásmegjelölés mezővel és egy Egyéni csempék használata gombbal](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-custom.webp)

Írja be a saját csempekiszolgálójának címét, és kattintson az **Egyéni csempék használata** gombra.

- A `{z}`, `{x}` és `{y}` a nagyítási szint, az oszlop és a sor.
- A `{-y}` azokhoz a kiszolgálókhoz való, amelyek a sorokat alulról számolják (TMS).
- A `{s}` az a, b és c aldoménnel rendelkező kiszolgálókhoz való.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Csempegyorsítótár

![A Csempegyorsítótár szakasz: Legnagyobb lemez-gyorsítótár 1024 MB és Legnagyobb memória-gyorsítótár 128 MB](https://docs.uavmatrix.com/hu/img/mavcraft/settings/map-cache.webp)

Mennyi helyet foglalhatnak a térképcsempék a böngészés közben. A letöltött offline területek nem számítanak bele, és ez a korlát sosem törli őket.

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/map/

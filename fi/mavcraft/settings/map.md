# Kartta

> Valitse karttapalvelu MavCraft GCS:ssä, ota käyttöön 3D-maasto ja synteettinen näkö, lataa kartat lentämistä varten ilman verkkoa sekä lisää Mapbox-, Esri-, MapTiler- tai Google-avaimet.

**Kartta**-välilehti oikeassa reunassa asettaa, minkä kartan näet. Sen päälle piirrettävistä asioista katso [Karttapeitot](https://docs.uavmatrix.com/fi/mavcraft/settings/map-overlays/). Kaikki asetukset koskevat jokaista karttaa: Lennä, Suunnittele, 3D ja omissa ikkunoissaan olevat kartat.

## Karttapalvelu

![Kartta-osio: palveluntarjoaja OpenStreetMap, tyyppi Katu, tumma kartta pois, korkeus Terrain Tiles ja maasto ilma-alukselle päällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-base.webp)

- **Palveluntarjoaja:** OpenStreetMap toimii heti. Jotkin muut tarvitsevat avaimen. Katso [API-avaimet](https://docs.uavmatrix.com/fi/mavcraft/settings/map/#api-keys).
- **Tyyppi:** katu, satelliitti, hybridi tai maasto palveluntarjoajasta riippuen.
- **Tumma kartta:** helpottaa silmiä yöllä.
- **Korkeus:** mistä maanpinnan korkeudet tulevat. Niitä käytetään osoittimen alla olevan korkeuden, Suunnittelun maastoprofiilin ja 3D-näkymän laskemiseen.
- **Maasto ilma-alukselle:** lähettää maanpinnan korkeudet kulkuneuvolle, kun se pyytää niitä. Maastoseuranta toimii näin ilman maastotiedostoja sen SD-kortilla.

| Palveluntarjoaja | Kattaa | Vaatii avaimen | Lataus offline-käyttöön |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Maailma | Ei | Ei |
| Kartverket | Norja | Ei | Kyllä |
| USGS National Map | Yhdysvallat | Ei | Kyllä |
| Esri, Mapbox, MapTiler | Maailma | Kyllä | Ei, mutta katsotut laatat jäävät välimuistiin |
| VWorld | Etelä-Korea | Kyllä | Ei |
| Oma laattapalvelin | Valitsemasi alue | Palvelimesta riippuen | Jos palvelin sallii sen |

## 3D-näkymä

![3D-näkymä-osio: maasto AWS Terrain Tiles -palvelusta, liioittelu, rakennukset Ei mitään, OSM-rakennukset tai Google Photorealistic 3D, sekä kentät Cesium ion -tunnukselle ja Google Maps Platform -avaimelle](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-3d.webp)

Vaihda 2D:n ja 3D:n välillä yläpalkin painikkeella. 3D-näkymä on ilmainen. Karttasi asetetaan maanpinnan päälle.

- **Maasto:** AWS Terrain Tiles ei tarvitse avainta, ja se toimii ilman verkkoa niillä alueilla, jotka olet ladannut.
- **Liioittelu:** piirtää mäet korkeammiksi, jotta maanpinta on helpompi lukea. Luvut pysyvät oikeina.
- **Rakennukset ja 3D-pinta:** yksinkertaiset rakennukset tarvitsevat ilmaisen Cesium ion -tunnuksen. Google Photorealistic 3D tarvitsee oman Google Maps Platform -avaimesi, ja Google laskuttaa käytöstä.
- **Kuukausittainen Google-istuntobudjettini:** MavCraft varoittaa, kun olet käyttänyt siitä 80 %.

Avaimet säilytetään tämän tietokoneen avainnipussa.

Cesium ion -tunnuksen saat luomalla tilin osoitteessa [ion.cesium.com](https://ion.cesium.com/), avaamalla **Access Tokens** -sivun ja kopioimalla oletustunnuksen.

## Synteettinen näkö

![Synteettinen näkö -osio: Maasto HUD:n takana päällä, Näytä maastonäkymä, Näkökenttä Vastaa HUD:ta, Kameran kallistus Kiinteä, Lentoreitti ja Muut ajoneuvot ja liikenne päällä](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-synth.webp)

Näyttää edessä olevan maaston niin kuin kulkuneuvosta näkyisi.

- **Maasto HUD:n takana:** käytetään, kun HUD:n alla ei ole videota.
- **Näytä maastonäkymä:** avaa maaston kuin se olisi kamera.
- **Näkökenttä** ja **Kameran kallistus:** aseta ne kuten oikea kamerasi, jotta kaksi kuvaa täsmäävät.
- **Lentoreitti** ja **Muut ajoneuvot ja liikenne:** piirtävät ne maastokuvaan.

Synteettinen näkö on apu, ei anturi. Se ei näytä puita, nostureita tai sähkölinjoja.

## Offline-kartat

![Offline-kartat -osio: selailuvälimuisti, Varjosta tallentamattomat alueet offline-tilassa sekä painikkeet Lisää alue, Tuo ja Vie](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-offline.webp)

Lataa alue kotona ja lennä sitten ilman internetiä.

1. Valitse palveluntarjoaja, joka sallii lataukset, kuten Kartverket, USGS tai oma laattapalvelimesi.
2. Napsauta **Lisää alue** ja piirrä alue kartalle.
3. Aseta **Zoomitasot**. Suurempi luku antaa enemmän yksityiskohtia ja suuremman latauksen. Napsauta **Lataa**.

**Varjosta tallentamattomat alueet** piirtää kuvion niihin kartan osiin, jotka jäävät tyhjiksi ilman internetiä. **Tuo** avaa MBTiles-tiedoston tai laattapaketin toiselta tietokoneelta. **Vie** tallentaa sellaisen.

## API-avaimet

![API-avaimet-osio, jossa on tyhjät kentät Mapbox-, Esri-, MapTiler- ja VWorld-avaimille](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-tokens.webp)

Liitä sen palveluntarjoajan avain, jota haluat käyttää, ja valitse se kohdasta **Palveluntarjoaja**. Avaimet pysyvät tällä tietokoneella.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Käytä julkista tunnusta, jonka alkuosa on `pk.`
- **Esri:** API-avain palvelusta [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** avaa [cloud.maptiler.com](https://cloud.maptiler.com/) ja valitse **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox-tyyli

![Mapbox-tyyli -osio, kentät Tili ja Tyyli](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-mapbox.webp)

Käytä Mapbox Studiossa tekemääsi karttaa. Avaa Studiossa tyylin **Share**-valikko ja katso tyylin URL-osoite. Siinä ovat molemmat arvot:

```text
mapbox://styles/<account>/<style>
```

Valitse sitten palveluntarjoajaksi Mapbox ja tyypiksi **Mukautettu**.

## Oma laattapalvelin

![Oma laattapalvelin -osio, jossa on URL-kenttä, lähdemerkintäkenttä ja painike Käytä mukautettuja ruutuja](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-custom.webp)

Kirjoita oman laattapalvelimesi osoite ja napsauta **Käytä mukautettuja ruutuja**.

- `{z}`, `{x}` ja `{y}` ovat zoomitaso, sarake ja rivi.
- `{-y}` on palvelimille, jotka laskevat rivit alhaalta (TMS).
- `{s}` on palvelimille, joilla on alidomainit a, b ja c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Laattavälimuisti

![Laattavälimuisti-osio: Levyvälimuistin enimmäiskoko 1024 MB ja muistivälimuistin enimmäiskoko 128 MB](https://docs.uavmatrix.com/fi/img/mavcraft/settings/map-cache.webp)

Kuinka paljon tilaa karttalaatat saavat käyttää selaamisen aikana. Ladatut offline-alueet eivät lasketa mukaan, eikä tämä raja poista niitä koskaan.

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/map/

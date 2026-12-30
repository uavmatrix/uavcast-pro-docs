# Hartă

> Alegeți un furnizor de hărți în MavCraft GCS, activați terenul 3D și vederea sintetică, descărcați hărți pentru zbor offline și adăugați chei Mapbox, Esri, MapTiler sau Google.

Fila **Hartă** din marginea din dreapta alege harta pe care o vedeți. Pentru ce se desenează peste ea, vezi [Suprapuneri pe hartă](https://docs.uavmatrix.com/ro/mavcraft/settings/map-overlays/). Toate setările se aplică la fiecare hartă: Zbor, Plan, 3D și hărțile din propriile ferestre.

## Furnizorul hărții

![Secțiunea Hartă: furnizor OpenStreetMap, tip Stradă, hartă întunecată oprită, elevație Terrain Tiles și teren pentru vehicul pornit](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-base.webp)

- **Furnizor:** OpenStreetMap funcționează imediat. Unii alții au nevoie de o cheie. Vezi [Cheile API](https://docs.uavmatrix.com/ro/mavcraft/settings/map/#api-keys).
- **Tip:** stradă, satelit, hibrid sau teren, în funcție de furnizor.
- **Hartă întunecată:** mai ușor pentru ochi noaptea.
- **Elevație:** de unde vin înălțimile terenului. Ele sunt folosite pentru înălțimea de sub cursor, profilul terenului din Plan și vederea 3D.
- **Teren pentru vehicul:** trimite înălțimile terenului vehiculului când le cere, ca urmărirea terenului să meargă fără fișiere de teren pe cardul SD al vehiculului.

| Furnizor | Acoperire | Are nevoie de cheie | Descărcare pentru utilizare offline |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Lume | Nu | Nu |
| Kartverket | Norvegia | Nu | Da |
| USGS National Map | Statele Unite | Nu | Da |
| Esri, Mapbox, MapTiler | Lume | Da | Nu, dar dalele pe care le-ați văzut rămân în cache |
| VWorld | Coreea de Sud | Da | Nu |
| Server de dale personalizat | La alegerea dumneavoastră | Depinde de server | Dacă serverul permite |

## Vederea 3D

![Secțiunea Vedere 3D: teren din AWS Terrain Tiles, exagerare, clădiri Niciuna, clădiri OSM sau Google Photorealistic 3D, și câmpuri pentru un token Cesium ion și o cheie Google Maps Platform](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-3d.webp)

Treceți între 2D și 3D cu butonul din bara de sus. Vederea 3D este gratuită. Harta dumneavoastră este așezată peste teren.

- **Teren:** AWS Terrain Tiles nu are nevoie de cheie și funcționează offline pentru zonele descărcate.
- **Exagerare:** face dealurile mai înalte, ca terenul să fie mai ușor de citit. Cifrele rămân corecte.
- **Clădiri și suprafață 3D:** clădirile simple au nevoie de un token Cesium ion gratuit. Google Photorealistic 3D are nevoie de propria cheie Google Maps Platform, iar Google vă facturează utilizarea.
- **Bugetul meu lunar de sesiuni Google:** MavCraft vă avertizează când ați folosit 80 % din el.

Cheile sunt păstrate în trusa de chei a acestui calculator.

Ca să obțineți un token Cesium ion, creați un cont pe [ion.cesium.com](https://ion.cesium.com/), deschideți **Access Tokens** și copiați tokenul implicit.

## Vedere sintetică

![Secțiunea Vedere sintetică: Terenul în spatele HUD-ului pornit, Arată vederea terenului, câmp vizual Potrivit cu HUD, înclinarea camerei Fixă, traseul misiunii și ceilalți vehicule pornite](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-synth.webp)

Arată terenul din față, așa cum îl vede vehiculul.

- **Terenul în spatele HUD-ului:** folosit când nu există video sub HUD.
- **Arată vederea terenului:** deschide terenul ca și cum ar fi o cameră.
- **Câmp vizual** și **Înclinarea camerei:** setați-le ca la camera dumneavoastră reală, ca cele două imagini să se potrivească.
- **Traseul misiunii** și **Alte vehicule și trafic:** le desenează în imaginea terenului.

Vederea sintetică este un ajutor, nu un senzor. Nu arată copaci, macarale sau linii electrice.

## Hărți offline

![Secțiunea Hărți offline: cache de navigare, Umbrește zonele fără cache Offline, și butoanele Adaugă zonă, Importă și Exportă](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-offline.webp)

Descărcați o zonă acasă, apoi zburați fără internet.

1. Alegeți un furnizor care permite descărcări, cum sunt Kartverket, USGS sau propriul server de dale.
2. Faceți clic pe **Adaugă zonă** și desenați zona pe hartă.
3. Setați **Niveluri de zoom**. Un număr mai mare înseamnă mai multe detalii și o descărcare mai mare. Faceți clic pe **Descarcă**.

**Umbrește zonele fără cache** desenează un model peste zonele care vor fi goale fără internet. **Importă** deschide un fișier MBTiles sau un pachet de dale de pe alt calculator. **Exportă** salvează unul.

## Cheile API

![Secțiunea Chei API cu câmpuri goale pentru Mapbox, Esri, MapTiler și VWorld](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-tokens.webp)

Lipiți cheia furnizorului pe care vreți să-l folosiți, apoi alegeți-l la **Furnizor**. Cheile rămân pe acest calculator.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Folosiți tokenul public care începe cu `pk.`
- **Esri:** o cheie API de la [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Stilul Mapbox

![Secțiunea Stilul Mapbox cu câmpurile Cont și Stil](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-mapbox.webp)

Folosiți o hartă făcută în Mapbox Studio. În Studio, deschideți meniul **Share** al stilului și uitați-vă la adresa URL a stilului. Ea conține ambele valori:

```text
mapbox://styles/<account>/<style>
```

Apoi alegeți Mapbox ca furnizor și **Personalizat** ca tip.

## Server propriu de dale

![Secțiunea Server propriu de dale cu un câmp pentru adresă, un câmp pentru atribuire și butonul Folosește dale personalizate](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-custom.webp)

Scrieți adresa serverului dumneavoastră de dale și faceți clic pe **Folosește dale personalizate**.

- `{z}`, `{x}` și `{y}` sunt nivelul de zoom, coloana și rândul.
- `{-y}` este pentru serverele care numără rândurile de jos în sus (TMS).
- `{s}` este pentru serverele cu subdomeniile a, b și c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Cache-ul de dale

![Secțiunea Cache de dale: cache maxim pe disc 1024 MB și cache maxim în memorie 128 MB](https://docs.uavmatrix.com/ro/img/mavcraft/settings/map-cache.webp)

Cât spațiu pot folosi dalele hărții cât navigați. Zonele offline pe care le-ați descărcat nu se numără și nu sunt șterse niciodată de această limită.

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/map/

# Mapa

> Vyberte poskytovateľa mapy v MavCraft GCS, zapnite 3D terén a syntetické videnie, stiahnite mapy na lietanie offline a pridajte kľúče Mapbox, Esri, MapTiler alebo Google.

Karta **Mapa** na pravom okraji určuje, akú mapu vidíte. Čo sa kreslí na ňu, nájdete v [Prekrytia mapy](https://docs.uavmatrix.com/sk/mavcraft/settings/map-overlays/). Všetky nastavenia platia pre každú mapu: Let, Plán, 3D aj mapy v ich vlastnom okne.

## Poskytovateľ mapy

![Sekcia Mapa: poskytovateľ OpenStreetMap, typ Ulica, tmavá mapa vypnutá, nadmorské výšky Terrain Tiles a terén pre vozidlo zapnutý](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-base.webp)

- **Poskytovateľ:** OpenStreetMap funguje hneď. Niektorí ďalší potrebujú kľúč. Pozri [API kľúče](https://docs.uavmatrix.com/sk/mavcraft/settings/map/#api-keys).
- **Typ:** ulica, satelit, hybrid alebo terén, podľa poskytovateľa.
- **Tmavá mapa:** príjemnejšia pre oči v noci.
- **Nadmorské výšky:** odkiaľ sa berú výšky terénu. Používajú sa pre výšku pod kurzorom, profil terénu v Plán a pohľad 3D.
- **Terén pre vozidlo:** posiela výšky terénu do vozidla, keď si ich vyžiada, takže lietanie podľa terénu funguje aj bez súborov terénu na jeho SD karte.

| Poskytovateľ | Pokrytie | Potrebuje kľúč | Stiahnutie na použitie offline |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Svet | Nie | Nie |
| Kartverket | Nórsko | Nie | Áno |
| USGS National Map | Spojené štáty | Nie | Áno |
| Esri, Mapbox, MapTiler | Svet | Áno | Nie, ale dlaždice, ktoré ste si prezreli, zostanú v pamäti |
| VWorld | Južná Kórea | Áno | Nie |
| Vlastný server dlaždíc | Podľa vášho výberu | Závisí od servera | Ak to váš server dovolí |

## Pohľad 3D

![Sekcia Pohľad 3D: terén z AWS Terrain Tiles, prehnanie, budovy Žiadne, budovy OSM alebo Google Photorealistic 3D, a polia pre token Cesium ion a kľúč Google Maps Platform](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-3d.webp)

Prepínajte medzi 2D a 3D tlačidlom na hornom paneli. Pohľad 3D je zadarmo. Vaša mapa sa položí na zem.

- **Terén:** AWS Terrain Tiles nepotrebuje kľúč a funguje offline pre oblasti, ktoré ste stiahli.
- **Prehnanie:** kopce zobrazí vyššie, aby sa zem lepšie čítala. Čísla zostávajú pravdivé.
- **Budovy a 3D povrch:** jednoduché budovy potrebujú bezplatný token Cesium ion. Google Photorealistic 3D potrebuje váš vlastný kľúč Google Maps Platform a Google za jeho použitie účtuje.
- **Môj mesačný limit relácií Google:** MavCraft vás upozorní, keď ste využili 80 % tohto limitu.

Kľúče sa ukladajú do kľúčenky tohto počítača.

Token Cesium ion získate tak, že si vytvoríte účet na [ion.cesium.com](https://ion.cesium.com/), otvoríte **Access Tokens** a skopírujete predvolený token.

## Syntetické videnie

![Sekcia Syntetické videnie: Terén za HUD zapnutý, Zobraziť pohľad na terén, zorné pole Podľa HUD, náklon kamery Pevný, cesta misie a ostatné vozidlá zapnuté](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-synth.webp)

Ukazuje terén pred vami tak, ako ho vidí vozidlo.

- **Terén za HUD:** použije sa, keď pod HUD nie je žiadne video.
- **Zobraziť pohľad na terén:** otvorí terén, ako keby to bola kamera.
- **Zorné pole** a **Náklon kamery:** nastavte ich ako vašu skutočnú kameru, aby sa obidva obrazy zhodovali.
- **Cesta misie** a **Iné vozidlá a doprava:** kreslia sa v obraze terénu.

Syntetické videnie je pomôcka, nie senzor. Nezobrazuje stromy, žeriavy ani elektrické vedenie.

## Offline mapy

![Sekcia Offline mapy: vyrovnávacia pamäť prehliadania, Vyšrafovať nenačítané oblasti Offline a tlačidlá Pridať oblasť, Importovať a Exportovať](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-offline.webp)

Stiahnite si oblasť doma a potom lietajte bez internetu.

1. Vyberte poskytovateľa, ktorý dovoľuje sťahovanie, napríklad Kartverket, USGS alebo váš vlastný server dlaždíc.
2. Kliknite na **Pridať oblasť** a nakreslite oblasť na mapu.
3. Nastavte **Úrovne priblíženia**. Vyššie číslo dá viac detailov a väčšie stiahnutie. Kliknite na **Stiahnuť**.

**Vyšrafovať nenačítané oblasti** nakreslí vzor cez časti mapy, ktoré bez internetu budú prázdne. **Importovať** otvorí súbor MBTiles alebo balík dlaždíc z iného počítača. **Exportovať** ho uloží.

## API kľúče

![Sekcia API kľúče s prázdnymi poľami pre Mapbox, Esri, MapTiler a VWorld](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-tokens.webp)

Vložte kľúč pre poskytovateľa, ktorého chcete použiť, a potom ho vyberte v **Poskytovateľ**. Kľúče zostávajú v tomto počítači.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Použite verejný token, ktorý začína na `pk.`
- **Esri:** API kľúč z [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** na [cloud.maptiler.com](https://cloud.maptiler.com/) otvorte **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Štýl Mapbox

![Sekcia Štýl Mapbox s poľami Účet a Štýl](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-mapbox.webp)

Použite mapu, ktorú ste vytvorili v Mapbox Studio. V Studio otvorte ponuku **Share** štýlu a pozrite si URL štýlu. Obsahuje obe hodnoty:

```text
mapbox://styles/<account>/<style>
```

Potom ako poskytovateľa vyberte Mapbox a ako typ **Vlastný**.

## Vlastný server dlaždíc

![Sekcia Vlastný server dlaždíc s poľom URL, poľom pre pripísanie a tlačidlom Použiť vlastné dlaždice](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-custom.webp)

Zadajte adresu svojho servera dlaždíc a kliknite na **Použiť vlastné dlaždice**.

- `{z}`, `{x}` a `{y}` sú úroveň priblíženia, stĺpec a riadok.
- `{-y}` je pre servery, ktoré počítajú riadky od spodku (TMS).
- `{s}` je pre servery s subdoménami a, b a c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Vyrovnávacia pamäť dlaždíc

![Sekcia Vyrovnávacia pamäť dlaždíc: Maximum diskovej pamäte 1024 MB a Maximum pamäte 128 MB](https://docs.uavmatrix.com/sk/img/mavcraft/settings/map-cache.webp)

Koľko miesta môžu mapové dlaždice zaberať, kým prehliadate. Stiahnuté offline oblasti sa nerátajú a tento limit ich nikdy neodstráni.

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/map/

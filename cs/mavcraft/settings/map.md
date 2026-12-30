# Mapa

> Vyberte poskytovatele mapy v MavCraft GCS, zapněte 3D terén a syntetické vidění, stáhněte mapy pro lety bez internetu a přidejte klíče Mapbox, Esri, MapTiler nebo Google.

Karta **Mapa** na pravém okraji nastavuje, kterou mapu vidíte. Co se kreslí nad ni, popisuje [Překryvy mapy](https://docs.uavmatrix.com/cs/mavcraft/settings/map-overlays/). Všechna nastavení platí pro každou mapu: Let, Plán, 3D a mapy v samostatném okně.

## Poskytovatel mapy

![Sekce Mapa: poskytovatel OpenStreetMap, typ Ulice, tmavá mapa vypnuta, nadmořská výška Terrain Tiles a terén pro vozidlo zapnutý](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-base.webp)

- **Poskytovatel:** OpenStreetMap funguje hned. Některé další potřebují klíč. Viz [Klíče API](https://docs.uavmatrix.com/cs/mavcraft/settings/map/#api-keys).
- **Typ:** ulice, satelit, hybrid nebo terén, podle poskytovatele.
- **Tmavá mapa:** příjemnější pro oči v noci.
- **Nadmořská výška:** odkud se berou výšky terénu. Používají se pro výšku pod kurzorem, profil terénu v Plánu a 3D zobrazení.
- **Terén pro vozidlo:** posílá výšky terénu vozidlu, když si o ně řekne, takže sledování terénu funguje i bez souborů terénu na jeho SD kartě.

| Poskytovatel | Pokrývá | Potřebuje klíč | Stažení pro offline použití |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Svět | Ne | Ne |
| Kartverket | Norsko | Ne | Ano |
| USGS National Map | Spojené státy | Ne | Ano |
| Esri, Mapbox, MapTiler | Svět | Ano | Ne, ale dlaždice, které jste si prohlédli, zůstanou v mezipaměti |
| VWorld | Jižní Korea | Ano | Ne |
| Vlastní server dlaždic | Podle vaší volby | Podle serveru | Pokud to váš server dovolí |

## 3D zobrazení

![Sekce 3D zobrazení: terén z AWS Terrain Tiles, zvýraznění, budovy Žádné, OSM budovy nebo Google Photorealistic 3D, a pole pro token Cesium ion a klíč Google Maps Platform](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-3d.webp)

Přepínejte mezi 2D a 3D tlačítkem v horní liště. 3D zobrazení je zdarma. Vaše mapa leží na povrchu terénu.

- **Terén:** AWS Terrain Tiles nepotřebuje klíč a funguje offline pro oblasti, které jste stáhli.
- **Zvýraznění:** kreslí kopce vyšší, takže se terén lépe čte. Čísla zůstávají pravdivá.
- **Budovy a 3D povrch:** jednoduché budovy potřebují bezplatný token Cesium ion. Google Photorealistic 3D potřebuje váš vlastní klíč Google Maps Platform a Google vám za jeho použití účtuje.
- **Můj měsíční rozpočet relací Google:** MavCraft vás upozorní, když jste ho využili z 80 %.

Klíče se uchovávají v klíčence tohoto počítače.

Token Cesium ion získáte tak, že si vytvoříte účet na [ion.cesium.com](https://ion.cesium.com/), otevřete **Access Tokens** a zkopírujete výchozí token.

## Syntetické vidění

![Sekce Syntetické vidění: Terén za HUD zapnutý, Zobrazit pohled na terén, zorný úhel Podle HUD, naklonění kamery Pevné, trasa mise a ostatní vozidla zapnuté](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-synth.webp)

Ukazuje terén před vozidlem, tak jak ho vidí ze strany vozidla.

- **Terén za HUD:** použije se, když pod HUD není žádné video.
- **Zobrazit pohled na terén:** otevře terén, jako by to byla kamera.
- **Zorný úhel** a **Naklonění kamery:** nastavte je stejně jako vaši skutečnou kameru, aby se oba obrazy shodovaly.
- **Trasa mise** a **Ostatní drony a provoz:** kreslí je do obrazu terénu.

Syntetické vidění je pomůcka, ne senzor. Nezobrazuje stromy, jeřáby ani elektrická vedení.

## Mapy pro offline použití

![Sekce Mapy pro offline použití: mezipaměť prohlížení, Vyšrafovat neuložené oblasti Offline, a tlačítka Přidat oblast, Importovat a Exportovat](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-offline.webp)

Stáhněte oblast doma, pak létejte bez internetu.

1. Vyberte poskytovatele, který stahování dovoluje, například Kartverket, USGS nebo váš vlastní server dlaždic.
2. Klikněte na **Přidat oblast** a nakreslete oblast na mapu.
3. Nastavte **Úrovně přiblížení**. Vyšší číslo dává víc detailů a větší stahování. Klikněte na **Stáhnout**.

**Vyšrafovat neuložené oblasti** kreslí vzor přes části mapy, které budou bez internetu prázdné. **Importovat** otevře soubor MBTiles nebo balík dlaždic z jiného počítače. **Exportovat** jeden uloží.

## Klíče API

![Sekce Klíče API s prázdnými poli pro Mapbox, Esri, MapTiler a VWorld](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-tokens.webp)

Vložte klíč pro poskytovatele, kterého chcete použít, a pak ho vyberte v **Poskytovatel**. Klíče zůstávají na tomto počítači.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Použijte veřejný token, který začíná na `pk.`
- **Esri:** klíč API z [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Styl Mapbox

![Sekce Styl Mapbox s poli Účet a Styl](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-mapbox.webp)

Použijte mapu, kterou jste vytvořili v Mapbox Studiu. Ve Studiu otevřete u stylu nabídku **Share** a podívejte se na URL stylu. Obsahuje obě hodnoty:

```text
mapbox://styles/<account>/<style>
```

Potom vyberte jako poskytovatele Mapbox a jako typ **Vlastní**.

## Vlastní server dlaždic

![Sekce Vlastní server dlaždic s polem pro URL, polem pro uvedení autora a tlačítkem Použít vlastní dlaždice](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-custom.webp)

Napište adresu svého vlastního serveru dlaždic a klikněte na **Použít vlastní dlaždice**.

- `{z}`, `{x}` a `{y}` jsou úroveň přiblížení, sloupec a řádek.
- `{-y}` je pro servery, které počítají řádky odspodu (TMS).
- `{s}` je pro servery s subdoménami a, b a c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Mezipaměť dlaždic

![Sekce Mezipaměť dlaždic: Maximální disková mezipaměť 1024 MB a Maximální paměťová mezipaměť 128 MB](https://docs.uavmatrix.com/cs/img/mavcraft/settings/map-cache.webp)

Kolik místa mohou dlaždice map zabrat, když prohlížíte. Stažené offline oblasti se nepočítají a tímto limitem se nikdy nemažou.

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/map/

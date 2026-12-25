# Žemėlapis

> Pasirinkite žemėlapio teikėją MavCraft GCS, įjunkite 3D reljefą ir sintetinį matymą, atsisiųskite žemėlapius skraidymui be interneto ir pridėkite Mapbox, Esri, MapTiler ar Google raktus.

Skirtukas **Žemėlapis** dešiniajame krašte nustato, kokį žemėlapį matote. Tai, kas piešiama ant jo, žr. [Žemėlapio perdangos](https://docs.uavmatrix.com/lt/mavcraft/settings/map-overlays/). Visi nustatymai taikomi visiems žemėlapiams: Skrydis, Planas, 3D ir žemėlapiams atskiruose languose.

## Žemėlapio teikėjas

![Skyrius Žemėlapis: teikėjas OpenStreetMap, tipas Gatvė, tamsus žemėlapis išjungtas, aukštis Terrain Tiles ir reljefas aparatui įjungtas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-base.webp)

- **Teikėjas:** OpenStreetMap veikia iš karto. Kai kuriems kitiems reikia rakto. Žr. [API raktai](https://docs.uavmatrix.com/lt/mavcraft/settings/map/#api-keys).
- **Tipas:** gatvės, palydovinis, hibridinis arba reljefo, priklausomai nuo teikėjo.
- **Tamsus žemėlapis:** naktį lengviau žiūrėti.
- **Aukštis:** iš kur imami žemės aukščiai. Jie naudojami aukščiui po žymekliu, reljefo profiliui Plane ir 3D rodiniui.
- **Reljefas aparatui:** siunčia žemės aukščius aparatui, kai jis to paprašo, todėl reljefo sekimo funkcija veikia be reljefo failų jo SD kortelėje.

| Teikėjas | Apima | Reikia rakto | Atsisiuntimas neprisijungus |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Pasaulis | Ne | Ne |
| Kartverket | Norvegija | Ne | Taip |
| USGS National Map | JAV | Ne | Taip |
| Esri, Mapbox, MapTiler | Pasaulis | Taip | Ne, bet peržiūrėtos plytelės lieka talpykloje |
| VWorld | Pietų Korėja | Taip | Ne |
| Pasirinktinis plytelių serveris | Pagal pasirinkimą | Priklauso nuo serverio | Jei jūsų serveris leidžia |

## 3D rodinys

![Skyrius 3D rodinys: reljefas iš AWS Terrain Tiles, perdėjimas, pastatai Nėra, OSM pastatai arba Google Photorealistic 3D, ir laukai Cesium ion žetonui bei Google Maps Platform raktui](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-3d.webp)

Perjunkite tarp 2D ir 3D mygtuku viršutinėje juostoje. 3D rodinys nemokamas. Jūsų žemėlapis išklojamas ant žemės paviršiaus.

- **Reljefas:** AWS Terrain Tiles raktas nereikalingas, o atsisiųstose srityse veikia ir be interneto.
- **Perdėjimas:** pakelia kalvas aukščiau, kad žemę būtų lengviau skaityti. Skaičiai lieka tikri.
- **Pastatai ir 3D paviršius:** paprastiems pastatams reikia nemokamo Cesium ion žetono. Google Photorealistic 3D reikia jūsų Google Maps Platform rakto, o Google už jo naudojimą jums išrašo sąskaitą.
- **Mano mėnesio Google seansų biudžetas:** MavCraft įspės, kai bus panaudota 80% jo.

Raktai saugomi šio kompiuterio raktinėje.

Norėdami gauti Cesium ion žetoną, susikurkite paskyrą [ion.cesium.com](https://ion.cesium.com/), atverkite **Access Tokens** ir nukopijuokite numatytąjį žetoną.

## Sintetinis matymas

![Skyrius Sintetinis matymas: reljefas už HUD įjungtas, Rodyti reljefo vaizdą, matymo kampas Atitinka HUD, kameros polinkis Fiksuotas, misijos kelias ir kiti aparatai įjungti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-synth.webp)

Rodo priekyje esantį reljefą taip, kaip jį mato aparatas.

- **Reljefas už HUD:** naudojamas, kai po HUD nėra vaizdo.
- **Rodyti reljefo vaizdą:** atveria reljefą lyg tai būtų kamera.
- **Matymo kampas** ir **Kameros polinkis:** nustatykite juos taip, kaip jūsų tikrosios kameros, kad abu vaizdai sutaptų.
- **Misijos kelias** ir **Kiti aparatai ir eismas:** piešiami reljefo vaizde.

Sintetinis matymas yra pagalba, o ne jutiklis. Jame nematyti medžių, kranų ar elektros linijų.

## Žemėlapiai be interneto

![Skyrius Žemėlapiai be interneto: naršymo talpykla, Šešėliuoti neįtrauktas sritis: Neprisijungus, ir mygtukai Pridėti sritį, Importuoti bei Eksportuoti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-offline.webp)

Atsisiųskite sritį namuose, tada skraidykite be interneto ryšio.

1. Pasirinkite teikėją, leidžiantį atsisiuntimą, pavyzdžiui, Kartverket, USGS arba savo plytelių serverį.
2. Spustelėkite **Pridėti sritį** ir žemėlapyje nubrėžkite sritį.
3. Nustatykite **Mastelio lygiai**. Didesnis skaičius suteikia daugiau detalių ir didesnį atsisiuntimą. Spustelėkite **Atsisiųsti**.

**Šešėliuoti neįtrauktas sritis** uždeda raštą ant tų žemėlapio dalių, kurios be interneto liks tuščios. **Importuoti** atveria MBTiles failą arba plytelių paketą iš kito kompiuterio. **Eksportuoti** išsaugo tokį failą.

## API raktai

![Skyrius API raktai su tuščiais laukais Mapbox, Esri, MapTiler ir VWorld](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-tokens.webp)

Įklijuokite norimo teikėjo raktą, tada pasirinkite jį skiltyje **Teikėjas**. Raktai lieka šiame kompiuteryje.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Naudokite viešą žetoną, prasidedantį `pk.`
- **Esri:** API raktas iš [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Mapbox stilius

![Skyrius Mapbox stilius su laukais Paskyra ir Stilius](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-mapbox.webp)

Naudokite žemėlapį, kurį sukūrėte Mapbox Studio. Studio programoje atverkite stiliaus meniu **Share** ir pažiūrėkite stiliaus URL. Jame yra abi reikšmės:

```text
mapbox://styles/<account>/<style>
```

Tada pasirinkite Mapbox kaip teikėją ir **Pasirinktinis** kaip tipą.

## Pasirinktinis plytelių serveris

![Skyrius Pasirinktinis plytelių serveris su URL lauku, šaltinio nurodymo lauku ir mygtuku Naudoti pasirinktines plyteles](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-custom.webp)

Įveskite savo plytelių serverio adresą ir spustelėkite **Naudoti pasirinktines plyteles**.

- `{z}`, `{x}` ir `{y}` yra mastelio lygis, stulpelis ir eilutė.
- `{-y}` skirtas serveriams, kurie eilutes skaičiuoja iš apačios (TMS).
- `{s}` skirtas serveriams su subdomenais a, b ir c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Plytelių talpykla

![Skyrius Plytelių talpykla: didžiausia diskinė talpykla 1024 MB ir didžiausia atminties talpykla 128 MB](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-cache.webp)

Kiek vietos žemėlapio plytelės gali užimti naršant. Atsisiųstos sritys neprisijungus į šį ribojimą neįskaičiuojamos ir niekada nepašalinamos dėl jo.

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/map/

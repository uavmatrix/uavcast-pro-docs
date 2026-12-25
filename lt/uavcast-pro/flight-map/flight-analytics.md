# Skrydžio analizė

> Braižykite gyvą MAVLink telemetriją arba įrašytą .tlog failą UAVcast-Pro skrydžio analizėje. Pasirinkite iki 10 parametrų, palyginkite juos laike ir peržiūrėkite skrydį drone.

Skrydžio analizė braižo MAVLink reikšmes laike: tiesiogiai iš skrydžio valdiklio arba iš įrašyto `.tlog` failo. Ji naudinga vibracijai, akumuliatoriaus įtampos kritimui, aukščio palaikymui ar signalo reikšmėms tikrinti, nekopijuojant žurnalų į kompiuterį. Atidarykite **Skrydžio žemėlapis → Skrydžio analizė**.

![Skrydžio analizės skirtukas su Žurnalo failas neįkeltas, mygtuku Atverti žurnalo failą, jungikliu Tiesiogiai ir skydeliu Parametrai](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Skrydžio analizė prieš įkeliant žurnalą. Atverti žurnalo failą įkelia .tlog failą.*

## Gyvos telemetrijos braižymas

1. Pasirinkite **Tiesiogiai**. Parametrų sąrašas pildosi, kai ateina pranešimai. Jei lieka *Laukiama MAVLink duomenų*, pirmiausia prijunkite skrydžio valdiklį.
2. Ieškokite skiltyje **Parametrai** ir pažymėkite reikšmes, kurias norite braižyti. Vienu metu galite braižyti iki **10**.
3. Įjunkite **Kaupti duomenis**, kad būtų išsaugomi visi taškai (*Saugomi visi duomenų taškai*). Išjungus, diagramoje lieka slenkantis langas (*Paskutiniai … taškai*).

## Įrašyto žurnalo analizė

1. Pasirinkite **Atverti žurnalo failą**.
2. Skiltyje **Pasirinkti žurnalo failą** pasirinkite įrašytą `.tlog` failą. Telemetrijos žurnalai gaunami iš [Įrašų](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/) (pagal numatytuosius nustatymus po vieną kiekvienam armuotam skrydžiui).
3. Pažymėkite parametrus braižymui. Viršuje rodoma **Trukmė** ir failo parametrų skaičius.

**Išvalyti viską** pašalina visus nubraižytus parametrus.

## Iš kur atsiranda žurnalai

Telemetrija drone įrašoma pagal nustatymą **Įrašyti telemetriją**, esantį **Kamera → Įrašai → Nustatymai**: **Kai armuota** (numatytasis), **Visada, kol prisijungta** arba **Išjungta**. Tuos pačius `.tlog` failus galima atidaryti programose Mission Planner, MAVExplorer ir UAV Log Viewer.

Skrydžio žemėlapio šoninis skirtukas **Įrašai** rodo tuos pačius telemetrijos žurnalus su **Pranešimai**, **Maks. aukštis** ir **Atstumas**, o žurnalą galite **Atsisiųsti .tlog**, **Ištrinti** arba **Paleisti**. Paleidžiant įrašyta telemetrija perduodama į žemėlapį tarsi dronas skristų.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/flight-analytics/

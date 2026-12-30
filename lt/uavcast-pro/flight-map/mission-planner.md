# Misijų planavimo skirtukas

> Suplanuokite maršrutinių taškų misiją UAVcast-Pro Misijų planavimo skirtuke, nustatykite aukščio atskaitą ir spindulį, išsaugokite .waypoints failą ir įkelkite jį į ArduPilot skrydžio valdiklį.

Misijų planavimo skirtukas leidžia naršyklėje suplanuoti paprastą maršrutinių taškų misiją ir per UAVcast-Pro įkelti ją į skrydžio valdiklį iš bet kurios vietos, kur pasiekiama žiniatinklio sąsaja. Misijos išsaugomos tuo pačiu `.waypoints` formatu (QGC WPL 110), kurį naudoja Mission Planner ir QGroundControl, todėl misijas galima perkelti tarp įrankių. Atidarykite **Skrydžio žemėlapis → Misijų planavimas**.

![Misijų planavimo skirtukas su palydovinio žemėlapio dalimi, tuščia maršrutinių taškų lentele ir mygtukais Įrašyti, Įkelti, Įkėlimas, Nuskaityti ir Išvalyti](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Skrydžio žemėlapis → Misijų planavimas, kol nepridėtas nė vienas maršrutinis taškas. Norėdami pridėti tašką, spustelėkite žemėlapį.*

## Misijos planavimas

1. Spustelėkite žemėlapį ten, kur turi būti pirmas maršrutinis taškas. Pirmą kartą dialogas **Nustatyti numatytąsias reikšmes** paprašo **Numatytasis aukštis (metrais)**, **Maršruto taško spindulys (metrais)** ir **Aukščio atskaita**. Pasirinkite **Tęsti**.
2. Toliau spustelėkite, kad pridėtumėte maršrutinius taškus. Vilkdami žymeklį galite jį perkelti.
3. Lentelėje kiekvieną maršrutinį tašką pakoreguokite: **Aukš. (m)**, **Sistema** ir **Spindulys (m)**. Tašką pašalinkite stulpelyje **Veiksmas**.
4. Patikrinkite **Maršruto taškai** ir **Atstumas** rodmenis bendram maršrutui.

| Numatytasis | Reikšmė | Parinktys |
| --- | --- | --- |
| **Numatytasis aukštis (metrais)** | `100` | bet koks |
| **Maršruto taško spindulys (metrais)** | `30` | bet koks |
| **Aukščio atskaita** | **Santykinis** | **Santykinis** (virš namų padėties), **Absoliutus** (virš vidutinio jūros lygio), **Reljefas** (virš žemės, skrydžio valdiklyje reikia reljefo duomenų) |

Lentelėje aukščio atskaitos sutrumpintos į **Santyk.**, **Abs.** ir **Reljef.**. Maršrutiniai taškai siunčiami kaip `MAV_CMD_NAV_WAYPOINT`.

## Įkėlimas į skrydžio valdiklį

1. Skiltyje **Skrydžio valdiklis** pasirinkite **Įkelti**.
2. Patvirtinkite **Įkelti misiją**. Dialogas įspėja, kad ji pakeis misiją skrydžio valdiklyje.
3. Matysite pranešimą *Misija įkelta į skrydžio valdiklį*.

- **Nuskaityti** atsisiunčia skrydžio valdiklyje esančią misiją į planavimo įrankį.
- **Išvalyti** pašalina maršrutinius taškus iš planavimo įrankio.

Misijai skristi naudokite **Pradėti** skrydžio žemėlapio skirtuke **Veiksmai** arba perjunkite į AUTO iš savo siųstuvo ar antžeminės stoties.

## Failų įrašymas ir įkėlimas

Skiltyje **Failai**:

- **Įrašyti** atsisiunčia misiją kaip `mission.waypoints`.
- **Įkelti** atidaro `.waypoints` arba `.txt` failą QGC WPL formatu, pavyzdžiui, įrašytą programoje Mission Planner.

## Apribojimai

Šis planuotojas tvarko tik paprastus maršrutinius taškus. **Įkelti** išlaiko kiekvienos eilutės padėtį, aukštį, sistemą ir spindulį, bet kiekvieną eilutę paverčia paprastu maršrutiniu tašku: pakilimo, nutūpimo, sukimo ir DO komandos (kameros paleidimas, servas) neišsaugomos, o komanda be padėties tampa maršrutiniu tašku su koordinatėmis 0, 0. Pakilimo ir nutūpimo komandoms, DO komandoms, apžvalgos tinklams, geozonoms ir atsarginiams (rally) taškams planuokite ir įkelkite tiesiogiai programoje Mission Planner ar QGroundControl.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/mission-planner/

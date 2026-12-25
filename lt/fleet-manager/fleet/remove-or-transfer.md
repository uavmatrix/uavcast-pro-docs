# Drono susiejimas iš naujo, pašalinimas ar perkėlimas

> Susiekite droną iš naujo, kai to pareikalauja Fleet Manager, pašalinkite jį iš organizacijos, perkelkite į kitą organizaciją arba pakeiskite borto kompiuterį.

Dronas vienu metu priklauso vienai organizacijai. Šiame puslapyje aprašyti trys veiksmai su esamu dronu: susieti jį iš naujo, pašalinti ir perkelti kitur.

## Drono susiejimas iš naujo

Susiejant iš naujo atnaujinamas drono ryšio sertifikatas. Dronas Fleet Manager išlaiko savo įrašą: pavadinimas, telemetrijos istorija, įrašyti skrydžiai ir srautų priskyrimai lieka tokie, kokie buvo.

Tai reikalinga, kai:

- Fleet Manager prie drono rodo **Reikia susieti iš naujo**, arba jo puslapyje rodoma juosta **Šį droną reikia susieti iš naujo**. Fleet Manager perėjo prie naujesnio, griežtesnio sertifikato, o šis dronas dar turi senąjį.
- Kas nors UAVcast-Pro pasirinko **Atjungti nuo parko**.

![Drono puslapis su juosta Šį droną reikia susieti iš naujo](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Drono puslapis su juosta „Šį droną reikia susieti iš naujo“, kurioje paaiškinami veiksmai Atjungti nuo parko ir Prisijungti prie Fleet Manager.*

1. Drono UAVcast-Pro sąsajoje atidarykite **Parko valdymas** ir pasirinkite **Atjungti nuo parko**. Patvirtinkite **Atjungti nuo parko?**. Jei puslapyje jau rodoma **Prisijungti prie Fleet Manager**, šį veiksmą praleiskite.
2. Pasirinkite **Prisijungti prie Fleet Manager**, kad gautumėte naują 8 skaitmenų kodą.
3. Fleet Manager eikite į **Parkas → Susieti įrenginį**, pasirinkite **tą pačią organizaciją** ir įveskite kodą. Vedlio žingsniais eikite taip, kaip aprašyta skyriuje [Pirmo drono pridėjimas](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/).

Nepradėkite nuo drono pašalinimo Fleet Manager. Pašalinus ištrinama jo istorija, o susiejant iš naujo ji išlieka.

## Drono pašalinimas

Naudokite, kai dronas nurašomas, parduodamas arba perkeliamas į kitą organizaciją. Tik savininkams ir administratoriams.

1. Atidarykite drono [puslapį](https://docs.uavmatrix.com/lt/fleet-manager/fleet/uav-details/) ir pasirinkite **Pašalinti**.
2. Patvirtinkite **Ištrinti droną**.

Jei dronas prisijungęs, Fleet Manager pirmiausia nurodo UAVcast-Pro atsieti ir iki 5 sekundžių laukia atsakymo. Tada UAVcast-Pro vėl rodo **Prisijungti prie Fleet Manager** ir palieka organizacijos VPN.

Jei dronas neprisijungęs arba neatsako, rodomas klausimas su **UAVcast neatsako**, ar tęsti. **Vis tiek ištrinti** pašalina jį tik iš Fleet Manager. Tada, kai vėl galėsite pasiekti droną, patys UAVcast-Pro pasirinkite **Atjungti nuo parko**. Iki tol dronas dar mano, kad yra susietas.

![Patvirtinimo langas Ištrinti droną, perspėjantis, kad visa telemetrija ir komandų istorija bus pašalinta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Langas Ištrinti droną pasenusiam orlaiviui, perspėjantis, kad visa telemetrijos ir komandų istorija bus negrįžtamai pašalinta.*

### Ką pašalinimas ištrina

| Ištrinama | Išsaugoma |
| --- | --- |
| Drono įrašas ir jo pavadinimas | Įrašai skiltyje **Naujausia veikla** |
| Visa saugoma telemetrija ir skrydžių istorija, įskaitant įrašytus skrydžius | Įrašytos misijos (jos priklauso organizacijai) |
| Komandų istorija ir srautų priskyrimai | UAVcast-Pro licencija, kuri lieka aktyvinta drone |
| Drono VPN įrenginys |  |

> **Šio veiksmo atšaukti negalima**
>
> Prieš pašalindami droną, skrydžių istorijos eksportuoti negalite. Jei jums reikia duomenų, prieš tai peržiūrėkite ar įrašykite reikiamus duomenis iš [Skrydžių istorijos](https://docs.uavmatrix.com/lt/fleet-manager/map/flight-history/).

## Drono perkėlimas į kitą organizaciją

Fleet Manager neturi atskiro mygtuko vienam dronui perkelti, nes istorija lieka organizacijoje, kuri ją įrašė. Norėdami perkelti droną:

1. Dabartinėje organizacijoje [pašalinkite droną](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Jo istorija šioje organizacijoje ištrinama.
2. Įsitikinkite, kad drono UAVcast-Pro licencija priklauso naujosios organizacijos nariui. Žr. [Licencijos](https://docs.uavmatrix.com/lt/fleet-manager/licenses/).
3. Naujojoje organizacijoje [susiekite droną](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/).

Jei bandote susieti droną, kuris dar priklauso kitai organizacijai, Fleet Manager sustabdo procesą su pranešimu **Šis dronas jau susietas su organizacija**. Jį atlaisvinti gali tik tos organizacijos savininkas arba administratorius.

Jei reikia perduoti **visą parką** su istorija (pavyzdžiui, parduodant įmonę), organizaciją palikite ir vietoj to [perduokite nuosavybę](https://docs.uavmatrix.com/lt/fleet-manager/team/#transfer-ownership) naujajam savininkui.

## Borto kompiuterio pakeitimas

Fleet Manager droną atpažįsta pagal įrenginio ID, kurį UAVcast-Pro apskaičiuoja iš borto kompiuterio procesoriaus serijinio numerio ir paleidimo disko (SD kortelės arba SSD). Naujas borto kompiuteris arba nauja SD kortelė ar SSD tame pačiame kompiuteryje pasirodo kaip **naujas** dronas. Jei UAVcast-Pro iš naujo įdiegiama toje pačioje plokštėje ir diske, įrenginio ID išlieka tas pats.

1. Pašalinkite seną droną Fleet Manager (arba palikite jį, kol nebereikia jo istorijos).
2. Įdiekite UAVcast-Pro naujame kompiuteryje ir aktyvinkite licenciją. Žr. [Licencijos aktyvinimas](https://docs.uavmatrix.com/lt/get-started/license-activation/).
3. Susiekite jį kaip naują droną ir iš naujo sukurkite jo srautų priskyrimus.

Source: https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/

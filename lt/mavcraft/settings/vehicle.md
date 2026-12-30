# Aparatas, išvestys ir patikra prieš skrydį

> Armuokite, pakilkite, keiskite skrydžio režimą ir tikrinkite aparato būklę MavCraft GCS. Judinkite servo mechanizmus ir reles, naudokite RC papildomas funkcijas ir nustatykite patikros prieš skrydį sąrašą.

Šie trys skirtukai dešiniajame krašte skirti aparatui, esančiam prieš jus.

## Veiksmai

![Skyrius Veiksmai skydelyje Aparatas: Pastumkite, kad armuotumėte, Armuoti ir pakilti 10 m, Armuoti ir paleisti misiją, RTL, Tūpti, Pakilimo aukštis 10 m ir Greitis žemės atžvilgiu su mygtuku Nustatyti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/vehicle-actions.webp)

- **Pastumkite, kad armuotumėte:** perstumkite rankenėlę iki galo. Dar kartą perstumkite, kad disarmuotumėte.
- **Armuoti ir pakilti:** armuoja ir pakyla iki **Pakilimo aukščio**, kurį nustatote žemiau mygtukų.
- **Armuoti ir paleisti misiją:** skrenda aparate esančia misija.
- **RTL** grįžta namo. **Tūpti** nutupia ten, kur yra aparatas.
- **Greitis žemės atžvilgiu:** keičia greitį skrydžio metu.

> **pavojus**
>
> Varikliai gali užsisukti, vos tik aparatas armuotas. Laikykite žmones atokiau nuo propelerių, o bandydami ant stendo nuimkite propelerius.

## Skrydžio režimai

![Skyrius Skrydžio režimai: vienas mygtukas kiekvienam režimui, pavyzdžiui, Stabilize, Guided, Loiter ir RTL](https://docs.uavmatrix.com/lt/img/mavcraft/settings/vehicle-modes.webp)

Spustelėkite režimą, kad į jį perjungtumėte. Sąraše rodomi šio aparato režimai. Kai aparatas armuotas, MavCraft klausia prieš perjungiant į režimą, kuriam reikia piloto valdymo svirtelių.

## Būklė

![Skyrius Būklė: RC OK, EKF dispersija 0,10, vibracija, CPU apkrova ir ryšio kokybė, geros reikšmės žaliai](https://docs.uavmatrix.com/lt/img/mavcraft/settings/vehicle-health.webp)

- **EKF dispersija:** kiek autopilotas tikras dėl savo padėties. Žalia reiškia gerai. ArduPilot įspėja nuo 0,8.
- **Vibracija:** trijose ašyse, m/s². Laikykitės žemiau 30.
- **CPU apkrova** skrydžio valdiklio.
- **Ryšys:** pranešimų per sekundę ir kiek jų prarasta.

## Sąranka ir kalibravimas

![Skyrius Sąranka ir kalibravimas su mygtukais kiekvienam sąrankos puslapiui ir Paleisti aparatą iš naujo](https://docs.uavmatrix.com/lt/img/mavcraft/settings/vehicle-setup.webp)

Kiekvienas mygtukas atveria puslapį skiltyje **Sąranka**, pavyzdžiui, rėmo, kompaso, radijo ir variklių bandymo. **Paleisti aparatą iš naujo** paleidžia skrydžio valdiklį iš naujo. Tai veikia tik tada, kai aparatas disarmuotas.

## Išvestys

Skirtukas **Išvestys** leidžia rankiniu būdu judinti servo mechanizmus ir perjungti reles, pavyzdžiui, griebtuvui, šviesai ar kameros paleidikliui.

> **įspėjimas**
>
> Išvestys, kurios valdo variklius ar valdymo paviršius, gali pajudinti aparatą. MavCraft jas paslepia, kol nespustelėsite **+4 variklių išvestys**, ir prieš siųsdama į jas bet ką arba kai aparatas armuotas, klausia. Prieš bandymą nuimkite propelerius.

### Servo išvestys

![Skyrius Servo išvestys: kiekviena išvestis viena eilute su mygtukais Žemas, Vidurys, Aukštas ir Perjungti. Išvestis 9 pavadinta Griebtuvas, o išvestis 10 – Šviesos](https://docs.uavmatrix.com/lt/img/mavcraft/settings/outputs-servos.webp)

- **Žemas**, **Vidurys** ir **Aukštas** siunčia tą PWM reikšmę. **Perjungti** nueina į tą iš Žemas ar Aukštas, kuris yra toliau.
- Spustelėkite pieštuko piktogramą, kad **pavadintumėte išvestį** ir nustatytumėte jos Žemas ir Aukštas reikšmes. Jos prasideda nuo 1100 ir 1900 µs ir įrašomos šiam aparatui.
- ArduPilot leidžia judinti tik išvestis, kurios nepriskirtos, RC perdavimo, griebtuvo ar purkštuvo. Kitos pažymėtos **naudojama**.

### Relės

![Skyrius Relės: viena relė, pavadinta Prožektorius, ir mygtukai Išjungta, Įjungta ir Perjungti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/outputs-relays.webp)

Viena eilutė kiekvienai aparate nustatytai relei. Spustelėkite pieštuką, kad joms suteiktumėte pavadinimus.

Nėra relių sąraše? Nustatykite relės funkciją ir kontaktą parametruose, pavyzdžiui:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Papildomos funkcijos

![Skyrius Papildomos funkcijos: eilutės Kameros paleidiklis, Griebtuvas, Geozonos įjungimas ir Relė2 įjungta/išjungta, kiekviena su Žemas, Vidurys ir Aukštas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/outputs-aux.webp)

Vykdo vieną iš ArduPilot RC papildomų funkcijų be jungiklio siuntiklyje. Sąraše pasirinkite funkciją, tada spustelėkite **Žemas**, **Vidurys** arba **Aukštas**, tarsi pajudintumėte jungiklį. Spustelėkite **+**, kad pridėtumėte eilutę. Eilutės įrašomos šiam aparatui.

### PX4 išvestys

![Skyrius PX4 Offboard vykdikliai: Vykdiklis 1 ant MAIN 5 ir Vykdiklis 2 ant MAIN 6, su Žemas, Vidurys ir Aukštas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/px4-actuators.webp)

PX4 galite judinti išvestis, nustatytas į **Offboard Actuator Set 1** iki **6**. Pirmiausia nustatykite šią funkciją skiltyje **Sąranka › Vykdikliai**. **Tiesioginės išvestys** rodo reikšmę kiekvienoje išvestyje tuo metu.

## Patikra prieš skrydį

Skirtuke **Patikra prieš skrydį** rodomas jūsų kontrolinis sąrašas, su atskiru sąrašu sraigtasparniams, lėktuvams, VTOL ir roveriams. MavCraft parenka sąrašą, tinkamą prijungtam aparatui. Viršuje esantis skaitiklis rodo, kiek punktų jau įvykdyta.

### Autopiloto patikros

![Skyrius Autopiloto patikros: Negalima armuoti, raudonai Kompasas nekalibruotas ir nuoroda Ištaisyti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/preflight-autopilot.webp)

Ką pats autopilotas sako apie armavimą. Jei negali armuoti, čia išvardijama kiekviena priežastis, o **Ištaisyti** atveria puslapį, kuriame ją galite pašalinti.

### Automatinės patikros

![Skyrius Automatinės patikros: GPS fiksavimas, palydovai, akumuliatorius, EKF ir kitos patikros su žaliu, geltonu ar raudonu tašku, dabartine reikšme ir riba](https://docs.uavmatrix.com/lt/img/mavcraft/settings/preflight-automatic.webp)

MavCraft šias reikšmes nuskaito iš aparato. Žalia reiškia išlaikyta, raudona – neišlaikyta, o geltona reiškia, kad informacijos dar nėra. Dešinėje esantis pilkas skaičius yra riba. Spustelėkite pieštuką skydelio viršuje, kad pakeistumėte ribas arba pridėtumėte ir pašalintumėte patikras.

### Rankinės patikros

![Skyrius Rankinės patikros: sąrašas žymimųjų langelių, pavyzdžiui, Propeleriai tvirtai pritvirtinti ir nepažeisti, ir Akumuliatorius pritvirtintas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/preflight-manual.webp)

Dalykai, kuriuos matote tik jūs. Pažymėkite juos varnelėmis eidami aplink aparatą. Varnelės išvalomos po kiekvieno skrydžio. Pieštuku įrašykite savus punktus.

### Parinktys

![Skyrius Parinktys su įjungta Įspėti armuojant](https://docs.uavmatrix.com/lt/img/mavcraft/settings/preflight-options.webp)

**Įspėti armuojant** prieš armuojant klausia, jei perstumiate rankenėlę, o kai kurie punktai dar neįvykdyti. Ji niekada neblokuoja armavimo.

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/vehicle/

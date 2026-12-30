# Sauga

> Nustatykite, ką jūsų ArduPilot ar PX4 aparatas daro esant mažam akumuliatoriaus įkrovimui, prarastam radijo ar antžeminės stoties ryšiui, taip pat grįžimo aukštį, tūpimo greitį ir geozoną programoje MavCraft GCS.

Skirtukas **Sauga** dešiniajame krašte nustato, ką aparatas daro pats, kai kas nors nutinka. Šie nustatymai yra aparato parametrai, todėl veikia ir tada, kai MavCraft uždarytas.

Reikšmė siunčiama aparatui, kai ją pakeičiate. Matote tik tuos skyrius ir nustatymus, kuriuos turi jūsų aparatas. Čia rodomi ArduPilot sraigtasparnio paveikslėliai. **Rodyti visus parametrus** atveria visą sąrašą skirtuke Parametrai.

> **Prieš pasitikint, išbandykite**
>
> Po pakeitimo patikrinkite jį ant žemės su nuimtais propeleriais arba pirmiausia paskraidykite [simuliatoriuje](https://docs.uavmatrix.com/lt/mavcraft/simulator/).

## Akumuliatorius

![Skyrius Akumuliatorius: žema įtampa 14 V su veiksmu RTL, kritinė įtampa 13,2 V su veiksmu Tūpti, maža talpa išjungta ir talpa 5200 mAh](https://docs.uavmatrix.com/lt/img/mavcraft/settings/safety-battery.webp)

Yra du lygiai. **Žemas** turėtų palikti pakankamai energijos grįžti namo. **Kritinis** – paskutinė galimybė nutūpti.

- **Maža įtampa** ir **Žemo lygio veiksmas:** paprastai **RTL**.
- **Kritinė įtampa** ir **Kritinis veiksmas:** paprastai **Tūpti**.
- **Maža talpa:** laikoma maža, kai liko mažiau nei tiek mAh. 0 išjungia.
- **Talpa:** akumuliatoriaus talpa mAh.

Įprasta LiPo pradžia – 3,5 V vienam elementui žemam lygiui ir 3,3 V kritiniam. Keturiems elementams tai yra 14,0 V ir 13,2 V. Patikrinkite savo akumuliatoriaus duomenų lapą.

PX4 lygiai nurodomi procentais: **Žemas**, **Kritinis** ir **Avarinis slenkstis**.

## Radijas

![Skyrius Radijas: Radijo veiksmas RTL ir Radijo PWM 975 µs](https://docs.uavmatrix.com/lt/img/mavcraft/settings/safety-radio.webp)

Ką aparatas daro, kai prarandamas siuntiklio signalas.

- **Radijo veiksmas:** paprastai **RTL**.
- **Radijo PWM:** signalas laikomas prarastu, kai droselis yra žemiau šios reikšmės. Nustatykite ją bent 10 µs žemiau savo mažiausio droselio, bet aukščiau nei to, ką imtuvas siunčia, kai prarado siuntiklį.

PX4 **Radijo ryšio praradimo laikas** – tai, kiek laiko signalo turi nebūti.

## GCS ryšys

![Skyrius GCS ryšys: GCS veiksmas RTL ir GCS laiko limitas 5 sekundės](https://docs.uavmatrix.com/lt/img/mavcraft/settings/safety-gcs.webp)

Ką aparatas daro, kai nebegirdi MavCraft.

- **GCS veiksmas:** ką daryti. Įjunkite, kai skraidote be siuntiklio, pavyzdžiui, per 4G.
- **GCS laiko limitas:** kiek sekundžių laukti. Mobilusis tinklas gali turėti trumpų spragų, todėl 5 sekundės ar daugiau padeda išvengti klaidingų signalų.

> **pastaba**
>
> Įjungus šią funkciją, uždarius MavCraft ar jos ryšį skrydžio metu, taip pat suveikia veiksmas.

## EKF

![Skyrius EKF: EKF veiksmas Tūpti ir EKF slenkstis 0,8](https://docs.uavmatrix.com/lt/img/mavcraft/settings/safety-ekf.webp)

EKF apskaičiuoja, kur yra aparatas. Kai jis nebėra tikras, pavyzdžiui, dėl blogo GPS ar sutrikusio kompaso, suveikia šis veiksmas. Palikite slenkstį 0,8, nebent žinote, kodėl jį keičiate.

## Grįžimas

![Skyrius Grįžimas: grįžimo aukštis 30 m, grįžimo greitis 0, sukti ratus prie namų padėties 5 sekundes ir tūpimo greitis 0,5 m/s](https://docs.uavmatrix.com/lt/img/mavcraft/settings/safety-return.webp)

- **Grįžimo aukštis:** prieš skrendant namo aparatas pakyla iki šio aukščio. Nustatykite jį aukščiau už visus medžius, stiebus ir pastatus aplink jus.
- **Grįžimo greitis:** 0 naudoja įprastą aparato greitį.
- **Sukti ratus prie namų:** kiek laiko jis laukia virš namų padėties prieš tūpdamas.
- **Tūpimo greitis:** greitis paskutinei tūpimo daliai.

## Geozona

![Skyrius Geozona: geozona įjungta, didžiausias aukštis 100 m, spindulys 300 m ir geozonos veiksmas RTL arba Tūpti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/safety-fence.webp)

Riba, nuo kurios aparatas apsisuka.

- **Geozona:** įjungta arba išjungta.
- **Didžiausias aukštis** ir **Spindulys:** matuojami nuo namų padėties.
- **Geozonos veiksmas:** kas nutinka, kai ją pasiekiama.

Norėdami nubrėžti žemėlapyje zonas, kuriose reikia likti, ir zonas, kurių reikia vengti, naudokite skirtuką **Geozona** [Plane](https://docs.uavmatrix.com/lt/mavcraft/plan/).

## Offboard (PX4)

![Skyrius Offboard PX4 aparate: Offboard praradimo veiksmas, Position režimas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/px4-offboard.webp)

Ką PX4 aparatas daro, kai borto kompiuteris, kuris jį valdo Offboard režimu, nutyla.

## Kiti autopilotai

Kai kurie skrydžio valdikliai save pristato kaip ArduPilot ar PX4, bet naudoja savus parametrų pavadinimus. Tada MavCraft išvardija parametrus, kurie atrodo susiję su sauga. Prieš keisdami juos, perskaitykite skrydžio valdiklio vadovą.

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/safety/

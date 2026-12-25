# Skrydžio žemėlapis

> Sekite droną gyvai UAVcast-Pro skrydžio žemėlapyje su kabinos HUD, vaizdo langais, armavimu ir disarmavimu, skrydžio režimais, RTL, sukimu (loiter), GCS failsafe ir skrydžio valdiklio pranešimais.

Skrydžio žemėlapis yra naršyklėje veikianti antžeminė stotis, įmontuota į UAVcast-Pro. Jame rodomas dronas žemėlapyje su jo pėdsaku, aktyvi misija ir namų padėtis, kabinos HUD, gyvas vaizdas ir skrydžio valdiklio pranešimai. Galite armuoti ir disarmuoti, keisti skrydžio režimą, paleisti misiją ir įjungti RTL ar sukimą (loiter). Viskas atliekama per patvirtinimo langus. Atidarykite **Skrydžio žemėlapis → Žemėlapio rodinys**.

Jis skirtas stebėjimui ir paprastoms komandoms iš bet kurio telefono, planšetės ar nešiojamojo kompiuterio. Visam misijų planavimui ir parametrų darbui toliau naudokite Mission Planner ar QGroundControl kartu su juo.

![Skrydžio žemėlapis su žemėlapiu, kabinos HUD dešinėje ir skirtuku Būsena su ryšio, akumuliatoriaus, skrydžio valdiklio, telemetrijos, GPS ir padėties kortelėmis](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Skrydžio žemėlapis → Žemėlapio rodinys ant stendinio įrenginio be GPS fiksacijos, todėl žemėlapyje nerodoma drono padėtis.*

## Išdėstymas

- **Žemėlapis** (kairėje): dronas su kryptimi, pėdsaku, namų žymeniu ir misija. **Palyd.** rodo palydovų skaičių; **Automatinis slinkimas** laiko droną žemėlapio centre. Sluoksnius perjunkite sluoksnių mygtuku (**Gatvių žemėlapis**, **Palydovinis** ir kiti). Jei dronas neturi fiksacijos, matysite **Nėra GPS fiksacijos**: *Reikia bent 4 palydovų*.
- **Viršutinė juosta**: įrašymo mygtukai (**Telemetrija**, **KAM 1**, **KAM 2**), laisva vieta įrašams, telemetrijos atnaujinimo dažnis (nuo **1 Hz** iki **10 Hz**), dabartinis pranešimų dažnis ir mygtukas, kuris žemėlapį atidaro atskirame lange.
- **Kabina** (dešinėje): padėties HUD su greičio ir aukščio juostomis, dabartinis skrydžio režimas, armavimo būsena, akumuliatoriaus įtampa ir naujausias pranešimas prieš armavimą.
- **Šoniniai skirtukai**: **Būsena**, **Prietaisai**, **Veiksmai**, **Pranešimai** ir **Įrašai**. Tempkite skydelio kraštą, kad pakeistumėte dydį; dukart spustelėkite rankenėlę, kad atstatytumėte.
- **Vaizdo langai**: po vieną kiekvienam aktyviam kameros srautui. Tempkite, didinkite, mažinkite ar slėpkite juos; paslėpti langai prisitvirtina prie žemėlapio apačios kaip skirtukai.

Viršutinėje juostoje visuose puslapiuose rodoma ir **FC prijungtas**, **Armuota**/**Disarmuota**, aparato tipas, skrydžio režimas ir **GCS failsafe įjungtas** arba **GCS failsafe išjungtas**.

## Armavimas ir disarmavimas

1. Atidarykite skirtuką **Veiksmai** arba naudokite armavimo valdiklį po kabina.
2. Pasirinkite **Armuoti**. Dialogas įspėja: *Propeleriai gali pradėti suktis. Įsitikinkite, kad niekas nėra šalia drono ir aplink jį tuščia.*
3. Patvirtinkite mygtuku **Armuoti**.

Galutinį sprendimą lemia paties skrydžio valdiklio patikros prieš armavimą. Jei jis atsisako, matysite *Dronas atsisakė armuoti. Patikrinkite PreArm pranešimą ekrane.* Priežastis rodoma po kabina ir skirtuke **Pranešimai**.

**Disarmuoti** iš karto sustabdo variklius. Skrydžio valdiklis to neleidžia, kol dronas skrenda.

## Skrydžio režimo keitimas

Pasirinkite režimą skrydžio režimo valdiklyje. Sąrašas atitinka aparato tipą (Copter, Plane, Rover, Sub) ir suskirstytas į **Saugūs režimai** (padėties palaikymas ir stabilizavimas), **Navigacija** (autonominiai režimai) ir **Išplėstiniai** (rankinis ir avarinis valdymas). Režimai su didesne rizika pažymėti įspėjimo piktograma ir prieš siunčiant komandą reikalauja patvirtinimo.

## Veiksmų skirtukas

| Grupė | Mygtukai | Ką daro |
| --- | --- | --- |
| **Misija** | **Nuskaityti**, **Slėpti**, **Pradėti**, **Išvalyti** | **Nuskaityti** įkelia misiją iš skrydžio valdiklio į žemėlapį. **Pradėti** ją paleidžia (su patvirtinimu). **Išvalyti** ištrina misiją iš skrydžio valdiklio ir laukia jo patvirtinimo. |
| **Režimai** | **Sukti be ribų**, **RTL** | Greitas režimo keitimas. |
| **Prieš skrydį** | **Kalibravimas prieš skrydį**, **Įkelti misiją**, **Išvalyti misiją** | Kalibravimas paleidžia skrydžio valdiklio kalibravimą ant žemės (giroskopo, barometro). Tik ant žemės. |
| **Avarinės komandos** | **Grįžti į pakilimo vietą**, **Sukti be ribų** | Reikia patvirtinimo. RTL grąžina droną ir pagal skrydžio valdiklio nustatymus jį nutupdo arba leidžia sukti. Sukti be ribų dronas sukasi aplink dabartinę vietą. |
| **Failsafe** | **GCS failsafe** jungiklis | Skrydžio valdiklyje nustato `FS_GCS_ENABLE` (Copter) ir `FS_GCS_ENABL` (Plane) parametrus. |

> **Mobiliojo ryšio skrydžiams įjunkite GCS failsafe**
>
> GCS failsafe suveikia, kai skrydžio valdiklis nebegauna MAVLink heartbeat signalų iš antžeminės stoties. Per 4G/LTE ryšys gali nutrūkti bet kada. Prieš pasikliaudami failsafe, antžeminėje stotyje nustatykite, ką jis daro (`FS_GCS_ENABLE` veiksmas, `FS_GCS_TIMEOUT`).

Naudotojai tik skaitymui mato Veiksmų skirtuką, bet negali juo naudotis (*Naudotojai tik skaitymui negali valdyti drono*).

## Pranešimai

Skirtuke **Pranešimai** rodomi visi skrydžio valdiklio tekstiniai pranešimai. **Aktyvūs įspėjimai** rodo dabartines problemas (pavyzdžiui, nesėkmes prieš armavimą) atskirai nuo sąrašo **Pranešimų žurnalas**. Įjunkite **Tik problemos**, kad paslėptumėte įprastus pranešimus, arba **Išvalyti žurnalą**, kad pradėtumėte iš naujo. Skirtuke rodomas ženkliukas su aktyvių įspėjimų skaičiumi.

## Būsenos ir prietaisų skirtukai

- **Būsena**: kortelės **RYŠYS** (paketų praradimas, prijungta), **SKRYDŽIO VALDIKLIS** (armuota, režimas, aparatas), telemetrijos pranešimų dažnis, padėtis, **GPS** (fiksacija, palydovai, **AUKŠTIS (AGL)**, **AUKŠTIS (AMSL)**) ir **AKUMULIATORIUS**.
- **Prietaisai**: apvalūs prietaisai tiems patiems duomenims.

AGL reiškia aukštį virš pakilimo taško, o AMSL aukštį virš vidutinio jūros lygio.

## Žemėlapio nustatymai

| Nustatymas | Ką daro |
| --- | --- |
| **Automatinis slinkimas** | Laiko droną žemėlapio centre. |
| **Rodyti orlaivio kryptį** | Nubraižo krypties liniją nuo drono. |
| **Pėdsako ilgis** | Skrydžio pėdsako taškų skaičius. |
| **Pėdsako spalva** | Pėdsako spalva. **Išvalyti pėdsaką** jį pašalina. |
| **Rodyti atstumą iki namų** | Rodo atstumą iki namų žymens. |
| **Atstatyti numatytuosius** | Atkuria visus žemėlapio nustatymus. |

## Atskiri langai

- **Skrydžio žemėlapio langas**: mygtukas viršutinės juostos dešinėje atidaro vien žemėlapį naujame lange (`/flightmapwindow`), pritaikytame antram monitoriui.
- **HUD langas**: iš kabinos atidarykite HUD atskirame lange (`/hud`).

![Kabinos HUD su posvyrio indikatoriumi, greičio ir aukščio juostomis, kryptimi ir skrydžio režimu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Kabinos HUD adresu /hud. Horizontas čia apverstas, nes šio stendinio įrenginio skrydžio valdiklis sumontuotas apversta padėtimi.*

## Telemetrijos atnaujinimo dažnis

Dažnio parinkiklis viršutinėje juostoje (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) nustato, kaip dažnai UAVcast-Pro siunčia telemetriją naršyklei. Antžeminių stočių gaunamų duomenų tai nekeičia. Lėtame ryšyje su žiniatinkline sąsaja naudokite žemą dažnį.

## Susiję

- [Misijų planavimo skirtukas](https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/mission-planner/)
- [Radijas (RC kanalai)](https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/radio/)
- [MAVLink inspektorius](https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/inspector/)
- [Skrydžio analizė](https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/flight-analytics/)
- [Įrašai ir skrydžio peržiūra](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/

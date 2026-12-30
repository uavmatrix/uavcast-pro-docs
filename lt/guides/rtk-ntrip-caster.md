# RTK GPS per 4G su NTRIP serveriu

> Siųskite RTCM3 pataisas iš NTRIP serverio per LTE į skrydžio valdiklį su UAVcast-Pro, kad gautumėte RTK Fixed, be bazinės stoties vietoje.

UAVcast-Pro gali atsisiųsti RTCM3 pataisas iš NTRIP serverio per paties drono interneto ryšį ir perduoti jas skrydžio valdikliui. Gausite RTK Float arba RTK Fixed padėtį be bazinės stoties ar atskiro radijo ryšio. Veikia bet koks standartinis NTRIP v1 arba v2 serveris.

```text
NTRIP serveris ──RTCM3 per TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► skrydžio valdiklis ──► RTK GPS
      ▲                                    │
      └──────── GGA padėtis (VRS) ─────────┘
```

**Jums reikės:**

- RTK palaikančio GPS skrydžio valdiklyje, pavyzdžiui, u-blox F9P modulis, Here3+ arba Septentrio Mosaic. Įprasti M8N/M10 navigaciniai moduliai RTK veikti negali.
- UAVcast-Pro su skrydžio valdikliu, esančiu lauke **Prisijungta**, ir interneto ryšiu drone.
- Serverio paskyra: nacionalinis CORS tinklas, komercinė paslauga (Trimble, Hexagon, Topcon …) arba nemokamas bendruomenės serveris rtk2go.com.

## 1. Serverio nustatymas

1. Atidarykite **Skrydžio valdiklis → NTRIP / RTK**.
2. Įveskite **Serverio adresas** ir **Prievadas** (paprastai `2101`).
3. Įjunkite **Naudoti TLS (HTTPS)** tik tada, jei to reikalauja tiekėjas. Komerciniai serveriai to dažnai reikalauja, viešieji – retai.
4. Įveskite **Naudotojo vardas** ir **Slaptažodis**. Jei naudojate rtk2go.com, kaip naudotojo vardą įveskite savo el. pašto adresą, o slaptažodį palikite tuščią.
5. Spauskite **Patikrinti ryšį**. Palaukite, kol pasirodys **Serveris priėmė prisijungimo duomenis.**

## 2. Montavimo taško pasirinkimas

1. Spauskite **Naršyti montavimo taškus**. UAVcast-Pro įkelia serverio sąrašą.
2. Pasirinkite montavimo tašką, esantį arčiausiai vietos, kur skraidote. Sąraše rodomi **Formatas**, **GNSS**, **Šalis**, **Vieta** ir ar reikia padėties (**NMEA**: **Privaloma**).
3. Spauskite **Pasirinkti**. Pavadinimas įrašomas į lauką **Montavimo taškas**.

![Serverio kortelė su Įjungti NTRIP klientą, serverio adresu, prievadu 2101, montavimo taško lauku, mygtuku Naršyti montavimo taškus ir Naudoti TLS (HTTPS)](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Serverio kortelė. Naršyti montavimo taškus, šalia lauko Montavimo taškas, atveria montavimo taškų sąrašą.*

## 3. Padėties siuntimas (VRS ir artimiausio montavimo taško serveriai)

VRS ir artimiausio montavimo taško serveriai sudaro pataisas jūsų vietai, todėl jiems reikia jūsų padėties kaip NMEA GGA sakinio.

1. Palikite įjungtą **Siųsti GGA į viršų** (numatytasis) su **Siuntimo intervalas (sekundėmis)** 10.
2. Palikite **Padėties šaltinis** nustatytą į **Tiesioginė padėtis iš skrydžio valdiklio**.
3. Taip pat įveskite **Platuma**, **Ilguma** ir **Aukštis (m)** rankinės padėties skiltyje. UAVcast-Pro naudoja ją, kol skrydžio valdiklis nenustato GPS padėties.

Vienai fiksuotai bazinei stočiai GGA nepakenks, bet ją galite išjungti.

## 4. Srauto paleidimas

Įjunkite **Įjungti NTRIP klientą**. Per kelias sekundes būsenos skydelyje turėtų matytis:

1. **Būsena**: **Siunčiamos pataisos**, o **Serverio atsakas** toks kaip `ICY 200 OK`.
2. **Perduota RTCM pranešimų** didėja, o **Paskutinis RTCM kadras** – *ką tik*.
3. **Naujausių pranešimų tipai** su jūsų palydovų sistemomis, pavyzdžiui, 1005, 1077, 1087, 1097.
4. RTK fiksavimo ženklelis pereina nuo **3D padėtis** į **RTK Float**, o paskui į **RTK Fixed** atviroje erdvėje.

![Skirtukas NTRIP / RTK su būsenos skydeliu, rodančiu Išjungta ir nulinius skaitiklius, ir GPS kokybės kortele su Nėra fiksavimo](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Būsenos skydelis ir GPS kokybės kortelė prieš serverio nustatymą (Išjungta, nėra GPS fiksavimo). Kai pataisos pradeda tekėti, stebėkite šiuos laukus.*

Kortelė **GPS kokybė** rodo imtuvo pranešamą tikslumą ir išmatuotą **Padėties stabilumas (1σ)**, kuris nesiremia paties imtuvo įvertinimu. Valdymo skydelyje būsena rodoma skiltyje **RTK pataisos**, o fiksavimo tipas – skiltyje **GPS**.

## Parengtos nuostatos

```text
Serverio adresas   rtk2go.com
Prievadas          2101
TLS                išjungta
Naudotojo vardas   you@example.com
Slaptažodis        (tuščia)
Montavimo taškas   artimiausias iš sąrašo Naršyti montavimo taškus
```

```text
Serverio adresas   tiekėjo serverio vardas
Prievadas          2101 (kartais 2102 arba 443)
TLS                kaip nurodo tiekėjas
Naudotojo vardas   tiekėjo paskyra
Slaptažodis        tiekėjo slaptažodis
Montavimo taškas   tiekėjo VRS montavimo taškas
GGA į viršų        įjungta, 10 s, tiesioginė padėtis iš skrydžio valdiklio
```

## Verta žinoti

- Pataisos keliauja tuo pačiu MAVLink ryšiu kaip ir telemetrija, todėl skrydžio valdiklio ryšys turi veikti.
- Po trumpo interneto nutrūkimo pataisos atsinaujina per kelias sekundes. Jei serveris nutyla, UAVcast-Pro prisijungia iš naujo pats.
- Tikslumas mažėja didėjant atstumui iki bazinės stoties. Pasirinkite artimiausią montavimo tašką arba naudokite VRS paslaugą.

## Trikčių šalinimas

Jei įstrigo būsenoje **Jungiamasi**, gaunamas `401` atsakas, nėra RTCM duomenų arba nėra RTK fiksavimo: [RTK pataisos nepasiekia](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/). Visi šio puslapio nustatymai aprašyti [NTRIP / RTK](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/lt/guides/rtk-ntrip-caster/

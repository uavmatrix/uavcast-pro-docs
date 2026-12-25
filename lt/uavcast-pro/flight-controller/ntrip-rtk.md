# NTRIP / RTK pataisos

> Siųskite RTCM3 pataisas iš NTRIP serverio per 4G/LTE į skrydžio valdiklį, kad gautumėte RTK Fixed padėtį. Serverio, montavimo taško, VRS ir GGA nustatymai.

UAVcast-Pro turi įmontuotą NTRIP klientą. Jis prisijungia prie NTRIP v1 arba v2 serverio per drono interneto ryšį, gauna RTCM3 pataisas ir perduoda jas skrydžio valdikliui kaip MAVLink `GPS_RTCM_DATA`. Tai daroma taip, kaip Mission Planner funkcija „Inject GPS“, tik ją atlieka pats dronas. Antžeminės ar bazinės stoties vietoje nereikia. Atidarykite ją **Skrydžio valdiklis → NTRIP / RTK**.

## Prieš pradedant

- GPS su RTK palaikymu skrydžio valdiklyje: kelių dažnių, nešiklio fazės imtuvas, pavyzdžiui, u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ ar Septentrio Mosaic. Paprastas M8/M10 GPS pataisų ignoruoja.
- NTRIP serverio paskyra: nacionalinis CORS tinklas, komercinė paslauga (Trimble, Hexagon, Topcon ir kiti) arba [RTK2go](http://rtk2go.com/). Reikia serverio adreso, prievado, montavimo taško ir dažniausiai naudotojo vardo bei slaptažodžio.
- Internetas drone ir prijungtas skrydžio valdiklis.

## Nustatykite NTRIP klientą

1. Eikite į **Skrydžio valdiklis → NTRIP / RTK**.
2. Skiltyje **Serveris** įveskite **Serverio adresas** (pavyzdžiui, `ntrip.example.com`) ir **Prievadas** (`2101` daugumai serverių).
3. Skiltyje **Autentifikacija** įveskite **Naudotojo vardas** ir **Slaptažodis**. Pasirinkite **Patikrinti ryšį**, kad juos patikrintumėte: *Serveris priėmė prisijungimo duomenis.*
4. Pasirinkite **Naršyti montavimo taškus**, pasirinkite artimiausią sąraše ir pasirinkite **Pasirinkti**. Arba įveskite jį lauke **Montavimo taškas**.
5. Jei montavimo taškas yra VRS ar „artimiausios bazės“ srautas (stulpelyje **NMEA** rašoma **Privaloma**), palikite įjungtą **Siųsti GGA į viršų**.
6. Įjunkite **Įjungti NTRIP klientą**.

Kortelė **Būsena** pakeičiama į **Siunčiamos pataisos** ir rodo **Iš viso gauta**, **Pralaidumas**, **Paskutinis RTCM kadras** ir **Naujausių pranešimų tipai**. Esant giedram dangui, **Skrydžio valdiklio RTK fiksacija** pereina nuo **3D padėtis** į **RTK float**, o paskui į **RTK fixed**, paprastai per minutę ar dvi.

![NTRIP / RTK skirtukas: būsenos skydelis rodo Išjungta ir nulinius skaitiklius bei GPS kokybės kortelę](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Skrydžio valdiklis → NTRIP / RTK prieš nustatant serverį: būsena Išjungta, skaitikliai nuliniai ir fiksacijos nėra.*

## Nustatymų aprašas

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Įjungti NTRIP klientą** | Išjungta | Įjungta, išjungta |  |
| **Serverio adresas** | tuščia | pagrindinio kompiuterio pavadinimas arba IP | Privaloma. |
| **Prievadas** | `2101` | 1–65535 | Kai kurie TLS serveriai naudoja 2102 arba 443. |
| **Montavimo taškas** | tuščia | serverio montavimo taško pavadinimas | Privaloma. Naudokite **Naršyti montavimo taškus**, kad perskaitytumėte serverio šaltinių lentelę. |
| **Naudoti TLS (HTTPS)** | Išjungta | Įjungta, išjungta | Serveriams, kurie reikalauja TLS. Dauguma viešųjų serverių naudoja paprastą TCP. |
| **Naudotojo vardas** / **Slaptažodis** | tuščia |  | Palikite tuščią anoniminiams serveriams. RTK2go kaip naudotojo vardą reikia tikro el. pašto adreso, o slaptažodžio nereikia. |
| **Siųsti GGA į viršų** | Įjungta | Įjungta, išjungta | Siunčia jūsų padėtį kaip NMEA `$GPGGA`, kad VRS ir artimiausio montavimo taško serveriai galėtų sugeneruoti pataisas jūsų vietai. |
| **Siuntimo intervalas (sekundėmis)** | `10` | sekundės | Kaip dažnai siunčiama GGA. |
| **Padėties šaltinis** | **Tiesioginė padėtis iš skrydžio valdiklio** | **Tiesioginė padėtis iš skrydžio valdiklio**, **Fiksuota rankinė padėtis** |  |
| **Platuma** / **Ilguma** / **Aukštis (m)** | `0` |  | Rankinė padėtis. Naudojama ir kaip atsarginė, kol skrydžio valdiklis neturi GPS fiksacijos. |

## Skaitykite GPS kokybės kortelę

**GPS kokybė** rodo gyvą fiksaciją iš skrydžio valdiklio ir matavimą, kuris nepriklauso nuo paties imtuvo įvertinimo:

- **Fiksacijos tipas** ir **Palydovai**.
- **Horizontalus tikslumas** ir **Vertikalus tikslumas**: paties imtuvo įvertinimas.
- **Padėties stabilumas (1σ)**: kiek padėtis iš tikrųjų juda, kai dronas stovi, matuojama per trumpą laiko langą. Skrydžio metu rodoma **Juda**.
- **Paskutinė pataisa**: laikas nuo paskutinio perduoto RTCM kadro. Jei jis nuolat auga, pataisos nutrūko.

Jei matote **Imtuvas neteikia RTK būsenos**, skrydžio valdiklis niekada nepranešė RTK būsenos. Dažniausiai GPS nepalaiko RTK. Pataisos vis tiek perduodamos.

## Per mobilųjį ryšį

Pataisos yra mažos (paprastai 1–5 kbit/s), todėl lengvai telpa šalia telemetrijos ir vaizdo. Po trumpo interneto nutrūkimo klientas prisijungia iš naujo per kelias sekundes. Serverio ryšys, kuris tyli, aptinkamas per 15 sekundžių ir atidaromas iš naujo.

[Valdymo skydelis](https://docs.uavmatrix.com/lt/uavcast-pro/dashboard/) rodo kliento būseną eilutėje **RTK pataisos**.

## Trikčių šalinimas

| Simptomas | Patikrinkite |
| --- | --- |
| Būsena **Klaida**, **Serverio atsakas** rodo `401` | Neteisingas naudotojo vardas ar slaptažodis arba paskyra neturi leidimo šiam montavimo taškui. |
| **Prisijungta**, bet nėra RTCM kadrų | Montavimo taškui reikia GGA. Įjunkite **Siųsti GGA į viršų** ir įsitikinkite, kad skrydžio valdiklis turi 3D fiksaciją, arba nustatykite rankinę padėtį. |
| RTCM ateina, bet fiksacija lieka **3D padėtis** | GPS nepalaiko RTK arba montavimo taško GNSS sistemos nesutampa su jūsų imtuvu. Patikrinkite stulpelį **GNSS** šaltinių sąraše. |
| **RTK float**, niekada **RTK fixed** | Bazė per toli (siekite mažiau nei 20–30 km), prastas dangaus matomumas arba daugiakryptis sklidimas. Pabandykite artimesnį montavimo tašką. |

**NTRIP paslaugos žurnalas** puslapio apačioje rodo kiekvieną prisijungimą, pakartotinį prisijungimą ir serverio atsakymą.

Daugiau patikrinimų: [RTK pataisos neateina](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/ntrip-rtk/

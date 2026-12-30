# NTRIP RTK pataisos nepasiekia

> NTRIP įstrigo būsenoje Jungiamasi, RTCM neperduodama arba nėra RTK fixed? Patikrinkite serverio adresą, prievadą, mountpoint, prisijungimo duomenis, GGA ir GPS imtuvą.

Skiltyje **Skrydžio valdiklis → NTRIP / RTK** būsena nepasiekia **Siunčiamos pataisos**, **Perduota RTCM pranešimų** lieka nulis arba pataisos ateina, bet skrydžio valdiklis niekada neperžengia **3D padėtis** ar **RTK float** būsenos.

Grandinę sudaro keturios grandys: internetas → serveris → UAVcast-Pro → skrydžio valdiklis → GPS imtuvas. Raskite pirmąją, kuri nutrūksta.

![Skirtuke NTRIP / RTK: būsenos skydelis, skaitikliai, serverio atsakymo eilutė ir GPS kokybės kortelė](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Skrydžio valdiklis → NTRIP / RTK, kai serveris nesukonfigūruotas: būsena Išjungta, skaitikliai nuliniai, o Serverio atsakymas tuščias. Sveikas ryšys: Siunčiamos pataisos, 200 serverio atsakymas ir augantys skaitikliai.*

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Būsena Jungiamasi arba Klaida, serverio atsakymo nėra | Neteisingas adresas ar prievadas, TLS neatitikimas arba nėra interneto | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Serverio atsakymas 401 Unauthorized | Neteisingas naudotojo vardas, slaptažodis ar mountpoint | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Žurnale rašoma, kad serveris grąžino sourcetable | Mountpoint pavadinimas neteisingas | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Prisijungta, bet RTCM duomenų nėra, jungiamasi iš naujo kas kelias sekundes | Serveriui pirmiausia reikia GGA padėties | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM perduodama, bet padėtis lieka 3D padėtis | Nutrūkęs skrydžio valdiklio ryšys arba imtuvas nepalaiko RTK | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, bet niekada RTK fixed | Dangaus matomumas, atstumas iki bazinės stoties ar laikas | [Patikra 5](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## 1 patikra: pasiekite serverį

1. Patikrinkite **Serverio adresas** ir **Prievadas**. Dauguma viešų serverių naudoja paprastą TCP prievadą `2101`.
2. **Naudoti TLS (HTTPS)** turi atitikti serverį. Komerciniai serveriai (Trimble, Hexagon, Topcon ir kiti) dažnai reikalauja TLS, paprastai vis dar prievade 2101, kartais 2102 ar 443. Viešieji serveriai paprastai TLS nenaudoja.
3. Įsitikinkite, kad dronas turi internetą. **Valdymo skydelis → Mobilusis ryšys** turėtų būti prijungtas. Jei ne, žr. [4G modemas prijungtas, bet interneto nėra](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/).
4. Kai kurie mobiliojo ryšio planai blokuoja neįprastus išeinančius prievadus. Jei serveris siūlo prievadą 443, išbandykite jį.

## 2 patikra: prisijungimo duomenys ir mountpoint

1. Paspauskite **Patikrinti ryšį**. Pranešimas **Serveris priėmė prisijungimo duomenis.** reiškia, kad naudotojo vardas ir slaptažodis teisingi.
2. Serveriui rtk2go.com kaip **Naudotojo vardas** naudokite tikrą el. pašto adresą, o **Slaptažodis** palikite tuščią.
3. Paspauskite **Naršyti montavimo taškus** ir pasirinkite mountpoint iš sąrašo, o ne rašykite pavadinimą ranka. Pirmenybę teikite tam, kuris arti jūsų skraidymo vietos.

Jei serveris vietoj duomenų atsako savo sourcetable, NTRIP žurnale rodoma *caster returned sourcetable — check mountpoint*. Mountpoint pavadinimas neteisingas arba jau nebeegzistuoja.

## 3 patikra: siųskite GGA į viršų

VRS ir artimiausio mountpoint serveriai pataisas siunčia tik tada, kai žino, kur jūs esate. Mountpoint naršyklės stulpelyje **NMEA** tiems mountpoint rodoma **Privaloma**.

1. Įjunkite **Siųsti GGA į viršų** (pagal numatytuosius nustatymus įjungta). **Siuntimo intervalas (sekundėmis)** pagal numatytuosius nustatymus yra 10.
2. **Padėties šaltinis**: skrydžio metu tinka **Tiesioginė padėtis iš skrydžio valdiklio**. Kol skrydžio valdiklis nepraneša GPS fiksacijos, UAVcast-Pro naudoja **Fiksuota rankinė padėtis**, todėl bandymams ant stendo įveskite platumą ir ilgumą netoli jūsų.
3. Stebėkite, kaip atsinaujina **Paskutinis išsiųstas GGA**.

Kai serveris nutyla, UAVcast-Pro pats prisijungia iš naujo, o žurnale rodoma *no data from caster for …s — reconnecting*. Po trumpo interneto nutrūkimo pataisos atsinaujina per kelias sekundes.

## 4 patikra: nuo UAVcast-Pro iki imtuvo

Pataisos pasiekia GPS per skrydžio valdiklio ryšį kaip MAVLink `GPS_RTCM_DATA`.

1. Skrydžio valdiklis turi būti **Prisijungta** skiltyje **Skrydžio valdiklis → Ryšys**. Jei ne, žr. [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/).
2. Pažiūrėkite į kortelę **GPS kokybė**. **Imtuvas neteikia RTK būsenos** reiškia, kad skrydžio valdiklis niekada nepranešė RTK būsenos. Prijungtas GPS dažniausiai nepalaiko RTK: RTK reikalauja nešlio fazės RTK imtuvo, pavyzdžiui, u-blox F9P, Here3+ ar Septentrio Mosaic. Įprastas M8N ar M10 navigacijos modulis RTK neveikia.
3. **Naujausių pranešimų tipai** turėtų apimti jūsų imtuvo naudojamas konstelacijas (pavyzdžiui, 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) ir bazinės stoties padėties pranešimą (1005 ar 1006).

## 5 patikra: RTK float, bet niekada ne RTK fixed

- Duokite antenai atvirą dangų. Medžiai, pastatai ir paties drono elektronika sukelia daugiakryptį sklidimą ir triukšmą.
- Palaukite. Šaltas startas gali trukti minutę ar dvi net esant geroms sąlygoms.
- Pasirinkite artimesnę bazinę stotį. Tikslumas ir fiksacijos tikimybė mažėja didėjant atstumui iki bazinės stoties.
- **Paskutinė pataisa** skiltyje **GPS kokybė** turėtų likti kelių sekundžių. Jei ji auga, pataisos ryšyje praranda duomenis.

## Problema išlieka

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **NTRIP klientas** ir siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kartu su savo pataisų paslaugos teikėju ir GPS modeliu. Visas sąrankos aprašymas: [RTK nustatymas su NTRIP serveriu](https://docs.uavmatrix.com/lt/guides/rtk-ntrip-caster/).

Susiję: [NTRIP / RTK nustatymai](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/

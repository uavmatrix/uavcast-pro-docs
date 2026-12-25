# Valdymo skydelis

> Skaitykite UAVcast-Pro valdymo skydelį, kad patikrintumėte skrydžio valdiklį, GPS, akumuliatorių, antžeminės stoties ryšį, mobilųjį ryšį, VPN, RTK, vaizdą ir Raspberry Pi maitinimą, temperatūrą ir sulėtinimą.

Valdymo skydelis yra borto kompiuterio prieškrydžio kontrolinis sąrašas. Viena būsenos kortelė parodo, ar skrydžio valdiklis, GPS, akumuliatorius, antžeminės stoties ryšys, modemas, VPN, RTK, vaizdas ir maitinimo šaltinis yra sveiki, su santrauka, pavyzdžiui, *Visos sistemos veikia įprastai* arba *2 problemos*. Žemiau rasite sistemos informaciją, tinklo srautą, atmintį ir saugyklą. Atidarykite **Valdymo skydelis** šoninėje juostoje.

![UAVcast-Pro valdymo skydelis: būsenos kortelė rodo 2 problemas, sistemos informacija su temperatūra ir tinklo srauto diagrama](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Valdymo skydelis stende: dvi problemos (nėra GPS fiksacijos, VPN neprijungtas), sistemos informacija ir tinklo srautas.*

## Būsenos kortelė

Kortelėje yra trys grupės. Kiekvienoje eilutėje yra spalvotas taškas: žalia – viskas gerai, gelsva – įspėjimas, raudona – problema.

| Eilutė | Pavyzdinės reikšmės | Ką daryti, jei ne žalia |
| --- | --- | --- |
| **Skrydžio valdiklis** | *Armuota*, *Disarmuota*, *Ryšys sustabdytas*, *Jungiamasi…* | Žr. [Skrydžio valdiklis](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/). |
| **GPS** | *3D padėtis · 14 palydovų*, *RTK fixed*, *Nėra fiksacijos*, *GPS nėra* | Palaukite fiksacijos lauke arba patikrinkite GPS laidus. |
| **Akumuliatorius** | įtampa ir procentai | Pakraukite arba patikrinkite skrydžio valdiklio akumuliatoriaus stebėjimo sąranką. |
| **Antžeminė stotis** | *Siunčiama į 2 · 16 paketų/s*, *Nesiunčiama*, *1 nustatytas · laukiama skrydžio valdiklio*, *Nenustatyta* | Žr. [Antžeminės valdymo stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/). |
| **Mobilusis ryšys** | operatorius ir signalas, *Modemas nerastas* | Žr. [Mobiliojo ryšio modemas](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Prisijungta*, *Neprisijungta*, *Išjungta* | Žr. [VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/). |
| **RTK pataisos** | *Jungiamasi…*, *Klaida – patikrinkite nustatymus*, *Išjungta* | Žr. [NTRIP / RTK](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Vaizdas** | *Veikia*, *Sustabdyta*, *Išjungta* | Žr. [Kamera](https://docs.uavmatrix.com/lt/uavcast-pro/camera/). |
| **Dinaminis DNS** | *Veikia*, *Išjungta* | Žr. [Dinaminis DNS](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/dynamic-dns/). |
| **Maitinimo šaltinis** | *Stabilus*, *Įtampa per žema – naudokite galingesnį maitinimo šaltinį*, *Sulėtinta (dėl karščio ar maitinimo)*, *Įtampa nukrito nuo paleidimo* | Žr. [Galia ir temperatūra](https://docs.uavmatrix.com/lt/uavcast-pro/dashboard/#power-and-temperature). |

*Tarnyba nepavyko – paleidžiama iš naujo* bet kurioje eilutėje reiškia, kad paslauga nulūžo ir yra paleidžiama iš naujo automatiškai. Jei tai nesiliauja, atsisiųskite žurnalus iš **Programa → Žurnalavimas**.

## Galia ir temperatūra

Raspberry Pi **Sistemos informacija** rodo **Galia**, **Procesoriaus sulėtinimas** ir **Temperatūra**:

- **Įtampa per žema – naudokite galingesnį maitinimo šaltinį**: Pi šiuo metu turi per žemą įtampą. Tai sukelia USB atstatymus, todėl modemas ar skrydžio valdiklis gali atsijungti. Prieš skrydį ištaisykite maitinimo šaltinį.
- **Įtampa nukrito nuo paleidimo**: tai įvyko kada nors nuo įkrovimo. Dažnai sukelia modemo perdavimo smailės.
- **Sulėtinta (dėl karščio ar maitinimo)**: procesorius sulėtintas. Pirmiausia kenčia vaizdo kodavimas. Įrenkite radiatorių ar oro srautą arba ištaisykite maitinimo šaltinį.

Temperatūros juosta tampa raudona, kai Pi priartėja prie sulėtinimo ribos.

## Kitos kortelės

| Kortelė | Rodo |
| --- | --- |
| **Sistemos informacija** | **Operacinė sistema**, **Aparatinis** (CPU ir branduoliai), **Veikimo laikas**, maitinimą ir **Temperatūra**. |
| **Tinklo srautas** | Gautų ir perduotų duomenų sumas bei greičius pagal sąsają. Pasirinkite nuo **Paskutiniai 50** iki **Paskutiniai 1000** mėginių. Patogu patikrinti, kiek vaizdas naudoja modemo ryšiui. |
| **Atminties naudojimas** | **Iš viso**, **Sunaudota** ir **Laisvai**. Duomenys renkami kas 10 sekundžių. |
| **Atmintis** | **Iš viso**, **Sunaudota** ir **Laisvai** kiekvienai skaidiniui. |

Diagramoms reikia kelių minučių duomenų po įkrovimo, kol jos ką nors parodys.

## Apžvalginis turas

Pirmą kartą atidarę žiniatinklio sąsają, pamatysite pasiūlymą: apžvalginis turas supažindins su pagrindiniais puslapiais. Galite pasirinkti **Praleisti turą** arba **Daugiau nerodyti**. Iš naujo jį galite paleisti per **Programa → Nustatymai → Apžvalginis turas**.

Maitinimo problemos išsamiai: [Per žema įtampa ir sulėtinimas](https://docs.uavmatrix.com/lt/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/dashboard/

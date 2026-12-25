# Drono duomenys

> Drono puslapyje programoje Fleet Manager rodoma gyva telemetrija ir borto kompiuterio būklė, SSH terminalas ir MAVLink žurnalas, galima paleisti iš naujo arba pašalinti droną.

Kiekvienas dronas turi savo puslapį. Jį atidarykite mygtuku **Išsamiau** ant [Parko](https://docs.uavmatrix.com/lt/fleet-manager/fleet/) kortelės, iš suvestinės arba mygtuku **Peržiūrėti droną** susiejimo pabaigoje.

Antraštėje rodomas pavadinimas, gyvas būsenos ženklelis, **Reikia susieti iš naujo**, jei reikia, organizacija, įrenginio **ID** ir **Paskutinį kartą matytas**. Savininkams ir administratoriams taip pat rodomi **Pervadinti** ir **Pašalinti**.

Puslapyje yra keturi skirtukai: **Apžvalga**, **Terminalas**, **Žurnalai** ir **Veiksmai**.

## Apžvalga

Gyvi duomenys, rodomi naršyklėje iš karto, kai gaunami.

![Drono duomenų skirtukas Apžvalga su kortele UAVcast programa ir kortele MAVLink / skrydžio valdiklis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Apžvalgos skirtukas armuotam VTOL orlaiviui AUTO režime: kortelėje UAVcast programa rodomos CPU temp., CPU, Atmintis ir Diskas, o kortelėje MAVLink / skrydžio valdiklis rodomi akumuliatorius, GPS, aukštis ir kursas.*

**UAVcast programa** aprašo borto kompiuterį: ryšio būseną (**Prisijungta**, **Laukiama duomenų...** arba **Jungiamasi...**), **Kompiuterio vardas**, **Veikimo laikas**, **CPU temp.**, **CPU**, **Atmintis** ir **Diskas** (naudojimas), UAVcast-Pro paslaugas ir jų būseną bei drono tinklo adresus (LAN ir VPN). Čia taip pat yra mygtukai [atidaryti UAVcast-Pro nuotoliniu būdu](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-uavcast/): **Atidaryti per tarpinį serverį** ir, kai dronas yra VPN, **Atidaryti per VPN**.

**MAVLink / skrydžio valdiklis** rodo, ką praneša skrydžio valdiklis: **ARMUOTA** arba **DISARMUOTA**, žymas **FAILSAFE** ir **GCS FAILSAFE**, **Akumuliatorius**, **GPS** (palydovai ir fiksacija), **Aukštis** ir **Kursas**.

> **Karštomis dienomis stebėkite CPU temp.**
>
> Įkaitusi Raspberry Pi sulėtėja, o pirmasis nukenčia vaizdas. Jei per skrydį **CPU temp.** kyla, žr. [Per žema įtampa ir droseliavimas](https://docs.uavmatrix.com/lt/troubleshooting/undervoltage-and-throttling/).

### Prijungtos antžeminės stotys

Po kortelėmis **Prijungtos antžeminės stotys** rodomos antžeminės stotys, kurios priima šio drono srautus, su jungikliais **Vaizdas** ir **Telemetrija** bei mygtukais **Pauzė** / **Tęsti**. **Pridėti GCS** (savininkams ir administratoriams) prie šio drono priskiria kitą antžeminę stotį. Sukuriamas toks pat srautų priskyrimas kaip ir **Tinklas → Srautų priskyrimai**, su kitais laisvais tos antžeminės stoties prievadais, o naujas paskirties adresas siunčiamas dronui. Žr. [Srautų priskyrimai](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/).

## Terminalas

SSH sesija naršyklėje su borto kompiuteriu per šifruotą Fleet Manager ryšį. Prievadų peradresavimo ir VPN nereikia. Tik savininkams ir administratoriams. Dronas turi būti prisijungęs.

Pasirinkite **Prisijungti**, kad atidarytumėte apvalkalą. Greitųjų komandų mygtukai atlieka dažniausius patikrinimus: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` ir `ps aux`. **Atsijungti** uždaro sesiją.

![Terminalo skirtukas su SSH sesija, rodanti df -h išvestį ir greitųjų komandų mygtukus](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Terminalo skirtukas, prijungtas prie lauko drono, po df -h greitosios komandos vykdymo.*

> **Tai tiesioginis apvalkalas orlaivyje**
>
> Terminalas yra tikras apvalkalas borto kompiuteryje. Paleidus iš naujo paslaugas ar tinklą, kol dronas ore, gali nutrūkti telemetrija ir vaizdas. Naudokite jį ant žemės, nebent žinote, ką daro komanda.

## Žurnalai

Gyvas drono Fleet Manager siunčiamų telemetrijos ir heartbeat žinučių rodinys su filtrais **Telemetrija** ir **Heartbeat**, **Automatinė slinktis**, **Pauzė** ir išvalymas. **Atsisiųsti žurnalus** įrašo ekrane matomą turinį į tekstinį failą (`mavlink-log-<id>-<time>.txt`). Tai naudinga, kai siunčiate jį palaikymo tarnybai el. laišku su bilieto numeriu (prie bilietų galima pridėti tik paveikslėlį).

Tai gyvas žurnalas, o ne skrydžių žurnalų archyvas. Fleet Manager telemetriją saugo [skrydžių istorijai](https://docs.uavmatrix.com/lt/fleet-manager/map/flight-history/), bet DataFlash ar `.tlog` failų nesaugo ir neeksportuoja. Tie failai lieka skrydžio valdiklyje ir jūsų antžeminės stoties programinėje įrangoje.

![Žurnalų skirtukas su slenkančiu telemetrijos ir heartbeat įrašų sąrašu bei jungikliais Telemetrija, Heartbeat ir Automatinė slinktis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Žurnalų skirtukas, rodantis TELEMETRY ir HEARTBEAT įrašus, su įjungtais Telemetrija, Heartbeat ir Automatinė slinktis.*

## Veiksmai

**Sistemos veiksmai** turi **Paleisti iš naujo** (iš naujo paleidžia borto kompiuterį) ir **Išjungti** (išjungia borto kompiuterį). Abiem atvejais dronas turi būti prisijungęs. Patvirtinimui įveskite veiksmo pavadinimą.

Šie veiksmai veikia tik borto kompiuterį, o ne skrydžio valdiklį. Išjungimo nuotoliniu būdu atšaukti negalima: kas nors turi drone išjungti ir vėl įjungti maitinimą.

![Veiksmų skirtukas su kortele Sistemos veiksmai ir mygtukais Paleisti iš naujo ir Išjungti](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Veiksmų skirtukas su atidarytu langu Patvirtinkite paleidimą iš naujo, kuriame prašoma įvesti „reboot“, kad patvirtintumėte.*

## Pervadinimas

Pasirinkite **Pervadinti**, naują pavadinimą įveskite lange **Redaguoti droną** ir įrašykite. Pavadinimas sinchronizuojamas su UAVcast-Pro, kai dronas prisijungęs.

## Pašalinimas

**Pašalinti** ištrina droną iš organizacijos ir jį atsieja. Žr. [Drono susiejimas iš naujo, pašalinimas ar perkėlimas](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/lt/fleet-manager/fleet/uav-details/

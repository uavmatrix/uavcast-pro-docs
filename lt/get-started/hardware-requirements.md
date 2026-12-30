# Aparatinės įrangos reikalavimai

> Kurie Raspberry Pi ar Linux kompiuteriai, skrydžio valdikliai, kameros ir 4G/LTE modemai tinka UAVcast-Pro, taip pat laidų jungimo, maitinimo ir atminties reikalavimai.

UAVcast-Pro veikia 64 bitų Linux borto kompiuteryje, prijungtame prie bet kurio MAVLink skrydžio valdiklio (ArduPilot arba PX4). Vaizdui pridėkite kamerą, o skrydžiams už Wi-Fi ribų – 4G/LTE modemą. Dažniausiai naudojama konfigūracija – Raspberry Pi 4 arba 5 su Pi kamera ir USB modemu.

## Borto kompiuteris

UAVcast-Pro įdiegiamas bet kurioje **64 bitų** Linux plokštėje ar kompiuteryje su **arm64** arba **amd64 (x86-64)** procesoriumi, kuriame veikia Raspberry Pi OS, Debian arba Ubuntu. 32 bitų sistemos (`armv7l`, `i686`) nepalaikomos.

| Plokštė | Būsena | Pastabos |
| --- | --- | --- |
| Raspberry Pi 5 | Palaikoma | Aparatinio H.264 kodavimo nėra. Vaizdas koduojamas programiškai, todėl esant didelei skiriamajai gebai ar dviem srautams stebėkite rodmenį **Sistemos apkrova** puslapyje Kamera. |
| Raspberry Pi 4 | Palaikoma, rekomenduojama | Geras procesoriaus, energijos sąnaudų ir kainos balansas. 2 GB RAM ar daugiau. |
| Raspberry Pi 3 / 3B+ | Palaikoma | Tinka telemetrijai ir vienam 720p srautui. Diegimas trunka apie 30 minučių. |
| Raspberry Pi Zero 2 W | Palaikoma | Mažiausia ir lengviausia. Diegimas trunka apie 30 minučių; vaizdą laikykite kukliu. |
| Raspberry Pi Compute Module 3+/4 | Palaikoma | Tas pats, kas atitinkamas Pi modelis. |
| NVIDIA Jetson, Orange Pi, Banana Pi ir kitos arm64 plokštės | Palaikoma | Naudokite gamintojo 64 bitų Ubuntu ar Debian atvaizdį. UAVcast-Pro atpažįsta šias plokštes ir siūlo jų nuosekliuosius prievadus skrydžio valdikliui. Naudokite USB kamerą, nes CSI kameroms reikalinga Raspberry Pi plokštė. |
| x86-64 PC (Intel NUC, mini PC, nešiojamasis kompiuteris) | Palaikoma | Naudojama amd64 versija. USB nuoseklieji adapteriai atsiranda kaip `/dev/ttyUSB*` arba `/dev/ttyACM*`. |

Architektūrą patikrinkite plokštėje paleisdami `uname -m`. Turi pasirodyti `aarch64` arba `x86_64`.

> **Ne Raspberry Pi arm64 plokštės**
>
> Jetson, Orange Pi, Banana Pi ir kitoms arm64 plokštėms, kurios nėra Raspberry Pi, reikalinga UAVcast-Pro 6.5.3 ar naujesnė versija. Senesnės diegimo programos jose sustoja su pranešimu *Device is not a Raspberry Pi*.

### Atmintis

- **Šakniniame diske turi būti bent 500 MB laisvos vietos**, kitaip diegimo programa sustos. Praktiškai mažiausia – 8 GB ar didesnė kortelė; jei dronas įrašo vaizdą, naudokite 32 GB ar didesnę.
- Naudokite kokybišką A1 arba A2 klasės microSD kortelę arba paleiskite sistemą iš SSD. Įrašai gali būti saugomi ir USB diske ar SSD (žr. [Įrašai](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/)).

> **Licencija susieta su atminties įrenginiu**
>
> UAVcast-Pro įrenginį identifikuoja pagal procesoriaus serijos numerį ir įkrovimo disko (SD kortelės ar SSD) serijos numerį. Perkėlus į naują SD kortelę, įrenginys laikomas nauju. Pirmiausia išregistruokite seną. Žr. [Licencijos perkėlimas į naują aparatinę įrangą](https://docs.uavmatrix.com/lt/get-started/license-activation/#move-to-new-hardware).

### Maitinimas

Raspberry Pi reikia stabilios **5,1 V** įtampos, kuri aprūpintų patį Pi ir viską, kas prijungta prie jo USB prievadų. 4G modemas siųsdamas gali sunaudoti gerokai daugiau nei 500 mA, o USB kamera – dar daugiau.

- Maitinkite Pi iš atskiro 5 V BEC ar stabilizatoriaus, pritaikyto visai apkrovai. Skrydžio valdiklio TELEM ar USB prievadas Pi maitinti negali.
- Jei modemas sukelia Pi įtampos kritimą, maitinkite modemą iš maitinamo USB šakotuvo arba atskiro 5 V šaltinio.
- Patikrinkite eilutę **Maitinimo šaltinis** [Suvestinėje](https://docs.uavmatrix.com/lt/uavcast-pro/dashboard/). *Įtampa per žema – naudokite galingesnį maitinimo šaltinį* reiškia, kad Pi šiuo metu turi per žemą įtampą. *Sulėtinta (dėl karščio ar maitinimo)* reiškia, kad procesorius lėtinamas.

## Skrydžio valdiklis

UAVcast-Pro veikia su **bet kuriuo MAVLink skrydžio valdikliu**: ArduPilot (Copter, Plane, Rover, Sub) ir PX4, Pixhawk bei Cube šeimų, Matek, Holybro, CUAV, mRo ir daugumos kitų plokščių. Rekomenduojamas MAVLink 2.

Skrydžio režimų pavadinimai ir režimų mygtukai (skrydžio žemėlapyje ir Fleet Manager) naudoja ArduPilot režimus, skirtus Copter, Plane, Rover ir Sub. Su PX4 skrydžio valdikliu telemetrija, vaizdas, siuntimas antžeminėms stotims, žemėlapis ir HUD veikia taip pat; PX4 skrydžio režimus keiskite antžeminėje stotyje.

Prijunkite jį vienu iš dviejų būdų:

| Ryšys | Laidų sujungimas | Kada naudoti |
| --- | --- | --- |
| **USB** | USB kabelis iš skrydžio valdiklio USB prievado į borto kompiuterį. | Paprasčiausias būdas. Perdavimo spartos nustatyti nereikia. Naudokite trumpą, kokybišką duomenų kabelį. |
| **UART / Serial** | TELEM prievado TX → kompiuterio RX, RX → kompiuterio TX, GND → GND. Arba USB–nuoseklusis (FTDI) kabelis. | Kai USB prievadas naudojamas kitam tikslui arba norint tvarkingesnio montavimo. Tame prievade įjunkite MAVLink: `SERIALx_PROTOCOL = 2` (MAVLink2) ArduPilot, `MAV_x_CONFIG` PX4. |

**Tik Raspberry Pi:** GPIO UART yra `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Diegimo programa jį atlaisvina skrydžio valdikliui: išjungia nuoseklaus prisijungimo konsolę, o Pi 3, 4 ir Zero 2 W – perkelia Bluetooth nuo UART. Niekada nejunkite skrydžio valdiklio 5 V kontakto prie Pi, jei abu turi atskirus maitinimo šaltinius.

Kitose plokštėse naudokite plokštės UART (pavyzdžiui, `ttyTHS*` Jetson, `ttyS*` Orange Pi) arba USB–nuoseklųjį adapterį.

| Skrydžio valdiklio TELEM prievadas | Raspberry Pi GPIO jungtis |
| --- | --- |
| TX | GPIO 15 (RXD), 10 kontaktas |
| RX | GPIO 14 (TXD), 8 kontaktas |
| GND | GND, pavyzdžiui, 6 kontaktas |

TX visada jungiamas prie RX. TELEM prievado 5 V kontakto nejunkite.

UAVcast-Pro pats suranda prievadą ir perdavimo spartą. Žr. [Skrydžio valdiklio prijungimas](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/).

## Kameros

| Kamera | Pastabos |
| --- | --- |
| Raspberry Pi kamerų moduliai (v1, v2, v3, HQ, Global Shutter) ir kitos libcamera CSI kameros | Mažiausias vėlinimas. Raspberry Pi 5 ir Compute Module gali veikti su dviem CSI kameromis. |
| USB (UVC) internetinės kameros, pavyzdžiui, Logitech C920 ar C615 | Prijungus veikia be papildomo nustatymo. Atsiranda kaip `/dev/video*`. |
| HDMI šaltiniai (GoPro, kamerų gimbalai) | Per HDMI–CSI keitiklį (atsiranda kaip CSI kamera) arba USB HDMI užfiksavimo lazdelę (atsiranda kaip USB kamera). |
| IP kameros ir gimbalai su RTSP | Pridedamos kaip [tinklo kamera](https://docs.uavmatrix.com/lt/uavcast-pro/camera/network-camera/). |
| Bet kas kita, ką gali nuskaityti GStreamer | Per [pasirinktinį pipeline](https://docs.uavmatrix.com/lt/uavcast-pro/camera/custom-pipeline/). |

Dvi kameros gali veikti vienu metu – arba perjungiamos RC kanalu, arba transliuojamos kartu. Žr. [Dvi kameros ir perjungimas RC kanalu](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/). Garsui tinka bet koks USB mikrofonas arba internetinė kamera su įmontuotu mikrofonu. Žr. [Garsas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/).

## 4G/LTE modemai

UAVcast-Pro palaiko dviejų tipų USB modemus:

| Tipas | Kaip veikia | Pavyzdžiai |
| --- | --- | --- |
| **HiLink** | Modemas yra nedidelis maršrutizatorius. Jis atsiranda kaip tinklo kortelė (dažniausiai `eth1` arba `usb0`) ir prisijungia pats. UAVcast-Pro nieko konfigūruoti nereikia. | Huawei E3372**h** (HiLink firmware), E8372, dauguma „LTE USB“ lazdelių su žiniatinklio sąsaja |
| Tradicinis (PPP) | Valdo ModemManager ir NetworkManager. UAVcast-Pro jį prijungia, suranda APN ir po nutrūkimų prisijungia iš naujo. | Huawei E3372**s** (stick firmware), Quectel EC25 / EG25 / EM06 ir Sierra Wireless moduliai USB adapteriuose |

Bet koks modemas, įtrauktas į [ModemManager palaikomų įrenginių sąrašą](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/), turėtų veikti kaip tradicinis modemas. Naudokite SIM kortelę su duomenų planu savo regionui ir patikrinkite, ar operatorius neblokuoja įeinančio srauto (šią problemą apeina VPN). Žr. [Mobiliojo ryšio modemas](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/).

## Antžeminės stoties kompiuteris

Bet koks kompiuteris, kuriame veikia Mission Planner, QGroundControl ar kita MAVLink antžeminė stotis. Pagal numatytuosius nustatymus jis gauna telemetriją per UDP 14550, o vaizdą – per UDP 5600. Vaizdui programoje Mission Planner reikia įdiegto GStreamer; QGroundControl jį turi įmontuotą.

Source: https://docs.uavmatrix.com/lt/get-started/hardware-requirements/

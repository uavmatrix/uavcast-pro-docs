# Palaikoma aparatinė įranga

> Plokštės, operacinės sistemos, skrydžio valdikliai, kameros, LTE modemai ir RTK imtuvai, veikiantys su UAVcast-Pro v6: Raspberry Pi, Jetson ir kitos arm64 plokštės bei x86 kompiuteriai.

UAVcast-Pro v6 veikia bet kuriame 64 bitų Linux kompiuteryje, kuriame veikia Raspberry Pi OS, Debian ar Ubuntu, su **arm64** arba **amd64** architektūra (arm64 plokštėms, išskyrus Raspberry Pi, – nuo UAVcast-Pro 6.5.3). Toliau lentelėse nurodyta, kas aptinkama ir išbandyta. Maitinimo šaltinius, laidus ir pirkimo patarimus rasite [Aparatinės įrangos reikalavimai](https://docs.uavmatrix.com/lt/get-started/hardware-requirements/).

## Borto kompiuteriai

| Plokštė | Architektūra | Nuoseklusis prievadas TELEM | Pastabos |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Geriausias vaizdo našumas. Nuolat koduojant reikia aktyvaus aušinimo. |
| Raspberry Pi 4 | arm64 | GPIO UART | Rekomenduojamas universalus pasirinkimas. |
| Raspberry Pi 3 | arm64 | GPIO UART | Tinka telemetrijai ir vienai kamerai vidutiniais nustatymais. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Veikia, bet diegiama lėtai, o vaizdui vietos maža. Viena kamera, maža skiriamoji geba. |
| Raspberry Pi Compute Module | arm64 | Priklauso nuo bazinės plokštės | Diegimo programos palaikymas ištaisytas v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` ant 40 kontaktų jungties | USB kameros. Jetson CSI kameromis kameros serveris nesirūpina; joms reikia rankiniu būdu parašyto **Pasirinktinis pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, priklauso nuo modelio | USB kameros. UART gali reikėti įjungti įrenginio medyje (device tree). |
| Banana Pi ir kitos arm64 plokštės | arm64 | Priklauso nuo modelio | USB kameros. |
| x86 mini PC, Intel NUC, nešiojamasis kompiuteris | amd64 | USB–nuoseklusis adapteris | USB kameros. |

> **Ne Raspberry Pi arm64 plokštės**
>
> Jetson, Orange Pi, Banana Pi ir kitoms arm64 plokštėms, kurios nėra Raspberry Pi, reikalinga UAVcast-Pro 6.5.3 ar naujesnė versija. Senesnės diegimo programos jose sustoja su pranešimu *Device is not a Raspberry Pi*.

**Tik Raspberry Pi:** CSI kameroms (rpicam/libcamera) reikalinga Raspberry Pi, o Pi plokštėje diegimo programa įjungia UART, pašalina nuoseklaus prisijungimo konsolę ir, Pi 3/4/Zero 2 W, išjungia Bluetooth, kad visas UART būtų laisvas.

## Operacinės sistemos

| OS | Būsena |
| --- | --- |
| Raspberry Pi OS (64 bitų) | Rekomenduojama Raspberry Pi. Reikalinga CSI kameroms. |
| Debian (64 bitų) | Palaikoma. |
| Ubuntu (64 bitų), įskaitant Ubuntu Raspberry Pi | Palaikoma. CSI kameros Pi plokštėje su Ubuntu neveikia, nes Raspberry Pi kameros posistemė nėra supakuota; USB kameros veikia. |
| Bet kuri 32 bitų OS | **Nepalaikoma.** Diegimo programa sustoja su pranešimu *No installation candidate*. |

## Skrydžio valdikliai

UAVcast-Pro v6 veikia su bet kuriuo MAVLink skrydžio valdikliu per USB ar TELEM prievadą: ArduPilot (Copter, Plane, Rover, VTOL ir kitų tipų aparatai) bei PX4, Pixhawk ir Cube šeimų plokštėse, Matek, Holybro, CUAV ir kitose. Skrydžio režimų pavadinimai ir režimų mygtukai skrydžio žemėlapyje ir Fleet Manager atitinka ArduPilot; su PX4 režimus keiskite iš antžeminės stoties.

## Kameros

| Tipas | Pavyzdžiai | Pastabos |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 ir 3, HQ Camera, kiti libcamera jutikliai (imx219, imx708 …) | Raspberry Pi OS ar Debian. Dvi CSI kameros plokštėse su dviem jungtimis (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 ir dauguma UVC internetinių kamerų | Bet kuri OS. |
| Tinklo kameros | IP kameros ir gimbalai su RTSP (H.264, H.265, MJPEG) | Pridedamos kaip [tinklo kamera](https://docs.uavmatrix.com/lt/uavcast-pro/camera/network-camera/). |
| Kiti šaltiniai | HDMI užfiksavimas | Per **Pasirinktinis pipeline**. |

Iki dviejų kamerų, perjungiamų arba transliuojamų tuo pačiu metu. Garsas – iš USB mikrofono ar kameros įmontuoto mikrofono.

## LTE / 4G modemai

| Tipas | Kaip veikia | Pavyzdžiai |
| --- | --- | --- |
| **HiLink** | Modemas yra nedidelis maršrutizatorius ir atsiranda kaip tinklo adapteris (`cdc_ether`, `huawei_cdc_ncm`, `rndis_host` tvarkyklės) | Huawei E3372h, E8372h |
| Tradicinis (PPP) | Valdo ModemManager; UAVcast-Pro jį prijungia, parenka APN ir prisijungia iš naujo | Huawei E3372s, Quectel ir Sierra Wireless moduliai USB adapteriuose |

Tradiciniai modemai turi būti palaikomi ModemManager: žr. [ModemManager palaikomų įrenginių sąrašą](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Pasirinkite modelį, kurio dažnių juostos atitinka jūsų operatorių.

## RTK GPS imtuvai

NTRIP pataisoms skrydžio valdiklyje reikia RTK palaikančio (nešlio fazės) imtuvo, pavyzdžiui, modulių su u-blox ZED-F9P, CubePilot Here3+ ar Septentrio Mosaic. Standartiniai navigaciniai moduliai, pavyzdžiui, M8N, M9N ar M10, RTK pataisų naudoti negali.

Source: https://docs.uavmatrix.com/lt/reference/supported-hardware/

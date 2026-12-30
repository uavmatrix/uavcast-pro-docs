# UAVcast-Pro

> UAVcast-Pro žiniatinklio sąsajos nuoroda: valdymo skydelis, skrydžio valdiklis, skrydžio žemėlapis, antžeminės stotys, kamera, modemas, VPN, susiejimas su Fleet Manager, naudotojai ir nustatymai.

Šis skyrius paaiškina kiekvieną UAVcast-Pro žiniatinklio sąsajos puslapį pagal programos šoninės juostos tvarką. Kiekviename puslapyje nurodoma, kam skirtas ekranas, kaip jį nustatyti, ir išvardyti visi nustatymai su numatytosiomis reikšmėmis. Naujas UAVcast-Pro vartotojas? Pradėkite nuo [Greitojo starto](https://docs.uavmatrix.com/lt/get-started/quick-start/).

## Veikimas

[Valdymo skydelisSkrydžio valdiklio, GPS, ryšių, vaizdo ir maitinimo būklė vienu žvilgsniu.](https://docs.uavmatrix.com/lt/uavcast-pro/dashboard/)[Duomenų srautaiJūsų gyvi skydeliai bet kuriai MAVLink ar jutiklio reikšmei.](https://docs.uavmatrix.com/lt/uavcast-pro/data-streams/)[Skrydžio valdiklisUSB ar UART ryšys su automatiniu prievado ir perdavimo spartos aptikimu, NTRIP/RTK ir injektoriai.](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/)[Skrydžio žemėlapisGyvas žemėlapis, kabinos HUD, armavimas ir disarmavimas, režimai, misijos, radijas, inspektorius ir žurnalų analizė.](https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/)[Antžeminės stotys ir vaizdasPaskirties vietos ir žingsnis po žingsnio Mission Planner, QGroundControl, GStreamer, Android ir VLC sąranka.](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/)

## Ryšiai

[ModemasHiLink ir tradiciniai 4G/LTE modemai su automatiniu APN.](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/)[Virtualus privatus tinklasJūsų pačių Tailscale ar ZeroTier tinklas, kad telemetrija ir vaizdas veiktų per 4G.](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/)[Dinaminis DNSVardas, nukreiptas į viešą drono IP adresą.](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/dynamic-dns/)[TinklaiSąsajos ir Wi-Fi bei modemo prioritetas.](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/networks/)

## Vaizdas

[Kameros nustatymaiCSI ir USB kameros, skiriamoji geba, bitų srautas, mažo vėlavimo H.264 per UDP.](https://docs.uavmatrix.com/lt/uavcast-pro/camera/)[Dvi kamerosRC kanalo perjungimas arba dvigubas srautas.](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/)[GarsasMikrofono garsas peržiūroje ir antžeminėms stotims.](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/)[ĮrašaiVaizdo ir telemetrijos įrašymas drone su skrydžio peržiūra.](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/)

## Valdymas

[Parko valdymasSusiekite droną su UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/)[NaudotojaiAdministratoriaus prisijungimas ir naudotojai tik skaitymui.](https://docs.uavmatrix.com/lt/uavcast-pro/users/)[ProgramaPrievadas, kalba, žurnalai palaikymui, duomenų bazės atsarginė kopija ir atkūrimas.](https://docs.uavmatrix.com/lt/uavcast-pro/application-settings/)

## Prievadai

| Prievadas | Kryptis | Paskirtis |
| --- | --- | --- |
| TCP 80 | Naršyklė → dronas | Žiniatinklio sąsaja (keičiama) ir HTTP injektoriai |
| UDP 14550 | Dronas → antžeminė stotis | MAVLink telemetrija (kiekvienai paskirties vietai, keičiama) |
| UDP 5600 | Dronas → antžeminė stotis | Vaizdas, kamera 1 (kiekvienai paskirties vietai, keičiama) |
| UDP 5601 | Dronas → antžeminė stotis | Vaizdas, kamera 2 su dvigubu srautu (pagal numatytuosius nustatymus Vaizdo prievadas + 1) |
| UDP 5602 | Dronas → antžeminė stotis | Garsas (Vaizdo prievadas + 2) |
| TCP 8889, UDP 8189 | Naršyklė → dronas | Tiesioginė peržiūra (WebRTC signalai ir medija) |
| TCP 8883 | Dronas → Fleet Manager | Ryšys su Fleet Manager (MQTT per TLS) |
| TCP 2101 | Dronas → NTRIP serveris | RTK pataisos (serverio prievadas) |
| UDP 14600 | Jutiklis → dronas | UDP injektorius (numatytasis, keičiamas) |

Source: https://docs.uavmatrix.com/lt/uavcast-pro/

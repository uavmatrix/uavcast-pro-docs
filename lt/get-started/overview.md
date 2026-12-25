# Kas yra UAVcast-Pro?

> UAVcast-Pro paverčia Raspberry Pi ar Linux borto kompiuterį 4G/LTE ryšiu MAVLink telemetrijai ir H.264 vaizdui perduoti. Sužinokite, kaip jis veikia kartu su Fleet Manager.

UAVcast-Pro – tai programa borto kompiuteriui drone, dažniausiai Raspberry Pi. Ji skaito MAVLink iš bet kurio MAVLink skrydžio valdiklio (ArduPilot arba PX4), perduoda H.264 vaizdą iš vienos ar dviejų kamerų ir siunčia abu duomenis į antžeminę valdymo stotį per Wi-Fi, Ethernet ar 4G/LTE modemą. Jį sukonfigūruojate ir stebite žiniatinklio sąsaja, kuri veikia drone.

UAVmatrix Fleet Manager – debesies suvestinė, skirta UAVcast-Pro. Susiejus drone veikiantį UAVcast-Pro su Fleet Manager, visą parką galite matyti viename žemėlapyje, atidaryti nuotolinį terminalą, planuoti misijas ir nukreipti vaizdą bei telemetriją į antžemines stotis be prievadų peradresavimo. Fleet Manager įeina į kiekvieną UAVcast-Pro licenciją.

## Kaip sujungtos dalys

```text
 Flight controller ──USB/UART──►  Companion computer running UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, camera server, modem,
 Camera(s) ──CSI/USB────────────►  │  VPN, NTRIP client, recorder, web UI
                                   │
                                   ├── UDP 14550 (telemetry) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   over LAN, VPN or 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (optional)
```

- **Ant drono**: UAVcast-Pro valdo skrydžio valdiklio nuoseklų prievadą ir perduoda MAVLink kiekvienai jūsų pridėtai antžeminei stočiai. Kameros serveris koduoja H.264 ir siunčia RTP per UDP toms pačioms antžeminėms stotims. Nieko neklauso įeinančių telemetrijos ryšių, nebent jį pridėsite.
- **Tarp drono ir žemės**: vietiniame tinkle pakanka antžeminės stoties IP adreso. Per 4G dronas neturi viešo adreso, todėl abi puses sujungiate VPN. [Fleet Manager VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/), įeinantis į kiekvieną licenciją, tai padaro už jus; UAVcast-Pro taip pat gali prisijungti prie jūsų Tailscale ar ZeroTier tinklo.
- **Debesyje**: susietas dronas palaiko išeinantį, sertifikatu patvirtintą MQTT ryšį su Fleet Manager. Žr. [Drono susiejimas su Fleet Manager](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/).

## Ką galite daryti

| Sritis | Ką daro | Puslapis |
| --- | --- | --- |
| Telemetrija | Automatiškai aptinka skrydžio valdiklio prievadą ir perdavimo spartą, MAVLink maršrutizuoja į bet kiek antžeminių stočių, pasirinktinai – į tik skaitymui skirtas vietas | [Skrydžio valdiklis](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/), [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) |
| Vaizdas | Raspberry Pi CSI ir USB kameros, dvi kameros su perjungimu RC kanalu arba dvigubu srautu, garsas, pasirinktiniai GStreamer pipeline | [Kamera ir vaizdas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/) |
| Įrašymas | Įrašo kiekvieno skrydžio vaizdą ir telemetriją drone, su skrydžio peržiūros grotuvu | [Įrašai](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/) |
| Skrydžio žemėlapis | Gyvas žemėlapis, kabinos HUD, armuoti ir disarmuoti, RTL ir Loiter, misijų planuoklis, MAVLink inspektorius, skrydžio žurnalų analizė | [Skrydžio žemėlapis](https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/) |
| Ryšys | 4G/LTE modemai su automatiniu APN, Fleet Manager VPN arba jūsų Tailscale ar ZeroTier tinklas, dinaminis DNS, Wi-Fi ir modemo prioritetas | [Ryšys](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/) |
| RTK | NTRIP klientas, siunčiantis RTCM3 pataisas skrydžio valdikliui | [NTRIP / RTK](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/ntrip-rtk/) |
| Pasirinktiniai duomenys | Jutiklių ir scenarijų duomenų perdavimas į MAVLink ir jų grafikai | [Injektoriai](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/injectors/), [Duomenų srautai](https://docs.uavmatrix.com/lt/uavcast-pro/data-streams/) |

## Ko jums reikia

- 64 bitų Linux borto kompiuteris (arm64 arba amd64). Dažniausiai naudojami Raspberry Pi 3, 4, 5 ir Zero 2 W; tinka ir x86 mini kompiuteriai, o NVIDIA Jetson, Orange Pi ir kitos arm64 plokštės – nuo UAVcast-Pro 6.5.3. Žr. [Aparatinės įrangos reikalavimai](https://docs.uavmatrix.com/lt/get-started/hardware-requirements/).
- MAVLink skrydžio valdiklis: ArduPilot arba PX4. Skrydžio režimų mygtukai atitinka ArduPilot režimų pavadinimus.
- UAVcast-Pro licencija iš [UAVmatrix parduotuvės](https://uavmatrix.com/products/). Žr. [Licencijavimas ir aktyvinimas](https://docs.uavmatrix.com/lt/get-started/license-activation/).
- Skrydžiams už Wi-Fi ribų: 4G/LTE modemas ir duomenų SIM kortelė.

## Kas toliau

[Greitasis startasNuo tuščio Raspberry Pi iki telemetrijos ir vaizdo programoje Mission Planner ar QGroundControl.](https://docs.uavmatrix.com/lt/get-started/quick-start/)[UAVcast-Pro diegimasViena komanda Raspberry Pi OS, Debian ar Ubuntu (arm64 ir amd64).](https://docs.uavmatrix.com/lt/get-started/installation/)[Aktyvinkite licencijąAktyvinkite įrenginyje, patikrinkite įrenginių vietas ir perkelkite licenciją į naują aparatinę įrangą.](https://docs.uavmatrix.com/lt/get-started/license-activation/)

Source: https://docs.uavmatrix.com/lt/get-started/overview/

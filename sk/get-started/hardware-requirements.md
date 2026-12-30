# Hardvérové požiadavky

> Ktorý Raspberry Pi alebo Linux počítač, riadiaca jednotka letu, kamera a 4G/LTE modem fungujú s UAVcast-Pro, plus požiadavky na zapojenie, napájanie a úložisko.

UAVcast-Pro beží na 64-bitovom Linux palubnom počítači pripojenom k ľubovoľnej riadiacej jednotke letu MAVLink (ArduPilot alebo PX4). Na video pridajte kameru a na lety mimo dosahu Wi-Fi 4G/LTE modem. Najčastejšia zostava je Raspberry Pi 4 alebo 5 s kamerou pre Pi a USB modemom.

## Palubný počítač

UAVcast-Pro sa nainštaluje na ľubovoľnú **64-bitovú** Linux dosku alebo počítač s procesorom **arm64** alebo **amd64 (x86-64)**, na ktorom beží Raspberry Pi OS, Debian alebo Ubuntu. 32-bitové systémy (`armv7l`, `i686`) nie sú podporované.

| Doska | Stav | Poznámky |
| --- | --- | --- |
| Raspberry Pi 5 | Podporované | Nemá hardvérový kodér H.264. Video sa kóduje softvérom, takže pri vysokom rozlíšení alebo dvoch streamoch sledujte indikátor **Zaťaženie systému** na stránke Kamera. |
| Raspberry Pi 4 | Podporované, odporúčané | Dobrý pomer medzi výkonom procesora, spotrebou a cenou. 2 GB RAM alebo viac. |
| Raspberry Pi 3 / 3B+ | Podporované | Vhodné na telemetriu a jeden stream 720p. Inštalácia trvá asi 30 minút. |
| Raspberry Pi Zero 2 W | Podporované | Najmenšia a najľahšia. Inštalácia trvá asi 30 minút; video nastavte skromnejšie. |
| Raspberry Pi Compute Module 3+/4 | Podporované | Rovnako ako zodpovedajúci model Pi. |
| NVIDIA Jetson, Orange Pi, Banana Pi a ďalšie dosky arm64 | Podporované | Použite 64-bitový obraz Ubuntu alebo Debian od výrobcu. UAVcast-Pro tieto dosky rozpoznáva a navrhuje ich sériové porty pre riadiacu jednotku letu. Použite USB kameru (kamery CSI pre Raspberry Pi fungujú iba s Raspberry Pi). |
| PC x86-64 (Intel NUC, mini PC, notebook) | Podporované | Používa zostavu amd64. USB sériové adaptéry sa zobrazia ako `/dev/ttyUSB*` alebo `/dev/ttyACM*`. |

Architektúru dosky zistite príkazom `uname -m`. Mali by ste vidieť `aarch64` alebo `x86_64`.

> **Dosky arm64 iné ako Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi a ďalšie dosky arm64, ktoré nie sú Raspberry Pi, vyžadujú UAVcast-Pro 6.5.3 alebo novší. Staršie inštalátory na nich skončia s hláškou *Device is not a Raspberry Pi*.

### Úložisko

- **Minimálne 500 MB voľného miesta** na koreňovom disku, inak inštalátor skončí. Praktické minimum je karta s kapacitou 8 GB alebo viac; ak na dron nahrávate video, použite 32 GB alebo viac.
- Použite kvalitnú microSD kartu s označením A1 alebo A2, prípadne naštartujte zo SSD. Nahrávky sa môžu ukladať aj na USB disk alebo SSD (pozrite [Nahrávky](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/)).

> **Licencia je viazaná na úložné zariadenie**
>
> UAVcast-Pro identifikuje zariadenie podľa sériového čísla procesora a sériového čísla štartovacieho disku (SD karta alebo SSD). Prechod na novú SD kartu sa počíta ako nové zariadenie. Najprv zrušte registráciu starého. Pozrite [Presun licencie na nový hardvér](https://docs.uavmatrix.com/sk/get-started/license-activation/#move-to-new-hardware).

### Napájanie

Raspberry Pi potrebuje stabilné napájanie **5,1 V**, ktoré zvládne samotný Pi aj všetko, čo je pripojené na jeho USB porty. 4G modem môže pri vysielaní odoberať výrazne viac ako 500 mA a USB kamera pridá ďalší odber.

- Napájajte Raspberry Pi z vyhradeného 5 V BEC alebo regulátora dimenzovaného na celú záťaž. Port TELEM ani port USB riadiacej jednotky letu Pi napájať nemôžu.
- Ak modem spôsobuje podpätie na Pi, napájajte ho z napájaného USB rozbočovača alebo z osobitného zdroja 5 V.
- Skontrolujte riadok **Napájanie** na [Nástenke](https://docs.uavmatrix.com/sk/uavcast-pro/dashboard/). *Napätie je príliš nízke – použite silnejší zdroj napájania* znamená, že Pi má práve podpätie. *Spomalené (teplo alebo napájanie)* znamená, že procesor sa spomaľuje.

## Riadiaca jednotka letu

UAVcast-Pro funguje s **ľubovoľnou riadiacou jednotkou letu MAVLink**: ArduPilot (Copter, Plane, Rover, Sub) a PX4 na doskách Pixhawk a Cube, Matek, Holybro, CUAV, mRo a väčšine ďalších. Odporúča sa MAVLink 2.

Názvy letových režimov a tlačidlá režimov (na Letovej mape aj vo Fleet Manager) používajú režimy ArduPilot pre Copter, Plane, Rover a Sub. Pri riadiacej jednotke letu PX4 telemetria, video, smerovanie na pozemné stanice, mapa a HUD fungujú rovnako; letové režimy PX4 meňte vo vašej pozemnej stanici.

Pripojte ju jedným z dvoch spôsobov:

| Spojenie | Zapojenie | Kedy použiť |
| --- | --- | --- |
| **USB** | USB kábel z USB portu riadiacej jednotky letu do palubného počítača. | Najjednoduchšie. Nemusíte nastavovať prenosovú rýchlosť. Použite krátky kvalitný dátový kábel. |
| **UART / Serial** | TX portu TELEM → RX počítača, RX → TX počítača, GND → GND. Alebo USB-sériový kábel (FTDI). | Keď je port USB využitý na niečo iné alebo keď chcete čistejšie zapojenie. MAVLink na tomto porte zapnite: `SERIALx_PROTOCOL = 2` (MAVLink2) v ArduPilot, `MAV_x_CONFIG` v PX4. |

**Iba Raspberry Pi:** GPIO UART je `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Inštalátor uvoľní tento port pre riadiacu jednotku letu: vypne prihlasovaciu konzolu a na Pi 3, 4 a Zero 2 W presunie Bluetooth z UART. Nikdy nepripájajte 5 V pin riadiacej jednotky letu k Pi, keď má každé z nich vlastný zdroj.

Na ostatných doskách použite UART danej dosky (napríklad `ttyTHS*` na Jetson, `ttyS*` na Orange Pi) alebo USB-sériový adaptér.

| Port TELEM riadiacej jednotky letu | Hlavička GPIO na Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), kolík 10 |
| RX | GPIO 14 (TXD), kolík 8 |
| GND | GND, napríklad kolík 6 |

TX vždy ide na RX. Vývod 5 V portu TELEM nechajte nezapojený.

UAVcast-Pro nájde port aj prenosovú rýchlosť automaticky. Pozrite [Pripojenie riadiacej jednotky letu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/).

## Kamery

| Kamera | Poznámky |
| --- | --- |
| Moduly kamier Raspberry Pi (v1, v2, v3, HQ, Global Shutter) a ďalšie kamery CSI s libcamera | Najnižšia latencia. Raspberry Pi 5 a Compute Module zvládnu dve kamery CSI. |
| Webkamery USB (UVC), napríklad Logitech C920 alebo C615 | Stačí zapojiť, nastavovať netreba. Zobrazia sa ako `/dev/video*`. |
| Zdroje HDMI (GoPro, kamerové gimbaly) | Cez prevodník HDMI na CSI (zobrazí sa ako kamera CSI) alebo cez USB záchytnú kartu HDMI (zobrazí sa ako USB kamera). |
| IP kamery a gimbaly s RTSP | Pridané ako [sieťová kamera](https://docs.uavmatrix.com/sk/uavcast-pro/camera/network-camera/). |
| Čokoľvek iné, čo dokáže GStreamer čítať | Cez [vlastný pipeline](https://docs.uavmatrix.com/sk/uavcast-pro/camera/custom-pipeline/). |

Dve kamery môžu bežať naraz, buď prepínané kanálom RC, alebo streamované súčasne. Pozrite [Dve kamery a prepínanie cez RC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/). Pri zvuku funguje ľubovoľný USB mikrofón alebo webkamera s vstavaným mikrofónom. Pozrite [Zvuk](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/).

## 4G/LTE modemy

UAVcast-Pro podporuje dva druhy USB modemov:

| Typ | Ako funguje | Príklady |
| --- | --- | --- |
| **HiLink** | Modem je malý smerovač. Zobrazí sa ako sieťová karta (zvyčajne `eth1` alebo `usb0`) a pripojí sa sám. V UAVcast-Pro nie je treba nič nastavovať. | Huawei E3372**h** (firmvér HiLink), E8372, väčšina LTE USB modemov s webovým rozhraním |
| **Tradičný (PPP)** | Spravuje ho ModemManager a NetworkManager. UAVcast-Pro ho pripojí, nájde APN a po výpadkoch sa znovu pripojí. | Huawei E3372**s** (firmvér typu stick), Quectel EC25 / EG25 / EM06 a moduly Sierra Wireless v USB adaptéri |

Každý modem zo [zoznamu zariadení podporovaných ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) by mal fungovať ako Tradičný modem. Použite SIM kartu s dátovým tarifom pre váš región a zistite, či operátor blokuje prichádzajúcu prevádzku (VPN tento problém obíde). Pozrite [Mobilný modem](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/cellular-modem/).

## Počítač pozemnej stanice

Ľubovoľný počítač, na ktorom beží Mission Planner, QGroundControl alebo iná pozemná stanica MAVLink. Predvolene prijíma telemetriu na UDP 14550 a video na UDP 5600. Pre video v Mission Planner potrebujete nainštalovaný GStreamer; QGroundControl ho má zabudovaný.

Source: https://docs.uavmatrix.com/sk/get-started/hardware-requirements/

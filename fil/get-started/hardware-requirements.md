# Mga kinakailangang hardware

> Aling Raspberry Pi o Linux computer, flight controller, camera at 4G/LTE modem ang gumagana sa UAVcast-Pro, kasama ang wiring, power at storage.

Tumatakbo ang UAVcast-Pro sa 64-bit na Linux companion computer na konektado sa anumang MAVLink flight controller (ArduPilot o PX4). Magdagdag ng camera para sa video, at ng 4G/LTE modem para sa mga lipad na lampas sa abot ng Wi-Fi. Ang pinakakaraniwang setup ay Raspberry Pi 4 o 5 na may Pi camera at USB modem.

## Companion computer

Naka-install ang UAVcast-Pro sa anumang **64-bit** na Linux board o PC na may **arm64** o **amd64 (x86-64)** na CPU, na tumatakbo sa Raspberry Pi OS, Debian o Ubuntu. Hindi suportado ang 32-bit na system (`armv7l`, `i686`).

| Board | Status | Mga tala |
| --- | --- | --- |
| Raspberry Pi 5 | Suportado | Walang hardware H.264 encoder. Software ang nag-e-encode ng video, kaya bantayan ang **Load ng system** indicator sa Camera page kapag mataas ang resolution o dalawang stream. |
| Raspberry Pi 4 | Suportado, inirerekomenda | Magandang balanse ng CPU, power draw at presyo. 2 GB RAM o higit pa. |
| Raspberry Pi 3 / 3B+ | Suportado | Sapat para sa telemetry at isang 720p stream. Mga 30 minuto ang installation. |
| Raspberry Pi Zero 2 W | Suportado | Pinakamaliit at pinakagaan. Mga 30 minuto ang installation; panatilihing katamtaman ang video. |
| Raspberry Pi Compute Module 3+/4 | Suportado | Pareho sa katugmang Pi model. |
| NVIDIA Jetson, Orange Pi, Banana Pi at iba pang arm64 board | Suportado | Gumamit ng 64-bit na Ubuntu o Debian image ng vendor. Kinikilala ng UAVcast-Pro ang mga board na ito at minumungkahi ang kanilang serial port para sa flight controller. Gumamit ng USB camera, dahil ang CSI camera ng Raspberry Pi ay gumagana lang sa Pi. |
| x86-64 PC (Intel NUC, mini PC, laptop) | Suportado | Gumagamit ng amd64 build. Lumalabas ang USB serial adapter bilang `/dev/ttyUSB*` o `/dev/ttyACM*`. |

Patakbuhin ang `uname -m` sa board para tingnan ang architecture. Dapat lumabas ang `aarch64` o `x86_64`.

> **Mga arm64 board na hindi Raspberry Pi**
>
> Ang Jetson, Orange Pi, Banana Pi at iba pang arm64 board na hindi Raspberry Pi ay kailangan ng UAVcast-Pro 6.5.3 o mas bago. Hihinto sa mga mas lumang installer ang mga ito na may *Device is not a Raspberry Pi*.

### Storage

- **Minimum 500 MB na libre** sa root disk, o hihinto ang installer. Ang 8 GB o mas malaking card ang praktikal na minimum; gumamit ng 32 GB o higit pa kung magre-record ka ng video sa drone.
- Gumamit ng magandang microSD card na A1 o A2 ang rating, o mag-boot mula sa SSD. Puwede ring mapunta ang mga recording sa USB drive o SSD (tingnan ang [Mga recording](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/)).

> **Nakatali ang license sa storage device**
>
> Kinikilala ng UAVcast-Pro ang device sa pamamagitan ng CPU serial number nito at ng serial number ng boot disk (SD card o SSD). Ang paglipat sa bagong SD card ay binibilang bilang bagong device. I-unregister muna ang luma. Tingnan ang [Ilipat ang license sa bagong hardware](https://docs.uavmatrix.com/fil/get-started/license-activation/#move-to-new-hardware).

### Power

Kailangan ng Raspberry Pi ng matatag na supply na **5.1 V** na kayang magdala ng Pi at ng lahat ng nakasaksak sa USB port nito. Maaaring kumonsumo ng higit sa 500 mA ang 4G modem kapag nagpapadala, at dagdag pa rito ang USB camera.

- Paganahin ang Pi mula sa dedikadong 5 V BEC o regulator na sapat para sa buong load. Hindi kayang paganahin ng TELEM o USB port ng flight controller ang Pi.
- Kung bumababa ang boltahe ng Pi dahil sa modem, paganahin ang modem mula sa powered USB hub o hiwalay na 5 V supply.
- Tingnan ang row na **Suplay ng kuryente** sa [Dashboard](https://docs.uavmatrix.com/fil/uavcast-pro/dashboard/). Ang *Masyadong mababa ang boltahe - gumamit ng mas malakas na power supply* ay nangangahulugang kulang ang boltahe ng Pi ngayon. Ang *Pinabagal (init o kuryente)* ay nangangahulugang nagpapabagal ang CPU sa sarili (throttling).

## Flight controller

Gumagana ang UAVcast-Pro sa **anumang MAVLink flight controller**: ArduPilot (Copter, Plane, Rover, Sub) at PX4, sa mga board ng Pixhawk at Cube family, Matek, Holybro, CUAV, mRo at karamihan sa iba pang board. Inirerekomenda ang MAVLink 2.

Ang mga pangalan ng flight mode at mga mode button (sa Flight Map at sa Fleet Manager) ay mula sa ArduPilot para sa Copter, Plane, Rover at Sub. Sa PX4 flight controller, gumagana nang pareho ang telemetry, video, pagpapadala sa ground station, map at HUD. Gamitin ang ground station mo para palitan ang flight mode ng PX4.

Ikonekta ito sa isa sa dalawang paraan:

| Link | Wiring | Kailan gamitin |
| --- | --- | --- |
| **USB** | USB cable mula sa USB port ng flight controller papunta sa companion computer. | Pinakamadali. Walang baud rate na itatakda. Gumamit ng maikli at magandang kalidad na data cable. |
| **UART / Serial** | TELEM port TX → computer RX, RX → computer TX, GND → GND. O USB-serial (FTDI) cable. | Kapag ginagamit ang USB port para sa iba, o para mas malinis ang install. I-enable ang MAVLink sa port na iyon: `SERIALx_PROTOCOL = 2` (MAVLink2) sa ArduPilot, `MAV_x_CONFIG` sa PX4. |

**Raspberry Pi lang:** ang GPIO UART ay `/dev/serial0` (GPIO 14 TX, GPIO 15 RX). Pinapalaya ito ng installer para sa flight controller: dinidisable nito ang serial login console at, sa Pi 3, 4 at Zero 2 W, inililipat nito ang Bluetooth palayo sa UART. Huwag kailanman ikonekta ang 5 V pin ng flight controller sa Pi kapag may kanya-kanyang supply ang dalawa.

Sa ibang board, gamitin ang UART ng board (halimbawa `ttyTHS*` sa Jetson, `ttyS*` sa Orange Pi) o USB-serial adapter.

| TELEM port ng flight controller | GPIO header ng Raspberry Pi |
| --- | --- |
| TX | GPIO 15 (RXD), pin 10 |
| RX | GPIO 14 (TXD), pin 8 |
| GND | GND, halimbawa pin 6 |

Laging papunta sa RX ang TX. Huwag ikonekta ang 5 V pin ng TELEM port.

Awtomatikong hinahanap ng UAVcast-Pro ang port at baud rate. Tingnan ang [Ikonekta ang flight controller](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/).

## Mga camera

| Camera | Mga tala |
| --- | --- |
| Mga Raspberry Pi camera module (v1, v2, v3, HQ, Global Shutter) at iba pang libcamera CSI camera | Pinakamagandang latency. Kayang magpatakbo ng dalawang CSI camera ang Raspberry Pi 5 at ang Compute Modules. |
| USB (UVC) webcam gaya ng Logitech C920 o C615 | Plug and play. Lumalabas bilang `/dev/video*`. |
| HDMI source (GoPro, camera gimbal) | Sa pamamagitan ng HDMI-to-CSI bridge (lalabas na CSI camera) o USB HDMI capture stick (lalabas na USB camera). |
| IP camera at gimbal na may RTSP | Idagdag bilang [network camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/network-camera/). |
| Anumang iba pang mababasa ng GStreamer | Sa pamamagitan ng [custom pipeline](https://docs.uavmatrix.com/fil/uavcast-pro/camera/custom-pipeline/). |

Puwedeng gumana nang sabay ang dalawang camera: alinman ang pinapalit gamit ang RC channel, o sabay na ini-stream. Tingnan ang [Dalawang camera at RC switching](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/). Para sa audio, gumagana ang anumang USB microphone o webcam na may built-in mic. Tingnan ang [Audio](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/).

## 4G/LTE modem

Dalawang uri ng USB modem ang sinusuportahan ng UAVcast-Pro:

| Uri | Paano ito gumagana | Halimbawa |
| --- | --- | --- |
| **HiLink** | Maliit na router ang modem. Lumalabas ito bilang network card (karaniwang `eth1` o `usb0`) at kusang kumokonekta. Walang kailangang i-configure sa UAVcast-Pro. | Huawei E3372**h** (HiLink firmware), E8372, karamihan sa "LTE USB dongle with web UI" na stick |
| **Traditional (PPP)** | Pinamamahalaan ng ModemManager at NetworkManager. Ikinokonekta ito ng UAVcast-Pro, hinahanap ang APN, at muling kumokonekta pagkatapos ng putol. | Huawei E3372**s** (stick firmware), Quectel EC25 / EG25 / EM06 at Sierra Wireless module sa USB adapter |

Anumang modem sa [ModemManager supported devices list](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) ang dapat gumana bilang Traditional modem. Gumamit ng SIM na may data plan para sa rehiyon mo, at tingnan kung hinaharangan ng operator mo ang inbound traffic (nalalampasan ito ng VPN). Tingnan ang [Cellular modem](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/).

## Computer ng ground station

Anumang computer na nagpapatakbo ng Mission Planner, QGroundControl o ibang MAVLink ground station. Tumatanggap ito ng telemetry sa UDP 14550 at video sa UDP 5600 bilang default. Para sa video sa Mission Planner, kailangan mong i-install ang GStreamer. May built-in na GStreamer ang QGroundControl.

Source: https://docs.uavmatrix.com/fil/get-started/hardware-requirements/

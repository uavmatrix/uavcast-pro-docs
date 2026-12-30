# Mga sinusuportahang hardware at OS

> Mga board, operating system, flight controller, camera, LTE modem at RTK receiver na gumagana sa UAVcast-Pro v6: Raspberry Pi, Jetson at iba pang arm64 board, at x86 PC.

Tumatakbo ang UAVcast-Pro v6 sa anumang 64-bit na Linux computer na nagpapatakbo ng Raspberry Pi OS, Debian o Ubuntu, sa **arm64** o **amd64** (ang mga arm64 board na hindi Raspberry Pi ay mula UAVcast-Pro 6.5.3). Nakalista sa mga table sa ibaba ang nade-detect at nasubukan. Para sa power supply, wiring at payo sa pagbili, tingnan ang [Mga kinakailangang hardware](https://docs.uavmatrix.com/fil/get-started/hardware-requirements/).

## Companion computer

| Board | Architecture | Serial port para sa TELEM | Mga tala |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Pinakamagandang performance sa video. Kailangan ng active cooling para sa tuloy-tuloy na encoding. |
| Raspberry Pi 4 | arm64 | GPIO UART | Inirerekomendang pangkalahatang pagpipilian. |
| Raspberry Pi 3 | arm64 | GPIO UART | Sapat para sa telemetry at isang camera sa katamtamang setting. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Gumagana, pero mabagal i-install at limitado para sa video. Isang camera, mababang resolution. |
| Raspberry Pi Compute Module | arm64 | Nakadepende sa carrier board | Naayos ang suporta sa installer sa v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` sa 40-pin header | USB camera. Hindi hinahawakan ng camera server ang Jetson CSI camera; kailangan nila ng sariling isinulat na **Custom Pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, nakadepende sa model | USB camera. Maaaring kailangang i-enable ang UART sa device tree. |
| Banana Pi at iba pang arm64 board | arm64 | Nakadepende sa model | USB camera. |
| x86 mini PC, Intel NUC, laptop | amd64 | USB-serial adapter | USB camera. |

> **Mga arm64 board na hindi Raspberry Pi**
>
> Ang Jetson, Orange Pi, Banana Pi at iba pang arm64 board na hindi Raspberry Pi ay kailangan ng UAVcast-Pro 6.5.3 o mas bago. Hihinto sa mga mas lumang installer ang mga ito na may *Device is not a Raspberry Pi*.

**Raspberry Pi lang:** Kailangan ng Raspberry Pi ang CSI camera (rpicam/libcamera). Sa Pi, ine-enable ng installer ang UART, tinatanggal ang serial console at, sa Pi 3/4/Zero 2 W, dinidisable ang Bluetooth para buo nang libre ang UART.

## Mga operating system

| OS | Status |
| --- | --- |
| Raspberry Pi OS (64-bit) | Inirerekomenda sa Raspberry Pi. Kailangan para sa CSI camera. |
| Debian (64-bit) | Suportado. |
| Ubuntu (64-bit), kasama ang Ubuntu para sa Raspberry Pi | Suportado. Hindi gumagana ang CSI camera sa Pi sa Ubuntu, dahil hindi naka-package ang Raspberry Pi camera stack. Gumagana ang USB camera. |
| Anumang 32-bit na OS | **Hindi suportado.** Hihinto ang installer sa *No installation candidate*. |

## Flight controller

Gumagana ang UAVcast-Pro v6 sa anumang MAVLink flight controller sa pamamagitan ng USB o TELEM port: ArduPilot (Copter, Plane, Rover, VTOL at iba pang uri ng sasakyan) at PX4, sa mga board ng Pixhawk at Cube family, Matek, Holybro, CUAV at iba pa. Sumusunod sa ArduPilot ang mga pangalan ng flight mode at mga mode button sa Flight Map at Fleet Manager. Sa PX4, palitan ang mode mula sa ground station mo.

## Mga camera

| Uri | Halimbawa | Mga tala |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 at 3, HQ Camera, iba pang libcamera sensor (imx219, imx708 …) | Raspberry Pi OS o Debian. Dalawang CSI camera sa mga board na may dalawang connector (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 at karamihan sa UVC webcam | Anumang OS. |
| Network camera | IP camera at gimbal na may RTSP (H.264, H.265, MJPEG) | Idagdag bilang [network camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/network-camera/). |
| Ibang source | HDMI capture | Sa pamamagitan ng **Custom Pipeline**. |

Hanggang dalawang camera, pinapalit o sabay na ini-stream. Audio mula sa USB microphone o sa built-in na mikropono ng camera.

## LTE / 4G modem

| Uri | Paano ito gumagana | Halimbawa |
| --- | --- | --- |
| **HiLink** | Maliit na router ang modem at lumalabas bilang network adapter (mga driver na `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Traditional (PPP)** | Pinamamahalaan ng ModemManager. Ikinokonekta ito ng UAVcast-Pro, pinipili ang APN, at muling kumokonekta | Huawei E3372s, Quectel at Sierra Wireless module sa USB carrier |

Kailangang suportado ng ModemManager ang Traditional modem: tingnan ang [ModemManager supported devices list](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Pumili ng model na tugma ang mga band sa mobile operator mo.

## RTK GPS receiver

Kailangan ng NTRIP correction ng receiver na kayang mag-RTK (carrier-phase) sa flight controller, halimbawa mga module na nakabase sa u-blox ZED-F9P, CubePilot Here3+ o Septentrio Mosaic. Hindi kayang gamitin ng karaniwang navigation module gaya ng M8N, M9N o M10 ang RTK correction.

Source: https://docs.uavmatrix.com/fil/reference/supported-hardware/

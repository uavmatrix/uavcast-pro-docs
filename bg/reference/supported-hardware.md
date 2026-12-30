# Поддържан хардуер

> Платки, операционни системи, полетни контролери, камери, LTE модеми и RTK приемници, които работят с UAVcast-Pro v6: Raspberry Pi, Jetson и други arm64 платки и x86 компютри.

UAVcast-Pro v6 работи на всеки 64-битов Linux компютър с Raspberry Pi OS, Debian или Ubuntu, на **arm64** или **amd64** (arm64 платки, различни от Raspberry Pi, от UAVcast-Pro 6.5.3). Таблиците по-долу показват какво се открива и е тествано. За захранвания, окабеляване и съвети при покупка вижте [Хардуерни изисквания](https://docs.uavmatrix.com/bg/get-started/hardware-requirements/).

## Бордови компютри

| Платка | Архитектура | Сериен порт за TELEM | Бележки |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Най-добро видео представяне. Нужно е активно охлаждане при непрекъснато кодиране. |
| Raspberry Pi 4 | arm64 | GPIO UART | Препоръчван универсален избор. |
| Raspberry Pi 3 | arm64 | GPIO UART | Подходящ за телеметрия и една камера при умерени настройки. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Работи, но инсталирането е бавно, а за видео е ограничен. Една камера, ниска резолюция. |
| Raspberry Pi Compute Module | arm64 | Зависи от платката носител | Поддръжката в инсталатора е поправена във версия 6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` на 40-пиновия хедър | USB камери. CSI камерите на Jetson не се обработват от сървъра за камерата; те изискват ръчно написан **Собствен pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, според модела | USB камери. UART може да изисква включване в device tree. |
| Banana Pi и други arm64 платки | arm64 | Според модела | USB камери. |
| x86 мини компютър, Intel NUC, лаптоп | amd64 | USB-сериен адаптер | USB камери. |

> **Arm64 платки, различни от Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi и други arm64 платки, които не са Raspberry Pi, изискват UAVcast-Pro 6.5.3 или по-нова версия. По-старите инсталатори спират на тях със съобщението *Device is not a Raspberry Pi*.

**Само за Raspberry Pi:** CSI камерите (rpicam/libcamera) изискват Raspberry Pi. На Pi инсталаторът включва UART, премахва серийната конзола и, при Pi 3/4/Zero 2 W, изключва Bluetooth, за да е свободен целият UART.

## Операционни системи

| ОС | Статус |
| --- | --- |
| Raspberry Pi OS (64-bit) | Препоръчва се на Raspberry Pi. Нужна е за CSI камери. |
| Debian (64-bit) | Поддържа се. |
| Ubuntu (64-bit), включително Ubuntu за Raspberry Pi | Поддържа се. CSI камерите на Pi не работят на Ubuntu, защото стекът за камерата на Raspberry Pi не е пакетиран. USB камерите работят. |
| Всяка 32-битова ОС | **Не се поддържа.** Инсталаторът спира със съобщението *No installation candidate*. |

## Полетни контролери

UAVcast-Pro v6 работи с всеки MAVLink полетен контролер през USB или TELEM порт: ArduPilot (Copter, Plane, Rover, VTOL и други типове апарати) и PX4, на платки от семействата Pixhawk и Cube, Matek, Holybro, CUAV и други. Имената на полетните режими и бутоните за режими в Картата на полета и във Fleet Manager следват ArduPilot. При PX4 сменяйте режимите от наземната станция.

## Камери

| Вид | Примери | Бележки |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 и 3, HQ Camera, други сензори с libcamera (imx219, imx708 …) | Raspberry Pi OS или Debian. Две CSI камери на платки с два конектора (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 и повечето UVC уеб камери | Всяка ОС. |
| Мрежови камери | IP камери и гимбали с RTSP (H.264, H.265, MJPEG) | Добавят се като [мрежова камера](https://docs.uavmatrix.com/bg/uavcast-pro/camera/network-camera/). |
| Други източници | HDMI заснемане | През **Собствен pipeline**. |

До две камери, превключвани или предавани едновременно. Звук от USB микрофон или от вградения микрофон на камерата.

## LTE / 4G модеми

| Вид | Как работи | Примери |
| --- | --- | --- |
| **HiLink** | Модемът е малък рутер и се показва като мрежов адаптер (драйверите `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Традиционен (PPP)** | Управлява се от ModemManager. UAVcast-Pro го свързва, избира APN и се свързва отново | Huawei E3372s, модули Quectel и Sierra Wireless на USB платки |

Традиционните модеми трябва да се поддържат от ModemManager: вижте [списъка с поддържани устройства на ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Изберете модел, чиито честотни ленти съвпадат с тези на вашия оператор.

## RTK GPS приемници

NTRIP корекциите изискват RTK приемник (с фазови измервания) на полетния контролер, например модули на базата на u-blox ZED-F9P, CubePilot Here3+ или Septentrio Mosaic. Стандартни навигационни модули като M8N, M9N или M10 не могат да използват RTK корекции.

Source: https://docs.uavmatrix.com/bg/reference/supported-hardware/

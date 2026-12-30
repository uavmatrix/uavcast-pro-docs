# Підтримуване обладнання

> Плати, операційні системи, польотні контролери, камери, модеми LTE і приймачі RTK, які працюють з UAVcast-Pro v6: Raspberry Pi, Jetson та інші плати arm64, ПК x86.

UAVcast-Pro v6 працює на будь-якому 64-розрядному комп’ютері з Linux, де встановлено Raspberry Pi OS, Debian або Ubuntu, на **arm64** або **amd64** (плати arm64, крім Raspberry Pi, підтримуються з UAVcast-Pro 6.5.3). У таблицях нижче наведено те, що визначається і перевірено. Про блоки живлення, проводку та вибір обладнання див. [Вимоги до обладнання](https://docs.uavmatrix.com/uk/get-started/hardware-requirements/).

## Супутні комп’ютери

| Плата | Архітектура | Послідовний порт для TELEM | Примітки |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Найкраща продуктивність відео. Для безперервного кодування потрібне активне охолодження. |
| Raspberry Pi 4 | arm64 | GPIO UART | Рекомендований універсальний вибір. |
| Raspberry Pi 3 | arm64 | GPIO UART | Підходить для телеметрії та однієї камери на помірних налаштуваннях. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Працює, але встановлюється повільно і має обмеження для відео. Одна камера, низька роздільна здатність. |
| Raspberry Pi Compute Module | arm64 | Залежить від плати-носія | Підтримку інсталятора виправлено у v6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` на 40-контактному роз’ємі | USB-камери. Сервер камери не обробляє CSI-камери Jetson, їм потрібен самостійно написаний **Власний конвеєр**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, залежно від моделі | USB-камери. UART може знадобитися ввімкнути в дереві пристроїв (device tree). |
| Banana Pi та інші плати arm64 | arm64 | Залежить від моделі | USB-камери. |
| x86 міні-ПК, Intel NUC, ноутбук | amd64 | USB-адаптер послідовного порту | USB-камери. |

> **Плати arm64, відмінні від Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi та інші плати arm64, що не є Raspberry Pi, потребують UAVcast-Pro 6.5.3 або новішого. Старіші інсталятори зупиняються на них з повідомленням *Device is not a Raspberry Pi*.

**Лише для Raspberry Pi:** CSI-камери (rpicam/libcamera) потребують Raspberry Pi. На Pi інсталятор вмикає UART, прибирає консоль послідовного порту і на Pi 3/4/Zero 2 W вимикає Bluetooth, щоб повний UART був вільним.

## Операційні системи

| ОС | Статус |
| --- | --- |
| Raspberry Pi OS (64-bit) | Рекомендована для Raspberry Pi. Потрібна для CSI-камер. |
| Debian (64-bit) | Підтримується. |
| Ubuntu (64-bit), зокрема Ubuntu для Raspberry Pi | Підтримується. CSI-камери на Pi в Ubuntu не працюють, бо стек камери Raspberry Pi в ній не упакований. USB-камери працюють. |
| Будь-яка 32-розрядна ОС | **Не підтримується.** Інсталятор зупиняється з повідомленням *No installation candidate*. |

## Польотні контролери

UAVcast-Pro v6 працює з будь-яким польотним контролером MAVLink через USB або порт TELEM: ArduPilot (Copter, Plane, Rover, VTOL та інші типи апаратів) і PX4 на платах родин Pixhawk і Cube, Matek, Holybro, CUAV та інших. Назви режимів польоту і кнопки режимів на карті польоту та у Fleet Manager відповідають ArduPilot. З PX4 змінюйте режими з наземної станції.

## Камери

| Тип | Приклади | Примітки |
| --- | --- | --- |
| Raspberry Pi CSI | Camera Module 2 і 3, HQ Camera, інші сенсори libcamera (imx219, imx708 …) | Raspberry Pi OS або Debian. Дві CSI-камери на платах із двома роз’ємами (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 та більшість веб-камер UVC | Будь-яка ОС. |
| Мережеві камери | IP-камери та стабілізатори з RTSP (H.264, H.265, MJPEG) | Додаються як [мережева камера](https://docs.uavmatrix.com/uk/uavcast-pro/camera/network-camera/). |
| Інші джерела | захоплення HDMI | Через **Власний конвеєр**. |

До двох камер, які перемикаються або передаються одночасно. Звук із USB-мікрофона або вбудованого мікрофона камери.

## Модеми LTE / 4G

| Тип | Як працює | Приклади |
| --- | --- | --- |
| **HiLink** | Модем є невеликим маршрутизатором і з’являється як мережевий адаптер (драйвери `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Традиційний (PPP)** | Керується ModemManager. UAVcast-Pro підключає його, визначає APN і перепідключає | Huawei E3372s, модулі Quectel і Sierra Wireless на USB-носіях |

Традиційні модеми мають підтримуватися ModemManager: див. [список пристроїв, які підтримує ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Обирайте модель, діапазони якої відповідають вашому мобільному оператору.

## Приймачі RTK GPS

Для поправок NTRIP на польотному контролері потрібен приймач з підтримкою RTK (за фазою несучої), наприклад модулі на основі u-blox ZED-F9P, CubePilot Here3+ або Septentrio Mosaic. Звичайні навігаційні модулі, як-от M8N, M9N або M10, не можуть використовувати поправки RTK.

Source: https://docs.uavmatrix.com/uk/reference/supported-hardware/

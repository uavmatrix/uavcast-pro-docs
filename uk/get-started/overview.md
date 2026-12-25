# Що таке UAVcast-Pro?

> UAVcast-Pro перетворює Raspberry Pi або інший Linux-комп’ютер на дроні на канал 4G/LTE для телеметрії MAVLink і відео H.264. Дізнайтеся, як це працює разом із Fleet Manager.

UAVcast-Pro є програмою для супутнього комп’ютера на дроні, зазвичай Raspberry Pi. Вона читає MAVLink із будь-якого польотного контролера MAVLink (ArduPilot або PX4), передає відео H.264 з однієї або двох камер і надсилає і те, і інше на наземну станцію керування через Wi-Fi, Ethernet або модем 4G/LTE. Налаштовуєте та контролюєте програму через вебінтерфейс, який працює на дроні.

UAVmatrix Fleet Manager є хмарною панеллю керування, що працює разом із нею. Сполучіть дрон з UAVcast-Pro з Fleet Manager, і ви зможете бачити весь флот на одній карті, відкривати віддалений термінал, планувати місії та спрямовувати відео й телеметрію на наземні станції без переадресації портів. Fleet Manager входить до кожної ліцензії UAVcast-Pro.

## Як з’єднуються частини

```text
 Польотний контролер ──USB/UART──►  Супутній комп’ютер з UAVcast-Pro
 (ArduPilot, PX4)                   │  маршрутизатор MAVLink, сервер камери, модем,
 Камера(и) ──CSI/USB────────────►   │  VPN, клієнт NTRIP, рекордер, вебінтерфейс
                                    │
                                    ├── UDP 14550 (телеметрія) ─┐
                                    ├── UDP 5600  (відео)    ──┼─► Mission Planner / QGroundControl
                                    │                           │   через LAN, VPN або 4G
                                    └── MQTT/TLS 8883 ──────────┴─► Fleet Manager (необов’язково)
```

- **На дроні**: UAVcast-Pro керує послідовним портом польотного контролера і пересилає MAVLink на кожну наземну станцію, яку ви додали. Сервер камери кодує H.264 і надсилає RTP через UDP на ті самі наземні станції. Без окремого налаштування програма не чекає на вхідні з’єднання для телеметрії.
- **Між дроном і землею**: у локальній мережі достатньо IP-адреси самої наземної станції. Через 4G дрон не має публічної адреси, тому обидва кінці потрібно поставити в VPN. [VPN Fleet Manager](https://docs.uavmatrix.com/uk/uavcast-pro/connectivity/vpn/), який входить до кожної ліцензії, робить це за вас. UAVcast-Pro також може приєднатися до вашої власної мережі Tailscale або ZeroTier.
- **У хмарі**: після сполучення дрон підтримує вихідне з’єднання MQTT з автентифікацією за сертифікатом до Fleet Manager. Див. [Сполучення дрона з Fleet Manager](https://docs.uavmatrix.com/uk/uavcast-pro/fleet-pairing/).

## Що можна робити

| Область | Що робить | Сторінка |
| --- | --- | --- |
| Телеметрія | Автоматично визначає порт і швидкість бод польотного контролера, пересилає MAVLink на будь-яку кількість наземних станцій, має необов’язкові призначення лише для читання | [Польотний контролер](https://docs.uavmatrix.com/uk/uavcast-pro/flight-controller/), [Наземні станції](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/) |
| Відео | Камери Raspberry Pi CSI і USB, дві камери з перемиканням через RC або з подвійним потоком, звук, власні конвеєри GStreamer | [Камера і відео](https://docs.uavmatrix.com/uk/uavcast-pro/camera/) |
| Запис | Записує відео й телеметрію кожного польоту на дроні, з програвачем для аналізу польоту | [Записи](https://docs.uavmatrix.com/uk/uavcast-pro/camera/recordings/) |
| Карта польоту | Жива карта, HUD, озброєння і роззброєння, RTL і Loiter, планувальник місій, інспектор MAVLink, аналіз логів | [Карта польоту](https://docs.uavmatrix.com/uk/uavcast-pro/flight-map/) |
| Підключення | Модеми 4G/LTE з автоматичним APN, VPN Fleet Manager або власна мережа Tailscale чи ZeroTier, динамічний DNS, перемикання пріоритету Wi-Fi і модема | [Підключення](https://docs.uavmatrix.com/uk/uavcast-pro/connectivity/) |
| RTK | Клієнт NTRIP, який надсилає поправки RTCM3 польотному контролеру | [NTRIP / RTK](https://docs.uavmatrix.com/uk/uavcast-pro/flight-controller/ntrip-rtk/) |
| Власні дані | Передавайте дані датчиків і скриптів у MAVLink і будуйте за ними графіки | [Інжектори](https://docs.uavmatrix.com/uk/uavcast-pro/flight-controller/injectors/), [Потоки даних](https://docs.uavmatrix.com/uk/uavcast-pro/data-streams/) |

## Що потрібно

- 64-розрядний Linux-комп’ютер на дроні (arm64 або amd64). Найпоширеніший вибір: Raspberry Pi 3, 4, 5 і Zero 2 W. Працюють і міні-ПК на x86, а з UAVcast-Pro 6.5.3 також NVIDIA Jetson, Orange Pi та інші плати arm64. Див. [Вимоги до обладнання](https://docs.uavmatrix.com/uk/get-started/hardware-requirements/).
- Польотний контролер з MAVLink: ArduPilot або PX4. Кнопки польотних режимів використовують назви режимів ArduPilot.
- Ліцензія UAVcast-Pro з [магазину UAVmatrix](https://uavmatrix.com/products/). Див. [Ліцензування та активація](https://docs.uavmatrix.com/uk/get-started/license-activation/).
- Для польотів за межами зони Wi-Fi: модем 4G/LTE і SIM-картка для передачі даних.

## Наступні кроки

[Швидкий стартВід нового Raspberry Pi до телеметрії та відео в Mission Planner або QGroundControl.](https://docs.uavmatrix.com/uk/get-started/quick-start/)[Встановлення UAVcast-ProОдна команда для Raspberry Pi OS, Debian або Ubuntu (arm64 і amd64).](https://docs.uavmatrix.com/uk/get-started/installation/)[Активація ліцензіїАктивуйте пристрій, перевірте слоти пристроїв і перенесіть ліцензію на нове обладнання.](https://docs.uavmatrix.com/uk/get-started/license-activation/)

Source: https://docs.uavmatrix.com/uk/get-started/overview/

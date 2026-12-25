# Какво е UAVcast-Pro?

> UAVcast-Pro превръща Raspberry Pi или Linux бордов компютър във връзка през 4G/LTE за MAVLink телеметрия и H.264 видео. Вижте как работи с Fleet Manager.

UAVcast-Pro е софтуер за бордовия компютър на дрона, обикновено Raspberry Pi. Той чете MAVLink от всеки MAVLink полетен контролер (ArduPilot или PX4), предава H.264 видео от една или две камери и изпраща и двете към наземната станция през Wi-Fi, Ethernet или 4G/LTE модем. Настройвате го и го наблюдавате от уеб интерфейс, който работи на самия дрон.

UAVmatrix Fleet Manager е облачното табло, което се използва заедно с него. Когато сдвоите дрон с UAVcast-Pro с Fleet Manager, можете да виждате целия флот на една карта, да отворите отдалечен терминал, да планирате мисии и да насочвате видео и телеметрия към наземни станции без пренасочване на портове. Fleet Manager е включен във всеки лиценз на UAVcast-Pro.

## Как се свързват частите

```text
 Полетен контролер ──USB/UART──►  Бордов компютър с UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink рутер, сървър за камерата, модем,
 Камера(и) ──CSI/USB────────────►  │  VPN, NTRIP клиент, записващ модул, уеб UI
                                   │
                                   ├── UDP 14550 (телеметрия) ─┐
                                   ├── UDP 5600  (видео)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   през LAN, VPN или 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (по избор)
```

- **На дрона**: UAVcast-Pro управлява серийния порт на полетния контролер и препраща MAVLink към всяка наземна станция, която добавите. Сървърът за камерата кодира H.264 и изпраща RTP по UDP към същите наземни станции. Нищо не чака входящи телеметрични връзки, докато не го добавите сами.
- **Между дрона и земята**: в локална мрежа е достатъчен собственият IP адрес на наземната станция. През 4G дронът няма публичен адрес, затова поставяте двата края във VPN. [VPN на Fleet Manager](https://docs.uavmatrix.com/bg/uavcast-pro/connectivity/vpn/), който е включен във всеки лиценз, го прави вместо вас. UAVcast-Pro може да се присъедини и към вашата собствена Tailscale или ZeroTier мрежа.
- **В облака**: след сдвояване дронът поддържа изходяща връзка MQTT, удостоверена със сертификат, към Fleet Manager. Вижте [Сдвояване на дрон с Fleet Manager](https://docs.uavmatrix.com/bg/uavcast-pro/fleet-pairing/).

## Какво можете да правите с него

| Област | Какво прави | Страница |
| --- | --- | --- |
| Телеметрия | Открива автоматично порта и скоростта (baud) на полетния контролер, насочва MAVLink към произволен брой наземни станции, по избор и местоназначения само за четене | [Полетен контролер](https://docs.uavmatrix.com/bg/uavcast-pro/flight-controller/), [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/) |
| Видео | Камери Raspberry Pi CSI и USB, две камери с превключване по RC канал или двоен поток, звук, собствен GStreamer pipeline | [Камера и видео](https://docs.uavmatrix.com/bg/uavcast-pro/camera/) |
| Запис | Записва видеото и телеметрията на всеки полет на дрона, с плейър за преглед на полета | [Записи](https://docs.uavmatrix.com/bg/uavcast-pro/camera/recordings/) |
| Карта на полета | Жива карта, HUD на кабината, армиране и дезармиране, RTL и задържане, планировчик на мисии, MAVLink инспектор, анализ на журнали | [Карта на полета](https://docs.uavmatrix.com/bg/uavcast-pro/flight-map/) |
| Свързване | 4G/LTE модеми с автоматичен APN, VPN на Fleet Manager или вашата собствена Tailscale или ZeroTier мрежа, динамичен DNS, приоритет между Wi-Fi и модем | [Свързване](https://docs.uavmatrix.com/bg/uavcast-pro/connectivity/) |
| RTK | NTRIP клиент, който изпраща RTCM3 корекции към полетния контролер | [NTRIP / RTK](https://docs.uavmatrix.com/bg/uavcast-pro/flight-controller/ntrip-rtk/) |
| Собствени данни | Свържете сензори и скриптове с MAVLink и ги визуализирайте в графики | [Инжектори](https://docs.uavmatrix.com/bg/uavcast-pro/flight-controller/injectors/), [Потоци от данни](https://docs.uavmatrix.com/bg/uavcast-pro/data-streams/) |

## Какво ви е необходимо

- 64-битов Linux бордов компютър (arm64 или amd64). Raspberry Pi 3, 4, 5 и Zero 2 W са често срещаният избор. x86 мини компютрите също работят, а NVIDIA Jetson, Orange Pi и други arm64 платки – от UAVcast-Pro 6.5.3. Вижте [Хардуерни изисквания](https://docs.uavmatrix.com/bg/get-started/hardware-requirements/).
- MAVLink полетен контролер: ArduPilot или PX4. Бутоните за полетни режими следват имената на режимите в ArduPilot.
- Лиценз на UAVcast-Pro от [магазина на UAVmatrix](https://uavmatrix.com/products/). Вижте [Лицензиране и активиране](https://docs.uavmatrix.com/bg/get-started/license-activation/).
- За полети извън обхвата на Wi-Fi: 4G/LTE модем и SIM карта с достъп до данни.

## Следващи стъпки

[Бърз стартОт нов Raspberry Pi до телеметрия и видео в Mission Planner или QGroundControl.](https://docs.uavmatrix.com/bg/get-started/quick-start/)[Инсталиране на UAVcast-ProЕдна команда на Raspberry Pi OS, Debian или Ubuntu (arm64 и amd64).](https://docs.uavmatrix.com/bg/get-started/installation/)[Активиране на лицензаАктивирайте на устройство, проверете местата за устройства и преместете лиценза на нов хардуер.](https://docs.uavmatrix.com/bg/get-started/license-activation/)

Source: https://docs.uavmatrix.com/bg/get-started/overview/

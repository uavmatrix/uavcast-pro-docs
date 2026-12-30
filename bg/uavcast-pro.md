# UAVcast-Pro

> Справка за уеб интерфейса на UAVcast-Pro: табло, полетен контролер, карта на полета, наземни станции, камера, модем, VPN, сдвояване с Fleet Manager, потребители и настройки.

Тази част описва всяка страница на уеб интерфейса на UAVcast-Pro в реда на страничната лента на приложението. Всяка страница обяснява за какво е екранът, как се настройва, и изброява всяка настройка със стойността ѝ по подразбиране. Ако сте нови в UAVcast-Pro, започнете с [Бърз старт](https://docs.uavmatrix.com/bg/get-started/quick-start/).

## Работа

[ТаблоСъстоянието на полетния контролер, GPS, връзките, видеото и захранването на един поглед.](https://docs.uavmatrix.com/bg/uavcast-pro/dashboard/)[Потоци от данниПерсонални табла на живо за всяка MAVLink или сензорна стойност.](https://docs.uavmatrix.com/bg/uavcast-pro/data-streams/)[Полетен контролерUSB или UART връзка с автоматично откриване на порт и скорост, NTRIP/RTK и инжектори.](https://docs.uavmatrix.com/bg/uavcast-pro/flight-controller/)[Карта на полетаЖива карта, кабинен HUD, армиране и дезармиране, режими, мисии, радио, инспектор и анализ на журнали.](https://docs.uavmatrix.com/bg/uavcast-pro/flight-map/)[Наземни станции и видеоДестинации и стъпка по стъпка настройка за Mission Planner, QGroundControl, GStreamer, Android и VLC.](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/)

## Свързаност

[МодемHiLink и традиционни 4G/LTE модеми с автоматичен APN.](https://docs.uavmatrix.com/bg/uavcast-pro/connectivity/cellular-modem/)[Виртуална частна мрежаВашата собствена мрежа в Tailscale или ZeroTier, така че телеметрията и видеото да работят през 4G.](https://docs.uavmatrix.com/bg/uavcast-pro/connectivity/vpn/)[Динамичен DNSНасочете име на хост към публичния IP адрес на дрона.](https://docs.uavmatrix.com/bg/uavcast-pro/connectivity/dynamic-dns/)[МрежиИнтерфейси и приоритет между Wi-Fi и модем.](https://docs.uavmatrix.com/bg/uavcast-pro/connectivity/networks/)

## Медия

[Настройки на камератаCSI и USB камери, разделителна способност, битрейт, H.264 с ниска латентност през UDP.](https://docs.uavmatrix.com/bg/uavcast-pro/camera/)[Две камериПревключване с RC канал или двоен поток.](https://docs.uavmatrix.com/bg/uavcast-pro/camera/multi-camera/)[ЗвукЗвук от микрофон в прегледа и към наземните станции.](https://docs.uavmatrix.com/bg/uavcast-pro/camera/audio/)[ЗаписиЗапис на видео и телеметрия на дрона с преглед на полета.](https://docs.uavmatrix.com/bg/uavcast-pro/camera/recordings/)

## Управление

[Управление на флотаСдвояване на дрона с UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/bg/uavcast-pro/fleet-pairing/)[ПотребителиАдминистраторски вход и потребители само за четене.](https://docs.uavmatrix.com/bg/uavcast-pro/users/)[ПриложениеПорт, език, журнали за поддръжка, резервно копие и възстановяване на базата данни.](https://docs.uavmatrix.com/bg/uavcast-pro/application-settings/)

## Портове накратко

| Порт | Посока | За какво |
| --- | --- | --- |
| TCP 80 | Браузър → дрон | Уеб интерфейс (може да се сменя) и HTTP инжектори |
| UDP 14550 | Дрон → наземна станция | MAVLink телеметрия (за всяка дестинация, може да се сменя) |
| UDP 5600 | Дрон → наземна станция | Видео, камера 1 (за всяка дестинация, може да се сменя) |
| UDP 5601 | Дрон → наземна станция | Видео, камера 2 при двоен поток (по подразбиране Видео порт + 1) |
| UDP 5602 | Дрон → наземна станция | Звук (Видео порт + 2) |
| TCP 8889, UDP 8189 | Браузър → дрон | Преглед на живо (WebRTC сигнализация и медия) |
| TCP 8883 | Дрон → Fleet Manager | Връзка с Fleet Manager (MQTT през TLS) |
| TCP 2101 | Дрон → NTRIP сървър | RTK корекции (порт на сървъра) |
| UDP 14600 | Сензор → дрон | UDP инжектор (по подразбиране, може да се сменя) |

Source: https://docs.uavmatrix.com/bg/uavcast-pro/

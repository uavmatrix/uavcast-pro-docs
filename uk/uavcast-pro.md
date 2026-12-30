# UAVcast-Pro

> Довідка з веб-інтерфейсу UAVcast-Pro: панель, польотний контролер, карта польоту, наземні станції, камера, модем, VPN, сполучення з Fleet Manager, користувачі та налаштування.

Цей розділ пояснює кожну сторінку веб-інтерфейсу UAVcast-Pro в порядку бічної панелі застосунку. Кожна сторінка розповідає, для чого вона призначена, як її налаштувати, і перелічує кожне налаштування з типовим значенням. Вперше з UAVcast-Pro? Почніть зі [Швидкого старту](https://docs.uavmatrix.com/uk/get-started/quick-start/).

## Операції

[ПанельСтан польотного контролера, GPS, зв’язку, відео та живлення в одному місці.](https://docs.uavmatrix.com/uk/uavcast-pro/dashboard/)[Потоки данихВласні панелі в реальному часі для будь-якого значення MAVLink або сенсора.](https://docs.uavmatrix.com/uk/uavcast-pro/data-streams/)[Польотний контролерЗв’язок через USB або UART з автоматичним визначенням порту і швидкості, NTRIP/RTK та інжектори.](https://docs.uavmatrix.com/uk/uavcast-pro/flight-controller/)[Карта польотуЖива карта, кабінний HUD, озброєння і роззброєння, режими, місії, радіо, інспектор і аналіз журналів.](https://docs.uavmatrix.com/uk/uavcast-pro/flight-map/)[Наземні станції та відеоПризначення та покрокове налаштування Mission Planner, QGroundControl, GStreamer, Android і VLC.](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/)

## Підключення

[МодемМодеми 4G/LTE HiLink і звичайні, з автоматичним APN.](https://docs.uavmatrix.com/uk/uavcast-pro/connectivity/cellular-modem/)[Віртуальна приватна мережаВаша власна мережа Tailscale або ZeroTier, щоб телеметрія й відео працювали через 4G.](https://docs.uavmatrix.com/uk/uavcast-pro/connectivity/vpn/)[Динамічний DNSТримайте ім’я хоста вказаним на публічну IP-адресу дрона.](https://docs.uavmatrix.com/uk/uavcast-pro/connectivity/dynamic-dns/)[МережіІнтерфейси та пріоритет Wi-Fi і модема.](https://docs.uavmatrix.com/uk/uavcast-pro/connectivity/networks/)

## Медіа

[Налаштування камериКамери CSI і USB, роздільна здатність, бітрейт, H.264 з низькою затримкою через UDP.](https://docs.uavmatrix.com/uk/uavcast-pro/camera/)[Дві камериПеремикання через канал RC або подвійний потік.](https://docs.uavmatrix.com/uk/uavcast-pro/camera/multi-camera/)[ЗвукЗвук з мікрофона в попередньому перегляді та на наземних станціях.](https://docs.uavmatrix.com/uk/uavcast-pro/camera/audio/)[ЗаписиЗапис відео й телеметрії на дроні з переглядом польотів.](https://docs.uavmatrix.com/uk/uavcast-pro/camera/recordings/)

## Керування

[Керування флотомСполучіть дрон з UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/uk/uavcast-pro/fleet-pairing/)[КористувачіВхід для адміністратора та користувачі лише для читання.](https://docs.uavmatrix.com/uk/uavcast-pro/users/)[ЗастосунокПорт, мова, журнали для служби підтримки, резервна копія й відновлення бази даних.](https://docs.uavmatrix.com/uk/uavcast-pro/application-settings/)

## Порти

| Порт | Напрямок | Призначення |
| --- | --- | --- |
| TCP 80 | Браузер → дрон | Веб-інтерфейс (можна змінити) і HTTP-інжектори |
| UDP 14550 | Дрон → наземна станція | Телеметрія MAVLink (для кожного призначення, можна змінити) |
| UDP 5600 | Дрон → наземна станція | Відео, камера 1 (для кожного призначення, можна змінити) |
| UDP 5601 | Дрон → наземна станція | Відео, камера 2 з подвійним потоком (за замовчуванням Порт відео + 1) |
| UDP 5602 | Дрон → наземна станція | Звук (Порт відео + 2) |
| TCP 8889, UDP 8189 | Браузер → дрон | Попередній перегляд наживо (сигналізація та медіа WebRTC) |
| TCP 8883 | Дрон → Fleet Manager | Підключення до Fleet Manager (MQTT через TLS) |
| TCP 2101 | Дрон → сервер NTRIP | Поправки RTK (порт сервера) |
| UDP 14600 | Сенсор → дрон | UDP-інжектор (за замовчуванням, можна змінити) |

Source: https://docs.uavmatrix.com/uk/uavcast-pro/

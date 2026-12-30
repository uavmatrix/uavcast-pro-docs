# Mission Planner

> Під’єднайте Mission Planner до дрона UAVcast-Pro: MAVLink через UDP 14550, відео H.264 наживо в HUD з точним джерелом GStreamer, брандмауер Windows, друга камера та типові помилки.

Mission Planner отримує телеметрію UAVcast-Pro через UDP-порт 14550 і показує відео наживо у своєму HUD через джерело GStreamer на порту 5600. Для телеметрії достатньо одного клацання, а для відео треба один раз вставити конвеєр, який Mission Planner запам’ятовує.

## Перш ніж почати

- На дроні додайте призначення на сторінці [Наземні станції](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/) з IP-адресою цього ПК (VPN-адресою через 4G), з увімкненою **Увімкнути телеметрію**, а для відео також з увімкненою **Увімкнути відео**.
- Камера має транслювати відео. Налаштування: **Камера → Налаштування камери**.
- Актуальна версія Mission Planner для Windows. Дізнайтеся IP-адресу цього ПК командою `ipconfig` у командному рядку.

## Під’єднання телеметрії

1. У правому верхньому куті Mission Planner виберіть **UDP** у випадаючому списку підключення. Швидкість у бодах ігнорується.
2. Натисніть **Connect**.
3. Коли програма запитає порт прослуховування, залиште `14550` (або **Порт телеметрії**, який ви задали на дроні) і натисніть **OK**.
4. Mission Planner завантажить параметри, і дрон з’явиться на карті.

![Вид Flight Data у Mission Planner, під’єднаний через UDP: у вікні зв’язку у верхньому правому куті написано UDP, з’єднання UDP14550-1-QUADRO і кнопка DISCONNECT; у HUD показано DISARMED, Unhealthy AHRS і GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Під’єднано. У вікні у верхньому правому куті видно UDP і з’єднання UDP14550-1-QUADRO, а кнопка тепер має напис DISCONNECT. Це стенд без GPS, тому в HUD написано DISARMED, Unhealthy AHRS і GPS: No Fix.*

## Показ відео в HUD

1. Клацніть правою кнопкою на HUD (штучний горизонт) і виберіть **Video → Set GStreamer Source**.

2. Вставте цей конвеєр і натисніть **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Відео замінить фон HUD протягом кількох секунд. Дані польоту лишаються поверх нього.

*Ілюстрація Mission Planner: контекстне меню HUD з виділеним пунктом Video і його підпунктом Set GStreamer Source.*

*Ілюстрація Mission Planner, спрощено. (1) Клацніть правою кнопкою на HUD, (2) Video, (3) Set GStreamer Source, потім вставте конвеєр.*

Mission Planner використовує власну копію GStreamer для HUD, тож окреме встановлення з [GStreamer на Windows](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-windows/) для цього не потрібне. Якщо Mission Planner пропонує завантажити GStreamer, погодьтеся.

Залиште кінець конвеєра точно таким, як показано: Mission Planner потребує `video/x-raw,format=BGRA ! appsink name=outsink`, щоб намалювати зображення. Змінюйте лише порт.

### Менша затримка

`rtpjitterbuffer` згладжує пакети, які приходять із запізненням, ціною близько 200 мс затримки. На хорошому каналі її можна зменшити:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

На слабкому каналі 4G залиште типовий буфер джитера: зображення розсипається менше.

## Дозвіл Mission Planner у брандмауері Windows

Windows запитає вперше, коли Mission Planner почне слухати мережу. Дозвольте доступ у мережах **Private** і **Public**. Адаптер ZeroTier або Tailscale часто класифікується як **Public**, тож якщо позначити лише Private, VPN буде заблоковано.

Якщо ви закрили це вікно, відкрийте порти в PowerShell з правами адміністратора:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Друга камера (подвійний потік)

Якщо [подвійний потік](https://docs.uavmatrix.com/uk/uavcast-pro/camera/multi-camera/) увімкнено, камера 2 йде на **Порт відео (камера 2)**, типово `5601`. HUD у Mission Planner показує одне джерело. Або перемкніть джерело HUD на порт 5601, коли потрібна камера 2, або дивіться камеру 2 в окремому вікні GStreamer. Див. [GStreamer на Windows](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-windows/).

Звук (Порт відео + 2) Mission Planner ігнорує. Відтворюйте його через GStreamer.

## Типові проблеми

| Симптом | Причина і виправлення |
| --- | --- |
| Підключається через Wi-Fi, але через 4G нічого немає | Призначення використовує LAN-адресу. Вкажіть VPN-адресу цього ПК. |
| *No heartbeat packets received* | Дрон не надсилає дані на цей ПК: неправильна IP-адреса, вимкнено **Увімкнути телеметрію** або брандмауер блокує UDP 14550. |
| Телеметрія працює, HUD чорний | **Увімкнути відео** вимкнено для цього призначення, камера не працює або UDP 5600 заблоковано. Перевірте через [GStreamer на Windows](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-windows/). |
| Відео зависає або розмивається сірими плямами | Втрата пакетів. Знизьте бітрейт на дроні та встановіть **Швидкість відновлення потоку** на 15–30 кадрів. |
| Відео зупиняється, коли відкривається інша програма | На одному UDP-порту може слухати лише одна програма. Закрийте вікно GStreamer або QGroundControl, які також використовують 5600. |

Більше перевірок: [Немає відео в QGroundControl або Mission Planner](https://docs.uavmatrix.com/uk/troubleshooting/no-video-in-gcs/) і [Немає телеметрії на наземній станції](https://docs.uavmatrix.com/uk/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/mission-planner/

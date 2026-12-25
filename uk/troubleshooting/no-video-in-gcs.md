# Немає відео в QGroundControl або Mission Planner

> Телеметрія працює, але відео в QGroundControl або Mission Planner лишається чорним? Перевірте камеру, Увімкнути відео, IP призначення, UDP 5600 і наземну станцію.

Телеметрія приходить і дрон видно на карті, але область відео лишається чорною, або у вікні відео QGroundControl написано **WAITING FOR VIDEO**. Ідіть за перевірками по порядку. Більшість випадків вирішують перевірка 2 або 3.

![Вигляд Fly у QGroundControl, підключеному до апарата ArduPilot: панель інструментів з Not Ready і Stabilize, місія з п’яти точок маршруту на карті з No GPS Lock for Vehicle, і вікно відео в нижньому лівому куті з WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Симптом у QGroundControl: телеметрія приходить (Not Ready і Stabilize на панелі інструментів; No GPS Lock, бо на цьому стенді немає GPS), але вікно відео в нижньому лівому куті показує WAITING FOR VIDEO.*

| Що ви бачите | Імовірна причина | Почніть з |
| --- | --- | --- |
| Відео чорне в наземній станції і в попередньому перегляді UAVcast-Pro | Камера не працює на дроні | [Перевірка 1](https://docs.uavmatrix.com/uk/troubleshooting/no-video-in-gcs/#check-1) |
| Попередній перегляд працює, а наземна станція лишається чорною | Увімкнути відео вимкнено для цієї наземної станції, або IP-адреса неправильна | [Перевірка 2](https://docs.uavmatrix.com/uk/troubleshooting/no-video-in-gcs/#check-2) |
| Вдома на Wi-Fi працювало, по 4G чорне | Призначення використовує локальну IP-адресу, а не VPN-адресу | [Перевірка 2](https://docs.uavmatrix.com/uk/troubleshooting/no-video-in-gcs/#check-2) |
| Здається, все правильно, але на Windows все одно чорне | Брандмауер блокує вхідний UDP на порту 5600 | [Перевірка 3](https://docs.uavmatrix.com/uk/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl показує відео, Mission Planner ні | У Mission Planner не задано джерело GStreamer | [Перевірка 4](https://docs.uavmatrix.com/uk/troubleshooting/no-video-in-gcs/#check-4) |

## Перевірка 1: Переконайтеся, що камера передає на дроні

Якщо дрон не виробляє відео, жодне налаштування наземної станції не допоможе.

1. Відкрийте вебінтерфейс UAVcast-Pro і перейдіть до **Камера → Налаштування камери**.
2. Перевірте, що **Увімкнути камеру?** має значення **Так**, і в **Вибрати камеру** вибрано потрібну камеру.
3. Перевірте, що камера працює: рядок **Відео** на панелі має показувати **Працює**. Якщо камеру зупинено, натисніть **Старт** на сторінці Камера (кнопка показує **Перезапустити**, поки камера працює).
4. Увімкніть **Увімкнути попередній перегляд наживо?** і подивіться на **Попередній перегляд наживо**. Якщо бачите картинку, камера працює, і можна переходити до перевірки 2.
5. Якщо **Вибрати камеру** показує **Камер немає**, перейдіть до [Камеру не виявлено](https://docs.uavmatrix.com/uk/troubleshooting/camera-not-detected/).

![Сторінка налаштувань камери UAVcast-Pro з увімкненою CAM 1 і панеллю Попередній перегляд наживо, де показано Немає доступного відео](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Камера → Налаштування камери з увімкненою CAM 1. Попередній перегляд наживо показує «Немає доступного відео», доки не увімкнено Увімкнути попередній перегляд наживо?.*

> **Попередній перегляд не потік для наземної станції**
>
> Попередній перегляд у браузері йде через вбудований медіасервер (WebRTC на порту 8889). Наземна станція отримує окремий потік H.264 через UDP. Робочий попередній перегляд доводить, що камера працює, але не що потік UDP доходить до вашого ноутбука.

Якщо **Журнали дій** на сторінці Камера повідомляють, що камера *does not support* певну роздільну здатність, виберіть інше значення в **Роздільна здатність**. UAVcast-Pro переходить до найбільшого підтримуваного розміру і записує в журнал, який саме використано.

## Перевірка 2: Перевірте призначення в наземній станції

UAVcast-Pro надсилає відео лише на призначення, де відео увімкнено. Телеметрія і відео мають окремі перемикачі, і **обидва вимкнені для нового призначення**.

1. Перейдіть до **Наземні станції** і знайдіть картку комп’ютера, на якому працює наземна станція.
2. Переконайтеся, що **Увімкнути кінцеву точку** і **Увімкнути відео** обидва увімкнені.
3. Перевірте **IP-адреса або хост призначення**. Це має бути IPv4-адреса комп’ютера з наземною станцією, як її бачить дрон. Імена хостів не приймаються.
4. Перевірте, що **Порт відео** дорівнює `5600` або порту, який слухає ваша наземна станція.
5. Поля зберігаються, коли ви виходите з них або натискаєте Enter. Зелена позначка підтверджує збереження.

![Порт відео 5600 і перемикач Увімкнути відео увімкнено](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Наземні станції: призначення з увімкненим Увімкнути відео і Порт відео 5600.*

> **Летите через 4G? Використовуйте VPN-адресу**
>
> Через мобільний канал дрон не може дістатися до локальної адреси вашого ноутбука (наприклад, `192.168.1.20`). Використовуйте адресу, яку ноутбук має у VPN (VPN Fleet Manager, Tailscale або ZeroTier). У Windows виконайте `ipconfig` і знайдіть адаптер Tailscale або ZeroTier.

Якщо ви використовуєте Fleet Manager, призначення створюються автоматично, коли ви додаєте прив’язку потоку, і кожен додатковий дрон на тій самій наземній станції отримує власні порти. Перевірте порт відео, який показано в прив’язці, а не 5600. Див. [Прив’язки потоків](https://docs.uavmatrix.com/uk/fleet-manager/network/stream-bindings/).

## Перевірка 3: Дозвольте UDP 5600 через брандмауер

Відео надходить як вхідний UDP-трафік. У Windows його блокує за замовчуванням, навіть коли телеметрія проходить, бо наземна станція запитала виняток.

**Windows**

Відкрийте **PowerShell від імені адміністратора** і виконайте:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Адаптери ZeroTier і Tailscale часто відносять до *Public*-мережі. Правило, створене так, діє для всіх профілів.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Брандмауер macOS дозволяє вхідний UDP для застосунків, які ви схвалили. Якщо ви натиснули *Deny*, коли QGroundControl запускався вперше, дозвольте його знову в **Системні налаштування → Мережа → Брандмауер → Параметри**.

## Перевірка 4: Налаштуйте відео в наземній станції

**QGroundControl**

1. Натисніть значок **Q**, потім **Application Settings**.
2. Відкрийте налаштування відео (**Video**, або **General → Video** у старих версіях).
3. Встановіть **Source** на **UDP h.264 Video Stream** і перевірте, що UDP-адреса використовує порт `5600` (**UDP URL** `0.0.0.0:5600` у поточних версіях, **UDP Port** `5600` у старших).
4. Поверніться до вигляду Fly. Плитка відео має показати картинку протягом кількох секунд.

**Mission Planner**

Mission Planner показує відео в HUD. Якщо воно лишається чорним, задайте джерело вручну:

1. Клацніть правою кнопкою миші на HUD і виберіть **Video → Set GStreamer Source**.
2. Вставте цей конвеєр і підтвердьте:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Перевірка 5: Перевірте потік без наземної станції

Ця перевірка прибирає програмне забезпечення наземної станції. Якщо відкривається вікно з відео, дрон, мережа і брандмауер працюють, а проблема в налаштуваннях наземної станції.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: оберіть повне встановлення**
>
> Коли ви встановлюєте GStreamer (MSVC 64-bit runtime), виберіть **Complete**. Варіант Typical не містить декодера H.264, і команда завершується з помилкою `no element "avdec_h264"`.

Закрийте тест, перш ніж знову відкрити наземну станцію: порт 5600 одночасно може слухати лише одна програма. Покрокове налаштування приймача: [Mission Planner](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/qgroundcontrol/), а також GStreamer для [Windows](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-linux/) або [macOS](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-macos/).

> **Відео є, але по 4G смикається?**
>
> Див. [Відео з ривками або затримкою](https://docs.uavmatrix.com/uk/troubleshooting/choppy-or-delayed-video/).

## Усе ще немає відео?

[Завантажте журнали](https://docs.uavmatrix.com/uk/troubleshooting/collect-logs/) з вибраним **Сервер камери** у списку журналів і надішліть їх на **[support@uavmatrix.com](mailto:support@uavmatrix.com)** разом із версією UAVcast-Pro, моделлю камери та наземною станцією, яку ви використовуєте.

Пов’язане: [Налаштування камери](https://docs.uavmatrix.com/uk/uavcast-pro/camera/) · [Наземні станції](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/uk/troubleshooting/no-video-in-gcs/

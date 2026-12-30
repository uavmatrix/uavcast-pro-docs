# QGroundControl

> Отримуйте телеметрію UAVcast-Pro і відео H.264 наживо в QGroundControl на Windows, macOS або Linux: автопідключення UDP 14550, джерело Video UDP h.264 на порту 5600, режим низької затримки та виправлення.

QGroundControl за замовчуванням слухає MAVLink на UDP-порту 14550, тож дрон UAVcast-Pro з’являється, щойно надходить його телеметрія. Для відео один раз встановіть джерело відео на **UDP h.264 Video Stream** на порту 5600. QGroundControl має вбудований GStreamer, тож нічого більше встановлювати не треба. Так само це працює на Windows, macOS і Linux; для планшетів див. [Android](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/android/).

## Перш ніж почати

- На дроні додайте призначення на сторінці [Наземні станції](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/) з IP-адресою цього комп’ютера (VPN-адресою через 4G), з увімкненою **Увімкнути телеметрію**, а для відео також з увімкненою **Увімкнути відео**.
- Камера має транслювати відео. Налаштування: **Камера → Налаштування камери**.
- QGroundControl з [qgroundcontrol.com](https://qgroundcontrol.com/).

## Телеметрія

Запустіть QGroundControl. Протягом кількох секунд після першого пакета з’являється апарат, а на панелі інструментів видно його польотний режим і батарею.

![Вид Fly у QGroundControl, під’єднаний до апарата ArduPilot: на панелі інструментів Not Ready і Stabilize, місія з п’яти точок на карті з No GPS Lock for Vehicle, а у вікні відео в нижньому лівому куті WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Телеметрія працює: на панелі інструментів видно стан апарата та польотний режим (Not Ready, Stabilize). Це стенд без GPS, тому написано No GPS Lock for Vehicle. Вікно відео (внизу ліворуч) показує WAITING FOR VIDEO, доки відео не налаштовано нижче.*

Нічого не з’являється? Перевірте, що автоматичне UDP-підключення увімкнено: значок **Q** → **Application Settings**, потім **AutoConnect to the following devices** → **UDP** позначено (типово). Залежно від версії QGroundControl список AutoConnect є на сторінці **Comm Links** або на сторінці **General**. Якщо на дроні ви задали **Порт телеметрії** відмінний від 14550, натомість додайте з’єднання: **Application Settings** → **Comm Links** → **Add**, оберіть **UDP**, вкажіть обраний порт і натисніть **Connect**.

## Відео

1. Натисніть значок **Q** (ліворуч угорі) → **Application Settings**.
2. Відкрийте сторінку **Video**. У старіших версіях відео є розділом **Video** на сторінці **General**.
3. Встановіть **Source** на **UDP h.264 Video Stream**.
4. Перевірте UDP-адресу. Типове `0.0.0.0:5600` слухає порт 5600, що збігається з типовим **Порт відео** на дроні. Якщо ви змінили **Порт відео** на дроні, вкажіть тут той самий порт. У поточних версіях поле називається **UDP URL**, у старіших показано номер **UDP Port**.
5. Поверніться до вигляду **Fly**. Відео з’явиться у маленькому вікні в кутку. Клацніть його, щоб поміняти місцями відео та карту.

*Ілюстрація налаштувань застосунку QGroundControl: сторінка Video, де Source має значення UDP h.264 Video Stream, UDP-адреса 0.0.0.0:5600 і увімкнено Low Latency Mode.*

*Ілюстрація QGroundControl, спрощено. (1) Значок Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL з портом 5600.*

### Low Latency Mode

У тих самих налаштуваннях відео увімкніть **Low Latency Mode**. Тоді QGroundControl відкидає запізнілі кадри замість того, щоб буферизувати їх, і на хорошому каналі затримка помітно зменшується. На слабкому каналі 4G картинка може смикатися; якщо так, вимкніть режим знову.

## Брандмауер

- **Windows**: дозвольте QGroundControl доступ у мережах **Private** і **Public**, коли Windows запитає. VPN-адаптери (ZeroTier, Tailscale) часто класифікуються як Public. Щоб відкрити порти вручну, див. [Mission Planner: брандмауер Windows](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); діють ті самі правила.
- **macOS**: дозвольте вхідні з’єднання для QGroundControl, коли macOS запитає.
- **Linux**: якщо `ufw` активний, виконайте `sudo ufw allow 14550/udp` і `sudo ufw allow 5600:5602/udp`.

## Друга камера і звук

QGroundControl відтворює один потік відео. Якщо [подвійний потік](https://docs.uavmatrix.com/uk/uavcast-pro/camera/multi-camera/) увімкнено, камера 2 йде на порт 5601: змініть UDP-порт на `5601`, щоб її побачити, або відкрийте камеру 2 у вікні GStreamer ([Windows](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-macos/)) поряд із QGroundControl.

QGroundControl звук ігнорує. Відтворюйте його через GStreamer на Порт відео + 2 (`5602`).

## Типові проблеми

| Симптом | Причина і виправлення |
| --- | --- |
| *Waiting For Vehicle Connection* | Телеметрія не доходить до цього комп’ютера. Перевірте IP-адресу призначення (VPN-IP через 4G), **Увімкнути телеметрію** та брандмауер. |
| Телеметрія працює, у вікні відео написано, що відео немає | **Увімкнути відео** вимкнено, камера не працює, джерело не **UDP h.264 Video Stream**, або UDP 5600 заблоковано. |
| Відео з’являється, а потім зависає через 4G | Втрата пакетів. Знизьте бітрейт на дроні, встановіть **Швидкість відновлення потоку** на 15–30 кадрів і вимкніть **Low Latency Mode**. |
| Апарат з’являється двічі | Два призначення вказують на цей комп’ютер, або друге з’єднання дублює автопідключення. Видаліть одне. |
| Відео зупиняється, коли ви запускаєте тест GStreamer | На одному UDP-порту може слухати лише одна програма. Закрийте одну з них. |

Більше перевірок: [Немає відео в QGroundControl або Mission Planner](https://docs.uavmatrix.com/uk/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/qgroundcontrol/

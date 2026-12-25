# GStreamer у Windows

> Встановіть GStreamer у Windows (MSVC 64-bit, Complete), додайте його до PATH і відтворюйте відео H.264 та звук Opus з UAVcast-Pro через gst-launch-1.0 у PowerShell або cmd. Брандмауер і виправлення.

GStreamer відтворює відеопотік UAVcast-Pro у власному вікні, без програми наземної станції. Використовуйте його, щоб перевірити, чи доходить відео до ПК, дивитися другу камеру поряд із Mission Planner або QGroundControl чи слухати звукову доріжку. Налаштування займає близько п’яти хвилин.

## Перш ніж почати

На дроні додайте призначення на сторінці [Наземні станції](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/) з IP-адресою цього ПК (`ipconfig` її покаже; використовуйте VPN-адресу через 4G) і увімкніть **Увімкнути відео**.

## Крок 1. Встановлення GStreamer

1. Перейдіть на [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) і завантажте інсталятор **runtime** для Windows, **MSVC 64-bit** (не інсталятор для розробки і не MinGW).
2. Запустіть його і для типу встановлення виберіть **Complete**.
3. Запам’ятайте теку встановлення. У новіших інсталяторах це `C:\Program Files\gstreamer\1.0\msvc_x86_64`, у старіших `C:\gstreamer\1.0\msvc_x86_64`.

> **Оберіть Complete, а не Typical**
>
> Встановлення **Typical** не містить декодера H.264 (`avdec_h264`). Тоді наведена нижче команда видає помилку *no element "avdec_h264"*. Запустіть інсталятор ще раз і виберіть **Complete**.

## Крок 2. Додавання GStreamer до PATH

Щоб запускати `gst-launch-1.0` з будь-якої теки, додайте його теку `bin` до свого користувацького PATH. У PowerShell (права адміністратора не потрібні), з вашою текою встановлення:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Закрийте й знову відкрийте термінал, а потім перевірте:

```powershell
gst-launch-1.0 --version
```

Або скористайтеся параметрами Windows: знайдіть **Edit environment variables for your account**, виберіть **Path** → **Edit** → **New** і вставте теку `bin`.

## Крок 3. Відтворення відео

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Залиште одинарні лапки навколо `caps=…`: без них PowerShell розділить значення по комах.

**Командний рядок (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Вікно відкриється, щойно надійде перший ключовий кадр. Закрийте його або натисніть **Ctrl+C** у терміналі, щоб зупинити.

> **Що ви маєте побачити**
>
> 1. Термінал виводить `Setting pipeline to PLAYING ...` і чекає на відео.
> 2. Коли надійдуть перші пакети, `-v` виводить рядки з `caps = application/x-rtp`.
> 3. Відкривається вікно відео із зображенням з камери.
>
> Якщо зупиняється після кроку 1, відео до цього комп’ютера не доходить: див. таблицю усунення несправностей нижче.

Для камери 2 у [подвійному потоці](https://docs.uavmatrix.com/uk/uavcast-pro/camera/multi-camera/) запустіть ту саму команду в другому терміналі з `port=5601`.

### Варіант з меншою затримкою

На хорошому каналі зменште затримку буфера джитера:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

На 4G залиште типовий буфер джитера (першу команду); він приховує запізнілі пакети.

### Запуск подвійним клацанням

Збережіть це як `uavcast-video.cmd` на робочому столі й двічі клацніть на ньому:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Якщо GStreamer немає в PATH, додайте другим рядком `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"`.

## Прослуховування звуку

Увімкніть **Звук** і **Надсилати звук на наземні станції** на сторінці **Камера** дрона. Звук приходить на Порт відео + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

З **Формат** звуку, вибраним як [AAC](https://docs.uavmatrix.com/uk/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Дозвіл через брандмауер

Вперше, коли `gst-launch-1.0` почне слухати порт, Windows запитає, чи дозволити це. Позначте **Private** і **Public** (адаптери VPN часто класифікуються як Public). Щоб відкрити порти для будь-якої програми, виконайте в PowerShell з правами адміністратора:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Усунення несправностей

| Повідомлення або симптом | Що зробити |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer не в PATH. Виконайте крок 2 і відкрийте новий термінал або запускайте команду з теки `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Встановлено Typical. Перевстановіть із **Complete**. |
| *no element "rtph264depay"* або *"udpsrc"* | Та сама причина: не встановлено набори плагінів. Перевстановіть із **Complete**. |
| Працює, але вікно не відкривається | Нічого не надходить. Перевірте IP-адресу призначення на дроні (VPN-IP через 4G), **Увімкнути відео**, камеру та брандмауер. З `-v` рядок із `caps = application/x-rtp` з’являється, щойно надходять пакети. |
| *Could not get/set settings from/on resource* або помилка прив’язки | Порт уже слухає інша програма (Mission Planner, QGroundControl або другий GStreamer). Закрийте її. |
| Зображення розмивається сірим або зависає | Втрата пакетів. Знизьте бітрейт на дроні та встановіть **Швидкість відновлення потоку** на 15–30 кадрів. |
| *erroneous pipeline: could not parse caps* у PowerShell | Бракує лапок навколо `caps=…`, або там подвійні лапки з пробілами. Використовуйте команду для PowerShell точно як показано. |

Linux або Mac? Див. [GStreamer у Linux](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-linux/) або [GStreamer у macOS](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-windows/

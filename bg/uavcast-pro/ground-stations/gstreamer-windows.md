# GStreamer на Windows

> Инсталирайте GStreamer на Windows (MSVC 64-bit, Complete), добавете го към PATH и възпроизведете H.264 видео и Opus звук от UAVcast-Pro с gst-launch-1.0 в PowerShell или cmd. Защитна стена и решения.

GStreamer възпроизвежда видеопотока на UAVcast-Pro в собствен прозорец, без програма за наземна станция. Използвайте го, за да проверите дали видеото стига до компютъра, да гледате втора камера до Mission Planner или QGroundControl или да чуете звуковата писта. Настройката отнема около пет минути.

## Преди да започнете

На дрона добавете получател в [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/) с IP адреса на този компютър (`ipconfig` го показва; при 4G използвайте VPN адреса) и с включено **Включване на видео**.

## Стъпка 1: Инсталирайте GStreamer

1. Отидете на [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) и изтеглете Windows **runtime** инсталатора за **MSVC 64-bit** (не инсталатора за разработка и не MinGW).
2. Стартирайте го и при въпроса за вида на инсталацията изберете **Complete**.
3. Запишете папката за инсталиране. По-новите инсталатори използват `C:\Program Files\gstreamer\1.0\msvc_x86_64`, по-старите – `C:\gstreamer\1.0\msvc_x86_64`.

> **Изберете Complete, а не Typical**
>
> Инсталацията **Typical** пропуска H.264 декодера (`avdec_h264`). Командата по-долу тогава показва *no element "avdec_h264"*. Стартирайте инсталатора отново и изберете **Complete**.

## Стъпка 2: Добавете GStreamer към PATH

За да можете да изпълнявате `gst-launch-1.0` от коя да е папка, добавете папката му `bin` към потребителския PATH. В PowerShell (не са нужни административни права), с вашата папка за инсталиране:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Затворете и отворете отново терминала, после проверете:

```powershell
gst-launch-1.0 --version
```

Или използвайте настройките на Windows: потърсете **Edit environment variables for your account**, изберете **Path** → **Edit** → **New** и поставете папката `bin`.

## Стъпка 3: Възпроизведете видеото

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Запазете единичните кавички около `caps=…`: без тях PowerShell разделя стойността на запетаите.

**Команден ред (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Прозорецът се отваря веднага щом пристигне първият ключов кадър. Затворете го или натиснете **Ctrl+C** в терминала, за да спрете.

> **Какво трябва да видите**
>
> 1. Терминалът показва `Setting pipeline to PLAYING ...` и чака видео.
> 2. Когато пристигнат първите пакети, `-v` показва редове със `caps = application/x-rtp`.
> 3. Отваря се видео прозорец с картината от камерата.
>
> Ако спре след стъпка 1, видеото не стига до този компютър: вижте таблицата за отстраняване на проблеми по-долу.

За камера 2 в [двоен поток](https://docs.uavmatrix.com/bg/uavcast-pro/camera/multi-camera/) изпълнете същата команда във втори терминал с `port=5601`.

### Вариант с по-ниска латентност

При добра връзка намалете закъснението на jitter буфера:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

При 4G оставете jitter буфера по подразбиране (първата команда); той скрива закъснелите пакети.

### Пряк път с двойно щракване

Запишете това като `uavcast-video.cmd` на работния плот и щракнете два пъти върху него:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Ако GStreamer не е в PATH, добавете `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` като втори ред.

## Чуване на звука

Включете **Звук** и **Изпращане на звук към наземните станции** в страницата **Камера** на дрона. Звукът пристига на **Видео порт** + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Когато **Формат** на звука е [AAC](https://docs.uavmatrix.com/bg/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Разрешете през защитната стена

При първото слушане от `gst-launch-1.0` Windows пита дали да го разреши. Отметнете **Private** и **Public** (VPN адаптерите често са Public). За да отворите портовете за всяка програма, вместо това в PowerShell с административни права:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Отстраняване на проблеми

| Съобщение или симптом | Решение |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer не е в PATH. Направете стъпка 2 и отворете нов терминал, или стартирайте командата от папката `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Инсталирана е Typical. Инсталирайте отново с **Complete**. |
| *no element "rtph264depay"* или *"udpsrc"* | Същата причина: наборите приставки не са инсталирани. Инсталирайте отново с **Complete**. |
| Работи, но не се отваря прозорец | Нищо не пристига. Проверете IP адреса на получателя на дрона (VPN IP при 4G), **Включване на видео**, камерата и защитната стена. С `-v` се появява ред със `caps = application/x-rtp`, щом пристигнат пакети. |
| *Could not get/set settings from/on resource* или грешка при свързване | Друга програма (Mission Planner, QGroundControl, втори GStreamer) вече слуша на този порт. Затворете я. |
| Картината се размазва, посивява или замръзва | Загуба на пакети. Намалете битрейта на дрона и задайте **Скорост на възстановяване на потока** на 15–30 кадъра. |
| *erroneous pipeline: could not parse caps* в PowerShell | Липсват кавичките около `caps=…` или са двойни кавички с интервали. Използвайте командата в PowerShell точно както е показана. |

Linux или Mac? Вижте [GStreamer на Linux](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-linux/) или [GStreamer на macOS](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-windows/

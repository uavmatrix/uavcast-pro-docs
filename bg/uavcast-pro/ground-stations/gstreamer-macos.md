# GStreamer на macOS

> Инсталирайте GStreamer на Mac с Homebrew или с официалния пакет и възпроизведете H.264 видео и Opus звук от дрон с UAVcast-Pro с gst-launch-1.0, плюс запитването на защитната стена на macOS.

GStreamer възпроизвежда видеопотока на UAVcast-Pro в прозорец от Терминал. Използвайте го, за да тествате видеопътя, да гледате втора камера до QGroundControl или да чуете звука. Работи на Mac с Apple silicon и на Mac с Intel процесор.

## Преди да започнете

На дрона добавете получател в [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/) с IP адреса на този Mac (**Системни настройки → Мрежа**; при 4G използвайте VPN адреса) и с включено **Включване на видео**.

## Инсталиране на GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Формулата за Homebrew включва наборите приставки base, good, bad, ugly и libav, така че `avdec_h264` е наличен.

**Официален пакет**

1. Изтеглете macOS **runtime** пакета от [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) и го инсталирайте.

2. Добавете го към PATH в Терминал:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Проверете инсталацията с `gst-launch-1.0 --version`, а H.264 декодера – с `gst-inspect-1.0 avdec_h264` (извежда подробностите за елемента; *No such element or plugin* означава, че липсва).

## Възпроизвеждане на видеото

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

При първото стартиране macOS пита дали `gst-launch-1.0` може да приема входящи мрежови връзки. Изберете **Разрешаване**. Прозорецът се отваря, когато пристигне първият ключов кадър. Натиснете **Ctrl+C** в Терминал, за да спрете.

> **Какво трябва да видите**
>
> 1. Терминалът показва `Setting pipeline to PLAYING ...` и чака видео.
> 2. Когато пристигнат първите пакети, `-v` показва редове със `caps = application/x-rtp`.
> 3. Отваря се видео прозорец с картината от камерата.
>
> Ако спре след стъпка 1, видеото не стига до този компютър: вижте таблицата за отстраняване на проблеми по-долу.

- **Камера 2** в [двоен поток](https://docs.uavmatrix.com/bg/uavcast-pro/camera/multi-camera/): изпълнете командата отново с `port=5601`.
- **По-ниска латентност** при добра връзка: заменете `rtpjitterbuffer` с `rtpjitterbuffer latency=0`.
- Ако прозорец не се появи, въпреки че пакетите пристигат, заменете `autovideosink` с `osxvideosink`.

## Чуване на звука

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Когато **Формат** на звука е [AAC](https://docs.uavmatrix.com/bg/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

За звук са нужни включени **Звук** и **Изпращане на звук към наземните станции** в страницата **Камера** на дрона.

## Отстраняване на проблеми

| Съобщение или симптом | Решение |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: изпълнете `brew doctor`. Официален пакет: добавете папката `bin` на framework-а към PATH, както е показано по-горе. |
| *no element "avdec_h264"* | Липсва приставката libav. Инсталирайте отново с Homebrew или инсталирайте пълния официален пакет runtime. |
| Работи, но няма прозорец | Нищо не пристига. Проверете IP адреса на получателя, **Включване на видео** и дали сте разрешили входящите връзки (**Системни настройки → Мрежа → Защитна стена → Опции**). |
| Грешка при свързване при старт | QGroundControl или друг GStreamer вече ползва порта. Затворете го. |

Source: https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-macos/

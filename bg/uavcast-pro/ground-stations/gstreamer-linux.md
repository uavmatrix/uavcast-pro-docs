# GStreamer на Linux

> Инсталирайте GStreamer на Ubuntu, Debian или Fedora и възпроизведете H.264 видео и Opus звук от дрон с UAVcast-Pro с gst-launch-1.0, включително втора камера, ниска латентност и ufw.

GStreamer възпроизвежда видеопотока на UAVcast-Pro в прозорец с една команда. Използвайте го, за да тествате видеопътя, да гледате втора камера или да чуете звука. Работи на всеки настолен Linux, включително на Raspberry Pi, използван като наземна станция.

## Преди да започнете

На дрона добавете получател в [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/) с IP адреса на този компютър (`ip -4 addr`; при 4G използвайте VPN адреса) и с включено **Включване на видео**.

## Инсталиране на GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` осигурява H.264 декодера (`avdec_h264`). Без него командата по-долу не работи.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Собствените хранилища на Fedora пропускат по-голямата част от поддръжката на H.264 заради патенти, затова `avdec_h264` може да липсва и след това. Ако проверката по-долу не мине, включете [RPM Fusion](https://rpmfusion.org/) и следвайте ръководството му за мултимедия, за да получите пълните кодек библиотеки.

Проверете, че H.264 декодерът е наличен:

```bash
gst-inspect-1.0 avdec_h264
```

Извежда подробностите за елемента. *No such element or plugin* означава, че декодерът липсва.

## Възпроизвеждане на видеото

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Прозорецът се отваря, когато пристигне първият ключов кадър. Натиснете **Ctrl+C**, за да спрете.

> **Какво трябва да видите**
>
> 1. Терминалът показва `Setting pipeline to PLAYING ...` и чака видео.
> 2. Когато пристигнат първите пакети, `-v` показва редове със `caps = application/x-rtp`.
> 3. Отваря се видео прозорец с картината от камерата.
>
> Ако спре след стъпка 1, видеото не стига до този компютър: вижте таблицата за отстраняване на проблеми по-долу.

- **Камера 2** в [двоен поток](https://docs.uavmatrix.com/bg/uavcast-pro/camera/multi-camera/): изпълнете командата отново с `port=5601`.
- **По-ниска латентност** при добра връзка: заменете `rtpjitterbuffer` с `rtpjitterbuffer latency=0`. При 4G оставете стойността по подразбиране.

## Чуване на звука

С включено **Изпращане на звук към наземните станции** звукът пристига на **Видео порт** + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Когато **Формат** на звука е [AAC](https://docs.uavmatrix.com/bg/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Защитна стена

Повечето настолни дистрибуции не блокират входящия UDP. Ако `ufw` е активен:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Отстраняване на проблеми

| Съобщение или симптом | Решение |
| --- | --- |
| *no element "avdec_h264"* | Инсталирайте `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Инсталирайте `gstreamer1.0-plugins-good`. |
| Работи, но няма прозорец | Нищо не пристига. Проверете IP адреса на получателя на дрона, **Включване на видео** и защитната стена. `sudo tcpdump -ni any udp port 5600` показва дали пакетите стигат до компютъра. |
| Грешка при свързване при старт | Друга програма (QGroundControl, друг GStreamer) слуша на порта. Затворете я. |
| Прозорецът се отваря, картината се размазва и посивява | Загуба на пакети. Намалете битрейта на дрона и задайте **Скорост на възстановяване на потока** на 15–30 кадъра. |

Source: https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-linux/

# GStreamer у Linux

> Встановіть GStreamer на Ubuntu, Debian або Fedora і відтворюйте відео H.264 з дрона та звук Opus з UAVcast-Pro через gst-launch-1.0, зокрема другу камеру, низьку затримку та ufw.

GStreamer відтворює відеопотік UAVcast-Pro у вікні однією командою. Використовуйте його, щоб перевірити шлях відео, дивитися другу камеру або слухати звук. Працює на будь-якому настільному Linux, зокрема на Raspberry Pi як наземній станції.

## Перш ніж почати

На дроні додайте призначення на сторінці [Наземні станції](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/) з IP-адресою цього комп’ютера (`ip -4 addr`; використовуйте VPN-адресу через 4G) і увімкніть **Увімкнути відео**.

## Встановлення GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` дає декодер H.264 (`avdec_h264`). Без нього наведена нижче команда видає помилку.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Репозиторії самої Fedora з патентних міркувань не містять більшості підтримки H.264, тож `avdec_h264` після цього може бути відсутній. Якщо перевірка нижче не проходить, увімкніть [RPM Fusion](https://rpmfusion.org/) і дотримуйтеся його посібника з мультимедіа, щоб отримати повні бібліотеки кодеків.

Перевірте, що декодер H.264 є:

```bash
gst-inspect-1.0 avdec_h264
```

Команда виводить відомості про елемент. *No such element or plugin* означає, що декодера немає.

## Відтворення відео

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Вікно відкриється, щойно надійде перший ключовий кадр. Натисніть **Ctrl+C**, щоб зупинити.

> **Що ви маєте побачити**
>
> 1. Термінал виводить `Setting pipeline to PLAYING ...` і чекає на відео.
> 2. Коли надходять перші пакети, `-v` виводить рядки з `caps = application/x-rtp`.
> 3. Відкривається вікно відео із зображенням з камери.
>
> Якщо зупиняється після кроку 1, відео до цього комп’ютера не доходить: див. таблицю усунення несправностей нижче.

- **Камера 2** у [подвійному потоці](https://docs.uavmatrix.com/uk/uavcast-pro/camera/multi-camera/): запустіть знову з `port=5601`.
- **Менша затримка** на хорошому каналі: замініть `rtpjitterbuffer` на `rtpjitterbuffer latency=0`. На 4G залиште типове значення.

## Прослуховування звуку

З увімкненою опцією **Надсилати звук на наземні станції** звук приходить на Порт відео + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

З **Формат** звуку, вибраним як [AAC](https://docs.uavmatrix.com/uk/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Брандмауер

Більшість настільних дистрибутивів не блокує вхідний UDP. Якщо `ufw` активний:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Усунення несправностей

| Повідомлення або симптом | Що зробити |
| --- | --- |
| *no element "avdec_h264"* | Встановіть `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Встановіть `gstreamer1.0-plugins-good`. |
| Працює, але вікна немає | Нічого не надходить. Перевірте IP-адресу призначення на дроні, **Увімкнути відео** і брандмауер. `sudo tcpdump -ni any udp port 5600` покаже, чи доходять пакети до комп’ютера. |
| Помилка прив’язки під час запуску | Порт слухає інша програма (QGroundControl або інший GStreamer). Закрийте її. |
| Вікно відкрилося, але зображення розмивається сірим | Втрата пакетів. Знизьте бітрейт на дроні та встановіть **Швидкість відновлення потоку** на 15–30 кадрів. |

Source: https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-linux/

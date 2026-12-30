# GStreamer у macOS

> Встановіть GStreamer на Mac через Homebrew або офіційний пакет і відтворюйте відео H.264 з дрона та звук Opus з UAVcast-Pro через gst-launch-1.0, а також запит брандмауера macOS.

GStreamer відтворює відеопотік UAVcast-Pro у вікні з Terminal. Використовуйте його, щоб перевірити шлях відео, дивитися другу камеру поряд із QGroundControl або слухати звук. Працює на Mac з Apple silicon і на Intel.

## Перш ніж почати

На дроні додайте призначення на сторінці [Наземні станції](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/) з IP-адресою цього Mac (**System Settings → Network**; використовуйте VPN-адресу через 4G) і увімкніть **Увімкнути відео**.

## Встановлення GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Формула Homebrew містить набори плагінів base, good, bad, ugly і libav, тож `avdec_h264` там є.

**Офіційний пакет**

1. Завантажте пакет **runtime** для macOS зі [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) і встановіть його.

2. Додайте його до PATH у Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Перевірте встановлення командою `gst-launch-1.0 --version`, а декодер H.264 перевірте командою `gst-inspect-1.0 avdec_h264` (вона виводить відомості про елемент; *No such element or plugin* означає, що його немає).

## Відтворення відео

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Уперше macOS запитає, чи може `gst-launch-1.0` приймати вхідні мережеві з’єднання. Виберіть **Дозволити**. Вікно відкриється, щойно надійде перший ключовий кадр. Натисніть **Ctrl+C** у Terminal, щоб зупинити.

> **Що ви маєте побачити**
>
> 1. Термінал виводить `Setting pipeline to PLAYING ...` і чекає на відео.
> 2. Коли надходять перші пакети, `-v` виводить рядки з `caps = application/x-rtp`.
> 3. Відкривається вікно відео із зображенням з камери.
>
> Якщо зупиняється після кроку 1, відео до цього комп’ютера не доходить: див. таблицю усунення несправностей нижче.

- **Камера 2** у [подвійному потоці](https://docs.uavmatrix.com/uk/uavcast-pro/camera/multi-camera/): запустіть знову з `port=5601`.
- **Менша затримка** на хорошому каналі: замініть `rtpjitterbuffer` на `rtpjitterbuffer latency=0`.
- Якщо вікна немає, хоча пакети надходять, замініть `autovideosink` на `osxvideosink`.

## Прослуховування звуку

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

З **Формат** звуку, вибраним як [AAC](https://docs.uavmatrix.com/uk/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Для звуку на дроні на сторінці **Камера** мають бути увімкнені **Звук** і **Надсилати звук на наземні станції**.

## Усунення несправностей

| Повідомлення або симптом | Що зробити |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: виконайте `brew doctor`. Офіційний пакет: додайте теку `bin` фреймворку до PATH, як показано вище. |
| *no element "avdec_h264"* | Немає плагіна libav. Перевстановіть через Homebrew або встановіть повний офіційний пакет runtime. |
| Працює, але вікна немає | Нічого не надходить. Перевірте IP-адресу призначення, **Увімкнути відео** і те, що ви дозволили вхідні з’єднання (**System Settings → Network → Firewall → Options**). |
| Помилка прив’язки під час запуску | Порт уже використовує QGroundControl або інший GStreamer. Закрийте його. |

Source: https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-macos/

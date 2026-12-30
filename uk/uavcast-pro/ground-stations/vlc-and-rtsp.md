# VLC і RTSP

> Відтворюйте відео H.264 RTP з UAVcast-Pro у VLC за допомогою файлу SDP або отримуйте відео з камери дрона через RTSP на порту 8554 для ПК, відеостіни чи стороннього програмного забезпечення.

VLC може відтворювати потік UAVcast-Pro за допомогою невеликого файлу SDP, який його описує. Якщо ж ви хочете забирати відео з дрона, а не чекати, поки його надішле сам дрон, медіасервер дрона також пропонує кожну камеру через RTSP. Обидва варіанти додають більше затримки, ніж QGroundControl, Mission Planner або GStreamer, тож використовуйте їх для перегляду й запису, а не для польоту.

## Відтворення потоку UDP у VLC

1. На дроні додайте призначення на сторінці [Наземні станції](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/) з IP-адресою цього комп’ютера та увімкненою опцією **Увімкнути відео**.

2. Збережіть це як `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Відкрийте його у VLC через **Media → Open File**.

Для камери 2 у подвійному потоці зробіть копію з `m=video 5601`. Щоб додати звукову доріжку, допишіть в кінець:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Якщо для звуку вибрано **Формат** [AAC](https://docs.uavmatrix.com/uk/uavcast-pro/camera/audio/#aac), натомість допишіть це:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Щоб зменшити затримку, знизьте **Network caching** у VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). У будь-якому разі затримка буде більшою, ніж у GStreamer.

## Отримання відео з дрона через RTSP

Поки камера працює з позначеною опцією **Увімкнути попередній перегляд наживо?** або з увімкненим записом камери, медіасервер дрона публікує кожну камеру через RTSP (лише TCP) на порту 8554:

```text
rtsp://<drone-ip>:8554/camera     # камера 1
rtsp://<drone-ip>:8554/camera2    # камера 2 (подвійний потік)
```

Якщо **Звук** увімкнено, звук іде в тому самому потоці, у [форматі, який ви обрали](https://docs.uavmatrix.com/uk/uavcast-pro/camera/audio/#aac).

Відкрийте потік у VLC (**Media → Open Network Stream**), у системі керування відео або за допомогою GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Використовуйте це в локальній мережі або через VPN. Не переадресовуйте порт 8554 в інтернет: у потоку немає пароля.

## Який спосіб обрати?

| Вам потрібно | Що використати |
| --- | --- |
| Летіти з відео | [QGroundControl](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/qgroundcontrol/) або [Mission Planner](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/mission-planner/) |
| Швидку перевірку, друге вікно камери або звук | GStreamer на [Windows](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-linux/) або [macOS](https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, бо він уже встановлений | Файл SDP, наведений вище |
| ПК або систему, яка має сама отримувати відео | RTSP |

Source: https://docs.uavmatrix.com/uk/uavcast-pro/ground-stations/vlc-and-rtsp/

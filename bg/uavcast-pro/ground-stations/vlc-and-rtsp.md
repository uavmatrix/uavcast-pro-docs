# VLC и RTSP

> Възпроизведете H.264 RTP видео на UAVcast-Pro във VLC с SDP файл или вземете камерата от дрона през RTSP на порт 8554 за компютър за записи, видеостена или софтуер на трета страна.

VLC може да възпроизведе видеопотока на UAVcast-Pro с малък SDP файл, който го описва. Ако предпочитате да вземате видеото от дрона, вместо то да ви бъде изпращано, медийният сървър на дрона предлага и всяка камера по RTSP. И двата метода добавят повече закъснение от QGroundControl, Mission Planner или GStreamer, затова ги използвайте за гледане и записване, не за полет.

## Възпроизвеждане на UDP потока във VLC

1. На дрона добавете получател в [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/) с IP адреса на този компютър и с включено **Включване на видео**.

2. Запишете това като `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Отворете го във VLC с **Media → Open File**.

За камера 2 при двоен поток направете копие с `m=video 5601`. За да добавите звуковата писта, допишете:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Когато **Формат** на звука е [AAC](https://docs.uavmatrix.com/bg/uavcast-pro/camera/audio/#aac), допишете това:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

За да намалите закъснението, намалете **Network caching** във VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Очаквайте все пак по-голямо закъснение от GStreamer.

## Изтегляне на видеото от дрона през RTSP

Докато камерата работи с включено **Включване на преглед на живо?** или с включен запис от камерата, медийният сървър на дрона публикува всяка камера през RTSP (само TCP) на порт 8554:

```text
rtsp://<drone-ip>:8554/camera     # камера 1
rtsp://<drone-ip>:8554/camera2    # камера 2 (двоен поток)
```

С включено **Звук** звукът е в същия поток, във [формата, който сте избрали](https://docs.uavmatrix.com/bg/uavcast-pro/camera/audio/#aac).

Отворете го във VLC (**Media → Open Network Stream**), в система за управление на видео или с GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Използвайте това в локалната мрежа или през VPN. Не пренасочвайте порт 8554 към интернет: потокът няма парола.

## Кой метод да използвате?

| Искате | Използвайте |
| --- | --- |
| Да летите с видео | [QGroundControl](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/qgroundcontrol/) или [Mission Planner](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/mission-planner/) |
| Бърз тест, прозорец за втора камера или звук | GStreamer на [Windows](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-linux/) или [macOS](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, защото вече е инсталиран | SDP файла по-горе |
| Компютър или система, която сама да извлича видеото | RTSP |

Source: https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/vlc-and-rtsp/

# Собствен GStreamer pipeline

> Използвайте собствен GStreamer pipeline в UAVcast-Pro за RTSP IP камера, термокамера, H.265 или тестов модел, с примери и обяснение как работят прегледът и дестинациите.

Когато вградената поддръжка на камери не покрива вашата камера, задайте на UAVcast-Pro собствен GStreamer pipeline. Типични случаи са RTSP IP камера или камера на гимбал, термокамера, H.265 или изпращане към фиксиран адрес. UAVcast-Pro пуска pipeline като услуга на камерата, рестартира го при грешка и може да захранва прегледа на живо и записващото устройство.

> **IP камера или гимбал с RTSP не се нуждае от pipeline**
>
> Добавете го като [мрежова камера](https://docs.uavmatrix.com/bg/uavcast-pro/camera/network-camera/). Тогава той използва списъка ви с наземни станции, директната връзка, двоен поток и RC превключване, както всяка друга камера, и се свързва отново сам.

## Настройка на собствен pipeline

1. Отворете **Камера → Настройки на камерата**.
2. Щракнете върху слота **КАМ 1** и изберете **Въведете собствен pipeline**.
3. Напишете pipeline в полето **Собствен pipeline**, без префикса `gst-launch-1.0`. (Ако го поставите с префикса, UAVcast-Pro го премахва.)
4. Изберете **Старт** (или **Рестартиране**) и проверете в **Журнали на действията** за грешки.

> **Собственият pipeline игнорира списъка с наземни станции**
>
> Pipeline определя къде отива видеото. **Видео порт** и **Включване на видео** в [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/) нямат ефект: поставете адреса и порта на наземната станция в `udpsink` на pipeline.

Проверете pipeline през SSH с `gst-launch-1.0 -v <pipeline>`, преди да го поставите. Там съобщенията за грешки са по-ясни.

## Примери

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

Заменете IP адресите с адресите на вашите наземни станции (VPN адреси през 4G).

## Преглед на живо и запис

Когато е отметнато **Включване на преглед на живо?**, UAVcast-Pro добавя клон към вашия pipeline, който изпраща кодираното видео към вградения медиен сървър. Така прегледът, видеопрозорецът на Карта на полета и записът продължават да работят. Мястото се намира автоматично:

- Ако pipeline има `tee name=t`, клонът се добавя от този tee.
- Иначе потокът се разделя точно преди `rtph264pay` или `rtph265pay`.
- При RTSP източник без познат parser pipeline се оставя както е и прегледът липсва.

За най-предвидим резултат завършете кодирания поток с `h264parse` и `tee name=t`, а вашия `udpsink` поставете на клон от този tee.

## Ограничения

- Двоен поток, превключването с RC и настройките за всяка камера не важат за собствен pipeline. Pipeline е цялата настройка на видеото.
- Настройките за разделителна способност, FPS, битрейт и обръщане са скрити, защото pipeline ги задава.

Source: https://docs.uavmatrix.com/bg/uavcast-pro/camera/custom-pipeline/

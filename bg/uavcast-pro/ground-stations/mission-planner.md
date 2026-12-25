# Mission Planner

> Свържете Mission Planner с дрон на UAVcast-Pro: MAVLink през UDP 14550, видео H.264 на живо в HUD с точния GStreamer източник, защитна стена на Windows, втора камера и чести грешки.

Mission Planner получава телеметрията на UAVcast-Pro през UDP порт 14550 и показва видеото на живо в HUD чрез GStreamer източник на порт 5600. Телеметрията се свързва с едно щракване; видеото изисква конвейер, който се поставя веднъж, а Mission Planner го запомня.

## Преди да започнете

- На дрона – получател в [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/) с IP адреса на този компютър (VPN адреса при 4G), с включено **Включване на телеметрия**, а за видео – и **Включване на видео**.
- Камерата да изпраща поток в **Камера → Настройки на камерата**.
- Актуална версия на Mission Planner за Windows. IP адреса на този компютър намерете с `ipconfig` в Command Prompt.

## Свързване на телеметрията

1. В горния десен ъгъл на Mission Planner изберете **UDP** в падащото меню за връзка. Скоростта на предаване се игнорира.
2. Изберете **Connect**.
3. Когато поиска порт за слушане, оставете `14550` (или **Порт за телеметрия**, който сте задали на дрона) и изберете **OK**.
4. Mission Planner изтегля параметрите и дронът се появява на картата.

![Mission Planner, изглед Flight Data, свързан през UDP: горното дясно поле показва UDP, връзката UDP14550-1-QUADRO и бутона DISCONNECT; HUD показва DISARMED, Unhealthy AHRS и GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Свързано. В горното дясно поле се виждат UDP и връзката UDP14550-1-QUADRO, а бутонът вече е DISCONNECT. Това е тестов стенд без GPS, затова HUD показва DISARMED, Unhealthy AHRS и GPS: No Fix.*

## Показване на видеото в HUD

1. Щракнете с десен бутон върху HUD (изкуствения хоризонт) и изберете **Video → Set GStreamer Source**.

2. Поставете този конвейер и изберете **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Видеото замества фона на HUD в рамките на няколко секунди. Данните за полета остават върху него.

*Илюстрация на Mission Planner: меню с десен бутон на HUD с подчертано Video и подточката Set GStreamer Source.*

*Илюстрация Mission Planner, опростено. (1) Щракнете с десен бутон върху HUD, (2) Video, (3) Set GStreamer Source, после поставете конвейера.*

Mission Planner използва собствено копие на GStreamer за HUD, затова за това не ви е нужна отделната инсталация от [GStreamer на Windows](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-windows/). Ако Mission Planner предложи да изтегли GStreamer, позволете му.

Запазете края на конвейера точно както е показан: Mission Planner се нуждае от `video/x-raw,format=BGRA ! appsink name=outsink`, за да изчертае картината. Променяйте само порта.

### По-ниска латентност

`rtpjitterbuffer` изглажда пакетите, които пристигат закъсняло, за сметка на около 200 ms закъснение. При добра връзка можете да го намалите:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

При слаб 4G оставете jitter буфера по подразбиране; картината се къса по-малко.

## Разрешаване на Mission Planner през защитната стена на Windows

Windows пита при първото слушане на Mission Planner в мрежата. Разрешете го за мрежите **Private** и **Public**. ZeroTier или Tailscale адаптерът често е определен като **Public**, така че ако отметнете само Private, блокирате VPN-а.

Ако сте затворили запитването, отворете портовете в PowerShell с административни права:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Втора камера (двоен поток)

С [двоен поток](https://docs.uavmatrix.com/bg/uavcast-pro/camera/multi-camera/) камера 2 отива към **Видео порт (камера 2)**, по подразбиране `5601`. HUD на Mission Planner показва един източник. Или превключете източника на HUD на порт 5601, когато ви трябва камера 2, или гледайте камера 2 в отделен прозорец на GStreamer: вижте [GStreamer на Windows](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-windows/).

Звукът (Видео порт + 2) се игнорира от Mission Planner. Пуснете го с GStreamer.

## Чести проблеми

| Симптом | Причина и решение |
| --- | --- |
| Свързва се през Wi-Fi, през 4G нищо | Получателят използва LAN IP адреса. Използвайте VPN IP адреса на този компютър. |
| *No heartbeat packets received* | Дронът не изпраща към този компютър: грешен IP адрес, **Включване на телеметрия** е изключено или защитната стена блокира UDP 14550. |
| Телеметрията работи, HUD остава черен | **Включване на видео** е изключено за този получател, камерата не работи или UDP 5600 е блокиран. Тествайте с [GStreamer на Windows](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-windows/). |
| Видеото замръзва или се размазва в сиво | Загуба на пакети. Намалете битрейта на дрона и задайте **Скорост на възстановяване на потока** на 15–30 кадъра. |
| Видеото спира, когато се отвори друга програма | Само една програма може да слуша UDP порт. Затворете GStreamer прозореца или QGroundControl, който ползва също 5600. |

Още проверки: [Няма видео в QGroundControl или Mission Planner](https://docs.uavmatrix.com/bg/troubleshooting/no-video-in-gcs/) и [Няма телеметрия в наземната станция](https://docs.uavmatrix.com/bg/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/mission-planner/

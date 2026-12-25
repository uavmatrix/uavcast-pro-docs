# QGroundControl

> Вкарайте телеметрията и живото H.264 видео на UAVcast-Pro в QGroundControl на Windows, macOS или Linux: автоматично свързване по UDP 14550, UDP h.264 източник на порт 5600, режим с ниска латентност и решения.

QGroundControl слуша MAVLink по подразбиране на UDP порт 14550, така че дронът на UAVcast-Pro се появява веднага щом пристигне телеметрията му. За видео задайте веднъж видео източника на **UDP h.264 Video Stream** на порт 5600. QGroundControl има вграден GStreamer, така че нищо друго не трябва да се инсталира. Работи еднакво на Windows, macOS и Linux; за таблети вижте [Android](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/android/).

## Преди да започнете

- На дрона – получател в [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/) с IP адреса на този компютър (VPN адреса при 4G), с включено **Включване на телеметрия**, а за видео – и **Включване на видео**.
- Камерата да изпраща поток в **Камера → Настройки на камерата**.
- QGroundControl от [qgroundcontrol.com](https://qgroundcontrol.com/).

## Телеметрия

Стартирайте QGroundControl. Няколко секунди след първия пакет апаратът се появява, а лентата с инструменти показва режима на полет и батерията.

![QGroundControl, изглед Fly, свързан с апарат ArduPilot: лента с инструменти с Not Ready и Stabilize, мисия от пет пътни точки на картата, No GPS Lock for Vehicle, и прозорец с видео в долния ляв ъгъл с WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Телеметрията работи: лентата с инструменти показва състоянието на апарата и режима на полет (Not Ready, Stabilize). Това е тестов стенд без GPS, оттам и No GPS Lock for Vehicle. Прозорецът с видео (долу вляво) показва WAITING FOR VIDEO, докато видеото не бъде настроено по-долу.*

Нищо не се появява? Проверете дали автоматичното свързване през UDP е включено: иконата **Q** → **Application Settings**, после **AutoConnect to the following devices** → **UDP** отметнато (по подразбиране). В зависимост от версията на QGroundControl списъкът за AutoConnect е на страницата **Comm Links** или на страницата **General**. Ако на дрона сте задали **Порт за телеметрия** различен от 14550, добавете връзка: **Application Settings** → **Comm Links** → **Add**, изберете **UDP**, порта, който сте задали, и после **Connect**.

## Видео

1. Изберете иконата **Q** (горе вляво) → **Application Settings**.
2. Отворете страницата **Video**. В по-старите версии видеото е секция **Video** в страницата **General**.
3. Задайте **Source** на **UDP h.264 Video Stream**.
4. Проверете UDP адреса. По подразбиране `0.0.0.0:5600` слуша на порт 5600, който съвпада с подразбиращия се **Видео порт** на дрона. Ако сте променили **Видео порт** на дрона, използвайте този порт тук. Новите версии наричат полето **UDP URL**; по-старите показват номер **UDP Port**.
5. Върнете се към изгледа **Fly**. Видеото се появява в малкия прозорец в ъгъла. Щракнете върху него, за да смените видеото и картата.

*Илюстрация на настройките на QGroundControl: страницата Video с Source на UDP h.264 Video Stream, UDP адрес 0.0.0.0:5600 и Low Latency Mode.*

*Илюстрация QGroundControl, опростено. (1) Икона Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL с порт 5600.*

### Режим с ниска латентност

В същите настройки за видео включете **Low Latency Mode**. QGroundControl тогава отхвърля закъснелите кадри вместо да ги буферира, което заметно намалява закъснението при добра връзка. При слаб 4G картината може да започне да подскача; изключете го отново, ако се случи.

## Защитна стена

- **Windows**: разрешете QGroundControl за мрежите **Private** и **Public**, когато Windows пита. VPN адаптерите (ZeroTier, Tailscale) често са определени като Public. За да отворите портовете ръчно, вижте [Mission Planner: защитна стена на Windows](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); същите правила важат.
- **macOS**: разрешете входящите връзки за QGroundControl, когато macOS пита.
- **Linux**: ако `ufw` е активен, изпълнете `sudo ufw allow 14550/udp` и `sudo ufw allow 5600:5602/udp`.

## Втора камера и звук

QGroundControl възпроизвежда един видеопоток. С [двоен поток](https://docs.uavmatrix.com/bg/uavcast-pro/camera/multi-camera/) камера 2 отива на порт 5601: сменете UDP порта на `5601`, за да я гледате, или отворете камера 2 в GStreamer прозорец ([Windows](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-macos/)) до QGroundControl.

QGroundControl игнорира звука. Пуснете го с GStreamer на Видео порт + 2 (`5602`).

## Чести проблеми

| Симптом | Причина и решение |
| --- | --- |
| *Waiting For Vehicle Connection* | До този компютър не стига телеметрия. Проверете IP адреса на получателя (VPN IP при 4G), **Включване на телеметрия** и защитната стена. |
| Телеметрията работи, прозорецът за видео казва, че няма видео | **Включване на видео** е изключено, камерата не работи, източникът не е **UDP h.264 Video Stream** или UDP 5600 е блокиран. |
| Видеото се появява, после замръзва през 4G | Загуба на пакети. Намалете битрейта на дрона, задайте **Скорост на възстановяване на потока** на 15–30 кадъра и изключете **Low Latency Mode**. |
| Апаратът се появява два пъти | Два получателя сочат към този компютър или втора връзка дублира автоматичното свързване. Премахнете единия. |
| Видеото спира, когато стартирате GStreamer тест | Само една програма може да слуша UDP порт. Затворете едната от тях. |

Още проверки: [Няма видео в QGroundControl или Mission Planner](https://docs.uavmatrix.com/bg/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/qgroundcontrol/

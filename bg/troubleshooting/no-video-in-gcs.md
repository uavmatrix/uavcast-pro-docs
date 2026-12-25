# Няма видео в QGroundControl или Mission Planner

> Телеметрията работи, но видеото остава черно в QGroundControl или Mission Planner? Проверете камерата, Включване на видео, IP адреса на получателя, UDP 5600 и наземната станция.

Телеметрията пристига и дронът се показва на картата, но зоната за видео остава черна или прозорецът за видео в QGroundControl показва **WAITING FOR VIDEO**. Минете през проверките по ред. Повечето случаи се решават с проверка 2 или 3.

![Изглед Fly в QGroundControl, свързан с ArduPilot апарат: лента с инструменти с Not Ready и Stabilize, мисия с пет пътни точки на картата с No GPS Lock for Vehicle и прозорецът за видео в долния ляв ъгъл, който показва WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Симптомът в QGroundControl: телеметрията пристига (Not Ready и Stabilize в лентата с инструменти; No GPS Lock, защото този тестов стенд няма GPS), но прозорецът за видео в долния ляв ъгъл казва WAITING FOR VIDEO.*

| Какво виждате | Вероятна причина | Започнете от |
| --- | --- | --- |
| Видеото е черно в наземната станция и в прегледа на живо на UAVcast-Pro | Камерата не работи на дрона | [Проверка 1](https://docs.uavmatrix.com/bg/troubleshooting/no-video-in-gcs/#check-1) |
| Прегледът на живо работи, а наземната станция остава черна | Включване на видео е изключено за тази наземна станция или IP адресът е грешен | [Проверка 2](https://docs.uavmatrix.com/bg/troubleshooting/no-video-in-gcs/#check-2) |
| Работеше по Wi-Fi вкъщи, черно през 4G | Местоназначението използва локален IP вместо VPN IP | [Проверка 2](https://docs.uavmatrix.com/bg/troubleshooting/no-video-in-gcs/#check-2) |
| Всичко изглежда наред, но на Windows пак е черно | Защитната стена блокира входящия UDP порт 5600 | [Проверка 3](https://docs.uavmatrix.com/bg/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl показва видео, Mission Planner не | Mission Planner няма зададен GStreamer източник | [Проверка 4](https://docs.uavmatrix.com/bg/troubleshooting/no-video-in-gcs/#check-4) |

## Проверка 1: Уверете се, че камерата предава видео на дрона

Ако дронът не произвежда видео, никоя настройка в наземната станция няма да помогне.

1. Отворете уеб интерфейса на UAVcast-Pro и отидете на **Камера → Настройки на камерата**.
2. Проверете дали **Включване на камерата?** е **Да** и дали е избрана камера в **Избор на камера**.
3. Проверете дали камерата работи: редът **Видео** на таблото трябва да пише **Работи**. Ако е спряна, натиснете **Старт** на страницата Камера (бутонът показва **Рестартиране**, докато камерата работи).
4. Включете **Включване на преглед на живо?** и погледнете **Преглед на живо**. Ако виждате картина, камерата работи и можете да преминете към проверка 2.
5. Ако **Избор на камера** показва **Няма налични камери**, отидете на [Камерата не е открита](https://docs.uavmatrix.com/bg/troubleshooting/camera-not-detected/).

![Страница Настройки на камерата в UAVcast-Pro с включена CAM 1 и панел Преглед на живо, който показва Няма налично видео](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Камера → Настройки на камерата с включена CAM 1. Прегледът на живо показва Няма налично видео, докато не отметнете Включване на преглед на живо?.*

> **Прегледът не е потокът към наземната станция**
>
> Прегледът в браузъра минава през вградения медиасървър (WebRTC през порт 8889). Наземната станция получава отделен H.264 поток през UDP. Работещият преглед доказва, че камерата работи, но не доказва, че UDP потокът достига до лаптопа ви.

Ако **Журнали на действията** на страницата Камера казват, че камерата *does not support* дадена резолюция, изберете друга стойност в **Резолюция**. UAVcast-Pro превключва към най-голямата поддържана големина и записва в журнала коя е използвала.

## Проверка 2: Проверете местоназначението в наземната станция

UAVcast-Pro изпраща видео само към местоназначения, където видеото е включено. Телеметрията и видеото имат отделни превключватели, и двата са изключени при ново местоназначение.

1. Отидете на **Наземни станции** и намерете картата за компютъра, на който работи наземната станция.
2. Уверете се, че **Включване на крайна точка** и **Включване на видео** са включени.
3. Проверете **IP или хост на получателя**. Трябва да е IPv4 адресът на компютъра с наземната станция, така както го вижда дронът. Имена на хостове не се приемат.
4. Проверете дали **Видео порт** е `5600` или порта, на който слуша наземната станция.
5. Полетата се записват, когато излезете от тях или натиснете Enter. Зелена отметка потвърждава записа.

![Видео порт 5600 и превключвателят Включване на видео включен](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Наземни станции: местоназначение с включено Включване на видео и Видео порт 5600.*

> **Летите през 4G? Използвайте VPN IP адреса**
>
> През мобилна връзка дронът не може да стигне до локалния адрес на лаптопа ви (като `192.168.1.20`). Използвайте адреса, който лаптопът ви има във VPN (VPN на Fleet Manager, Tailscale или ZeroTier). На Windows изпълнете `ipconfig` и търсете адаптера на Tailscale или ZeroTier.

Използвате ли Fleet Manager? Местоназначенията се създават автоматично, когато добавите връзка за поток, и всеки допълнителен дрон на същата наземна станция получава собствени портове. Проверете видео порта, показан при връзката, а не 5600. Вижте [Връзки за потоци](https://docs.uavmatrix.com/bg/fleet-manager/network/stream-bindings/).

## Проверка 3: Разрешете UDP 5600 през защитната стена

Видеото пристига като входящ UDP трафик. На Windows това е блокирано по подразбиране, дори когато телеметрията минава, защото наземната станция е поискала изключение.

**Windows**

Отворете **PowerShell (Administrator)** и изпълнете:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Адаптерите на ZeroTier и Tailscale често се водят като *Public* мрежа. Правилото, създадено така, важи за всички профили.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Защитната стена на macOS разрешава входящ UDP за приложения, които одобрите. Ако при първото стартиране на QGroundControl сте натиснали *Deny*, разрешете го отново в **Системни настройки → Мрежа → Защитна стена → Опции**.

## Проверка 4: Настройте видеото в наземната станция

**QGroundControl**

1. Щракнете върху иконата **Q**, после върху **Application Settings**.
2. Отворете настройките за видео (**Video**, или **General → Video** в по-старите версии).
3. Задайте **Source** на **UDP h.264 Video Stream** и проверете дали UDP адресът използва порт `5600` (**UDP URL** `0.0.0.0:5600` в текущите версии, **UDP Port** `5600` в по-старите).
4. Върнете се към изгледа Fly. Видеото трябва да покаже картина до няколко секунди.

**Mission Planner**

Mission Planner показва видеото в HUD. Ако остане черно, задайте източника ръчно:

1. Щракнете с десния бутон върху HUD и изберете **Video → Set GStreamer Source**.
2. Поставете този pipeline и потвърдете:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Проверка 5: Тествайте потока без наземна станция

Това изключва софтуера на наземната станция. Ако се отвори прозорец с видео, дронът, мрежата и защитната стена са наред, а проблемът е в настройките на наземната станция.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: изберете Complete инсталацията**
>
> При инсталирането на GStreamer (MSVC 64-bit runtime) изберете **Complete**. Инсталацията Typical пропуска H.264 декодера и командата се проваля с `no element "avdec_h264"`.

Затворете теста, преди да отворите отново наземната станция: само една програма може да слуша порт 5600 в даден момент. Подробните стъпки за настройка на приемника са в [Mission Planner](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/qgroundcontrol/), а GStreamer за [Windows](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-linux/) или [macOS](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-macos/).

> **Видео, но трепти през 4G?**
>
> Вижте [Видеото прекъсва или закъснява](https://docs.uavmatrix.com/bg/troubleshooting/choppy-or-delayed-video/).

## Още няма видео?

[Изтеглете журналите](https://docs.uavmatrix.com/bg/troubleshooting/collect-logs/) с избрано **Сървър на камерата** в списъка с журнали и ги изпратете на **[support@uavmatrix.com](mailto:support@uavmatrix.com)** заедно с версията на UAVcast-Pro, модела на камерата и наземната станция, която използвате.

Свързано: [Настройки на камерата](https://docs.uavmatrix.com/bg/uavcast-pro/camera/) · [Наземни станции](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/bg/troubleshooting/no-video-in-gcs/

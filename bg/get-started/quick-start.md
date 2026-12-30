# Бърз старт

> Свържете MAVLink полетен контролер към UAVcast-Pro и получете телеметрия и видео на живо в Mission Planner или QGroundControl – първо в локалната мрежа, после през 4G/LTE.

Това ръководство превръща дрон с инсталиран UAVcast-Pro в телеметрия и видео на живо в Mission Planner или QGroundControl. Първо ще го направите в локалната си мрежа, където има по-малко какво да се обърка, а после ще преминете към 4G/LTE. Локалната част отнема около 10 минути.

## Преди да започнете

- UAVcast-Pro е инсталиран и устройството е рестартирано. Вижте [Инсталиране](https://docs.uavmatrix.com/bg/get-started/installation/).
- Лицензният ключ. Вижте [Лицензиране и активиране](https://docs.uavmatrix.com/bg/get-started/license-activation/).
- Полетният контролер е свързан към бордовия компютър през USB или TELEM порт и е захранен.
- Камера, свързана към устройството (по избор).
- Лаптоп с Mission Planner или QGroundControl в **същата мрежа** като дрона. Запишете IP адреса на лаптопа (`ipconfig` на Windows, `ip a` на Linux, **System Settings → Network** на macOS).

## 1. Активирайте лиценза

> За да активирате дрона, ви е нужен лиценз за UAVcast-Pro. Купете един в магазина на UAVmatrix.
>
> [Купете UAVcast-Pro](https://uavmatrix.com/bg/checkout) · [Вижте плановете и цените](https://uavmatrix.com/bg/products)

1. Отворете `http://<drone-ip>` в браузър. Попадате на **Приложение**.
2. Поставете ключа в **Въведете лицензен ключ** и изберете **Проверка**.

Страничната лента се отключва. Сега отидете на **Потребители**, изберете **Добавяне на потребител** и създайте администраторски профил, за да не е уеб интерфейсът отворен за всеки в мрежата.

## 2. Свържете полетния контролер

1. Отидете на **Полетен контролер → Връзка**.
2. В **Тип връзка** изберете **USB** или **UART / Serial** според окабеляването.
3. Оставете **Порт** и **Скорост (baud)** на **Автоматично**.
4. Ако в панела със състоянието пише **Връзката е спряна**, изберете **Свързване**.
5. Изчакайте състоянието да се смени на **Свързано**. **Информация MAVLink** се попълва с типа апарат, полетния режим, GPS и батерията, а горната лента показва **FC свързан**.

![Страница Полетен контролер → Връзка с работеща USB връзка, проверка на връзката с четири успешни стъпки и MAVLink инспекторът](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Полетен контролер → Връзка с работеща USB връзка.*

Засядате на **Чака се устройство**, **Откриване на скоростта (baud)** или **Няма heartbeat**? Изберете **Автоматично откриване** и прочетете панела **Проверка на връзката**: той показва първото нещо, което не е наред. Повече информация има в [Полетен контролер](https://docs.uavmatrix.com/bg/uavcast-pro/flight-controller/).

## 3. Изпратете телеметрия и видео към лаптопа

1. Отидете на **Наземни станции**. Вече има една празна карта за получател.
2. Въведете **Име**, например `Laptop`.
3. В **IP или хост на получателя** въведете IPv4 адреса на лаптопа, например `192.168.1.20`, и натиснете Enter. Зелена отметка означава, че е запазено.
4. Оставете **Порт за телеметрия** на `14550`, а **Видео порт** на `5600`.
5. Включете опцията **Включване на телеметрия**.
6. Включете опцията **Включване на видео**, ако имате камера.

Полетата се запазват, когато ги напуснете. Няма бутон **Запазване**.

## 4. Стартирайте камерата

Пропуснете тази стъпка, ако нямате камера.

1. Отидете на **Камера → Настройки на камерата**.
2. Задайте **Включване на камерата?** на **Да**.
3. Щракнете върху слота **КАМ 1** и изберете камерата си, например *Raspberry Pi Camera - imx708 (CSI)* или USB уеб камерата си.
4. В **Настройки на камерата** изберете **Резолюция**. Започнете с `1280x720` или най-близкия размер, който камерата поддържа.
5. Оставете **Изберете FPS** на **Автоматично** и **Битрейт** на `0` (автоматично).
6. В **Настройки на потока** отметнете **Включване на преглед на живо?** и изберете **Старт**. **Преглед на живо** показва картината.

## 5. Отворете наземната станция

**QGroundControl**

QGroundControl по подразбиране слуша на UDP 14550, така че дронът се появява сам след няколко секунди.

За видео: щракнете върху иконата **Q** → **Application Settings** → **Video** (в по-старите версии – секцията **Video** в **General**). Задайте **Source** на **UDP h.264 Video Stream** и оставете UDP порта по подразбиране `5600`. Видеото се показва в изгледа Fly.

**Mission Planner**

В горния десен ъгъл изберете **UDP**, щракнете **Connect** и приемете порт `14550`.

![Изглед Flight Data в Mission Planner, свързан по UDP: в полето за връзка горе вдясно се вижда UDP, връзката UDP14550-1-QUADRO и бутонът DISCONNECT; HUD показва DISARMED, Unhealthy AHRS и GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner, свързан по UDP 14550: в полето за връзка (горе вдясно) се вижда връзката и бутонът DISCONNECT. Тестова настройка без GPS, затова на HUD се показват Unhealthy AHRS и GPS: No Fix.*

За видео: щракнете с десния бутон върху HUD → **Video** → **Set GStreamer Source** и поставете:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Пълните ръководства със снимки и решения са тук: [Mission Planner](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/android/), както и GStreamer за [Windows](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-linux/) или [macOS](https://docs.uavmatrix.com/bg/uavcast-pro/ground-stations/gstreamer-macos/).

> **Защитна стена на Windows**
>
> Windows блокира входящия UDP, освен ако приложението не е поискало изключение. Ако телеметрията или видеото не пристигат, разрешете Mission Planner или QGroundControl през защитната стена за **private and public** мрежи или отворете UDP 14550 и 5600.

Сега имате телеметрия и видео в локалната мрежа. Редът **Наземна станция** на таблото показва *Изпраща · … packets/s*.

## 6. Полет през 4G/LTE

През мобилната мрежа дронът няма адрес, който лаптопът ви може да достигне, затова дронът и лаптопът се свързват към един и същ VPN — вашата собствена Tailscale или ZeroTier мрежа.

1. Включете модема. В **Модем** задайте **Тип модем** на **HiLink** или **Традиционен (PPP)**. Оставете полето **Име на точката за достъп (APN) (по избор)** празно: UAVcast-Pro сам намира APN. Вижте [Мобилен модем](https://docs.uavmatrix.com/bg/uavcast-pro/connectivity/cellular-modem/).
2. В UAVcast-Pro включете **VPN** и вписвайте дрона във вашата Tailscale или ZeroTier мрежа. Вижте [VPN](https://docs.uavmatrix.com/bg/uavcast-pro/connectivity/vpn/).
3. Включете лаптопа в същия VPN и запишете VPN адреса му.
4. В **Ground Control Stations** добавете получател с VPN адреса на лаптопа и телеметричния и видео порт.
5. В **Мрежи** изберете **Приоритет на модема (режим на открито)**, за да минава трафикът през модема, когато Wi-Fi падне.

Пълното ръководство е тук: [Полет извън визуална видимост през 4G](https://docs.uavmatrix.com/bg/guides/bvlos-4g/).

> **Задайте GCS failsafe, преди да летите през LTE**
>
> Клетъчните връзки прекъсват. Уверете се, че полетният контролер има настроен GCS failsafe (`FS_GCS_ENABLE` при ArduPilot, `NAV_DLL_ACT` при PX4). В горната лента се показва **failsafe от GCS е включен** или **failsafe от GCS е изключен**.

## Следващи стъпки

- [Две камери, превключване по RC и двоен поток](https://docs.uavmatrix.com/bg/uavcast-pro/camera/multi-camera/)
- [Записвайте всеки полет на дрона](https://docs.uavmatrix.com/bg/uavcast-pro/camera/recordings/)
- [RTK корекции през 4G с NTRIP](https://docs.uavmatrix.com/bg/uavcast-pro/flight-controller/ntrip-rtk/)
- [Сдвояване на дрона с Fleet Manager](https://docs.uavmatrix.com/bg/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/bg/get-started/quick-start/

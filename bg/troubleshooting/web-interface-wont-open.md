# Уеб интерфейсът не се отваря

> Не можете да отворите UAVcast-Pro на http://device-ip след инсталация? Намерете правилния адрес, проверете услугата uavcast-web, порта на сървъра и порт 80.

Инсталаторът завърши, но `http://<device-ip>/` изтича, отказва връзката или показва страница на друга програма.

| Какво виждате | Вероятна причина | Започнете от |
| --- | --- | --- |
| Изтичане на времето или страницата никога не се зарежда | Грешен адрес или компютърът ви е в друга мрежа | [Проверка 1](https://docs.uavmatrix.com/bg/troubleshooting/web-interface-wont-open/#check-1) |
| Връзката е отказана | Уеб услугата не работи | [Проверка 2](https://docs.uavmatrix.com/bg/troubleshooting/web-interface-wont-open/#check-2) |
| Друга уеб страница, например nginx или Apache | Друг процес използва порт 80 | [Проверка 3](https://docs.uavmatrix.com/bg/troubleshooting/web-interface-wont-open/#check-3) |
| Работеше преди, спря след промяна в настройките | Сменен е портът на сървъра | [Проверка 4](https://docs.uavmatrix.com/bg/troubleshooting/web-interface-wont-open/#check-4) |
| Зарежда се, но всяка страница отива на Приложение | Още няма активен лиценз | [Проверка 5](https://docs.uavmatrix.com/bg/troubleshooting/web-interface-wont-open/#check-5) |

## Проверка 1: Използвайте правилния адрес

Уеб интерфейсът работи по подразбиране на **порт 80**, така че адресът е просто `http://<device-ip>/`.

1. Намерете IP адреса на устройството. Инсталаторът го показва в края. На самото устройство можете и да изпълните `hostname -I`.
2. На Raspberry Pi с име на хоста по подразбиране пробвайте `http://raspberrypi.local/`.
3. Използвайте `http://`, а не `https://`. Уеб интерфейсът не работи през HTTPS.
4. Уверете се, че компютърът ви е в същата мрежа като устройството или в същия VPN. През 4G трябва да използвате VPN адреса на дрона.

## Проверка 2: Работи ли уеб услугата?

На устройството изпълнете:

```bash
sudo systemctl status uavcast-web
```

Трябва да пише **active (running)**. Ако не, стартирайте я и прочетете защо е спряла:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Уеб интерфейсът се нуждае и от фоновите услуги. Проверете ги по същия начин: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` и `redis-server`. Пълният списък е в [Услуги и файлове](https://docs.uavmatrix.com/bg/reference/services-and-files/).

## Проверка 3: Порт 80 вече е зает

Ако на устройството е инсталиран друг уеб сървър, той може да държи порт 80. Проверете кой слуша:

```bash
sudo ss -ltnp | grep ':80 '
```

Спрете и деактивирайте другия сървър (например `sudo systemctl disable --now nginx`), после рестартирайте `uavcast-web`.

## Проверка 4: Портът на сървъра е сменен

**Приложение → Настройки → Порт на сървъра** премества уеб интерфейса на друг порт и адресът става `http://<device-ip>:<port>/`. Ако не помните порта, прочетете го на устройството:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Проверка 5: Всяка страница отива на Приложение

Това е очаквано, докато на устройството няма активен лиценз. Активирайте го в **Приложение → Управление на лицензи**. Ако не успее, вижте [Лицензът не се активира](https://docs.uavmatrix.com/bg/troubleshooting/license-activation-failed/).

## Проверка 6: Инсталаторът не е завършил

Ако `uavcast-web` не съществува (`Unit uavcast-web.service could not be found`), инсталацията е спряла преждевременно. Вижте [Инсталацията не успява](https://docs.uavmatrix.com/bg/troubleshooting/installation-fails/).

## Още няма успех?

Изпратете резултата от `systemctl status uavcast-web` и `journalctl -u uavcast-web --since yesterday`, както и `/opt/uavcast-pro/installer.log`, на **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Свързано: [Инсталиране на UAVcast-Pro](https://docs.uavmatrix.com/bg/get-started/installation/) · [Настройки на приложението](https://docs.uavmatrix.com/bg/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/bg/troubleshooting/web-interface-wont-open/

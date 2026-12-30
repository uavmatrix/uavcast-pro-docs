# Вебінтерфейс не відкривається

> Не вдається відкрити UAVcast-Pro за адресою http://device-ip після встановлення? Знайдіть правильну адресу, перевірте службу uavcast-web, порт сервера і порт 80.

Інсталятор завершився, але `http://<device-ip>/` тайм-аутиться, відмовляє в з’єднанні або показує сторінку іншої програми.

| Що ви бачите | Імовірна причина | Почніть з |
| --- | --- | --- |
| Тайм-аут, або сторінка ніколи не завантажується | Неправильна адреса, або ваш комп’ютер в іншій мережі | [Перевірка 1](https://docs.uavmatrix.com/uk/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Вебслужба не працює | [Перевірка 2](https://docs.uavmatrix.com/uk/troubleshooting/web-interface-wont-open/#check-2) |
| Інша вебсторінка, наприклад nginx або Apache | Порт 80 займає інший сервер | [Перевірка 3](https://docs.uavmatrix.com/uk/troubleshooting/web-interface-wont-open/#check-3) |
| Працювало раніше, але перестало після зміни налаштувань | Змінено порт сервера | [Перевірка 4](https://docs.uavmatrix.com/uk/troubleshooting/web-interface-wont-open/#check-4) |
| Відкривається, але кожна сторінка переходить на Застосунок | Ліцензії на пристрої ще немає | [Перевірка 5](https://docs.uavmatrix.com/uk/troubleshooting/web-interface-wont-open/#check-5) |

## Перевірка 1: Використовуйте правильну адресу

Вебінтерфейс працює на **порту 80** за замовчуванням, тому адреса просто `http://<device-ip>/`.

1. Знайдіть IP-адресу пристрою. Інсталятор виводить її в кінці. На самому пристрої також можна виконати `hostname -I`.
2. На Raspberry Pi зі стандартним ім’ям хоста спробуйте `http://raspberrypi.local/`.
3. Використовуйте `http://`, а не `https://`. Вебінтерфейс не працює через HTTPS.
4. Переконайтеся, що ваш комп’ютер у тій самій мережі, що й пристрій, або в тому самому VPN. Через 4G використовуйте VPN-адресу дрона.

## Перевірка 2: Чи працює вебслужба?

На пристрої виконайте:

```bash
sudo systemctl status uavcast-web
```

Має бути **active (running)**. Якщо ні, запустіть її і прочитайте, чому вона зупинилась:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Вебінтерфейсу також потрібні фонові служби. Перевірте їх так само: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` і `redis-server`. Повний список є в [Служби та файли](https://docs.uavmatrix.com/uk/reference/services-and-files/).

## Перевірка 3: Порт 80 вже зайнятий

Якщо на пристрої встановлено інший вебсервер, він може тримати порт 80. Дізнайтеся, хто слухає:

```bash
sudo ss -ltnp | grep ':80 '
```

Зупиніть і вимкніть інший сервер (наприклад, `sudo systemctl disable --now nginx`), потім перезапустіть `uavcast-web`.

## Перевірка 4: Змінено порт сервера

**Застосунок → Налаштування → Порт сервера** переносить вебінтерфейс на інший порт, і адреса стає `http://<device-ip>:<port>/`. Якщо ви не пам’ятаєте порт, прочитайте його на пристрої:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Перевірка 5: Кожна сторінка переходить на Застосунок

Це очікувано, доки на пристрої не активна ліцензія. Активуйте її в **Застосунок → Керування ліцензіями**. Якщо це не вдається, див. [Ліцензія не активується](https://docs.uavmatrix.com/uk/troubleshooting/license-activation-failed/).

## Перевірка 6: Інсталятор не завершився

Якщо `uavcast-web` не існує (`Unit uavcast-web.service could not be found`), встановлення зупинилося раніше. Див. [Встановлення не вдалося](https://docs.uavmatrix.com/uk/troubleshooting/installation-fails/).

## Усе ще не працює?

Надішліть вивід `systemctl status uavcast-web` і `journalctl -u uavcast-web --since yesterday`, а також `/opt/uavcast-pro/installer.log` на **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Пов’язане: [Встановлення UAVcast-Pro](https://docs.uavmatrix.com/uk/get-started/installation/) · [Налаштування застосунку](https://docs.uavmatrix.com/uk/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/uk/troubleshooting/web-interface-wont-open/

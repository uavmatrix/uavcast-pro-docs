# Встановлення не вдалося

> Виправте помилки інсталятора UAVcast-Pro, як-от No installation candidate found або failed dependencies: перевірте 64-бітну ОС, інтернет, диск і журнал інсталятора.

Ви виконали `curl -fsSL https://install.uavmatrix.com | sudo bash`, і він зупинився з помилкою, завис або завершився без робочого вебінтерфейсу.

| Що ви бачите | Імовірна причина | Почніть з |
| --- | --- | --- |
| No installation candidate for … found! | 32-бітна ОС або непідтримувана архітектура | [Перевірка 1](https://docs.uavmatrix.com/uk/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Немає інтернету або зламаний apt | [Перевірка 2](https://docs.uavmatrix.com/uk/troubleshooting/installation-fails/#check-2) |
| Довго висить на Pi Zero 2 W | Мало пам’яті та повільне сховище | [Перевірка 3](https://docs.uavmatrix.com/uk/troubleshooting/installation-fails/#check-3) |
| Служба не запустилася | Один із компонентів не запустився після встановлення | [Перевірка 4](https://docs.uavmatrix.com/uk/troubleshooting/installation-fails/#check-4) |

## Перевірка 1: 64-бітна операційна система

UAVcast-Pro v6 потребує 64-бітну ОС: arm64 або amd64 (ПК x86). На arm64 плати, відмінні від Raspberry Pi (Jetson та інші ARM-плати), потребують UAVcast-Pro 6.5.3 або новішої версії; старі інсталятори зупиняються з повідомленням *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # має вивести arm64 або amd64
uname -m                    # aarch64 або x86_64
```

Якщо ви бачите `armhf`, `armv7l` або `i686`, у вас 32-бітна ОС. Запишіть **Raspberry Pi OS (64-bit)** за допомогою Raspberry Pi Imager і встановіть знову. Підтримувані системи: Raspberry Pi OS, Debian і Ubuntu; див. [Підтримуване обладнання](https://docs.uavmatrix.com/uk/reference/supported-hardware/).

## Перевірка 2: Інтернет і apt

Інсталятор завантажує UAVcast-Pro і системні пакети, а також встановлює ZeroTier і Tailscale.

1. Перевірте доступ до інтернету: `curl -I https://install.uavmatrix.com`.
2. Запустіть `sudo apt update` вручну і виправте помилки, які він покаже, наприклад сторонній репозиторій із простроченим ключем.
3. Запустіть інсталятор знову. Його безпечно запускати кілька разів.

## Перевірка 3: Слабкі плати

На Raspberry Pi Zero 2 W встановлення триває значно довше, ніж на Pi 4 або 5, і інсталятор показує орієнтовний час. Дочекайтеся завершення. Використовуйте швидку SD-карту та стабільне живлення: скидання через недостатню напругу під час встановлення залишає напіввстановлену систему.

## Перевірка 4: Прочитайте журнал інсталятора

Інсталятор записує все до `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Подивіться останні рядки з помилками. Якщо інсталятор падає ще до створення `/opt/uavcast-pro`, журнал знаходиться в `/tmp/uavcast-installer.log`.

## Встановлення конкретної версії

Щоб переглянути доступні версії для вашої архітектури або встановити одну з них:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # список версій
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # встановити 6.5.2
```

## Усе ще не працює?

Надішліть `/opt/uavcast-pro/installer.log`, вивід `cat /etc/os-release` і `dpkg --print-architecture`, а також модель вашої плати на **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Пов’язане: [Встановлення UAVcast-Pro](https://docs.uavmatrix.com/uk/get-started/installation/)

Source: https://docs.uavmatrix.com/uk/troubleshooting/installation-fails/

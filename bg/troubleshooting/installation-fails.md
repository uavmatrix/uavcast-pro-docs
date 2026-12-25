# Инсталацията не успява

> Оправете грешки при инсталатора на UAVcast-Pro като No installation candidate found или failed dependencies: проверете 64-битовата ОС, интернета, диска и журнала на инсталатора.

Стартирахте `curl -fsSL https://install.uavmatrix.com | sudo bash` и тя спря с грешка, увисна или завърши, без да има работещ уеб интерфейс.

| Какво виждате | Вероятна причина | Започнете от |
| --- | --- | --- |
| No installation candidate for … found! | 32-битова ОС или неподдържана архитектура | [Проверка 1](https://docs.uavmatrix.com/bg/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Няма интернет или повреден apt | [Проверка 2](https://docs.uavmatrix.com/bg/troubleshooting/installation-fails/#check-2) |
| Виси дълго време на Pi Zero 2 W | Малко памет и бавно хранилище | [Проверка 3](https://docs.uavmatrix.com/bg/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Компонент не можа да стартира след инсталацията | [Проверка 4](https://docs.uavmatrix.com/bg/troubleshooting/installation-fails/#check-4) |

## Проверка 1: 64-битова операционна система

UAVcast-Pro v6 изисква 64-битова ОС: arm64 или amd64 (x86 компютри). При arm64 платки, различни от Raspberry Pi (Jetson и други ARM платки), са нужни UAVcast-Pro 6.5.3 или по-нова версия; по-старите инсталатори спират с *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # трябва да покаже arm64 или amd64
uname -m                    # aarch64 или x86_64
```

Ако видите `armhf`, `armv7l` или `i686`, сте на 32-битова ОС. Запишете **Raspberry Pi OS (64-bit)** с Raspberry Pi Imager и инсталирайте отново. Поддържаните системи са Raspberry Pi OS, Debian и Ubuntu; вижте [Поддържан хардуер](https://docs.uavmatrix.com/bg/reference/supported-hardware/).

## Проверка 2: Интернет и apt

Инсталаторът сваля UAVcast-Pro и системните пакети и инсталира ZeroTier и Tailscale.

1. Проверете достъпа до интернет: `curl -I https://install.uavmatrix.com`.
2. Стартирайте ръчно `sudo apt update` и поправете грешките, които покаже, например хранилище на трета страна с изтекъл ключ.
3. Стартирайте инсталатора отново. Безопасно е да го стартирате повече от веднъж.

## Проверка 3: Платки с ниска мощност

На Raspberry Pi Zero 2 W инсталацията отнема много повече време, отколкото на Pi 4 или 5, и инсталаторът показва оценка на времето. Оставете го да завърши. Използвайте бърза SD карта и стабилно захранване: понижено напрежение, което рестартира платката по време на инсталацията, оставя недовършена инсталация.

## Проверка 4: Прочетете журнала на инсталатора

Инсталаторът записва всичко във `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Вижте последните редове с грешки. Ако инсталаторът се провали, преди да може да създаде `/opt/uavcast-pro`, журналът е в `/tmp/uavcast-installer.log`.

## Инсталиране на определена версия

За да видите версиите, налични за вашата архитектура, или да инсталирате една от тях:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # покажи версиите
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # инсталирай 6.5.2
```

## Още не работи?

Изпратете `/opt/uavcast-pro/installer.log`, изхода на `cat /etc/os-release` и `dpkg --print-architecture`, и модела на платката на **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Свързано: [Инсталиране на UAVcast-Pro](https://docs.uavmatrix.com/bg/get-started/installation/)

Source: https://docs.uavmatrix.com/bg/troubleshooting/installation-fails/

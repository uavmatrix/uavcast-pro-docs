# I-install ang UAVcast-Pro

> I-install ang UAVcast-Pro gamit ang isang command sa 64-bit na Raspberry Pi OS, Debian o Ubuntu (arm64 o amd64), tapos buksan ang web interface at gumawa ng admin user.

I-install sa isang command

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Patakbuhin ito sa companion computer (64-bit Raspberry Pi OS, Debian o Ubuntu, may internet). Ipinapaliwanag ng mga hakbang sa ibaba kung ano ang ginagawa nito at kung paano ihahanda ang device.

> Kailangan mo ng license ng UAVcast-Pro para ma-activate ang drone. Bumili ng isa sa UAVmatrix store.
>
> [Bilhin ang UAVcast-Pro](https://uavmatrix.com/fil/checkout) · [Tingnan ang mga plano at presyo](https://uavmatrix.com/fil/products)

Nag-i-install ang UAVcast-Pro gamit ang isang command sa anumang 64-bit na Debian-based na Linux system: Raspberry Pi OS, Debian o Ubuntu, sa arm64 o amd64. Dina-download ng installer ang pinakabagong release, ini-install ang mga dependency at service nito, at ipinapakita ang address ng web interface kapag tapos na. Mga 10 minuto ito, o mga 30 minuto sa Raspberry Pi Zero 2 W, 2 o 3.

## Bago ka magsimula

- 64-bit na OS sa companion computer. Tingnan gamit ang `uname -m`: dapat lumabas ang `aarch64` o `x86_64`.
- Hindi bababa sa 500 MB na libre sa root disk (`df -h /`).
- Internet access sa device habang nag-i-install.
- SSH, o keyboard at screen sa device, at user na may `sudo` rights.

## Hakbang 1: I-flash ang operating system

**Raspberry Pi**

1. Buksan ang [Raspberry Pi Imager](https://www.raspberrypi.com/software/) at piliin ang model ng Pi mo.
2. Piliin ang **Raspberry Pi OS (64-bit)**. Sapat na ang **Lite** na bersyon, at mas maraming CPU ang naiiwan para sa video.
3. Buksan ang mga setting ng OS customization. Itakda ang hostname, username at password, ang Wi-Fi network at country mo, at i-enable ang SSH.
4. I-write ang card, ilagay sa Pi, at i-power up ito.

Gumagana rin ang Ubuntu Server 64-bit para sa Raspberry Pi.

**Ibang arm64 board**

I-flash ang 64-bit na Ubuntu o Debian image ng vendor (halimbawa, ang Ubuntu ng JetPack sa NVIDIA Jetson), tapusin ang first-boot setup, at i-enable ang SSH.

Ang arm64 board na hindi Raspberry Pi ay kailangan ng UAVcast-Pro 6.5.3 o mas bago. Hihinto ang mas lumang installer sa *Device is not a Raspberry Pi*.

**x86-64 PC**

Mag-install ng 64-bit na Debian o Ubuntu (Server o Desktop). Hindi chine-check ng installer ang release version, kaya gumamit ng kasalukuyan at suportadong release, halimbawa Ubuntu 22.04 LTS o mas bago.

Pagkatapos, mag-log in sa pamamagitan ng SSH at i-update ang system:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Hakbang 2: Patakbuhin ang installer

Sa drone:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Ginagawa ng installer ang mga sumusunod:

1. Tinutukoy ang architecture at dina-download ang katugmang release sa `/opt/uavcast-pro`.
2. Ini-install ang mga system package na kailangan nito: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python at iba pa.
3. Sa Raspberry Pi, pinapalaya nito ang GPIO UART para sa flight controller (tinatanggal ang serial console sa `cmdline.txt`, inililipat ang Bluetooth palayo sa UART) at itinataas ang camera memory pool para sa two-camera setup. Naka-back up muna ang orihinal na `config.txt` at `cmdline.txt` mo.
4. Nag-i-install ng ZeroTier, Tailscale, mavlink-router at MediaMTX.
5. Nag-i-install at nagsisimula ng mga service ng UAVcast-Pro.
6. Chine-check kung nandoon ang mga kailangang tool at ipinapakita ang web address.

Kapag natapos, makikita mo ang:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

I-reboot para magkabisa ang mga pagbabago sa UART at camera:

```bash
sudo reboot
```

> **Hayaang matapos ang mabagal na board**
>
> Sa Pi Zero 2 W, puwedeng hindi gumalaw ang progress bar nang ilang minuto habang nagtatrabaho ang apt. Huwag magsimula ng pangalawang install: tumatanggi ang installer na tumakbo nang dalawang beses, at pinapabagal lang ng pangalawang kopya ang una. Kumpleto ang log sa `/opt/uavcast-pro/installer.log`.

### Mag-install ng partikular na version

Ilista ang mga version na available para sa architecture mo:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

I-install ang isa sa mga ito gamit ang `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Puwede mo ring palitan ang version mamaya mula sa web interface. Tingnan ang [I-update ang UAVcast-Pro](https://docs.uavmatrix.com/fil/get-started/updating/).

## Hakbang 3: Buksan ang web interface

Sa computer na nasa parehong network, buksan ang browser at pumunta sa address na ipinrint ng installer, halimbawa `http://192.168.1.50`. Tumatakbo ang web interface sa port **80**.

Kung hindi mo alam ang address:

- Subukan ang hostname na itinakda mo sa Raspberry Pi Imager, halimbawa `http://raspberrypi.local`. Kailangan nito ng mDNS, na gumagana sa karamihan ng home network at sa macOS, Linux at Windows 10 o mas bago.
- Hanapin ang device sa listahan ng connected client ng router mo.
- Sa device, patakbuhin ang `hostname -I`.

Ang unang page na makikita mo ay **Application**, dahil wala pang license ang UAVcast-Pro. Mananatiling naka-grey ang sidebar (*Kailangan ng license ang feature na ito*) hanggang ma-license ang device.

## Hakbang 4: I-activate ang license mo

Sa **Application → Pamamahala ng License**, i-paste ang key mo sa **Ilagay ang License Key** at piliin ang **I-validate**. Kailangan ng device ng internet access para dito. Nakasaad sa [Pag-license at activation](https://docs.uavmatrix.com/fil/get-started/license-activation/) ang buong proseso, ang device slot, at ang paglipat ng license.

## Hakbang 5: Gumawa ng admin user

Walang user at walang login ang bagong install: sinumang makaabot sa web interface ay may buong admin access. Gumawa ng admin account bago mapunta sa shared network o internet ang drone.

1. Pumunta sa **Mga user** sa sidebar (sa ilalim ng **Pamamahala**).
2. Piliin ang **Magdagdag ng user**.
3. Ilagay ang **Username** (hindi bababa sa 3 character) at ang **Password** (hindi bababa sa 6 na character). Palaging **Admin** ang unang user.
4. Piliin ang **Gumawa ng user**.

Mula ngayon, hihingi na ng login ang web interface. Tumatagal ng 7 araw ang session. Tingnan ang [Mga user at access](https://docs.uavmatrix.com/fil/uavcast-pro/users/) para sa read-only na account.

## Ano ang ini-install

| Bahagi | Lokasyon |
| --- | --- |
| Application, binaries, database (`uavcast.db`), mga log | `/opt/uavcast-pro` |
| Log ng installer | `/opt/uavcast-pro/installer.log` |
| systemd services | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Config ng MAVLink router | `/etc/mavlink-router/main.conf` (ginawa ng UAVcast-Pro, huwag i-edit) |

Tingnan kung tumatakbo ang web service:

```bash
sudo systemctl status uavcast-web
```

## I-uninstall

May uninstall mode ang installer. Hihintuin nito at tatanggalin ang lahat ng service ng UAVcast-Pro, ang settings database, at ang mga program file sa `/opt/uavcast-pro`. Buburahin din nito ang ZeroTier, Tailscale at Redis kung sila ang ini-install ng UAVcast-Pro. Mananatili ang mga pangkalahatang package gaya ng NetworkManager, ModemManager at GStreamer.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Mula sa UAVcast-Pro 6.5.3, nananatili ang mga flight recording sa `/opt/uavcast-pro/recordings`. Idagdag ang `--delete-recordings` para burahin din ang mga ito, o ang `--purge-deps` para tanggalin din ang ZeroTier, Tailscale at Redis na na-install bago pa ang UAVcast-Pro. Sa mas naunang bersyon, binubura ng uninstall ang buong folder na `/opt/uavcast-pro`, kasama ang mga recording, kaya kopyahin muna ang mga recording na gusto mong itago.

> **I-unregister muna ang license**
>
> Hindi nagpapalaya ng license slot ang pag-uninstall. I-unregister ang device sa **Application → Pamamahala ng License** bago mo ito burahin, dahil kung hindi, kakailanganin mo ng ibang device para mapalaya ang slot. Tingnan ang [Pag-license at activation](https://docs.uavmatrix.com/fil/get-started/license-activation/#unregister-a-device).

## Pag-upgrade mula sa UAVcast-Pro 4.x o 5.x

Kumpletong rewrite ang version 6 at hindi nito maiimport ang settings mula sa 4.x o 5.x. Isulat ang settings ng ground station, camera at modem mo, i-flash ang bagong 64-bit na OS, at i-install ang version 6.

Kung sinabi ng installer na *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, alisin muna ito. Buburahin nito ang lumang settings:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Kung pumalya ang install

| Mensahe o sintomas | Ayos |
| --- | --- |
| *No installation candidate for … found!* | 32-bit ang OS o hindi suportado ang architecture. Tingnan ang `uname -m` at i-reflash gamit ang 64-bit na image. |
| *Not enough free space. … need 500MB* | Magbakante ng espasyo o gumamit ng mas malaking card. |
| *Another process is currently using the system package manager* | May automatic update na tumatakbo. Maghintay ng ilang minuto at patakbuhin ulit ang installer. |
| *Another installer is already running* | Hayaang matapos ang una. |
| *Installation completed with errors* na may pulang ✗ | Patakbuhin ulit ang installer. Kung paulit-ulit, ipadala ang `/opt/uavcast-pro/installer.log` sa [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Hindi nagbubukas ang web page | Tingnan ang `sudo systemctl status uavcast-web`, subukan ang IP sa halip na hostname, at tiyaking walang ibang gumagamit ng port 80. |

Mas maraming ayos: [Pumapalya ang installation](https://docs.uavmatrix.com/fil/troubleshooting/installation-fails/) at [Hindi nagbubukas ang web interface](https://docs.uavmatrix.com/fil/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/fil/get-started/installation/

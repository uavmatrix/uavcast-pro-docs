# Pumapalya ang pag-install

> Ayusin ang error ng installer ng UAVcast-Pro gaya ng No installation candidate found o failed dependencies: suriin ang 64-bit OS, internet, disk at installer log.

Pinatakbo mo ang `curl -fsSL https://install.uavmatrix.com | sudo bash` at huminto ito sa error, nag-hang, o natapos nang walang gumaganang web interface.

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| No installation candidate for … found! | 32-bit na OS, o hindi suportadong architecture | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, o Failed to install dependencies | Walang internet, o sirang apt setup | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/installation-fails/#check-2) |
| Matagal na nakabitin sa Pi Zero 2 W | Mababa ang memory at mabagal ang storage | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/installation-fails/#check-3) |
| Service failed to start | May component na hindi nagsimula pagkatapos ng install | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/installation-fails/#check-4) |

## Suriin 1: 64-bit na operating system

Kailangan ng UAVcast-Pro v6 ang 64-bit na OS: arm64 o amd64 (x86 PC). Sa arm64, ang mga board maliban sa Raspberry Pi (Jetson at iba pang ARM board) ay nangangailangan ng UAVcast-Pro 6.5.3 o mas bago. Hihinto ang mas lumang installer sa *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # dapat lumabas ang arm64 o amd64
uname -m                    # aarch64 o x86_64
```

Kung makita mo ang `armhf`, `armv7l`, o `i686`, nasa 32-bit na OS ka. I-flash ang **Raspberry Pi OS (64-bit)** gamit ang Raspberry Pi Imager at mag-install ulit. Suportadong sistema ang Raspberry Pi OS, Debian, at Ubuntu; tingnan ang [Suportadong hardware](https://docs.uavmatrix.com/fil/reference/supported-hardware/).

## Suriin 2: Internet at apt

Dina-download ng installer ang UAVcast-Pro at mga system package, at ini-install ang ZeroTier at Tailscale.

1. Suriin ang internet access: `curl -I https://install.uavmatrix.com`.
2. Patakbuhin nang mano-mano ang `sudo apt update` at ayusin ang anumang error na lumabas, halimbawa third-party repository na may expired na key.
3. Patakbuhin ulit ang installer. Ligtas itong patakbuhin nang higit sa isang beses.

## Suriin 3: Mga board na mahina ang power

Sa Raspberry Pi Zero 2 W, mas matagal ang pag-install kaysa sa Pi 4 o 5, at ipinapakita ng installer ang tantiyang oras. Hayaan itong matapos. Gumamit ng mabilis na SD card at matatag na power supply: ang undervoltage reset habang nag-i-install ay nag-iiwan ng kalahating tapos na installation.

## Suriin 4: Basahin ang installer log

Isinusulat ng installer ang lahat sa `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Tingnan ang huling error lines. Kung pumalpak ang installer bago nito magawa ang `/opt/uavcast-pro`, nasa `/tmp/uavcast-installer.log` ang log.

## I-install ang partikular na version

Para ilista ang mga version na available para sa architecture mo, o para mag-install ng isa sa mga ito:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # ilista ang mga version
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # i-install ang 6.5.2
```

## Hindi pa rin gumagana?

Ipadala ang `/opt/uavcast-pro/installer.log`, ang output ng `cat /etc/os-release` at `dpkg --print-architecture`, at ang model ng board mo sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Kaugnay: [I-install ang UAVcast-Pro](https://docs.uavmatrix.com/fil/get-started/installation/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/installation-fails/

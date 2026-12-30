# Instalace selže

> Oprava chyb instalátoru UAVcast-Pro, jako No installation candidate found nebo failed dependencies: zkontrolujte 64bitový systém, internet, disk a log instalátoru.

Spustili jste `curl -fsSL https://install.uavmatrix.com | sudo bash` a skončilo to chybou, zaseklo se, nebo doběhlo bez funkčního webového rozhraní.

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| No installation candidate for … found! | 32bitový systém nebo nepodporovaná architektura | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Žádný internet, nebo rozbitá nastavení apt | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/installation-fails/#check-2) |
| Dlouho se zasekává na Pi Zero 2 W | Málo paměti a pomalé úložiště | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/installation-fails/#check-3) |
| Služba se nespustila | Některá součást se po instalaci nemohla spustit | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/installation-fails/#check-4) |

## Kontrola 1: 64bitový operační systém

UAVcast-Pro v6 potřebuje 64bitový systém: arm64 nebo amd64 (PC x86). Na arm64 potřebují desky jiné než Raspberry Pi (Jetson a další desky ARM) UAVcast-Pro 6.5.3 nebo novější. Starší instalátory se zastaví s hláškou *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # musí vypsat arm64 nebo amd64
uname -m                    # aarch64 nebo x86_64
```

Pokud uvidíte `armhf`, `armv7l` nebo `i686`, máte 32bitový systém. Zapište **Raspberry Pi OS (64-bit)** pomocí Raspberry Pi Imageru a instalujte znovu. Podporované systémy jsou Raspberry Pi OS, Debian a Ubuntu; viz [Podporovaný hardware](https://docs.uavmatrix.com/cs/reference/supported-hardware/).

## Kontrola 2: Internet a apt

Instalátor stahuje UAVcast-Pro a systémové balíky a instaluje ZeroTier a Tailscale.

1. Zkontrolujte přístup k internetu: `curl -I https://install.uavmatrix.com`.
2. Spusťte ručně `sudo apt update` a opravte chyby, které ukáže, například třetí repozitář s prošlým klíčem.
3. Spusťte instalátor znovu. Spustit ho víckrát je bezpečné.

## Kontrola 3: Desky s malým výkonem

Na Raspberry Pi Zero 2 W trvá instalace mnohem déle než na Pi 4 nebo 5 a instalátor ukazuje odhad času. Nechte ji doběhnout. Použijte rychlou SD kartu a stabilní napájení: reset při podpětí během instalace nechá instalaci napůl hotovou.

## Kontrola 4: Přečtěte si log instalátoru

Instalátor zapisuje vše do `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Podívejte se na poslední řádky s chybami. Pokud instalátor selže dřív, než dokáže vytvořit `/opt/uavcast-pro`, je log v `/tmp/uavcast-installer.log`.

## Instalace konkrétní verze

Seznam verzí dostupných pro vaši architekturu nebo instalaci jedné z nich:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # seznam verzí
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # instalace 6.5.2
```

## Pořád selhává?

Pošlete `/opt/uavcast-pro/installer.log`, výstup příkazů `cat /etc/os-release` a `dpkg --print-architecture` a model své desky na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Související: [Instalace UAVcast-Pro](https://docs.uavmatrix.com/cs/get-started/installation/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/installation-fails/

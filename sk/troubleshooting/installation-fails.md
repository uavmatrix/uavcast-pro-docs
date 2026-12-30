# Inštalácia zlyháva

> Oprava chýb inštalátora UAVcast-Pro, napríklad No installation candidate found alebo failed dependencies: skontrolujte 64-bitový systém, internet, disk a záznam inštalátora.

Spustili ste `curl -fsSL https://install.uavmatrix.com | sudo bash` a skončilo to chybou, zaseklo sa alebo to dokončilo bez funkčného webového rozhrania.

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| No installation candidate for … found! | 32-bitový systém alebo nepodporovaná architektúra | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists alebo Failed to install dependencies | Žiadny internet alebo pokazené nastavenie apt | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/installation-fails/#check-2) |
| Dlho visí na Pi Zero 2 W | Málo pamäte a pomalé úložisko | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Niektorý komponent sa po inštalácii nespustil | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/installation-fails/#check-4) |

## Kontrola 1: 64-bitový operačný systém

UAVcast-Pro v6 potrebuje 64-bitový systém: arm64 alebo amd64 (PC x86). Na arm64 doskách iných než Raspberry Pi (Jetson a ďalšie dosky ARM) potrebujete UAVcast-Pro 6.5.3 alebo novší; staršie inštalátory sa zastavia s hlásením *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # musí vypísať arm64 alebo amd64
uname -m                    # aarch64 alebo x86_64
```

Ak vidíte `armhf`, `armv7l` alebo `i686`, máte 32-bitový systém. Zapíšte **Raspberry Pi OS (64-bit)** na SD kartu pomocou Raspberry Pi Imager a inštalujte znova. Podporované systémy sú Raspberry Pi OS, Debian a Ubuntu. Pozrite si [Podporovaný hardvér](https://docs.uavmatrix.com/sk/reference/supported-hardware/).

## Kontrola 2: Internet a apt

Inštalátor sťahuje UAVcast-Pro a systémové balíky a inštaluje ZeroTier a Tailscale.

1. Skontrolujte prístup na internet: `curl -I https://install.uavmatrix.com`.
2. Spustite `sudo apt update` ručne a opravte chyby, ktoré ukáže, napríklad úložisko tretej strany s expirovaným kľúčom.
3. Spustite inštalátor znova. Bezpečne ho môžete spustiť viackrát.

## Kontrola 3: Slabšie dosky

Na Raspberry Pi Zero 2 W trvá inštalácia oveľa dlhšie než na Pi 4 alebo 5 a inštalátor zobrazí odhad času. Nechajte ju dokončiť. Použite rýchlu SD kartu a stabilný zdroj napájania: reset pri podpätí počas inštalácie nechá inštaláciu polovične dokončenú.

## Kontrola 4: Prečítajte záznam inštalátora

Inštalátor zapisuje všetko do `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Pozrite sa na posledné riadky s chybou. Ak inštalátor zlyhá skôr, než dokáže vytvoriť `/opt/uavcast-pro`, záznam je v `/tmp/uavcast-installer.log`.

## Inštalácia konkrétnej verzie

Ak chcete zobraziť verzie dostupné pre vašu architektúru alebo nainštalovať jednu z nich:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # zoznam verzií
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # inštalácia 6.5.2
```

## Stále zlyháva?

Pošlite `/opt/uavcast-pro/installer.log`, výstup príkazov `cat /etc/os-release` a `dpkg --print-architecture` a model vašej dosky na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Súvisiace: [Inštalácia UAVcast-Pro](https://docs.uavmatrix.com/sk/get-started/installation/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/installation-fails/

# Installasjonen feiler

> Fiks feil fra UAVcast-Pro-installasjonsprogrammet, for eksempel No installation candidate found eller failed dependencies: sjekk 64-bit-OS, internett, disk og installasjonslogg.

Du kjørte `curl -fsSL https://install.uavmatrix.com | sudo bash`, og den stoppet med en feil, hang seg, eller ble ferdig uten et fungerende nettgrensesnitt.

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| No installation candidate for … found! | 32-bit OS, eller en arkitektur som ikke støttes | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Ingen internett, eller et ødelagt apt-oppsett | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/installation-fails/#check-2) |
| Henger lenge på en Pi Zero 2 W | Lite minne og treg lagring | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/installation-fails/#check-3) |
| Service failed to start | En komponent kunne ikke starte etter installasjonen | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/installation-fails/#check-4) |

## Sjekk 1: 64-bit-operativsystem

UAVcast-Pro v6 krever et 64-bit-OS: arm64 eller amd64 (x86-PC-er). På arm64 trenger kort som ikke er en Raspberry Pi (Jetson og andre ARM-kort) UAVcast-Pro 6.5.3 eller nyere. Eldre installasjonsprogrammer stopper med *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # må skrive ut arm64 eller amd64
uname -m                    # aarch64 eller x86_64
```

Ser du `armhf`, `armv7l` eller `i686`, er du på et 32-bit-OS. Skriv **Raspberry Pi OS (64-bit)** til kortet med Raspberry Pi Imager, og installer på nytt. Støttede systemer er Raspberry Pi OS, Debian og Ubuntu. Se [Støttet maskinvare](https://docs.uavmatrix.com/nb/reference/supported-hardware/).

## Sjekk 2: Internett og apt

Installasjonsprogrammet laster ned UAVcast-Pro og systempakker, og installerer ZeroTier og Tailscale.

1. Sjekk at du har internett: `curl -I https://install.uavmatrix.com`.
2. Kjør `sudo apt update` selv, og rett eventuelle feil den viser, for eksempel et tredjepartsarkiv med en utløpt nøkkel.
3. Kjør installasjonsprogrammet på nytt. Det er trygt å kjøre det flere ganger.

## Sjekk 3: Lavstrømkort

På en Raspberry Pi Zero 2 W tar installasjonen mye lengre tid enn på en Pi 4 eller 5, og installasjonsprogrammet viser et tidsestimat. La den bli ferdig. Bruk et raskt SD-kort og en stabil strømforsyning: en tilbakestilling på grunn av underspenning under installasjonen etterlater en halvferdig installasjon.

## Sjekk 4: Les installasjonsloggen

Installasjonsprogrammet skriver alt til `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Se på de siste feillinjene. Hvis installasjonsprogrammet feiler før det kan opprette `/opt/uavcast-pro`, ligger loggen i `/tmp/uavcast-installer.log`.

## Installer en bestemt versjon

Slik lister du versjonene som finnes for arkitekturen din, eller installerer én av dem:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # vis versjoner
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # installer 6.5.2
```

## Fortsatt feil?

Send `/opt/uavcast-pro/installer.log`, utdata fra `cat /etc/os-release` og `dpkg --print-architecture`, og kortmodellen din til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Se også: [Installer UAVcast-Pro](https://docs.uavmatrix.com/nb/get-started/installation/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/installation-fails/

# Installation fejler

> Ret UAVcast-Pro-installationsfejl som No installation candidate found eller failed dependencies: tjek 64-bit OS, internet, diskplads og installationslogfilen.

Du kørte `curl -fsSL https://install.uavmatrix.com | sudo bash`, og den stoppede med en fejl, hang eller blev færdig uden en fungerende webgrænseflade.

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| No installation candidate for … found! | 32-bit OS eller en ikke-understøttet arkitektur | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Intet internet, eller en ødelagt apt-opsætning | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/installation-fails/#check-2) |
| Hænger længe på en Pi Zero 2 W | Lidt hukommelse og langsomt lager | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/installation-fails/#check-3) |
| Service failed to start | En komponent kunne ikke starte efter installationen | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/installation-fails/#check-4) |

## Tjek 1: 64-bit operativsystem

UAVcast-Pro v6 kræver et 64-bit OS: arm64 eller amd64 (x86-pc'er). På arm64 kræver boards, der ikke er en Raspberry Pi (Jetson og andre ARM-boards), UAVcast-Pro 6.5.3 eller nyere. Ældre installationsprogrammer stopper med *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # skal vise arm64 eller amd64
uname -m                    # aarch64 eller x86_64
```

Ser du `armhf`, `armv7l` eller `i686`, kører du et 32-bit OS. Skriv **Raspberry Pi OS (64-bit)** til SD-kortet med Raspberry Pi Imager, og installér igen. Understøttede systemer er Raspberry Pi OS, Debian og Ubuntu; se [Understøttet hardware](https://docs.uavmatrix.com/da/reference/supported-hardware/).

## Tjek 2: Internet og apt

Installationsprogrammet henter UAVcast-Pro og systempakker, og installerer ZeroTier og Tailscale.

1. Tjek internetadgang: `curl -I https://install.uavmatrix.com`.
2. Kør `sudo apt update` manuelt, og ret de fejl, den viser, for eksempel et tredjepartsdepot med en udløbet nøgle.
3. Kør installationsprogrammet igen. Det er sikkert at køre det mere end én gang.

## Tjek 3: Boards med lavt strømforbrug

På en Raspberry Pi Zero 2 W tager installationen langt længere tid end på en Pi 4 eller 5, og installationsprogrammet viser et tidsestimat. Lad den blive færdig. Brug et hurtigt SD-kort og en stabil strømforsyning: en undervoltage-nulstilling under installationen efterlader en halvfærdig installation.

## Tjek 4: Læs installationslogfilen

Installationsprogrammet skriver alt til `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Se på de sidste fejllinjer. Hvis installationsprogrammet fejler, før det kan oprette `/opt/uavcast-pro`, ligger loggen i `/tmp/uavcast-installer.log`.

## Installer en bestemt version

For at se de versioner, der er tilgængelige til din arkitektur, eller for at installere en af dem:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # vis versioner
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # installer 6.5.2
```

## Stadig fejl?

Send `/opt/uavcast-pro/installer.log`, outputtet af `cat /etc/os-release` og `dpkg --print-architecture`, og din boardmodel til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Relateret: [Installér UAVcast-Pro](https://docs.uavmatrix.com/da/get-started/installation/)

Source: https://docs.uavmatrix.com/da/troubleshooting/installation-fails/

# Installationen misslyckas

> Åtgärda fel från UAVcast-Pro-installationsprogrammet, till exempel No installation candidate found eller failed dependencies: kontrollera 64-bitars-OS, internet, diskutrymme och installationsloggen.

Du körde `curl -fsSL https://install.uavmatrix.com | sudo bash` och den stannade med ett fel, hängde sig eller slutade utan ett fungerande webbgränssnitt.

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| No installation candidate for … found! | 32-bitars OS eller en arkitektur som inte stöds | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, or Failed to install dependencies | Inget internet, eller en trasig apt-konfiguration | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/installation-fails/#check-2) |
| Hänger sig länge på en Pi Zero 2 W | Lite minne och långsam lagring | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/installation-fails/#check-3) |
| Tjänsten startar inte | En komponent kunde inte starta efter installationen | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/installation-fails/#check-4) |

## Kontroll 1: 64-bitars operativsystem

UAVcast-Pro v6 kräver ett 64-bitars OS: arm64 eller amd64 (x86-datorer). På arm64 kräver kort som inte är en Raspberry Pi (Jetson och andra ARM-kort) UAVcast-Pro 6.5.3 eller senare. Äldre installationsprogram avbryter med *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # måste skriva ut arm64 eller amd64
uname -m                    # aarch64 eller x86_64
```

Om du ser `armhf`, `armv7l` eller `i686` kör du ett 32-bitars OS. Skriv **Raspberry Pi OS (64-bit)** till SD-kortet med Raspberry Pi Imager och installera igen. Systemen som stöds är Raspberry Pi OS, Debian och Ubuntu; se [Stödd hårdvara](https://docs.uavmatrix.com/sv/reference/supported-hardware/).

## Kontroll 2: Internet och apt

Installationsprogrammet laddar ner UAVcast-Pro och systempaket, och installerar ZeroTier och Tailscale.

1. Kontrollera internetåtkomsten: `curl -I https://install.uavmatrix.com`.
2. Kör `sudo apt update` manuellt och åtgärda eventuella fel som visas, till exempel ett paketförråd från tredje part med en utgången nyckel.
3. Kör installationsprogrammet igen. Det är säkert att köra det fler gånger.

## Kontroll 3: Kort med låg effekt

På en Raspberry Pi Zero 2 W tar installationen betydligt längre tid än på en Pi 4 eller 5, och installationsprogrammet visar en tidsuppskattning. Låt den bli klar. Använd ett snabbt SD-kort och en stabil strömförsörjning: en omstart på grund av för låg spänning under installationen lämnar en halvfärdig installation.

## Kontroll 4: Läs installationsloggen

Installationsprogrammet skriver allt till `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Titta på de sista felraderna. Om installationsprogrammet misslyckas innan det kan skapa `/opt/uavcast-pro` ligger loggen i `/tmp/uavcast-installer.log`.

## Installera en specifik version

För att lista versionerna som finns för din arkitektur, eller för att installera någon av dem:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # lista versioner
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # installera 6.5.2
```

## Fortfarande fel?

Skicka `/opt/uavcast-pro/installer.log`, utdata från `cat /etc/os-release` och `dpkg --print-architecture` samt din kortmodell till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Relaterat: [Installera UAVcast-Pro](https://docs.uavmatrix.com/sv/get-started/installation/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/installation-fails/

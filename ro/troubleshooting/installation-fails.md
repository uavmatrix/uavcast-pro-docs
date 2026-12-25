# Instalarea eșuează

> Rezolvați erorile instalatorului UAVcast-Pro, precum No installation candidate found sau failed dependencies: verificați sistemul pe 64 de biți, internetul, discul și jurnalul instalatorului.

Ați rulat `curl -fsSL https://install.uavmatrix.com | sudo bash`, iar comanda s-a oprit cu o eroare, a rămas blocată sau s-a terminat fără o interfață web funcțională.

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| No installation candidate for … found! | Sistem de operare pe 32 de biți sau arhitectură nesuportată | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists sau Failed to install dependencies | Lipsa internetului sau o configurație apt defectă | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/installation-fails/#check-2) |
| Rămâne blocat mult timp pe un Pi Zero 2 W | Memorie redusă și stocare lentă | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/installation-fails/#check-3) |
| Service failed to start | O componentă nu a putut porni după instalare | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/installation-fails/#check-4) |

## Verificarea 1: sistem de operare pe 64 de biți

UAVcast-Pro v6 are nevoie de un sistem de operare pe 64 de biți: arm64 sau amd64 (PC-uri x86). Pe arm64, plăcile care nu sunt Raspberry Pi (Jetson și alte plăci ARM) necesită UAVcast-Pro 6.5.3 sau mai nou. Instalatoarele mai vechi se opresc cu *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # trebuie să afișeze arm64 sau amd64
uname -m                    # aarch64 sau x86_64
```

Dacă vedeți `armhf`, `armv7l` sau `i686`, sistemul este pe 32 de biți. Scrieți **Raspberry Pi OS (64-bit)** cu Raspberry Pi Imager și instalați din nou. Sistemele suportate sunt Raspberry Pi OS, Debian și Ubuntu; vezi [Hardware suportat](https://docs.uavmatrix.com/ro/reference/supported-hardware/).

## Verificarea 2: internet și apt

Instalatorul descarcă UAVcast-Pro și pachetele de sistem și instalează ZeroTier și Tailscale.

1. Verificați accesul la internet: `curl -I https://install.uavmatrix.com`.
2. Rulați `sudo apt update` manual și reparați erorile afișate, de exemplu un depozit terț cu o cheie expirată.
3. Rulați din nou instalatorul. Este sigur să îl rulați de mai multe ori.

## Verificarea 3: plăci cu putere redusă

Pe un Raspberry Pi Zero 2 W instalarea durează mult mai mult decât pe un Pi 4 sau 5, iar instalatorul afișează o estimare a timpului. Lăsați-l să termine. Folosiți un card SD rapid și o sursă de alimentare stabilă: un reset din cauza subtensiunii în timpul instalării lasă o instalare neterminată.

## Verificarea 4: citiți jurnalul instalatorului

Instalatorul scrie tot în `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Uitați-vă la ultimele linii cu erori. Dacă instalatorul eșuează înainte să poată crea `/opt/uavcast-pro`, jurnalul se află în `/tmp/uavcast-installer.log`.

## Instalarea unei versiuni specifice

Pentru a lista versiunile disponibile pentru arhitectura dumneavoastră, sau pentru a instala una dintre ele:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # listează versiunile
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # instalează 6.5.2
```

## Încă nu funcționează?

Trimiteți `/opt/uavcast-pro/installer.log`, rezultatul comenzilor `cat /etc/os-release` și `dpkg --print-architecture`, precum și modelul plăcii, la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Vezi și: [Instalarea UAVcast-Pro](https://docs.uavmatrix.com/ro/get-started/installation/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/installation-fails/

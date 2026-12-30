# Installation schlägt fehl

> Beheben Sie Installer-Fehler wie „No installation candidate found“ oder „failed dependencies“: Prüfen Sie das 64-Bit-System, das Internet, den Speicher und das Installer-Protokoll.

Sie haben `curl -fsSL https://install.uavmatrix.com | sudo bash` ausgeführt, und es ist mit einem Fehler abgebrochen, hängen geblieben oder endete ohne funktionierende Weboberfläche.

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| No installation candidate for … found! | 32-Bit-System oder nicht unterstützte Architektur | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, oder Failed to install dependencies | Kein Internet oder ein defektes apt-Setup | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/installation-fails/#check-2) |
| Hängt lange auf einem Pi Zero 2 W | Wenig Arbeitsspeicher und langsamer Speicher | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Eine Komponente konnte nach der Installation nicht starten | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/installation-fails/#check-4) |

## Prüfung 1: 64-Bit-Betriebssystem

UAVcast-Pro v6 braucht ein 64-Bit-Betriebssystem: arm64 oder amd64 (x86-PCs). Auf arm64 brauchen Boards außer einem Raspberry Pi (Jetson und andere ARM-Boards) UAVcast-Pro 6.5.3 oder neuer. Ältere Installer brechen mit *Device is not a Raspberry Pi* ab.

```bash
dpkg --print-architecture   # muss arm64 oder amd64 ausgeben
uname -m                    # aarch64 oder x86_64
```

Sehen Sie `armhf`, `armv7l` oder `i686`, läuft ein 32-Bit-System. Flashen Sie **Raspberry Pi OS (64-bit)** mit dem Raspberry Pi Imager und installieren Sie erneut. Unterstützte Systeme sind Raspberry Pi OS, Debian und Ubuntu. Siehe [Unterstützte Hardware](https://docs.uavmatrix.com/de/reference/supported-hardware/).

## Prüfung 2: Internet und apt

Der Installer lädt UAVcast-Pro und Systempakete herunter und installiert ZeroTier und Tailscale.

1. Prüfen Sie den Internetzugang: `curl -I https://install.uavmatrix.com`.
2. Führen Sie `sudo apt update` von Hand aus und beheben Sie alle Fehler, die es meldet, zum Beispiel ein Drittanbieter-Repository mit abgelaufenem Schlüssel.
3. Starten Sie den Installer erneut. Es ist unbedenklich, ihn mehrmals auszuführen.

## Prüfung 3: Boards mit wenig Leistung

Auf einem Raspberry Pi Zero 2 W dauert die Installation viel länger als auf einem Pi 4 oder 5, und der Installer zeigt eine Zeitschätzung an. Lassen Sie sie durchlaufen. Verwenden Sie eine schnelle SD-Karte und ein stabiles Netzteil: Ein Reset durch Unterspannung während der Installation lässt eine nur halb fertige Installation zurück.

## Prüfung 4: Installer-Protokoll lesen

Der Installer schreibt alles nach `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Sehen Sie sich die letzten Fehlerzeilen an. Bricht der Installer ab, bevor er `/opt/uavcast-pro` anlegen kann, liegt das Protokoll in `/tmp/uavcast-installer.log`.

## Eine bestimmte Version installieren

Um die für Ihre Architektur verfügbaren Versionen aufzulisten oder eine davon zu installieren:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # Versionen auflisten
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # 6.5.2 installieren
```

## Immer noch Fehler?

Schicken Sie `/opt/uavcast-pro/installer.log`, die Ausgabe von `cat /etc/os-release` und `dpkg --print-architecture` sowie Ihr Board-Modell an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Siehe auch: [UAVcast-Pro installieren](https://docs.uavmatrix.com/de/get-started/installation/)

Source: https://docs.uavmatrix.com/de/troubleshooting/installation-fails/

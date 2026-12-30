# UAVcast-Pro installieren

> UAVcast-Pro mit einem Befehl auf 64-Bit-Raspberry-Pi-OS, Debian oder Ubuntu (arm64 oder amd64) installieren, dann die Weboberfläche öffnen und einen Admin-Benutzer anlegen.

Mit einem Befehl installieren

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Führen Sie ihn auf dem Begleitcomputer aus (64-Bit-Raspberry-Pi-OS, Debian oder Ubuntu, mit Internetzugang). Die Schritte unten erklären, was er tut und wie Sie das Gerät vorbereiten.

> Zum Aktivieren der Drohne brauchen Sie eine UAVcast-Pro-Lizenz. Kaufen Sie eine im UAVmatrix-Store.
>
> [UAVcast-Pro kaufen](https://uavmatrix.com/de/checkout) · [Tarife und Preise ansehen](https://uavmatrix.com/de/products)

UAVcast-Pro installiert sich mit einem einzigen Befehl auf jedem 64-Bit-Linux-System auf Debian-Basis: Raspberry Pi OS, Debian oder Ubuntu, auf arm64 oder amd64. Das Installationsprogramm lädt die neueste Version, installiert deren Abhängigkeiten und Dienste und zeigt am Ende die Adresse der Weboberfläche an. Es dauert etwa 10 Minuten, auf einem Raspberry Pi Zero 2 W, 2 oder 3 etwa 30 Minuten.

## Vor dem Start

- Ein 64-Bit-Betriebssystem auf dem Begleitcomputer. Prüfen Sie es mit `uname -m`: Es muss `aarch64` oder `x86_64` ausgeben.
- Mindestens 500 MB frei auf der Systemplatte (`df -h /`).
- Internetzugang auf dem Gerät während der Installation.
- SSH oder Tastatur und Bildschirm am Gerät sowie ein Benutzer mit `sudo`-Rechten.

## Schritt 1: Betriebssystem aufspielen

**Raspberry Pi**

1. Öffnen Sie den [Raspberry Pi Imager](https://www.raspberrypi.com/software/) und wählen Sie Ihr Pi-Modell.
2. Wählen Sie **Raspberry Pi OS (64-bit)**. Die Version **Lite** reicht aus und lässt mehr CPU für das Video übrig.
3. Öffnen Sie die Einstellungen zur Anpassung des Betriebssystems. Legen Sie Hostname, Benutzername und Passwort fest, außerdem Ihr WLAN-Netz und Ihr Land, und aktivieren Sie SSH.
4. Schreiben Sie die Karte, stecken Sie sie in den Pi und schalten Sie ihn ein.

Ubuntu Server 64-bit für Raspberry Pi funktioniert ebenfalls.

**Andere arm64-Boards**

Spielen Sie das 64-Bit-Ubuntu- oder Debian-Image des Herstellers auf (zum Beispiel JetPack-Ubuntu auf NVIDIA Jetson), schließen Sie die Ersteinrichtung ab und aktivieren Sie SSH.

Arm64-Boards außer einem Raspberry Pi brauchen UAVcast-Pro 6.5.3 oder neuer. Ältere Installationsprogramme brechen mit *Device is not a Raspberry Pi* ab.

**x86-64-PC**

Installieren Sie ein 64-Bit-Debian oder Ubuntu (Server oder Desktop). Das Installationsprogramm prüft die Release-Version nicht. Verwenden Sie deshalb eine aktuelle, unterstützte Version, zum Beispiel Ubuntu 22.04 LTS oder neuer.

Melden Sie sich dann per SSH an und aktualisieren Sie das System:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Schritt 2: Installationsprogramm ausführen

Auf der Drohne:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Das Installationsprogramm:

1. Erkennt die Architektur und lädt die passende Version nach `/opt/uavcast-pro` herunter.
2. Installiert die nötigen Systempakete: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python und mehr.
3. Gibt auf einem Raspberry Pi den GPIO-UART für den Flugcontroller frei (entfernt die serielle Konsole aus `cmdline.txt`, verschiebt Bluetooth vom UART) und vergrößert den Speicherpool der Kamera für Setups mit zwei Kameras. Ihre ursprünglichen Dateien `config.txt` und `cmdline.txt` werden vorher gesichert.
4. Installiert ZeroTier, Tailscale, mavlink-router und MediaMTX.
5. Installiert und startet die UAVcast-Pro-Dienste.
6. Prüft, ob die wichtigsten Werkzeuge vorhanden sind, und gibt die Webadresse aus.

Wenn die Installation fertig ist, sehen Sie:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Starten Sie neu, damit die Änderungen an UART und Kamera wirksam werden:

```bash
sudo reboot
```

> **Langsame Boards abwarten lassen**
>
> Auf einem Pi Zero 2 W kann der Fortschrittsbalken minutenlang stehen bleiben, während apt arbeitet. Starten Sie keine zweite Installation: Das Installationsprogramm läuft nicht zweimal, und eine zweite Kopie verlangsamt nur die erste. Das vollständige Protokoll finden Sie in `/opt/uavcast-pro/installer.log`.

### Eine bestimmte Version installieren

Listen Sie die Versionen auf, die für Ihre Architektur verfügbar sind:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Installieren Sie eine davon mit `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Später können Sie die Version auch über die Weboberfläche wechseln. Siehe [UAVcast-Pro aktualisieren](https://docs.uavmatrix.com/de/get-started/updating/).

## Schritt 3: Weboberfläche öffnen

Öffnen Sie auf einem Computer im selben Netzwerk einen Browser und rufen Sie die Adresse auf, die das Installationsprogramm ausgegeben hat, zum Beispiel `http://192.168.1.50`. Die Weboberfläche läuft auf Port **80**.

Wenn Sie die Adresse nicht kennen:

- Probieren Sie den Hostnamen, den Sie im Raspberry Pi Imager festgelegt haben, zum Beispiel `http://raspberrypi.local`. Dafür braucht es mDNS. Das funktioniert in den meisten Heimnetzen sowie unter macOS, Linux und Windows 10 oder neuer.
- Suchen Sie das Gerät in der Liste der verbundenen Clients Ihres Routers.
- Führen Sie auf dem Gerät `hostname -I` aus.

Die erste Seite, die Sie sehen, ist **Anwendung**, weil UAVcast-Pro noch keine Lizenz hat. Die Seitenleiste bleibt ausgegraut (*Funktion erfordert eine Lizenz*), bis das Gerät lizenziert ist.

## Schritt 4: Lizenz aktivieren

Fügen Sie unter **Anwendung → Lizenzverwaltung** Ihren Schlüssel in **Lizenzschlüssel eingeben** ein und wählen Sie **Prüfen**. Das Gerät braucht dafür Internetzugang. Den vollständigen Ablauf, die Geräteplätze und das Umziehen einer Lizenz beschreibt [Lizenz und Aktivierung](https://docs.uavmatrix.com/de/get-started/license-activation/).

## Schritt 5: Admin-Benutzer anlegen

Eine frische Installation hat **keine Benutzer und keine Anmeldung**: Jeder, der die Weboberfläche erreicht, hat vollen Administratorzugriff. Legen Sie ein Administratorkonto an, bevor die Drohne in ein gemeinsames Netzwerk oder ins Internet kommt.

1. Öffnen Sie **Benutzer** in der Seitenleiste (unter **Verwaltung**).
2. Wählen Sie **Benutzer hinzufügen**.
3. Geben Sie im Feld **Benutzername** einen Namen mit mindestens 3 Zeichen ein und im Feld **Passwort** ein Passwort mit mindestens 6 Zeichen. Der erste Benutzer ist immer **Administrator**.
4. Wählen Sie **Benutzer erstellen**.

Ab jetzt fragt die Weboberfläche nach einer Anmeldung. Sitzungen bleiben 7 Tage gültig. Für Konten mit reinem Lesezugriff siehe [Benutzer und Zugriff](https://docs.uavmatrix.com/de/uavcast-pro/users/).

## Was installiert wird

| Element | Ort |
| --- | --- |
| Anwendung, Programme, Datenbank (`uavcast.db`), Protokolle | `/opt/uavcast-pro` |
| Protokoll des Installationsprogramms | `/opt/uavcast-pro/installer.log` |
| systemd-Dienste | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Konfiguration des MAVLink-Routers | `/etc/mavlink-router/main.conf` (von UAVcast-Pro erzeugt, nicht bearbeiten) |

Prüfen Sie, ob der Webdienst läuft:

```bash
sudo systemctl status uavcast-web
```

## Deinstallieren

Das Installationsprogramm hat einen Deinstallationsmodus. Er beendet und entfernt alle UAVcast-Pro-Dienste, die Einstellungsdatenbank und die Programmdateien in `/opt/uavcast-pro`. Außerdem entfernt er ZeroTier, Tailscale und Redis vollständig, wenn UAVcast-Pro sie installiert hat. Allgemeine Pakete wie NetworkManager, ModemManager und GStreamer bleiben erhalten.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Ab UAVcast-Pro 6.5.3 bleiben Flugaufnahmen in `/opt/uavcast-pro/recordings` erhalten. Mit `--delete-recordings` entfernen Sie sie ebenfalls, mit `--purge-deps` auch ZeroTier, Tailscale und Redis, die schon vor UAVcast-Pro installiert waren. In älteren Versionen löscht die Deinstallation den gesamten Ordner `/opt/uavcast-pro` einschließlich der Aufnahmen. Kopieren Sie deshalb vorher die Aufnahmen, die Sie behalten wollen.

> **Zuerst die Registrierung aufheben**
>
> Durch die Deinstallation wird der Geräteplatz der Lizenz nicht frei. Heben Sie die Registrierung des Geräts unter **Anwendung → Lizenzverwaltung** auf, bevor Sie es löschen. Sonst lässt sich der Platz nur noch über ein anderes Gerät freigeben. Siehe [Lizenz und Aktivierung](https://docs.uavmatrix.com/de/get-started/license-activation/#unregister-a-device).

## Upgrade von UAVcast-Pro 4.x oder 5.x

Version 6 ist eine komplette Neuentwicklung und kann keine Einstellungen aus 4.x oder 5.x importieren. Notieren Sie sich Ihre Einstellungen für Bodenstation, Kamera und Modem, spielen Sie ein frisches 64-Bit-Betriebssystem auf und installieren Sie Version 6.

Wenn das Installationsprogramm die Meldung *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro* ausgibt, entfernen Sie die alte Version zuerst. Dabei werden die alten Einstellungen gelöscht:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Wenn die Installation fehlschlägt

| Meldung oder Symptom | Lösung |
| --- | --- |
| *No installation candidate for … found!* | Das System ist 32-Bit oder die Architektur wird nicht unterstützt. Prüfen Sie `uname -m` und spielen Sie ein 64-Bit-Image neu auf. |
| *Not enough free space. … need 500MB* | Geben Sie Speicherplatz frei oder nehmen Sie eine größere Karte. |
| *Another process is currently using the system package manager* | Ein automatisches Update läuft. Warten Sie einige Minuten und starten Sie das Installationsprogramm erneut. |
| *Another installer is already running* | Lassen Sie die erste Installation fertig laufen. |
| *Installation completed with errors* mit einem roten ✗ | Starten Sie das Installationsprogramm erneut. Bleibt der Fehler, schicken Sie `/opt/uavcast-pro/installer.log` an [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Die Webseite lädt nicht | Prüfen Sie `sudo systemctl status uavcast-web`, versuchen Sie die IP-Adresse statt des Hostnamens und stellen Sie sicher, dass nichts anderes Port 80 belegt. |

Weitere Lösungen: [Installation schlägt fehl](https://docs.uavmatrix.com/de/troubleshooting/installation-fails/) und [Weboberfläche öffnet sich nicht](https://docs.uavmatrix.com/de/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/de/get-started/installation/

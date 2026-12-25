# Weboberfläche öffnet sich nicht

> Lässt sich UAVcast-Pro nach der Installation nicht unter http://Geräte-IP öffnen? Finden Sie die richtige Adresse und prüfen Sie den Dienst uavcast-web, den Server-Port und Port 80.

Der Installer ist fertig, aber `http://<device-ip>/` läuft in eine Zeitüberschreitung, verweigert die Verbindung oder zeigt die Seite eines anderen Programms.

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Zeitüberschreitung, oder die Seite lädt nie | Falsche Adresse, oder Ihr Computer ist in einem anderen Netz | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Der Webdienst läuft nicht | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/web-interface-wont-open/#check-2) |
| Eine andere Webseite, zum Beispiel nginx oder Apache | Ein anderer Dienst nutzt Port 80 | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/web-interface-wont-open/#check-3) |
| Hat früher funktioniert, nach einer Einstellungsänderung nicht mehr | Der Server-Port wurde geändert | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/web-interface-wont-open/#check-4) |
| Lädt, aber jede Seite springt zu Anwendung | Noch keine aktive Lizenz | [Prüfung 5](https://docs.uavmatrix.com/de/troubleshooting/web-interface-wont-open/#check-5) |

## Prüfung 1: Die richtige Adresse verwenden

Die Weboberfläche läuft standardmäßig auf **Port 80**, die Adresse ist also einfach `http://<device-ip>/`.

1. Finden Sie die IP-Adresse des Geräts. Der Installer gibt sie am Ende aus. Auf dem Gerät können Sie auch `hostname -I` ausführen.
2. Auf einem Raspberry Pi mit dem Standard-Hostnamen probieren Sie `http://raspberrypi.local/`.
3. Verwenden Sie `http://`, nicht `https://`. Die Weboberfläche liefert kein HTTPS.
4. Achten Sie darauf, dass Ihr Computer im selben Netz wie das Gerät ist oder im selben VPN. Über 4G müssen Sie die VPN-Adresse der Drohne verwenden.

## Prüfung 2: Läuft der Webdienst?

Führen Sie auf dem Gerät aus:

```bash
sudo systemctl status uavcast-web
```

Es sollte **active (running)** melden. Falls nicht, starten Sie ihn und lesen Sie, warum er gestoppt hat:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Die Weboberfläche braucht auch die Hintergrunddienste. Prüfen Sie sie genauso: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` und `redis-server`. Die vollständige Liste steht unter [Dienste und Dateien](https://docs.uavmatrix.com/de/reference/services-and-files/).

## Prüfung 3: Port 80 schon belegt

Ist auf dem Gerät ein anderer Webserver installiert, belegt er möglicherweise Port 80. Finden Sie heraus, wer lauscht:

```bash
sudo ss -ltnp | grep ':80 '
```

Stoppen und deaktivieren Sie den anderen Server (zum Beispiel `sudo systemctl disable --now nginx`) und starten Sie danach `uavcast-web` neu.

## Prüfung 4: Der Server-Port wurde geändert

**Anwendung → Einstellungen → Serverport** verlegt die Weboberfläche auf einen anderen Port. Die Adresse wird dann `http://<device-ip>:<port>/`. Wissen Sie den Port nicht mehr, lesen Sie ihn auf dem Gerät aus:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Prüfung 5: Jede Seite springt zu Anwendung

Das ist zu erwarten, solange auf dem Gerät keine Lizenz aktiv ist. Aktivieren Sie sie unter **Anwendung → Lizenzverwaltung**. Schlägt das fehl, siehe [Lizenz lässt sich nicht aktivieren](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/).

## Prüfung 6: Der Installer ist nicht fertig geworden

Existiert `uavcast-web` nicht (`Unit uavcast-web.service could not be found`), ist die Installation früh abgebrochen. Siehe [Installation schlägt fehl](https://docs.uavmatrix.com/de/troubleshooting/installation-fails/).

## Immer noch kein Erfolg?

Schicken Sie die Ausgabe von `systemctl status uavcast-web` und `journalctl -u uavcast-web --since yesterday` sowie `/opt/uavcast-pro/installer.log` an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Siehe auch: [UAVcast-Pro installieren](https://docs.uavmatrix.com/de/get-started/installation/) · [Anwendungseinstellungen](https://docs.uavmatrix.com/de/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/de/troubleshooting/web-interface-wont-open/

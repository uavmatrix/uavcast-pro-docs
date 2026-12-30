# Logs für den Support sammeln

> Laden Sie das UAVcast-Pro-Logarchiv mit diagnostics.txt unter Anwendung, Protokollierung oder über SSH herunter und schicken Sie es mit den richtigen Angaben an den UAVmatrix-Support.

Ein Protokoll-Download beantwortet die meisten Fragen, die der Support sonst stellen müsste. Jedes Archiv enthält die Dienstprotokolle, die Sie auswählen, und einen Schnappschuss `diagnostics.txt` mit Version, Betriebssystem und Board, Einstellungen, der erzeugten Konfiguration des Telemetrie-Routers, seriellen Geräten und wer sie belegt, sowie Strom- und USB-Ereignissen aus dem Kernel. Passwörter, Schlüssel und Tokens sind nie enthalten.

## Download über die Weboberfläche

1. Gehen Sie zu **Anwendung** und scrollen Sie zu **Protokollierung**.
2. Lassen Sie in der ersten Liste **Alle Logs** stehen oder wählen Sie den Dienst, der zum Problem passt (siehe Tabelle).
3. Wählen Sie in der zweiten Liste einen Zeitraum, der das Problem abdeckt. Standard ist **Letzte 2 Stunden**.
4. Drücken Sie **Herunterladen**. Ihr Browser speichert eine `.zip`-Datei.

![Karte Protokollierung auf der Seite Anwendung, die Protokollliste auf Alle Logs, der Zeitraum auf Letzte 2 Stunden und die Schaltfläche Herunterladen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Anwendung → Protokollierung mit Alle Logs und Letzte 2 Stunden ausgewählt.*

| Problem | In der Protokollliste wählen |
| --- | --- |
| Verbindung zum Flugcontroller, kein Heartbeat, keine Telemetrie | **Mavlink-Manager** |
| Kamera, Video, Vorschau | **Kameraserver** |
| Modem, Mobilfunk | **Modem-Manager** |
| ZeroTier, Tailscale | **VPN-Manager** |
| RTK, NTRIP | **NTRIP-Client** |
| Lizenz | **Lizenzverwaltung** |
| Dynamisches DNS | **DNS-Manager** |
| Installation | **Anwendungsinstallation** |
| Unsicher | **Alle Logs** |

Nur Admins können Logs herunterladen. **Alle Logs bereinigen** löscht jede Logdatei, und das lässt sich nicht rückgängig machen. Laden Sie die Logs deshalb vorher herunter.

## Über die Kommandozeile

Wenn sich die Weboberfläche nicht öffnet, sammeln Sie die Logs über SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Kopieren Sie beide Dateien auf Ihren Computer, zum Beispiel mit `scp`.

## An den Support senden

Schreiben Sie eine E-Mail an **[support@uavmatrix.com](mailto:support@uavmatrix.com)** und fügen Sie hinzu:

- das Logarchiv,
- Ihre UAVcast-Pro-Version (unten in der Seitenleiste angezeigt),
- das Board, das Betriebssystem, den Flugcontroller, die Kamera und das Modem, die Sie nutzen,
- was Sie erwartet haben, was passiert ist und was Sie bereits auf diesen Seiten versucht haben.

Sie können auch im [UAVmatrix-Discord](https://discord.gg/xwqMTXh) fragen. Veröffentlichen Sie Logdateien nicht öffentlich: Sie enthalten IP-Adressen und Gerätenamen.

Siehe auch: [Anwendungseinstellungen](https://docs.uavmatrix.com/de/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/de/troubleshooting/collect-logs/

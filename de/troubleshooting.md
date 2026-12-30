# Fehlerbehebung

> Behebt Probleme wie fehlendes Video, fehlender MAVLink-Heartbeat, Modem- und VPN-Fehler, Lizenzfehler und die Kopplung mit Fleet Manager. Beginnen Sie bei dem, was Sie sehen, und folgen Sie den Prüfungen.

Gehen Sie vom Symptom aus. Jede Seite unten nennt die wahrscheinlichen Ursachen in der Reihenfolge, in der sie im Feld auftreten, mit nummerierten Prüfungen. Diese verwenden die genauen Bezeichnungen aus den Oberflächen von UAVcast-Pro und Fleet Manager.

> **Zuerst das Dashboard prüfen**
>
> Öffnen Sie das **Dashboard** in UAVcast-Pro. Die Statuskarte fasst die Drohne in einer Zeile zusammen (**Alle Systeme normal** oder die Anzahl der Probleme und Warnungen) und hat je eine Zeile für **Flugcontroller**, **Bodenstation**, **Mobilfunk**, **VPN**, **RTK-Korrekturen**, **Video** und **Stromversorgung**. Die erste rote Zeile ist meist der richtige Startpunkt.

![UAVcast-Pro-Dashboard mit der Statuskarte, die 2 Probleme zeigt: GPS ohne Fix und VPN nicht verbunden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard → Statuskarte. Zeilen mit einem Problem werden rot und im Problemzähler mitgezählt, hier GPS (kein Fix) und VPN (nicht verbunden).*

## Nach dem Symptom suchen

| Was Sie sehen | Wahrscheinliche Ursache | Weiter zu |
| --- | --- | --- |
| Telemetrie funktioniert, aber der Videobereich in QGroundControl oder Mission Planner ist schwarz | **Video aktivieren** ist für diese Bodenstation aus, falsche IP oder eine Firewall | [Kein Video in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/) |
| Video friert ein, wird grau verschmiert oder hinkt Sekunden hinterher | Bitrate zu hoch für die Verbindung, oder Keyframes zu weit auseinander | [Ruckelndes oder verzögertes Video](https://docs.uavmatrix.com/de/troubleshooting/choppy-or-delayed-video/) |
| Seite Flugcontroller zeigt **Kein Heartbeat**, **Warten auf Gerät** oder **Baudrate wird erkannt** | Kabel, Verkabelung, Port oder Baudrate | [Kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro zeigt den Flugcontroller als **Verbunden**, die Bodenstation wartet | Telemetrie wird nicht an die Bodenstation gesendet, oder die Bodenstation hört nicht zu | [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/) |
| **Keine Kameras verfügbar** unter **Kamera auswählen** | Kamerasoftware (CSI) fehlt, Flachbandkabel, oder USB-Kamera nicht erkannt | [Kamera nicht erkannt](https://docs.uavmatrix.com/de/troubleshooting/camera-not-detected/) |
| **Ungültiger Lizenzschlüssel**, **Maximale Anzahl an Aktivierungen erreicht** oder **Lizenzaktivierung fehlgeschlagen** | Falscher Schlüssel, kein freier Geräteplatz oder kein Internet | [Lizenz lässt sich nicht aktivieren](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/) |
| Das Modem zeigt Signal und Betreiber, aber nichts lädt | APN, Netzwerkpriorität oder SIM-Daten | [Modem verbunden, aber kein Internet](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/) |
| Der Browser erreicht `http://<device-ip>/` nach der Installation nicht | Falsche Adresse, Dienst läuft nicht oder Port geändert | [Weboberfläche öffnet sich nicht](https://docs.uavmatrix.com/de/troubleshooting/web-interface-wont-open/) |
| Der Installer bricht mit einem Fehler ab | 32-Bit-Betriebssystem, kein Internet oder zu wenig Speicherplatz | [Installation schlägt fehl](https://docs.uavmatrix.com/de/troubleshooting/installation-fails/) |
| ZeroTier oder Tailscale meldet verbunden, aber Sie können die Drohne nicht anpingen oder öffnen | Mitglied nicht autorisiert, falsches Netz oder Bodenstation nicht im VPN | [VPN verbunden, aber keine Verbindung zur Drohne](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP-Status ist nicht **Streamt Korrekturen**, oder der Fix erreicht nie **RTK fixed** | Caster-Einstellungen, GGA oder ein Empfänger ohne RTK-Fähigkeit | [RTK-Korrekturen kommen nicht an](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/) |
| **Spannung zu niedrig – nutzen Sie ein stärkeres Netzteil** oder **Gedrosselt (Hitze oder Strom)** | Schwaches Netzteil oder Kabel, Überhitzung | [Unterspannung und Drosselung](https://docs.uavmatrix.com/de/troubleshooting/undervoltage-and-throttling/) |
| Die Drohne ist in Fleet Manager **Offline** | Drohne hat kein Internet, MQTT-Port blockiert oder Erneut koppeln nötig | [Drohne in Fleet Manager offline](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/) |
| **Ungültiger Kopplungscode**, **Dieser Kopplungscode ist abgelaufen** oder **Die Lizenz gehört keinem Mitglied dieser Organisation** | Code falsch getippt oder zu alt, oder die Lizenz gehört jemandem außerhalb der Organisation | [Kopplungscode ungültig oder abgelaufen](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/) |

## Immer noch nicht weiter?

1. [Sammeln Sie die Logdateien](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/). Der Download enthält einen Schnappschuss `diagnostics.txt` mit Ihren Einstellungen und Ihrer Hardware, damit der Support nicht extra danach fragen muss.
2. Schicken Sie sie an **[support@uavmatrix.com](mailto:support@uavmatrix.com)** mit Ihrer UAVcast-Pro-Version, der Hardware, die Sie nutzen, und dem, was Sie schon versucht haben. Sie können auch im [UAVmatrix-Discord](https://discord.gg/xwqMTXh) fragen.

Kurze Antworten auf häufige Fragen finden Sie im [FAQ](https://docs.uavmatrix.com/de/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/de/troubleshooting/

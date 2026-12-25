# UAV-Details

> Die Seite einer Drohne im Fleet Manager zeigt Live-Telemetrie und den Zustand des Begleitcomputers, ein SSH-Terminal und das MAVLink-Protokoll sowie Neustart und Entfernen.

Jede Drohne hat ihre eigene Seite. Öffnen Sie sie über **Details** auf der [Flotte](https://docs.uavmatrix.com/de/fleet-manager/fleet/)-Karte, vom Dashboard aus oder über **UAV ansehen** am Ende der Kopplung.

Der Kopfbereich zeigt den Namen, ein Live-Statusabzeichen, bei Bedarf **Erneut koppeln**, die Organisation, die Geräte-**ID** und **Zuletzt gesehen**. Eigentümer und Admins sehen außerdem **Umbenennen** und **Entfernen**.

Die Seite hat vier Reiter: **Übersicht**, **Terminal**, **Protokolle** und **Aktionen**.

## Übersicht

Live-Daten, die der Browser sofort anzeigt, sobald sie eintreffen.

![Reiter Übersicht der UAV-Details mit der Karte UAVcast-Anwendung und der Karte MAVLink / Flugcontroller](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Reiter Übersicht einer scharfen VTOL im Modus AUTO: Karte UAVcast-Anwendung mit CPU-Temp., CPU, Arbeitsspeicher und Speicher, dazu die Karte MAVLink / Flugcontroller mit Akku, GPS, Höhe und Kurs.*

Die **UAVcast-Anwendung** beschreibt den Begleitcomputer: den Verbindungszustand (**Verbunden**, **Warten auf Daten...** oder **Verbindung wird hergestellt...**), **Hostname**, **Laufzeit**, **CPU-Temp.**, **CPU**, die Auslastung von **Arbeitsspeicher** und **Speicher**, die UAVcast-Pro-Dienste und ihren Zustand sowie die Netzwerkadressen der Drohne (LAN und VPN). Außerdem hat die Karte die Schaltflächen, um [UAVcast-Pro aus der Ferne zu öffnen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-uavcast/): **Über Proxy öffnen** und, wenn die Drohne im VPN ist, **Über VPN öffnen**.

**MAVLink / Flugcontroller** zeigt, was der Flugcontroller meldet: **SCHARF** oder **ENTWAFFNET**, die Markierungen **FAILSAFE** und **GCS-Failsafe**, **Akku**, **GPS** (Satelliten und Fix), **Höhe** und **Kurs**.

> **Achten Sie an heißen Tagen auf die CPU-Temperatur**
>
> Ein Raspberry Pi, der heiß läuft, wird langsamer, und das Video leidet zuerst. Steigt **CPU-Temp.** während eines Flugs, lesen Sie [Unterspannung und Drosselung](https://docs.uavmatrix.com/de/troubleshooting/undervoltage-and-throttling/).

### Verbundene Bodenstationen

Unterhalb der Karten listet **Verbundene Bodenstationen** die Bodenstationen, die die Streams dieser Drohne empfangen, mit den Schaltern **Video** und **Telemetrie** sowie **Pause** / **Fortsetzen**. **GCS hinzufügen** (nur Eigentümer und Admins) bindet eine weitere Bodenstation an diese Drohne. Dabei wird dieselbe Stream-Bindung angelegt wie unter **Netzwerk → Stream-Bindungen**, mit den nächsten freien Ports auf dieser Bodenstation, und das neue Ziel wird an die Drohne gesendet. Siehe [Stream-Bindungen](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/).

## Terminal

Eine SSH-Sitzung im Browser zum Begleitcomputer, über die verschlüsselte Verbindung des Fleet Manager. Keine Portweiterleitung und kein VPN nötig. Nur Eigentümer und Admins. Die Drohne muss online sein.

Wählen Sie **Verbinden**, um eine Shell zu öffnen. Schnellbefehl-Schaltflächen führen für Sie gängige Prüfungen aus: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` und `ps aux`. **Trennen** beendet die Sitzung.

![Reiter Terminal mit einer SSH-Sitzung, die die Ausgabe von df -h zeigt, und Schnellbefehl-Schaltflächen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Reiter Terminal, verbunden mit einer Drohne im Feld, nach dem Schnellbefehl df -h.*

> **Das ist eine Live-Shell am Fluggerät**
>
> Das Terminal ist eine echte Shell auf dem Begleitcomputer. Wenn Sie während des Flugs Dienste oder das Netzwerk neu starten, können Telemetrie und Video abbrechen. Nutzen Sie es am Boden, außer Sie wissen genau, was ein Befehl tut.

## Protokolle

Eine Live-Ansicht der Telemetrie- und Heartbeat-Nachrichten, die die Drohne an den Fleet Manager sendet, mit den Filtern **Telemetrie** und **Heartbeat**, **Automatisch scrollen**, **Pause** und Leeren. **Protokolle herunterladen** speichert den sichtbaren Inhalt in eine Textdatei (`mavlink-log-<id>-<time>.txt`), die Sie zusammen mit Ihrer Ticketnummer per E-Mail an den Support schicken können (Tickets selbst nehmen nur ein Bild an).

Das ist ein Live-Protokoll, kein Archiv der Flugprotokolle. Der Fleet Manager speichert Telemetrie für den [Flugverlauf](https://docs.uavmatrix.com/de/fleet-manager/map/flight-history/), aber er speichert oder exportiert keine DataFlash- oder `.tlog`-Dateien. Die bleiben auf dem Flugcontroller und in Ihrer Bodenstationssoftware.

![Reiter Protokolle mit einer laufenden Liste aus Telemetrie- und Heartbeat-Einträgen und den Schaltern Telemetrie, Heartbeat und Automatisch scrollen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Reiter Protokolle mit laufenden TELEMETRY- und HEARTBEAT-Einträgen, bei eingeschalteten Schaltern Telemetrie, Heartbeat und Automatisch scrollen.*

## Aktionen

**Systemaktionen** hat **Neustart** (den Begleitcomputer neu starten) und **Herunterfahren** (den Begleitcomputer ausschalten). Beide setzen voraus, dass die Drohne online ist. Zur Bestätigung geben Sie den Namen der Aktion ein.

Diese Aktionen wirken nur auf den Begleitcomputer, nicht auf den Flugcontroller. Ein Herunterfahren lässt sich aus der Ferne nicht rückgängig machen: Jemand muss die Drohne vor Ort aus- und wieder einschalten.

![Reiter Aktionen mit der Karte Systemaktionen und den Schaltflächen Neustart und Herunterfahren](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Reiter Aktionen mit dem geöffneten Dialog Neustart bestätigen, der auffordert, „reboot“ zur Bestätigung einzugeben.*

## Umbenennen

Wählen Sie **Umbenennen**, geben Sie den neuen Namen unter **UAV bearbeiten** ein und speichern Sie. Der Name wird mit UAVcast-Pro synchronisiert, sobald die Drohne online ist.

## Entfernen

**Entfernen** löscht die Drohne aus der Organisation und hebt die Kopplung auf. Siehe [Drohne erneut koppeln, entfernen oder übertragen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/de/fleet-manager/fleet/uav-details/

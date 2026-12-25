# Häufig gestellte Fragen

> Kurze Antworten zu UAVcast-Pro-Hardware, LTE-Modems, Bodenstationen, Ports, Betrieb ohne Internet, Lizenz, Updates, Aufzeichnung und Kopplung mit Fleet Manager.

## Hardware und Einrichtung

### Brauche ich ein LTE-Modem?

Nein. UAVcast-Pro funktioniert über jede IP-Verbindung: 4G/LTE, WLAN oder Ethernet. Ein Modem brauchen Sie, um außerhalb der WLAN-Reichweite zu fliegen. Viele Betreiber testen im WLAN und schalten vor dem Flug auf das Modem um, unter **Netzwerke → Netzwerkpriorität → Modempriorität (Außenmodus)**.

### Welche Computer können UAVcast-Pro ausführen?

Jedes 64-Bit-Linux-Board oder jeder PC mit arm64 oder amd64 unter Raspberry Pi OS, Debian oder Ubuntu: Raspberry Pi Zero 2 W, 3, 4 und 5, NVIDIA Jetson, Orange Pi und x86-Mini-PCs. Ein Raspberry Pi 4 oder 5 ist für Video die bequeme Wahl. Siehe [Unterstützte Hardware](https://docs.uavmatrix.com/de/reference/supported-hardware/).

### Welche Flugcontroller werden unterstützt?

Jeder Flugcontroller, der MAVLink über USB oder einen TELEM-Port spricht: ArduPilot (Copter, Plane, Rover, VTOL und die anderen Fahrzeugtypen) und PX4, auf Boards der Pixhawk- und Cube-Familie, Matek und ähnlichen. Telemetrie, Video und die Weiterleitung an Bodenstationen funktionieren mit allen. Die Schaltflächen für den Flugmodus in der Flugkarte und in Fleet Manager nutzen die Modusnamen von ArduPilot. Bei PX4 wechseln Sie die Modi über Ihre Bodenstation.

### Kann ich über den USB-Port des Flugcontrollers verbinden?

Ja, und das ist die einfachste Möglichkeit: Stecken Sie ihn ein und lassen Sie **Port** auf **Automatisch**. Nutzen Sie ein kurzes Kabel, das Daten überträgt. Siehe [Kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/), wenn er nicht gefunden wird.

## Bodenstationen und Netzwerk

### Welche Bodenstationen funktionieren?

Jede Software, die MAVLink über UDP annimmt, einschließlich QGroundControl, Mission Planner und MAVProxy. Das Video ist H.264 über RTP/UDP, das QGroundControl und Mission Planner direkt abspielen. GStreamer und VLC funktionieren auch: Siehe [Bodenstationen und Video](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/).

### Können mehrere Bodenstationen gleichzeitig zuschauen?

Ja. Fügen Sie unter **Bodenstationen** pro Computer ein Ziel hinzu, jeweils mit eigenen Schaltern für Video und Telemetrie. Nutzen Sie **Nur Lesen** für Stationen, die nur zuschauen sollen. Siehe [Stream an mehrere Bodenstationen](https://docs.uavmatrix.com/de/guides/multiple-ground-stations/).

### Welche Ports nutzt UAVcast-Pro?

Standardmäßig geht die Telemetrie an UDP **14550** und das Video an UDP **5600** auf jeder Bodenstation. Eine zweite Kamera nutzt Videoport + 1, Audio Videoport + 2. Die Weboberfläche läuft auf Port **80**. Die vollständige Liste finden Sie unter [Ports und Protokolle](https://docs.uavmatrix.com/de/reference/ports-and-protocols/).

### Brauche ich eine Portweiterleitung am Router?

Nein. Über 4G legen Sie die Drohne und die Bodenstation in dasselbe VPN: das Fleet-Manager-VPN (im Lizenzumfang enthalten) oder Ihr eigenes Tailscale- oder ZeroTier-Netz. Die Drohne sendet Telemetrie und Video an die VPN-Adresse der Bodenstation. Siehe [Über die Sichtweite hinaus fliegen über 4G](https://docs.uavmatrix.com/de/guides/bvlos-4g/).

### Kann ich weiterhin über TCP 5760 verbinden?

Nein. Seit v6.5.0 ist TCP 5760 geschlossen, damit nur die Bodenstationen Daten erhalten, die Sie hinzufügen. Fügen Sie Ihren Computer als Ziel hinzu und nutzen Sie UDP.

### Funktioniert es ohne Internet?

Ja. Die Verbindung zum Flugcontroller, Telemetrie und Video starten beim Einschalten, ohne auf das Internet zu warten. Ein lokales WLAN oder eine Funkverbindung funktioniert also. Das Aktivieren der Lizenz braucht einmal Internet. Danach führt eine fehlgeschlagene Lizenzprüfung wegen einer verlorenen Verbindung nicht dazu, dass das Gerät deaktiviert wird.

## Lizenz und Konto

> Zum Aktivieren der Drohne brauchen Sie eine UAVcast-Pro-Lizenz. Kaufen Sie eine im UAVmatrix-Store.
>
> [UAVcast-Pro kaufen](https://uavmatrix.com/de/checkout) · [Tarife und Preise ansehen](https://uavmatrix.com/de/products)

### Meine Lizenz lässt sich nicht aktivieren. Was nun?

Siehe [Lizenz lässt sich nicht aktivieren](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/). Die häufigsten Ursachen sind ein falsch getippter Schlüssel, kein freier Geräteplatz oder kein Internet auf dem Gerät.

### Was passiert, wenn meine Lizenz abläuft?

UAVcast-Pro ist gesperrt: Die Weboberfläche öffnet nur **Anwendung**, und Telemetrie, Video und die anderen Dienste stoppen, bis Sie verlängern. Verlängern Sie im Shop vor dem Ablaufdatum und prüfen Sie dann den Schlüssel auf der Drohne. Siehe [Wenn eine Lizenz abläuft](https://docs.uavmatrix.com/de/get-started/license-activation/#when-a-license-expires).

### Ist Fleet Manager im Lizenzumfang enthalten?

Ja. Fleet Manager einschließlich seines VPN ist in Ihrer UAVcast-Pro-Lizenz ohne Aufpreis enthalten.

### Ich habe die SD-Karte ersetzt. Brauche ich eine neue Lizenz?

Nein, aber das Gerät gilt als neu und belegt einen Platz. Heben Sie die Registrierung des alten Eintrags unter **Anwendung → Lizenzverwaltung → Aktivierte Geräte** mit **Registrierung aufheben** auf.

### Ist Fleet Manager ein eigenes Produkt?

Fleet Manager ist das Web-Dashboard von UAVmatrix zur Verwaltung vieler Drohnen unter [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Es ist in Ihrer UAVcast-Pro-Lizenz enthalten. Sie melden sich mit Ihrem uavmatrix.com-Konto an. Jede Drohne, die Sie koppeln, braucht eine aktive UAVcast-Pro-Lizenz, die einem Mitglied Ihrer Organisation gehört. Siehe [Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/).

### Wie koppele ich eine Drohne mit Fleet Manager?

Öffnen Sie in UAVcast-Pro **Flottenverwaltung** und drücken Sie **Mit Fleet Manager verbinden**. Geben Sie den achtstelligen Code in Fleet Manager unter **Flotte → Gerät koppeln** innerhalb von 5 Minuten ein. Siehe [Erstes UAV koppeln](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/) und, wenn es fehlschlägt, [Kopplungscode ungültig oder abgelaufen](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/).

## Updates und Daten

### Wie aktualisiere ich UAVcast-Pro?

Gehen Sie zu **Anwendung → Anwendung aktualisieren**, wählen Sie unter **Version für das Update auswählen** eine Version und drücken Sie **Jetzt aktualisieren**. Zeigt die Karte **Neustart ausstehend**, drücken Sie **Jetzt neu starten**. Sie können auch den Installer erneut ausführen.

### Kann ich Einstellungen von v4 oder v5 importieren?

Nein. v6 nutzt eine neue Datenbank, richten Sie also nach einer Neuinstallation alles neu ein. Innerhalb von v6 nutzen Sie **Anwendung → Datenbank → Datenbank sichern** und **Datenbank wiederherstellen**, um Einstellungen zwischen Installationen zu übertragen.

### Kann UAVcast-Pro Video aufzeichnen?

Ja, seit v6.5.1. Es zeichnet Kamera 1 und 2 aus der Flugkarte auf oder automatisch, während die Drohne scharf ist, zusammen mit einem Telemetrieprotokoll. Siehe [Flüge aufzeichnen und auswerten](https://docs.uavmatrix.com/de/guides/recording-flight-review/).

### Wo speichert UAVcast-Pro seine Dateien?

Unter `/opt/uavcast-pro`: die Datenbank `uavcast.db`, `logs/`, `recordings/` und `missions/`. Siehe [Dienste und Dateien](https://docs.uavmatrix.com/de/reference/services-and-files/).

### Ich habe das Admin-Passwort vergessen

Die Weboberfläche bietet keine Möglichkeit, das Passwort zurückzusetzen. Ein anderer Admin kann Ihren Benutzer unter **Benutzer** löschen und neu anlegen. Waren Sie der einzige Admin, gibt es keine Selbsthilfe: Wenden Sie sich mit den Angaben aus [Admin-Passwort vergessen](https://docs.uavmatrix.com/de/uavcast-pro/users/#forgot-the-admin-password) an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

### Wo bekomme ich Hilfe?

Sammeln Sie die Logs wie unter [Logs für den Support sammeln](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) beschrieben und schreiben Sie an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, oder fragen Sie im [UAVmatrix-Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/de/troubleshooting/faq/

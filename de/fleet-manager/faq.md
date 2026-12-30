# Fleet-Manager-FAQ

> Antworten auf häufige Fragen zu Fleet Manager: Drohnenanzahl, Lizenzen, VPN, Bodenstationen, ArduPilot und PX4, Aufbewahrung der Daten und das Umziehen von Drohnen.

### Was brauche ich, um Fleet Manager zu nutzen?

Ein UAVmatrix-Konto und Drohnen mit UAVcast-Pro und aktivierter Lizenz. Die Lizenz jeder Drohne muss einem Mitglied Ihrer Organisation gehören. Siehe [Lizenzen und Plätze](https://docs.uavmatrix.com/de/fleet-manager/licenses/).

### Kostet Fleet Manager extra?

Nein. Fleet Manager ist in Ihrer UAVcast-Pro-Lizenz enthalten. Es gibt kein separates Abonnement, und Teammitglieder sind kostenlos.

### Wie viele Drohnen kann ich verwalten?

Fleet Manager selbst setzt keine Grenze. Jede Drohne braucht eine eigene Aktivierung der UAVcast-Pro-Lizenz. Die Anzahl richtet sich also nach den Lizenzen und Geräteplätzen, die Sie besitzen.

### Brauchen Teammitglieder eine Lizenz?

Nein. Laden Sie so viele Admins und Betrachter ein, wie Sie brauchen. Siehe [Team einladen](https://docs.uavmatrix.com/de/fleet-manager/team/).

### Welche Rollen gibt es?

**Eigentümer**, **Admin** und **Betrachter**. Eine Rolle „Mitglied“ gibt es nicht. Siehe [Rollen und Berechtigungen](https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/).

### Woher kommt der Kopplungscode?

Von der Drohne. Öffnen Sie in UAVcast-Pro **Flottenverwaltung → Mit Fleet Manager verbinden**. Es erscheint ein 8-stelliger Code, der 5 Minuten gültig ist. Geben Sie ihn in Fleet Manager unter **Flotte → Gerät koppeln** ein. Siehe [Erste Drohne hinzufügen](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/).

### Funktioniert Fleet Manager über 4G/LTE?

Ja. Die Drohne verbindet sich nach außen mit Fleet Manager auf TCP 8883. Dadurch funktioniert es auch hinter dem NAT des Mobilfunkanbieters, ganz ohne öffentliche IP. Der Anbieter darf Port 8883 nicht blockieren.

### Brauche ich ein VPN?

Nein. Fleet Manager betreibt kein eigenes VPN mehr. Die Drohne wird auf der Karte angezeigt, und Sie überwachen und steuern sie über ihre eigene verschlüsselte Verbindung, ganz ohne Einrichtung. Zum Fliegen aus MavCraft verbinden Sie sich über den direkten Link der Drohne, der kein VPN braucht. Nur QGroundControl und Mission Planner brauchen ein Netz zur Drohne; dafür nutzen Sie das eigene Tailscale- oder ZeroTier-VPN der Drohne. Siehe [Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).

### Kann eine Bodenstation mehrere Drohnen empfangen?

Ja. In MavCraft verbinden Sie jede Drohne über ihre Connect ID. Für QGroundControl oder Mission Planner über Ihr eigenes VPN fügen Sie in UAVcast-Pro für jede Drohne ein Ziel hinzu, jeweils mit eigenen Ports. Siehe [MAVLink und Video an mehrere Bodenstationen senden](https://docs.uavmatrix.com/de/guides/multiple-ground-stations/).

### Kann ich mein eigenes ZeroTier- oder Tailscale-Netzwerk nutzen?

Ja. Richten Sie Tailscale oder ZeroTier in UAVcast-Pro ein; Fleet Manager lässt Ihr Netz unangetastet. Beim Koppeln gibt es keinen VPN-Schritt mehr, und Fleet Manager betreibt kein eigenes VPN. Ihr eigenes Netz ist deshalb der Weg, über den QGroundControl oder Mission Planner die Drohne erreichen.

### Funktioniert es mit ArduPilot und PX4?

Fleet Manager arbeitet mit jedem MAVLink-Flugcontroller, den UAVcast-Pro anspricht, also mit ArduPilot oder PX4. Live-Karte, Telemetrie, Status und Terminal sind gleich. Die Steuerelemente für den Flugmodus nutzen die Modi von ArduPilot für Copter, Plane, Rover und Sub, und die Liste der Missionsbefehle folgt der Benennung von ArduPilot. Bei PX4 wechseln Sie die Modi und planen Missionen daher in Ihrer Bodenstation.

### Kann ich eine Drohne nur über Fleet Manager fliegen?

Fleet Manager kann Modi wechseln, scharf schalten sowie Missionen starten, pausieren und stoppen. Es ist nicht für die manuelle Steuerung mit dem Steuerknüppel gedacht. Behalten Sie immer einen Piloten mit Bodenstation oder Funkfernsteuerung, der die Drohne im Griff hat, und halten Sie die örtlichen Vorschriften ein.

### Wie lange bleibt der Flugverlauf erhalten?

Standardmäßig bis zu 1 Jahr. Eigentümer und Admins können das auf 7, 14, 30, 60 oder 90 Tage oder auf 6 Monate verkürzen. Siehe [Flugverlauf](https://docs.uavmatrix.com/de/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Kann ich Flugprotokolle exportieren?

Derzeit nicht. Fleet Manager spielt Flüge auf der Karte erneut ab, exportiert aber keine Dateien und speichert weder `.tlog`, DataFlash noch Video.

### Sendet Fleet Manager Warnungen per E-Mail?

Noch nicht. Der Status wird live auf der Karte, in der Flottenliste und auf den UAV-Seiten angezeigt. Siehe [Statusanzeigen und Benachrichtigungen](https://docs.uavmatrix.com/de/fleet-manager/alerts-and-status/).

### Was passiert, wenn eine Drohne die Verbindung verliert?

Nach 20 Sekunden ohne Daten wird sie als **OFFLINE** angezeigt. Sie verbindet sich von selbst wieder, sobald ihre Verbindung zurückkehrt. Die eigenen Failsafes des Flugcontrollers bestimmen, was das Fluggerät tut. Fleet Manager sendet bei einem Verbindungsverlust keine Befehle.

### Wie verschiebe ich eine Drohne in eine andere Organisation?

Entfernen Sie die Drohne aus der bisherigen Organisation. Dabei wird ihr Verlauf dort gelöscht. Koppeln Sie sie danach in die neue Organisation. Siehe [Drohne entfernen oder übertragen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/).

### Ich habe Lizenzen mit einer anderen E-Mail-Adresse gekauft. Was nun?

Laden Sie diese E-Mail-Adresse in die Organisation ein oder bitten Sie den Support, sie als zusätzliche Lizenz-E-Mail zu Ihrem Konto hinzuzufügen. Siehe [Lizenzen mit einer anderen E-Mail-Adresse gekauft](https://docs.uavmatrix.com/de/fleet-manager/licenses/#licenses-bought-with-another-email).

### Gibt es eine mobile App?

Es gibt eine für das Smartphone optimierte [Lite-Ansicht](https://docs.uavmatrix.com/de/fleet-manager/lite-view/) im Browser.

### Sind meine Daten sicher?

Jede Drohne hat ihr eigenes TLS-Client-Zertifikat, verbindet sich über ihre eigene verschlüsselte Verbindung mit Fleet Manager, und die Rollen werden auf dem Server durchgesetzt. Siehe [Sicherheit und Datenschutz](https://docs.uavmatrix.com/de/fleet-manager/security/).

Source: https://docs.uavmatrix.com/de/fleet-manager/faq/

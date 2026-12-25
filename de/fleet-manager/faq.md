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

### Brauche ich das VPN?

Nur, um Video und Telemetrie von Drohnen über Fleet Manager an Bodenstationen zu senden. Karte, Telemetrie, Befehle, Missionen, Terminal und der Fernzugriff auf UAVcast-Pro funktionieren auch ohne VPN. Siehe [Netzwerk und VPN](https://docs.uavmatrix.com/de/fleet-manager/network/).

### Kann eine Bodenstation mehrere Drohnen empfangen?

Ja. Jede [Stream-Bindung](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/) erhält auf dieser Bodenstation einen eigenen Portblock, mit Platz für eine zweite Kamera und Audio. Die erste Drohne nutzt 5600 / 14550.

### Kann ich mein eigenes ZeroTier- oder Tailscale-Netzwerk weiter nutzen?

Ja, wenn Sie die Stream-Bindungen von Fleet Manager nicht brauchen. Beim Koppeln können Sie das VPN ablehnen. Nehmen Sie es an, wird eine Drohne, die schon in einem Tailscale-Netzwerk ist, in das Netzwerk Ihrer Organisation verschoben. Eine Drohne in ZeroTier behält ihr ZeroTier-Netzwerk und tritt dem Netzwerk der Organisation zusätzlich bei. ZeroTier wird erst verlassen, wenn Sie die Drohne entkoppeln.

### Funktioniert es mit ArduPilot und PX4?

Fleet Manager arbeitet mit jedem MAVLink-Flugcontroller, den UAVcast-Pro anspricht, also mit ArduPilot oder PX4. Live-Karte, Telemetrie, Status, Terminal und Stream-Bindungen sind gleich. Die Steuerelemente für den Flugmodus nutzen die Modi von ArduPilot für Copter, Plane, Rover und Sub, und die Liste der Missionsbefehle folgt der Benennung von ArduPilot. Bei PX4 wechseln Sie die Modi und planen Missionen daher in Ihrer Bodenstation.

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

Jede Drohne hat ihr eigenes TLS-Client-Zertifikat, jede Organisation hat ein eigenes verschlüsseltes VPN, und die Rollen werden auf dem Server durchgesetzt. Siehe [Sicherheit und Datenschutz](https://docs.uavmatrix.com/de/fleet-manager/security/).

Source: https://docs.uavmatrix.com/de/fleet-manager/faq/

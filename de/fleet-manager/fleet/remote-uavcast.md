# UAVcast-Pro aus der Ferne öffnen

> Erreichen Sie die Einstellungen von UAVcast-Pro auf einer Drohne von überall über den Fleet Manager, entweder über den eingebauten Proxy ohne VPN oder direkt über das VPN Ihrer Organisation.

Sie können die UAVcast-Pro-Einstellungen einer Drohne (Kamera, Modem, Bodenstationen und so weiter) ändern, ohne im selben Netzwerk wie die Drohne zu sein. Auf der [UAV-Seite](https://docs.uavmatrix.com/de/fleet-manager/fleet/uav-details/) hat die Karte **UAVcast-Anwendung** zwei Schaltflächen:

| Schaltfläche | Verbindungsweg | Wofür |
| --- | --- | --- |
| **Über Proxy öffnen** | Über die verschlüsselte Verbindung des Fleet Manager zur Drohne. Funktioniert bei jeder Online-Drohne, ohne VPN. | Konfigurationsänderungen und einfache Verwaltung. |
| **Über VPN öffnen** | Öffnet `http://<drone VPN address>` direkt. Wird nur angezeigt, wenn die Drohne im VPN Ihrer Organisation ist, und Ihr Computer muss ebenfalls in diesem VPN sein. | Alles, einschließlich der Live-Flugkarte und der Telemetrie. |

Der Proxy ist für Eigentümer und Admins gedacht. Der Fleet Manager lehnt ihn für Betrachter ab, mit **Zugriff verweigert. Nur Administratoren können UAVcast aus der Ferne aufrufen.**

## Über Proxy öffnen

1. Wählen Sie auf der UAV-Seite **Über Proxy öffnen**.
2. Lesen Sie den Dialog **Fernzugriff auf UAVcast über Proxy** und wählen Sie **Weiter**.
3. UAVcast-Pro öffnet sich in einem neuen Tab auf seiner Seite **Anwendung**. Melden Sie sich mit dem UAVcast-Pro-Benutzer der Drohne an: Der Proxy gibt Ihren Fleet-Manager-Login nicht weiter. (Eine Drohne, die noch keine UAVcast-Pro-Benutzer hat, öffnet sich ohne Anmeldung.)

![Dialog Fernzugriff auf UAVcast über Proxy mit einer Liste nicht verfügbarer Funktionen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialog Fernzugriff auf UAVcast über Proxy mit der Anzeige WebSocket-Funktionen nicht verfügbar: Live-Telemetrie, MAVLink-Verbindungsstatus und die Flugkarte.*

Der Proxy transportiert gewöhnliche Seitenanfragen, keine dauerhaften Live-Verbindungen. **WebSocket-Funktionen nicht verfügbar** bedeutet, dass diese Funktionen über den Proxy nicht funktionieren:

- Live-Telemetrie und Echtzeit-Aktualisierungen
- MAVLink-Verbindungsstatus
- die Flugkarte

Jede Anfrage hat 30 Sekunden Zeit. Bei einer langsamen Verbindung können große Seiten mit **Zeitüberschreitung der Anfrage. UAVcast ist möglicherweise nicht erreichbar** abbrechen. Ist die Drohne offline, erhalten Sie **Drohne ist offline. Die UAVcast-Oberfläche ist nicht verfügbar.**

> **Vorsicht bei Netzwerkeinstellungen über den Proxy**
>
> Der Proxy läuft über die eigene Internetverbindung der Drohne. Wenn Sie Modem, Netzwerkpriorität oder VPN-Einstellungen ändern und die Drohne das Internet verliert, fällt der Proxy mit weg. Dann müssen Sie vor Ort eingreifen.

## Über VPN öffnen

Verbinden Sie Ihren Computer wie eine Bodenstation mit dem VPN der Organisation (siehe [Eine Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/)). Danach öffnet **Über VPN öffnen** die Oberfläche der Drohne direkt, mit allen Live-Funktionen. Für alles, was über das Ändern einer Einstellung hinausgeht, ist das die bessere Wahl.

Source: https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-uavcast/

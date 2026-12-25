# Fleet-Manager-Fehlerbehebung

> Häufige Probleme in Fleet Manager beheben: Kopplungsfehler, Drohnen, die bei KOPPLUNG hängen oder offline sind, erneutes Koppeln, fehlende Streams und fehlgeschlagene Befehle.

Gehen Sie von dem aus, was Sie sehen. Jede Zeile verlinkt zur Lösung, entweder weiter unten oder auf den gemeinsamen Seiten zur [Fehlerbehebung](https://docs.uavmatrix.com/de/troubleshooting/).

| Was Sie sehen | Wahrscheinliche Ursache | Weiter zu |
| --- | --- | --- |
| **Ungültiger Kopplungscode**, **Dieser Kopplungscode ist abgelaufen**, **Dieser Kopplungscode wurde bereits verwendet** | Tippfehler, Code älter als 5 Minuten oder bereits eingelöst | [Kopplungscode ungültig oder abgelaufen](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/) |
| **Die Lizenz gehört keinem Mitglied dieser Organisation** | Lizenz mit einer E-Mail-Adresse gekauft, die kein Mitglied ist | [Lizenzen mit einer anderen E-Mail-Adresse gekauft](https://docs.uavmatrix.com/de/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Dieses UAV ist bereits mit einer Organisation gekoppelt** | Die Drohne gehört noch einer anderen Organisation | [Drohne in eine andere Organisation verschieben](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro zeigt **Keine gültige Lizenz gefunden** oder **Ungültige oder inaktive Lizenz** | Lizenz auf der Drohne nicht aktiviert, abgelaufen oder erstattet | [Lizenz lässt sich nicht aktivieren](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/) |
| Keine Schaltfläche **Gerät koppeln** | Sie sind Betrachter | [Rollen und Berechtigungen](https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/) |
| Drohne hängt bei **KOPPLUNG** | Die Drohne hat sich noch nicht mit dem Broker verbunden | [Hängt bei KOPPLUNG](https://docs.uavmatrix.com/de/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drohne **OFFLINE** | Kein Internet, Port 8883 blockiert oder UAVcast-Pro läuft nicht | [Drohne offline in Fleet Manager](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/) |
| **Erneut koppeln** | Altes Verbindungszertifikat | [Drohne erneut koppeln](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **KEIN MAVLINK** auf der Karte | UAVcast-Pro hat keine Daten vom Flugcontroller | [Kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/) |
| Bindung schlägt fehl: **Konfiguration konnte nicht an die Drohne gesendet werden – sie ist möglicherweise offline** | Drohne offline oder hat nicht innerhalb von 15 s bestätigt | [Bindung lässt sich nicht speichern](https://docs.uavmatrix.com/de/fleet-manager/troubleshooting/#binding-wont-save) |
| Bindung existiert, aber keine Telemetrie oder kein Video in der Bodenstation | Firewall, falscher Port oder Stream ausgeschaltet | [Kein Stream an der Bodenstation](https://docs.uavmatrix.com/de/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Bodenstation ist dem VPN beigetreten, erreicht die Drohne aber nicht | Gerätetyp, Drohne nicht im VPN oder UDP blockiert | [VPN verbunden, aber Drohne nicht erreichbar](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/) |
| Befehle funktionieren nicht, **UAVcast-Upgrade erforderlich** | Drohne offline, Betrachterrolle oder veraltetes UAVcast-Pro | [Befehle schlagen fehl](https://docs.uavmatrix.com/de/fleet-manager/troubleshooting/#commands-fail) |
| **Zeitüberschreitung der Anfrage. UAVcast ist möglicherweise nicht erreichbar.** beim Öffnen von UAVcast-Pro aus der Ferne | Langsame Verbindung über den Proxy | [Proxy ist langsam oder unvollständig](https://docs.uavmatrix.com/de/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Die Einladungs-E-Mail kommt nie an | Spamfilter oder falsche Adresse | [Einladung nicht erhalten](https://docs.uavmatrix.com/de/fleet-manager/troubleshooting/#invitation-not-received) |

## Hängt bei KOPPLUNG

**KOPPLUNG** bedeutet, dass Fleet Manager den Code angenommen hat und auf den ersten Heartbeat der Drohne über MQTT wartet.

1. Sehen Sie auf die Seite **Flottenverwaltung** von UAVcast-Pro. Steht dort noch **Warten darauf, dass der Manager die Kopplung bestätigt ...**, hat die Drohne ihr Zertifikat nicht abgeholt. Prüfen Sie, ob sie Internet hat.

2. Prüfen Sie den ausgehenden TCP-Port 8883 von der Drohne aus:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Haben Sie einen **älteren** Code desselben Fluggeräts eingegeben (zum Beispiel nachdem Sie zweimal **Mit Fleet Manager verbinden** gewählt haben), wartet UAVcast-Pro nicht darauf. Wählen Sie **Von Fleet trennen**, falls angezeigt, holen Sie einen neuen Code und koppeln Sie erneut in dieselbe Organisation. Die Drohne behält ihren Datensatz.

Die Drohne hat 15 Minuten nach Ablauf des Codes Zeit, ihr Zertifikat abzuholen. Danach koppeln Sie erneut.

## Bindung lässt sich nicht speichern

Fleet Manager speichert eine Bindung erst, wenn die Drohne sie bestätigt hat. Prüfen Sie, ob die Drohne **ONLINE** anzeigt, und versuchen Sie es dann erneut. Ist die Drohne online, die Bindungen schlagen aber weiter fehl, ist die Drohne womöglich nicht im VPN. Prüfen Sie dann unter **Netzwerk → Verbundene Geräte**, ob sie mit dem Typ **UAV** erscheint, oder nutzen Sie **An Drohne senden**.

## Kein Stream an der Bodenstation

1. Prüfen Sie unter **Netzwerk → Stream-Bindungen**, ob **Video** und **Telemetrie** eingeschaltet sind, und notieren Sie die **Ports**.
2. Prüfen Sie, ob die Software der Bodenstation genau auf diesen Ports empfängt. Nur die erste Drohne auf einem Laptop nutzt 5600 / 14550. Jede weitere Drohne hat eigene Ports.
3. Erlauben Sie eingehendes UDP auf diesen Ports in der Firewall des Laptops. Unter Windows erlauben Sie QGroundControl oder Mission Planner in den Netzwerkprofilen **Privat** und **Öffentlich**.
4. Führen Sie `tailscale status` auf dem Laptop aus und prüfen Sie, ob die Drohne aufgelistet ist.

Mehr dazu: [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/) und [Kein Video in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/).

## Befehle schlagen fehl

- Die Drohne muss **ONLINE** sein.
- Nur Eigentümer und Admins können Befehle senden. Betrachter sehen die Befehlsschaltflächen nicht, und der Server lehnt ihre Befehle ab.
- Scharf- und Unscharfschalten sowie die Kalibrierung vor dem Flug brauchen UAVcast-Pro 6.3.0_rc13 oder neuer. [UAVcast-Pro aktualisieren](https://docs.uavmatrix.com/de/get-started/updating/).
- Der Flugcontroller kann einen Befehl ablehnen, etwa das Scharfschalten bei fehlgeschlagenen Pre-Arm-Checks. Lesen Sie seine Meldung im Kartenpopup oder auf dem Tab **Protokolle**.

## Proxy ist langsam oder unvollständig

**Über Proxy öffnen** leitet jede Seitenanfrage über die Verbindung der Drohne weiter, mit 30 Sekunden pro Anfrage. Live-Funktionen (WebSocket) laufen dabei nicht. Warten Sie bei einer schwachen Mobilfunkverbindung, bis die Seite fertig geladen ist, oder treten Sie dem VPN bei und nutzen Sie **Über VPN öffnen**. Siehe [UAVcast-Pro aus der Ferne öffnen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-uavcast/).

## Einladung nicht erhalten

Bitten Sie die Person, im Spam-Ordner nachzusehen. Prüfen Sie unter **Team** die E-Mail-Adresse unter **Ausstehende Einladungen**. Ist sie falsch, **widerrufen** Sie die Einladung und laden Sie erneut ein. Einladungen laufen nach 7 Tagen ab.

## Immer noch ein Problem

Öffnen Sie ein Ticket über den Support-Button mit einem Screenshot oder schreiben Sie an [support@uavmatrix.com](mailto:support@uavmatrix.com). Nennen Sie den Namen der Drohne und ihre Geräte-ID (auf ihrer UAV-Seite). Senden Sie das Protokollpaket von UAVcast-Pro (eine ZIP-Datei) mit Ihrer Ticketnummer an [support@uavmatrix.com](mailto:support@uavmatrix.com), denn Tickets nehmen nur Bilder an. Siehe [Support](https://docs.uavmatrix.com/de/fleet-manager/support/) und [Protokolle sammeln](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/de/fleet-manager/troubleshooting/

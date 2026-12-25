# Statusanzeigen und Benachrichtigungen

> Was die Anzeigen für Offline, kein MAVLink, GPS, Failsafe und Akku in Fleet Manager bedeuten, dazu Systemmeldungen, die Statusseite und Warnungen.

Fleet Manager zeigt Probleme dort, wo Sie ohnehin hinschauen: auf der Karte, in der Flottenliste und auf der Seite jeder Drohne. Diese Seite listet jede Anzeige auf und sagt, was Sie dagegen tun.

## Drohnenanzeigen

| Anzeige | Wo | Bedeutung | Als Erstes prüfen |
| --- | --- | --- | --- |
| **OFFLINE**, graue Markierung mit Uhr-Symbol | Flotte, Karte, UAV-Seite | Seit 20 Sekunden kommt nichts von UAVcast-Pro an | Die Internetverbindung der Drohne und Port 8883. Siehe [Drohne offline in Fleet Manager](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/). |
| **KEIN MAVLINK**, orangefarbener Ring mit **!** | Karte | UAVcast-Pro ist online, hat aber seit 10 Sekunden keine Daten vom Flugcontroller erhalten | Stromversorgung und Kabel des Flugcontrollers. Siehe [Kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/). |
| Roter gestrichelter Ring, **KEIN GPS** | Karte | Keine Satelliten oder kein Fix | Freie Sicht der Antenne auf den Himmel, GPS-Kabel prüfen. |
| Gelber gestrichelter Ring, **SCHWACHES GPS** | Karte | Weniger als 6 Satelliten oder nur ein 2D-Fix | Vor dem Flug warten, bis mehr Satelliten empfangen werden. |
| Akku in Gelb / Rot | Flottenkarten | Unter 50 % / unter 20 % | Die Landung planen. |
| **SCHARF** | UAV-Seite, Steuerungsfeld, Kartenpopup | Die Motoren sind scharf | Behandeln Sie das Fluggerät, als wäre es scharf. |
| **FAILSAFE** | UAV-Seite, Steuerungsfeld | Der Flugcontroller ist im Failsafe | Die Meldungen des Flugcontrollers im Kartenpopup und unter **Protokolle**. |
| **GCS-Failsafe** / **GCS-Failsafe nicht aktiviert** | UAV-Seite, Steuerungsfeld | Der Failsafe der Bodenstation wurde ausgelöst oder ist nicht eingerichtet | Setzen Sie `FS_GCS_ENABLE` vor BVLOS-Flügen. |
| **Erneut koppeln** | Flotte, UAV-Seite | Die Drohne nutzt ein altes Verbindungszertifikat | [Drohne erneut koppeln](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signal** schlecht | Kartenpopup | Hin- und Rückweg zur Drohne dauert über 600 ms, oder drei Pings bleiben aus | Mobilfunkabdeckung oder eine überlastete Verbindung. |

Die Anzeigen aktualisieren sich live, solange die Seite offen ist. Fleet Manager prüft alle 5 Sekunden, ob Drohnen offline sind.

![Nahaufnahme der Karte mit Markierungen für OFFLINE, KEIN MAVLINK und SCHWACHES GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Nahaufnahme von vier Markierungen: eine gesunde Drohne, eine OFFLINE-Drohne mit Uhr-Symbol, eine Drohne mit KEIN-MAVLINK-Ring in Orange und eine Drohne mit SCHWACHEM GPS und gelbem gestrichelten Ring.*

## Aktivitätsprotokoll

Änderungen Ihres Teams (Kopplung, Entfernen von Drohnen, Stream-Bindungen, Einladungen, Rollenänderungen, VPN) werden unter **Letzte Aktivitäten** auf dem [Dashboard](https://docs.uavmatrix.com/de/fleet-manager/dashboard/) protokolliert, mit Angabe, wer sie vorgenommen hat.

## Systemmeldungen

Wenn UAVmatrix eine geplante Wartung oder eine Störung hat, erscheint oben auf jeder Seite ein Banner: blau für Informationen, gelb für Warnungen, rot für kritische Meldungen. Wenn Sie es ausblenden, bleibt es verborgen, bis Sie Fleet Manager in einer neuen Browsersitzung öffnen.

## Statusseite

**System → Status** (Seite **Systemstatus**) zeigt, ob Fleet Manager normal arbeitet: **Alle Systeme in Betrieb**, oder **Derzeit gibt es Probleme** mit den **Aktiven Störungen**. **Frühere Störungen** listet die zuletzt behobenen Störungen mit ihrer **Auflösung** auf. Prüfen Sie das zuerst, wenn viele Drohnen gleichzeitig offline gehen.

![Seite Systemstatus mit Alle Systeme in Betrieb und einer Liste früherer Störungen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Systemstatus mit „Alle Systeme in Betrieb“ und zwei früheren Störungen, die als Behoben markiert sind.*

## E-Mail- und Webhook-Benachrichtigungen

Fleet Manager verschickt für Drohnenereignisse (zum Beispiel einen niedrigen Akkustand oder eine offline gegangene Drohne) noch keine E-Mail-, SMS- oder Webhook-Benachrichtigungen. Lassen Sie die Karte oder die Flottenliste in der Leitstelle offen und verlassen Sie sich bei Akku und Verbindungsverlust auf die eigenen Failsafe-Funktionen des Flugcontrollers.

Source: https://docs.uavmatrix.com/de/fleet-manager/alerts-and-status/

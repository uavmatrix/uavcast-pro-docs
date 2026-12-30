# Drohne ist in Fleet Manager offline

> Gekoppeltes UAV zeigt in Fleet Manager Offline oder Erneut koppeln? Prüfen Sie das Internet der Drohne, den ausgehenden Port 8883, die Flottenverwaltung in UAVcast-Pro und die Lizenz.

Das UAV ist gekoppelt, aber Fleet Manager zeigt es als **Offline** (grau auf der Flottenkarte), seine Telemetrie friert ein, oder es trägt das Abzeichen **Erneut koppeln**.

Fleet Manager markiert ein UAV als offline, wenn es 20 Sekunden lang nichts von ihm gehört hat. Die Drohne spricht über eine verschlüsselte MQTT-Verbindung mit Fleet Manager, über ihre eigene Internetverbindung.

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Offline, und Flottenverwaltung in UAVcast-Pro zeigt Getrennt | Die Drohne hat kein Internet, oder Port 8883 ist blockiert | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Abzeichen Erneut koppeln, oder „This UAV must be re-paired“ | Die Drohne hat ein altes Zertifikat | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline direkt nach einer Neuinstallation oder einem Zurücksetzen von UAVcast-Pro | Die Kopplung wurde auf der Drohne entfernt | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online, aber keine Position oder kein Akkustand | Flugcontroller nicht mit UAVcast-Pro verbunden | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Prüfung 1: Verbindung der Drohne zu Fleet Manager

1. Öffnen Sie UAVcast-Pro auf der Drohne und gehen Sie zu **Flottenverwaltung**. **Flottenverbindung** zeigt **Verbunden** oder **Getrennt** und **Zuletzt verbunden**.
2. Steht sie auf **Getrennt**, prüfen Sie, ob die Drohne Internet hat: die Zeile **Mobilfunk** im Dashboard oder `curl -I https://fleet-manager.uavmatrix.com` auf dem Gerät. Beheben Sie zuerst die Verbindung mit [Modem verbunden, aber kein Internet](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/).
3. Die Drohne muss eine **ausgehende TCP-Verbindung auf Port 8883** öffnen können (MQTT über TLS). Manche Firmennetze, öffentliches WLAN und einige IoT-SIM-Tarife lassen nur Web-Ports zu. Probieren Sie ein anderes Netz oder bitten Sie den Anbieter, Port 8883 zu öffnen.
4. Prüfen Sie Datum und Uhrzeit auf dem Gerät mit `date`. Die Verbindung nutzt Zertifikate, und die schlagen auf einem Gerät mit falscher Uhr fehl.
5. Stellen Sie sicher, dass die Lizenz auf der Drohne noch aktiv ist (**Anwendung → Lizenzverwaltung**).

## Prüfung 2: Erneut koppeln erforderlich

Fleet Manager hat geändert, wie sich Drohnen verbinden. UAVs, die vorher gekoppelt wurden, müssen daher einmal neu gekoppelt werden. Es geht nichts verloren: Das UAV behält seinen Namen und seine Historie, und Sie müssen es nicht in Fleet Manager entfernen.

1. Öffnen Sie in UAVcast-Pro auf der Drohne **Flottenverwaltung**, drücken Sie **Von Fleet trennen** und bestätigen Sie.
2. Drücken Sie **Mit Fleet Manager verbinden**. Ein achtstelliger **Kopplungscode** erscheint mit einem Countdown.
3. Gehen Sie in Fleet Manager zu **Flotte → Gerät koppeln**, wählen Sie die Organisation und geben Sie den Code ein.

## Prüfung 3: Die Drohne hat ihre Kopplung verloren

Eine Neuinstallation mit zurückgesetzter Datenbank, **Datenbank zurücksetzen** oder **Von Fleet trennen** entfernt die Kopplung auf der Drohne, sodass sie nichts mehr meldet. Koppeln Sie sie wie in Prüfung 2 erneut. Eine Kopplung in dieselbe Organisation nutzt den vorhandenen UAV-Eintrag wieder.

## Prüfung 4: Online, aber keine Telemetrie

Position, Akkustand und Flugmodus kommen vom Flugcontroller. Ist das UAV online, aber diese Felder sind leer, kann UAVcast-Pro den Flugcontroller nicht hören. Siehe [Kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/).

## Immer noch offline?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) von der Drohne mit ausgewähltem **Alle Logs** und an **[support@uavmatrix.com](mailto:support@uavmatrix.com)** schicken, zusammen mit dem UAV-Namen und der Organisation. Weitere Probleme mit Fleet Manager finden Sie unter [Fehlerbehebung in Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/troubleshooting/).

Siehe auch: [Fleet-Manager-Kopplung in UAVcast-Pro](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/

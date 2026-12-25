# Keine Telemetrie in QGroundControl oder Mission Planner

> Flugcontroller in UAVcast-Pro verbunden, aber QGroundControl oder Mission Planner wartet weiter? Prüfen Sie Telemetrie aktivieren, die IP, UDP 14550 und das VPN.

UAVcast-Pro zeigt den Flugcontroller als **Verbunden**, aber QGroundControl meldet *Waiting for vehicle connection*, oder Mission Planner bricht mit *No heartbeat packets received* ab. Die Drohne hört den Flugcontroller, nur die Telemetrie kommt bei Ihrer Bodenstation nicht an.

Zeigt UAVcast-Pro selbst **Kein Heartbeat**, beheben Sie das zuerst: [Kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/).

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Dashboard: Bodenstation Keine eingerichtet oder Sendet nicht | Kein Ziel, oder Telemetrie aktivieren ist aus | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Das Dashboard zeigt Sendet, die Bodenstation sieht nichts | Falsche IP, Firewall, oder die Bodenstation hört auf einem anderen Port | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Funktionierte im WLAN, über 4G nichts | Das Ziel ist eine lokale IP statt der VPN-IP | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Früher über TCP 5760 verbunden, nach einem Update nicht mehr | TCP 5760 wurde in v6.5.0 geschlossen | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetrie wird angezeigt, aber Befehle und Moduswechsel bewirken nichts | Nur Lesen ist für dieses Ziel aktiv | [Prüfung 5](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Prüfung 1: Wird Telemetrie gesendet?

1. Öffnen Sie das **Dashboard** und lesen Sie die Zeile **Bodenstation** in der Statuskarte.

   - **Keine eingerichtet**: Es gibt kein Ziel. Fügen Sie eines in Schritt 2 hinzu.
   - **Sendet nicht**: Ein Ziel existiert, aber es wird nichts gesendet.
   - **Sendet an … · n Pakete/s**: Telemetrie verlässt die Drohne. Weiter mit Prüfung 2.

2. Gehen Sie zu **Bodenstationen**. Drücken Sie **Ziel hinzufügen**, wenn die Liste leer ist.

3. Schalten Sie auf der Karte für Ihren Computer **Endpunkt aktivieren** und **Telemetrie aktivieren** ein. Beide Schalter für Video und Telemetrie sind bei einem neuen Ziel aus.

4. Tragen Sie die IPv4-Adresse des Computers unter **Ziel-IP oder Host** ein und lassen Sie **Telemetrie-Port** auf `14550`.

![Telemetrie-Bereich eines Ziels mit eingeschaltetem Telemetrie aktivieren und ausgeschaltetem Nur Lesen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Bodenstationen: ein Ziel mit eingeschalteter Telemetrie aktivieren.*

> **Ungültige Adressen werden übersprungen**
>
> UAVcast-Pro akzeptiert nur IPv4-Adressen wie `192.168.1.10`. Versuchen Sie, einen Hostnamen zu speichern, erscheint *Geben Sie eine gültige IPv4-Adresse ein, zum Beispiel 192.168.1.10.* Eine fehlende oder ungültige Adresse wird aus dem Telemetrie-Router ausgelassen, und die **Verbindungsprüfung** auf der Seite Flugcontroller listet sie auf.

## Prüfung 2: Die Bodenstation muss zuhören

UAVcast-Pro sendet MAVLink über UDP an die Adresse und den Port, die Sie eingestellt haben. Die Bodenstation muss auf diesem Port lauschen.

- **QGroundControl** lauscht standardmäßig auf UDP 14550. Haben Sie den **Telemetrie-Port** geändert, fügen Sie unter **Application Settings → Comm Links** einen UDP-Comm-Link mit demselben Port hinzu.
- **Mission Planner**: Wählen Sie im Auswahlmenü oben rechts **UDP**, klicken Sie auf **Connect** und übernehmen Sie den Port `14550`.
- Nur ein Programm kann einen Port abhören. Schließen Sie MAVProxy, eine zweite QGroundControl oder ein anderes Tool, das 14550 belegen könnte.
- Erlauben Sie eingehendes UDP 14550 in der Firewall. Die Befehle stehen unter [Kein Video, Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-3).

## Prüfung 3: Über 4G die VPN-Adresse verwenden

Über 4G kann die Drohne keine lokale Adresse wie `192.168.1.20` erreichen. Tragen Sie die VPN-Adresse Ihres Computers (Fleet-Manager-VPN, Tailscale oder ZeroTier) unter **Ziel-IP oder Host** ein.

Pingen Sie vom Computer aus die VPN-Adresse der Drohne an. Schlägt der Ping fehl, ist das VPN das Problem: Siehe [VPN verbunden, aber keine Verbindung zur Drohne](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/).

## Prüfung 4: TCP 5760 funktioniert nicht mehr

Seit v6.5.0 nimmt der Telemetrie-Router keine TCP-Verbindungen auf Port 5760 mehr an. Nur die Bodenstationen, die Sie hinzufügen und einschalten, erhalten Daten. Verbanden Sie Mission Planner früher über TCP 5760, fügen Sie Ihren Computer als Ziel hinzu und verbinden Sie sich stattdessen über UDP.

## Prüfung 5: Befehle werden ignoriert

Zeigt die Telemetrie, aber Scharfschalten, Moduswechsel oder Missionsuploads tun nichts, prüfen Sie **Nur Lesen** bei diesem Ziel. **Nur Lesen** blockiert alles, was das Fahrzeug verändern würde (Befehle, Moduswechsel sowie Schreibvorgänge für Parameter und Missionen), sodass die Bodenstation nur zuschauen kann. Das gilt ab UAVcast-Pro 6.5.3. Bei früheren Versionen blockiert Nur Lesen keine Parameterschreibvorgänge. Manche Bodenstationen zeigen in diesem Modus Warnungen, weil einige ihrer Anfragen unbeantwortet bleiben.

## Immer noch nichts?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewähltem **Mavlink-Manager** und an **[support@uavmatrix.com](mailto:support@uavmatrix.com)** schicken. Nennen Sie die Bodenstation, die Sie nutzen, und deren IP-Adresse.

Siehe auch: [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) · [Ports und Protokolle](https://docs.uavmatrix.com/de/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/

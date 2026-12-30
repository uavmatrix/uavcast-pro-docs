# Bodenstation verbinden

> Nach dem Koppeln zeigt Fleet Manager Ihre Drohne ohne VPN und ohne Einrichtung. Fliegen Sie sie mit MavCraft über den direkten Link der Drohne oder mit QGroundControl oder Mission Planner über das eigene VPN der Drohne.

Sobald eine Drohne [gekoppelt](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/) ist, zeigt Fleet Manager sie bereits auf der Live-Karte, überträgt ihre Telemetrie und lässt Sie sie steuern – ohne VPN und ohne Einrichtung. Diese Verbindung läuft über die eigene verschlüsselte Verbindung der Drohne. Für die meisten Teams **gibt es hier also nichts weiter zu tun**: Fleet Manager ist Ihre Bodenstation, im Browser.

Den Rest dieser Seite brauchen Sie nur, wenn Sie die Drohne zusätzlich aus einer separaten Bodenkontrollsoftware auf Ihrem eigenen Computer fliegen möchten.

> **Das VPN von Fleet Manager wurde eingestellt**
>
> Fleet Manager betreibt kein eigenes privates VPN mehr für Ihre Organisation. Drohnen erreichen Fleet Manager über ihre eigene verschlüsselte Verbindung, und eine Bodenstation verbindet sich entweder über den direkten Link der Drohne oder über das eigene VPN der Drohne, wie unten beschrieben. Das eigene Tailscale- oder ZeroTier-Netz einer Drohne, eingerichtet in UAVcast-Pro, funktioniert weiterhin.

## Mit MavCraft fliegen

[MavCraft](https://docs.uavmatrix.com/de/mavcraft/) ist die Bodenkontrollanwendung von UAVmatrix für Windows, macOS und Linux. Sie verbindet sich direkt mit einer Drohne über deren **direkten Link** – ohne VPN, ohne Portweiterleitung und ohne Änderungen an Ihrem Router.

1. **Kopieren Sie die Connect ID der Drohne.** Öffnen Sie in Fleet Manager in der Seitenleiste **Connect GCS**. Jede Ihrer Drohnen zeigt eine **Connect ID**, den Code, der ihren direkten Link identifiziert. Kopieren Sie die Connect ID der Drohne, die Sie fliegen möchten.
2. **Fügen Sie die Verbindung in MavCraft hinzu.** Fügen Sie in MavCraft eine Verbindung hinzu und fügen Sie die Connect ID ein. (Wenn Sie in Fleet Manager die Karte **Open in MavCraft** einer Drohne öffnen, wird die Connect ID automatisch eingetragen.)
3. **Genehmigen Sie die Bodenstation auf der Drohne.** Öffnen Sie UAVcast-Pro, gehen Sie zu **Ground Control Stations** und wählen Sie unter **Direct link** bei der wartenden Bodenstation **Allow**. Bestätigen Sie den 6-stelligen Code, den MavCraft anzeigt.

MavCraft empfängt jetzt Video und Telemetrie der Drohne über den direkten Link. Jede Bodenstation wird pro Drohne genehmigt, sodass niemand die Drohne eines anderen Bedieners erreicht.

## Mit QGroundControl oder Mission Planner fliegen

QGroundControl und Mission Planner erreichen eine Drohne über ein privates Netz und nicht über den direkten Link. Fleet Manager stellt dieses Netz nicht mehr bereit. Verwenden Sie daher das **eigene VPN** der Drohne:

1. **Aktivieren Sie ein VPN in UAVcast-Pro.** Öffnen Sie auf der Drohne UAVcast-Pro und aktivieren Sie unter den VPN-Einstellungen **Tailscale** oder **ZeroTier**. Siehe [Über 4G mit VPN auf Ihre Drohne zugreifen](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/).

2. **Bringen Sie die Bodenstation ins selbe Netz.** Verbinden Sie den Laptop mit QGroundControl oder Mission Planner mit demselben Tailscale-Tailnet oder ZeroTier-Netz, damit er eine private Adresse mit der Drohne teilt.

3. **Senden Sie die Streams dorthin.** Öffnen Sie in UAVcast-Pro **Ground Control Stations** und fügen Sie die VPN-Adresse des Laptops als Ziel hinzu, mit dessen Telemetrie- und Video-Port. Siehe [Telemetrie und Video an Ihre Bodenstation senden](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/).

4. **Verbinden Sie die Bodenkontrollsoftware.**

   - **QGroundControl:** Telemetrie auf UDP 14550 verbindet sich automatisch. Für Video öffnen Sie **Anwendungseinstellungen → Video**, stellen **Source** auf **UDP h.264 Video Stream** und den UDP-Port auf den in UAVcast-Pro eingestellten Port.
   - **Mission Planner:** Wählen Sie im Auswahlmenü der Verbindung **UDP**, klicken Sie auf **Connect** und geben Sie den Telemetrie-Port ein.

Für mehrere Drohnen auf einem Laptop und das Port-Layout siehe [MAVLink und Video an mehrere Bodenstationen senden](https://docs.uavmatrix.com/de/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/

# Android und Tablets

> Empfangen Sie UAVcast-Pro-Telemetrie und Live-Video auf einem Android-Handy oder -Tablet mit QGroundControl, über WLAN oder 4G durch ein VPN, dazu die Browser-Option für das iPad.

QGroundControl für Android empfängt die Telemetrie von UAVcast-Pro auf UDP 14550 und das Video auf UDP 5600, genau wie die Desktop-Version. Über 4G installieren Sie die App Tailscale oder ZeroTier auf dem Tablet, damit die Drohne es erreichen kann.

## QGroundControl auf Android einrichten

1. Installieren Sie **QGroundControl** aus dem [Google Play Store](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Verbinden Sie das Tablet mit dem Netz, an das die Drohne sendet:

   - **Gleiches WLAN**: Die IP des Tablets finden Sie unter **Einstellungen → WLAN → (Ihr Netz) → Erweitert** oder ähnlich.
   - **Über 4G**: Installieren Sie die App [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) oder [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), treten Sie demselben Netz wie die Drohne bei (siehe [VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/)) und notieren Sie die VPN-Adresse des Tablets.

3. Fügen Sie auf der Drohne unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) ein Ziel mit der IP des Tablets hinzu und schalten Sie **Telemetrie aktivieren** und **Video aktivieren** ein.

4. Öffnen Sie QGroundControl. Das Fahrzeug erscheint, sobald die Telemetrie eintrifft.

5. Für das Video: Öffnen Sie das **Q**-Symbol → **Application Settings** → **Video** (bei älteren Versionen den Bereich **Video** unter **General**). Stellen Sie **Source** auf **UDP h.264 Video Stream** und prüfen Sie, dass die UDP-Adresse Port `5600` nutzt.

Wenn alles funktioniert, zeigt die Ansicht **Fly** die Drohne auf der Karte mit Flugmodus und Akku in der Werkzeugleiste und das Kamerabild im kleinen Videofenster in der Ecke. Tippen Sie auf das Fenster, um Video und Karte zu tauschen.

> **VPN-App verbunden halten**
>
> Android kann VPN-Apps im Hintergrund beenden, um Akku zu sparen. Nehmen Sie ZeroTier oder Tailscale von der Akkuoptimierung aus und lassen Sie das VPN während des Flugs eingeschaltet.

Details zu den Videoeinstellungen, zum Modus für niedrige Latenz und zu häufigen Problemen finden Sie auf der [QGroundControl-Seite](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone und andere Geräte: Browser verwenden

Die Weboberfläche von UAVcast-Pro läuft in jedem modernen Browser. Auf einem iPad oder Handy öffnen Sie `http://<drone-ip>` (über 4G die VPN-Adresse) und nutzen die [Flugkarte](https://docs.uavmatrix.com/de/uavcast-pro/flight-map/): Live-Karte, Cockpit-HUD, Kamerabild, Scharf- und Unscharfschalten und RTL. Das Video dort ist die Live-Vorschau (WebRTC). Der Browser muss deshalb Port 8889 auf der Drohne erreichen.

## Häufige Probleme

| Symptom | Abhilfe |
| --- | --- |
| Fahrzeug erscheint nie über 4G | Die VPN-App auf dem Tablet ist aus oder das Ziel nutzt die WLAN-IP. Verwenden Sie die VPN-Adresse des Tablets. |
| Funktioniert, bis der Bildschirm ausgeht | Android hat die VPN-App pausiert. Schalten Sie die Akkuoptimierung für sie aus. |
| Telemetrie funktioniert, kein Video | Prüfen Sie **Video aktivieren**, die Kamera und die Videoquelle in QGroundControl. |

Source: https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/android/

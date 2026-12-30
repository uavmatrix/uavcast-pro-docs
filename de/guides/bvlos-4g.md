# Außerhalb der Sichtweite über 4G fliegen

> Fliegen Sie eine Drohne über 4G/LTE mit UAVcast-Pro, einem Mobilfunkmodem und Ihrem eigenen Tailscale- oder ZeroTier-VPN, mit Telemetrie und Live-Video in QGroundControl oder Mission Planner.

Diese Anleitung bringt eine Drohne von der Werkbank in einen Flug über das Mobilfunknetz: Telemetrie und Live-Video in QGroundControl oder Mission Planner, überall dort, wo beide Seiten Mobilfunkabdeckung haben. Über 4G hat die Drohne keine öffentliche Adresse, die Ihr Laptop erreichen kann. Deshalb treten Drohne und Laptop demselben VPN bei – Ihrem eigenen Tailscale-Tailnet oder ZeroTier-Netz. So braucht keine Seite eine öffentliche IP-Adresse oder Portweiterleitung.

[Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/) zeigt und steuert die Drohne ganz ohne VPN; diese Anleitung ist für den Fall gedacht, dass Sie zusätzlich eine eigene Bodenstation nutzen möchten.

**Dauer:** etwa eine Stunde. **Sie brauchen:**

- Einen Begleitcomputer (Raspberry Pi 4 oder 5 oder ein anderes [unterstütztes Board](https://docs.uavmatrix.com/de/reference/supported-hardware/)), auf dem UAVcast-Pro [installiert](https://docs.uavmatrix.com/de/get-started/installation/) und die [Lizenz aktiviert](https://docs.uavmatrix.com/de/get-started/license-activation/) ist.
- Einen MAVLink-Flugcontroller (ArduPilot oder PX4), ein USB-Datenkabel oder eine TELEM-Verkabelung.
- Ein USB-4G/LTE-Modem und eine Daten-SIM. Deaktivieren Sie vorher die SIM-PIN in einem Telefon, das erspart Ärger.
- Eine Kamera, wenn Sie Video möchten.
- Einen Laptop mit QGroundControl oder Mission Planner und den [Tailscale-Client](https://tailscale.com/download) oder ZeroTier.
- Ein eigenes Tailscale-Tailnet oder ZeroTier-Netz, mit einem Konto, mit dem Sie Geräte anmelden können.

> **Regeln für Flüge außerhalb der Sichtweite**
>
> Flüge außerhalb der Sichtweite (BVLOS) brauchen in den meisten Ländern eine Genehmigung. UAVcast-Pro stellt Ihnen die Datenverbindung bereit; die betriebliche Genehmigung, die Risikobewertung und die Failsafes liegen in Ihrer Verantwortung.

## So greift alles ineinander

```text
Flugcontroller ──USB/UART── UAVcast-Pro ──4G──► Internet ──► Laptop
                                    │                               │
                                    └──── Ihr VPN (Tailscale/ZeroTier) ────┘
                           Telemetrie und Video an die VPN-Adresse des Laptops
```

Die Drohne sendet MAVLink und H.264-Video an die VPN-Adresse Ihres Laptops. Das VPN macht den Laptop über 4G erreichbar, als wären beide im selben lokalen Netzwerk.

## 1. Den Flugcontroller anschließen

1. Stecken Sie den Flugcontroller per USB in den Begleitcomputer oder verkabeln Sie einen TELEM-Port (TX→RX, RX→TX, GND→GND) und aktivieren Sie MAVLink auf diesem Port (`SERIALx_PROTOCOL = 2` bei ArduPilot, `MAV_x_CONFIG` bei PX4).
2. Öffnen Sie in UAVcast-Pro **Flugcontroller → Verbindung**. Wählen Sie unter **Verbindungstyp** **USB** oder **UART / Seriell**, und lassen Sie **Port** und **Baudrate** auf **Automatisch**.
3. Warten Sie, bis der Status **Verbunden** erscheint und unter **Fahrzeug** ein Fahrzeug steht. Bleibt es bei **Kein Heartbeat**, lesen Sie [Kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/).

## 2. Das Modem einrichten

1. Stecken Sie das Modem ein und öffnen Sie **Modem**.
2. Stellen Sie **Mobilfunkmodem aktivieren?** auf **Ja** und wählen Sie den **Modemtyp**: **HiLink** für Modems, die als USB-Netzwerkadapter arbeiten (zum Beispiel Huawei E3372h), **Herkömmlich (PPP)** für alle übrigen.
3. Bei einem herkömmlichen Modem lassen Sie **Access Point Name (optional)** leer. UAVcast-Pro findet den APN für Ihre SIM und merkt ihn sich.
4. Warten Sie unter **Modeminformationen**, bis ein Netzbetreiber und eine IPv4-Adresse angezeigt werden.
5. Öffnen Sie **Netzwerke** und wählen Sie **Modempriorität (Außenmodus)**, damit der Datenverkehr über das Modem läuft, auch wenn WLAN in der Nähe ist.

Details: [Mobilfunkmodem](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/cellular-modem/). Verbindet sich das Modem, lädt aber nichts: [Modem verbindet sich, hat aber kein Internet](https://docs.uavmatrix.com/de/troubleshooting/modem-no-internet/).

## 3. Die Drohne in ein VPN bringen

1. Öffnen Sie in UAVcast-Pro die Einstellungen für das **VPN** und stellen Sie **VPN aktivieren** auf **Ja**.
2. Wählen Sie **Tailscale** oder **ZeroTier** und melden Sie die Drohne an: bei Tailscale **Web Login → Generate Login URL** oder einen **Auth Key**; bei ZeroTier geben Sie Ihre **Network ID** ein und autorisieren die Drohne in Ihrem ZeroTier-Controller.
3. Warten Sie, bis **VPN-Informationen** **Verbunden** mit einer Adresse `100.x.y.z` (Tailscale) oder `10.x` (ZeroTier) anzeigt.

Details: [Über 4G mit VPN auf Ihre Drohne zugreifen](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/) und [Fernzugriff mit Tailscale](https://docs.uavmatrix.com/de/guides/remote-access-tailscale/).

## 4. Den Laptop ins selbe VPN bringen

1. Installieren Sie den Tailscale- oder ZeroTier-Client auf dem Laptop und treten Sie demselben Tailnet oder Netz bei.
2. Notieren Sie die VPN-Adresse des Laptops: `tailscale ip` (oder die Tailscale-App) bzw. die Adresse des ZeroTier-Adapters.
3. Testen Sie vom Laptop aus mit `ping <drone VPN IP>`. Danach können Sie die Weboberfläche der Drohne unter `http://<drone VPN IP>/` öffnen.

## 5. Telemetrie und Video an den Laptop senden

1. Öffnen Sie in UAVcast-Pro **Ground Control Stations** und wählen Sie **Ziel hinzufügen**.
2. Geben Sie unter **Ziel-IP oder Host** die **VPN**-Adresse des Laptops ein, nicht seine WLAN-Adresse.
3. Stellen Sie die Telemetrie- und Video-Ports ein. Die Standardwerte sind `14550` und `5600`. Schalten Sie **Telemetrie** und **Video** ein.
4. Erlauben Sie auf dem Laptop eingehenden UDP-Verkehr auf diesen Ports in der Firewall (Befehle unter [Kein Video, Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Kamera starten

1. Öffnen Sie **Kamera → Kameraeinstellungen**, stellen Sie **Kamera aktivieren?** auf **Ja** und wählen Sie die Kamera unter **Kamera auswählen**.
2. Starten Sie bei LTE mit **Auflösung** 1280×720, **FPS auswählen** 15–20 und **Bitrate:** etwa 1000–1500 kbps.
3. Einstellungen werden sofort gespeichert, wenn Sie sie ändern. Drücken Sie **Starten**, wenn die Kamera noch nicht läuft.

## 7. Bodenstation öffnen

- **QGroundControl** verbindet sich selbstständig mit UDP 14550. Für das Video stellen Sie in den Videoeinstellungen unter **Source** den Eintrag **UDP h.264 Video Stream** ein und tragen den Videoport des Ziels ein.
- **Mission Planner**: Wählen Sie **UDP**, drücken Sie **Connect** und tragen Sie den Telemetrie-Port des Ziels ein. Für das Video stellen Sie die GStreamer-Quelle so ein, wie auf der Seite [Mission Planner](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/) beschrieben.

## 8. Vor dem Flug über 4G testen

1. Schalten Sie das WLAN des Begleitcomputers aus oder entfernen Sie die Drohne aus der WLAN-Reichweite, damit nur noch das Modem als Weg bleibt.
2. Prüfen Sie das Dashboard: **Mobilfunk** verbunden, **VPN** verbunden, **Bodenstation** *Sendet*, **Video** läuft.
3. Beobachten Sie die Verbindung 10 Minuten am Boden, am besten am Startplatz. Achten Sie auf Videoaussetzer und Lücken in der Telemetrie.
4. Prüfen Sie unter **Flugcontroller → Verbindung** die **GCS-Failsafe-Informationen**. Wenn dort **Warnung – Failsafe deaktiviert** steht, aktivieren Sie den GCS-Failsafe am Flugcontroller (ArduPilot: `FS_GCS_ENABL` bei Plane, `FS_GCS_ENABLE` bei Copter; PX4: `NAV_DLL_ACT`) und wählen Sie seine Aktion, damit die Drohne bei einem Verbindungsabbruch selbstständig reagiert.

> **Jeden Flug aufnehmen**
>
> Aktivieren Sie unter **Kamera → Aufnahmen → Einstellungen** die Option **Bei Scharfschaltung automatisch aufnehmen**. Sie erhalten das Video und ein Telemetrieprotokoll jedes Flugs zur späteren Auswertung: [Flüge aufnehmen und auswerten](https://docs.uavmatrix.com/de/guides/recording-flight-review/).

> **UAVnet wird eingestellt**
>
> UAVnet, der gehostete ZeroTier-Controller von UAVmatrix, wird eingestellt. Nutzen Ihre Drohnen heute ein UAVnet-Netzwerk, wechseln Sie sie wie oben beschrieben auf Ihr eigenes Tailscale- oder ZeroTier-Netz.

## Nächste Schritte

- [MAVLink und Video an mehrere Bodenstationen senden](https://docs.uavmatrix.com/de/guides/multiple-ground-stations/)
- [RTK-Korrekturen von einem NTRIP-Caster hinzufügen](https://docs.uavmatrix.com/de/guides/rtk-ntrip-caster/)
- Mehrere Drohnen verwalten? [Flotte mit Fleet Manager einrichten](https://docs.uavmatrix.com/de/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/de/guides/bvlos-4g/

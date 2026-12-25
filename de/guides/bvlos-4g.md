# Außerhalb der Sichtweite über 4G fliegen

> Fliegen Sie eine Drohne über 4G/LTE mit UAVcast-Pro, einem Mobilfunkmodem und dem Fleet-Manager-VPN, mit Telemetrie und Live-Video in QGroundControl oder Mission Planner.

Diese Anleitung bringt eine Drohne von der Werkbank in einen Flug über das Mobilfunknetz: Telemetrie und Live-Video in QGroundControl oder Mission Planner, überall dort, wo beide Seiten Mobilfunkabdeckung haben. Sie nutzt das VPN, das im [Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/) enthalten ist und zu Ihrer UAVcast-Pro-Lizenz gehört. So braucht keine Seite eine öffentliche IP-Adresse oder Portweiterleitung.

**Dauer:** etwa eine Stunde. **Sie brauchen:**

- Einen Begleitcomputer (Raspberry Pi 4 oder 5 oder ein anderes [unterstütztes Board](https://docs.uavmatrix.com/de/reference/supported-hardware/)), auf dem UAVcast-Pro [installiert](https://docs.uavmatrix.com/de/get-started/installation/) und die [Lizenz aktiviert](https://docs.uavmatrix.com/de/get-started/license-activation/) ist.
- Einen MAVLink-Flugcontroller (ArduPilot oder PX4), ein USB-Datenkabel oder eine TELEM-Verkabelung.
- Ein USB-4G/LTE-Modem und eine Daten-SIM. Deaktivieren Sie vorher die SIM-PIN in einem Telefon, das erspart Ärger.
- Eine Kamera, wenn Sie Video möchten.
- Einen Laptop mit QGroundControl oder Mission Planner und den [Tailscale-Client](https://tailscale.com/download).
- Eine [Organisation in Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/set-up-organization/), in der Sie Eigentümer oder Admin sind.

> **Regeln für Flüge außerhalb der Sichtweite**
>
> Flüge außerhalb der Sichtweite (BVLOS) brauchen in den meisten Ländern eine Genehmigung. UAVcast-Pro stellt Ihnen die Datenverbindung bereit; die betriebliche Genehmigung, die Risikobewertung und die Failsafes liegen in Ihrer Verantwortung.

## So greift alles ineinander

```text
Flugcontroller ──USB/UART── UAVcast-Pro ──4G──► Internet ──► Laptop
                                    │                               │
                                    └──── Fleet-Manager-VPN ────────┘
                  Telemetrie und Video auf den Ports der Stream-Bindung
```

Die Drohne sendet MAVLink und H.264-Video an die VPN-Adresse Ihres Laptops. Das VPN macht den Laptop über 4G erreichbar, als wären beide im selben lokalen Netzwerk.

> **Lieber ein eigenes VPN betreiben?**
>
> Statt Fleet Manager können Sie ein eigenes ZeroTier-Netzwerk oder Tailscale-Tailnet nutzen: siehe [VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/) und [Fernzugriff mit Tailscale](https://docs.uavmatrix.com/de/guides/remote-access-tailscale/). Die Schritte 1, 2 sowie 7 bis 9 unten bleiben gleich.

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

## 3. Das VPN in Fleet Manager einschalten

Öffnen Sie in Fleet Manager **Netzwerk**. Wird dort **VPN-Netzwerk aktivieren** angezeigt, wählen Sie es aus. So entsteht das private Netzwerk Ihrer Organisation. Siehe [Netzwerk und VPN](https://docs.uavmatrix.com/de/fleet-manager/network/).

## 4. Drohne koppeln und ins VPN bringen

1. Gehen Sie in UAVcast-Pro zu **Verwaltung → Flottenverwaltung** und wählen Sie **Mit Fleet Manager verbinden**. Notieren Sie den 8-stelligen Code.
2. Gehen Sie in Fleet Manager zu **Flotte → Gerät koppeln**, geben Sie den Code ein und bestätigen Sie das Gerät.
3. Lassen Sie im Schritt **VPN-Verbindung** die Option **VPN für dieses UAV aktivieren** angehakt und wählen Sie **Kopplung abschließen**.
4. Die Drohne erscheint unter **Netzwerk → Verbundene Geräte** mit dem Typ **UAV** und der Adresse `100.x.y.z`.

Die vollständige Anleitung finden Sie unter [Erste UAV koppeln](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/).

## 5. Den Laptop ins VPN bringen

1. Installieren Sie Tailscale auf dem Laptop. Sie brauchen kein Tailscale-Konto, denn Fleet Manager betreibt einen eigenen VPN-Server.
2. Kopieren Sie in Fleet Manager unter **Netzwerk → Geräte** im Bereich **Gerät verbinden** den **GCS-Verbindungsbefehl** und führen Sie ihn auf dem Laptop als Administrator aus (`sudo` unter macOS und Linux).
3. Der Laptop erscheint unter **Verbundene Geräte**. Wählen Sie in der Spalte **Typ** die Option **Konfigurieren**, wählen Sie **Bodenkontrollstation (GCS)** und dann **Einrichtung abschließen**.
4. Testen Sie vom Laptop aus mit `ping <drone VPN IP>`. Danach können Sie die Weboberfläche der Drohne unter `http://<drone VPN IP>/` öffnen.

Details und Screenshots: [Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).

## 6. Telemetrie und Video an den Laptop senden

1. Öffnen Sie in Fleet Manager **Netzwerk → Stream-Bindungen** und wählen Sie **Bindung hinzufügen**.
2. Wählen Sie die Drohne und den Laptop aus und wählen Sie dann **Bindung erstellen**. Fleet Manager sendet das Ziel an die Drohne; es erscheint dort auf der Seite **Bodenstationen** mit einem Wolkensymbol.
3. Lesen Sie die Video- und Telemetrie-Ports der Bindung in der Spalte **Ports** ab. Für die erste Drohne auf einem Laptop sind es die Standardwerte `5600` und `14550`.
4. Erlauben Sie auf dem Laptop eingehenden UDP-Verkehr auf diesen Ports in der Firewall (Befehle unter [Kein Video, Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Kamera starten

1. Öffnen Sie **Kamera → Kameraeinstellungen**, stellen Sie **Kamera aktivieren?** auf **Ja** und wählen Sie die Kamera unter **Kamera auswählen**.
2. Starten Sie bei LTE mit **Auflösung** 1280×720, **FPS auswählen** 15–20 und **Bitrate:** etwa 1000–1500 kbps.
3. Einstellungen werden sofort gespeichert, wenn Sie sie ändern. Drücken Sie **Starten**, wenn die Kamera noch nicht läuft.

## 8. Bodenstation öffnen

- **QGroundControl** verbindet sich selbstständig mit UDP 14550. Für das Video stellen Sie in den Videoeinstellungen unter **Source** den Eintrag **UDP h.264 Video Stream** ein und tragen den Videoport der Bindung ein.
- **Mission Planner**: Wählen Sie **UDP**, drücken Sie **Connect** und tragen Sie den Telemetrie-Port der Bindung ein. Für das Video stellen Sie die GStreamer-Quelle so ein, wie auf der Seite [Mission Planner](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/) beschrieben.

## 9. Vor dem Flug über 4G testen

1. Schalten Sie das WLAN des Begleitcomputers aus oder entfernen Sie die Drohne aus der WLAN-Reichweite, damit nur noch das Modem als Weg bleibt.
2. Prüfen Sie das Dashboard: **Mobilfunk** verbunden, **VPN** verbunden, **Bodenstation** *Sendet*, **Video** läuft.
3. Beobachten Sie die Verbindung 10 Minuten am Boden, am besten am Startplatz. Achten Sie auf Videoaussetzer und Lücken in der Telemetrie.
4. Prüfen Sie unter **Flugcontroller → Verbindung** die **GCS-Failsafe-Informationen**. Wenn dort **Warnung – Failsafe deaktiviert** steht, aktivieren Sie den GCS-Failsafe am Flugcontroller (ArduPilot: `FS_GCS_ENABL` bei Plane, `FS_GCS_ENABLE` bei Copter; PX4: `NAV_DLL_ACT`) und wählen Sie seine Aktion, damit die Drohne bei einem Verbindungsabbruch selbstständig reagiert.

> **Jeden Flug aufnehmen**
>
> Aktivieren Sie unter **Kamera → Aufnahmen → Einstellungen** die Option **Bei Scharfschaltung automatisch aufnehmen**. Sie erhalten das Video und ein Telemetrieprotokoll jedes Flugs zur späteren Auswertung: [Flüge aufnehmen und auswerten](https://docs.uavmatrix.com/de/guides/recording-flight-review/).

> **UAVnet wird eingestellt**
>
> UAVnet, der gehostete ZeroTier-Controller von UAVmatrix, wird zugunsten von Fleet Manager eingestellt. Nutzen Ihre Drohnen heute ein UAVnet-Netzwerk, wechseln Sie sie wie oben beschrieben auf das VPN von Fleet Manager.

## Nächste Schritte

- [Stream an mehrere Bodenstationen](https://docs.uavmatrix.com/de/guides/multiple-ground-stations/)
- [RTK-Korrekturen von einem NTRIP-Caster hinzufügen](https://docs.uavmatrix.com/de/guides/rtk-ntrip-caster/)
- Mehrere Drohnen verwalten? [Flotte mit Fleet Manager einrichten](https://docs.uavmatrix.com/de/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/de/guides/bvlos-4g/

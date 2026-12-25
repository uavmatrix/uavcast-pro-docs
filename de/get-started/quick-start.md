# Schnellstart

> Verbinden Sie einen MAVLink-Flugcontroller mit UAVcast-Pro und erhalten Sie Telemetrie und Live-Video in Mission Planner oder QGroundControl, zuerst im lokalen Netz, dann über 4G/LTE.

Diese Anleitung bringt eine Drohne mit installiertem UAVcast-Pro zu Live-Telemetrie und Video in Mission Planner oder QGroundControl. Sie beginnen im lokalen Netz, wo weniger schiefgehen kann, und wechseln danach zu 4G/LTE. Der lokale Teil dauert etwa 10 Minuten.

## Vor dem Start

- UAVcast-Pro ist installiert und das Gerät wurde neu gestartet. Siehe [Installation](https://docs.uavmatrix.com/de/get-started/installation/).
- Ihr Lizenzschlüssel. Siehe [Lizenz und Aktivierung](https://docs.uavmatrix.com/de/get-started/license-activation/).
- Der Flugcontroller ist über USB oder einen TELEM-Port mit dem Begleitcomputer verbunden und eingeschaltet.
- Eine Kamera ist angeschlossen (optional).
- Ein Laptop mit Mission Planner oder QGroundControl im **selben Netzwerk** wie die Drohne. Notieren Sie die IP-Adresse des Laptops (`ipconfig` unter Windows, `ip a` unter Linux, **Systemeinstellungen → Netzwerk** unter macOS).

## 1. Lizenz aktivieren

> Zum Aktivieren der Drohne brauchen Sie eine UAVcast-Pro-Lizenz. Kaufen Sie eine im UAVmatrix-Store.
>
> [UAVcast-Pro kaufen](https://uavmatrix.com/de/checkout) · [Tarife und Preise ansehen](https://uavmatrix.com/de/products)

1. Öffnen Sie `http://<drone-ip>` in einem Browser. Sie landen auf **Anwendung**.
2. Fügen Sie Ihren Schlüssel in **Lizenzschlüssel eingeben** ein und wählen Sie **Prüfen**.

Die Seitenleiste wird freigeschaltet. Gehen Sie jetzt zu **Benutzer**, wählen Sie **Benutzer hinzufügen** und legen Sie ein Administratorkonto an. So ist die Weboberfläche nicht für jeden im Netzwerk offen.

## 2. Flugcontroller anschließen

1. Gehen Sie zu **Flugcontroller → Verbindung**.
2. Wählen Sie unter **Verbindungstyp** **USB** oder **UART / Seriell**, je nach Verkabelung.
3. Lassen Sie **Port** und **Baudrate** auf **Automatisch**.
4. Zeigt das Statusfeld **Verbindung gestoppt**, wählen Sie **Verbinden**.
5. Warten Sie, bis der Status auf **Verbunden** wechselt. **MAVLink-Informationen** füllt sich mit Fahrzeugtyp, Flugmodus, GPS und Akku, und die obere Leiste zeigt **FC verbunden**.

![Verbindungsseite des Flugcontrollers mit Verbunden über USB, der Verbindungsprüfung mit vier bestandenen Schritten und dem MAVLink-Inspektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flugcontroller → Verbindung mit einer funktionierenden USB-Verbindung.*

Hängt es bei **Warten auf Gerät**, **Baudrate wird erkannt** oder **Kein Heartbeat**? Wählen Sie **Automatisch erkennen** und lesen Sie das Feld **Verbindungsprüfung**. Dort steht, was zuerst nicht stimmt. Mehr dazu unter [Flugcontroller](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/).

## 3. Telemetrie und Video an Ihren Laptop senden

1. Gehen Sie zu **Bodenstationen**. Dort ist bereits eine leere Karte für ein Ziel vorhanden.
2. Geben Sie unter **Name** einen Namen ein, zum Beispiel `Laptop`.
3. Geben Sie unter **Ziel-IP oder Host** die IPv4-Adresse Ihres Laptops ein, zum Beispiel `192.168.1.20`, und drücken Sie die Eingabetaste. Ein grüner Haken zeigt, dass sie gespeichert ist.
4. Lassen Sie **Telemetrie-Port** auf `14550` und **Videoport** auf `5600`.
5. Schalten Sie **Telemetrie aktivieren** ein.
6. Schalten Sie **Video aktivieren** ein, wenn Sie eine Kamera haben.

Felder werden gespeichert, sobald Sie das Feld verlassen. Es gibt keine Schaltfläche „Speichern“.

## 4. Kamera starten

Überspringen Sie diesen Schritt, wenn Sie keine Kamera haben.

1. Gehen Sie zu **Kamera → Kameraeinstellungen**.
2. Stellen Sie **Kamera aktivieren?** auf **Ja**.
3. Klicken Sie auf den Steckplatz **CAM 1** und wählen Sie Ihre Kamera, zum Beispiel *Raspberry Pi Camera - imx708 (CSI)* oder Ihre USB-Webcam.
4. Wählen Sie unter **Kameraeinstellungen** eine **Auflösung**. Beginnen Sie mit `1280x720` oder der nächsten Größe, die Ihre Kamera anbietet.
5. Lassen Sie **FPS auswählen** auf **Auto** und **Bitrate** auf `0` (auto).
6. Haken Sie unter **Stream-Einstellungen** **Live-Vorschau aktivieren?** an und wählen Sie **Starten**. Die **Live-Vorschau** zeigt das Bild.

## 5. Bodenstation öffnen

**QGroundControl**

QGroundControl lauscht standardmäßig auf UDP 14550. Deshalb erscheint die Drohne nach wenigen Sekunden von selbst.

Für Video: Klicken Sie auf das **Q**-Symbol → **Application Settings** → **Video** (in älteren Versionen der Bereich **Video** unter **General**). Stellen Sie **Source** auf **UDP h.264 Video Stream** und behalten Sie den Standard-UDP-Port `5600` bei. Das Video erscheint in der Fly-Ansicht.

**Mission Planner**

Wählen Sie oben rechts **UDP**, klicken Sie auf **Connect** und bestätigen Sie den Port `14550`.

![Mission-Planner-Ansicht „Flight Data“ über UDP verbunden: Die Verbindungsbox oben rechts zeigt UDP, die Verbindung UDP14550-1-QUADRO und die Schaltfläche DISCONNECT. Das HUD zeigt DISARMED, Unhealthy AHRS und GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner über UDP 14550 verbunden: Die Verbindungsbox oben rechts zeigt die Verbindung und DISCONNECT. Der Aufbau ohne GPS auf dem Prüfstand erklärt Unhealthy AHRS und GPS: No Fix im HUD.*

Für Video: Klicken Sie mit der rechten Maustaste auf das HUD → **Video** → **Set GStreamer Source** und fügen Sie ein:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Komplette Anleitungen mit Screenshots und Lösungen: [Mission Planner](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/android/). GStreamer finden Sie unter [Windows](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-linux/) oder [macOS](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/gstreamer-macos/).

> **Windows-Firewall**
>
> Windows blockiert eingehendes UDP, außer die App hat eine Ausnahme angefordert. Kommen Telemetrie oder Video nicht an, lassen Sie Mission Planner oder QGroundControl für **private und öffentliche** Netzwerke durch die Firewall oder öffnen Sie UDP 14550 und 5600.

Sie haben jetzt Telemetrie und Video im lokalen Netz. In der Zeile **Bodenstation** des Dashboards steht *Sendet · … Pakete/s*.

## 6. Über 4G/LTE fliegen

Über ein Mobilfunknetz hat die Drohne keine Adresse, die Ihr Laptop erreichen kann. Deshalb treten beide demselben VPN bei. Das Fleet-Manager-VPN ist in Ihrer Lizenz enthalten.

1. Schließen Sie das Modem an. Stellen Sie unter **Modem** den **Modemtyp** auf **HiLink** oder **Herkömmlich (PPP)**. Lassen Sie **Access Point Name** leer: UAVcast-Pro findet den APN. Siehe [Mobilfunkmodem](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/cellular-modem/).
2. Melden Sie sich bei [Fleet Manager](https://fleet-manager.uavmatrix.com/) an, öffnen Sie **Netzwerk** und wählen Sie **VPN-Netzwerk aktivieren**, falls es noch nicht aktiv ist.
3. Koppeln Sie die Drohne: Gehen Sie in UAVcast-Pro zu **Verwaltung → Flottenverwaltung → Mit Fleet Manager verbinden** und geben Sie dann in Fleet Manager unter **Flotte → Gerät koppeln** den Kopplungscode ein. Lassen Sie **VPN für dieses UAV aktivieren** angehakt.
4. Verbinden Sie den Laptop mit dem VPN: Installieren Sie Tailscale und führen Sie den **GCS-Verbindungsbefehl** von der Seite **Netzwerk** in Fleet Manager aus. Markieren Sie danach den Laptop als **Bodenkontrollstation (GCS)**.
5. Fügen Sie unter **Netzwerk → Stream-Bindungen** eine Bindung von der Drohne zum Laptop hinzu. Fleet Manager schickt das Ziel an die Drohne. In der Spalte **Ports** steht, auf welchen Ports der Laptop empfangen soll.
6. Wählen Sie unter **Netzwerke** **Modempriorität (Außenmodus)**, damit der Datenverkehr über das Modem läuft, wenn das WLAN ausfällt.

Komplette Anleitung: [Über 4G außerhalb der Sichtweite fliegen](https://docs.uavmatrix.com/de/guides/bvlos-4g/). Betreiben Sie bereits ein eigenes Tailscale- oder ZeroTier-Netz? Dann nehmen Sie stattdessen die Drohne und den Laptop darin auf und verwenden Sie die VPN-IP des Laptops als Ziel. Siehe [VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/).

> **GCS-Failsafe vor einem Flug über LTE einrichten**
>
> Mobilfunkverbindungen brechen ab. Stellen Sie sicher, dass am Flugcontroller ein GCS-Failsafe eingerichtet ist (`FS_GCS_ENABLE` bei ArduPilot, `NAV_DLL_ACT` bei PX4). Die obere Leiste zeigt **GCS-Failsafe aktiviert** oder **GCS-Failsafe deaktiviert**.

## Nächste Schritte

- [Zwei Kameras, RC-Umschaltung und Doppelstream](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/)
- [Jeden Flug auf der Drohne aufnehmen](https://docs.uavmatrix.com/de/uavcast-pro/camera/recordings/)
- [RTK-Korrekturen über 4G mit NTRIP](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/ntrip-rtk/)
- [Drohne mit Fleet Manager koppeln](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/de/get-started/quick-start/

# Flugcontroller anschließen

> Einen Pixhawk oder anderen ArduPilot- oder PX4-Flugcontroller über USB oder UART an UAVcast-Pro anschließen, mit automatischer Erkennung von Port und Baudrate und Live-Verbindungsprüfung.

UAVcast-Pro liest MAVLink von Ihrem Flugcontroller (ArduPilot, PX4 oder einem anderen MAVLink-Autopiloten) über USB oder eine UART-Schnittstelle (TELEM-Port). Es leitet das Signal an jede Bodenstation weiter, die Sie hinzufügen. Stehen **Port** und **Baudrate** auf **Automatisch**, dem Standard, findet das System den Flugcontroller selbst. Es merkt sich, was funktioniert hat, und verbindet sich nach einem Neustart, einem USB-Aussetzer oder einem späten Einschalten neu. Sie finden das unter **Flugcontroller → Verbindung**.

![Verbindungsseite des Flugcontrollers mit Verbunden, der Verbindungsprüfung mit vier bestandenen Schritten und dem MAVLink-Inspektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flugcontroller → Verbindung mit USB-Verbindung zu einem Pixhawk.*

## Über USB verbinden

1. Stecken Sie den USB-Anschluss des Flugcontrollers mit einem datenfähigen Kabel in den Begleitcomputer.
2. Gehen Sie zu **Flugcontroller → Verbindung** und wählen Sie unter **Verbindungstyp** **USB**.
3. Lassen Sie **Port** auf **Automatisch**. USB-Verbindungen nutzen keine Baudrate.
4. Zeigt die Statusanzeige **Verbindung gestoppt**, wählen Sie **Verbinden**.

Innerhalb weniger Sekunden zeigt der Status **VERBUNDEN** mit dem Fahrzeugtyp und der System-ID, zum Beispiel *Verbunden mit Quadrotor (System 1) auf ArduPilot fmuv2 (ttyACM0)*.

## Über einen TELEM-Port (UART) verbinden

1. Verkabeln Sie den TELEM-Port: **TX → RX** vom Flugcontroller zum Begleitcomputer, **RX → TX** und **GND → GND**. Verbinden Sie 5 V nicht, wenn beide Platinen eine eigene Stromversorgung haben.
2. Stellen Sie am Flugcontroller den Port auf MAVLink 2 ein. Für TELEM2 ist das `SERIAL2_PROTOCOL = 2`. Notieren Sie `SERIAL2_BAUD`.
3. Wählen Sie in UAVcast-Pro unter **Verbindungstyp** **UART / Seriell**.
4. Lassen Sie **Port** und **Baudrate** auf **Automatisch** oder wählen Sie den Port (auf einem Raspberry Pi ist die GPIO-UART als **empfohlen** markiert) und die Baudrate, die zu `SERIALx_BAUD` passt.
5. Wählen Sie **Verbinden**, wenn die Verbindung gestoppt ist.

Änderungen wirken sofort. Sie müssen nichts neu starten.

> **Automatische Baudrate**
>
> Im Automatikmodus probiert UAVcast-Pro 57600, 115200, 921600, 1500000, 460800, 230400 und 500000 Baud, beginnend mit der zuletzt funktionierenden Rate. Bleiben die Heartbeats 20 Sekunden lang aus, während noch Daten ankommen (zum Beispiel nachdem Sie `SERIALx_BAUD` geändert haben), sucht es erneut.

## Einstellungen im Überblick

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **Verbindung aktiv** | Ein | Ein, Aus | Aus gibt den seriellen Port frei und stoppt die Telemetrie an alle Bodenstationen. |
| **Verbindungstyp** | **USB** | **USB**, **UART / Seriell** | Legt fest, welche Ports **Automatisch** durchsucht. |
| **Port** | **Automatisch** | **Automatisch**, ein erkannter Port, **Eigener Pfad…** | Automatisch bevorzugt den stabilen Pfad `/dev/serial/by-id/…` und folgt dem Gerät, wenn sich seine Nummer ändert. Eigener Pfad nimmt jedes Gerät, zum Beispiel `/dev/ttyAMA0`. Ports, die ein anderes Programm nutzt, zeigen *in Benutzung durch …*. |
| **Baudrate** | **Automatisch** | **Automatisch** oder eine feste Rate | Bei USB ohne Bedeutung. Muss bei einer festen Rate zu `SERIALx_BAUD` passen. |

## Statusanzeige lesen

| Zustand | Bedeutung |
| --- | --- |
| **Verbunden** | Heartbeats kommen an. **Verbunden seit**, **Letzter Heartbeat** und **Automatische Neuverbindungen** zeigen den Zustand der Verbindung. |
| **Warten auf Gerät** | Der Port existiert nicht. Der Flugcontroller ist ausgesteckt, ohne Strom oder startet noch. |
| **Baudrate wird erkannt** | Testet Baudraten (*Versuche 115200 Baud (2 von 7)*). |
| **Kein Heartbeat** | Der Port ist geöffnet, aber es kommt kein gültiges MAVLink an. Ursachen: falsche Baudrate, TX und RX vertauscht oder der Port ist nicht auf MAVLink eingestellt. |
| **Verbindet neu** | Die Verbindung ist abgebrochen und kommt von selbst zurück. |
| **Suche läuft** | **Automatisch erkennen** durchsucht jeden Port mit jeder Geschwindigkeit. Das kann bis zu eine Minute dauern. |
| **Aus** / **Gestoppt** | Die Verbindung ist ausgeschaltet oder gestoppt. Wählen Sie **Verbinden**. |

### Verbindungsprüfung

Die Karte **Verbindungsprüfung** aktualisiert sich jede Sekunde. Sie verfolgt die Daten vom Kabel bis zur Bodenstation. Die erste Zeile, die nicht grün ist, zeigt das Problem:

1. **Flugcontroller angeschlossen** (USB) oder **Serieller Port verfügbar** (UART). *Nicht erkannt* bedeutet meist ein reines Ladekabel oder fehlende Stromversorgung.
2. **Signal auf der Leitung**: Bytes kommen am Port an.
3. **Lesbare Flugcontroller-Daten**: Die Bytes lassen sich als MAVLink dekodieren. *% beschädigt* weist auf eine lose oder zu lange Leitung, eine fehlende Masse oder Störungen durch Stromkabel hin.
4. **Flugcontroller antwortet**: Heartbeats vom Fahrzeug.
5. **Sendet an Bodenstation**: Pakete pro Sekunde an jedes aktivierte Ziel oder *Keine Bodenstation eingerichtet*.

### Automatisch erkennen

**Automatisch erkennen** hält die Verbindung an. Es hört auf jedem seriellen Port bei jeder Baudrate, speichert Port und Geschwindigkeit, die es findet, und startet die Verbindung damit. Nutzen Sie es, wenn Sie nicht wissen, welchen Port oder welche Baudrate der Flugcontroller verwendet. **Zeigen, was versucht wurde** listet jeden Versuch auf.

## Bereich MAVLink-Inspektor

Die rechte Spalte zeigt den Live-Zustand des Fahrzeugs: Verbindung, **GCS-Failsafe-Informationen**, **Fahrzeuginformationen** (Typ, Controller, Flugmodus, scharf), **Akkustatus**, **GPS-Informationen** und Flugdaten. Zeigt das Feld **Warnung – Failsafe deaktiviert**, hat der Flugcontroller keinen GCS-Failsafe. Aktivieren Sie ihn (`FS_GCS_ENABLE` bei ArduPilot), bevor Sie über eine Mobilfunkverbindung fliegen.

## Sicherheit: kein offener Telemetrie-Port

UAVcast-Pro nimmt keine eingehenden Telemetrieverbindungen an. Der TCP-Server auf Port 5760, den mavlink-router normalerweise öffnet, ist abgeschaltet. Nur Bodenstationen, die Sie unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) hinzufügen, erhalten Telemetrie, und nur solange **Telemetrie aktivieren** eingeschaltet ist.

> **Von einer älteren Version kommend**
>
> Frühere Versionen nutzten standardmäßig `/dev/ttyACM0` mit 57600 Baud und nahmen TCP-Verbindungen auf Port 5760 an. Seit v6.4.3 wechselt jedes Gerät einmalig auf **Automatisch**, wobei zuerst der alte Port und die alte Baudrate probiert werden. Seit v6.5.0 ist TCP 5760 geschlossen. Fügen Sie stattdessen Ihren PC als Bodenstation hinzu und verbinden Sie sich über UDP.

## Verwandt

- [NTRIP / RTK-Korrekturen](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektoren: eigene Sensordaten in MAVLink einspeisen](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/injectors/)
- [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/)
- [Fehlerbehebung: kein MAVLink-Heartbeat](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/

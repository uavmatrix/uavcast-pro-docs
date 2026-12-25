# Kein MAVLink-Heartbeat vom Flugcontroller

> UAVcast-Pro zeigt Kein Heartbeat oder Warten auf Gerät? Prüfen Sie das USB-Kabel, die TELEM-Verkabelung, das SERIAL-Protokoll und die Baudrate und nutzen Sie dann Automatisch erkennen.

Die Seite **Flugcontroller → Verbindung** zeigt **Kein Heartbeat**, **Warten auf Gerät**, **Baudrate wird erkannt** oder **Suche läuft**, und die Zeile **Flugcontroller** im Dashboard wird nie grün. UAVcast-Pro kann den Flugcontroller noch nicht hören.

Die Seite zeigt eine live laufende **Verbindungsprüfung**, die jeden Schritt einmal pro Sekunde testet und das erste Problem erklärt, das sie findet. Lesen Sie sie zuerst: Das ist meist schneller als diese Seite.

![Karte Verbindungsprüfung mit vier Zeilen: Flugcontroller angeschlossen, Lesbare Flugcontroller-Daten, Flugcontroller antwortet und sendet an die Bodenstation](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Die Verbindungsprüfung bei einer funktionierenden Verbindung: alle vier Schritte bestehen. Schlägt die Verbindung fehl, wird der erste fehlgeschlagene Schritt markiert und erklärt.*

| Was Sie sehen | Wahrscheinliche Ursache | Beginnen bei |
| --- | --- | --- |
| Warten auf Gerät, oder Flugcontroller angeschlossen: Nicht erkannt | Kein Datenkabel, oder das Board hat keinen Strom | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signal auf der Leitung, aber keine lesbaren Daten | Falsche Baudrate, TX und RX vertauscht, oder der Port ist nicht auf MAVLink eingestellt | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Lesbare Daten zeigen einen hohen Prozentwert „beschädigt“ | Lose oder lange Leitung, fehlende Masse oder elektrische Störungen | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Port wird von einem anderen Programm belegt | Ein anderes Programm hält den seriellen Port | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Status „Aus“ oder „Verbindung gestoppt“ | Die Verbindung ist ausgeschaltet | [Prüfung 5](https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Prüfung 1: Wird der Flugcontroller überhaupt gesehen?

**Über USB:**

1. Stellen Sie sicher, dass der Flugcontroller Strom hat und sein USB-Kabel zum Begleitcomputer führt.
2. Probieren Sie ein anderes Kabel. Viele USB-Kabel laden nur und übertragen keine Daten. Leuchtet das Board, aber **Flugcontroller angeschlossen** zeigt **Nicht erkannt**, ist das Kabel meist die Ursache.
3. Wählen Sie unter **Verbindungstyp** **USB** und lassen Sie **Port** auf **Automatisch**. Die Automatik findet den Flugcontroller und folgt ihm, wenn sich die Gerätenummer ändert.

**Über einen TELEM-Port (UART / Seriell):**

1. Wählen Sie unter **Verbindungstyp** **UART / Seriell**.
2. Prüfen Sie die Verkabelung: Flugcontroller **TX → RX** am Begleitcomputer, **RX → TX** und **GND → GND**. Ein fehlendes Massekabel ist eine häufige Ursache.
3. Versorgen Sie den Raspberry Pi niemals über den TELEM-Port. Geben Sie ihm eine eigene Stromversorgung.

> **Serieller Port des Raspberry Pi**
>
> Der Installer aktiviert die UART des Pi und entfernt die serielle Konsole aus `cmdline.txt`. Auf einem Pi 3, 4 oder Zero 2 W deaktiviert er außerdem Bluetooth, damit die volle UART frei ist. Haben Sie das Betriebssystem nach UAVcast-Pro neu installiert, führen Sie den Installer erneut aus.

## Prüfung 2: Die Porteinstellungen am Flugcontroller angleichen

Bei einem TELEM-Port muss der Flugcontroller MAVLink mit der Geschwindigkeit sprechen, auf die UAVcast-Pro hört. Bei USB-Verbindungen wird keine Baudrate verwendet.

1. Verbinden Sie den Flugcontroller per USB mit Mission Planner oder QGroundControl.
2. Öffnen Sie die vollständige Parameterliste und suchen Sie den seriellen Port, den Sie verkabelt haben: `SERIAL1` für TELEM1, `SERIAL2` für TELEM2.
3. Setzen Sie `SERIALx_PROTOCOL` auf `2` (MAVLink2). Schreiben Sie die Parameter und starten Sie den Flugcontroller neu.
4. Notieren Sie `SERIALx_BAUD`. Lassen Sie in UAVcast-Pro die **Baudrate** auf **Automatisch**, oder wählen Sie denselben Wert.

Mit **Automatisch** probiert UAVcast-Pro 57600, 115200, 921600, 1500000, 460800, 230400 und 500000 Baud und merkt sich die Rate, die funktioniert hat. Der Status zeigt *Teste … Baud (n von 7)*, während es sucht.

> **Lassen Sie UAVcast-Pro für Sie suchen**
>
> Drücken Sie **Automatisch erkennen**. Es pausiert die Verbindung, horcht auf jedem Port und mit jeder Baudrate und speichert, was es findet. Das kann bis zu eine Minute dauern. Meldet es **Kein Flugcontroller gefunden**, öffnen Sie **Zeigen, was versucht wurde**, um jeden Port und jede Geschwindigkeit zu sehen, die getestet wurde.

## Prüfung 3: Beschädigte Daten

Zeigt **Lesbare Flugcontroller-Daten** einen Prozentwert *beschädigt*, kommen Bytes an, aber verfälscht. Meist liegt das an einem losen oder langen Kabel, einem fehlenden Massekabel oder Störungen von Motoren und Stromkabeln.

- Stecken Sie die Verbindungen neu und kürzen Sie das Kabel.
- Verlegen Sie die Signalkabel weg von Motorreglern und Akkuleitungen.
- Probieren Sie einen niedrigeren Wert für `SERIALx_BAUD`, zum Beispiel 57600 oder 115200.

## Prüfung 4: Port belegt

Die Liste **Port** markiert Ports, die ein anderes Programm belegt (*wird verwendet von …*). Beenden Sie dieses Programm, zum Beispiel einen MAVProxy oder einen zweiten Router, den Sie selbst gestartet haben, oder wählen Sie einen anderen Port.

## Prüfung 5: Ist die Verbindung eingeschaltet?

Oben auf der Seite muss der Schalter **Verbindung aktiv** eingeschaltet sein. Zeigt der Status **Verbindung gestoppt**, drücken Sie **Verbinden**. Einstellungen gelten sofort, ohne Neustart.

## Immer noch kein Heartbeat?

[Protokolle herunterladen](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/) mit ausgewähltem **Mavlink-Manager**. Die enthaltene `diagnostics.txt` listet die seriellen Geräte, wer sie belegt, und die USB- und Stromereignisse aus dem Kernel. Genau das braucht der Support bei Verbindungsproblemen.

Zeigt der Flugcontroller **Verbunden**, Ihre Bodenstation wartet aber noch, lesen Sie [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/).

Siehe auch: [Verbindung zum Flugcontroller](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/) · [Hardwareanforderungen](https://docs.uavmatrix.com/de/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/de/troubleshooting/no-mavlink-heartbeat/

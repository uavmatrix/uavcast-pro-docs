# Fahrzeug, Ausgänge und Preflight

> In MavCraft GCS scharf schalten, starten, den Flugmodus wechseln und den Zustand des Fahrzeugs prüfen. Servos und Relais bewegen, RC-Aux-Funktionen ausführen und die Preflight-Checkliste einrichten.

Diese drei Reiter am rechten Rand betreffen das Fahrzeug vor Ihnen.

## Aktionen

![Der Bereich Aktionen der Seitenleiste Fahrzeug: Zum Scharfschalten schieben, Scharf schalten und 10 m starten, Scharf schalten und Mission starten, RTL, Landen, Starthöhe 10 m und Bodengeschwindigkeit mit einem Button Setzen](https://docs.uavmatrix.com/de/img/mavcraft/settings/vehicle-actions.webp)

- **Zum Scharfschalten schieben:** Ziehen Sie den Griff ganz hinüber. Schieben Sie erneut, um unscharf zu schalten.
- **Scharf schalten und starten:** schaltet scharf und steigt auf die **Starthöhe**, die Sie unter den Buttons festlegen.
- **Scharf schalten und Mission starten:** fliegt die Mission, die auf dem Fahrzeug liegt.
- **RTL** kehrt nach Hause zurück. **Landen** landet dort, wo das Fahrzeug gerade ist.
- **Bodengeschwindigkeit:** ändert die Geschwindigkeit im Flug.

> **gefahr**
>
> Die Motoren können anlaufen, sobald das Fahrzeug scharf ist. Halten Sie Personen von den Propellern fern und nehmen Sie die Propeller ab, wenn Sie auf dem Prüfstand testen.

## Flugmodi

![Der Bereich Flugmodi mit einem Button pro Modus, etwa Stabilize, Guided, Loiter und RTL](https://docs.uavmatrix.com/de/img/mavcraft/settings/vehicle-modes.webp)

Klicken Sie auf einen Modus, um dorthin zu wechseln. Die Liste zeigt die Modi, die dieses Fahrzeug hat. Solange das Fahrzeug scharf ist, fragt MavCraft nach, bevor es in einen Modus wechselt, der die Steuerknüppel des Piloten braucht.

## Zustand

![Der Bereich Zustand: RC OK, EKF-Varianz 0,10, Vibration, CPU-Last und Verbindungsqualität, mit guten Werten in Grün](https://docs.uavmatrix.com/de/img/mavcraft/settings/vehicle-health.webp)

- **EKF-Varianz:** wie sicher sich der Autopilot seiner Position ist. Grün ist gut. ArduPilot warnt bei 0,8.
- **Vibration:** auf den drei Achsen, in m/s². Bleiben Sie unter 30.
- **CPU-Last** des Flugcontrollers.
- **Verbindung:** Nachrichten pro Sekunde und wie viele verloren gingen.

## Setup und Kalibrierung

![Der Bereich Setup und Kalibrierung mit Buttons für jede Setup-Seite und Fahrzeug neu starten](https://docs.uavmatrix.com/de/img/mavcraft/settings/vehicle-setup.webp)

Jeder Button öffnet eine Seite im **Setup**, etwa Rahmen, Kompass, Funk und Motortest. **Fahrzeug neu starten** startet den Flugcontroller neu. Das funktioniert nur, wenn das Fahrzeug unscharf ist.

## Ausgänge

Der Reiter **Ausgänge** bewegt Servos und schaltet Relais von Hand, etwa für einen Greifer, ein Licht oder einen Kameraauslöser.

> **warnung**
>
> Ausgänge, die Motoren oder Steuerflächen antreiben, können das Fahrzeug bewegen. MavCraft blendet sie aus, bis Sie auf **+4 Motorausgänge** klicken, und fragt nach, bevor etwas an sie gesendet wird oder während das Fahrzeug scharf ist. Nehmen Sie die Propeller ab, bevor Sie testen.

### Servoausgänge

![Der Bereich Servoausgänge: eine Zeile pro Ausgang mit den Buttons Niedrig, Mitte, Hoch und Umschalten. Ausgang 9 heißt Greifer und Ausgang 10 Licht](https://docs.uavmatrix.com/de/img/mavcraft/settings/outputs-servos.webp)

- **Niedrig**, **Mitte** und **Hoch** senden diesen PWM-Wert. **Umschalten** geht auf Niedrig oder Hoch, je nachdem, welcher weiter entfernt ist.
- Klicken Sie auf den Stift, um einen **Ausgang zu benennen** und seine Werte für Niedrig und Hoch festzulegen. Sie beginnen bei 1100 und 1900 µs und werden für dieses Fahrzeug gespeichert.
- ArduPilot lässt nur Ausgänge bewegen, die nicht zugewiesen sind, RC-Passthrough, Greifer oder Sprüher. Andere sind als **in Gebrauch** markiert.

### Relais

![Der Bereich Relais mit einem Relais namens Scheinwerfer und den Buttons Aus, Ein und Umschalten](https://docs.uavmatrix.com/de/img/mavcraft/settings/outputs-relays.webp)

Eine Zeile für jedes Relais, das auf dem Fahrzeug eingerichtet ist. Klicken Sie auf den Stift, um sie zu benennen.

Keine Relais in der Liste? Legen Sie Funktion und Pin eines Relais in Param fest, zum Beispiel:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Aux-Funktionen

![Der Bereich Aux-Funktionen mit Zeilen für Camera Trigger, Gripper, Fence Enable und Relay2 On/Off, jeweils mit Niedrig, Mitte und Hoch](https://docs.uavmatrix.com/de/img/mavcraft/settings/outputs-aux.webp)

Führt eine der RC-Aux-Funktionen von ArduPilot aus, ohne Schalter an der Fernsteuerung. Wählen Sie eine Funktion in der Liste und klicken Sie dann auf **Niedrig**, **Mitte** oder **Hoch**, als hätten Sie den Schalter bewegt. Klicken Sie auf **+**, um eine Zeile hinzuzufügen. Zeilen werden für dieses Fahrzeug gespeichert.

### PX4-Ausgänge

![Der Bereich Offboard-Aktuatoren auf einem PX4-Fahrzeug: Aktuator 1 an MAIN 5 und Aktuator 2 an MAIN 6, mit Niedrig, Mitte und Hoch](https://docs.uavmatrix.com/de/img/mavcraft/settings/px4-actuators.webp)

Bei PX4 können Sie die Ausgänge bewegen, die auf **Offboard Actuator Set 1** bis **6** eingestellt sind. Stellen Sie diese Funktion vorher unter **Setup › Aktuatoren** ein. **Live-Ausgänge** zeigt den Wert jedes Ausgangs in diesem Moment.

## Preflight

Der Reiter **Preflight** zeigt Ihre Checkliste, mit einer eigenen Liste für Copter, Flugzeuge, VTOLs und Rover. MavCraft wählt die Liste, die zum verbundenen Fahrzeug passt. Der Zähler oben zeigt, wie viele Punkte bestanden sind.

### Prüfungen des Autopiloten

![Der Bereich Prüfungen des Autopiloten: Scharfschalten nicht möglich, mit Kompass nicht kalibriert in Rot und einem Link Beheben](https://docs.uavmatrix.com/de/img/mavcraft/settings/preflight-autopilot.webp)

Was der Autopilot selbst zum Scharfschalten sagt. Wenn er nicht scharf schalten kann, wird jeder Grund hier aufgelistet, und **Beheben** öffnet die Seite, auf der Sie ihn lösen können.

### Automatische Prüfungen

![Der Bereich Automatische Prüfungen: GPS-Fix, Satelliten, Akku, EKF und weitere Prüfungen mit einem grünen, gelben oder roten Punkt, dem aktuellen Wert und dem Grenzwert](https://docs.uavmatrix.com/de/img/mavcraft/settings/preflight-automatic.webp)

MavCraft liest diese vom Fahrzeug ab. Grün heißt bestanden, Rot nicht bestanden, und Gelb bedeutet, dass noch keine Information vorliegt. Die graue Zahl rechts ist der Grenzwert. Klicken Sie oben in der Seitenleiste auf den Stift, um die Grenzwerte zu ändern oder Prüfungen hinzuzufügen und zu entfernen.

### Manuelle Prüfungen

![Der Bereich Manuelle Prüfungen: eine Liste mit Kontrollkästchen, etwa Propeller fest und unbeschädigt, und Akku festgegurtet](https://docs.uavmatrix.com/de/img/mavcraft/settings/preflight-manual.webp)

Dinge, die nur Sie sehen können. Haken Sie sie ab, während Sie um das Fahrzeug herumgehen. Die Häkchen werden nach jedem Flug zurückgesetzt. Mit dem Stift schreiben Sie eigene Punkte.

### Optionen

![Der Bereich Optionen mit eingeschaltetem Beim Scharfschalten warnen](https://docs.uavmatrix.com/de/img/mavcraft/settings/preflight-options.webp)

**Beim Scharfschalten warnen** fragt zuerst nach, wenn Sie zum Scharfschalten schieben, obwohl offene Punkte bestehen. Es verhindert das Scharfschalten nie.

Source: https://docs.uavmatrix.com/de/mavcraft/settings/vehicle/

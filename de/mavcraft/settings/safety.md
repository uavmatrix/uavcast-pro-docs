# Sicherheit

> Festlegen, was Ihr ArduPilot- oder PX4-Fahrzeug bei niedrigem Akku, verlorenem Funk oder verlorener Bodenstation tut, dazu Rückkehrhöhe, Landegeschwindigkeit und Geofence in MavCraft GCS.

Der Reiter **Sicherheit** am rechten Rand legt fest, was das Fahrzeug von selbst tut, wenn etwas schiefgeht. Diese Einstellungen sind Parameter auf dem Fahrzeug, sie wirken also auch dann, wenn MavCraft geschlossen ist.

Ein Wert wird an das Fahrzeug gesendet, sobald Sie ihn ändern. Sie sehen nur die Abschnitte und Einstellungen, die Ihr Fahrzeug hat. Die Bilder hier zeigen einen ArduPilot-Copter. **Alle Parameter anzeigen** öffnet die vollständige Liste in Param.

> **Testen Sie, bevor Sie darauf vertrauen**
>
> Prüfen Sie nach einer Änderung am Boden ohne Propeller oder fliegen Sie vorher im [Simulator](https://docs.uavmatrix.com/de/mavcraft/simulator/).

## Akku

![Der Bereich Akku: Niedrige Spannung 14 V mit Aktion RTL, kritische Spannung 13,2 V mit Aktion Landen, niedrige Kapazität aus und Kapazität 5200 mAh](https://docs.uavmatrix.com/de/img/mavcraft/settings/safety-battery.webp)

Es gibt zwei Stufen. **Niedrig** soll genug Energie übrig lassen, um nach Hause zu fliegen. **Kritisch** ist die letzte Chance zu landen.

- **Niedrige Spannung** und **Aktion bei niedrig:** meist **RTL**.
- **Kritische Spannung** und **Kritische Aktion:** meist **Landen**.
- **Niedrige Kapazität:** gilt auch als niedrig, wenn nur noch so viele mAh übrig sind. 0 schaltet es aus.
- **Kapazität:** die Größe des Akkus in mAh.

Ein üblicher Startwert für LiPo ist 3,5 V pro Zelle für niedrig und 3,3 V für kritisch. Bei 4 Zellen sind das 14,0 V und 13,2 V. Prüfen Sie das Datenblatt Ihres Akkus.

Bei PX4 sind die Stufen in Prozent angegeben: **Niedrig**, **Kritisch** und **Notfallschwelle**.

## Funk

![Der Bereich Funk: Funk-Aktion RTL und Funk-PWM 975 µs](https://docs.uavmatrix.com/de/img/mavcraft/settings/safety-radio.webp)

Was das Fahrzeug tut, wenn das Funksignal der Fernsteuerung verloren geht.

- **Funk-Aktion:** meist **RTL**.
- **Funk-PWM:** Das Signal gilt als verloren, wenn der Gas-Wert unter diesem Wert liegt. Stellen Sie ihn mindestens 10 µs unter Ihren niedrigsten Gas-Wert, aber über dem Wert, den der Empfänger sendet, wenn er die Fernsteuerung nicht mehr hört.

Bei PX4 ist die **Zeitüberschreitung Funkverlust** die Zeit, die das Signal fehlen muss.

## GCS-Verbindung

![Der Bereich GCS-Verbindung: GCS-Aktion RTL und GCS-Zeitüberschreitung 5 Sekunden](https://docs.uavmatrix.com/de/img/mavcraft/settings/safety-gcs.webp)

Was das Fahrzeug tut, wenn es MavCraft nicht mehr hört.

- **GCS-Aktion:** was zu tun ist. Schalten Sie das ein, wenn Sie ohne Fernsteuerung fliegen, zum Beispiel über 4G.
- **GCS-Zeitüberschreitung:** wie viele Sekunden zu warten sind. Ein Mobilfunknetz kann kurze Lücken haben, daher vermeiden 5 Sekunden oder mehr Fehlalarme.

> **hinweis**
>
> Wenn das eingeschaltet ist, löst auch das Schließen von MavCraft oder seiner Verbindung während des Flugs die Aktion aus.

## EKF

![Der Bereich EKF: EKF-Aktion Landen und EKF-Schwelle 0,8](https://docs.uavmatrix.com/de/img/mavcraft/settings/safety-ekf.webp)

Das EKF berechnet, wo sich das Fahrzeug befindet. Wenn es sich nicht mehr sicher ist, zum Beispiel bei schlechtem GPS oder einem gestörten Kompass, startet diese Aktion. Lassen Sie die Schwelle bei 0,8, solange Sie nicht wissen, warum Sie sie ändern.

## Rückkehr

![Der Bereich Rückkehr: Rückkehrhöhe 30 m, Rückkehrgeschwindigkeit 0, Kreisen über Home 5 Sekunden und Landegeschwindigkeit 0,5 m/s](https://docs.uavmatrix.com/de/img/mavcraft/settings/safety-return.webp)

- **Rückkehrhöhe:** Das Fahrzeug steigt auf diese Höhe, bevor es nach Hause fliegt. Stellen Sie sie höher ein als jeden Baum, Mast und jedes Gebäude um Sie herum.
- **Rückkehrgeschwindigkeit:** 0 verwendet die normale Geschwindigkeit des Fahrzeugs.
- **Kreisen über Home:** wie lange es über Home wartet, bevor es landet.
- **Landegeschwindigkeit:** die Geschwindigkeit für den letzten Teil der Landung.

## Geofence

![Der Bereich Geofence: Geofence an, maximale Höhe 100 m, Radius 300 m und Geofence-Aktion RTL oder Landen](https://docs.uavmatrix.com/de/img/mavcraft/settings/safety-fence.webp)

Eine Grenze, an der das Fahrzeug umkehrt.

- **Geofence:** an oder aus.
- **Maximale Höhe** und **Radius:** gemessen von Home.
- **Geofence-Aktion:** was passiert, wenn es die Grenze erreicht.

Um Bereiche zum Betreten und Meiden auf der Karte zu zeichnen, nutzen Sie den Reiter **Geofence** in [Planen](https://docs.uavmatrix.com/de/mavcraft/plan/).

## Offboard (PX4)

![Der Bereich Offboard auf einem PX4-Fahrzeug: Offboard-Verlust-Aktion Positionsmodus](https://docs.uavmatrix.com/de/img/mavcraft/settings/px4-offboard.webp)

Was ein PX4-Fahrzeug tut, wenn ein Begleitcomputer, der es im Offboard-Modus fliegt, verstummt.

## Andere Autopiloten

Manche Flugcontroller melden sich als ArduPilot oder PX4, verwenden aber eigene Parameternamen. MavCraft listet dann die Parameter auf, die nach Sicherheit aussehen. Lesen Sie das Handbuch des Flugcontrollers, bevor Sie sie ändern.

Source: https://docs.uavmatrix.com/de/mavcraft/settings/safety/

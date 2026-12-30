# Reiter Funk

> Sehen Sie im Reiter Funk von UAVcast-Pro die Live-PWM-Werte der RC-Kanäle und den RSSI Ihres Flugcontrollers, um Schalterbelegungen und die RC-Kamera-Umschaltung zu prüfen.

Der Reiter Funk zeigt die RC-Eingaben, die der Flugcontroller von Ihrer Fernsteuerung empfängt: den PWM-Wert jedes Kanals und den RSSI (Signalstärke). Damit prüfen Sie Schalterbelegungen, zum Beispiel den Kanal für die [RC-Kamera-Umschaltung](https://docs.uavmatrix.com/de/uavcast-pro/camera/multi-camera/), ohne eine Bodenstation anzuschließen. Öffnen Sie **Flugkarte → Funk**.

![Reiter Funk mit dem RSSI-Abzeichen, den vier primären Kanälen und den Zusatzkanälen, alle auf 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Flugkarte → Funk auf einem Prüfstand ohne RC-Empfänger, deshalb zeigt jeder Kanal 0.*

## Was Sie sehen

- **RSSI**: die Signalstärke des Empfängers laut Flugcontroller, bewertet als **Kein Signal**, **schwach**, **mäßig**, **gut** oder **ausgezeichnet**. Dafür muss RSSI auf dem Flugcontroller eingerichtet sein (`RSSI_TYPE` bei ArduPilot).
- **Primäre Steuerung**: **Kanal 1 - Roll**, **Kanal 2 - Nick**, **Kanal 3 - Gas** und **Kanal 4 - Gier**, im Layout von Mission Planner.
- **Zusatzkanäle**: die übrigen Kanäle.

PWM-Werte liegen üblicherweise zwischen 1000 (min) und 2000 (max). Ein Kanal, der sich nie bewegt, ist auf der Fernsteuerung nicht belegt oder der Empfänger sendet ihn nicht.

Die Werte stammen aus der Nachricht `RC_CHANNELS` des Flugcontrollers. Sie aktualisieren sich deshalb nur, solange die Verbindung zum Flugcontroller **Verbunden** ist.

Source: https://docs.uavmatrix.com/de/uavcast-pro/flight-map/radio/

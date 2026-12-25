# Fliken Radio

> Se live-PWM-värden för RC-kanaler och RSSI från flygkontrollen i UAVcast-Pro-fliken Radio, för att kontrollera sändarens reglage och RC-kamerabyte.

Fliken Radio visar RC-signalen som flygkontrollen tar emot från din sändare: varje kanals PWM-värde och RSSI (signalstyrka). Använd den för att kontrollera reglagetilldelningarna, till exempel kanalen du använder för [RC-kamerabyte](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/), utan att ansluta en markstation. Öppna **Flygkarta → Radio**.

![Fliken Radio med RSSI-märket, de fyra primära kanalerna och extrakanalerna, alla på 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Flygkarta → Radio på en bänkenhet utan RC-mottagare, så alla kanaler visar 0.*

## Vad du ser

- **RSSI**: mottagarens signalstyrka från flygkontrollen, med betygen **Ingen signal**, **svag**, **medel**, **bra** och **utmärkt**. Den kräver att RSSI är inställt på flygkontrollen (`RSSI_TYPE` på ArduPilot).
- **Primära reglage**: **Kanal 1 – Roll**, **Kanal 2 – Pitch**, **Kanal 3 – Gas** och **Kanal 4 – Gir**, i Mission Planners layout.
- **Extra kanaler**: de återstående kanalerna.

PWM-värden ligger normalt mellan 1000 (min) och 2000 (max). En kanal som aldrig rör sig betyder att den inte är tilldelad på sändaren, eller att mottagaren inte skickar den.

Värdena kommer från flygkontrollens meddelande `RC_CHANNELS`, så de uppdateras bara medan flygkontrollanslutningen är **Ansluten**.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/radio/

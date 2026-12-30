# Fanen Radio

> Se live RC-kanalværdier (PWM) og RSSI fra din flycontroller på fanen Radio i UAVcast-Pro, og kontrollér senderkontakter og kameraskift via RC-kanal.

Fanen Radio viser RC-signalet, som flycontrolleren modtager fra din sender: hver kanals PWM-værdi og RSSI (signalstyrke). Brug den til at kontrollere kontakttildelinger, for eksempel den kanal du bruger til [kameraskift via RC-kanal](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/), uden at forbinde en jordstation. Åbn **Flykort → Radio**.

![Fanen Radio med RSSI-mærket, de fire primære kanaler og hjælpekanalerne, alle på 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Flykort → Radio på en testenhed uden RC-modtager, så alle kanaler viser 0.*

## Hvad du ser

- **RSSI**: modtagerens signalstyrke fra flycontrolleren, vurderet som **Intet signal**, **Svagt**, **rimelig**, **god** eller **fremragende**. Den kræver, at RSSI er sat op på flycontrolleren (`RSSI_TYPE` på ArduPilot).
- **Primære styringer**: **Kanal 1 - Roll**, **Kanal 2 - Pitch**, **Kanal 3 - Gas** og **Kanal 4 - Giro**, i Mission Planners layout.
- **Hjælpekanaler**: de øvrige kanaler.

PWM-værdier ligger typisk mellem 1000 (min) og 2000 (maks). En kanal, der aldrig bevæger sig, er enten ikke tildelt på senderen, eller også sender modtageren den ikke.

Værdierne kommer fra flycontrollerens `RC_CHANNELS`-meddelelse, så de kun opdateres, mens flycontroller-forbindelsen er **Forbundet**.

Source: https://docs.uavmatrix.com/da/uavcast-pro/flight-map/radio/

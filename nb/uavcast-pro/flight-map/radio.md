# Fanen Radio

> Se live PWM-verdier for RC-kanaler og RSSI fra flykontrolleren i fanen Radio i UAVcast-Pro, for å sjekke bryterne på senderen og RC-kamerabytte.

Fanen Radio viser RC-inngangen flykontrolleren mottar fra senderen din: PWM-verdien for hver kanal og RSSI (signalstyrke). Bruk den til å sjekke bryterinnstillinger, for eksempel kanalen du bruker til [RC-kamerabytte](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/), uten å koble til en bakkestasjon. Åpne **Flykart → Radio**.

![Fanen Radio med RSSI-merket, de fire primære kanalene og hjelpekanalene, alle på 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Flykart → Radio på en benkenhet uten RC-mottaker, så alle kanaler viser 0.*

## Hva du ser

- **RSSI**: mottakerens signalstyrke fra flykontrolleren, vurdert som **Ingen signal**, **Svak**, **middels**, **god** eller **utmerket**. Den krever at RSSI er satt opp på flykontrolleren (`RSSI_TYPE` på ArduPilot).
- **Primærstyring**: **Kanal 1 - Rull**, **Kanal 2 - Stamp**, **Kanal 3 - Gass** og **Kanal 4 - Gir**, i oppsettet til Mission Planner.
- **Hjelpekanaler**: de resterende kanalene.

PWM-verdier ligger vanligvis mellom 1000 (min) og 2000 (maks). En kanal som aldri beveger seg, betyr at den ikke er tildelt på senderen, eller at mottakeren ikke sender den.

Verdiene kommer fra flykontrollerens melding `RC_CHANNELS`, så de oppdateres bare mens forbindelsen til flykontrolleren er **Tilkoblet**.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/radio/

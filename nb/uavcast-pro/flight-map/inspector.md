# MAVLink-inspektør

> Bruk UAVcast-Pro MAVLink-inspektøren til å se hver melding fra flykontrolleren med hastighet, system-ID og komponent-ID, og feilsøk telemetri og injektorer.

Inspektøren lister hver MAVLink-melding UAVcast-Pro mottar, gruppert etter fartøy, med hastighet og siste feltverdier. Bruk den til å sjekke at flykontrolleren sender det du forventer, finne en meldings nøyaktige feltnavn, eller bekrefte at en [injektor](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/injectors/) gir `NAMED_VALUE_FLOAT`-meldinger. Åpne **Flykart → Inspektør**.

![MAVLink-inspektør med forbindelsesstatus og meldingslisten for system 1, med meldingsnavn, hastigheter i Hz og antall](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Flykart → Inspektør med meldingene fra flykontrolleren (system 1) og ATTITUDE utvidet.*

## Hva du ser

**MAVLink-forbindelsesstatus** øverst: **Tilkobling**, **Fartøy**, **GPS-satellitter**, **Meldinger totalt** og **System-ID**.

**Meldingsinspektør** under: én gruppe per fartøy (*Fartøy (System-ID: 1)*), og i den én rad per melding med:

- meldingsnavnet,
- **KOMP**: komponent-ID-en som sendte den (1 = autopilot, 194 = standard for injektorer),
- hastigheten i **Hz** og antall meldinger som er mottatt.

Åpne en melding for å se feltene og gjeldende verdier.

## Vanlige kontroller

| Spørsmål | Se etter |
| --- | --- |
| Sender GPS-en data? | `GPS_RAW_INT` på 2 til 10 Hz, og `GPS_RTK` hvis du bruker [RTK](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/ntrip-rtk/). |
| Hvorfor er telemetrien treg i bakkestasjonen? | Lave hastigheter på `ATTITUDE`, `VFR_HUD` eller `GLOBAL_POSITION_INT`. Øk `SRx_`-hastighetene på flykontrollerens MAVLink-port. |
| Fungerer injektoren min? | `NAMED_VALUE_FLOAT` under COMP 194 (eller komponent-ID-en du satte). |

Hvis listen sier *Venter på meldinger...*, er ikke forbindelsen til flykontrolleren tilkoblet. Se [Flykontroller](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/inspector/

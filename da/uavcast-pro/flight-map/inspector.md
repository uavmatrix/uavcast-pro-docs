# MAVLink-inspektør

> Brug UAVcast-Pro MAVLink Inspector til at se hver meddelelse fra flycontrolleren med dens hastighed, system-ID og komponent-ID, og fejlsøg telemetri og injektorer.

Inspektøren lister hver MAVLink-meddelelse, UAVcast-Pro modtager, grupperet efter køretøj, med dens hastighed og de seneste feltværdier. Brug den til at kontrollere, at flycontrolleren sender det, du forventer, til at finde en meddelelses præcise feltnavne, eller til at bekræfte, at en [injektor](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/injectors/) giver `NAMED_VALUE_FLOAT`-meddelelser. Åbn **Flykort → Inspektør**.

![MAVLink-inspektør med forbindelsesstatus og meddelelseslisten for system 1, med meddelelsesnavne, hastigheder i Hz og antal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Flykort → Inspektør med meddelelserne fra flycontrolleren (system 1), og ATTITUDE er udvidet.*

## Hvad du ser

**MAVLink-forbindelsesstatus** øverst: **Forbindelse**, **Køretøj**, **GPS-satellitter**, **Meddelelser i alt** og **System-ID**.

**Meddelelsesinspektør** nedenfor: én gruppe pr. køretøj (*Køretøj (System-ID: 1)*), og i den én række pr. meddelelse med:

- meddelelsens navn,
- **COMP**: komponent-ID’et, der sendte den (1 = autopilot, 194 = standard for injektorer),
- hastigheden i **Hz** og antallet af modtagne meddelelser.

Åbn en meddelelse for at se dens felter og aktuelle værdier.

## Typiske tjek

| Spørgsmål | Kig efter |
| --- | --- |
| Sender GPS’en data? | `GPS_RAW_INT` på 2 til 10 Hz, og `GPS_RTK`, hvis du bruger [RTK](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/ntrip-rtk/). |
| Hvorfor er telemetrien langsom i jordstationen? | Lave hastigheder på `ATTITUDE`, `VFR_HUD` eller `GLOBAL_POSITION_INT`. Hæv `SRx_`-streamhastighederne på flycontrollerens MAVLink-port. |
| Virker min injektor? | `NAMED_VALUE_FLOAT` under COMP 194 (eller det compid, du har angivet). |

Står der *Venter på meddelelser...*, er forbindelsen til flycontrolleren ikke oprettet. Se [Flycontroller](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/flight-map/inspector/

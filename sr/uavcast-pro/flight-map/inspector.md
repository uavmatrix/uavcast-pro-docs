# MAVLink inspektor

> Koristite UAVcast-Pro MAVLink inspektor da vidite svaku poruku sa kontrolera leta, sa njenom brzinom, ID-jem sistema i ID-jem komponente, i otklonite greške u telemetriji i injektorima.

Inspektor prikazuje svaku MAVLink poruku koju UAVcast-Pro primi, grupisanu po vozilu, sa njenom brzinom i poslednjim vrednostima polja. Koristite ga da proverite da kontroler leta šalje ono što očekujete, da pronađete tačne nazive polja neke poruke ili da potvrdite da [injektor](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/injectors/) pravi poruke `NAMED_VALUE_FLOAT`. Otvorite **Mapa leta → Inspektor**.

![MAVLink inspektor sa statusom veze i listom poruka za sistem 1, sa nazivima poruka, brzinama u Hz i brojačima](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Mapa leta → Inspektor sa porukama sa kontrolera leta (sistem 1) i proširenom porukom ATTITUDE.*

## Šta vidite

**Status MAVLink veze** na vrhu: **Veza**, **Vozilo**, **GPS sateliti**, **Ukupno poruka** i **System ID**.

**Inspektor poruka** ispod: jedna grupa po vozilu (*Vozilo (System ID: 1)*), a u njoj jedan red po poruci sa:

- nazivom poruke,
- **COMP**: ID komponente koja ju je poslala (1 = autopilot, 194 = podrazumevano za injektore),
- brzinom u **Hz** i brojem primljenih poruka.

Otvorite poruku da vidite njena polja i trenutne vrednosti.

## Tipične provere

| Pitanje | Šta tražiti |
| --- | --- |
| Da li GPS šalje podatke? | `GPS_RAW_INT` na 2 do 10 Hz, i `GPS_RTK` ako koristite [RTK](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/ntrip-rtk/). |
| Zašto je telemetrija spora u zemaljskoj stanici? | Niske brzine na `ATTITUDE`, `VFR_HUD` ili `GLOBAL_POSITION_INT`. Povećajte brzine tokova `SRx_` na MAVLink portu kontrolera leta. |
| Da li moj injektor radi? | `NAMED_VALUE_FLOAT` pod COMP 194 (ili compid koji ste podesili). |

Ako lista kaže *Čeka se na poruke...*, veza sa kontrolerom leta nije povezana. Pogledajte [Kontroler leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/inspector/

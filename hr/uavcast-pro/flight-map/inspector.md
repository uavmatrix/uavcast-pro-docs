# MAVLink inspektor

> Koristite MAVLink inspektor u UAVcast-Pro da vidite svaku poruku s kontrolera leta s njezinom brzinom, ID-om sustava i ID-om komponente te otklonite greške u telemetriji i injektorima.

Inspektor navodi svaku MAVLink poruku koju UAVcast-Pro primi, grupiranu po vozilu, s njezinom brzinom i zadnjim vrijednostima polja. Koristite ga da provjerite šalje li kontroler leta ono što očekujete, da pronađete točne nazive polja poruke ili da potvrdite da [injektor](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/injectors/) proizvodi poruke `NAMED_VALUE_FLOAT`. Otvorite **Karta leta → Inspektor**.

![MAVLink inspektor sa statusom veze i popisom poruka za sustav 1, s nazivima poruka, brzinama u Hz i brojačima](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Karta leta → Inspektor s porukama s kontrolera leta (sustav 1) i proširenim ATTITUDE.*

## Što vidite

**Stanje MAVLink veze** na vrhu: **Veza**, **Vozilo**, **GPS sateliti**, **Ukupno poruka** i **System ID**.

**Inspektor poruka** ispod: jedna grupa po vozilu (*Vozilo (System ID: 1)*), a u njoj jedan redak po poruci s:

- nazivom poruke,
- **KOMP**: ID-om komponente koja ju je poslala (1 = autopilot, 194 = zadano za injektore),
- brzinom u **Hz** i brojem primljenih poruka.

Otvorite poruku da vidite njezina polja i trenutne vrijednosti.

## Tipične provjere

| Pitanje | Potražite |
| --- | --- |
| Šalje li GPS podatke? | `GPS_RAW_INT` na 2 do 10 Hz, i `GPS_RTK` ako koristite [RTK](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/ntrip-rtk/). |
| Zašto je telemetrija spora u zemaljskoj stanici? | Niske brzine na `ATTITUDE`, `VFR_HUD` ili `GLOBAL_POSITION_INT`. Povećajte brzine tokova `SRx_` na MAVLink portu kontrolera leta. |
| Radi li moj injektor? | `NAMED_VALUE_FLOAT` pod COMP 194 (ili compid koji ste postavili). |

Ako popis kaže *Čeka se poruka...*, veza s kontrolerom leta nije spojena. Pogledajte [Kontroler leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/inspector/

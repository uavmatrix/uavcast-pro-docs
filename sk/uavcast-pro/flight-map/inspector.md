# Inšpektor MAVLink

> Pomocou MAVLink Inspector v UAVcast-Pro zobrazte každú správu z riadiacej jednotky letu s jej frekvenciou, System ID a Component ID a ladte telemetriu a injektory.

Inšpektor vypisuje každú správu MAVLink, ktorú UAVcast-Pro prijme. Je zoskupená podľa vozidla a zobrazuje jej frekvenciu a posledné hodnoty polí. Použite ho na kontrolu, či riadiaca jednotka letu posiela to, čo čakáte, na zistenie presných názvov polí správy alebo na overenie, že [injektor](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/injectors/) vytvára správy `NAMED_VALUE_FLOAT`. Otvorte **Letová mapa → Inšpektor**.

![Inšpektor MAVLink so stavom pripojenia a zoznamom správ pre systém 1 s názvami správ, frekvenciami v Hz a počtami](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Letová mapa → Inšpektor so správami z riadiacej jednotky letu (systém 1) a rozbaleným ATTITUDE.*

## Čo vidíte

**Stav pripojenia MAVLink** hore: **Pripojenie**, **Vozidlo**, **Satelity GPS**, **Správ celkom** a **System ID**.

**Inšpektor správ** nižšie: jedna skupina pre každé vozidlo (*Vozidlo (System ID: 1)*) a v nej jeden riadok pre každú správu s:

- názvom správy,
- **COMP**: component ID, ktoré ju poslalo (1 = autopilot, 194 = predvolené pre injektory),
- frekvenciou v **Hz** a počtom prijatých správ.

Otvorte správu, aby ste videli jej polia a aktuálne hodnoty.

## Typické kontroly

| Otázka | Čo hľadať |
| --- | --- |
| Posiela GPS údaje? | `GPS_RAW_INT` s frekvenciou 2 až 10 Hz a `GPS_RTK`, ak používate [RTK](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/ntrip-rtk/). |
| Prečo je telemetria na pozemnej stanici pomalá? | Nízke frekvencie pri `ATTITUDE`, `VFR_HUD` alebo `GLOBAL_POSITION_INT`. Zvýšte frekvencie streamov `SRx_` na MAVLink porte riadiacej jednotky letu. |
| Funguje môj injektor? | `NAMED_VALUE_FLOAT` pri COMP 194 (alebo compid, ktoré ste nastavili). |

Ak zoznam hovorí *Čaká sa na správy...*, spojenie s riadiacou jednotkou letu nie je pripojené. Pozrite si [Riadiaca jednotka letu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/inspector/

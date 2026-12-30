# Fanen Oppdragsplanlegging

> Planlegg et waypoint-oppdrag i fanen Oppdragsplanlegging i UAVcast-Pro, sett høydereferanse og radius, lagre det som en .waypoints-fil og last det opp til ArduPilot-flykontrolleren.

Fanen Oppdragsplanlegging lar deg planlegge et enkelt waypoint-oppdrag i nettleseren og laste det opp til flykontrolleren gjennom UAVcast-Pro, fra hvor som helst webgrensesnittet kan nås. Oppdrag lagres i samme `.waypoints`-format (QGC WPL 110) som Mission Planner og QGroundControl bruker, så du kan flytte dem mellom verktøyene. Åpne **Flykart → Oppdragsplanlegging**.

![Fanen Oppdragsplanlegging med et satellittkart, en tom waypoint-tabell og knappene Lagre, Last inn, Last opp, Les og Tøm](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Flykart → Oppdragsplanlegging før noe waypoint er lagt til. Klikk på kartet for å legge til ett.*

## Planlegg et oppdrag

1. Klikk på kartet der det første waypointet skal være. Første gang ber **Angi standardverdier** deg om **Standardhøyde (meter)**, **Waypoint-radius (meter)** og **Høydereferanse**. Velg **Fortsett**.
2. Fortsett å klikke for å legge til waypoints. Dra en markør for å flytte den.
3. Juster hvert waypoint i tabellen: **Høyde (m)**, **Ref** og **Radius (m)**. Fjern et waypoint i kolonnen **Handling**.
4. Kontroller **Waypoints** og **Avstand** for den totale ruten.

| Standard | Verdi | Alternativer |
| --- | --- | --- |
| **Standardhøyde (meter)** | `100` | valgfri |
| **Waypoint-radius (meter)** | `30` | valgfri |
| **Høydereferanse** | **Relativ** | **Relativ** (over hjemposisjonen), **Absolutt** (over havnivå), **Terreng** (over bakken, krever terrengdata i flykontrolleren) |

I tabellen er referansene forkortet til **Rel**, **Abs** og **Ter**. Waypoints sendes som `MAV_CMD_NAV_WAYPOINT`.

## Last opp til flykontrolleren

1. Under **Flykontroller** velger du **Last opp**.
2. Bekreft **Last opp oppdrag**. Dialogen advarer om at det erstatter oppdraget på flykontrolleren.
3. Du ser *Oppdrag lastet opp til flykontrolleren*.

- **Les** laster ned oppdraget som ligger på flykontrolleren inn i planleggeren.
- **Tøm** fjerner waypointene fra planleggeren.

For å fly oppdraget bruker du **Start** i fanen **Handlinger** i Flykart, eller bytter til AUTO fra senderen eller bakkestasjonen.

## Lagre og last inn filer

Under **Filer**:

- **Lagre** laster ned oppdraget som `mission.waypoints`.
- **Last inn** åpner en `.waypoints`- eller `.txt`-fil i QGC WPL-format, for eksempel en som er lagret fra Mission Planner.

## Begrensninger

Planleggeren håndterer bare vanlige waypoints. **Last inn** beholder posisjon, høyde, referanse og radius for hver rad, men gjør hver rad om til et vanlig waypoint: avgang, landing, loiter og DO-kommandoer (utløsning av kamera, servo) beholdes ikke, og en kommando uten posisjon blir et waypoint på 0, 0. For avgangs- og landingskommandoer, DO-kommandoer, kartleggingsrutenett, geogjerder og samlingspunkter planlegger og laster du opp direkte fra Mission Planner eller QGroundControl.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/mission-planner/

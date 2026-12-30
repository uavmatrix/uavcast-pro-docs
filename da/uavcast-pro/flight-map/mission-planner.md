# Fanen Missionsplanlægning

> Planlæg en waypoint-mission på fanen Missionsplanlægning i UAVcast-Pro, vælg højdereference og radius, gem den som en .waypoints-fil og upload den til ArduPilot-flycontrolleren.

Fanen Missionsplanlægning lader dig planlægge en enkel waypoint-mission i browseren og uploade den til flycontrolleren via UAVcast-Pro, fra alle steder hvor webgrænsefladen kan nås. Missioner gemmes i det samme `.waypoints`-format (QGC WPL 110), som Mission Planner og QGroundControl bruger, så du kan flytte dem mellem værktøjerne. Åbn **Flykort → Missionsplanlægning**.

![Fanen Missionsplanlægning med et satellitkort, en tom waypoint-tabel og knapperne Gem, Indlæs, Upload, Læs og Ryd](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Flykort → Missionsplanlægning, før der er tilføjet waypoints. Klik på kortet for at tilføje et.*

## Planlæg en mission

1. Klik på kortet, hvor det første waypoint skal ligge. Første gang spørger **Angiv standardværdier** efter **Standardhøjde (meter)**, **Waypoint-radius (meter)** og **Højdereference**. Vælg **Fortsæt**.
2. Bliv ved med at klikke for at tilføje waypoints. Træk i en markør for at flytte den.
3. Justér hvert waypoint i tabellen: **Højde (m)**, **Reference** og **Radius (m)**. Fjern et waypoint i kolonnen **Handling**.
4. Tjek **Waypoints** og **Afstand** for hele ruten.

| Standard | Værdi | Muligheder |
| --- | --- | --- |
| **Standardhøjde (meter)** | `100` | vilkårlig |
| **Waypoint-radius (meter)** | `30` | vilkårlig |
| **Højdereference** | **Relativ** | **Relativ** (over hjemmepositionen), **Absolut** (over havets middelniveau), **Terræn** (over jorden, kræver terrændata på flycontrolleren) |

I tabellen forkortes referencerne til **Rel**, **Abs** og **Ter**. Waypoints sendes som `MAV_CMD_NAV_WAYPOINT`.

## Upload til flycontrolleren

1. Vælg **Upload** under **Flycontroller**.
2. Bekræft **Upload mission**. Dialogen advarer om, at den erstatter missionen på flycontrolleren.
3. Du ser *Mission uploadet til flycontrolleren*.

- **Læs** henter missionen, der ligger på flycontrolleren, ind i planlæggeren.
- **Ryd** fjerner waypoints fra planlæggeren.

Vil du flyve missionen, skal du bruge **Start** under fanen **Handlinger** på flykortet, eller skifte til AUTO fra senderen eller jordstationen.

## Gem og indlæs filer

Under **Filer**:

- **Gem** henter missionen som `mission.waypoints`.
- **Indlæs** åbner en `.waypoints`- eller `.txt`-fil i QGC WPL-format, for eksempel en, der er gemt fra Mission Planner.

## Begrænsninger

Planlæggeren håndterer kun simple waypoints. **Indlæs** beholder hver rækkes position, højde, reference og radius, men gør hver række til et simpelt waypoint: takeoff-, land-, loiter- og DO-kommandoer (kameraudløser, servo) bevares ikke, og en kommando uden position bliver et waypoint ved 0, 0. Til takeoff- og land-kommandoer, DO-kommandoer, opmålingsgitre, geofences og samlepunkter skal du planlægge og uploade direkte i Mission Planner eller QGroundControl.

Source: https://docs.uavmatrix.com/da/uavcast-pro/flight-map/mission-planner/

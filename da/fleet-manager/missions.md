# Missioner

> Tegn waypoint-missioner på kortet, vælg MAVLink-kommandoer og højdereferencer, gem missioner for hele organisationen og upload dem til enhver online drone.

**Missioner** (i sidepanelet under **Flådestyring → Missioner**) er en waypoint-planlægger i browseren. Missioner gemmes for organisationen, så alle i teamet kan indlæse en, og en ejer eller administrator kan uploade den til en vilkårlig online drone.

![Missionsplanlæggeren med et waypoint-mønster tegnet på et satellitkort](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Missionsplanlæggeren i Satellite-stil med et opmålingsgitter på 18 waypoints, Takeoff og Return to Launch, og headeren, der viser 18 waypoints og samlet afstand.*

Læsere kan åbne og se gemte missioner. Gemning, upload og sletning kræver Ejer eller Admin.

## Planlæg en mission

1. Vælg **Opret ny** (eller **Missioner → Ny mission**).
2. Klik på kortet for at tilføje waypoints. Træk et waypoint for at flytte det. Mens du placerer, viser **Næste WP** afstanden fra det forrige waypoint (**Forrige:**) og fra hjemmepositionen (**Hjem:**).
3. Åbn waypoint-panelet (**n waypoints**) for at redigere hver række: **Kommando**, **Parametre**, **Højde**, **Reference** og **Radius**. Træk rækker for at sortere dem. Række **H** er hjemmepositionen.
4. Angiv **Standard** øverst i panelet for nye waypoints: **Højde** (standard 50 m) og **WP-radius** (standard 30 m).

![Waypoint-panelet med kolonner for kommando, parametre, koordinater, højde, reference, radius og afstand](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Waypoint-panelet med en Takeoff, flere Waypoint-rækker, en Change Speed og en Return to Launch, med Reference sat til Relative.*

### Højdereferencer

| Reference | Højden måles fra |
| --- | --- |
| **Relative** (standard) | Hjemmepositionen |
| **Absolute** | Middelvandstanden |
| **Terrain** | Jorden under waypointet (kræver terrændata på flycontrolleren) |

### Kommandoer

Kommandovælgeren er søgbar og lister de MAVLink-missionskommandoer, ArduPilot forstår, grupperet som:

- **Navigation:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay og flere.
- **Betingelser:** Delay, Change Alt, Distance, Yaw.
- **Do-kommandoer:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition og andre.

Kommandoer, der tager parametre (for eksempel forsinkelsestid, loiter-omgange, hastighed eller servo-PWM), får redigerbare felter under **Parametre**.

Grænser: højde 0 til 10.000 m, radius 1 til 1.000 m og mindst ét waypoint.

## Gem

Vælg **Gem**, indtast et **Navn** (op til 100 tegn) og en valgfri **Beskrivelse**, og bekræft **Gem mission**. Headeren viser **Ikke gemt**, så længe der er ændringer. **Opdater mission** gemmer dem. Åbn gemte missioner under **Missioner → Gemte missioner**.

## Upload til en drone

1. Gem missionen. En ikke-gemt mission kan ikke uploades (**Missionen er ikke gemt**).
2. Vælg **Upload til drone**, vælg UAV’en under **Vælg UAV**, og bekræft.
3. Vent på bekræftelsen. Uploaden timer ud efter 30 sekunder, hvis dronen ikke svarer.

![Dialogen Upload mission til drone med en liste over online-UAV’er](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialogen Upload mission til drone med de online UAV’er, du kan vælge imellem.*

For at flyve den vælger du missionen i dronens [kontrolpanel](https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-control/#mission) og vælger **Start**. Hvis missionen på dronen er anderledes end den, du valgte, tilbyder panelet **Upload og start**.

## Læs en mission fra en drone

Under **Missioner → Læs fra drone** vælger du en online drone. Dens aktuelle mission indlæses i planlæggeren som **Mission fra *name***. Gem den, hvis du vil beholde en kopi, for eksempel før du overskriver den.

> **Kontrollér missionen i din jordstationssoftware før flyvning**
>
> Fleet Manager uploader præcis det, du har planlagt. Før en automatisk flyvning skal du kontrollere missionen og køretøjets failsafes i QGroundControl eller Mission Planner, ligesom du ville gøre med ethvert andet planlægningsværktøj.

Source: https://docs.uavmatrix.com/da/fleet-manager/missions/

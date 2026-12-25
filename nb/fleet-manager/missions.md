# Oppdrag

> Tegn waypoint-oppdrag på kartet, velg MAVLink-kommandoer og høyderammer, lagre oppdrag for hele organisasjonen og last dem opp til en tilkoblet drone.

**Oppdrag** (sidepanelet **Flåtestyring → Oppdrag**) er en waypoint-planlegger i nettleseren. Oppdrag lagres for organisasjonen, så alle i teamet kan laste dem, og en eier eller administrator kan laste dem opp til en hvilken som helst tilkoblet drone.

![Oppdragsplanleggeren med et waypoint-søkemønster tegnet på et satellittkart](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Oppdragsplanleggeren med satellittstil, et søkemønster med 18 waypoints, Takeoff og Return to Launch, og overskriften som viser 18 waypoints og total avstand.*

Observatører kan åpne og se på lagrede oppdrag. Lagring, opplasting og sletting krever Eier eller Administrator.

## Planlegg et oppdrag

1. Velg **Opprett nytt** (eller **Oppdrag → Nytt oppdrag**).
2. Klikk på kartet for å legge til waypoints. Dra et waypoint for å flytte det. Mens du plasserer, viser **Neste WP** avstanden fra forrige waypoint (**Forrige:**) og fra hjemposisjonen (**Hjem:**).
3. Åpne waypoint-panelet (**n waypoints**) for å redigere hver rad: **Kommando**, **Parametere**, **Høyde**, **Ramme** og **Radius**. Dra radene for å endre rekkefølgen. Rad **H** er hjemposisjonen.
4. Sett **Standardverdier:** for nye waypoints øverst i panelet: **Høyde** (standard 50 m) og **WP-radius** (standard 30 m).

![Waypoint-panelet med kolonner for kommando, parametere, koordinater, høyde, ramme, radius og avstand](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Waypoint-panelet med en Takeoff, flere Waypoint-rader, en Change Speed og en Return to Launch, med Ramme satt til Relativ.*

### Høyderammer

| Ramme | Høyden måles fra |
| --- | --- |
| **Relativ** (standard) | Hjemposisjonen |
| **Absolutt** | Havnivå |
| **Terreng** | Bakken under waypointet (krever terrengdata i flykontrolleren) |

### Kommandoer

Velgeren for **Kommando** kan søkes i, og den lister MAVLink-oppdragskommandoene som ArduPilot forstår, gruppert slik:

- **Navigasjon:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay med flere.
- **Betingelser:** Delay, Change Alt, Distance, Yaw.
- **Do-kommandoer:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition og andre.

Kommandoer som tar parametere (for eksempel forsinkelsestid, antall loiter-runder, fart eller servo-PWM), får redigerbare felt under **Parametere**.

Grenser: høyde 0 til 10 000 m, radius 1 til 1 000 m, og minst ett waypoint.

## Lagre

Velg **Lagre**, skriv inn et **Navn** (opptil 100 tegn) og en valgfri **Beskrivelse**, og bekreft med **Lagre oppdrag**. Overskriften viser **Ikke lagret** så lenge det finnes endringer. **Oppdater oppdrag** lagrer dem. Åpne lagrede oppdrag under **Oppdrag → Lagrede oppdrag**.

## Last opp til en drone

1. Lagre oppdraget. Et oppdrag som ikke er lagret, kan ikke lastes opp (**Oppdraget er ikke lagret**).
2. Velg **Last opp til drone**, velg dronen under **Velg drone**, og bekreft.
3. Vent på bekreftelsen. Opplastingen tidsavbrytes etter 30 sekunder hvis dronen ikke svarer.

![Dialogen Last opp oppdrag til drone med en liste over tilkoblede droner](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialogen Last opp oppdrag til drone, med de tilkoblede dronene du kan velge mellom.*

For å fly oppdraget velger du det i dronens [kontrollpanel](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-control/#mission) og velger **Start**. Hvis oppdraget på dronen er et annet enn det du valgte, tilbyr panelet **Last opp og start**.

## Les et oppdrag fra en drone

Under **Oppdrag → Les fra dronen** velger du en tilkoblet drone. Dens nåværende oppdrag lastes inn i planleggeren som **Oppdrag fra *navn***. Lagre det for å beholde en kopi, for eksempel før du overskriver det.

> **Sjekk oppdraget i bakkestasjonen før flyging**
>
> Fleet Manager laster opp nøyaktig det du har planlagt. Før en automatisk flyging må du sjekke oppdraget og failsafe-innstillingene til flyet i QGroundControl eller Mission Planner, slik du gjør med andre planleggingsverktøy.

Source: https://docs.uavmatrix.com/nb/fleet-manager/missions/

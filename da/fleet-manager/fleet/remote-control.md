# Fjernbetjening

> Skift flyvetilstand, arm eller afarm, kør missioner og start en preflight-kalibrering fra UAV-kontrolpanelet i Fleet Manager, med sikkerhedstjek.

**UAV-kontrolpanelet** sender kommandoer til flycontrolleren via UAVcast-Pro over Fleet Managers krypterede forbindelse. Det virker over enhver internetforbindelse, dronen har, også 4G, og kræver ingen VPN.

Åbn det med **Operationer** på et [Flåde](https://docs.uavmatrix.com/da/fleet-manager/fleet/)-kort eller med **Betjening** i en drones pop-up på [Flådekortet](https://docs.uavmatrix.com/da/fleet-manager/map/). På kortet har panelet også fanerne **Terminal** og **Logs**.

![UAV-kontrolpanel med kolonnerne Flyvetilstand, Mission og Handlinger for en armeret quadcopter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*UAV-kontrolpanel for en armeret quadcopter i LOITER: Flyvetilstand med knapperne RTL, Cirkel og Loiter, Mission med en kortlægningsmission på 18 waypoints valgt, og Handlinger med Arm og Afarm.*

Kun **Ejere** og **Administratorer** kan sende kommandoer. Se [Roller og rettigheder](https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/).

> **Fjernkommandoer flytter rigtige droner**
>
> En kommando fra Fleet Manager virker på dronen, præcis som hvis en jordstation havde sendt den. Sørg for, at en pilot med en jordstation eller en RC-sender altid har kontrollen over hver flyvning, følg de lokale regler for fjern- og BVLOS-flyvning, og brug Fleet Manager som et værktøj til overvågning og udsendelse af opgaver, ikke som din eneste forbindelse.

## Øverste linje

Øverst ser du dronens status, flagene **ARMERET** og **FAILSAFE**, et **GCS-failsafe**-mærke, farvevælgeren til kortet (**Skift farve på kortet**, med **Nulstil til auto**) og linket **Detaljer** til [UAV-siden](https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/).

Hvis flycontrollerens GCS-failsafe er slået fra, advarer panelet: **GCS-failsafe er ikke aktiveret. Uden GCS-failsafe vender dronen ikke tilbage til start, hvis den mister forbindelsen til jordstationen.** Opsæt failsafe i din jordstationssoftware (ArduPilot-parameteren `FS_GCS_ENABLE`), før du flyver uden for synsvidde.

## Flyvetilstand

Vælg en tilstand i listen, eller brug hurtigknapperne **RTL**, **Cirkel** og **Loiter** (**Hold** på rovere). Hver skift af tilstand kræver en bekræftelse, og jo farligere tilstanden er, jo strengere er tjekket:

| Bekræftelse | Tilstande |
| --- | --- |
| Enkel **Skift til *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Bekræftelse med en beskrivelse af, hvad tilstanden gør | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Skriv tilstandsnavnet for at bekræfte | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialog for skift af tilstand, der beder om at skrive LAND for at bekræfte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Bekræftelse for LAND, en tilstand der skal skrives for at bekræfte.*

Tilstandslisterne er fra ArduPilot (Copter, Plane, Rover og Sub). Med en PX4-flycontroller skifter du tilstand fra din jordstationssoftware.

## Mission

Kører [missioner](https://docs.uavmatrix.com/da/fleet-manager/missions/), der er gemt i din organisation:

- **Vælg mission** vælger en gemt mission. Tælleren viser det aktuelle waypoint og det samlede antal, for eksempel `3/18`, eller **Ingen**.
- **Start** læser først missionen på dronen og sammenligner den med den, du har valgt. Hvis de er forskellige, tilbyder **Missionen er ikke indlæst på dronen** **Upload og start**.
- **Stop**, **Læs** (hent missionen fra dronen) og **Ryd**.

Hver handling beder dig om at bekræfte.

## Handlinger

- **Arm** og **Afarm**. Dialogen for armering siger **Dette armerer UAV’en. Sørg for, at alle personer holder afstand til propellerne, før du armerer.** Markér **Tving armering (spring pre-arm-tjek over)** kun på værkstedet. Valget springer de tjek over, der forhindrer en usikker start.
- **Vælg handling... → Preflight-kalibrering** kalibrerer gyroskopet og udligner accelerometeret. Hold dronen helt stille på en plan flade, og vælg derefter **Start kalibrering**.

![Bekræftelsesdialog for armering med advarsel om propellerne og afkrydsning af Tving armering](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialogen for armering med advarslen om propellerne, og boksen Tving armering (spring pre-arm-tjek over) er ikke markeret.*

Armering, afarmering og preflight-kalibrering kræver UAVcast-Pro **6.3.0_rc13** eller nyere på dronen. På ældre versioner viser panelet **Opgradering af UAVcast påkrævet**. Se [Opdatering](https://docs.uavmatrix.com/da/get-started/updating/).

## Når en kommando ikke går igennem

- Dronen skal være online. Kommandoer til en offline drone fejler.
- Fleet Manager venter på, at dronen bekræfter hver kommando. Hvis flycontrolleren afviser den, for eksempel en armering med fejlede pre-arm-tjek, vises fejlen i panelet og i dronens statusbeskeder.
- Beskeder fra flycontrolleren (fejl i pre-arm-tjek, skift af tilstand) vises i dronens pop-up på kortet og i fanen [Logs](https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/#logs).

Til skærme i telefonformat, se [Lite-visning](https://docs.uavmatrix.com/da/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-control/

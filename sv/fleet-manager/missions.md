# Uppdrag

> Rita vägpunktsuppdrag på kartan, välj MAVLink-kommandon och höjdreferenser, spara uppdrag för hela organisationen och ladda upp dem till valfri online-drönare.

**Uppdrag** (sidofältet **Flotthantering → Uppdrag**) är en vägpunktsplanerare i webbläsaren. Uppdrag sparas för organisationen, så vem som helst i teamet kan läsa in ett, och en Ägare eller Admin kan ladda upp det till valfri online-drönare.

![Uppdragsplaneraren med ett sökmönster av vägpunkter ritat på en satellitkarta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Uppdragsplaneraren i satellitstil med ett sökrutnät på 18 vägpunkter, Takeoff och Return to Launch, och rubriken som visar 18 vägpunkter och total sträcka.*

Betraktare kan öppna och titta på sparade uppdrag. Att spara, ladda upp och ta bort kräver Ägare eller Admin.

## Planera ett uppdrag

1. Välj **Skapa nytt** (eller **Uppdrag → Nytt uppdrag**).
2. Klicka på kartan för att lägga till vägpunkter. Dra en vägpunkt för att flytta den. Medan du placerar visar **Nästa WP** avståndet från föregående vägpunkt (**Föreg.:**) och från hemposition (**Hem:**).
3. Öppna vägpunktspanelen (**n vägpunkter**) för att redigera varje rad: **Kommando**, **Parametrar**, **Höjd**, **Referens** och **Radie**. Dra rader för att ändra ordning. Rad **H** är hemposition.
4. Ange **Standardvärden:** för nya vägpunkter överst i panelen: **Höjd** (standard 50 m) och **WP-radie** (standard 30 m).

![Vägpunktspanelen med kolumner för kommando, parametrar, koordinater, höjd, referens, radie och avstånd](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Vägpunktspanelen med en Takeoff, flera Waypoint-rader, en Change Speed och en Return to Launch, med Referens satt till Relativ.*

### Höjdreferenser

| Referens | Höjden mäts från |
| --- | --- |
| **Relativ** (standard) | Hemposition |
| **Absolut** | Medelhavsnivån |
| **Terräng** | Marken under vägpunkten (kräver terrängdata i flygkontrollen) |

### Kommandon

Väljaren **Kommando** är sökbar och listar de MAVLink-uppdragskommandon som ArduPilot förstår, grupperade så här:

- **Navigering:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay och fler.
- **Villkor:** Delay, Change Alt, Distance, Yaw.
- **Do-kommandon:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition med flera.

Kommandon som tar parametrar (till exempel fördröjningstid, antal loiter-varv, hastighet eller servo-PWM) får redigerbara fält under **Parametrar**.

Gränser: höjd 0 till 10 000 m, radie 1 till 1 000 m och minst en vägpunkt.

## Spara

Välj **Spara**, ange ett **Namn** (upp till 100 tecken) och en valfri **Beskrivning**, och bekräfta med **Spara uppdrag**. Rubriken visar **Ej sparat** så länge det finns ändringar. **Uppdatera uppdrag** sparar dem. Öppna sparade uppdrag under **Uppdrag → Sparade uppdrag**.

## Ladda upp till en drönare

1. Spara uppdraget. Ett osparat uppdrag kan inte laddas upp (**Uppdraget är inte sparat**).
2. Välj **Ladda upp till drönaren**, välj drönaren under **Välj drönare** och bekräfta.
3. Vänta på bekräftelsen. Uppladdningen avbryts efter 30 sekunder om drönaren inte svarar.

![Dialogen Ladda upp uppdrag till drönare med en lista över online-drönare](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialogen Ladda upp uppdrag till drönare med de online-drönare du kan välja mellan.*

För att flyga det väljer du uppdraget i drönarens [kontrollpanel](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-control/#mission) och väljer **Starta**. Om uppdraget på drönaren skiljer sig från det du valde erbjuder panelen **Ladda upp och starta**.

## Läs ett uppdrag från en drönare

Under **Uppdrag → Läs från drönaren** väljer du en online-drönare. Dess aktuella uppdrag läses in i planeraren som **Uppdrag från *namn***. Spara det för att behålla en kopia, till exempel innan du skriver över det.

> **Kontrollera uppdraget i markstationen före flygning**
>
> Fleet Manager laddar upp exakt det du planerade. Innan en automatisk flygning kontrollerar du uppdraget och farkostens failsafes i QGroundControl eller Mission Planner, precis som med andra planeringsverktyg.

Source: https://docs.uavmatrix.com/sv/fleet-manager/missions/

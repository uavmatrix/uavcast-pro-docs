# Fliken Uppdragsplanering

> Planera ett vägpunktsuppdrag i UAVcast-Pro-fliken Uppdragsplanering, ställ in höjdreferens och radie, spara det som en .waypoints-fil och ladda upp det till ArduPilot-flygkontrollen.

Fliken Uppdragsplanering låter dig planera ett enkelt vägpunktsuppdrag i webbläsaren och ladda upp det till flygkontrollen via UAVcast-Pro, från var som helst där webbgränssnittet går att nå. Uppdrag sparas i samma `.waypoints`-format (QGC WPL 110) som Mission Planner och QGroundControl använder, så du kan flytta dem mellan verktygen. Öppna **Flygkarta → Uppdragsplanering**.

![Fliken Uppdragsplanering med en satellitkarta, en tom vägpunktstabell och knapparna Spara, Läs in, Ladda upp, Läs och Rensa](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Flygkarta → Uppdragsplanering innan någon vägpunkt lagts till. Klicka på kartan för att lägga till en.*

## Planera ett uppdrag

1. Klicka på kartan där första vägpunkten ska ligga. Första gången frågar **Ange standardvärden** efter **Standardhöjd (meter)**, **Vägpunktsradie (meter)** och **Höjdreferens**. Välj **Fortsätt**.
2. Fortsätt klicka för att lägga till vägpunkter. Dra en markör för att flytta den.
3. Justera varje vägpunkt i tabellen: **Höjd (m)**, **Referens** och **Radie (m)**. Ta bort en vägpunkt i kolumnen **Åtgärd**.
4. Kontrollera **Vägpunkter** och **Avstånd** för den totala rutten.

| Standard | Värde | Alternativ |
| --- | --- | --- |
| **Standardhöjd (meter)** | `100` | valfritt |
| **Vägpunktsradie (meter)** | `30` | valfritt |
| **Höjdreferens** | **Relativ** | **Relativ** (över hemposition), **Absolut** (över medelvattennivån), **Terräng** (över marken, kräver terrängdata i flygkontrollen) |

I tabellen förkortas referenserna till **Rel**, **Abs** och **Ter**. Vägpunkter skickas som `MAV_CMD_NAV_WAYPOINT`.

## Ladda upp till flygkontrollen

1. Under **Flygkontroller** väljer du **Ladda upp**.
2. Bekräfta **Ladda upp uppdrag**. Dialogen varnar för att det ersätter uppdraget i flygkontrollen.
3. Du ser *Uppdraget laddades upp till flygkontrollern*.

- **Läs** hämtar uppdraget som finns i flygkontrollen till planeraren.
- **Rensa** tar bort vägpunkterna från planeraren.

För att flyga uppdraget använder du **Start** på fliken **Åtgärder** i Flygkartan, eller växlar till AUTO från din sändare eller markstation.

## Spara och läsa in filer

Under **Filer**:

- **Spara** laddar ner uppdraget som `mission.waypoints`.
- **Läs in** öppnar en `.waypoints`- eller `.txt`-fil i QGC WPL-format, till exempel en som sparats från Mission Planner.

## Begränsningar

Planeraren hanterar bara vanliga vägpunkter. **Läs in** behåller varje rads position, höjd, referens och radie, men gör varje rad till en vanlig vägpunkt. Start-, landnings-, loiter- och DO-kommandon (kameratrigger, servo) behålls inte, och ett kommando utan position blir en vägpunkt vid 0, 0. För start- och landningskommandon, DO-kommandon, kartläggningsrutnät, geofence och samlingspunkter planerar och laddar du upp från Mission Planner eller QGroundControl direkt.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/mission-planner/

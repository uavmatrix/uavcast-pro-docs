# Fjärrstyrning

> Ändra flyglägen, armera eller avarmera, kör uppdrag och starta en kalibrering före flygning från Fleet Managers kontrollpanel för drönare, med säkerhetskontroller.

**Kontrollpanelen för drönare** skickar kommandon till flygkontrollen via UAVcast-Pro, över Fleet Managers krypterade anslutning. Den fungerar över vilken internetlänk drönaren har, även 4G, och kräver ingen VPN.

Öppna den med **Styrning** på ett [flottkort](https://docs.uavmatrix.com/sv/fleet-manager/fleet/), eller med **Reglage** i en drönares popup på [flottkartan](https://docs.uavmatrix.com/sv/fleet-manager/map/). På kartan har panelen även flikarna **Terminal** och **Loggar**.

![Kontrollpanelen för drönare med kolumnerna Flygläge, Uppdrag och Åtgärder för en armerad quadcopter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Kontrollpanelen för drönare för en armerad quadcopter i LOITER: Flygläge med knapparna RTL, Cirkel och Loiter, Uppdrag med ett kartläggningsuppdrag med 18 vägpunkter valt och Åtgärder med Armera och Avarmera.*

Endast **Ägare** och **Admin** kan skicka kommandon. Se [Roller och behörigheter](https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/).

> **Fjärrkommandon påverkar riktiga luftfartyg**
>
> Ett kommando från Fleet Manager påverkar luftfartyget precis som om en markstation hade skickat det. Se till att en pilot med markstation eller fjärrkontroll har kontroll över varje flygning, följ de lokala reglerna för fjärrstyrd flygning och BVLOS, och se Fleet Manager som ett verktyg för övervakning och uppdragsfördelning, inte som din enda länk.

## Rubrik

Rubriken visar drönarens status, flaggorna **ARMERAD** och **FAILSAFE**, en bricka för **GCS-failsafe**, färgväljaren för kartan (**Ändra kartfärg**, med **Återställ till auto**) och en länk till **Detaljer** på [drönarsidan](https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/).

Om GCS-failsafe är avstängd i flygkontrollen visar panelen en varning: **GCS-failsafe är inte aktiverad. Utan GCS-failsafe återvänder farkosten inte till startplatsen om den tappar anslutningen till markstationen.** Ställ in failsafe i din markstationsprogramvara (ArduPilot-parametern `FS_GCS_ENABLE`) innan du flyger bortom synhåll.

## Flygläge

Välj ett läge i listrutan, eller använd snabbknapparna **RTL**, **Cirkel** och **Loiter** (**Håll** på rovers). Varje lägesbyte kräver en bekräftelse, och ju farligare läget är, desto striktare är kontrollen:

| Bekräftelse | Lägen |
| --- | --- |
| Enkel **Byt till *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Bekräftelse med en beskrivning av vad läget gör | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Skriv lägets namn för att bekräfta | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Bekräftelsedialogen för lägesbyte som ber dig skriva LAND för att bekräfta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Bekräftelse för LAND, ett läge som måste skrivas in för att bekräftas.*

Lägeslistorna är ArduPilots (Copter, Plane, Rover och Sub). På en PX4-flygkontroll byter du läge i din markstation.

## Uppdrag

Kör [uppdrag](https://docs.uavmatrix.com/sv/fleet-manager/missions/) som sparats i din organisation:

- **Välj uppdrag** väljer ett sparat uppdrag. Räknaren visar aktuell och totala vägpunkt, till exempel `3/18`, eller **Ingen**.
- **Starta** läser först uppdraget i drönaren och jämför det med det du valde. Om de skiljer sig visar **Uppdraget är inte inläst i drönaren** knappen **Ladda upp och starta**.
- **Stoppa**, **Läs** (hämtar uppdraget från drönaren) och **Rensa**.

Varje åtgärd kräver en bekräftelse.

## Åtgärder

- **Armera** och **Avarmera**. Dialogen för armering säger **Det här armerar drönaren. Kontrollera att alla personer är på säkert avstånd från propellrarna innan du armerar.** Bocka i **Tvinga armering (hoppa över förarmeringskontrollerna)** bara på provbänken: då hoppar den över kontrollerna som stoppar en osäker start.
- **Välj åtgärd... → Kalibrering före flygning** kalibrerar gyroskopet och nivellerar accelerometern. Håll farkosten helt stilla på en jämn yta och välj sedan **Starta kalibrering**.

![Dialogen för armering med varning om propellrarna och kryssrutan Tvinga armering](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialogen för armering med varningen om propellrarna och kryssrutan Tvinga armering (hoppa över förarmeringskontrollerna) avbockad.*

Armering, avarmering och kalibrering före flygning kräver UAVcast-Pro **6.3.0_rc13** eller senare i drönaren. På äldre versioner visar panelen **UAVcast måste uppgraderas**. Se [Uppdatering](https://docs.uavmatrix.com/sv/get-started/updating/).

## När ett kommando inte går igenom

- Drönaren måste vara online. Kommandon till en drönare som är offline misslyckas.
- Fleet Manager väntar på att drönaren bekräftar varje kommando. Om flygkontrollen vägrar, till exempel vid armering med underkända förarmeringskontroller, visas felet i panelen och bland drönarens statusmeddelanden.
- Meddelanden från flygkontrollen (fel vid förarmering, lägesbyten) visas i drönarens popup på kartan och på fliken [Loggar](https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/#logs).

För små skärmar, se [Lite-vyn](https://docs.uavmatrix.com/sv/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-control/

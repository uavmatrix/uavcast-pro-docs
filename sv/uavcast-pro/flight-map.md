# Flygkarta

> Följ din drönare live på UAVcast-Pro Flygkarta med cockpit-HUD, videofönster, armering och avarmering, flyglägen, RTL, loiter, GCS-failsafe och meddelanden från flygkontrollen.

Flygkartan är en webbaserad markstation som är inbyggd i UAVcast-Pro. Den visar drönaren på en karta med dess spår, det aktiva uppdraget och hempositionen, en cockpit-HUD, direktvideo och flygkontrollens meddelanden. Du kan armera och avarmera, ändra flygläge, starta ett uppdrag och utlösa RTL eller loiter, allt bakom bekräftelsedialoger. Öppna **Flygkarta → Kartvy**.

Den är gjord för övervakning och enkla kommandon från vilken telefon, surfplatta eller bärbar dator som helst. För fullständig uppdragsplanering och parameterarbete använder du fortfarande Mission Planner eller QGroundControl vid sidan om.

![Flygkarta med kartan, cockpit-HUD till höger och fliken Status med kort för länk, batteri, flygkontroll, telemetri, GPS och attityd](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Flygkarta → Kartvy på en bänkenhet utan GPS-fix, så kartan visar ingen drönarposition.*

## Layout

- **Karta** (vänster): drönaren med kurs, spår, hemmarkör och uppdrag. **Sats** visar antalet satelliter, och **Automatisk panorering** håller drönaren i mitten. Byt lager med lagerknappen (**Gatukarta**, **Satellit** och andra). Har drönaren ingen fix ser du **Ingen GPS-låsning**: *Minst 4 satelliter krävs*.
- **Översta fältet**: knapparna för **Inspelning** (**Telemetri**, **KAM 1**, **KAM 2**), ledigt utrymme för inspelning, telemetrins uppdateringshastighet (**1 Hz** till **10 Hz**), den aktuella datahastigheten och en knapp som öppnar kartan i ett eget fönster.
- **Cockpit** (höger): en attityd-HUD med hastighets- och höjdband, aktuellt flygläge, armeringsstatus, batterispänning och det senaste PreArm-meddelandet.
- **Sidoflikar**: **Status**, **Mätare**, **Åtgärder**, **Meddelanden** och **Inspelningar**. Dra i panelens kant för att ändra storlek; dubbelklicka på handtaget för att återställa.
- **Videofönster**: ett per aktiv kameraström. Dra, maximera, minimera eller dölj dem. Dolda fönster fästs som flikar längst ned på kartan.

Det översta fältet på alla sidor visar också **FC ansluten**, **Armerad** eller **Avarmerad**, farkosttyp, flygläge och **GCS-failsafe aktiverad** eller **GCS-failsafe inaktiverad**.

## Armera och avarmera

1. Öppna fliken **Åtgärder**, eller använd armeringsknappen under cockpiten.
2. Välj **Armera**. Dialogen varnar: *Propellrarna kan börja snurra. Se till att ingen är nära drönaren och att området runt den är fritt.*
3. Bekräfta med **Armera**.

Flygkontrollens egna kontroller före armering avgör fortfarande. Vägrar den ser du *Drönaren vägrade att armera. Kontrollera PreArm-meddelandet på skärmen.* Orsaken visas under cockpiten och i **Meddelanden**.

**Avarmera** stoppar motorerna direkt. Flygkontrollen vägrar det medan drönaren flyger.

## Ändra flygläge

Välj ett läge i kontrollen för flygläge. Listan följer farkosttypen (Copter, Plane, Rover, Sub) och är grupperad i **Säkra lägen** (positionshållning och stabilisering), **Navigering** (autonoma lägen) och **Avancerat** (manuella lägen och nödlägen). Lägen med högre risk är märkta med en varningsikon och kräver bekräftelse innan kommandot skickas.

## Fliken Åtgärder

| Grupp | Knappar | Vad som händer |
| --- | --- | --- |
| **Uppdrag** | **Läs**, **Dölj**, **Start**, **Rensa** | **Läs** laddar uppdraget från flygkontrollen till kartan. **Start** startar det (med bekräftelse). **Rensa** tar bort uppdraget från flygkontrollen och väntar på dess bekräftelse. |
| **Lägen** | **Loiter obegr.**, **RTL** | Snabba lägesbyten. |
| **Före flygning** | **Kalibrering före flygning**, **Läs in uppdrag**, **Rensa uppdrag** | Kalibrering kör flygkontrollens markkalibrering (gyro, barometer). Endast på marken. |
| **Nödkommandon** | **Återvänd till start**, **Loiter obegränsad** | Bakom en bekräftelse. RTL återvänder och landar eller loiterar enligt flygkontrollens inställningar. Loiter obegränsad cirklar över den aktuella positionen. |
| **Failsafe** | Reglaget **GCS-failsafe** | Skriver `FS_GCS_ENABLE` (Copter) och `FS_GCS_ENABL` (Plane) till flygkontrollen. |

> **Slå på GCS-failsafe för flygningar över mobilnät**
>
> GCS-failsafe utlöses när flygkontrollen slutar ta emot MAVLink-heartbeats från en markstation. Över 4G/LTE kan länken brytas när som helst. Ställ in vad failsafe gör (`FS_GCS_ENABLE`-åtgärden, `FS_GCS_TIMEOUT`) i din markstation innan du förlitar dig på den.

Användare med endast läsåtkomst ser fliken Åtgärder men kan inte använda den (*Användare med endast läsåtkomst kan inte styra drönaren*).

## Meddelanden

**Meddelanden** listar varje textmeddelande från flygkontrollen. **Aktiva larm** visar de aktuella problemen, till exempel PreArm-fel, skilt från **Meddelandelogg**. Slå på **Endast problem** för att dölja rutinmeddelanden, och **Rensa loggen** för att börja om. Fliken visar en bricka med antalet aktiva larm.

## Flikarna Status och Mätare

- **Status**: kort för **LÄNK** (paketförlust, ansluten), **FLYGKONTROLL** (armerad, läge, farkost), telemetrins datahastighet, position, **GPS** (låsning, satelliter, **HÖJD (AGL)**, **HÖJD (AMSL)**) och **BATTERI**.
- **Mätare**: runda instrument för samma data.

AGL är höjden över startpunkten. AMSL är höjden över medelvattennivån.

## Kartinställningar

| Inställning | Vad den gör |
| --- | --- |
| **Automatisk panorering** | Håller drönaren i mitten av kartan. |
| **Visa luftfartygets kurs** | Ritar en kurslinje från drönaren. |
| **Spårlängd** | Antal punkter som sparas i flygspåret. |
| **Spårfärg** | Färgen på spåret. **Rensa flygspår** tar bort det. |
| **Visa avstånd från hem** | Visar avståndet till hemmarkören. |
| **Återställ till standard** | Återställer alla kartinställningar. |

## Egna fönster

- **Flygkartefönster**: knappen längst till höger i det översta fältet öppnar bara kartan i ett eget fönster (`/flightmapwindow`), anpassat för en andra bildskärm.
- **HUD-fönster**: från cockpiten öppnar du HUD:en i ett eget fönster (`/hud`).

![Cockpit-HUD med attitydindikator, hastighets- och höjdband, kurs och flygläge](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Cockpit-HUD:en på /hud. Horisonten är upp och ner här eftersom bänkenhetens flygkontroll sitter monterad upp och ner.*

## Uppdateringshastighet för telemetri

Hastighetsväljaren i det översta fältet (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) styr hur ofta UAVcast-Pro skickar telemetri till webbläsaren. Den ändrar inte vad dina markstationer får. Använd en låg hastighet över en långsam anslutning till webbgränssnittet.

## Relaterat

- [Fliken Uppdragsplanering](https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/mission-planner/)
- [Radio (RC-kanaler)](https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/radio/)
- [MAVLink-inspektör](https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/inspector/)
- [Flyganalys](https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/flight-analytics/)
- [Inspelningar och flyggranskning](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/

# Enkel vy

> Enkel vy är Fleet Managers kontrollskärm för telefonen: flottlista, batteri, GPS och höjd i realtid, flyglägen samt starta, pausa och RTL för uppdrag.

**Lite Control** är en telefonvänlig version av Fleet Manager för användning i fält: stora knappar, bara det viktigaste och uppdateringar i realtid över telefonens mobildata.

## Öppna enkel vy

Logga in i Fleet Manager på telefonen, öppna menyn och välj **Flotta → Enkel vy**. Du kan också gå direkt till `https://fleet-manager.uavmatrix.com/lite`. Lägg till sidan på hemskärmen för åtkomst med ett tryck.

## Flottlista

Listan visar varje drönare med dess status och batteri (orange under 40 %, röd under 20 %), indikatorn **Liveuppdateringar är aktiva** och antalet **n online / n totalt**. Tryck på en drönare för att öppna dess kontrollskärm.

![Enkel vy med flottlistan på en telefon med flera drönare, status och batteri](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Enkel vy på en telefon, 390 × 844: flottlista med 33 online / 46 totalt, flygläge och batteri per drönare.*

## Drönarens skärm

- Bannerna **Farkosten är armerad** och **Failsafe aktiv**.
- Korten för **Batteri**, **GPS**, **Höjd** och **Fart**.
- **Enhets-ID**, **Organisation**, **Position** och **Visa alla detaljer** (öppnar hela drönarsidan).

![Enkel vys drönarskärm med banner för armerad, statuskort och kontrollknappar](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Enkel vy för en armerad drönare i AUTO: bannern Farkosten är armerad, korten för Batteri, GPS, Höjd och Fart samt läges- och uppdragskontrollerna.*

### Säkerhetsstatus

Enkel vy visar **ARMERAD** (*Motorerna är aktiva – var försiktig*) eller **AVARMERAD** (*Säkert att närma sig*), men har ingen knapp för att armera eller avarmera: **Av säkerhetsskäl bör armering/avarmering göras via din markstation (QGC, Mission Planner).**

### Flygläge (Ägare och Admin)

**Snabbval** visar de lägen du använder mest för fordonstypen, **Alla lägen** hela listan. Säkra lägen växlar efter en enkel bekräftelse. Navigerings- och riskfyllda lägen frågar **Byt till *MODE*?** med en starkare kontroll, precis som i [kontrollpanelen](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-control/#flight-mode).

### Uppdragskontroll (Ägare och Admin)

För ett uppdrag som redan finns på drönaren:

- **Starta** / **Återuppta**, **Pausa**, **RTL** och **Stoppa**, var och en med en bekräftelse. Rovers använder HOLD i stället för LOITER för att pausa och stoppa.
- **Hoppa till vägpunkt**: välj numret med − och +, och tryck sedan på **Hoppa till WP n**. **Just nu vid vägpunkt n** visar förloppet.
- **Uppdatera uppdragsdata** läser in uppdraget från drönaren på nytt.

Om drönaren inte har något uppdrag ser du **Inget uppdrag inläst**. Ladda upp ett från [Uppdrag](https://docs.uavmatrix.com/sv/fleet-manager/missions/) på en dator först.

Source: https://docs.uavmatrix.com/sv/fleet-manager/lite-view/

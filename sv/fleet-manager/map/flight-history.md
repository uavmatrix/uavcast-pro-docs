# Flyghistorik

> Spela upp en drönares inspelade flygning på Fleet Manager-kartan, läs varaktighet, maxhöjd och maxfart, spara namngivna flygningar och ställ in hur länge telemetrin sparas.

Fleet Manager spelar in varje drönares telemetri en gång per sekund medan den är ansluten: position, höjd, fart, kurs, batteri, flygläge, armeringsläge och GPS. **Flyghistorik** spelar upp inspelningen på kartan.

## Öppna en drönares historik

På **Flottkarta** väljer du drönarens markör och sedan **Historik** i popupen. Sidopanelen ***namn* - Flyghistorik** öppnas längst ner på kartan.

![Sidopanelen för flyghistorik under kartan med en sessionsväljare, uppspelningsknappar, statistik och en uppspelad flygbana](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Flyghistorik för en inspektionsdrönare: den sparade flygningen Turbine blade inspection vald, uppspelning i 4x och värdena Duration, Max Alt, Max Speed och Batteri, snitt.*

## Välj en session

**Välj flygsession** visar:

1. **Sparade flygningar** först (med en bokmärkesikon), de som ditt team har namngett.
2. Sedan en post per **dag** med inspelad telemetri, för de senaste 30 dagarna.

En dag samlar all telemetri från det datumet, så flera flygningar samma dag visas som en session. Spara den del du vill ha kvar som en namngiven flygning för att snabbt hitta den igen.

## Spela upp

- Spela och pausa, hoppa bakåt eller framåt med 5 % av sessionen, eller hoppa till början eller slutet. Dra i tidslinjen för att söka.
- Hastigheter: **0.5x**, **1x** (realtid), **2x**, **4x**, **8x**, **10x** och **20x**.
- Tangentbord: **Mellanslag** spelar/pausar, **←** / **→** steg, **Esc** stänger.

På kartan avgränsar en grön markör **Start** och en röd markör **Slut** flygningen. Den del som redan spelats upp ritas i cyan, resten streckad i grått, och en drönarikon med sin höjd som etikett rör sig längs banan.

Statistikpanelen visar **Varaktighet**, **Maxhöjd**, **Maxfart** och **Batteri, snitt**, och **Aktuell position** visar **Höjd**, **Fart**, **Kurs** och **Läge** vid uppspelningspunkten.

## Spara, byt namn på och ta bort flygningar

Ägare och admins kan spara, byta namn på och ta bort namngivna flygningar. Betraktare kan spela upp dem.

- **Spara och namnge flygningen** sparar det aktuella tidsintervallet under ett namn (upp till 100 tecken), till exempel ”Kartläggning över Fält A”. Två sparade flygningar kan inte överlappa: **Det finns redan en sparad session för det här tidsintervallet**.
- **Byt namn på flygningen** ändrar namnet.
- **Ta bort sparad flygning** tar bort bara namnet. **Ta bort sparad flygning?** förklarar att själva telemetrin inte tas bort.

## Hur länge historiken sparas

Ägare och admins anger lagringstiden per organisation under **Inställningar → Historik** (**Telemetrihistorik**):

- **Lagringstid:** 7, 14, 30, 60 eller 90 dagar, **6 månader** eller **1 år**. Standardvärdet och maxvärdet är 1 år.
- **Gallra nu** tar bort data som är äldre än 7, 14, 30, 60 eller 90 dagar direkt (standard 30), efter bekräftelsen **Gallra gammal historik**.
- **Ta bort drönarhistorik** (papperskorgsikonen per drönare) eller **Markera alla** → **Ta bort markerade (n)** rensar historiken för valda drönare.
- Korten visar **Använt lagringsutrymme**, **Poster totalt** och **Lagringstid**.

Fleet Manager tar bort data som är äldre än lagringstiden en gång om dagen. Äldre data komprimeras efter 7 dagar, så ett år med historik för en stor flotta är fortfarande hanterbart.

![Fliken Historik under Inställningar med lagringstidsväljaren, gallringsalternativ och listan över historik per drönare](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Inställningar → Historik för en organisation med 46 drönare: Använt lagringsutrymme, Poster totalt, Lagringstid 90 dagar och listan per drönare med Ta bort-knappar.*

> **Ingen loggexport**
>
> Fleet Manager exporterar inte flyghistoriken som en fil, och lagrar inte video eller flygkontrollens loggar (`.tlog`, DataFlash). Spara dem från din markstationsprogramvara eller från flygkontrollens SD-kort. För videoinspelningar på drönaren, se [Inspelningar och flyggranskning](https://docs.uavmatrix.com/sv/guides/recording-flight-review/).

Om du tar bort en drönare raderas hela dess historik, inklusive sparade flygningar. Se [Parkoppla om, ta bort eller flytta en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/sv/fleet-manager/map/flight-history/

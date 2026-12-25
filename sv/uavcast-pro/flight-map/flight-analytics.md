# Flyganalys

> Visa live-MAVLink-telemetri eller en inspelad .tlog-fil i diagram i UAVcast-Pro Flyganalys. Välj upp till 10 parametrar, jämför dem över tid och granska en flygning på drönaren.

Flyganalys visar MAVLink-värden över tid, antingen live från flygkontrollen eller från en inspelad `.tlog`-fil. Använd den för att kontrollera vibrationer, batterispänningsfall, höjdhållning eller signalvärden utan att kopiera loggar till en dator. Öppna **Flygkarta → Flyganalys**.

![Fliken Flyganalys med Ingen loggfil inläst, knappen Öppna loggfil, reglaget Live och panelen Parametrar](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Flyganalys innan en logg är inläst. Knappen Öppna loggfil läser in en .tlog.*

## Visa live-telemetri i diagram

1. Välj **Live**. Parameterlistan fylls på när meddelanden kommer in. Står den kvar på *Väntar på MAVLink-data* ansluter du flygkontrollen först.
2. Sök i **Parametrar** och bocka i de värden du vill visa. Du kan visa upp till **10** åt gången.
3. Slå på **Samla data** för att spara alla punkter (*Lagrar alla datapunkter*). Av visar diagrammet ett rullande fönster (*Senaste … punkterna*).

## Analysera en inspelad logg

1. Välj **Öppna loggfil**.
2. I **Markera loggfil** väljer du en inspelad `.tlog`. Telemetriloggar kommer från [Inspelningar](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/) (som standard en per armerad flygning).
3. Bocka i parametrar som ska visas. **Varaktighet** och antalet **Parametrar** i filen visas överst.

**Rensa alla** tar bort alla visade parametrar.

## Var loggarna kommer ifrån

Telemetrin loggas på drönaren enligt **Spela in telemetri** under **Kamera → Inspelningar → Inställningar**: **Medan armerad** (standard), **Alltid när ansluten** eller **Av**. Samma `.tlog`-filer öppnas i Mission Planner, MAVExplorer och UAV Log Viewer.

Flygkartans sidoflik **Inspelningar** listar samma telemetriloggar med **Meddelanden**, **Max höjd** och **Avstånd**, och låter dig **Ladda ner .tlog**, **Ta bort** eller **Spela upp** en logg. Uppspelningen strömmar den inspelade telemetrin till kartan som om drönaren flög.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/flight-analytics/

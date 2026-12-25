# Flyanalyse

> Tegn live MAVLink-telemetri eller en innspilt .tlog-fil i Flyanalyse i UAVcast-Pro. Velg opptil 10 parametere, sammenlign dem over tid og gå gjennom en flyging på dronen.

Flyanalyse plotter MAVLink-verdier over tid, enten live fra flykontrolleren eller fra en innspilt `.tlog`-fil. Bruk den til å sjekke vibrasjon, batterispenningsfall, høydeholding eller signalverdier uten å kopiere logger til en PC. Åpne **Flykart → Flyanalyse**.

![Fanen Flyanalyse med Ingen loggfil lastet, knappen Åpne loggfil, bryteren LIVE og panelet Parametere](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Flyanalyse før en logg er lastet inn. Åpne loggfil laster inn en .tlog.*

## Plott live telemetri

1. Velg **LIVE**. Parameterlisten fylles etter hvert som meldingene kommer. Hvis den står på *Venter på MAVLink-data*, koble til flykontrolleren først.
2. Søk i **Parametere** og kryss av verdiene du vil plotte. Du kan plotte opptil **10** om gangen.
3. Slå på **Samle data** for å beholde hvert punkt (*Lagrer alle datapunkter*). Når den er av, viser diagrammet et glidende vindu (*Siste … punkter*).

## Analyser en innspilt logg

1. Velg **Åpne loggfil**.
2. I **Velg loggfil** velger du en innspilt `.tlog`. Telemetriloggene kommer fra [Opptak](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/) (som standard én per armert flyging).
3. Kryss av parametere du vil plotte. **Varighet** og antall **Parametere** i filen vises øverst.

**Fjern alle** fjerner alle plottede parametere.

## Hvor loggene kommer fra

Telemetri logges på dronen i henhold til **Ta opp telemetri** under **Kamera → Opptak → Innstillinger**: **Når armert** (standard), **Alltid når tilkoblet** eller **Av**. Disse `.tlog`-filene åpnes også i Mission Planner, MAVExplorer og UAV Log Viewer.

Sidefanen **Opptak** i Flykart viser de samme telemetriloggene med **Meldinger**, **Maks høyde** og **Avstand**, og lar deg **Last ned .tlog**, **Slett** eller **Spill av** en logg. Avspilling sender den innspilte telemetrien til kartet, som om dronen fløy.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/flight-analytics/

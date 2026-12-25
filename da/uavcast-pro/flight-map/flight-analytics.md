# Flyanalyse

> Tegn live MAVLink-telemetri eller en optaget .tlog-fil i UAVcast-Pro Flyanalyse. Vælg op til 10 parametre, sammenlign dem over tid og gennemgå en flyvning på dronen.

Flyanalyse tegner MAVLink-værdier over tid, enten live fra flycontrolleren eller fra en optaget `.tlog`-fil. Brug den til at tjekke vibrationer, batteriets spændingsfald under belastning, højdefastholdelse eller signalværdier uden at kopiere logs til en pc. Åbn **Flykort → Flyanalyse**.

![Fanen Flyanalyse med Ingen logfil indlæst, knappen Åbn logfil, kontakten Live og panelet Parametre](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Flyanalyse, før en log er indlæst. Åbn logfil indlæser en .tlog.*

## Vis live telemetri

1. Vælg **Live**. Parameterlisten fyldes, efterhånden som beskeder kommer ind. Bliver den stående ved *Venter på MAVLink-data*, skal du først forbinde flycontrolleren.
2. Søg i **Parametre**, og markér de værdier, der skal vises. Du kan vise op til **10** ad gangen.
3. Slå **Akkumulér data** til for at gemme hvert punkt (*Gemmer alle datapunkter*). Er den slået fra, viser grafen et glidende vindue (*Seneste … punkter*).

## Analysér en optaget log

1. Vælg **Åbn logfil**.
2. Under **Vælg logfil** vælger du en optaget `.tlog`. Telemetrilogs kommer fra [Optagelser](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/) (som standard én pr. armeret flyvning).
3. Markér parametre for at vise dem. **Varighed** og antallet af **Parametre** i filen vises øverst.

**Ryd alle** fjerner alle viste parametre.

## Hvor logs kommer fra

Telemetri logges på dronen efter **Optag telemetri** under **Kamera → Optagelser → Indstillinger**: **Mens armeret** (standard), **Altid, mens der er forbindelse** eller **Fra**. De samme `.tlog`-filer kan åbnes i Mission Planner, MAVExplorer og UAV Log Viewer.

Sidefanen **Optagelser** på flykortet viser de samme telemetrilogs med **Meddelelser**, **Maks. højde** og **Afstand**, og du kan **Hent .tlog**, **Slet** eller **Afspil** en log. Afspilning sender den optagede telemetri til kortet, som om dronen fløj.

Source: https://docs.uavmatrix.com/da/uavcast-pro/flight-map/flight-analytics/

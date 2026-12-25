# Datastrømme

> Opret UAVcast-Pro-datastrømme med diagrammer, målere og fliser for ethvert MAVLink-felt eller NAMED_VALUE_FLOAT-sensorværdi, med grænseværdier, historik og import og eksport af JSON.

Med Datastrømme kan du bygge dine egne live-telemetridashboards. Tilføj numeriske fliser, linjediagrammer, målere, søjler og statuslamper, og bind hver af dem til en MAVLink-værdi, som flycontrolleren sender, eller til et `NAMED_VALUE_FLOAT`-signal fra en sensor eller en [injektor](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/injectors/). Dashboards gemmes på dronen, så alle, der åbner webgrænsefladen, ser de samme dashboards. Åbn **Datastrømme** i sidepanelet.

Typiske anvendelser: en skærm til nyttelastoperatøren med sensoraflæsninger, et LTE-panel med RSRP og SINR eller et batteri- og strømpanel til lange flyvninger.

![Siden Datastrømme med Ingen dashboards endnu og knappen Opret dashboard](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Datastrømme før det første dashboard: Opret dashboard starter et.*

## Opret et dashboard

1. Vælg **Opret dashboard** (eller **Nyt dashboard**, hvis du allerede har et), giv det et **Navn**, og vælg **Opret**.
2. Vælg **Redigér** for at gå i redigeringstilstand, og vælg derefter **Tilføj widget** og en type.
3. Under fanen **Kilde** søger du efter et signal og vælger det. En grøn prik betyder, at der kommer prøver ind.
4. Angiv titel, enheder og decimaler under **Visning**, grænser og farvetærskler under **Interval**, og diagramindstillinger under **Diagram**. Vælg **Gem**.
5. Træk og ændr størrelse på widgets, og vælg **Færdig**.

Kun administratorer kan oprette og redigere dashboards. Brugere med kun visning kan se dem.

## Widgettyper

| Type | Viser |
| --- | --- |
| **Numerisk flise** | Den aktuelle værdi, stor, med eventuelt præfiks og suffiks. |
| **Sparkline** | En lille trendlinje under værdien. |
| **Linjediagram** | Et eller flere signaler over et tidsvindue. |
| **Måler** | Værdien på en rund skala med farvede tærskler. |
| **Søjleindikator** | Værdien som en søjle mellem minimum og maksimum. |
| **Status** | En farvet tilstand ud fra tærskler, for eksempel OK / advarsel / alarm. |
| **Tabel med navngivne værdier** | Alle `NAMED_VALUE_FLOAT`-signaler med **Værdi**, **Alder** og **Kilde**. **Filter** accepterer en del af et navn eller et `*.glob`-mønster. |

En widget viser **Forældet**, når der ikke er kommet en prøve i 5 sekunder, og *Ingen samples endnu*, når signalet aldrig er set.

## Signaler

- **MAVLink-felter**: Alle numeriske felter, som flycontrolleren sender (attitude, VFR HUD, batteri, GPS, hjemmeposition, RTK, failsafe, heartbeat og statusværdier), vises automatisk med letlæselige navne og enheder, hvor de er kendt.
- **Navngivne værdier**: `NAMED_VALUE_FLOAT`-signaler, vist som `NAME@sysid:compid`, for eksempel `LTE_RSRP@1:194`.

Du kan skrive et signal, der ikke sender endnu, og trykke på Enter for at tilføje det. Så kan du bygge dashboardet, før du har forbundet sensoren. Brug blyantsikonet på en valgt kilde for at give den et visningsnavn.

## Diagramindstillinger

| Indstilling | Værdier |
| --- | --- |
| **Vindue** | **1 min**, **5 min**, **15 min**, **1 time** eller **Brugerdefineret (sekunder)** |
| **Kurve** | **Lineær**, **Glat (monoton)**, **Trin**, **Trin før**, **Trin efter**, **Basis-spline** |
| Andet | **Vis forklaring**, **Vis gitter**, **Linjebredde**, **Områdefyldning**, **Vis datapunkter**, **Tærskelreferencelinjer**, **Y-aksemærkat** |

## Historik

UAVcast-Pro gemmer en kort historik for hvert signal på dronen (op til 3600 prøver pr. signal, cirka én time ved 1 Hz), så diagrammerne er fyldt op, så snart du åbner et dashboard, også efter en opdatering af siden.

## Del dashboards

- **Eksportér JSON** kopierer dashboardet til udklipsholderen.
- **Importér JSON** opretter et dashboard fra indsat JSON. Brug den til at kopiere et dashboard over til en anden drone.
- **Dupliker** og **Omdøb** findes i værktøjslinjen; **Slet** fjerner et dashboard og dets widgets.
- **Fuld skærm** skjuler resten af grænsefladen, så du kan bruge en dedikeret skærm.

Source: https://docs.uavmatrix.com/da/uavcast-pro/data-streams/

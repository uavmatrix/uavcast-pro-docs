# Datastrømmer

> Lag UAVcast-Pro-datastrømmer med diagrammer, målere og fliser for alle MAVLink-felt eller NAMED_VALUE_FLOAT-sensorverdier, med terskler, historikk og import og eksport av JSON.

Med datastrømmer kan du lage egne live telemetridashbord. Legg til numeriske fliser, linjediagrammer, målere, søyler og statuslamper, og knytt hver av dem til en MAVLink-verdi som flykontrolleren sender, eller til et `NAMED_VALUE_FLOAT`-signal fra en sensor eller en [injektor](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/injectors/). Dashbordene lagres på dronen, så alle som åpner nettgrensesnittet ser de samme dashbordene. Åpne **Datastrømmer** i sidepanelet.

Typiske bruksområder: en nyttelastoperatørs skjerm med sensoravlesninger, et panel for LTE-forbindelsen med RSRP og SINR, eller et dashbord for batteri og strøm på lange flyvninger.

![Siden for datastrømmer med Ingen dashbord ennå og knappen Opprett dashbord](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Datastrømmer før det første dashbordet: Opprett dashbord lager ett.*

## Lag et dashbord

1. Velg **Opprett dashbord** (eller **Nytt dashbord** hvis du allerede har ett), gi det et **Navn**, og velg **Opprett**.
2. Velg **Rediger** for å gå inn i redigeringsmodus. Velg deretter **Legg til widget** og en type.
3. På fanen **Kilde** søker du etter et signal og velger det. En grønn prikk betyr at prøver kommer inn.
4. Sett tittel, enheter og desimaler under **Visning**, grenser og fargeterskler under **Område**, og alternativer for diagrammet under **Diagram**. Velg **Lagre**.
5. Dra og endre størrelse på widgetene, og velg **Ferdig**.

Bare administratorer kan lage og redigere dashbord. Brukere med kun lesetilgang kan se dem.

## Widgettyper

| Type | Viser |
| --- | --- |
| **Numerisk flis** | Gjeldende verdi, stor, med valgfritt prefiks og suffiks. |
| **Sparkline** | En liten trendlinje under verdien. |
| **Linjediagram** | Ett eller flere signaler over et tidsvindu. |
| **Måler** | Verdien på en rund skala med fargede terskler. |
| **Stolpeindikator** | Verdien som en stolpe mellom minimum og maksimum. |
| **Status** | En fargetilstand fra terskler, for eksempel OK / advarsel / alarm. |
| **Tabell over navngitte verdier** | Alle `NAMED_VALUE_FLOAT`-signaler med **Verdi**, **Alder** og **Kilde**. **Filter** godtar en delstreng eller et `*.glob`-mønster. |

En widget viser **Utdatert** når ingen prøve har kommet på 5 sekunder, og *Ingen prøver ennå* når signalet aldri er sett.

## Signaler

- **MAVLink-felt**: alle numeriske felt som flykontrolleren sender (holdning, VFR HUD, batteri, GPS, hjemposisjon, RTK, failsafe, heartbeat og statusverdier) vises automatisk, med lesbare navn og enheter der de er kjent.
- **Navngitte verdier**: `NAMED_VALUE_FLOAT`-signaler, vist som `NAME@sysid:compid`, for eksempel `LTE_RSRP@1:194`.

Du kan skrive inn et signal som ikke sender ennå og trykke Enter for å legge det til. Da kan du bygge dashbordet før du kobler opp sensoren. Bruk blyantikonet på en valgt kilde for å gi den et visningsnavn.

## Diagramvalg

| Alternativ | Verdier |
| --- | --- |
| **Vindu** | **1 min**, **5 min**, **15 min**, **1 time** eller **Egendefinert (sekunder)** |
| **Kurve** | **Lineær**, **Glatt (monoton)**, **Trinn**, **Trinn før**, **Trinn etter** eller **Basisspline** |
| Annet | **Vis forklaring**, **Vis rutenett**, **Linjebredde**, **Områdefylling**, **Vis datapunkter**, **Referanselinjer for terskler**, **Etikett for y-akse** |

## Historikk

UAVcast-Pro lagrer en kort historikk for hvert signal på dronen (opptil 3600 prøver per signal, omtrent én time ved 1 Hz). Diagrammene er derfor fylt så snart du åpner et dashbord, også etter en oppdatering av siden.

## Del dashbord

- **Eksporter JSON** kopierer dashbordet til utklippstavlen.
- **Importer JSON** lager et dashbord fra JSON du limer inn. Bruk den til å kopiere et dashbord til en annen drone.
- **Dupliser** og **Gi nytt navn** finnes på verktøylinjen. **Slett** fjerner et dashbord og widgetene.
- **Fullskjerm** skjuler resten av grensesnittet, for en egen skjerm.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/data-streams/

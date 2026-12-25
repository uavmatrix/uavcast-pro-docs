# Dataströmmar

> Skapa paneler i UAVcast-Pro Data Streams med diagram, mätare och rutor för valfritt MAVLink-fält eller NAMED_VALUE_FLOAT-sensorvärde, med gränsvärden, historik och import och export av JSON.

Dataströmmar låter dig bygga egna livepaneler för telemetri. Lägg till sifferrutor, linjediagram, mätare, staplar och statuslampor, och koppla var och en till valfritt MAVLink-värde som flygkontrollen skickar, eller till en `NAMED_VALUE_FLOAT`-signal från en sensor eller en [injektor](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/injectors/). Paneler lagras på drönaren, så alla som öppnar webbgränssnittet ser samma paneler. Öppna **Dataströmmar** i sidofältet.

Typiska användningsområden: en skärm för nyttolastoperatören med sensoravläsningar, en panel för LTE-länken med RSRP och SINR, eller en panel för batteri och ström vid långa flygningar.

![Sidan Dataströmmar med Inga paneler ännu och knappen Skapa panel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Dataströmmar före den första panelen: Skapa panel startar en.*

## Skapa en panel

1. Välj **Skapa panel** (eller **Ny panel** om du redan har en), ge den ett **Namn** och välj **Skapa**.
2. Välj **Redigera** för att gå in i redigeringsläget. Välj sedan **Lägg till widget** och välj en typ.
3. På fliken **Källa** söker du efter en signal och väljer den. En grön prick betyder att mätvärden kommer in.
4. Ange titel, enheter och decimaler under **Visning**, gränser och färgtrösklar under **Intervall** och diagramalternativ under **Diagram**. Välj **Spara**.
5. Dra och ändra storlek på widgetarna och välj sedan **Klar**.

Bara administratörer kan skapa och redigera paneler. Användare med endast läsning kan se dem.

## Widgettyper

| Typ | Visar |
| --- | --- |
| **Sifferruta** | Det aktuella värdet, stort, med valfritt prefix och suffix. |
| **Sparkline** | En liten trendlinje under värdet. |
| **Linjediagram** | En eller flera signaler över ett tidsfönster. |
| **Mätare** | Värdet på en rund skala med färgade gränsvärden. |
| **Stapelindikator** | Värdet som en stapel mellan min och max. |
| **Status** | Ett färgat tillstånd utifrån gränsvärden, till exempel OK / varning / larm. |
| **Tabell med namngivna värden** | Alla `NAMED_VALUE_FLOAT`-signaler med **Värde**, **Ålder** och **Käll**. **Filter** accepterar en delsträng eller ett `*.glob`-mönster. |

En widget visar **Inaktuell** när inget mätvärde har kommit på 5 sekunder, och *Inga mätvärden ännu* när signalen aldrig har setts.

## Signaler

- **MAVLink-fält**: varje numeriskt fält som flygkontrollen skickar (attityd, VFR HUD, batteri, GPS, hemposition, RTK, failsafe, heartbeat och statusvärden) visas automatiskt, med läsbara namn och enheter där de är kända.
- **Namngivna värden**: `NAMED_VALUE_FLOAT`-signaler, visade som `NAME@sysid:compid`, till exempel `LTE_RSRP@1:194`.

Du kan skriva in en signal som ännu inte skickar och trycka på Enter för att lägga till den. Då kan du bygga panelen innan du kopplar in sensorn. Använd pennikonen på en vald källa för att ge den ett visningsnamn.

## Diagramalternativ

| Alternativ | Värden |
| --- | --- |
| **Fönster** | **1 min**, **5 min**, **15 min**, **1 timme** eller **Anpassad (sekunder)** |
| **Kurva** | **Linjär**, **Mjuk (monoton)**, **Steg**, **Steg före**, **Steg efter** eller **Basspline** |
| Övrigt | **Visa förklaring**, **Visa rutnät**, **Linjebredd**, **Ytfyllnad**, **Visa datapunkter**, **Referenslinjer för gränsvärden** och **Y-axelns etikett** |

## Historik

UAVcast-Pro sparar en kort historik för varje signal på drönaren (upp till 3600 mätvärden per signal, cirka en timme vid 1 Hz). Därför är diagrammen fyllda så snart du öppnar en panel, även efter en uppdatering av sidan.

## Dela paneler

- **Exportera JSON** kopierar panelen till urklipp.
- **Importera JSON** skapar en panel från klistrad JSON. Använd den för att kopiera en panel till en annan drönare.
- **Duplicera** och **Byt namn** finns i verktygsraden. **Ta bort** tar bort en panel och dess widgetar.
- **Helskärm** döljer resten av gränssnittet, för en dedikerad bildskärm.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/data-streams/

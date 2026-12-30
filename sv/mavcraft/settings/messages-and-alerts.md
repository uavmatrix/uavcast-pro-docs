# Meddelanden och larm

> Välj vilka meddelanden som visas i MavCraft GCS, hur länge de stannar och vad som läses upp. Ställ in nivåer för batteri- och länkvarningar, och skapa egna varningsregler.

Fliken **Meddelanden och larm** på högerkanten ställer in hur du får veta om problem. Inställningarna gäller för den här datorn. De ändrar inte vad farkosten gör. För det, se [Säkerhet](https://docs.uavmatrix.com/sv/mavcraft/settings/safety/).

## Popup-meddelanden

![Avsnittet Popup-meddelanden: en positionsväljare, textstorlek, lägsta nivå som poppar upp för appmeddelanden och för autopilottexter, hur länge varje nivå stannar, och en knapp Visa ett testmeddelande](https://docs.uavmatrix.com/sv/img/mavcraft/settings/alerts-popups.webp)

- **Position** och **Textstorlek:** var popup-fönstren visas och hur stora de är.
- **Appmeddelanden visas från:** lägsta nivå som poppar upp för MavCrafts egna meddelanden.
- **Autopilottexter visas från:** samma för texter som farkosten skickar.
- **Stannar i:** hur länge varje nivå stannar på skärmen. **Tills den stängs** håller den kvar.
- **Visa ett testmeddelande** visar dig resultatet.

Allt listas alltid i Meddelandepanelen, även när det inte poppar upp. Säkerhetslarm från en armerad farkost poppar alltid upp.

## Meddelandepanelen

![Avsnittet Meddelandepanelen: Gruppera upprepningar på, slå ihop en upprepning som kommer inom 2 minuter, och kolumnen Aktiv nu på](https://docs.uavmatrix.com/sv/img/mavcraft/settings/alerts-panel.webp)

- **Gruppera upprepningar:** samma text igen lägger till i en räknare i stället för en ny rad.
- **Slå ihop en upprepning som kommer inom:** hur länge det ska vänta innan en upprepning får en ny rad.
- **Kolumnen Aktiv nu:** visar varningar och fel som fortfarande pågår.

## Tystade tills vidare

![Avsnittet Tystade tills vidare med ett meddelande, GPS 1: jamming detected, 15 minutes left, och en knapp Häv tystnad](https://docs.uavmatrix.com/sv/img/mavcraft/settings/alerts-silenced.webp)

Högerklicka på ett popup-fönster eller en rad i Meddelanden för att tysta det i 1 minut upp till 1 timme, eller för **den här flygningen**. Det finns kvar i Meddelanden, men poppar inte upp eller läses upp. Tystade meddelanden listas här, med en knapp för att få tillbaka dem.

Medan farkosten är armerad kan ett säkerhetslarm tystas i högst 5 minuter.

## Dämpade texter

![Avsnittet Dämpade texter med en text, EKF3 IMU0 is using GPS, en knapp Häv dämpning och Återställ meddelandeinställningar](https://docs.uavmatrix.com/sv/img/mavcraft/settings/alerts-muted.webp)

En dämpad text är tyst tills du häver dämpningen. Dämpa en text från dess rad i Meddelandepanelen. **Återställ meddelandeinställningar** återställer standardvärdena.

## Röst

![Avsnittet Röst: Läs upp larm på, röst Ava engelska, volym, talhastighet, varningssignaler och en knapp Testa](https://docs.uavmatrix.com/sv/img/mavcraft/settings/alerts-voice.webp)

- **Läs upp larm:** slår på eller av rösten.
- **Röst:** **Ava** är en inspelad engelsk röst. Hon kommer som ett gratis tillägg. **Systemets standard** använder datorns röst.
- **Spela in nya namn och texter:** första gången Ava behöver ett nytt namn eller en ny text skickas orden en gång till UAVmatrix för att spelas in, och inspelningen sparas på den här datorn. Texten lagras inte. Stäng av det för att inte skicka något.
- **Varningssignaler:** en signal för en varning, två för en kritisk.
- **Testa** spelar upp ett exempel.

## Uppläsning

![Avsnittet Uppläsning: en brytare på eller av för lägesändringar, armering, vägpunkter, batteri, länk, GPS, autopilotmeddelanden och trafik, och höjdutrop](https://docs.uavmatrix.com/sv/img/mavcraft/settings/alerts-announce.webp)

Välj vad som läses upp.

- **Läs upp meddelanden från:** hur allvarligt ett autopilotmeddelande måste vara för att läsas upp.
- **Höjdutrop:** säger höjden var så många meter. 0 stänger av det.
- **Statusuppläsning:** säger höjd, hastighet och batteri var så många sekunder. 0 stänger av det.

Kritiskt batteri meddelas alltid.

## Varningströsklar

![Avsnittet Varningströsklar: lågt batteri 30 %, kritiskt batteri 15 %, spänningar, cellskillnad, radiosignal, paketförlust, höjd och avstånd från hem](https://docs.uavmatrix.com/sv/img/mavcraft/settings/alerts-thresholds.webp)

Nivåerna där MavCraft varnar dig i HUD:en, i toppraden och med röst. 0 stänger av en kontroll.

- Använd de två **spänningsnivåerna** när batteriprocenten inte är kalibrerad. De gäller hela packet.
- **Varning för cellskillnad** kräver ett batteri som rapporterar varje cell.
- **Höjd över hem** och **Avstånd från hem** varnar bara dig. De stoppar inte farkosten. För det, använd [geofencet](https://docs.uavmatrix.com/sv/mavcraft/settings/safety/#geofence).

## Varningsregler

Gör egna varningar för alla värden som farkosten skickar.

![En öppen varningsregel: värde Ström, när över 45 A, i minst 3 s, säg Hög ström, allvarlighetsgrad Varning, sedan Tala, Ton och Meddelande, för den aktiva farkosten, upprepa var 30 s](https://docs.uavmatrix.com/sv/img/mavcraft/settings/alerts-rule-open.webp)

1. Klicka på **Lägg till regel**.
2. Välj **Värde**, till exempel **Ström**.
3. Under **När** väljer du över eller under och skriver gränsen. **Nu** visar värdet just nu.
4. **I minst** är hur länge det måste pågå. Några sekunder förhindrar falska larm.
5. Under **Säg** skriver du det du vill höra och se.
6. Välj **Allvarlighetsgrad** och vad som ska hända: **Tala**, **Ton** eller **Meddelande**.
7. Klicka på **Testa** för att prova den.

Några användbara regler:

| Regel | Värde | När | I minst |
| --- | --- | --- | --- |
| Hög ström | Ström | över 45 A | 3 s |
| Nära höjdgränsen | Höjd | över 110 m | 1 s |
| Få satelliter | Satelliter | under 8 | 5 s |

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/messages-and-alerts/

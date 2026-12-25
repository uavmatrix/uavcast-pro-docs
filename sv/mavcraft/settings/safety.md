# Säkerhet

> Ställ in vad din ArduPilot- eller PX4-farkost gör vid låg batterinivå, förlorad radio eller förlorad markstation, plus återvändningshöjd, landningshastighet och geofence, i MavCraft GCS.

Fliken **Säkerhet** på högerkanten ställer in vad farkosten gör av sig själv när något går fel. Inställningarna är parametrar i farkosten, så de fungerar även när MavCraft är stängt.

Ett värde skickas till farkosten när du ändrar det. Du ser bara de avsnitt och inställningar som din farkost har. Bilderna här visar en ArduPilot-kopter. **Visa alla parametrar** öppnar hela listan i Parametrar.

> **Testa innan du litar på det**
>
> Efter en ändring, kontrollera den på marken med propellrarna av, eller flyg först i [simulatorn](https://docs.uavmatrix.com/sv/mavcraft/simulator/).

## Batteri

![Avsnittet Batteri: lågspänning 14 V med åtgärd RTL, kritisk spänning 13.2 V med åtgärd Landa, låg kapacitet av och kapacitet 5200 mAh](https://docs.uavmatrix.com/sv/img/mavcraft/settings/safety-battery.webp)

Det finns två nivåer. **Låg** ska lämna tillräckligt med ström för att flyga hem. **Kritisk** är sista chansen att landa.

- **Lågspänning** och **Lågnivååtgärd:** oftast **RTL**.
- **Kritisk spänning** och **Kritisk åtgärd:** oftast **Landa**.
- **Låg kapacitet:** räknas också som lågt när det finns färre än så här många mAh kvar. 0 stänger av det.
- **Kapacitet:** batteriets storlek i mAh.

En vanlig start för LiPo är 3.5 V per cell för låg och 3.3 V för kritisk. För 4 celler blir det 14.0 V och 13.2 V. Kontrollera batteriets datablad.

På PX4 anges nivåerna i procent: **Låg**, **Kritisk** och **Nödtröskel**.

## Radio

![Avsnittet Radio: Radioåtgärd RTL och Radio-PWM 975 µs](https://docs.uavmatrix.com/sv/img/mavcraft/settings/safety-radio.webp)

Vad farkosten gör när sändarens signal förloras.

- **Radioåtgärd:** oftast **RTL**.
- **Radio-PWM:** signalen räknas som förlorad när gasen är under det här värdet. Ställ in det minst 10 µs under din lägsta gas, och över det som mottagaren skickar när den har tappat sändaren.

På PX4 är **Timeout för radioförlust** hur länge signalen måste vara borta.

## Länk till markstationen

![Avsnittet Länk till markstationen: GCS-åtgärd RTL och GCS-timeout 5 sekunder](https://docs.uavmatrix.com/sv/img/mavcraft/settings/safety-gcs.webp)

Vad farkosten gör när den inte längre hör MavCraft.

- **GCS-åtgärd:** vad som ska göras. Slå på det när du flyger utan sändare, till exempel över 4G.
- **GCS-timeout:** hur många sekunder den ska vänta. Ett mobilnät kan ha korta luckor, så 5 sekunder eller mer undviker falska larm.

> **anteckning**
>
> Med det här på utlöser också att stänga MavCraft eller dess länk under flygning åtgärden.

## EKF

![Avsnittet EKF: EKF-åtgärd Landa och EKF-tröskel 0.8](https://docs.uavmatrix.com/sv/img/mavcraft/settings/safety-ekf.webp)

EKF:en räknar ut var farkosten är. När den inte längre är säker, till exempel vid dålig GPS eller en störd kompass, startar den här åtgärden. Behåll tröskeln på 0.8 om du inte vet varför du ändrar den.

## Återvändning

![Avsnittet Återvändning: återvändningshöjd 30 m, återvändningshastighet 0, loiter vid hemmet 5 sekunder och landningshastighet 0.5 m/s](https://docs.uavmatrix.com/sv/img/mavcraft/settings/safety-return.webp)

- **Återvändningshöjd:** farkosten stiger till den här höjden innan den flyger hem. Ställ in den högre än alla träd, master och byggnader runt dig.
- **Återvändningshastighet:** 0 använder farkostens normala hastighet.
- **Loiter vid hemmet:** hur länge den väntar ovanför hem innan den landar.
- **Landningshastighet:** hastigheten för den sista delen av landningen.

## Geofence

![Avsnittet Geofence: Geofence på, maxhöjd 100 m, radie 300 m och geofence-åtgärd RTL eller Landa](https://docs.uavmatrix.com/sv/img/mavcraft/settings/safety-fence.webp)

En gräns som farkosten vänder vid.

- **Geofence:** på eller av.
- **Maxhöjd** och **Radie:** mätt från hem.
- **Geofence-åtgärd:** vad som händer när den nås.

För att rita in- och uteslutningsområden på kartan, använd fliken **Geofence** i [Planera](https://docs.uavmatrix.com/sv/mavcraft/plan/).

## Offboard (PX4)

![Avsnittet Offboard på en PX4-farkost: Åtgärd vid Offboard-förlust Positionsläge](https://docs.uavmatrix.com/sv/img/mavcraft/settings/px4-offboard.webp)

Vad en PX4-farkost gör när en följdator som flyger den i Offboard-läge blir tyst.

## Andra autopiloter

Vissa flygkontroller anger sig själva som ArduPilot eller PX4 men använder egna parameternamn. MavCraft listar då de parametrar som ser ut att gälla säkerhet. Läs manualen för flygkontrollen innan du ändrar dem.

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/safety/

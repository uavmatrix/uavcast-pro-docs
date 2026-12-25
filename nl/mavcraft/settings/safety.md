# Veiligheid

> Stel in wat uw ArduPilot- of PX4-voertuig doet bij een lage accu, verloren radio of verloren grondstation, plus terugkeerhoogte, landingssnelheid en geofence, in MavCraft GCS.

Het tabblad **Veiligheid** aan de rechterrand bepaalt wat het voertuig zelf doet als er iets misgaat. Deze instellingen zijn parameters op het voertuig, dus ze blijven werken als MavCraft is gesloten.

Een waarde wordt naar het voertuig gestuurd zodra u hem wijzigt. U ziet alleen de secties en instellingen die uw voertuig heeft. De afbeeldingen hier tonen een ArduPilot-copter. **Alle parameters tonen** opent de volledige lijst in Params.

> **Test voordat u erop vertrouwt**
>
> Controleer na een wijziging op de grond, met de propellers eraf, of vlieg eerst in de [simulator](https://docs.uavmatrix.com/nl/mavcraft/simulator/).

## Accu

![De sectie Accu: lage spanning 14 V met actie RTL, kritieke spanning 13,2 V met actie Landen, lage capaciteit uit en capaciteit 5200 mAh](https://docs.uavmatrix.com/nl/img/mavcraft/settings/safety-battery.webp)

Er zijn twee niveaus. **Laag** moet genoeg vermogen overlaten om naar huis te vliegen. **Kritiek** is de laatste kans om te landen.

- **Lage spanning** en **Actie bij lage waarde:** meestal **RTL**.
- **Kritieke spanning** en **Kritieke actie:** meestal **Landen**.
- **Lage capaciteit:** telt ook als laag wanneer er minder dan dit aantal mAh over is. 0 zet het uit.
- **Capaciteit:** de grootte van de accu in mAh.

Een gangbaar startpunt voor LiPo is 3,5 V per cel voor laag en 3,3 V voor kritiek. Bij 4 cellen is dat 14,0 V en 13,2 V. Controleer het datablad van uw accu.

Op PX4 staan de niveaus in procenten: **Laag**, **Kritiek** en **Noodrempel**.

## Radio

![De sectie Radio: Radio-actie RTL en Radio-PWM 975 µs](https://docs.uavmatrix.com/nl/img/mavcraft/settings/safety-radio.webp)

Wat het voertuig doet als het signaal van de zender wegvalt.

- **Radio-actie:** meestal **RTL**.
- **Radio-PWM:** het signaal telt als verloren wanneer de gas onder deze waarde ligt. Stel die minstens 10 µs onder uw laagste gaspositie in, en boven wat de ontvanger stuurt als hij de zender kwijt is.

Op PX4 is de **Time-out bij radioverlies** hoe lang het signaal weg moet zijn.

## GCS-verbinding

![De sectie GCS-verbinding: GCS-actie RTL en GCS-timeout 5 seconden](https://docs.uavmatrix.com/nl/img/mavcraft/settings/safety-gcs.webp)

Wat het voertuig doet als het MavCraft niet meer hoort.

- **GCS-actie:** wat er moet gebeuren. Zet dit aan als u vliegt zonder zender, bijvoorbeeld via 4G.
- **GCS-timeout:** hoeveel seconden er gewacht wordt. Een mobiel netwerk kan korte onderbrekingen hebben, dus 5 seconden of meer voorkomt valse alarmen.

> **notitie**
>
> Als dit aan staat, activeert het sluiten van MavCraft of de verbinding ermee tijdens de vlucht ook de actie.

## EKF

![De sectie EKF: EKF-actie Landen en EKF-drempel 0,8](https://docs.uavmatrix.com/nl/img/mavcraft/settings/safety-ekf.webp)

De EKF berekent waar het voertuig is. Als hij er niet meer zeker van is, bijvoorbeeld bij een slecht GPS-signaal of een verstoord kompas, start deze actie. Laat de drempel op 0,8 staan, tenzij u weet waarom u hem wijzigt.

## Terugkeren

![De sectie Terugkeren: terugkeerhoogte 30 m, terugkeersnelheid 0, zweven boven start 5 seconden en landingssnelheid 0,5 m/s](https://docs.uavmatrix.com/nl/img/mavcraft/settings/safety-return.webp)

- **Terugkeerhoogte:** het voertuig klimt tot deze hoogte voordat het naar huis vliegt. Stel hem hoger in dan elke boom, mast en elk gebouw in de buurt.
- **Terugkeersnelheid:** 0 gebruikt de normale snelheid van het voertuig.
- **Zweven boven start:** hoelang het boven start wacht voordat het landt.
- **Landingssnelheid:** de snelheid voor het laatste deel van de landing.

## Geofence

![De sectie Geofence: Geofence aan, maximale hoogte 100 m, straal 300 m en Fence-actie RTL of Landen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/safety-fence.webp)

Een grens waarbij het voertuig omkeert.

- **Geofence:** aan of uit.
- **Maximale hoogte** en **Straal:** gemeten vanaf start.
- **Fence-actie:** wat er gebeurt als het daar komt.

Wilt u inclusie- en exclusiezones op de kaart tekenen, gebruik dan het tabblad **Geofence** in [Plannen](https://docs.uavmatrix.com/nl/mavcraft/plan/).

## Offboard (PX4)

![De sectie Offboard op een PX4-voertuig: Offboard-verliesactie Positiemodus](https://docs.uavmatrix.com/nl/img/mavcraft/settings/px4-offboard.webp)

Wat een PX4-voertuig doet als een begeleidende computer, die het in Offboard-modus aanstuurt, geen berichten meer stuurt.

## Andere autopiloten

Sommige vluchtcontrollers melden zich als ArduPilot of PX4, maar gebruiken hun eigen parameternamen. MavCraft toont dan de parameters die op veiligheid lijken. Lees de handleiding van de vluchtcontroller voordat u ze wijzigt.

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/safety/

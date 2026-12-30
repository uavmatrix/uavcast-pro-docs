# Voertuig, Uitgangen en Preflight

> Scherpzetten, opstijgen, de vluchtmodus wijzigen en de gezondheid van het voertuig controleren in MavCraft GCS. Servo's en relais bewegen, RC-aux-functies uitvoeren en de preflight-checklist instellen.

Deze drie tabbladen aan de rechterrand gaan over het voertuig voor u.

## Acties

![De sectie Acties van het paneel Voertuig: Schuif om te scherpzetten, Scherpzetten en opstijgen 10 m, Activeren en missie starten, RTL, Landen, Opstijghoogte 10 m, en Grondsnelheid met een knop Instellen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/vehicle-actions.webp)

- **Schuif om te scherpzetten:** sleep de schuif helemaal naar de andere kant. Schuif opnieuw om te ontwapenen.
- **Scherpzetten en opstijgen:** zet scherp en stijgt naar de **Opstijghoogte** die u onder de knoppen instelt.
- **Activeren en missie starten:** vliegt de missie die op het voertuig staat.
- **RTL** keert terug naar start. **Landen** landt op de plek waar het voertuig is.
- **Grondsnelheid:** wijzigt de snelheid tijdens de vlucht.

> **gevaar**
>
> Motoren kunnen starten zodra het voertuig scherp staat. Houd mensen uit de buurt van de propellers, en haal de propellers eraf als u op de werkbank test.

## Vluchtmodi

![De sectie Vluchtmodi met één knop per modus, zoals Stabilize, Guided, Loiter en RTL](https://docs.uavmatrix.com/nl/img/mavcraft/settings/vehicle-modes.webp)

Klik op een modus om erop over te schakelen. De lijst toont de modi die dit voertuig heeft. Terwijl het voertuig scherp staat, vraagt MavCraft eerst om bevestiging voordat het overschakelt naar een modus die de sticks van de piloot nodig heeft.

## Gezondheid

![De sectie Gezondheid: RC OK, EKF-variantie 0,10, trillingen, CPU-belasting en verbindingskwaliteit, met goede waarden in groen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/vehicle-health.webp)

- **EKF-variantie:** hoe zeker de autopiloot van zijn positie is. Groen is goed. ArduPilot waarschuwt bij 0,8.
- **Trillingen:** op de drie assen, in m/s². Blijf onder 30.
- **CPU-belasting** van de vluchtcontroller.
- **Verbinding:** berichten per seconde, en hoeveel er verloren zijn gegaan.

## Setup en kalibratie

![De sectie Setup en kalibratie met knoppen voor elke setup-pagina, en Voertuig herstarten](https://docs.uavmatrix.com/nl/img/mavcraft/settings/vehicle-setup.webp)

Elke knop opent een pagina in **Setup**, zoals het frame, het kompas, de radio en de motortest. **Voertuig herstarten** start de vluchtcontroller opnieuw op. Dat werkt alleen als het voertuig ontwapend is.

## Uitgangen

Het tabblad **Uitgangen** verplaatst servo's en schakelt relais met de hand, bijvoorbeeld voor een grijper, een lamp of een camera-ontspanner.

> **waarschuwing**
>
> Uitgangen die motoren of stuurvlakken aansturen, kunnen het voertuig bewegen. MavCraft verbergt ze tot u op **+4 motoruitgangen** klikt. Daarna vraagt het eerst toestemming voordat het iets naar ze stuurt, en ook terwijl het voertuig scherp staat. Haal de propellers eraf voordat u gaat testen.

### Servo-uitgangen

![De sectie Servo-uitgangen: één rij per uitgang met knoppen Laag, Midden, Hoog en Wisselen. Uitgang 9 heet Grijper en uitgang 10 Lampen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/outputs-servos.webp)

- **Laag**, **Midden** en **Hoog** sturen die PWM-waarde. **Wisselen** gaat naar Laag of Hoog, afhankelijk van welke het verst weg is.
- Klik op het potlood om een uitgang **een naam te geven** en de waarden voor Laag en Hoog in te stellen. Ze beginnen bij 1100 en 1900 µs en worden voor dit voertuig opgeslagen.
- ArduPilot laat u alleen uitgangen verplaatsen die niet zijn toegewezen, RC-passthrough, grijper of spuiter zijn. Andere uitgangen zijn gemarkeerd als **in gebruik**.

### Relais

![De sectie Relais met één relais met de naam Schijnwerper en de knoppen Uit, Aan en Wisselen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/outputs-relays.webp)

Één rij voor elk relais dat op het voertuig is ingesteld. Klik op het potlood om ze een naam te geven.

Geen relais in de lijst? Stel de functie en pin van een relais in via Params, bijvoorbeeld:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Aux-functies

![De sectie Aux-functies met rijen voor Camera Trigger, Gripper, Fence Enable en Relay2 On/Off, elk met Laag, Midden en Hoog](https://docs.uavmatrix.com/nl/img/mavcraft/settings/outputs-aux.webp)

Voert een van de RC-aux-functies van ArduPilot uit zonder schakelaar op de zender. Kies een functie in de lijst en klik daarna op **Laag**, **Midden** of **Hoog**, alsof u de schakelaar hebt verzet. Klik op **+** om een rij toe te voegen. Rijen worden voor dit voertuig opgeslagen.

### PX4-uitgangen

![De sectie Offboard-actuatoren op een PX4-voertuig: Actuator 1 op MAIN 5 en Actuator 2 op MAIN 6, met Laag, Midden en Hoog](https://docs.uavmatrix.com/nl/img/mavcraft/settings/px4-actuators.webp)

Op PX4 kunt u de uitgangen die zijn ingesteld op **Offboard Actuator Set 1** tot en met **6** verplaatsen. Stel die functie eerst in onder **Setup › Actuatoren**. **Live uitgangen** toont op dit moment de waarde op elke uitgang.

## Preflight

Het tabblad **Preflight** toont uw checklist, met een aparte lijst voor copters, vliegtuigen, VTOL's en rovers. MavCraft kiest de lijst die bij het aangesloten voertuig past. De teller bovenaan toont hoeveel punten zijn geslaagd.

### Controles van de autopiloot

![De sectie Controles van de autopiloot: Kan niet scherpzetten, met Kompas niet gekalibreerd in rood en een link Oplossen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/preflight-autopilot.webp)

Wat de autopiloot zelf zegt over scherpzetten. Als het voertuig niet scherp kan worden gezet, staat elke reden hier. **Oplossen** opent de pagina waar u het kunt oplossen.

### Automatische controles

![De sectie Automatisch: GPS-fix, satellieten, accu, EKF en andere controles met een groene, gele of rode stip, de waarde nu en de limiet](https://docs.uavmatrix.com/nl/img/mavcraft/settings/preflight-automatic.webp)

MavCraft leest deze uit het voertuig. Groen is geslaagd, rood niet, en geel betekent dat er nog geen informatie is. Het grijze getal rechts is de limiet. Klik op het potlood bovenaan het paneel om de limieten te wijzigen, of om controles toe te voegen en te verwijderen.

### Handmatige controles

![De sectie Handmatig: een lijst met vinkjes, zoals Propellers vastgezet en onbeschadigd, en Accu vastgezet](https://docs.uavmatrix.com/nl/img/mavcraft/settings/preflight-manual.webp)

Dingen die alleen u kunt zien. Vink ze af terwijl u rond het voertuig loopt. De vinkjes worden na elke vlucht gewist. Gebruik het potlood om uw eigen punten te schrijven.

### Opties

![De sectie Opties met Waarschuwen bij scherpzetten ingeschakeld](https://docs.uavmatrix.com/nl/img/mavcraft/settings/preflight-options.webp)

**Waarschuwen bij scherpzetten** vraagt eerst of u wilt scherpzetten als er nog openstaande punten zijn. Het blokkeert scherpzetten nooit.

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/vehicle/

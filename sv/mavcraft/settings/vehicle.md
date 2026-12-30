# Farkost, utgångar och förflygning

> Armera, starta, ändra flygläge och kontrollera farkostens hälsa i MavCraft GCS. Flytta servon och reläer, kör RC-aux-funktioner och ställ in förflygningschecklistan.

De här tre flikarna på högerkanten handlar om farkosten framför dig.

## Åtgärder

![Avsnittet Åtgärder i farkostpanelen: Skjut för att arma, Armera och starta 10 m, Armera och starta uppdrag, RTL, Landa, Starthöjd 10 m och Markhastighet med en knapp Ange](https://docs.uavmatrix.com/sv/img/mavcraft/settings/vehicle-actions.webp)

- **Skjut för att arma:** dra handtaget hela vägen över. Skjut igen för att avarmera.
- **Armera och starta:** armerar och stiger till den **Starthöjd** du ställer in under knapparna.
- **Armera och starta uppdrag:** flyger uppdraget som ligger i farkosten.
- **RTL** återvänder hem. **Landa** landar där farkosten är.
- **Markhastighet:** ändrar hastigheten under flygning.

> **risk**
>
> Motorerna kan starta så fort farkosten är armerad. Håll folk borta från propellrarna, och ta av propellrarna när du testar på en bänk.

## Flyglägen

![Avsnittet Flyglägen med en knapp per läge, till exempel Stabilize, Guided, Loiter och RTL](https://docs.uavmatrix.com/sv/img/mavcraft/settings/vehicle-modes.webp)

Klicka på ett läge för att byta till det. Listan visar de lägen den här farkosten har. Medan farkosten är armerad frågar MavCraft innan den byter till ett läge som kräver pilotens spakar.

## Hälsa

![Avsnittet Hälsa: RC OK, EKF-varians 0.10, vibrationer, CPU-belastning och länkkvalitet, med bra värden i grönt](https://docs.uavmatrix.com/sv/img/mavcraft/settings/vehicle-health.webp)

- **EKF-varians:** hur säker autopiloten är på sin position. Grönt är bra. ArduPilot varnar vid 0.8.
- **Vibrationer:** på de tre axlarna, i m/s². Håll dig under 30.
- **CPU-belastning** för flygkontrollen.
- **Länk:** meddelanden per sekund, och hur många som gick förlorade.

## Inställning och kalibrering

![Avsnittet Inställning och kalibrering med knappar för varje inställningssida, och Starta om farkosten](https://docs.uavmatrix.com/sv/img/mavcraft/settings/vehicle-setup.webp)

Varje knapp öppnar en sida under **Inställning**, till exempel ram, kompass, radio och motortest. **Starta om farkosten** startar om flygkontrollen. Det fungerar bara när farkosten är avarmerad.

## Utgångar

Fliken **Utgångar** flyttar servon och kopplar reläer för hand, till exempel för en gripklo, ett ljus eller en kamerautlösare.

> **varning**
>
> Utgångar som driver motorer eller styrytor kan flytta farkosten. MavCraft döljer dem tills du klickar på **+4 motorutgångar**, och frågar innan den skickar något till dem eller medan farkosten är armerad. Ta av propellrarna innan du testar.

### Servoutgångar

![Avsnittet Servoutgångar: en rad per utgång med knapparna Låg, Mitt, Hög och Växla. Utgång 9 heter Gripklo och utgång 10 Ljus](https://docs.uavmatrix.com/sv/img/mavcraft/settings/outputs-servos.webp)

- **Låg**, **Mitt** och **Hög** skickar det PWM-värdet. **Växla** går till Låg eller Hög, beroende på vilket som är längst bort.
- Klicka på pennan för att **namnge en utgång** och ställa in dess Låg- och Hög-värden. De startar på 1100 och 1900 µs och sparas för den här farkosten.
- ArduPilot låter dig bara flytta utgångar som är otilldelade, RC-passthrough, gripklo eller sprutare. Andra markeras med **används**.

### Reläer

![Avsnittet Reläer med ett relä som heter Spotlight och knapparna Av, På och Växla](https://docs.uavmatrix.com/sv/img/mavcraft/settings/outputs-relays.webp)

En rad för varje relä som är inställt på farkosten. Klicka på pennan för att ge dem namn.

Inga reläer i listan? Ställ in ett reläs funktion och stift i Parametrar, till exempel:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Aux-funktioner

![Avsnittet Aux-funktioner med rader för Camera Trigger, Gripper, Fence Enable och Relay2 On/Off, var och en med Låg, Mitt och Hög](https://docs.uavmatrix.com/sv/img/mavcraft/settings/outputs-aux.webp)

Kör en av ArduPilots RC-aux-funktioner utan en omkopplare på sändaren. Välj en funktion i listan och klicka sedan på **Låg**, **Mitt** eller **Hög** som om du flyttade omkopplaren. Klicka på **+** för att lägga till en rad. Raderna sparas för den här farkosten.

### PX4-utgångar

![Avsnittet Offboard-aktuatorer på en PX4-farkost: Aktuator 1 på MAIN 5 och Aktuator 2 på MAIN 6, med Låg, Mitt och Hög](https://docs.uavmatrix.com/sv/img/mavcraft/settings/px4-actuators.webp)

På PX4 kan du flytta de utgångar som är inställda på **Offboard Actuator Set 1** till **6**. Ställ in den funktionen under **Inställning › Aktuatorer** först. **Aktuella utgångar** visar värdet på varje utgång just nu.

## Förflygning

Fliken **Förflygning** visar din checklista, med en egen lista för kopter, flygplan, VTOL och rover. MavCraft väljer listan som passar den anslutna farkosten. Räknaren överst visar hur många poster som har godkänts.

### Autopilotens kontroller

![Avsnittet Autopilotens kontroller: Kan inte armera, med Kompass inte kalibrerad i rött och en länk Åtgärda](https://docs.uavmatrix.com/sv/img/mavcraft/settings/preflight-autopilot.webp)

Det autopiloten själv säger om armering. Om den inte kan armera visas varje skäl här, och **Åtgärda** öppnar sidan där du kan lösa det.

### Automatiska kontroller

![Avsnittet Automatiska: GPS-fix, satelliter, batteri, EKF och andra kontroller med en grön, gul eller röd prick, värdet nu och gränsen](https://docs.uavmatrix.com/sv/img/mavcraft/settings/preflight-automatic.webp)

MavCraft läser dessa från farkosten. Grönt betyder godkänt, rött betyder inte godkänt, och gult betyder att det ännu inte finns någon information. Den grå siffran till höger är gränsen. Klicka på pennan överst i sidopanelen för att ändra gränserna, eller för att lägga till och ta bort kontroller.

### Manuella kontroller

![Avsnittet Manuella: en lista med kryssrutor, till exempel Propellrar säkrade och oskadade, och Batteriet fastspänt](https://docs.uavmatrix.com/sv/img/mavcraft/settings/preflight-manual.webp)

Saker bara du kan se. Bocka av dem när du går runt farkosten. Bockarna rensas efter varje flygning. Använd pennan för att skriva egna poster.

### Alternativ

![Avsnittet Alternativ med Varna vid armering påslaget](https://docs.uavmatrix.com/sv/img/mavcraft/settings/preflight-options.webp)

**Varna vid armering** frågar först om du skjuter för att armera med öppna poster. Den blockerar aldrig armering.

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/vehicle/

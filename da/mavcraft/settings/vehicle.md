# Køretøj, udgange og preflight

> Arm, lét, skift flyvetilstand og tjek køretøjets sundhed i MavCraft GCS. Flyt servoer og relæer, kør RC-hjælpefunktioner, og sæt preflight-tjeklisten op.

Disse tre faner på højre kant handler om det køretøj, du har foran dig.

## Handlinger

![Afsnittet Handlinger i køretøjspanelet: Skub for at arme, Arm og start 10 m, Arm og start mission, RTL, Land, Starthøjde 10 m og Jordhastighed med en knap Sæt](https://docs.uavmatrix.com/da/img/mavcraft/settings/vehicle-actions.webp)

- **Skub for at arme:** træk håndtaget helt over. Skub igen for at afarme.
- **Arm og start 10 m:** armerer og stiger til den **Starthøjde**, du sætter under knapperne.
- **Arm og start mission:** flyver missionen, der ligger på køretøjet.
- **RTL** vender hjem. **Land** lander, hvor køretøjet er.
- **Jordhastighed:** ændrer hastigheden under flyvning.

> **fare**
>
> Motorerne kan starte, så snart køretøjet er armeret. Hold folk væk fra propellerne, og tag propellerne af, når du tester på en værkstedsbænk.

## Flyvetilstande

![Afsnittet Flyvetilstande med én knap pr. tilstand, såsom Stabilize, Guided, Loiter og RTL](https://docs.uavmatrix.com/da/img/mavcraft/settings/vehicle-modes.webp)

Klik på en tilstand for at skifte til den. Listen viser de tilstande, dette køretøj har. Mens køretøjet er armeret, spørger MavCraft, før den skifter til en tilstand, der kræver pilotens styrepinde.

## Sundhed

![Afsnittet Sundhed: RC OK, EKF-varians 0,10, vibration, CPU-belastning og forbindelseskvalitet, med gode værdier i grønt](https://docs.uavmatrix.com/da/img/mavcraft/settings/vehicle-health.webp)

- **EKF-varians:** hvor sikker autopiloten er på sin position. Grøn er god. ArduPilot advarer ved 0,8.
- **Vibration:** på de tre akser, i m/s². Hold dig under 30.
- **CPU-belastning** på flycontrolleren.
- **Forbindelse:** beskeder pr. sekund, og hvor mange der gik tabt.

## Opsætning og kalibrering

![Afsnittet Opsætning og kalibrering med knapper til hver opsætningsside og Genstart køretøj](https://docs.uavmatrix.com/da/img/mavcraft/settings/vehicle-setup.webp)

Hver knap åbner en side under **Opsætning**, fx ramme, kompas, radio og motortest. **Genstart køretøj** genstarter flycontrolleren. Den virker kun, mens køretøjet er afarmeret.

## Udgange

Fanen **Udgange** flytter servoer og skifter relæer i hånden, til en griber, et lys eller en kameraudløser.

> **advarsel**
>
> Udgange, der styrer motorer eller ror og klapper, kan flytte køretøjet. MavCraft skjuler dem, indtil du klikker på **+4 motorudgange**, og spørger, før den sender noget til dem, eller mens køretøjet er armeret. Tag propellerne af, før du tester.

### Servoudgange

![Afsnittet Servoudgange: én række pr. udgang med knapperne Lav, Midt, Høj og Skift. Udgang 9 er navngivet Griber og udgang 10 Lys](https://docs.uavmatrix.com/da/img/mavcraft/settings/outputs-servos.webp)

- **Lav**, **Midt** og **Høj** sender den PWM-værdi. **Skift** går til Lav eller Høj, alt efter hvilken der er længst væk.
- Klik på blyanten for at **navngive en udgang** og sætte dens Lav- og Høj-værdier. De starter på 1100 og 1900 µs og gemmes for dette køretøj.
- ArduPilot lader dig kun flytte udgange, der er ikke-tildelte, RC-passthrough, griber eller sprøjte. Andre er markeret **i brug**.

### Relæer

![Afsnittet Relæer med ét relæ navngivet Spotlight og knapperne Fra, Til og Skift](https://docs.uavmatrix.com/da/img/mavcraft/settings/outputs-relays.webp)

Én række for hvert relæ, der er sat op på køretøjet. Klik på blyanten for at navngive dem.

Ingen relæer på listen? Sæt et relæs funktion og pin i Parametre, fx:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Aux-funktioner

![Afsnittet Aux-funktioner med rækker for Kameraudløser, Griber, Aktiver hegn og Relæ2 til/fra, hver med Lav, Midt og Høj](https://docs.uavmatrix.com/da/img/mavcraft/settings/outputs-aux.webp)

Kører en af ArduPilots RC-aux-funktioner uden en kontakt på senderen. Vælg en funktion på listen, og klik derefter på **Lav**, **Midt** eller **Høj**, som om du flyttede kontakten. Klik på **+** for at tilføje en række. Rækkerne gemmes for dette køretøj.

### PX4-udgange

![Afsnittet Offboard-aktuatorer på et PX4-køretøj: Aktuator 1 på MAIN 5 og Aktuator 2 på MAIN 6, med Lav, Midt og Høj](https://docs.uavmatrix.com/da/img/mavcraft/settings/px4-actuators.webp)

På PX4 kan du flytte de udgange, der er sat til **Offboard Actuator Set 1** til **6**. Sæt den funktion under **Opsætning › Aktuatorer** først. **Live-udgange** viser værdien på hver udgang lige nu.

## Preflight

Fanen **Preflight** viser din tjekliste med en separat liste for multikoptere, fly, VTOL'er og rovere. MavCraft vælger den liste, der passer til det tilsluttede køretøj. Tælleren øverst viser, hvor mange punkter der er bestået.

### Autopilottjek

![Afsnittet Autopilottjek: Kan ikke armere, med Kompas ikke kalibreret i rødt og et Ret-link](https://docs.uavmatrix.com/da/img/mavcraft/settings/preflight-autopilot.webp)

Hvad autopiloten selv siger om armering. Kan den ikke armere, står hver årsag her, og **Ret** åbner siden, hvor du kan løse den.

### Automatiske tjek

![Afsnittet Automatisk: GPS-fix, satellitter, batteri, EKF og andre tjek med en grøn, gul eller rød prik, værdien nu og grænsen](https://docs.uavmatrix.com/da/img/mavcraft/settings/preflight-automatic.webp)

MavCraft læser disse fra køretøjet. Grøn er bestået, rød er ikke, og gul betyder, at der endnu ikke er nogen information. Det grå tal til højre er grænsen. Klik på blyanten øverst i panelet for at ændre grænserne, eller for at tilføje og fjerne tjek.

### Manuelle tjek

![Afsnittet Manuelt: en liste med afkrydsningsfelter, fx Propeller fastspændt og ubeskadiget, og Batteri spændt fast](https://docs.uavmatrix.com/da/img/mavcraft/settings/preflight-manual.webp)

Ting, kun du kan se. Sæt kryds, mens du går rundt om køretøjet. Krydsene nulstilles efter hver flyvning. Brug blyanten til at skrive dine egne punkter.

### Indstillinger

![Afsnittet Indstillinger med Advar ved armering slået til](https://docs.uavmatrix.com/da/img/mavcraft/settings/preflight-options.webp)

**Advar ved armering** spørger først, hvis du skubber for at arme med åbne punkter. Det blokerer aldrig armeringen.

Source: https://docs.uavmatrix.com/da/mavcraft/settings/vehicle/

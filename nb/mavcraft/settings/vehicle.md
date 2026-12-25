# Fartøy, utganger og Preflight

> Armere, ta av, endre flymodus og sjekke tilstanden til fartøyet i MavCraft GCS. Flytt servoer og reléer, kjør RC-hjelpefunksjoner, og sett opp preflight-sjekklisten.

Disse tre fanene på høyre kant handler om fartøyet foran deg.

## Handlinger

![Handlinger-seksjonen i Fartøy-panelet: Dra for å arme, Arm og ta av 10 m, Arm og start oppdrag, RTL, Land, Avgangshøyde 10 m og Bakkehastighet med en Sett-knapp](https://docs.uavmatrix.com/nb/img/mavcraft/settings/vehicle-actions.webp)

- **Dra for å arme:** dra håndtaket helt over. Dra igjen for å avarmere.
- **Arm og ta av:** armerer og klatrer til **Avgangshøyde**, som du setter under knappene.
- **Arm og start oppdrag:** flyr oppdraget som ligger på fartøyet.
- **RTL** returnerer til hjemposisjonen. **Land** lander der fartøyet er.
- **Bakkehastighet:** endrer farten i lufta.

> **fare**
>
> Motorene kan starte så snart fartøyet er armert. Hold folk unna propellene, og ta propellene av når du tester på benken.

## Flymoduser

![Flymoduser-seksjonen med én knapp per modus, som Stabilize, Guided, Loiter og RTL](https://docs.uavmatrix.com/nb/img/mavcraft/settings/vehicle-modes.webp)

Klikk på en modus for å bytte til den. Listen viser modusene dette fartøyet har. Mens fartøyet er armert, spør MavCraft før det bytter til en modus som trenger pilotens styrespaker.

## Helsestatus

![Helsestatus-seksjonen: RC OK, EKF-varians 0,10, vibrasjon, CPU-belastning og forbindelseskvalitet, med gode verdier i grønt](https://docs.uavmatrix.com/nb/img/mavcraft/settings/vehicle-health.webp)

- **EKF-varians:** hvor sikker autopiloten er på posisjonen sin. Grønt er bra. ArduPilot advarer ved 0,8.
- **Vibrasjon:** på de tre aksene, i m/s². Hold den under 30.
- **CPU-belastning** på flykontrolleren.
- **Forbindelse:** meldinger per sekund, og hvor mange som er tapt.

## Oppsett og kalibrering

![Oppsett og kalibrering-seksjonen med knapper for hver oppsettsside, og Start fartøyet på nytt](https://docs.uavmatrix.com/nb/img/mavcraft/settings/vehicle-setup.webp)

Hver knapp åpner en side under **Oppsett**, for eksempel ramme, kompass, radio og motortest. **Start fartøyet på nytt** starter flykontrolleren på nytt. Det virker bare mens fartøyet er avarmert.

## Utganger

Fanen **Utganger** flytter servoer og slår reléer av og på for hånd, for en griper, et lys eller en kamerautløser.

> **advarsel**
>
> Utganger som driver motorer eller styreflater kan flytte fartøyet. MavCraft skjuler dem til du klikker på **+4 motorutganger**, og spør før den sender noe til dem eller mens fartøyet er armert. Ta av propellene før du tester.

### Servoutganger

![Servoutganger-seksjonen: én rad per utgang med knappene Lav, Midt, Høy og Veksle. Utgang 9 heter Griper og utgang 10 Lys](https://docs.uavmatrix.com/nb/img/mavcraft/settings/outputs-servos.webp)

- **Lav**, **Midt** og **Høy** sender den PWM-verdien. **Veksle** går til Lav eller Høy, avhengig av hvilken som er lengst unna.
- Klikk på blyanten for å **gi en utgang navn** og sette dens Lav- og Høy-verdier. De starter på 1100 og 1900 µs, og lagres for dette fartøyet.
- ArduPilot lar deg bare flytte utganger som er ikke tildelt, RC-passthrough, griper eller sprøyte. Andre er merket **i bruk**.

### Rele

![Rele-seksjonen med ett rele som heter Spotlight og knappene Av, På og Veksle](https://docs.uavmatrix.com/nb/img/mavcraft/settings/outputs-relays.webp)

En rad for hvert rele som er satt opp på fartøyet. Klikk på blyanten for å gi dem navn.

Ingen releer i listen? Sett et reles funksjon og pinne i Parametere, for eksempel:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Hjelpefunksjoner

![Hjelpefunksjoner-seksjonen med rader for Kamerautløser, Griper, Gjerde aktiv og Relé 2 på/av, hver med Lav, Midt og Høy](https://docs.uavmatrix.com/nb/img/mavcraft/settings/outputs-aux.webp)

Kjører en av ArduPilots RC-hjelpefunksjoner uten en bryter på senderen. Velg en funksjon i listen, og klikk deretter på **Lav**, **Midt** eller **Høy** som om du flyttet bryteren. Klikk på **+** for å legge til en rad. Radene lagres for dette fartøyet.

### PX4-utganger

![Offboard-aktuatorer-seksjonen på et PX4-fartøy: Aktuator 1 på MAIN 5 og Aktuator 2 på MAIN 6, med Lav, Midt og Høy](https://docs.uavmatrix.com/nb/img/mavcraft/settings/px4-actuators.webp)

På PX4 kan du flytte utgangene som er satt til **Offboard Actuator Set 1** til **6**. Sett den funksjonen under **Oppsett › Aktuatorer** først. **Live utganger** viser verdien på hver utgang akkurat nå.

## Preflight

Fanen **Preflight** viser sjekklisten din, med egen liste for kopter, fly, VTOL og rover. MavCraft velger listen som passer til fartøyet som er tilkoblet. Telleren øverst viser hvor mange punkter som er bestått.

### Autopilotkontroller

![Autopilotkontroller-seksjonen: Kan ikke armere, med Kompass ikke kalibrert i rødt og en Fiks-knapp](https://docs.uavmatrix.com/nb/img/mavcraft/settings/preflight-autopilot.webp)

Det autopiloten selv sier om armering. Kan den ikke armere, står hver grunn oppført her, og **Fiks** åpner siden der du kan løse den.

### Automatiske kontroller

![Automatisk-seksjonen: GPS-fiks, satellitter, batteri, EKF og andre kontroller med en grønn, gul eller rød prikk, verdien nå og grensen](https://docs.uavmatrix.com/nb/img/mavcraft/settings/preflight-automatic.webp)

MavCraft leser disse fra fartøyet. Grønt er bestått, rødt er ikke bestått, og gult betyr at det ikke finnes informasjon ennå. Det grå tallet til høyre er grensen. Klikk på blyanten øverst i panelet for å endre grensene, eller for å legge til og fjerne kontroller.

### Manuelle kontroller

![Manuell-seksjonen: en liste med avkrysningsbokser, som Propeller sikret og uskadd, og Batteri festet](https://docs.uavmatrix.com/nb/img/mavcraft/settings/preflight-manual.webp)

Ting bare du kan se. Kryss dem av mens du går rundt fartøyet. Avkryssingene nullstilles etter hver flyging. Bruk blyanten for å skrive egne punkter.

### Alternativer

![Alternativer-seksjonen med Advar ved armering slått på](https://docs.uavmatrix.com/nb/img/mavcraft/settings/preflight-options.webp)

**Advar ved armering** spør først hvis du drar for å arme med åpne punkter. Den hindrer aldri armering.

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/vehicle/

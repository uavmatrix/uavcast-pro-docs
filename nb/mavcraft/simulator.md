# Simulator

> Start den ekte ArduPilot- eller PX4-autopiloten med en simulert multikopter, fly, VTOL, rover eller ubåt på din egen datamaskin fra MavCraft GCS, og test oppdrag før du flyr.

Panelet **Simulator** kjører den ekte ArduPilot- eller PX4-koden på datamaskinen din med et simulert fartøy. Bruk det til å lære, og til å teste et oppdrag eller en sikkerhetsinnstilling før du flyr det.

Klikk på **Simulator** i toppfeltet når ikke noe fartøy er tilkoblet, eller høyreklikk på kartet i Fly-visningen og velg **Simuler her**.

## Start et simulert fartøy

![Panelet Simulator: hjemposisjonen, ArduPilot eller PX4, fartøytypene, modell, fastvare, kurs, simuleringshastighet, antall fartøy og knappen Start og koble til](https://docs.uavmatrix.com/nb/img/mavcraft/settings/sim-drawer.webp)

1. **Hjem:** dra den oransje nålen på kartet til stedet der fartøyet skal starte.
2. Velg **ArduPilot** eller **PX4**, typen fartøy og **Modell**.
3. Velg versjonen under **Fastvare**. **Stabil** er den vanlige.
4. Klikk på **Start og koble til**.

Simulatoren lastes ned første gang, noen få MB. Etter det fungerer den frakoblet. Fartøyet oppfører seg da som et ekte: armér det, bytt modus, last opp et oppdrag.

- **Simulatorhastighet** lar tiden gå fortere, for eksempel for å teste et langt oppdrag.
- **Fartøy** starter en sverm. Hvert fartøy får sin egen ID, 5 m fra hverandre.
- **Tøm parametere** starter fra standardinnstillingene i stedet for de fra sist.
- **Kjører** viser fartøyene, med **Start på nytt** og **Stopp**.

For å teste en plan åpner du [Plan](https://docs.uavmatrix.com/nb/mavcraft/plan/) og velger **Flyg i simulator**. Planen lastes opp for deg.

> **Windows og PX4**
>
> På Windows kjører PX4 i WSL. Har du ikke det, kjør dette én gang i PowerShell som administrator, og start Windows på nytt:
>
> ```powershell
> wsl --install
> ```

## Avansert

![Delen Avansert: et felt for en ekstra kommandolinje med --rate 400 som eksempel, og Bruk min egen SITL-bygg](https://docs.uavmatrix.com/nb/img/mavcraft/settings/sim-advanced.webp)

- **Ekstra kommandolinje:** valg som sendes videre til simulatoren. For PX4 skriver du parametrene som `NAME=VALUE`.
- **Bruk min egen SITL-bygg:** kjører et program du har bygget selv. Du trenger dette på macOS, eller for fastvare du har endret.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# velg deretter build/sitl/bin/arducopter
```

Hvis du bare vil se deg litt rundt uten oppsett, bruk [demoen](https://docs.uavmatrix.com/nb/mavcraft/connections/#demo) i stedet.

Source: https://docs.uavmatrix.com/nb/mavcraft/simulator/

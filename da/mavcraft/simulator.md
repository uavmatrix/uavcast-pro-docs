# Simulator

> Start den rigtige ArduPilot- eller PX4-autopilot med en simuleret kopter, et fly, en VTOL, en rover eller en ubåd på din egen computer fra MavCraft GCS, og test missioner, før du flyver.

**Simulator**-panelet kører den rigtige ArduPilot- eller PX4-kode på din computer med et simuleret køretøj. Brug det til at lære, og til at teste en mission eller en sikkerhedsindstilling, før du flyver.

Klik på **Simulator** i topbjælken, når intet køretøj er forbundet, eller højreklik på Flyv-kortet og vælg **Simulér her**.

## Start et simuleret køretøj

![Simulator-panelet: hjemmepositionen, ArduPilot eller PX4, køretøjstyperne, model, firmware, kurs, simulatorhastighed, antal køretøjer og knappen Start og forbind](https://docs.uavmatrix.com/da/img/mavcraft/settings/sim-drawer.webp)

1. **Hjem:** træk den orange nål på kortet hen til det sted, køretøjet skal starte fra.
2. Vælg **ArduPilot** eller **PX4**, køretøjstypen og **Model**.
3. Vælg **Firmware**-versionen. **Stabil** er den almindelige.
4. Klik på **Start og forbind**.

Simulatoren hentes første gang, og den fylder et par MB. Derefter virker den offline. Køretøjet opfører sig derefter som et rigtigt: arm det, skift tilstand, upload en mission.

- **Simulatorhastighed** får tiden til at gå hurtigere, fx for at teste en lang mission.
- **Køretøjer** starter en sværm. Hvert køretøj får sit eget ID, 5 m fra hinanden.
- **Nulstil parametre** starter fra standardindstillingerne i stedet for dem fra sidst.
- **Kører** viser køretøjerne, med **Genstart** og **Stop**.

Vil du teste en plan, så åbn [Plan](https://docs.uavmatrix.com/da/mavcraft/plan/), og vælg **Flyv i simulator**. Planen uploades for dig.

> **Windows og PX4**
>
> På Windows kører PX4 i WSL. Har du ikke det, så kør dette én gang i PowerShell som administrator, og genstart Windows:
>
> ```powershell
> wsl --install
> ```

## Avanceret

![Afsnittet Avanceret: et felt til en ekstra kommandolinje med --rate 400 som eksempel, og Brug min egen SITL-build](https://docs.uavmatrix.com/da/img/mavcraft/settings/sim-advanced.webp)

- **Ekstra kommandolinje:** valgmuligheder, der sendes videre til simulatoren. Til PX4 skriver du parametre som `NAME=VALUE`.
- **Brug min egen SITL-build:** kører et program, du selv har bygget. Det behøver du på macOS, eller til firmware, du har ændret.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# vælg derefter build/sitl/bin/arducopter
```

For et hurtigt kig uden nogen opsætning, brug i stedet [demoen](https://docs.uavmatrix.com/da/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/da/mavcraft/simulator/

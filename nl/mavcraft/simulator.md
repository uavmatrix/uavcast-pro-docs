# Simulator

> Start de echte ArduPilot- of PX4-autopilot met een gesimuleerde copter, vliegtuig, VTOL, rover of onderwatervoertuig op uw eigen computer vanuit MavCraft GCS, en test missies voordat u vliegt.

Het paneel **Simulator** draait de echte ArduPilot- of PX4-code op uw computer, met een gesimuleerd voertuig. Gebruik het om te leren, en om een missie of een veiligheidsinstelling te testen voordat u ermee vliegt.

Klik op **Simulator** in de bovenbalk terwijl er geen voertuig is verbonden, of klik met de rechtermuisknop op de kaart in de weergave Vliegen en kies **Hier simuleren**.

## Een gesimuleerd voertuig starten

![Het paneel Simulator: de startpositie, ArduPilot of PX4, de voertuigtypen, model, firmware, koers, simulatiesnelheid, aantal voertuigen, en de knop Starten en verbinden](https://docs.uavmatrix.com/nl/img/mavcraft/settings/sim-drawer.webp)

1. **Start:** sleep de oranje pin op de kaart naar de plek waar het voertuig moet starten.
2. Kies **ArduPilot** of **PX4**, het type voertuig en het **Model**.
3. Kies de firmwareversie. **Stabiel** is de gebruikelijke.
4. Klik op **Starten en verbinden**.

De simulator wordt de eerste keer gedownload, een paar MB. Daarna werkt hij offline. Het voertuig gedraagt zich dan als een echt voertuig: scherpzetten, de modus wijzigen, een missie uploaden.

- **Simulatiesnelheid** laat de tijd sneller verlopen, bijvoorbeeld om een lange missie te testen.
- **Voertuigen** start een zwerm. Elk voertuig krijgt een eigen ID, 5 m uit elkaar.
- **Parameters wissen** start met de standaardinstellingen in plaats van die van de vorige keer.
- **Actief** toont de voertuigen, met **Herstarten** en **Stoppen**.

Om een plan te testen, opent u [Plannen](https://docs.uavmatrix.com/nl/mavcraft/plan/) en kiest u **Vliegen in simulator**. Het plan wordt voor u geüpload.

> **Windows en PX4**
>
> Op Windows draait PX4 in WSL. Hebt u dat nog niet, voer dan dit één keer uit in PowerShell als administrator en herstart Windows:
>
> ```powershell
> wsl --install
> ```

## Geavanceerd

![Het gedeelte Geavanceerd: een veld voor extra commandoregelopties met --rate 400 als voorbeeld, en Mijn eigen SITL-build gebruiken](https://docs.uavmatrix.com/nl/img/mavcraft/settings/sim-advanced.webp)

- **Extra commandoregelopties:** opties die aan de simulator worden doorgegeven. Typ voor PX4 parameters als `NAME=VALUE`.
- **Mijn eigen SITL-build gebruiken:** draait een programma dat u zelf hebt gebouwd. U hebt dit nodig op macOS, of voor firmware die u hebt aangepast.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# kies daarna build/sitl/bin/arducopter
```

Voor een snelle kennismaking zonder setup gebruikt u in plaats daarvan de [demo](https://docs.uavmatrix.com/nl/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/nl/mavcraft/simulator/

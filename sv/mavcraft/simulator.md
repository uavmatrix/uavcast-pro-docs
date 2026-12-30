# Simulator

> Starta den riktiga ArduPilot- eller PX4-autopiloten med en simulerad multikopter, flygplan, VTOL, rover eller ubåt på din egen dator från MavCraft GCS, och testa uppdrag innan du flyger.

Sidopanelen **Simulator** kör den riktiga ArduPilot- eller PX4-koden på din dator med en simulerad farkost. Använd den för att lära dig, och för att testa ett uppdrag eller en säkerhetsinställning innan du flyger.

Klicka på **Simulator** i översta raden när ingen farkost är ansluten, eller högerklicka på kartan i vyn Flyg och välj **Simulera här**.

## Starta en simulerad farkost

![Sidopanelen Simulator: hemposition, ArduPilot eller PX4, typer av farkost, modell, firmware, kurs, simulatorhastighet, antal farkoster och knappen Starta och anslut](https://docs.uavmatrix.com/sv/img/mavcraft/settings/sim-drawer.webp)

1. **Hem:** dra den orange nålen på kartan till var farkosten ska starta.
2. Välj **ArduPilot** eller **PX4**, farkostens typ och **Modell**.
3. Välj **Firmware**-versionen. **Stabil** är den vanliga.
4. Klicka på **Starta och anslut**.

Simulatorn laddas ner första gången, några MB. Därefter fungerar den offline. Farkosten beter sig sedan som en riktig: armera den, byt läge, ladda upp ett uppdrag.

- **Simulatorhastighet** gör tiden snabbare, till exempel för att testa ett långt uppdrag.
- **Farkoster** startar en svärm. Varje farkost får ett eget ID, med 5 m mellan sig.
- **Rensa parametrar** startar från standardinställningarna i stället för de från senast.
- **Körs** listar farkosterna, med **Starta om** och **Stoppa**.

Om du vill testa en plan öppnar du [Planera](https://docs.uavmatrix.com/sv/mavcraft/plan/) och väljer **Flyg i simulatorn**. Planen laddas upp åt dig.

> **Windows och PX4**
>
> På Windows körs PX4 i WSL. Om du inte har det, kör det här en gång i PowerShell som administratör och starta om Windows:
>
> ```powershell
> wsl --install
> ```

## Avancerat

![Avsnittet Avancerat: ett fält för extra kommandorad med --rate 400 som exempel, och Använd min egen SITL-build](https://docs.uavmatrix.com/sv/img/mavcraft/settings/sim-advanced.webp)

- **Extra kommandorad:** alternativ som skickas vidare till simulatorn. För PX4 skriver du parametrar som `NAME=VALUE`.
- **Använd min egen SITL-build:** kör ett program du har byggt själv. Du behöver det på macOS, eller för firmware du har ändrat.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# välj sedan build/sitl/bin/arducopter
```

För en snabb titt utan någon installation, använd [demot](https://docs.uavmatrix.com/sv/mavcraft/connections/#demo) i stället.

Source: https://docs.uavmatrix.com/sv/mavcraft/simulator/

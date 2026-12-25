# Simulátor

> Spusťte skutečný autopilot ArduPilot nebo PX4 se simulovaným kopterem, letadlem, VTOL, roverem nebo ponorkou na vlastním počítači z MavCraft GCS a vyzkoušejte mise dřív, než poletíte.

Vysouvací panel **Simulátor** spustí na vašem počítači skutečný kód ArduPilot nebo PX4 se simulovaným vozidlem. Použijte ho k učení a k vyzkoušení mise nebo nastavení bezpečnosti, než s nimi poletíte.

Klikněte na **Simulátor** v horní liště, když není připojené žádné vozidlo, nebo klikněte pravým tlačítkem na mapu v pohledu Let a zvolte **Simulovat zde**.

## Spuštění simulovaného vozidla

![Vysouvací panel Simulátor: poloha domova, ArduPilot nebo PX4, typy vozidel, model, firmware, kurz, rychlost simulace, počet vozidel a tlačítko Spustit a připojit](https://docs.uavmatrix.com/cs/img/mavcraft/settings/sim-drawer.webp)

1. **Domov:** přetáhněte oranžový špendlík na mapě tam, kde má vozidlo začít.
2. Vyberte **ArduPilot**, nebo **PX4**, typ vozidla a **Model**.
3. Vyberte verzi **Firmware**. **Stabilní** je obvyklá.
4. Klikněte na **Spustit a připojit**.

Simulátor se stáhne při prvním použití, má několik MB. Potom funguje offline. Vozidlo se pak chová jako skutečné: armujte ho, měňte režim, nahrávejte misi.

- **Rychlost simulace** zrychlí čas, například pro vyzkoušení dlouhé mise.
- **Vozidla** spustí roj. Každé vozidlo dostane vlastní ID, 5 m od sebe.
- **Vymazat parametry** začne s výchozím nastavením místo toho z minule.
- **Běží** vypíše vozidla s tlačítky **Restartovat** a **Zastavit**.

Chcete-li vyzkoušet plán, otevřete [Plán](https://docs.uavmatrix.com/cs/mavcraft/plan/) a zvolte **Letět v simulátoru**. Plán se nahraje za vás.

> **Windows a PX4**
>
> Na Windows běží PX4 ve WSL. Pokud ho nemáte, spusťte jednou v PowerShellu jako správce tento příkaz a restartujte Windows:
>
> ```powershell
> wsl --install
> ```

## Pokročilé

![Sekce Pokročilé: pole pro další příkazový řádek s příkladem --rate 400 a volba Použít vlastní sestavení SITL](https://docs.uavmatrix.com/cs/img/mavcraft/settings/sim-advanced.webp)

- **Další příkazový řádek:** volby předané simulátoru. U PX4 zapisujte parametry jako `NAME=VALUE`.
- **Použít vlastní sestavení SITL:** spustí program, který jste si sami sestavili. Potřebujete to na macOS, nebo pro firmware, který jste změnili.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# pak vyberte build/sitl/bin/arducopter
```

Pro rychlou ukázku bez jakéhokoli nastavení použijte místo toho [demo](https://docs.uavmatrix.com/cs/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/cs/mavcraft/simulator/

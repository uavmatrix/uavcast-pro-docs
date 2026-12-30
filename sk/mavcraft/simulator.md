# Simulátor

> Spustite skutočný autopilot ArduPilot alebo PX4 so simulovaným multikoptérom, lietadlom, VTOL, roverom alebo ponorkou na vlastnom počítači z MavCraft GCS a skúšajte misie skôr, než odletíte.

Panel **Simulátor** spúšťa skutočný kód ArduPilot alebo PX4 na vašom počítači so simulovaným vozidlom. Používajte ho na učenie a na skúšanie misie alebo bezpečnostného nastavenia skôr, než s ním odletíte.

Kliknite na **Simulátor** na hornom paneli, keď nie je pripojené žiadne vozidlo, alebo kliknite pravým tlačidlom na mapu zobrazenia Let a zvoľte **Simulovať tu**.

## Spustenie simulovaného vozidla

![Panel Simulátor: domovská poloha, ArduPilot alebo PX4, typy vozidiel, model, firmvér, kurz, rýchlosť simulácie, počet vozidiel a tlačidlo Spustiť a pripojiť](https://docs.uavmatrix.com/sk/img/mavcraft/settings/sim-drawer.webp)

1. **Domovská poloha:** presuňte oranžový špendlík na mape na miesto, kde má vozidlo začať.
2. Vyberte **ArduPilot** alebo **PX4**, typ vozidla a **Model**.
3. Vyberte verziu **Firmvér**. **Stabilný** je obvyklý.
4. Kliknite na **Spustiť a pripojiť**.

Simulátor sa stiahne pri prvom použití, má niekoľko MB. Potom funguje offline. Vozidlo sa potom správa ako skutočné: armujte ho, meňte režim a nahrajte misiu.

- **Rýchlosť simulácie** zrýchli čas, napríklad na otestovanie dlhej misie.
- **Vozidlá** spustí roj. Každé vozidlo dostane vlastné ID, 5 m od seba.
- **Vymazať parametre** spustí od predvolených nastavení namiesto tých z minulého spustenia.
- V časti **Beží** sú vozidlá s tlačidlami **Reštartovať** a **Zastaviť**.

Ak chcete otestovať plán, otvorte [Plán](https://docs.uavmatrix.com/sk/mavcraft/plan/) a zvoľte **Lietať v simulátore**. Plán sa nahrá za vás.

> **Windows a PX4**
>
> Na Windowse beží PX4 vo WSL. Ak ho nemáte, spustite raz v PowerShell ako správca tento príkaz a potom reštartujte Windows:
>
> ```powershell
> wsl --install
> ```

## Rozšírené

![Časť Rozšírené: pole pre ďalší riadok príkazu s --rate 400 ako príkladom a tlačidlo Použiť vlastný build SITL](https://docs.uavmatrix.com/sk/img/mavcraft/settings/sim-advanced.webp)

- **Ďalší riadok príkazu:** možnosti odovzdané simulátoru. Pre PX4 zadávajte parametre ako `NAME=VALUE`.
- **Použiť vlastný build SITL:** spustí program, ktorý ste si sami zostavili. Potrebujete to na macOS alebo pri firmvéri, ktorý ste upravili.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# potom vyberte build/sitl/bin/arducopter
```

Na rýchly pohľad bez akéhokoľvek nastavenia použite namiesto toho [demo](https://docs.uavmatrix.com/sk/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/sk/mavcraft/simulator/

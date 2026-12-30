# Simuliatorius

> Paleiskite tikrą ArduPilot ar PX4 autopilotą su simuliuotu sraigtasparniu, lėktuvu, VTOL, rover ar povandeniniu aparatu savo kompiuteryje iš MavCraft GCS ir išbandykite misijas prieš skrydį.

Skydelis **Simuliatorius** paleidžia tikrą ArduPilot ar PX4 programinę įrangą jūsų kompiuteryje su simuliuotu aparatu. Naudokite jį mokymuisi ir misijai ar saugos nustatymui išbandyti prieš skrendant.

Spustelėkite **Simuliatorius** viršutinėje juostoje, kai joks aparatas neprijungtas, arba dešiniuoju pelės klavišu spustelėkite skrydžio žemėlapį ir pasirinkite **Simuliuoti čia**.

## Simuliuoto aparato paleidimas

![Simuliatorio skydelis: namų padėtis, ArduPilot arba PX4, aparatų tipai, modelis, firmware, kryptis, simuliacijos greitis, aparatų skaičius ir mygtukas Paleisti ir prisijungti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/sim-drawer.webp)

1. **Namų padėtis:** nutempkite oranžinį žymeklį žemėlapyje į vietą, kur aparatas turi startuoti.
2. Pasirinkite **ArduPilot** arba **PX4**, aparato tipą ir **Modelis**.
3. Pasirinkite **Firmware** versiją. **Stabili** yra įprasta.
4. Spustelėkite **Paleisti ir prisijungti**.

Simuliatorius pirmą kartą atsisiunčiamas, tai keli MB. Po to jis veikia be interneto. Aparatas elgiasi kaip tikras: jį galite armuoti, keisti režimą, įkelti misiją.

- **Simuliacijos greitis** pagreitina laiką, pavyzdžiui, norint išbandyti ilgą misiją.
- **Aparatai** paleidžia spiečių. Kiekvienas aparatas gauna savo ID, 5 m atstumu nuo kitų.
- **Išvalyti parametrus** paleidžia nuo numatytųjų nustatymų, o ne nuo tų, kurie buvo praeitą kartą.
- **Veikia** rodo aparatus su mygtukais **Perkrauti** ir **Sustabdyti**.

Norėdami išbandyti planą, atidarykite [Planavimo rodinį](https://docs.uavmatrix.com/lt/mavcraft/plan/) ir pasirinkite **Skraidinti simuliatoriuje**. Planas įkeliamas jums automatiškai.

> **Windows ir PX4**
>
> Windows sistemoje PX4 veikia WSL aplinkoje. Jei jos neturite, vieną kartą PowerShell programoje, paleistoje kaip administratorius, paleiskite šią komandą ir perkraukite Windows:
>
> ```powershell
> wsl --install
> ```

## Išplėstiniai

![Skiltis Išplėstiniai: laukas papildomai komandų eilutei su pavyzdžiu --rate 400 ir mygtukas Naudoti savo SITL versiją](https://docs.uavmatrix.com/lt/img/mavcraft/settings/sim-advanced.webp)

- **Papildoma komandų eilutė:** parinktys, perduodamos simuliatoriui. PX4 atveju parametrus įveskite kaip `NAME=VALUE`.
- **Naudoti savo SITL versiją:** paleidžia programą, kurią pats sukompiliavote. Jos reikia macOS sistemoje arba pakeistam firmware.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# tada pasirinkite build/sitl/bin/arducopter
```

Greitam pažvelgimui be jokio paruošimo naudokite [demonstraciją](https://docs.uavmatrix.com/lt/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/lt/mavcraft/simulator/

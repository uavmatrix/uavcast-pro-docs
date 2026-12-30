# Szimulátor

> Indítsa el a valódi ArduPilot vagy PX4 autopilótát egy szimulált multikopterrel, repülőgéppel, VTOL-lal, roverrel vagy tengeri járművel a saját számítógépén, a MavCraft GCS-ből, és teszteljen missziókat repülés előtt.

A **Szimulátor** panel a valódi ArduPilot vagy PX4 kódot futtatja a számítógépén, szimulált járművel. Használja tanuláshoz, és misszió vagy biztonsági beállítás tesztelésére, mielőtt valódi járművel repülne.

Ha nincs jármű csatlakoztatva, kattintson a felső sávban a **Szimulátor** gombra, vagy kattintson jobb gombbal a Repülés nézet térképére, és válassza a **Szimulálás itt** lehetőséget.

## Szimulált jármű indítása

![A Szimulátor panel: a home pozíció, az ArduPilot vagy PX4, a járműtípusok, a modell, a firmware, az irány, a szimuláció sebessége, a járművek száma és az Indítás és csatlakozás gomb](https://docs.uavmatrix.com/hu/img/mavcraft/settings/sim-drawer.webp)

1. **Home:** húzza a térkép narancssárga jelölőjét oda, ahonnan a járműnek indulnia kell.
2. Válassza az **ArduPilot** vagy a **PX4** lehetőséget, a jármű típusát és a **Modell** értékét.
3. Válassza ki a **Firmware** verziót. A szokásos a **Stabil**.
4. Kattintson az **Indítás és csatlakozás** gombra.

A szimulátort első alkalommal le kell tölteni, néhány MB. Utána offline is működik. A jármű ekkor úgy viselkedik, mint egy valódi: élesítse, váltson rajta módot, és töltsön fel egy missziót.

- A **Szimuláció sebessége** gyorsabbá teszi az időt, például hosszú misszió teszteléséhez.
- A **Járművek** mezővel rajt indítható. Minden jármű saját azonosítót kap, egymástól 5 m távolságra.
- A **Paraméterek törlése** az alapértelmezett beállításokkal indítja a szimulátort, nem a legutóbbiakkal.
- A **Fut** lista a járműveket mutatja, az **Újraindítás** és a **Leállítás** gombokkal.

A terv teszteléséhez nyissa meg a [Tervezés](https://docs.uavmatrix.com/hu/mavcraft/plan/) nézetet, és válassza a **Repülés a szimulátorban** lehetőséget. A tervet a program automatikusan feltölti.

> **Windows és PX4**
>
> Windowson a PX4 a WSL-ben fut. Ha még nincs telepítve, egyszer futtassa le ezt a parancsot rendszergazdaként a PowerShellben, majd indítsa újra a Windowst:
>
> ```powershell
> wsl --install
> ```

## Haladó

![A Haladó szakasz: egy mező extra parancssorhoz, példaként --rate 400 értékkel, és a Saját SITL-build használata](https://docs.uavmatrix.com/hu/img/mavcraft/settings/sim-advanced.webp)

- **Extra parancssor:** a szimulátornak továbbadott kapcsolók. PX4 esetén a paramétereket `NAME=VALUE` alakban adja meg.
- **Saját SITL-build használata:** a saját fordítású programot futtatja. macOS-en erre van szükség, vagy ha módosított firmware-t használ.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# majd válassza a build/sitl/bin/arducopter fájlt
```

Ha gyorsan, beállítás nélkül szeretne rápillantani, használja helyette a [demót](https://docs.uavmatrix.com/hu/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/hu/mavcraft/simulator/

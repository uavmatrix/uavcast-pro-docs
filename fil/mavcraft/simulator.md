# Simulator

> Patakbuhin ang totoong ArduPilot o PX4 autopilot kasama ang simulated na copter, eroplano, VTOL, rover o sub sa sarili mong computer mula sa MavCraft GCS, at subukan ang mga mission bago ka lumipad.

Pinapatakbo ng **Simulator** drawer ang totoong code ng ArduPilot o PX4 sa computer mo, kasama ang simulated na sasakyan. Gamitin ito para matuto, at para subukan ang isang mission o safety setting bago ka lumipad.

I-click ang **Simulator** sa top bar habang walang nakakonektang sasakyan, o i-right-click ang Fly map at piliin ang **I-simulate dito**.

## Simulan ang simulated na sasakyan

![Ang Simulator drawer: ang home position, ArduPilot o PX4, mga uri ng sasakyan, model, firmware, heading, sim speed, bilang ng sasakyan, at ang button na Simulan at ikonekta](https://docs.uavmatrix.com/fil/img/mavcraft/settings/sim-drawer.webp)

1. **Home:** i-drag ang orange na pin sa mapa papunta sa puwestong pagsisimulan ng sasakyan.
2. Piliin ang **ArduPilot** o **PX4**, ang uri ng sasakyan at ang **Modelo**.
3. Piliin ang bersyon ng **Firmware**. Ang **Stable** ang karaniwan.
4. I-click ang **Simulan at ikonekta**.

Dina-download ang simulator sa unang pagkakataon, ilang MB lang. Pagkatapos nito, gumagana ito offline. Kumikilos ang sasakyan na parang totoo: i-arm ito, magpalit ng mode, mag-upload ng mission.

- **Sim speed** ay nagpapabilis ng oras, halimbawa para subukan ang mahabang mission.
- **Mga sasakyan** ay nagsisimula ng swarm. Bawat sasakyan ay may sariling ID, na 5 m ang pagitan.
- **Burahin ang parameters** ay nagsisimula mula sa default na setting sa halip na ang mga galing sa huling beses.
- **Tumatakbo** ay naglilista ng mga sasakyan, kasama ang **I-restart** at **Ihinto**.

Para subukan ang isang plano, buksan ang [Plano](https://docs.uavmatrix.com/fil/mavcraft/plan/) at piliin ang **Lumipad sa simulator**. Ina-upload ang plano para sa iyo.

> **Windows at PX4**
>
> Sa Windows, tumatakbo ang PX4 sa WSL. Kung wala ka nito, patakbuhin ito nang isang beses sa PowerShell bilang administrator, saka i-restart ang Windows:
>
> ```powershell
> wsl --install
> ```

## Advanced

![Ang Advanced section: field para sa dagdag na command line na may --rate 400 bilang halimbawa, at Gamitin ang sarili kong SITL build](https://docs.uavmatrix.com/fil/img/mavcraft/settings/sim-advanced.webp)

- **Dagdag na command line:** mga opsyong ipinapasa sa simulator. Para sa PX4, i-type ang mga parameter bilang `NAME=VALUE`.
- **Gamitin ang sarili kong SITL build:** nagpapatakbo ng program na ikaw mismo ang nag-build. Kailangan ito sa macOS, o para sa firmware na binago mo.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# pagkatapos piliin ang build/sitl/bin/arducopter
```

Para sa mabilisang pagtingin nang walang anumang setup, gamitin na lang ang [demo](https://docs.uavmatrix.com/fil/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/fil/mavcraft/simulator/

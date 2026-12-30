# Simulator

> Start the real ArduPilot or PX4 autopilot with a simulated copter, plane, VTOL, rover or sub on your own computer from MavCraft GCS, and test missions before you fly.

The **Simulator** drawer runs the real ArduPilot or PX4 code on your computer with a simulated vehicle. Use it to learn, and to test a mission or a safety setting before you fly it.

Click **Simulator** in the top bar while no vehicle is connected, or right-click the Fly map and choose **Simulate here**.

## Start a simulated vehicle

![The Simulator drawer: the home position, ArduPilot or PX4, the vehicle types, model, firmware, heading, sim speed, number of vehicles, and the Start and connect button](https://docs.uavmatrix.com/img/mavcraft/settings/sim-drawer.webp)

1. **Home:** drag the orange pin on the map to where the vehicle should start.
2. Choose **ArduPilot** or **PX4**, the type of vehicle and the **Model**.
3. Choose the **Firmware** version. **Stable** is the usual one.
4. Click **Start and connect**.

The simulator is downloaded the first time, a few MB. After that it works offline. The vehicle then behaves like a real one: arm it, change mode, upload a mission.

- **Sim speed** makes time go faster, for example to test a long mission.
- **Vehicles** starts a swarm. Each vehicle gets its own ID, 5 m apart.
- **Wipe parameters** starts from the default settings instead of those from last time.
- **Running** lists the vehicles, with **Restart** and **Stop**.

To test a plan, open [Plan](https://docs.uavmatrix.com/mavcraft/plan/) and choose **Fly in simulator**. The plan is uploaded for you.

> **Windows and PX4**
>
> On Windows, PX4 runs in WSL. If you don't have it, run this once in PowerShell as administrator and restart Windows:
>
> ```powershell
> wsl --install
> ```

## Advanced

![The Advanced section: a field for an extra command line with --rate 400 as an example, and Use my own SITL build](https://docs.uavmatrix.com/img/mavcraft/settings/sim-advanced.webp)

- **Extra command line:** options passed on to the simulator. For PX4, type parameters as `NAME=VALUE`.
- **Use my own SITL build:** runs a program you have built yourself. You need this on macOS, or for firmware you have changed.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# then pick build/sitl/bin/arducopter
```

For a quick look without any setup, use the [demo](https://docs.uavmatrix.com/mavcraft/connections/#demo) instead.

Source: https://docs.uavmatrix.com/mavcraft/simulator/

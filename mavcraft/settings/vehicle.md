# Vehicle, Outputs and Preflight

> Arm, take off, change flight mode and check vehicle health in MavCraft GCS. Move servos and relays, run RC aux functions, and set up the preflight checklist.

These three tabs on the right edge are about the vehicle in front of you.

## Actions

![The Actions section of the Vehicle drawer: Slide to arm, Arm and take off 10 m, Arm and start mission, RTL, Land, Takeoff altitude 10 m, and Ground speed with a Set button](https://docs.uavmatrix.com/img/mavcraft/settings/vehicle-actions.webp)

- **Slide to arm:** drag the handle all the way across. Slide again to disarm.
- **Arm and take off:** arms and climbs to the **Takeoff altitude** you set below the buttons.
- **Arm and start mission:** flies the mission that is on the vehicle.
- **RTL** returns home. **Land** lands where the vehicle is.
- **Ground speed:** changes the speed in flight.

> **danger**
>
> Motors can start as soon as the vehicle is armed. Keep people away from the propellers, and remove the propellers when you test on a bench.

## Flight modes

![The Flight modes section with one button per mode, such as Stabilize, Guided, Loiter and RTL](https://docs.uavmatrix.com/img/mavcraft/settings/vehicle-modes.webp)

Click a mode to switch to it. The list shows the modes this vehicle has. While the vehicle is armed, MavCraft asks before it switches to a mode that needs the pilot's sticks.

## Health

![The Health section: RC OK, EKF variance 0.10, vibration, CPU load and link quality, with good values in green](https://docs.uavmatrix.com/img/mavcraft/settings/vehicle-health.webp)

- **EKF variance:** how sure the autopilot is of its position. Green is good. ArduPilot warns at 0.8.
- **Vibration:** on the three axes, in m/s². Stay below 30.
- **CPU load** of the flight controller.
- **Link:** messages per second, and how many were lost.

## Setup and calibration

![The Setup and calibration section with buttons for each setup page, and Reboot vehicle](https://docs.uavmatrix.com/img/mavcraft/settings/vehicle-setup.webp)

Each button opens a page in **Setup**, such as the frame, compass, radio and motor test. **Reboot vehicle** restarts the flight controller. It works only while the vehicle is disarmed.

## Outputs

The **Outputs** tab moves servos and switches relays by hand, for a gripper, a light or a camera trigger.

> **warning**
>
> Outputs that drive motors or control surfaces can move the vehicle. MavCraft hides them until you click **+4 motor outputs**, and asks before it sends anything to them or while the vehicle is armed. Remove the propellers before you test.

### Servo outputs

![The Servo outputs section: one row per output with Low, Mid, High and Toggle buttons. Output 9 is named Gripper and output 10 Lights](https://docs.uavmatrix.com/img/mavcraft/settings/outputs-servos.webp)

- **Low**, **Mid** and **High** send that PWM value. **Toggle** goes to Low or High, whichever is further away.
- Click the pencil to **name an output** and set its Low and High values. They start at 1100 and 1900 µs, and are saved for this vehicle.
- ArduPilot only lets you move outputs that are unassigned, RC passthrough, gripper or sprayer. Others are marked **in use**.

### Relays

![The Relays section with one relay named Spotlight and the buttons Off, On and Toggle](https://docs.uavmatrix.com/img/mavcraft/settings/outputs-relays.webp)

One row for each relay that is set up on the vehicle. Click the pencil to name them.

No relays in the list? Set a relay's function and pin in Params, for example:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Aux functions

![The Aux functions section with rows for Camera Trigger, Gripper, Fence Enable and Relay2 On/Off, each with Low, Mid and High](https://docs.uavmatrix.com/img/mavcraft/settings/outputs-aux.webp)

Runs one of ArduPilot's RC aux functions without a switch on the transmitter. Pick a function in the list, then click **Low**, **Mid** or **High** as if you moved the switch. Click **+** to add a row. Rows are saved for this vehicle.

### PX4 outputs

![The Offboard actuators section on a PX4 vehicle: Actuator 1 on MAIN 5 and Actuator 2 on MAIN 6, with Low, Mid and High](https://docs.uavmatrix.com/img/mavcraft/settings/px4-actuators.webp)

On PX4 you can move the outputs that are set to **Offboard Actuator Set 1** to **6**. Set that function under **Setup › Actuators** first. **Live outputs** shows the value on every output right now.

## Preflight

The **Preflight** tab shows your checklist, with a separate list for copters, planes, VTOLs and rovers. MavCraft picks the list that fits the connected vehicle. The counter at the top shows how many items have passed.

### Autopilot checks

![The Autopilot checks section: Can't arm, with Compass not calibrated in red and a Fix link](https://docs.uavmatrix.com/img/mavcraft/settings/preflight-autopilot.webp)

What the autopilot itself says about arming. If it can't arm, each reason is listed here, and **Fix** opens the page where you can solve it.

### Automatic checks

![The Automatic section: GPS fix, satellites, battery, EKF and other checks with a green, yellow or red dot, the value now and the limit](https://docs.uavmatrix.com/img/mavcraft/settings/preflight-automatic.webp)

MavCraft reads these from the vehicle. Green has passed, red has not, and yellow means there is no information yet. The grey number on the right is the limit. Click the pencil at the top of the drawer to change the limits, or to add and remove checks.

### Manual checks

![The Manual section: a list of checkboxes, such as Props secure and undamaged, and Battery strapped down](https://docs.uavmatrix.com/img/mavcraft/settings/preflight-manual.webp)

Things only you can see. Tick them off as you walk around the vehicle. The ticks are cleared after each flight. Use the pencil to write your own items.

### Options

![The Options section with Warn when arming turned on](https://docs.uavmatrix.com/img/mavcraft/settings/preflight-options.webp)

**Warn when arming** asks first if you slide to arm with open items. It never blocks arming.

Source: https://docs.uavmatrix.com/mavcraft/settings/vehicle/

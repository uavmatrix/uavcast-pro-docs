# Flight controls

> Use the Flight controls gadget on the MavCraft GCS Fly view to pause or continue a vehicle, change its altitude or speed, abort a landing, and resume a stopped mission.

MavCraft GCS is in alpha. Expect bugs, and test in-flight commands carefully before you rely on them.

The **Flight controls** gadget is a small row of in-flight buttons on the Fly view. It acts on the vehicles you have selected in the [Fleet](https://docs.uavmatrix.com/zh-cn/mavcraft/fleet/) panel, or on the active vehicle when none are selected.

## The Flight controls gadget

![The Flight controls row: a Pause button in orange, an altitude button showing 42 m with an up-and-down arrow, and a speed button showing 6.5 m/s with a gauge. The row has a dark rounded background](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

The row is a gadget on the Fly view. It sits in the upper right corner, just left of **+ Gadget**, and the Fly view starts with it once. Its buttons show live values: the altitude and the speed of the vehicle you are controlling.

- Remove it like any gadget. To add it back, choose **Gadget**, then **Flight controls**. There is one row per Fly view.
- Move it, style it or lock it like any other gadget. The row takes its width from its buttons and cannot be resized.
- Right-click the row and choose **Edit flight controls** to add, remove or drag buttons. You can also add your own action buttons, pressed with the same confirmation as a control panel.
- Each kind of vehicle keeps its own list: copters, planes, VTOL planes, rovers and boats, subs, and other vehicles. **Reset for ...** puts one list back to the defaults.

The row shows the built-in controls below. A control appears only when the selected vehicles can use it.

| Control | Shows when | Works when |
| --- | --- | --- |
| Pause, then Continue | The vehicle has a Hold mode | Pause: it is armed and not paused. Continue: it is paused |
| Altitude | The vehicle can change altitude | It is armed and flying |
| Speed | The vehicle can change speed | It is armed |
| Radius | The vehicle is a plane | Always |
| Abort landing | The active vehicle is flying a landing in a mission | Always |

## Pause and Continue

![The Flight controls row while a vehicle is paused: the Pause button has changed to an orange Continue button with a play icon, followed by the altitude button showing 42 m and the speed button showing 6.5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pause** stops the selected vehicles where they are. In a mission, **Continue** picks the mission up again. While a vehicle is paused, its Pause button becomes **Continue**, and the button stays highlighted.

Where the vehicle's flight mode can stop in place, Pause keeps it in that mode. In other modes, Pause switches the vehicle to its Hold mode. Continue asks for a preview and a slide, like the other commands that send to the vehicle.

Pause asks for a second click by default. You can change that in **Edit flight controls**.

## Change altitude

![The Change altitude panel: a Now 42 m readout, a minus button, a field with 42 and the unit m, a plus button, the line Above home, and an orange button reading Go to 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Click the altitude button to open **Change altitude**. The panel shows the current altitude as **Now**, and the target above home in the unit you use. Set it with the **−** and **+** buttons or type it in, then press **Go to** the new height. When the target is the current altitude, the panel says so and the button is off.

With several vehicles selected, the panel starts from the highest one. The command goes through the same preview as the other fleet commands, so you can check each vehicle before you slide to send.

Altitude can also be set to step by a fixed amount with each click, instead of opening the panel. Choose **Steps** for it in **Edit flight controls**.

## Change speed

![The Ground speed panel: a Now 6.5 m/s readout, a minus button, a field with 7 and the unit m/s, a plus button, and an orange button reading Set 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Click the speed button to open the speed panel. It is titled **Ground speed** for most vehicles, or **Airspeed** for planes, and shows the current value as **Now**. Set the target with **−** and **+**, or type it in, then press **Set** with the new speed.

A speed change is taken only in Auto or Guided. In any other mode, the preview warns that it is *Not taken in ...*, so change the mode first.

## Radius (planes)

The **Radius** button appears for planes only. It sets the circle radius that planes fly when they loiter, in Loiter, Guided, Return and mission loiters. Set it before takeoff too.

## Orbit here

**Orbit here** is not on the row. Right-click a point on the map and choose **Orbit here…**. A card asks for the radius, the direction, the speed and the altitude, and a circle on the map shows the orbit, which you can drag to resize it.

Only vehicles that can circle a point offer it. For a copter, the throttle stick still climbs and descends in circle mode, so keep it centred while the vehicle orbits. The preview says when a vehicle flies to the centre in Guided first and then out to the circle.

## Abort landing

**Abort landing** appears only while the active vehicle flies the landing part of a mission. It is a go-around: the vehicle climbs out to the landing's abort altitude and flies the landing again. It asks for a second click by default.

The button shows only for vehicles that can go around, such as ArduPlane and QuadPlane.

## Resume mission

**Resume mission** is a card on the Fly view. It appears after a mission has stopped, for example after Return, Land, or a disarm, and it tracks where the vehicle stopped:

- While the vehicle is still armed, the card offers **Continue mission at WP** and a waypoint number.
- Once the vehicle is disarmed, you choose **Resume from** a waypoint with a stepper. The card can then **Upload mission from WP** and say *Arm the vehicle, then start the mission*.
- When the vehicle has landed after the last waypoint, the card says *Landed after the last waypoint* and asks whether to remove the mission from the vehicle. **Keep** leaves it there.

Resuming skips the waypoints already flown and keeps the takeoff, speed and camera settings of the plan.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/flight-controls/

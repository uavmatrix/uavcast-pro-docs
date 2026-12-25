# Safety

> Set what your ArduPilot or PX4 vehicle does on low battery, lost radio or lost ground station, plus return altitude, landing speed and geofence, in MavCraft GCS.

The **Safety** tab on the right edge sets what the vehicle does by itself when something goes wrong. These settings are parameters on the vehicle, so they keep working when MavCraft is closed.

A value is sent to the vehicle when you change it. You see only the sections and settings your vehicle has. The pictures here show an ArduPilot copter. **Show all parameters** opens the full list in Params.

> **Test before you trust it**
>
> After a change, check it on the ground with the propellers removed, or fly it in the [simulator](https://docs.uavmatrix.com/mavcraft/simulator/) first.

## Battery

![The Battery section: low voltage 14 V with action RTL, critical voltage 13.2 V with action Land, low capacity off and capacity 5200 mAh](https://docs.uavmatrix.com/img/mavcraft/settings/safety-battery.webp)

There are two levels. **Low** should leave enough power to fly home. **Critical** is the last chance to land.

- **Low voltage** and **Low action:** usually **RTL**.
- **Critical voltage** and **Critical action:** usually **Land**.
- **Low capacity:** also counts as low when less than this many mAh are left. 0 turns it off.
- **Capacity:** the size of the battery in mAh.

A common start for LiPo is 3.5 V per cell for low and 3.3 V for critical. For 4 cells that is 14.0 V and 13.2 V. Check the data sheet of your battery.

On PX4 the levels are in percent: **Low**, **Critical** and **Emergency threshold**.

## Radio

![The Radio section: Radio action RTL and Radio PWM 975 µs](https://docs.uavmatrix.com/img/mavcraft/settings/safety-radio.webp)

What the vehicle does when the transmitter signal is lost.

- **Radio action:** usually **RTL**.
- **Radio PWM:** the signal counts as lost when throttle is below this value. Set it at least 10 µs below your lowest throttle, and above what the receiver sends when it has lost the transmitter.

On PX4, **Radio loss timeout** is how long the signal must be gone.

## GCS link

![The GCS link section: GCS action RTL and GCS timeout 5 seconds](https://docs.uavmatrix.com/img/mavcraft/settings/safety-gcs.webp)

What the vehicle does when it no longer hears MavCraft.

- **GCS action:** what to do. Turn this on when you fly without a transmitter, for example over 4G.
- **GCS timeout:** how many seconds to wait. A mobile network can have short gaps, so 5 seconds or more avoids false alarms.

> **note**
>
> With this on, closing MavCraft or its link in flight also triggers the action.

## EKF

![The EKF section: EKF action Land and EKF threshold 0.8](https://docs.uavmatrix.com/img/mavcraft/settings/safety-ekf.webp)

The EKF works out where the vehicle is. When it is no longer sure, for example with bad GPS or a disturbed compass, this action starts. Keep the threshold at 0.8 unless you know why you are changing it.

## Return

![The Return section: return altitude 30 m, return speed 0, loiter at home 5 seconds and land speed 0.5 m/s](https://docs.uavmatrix.com/img/mavcraft/settings/safety-return.webp)

- **Return altitude:** the vehicle climbs to this height before it flies home. Set it higher than every tree, mast and building around you.
- **Return speed:** 0 uses the vehicle's normal speed.
- **Loiter at home:** how long it waits above home before it lands.
- **Land speed:** the speed for the last part of the landing.

## Geofence

![The Geofence section: Fence on, max altitude 100 m, radius 300 m and fence action RTL or Land](https://docs.uavmatrix.com/img/mavcraft/settings/safety-fence.webp)

A limit the vehicle turns back at.

- **Fence:** on or off.
- **Max altitude** and **Radius:** measured from home.
- **Fence action:** what happens when it gets there.

To draw keep-in and keep-out areas on the map, use the **Fence** tab in [Plan](https://docs.uavmatrix.com/mavcraft/plan/).

## Offboard (PX4)

![The Offboard section on a PX4 vehicle: Offboard loss action Position mode](https://docs.uavmatrix.com/img/mavcraft/settings/px4-offboard.webp)

What a PX4 vehicle does when a companion computer that flies it in Offboard mode goes quiet.

## Other autopilots

Some flight controllers report themselves as ArduPilot or PX4 but use their own parameter names. MavCraft then lists the parameters that look safety related. Read the manual of the flight controller before you change them.

Source: https://docs.uavmatrix.com/mavcraft/settings/safety/

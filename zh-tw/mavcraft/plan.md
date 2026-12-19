# Plan view

> Build a mission in the MavCraft GCS Plan view, write it to the vehicle, start or resume it, check its stats, add survey patterns and fences, and cache its map for offline flying.

The Plan view is where you build a mission: the waypoints, takeoff, land and return items a vehicle flies. Open it from the **Plan** button in the left rail.

> **Alpha software**
>
> MavCraft GCS is in alpha. Check every mission on the map and in the list before you write it, and test it in the simulator first.

## Overview

![The Plan view: the map at the top with a six-item mission drawn over satellite imagery of Mestia, Georgia, and the mission list in a panel below it, with the Write button and the Mission, Fence and Rally tabs in the toolbar](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

The map fills the top of the screen. The **mission list** runs along the bottom: one row per item, with the command, its parameters, the position, the altitude and frame, and the distance, gradient, bearing and estimated time from the item before it. The first row, **Home**, is always there.

You can plan without a vehicle. Add, move and save waypoints with nothing connected. **Read** and **Write** need a vehicle that MavCraft can see, so they stay greyed out until one connects. A plan you have changed shows an **Unsaved** marker.

## Create a mission

- **Add a waypoint:** click the map. The waypoint goes at the end of the mission, at the default altitude and frame set in the toolbar.
- **Add other items:** use **+Takeoff**, **+Waypoint**, **+Land** or **+RTL** in the toolbar, or use the **+** button on a row to add an item after it.
- **Edit a row:** change its command from the list, or type its values in the row.
- **Reorder:** drag a row by its grip to a new place in the list. You can also select a row and use the **Move up** and **Move down** arrows.
- **Delete:** select a row and press **Delete**, or use the delete button on the row.

Home always stays first. A waypoint at 0° 0° has no position: MavCraft marks it as such, because ArduPilot would fly it as "where the vehicle is now". Click that row's marker, then drag it to the place you want.

## Write the mission to the vehicle

![Close-up of the mission list rows, with the Written to Vehicle 1 chip, Read and Write buttons above them, and the Command, P1 to P4, Lat, Lon and Alt columns](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Press **Write** in the toolbar to send the mission to the connected vehicle. **Read** does the reverse: it loads the vehicle's mission onto the map.

![The Plan toolbar with the Mission, Fence and Rally tabs, a green chip reading Written to Vehicle 1, 6 items, 7:16 PM, and the Read and Write buttons](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

The chip next to the buttons says what the vehicle has:

- **Writing to vehicle, with a progress bar:** the items are going across. The chip counts them as they are sent.
- **Written to vehicle, with the item count and the time:** the vehicle has this plan.
- **Not on the vehicle yet:** the plan on the screen has changed since it was written or read. Press **Write** to send it.
- **Has another plan:** the vehicle's plan was replaced from another ground station or a script. Read it, or write this one.
- **Not written, with a reason:** the vehicle refused an item. The reason names what is wrong, for example "invalid item" or "its altitude frame is not supported". Click the message to select the item it is about, change it, and write again.

## Start a mission

Start the written mission from the **Actions** section of the **Vehicle** drawer on the Fly view. Start mission asks you to confirm before it runs. **Arm and start mission** arms the vehicle first if it is not armed.

- **Resume mission:** if the vehicle stopped partway, for example after RTL or a landing, the **Resume mission** card on the Fly view offers to carry on from a waypoint you choose. Step the waypoint with the arrows, then continue. If no waypoint was reached yet, the card says the mission will start from the beginning.
- **Abort landing:** while the vehicle is armed, in AUTO and flying a landing item, **Abort landing** appears. It makes the vehicle climb to the landing's abort altitude and fly the landing again. It is for ArduPlane and QuadPlane only.
- **Change speed:** the Fly view can change the cruise speed in flight. ArduPlane takes it in AUTO, GUIDED or AVOID_ADSB. Copter takes it in AUTO, GUIDED, RTL, FOLLOW or AVOID_ADSB. A jump of 5 m/s or more up asks you to confirm.
- **Orbit here:** right-click a point on the map and choose **Orbit here…** to set its radius, direction, speed and altitude. It needs a flying vehicle that can orbit.

## Mission stats

The item count at the end of the toolbar opens the mission stats panel (its tooltip reads "Show mission stats"). It works out what the mission takes before you fly it.

![The Flight time group of the mission stats panel: total 12:23, cruise 11:18, climb 0:12, descent 0:53, holds and delays 0:00 and return home 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Flight time:** the total, and how much of it is cruise, climb, descent, holds and delays, and the return home.
- **Route:** the distance, how much of it is flown home, the farthest point from home, and the height above home and above the ground.
- **Battery:** the charge used and what is left at landing. This needs the battery capacity set in **Setup › Battery**. The average current comes from this vehicle's flights over a minute or longer, or you can type your own value.
- **Other:** the number of photo items, how the mission ends, and the climb and descent rates.

The heights above the ground need terrain elevation, set under **Map settings**. Without it, MavCraft counts terrain heights as heights above home.

## Survey, fence and rally

- **+Survey:** adds a survey pattern. **Grid** flies lanes back and forth over an area. **Corridor** flies lanes along a road, river or power line. **Structure** flies rings around a building or tower, layer by layer. A vehicle type that cannot fly survey missions shows these options as unavailable.
- **Fence:** the **Fence** tab draws keep-in and keep-out areas and circles. Keep-in areas are where the vehicle must stay. Keep-out areas are where it must not go. Set what the vehicle does at the fence in the **Safety** drawer. See [Settings drawers](https://docs.uavmatrix.com/zh-tw/mavcraft/settings/).
- **Rally:** the **Rally** tab adds rally points. Click the map to place each one.

![The Fence tab of the Plan toolbar, with Read and Write buttons, the four buttons Keep-in area, Keep-in circle, Keep-out area and Keep-out circle, and the message that no zones are set yet](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

The Fence and Rally tabs have their own **Read**, **Write**, **Load** and **Save** buttons.

## Cache this mission for offline use

**Cache this mission** (the cloud icon in the toolbar) downloads the map tiles and terrain around the mission, so you can fly it without internet. A dot on the button shows whether the area is cached (green) or partly cached (amber). The offline preflight item, under **Plan › Cache this mission**, lists what is missing.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plan/

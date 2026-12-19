# Fleet

> Use the Fleet panel in the MavCraft GCS Fly view to select, command and fly several drones, lead a formation and send one plan to a fleet.

MavCraft GCS is in alpha. Expect bugs, and test any new workflow carefully before you rely on it.

The **Fleet** panel lists every vehicle you have paired with MavCraft GCS. Pick one or several vehicles in it, then send them commands, fly them in formation or give them the same plan.

## The Fleet panel

![The Fleet panel in the Fly view with four vehicles: Copter 1 is active and armed at 42 m with 76 percent battery; Copter 2 is also armed and selected; Copter 3 is disarmed in Loiter with a battery warning; Copter 4 is armed with a stale link. The command bar sits at the bottom of the panel](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Each row shows one vehicle:

- Its name, with **ACTIVE** and a crown on the active vehicle.
- Its flight mode, altitude above home and distance to home, or a warning such as *Battery at 31%*.
- **ARMED** or **Disarmed**, its battery level, and a dot for the link: green when the data is current, amber when it is stale, red when the link is lost.

The panel header shows how many vehicles are selected, out of the total.

## Select and make a vehicle active

- Click a row to select that vehicle. Shift-click or Ctrl-click adds a vehicle to the selection.
- Double-click a row, or press Enter on it, to make that vehicle **active**. The HUD, Setup and Parameters follow the active vehicle, unless you keep the HUD on one vehicle with **Keep HUD on this vehicle**.
- **Select all** picks every vehicle. **Clear** empties the selection.
- With two or more vehicles selected, **Save as group** names the selection. Saved groups appear as chips above the rows: click a chip to select its members, and use its delete button to remove the group.
- Right-click a row to open its menu.

![The right-click menu for Copter 2 in the Fleet panel: Show on map, Make active, Keep HUD on this vehicle, Follow me, Lead a formation, Setup, Parameters, Video, Name and colour, Vehicle icon, Vehicle labels, Groups, Mode, Return to launch, Land, Stop and hold, Disconnect and Unpair](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

The menu has these actions for one vehicle:

- **Show on map** centres the map on it and follows it.
- **Make active**, **Keep HUD on this vehicle**, **Setup**, **Parameters** and **Video**.
- **Follow me…** and **Lead a formation**.
- **Name and colour**, **Vehicle icon**, **Vehicle labels** and **Groups**.
- **Mode**, **Return to launch**, **Land** and **Stop and hold**, which act on this vehicle only.
- **Disconnect** stops listening to the vehicle but keeps it paired. **Unpair** removes it from the fleet.

## Command the selection

The command bar at the bottom of the panel sends commands to the selected vehicles. With nothing selected, it sends to the whole fleet, and the label says so (*Command, all 4 vehicles*).

![The Fleet command bar for two selected vehicles: Arm, Takeoff, Mission, Mode, RTL, Land and Disarm buttons in a row; below them a Formation button and a red Hold to stop all bar](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

The buttons are **Arm**, **Takeoff**, **Mission**, **Mode**, **RTL**, **Land** and **Disarm**. **Mode** lists the flight modes that all the targets share, then the ones only some of them have.

Each command opens a preview before anything is sent. The preview says what happens to each vehicle, for example *Lands here from 40 m*, and it lists any vehicle that is skipped and why, such as *Already disarmed*. You can stagger the altitudes, so each vehicle climbs a step higher than the one before, and set a start gap in seconds, so vehicles start one after another. Slide to send.

**Hold to stop all** stops every armed vehicle where it is. Press and hold it for one second.

## Formation flight

A formation has one leader and wingmen. The leader flies as usual, and the wingmen keep their places around it.

![The Fly in formation dialog with Copter 1 as leader, the Vee shape selected, spacing 15 m and height layers 5 m. Copter 2 is ticked as a wingman at layer 1 and 5 m higher; Copter 3 is ticked but not flying; Copter 4 is not ticked. A slider at the bottom reads Slide to start with 1 wingman](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

To start a formation:

1. Select the vehicles, two or more, and choose **Formation** in the command bar. Or right-click a vehicle and choose **Lead a formation**.
2. Pick the **Leader**. The active vehicle is chosen first.
3. Pick a shape: Vee, Line abreast, Column, Echelon right, Echelon left, Diamond, Box or Circle.
4. Set **Spacing**, from 5 to 200 m between neighbouring places, and **Height layers**, from 0 to 20 m, so no two wingmen fly at the same height.
5. Tick the wingmen. A wingman must be armed and flying, with a position, to join. A vehicle that is not ready says why, such as *Not flying*.
6. Slide to start.

From then on, wingmen switch to Guided and follow the leader's position and heading. Fly to, Mission, Hold, altitude and speed sent to the group go to the leader, and the wingmen follow it. Return, Land and mode changes go to every vehicle. A wingman leaves the formation when its mode changes or you send it a command of its own. Planes fly at a point ahead of their place and speed up or slow down to keep it.

**Stop** in the formation bar, in the Fleet panel, ends the formation, and the wingmen hold where they are until you send them a command. If the leader is lost or disarms, every wingman holds.

## Send one plan to a fleet

In the Plan view, the **To fleet** button in the toolbar sends one plan to several vehicles, each on its own route. It needs two or more vehicles in the fleet.

![The Plan view toolbar with the Mission, Fence and Rally tabs, the Read and Write buttons, the To fleet button with a group icon, and a partly visible Fly button](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Every vehicle gets its own copy of the plan. You choose how the routes are shared out:

- **Side by side** gives each vehicle the whole plan, moved sideways from the next one, with a gap between the routes.
- **Split lanes** shares out the waypoints, so each vehicle flies its own run of survey lanes.

You can also set the height step between vehicles, the start gap in seconds, and the distance the routes must keep apart. Before anything is sent, MavCraft checks the routes against each other over time and warns if two vehicles come closer than the keep-apart distance.

## Add a drone

![The header of the Fleet panel: the Fleet title, a count of 2 of 4 selected, Clear and Select all links, a + Add button, and the minimize and open-in-window icons](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Click **+ Add** in the Fleet panel header to connect one more vehicle next to the ones already connected. Enter its Connect ID, UDP port, TCP address or USB port. The same form is opened by **Add vehicle** in the Connections drawer.

Vehicles that MavCraft hears on a link but that are not in the fleet appear under **New vehicle seen**. Only vehicles you add get commands. A vehicle that shares a system ID with another vehicle asks you to give it a new ID.

## Minimize and pop out

The Fleet panel header also has two buttons:

- **Minimize** moves the fleet into the navigation.
- **Open the fleet in its own window** shows the panel in a separate window. Selection and follow settings stay in step between the main window and the Fleet window.

For the in-flight controls that act on the selected vehicles, see [Flight controls](https://docs.uavmatrix.com/zh-tw/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/fleet/

# Fly view

> Use the MavCraft GCS Fly view: the HUD and its options, the HUD layout editor, right-click menus on the map, HUD and vehicles, and the map's direction lines, labels and airspace.

The Fly view is where you watch and control a vehicle. The map fills the screen. The HUD sits in a panel at the top left, and the messages strip runs along the bottom. The top bar shows the vehicle's name, firmware, arm state, flight mode, GPS fix, battery and the link.

![The Fly view with a copter connected: HUD at top left, map, telemetry strip at the bottom left and the drawer tabs on the right](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Left rail:** switch between Fly, Plan, Setup, Params and Tools. Logs, App and Help sit at the bottom.
- **Right rail:** opens the vehicle settings drawers. See [Settings drawers](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/).
- **Telemetry strip:** altitude, ground speed, climb, heading, home distance, waypoint, throttle and current. Turn it off under **Map › Telemetry strip** if you want a clearer map.
- **Flight controls** and **Gadget** (top right) add your own instruments. See [Gadgets](https://docs.uavmatrix.com/zh-cn/mavcraft/gadgets/).
- **Map or video in the main view:** double-click the HUD or video panel to swap it with the main view.

## HUD

The HUD is the cockpit display: artificial horizon, pitch ladder, heading tape, speed and altitude tapes, and the status items. Drag it to move it, and drag a corner to resize it. Right-click it for its menu.

Pin the HUD to one vehicle with **Keep HUD on this vehicle** (in the vehicle's right-click menu) so that picking another vehicle does not move it.

### HUD options

Right-click the HUD (or the video) to open its menu:

| Option | What it does |
| --- | --- |
| **HUD overlay: Full, Minimal, Off** | How much of the HUD is drawn over video. |
| **Main view: Map or Video** | Which view fills the screen. |
| **Edit HUD layout…** | Move, resize, hide or restyle each element. See below. |
| **User items** | Add extra telemetry values to the HUD. |
| **Sky and ground colour** | Change the two colours of the horizon, or reset them. |
| **Battery cell voltage** | Show volts per cell: off, automatic from the voltage, or a set number of cells. |
| **Synthetic vision** | Show the terrain behind the HUD, with the map draped over it. |
| **Show icons** | Show or hide the link bars and the home and waypoint markers. |
| **Speed and altitude tapes** | Speed from ground or airspeed, and altitude above home or above sea level. |
| **HUD items** | Show or hide each item: heading, speed, altitude, connection, cross-track error, roll and pitch, GPS, battery, battery 2, EKF, vibration, pre-arm status, angle of attack, wind, clock and autopilot messages. |
| **Swap map and video** | Swap the views (press **V**). |
| **Full screen** | Fill the window with the HUD or video. |

The menu also has **Video** (pick a stream, record it, or open it in its own window), **Stream stats** and **Tap to aim gimbal**. These are covered on the Video tab in [Settings drawers](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/#video).

### HUD layout editor

Choose **Edit HUD layout…** to change the HUD. Each vehicle type has its own layout: multicopter, helicopter, plane, VTOL plane, rover, boat, submarine and other. Your first change gives that type its own layout. Without a vehicle connected, the editor shows sample values.

- **Move** an element by dragging it. **Resize** it from a corner. Hold **Alt** to place it without snapping to the grid.
- **Hide** an element with **Del** or the eye icon in the **Elements** list.
- **Undo** and **redo** with **Ctrl+Z** and **Ctrl+Shift+Z**.
- For each element you can set its colour, opacity, background, size, line thickness, outline and text size and weight. The pitch ladder has spacing, range, roll arc and tick settings.
- **Copy to…** gives other vehicle types this layout. **Export** saves the layout to a file, and **Import** loads one.
- **Reset to default** puts every element back for that vehicle type.
- **Add value** puts any telemetry value on the HUD.

Press **Done** to leave the editor.

![The HUD layout editor for a multicopter, with the Elements list on the right](https://docs.uavmatrix.com/zh-cn/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![The HUD right-click menu](https://docs.uavmatrix.com/zh-cn/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Right-click the map

Right-click anywhere on the map. The top of the menu shows the coordinates and the height and bearing from the vehicle. Items that need a flying vehicle are greyed out until one is connected.

| Option | What it does |
| --- | --- |
| **Fly to here** | Sends the vehicle to this point, keeping its altitude. Preview first. |
| **Fly to here at altitude…** | The same, at an altitude you choose. |
| **Fly to coordinates…** | Type a position to fly to. |
| **Orbit here…** | Circle this point: radius, direction, speed and altitude. Drag the handle on the map to change the radius. |
| **Take off…** | Take off and choose the altitude. Preview first. |
| **Point camera here** | Aim the vehicle and gimbal at this point. **Point camera at coordinates…** does the same for a typed position. |
| **Take picture now** and **Gimbal** | Trigger the camera, or look straight down or forward. **Stop pointing** clears the target. |
| **Camera footprint** | Draw what the camera sees, and one footprint per picture to check overlap. |
| **Set home** | Set home here, or set the EKF origin for flying without GPS. |
| **Jump to mission item** | Continue the mission from one of its items. |
| **Points of interest** | Add a point here, delete points, or save and load them as a file. |
| **Measure distance from here** | Click to set the end point. Click again or press **Esc** to clear. |
| **Copy coordinates** | Copy the position as decimal degrees or degrees, minutes and seconds. |
| **Fence distance** | Draw a ring at the geofence radius around home. |
| **Simulate here** | Start an ArduPilot simulator with home at this spot. |

![The map right-click menu with no vehicle connected](https://docs.uavmatrix.com/zh-cn/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Right-click a vehicle

Right-click a vehicle in the fleet list to open its menu. Its items include **Show on map**, **Make active**, **Pin HUD**, **Setup**, **Parameters**, **Video**, **Name and colour**, the icon style and size, **Vehicle labels** and grouping.

## Map overlays

The **Map** tab on the right edge controls what is drawn on the map. See [Settings drawers › Map](https://docs.uavmatrix.com/zh-cn/mavcraft/settings/#map) for the full list. The most used overlays are:

- **Direction lines:** each line has its own colour and shows only when it is useful.

  - **Heading** (red): where the nose points.
  - **Nav** (green, while armed): the heading the autopilot wants.
  - **Waypoint** (orange, while armed): the bearing to the current waypoint.
  - **Course** (black, above 1 m/s): the direction the vehicle is actually moving.
  - **Turn** (cyan): the arc the vehicle flies at its current speed and bank.

- **Legend:** a small key that names each line colour. Hide it without hiding the lines.

- **Wind arrow:** the wind direction and speed beside the vehicle, from its own wind estimate.

- **Other vehicles:** draw lines on other fleet vehicles too: off, selected or all.

- **Vehicle labels:** show a label above each vehicle with its name, mode, altitude, speed, battery or link. Choose **Off**, **Fleet** or **Always**.

- **Airspace and airports:** show airports and their rings, and check missions against them. Airspace data needs an openAIP key, and the airport list downloads on first use.

- **Base map:** choose the provider, street or satellite type, and a dark style where the provider has one.

> **Map tiles**
>
> The base map loads tiles from the provider you choose. If you have no internet connection, download an offline area under **Map › Offline maps** before you go out, or use a tile server you own.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/fly/

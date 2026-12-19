# Settings drawers

> What each MavCraft GCS settings drawer does: Vehicle, Outputs, Preflight, Safety, Messages and alerts, Video, Map, Status and Share, plus the app drawers in the left rail.

Settings open in drawers. Vehicle drawers sit on the **right edge** of the Fly view, one tab per drawer. App drawers sit in the **left rail**. Every setting is within three clicks.

![The Vehicle drawer open on the right of the Fly view](https://docs.uavmatrix.com/zh-tw/assets/images/drawer-vehicle-4ee9c5c23a5321fda0c1de08313f30e9.webp)

## Using a drawer

- **Open** a drawer by clicking its tab. Click the tab again, or press **Esc**, to close it. A press outside an unpinned drawer also closes it.
- **Pin** a drawer with the pin icon, so it stays open while you use the map.
- **Resize** a drawer by dragging its inner edge. Double-click the edge to reset its width.
- **Collapse all** or **Expand all** sections with the two icons at the top of a settings drawer.
- A warning in a drawer is listed at the top of it, with a button to the drawer that fixes it.

## Vehicle

The **Vehicle** tab is for the vehicle in front of you.

- **Actions:** slide to arm or disarm, **Arm and take off**, **Arm and start mission**, **RTL**, **Land**, and the takeoff altitude.
- **Flight modes:** change the mode the vehicle flies in.
- **Health:** EKF and vibration, CPU load, and the link.
- **Setup and calibration:** the setup pages for the vehicle.

## Outputs

The **Outputs** tab sets servo and relay outputs: each output's name, its low, middle and high PWM values, and a toggle. Changes to an output that is in use ask for confirmation.

## Preflight

The **Preflight** tab shows the checklist before you fly.

- **Automatic:** checks the autopilot reports on its own, such as pre-arm messages.
- **Manual:** checks you tick off yourself.
- **Options:** which checks count.

## Safety

The **Safety** tab sets the failsafes. Each one is a short list of the parameters that control it, and **Show all parameters** opens the full list in Params.

- **Battery:** low and critical voltage, and what the vehicle does at each.
- **Radio:** what the vehicle does when the transmitter signal is lost, and at which PWM value.
- **GCS:** what the vehicle does when this ground station goes quiet, and after how many seconds.
- **EKF:** the action and threshold when the navigation estimate fails.
- **Return:** return altitude, return speed, loiter time at home and landing speed.
- **Fence:** geofence on or off, maximum altitude, radius and action.

## Messages and alerts

The **Messages and alerts** tab sets how you hear about problems.

- **Voice:** speak alerts aloud.
- **Announce:** which events are spoken.
- **Thresholds:** the levels that trigger a warning.

Pop-ups and rows in the Messages strip can be silenced. Right-click one, then choose a time (for example 1, 5, 15 or 60 minutes) or **this flight**. While the vehicle is armed, a safety alarm can be silenced for a short time only, and any silence ends when the vehicle arms.

## Video

The **Video** tab sets the video stream.

- **Source:** the stream URL (RTSP, UDP, or HTTP MJPEG). **Find video sources** looks for streams on the network, and **Start video automatically** starts the first one it finds.
- **Display:** the HUD overlay (Full, Minimal or Off), whether video follows the active vehicle, and the main view (Map or Video).
- **Decoding:** choose automatic, software or hardware decoding, and turn low-latency mode on or off. Low latency skips late frames for the shortest delay.
- **Aspect ratio:** for the main stream, automatic or a set ratio such as 16:9.
- **Storage:** record in MP4, MOV or MKV. MKV keeps what was recorded if the app stops mid-recording. You can also delete the oldest recordings when the folder passes a size limit.

Video is off by default. The demo shows a simulated camera.

## Map

The **Map** tab controls the map and what is drawn on it.

![The Map drawer with its sections closed](https://docs.uavmatrix.com/img/mavcraft/drawer-map.webp)

- **Map:** provider, street or satellite type, dark map, elevation, and whether MavCraft answers the vehicle's terrain requests.
- **3D view** and **Synthetic vision:** the 3D map and the terrain view behind the HUD.
- **Offline maps:** download map areas so you can use the map without internet.
- **Airspace and airports:** show airports and airspace, and the ring around airports.
- **API keys, Mapbox style and Custom tile server:** for providers that need a key or your own tile server.
- **Tile cache:** how much disk and memory to use for map tiles.
- **Telemetry strip:** whether the strip shows on the Fly view, and which values it lists.
- **Direction lines, vehicle labels and ADS-B traffic:** see [Fly view › Map overlays](https://docs.uavmatrix.com/zh-tw/mavcraft/fly/#map-overlays).
- **Planning:** the default altitude for new waypoints and whether the map follows the vehicle.

## Status

The **Status** tab lists every live value the vehicle sends. Star a value to add it to a **Quick values** gadget, or add it from the gadget itself. See [Gadgets](https://docs.uavmatrix.com/zh-tw/mavcraft/gadgets/#quick-values).

## Share

The **Share** tab makes a private, end-to-end encrypted web link to this map and the vehicles you pick. Anyone with the link can watch in a browser, and nobody watching can control anything. You choose the title, the vehicles, what to share, video quality, how long the link lasts and how many people can watch.

See [Share link and privacy](https://docs.uavmatrix.com/zh-tw/mavcraft/share/) for how it works and what is and isn't stored.

## App drawers

The left rail holds the app-wide drawers.

- **Connections:** open from the link chip in the top bar. See [Connections](https://docs.uavmatrix.com/zh-tw/mavcraft/connections/).
- **Logs:** the flight logs on this computer, with replay.
- **App:** theme, language, units, the [AI assistant](https://docs.uavmatrix.com/zh-tw/mavcraft/ai-assistant/), and information about the app.
- **Help:** help and links to the documentation.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/settings/

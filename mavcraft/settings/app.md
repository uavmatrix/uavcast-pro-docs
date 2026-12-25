# App, Logs and Help

> Change the MavCraft GCS theme, language and units, control plugins and updates, find and replay flight logs, and send diagnostics to support.

These drawers are in the **left rail**. They are about MavCraft itself, not about one vehicle.

## Appearance

![The Appearance section: theme Dark or Light, interface size from 80 to 150, language, and Start screen on](https://docs.uavmatrix.com/img/mavcraft/settings/app-appearance.webp)

- **Theme:** dark, or light for bright daylight.
- **Interface size:** makes everything larger or smaller. **Ctrl +**, **Ctrl −** and **Ctrl 0** do the same.
- **Language:** MavCraft speaks 36 languages. The change happens at once.
- **Start screen:** shown on Fly while no drone is connected, with your drones and what you worked on last.

## Units

![The Units section: the systems Metric, Imperial and Aviation, and a choice for distance, altitude, speed, climb rate and temperature](https://docs.uavmatrix.com/img/mavcraft/settings/app-units.webp)

Choose a **System**, or set each unit yourself. **Aviation** uses feet for altitude, knots and feet per minute, and metres for distance.

Units change only what you see. Parameters on the vehicle keep their own units.

## Plugins

![The Plugins section: All plugins off, set to Off, and an Open Plugins button](https://docs.uavmatrix.com/img/mavcraft/settings/app-plugins.webp)

**All plugins off** stops every plugin at once. Use it to find out if a plugin causes a problem. **Open Plugins** shows the list of plugins you can install. See [Plugins](https://docs.uavmatrix.com/mavcraft/plugins/).

### Limits for flying plugins

![The Limits for flying plugins section: highest altitude 120 m, farthest from home 500 m, fastest speed 15 m/s, lowest battery 25 %, largest tilt 60° and longest job 30 minutes](https://docs.uavmatrix.com/img/mavcraft/settings/app-limits.webp)

No plugin that flies a drone can go outside these limits, and that includes AI agents. You also choose, per drone and per plugin, whether it may fly at all. See [Agent control](https://docs.uavmatrix.com/mavcraft/plugins/agent-control/).

## Updates

- **Check for updates** looks for a new version when the app starts and every few hours. Nothing is downloaded or installed until you choose to.
- **Channel:** **Stable** is for everyone. **Beta** gets new features earlier.
- **Check now** looks right away.

An update is never installed while a vehicle is armed.

## Open files

MavCraft opens telemetry logs (`.tlog`), flight logs (`.bin`, `.ulg`) and missions (`.plan`, `.waypoints`) when you double-click them. To make it the default app:

**Windows**

Right-click a log and choose **Open with › Choose another app**. Pick MavCraft GCS and tick **Always**.

**macOS**

Select a log in Finder and press **⌘I**. Under **Open with**, pick MavCraft GCS, then click **Change All**.

**Linux**

Right-click a log and choose **Open With**. Pick MavCraft GCS and set it as the default. This needs the `.deb` or `.rpm` package.

## Logs

The **Logs** drawer records every flight and plays it back.

### Recording

![The Recording section: telemetry log Always, the folder, save log after each flight on, delete old logs Never and save CSV log off](https://docs.uavmatrix.com/img/mavcraft/settings/logs-recording.webp)

- **Telemetry log:** **Always** records everything from the moment you connect. **Only when armed** keeps only sessions where the vehicle was armed.
- **Folder:** where the logs are saved. The folder icon opens it.
- **Save log after each flight:** makes one file per flight.
- **Delete old logs:** removes telemetry logs older than this. Logs downloaded from the vehicle are kept.
- **Save CSV log:** also writes a file you can open in a spreadsheet.
- **Add bookmark:** marks this moment in the log. Press **B** in flight.

### Operator log

![The Operator log section, still empty: commands, mode changes, parameter writes and bookmarks show up here](https://docs.uavmatrix.com/img/mavcraft/settings/logs-operator.webp)

A list of what you did: commands, mode changes, changed parameters and bookmarks, with the time and the vehicle's answer.

### Log files

![The Logs section with the button Open a log to replay](https://docs.uavmatrix.com/img/mavcraft/settings/logs-files.webp)

Your logs, newest first. **Replay** plays the flight again on the map and HUD. **Export** saves it as CSV, KML for Google Earth, or GPX.

## Help

The **Help** drawer has the version number, links and keyboard shortcuts, and helps you when something is wrong.

### Diagnostics

![The Diagnostics section: Download diagnostics, Copy diagnostics, Open issues page, detailed logging off, and the app log with a Show button](https://docs.uavmatrix.com/img/mavcraft/settings/help-diagnostics.webp)

If something doesn't work:

1. Turn on **Detailed logging**.
2. Make the problem happen again.
3. Click **Download diagnostics** and send the file to support, or attach it to an issue on GitHub.

Keys, tokens and passwords are removed from the file. Nothing is sent by itself. Tick **Include the newest flight log** only if you want to share where you flew.

Source: https://docs.uavmatrix.com/mavcraft/settings/app/

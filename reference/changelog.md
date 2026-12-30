# Changelog

> What changed in each UAVcast-Pro v6 release, from the Rust rewrite in v6.0.0 to recording, flight review, audio, RTK over NTRIP and Fleet Manager.

All UAVcast-Pro v6 releases, newest first. Update from **Application → Update Application**, or run the installer again.

## v6.6.7 (30 Dec 2026)

**New**

- **Network (IP) cameras**: an IP camera or gimbal that sends RTSP, on the drone's Ethernet port or behind a switch, can now be added like any other camera. On **Camera → Camera settings**, both camera slots offer **Network camera (RTSP)…**. The dialog fills in the address for SIYI, ViewPro, Hikvision, Dahua, Axis and other cameras, and **Test connection** shows what the camera sends, or what is wrong and what to check. A network camera uses your ground station list, the direct link, the live preview, recording, dual stream and RC switching, and works next to a USB or CSI camera. H.264 and H.265 video is passed on as it is, with no encoding on the drone. The picture settings that don't apply then are hidden, and **Encode again on the drone** brings them back. The drone waits for the camera at boot and reconnects by itself, and the Camera page shows each network camera's state and why it isn't sending. The camera's password stays on the drone and is never shown again. Sound from a network camera is not passed on yet. See [Network (IP) cameras](https://docs.uavmatrix.com/uavcast-pro/camera/network-camera/).

**Improved**

- **Fleet Management page**: the page is rebuilt around one job, connecting the drone to Fleet Manager. The code survives a page reload, says when it has expired, and opens Fleet Manager with the code filled in. **Connected** now means that Fleet Manager really hears the drone, not only that the drone is paired. See [Fleet Management pairing](https://docs.uavmatrix.com/uavcast-pro/fleet-pairing/).

**Fixed**

- After an internet outage the drone could stop reporting to Fleet Manager until it was restarted. It now starts reporting again by itself when the internet is back.

## v6.6.6 (25 Dec 2026)

**New**

- **36 languages**: UAVcast-Pro is now available in 36 languages instead of 10. The new ones are Arabic, Bulgarian, Croatian, Czech, Danish, Filipino, Finnish, French, German, Greek, Hebrew, Hindi, Hungarian, Indonesian, Japanese, Korean, Lithuanian, Malay, Norwegian, Romanian, Serbian, Slovak, Swedish, Thai, Ukrainian and Vietnamese. Texts that were still in English in the other languages, such as the Fleet Management page, are translated too. Dates and numbers follow the language you choose, and Arabic and Hebrew are laid out from right to left. Some messages sent by the drone itself, for example why the flight controller link failed, are still in English.
- **New language menu**: the sign-in page, the user menu and the Application page now share one menu, with a flag next to each language and a search field. The language you already chose is kept.

**Improved**

- Long texts no longer push buttons and fields out of view on the camera, flight controller, NTRIP, Fleet Management, ground station and flight map pages. On a phone, the flight map tools that were outside the screen can now be reached.
- The Application page offers an update only when it is newer than the version you have. A drone on a beta is no longer offered an older stable release as an update.

**Fixed**

- **A lost microphone only silences its own camera**: in dual stream, unplugging one camera took away the sound of both and interrupted the other camera's picture, and the sound stayed off until the next restart. Now the other camera keeps its picture and sound, and the lost microphone comes back by itself when it is plugged in again. The Camera page shows the audio error only for the camera that lost its microphone.
- When the drone couldn't reach the update server, the Application page said "You're on the latest version". It now says **Can't check for updates**, with a **Try again** button.

## v6.6.5 (22 Dec 2026)

**New**

- **AAC sound**: the Audio section on the Camera page has a new **Format** setting, **Opus** (default) or **AAC**, for camera 1 and camera 2. Pick AAC when a streaming server or player doesn't support Opus. An RTMP server can then take the drone's RTSP picture and sound without encoding them again. AAC is also used in recordings and in the sound sent to ground stations, and adds slightly more delay than Opus. The live preview has sound with both formats. MavCraft must be up to date to play AAC. See [Choose Opus or AAC](https://docs.uavmatrix.com/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 Dec 2026)

**New**

- **Camera sound over the direct link**: when a camera's audio is on and **Direct link** is on, MavCraft now gets the sound too, even with **Send audio to ground stations** off. MavCraft plays it when you turn sound on for that video. Only ground stations you approved for video get the sound.
- **Audio for camera 2**: in dual stream, the Audio section now has **Audio with camera 1** and **Audio with camera 2**. Camera 2 can use its own microphone, any other capture device, the test tone, or **Same audio as camera 1**. Its sound plays in camera 2's preview and goes to each ground station on camera 2's video port + 2 (5603 by default). Each preview shows its own audio level.
- **Flip and rotation for both cameras** in switcher mode (two cameras, one sent at a time): the Camera page lists the settings of both cameras, with a **LIVE** tag on the one being sent, so camera 2 can be flipped without switching to it first.
- **Every page in your language**: about 530 texts per language were still in English (camera, dashboard, flight controller, ground stations, VPN, Application and sign-in pages). They are now translated into all ten languages, and so are the flight mode names, descriptions and confirm dialogs on the flight map. After an update, the browser loads the new translations right away.

**Improved**

- **Updates no longer freeze the page**: the update screen stopped at "Stopping UAVcast services..." (14%) until the install was done, and a failed install left the web page and the flight controller link down. Now everything keeps running while the update installs, and each service restarts once on the new version at the end, so telemetry and video pause for only a few seconds. The progress catches up if the page missed some of it.
- **No camera attached**: the camera now waits for a camera instead of restarting every 10 seconds, so the Camera page and the dashboard no longer flip between **LIVE** and stopped. The Camera page says **Waiting for a camera**, the dashboard shows **No camera found**, and streaming starts by itself when a camera is plugged in.
- **Dashboard**: no false **Link stopped** and **1 problem** for the first seconds after opening it with the flight controller connected. Uptime is shown in your language and reads "1 h 44 min" instead of "0 days 1 hours 44 minutes". The CPU name no longer repeats the maker ("Intel Intel(R) …").
- **Flight modes**: ArduPlane now lists **Manual** and **Training**, ArduSub lists **Manual**, and decacopters get a mode list.
- **Networks**: when **Interfaces for streaming** is empty, the page explains why: NetworkManager does not control any interface on this board, so video and telemetry use the system's default route.
- The **Action Logs** on the Flight Controller page are no longer filled with mission file messages every time the flight map opens.
- The installer no longer stops at the first step on systems without the `ping` command.

**Fixed**

- ArduPilot showed "No ap_message for mavlink id (252)" on every connect, and the message was passed on to every ground station. UAVcast-Pro no longer asks for streams ArduPilot doesn't have.
- **RTL** on a sub was always rejected; it now switches to Surface mode. **Loiter Unl** on a rover was always rejected; it now switches to Loiter mode.
- HDOP and VDOP were shown 100 times too large (for example 121.00 instead of 1.21), and the map card labelled HDOP in metres.
- Altitude and climb rate on the ground could show "-0.0".
- On planes, the airspeed box on the HUD was off the centre line and "GS" was drawn over the tape.
- The flight controller connection check showed the port name twice, for example "Hardware UART (ttyS0) (ttyS0)".
- The **supported devices** link on the Modem page did nothing, and the PPP fields were cramped.

## v6.6.3 (17 Dec 2026)

**Improved**

- **Dual stream keeps going when one camera drops out**: with two USB cameras, unplugging one (or a loose connector shaking in flight) stopped both, and the first camera only came back after the second was removed by hand. Now only the lost camera stops. The other keeps streaming to every ground station and to its preview, and audio does not pause. The lost camera comes back by itself when it is plugged in again, also when it returns as another `/dev/video` device. A camera that is missing or can't be opened at start no longer stops the other one from starting.
- **Camera list stays up to date**: the camera list on the Camera page refreshes when you open a camera menu and every 15 seconds, so a camera plugged in later shows up in **Add camera**.
- **Flip for USB cameras**: **Horizontal Flip** and **Vertical Flip** are now on the Camera page (and in dual stream settings) for USB cameras too, not only for Raspberry Pi cameras. If the picture is mirrored and text reads backwards, turn on **Horizontal Flip**.
- **Clearer rotation**: the **Rotation** buttons now say how the camera is mounted, seen from behind it: **Upright**, **Turned right**, **Upside down** or **Turned left**, with a small picture. The video is turned back upright.

**Fixed**

- With hardware (GPU) video processing, rotation was dropped when a flip was also on, so 180° plus **Horizontal Flip** gave only the flip. Rotation and flip now both apply, the same as with software processing.

## v6.6.2 (14 Dec 2026)

**Fixed**

- **Live preview on Raspberry Pi**: the Camera page preview on Raspberry Pi and other arm64 boards showed "could not load reader.js" and played nothing. It works again, and the preview now retries by itself if the player can't load at first, also in a window that had cached the old error.
- **Smooth video from USB cameras with Frame rate on Auto**: Auto could pick a raw mode that the camera only runs at 5 fps (common at 1080p over USB 2.0), so the video was choppy and froze for several seconds after any lost packet. Auto now uses MJPEG at the same size instead, at the best rate up to 30 fps, and sends a keyframe every second so the picture recovers quickly.
- **Live diagnostics** on the Camera page show the real bitrate and send state for each ground station. Before, stations could show about 1 kbit/s and **Not sending** while video was going out.

## v6.6.1 (13 Dec 2026)

**New**

- **Signed updates**: every UAVcast-Pro update is now signed by UAVmatrix, and the drone checks the signature before it removes or unpacks anything. An update that fails the check, or that was made for another channel, board type or version, is refused, and the drone keeps running the version it has. The install command checks the signature too.

**Improved**

- When an update fails, the Application page now says why: the download failed, the package did not pass the signature check, or the install stopped part way.

## v6.6.0 (11 Dec 2026)

**New**

- **Direct link**: fly with MavCraft over 4G/5G from anywhere, with no VPN to set up. Turn it on under **Ground Control Stations → Direct link**, paste the drone's **Connect ID** into MavCraft, then approve the ground station by typing the six-digit code it shows. The link is encrypted end to end (with post-quantum key exchange) and goes peer to peer; the UAVmatrix server only introduces the two ends, and relays the traffic when a direct path is blocked. Turning it on needs an admin account, and the link stays off on a drone without one.
- **Ground Control Stations** redesigned: IP destinations in one table with an on/off switch per row, and a side panel to add or edit one with presets for Mission Planner, QGroundControl and MavCraft. **Which one do I need?** opens an animated diagram that explains IP destinations and Direct link.
- **Dashboard** redesigned as a live link path: flight controller and camera, this device, each network (cellular, Ethernet, Wi-Fi, VPN), then ground stations and RTK, with the status of each and what flows between them. Network traffic per interface, memory and storage are below it.
- **Interfaces for streaming** on the Networks page: choose the order of Ethernet, Wi-Fi and cellular, turn an interface off, and use **Automatic failover** to skip an interface that has no internet. Without a saved order, Ethernet and the modem now come before Wi-Fi, so the stream no longer stays on home Wi-Fi when a modem is plugged in.
- **VPN** has its own page under **Networks → VPN**, with a 1-2-3 setup for ZeroTier or Tailscale and the drone's VPN address with a copy button.
- **Camera** page redesigned: all settings in one list, with the live preview, stream state and where the video goes pinned on the right.
- **Hardware video encoding**: the camera encodes H.264 on the board's GPU or video encoder when it has one (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, Raspberry Pi 4 USB cameras and other V4L2 encoders), which uses far less CPU. UAVcast-Pro checks that the encoder keeps up with the frame rate and falls back to software otherwise. Pick it with the new **Encoder** setting; the Camera page says which one is in use and why.
- **Live diagnostics** on the Camera page: camera CPU, frame rate and bitrate against the settings, what the camera sends, dropped camera frames, the encoder in use, and the send state of each ground station.
- **Live preview** player with lower delay: it shows the current delay and catches up by itself when it falls behind.
- **Board name**: name each drone under **Application → Board name**. The name shows in the top bar and the browser tab, and is sent to Fleet Manager and MavCraft.
- **Application** page redesigned, with clear license messages: each problem (unknown key, all drones used, expired, no internet) says what happened and gives the button that fixes it. **Change key** starts from the full current key (admins only).
- New **sign-in page**: Tab goes from username straight to password, **Alt+F8** shows or hides the password, and a fresh install asks you to create the admin account.
- **Flight map**: each vehicle has an icon for its frame (quad, hexa, octo, heli, plane, VTOL, rover, boat, sub and more), and a vehicle that loses its link is greyed out at its last position and marked **No link**.

**Improved**

- The **camera starts by itself** after a reboot or an update. **Stop** is remembered until you press **Start**, and camera setting changes are applied without a manual restart.
- One slow ground station can no longer hold up the video for the others or for the live preview.
- **USB cameras**: modes the camera only offers as MJPEG now work, and 5, 10 and 15 fps can be picked.
- **Flight controllers on USB-to-serial cables** (FTDI, CP210x, CH340, PL2303) work more reliably: the installer stops the modem manager and braille drivers from grabbing them, and sets a lower FTDI latency. On x86 computers, **Serial Auto** tries USB-serial cables first, and empty serial ports are no longer offered.
- UAVcast-Pro now runs **entirely in Rust** on the drone (no Node.js, Redis or Python), and the download is about 25 MB smaller.
- New installer look in the terminal: a step list with progress, a summary with the web address at the end, and a clear error card if something fails.
- Going back to an older version, from the Application page or with the installer, works again.
- **Copy** buttons work when UAVcast-Pro is opened over plain `http://`. If the browser still blocks copying, the text is selected for you.
- The **Language** setting is no longer blank on a fresh install when the browser language is not one of the ten supported.
- The diagnostics file in log downloads includes more system, USB, video device and SSH details for support.
- Redesigned pages carry a **New** tag in the sidebar until you open them.
- The guided tour is removed.

## v6.5.3 (4 Dec 2026)

**New**

- **RTSP stream** switch on the Camera page, with an optional username and password. Other devices can pull the video over RTSP (port 8554) only while the switch is on, and with a username set they must log in. The live preview in the browser is not affected. **RTSP is off after updating**: if a recording PC, video player or ground station pulls the video over RTSP, turn **RTSP stream** on.
- **Failsafe alarm in Fleet Manager**: when the flight controller triggers a failsafe, the drone reports it and Fleet Manager shows **Failsafe active** with the reason, for example *Radio Failsafe*. The alarm clears when the flight controller clears the failsafe.
- **Airspeed for planes and VTOLs**: the cockpit view and the flight review player show airspeed first, with ground speed below it. Ground speed is marked as unreliable without a 3D GPS fix.

**Improved**

- **Read Only** ground stations can no longer change anything on the vehicle: parameter writes, mission uploads, commands and RC override from them are blocked. Before, Read Only did not block parameter writes.
- The installer now works on **any arm64 board** (Jetson, Orange Pi, Banana Pi and others), not only on a Raspberry Pi. Raspberry Pi camera packages and serial port setup are only applied on a Pi.
- A custom **Server Port** on the Application page is kept when you update (earlier versions reset it to 80). Only whole port numbers from 80 to 65535 are accepted.
- **Uninstall** works again. It asks for confirmation, and keeps your flight recordings unless you add `--delete-recordings`.
- **RTK**: large correction messages (such as MSM7 with many satellites) are now passed to the GPS instead of being dropped.
- When your login has expired, UAVcast-Pro now says **you have been signed out** and opens the login page, then returns you to the page you were on. Before, this showed unrelated errors such as *Insufficient permissions*.
- A Camera 2 video port set by hand is kept when Fleet Manager updates the ground station destinations.
- Fixed links to the documentation.

## v6.5.2 (21 Nov 2026)

- Fixed: enabling the camera could show **"Insufficient permissions"**.
- Fixed: the camera stopped when the **live preview** was switched off while recording was on. Video to the ground station now keeps running, and preview and recording come back by themselves when the video server is available again.
- Fixed: the camera service could hang after an automatic video restart until the service was restarted.

## v6.5.1 (16 Nov 2026)

**New**

- **Camera recording**: record camera 1 and camera 2 with one click from the flight map, or automatically while the drone is armed. Recording uses the stream that is already encoded, so it costs no extra CPU and never interrupts the live video to the ground station.
- **Storage management**: record to the internal disk or a USB drive or SSD, keep a free-space reserve, and remove the oldest recordings automatically before the disk fills up (or stop recording instead).
- **Camera → Recordings** page: every flight with its video and telemetry, thumbnails, a live badge while recording, MP4 downloads, and delete (video only, or video and telemetry).
- **Flight review player**: a flight's video together with the map track, the cockpit view and the flight data on one timeline, with arm/disarm and flight-mode markers, 0.5×–4× speed and two-camera layouts.
- **Record telemetry** setting: while armed (default), always while connected, or off.
- **ARM / DISARM** button on the flight map, always behind a confirmation. The flight controller's own safety checks still decide.
- **Messages** list on the flight map: every flight controller message, with the current pre-arm problems shown separately. Messages that arrive in bursts are no longer lost.
- **Automatic APN**: leave the APN empty and UAVcast-Pro finds the right one for your SIM and remembers it.

**Improved**

- **Clear mission** now deletes the mission from the flight controller and waits for its confirmation; before, it only hid it on the map.
- **AGL** altitude now shows the height above the take-off point (it showed the height above sea level).
- **Cockpit view** redesigned so no text overlaps at any panel size; the side panel has a visible handle to resize it.
- **Camera window** redesigned: keeps the camera's own shape (no black bars), with controls that appear on hover.
- **Lower video latency on Raspberry Pi 5**: about half the CPU, no frame buffering, and full frame rate on CSI cameras.
- The live preview recovers by itself if the video server restarts.
- **Read-only users** can watch everything but can no longer control the drone or recordings.
- Modem auto-connect fixed on Ubuntu and other netplan systems; a plugged-in modem now connects automatically by default.
- More robust modem connections, including modems that connected without getting an internet address.
- The modem page shows its information as soon as it opens.
- The installed version is shown in the sidebar.

## v6.5.0 (9 Nov 2026)

- New **camera audio**: sound from a USB microphone or a USB camera's built-in microphone, encoded as Opus. The camera's own microphone is picked automatically when it has one.
- Audio is carried in the **live preview** (unmute the player to hear it) and can be sent to every ground station as a separate RTP/Opus stream on **Video Port + 2** for GStreamer or VLC receivers.
- New **audio indicator** on the Camera page: live level meter, the active device, and a plain-language reason if audio could not start. A failing microphone never interrupts video.
- Selecting a camera that cannot deliver the configured resolution no longer stops video: the stream falls back to the largest supported size and the log says which resolution to pick.
- A fatal video error now restarts the pipeline automatically.
- **Faster NTRIP/RTK recovery**: after a brief internet drop, corrections resume within seconds instead of up to about 18 minutes. A silent caster connection is detected within 15 s and reconnected.
- **Telemetry toggle now fully controls access**: the telemetry router no longer accepts TCP connections on port 5760, so a ground station with telemetry disabled gets no data. If you connected over TCP 5760, add your PC as a ground station and connect over UDP.
- Turning off **Enable Endpoint** on a ground station now also stops its video and audio, not just telemetry.
- The flight map's Light and Dark layers no longer show "API key required".
- Altitude labels renamed to aviation terms: **REL → AGL** and **MSL → AMSL**.
- Fixed service actions (live preview toggle, camera start/stop) failing in development installs.

## v6.4.3 (2 Oct 2026)

- **Flight controller connection rebuilt for reliability**: the link reconnects by itself after a flight controller reboot, a USB glitch or a late power-up.
- New **automatic port and baud rate** (the default, also after upgrading): UAVcast-Pro finds the flight controller, remembers what worked and follows it if the device name changes.
- New **Auto-detect** button and live **Connection check** on the Flight Controller page, showing step by step whether the device is found, data is arriving and telemetry reaches each ground station, with a plain-language fix for the first problem found.
- Telemetry and video **start at power-on without waiting for internet** and begin streaming as soon as the connection is up, however long the modem takes.
- Redesigned **dashboard status card** with an overall health summary, GPS fix type, battery, cellular signal, ground station traffic and a power supply (undervoltage) warning.
- **Log downloads** now include a `diagnostics.txt` snapshot (settings, serial ports, power and USB events).
- Controller type selection removed (ArduPilot only); connection settings apply instantly without a restart.

## v6.4.2 (26 Jul 2026)

- More reliable installs on low-power boards (Pi Zero 2 W), with a realistic time estimate.
- Complete, persistent logging across all services, bundled into the downloadable log archive, and clearer flight controller connection logging.
- Fixed: a missing or invalid destination IP address could break the flight controller connection. Such addresses are now rejected in the UI and skipped by the telemetry router.

## v6.4.1 (9 Jul 2026)

- New **dual camera streaming**: stream two cameras at the same time, each with its own resolution, FPS and bitrate.
- New **CPU load indicator** on the Camera page, which warns when software H.264 encoding nears the limit.
- The **flight map** shows a video window per active stream, which you can hide as tabs at the bottom of the map.
- The installer resolves the renamed camera packages (`rpicam-apps` → `rpicam-apps-core`) and GStreamer plugins, fixing installs on newer Raspberry Pi OS and Debian.
- CSI streaming falls back to a GStreamer x264 pipeline when rpicam-apps lacks H.264 support (Raspberry Pi OS Lite / Debian trixie on Pi 5).
- Multi-camera and dual stream start reliably on every supported OS, with automatic recovery if the stream stalls.
- Unsupported resolutions no longer stop the camera from starting (including **Match Camera 1 Resolution**): capture falls back and the output is scaled.

## v6.4.0 (20 May 2026)

- New **Data Streams** page: custom telemetry dashboards with charts, gauges, sparklines and numeric tiles bound to any MAVLink value or `NAMED_VALUE_FLOAT` signal. Multiple boards, drag-and-resize layout, history kept across page reloads.
- New **Telemetry Injectors** (Flight Controller → Injectors): feed external sensor data into the MAVLink stream over HTTP, UDP or serial as `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Listeners start at boot without the web interface open.
- New **NTRIP / RTK** tab: connect to an NTRIP caster, browse its mountpoints and stream RTCM corrections to the flight controller, including TLS casters.
- Thanks to Bobby Russell for the feature request and feedback from his high-altitude balloon flights, which inspired Data Streams and injectors.

## v6.3.2 (13 Apr 2026)

- Dependency updates for security and performance (Vite, Axios, backend and frontend libraries, Rust crates).

## v6.3.1 (20 Mar 2026)

- Fixed the installer on Raspberry Pi Compute Module.
- More baud rate options for serial telemetry.
- Better error handling and feedback.
- Dependency updates.

## v6.3.0 (19 Feb 2026)

- New **Fleet Management**: connect UAVcast-Pro devices to Fleet Manager to monitor and manage the whole fleet from one place.
- Consistent look across UAVcast-Pro, Fleet Manager and the store.
- Live preview for custom pipelines with RTSP streams on the Camera page.

## v6.2.3 (12 Jan 2026)

- Multiple CSI cameras each appear as a separate device (for example "Raspberry Pi Camera 0 - imx219" and "Raspberry Pi Camera 1 - imx708").
- CSI camera resolutions and maximum FPS are detected from the connected sensor.

## v6.2.2 (5 Jan 2026)

- Sidebar categories.
- Fixed restoring the application from a database backup.
- Improved flight map icons.
- Link to the changelog in the update card.
- Fixed recordings being saved in the wrong folder.
- The installer adds `rpicam-apps` on Ubuntu and Debian on Raspberry Pi for CSI cameras, and raises CMA memory (128 MB → 512 MB) in `config.txt` for multi-camera setups.
- Fixed manual camera switching after disabling RC channel switching.
- Fixed MAVLink data not loading on the Radio and Inspector tabs without a page reload.

## v6.2.1 (29 Dec 2025)

- Chinese (Traditional) language.
- Improved license validation; some users could not unregister old devices.

## v6.2.0 (20 Dec 2025)

- **arm64 and amd64 support**: UAVcast-Pro is no longer limited to Raspberry Pi and runs on NVIDIA Jetson, x86/x64 computers and other arm64/amd64 devices.

## v6.1.0 (7 Dec 2025)

- **Dual camera support** with instant switching from the UI or an RC channel (channels 1–18).

## v6.0.5

- Fixed the telemetry port not being saved when it differed from 14550.
- Fixed endpoint name conflicts with several destinations on the same IP and different ports.

## v6.0.4

- Support for all ArduPilot vehicle types, including VTOL.
- More stable MAVLink connection handling.

## v6.0.3

- New **Flight Analytics** page with MAVLink data in graphs.
- MAVLink recording to a file for analysis.
- Tighter permissions for read-only users.

## v6.0.2

- MAVLink system ID and MAVLink version are detected from the flight controller.

## v6.0.1

- More reliable installer on low-resource devices such as Raspberry Pi Zero 2 W.
- Improved UART setup on Pi Zero 2 W.

## v6.0.0

- Major release: the backend was rewritten in Rust for performance and lower resource use, and the package is about 70% smaller.
- New **Flight Map**, **Mission Planner**, **MAVLink Inspector** and **Radio** pages.
- New **network priority** setting to choose between Wi-Fi and modem.
- New **User Management** with roles.
- New camera handling and live preview based on MediaMTX.
- v6 uses a new database: settings from v4 and v5 can't be imported.

Source: https://docs.uavmatrix.com/reference/changelog/

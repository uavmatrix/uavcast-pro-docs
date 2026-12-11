# Changelog

> What changed in each UAVcast-Pro v6 release, from the Rust rewrite in v6.0.0 to recording, flight review, audio, RTK over NTRIP and Fleet Manager.

All UAVcast-Pro v6 releases, newest first. Update from **Application → Update Application**, or run the installer again.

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

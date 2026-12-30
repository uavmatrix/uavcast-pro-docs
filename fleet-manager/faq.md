# Fleet Manager FAQ

> Answers to common Fleet Manager questions: drone limits, licenses, VPN, ground stations, ArduPilot and PX4, data retention and moving drones.

### What do I need to use Fleet Manager?

A UAVmatrix account, and drones running UAVcast-Pro with an activated license. Each drone's license must be owned by a member of your organization. See [Licenses and seats](https://docs.uavmatrix.com/fleet-manager/licenses/).

### Does Fleet Manager cost extra?

No. Fleet Manager is included with your UAVcast-Pro license. There is no separate subscription, and team members are free.

### How many drones can I manage?

Fleet Manager itself sets no limit. Each drone needs its own UAVcast-Pro license activation, so the number of drones follows the licenses and device slots you own.

### Do team members need a license?

No. Invite as many Admins and Viewers as you need. See [Invite your team](https://docs.uavmatrix.com/fleet-manager/team/).

### Which roles are there?

**Owner**, **Admin** and **Viewer**. There is no "Member" role. See [Roles and permissions](https://docs.uavmatrix.com/fleet-manager/team/roles-and-permissions/).

### Where does the pairing code come from?

From the drone. In UAVcast-Pro, open **Fleet Management → Connect to Fleet Manager**. It shows an 8-digit code that is valid for 5 minutes. You type it into Fleet Manager under **Fleet → Connect a drone**. See [Add your first drone](https://docs.uavmatrix.com/fleet-manager/pair-uav/).

### Does Fleet Manager work over 4G/LTE?

Yes. The drone connects outward to Fleet Manager on TCP 8883, so it works behind carrier NAT without a public IP. The carrier must not block port 8883.

### Do I need a VPN?

No. Fleet Manager no longer runs its own VPN. It shows, maps and controls drones over their encrypted connection, with nothing to set up. To fly from MavCraft, connect over the drone's direct link, which needs no VPN. Only QGroundControl and Mission Planner need a network to the drone, and for that you use the drone's own Tailscale or ZeroTier VPN. See [Connect a ground station](https://docs.uavmatrix.com/fleet-manager/connect-gcs/).

### Can one ground station receive several drones?

Yes. In MavCraft, connect each drone by its Connect ID. For QGroundControl or Mission Planner over your own VPN, add a destination in UAVcast-Pro for each drone, each with its own ports. See [Stream to multiple ground stations](https://docs.uavmatrix.com/guides/multiple-ground-stations/).

### Can I use my own ZeroTier or Tailscale network?

Yes. Set up Tailscale or ZeroTier in UAVcast-Pro, and Fleet Manager leaves it alone. Pairing no longer has a VPN step, and Fleet Manager no longer runs its own VPN, so your own network is how QGroundControl or Mission Planner reach the drone.

### Does it work with ArduPilot and PX4?

Fleet Manager works with any MAVLink flight controller that UAVcast-Pro talks to, ArduPilot or PX4: live map, telemetry, status and the terminal are the same. The flight-mode controls use ArduPilot's modes for Copter, Plane, Rover and Sub, and the mission command list follows ArduPilot naming, so on PX4 change modes and plan missions from your ground station.

### Can I fly a drone from Fleet Manager alone?

Fleet Manager can change modes, arm, and start, pause and stop missions. It is not built for manual stick control. Always keep a pilot with a ground station or RC transmitter in control, and follow your local regulations.

### How long is flight history kept?

Up to 1 year by default. Owners and Admins can shorten it to 7, 14, 30, 60 or 90 days or 6 months. See [Flight history](https://docs.uavmatrix.com/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Can I export flight logs?

Not today. Fleet Manager replays flights on the map but doesn't export files or store `.tlog`, DataFlash or video.

### Does Fleet Manager send alerts by email?

Not yet. Status is shown live on the map, fleet list and UAV pages. See [Status indicators and notifications](https://docs.uavmatrix.com/fleet-manager/alerts-and-status/).

### What happens when a drone loses its connection?

After 20 seconds without data it is shown as **OFFLINE**, and it reconnects by itself when its link comes back. The flight controller's own failsafes decide what the aircraft does; Fleet Manager doesn't command anything on connection loss.

### How do I move a drone to another organization?

Remove it from the current organization (this deletes its history there), then pair it into the new one. See [Remove or transfer a drone](https://docs.uavmatrix.com/fleet-manager/fleet/remove-or-transfer/).

### I bought licenses with a different email. What now?

Invite that email to the organization, or ask support to add it as an extra license email on your account. See [Licenses bought with another email](https://docs.uavmatrix.com/fleet-manager/licenses/#licenses-bought-with-another-email).

### Is there a mobile app?

There is a phone-friendly [Lite view](https://docs.uavmatrix.com/fleet-manager/lite-view/) in the browser.

### Is my data safe?

Each drone has its own TLS client certificate, talks to Fleet Manager over its own encrypted connection, and roles are enforced on the server. See [Security and privacy](https://docs.uavmatrix.com/fleet-manager/security/).

Source: https://docs.uavmatrix.com/fleet-manager/faq/

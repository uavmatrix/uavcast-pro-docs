# Connect a ground station

> After pairing, Fleet Manager shows your drone with no VPN and nothing to set up. Fly it from MavCraft over the drone's direct link, or from QGroundControl or Mission Planner over the drone's own VPN.

Once a drone is [paired](https://docs.uavmatrix.com/fleet-manager/pair-uav/), Fleet Manager already shows it on the live map, streams its telemetry and lets you control it — with no VPN and nothing to set up. That connection runs over the drone's own encrypted link, so for most teams **there is nothing more to do here**: Fleet Manager is your ground station, in the browser.

You only need the rest of this page if you also want to fly the drone from separate ground control software on your own computer.

> **The Fleet Manager VPN has been retired**
>
> Fleet Manager no longer runs a private VPN for your organization. Drones reach Fleet Manager over their own encrypted connection, and a ground station connects either over the drone's direct link or over the drone's own VPN, as below. A drone's own Tailscale or ZeroTier network, set up in UAVcast-Pro, still works.

## Fly from MavCraft

[MavCraft](https://docs.uavmatrix.com/mavcraft/) is UAVmatrix's ground control app for Windows, macOS and Linux. It connects straight to a drone over the drone's **direct link** — no VPN, no port forwarding, and nothing to open on your router.

1. **Copy the drone's Connect ID.** In Fleet Manager, open **Connect GCS** in the sidebar. Each of your drones shows a **Connect ID**, the code that identifies its direct link. Copy the Connect ID of the drone you want to fly.
2. **Add the connection in MavCraft.** In MavCraft, add a connection and paste the Connect ID. (Opening a drone's **Open in MavCraft** card in Fleet Manager fills the Connect ID in for you.)
3. **Approve the ground station on the drone.** Open UAVcast-Pro, go to **Ground Control Stations**, and under **Direct link** select **Allow** for the waiting ground station. Confirm the 6-digit code that MavCraft shows.

MavCraft now receives the drone's video and telemetry over the direct link. Each ground station is approved per drone, so one person never reaches another operator's drone.

## Fly from QGroundControl or Mission Planner

QGroundControl and Mission Planner reach a drone over a private network rather than the direct link. Fleet Manager no longer provides that network, so use the drone's **own VPN**:

1. **Turn on a VPN in UAVcast-Pro.** On the drone, open UAVcast-Pro and enable **Tailscale** or **ZeroTier** under the VPN settings. See [Reach your drone over 4G with a VPN](https://docs.uavmatrix.com/uavcast-pro/connectivity/vpn/).

2. **Put the ground station on the same network.** Join the laptop running QGroundControl or Mission Planner to the same Tailscale tailnet or ZeroTier network, so it shares a private address with the drone.

3. **Send the streams to it.** In UAVcast-Pro, open **Ground Control Stations** and add the laptop's VPN address as a destination, with its telemetry and video ports. See [Send telemetry and video to your ground station](https://docs.uavmatrix.com/uavcast-pro/ground-stations/).

4. **Connect the ground control software.**

   - **QGroundControl:** telemetry on UDP 14550 connects automatically. For video, open **Application Settings → Video**, set **Source** to **UDP h.264 Video Stream** and the UDP port to the one you set in UAVcast-Pro.
   - **Mission Planner:** choose **UDP** in the connection drop-down, select **Connect** and enter the telemetry port.

For several drones to one laptop, and the port layout, see [Stream to multiple ground stations](https://docs.uavmatrix.com/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/fleet-manager/connect-gcs/

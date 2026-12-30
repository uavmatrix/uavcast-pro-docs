# Open UAVcast-Pro remotely

> Reach a drone's UAVcast-Pro settings from anywhere through Fleet Manager's built-in proxy, with no VPN and no port forwarding.

You can change a drone's UAVcast-Pro settings (camera, modem, ground stations and so on) without being on the same network as the drone. On the [UAV page](https://docs.uavmatrix.com/fleet-manager/fleet/uav-details/), the **UAVcast Application** card has an **Open via Proxy** button, which reaches the drone through Fleet Manager's encrypted connection — any online drone, no VPN needed. Use it for configuration changes and basic management.

The proxy is for Owners and Admins. Fleet Manager refuses it for Viewers with **Access denied. Only administrators can access UAVcast remotely.**

## Open via Proxy

1. On the UAV page, select **Open via Proxy**.
2. Read the **Remote UAVcast Access via Proxy** dialog and select **Continue**.
3. UAVcast-Pro opens in a new tab on its **Application** page. Sign in with the drone's UAVcast-Pro user: the proxy doesn't pass on your Fleet Manager login. (A drone that has no UAVcast-Pro users yet opens without a login.)

![Remote UAVcast Access via Proxy dialog listing features that are unavailable](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Remote UAVcast Access via Proxy dialog, listing WebSocket features unavailable: live telemetry, MAVLink connection status and the flight map.*

The proxy carries ordinary page requests, not live connections. **WebSocket features unavailable** means these don't work through it:

- live telemetry and real-time updates
- MAVLink connection status
- the flight map

Each request has 30 seconds to complete. On a slow link, large pages can time out with **Request timed out. UAVcast may be unreachable.** If the drone is offline you get **Drone is offline. UAVcast interface is not available.**

> **Be careful with network settings through the proxy**
>
> The proxy runs over the drone's own internet connection. If you change the modem, network priority or VPN settings and the drone loses internet, the proxy goes with it, and you'll need local access to fix it.

Source: https://docs.uavmatrix.com/fleet-manager/fleet/remote-uavcast/

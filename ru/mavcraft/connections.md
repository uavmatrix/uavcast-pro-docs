# Connections

> Connect MavCraft GCS over USB, UDP or TCP, or to a UAVcast drone over 4G or 5G with its Connect ID. Add vehicles, save fleets and try the demo.

Open the **Connections** drawer by clicking the link chip in the top bar. It shows what you are connected to, and it is where you connect, add vehicles and try the demo.

![The Connections drawer, connected to a UDP link](https://docs.uavmatrix.com/ru/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Two ways to connect

The **Connect** section has two tabs:

- **Local:** a vehicle nearby, over USB, a telemetry radio, Wi-Fi or a network port on this computer.
- **UAVcast 4G/5G:** a drone running UAVcast-Pro anywhere on the internet, over 4G or 5G, with no port forwarding and no VPN.

## Connect a local link

![The Connect panel on the Local tab: a Find vehicle button, the Connect on startup checkbox, and the Manual connection choices Serial, UDP and TCP with a listen port and a Connect button](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Open **Connections** and stay on the **Local** tab.

2. Click **Find vehicle**. MavCraft looks for a vehicle on UDP 14550, on TCP 5760 and on USB autopilots or telemetry radios. Turn on **Connect on startup** if you want this to happen each time the app opens.

3. Or pick a link under **Recent**, or open **Manual connection** and choose the type:

   - **Serial:** choose the port and the baud rate (from 9600 to 921600).
   - **UDP:** the listen port (14550 is the usual one).
   - **TCP:** the host and port. The simulator listens on TCP 5760.

## Connect to a UAVcast drone (4G/5G)

First, on the drone:

![The UAVcast-Pro Ground Control Stations page: the Direct link switch is on, and the Connect ID box has a Copy button](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. In UAVcast-Pro, open **Ground Control Stations**.
2. Turn on **Direct link**, and copy the drone's **Connect ID**. It is 64 characters long, using the digits 0 to 9 and the letters a to f.

Then, in MavCraft:

![The Switch link panel with the UAVcast 4G/5G tab selected: a Connect ID box, a Name field, a disabled Add vehicle button, and the link Show this computer's Connect ID](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Open **Connections** and choose the **UAVcast 4G/5G** tab.
2. Paste the Connect ID. Give the drone a name if you like, and choose **Connect**.
3. MavCraft shows **Waiting for approval** and an approval code. In UAVcast-Pro, under **Ground Control Stations › Direct link**, type this code at the request and allow it.

![The UAVcast-Pro approval prompt: a MavCraft request asks to connect, with six code boxes for the 6-digit code, and Deny, Allow view only and Allow buttons](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

After you allow it, telemetry and video start on their own. The chip shows whether the path is **Direct** or **Relay**. A relay is used only when a direct path is blocked, and the link stays encrypted either way.

If you need a code, you can also copy this computer's own Connect ID with **Show this computer's Connect ID**. Only allow a request that shows the code you expect, because names can be faked.

> **примечание**
>
> Turning on Direct link on the drone needs an admin account in UAVcast-Pro. The link stays off on a drone without one.

## Add a vehicle

Click **Add vehicle** to fly more than one vehicle at once. The vehicles already connected stay connected. The new one joins the fleet by itself on its own link: a Connect ID on the UAVcast tab, or a UDP port, TCP address or USB port on the Local tab.

Each vehicle needs its own link. If two vehicles share a system ID, MavCraft offers to give one of them a new ID, which restarts that drone's autopilot. The drone must be disarmed first.

## The status card

![The status card while connected: a Connected label with a Disconnect button, a save button and Add vehicle, and one UDP link row with its ⋯ menu](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

The status card at the top shows how many links are open and how many vehicles are OK, waiting or lost. Each link is one row:

- **Filter vehicles** finds a vehicle by name or link.
- The **⋯** menu on a row holds that link's actions, such as copying the Connect ID or closing the link.
- **Double-click** a name to rename it.
- **Disconnect all** closes every link.

## Saved fleets

![The Saved fleets section, open, with the message that no fleets are saved yet and an Open fleet file button](https://docs.uavmatrix.com/img/mavcraft/connections-saved-fleets.webp)

**Saved fleets** keeps a set of links under one name, so you can open several vehicles together. You can save the fleet, open it later, or export it to a file and import it again.

## Your position

**Your position** sets how this computer's own location is shared and shown on the map.

## Demo

![The Demo section of the Connections drawer: a Start demo mode button and a button that opens more simulators, with a short description](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** starts four simulated drones that fly a mission on their own, with video, warnings and simulated air traffic. Nothing here touches real hardware. Take over any time: change mode, arm or upload a mission. Connecting a real vehicle ends the demo.

- **Start demo mode** starts the four-drone demo.
- Under **More simulators** you can start a single ArduCopter or PX4 simulator, a swarm of 2 to 20 copters, or a balloon or rocket flight.
- For a swarm, choose the number of copters, the ground layout (line, grid or circle) and the spacing between them, from 3 to 50 m.

The demo labels itself everywhere it runs. Stop it from the same place.

## Advanced

**Advanced** holds the settings most people never change:

- **Ground station:** the MAVLink system ID this app sends with (1 to 255; 255 is the usual ground station ID), whether it sends a heartbeat, and **View only on this device**. View only stops the app from sending anything that changes the vehicle. Over a plain UDP or TCP link, only MavCraft enforces this, not the vehicle.
- **MAVLink forwarding:** send all vehicle traffic over UDP to another host, for other tools.
- **Stream rates, signing and CoT** for advanced setups.

Source: https://docs.uavmatrix.com/ru/mavcraft/connections/

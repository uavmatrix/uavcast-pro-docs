# Connections

> Connect MavCraft GCS over USB, UDP or TCP, or to a UAVcast drone over 4G or 5G with its Connect ID. Add vehicles, save fleets and try the demo.

Open the **Connections** drawer by clicking the link chip in the top bar. It shows what you are connected to, and it is where you connect, add vehicles and try the demo.

![The Connections drawer, connected to a UDP link](https://docs.uavmatrix.com/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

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

> **note**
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

![The Saved fleets section with a fleet named Survey team, three links, and buttons to save it to a file, delete it and open it, and Open fleet file](https://docs.uavmatrix.com/img/mavcraft/settings/link-fleets.webp)

**Saved fleets** keeps a set of links under one name, so you can open several vehicles together. Connect your drones, then press the save button next to **Add vehicle**. Click **Open** to connect to all of them again, or save the fleet to a file and open it on another computer.

## Your position

![The Your position section: source GPS on serial/USB, serial port, baud 9600, No fix yet, and Position lost after 3 seconds](https://docs.uavmatrix.com/img/mavcraft/settings/link-position.webp)

Tells MavCraft where **you** are. Follow-me and antenna trackers need it. Pick a **Source**:

- **GPS on serial/USB:** a GPS receiver plugged into this computer.
- **NMEA over TCP** or **UDP:** a phone app that shares its GPS over Wi-Fi.
- **This computer's location:** easy, but often only accurate to tens of metres.

**Position lost after** is how long follow-me waits for a new position before the vehicle stops and holds.

## Demo

![The Demo section of the Connections drawer: a Start demo mode button and a button that opens more simulators, with a short description](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** starts four simulated drones that fly a mission on their own, with video, warnings and simulated air traffic. Nothing here touches real hardware. Take over any time: change mode, arm or upload a mission. Connecting a real vehicle ends the demo.

- **Start demo mode** starts the four-drone demo.
- Under **More simulators** you can start a single ArduCopter or PX4 simulator, a swarm of 2 to 20 copters, or a balloon or rocket flight.
- For a swarm, choose the number of copters, the ground layout (line, grid or circle) and the spacing between them, from 3 to 50 m.

The demo labels itself everywhere it runs. Stop it from the same place.

## Advanced

**Advanced** holds the settings most people never change.

### Ground station

![The Ground station settings: MAVLink System ID 255, Emit heartbeat on, View only on this device off](https://docs.uavmatrix.com/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink System ID:** the ID this app sends with, from 1 to 255. 255 is the usual ground station ID. Use another one when two ground stations control the same vehicle.
- **Emit heartbeat:** lets the vehicle know a ground station is there. The [GCS failsafe](https://docs.uavmatrix.com/mavcraft/settings/safety/#gcs-link) needs it.
- **View only on this device:** stops this app from sending anything that changes the vehicle. Over a plain UDP or TCP link, only MavCraft enforces this, not the vehicle.

### MAVLink forwarding

![The MAVLink forwarding settings: Enable off and host name localhost:14445](https://docs.uavmatrix.com/img/mavcraft/settings/link-forwarding.webp)

Sends everything the vehicle sends on to another program, for example QGroundControl or your own script. Type the program's address and port in **Host name**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![The Cursor-on-Target settings: Send vehicles off, address 239.2.3.1:6969, callsign UAV and Show as Friendly](https://docs.uavmatrix.com/img/mavcraft/settings/link-cot.webp)

Shows your vehicles on the map in ATAK, WinTAK and iTAK.

1. Turn on **Send vehicles**.
2. Keep the address `239.2.3.1:6969` if the TAK devices are on the same network. Otherwise type the address of one TAK device, or of a TAK server's UDP input.
3. Choose the **Callsign**. The vehicle's ID is added to it, for example UAV-1.

### Telemetry rates

![The Telemetry rates settings: Rates Auto, about 3.7 kB/s from the vehicle](https://docs.uavmatrix.com/img/mavcraft/settings/link-rates.webp)

How often the vehicle sends its data. **Auto** is right for most links. Choose **Custom** for a slow radio, and lower the rates until the estimate fits. A radio at 57600 baud carries about 5 kB/s. **Vehicle** leaves the rates as the vehicle has them.

### Message signing

![The Message signing settings: a passphrase field with Make key and Random key, the key, Send key to vehicle, Remove key from vehicle, Sign my links and Accept unsigned messages](https://docs.uavmatrix.com/img/mavcraft/settings/link-signing.webp)

With signing on, only a ground station with the same key can command the vehicle.

1. Connect over a link you trust, such as USB.
2. Type a passphrase and click **Make key**, or click **Random key**.
3. Click **Send key to vehicle**.
4. Turn on **Sign my links** and reconnect.

The same passphrase gives the same key in Mission Planner. Keep a copy of it. If you lose the key, connect to an ArduPilot vehicle over USB, which works without it, and remove the key there.

Source: https://docs.uavmatrix.com/mavcraft/connections/

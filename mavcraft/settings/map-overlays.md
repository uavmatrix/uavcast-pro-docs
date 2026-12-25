# Map overlays

> Show airspace, airports, rain radar, wind and air traffic on the MavCraft GCS map, get your free openAIP key, and choose labels, direction lines and planning defaults.

These sections of the **Map** tab choose what is drawn on top of the map. For the map itself, see [Map](https://docs.uavmatrix.com/mavcraft/settings/map/).

## Airspace and airports

![The Airspace and airports section: Airspace on, the types Prohibited, Restricted, Danger, Controlled and Other, hide above 1500 m, fill, mission check and a field for the openAIP key](https://docs.uavmatrix.com/img/mavcraft/settings/map-airspace.webp)

Airspace needs a free key from openAIP:

1. Make an account at [openaip.net](https://www.openaip.net/) and sign in.
2. Open your profile and go to **API clients**.
3. Create a client and copy its **API key**.
4. Paste it in **openAIP key** and click **Save**.

Then choose which types to show, and hide airspace that starts far above you with **Hide above**. **Mission check** warns in Plan when the route crosses airspace or comes near an airport.

- **Fetch as the map moves** loads airspace for the countries in view, and keeps it for flying offline.
- **OpenAir files** imports a file from your authority or club. It needs no key.
- **Airports**, **Heliports** and **Ring around airports** need no key. Click **Update** once to download the airport list.

> **warning**
>
> This is for planning only. Always check the official maps and NOTAMs before you fly.

## Weather

![The first part of the Weather section: rain radar with source, opacity and animation, and wind with height, style, density, weather bar and forecast](https://docs.uavmatrix.com/img/mavcraft/settings/map-weather-radar.webp)

- **Show rain radar:** the last two hours of rain, moving. **Radar source** can also be NEXRAD for the USA, or your own address.
- **Show wind:** wind as moving lines or arrows. **Height: Auto** follows your vehicle.
- **Weather bar on the map:** sliders for time and height, right on the map.
- **Forecast:** wind up to 12 hours ahead.

![The second part of the Weather section: the site for the launch-site briefing, Open briefing, Add weather gadget, and My limits for wind, gust, rain, thunder, temperature and Kp index](https://docs.uavmatrix.com/img/mavcraft/settings/map-weather-limits.webp)

**Open briefing** shows the weather at your launch site hour by hour and says **Go**, **Caution** or **No-go** by comparing it with **My limits**. Set the limits from the manual of your drone.

The wind maps are free for non-commercial use. Commercial users add their own [Open-Meteo](https://open-meteo.com/en/pricing) key at the bottom of the section.

## Plugin layers

Plugins can add their own map layers, such as NOTAMs or ship traffic. They are listed here with a switch each, once you have installed one. See [Plugins](https://docs.uavmatrix.com/mavcraft/plugins/).

## Telemetry strip

![The Telemetry strip section: Show on Fly view on, text size Normal, and a checkbox for each value](https://docs.uavmatrix.com/img/mavcraft/settings/map-tele-strip.webp)

A small card on the Fly view with the most important numbers. Choose the text size and tick the values you want.

## Direction lines

![The Direction lines section: switches for the heading, nav, waypoint, course and turn lines with their colours, line length, wind arrow, hover details, vehicle icon and icon size](https://docs.uavmatrix.com/img/mavcraft/settings/map-lines.webp)

Coloured lines show where the vehicle points and where it is going. **Show legend** puts the names of the lines on the map.

This section also has the **Wind arrow**, obstacles from **proximity** sensors, the details you see when you hover over a vehicle, and the size and look of the vehicle icon.

| Line | Colour | Shows |
| --- | --- | --- |
| Heading | Red | Where the nose points |
| Nav | Green | The heading the autopilot wants |
| Waypoint | Orange | The direction to the current waypoint |
| Course | Black | Where the vehicle really moves |
| Turn | Cyan | The curve it is flying now |

## Vehicle labels

![The Vehicle labels section: Show set to Fleet, with Name, Mode, Altitude and Battery % picked](https://docs.uavmatrix.com/img/mavcraft/settings/map-vehicle-label.webp)

A label above each vehicle. **Fleet** shows labels when there is more than one vehicle. Click the values you want in the label. Values from your own Lua scripts appear here too:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B traffic

![The ADS-B traffic section: Show traffic on, Show demo traffic, callsign and altitude, and traffic source Vehicle only](https://docs.uavmatrix.com/img/mavcraft/settings/map-adsb.webp)

Shows crewed aircraft near you. **Traffic source** is where they come from:

- **Vehicle only:** an ADS-B receiver on the drone.
- **Local receiver (SBS):** dump1090, readsb or PiAware on your network. Type its address and port, usually `30003`.
- **Internet:** free, but some seconds late and with gaps. Never use it to avoid a collision.

**Show demo traffic** shows made-up aircraft, so you can see what it looks like.

### Gliders and proximity warnings

![Gliders (OGN) with Show gliders and paragliders off, and the Proximity warning distances: warning within 1000 m and 150 m vertical, advisory within 3000 m and 300 m vertical](https://docs.uavmatrix.com/img/mavcraft/settings/map-ogn.webp)

- **Show gliders and paragliders:** adds FLARM, FANET and OGN trackers from the Open Glider Network, over the internet.
- **Warning within** and **Advisory within:** how near an aircraft must be, sideways and in height, before you are warned. You also get a warning when its course will bring it that close within 30 seconds.

## Planning

![The Planning section: default altitude 30 m, takeoff altitude 10 m, altitude frame Relative, verify height off, waypoint type Straight, hold, acceptance radius and cruise speed](https://docs.uavmatrix.com/img/mavcraft/settings/map-planning.webp)

The start values for new waypoints in [Plan](https://docs.uavmatrix.com/mavcraft/plan/). Waypoints you already have don't change.

- **Altitude frame:** what the height is measured from: home, sea level or the ground below.
- **Verify height:** keeps new waypoints at the same height above the ground, also in hills.
- **Waypoint type:** **Straight** goes from point to point. **Spline** flies a smooth curve (ArduCopter and Rover).
- **Acceptance radius:** 0 uses the vehicle's own setting.
- **Cruise speed (for times):** only used to work out the flight time.

## Cursor info

![The Cursor info section: Cursor info box on, position Cursor and coordinates Decimal](https://docs.uavmatrix.com/img/mavcraft/settings/map-cursor-info.webp)

A small box on the Plan map with the position and ground height under the mouse, and the distance from the last waypoint and from home. It can follow the mouse or stay in a corner. **Coordinates** can be decimal, degrees-minutes-seconds or MGRS.

Source: https://docs.uavmatrix.com/mavcraft/settings/map-overlays/

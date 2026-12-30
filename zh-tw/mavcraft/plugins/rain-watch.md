# Rain watch

> Rain watch, the official MavCraft GCS example plugin: what it shows, its permissions and the one network host it uses, how to install it, and the plugin.toml it ships with.

Rain watch shows the rain forecast for the next two hours at the place where the drone is, in 15-minute steps. While the drone is armed, it warns you once per shower before the rain reaches it. It is an **official** plugin by UAVmatrix and the example that the [build guide](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/) walks through.

MavCraft's own weather card shows hourly forecasts. Rain watch uses the 15-minute forecast from [Open-Meteo](https://open-meteo.com/) instead.

## At a glance

|  |  |
| --- | --- |
| **Plugin id** | `com.uavmatrix.rain-watch` |
| **Version** | 1.0.0 (API 1) |
| **Label** | **Official**, and reviewed by a maintainer |
| **Flies the drone** | No. It has no `flight.command` permission. |
| **Permissions** | `telemetry.read`, `gadget`, `net`, `notify`, `storage` |
| **Network** | `api.open-meteo.com` only, over https |
| **Gadget** | Rain watch, 250 × 132 px to start |
| **Languages** | English, Norwegian Bokmål (`nb`) and German (`de`) for the store text and gadget name |
| **Source** | [examples/rain-watch](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/rain-watch) in the plugin registry |

## What it does

- **Forecast.** It asks Open-Meteo for precipitation in 15-minute steps for the next two hours and 15 minutes, at the drone's latitude and longitude. A step with at least 0.1 mm counts as rain.
- **Where the drone is.** It waits for the drone's position. Without a position it shows **Waiting for the drone's position**.
- **Refresh.** It fetches again every 10 minutes, or when the drone has moved more than 3 km from the last forecast.
- **Warning.** When the drone is armed and rain is coming, it shows a pop-up under the plugin's name, such as "Rain at *drone name* in about 20 minutes". It warns once per shower, and it remembers that across restarts.
- **Lead time.** Click the **Warn 30 min ahead** chip to cycle through 15, 30, 45 and 60 minutes. The choice is saved with that gadget, so two copies can differ.
- **Last forecast.** The last forecast is kept in the plugin's storage, so the gadget shows something at once when it opens again.

The forecast data is from Open-Meteo under CC BY 4.0. Its free tier is for non-commercial use, and commercial use needs an Open-Meteo plan.

## Install

1. Open **Plugins** from the left rail.
2. Pick **Rain watch** under **By UAVmatrix**. It carries the **official** badge.
3. Click **Install** and agree to its five permissions.
4. Open the Fly view, choose **Gadget** and pick **Rain watch**.

There is no community warning to tick, because the plugin is official. For how permissions and labels work, see [Plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/).

## What it asks for

| Permission | Why Rain watch needs it |
| --- | --- |
| `telemetry.read` | Reads the drone's latitude, longitude, `has_position` and `armed` to know where the drone is and when it flies. |
| `gadget` | Saves the lead time with the gadget. |
| `net` | Fetches the forecast from `api.open-meteo.com`. |
| `notify` | Shows the rain warning. |
| `storage` | Keeps the last forecast and the last warning. |

## The manifest

This is the `plugin.toml` from the registry, with its comments shortened. Each field is explained in [plugin.toml](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/manifest/).

```toml
id = "com.uavmatrix.rain-watch"
name = "Rain watch"
version = "1.0.0"
api = 1
mavcraft = ">=0.1"
kind = "ui"
author = "UAVmatrix"
license = "MIT"
category = "weather"
icon = "icon.svg"
entry = "index.html"
permissions = ["telemetry.read", "gadget", "net", "notify", "storage"]

[net]
domains = ["api.open-meteo.com"]

[[gadgets]]
id = "rain"
name = "Rain watch"
width = 250
height = 132

[i18n.nb]
name = "Regnvakt"
gadgets = { rain = "Regnvakt" }
```

## The listing

The registry lists Rain watch in `plugins/com.uavmatrix.rain-watch/listing.json`. Because it lives in the registry repository itself, its source is built from that repository rather than from a pinned commit in another repository:

```json
{
  "section": "official",
  "reviewed": true,
  "source": {
    "repo": "self",
    "path": "examples/rain-watch",
    "commit": "self"
  }
}
```

## How the code calls MavCraft

`main.js` uses the SDK for everything. These are the calls that match the permissions above:

```js
const mc = window.mavcraft;

mc.telemetry.subscribe(["lat", "lon", "has_position", "armed"], (u) => {
  // u.vehicle is null when no drone is connected
});

mc.net.fetch(rain.forecastUrl(lat, lon)).then((r) => r.json());

mc.notify("Rain at Drone 1 in about 20 minutes", "warn");

mc.gadget.setConfig({ lead: 30 });
```

The forecast logic lives in `rain.js`, which has no MavCraft calls in it, so `rain.test.js` can run it with `node --test`.

## Related

- [Plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/): install, labels, signing and permissions.
- [Agent control (MCP)](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/agent-control/): the other official plugin, which lets AI agents fly simulators.
- [Build a plugin](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/): how Rain watch is put together and how to write your own.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/rain-watch/

# Permissions

> The seven permissions a MavCraft GCS plugin can declare in plugin.toml (telemetry.read, gadget, notify, storage, net, local.server, flight.command), what each one allows and refuses, how MavCraft checks them on every call, and what no permission grants.

A plugin declares the permissions it needs in the `permissions` list of its [plugin.toml](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/manifest/). The pilot sees that list in the install dialog, worst first, and agrees to it. MavCraft then checks each SDK call against the permissions the pilot agreed to. A call without its permission is rejected, and the error names the permission.

Ask only for what your plugin uses. An update that adds a permission asks the pilot again before it is installed.

## The list

| Permission | Risk | What it lets the plugin do | SDK calls it unlocks |
| --- | --- | --- | --- |
| `telemetry.read` | low | Read the active vehicle's values, and the list of connected vehicles. | `telemetry.subscribe`, `vehicles()` |
| `gadget` | low | Add gadgets to the Fly view, and keep their settings with the layout. | `gadget.config()`, `gadget.setConfig()` |
| `notify` | low | Show short pop-ups under the plugin's name. Six a minute. | `notify()` |
| `storage` | low | Keep one saved object for the plugin, up to 256 KB. | `storage.get()`, `storage.set()` |
| `net` | medium | Make https GET requests to the hosts in `[net] domains`. | `net.fetch()` |
| `local.server` | medium | Listen on 127.0.0.1 for local clients. Used by the built-in Agent MCP. | None for UI plugins. |
| `flight.command` | high | Send typed flight requests through MavCraft's command gate and supervisor. Shown with the red **Flies the drone** badge. | None for UI plugins yet. |

The risk level sets the colour of the permission in the install dialog. Only `flight.command` is high risk.

## Each permission in detail

### `telemetry.read`

- Lets the plugin subscribe to up to 22 telemetry fields of the active vehicle, at most four times a second.
- Lets it list the connected vehicles with their name, class, firmware, armed state, whether they are simulators, and their position.
- Does not let it read raw MAVLink, parameters or logs.

### `gadget`

- Lets the plugin's `[[gadgets]]` appear in the Fly view's **Gadget** menu.
- Lets the gadget save its own settings, up to 8 KB. Settings are kept with the pilot's layout, so each gadget on the layout has its own.

### `notify`

- Shows a short pop-up under the plugin's name. The text is cut to 200 characters.
- Refuses a seventh pop-up in one minute.

### `storage`

- Keeps one JSON object for the whole plugin, shared by all its gadgets. Up to 256 KB.
- The object is removed when the plugin is removed.

### `net`

- Lets the plugin ask MavCraft for https GET requests to the hosts in `[net] domains`. The page cannot make requests itself, because its frame has no network access.
- MavCraft checks the host before it sends the request. A host that is not listed is refused, and a request is never sent to another host.
- MavCraft does not follow redirects. A 3xx answer comes back to the plugin as it is.
- A response may be at most 2 MB.

Keep the list short. List only the services the plugin needs, and say in the description what leaves the computer.

### `local.server`

- Is used by the built-in Agent MCP, which listens on 127.0.0.1 only.
- A UI plugin cannot open a listening socket: its frame has no network access, and the SDK has no call that uses this permission. Listing it does not give a UI plugin a server.

### `flight.command`

- Marks a plugin that can fly the drone. Any plugin with it carries the **Flies the drone** badge, and the install dialog asks the pilot for an extra tick.
- Flight requests go through MavCraft's command gate and supervisor, which check each one against the vehicle, its state and the pilot's limits. A plugin never sends commands straight to a vehicle.
- It is **not yet open to UI plugins**. The SDK has no flight call, so a UI plugin that lists it can do nothing with it. The built-in Agent MCP is the only plugin that uses it today.

## What no permission grants

There is no permission for any of the following, and a plugin cannot ask for them:

- raw MAVLink messages, or choosing a flight mode;
- arming or disarming outside the command gate;
- writing parameters;
- links, serial ports or the radio;
- files on the pilot's computer;
- running programs;
- cookies, `localStorage`, `IndexedDB` or the MavCraft window.

The page itself is also limited. It runs in a sandboxed frame with a content security policy that allows only the plugin's own files. It cannot make network requests on its own, load remote scripts, or open windows.

## How MavCraft checks them

Every call goes through a broker in the MavCraft window. The broker checks the plugin's permissions on that call, not once at install time. A plugin that is switched off has every call refused, and its telemetry subscriptions stop at once.

If an update adds a permission, the update is held until the pilot agrees again. Removing a permission does not need agreement. Permissions loaded from a folder during development are recorded as agreed, as described in [Test locally](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/testing/).

## Related

- [plugin.toml](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/manifest/): where the permission list goes.
- [SDK API](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/sdk/): the calls and their limits.
- [Plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/): how pilots see and agree to permissions.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/permissions/

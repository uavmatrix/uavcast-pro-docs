# Permissions

> The fourteen permissions a MavCraft GCS plugin can declare in plugin.toml, from telemetry.read to system.full: what each one allows and refuses, which plugin kinds may use it, how MavCraft checks them on every call, which ones need a maintainer's review, and what no permission grants.

A plugin declares the permissions it needs in the `permissions` list of its [plugin.toml](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/manifest/). The pilot sees that list in the install dialog, worst first, and agrees to it. MavCraft then checks each SDK call against the permissions the pilot agreed to. A call without its permission is rejected, and the error names the permission.

Ask only for what your plugin uses. An update that adds a permission asks the pilot again before it is installed.

## The list

| Permission | Risk | Kinds | What it lets the plugin do | Calls it unlocks |
| --- | --- | --- | --- | --- |
| `telemetry.read` | low | ui, native | Read the active vehicle's values, the list of connected vehicles, and running drivers' values. | `telemetry.subscribe`, `vehicles()` |
| `gadget` | low | ui | Add gadgets to the Fly view, and keep their settings with the layout. | `gadget.config()`, `gadget.setConfig()` |
| `notify` | low | ui, native | Show short pop-ups under the plugin's name. Six a minute. | `notify()` |
| `storage` | low | ui, native | Keep one saved object for the plugin, up to 256 KB. | `storage.get()`, `storage.set()` |
| `net` | medium | ui, pack | Make https GET requests to the hosts in `[net] domains`. A pack uses it for map tiles from those hosts. | `net.fetch()` |
| `service` | medium | ui | Run a page with no window while the plugin is on. | (the `service` page) |
| `params.propose` | medium | ui, native | Read the shown vehicle's parameters and propose new values for the pilot to review. | `params.get()`, `params.propose()` |
| `mission.propose` | medium | ui, native | Read the plan and propose a mission for the pilot to review. | `mission.get()`, `mission.propose()` |
| `ui.replace` | medium | ui | Show one of its gadgets full size in place of a built-in view, once the pilot turns that on. | (`[[replaces]]`) |
| `local.server` | medium | native | Listen on 127.0.0.1 for local clients. | none |
| `device.port` | high | driver | Read and write the one port the pilot assigns, and publish the values in `[driver]`. | (the driver interface) |
| `vehicle.scripts` | high | pack | Offer Lua scripts (`[[scripts]]`) that the pilot can install on the flight controller. | (`[[scripts]]`) |
| `flight.command` | high | ui, native | Send typed flight plans through MavCraft's command gate and supervisor. Shown with the red **Flies the drone** badge. | `flight.vehicles()`, `flight.run()`, `flight.job()`, `flight.abort()` |
| `system.full` | full | native | Run its own program with the user's full rights. Shown with the red **Full access to this computer** label. | (the host API over stdin and stdout) |

The risk level sets the colour of the permission in the install dialog. `full` is above `high`: the install dialog shows the biggest red label and asks for its own tick at every install and update.

## Each permission in detail

### `telemetry.read`

- Lets the plugin subscribe to up to 22 telemetry fields of the active vehicle, at most four times a second.
- Lets it list the connected vehicles with their name, class, firmware, armed state, whether they are simulators, and their position.
- Gives it the values of running [device drivers](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/drivers/) in `u.devices`.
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
- In a pack, it lets a `[[map_layers]]` tile URL load tiles from those hosts.

Keep the list short. List only the services the plugin needs, and say in the description what leaves the computer. A full-access plugin can't ask for `net`: its program can reach any host anyway.

### `service`

- Runs the page named by `service` in `plugin.toml`, with no window, for as long as the plugin is on.
- Commands go to it first. See [Service pages](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/commands-and-views/#service-pages).

### `params.propose`

- Reads the shown vehicle's parameters by name.
- Proposes 1 to 64 new values. The pilot gets a card; **Review** puts them into **Parameters** as unsaved edits, and only the pilot's **Write** sends them.
- Never writes a parameter itself.

### `mission.propose`

- Reads the plan in **Plan**.
- Proposes a mission of 1 to 500 items. **Review** puts it into **Plan**, unsaved; only the pilot's **Write** sends it.

### `ui.replace`

- Lets the plugin show one of its gadgets in place of Fly, Plan, Setup, Params or Tools, named in `[[replaces]]`.
- Nothing changes until the pilot presses **Use instead of** that view. A bar with **Use built-in view** and the safety strip always stay. See [Replacing a view](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/commands-and-views/#replacing-a-view).

### `local.server`

- Is used by the Agent MCP, whose program listens on 127.0.0.1 only.
- For a full-access plugin it is a statement that its program listens on this computer, so the pilot knows. MavCraft can't hold a full-access program to it.
- A UI plugin cannot open a listening socket: its frame has no network access, and the SDK has no call that uses this permission.

### `device.port`

- The only permission a driver has, and drivers can't have any other.
- Reads and writes the one serial port, UDP socket or TCP connection the pilot assigns on the plugin's page, and publishes the values listed in `[driver]`.
- Never a drone link: a driver can't take a serial port that a drone link uses. No MAVLink, flight commands, files or other network.
- High risk, because the device on that port gets whatever the driver writes.

### `vehicle.scripts`

- Lets a pack offer Lua scripts for ArduPilot flight controllers.
- A script is installed only when the pilot presses **Install on drone**, while every drone is disarmed, after a confirm.
- High risk: a script on the flight controller can do anything the autopilot can. A pack with it needs a maintainer's review.

### `flight.command`

- Marks a plugin that can fly the drone. It carries the **Flies the drone** badge, and the install dialog asks the pilot for an extra tick.
- Flight plans go through MavCraft's command gate and supervisor, which check each one against the vehicle, its state and the pilot's limits. A plugin never sends commands straight to a vehicle.
- Installing grants nothing: the pilot allows each drone on the plugin's page under **Flight access**.
- Simulators only in this version. See [Flying plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/flying/).

### `system.full`

- Only for full-access plugins (`kind = "native"` with `[native] program`), and they must ask for it.
- The program runs with the user's full rights. MavCraft can't limit what it does; it controls only when it runs and what the host API gives it.
- In the registry: open source, built from source by the registry, every version reviewed. See [Full-access plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/full-access/).

## Which permissions need a review

In the registry, a pack merges by itself when its checks pass. A maintainer must review every plugin that isn't a pack, any update that adds a permission, and any plugin that asks for `flight.command`, `device.port`, `ui.replace`, `system.full` or `vehicle.scripts`. See [Publish](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/#review).

## What no permission grants

There is no permission for any of the following, and a plugin cannot ask for them:

- raw MAVLink messages, or choosing a flight mode;
- arming or disarming outside the command gate;
- writing parameters or missions without the pilot's **Write**;
- drone links or the radio;
- files on the pilot's computer;
- running programs;
- cookies, `localStorage`, `IndexedDB` or the MavCraft window.

A full-access program is different: it can do all of these on its own, because it runs with the user's rights. That is why it carries the biggest label and is always reviewed. Through the host API it still gets only what its permissions allow.

The page itself is also limited. It runs in a sandboxed frame with a content security policy that allows only the plugin's own files. It cannot make network requests on its own, load remote scripts, or open windows.

## How MavCraft checks them

Every call goes through a broker in the MavCraft window (or, for a full-access program, the host API in MavCraft's core). It checks the plugin's permissions on that call, not once at install time. A plugin that is switched off has every call refused, and its telemetry subscriptions stop at once.

If an update adds a permission, the update is held until the pilot agrees again. Removing a permission does not need agreement. Permissions loaded from a folder during development are recorded as agreed, as described in [Test locally](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/testing/).

## Related

- [plugin.toml](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/manifest/): where the permission list goes.
- [SDK API](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/sdk/): the calls and their limits.
- [Plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/): how pilots see and agree to permissions.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/permissions/

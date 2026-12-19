# Plugins

> What a MavCraft GCS plugin is, how to install one from the registry, what the Official, Community and Unverified labels mean, how registry signing and package checks work, the sandbox and each permission, and what the red Flies the drone badge means for the pilot.

Plugins add gadgets, map data, themes and other features to MavCraft GCS without changing the app. You install them from the **Plugins** page. Some plugins are built into MavCraft by UAVmatrix and are only turned on by installing them. The **Agent MCP** is one of these; see [Agent control (MCP)](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/agent-control/).

## Kinds of plugin

| Kind | What it is | What runs |
| --- | --- | --- |
| **Data** (pack) | Themes, layouts and catalogues. Data only. | Nothing. |
| **Web page** (UI plugin) | A small web page shown as one or more gadgets. | Its code runs in a sandboxed frame. It reaches MavCraft only through the SDK. See [The sandbox](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/#the-sandbox). |
| **Built in** (native) | A plugin that ships inside MavCraft. Installing it turns it on, and removing it turns it off. | Inside MavCraft. Only UAVmatrix ships these. Today the only one is the Agent MCP. |

## Install a plugin

1. Open **Plugins** from the left rail.
2. Pick a plugin. The panel lists what it is allowed to do, most risky first.
3. Click **Install**. The dialog asks you to agree to every permission the plugin lists. Community plugins also ask you to tick a risk box. A plugin that can fly the drone asks for its own tick. See [Flies the drone](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/#flies-the-drone).
4. If the plugin has a gadget, add it from the Fly view's **Gadget** menu.

To manage installed plugins, open **App › Plugins**. There you can switch a plugin on or off, roll back an update, remove it, or turn **All plugins off** at once.

Nothing installs or updates by itself. An update that adds a permission asks you again. Updates wait until every drone is disarmed.

## Labels

Every plugin in the list carries one of these labels.

| Label | Meaning |
| --- | --- |
| **Official** | Built by UAVmatrix from the MavCraft source. |
| **Community** | Made by someone else and listed in the registry by pull request. UAVmatrix has not tested it fully. Its installer asks you to tick a risk box, and you should test it in the simulator first. |
| **Reviewed** | A community plugin whose current version a maintainer has reviewed. |
| **Unverified** | Loaded from a folder on your computer, not from the registry. See [Unverified plugins](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/#unverified-plugins). |
| **Built in** | Ships inside MavCraft, such as the Agent MCP. |

## Signing and checks

Plugins from the registry are checked before they are installed.

- **Signed list.** The registry publishes its list of plugins (`index.json`) with an Ed25519 signature. MavCraft ships the registry's public keys. A list that none of those keys verifies is refused, including a cached copy.
- **Package check.** A downloaded package must match the size and SHA-256 hash that the signed list names. If it does not, MavCraft does not unpack it.
- **Manifest check.** The package's `plugin.toml` must match the signed entry exactly, including its permissions, the hosts it may reach and its gadgets. A package that differs from its entry is refused.
- **Safe unpacking.** Files are unpacked into a new folder. Paths that would land outside that folder, and links, are refused.
- **Block list.** The registry can block a plugin. MavCraft then turns it off: a plugin that can command the drone stops at once, and others stop at the next disarm. A blocked plugin cannot be turned on again.

Plugins loaded from a folder are not signed by the registry, so they are always **Unverified**.

## Unverified plugins

A plugin loaded from a folder on your computer runs only with a simulator, the demo or a log replay. To let it run with real drones, turn on **Unverified plugins on real drones** in **App › Plugins**. Turn it off again when you no longer need it.

## The sandbox

Plugin code does not run in MavCraft's main window.

- A web-page plugin is served from its own address and shown in a sandboxed frame. The frame has its own origin, so it has no cookies, no local storage, no access to the Tauri application interface and no access to the MavCraft window.
- Its content security policy allows only the plugin's own files. It cannot open network connections or frames on its own.
- Every call to MavCraft goes through a broker. The broker checks the call against the permissions you agreed to, and refuses a call that has no permission. A plugin that is switched off gets nothing.
- Network access is allowed only through MavCraft. MavCraft fetches the request, and only for the hosts in the plugin's `[net]` list, over https.

## Permissions

The install dialog lists every permission before you agree.

| Permission | What it lets the plugin do | Risk |
| --- | --- | --- |
| `telemetry.read` | Read the active vehicle's values, such as position, height, mode and battery, and the list of connected vehicles. | Low |
| `gadget` | Add gadgets to the Fly view and keep their settings with the layout. | Low |
| `notify` | Show short pop-up messages under the plugin's name, up to 6 a minute. | Low |
| `storage` | Keep one small settings object of up to 256 KB. | Low |
| `net` | Fetch https addresses on the hosts the plugin lists. | Medium |
| `local.server` | Listen on this computer, on 127.0.0.1 only, for local clients. The built-in Agent MCP uses it. | Medium |
| `flight.command` | Send typed flight requests through MavCraft's command gate and supervisor. Shown with the red **Flies the drone** badge. | High |

There is no permission for raw MAVLink messages, arming outside the command gate, writing parameters, links or files. A plugin cannot ask for them.

## Flies the drone

A plugin with the `flight.command` permission carries a red **Flies the drone** badge on its listing, in its install dialog and in the plugins list. It is the only permission rated high risk.

What it means for the pilot:

- **Only through the command gate.** Such a plugin sends typed requests, such as take off, go to, return or land. Each one is checked against the vehicle and the limits, and watched by the supervisor. It never sends commands straight to the vehicle.
- **Nothing flies until you allow it.** Allowing is per drone. In **App › Agent control**, each vehicle has its own level: **Hidden**, **Read only**, **Ask me** (each job waits for your approval) or **Autonomous** (jobs start at once). Only a vehicle you set above **Read only** can be commanded.
- **Install needs its own tick.** The install dialog asks you to confirm that the plugin can send flight commands to the drones you allow.
- **Revoke.** Set a drone to **Read only** or **Hidden** to stop it from being commanded. Hidden also stops a running job on that drone. To stop everything, use **Stop all** on the Agent chip in the top bar, switch the plugin off, or press **All plugins off**. Removing the plugin also stops its jobs.
- **You always take over.** If you change what a vehicle is doing, or its failsafe does, the job lets go of the vehicle at once and sends nothing more. The vehicle then follows your control or its own failsafe.
- **Real drones.** Commands to real vehicles are refused in this version. Agents may command simulators only.

Today the Agent MCP is the only plugin that uses this permission.

## Safe start

To run MavCraft with every plugin off, start it with the `--no-plugins` option. You can also press **App › Plugins › All plugins off** while MavCraft is running. Nothing runs until you turn plugins back on. The Plugins page shows a notice when MavCraft was started in safe mode.

## Good habits

- Install only what you need, and read the permissions before you agree.
- Test a community or unverified plugin in the simulator or the demo first.
- Keep **Unverified plugins on real drones** off unless you have a reason to turn it on.
- Report a harmful plugin to the [plugin registry](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Pages in this section

- [Agent control (MCP)](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/agent-control/): the built-in Agent MCP plugin.
- [Rain watch](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/rain-watch/): the official example plugin.
- [Build a plugin](https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/developers/): what a plugin package contains, how to test one locally, and how to list it in the registry.

Source: https://docs.uavmatrix.com/zh-tw/mavcraft/plugins/

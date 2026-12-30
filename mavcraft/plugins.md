# Plugins

> What a MavCraft GCS plugin is and how to use one: installing from the registry, the Official, Community, Reviewed and Unverified labels, what a plugin adds (themes, HUD layouts, map layers, checklists, Lua scripts, commands, replaced views, device drivers), parameter and mission proposals, the Flies the drone badge and Flight access, full-access plugins, the safety strip, signing and safe start.

Plugins add gadgets, themes, map data, commands, device drivers and other features to MavCraft GCS without changing the app. You install them from the **Plugins** page. UAVmatrix's own plugins, such as the **Agent MCP** (see [Agent control (MCP)](https://docs.uavmatrix.com/mavcraft/plugins/agent-control/)), are listed under **By UAVmatrix**.

## Kinds of plugin

The plugin's page says which kind it is.

| Kind | What it is | What runs |
| --- | --- | --- |
| **Data only** (pack) | Colour themes, HUD layouts, map layers, preflight checklists and Lua scripts for the drone. | Nothing. MavCraft uses the data itself. |
| **Gadgets and pages** (UI plugin) | A small web page: gadgets, commands, a page that runs in the background, or a page that stands in for a built-in view. | Its code runs in a sandbox. It reaches MavCraft only through the SDK. See [The sandbox](https://docs.uavmatrix.com/mavcraft/plugins/#the-sandbox). |
| **Device driver** | Reads a device, such as a sonar or a gas sensor, on one port you pick, and shows its values. | In a sandbox inside MavCraft, with limited CPU and memory. It gets only that port. Desktop only. |
| **Full-access program** | Its own program on your computer, for things a sandbox can't do, such as a vendor's camera or radio software. | A separate program with your user account's full rights. See [Full access](https://docs.uavmatrix.com/mavcraft/plugins/#full-access-to-this-computer). Desktop only. |

## Install a plugin

1. Open **Plugins** from the left rail. Use the chips to show only **Packs**, **Reviewed** plugins, **Updates**, or plugins that **Work with this drone**.

2. Pick a plugin. The panel lists what it is allowed to do, most risky first.

3. Click **Install**. The dialog asks you to agree to every permission the plugin lists.

   - Community plugins ask you to tick a risk box.
   - A plugin that can fly the drone asks for its own tick. See [Flies the drone](https://docs.uavmatrix.com/mavcraft/plugins/#flies-the-drone).
   - A full-access plugin asks you to tick **I understand this program can do anything my user account can**, at every install and every update.

4. Use what it adds from its page. See [What it adds](https://docs.uavmatrix.com/mavcraft/plugins/#what-it-adds).

To manage installed plugins, open **App › Plugins**. There you can turn a plugin on or off, roll back an update, remove it, or turn **All plugins off** at once.

Nothing installs or updates by itself. An update that adds a permission asks you again. Updates wait until every drone is disarmed.

## What it adds

A plugin's page has a list called **What it adds**. Each item has a button that uses it, so you don't have to search the app. The buttons work while the plugin is on.

| Item | Button | What happens |
| --- | --- | --- |
| Gadget | **Add to Fly** or **Show** | Adds the gadget to the Fly view, or shows the one already there. |
| Colour theme | **Use** | Switches the app to the theme. You can also pick it in **App › Appearance › Plugin theme**. |
| HUD layout | **Use on HUD** | Replaces your HUD layout for that vehicle type. **Reset** in the HUD layout editor brings the default back. |
| Map layer | **Show** or **Hide** | Shows the layer on every map. You also find plugin layers under **Map › Plugin layers**. |
| Preflight checklist | **Add to preflight** | Adds the items to your preflight checklist. They become yours, so they stay if you remove the plugin. |
| Lua script | **Install on drone** | Copies the script to the flight controller (ArduPilot only). Only while every drone is disarmed, after a confirm. |
| Command | **Run** | Runs a Ctrl+K command. See [Commands](https://docs.uavmatrix.com/mavcraft/plugins/#commands). |
| Replaces a view | **Use instead of Fly** (or another view) | See [Views shown by a plugin](https://docs.uavmatrix.com/mavcraft/plugins/#views-shown-by-a-plugin). |
| Value | (none) | A value from a device driver. See [Device drivers](https://docs.uavmatrix.com/mavcraft/plugins/#device-drivers). |

### Themes

A plugin theme changes the colours, and it can also change fonts, sizes and shapes across the whole app. It applies only while its plugin is on. In safe start, when the plugin is off and after **All plugins off**, the app goes back to its plain look.

While a plugin theme is on, the [safety strip](https://docs.uavmatrix.com/mavcraft/plugins/#the-safety-strip) shows at the bottom of the window.

### Commands

Plugins can add commands to three places:

- **Ctrl+K**, the command palette;
- the **right-click menu of every map**, with the place you clicked;
- a **vehicle's menu**, with that vehicle.

Each command shows with the plugin's name. A command can do nothing the plugin can't already do: every call it makes is checked against its permissions. If a command needs the plugin's gadget and none is shown, MavCraft tells you to show the gadget first.

Some plugins run a page with no window while they are on, so their commands work without a gadget. That is the **Run in the background** permission.

### Proposals

A plugin can suggest parameter changes or a mission. It never writes them. You get a card that says what the plugin suggests:

1. Press **Review**. The changes go into **Parameters**, or the mission into **Plan**, as unsaved edits marked with the plugin's name.
2. Look at them. Change them or drop them as you like.
3. Only your **Write** sends anything to the drone.

Press **Dismiss** to throw the suggestion away.

### Views shown by a plugin

A plugin with the **Replace built-in views** permission can show its own page in place of Fly, Plan, Setup, Params or Tools. Nothing changes until you press **Use instead of Fly** (or the view it names) on the plugin's page.

The view then shows a bar at the top: **Shown by** the plugin, and **Use built-in view**. One click takes you back, and MavCraft remembers your choice for that view. The [safety strip](https://docs.uavmatrix.com/mavcraft/plugins/#the-safety-strip) stays at the bottom. Nothing is replaced in safe start or while the plugin is off.

### Device drivers

A driver reads a device on a serial port of this computer, a UDP socket or a TCP connection. On the plugin's page, under **Device port**:

1. Pick the port (and the speed for a serial port), or type the device's address.
2. Press **Start**.

The page shows whether it runs, how many values a second it reads, its values and its last error. Number values also show in **Status** under **Plugin values**, in the value picker of gadgets (Quick values, dials, bars) and in warning rules, named like "Distance (Line sensor)".

A driver can't take a serial port that a drone link uses. If it fails, it tries again three times, then stays stopped until you press **Start**. Drivers run on desktop computers only.

## Labels

Every plugin carries one of these labels.

| Label | Meaning |
| --- | --- |
| **Official** | Built by UAVmatrix. |
| **Community** | Made by someone else and listed in the registry by pull request. UAVmatrix has not tested it fully. Its installer asks you to tick a risk box. Test it in the simulator first. |
| **Reviewed** | A community plugin whose current version a maintainer has read. It is not a promise that it is safe to fly with. |
| **Unverified** | Loaded from a folder on your computer, not from the registry. See [Unverified plugins](https://docs.uavmatrix.com/mavcraft/plugins/#unverified-plugins). |

Two red labels warn you about what a plugin can do:

- **Flies the drone**: it can send flight commands. See [Flies the drone](https://docs.uavmatrix.com/mavcraft/plugins/#flies-the-drone).
- **Full access to this computer**: it runs its own program. See [Full access](https://docs.uavmatrix.com/mavcraft/plugins/#full-access-to-this-computer).

## Permissions

The install dialog lists every permission before you agree. An update that adds one asks again.

| Permission | In the dialog | What it lets the plugin do | Risk |
| --- | --- | --- | --- |
| `telemetry.read` | Read telemetry | Read position, height, speed, battery and mode of your drones, and the values of running device drivers. | Low |
| `gadget` | Add gadgets | Add gadgets to the Fly view and keep their settings with your layout. | Low |
| `notify` | Show messages | Show short pop-ups with its name, up to 6 a minute. | Low |
| `storage` | Keep its own settings | Keep a small store on this computer, up to 256 KB. | Low |
| `net` | Reach the internet | Fetch https addresses, only on the hosts it lists. A pack uses it for map tiles. | Medium |
| `service` | Run in the background | Run a page with no window while the plugin is on. | Medium |
| `params.propose` | Propose parameter changes | Read the drone's parameters and suggest new values. Nothing is written until you press Write. | Medium |
| `mission.propose` | Propose missions | Read the plan and suggest a mission. Nothing is sent until you press Write. | Medium |
| `ui.replace` | Replace built-in views | Show its own page instead of a built-in view, only after you turn that on. | Medium |
| `local.server` | Listen on this computer | Listen on 127.0.0.1, for programs on this computer only. The Agent MCP uses it. | Medium |
| `device.port` | Use a device port | Read and write the one port you pick on its page. No drones, files or internet. Drivers only. | High |
| `vehicle.scripts` | Put Lua scripts on the drone | Offer Lua scripts you can install on the flight controller, only when you press Install with every drone disarmed. | High |
| `flight.command` | Fly the drone | Send flight commands through the command gate, only to drones you allow. Shown with the red **Flies the drone** badge. | High |
| `system.full` | Full access to this computer | Run its own program with your user account's rights. MavCraft can't limit what it does. | Full (above high) |

There is no permission for raw MAVLink messages, arming outside the command gate, writing parameters without you, links or files. A driver's port is one you pick, never a drone link.

## Flies the drone

A plugin with the `flight.command` permission carries a red **Flies the drone** badge on its listing, in its install dialog and in the plugins list. Its install dialog asks for an extra tick.

- **Only through the command gate.** The plugin sends typed requests, such as take off, go to, orbit, return or land. MavCraft checks each one against the drone's type, its state and your limits, and its supervisor watches the job. The plugin never sends commands straight to the drone.
- **Nothing flies until you allow it.** Installing grants nothing. On the plugin's page, under **Flight access**, pick for each drone: **No (see only)**, **Ask each job** (each job waits for you to approve it in the top bar) or **Without asking**. Pick **This session** or **Always**.
- **Stop it at any time.** **Revoke** (per drone, or **Revoke all**) stops the plugin's jobs at once; the drones hold. **Stop** in the top bar or in the safety strip does the same. Turning the plugin off, removing it, updating it and **All plugins off** stop its jobs too.
- **You always take over.** If you change the mode, move the sticks or press Return, the job lets go of that drone at once.
- **Simulators only.** In this version every real drone is refused, whatever you allow. An unverified plugin may only ever fly simulators.

The limits a plugin must keep to, such as the highest altitude and the farthest distance, are the ones under **App › Plugins › Limits for flying plugins**. They apply to every flying plugin, the Agent MCP included. Every request, refusal and command is written to `plugin-flight-audit.jsonl` in the log folder.

For the Agent MCP, see [Agent control (MCP)](https://docs.uavmatrix.com/mavcraft/plugins/agent-control/).

## Full access to this computer

A full-access plugin runs its own program on your computer, with your user account's rights. It can read, change and send your files, use the network and devices, and do anything you can. MavCraft can't sandbox it. That is why:

- it carries the biggest red label, **Full access to this computer**, on its card, its page and in **App › Plugins**;
- the install dialog asks you to tick **I understand this program can do anything my user account can**, at every install and every update;
- in the registry it must be **open source**, its program is **built from source by the registry**, and **every version is reviewed** by a maintainer. MavCraft refuses to install one that isn't reviewed;
- MavCraft checks that the program is the one the registry signed before every start. If it was changed, it doesn't start.

Its flight commands still go only through the command gate, to drones you allow.

On the plugin's page, under **Program**, you see whether it runs, how often it restarted after a crash, and its log. **Stop** holds it until you press **Start**. If it crashes three times in a row, it stays stopped until you press **Start**.

It never runs in safe start. **All plugins off**, turning it off, removing, updating or rolling it back, a block from the registry and closing MavCraft stop it and everything it started. Full-access plugins run on desktop computers only.

Install one only when you trust its author and need what it does.

## The safety strip

While a plugin theme is on, a view is shown by a plugin, or a plugin flies, MavCraft keeps a thin strip at the bottom of the window. No plugin can cover or restyle it. It shows:

- how many drones are armed;
- the newest critical alarm or failsafe;
- which plugin is flying, with **Stop**;
- **Use built-in view** when a plugin shows a view;
- **All plugins off**, which asks you to confirm in the strip itself.

## Signing and checks

Plugins from the registry are checked before they are installed.

- **Signed list.** The registry publishes its list of plugins (`index.json`) with an Ed25519 signature. MavCraft ships the registry's public keys. A list that none of those keys verifies is refused, including a cached copy.
- **Package check.** A downloaded package must match the size and SHA-256 hash that the signed list names. If it does not, MavCraft does not unpack it.
- **File check.** The signed list also holds the SHA-256 of every file in the package. After unpacking, nothing may be missing, changed or extra. A full-access plugin can't be installed without this list.
- **Manifest check.** The package's `plugin.toml` must match the signed entry exactly, including its permissions, the hosts it may reach and its gadgets.
- **Safe unpacking.** Files are unpacked into a new folder. Paths that would land outside that folder, and links, are refused.
- **Block list.** The registry can block a plugin. MavCraft then turns it off: a plugin that can fly is stopped at once, and others at the next disarm. A blocked plugin can't be turned on again.

Plugins loaded from a folder are not signed by the registry, so they are always **Unverified**.

## Unverified plugins

A plugin loaded from a folder on your computer runs only with a simulator, the demo or a log replay. To let it run with real drones, turn on **Unverified plugins on real drones** in **App › Plugins**. Turn it off again when you no longer need it.

Two things never change with that switch:

- An unverified plugin may only ever fly simulators.
- An unverified full-access plugin's program starts only when you turn on **Run unverified full-access plugins** in **App › Plugins**, and never while a real drone is connected. That switch is for plugin developers.

## The sandbox

Plugin code does not run in MavCraft's main window.

- A UI plugin's page is shown in a sandboxed frame. It has no cookies, no local storage, no access to the app's internals and no access to the MavCraft window.
- It can load only its own files. It can't open network connections or frames on its own.
- Every call to MavCraft goes through a broker, which checks it against the permissions you agreed to. A plugin that is turned off gets nothing.
- Network access goes only through MavCraft, only to the hosts the plugin lists, over https.
- A device driver runs in an interpreter inside MavCraft with limits on CPU and memory. It gets only its port.

## Safe start

To run MavCraft with every plugin off, start it with the `--no-plugins` option. You can also press **App › Plugins › All plugins off** while MavCraft is running. Nothing runs until you turn plugins back on: no gadgets, themes, replaced views, drivers, programs or flight jobs. The Plugins page shows a notice when MavCraft was started in safe mode.

## Good habits

- Install only what you need, and read the permissions before you agree.
- Prefer a pack or a reviewed plugin when there is a choice.
- Test a community or unverified plugin in the simulator or the demo first.
- Keep **Unverified plugins on real drones** and **Run unverified full-access plugins** off unless you have a reason to turn them on.
- Report a harmful plugin to the [plugin registry](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Example plugins

The [plugin registry](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) has an example of each kind. Load one with **Plugins › Load from folder…** to see what it does.

| Example | Shows |
| --- | --- |
| Rain watch | A gadget with a rain forecast and a warning. See [Rain watch](https://docs.uavmatrix.com/mavcraft/plugins/rain-watch/). |
| Field pack | A theme, a HUD layout, map layers, a checklist and a Lua script. |
| Quick commands | Commands in Ctrl+K and the map and vehicle menus, with parameter and mission proposals. |
| Simple cockpit | A big-number cockpit you can use instead of the Fly view. |
| Orbit here | A flying plugin: orbits a simulator around where it is. |
| Line sensor | A device driver for a serial distance sensor. |
| Hello (full access) | A full-access program that shows a pop-up when a drone climbs past 10 m. |

## Pages in this section

- [Agent control (MCP)](https://docs.uavmatrix.com/mavcraft/plugins/agent-control/): the Agent MCP plugin, which lets AI agents fly simulators.
- [Rain watch](https://docs.uavmatrix.com/mavcraft/plugins/rain-watch/): the official example plugin.
- [Build a plugin](https://docs.uavmatrix.com/mavcraft/plugins/developers/): how to write a plugin of each kind, test it, and list it in the registry.

Source: https://docs.uavmatrix.com/mavcraft/plugins/

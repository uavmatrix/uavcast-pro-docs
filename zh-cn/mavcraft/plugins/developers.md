# Build a plugin

> How to build a MavCraft GCS plugin: the four plugin kinds (pack, UI plugin, driver, full-access program), what a package contains, the templates and an example for each kind, and where to find the manifest, permissions, SDK, packs, commands, flying, drivers, full-access, testing and publishing guides.

A MavCraft GCS plugin adds gadgets, themes, map data, commands, device drivers or other behaviour without changing the app. This section explains how to write each kind, test it on your computer and list it in the [plugin registry](https://github.com/uavmatrix/mavcraft-plugins).

> **Host API 1**
>
> These pages describe plugin API version 1, which is what MavCraft speaks today. A plugin declares `api = 1` in its manifest. MavCraft refuses a manifest whose `api` it does not support, and a manifest with a key or permission it does not know. Set `mavcraft` in `plugin.toml` to the MavCraft version you tested with.

## Kinds of plugin

Pick the first kind that can do the job. The less a plugin can do, the easier it is to review and the more pilots will trust it.

| Kind | What it is | Runs | Guide |
| --- | --- | --- | --- |
| `pack` | Data only: colour themes (with an optional style sheet), HUD layouts, map layers, preflight checklists, Lua scripts for the flight controller. | Nothing of its own. | [Packs and themes](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/packs/) |
| `ui` | A web page: gadgets, commands in Ctrl+K and the map and vehicle menus, a service page with no window, parameter and mission proposals, a page that stands in for a built-in view. | In a sandboxed frame. It reaches MavCraft only through the SDK. | [SDK API](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/sdk/), [Commands, proposals and views](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/commands-and-views/) |
| `ui` with `flight.command` | A UI plugin that flies the drone through the command gate. Simulators only for now. | As a UI plugin. | [Flying plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/flying/) |
| `driver` | WebAssembly that reads one device on the port the pilot assigns and publishes named values. | In MavCraft's core, in an interpreter with fuel and memory limits. Desktop only. | [Device drivers](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/drivers/) |
| `native` with `[native] program` | A full-access plugin: its own program, with the `system.full` permission. | As a separate program with the user's full rights, talking to MavCraft over stdin and stdout. Desktop only. | [Full-access plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/full-access/) |

A `native` plugin without `[native] program` is compiled into MavCraft. Only UAVmatrix can ship those; the Agent MCP is a full-access plugin with its own program.

**Packs are listed in the registry as soon as their checks pass.** Everything else waits for a maintainer's review. See [Publish](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/#review).

## What a package contains

A plugin is a folder. Its root must hold `plugin.toml`. MavCraft packs the folder into a `.mcplugin` file, which is a zip archive with `plugin.toml` at the top.

```text
my-plugin/
  plugin.toml   what the plugin is and what it may do (required)
  index.html    the page MavCraft shows in the gadget (the manifest's entry)
  main.js       your code
  style.css     optional styles
  icon.svg      the store icon (the manifest's icon, optional)
  README.md     optional; for your own readers
```

Files are packed in sorted order with fixed timestamps, so the same source always gives the same bytes and the same SHA-256. The packer leaves out:

- anything whose name starts with a dot, such as `.git` or `.env`;
- any `node_modules` folder;
- symbolic links;
- a Rust `target/` folder.

A package may be at most 25 MB and hold at most 1,000 files. A full-access plugin's package may be up to 160 MB. On install, MavCraft unpacks it into a fresh folder and refuses any path that would land outside that folder.

> **Keep secrets out**
>
> Everything in the package is readable by anyone who installs it. Do not ship API keys or passwords.

## Start from a template

The registry repository has three templates:

| Template | What it is |
| --- | --- |
| `hello-gadget` | The smallest UI plugin: a gadget that shows the drone's height and flight mode. |
| `hello-pack` | The smallest pack: a theme, a map layer and a checklist. |
| `hello-command` | A command in Ctrl+K and the map menu, answered by a service page. |

```sh
git clone https://github.com/uavmatrix/mavcraft-plugins
cp -r mavcraft-plugins/templates/hello-gadget my-plugin
```

Then change `id`, `name`, `author` and `source` in `my-plugin/plugin.toml`. The `id` is a reverse domain name that you own, such as `com.acme.my-plugin`. It cannot change once the plugin is listed.

The template's `index.html` loads the SDK and the look that MavCraft serves to every plugin:

```html
<link rel="stylesheet" href="_sdk/mavcraft.css" />
<link rel="stylesheet" href="style.css" />
<script src="_sdk/mavcraft.js"></script>
<script src="main.js" defer></script>
```

The `_sdk/` paths are not files in your folder. MavCraft serves them. The core of `main.js` is three lines of logic:

```js
var mc = window.mavcraft;
mc.ready.then(function (info) {
  mc.telemetry.subscribe(["alt_rel", "mode", "has_position"], function (u) {
    // u.vehicle is null when no drone is connected
    var v = u.values;
  });
});
```

## Examples to read

The registry repository has a complete example of each kind under [`examples/`](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples). Each has a README that says what it shows, how to load it and what to try.

| Example | Kind | Shows |
| --- | --- | --- |
| [rain-watch](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/rain-watch) | `ui` | A gadget with telemetry, one network host, storage, pop-ups and gadget settings, and logic tested with `node --test`. See [Rain watch](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/rain-watch/). |
| [field-pack](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/field-pack) | `pack` | A theme with a style sheet, a HUD layout, a GeoJSON layer and a tile layer, a checklist and a Lua script. |
| [quick-commands](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/quick-commands) | `ui` | Commands, a service page, and parameter and mission proposals. |
| [simple-cockpit](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/simple-cockpit) | `ui` | A gadget that can stand in for the Fly view (`ui.replace`). |
| [orbit-here](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/orbit-here) | `ui` | Flying a simulator through the command gate (`flight.command`). |
| [line-sensor](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/line-sensor) | `driver` | A Rust driver compiled to WebAssembly for a serial distance sensor. |
| [native-hello](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples/native-hello) | `native` | A full-access program on the host API. Source and build script only. |

## Guides in this section

| Page | What it covers |
| --- | --- |
| [plugin.toml](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/manifest/) | Every manifest field, the validation rules and a complete annotated example. |
| [Permissions](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/permissions/) | Each permission, what it allows and what it never allows. |
| [SDK API](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/sdk/) | Every call on `window.mavcraft`, the telemetry fields, the limits and the look. |
| [Packs and themes](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/packs/) | Themes and their style sheets, HUD layouts, map layers, checklists and Lua scripts. |
| [Commands, proposals and views](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/commands-and-views/) | Commands, service pages, parameter and mission proposals, replacing a built-in view, and the safety strip. |
| [Flying plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/flying/) | `flight.command`: typed plans, grants, the command gate and what stops a job. |
| [Device drivers](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/drivers/) | `kind = "driver"`: the WebAssembly interface, the port, values and limits. |
| [Full-access plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/full-access/) | `system.full`: the helper program, the host API over stdin and stdout, and the registry's rules. |
| [Test locally](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/testing/) | Loading an unverified plugin, running it with simulators or a replay, and the debug variables. |
| [Publish](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/publishing/) | The listing file, the pull request, the checks, signing and the release assets. |

## Good plugins

- Do one thing well, and make it readable at a glance from the pilot's seat.
- Never block or nag the pilot. Use pop-ups only for things worth knowing in flight.
- Work with no drone, with a drone that has no GPS, and offline. Say what you are waiting for.
- Keep network requests rare. Cache with `storage`, and credit the service you use.
- Ask only for the permissions you use. The pilot sees them all before installing.

## Related

- [Plugins](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/): how pilots install and manage plugins.
- [Agent control (MCP)](https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/agent-control/): the Agent MCP, a full-access plugin that uses the same command gate as flying plugins.

Source: https://docs.uavmatrix.com/zh-cn/mavcraft/plugins/developers/
